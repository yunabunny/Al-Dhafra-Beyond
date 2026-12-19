/**
 * Presentation demo build (`npm run build:demo`, served at /demo/).
 *
 * The same app, pre-filled with a mostly completed visitor passport, photo memories and a
 * business with a realistic spread of feedback, so judges can see a "lived-in" product at once.
 * It uses its own storage keys, so it never mixes with the regular build on the same domain.
 *
 * EVERYTHING HERE IS SAMPLE DATA written for the presentation: the visitor, their notes and the
 * business reviews are fictional. Photos are the credited stock/destination images the app
 * already uses, not photos taken by a real visitor.
 */
import { places, businesses } from "./data";
import type { Memory } from "./encounters";

export const DEMO = import.meta.env.VITE_DEMO_MODE === "1";

/** Namespaced storage key: the demo build never reads or overwrites the regular build's data. */
export const storageKey = (k: string) => (DEMO ? `presentation:${k}` : k);

const placeImage = (placeId: string, index = 0) => {
  const p = places.find((x) => x.id === placeId);
  const unsplash = p?.gallery?.filter((g) => g.src.includes("images.unsplash.com")) || [];
  return unsplash[index]?.src || unsplash[0]?.src || p?.image;
};
const bizImage = (id: string) => businesses.find((b) => b.id === id)?.image;

/** 9 of 12 encounters: Oasis & Dates and Sea & Pearls complete, Makers 3/4, Beyond the Gate 2/4. */
const collected: { stampId: string; placeId: string; businessId?: string; ambassadorId: string; date: string }[] = [
  { stampId: "s-liwa", placeId: "liwa", ambassadorId: "amb-mariam", date: "13 DEC 2026" },
  { stampId: "sb-dune-brew", placeId: "business-b2", businessId: "b2", ambassadorId: "amb-mariam", date: "13 DEC 2026" },
  { stampId: "s-moreeb", placeId: "moreeb", ambassadorId: "amb-mariam", date: "14 DEC 2026" },
  { stampId: "sb-palm-clay", placeId: "business-b1", businessId: "b1", ambassadorId: "amb-mariam", date: "14 DEC 2026" },
  { stampId: "sb-sadu-stories", placeId: "business-b3", businessId: "b3", ambassadorId: "amb-hessa", date: "15 DEC 2026" },
  { stampId: "sb-thread-liwa", placeId: "business-b4", businessId: "b4", ambassadorId: "amb-hessa", date: "15 DEC 2026" },
  { stampId: "s-mirfa", placeId: "mirfa", ambassadorId: "amb-saeed", date: "16 DEC 2026" },
  { stampId: "s-delma", placeId: "delma", ambassadorId: "amb-saeed", date: "17 DEC 2026" },
  { stampId: "s-sir-bani-yas", placeId: "sir-bani-yas", ambassadorId: "amb-saeed", date: "18 DEC 2026" },
];

export function demoStamps() {
  return collected.map((c) => ({
    id: c.stampId,
    placeId: c.placeId,
    businessId: c.businessId,
    earned: true,
    date: c.date,
    ambassadorId: c.ambassadorId,
  }));
}

