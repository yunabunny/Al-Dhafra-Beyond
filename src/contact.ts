// Business contact details: owners type them freely; we turn them into safe links.
// Only tel:, mailto: and https:// links are ever produced.

export type ContactKind = "phone" | "whatsapp" | "email" | "instagram" | "tiktok" | "website";

export type BusinessContact = Partial<Record<ContactKind, string>>;

export const contactKinds: { kind: ContactKind; en: string; ar: string; placeholder: string }[] = [
  { kind: "phone", en: "Phone", ar: "الهاتف", placeholder: "+971 50 000 0000" },
  { kind: "whatsapp", en: "WhatsApp", ar: "واتساب", placeholder: "+971 50 000 0000" },
  { kind: "email", en: "Email", ar: "البريد الإلكتروني", placeholder: "hello@example.com" },
  { kind: "instagram", en: "Instagram", ar: "إنستغرام", placeholder: "@yourbusiness" },
  { kind: "tiktok", en: "TikTok", ar: "تيك توك", placeholder: "@yourbusiness" },
  { kind: "website", en: "Website", ar: "الموقع الإلكتروني", placeholder: "yourbusiness.ae" },
];

export type ContactLink = { kind: ContactKind; text: string; href: string };

const digits = (v: string) => v.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");

// Accepts "@name", "name" or a profile URL; returns the bare handle or null.
const handle = (v: string, host: RegExp, max: number): string | null => {
  let h = v.trim().replace(/^https?:\/\/(www\.)?/i, "");
  if (host.test(h)) h = h.replace(host, "");
  h = h.replace(/^@/, "").split(/[/?#]/)[0];
  return new RegExp(`^[A-Za-z0-9._]{1,${max}}$`).test(h) ? h : null;
};

export function contactLink(kind: ContactKind, raw: string | undefined): ContactLink | null {
  const v = (raw ?? "").trim();
  if (!v) return null;
  switch (kind) {
    case "phone": {
      const d = digits(v);
      return d.replace("+", "").length >= 6 ? { kind, text: v, href: `tel:${d}` } : null;
    }
    case "whatsapp": {
      const d = digits(v).replace("+", "");
      return d.length >= 6 ? { kind, text: v, href: `https://wa.me/${d}` } : null;
    }
    case "email":
      return /^[^\s@<>"]+@[^\s@<>"]+\.[A-Za-z]{2,}$/.test(v)
        ? { kind, text: v, href: `mailto:${v}` }
        : null;
    case "instagram": {
      const h = handle(v, /^instagram\.com\//i, 30);
      return h ? { kind, text: `@${h}`, href: `https://www.instagram.com/${h}/` } : null;
    }
    case "tiktok": {
      const h = handle(v, /^tiktok\.com\/@?/i, 24);
      return h ? { kind, text: `@${h}`, href: `https://www.tiktok.com/@${h}` } : null;
    }
    case "website": {
      try {
        const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
        if (u.protocol !== "https:" && u.protocol !== "http:") return null;
        if (!u.hostname.includes(".")) return null;
        return { kind, text: u.hostname.replace(/^www\./, ""), href: u.href };
      } catch {
        return null;
      }
    }
  }
}

export function contactLinks(c: BusinessContact | undefined): ContactLink[] {
  if (!c) return [];
  return contactKinds
    .map(({ kind }) => contactLink(kind, c[kind]))
    .filter((x): x is ContactLink => x !== null);
}

// Keeps only filled, valid fields, so nothing broken is ever shown to visitors.
export function cleanContact(c: BusinessContact): BusinessContact {
  const out: BusinessContact = {};
  for (const { kind } of contactKinds) {
    const v = c[kind]?.trim();
    if (v && contactLink(kind, v)) out[kind] = v;
  }
  return out;
}

export function invalidContactFields(c: BusinessContact): ContactKind[] {
  return contactKinds
    .map((k) => k.kind)
    .filter((kind) => (c[kind] ?? "").trim() !== "" && !contactLink(kind, c[kind]));
}
