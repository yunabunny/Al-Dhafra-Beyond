/**
 * BEYOND encounter handshake (prototype).
 *
 * Lets a visitor's phone and an ambassador's phone agree that an in-person
 * encounter happened WITHOUT a server or network connection:
 *
 *   1. Visitor phone shows its BEYOND ID + a 6-digit code that rotates every 2 minutes.
 *   2. Ambassador phone checks the code (proves the visitor is present right now).
 *   3. Ambassador phone shows an 8-character stamp code, bound to that visitor ID,
 *      that stamp and that ambassador, valid for the current day.
 *   4. Visitor phone types the stamp code; the passport verifies it and adds the stamp.
 *
 * Codes are HMAC-SHA256 values. PROTOTYPE LIMITATION: the signing key ships inside
 * the app, so a technical user could forge codes. Production design: the key lives on
 * a server and redemption happens in a database function (see supabase/schema.sql).
 *
 * SHA-256 is implemented in plain TypeScript (not crypto.subtle) so the handshake also
 * works when the demo is opened over plain http on a local network.
 */

import { storageKey } from "./demoMode";

const DEMO_KEY = "beyond-prototype-key-not-secret";
export const VISITOR_CODE_WINDOW_MS = 2 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// ---------- SHA-256 / HMAC (compact reference implementation) ----------
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98,
  0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8,
  0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819,
  0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7,
  0xc67178f2,
]);

function sha256(data: Uint8Array): Uint8Array {
  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const bitLen = data.length * 8;
  const padded = new Uint8Array(((data.length + 9 + 63) >> 6) << 6);
  padded.set(data);
  padded[data.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 4, bitLen >>> 0);
  view.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000));
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += hh; // prettier-ignore
  }
  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  h.forEach((v, i) => ov.setUint32(i * 4, v));
  return out;
}

const enc = new TextEncoder();
function hmac(message: string): Uint8Array {
  let key: Uint8Array = enc.encode(DEMO_KEY);
  if (key.length > 64) key = sha256(key);
  const block = new Uint8Array(64);
  block.set(key);
  const ipad = block.map((b) => b ^ 0x36);
  const opad = block.map((b) => b ^ 0x5c);
  const msg = enc.encode(message);
  const inner = new Uint8Array(64 + msg.length);
  inner.set(ipad);
  inner.set(msg, 64);
  const innerHash = sha256(inner);
  const outer = new Uint8Array(64 + 32);
  outer.set(opad);
  outer.set(innerHash, 64);
  return sha256(outer);
}
export const sha256Hex = (s: string) =>
  Array.from(sha256(enc.encode(s)), (b) => b.toString(16).padStart(2, "0")).join("");

// ---------- Identity ----------
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // no 0/O/1/I/L to avoid misreading
const ID_KEY = storageKey("beyond-id");

export function normaliseId(raw: string) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^BYD/, "");
  return clean.length === 8 ? `BYD-${clean.slice(0, 4)}-${clean.slice(4)}` : "";
}

export function getOrCreateBeyondId(): string {
  try {
    const existing = localStorage.getItem(ID_KEY);
    if (existing && normaliseId(existing)) return existing;
  } catch {
    /* storage unavailable */
  }
  const bytes = new Uint8Array(8);
  (globalThis.crypto || ({} as Crypto)).getRandomValues?.(bytes) ??
    bytes.forEach((_, i) => (bytes[i] = Math.floor(Math.random() * 256)));
  const chars = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
  const id = `BYD-${chars.slice(0, 4)}-${chars.slice(4)}`;
  try {
    localStorage.setItem(ID_KEY, id);
  } catch {
    /* ignore */
  }
  return id;
}

// ---------- Visitor presence code (6 digits, rotates every 2 minutes) ----------
const windowAt = (now: number) => Math.floor(now / VISITOR_CODE_WINDOW_MS);

function presenceCode(id: string, window: number) {
  const mac = hmac(`presence|${id}|${window}`);
  const n = new DataView(mac.buffer).getUint32(0) % 1_000_000;
  return n.toString().padStart(6, "0");
}

export function currentVisitorCode(id: string, now = Date.now()) {
  const w = windowAt(now);
  return { code: presenceCode(id, w), expiresAt: (w + 1) * VISITOR_CODE_WINDOW_MS };
}

export type PresenceResult = "valid" | "expired" | "invalid" | "bad-id";

/** Accepts the current code, and the previous one as a short grace period. Older codes read as expired. */
export function checkVisitorCode(rawId: string, rawCode: string, now = Date.now()): PresenceResult {
  const id = normaliseId(rawId);
  if (!id) return "bad-id";
  const code = rawCode.replace(/\D/g, "");
  if (code.length !== 6) return "invalid";
  const w = windowAt(now);
  if (code === presenceCode(id, w) || code === presenceCode(id, w - 1)) return "valid";
  for (let back = 2; back <= 30; back++) if (code === presenceCode(id, w - back)) return "expired";
  return "invalid";
}

// ---------- Stamp code (8 characters, bound to visitor + stamp + ambassador + day) ----------
const dayAt = (now: number) => Math.floor(now / DAY_MS);

function stampCodeFor(id: string, stampId: string, ambassadorId: string, day: number) {
  const mac = hmac(`stamp|${id}|${stampId}|${ambassadorId}|${day}`);
  return Array.from(mac.slice(0, 8), (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export const formatStampCode = (c: string) => `${c.slice(0, 4)}-${c.slice(4)}`;

export function issueStampCode(visitorId: string, stampId: string, ambassadorId: string, now = Date.now()) {
  return formatStampCode(stampCodeFor(normaliseId(visitorId), stampId, ambassadorId, dayAt(now)));
}

/** Tries every known stamp/ambassador pair for today and yesterday. Returns the match or null. */
export function redeemStampCode(
  visitorId: string,
  rawCode: string,
  candidates: { stampId: string; ambassadorId: string }[],
  now = Date.now(),
) {
  const code = rawCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 8) return null;
  const today = dayAt(now);
  for (const day of [today, today - 1])
    for (const c of candidates) if (stampCodeFor(visitorId, c.stampId, c.ambassadorId, day) === code) return c;
  return null;
}
