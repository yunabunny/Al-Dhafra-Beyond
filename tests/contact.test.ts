import { describe, expect, it } from "vitest";
import { cleanContact, contactLink, contactLinks, invalidContactFields } from "../src/contact";

describe("business contact links", () => {
  it("builds phone, WhatsApp and email links", () => {
    expect(contactLink("phone", "+971 50 123 4567")?.href).toBe("tel:+971501234567");
    expect(contactLink("whatsapp", "+971 50 123 4567")?.href).toBe("https://wa.me/971501234567");
    expect(contactLink("email", "hello@noura.ae")?.href).toBe("mailto:hello@noura.ae");
  });
  it("accepts handles or profile URLs for Instagram and TikTok", () => {
    expect(contactLink("instagram", "@noura.oud")?.href).toBe("https://www.instagram.com/noura.oud/");
    expect(contactLink("instagram", "https://instagram.com/noura.oud?igsh=x")?.text).toBe("@noura.oud");
    expect(contactLink("tiktok", "tiktok.com/@noura_oud")?.href).toBe("https://www.tiktok.com/@noura_oud");
  });
  it("only ever produces tel, mailto or http(s) links", () => {
    expect(contactLink("website", "javascript:alert(1)")).toBeNull();
    expect(contactLink("website", "noura.ae")?.href).toBe("https://noura.ae/");
    expect(contactLink("email", "not an email")).toBeNull();
    expect(contactLink("instagram", "<script>")).toBeNull();
    expect(contactLink("phone", "12")).toBeNull();
  });
  it("reports invalid fields and keeps only valid ones", () => {
    const c = { phone: "+971 50 123 4567", email: "oops", tiktok: "" };
    expect(invalidContactFields(c)).toEqual(["email"]);
    expect(cleanContact(c)).toEqual({ phone: "+971 50 123 4567" });
    expect(contactLinks(undefined)).toEqual([]);
  });
});
