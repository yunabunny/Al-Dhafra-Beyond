/**
 * Youth layer: the Ambassador Passport and youth role proposals.
 *
 * Visitors collect people; young ambassadors collect experience. Everything here is stored on the
 * ambassador's own device. It never stores visitor IDs or names: only places, dates and counts.
 */
import { ambassadors, trails } from "./encounters";

export type TrainingId = "hosting" | "storytelling" | "safeguarding";
export type ReviewStatus = "pending" | "approved" | "declined";

export type HostLog = { ambassadorId: string; stampId: string; count: number; last: string };
export type StorySubmission = {
  id: string;
  ambassadorId: string;
  stampId: string;
  story: string;
  arStory: string;
  status: ReviewStatus;
  note?: string;
  date: string;
};
export type RoleProposal = {
  id: string;
  title: string;
  what: string;
  why: string;
  place: string;
  skills: string;
  availability: string;
  under18: boolean;
  guardianAware: boolean;
  status: ReviewStatus;
  note?: string;
  date: string;
};
export type YouthState = {
  training: Record<string, { id: TrainingId; date: string }[]>; // by ambassador id
  hosted: HostLog[];
  stories: StorySubmission[];
  proposals: RoleProposal[];
};

export const emptyYouth = (): YouthState => ({ training: {}, hosted: [], stories: [], proposals: [] });

export const trainingModules: { id: TrainingId; title: string; ar: string; body: string; arBody: string }[] = [
  {
    id: "hosting",
    title: "Hosting",
    ar: "الضيافة",
    body: "Welcome visitors, check their live code, and keep each encounter short and warm.",
    arBody: "رحّب بالزوار وتحقق من رمزهم المباشر واجعل كل لقاء قصيراً ودافئاً.",
  },
  {
    id: "storytelling",
    title: "Storytelling",
    ar: "رواية الحكايات",
    body: "Tell a true story about this place in under two minutes, in your own words.",
    arBody: "احكِ قصة حقيقية عن هذا المكان في أقل من دقيقتين وبكلماتك الخاصة.",
  },
  {
    id: "safeguarding",
    title: "Safeguarding",
    ar: "السلامة والحماية",
    body: "Stay in public view, never exchange private contacts, and know your supervisor's escalation contact.",
    arBody: "ابقَ في مكان عام، ولا تتبادل وسائل تواصل خاصة، واعرف جهة التصعيد لدى مشرفك.",
  },
];

export const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();

export const recordHosting = (s: YouthState, ambassadorId: string, stampId: string): YouthState => {
  const existing = s.hosted.find((h) => h.ambassadorId === ambassadorId && h.stampId === stampId);
  const hosted = existing
    ? s.hosted.map((h) => (h === existing ? { ...h, count: h.count + 1, last: today() } : h))
    : [...s.hosted, { ambassadorId, stampId, count: 1, last: today() }];
  return { ...s, hosted };
};

/** The approved youth story for a stamp, if any (newest approved wins). */
export const approvedStory = (s: YouthState, stampId: string) =>
  [...s.stories].reverse().find((x) => x.stampId === stampId && x.status === "approved");

export type AmbassadorMilestone = { id: string; title: string; ar: string; reached: boolean };

export function ambassadorSummary(s: YouthState, ambassadorId: string) {
  const amb = ambassadors.find((a) => a.id === ambassadorId);
  const hosted = s.hosted.filter((h) => h.ambassadorId === ambassadorId);
  const total = hosted.reduce((n, h) => n + h.count, 0);
  const training = s.training[ambassadorId] || [];
  const trained = trainingModules.every((m) => training.some((t) => t.id === m.id));
  const stories = s.stories.filter((x) => x.ambassadorId === ambassadorId);
  const storyApproved = stories.some((x) => x.status === "approved");
  const hostedIds = new Set(hosted.map((h) => h.stampId));
  const trailsReached = trails.filter((t) => t.stampIds.some((id) => hostedIds.has(id))).length;
  const allHosted = !!amb && amb.stampIds.every((id) => hostedIds.has(id));
  const milestones: AmbassadorMilestone[] = [
    { id: "trained", title: "Trained ambassador", ar: "سفير مُدرَّب", reached: trained },
    { id: "first-host", title: "First encounter hosted", ar: "أول لقاء مستضاف", reached: total >= 1 },
    { id: "ten", title: "10 encounters hosted", ar: "١٠ لقاءات مستضافة", reached: total >= 10 },
    { id: "story", title: "Story published", ar: "حكاية منشورة", reached: storyApproved },
    { id: "all-places", title: "Hosted at all your places", ar: "استضفت في كل أماكنك", reached: allHosted },
  ];
  return { hosted, total, training, trained, stories, storyApproved, trailsReached, milestones };
}

/** Presentation build only: Hessa's passport, a pending story and two youth proposals. Sample data. */
export function demoYouth(): YouthState {
  return {
    training: {
      "amb-hessa": [
        { id: "hosting", date: "08 DEC 2026" },
        { id: "storytelling", date: "09 DEC 2026" },
        { id: "safeguarding", date: "09 DEC 2026" },
      ],
      "amb-mariam": [
        { id: "hosting", date: "07 DEC 2026" },
        { id: "safeguarding", date: "07 DEC 2026" },
      ],
    },
    hosted: [
      { ambassadorId: "amb-hessa", stampId: "sb-sadu-stories", count: 14, last: "18 DEC 2026" },
      { ambassadorId: "amb-hessa", stampId: "sb-thread-liwa", count: 9, last: "17 DEC 2026" },
      { ambassadorId: "amb-hessa", stampId: "s-madinat-zayed", count: 3, last: "15 DEC 2026" },
      { ambassadorId: "amb-mariam", stampId: "s-liwa", count: 11, last: "18 DEC 2026" },
    ],
    stories: [
      {
        id: "st-demo-1",
        ambassadorId: "amb-hessa",
        stampId: "sb-sadu-stories",
        story:
          "My grandmother wove the red Sadu band on the tent wall at home. She told me every line was a road she had travelled. Now I show visitors how to find the roads in each pattern.",
        arStory:
          "نسجت جدتي شريط السدو الأحمر على جدار البيت. قالت لي إن كل خط طريق سلكته. واليوم أُري الزوار كيف يجدون الطرق في كل نقشة.",
        status: "pending",
        date: "18 DEC 2026",
      },
    ],
    proposals: [
      {
        id: "pr-demo-1",
        title: "Sunset Sadu corner for children",
        what: "A small weaving corner where children try three Sadu knots with a supervisor, 30 minutes before sunset.",
        why: "Families wait around sunset with nothing for kids to do. This keeps them near the makers and teaches a real craft.",
        place: "Sadu Stories",
        skills: "Basic Sadu weaving, patience with children",
        availability: "Thursday to Saturday, 4–6 PM",
        under18: true,
        guardianAware: true,
        status: "pending",
        date: "18 DEC 2026",
      },
      {
        id: "pr-demo-2",
        title: "Arabic–English welcome at the oasis car park",
        what: "Greet arriving visitors in both languages and point them to today's encounters and trails.",
        why: "Many visitors arrive without knowing where encounters start.",
        place: "Liwa Oasis",
        skills: "Bilingual, friendly",
        availability: "Weekends, mornings",
        under18: false,
        guardianAware: false,
        status: "approved",
        note: "Approved for weekend mornings with the oasis supervisor.",
        date: "16 DEC 2026",
      },
    ],
  };
}