export function demoMemories(): Memory[] {
  return [
    { stampId: "s-sir-bani-yas", rating: 5, note: "Saw Arabian oryx within ten minutes of setting off. Book ahead — we nearly missed the last slot.", photo: placeImage("sir-bani-yas"), date: "18 DEC 2026" },
    { stampId: "s-delma", rating: 4, note: "Saeed sang a line of a nahham song and explained what it meant. Goosebumps. The ferry timings were confusing though.", photo: placeImage("delma"), date: "17 DEC 2026" },
    { stampId: "s-mirfa", rating: 2, note: "Lovely water, but almost no shade and the facilities were closed when we arrived around 2pm. Go early or late.", photo: placeImage("mirfa"), date: "16 DEC 2026" },
    { stampId: "sb-thread-liwa", rating: 3, note: "The talli demonstration was fascinating but far too short, and the finished pieces had no prices shown.", photo: bizImage("b4"), date: "15 DEC 2026" },
    { stampId: "sb-sadu-stories", rating: 5, note: "Hessa explained what each Sadu band means — dunes, palms, stars. The highlight of the whole trip.", photo: bizImage("b3"), date: "15 DEC 2026" },
    { stampId: "sb-palm-clay", rating: 3, note: "Beautiful pieces, but the workshop felt rushed and too crowded to actually try weaving.", photo: bizImage("b1"), date: "14 DEC 2026" },
    { stampId: "s-moreeb", rating: 4, note: "Climbed a third of the way and gave up — the view was still worth it. Bring more water than you think.", photo: placeImage("moreeb"), date: "14 DEC 2026" },
    { stampId: "sb-dune-brew", rating: 5, note: "Learned to shake the cup when I'd had enough. Best gahwa of the trip, with fresh Khalas dates.", photo: bizImage("b2"), date: "13 DEC 2026" },
    { stampId: "s-liwa", rating: 5, note: "Mariam showed us how to tell a ripe date by its colour. Sunset over the palms was unreal.", photo: placeImage("liwa"), date: "13 DEC 2026" },
  ].map((m) => ({ ...m, photo: m.photo || undefined }));
}

type Feedback = {
  businessId: string;
  serviceRating: number;
  qualityRating: number;
  experienceRating: number;
  message: string;
  date: string;
};
const fb = (businessId: string, s: number, q: number, e: number, message: string, date: string): Feedback => ({
  businessId,
  serviceRating: s,
  qualityRating: q,
  experienceRating: e,
  message,
  date,
});

/** Dune Brew (b2) is the showcase business: 12 responses, mostly positive, with clear problems to fix. */
export function demoFeedback(): Feedback[] {
  return [
    fb("b2", 5, 5, 5, "Best gahwa I've had at the festival. The host explained the cardamom and saffron blend and why the cup is only half filled.", "18/12/2026"),
    fb("b2", 2, 4, 2, "Waited almost 20 minutes in the queue and nobody told us how long it would be. The coffee was good once we got it.", "18/12/2026"),
    fb("b2", 5, 4, 5, "So welcoming. My kids loved learning to shake the cup, and the staff were patient with all their questions.", "17/12/2026"),
    fb("b2", 3, 3, 3, "Fine, but quite expensive for the size. A small tasting option would be nice.", "17/12/2026"),
    fb("b2", 4, 5, 4, "Friendly staff and the story behind the coffee made it memorable. Seating was limited in the afternoon.", "17/12/2026"),
    fb("b2", 2, 3, 2, "Hard to find — there is no sign from the main path and we walked past it twice.", "16/12/2026"),
    fb("b2", 5, 5, 4, "Excellent saffron coffee and fresh dates. It gets very crowded around sunset.", "16/12/2026"),
    fb("b2", 3, 4, 2, "Coffee was great, but the tables weren't cleaned between groups and there was nowhere to put rubbish.", "15/12/2026"),
    fb("b2", 4, 5, 5, "Good value with the date platter. The host remembered us from the day before!", "15/12/2026"),
    fb("b2", 1, 2, 2, "Long wait, then they ran out of dates. Disappointing after the reviews from friends.", "14/12/2026"),
    fb("b2", 5, 5, 5, "A proper welcome. Felt like being a guest in someone's majlis, not a customer at a stall.", "14/12/2026"),
    fb("b2", 4, 4, 3, "Delicious, but the queue moved slowly and it was hard to tell where it started.", "13/12/2026"),
    fb("b3", 5, 5, 5, "Hessa's explanation of the Sadu patterns was the best thing we did all week.", "15/12/2026"),
    fb("b3", 4, 5, 4, "Fascinating and hands-on. The session could be a little longer.", "15/12/2026"),
    fb("b3", 3, 4, 3, "Interesting, but too crowded to see the loom properly from the back.", "14/12/2026"),
    fb("b1", 3, 5, 3, "Beautiful pieces but the workshop felt rushed.", "14/12/2026"),
    fb("b1", 4, 4, 4, "Lovely studio and friendly makers. Prices were fair.", "13/12/2026"),
    fb("b4", 3, 4, 2, "Talli demo was too short and prices weren't displayed on the finished pieces.", "15/12/2026"),
  ];
}

