import { describe, expect, it } from "vitest";
import { initialStamps as stamps } from "../src/data";
import { achievements, ambassadors, encounterStories, trails } from "../src/encounters";
import { demoFeedback, demoMemories, demoStamps, feedbackThemes } from "../src/demoMode";

const stampIds = new Set(stamps.map((s) => s.id));

describe("encounter content is consistent", () => {
  it("every ambassador stamp exists and has a bilingual story", () => {
    for (const a of ambassadors)
      for (const id of a.stampIds) {
        expect(stampIds.has(id), id).toBe(true);
        const s = encounterStories[id];
        expect(s?.story && s.arStory && s.teaser && s.arTeaser, id).toBeTruthy();
      }
  });
  it("each stamp is hosted by exactly one ambassador", () => {
    const all = ambassadors.flatMap((a) => a.stampIds);
    expect(new Set(all).size).toBe(all.length);
  });
  it("every trail points at real stamps", () => {
    for (const t of trails) for (const id of t.stampIds) expect(stampIds.has(id), `${t.id}:${id}`).toBe(true);
  });
  it("milestones are computed from the passport", () => {
    const empty = { earnedIds: [], ambassadorIds: [], memories: [] };
    expect(achievements.filter((a) => a.test(empty))).toHaveLength(0);
    const first = { ...empty, earnedIds: ["s-liwa"], ambassadorIds: ["amb-mariam"] };
    expect(achievements.find((a) => a.id === "first")!.test(first)).toBe(true);
  });
});

describe("presentation sample data", () => {
  it("is mostly, not fully, complete", () => {
    const earned = demoStamps().filter((s) => s.earned);
    expect(earned.length).toBeGreaterThan(stamps.length / 2);
    expect(earned.length).toBeLessThan(stamps.length);
  });
  it("includes mixed ratings, not only five stars", () => {
    const ratings = [...demoMemories().map((m) => m.rating), ...demoFeedback().map((f) => f.serviceRating)];
    expect(Math.min(...ratings)).toBeLessThanOrEqual(2);
    expect(ratings.filter((r) => r === 3).length).toBeGreaterThan(0);
  });
});

describe("feedbackThemes (keyword rules, not AI)", () => {
  const out = feedbackThemes([
    "Very welcoming host, loved the story behind the coffee.",
    "Waited 25 minutes in the queue.",
    "Long wait again, and hard to find the stall.",
    "Delicious saffron coffee.",
  ]);
  it("finds strengths and issues", () => {
    expect(out.strengths.map((t) => t.id)).toContain("hospitality");
    expect(out.improve[0].id).toBe("waiting");
    expect(out.improve[0].count).toBe(2);
  });
  it("quotes a real comment as the example", () => {
    for (const t of [...out.strengths, ...out.improve]) expect(t.example.length).toBeGreaterThan(0);
  });
});

describe("feedbackThemes on the presentation data", () => {
  const b2 = demoFeedback()
    .filter((f) => f.businessId === "b2")
    .map((f) => ({ message: f.message, score: (f.serviceRating + f.qualityRating + f.experienceRating) / 3 }));
  const out = feedbackThemes(b2);
  const themes = [...out.strengths, ...out.improve];
  it("never quotes the same comment twice", () => {
    expect(new Set(themes.map((t) => t.example)).size).toBe(themes.length);
  });
  it("only quotes comments that match the theme", () => {
    for (const t of themes) expect(t.pattern.test(t.example), t.id).toBe(true);
  });
});
