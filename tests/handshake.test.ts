import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  VISITOR_CODE_WINDOW_MS,
  checkVisitorCode,
  currentVisitorCode,
  issueStampCode,
  normaliseId,
  redeemStampCode,
  sha256Hex,
} from "../src/handshake";

const ID = "BYD-7K3M-Q9XR";
const NOW = Date.UTC(2026, 11, 19, 10, 0, 0);
const candidates = [
  { stampId: "s-liwa", ambassadorId: "amb-mariam" },
  { stampId: "s-delma", ambassadorId: "amb-saeed" },
];

describe("sha256Hex (plain TypeScript, works without crypto.subtle)", () => {
  it.each(["", "abc", "a".repeat(55), "a".repeat(64), "a".repeat(200), "مرحبا بيوند"])(
    "matches Node's crypto for %j",
    (input) => {
      expect(sha256Hex(input)).toBe(createHash("sha256").update(input).digest("hex"));
    },
  );
});

describe("BEYOND ID", () => {
  it("accepts typed variants of the same ID", () => {
    expect(normaliseId("byd 7k3m q9xr")).toBe(ID);
    expect(normaliseId("7K3MQ9XR")).toBe(ID);
  });
  it("rejects malformed IDs", () => {
    expect(normaliseId("BYD-123")).toBe("");
    expect(checkVisitorCode("nope", "123456", NOW)).toBe("bad-id");
  });
});

describe("visitor presence code (6 digits, 2-minute window)", () => {
  const { code } = currentVisitorCode(ID, NOW);
  it("is six digits", () => expect(code).toMatch(/^\d{6}$/));
  it("verifies now and in the next window (grace period)", () => {
    expect(checkVisitorCode(ID, code, NOW)).toBe("valid");
    expect(checkVisitorCode(ID, code, NOW + VISITOR_CODE_WINDOW_MS)).toBe("valid");
  });
  it("reads as expired once it is older than the grace period", () => {
    expect(checkVisitorCode(ID, code, NOW + 5 * VISITOR_CODE_WINDOW_MS)).toBe("expired");
  });
  it("does not verify for another visitor", () => {
    expect(checkVisitorCode("BYD-2222-2222", code, NOW)).not.toBe("valid");
  });
  it("rejects a wrong code", () => {
    const wrong = code === "000000" ? "000001" : "000000";
    expect(checkVisitorCode(ID, wrong, NOW)).not.toBe("valid");
  });
});

describe("stamp code (8 characters, bound to visitor + stamp + ambassador + day)", () => {
  const code = issueStampCode(ID, "s-liwa", "amb-mariam", NOW);
  it("has the XXXX-XXXX format", () => expect(code).toMatch(/^[2-9A-Z]{4}-[2-9A-Z]{4}$/));
  it("redeems to the right stamp and ambassador, case- and dash-insensitive", () => {
    expect(redeemStampCode(ID, code.toLowerCase().replace("-", ""), candidates, NOW)).toEqual(candidates[0]);
  });
  it("still redeems the next day, but not two days later", () => {
    expect(redeemStampCode(ID, code, candidates, NOW + 86_400_000)).toEqual(candidates[0]);
    expect(redeemStampCode(ID, code, candidates, NOW + 2 * 86_400_000)).toBeNull();
  });
  it("does not work for another visitor's ID", () => {
    expect(redeemStampCode("BYD-2222-2222", code, candidates, NOW)).toBeNull();
  });
  it("rejects made-up codes", () => {
    expect(redeemStampCode(ID, "ABCD-EFGH", candidates, NOW)).toBeNull();
    expect(redeemStampCode(ID, "SHORT", candidates, NOW)).toBeNull();
  });
});