/** Initial state for the presentation build when nothing has been saved yet. */
export function demoInitialState() {
  return {
    locale: "en",
    role: "visitor",
    stamps: demoStamps(),
    feedback: demoFeedback(),
    feedbackBusinessId: "b2",
    savedPlaces: ["madinat-zayed"],
    showcase: false,
  };
}

// ---------- Keyword-based feedback themes (transparent rules, not AI) ----------
type Theme = { id: string; en: string; ar: string; kind: "strength" | "improve"; pattern: RegExp };
const THEMES: Theme[] = [
  { id: "hospitality", en: "Warm hospitality", ar: "ضيافة دافئة", kind: "strength", pattern: /welcom|friendly|patient|host|majlis|remembered|guest/i },
  { id: "taste", en: "Taste & quality", ar: "المذاق والجودة", kind: "strength", pattern: /best (gahwa|coffee|dates)|excellent|delicious|fresh|saffron|cardamom/i },
  { id: "story", en: "Storytelling", ar: "رواية الحكايات", kind: "strength", pattern: /story|stories|explain|pattern|fascinat|memorable/i },
  { id: "value", en: "Good value", ar: "قيمة جيدة", kind: "strength", pattern: /good value|fair|worth/i },
  { id: "waiting", en: "Waiting & queues", ar: "الانتظار والطوابير", kind: "improve", pattern: /wait|queue|slow/i },
  { id: "crowding", en: "Crowding & seating", ar: "الازدحام والمقاعد", kind: "improve", pattern: /crowd|seating|busy|rushed/i },
  { id: "price", en: "Price & sizes", ar: "الأسعار والأحجام", kind: "improve", pattern: /expensive|pricey|price|tasting option/i },
  { id: "wayfinding", en: "Finding the stall", ar: "الوصول إلى المكان", kind: "improve", pattern: /hard to find|no sign|walked past|where it started/i },
  { id: "cleanliness", en: "Cleanliness", ar: "النظافة", kind: "improve", pattern: /clean|rubbish|dirty/i },
  { id: "stock", en: "Running out of items", ar: "نفاد المنتجات", kind: "improve", pattern: /ran out|sold out/i },
];

/** Each response is its text plus an average score (1–5), used to pick on-topic example quotes. */
export type ThemeInput = { message: string; score: number };

export function feedbackThemes(input: (string | ThemeInput)[]) {
  const items = input.map((i) => (typeof i === "string" ? { message: i, score: 3 } : i));
  const messages = items.map((i) => i.message);
  const scoreOf = new Map(items.map((i) => [i.message, i.score]));
  const themesOf = (m: string) => THEMES.filter((t) => t.pattern.test(m)).length;
  const counted = THEMES.map((t) => ({ ...t, hits: messages.filter((m) => t.pattern.test(m)) })).filter(
    (t) => t.hits.length > 0,
  );
  // Choose a distinct example quote per theme. Themes with the fewest matching comments choose first.
  // A strength prefers the most positive comment and an issue the most negative; ties go to the
  // comment that mentions the fewest other themes, so the quote stays on topic.
  const used = new Set<string>();
  const example = new Map<string, string>();
  for (const t of [...counted].sort((a, b) => a.hits.length - b.hits.length)) {
    const free = t.hits.filter((m) => !used.has(m));
    const sign = t.kind === "strength" ? -1 : 1;
    const rank = (m: string) => sign * (scoreOf.get(m) ?? 3) * 10 + themesOf(m);
    const pick = (free.length ? free : t.hits).reduce((best, m) => (rank(m) < rank(best) ? m : best));
    used.add(pick);
    example.set(t.id, pick);
  }
  const result = counted
    .map(({ hits, ...t }) => ({ ...t, count: hits.length, example: example.get(t.id)! }))
    .sort((a, b) => b.count - a.count);
  return {
    strengths: result.filter((t) => t.kind === "strength").slice(0, 3),
    improve: result.filter((t) => t.kind === "improve").slice(0, 3),
  };
}
