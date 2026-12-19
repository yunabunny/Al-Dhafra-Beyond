import { describe, expect, it } from "vitest";
import { ambassadors } from "../src/encounters";
import { ambassadorSummary, approvedStory, demoYouth, emptyYouth, recordHosting } from "../src/youth";

describe("Ambassador Passport", () => {
  it("counts hosted encounters per place and per ambassador", () => {
    let s = emptyYouth();
    s = recordHosting(s, "amb-hessa", "sb-sidr-scent");
    s = recordHosting(s, "amb-hessa", "sb-sidr-scent");
    s = recordHosting(s, "amb-mariam", "s-liwa");
    const hessa = ambassadorSummary(s, "amb-hessa");
    expect(hessa.total).toBe(2);
    expect(hessa.hosted).toHaveLength(1);
    expect(ambassadorSummary(s, "amb-mariam").total).toBe(1);
  });
  it("never stores visitor identities", () => {
    const s = recordHosting(emptyYouth(), "amb-hessa", "sb-sidr-scent");
    expect(JSON.stringify(s)).not.toMatch(/BYD-/);
  });
  it("reaches milestones from real activity only", () => {
    const empty = ambassadorSummary(emptyYouth(), "amb-hessa");
    expect(empty.milestones.filter((m) => m.reached)).toHaveLength(0);
  });
  it("uses a youth story only once it is approved", () => {
    const s = demoYouth();
    expect(approvedStory(s, "sb-sadu-stories")).toBeUndefined();
    const approved = { ...s, stories: s.stories.map((x) => ({ ...x, status: "approved" as const })) };
    expect(approvedStory(approved, "sb-sadu-stories")?.story).toMatch(/grandmother/);
  });
  it("demo data only references real ambassadors and their own places", () => {
    for (const h of demoYouth().hosted) {
      const a = ambassadors.find((x) => x.id === h.ambassadorId);
      expect(a?.stampIds).toContain(h.stampId);
    }
  });
});
