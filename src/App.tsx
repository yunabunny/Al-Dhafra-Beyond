import { useEffect, useId, useMemo, useState } from "react";
import type { FormEvent, ReactNode, CSSProperties } from "react";
import {
  Compass,
  BookOpen,
  MapPin,
  Search,
  Languages,
  Menu,
  X,
  Coffee,
  ArrowUpRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Ticket,
  Store,
  Users,
  ShieldCheck,
  Settings,
  Plus,
  Check,
  Clock3,
  Heart,
  Send,
  MessageCircle,
  Camera,
  QrCode,
  Copy,
  ExternalLink,
  Bell,
  LogOut,
  UserRound,
  LayoutDashboard,
  ClipboardCheck,
  BriefcaseBusiness,
  Leaf,
  CalendarDays,
  CircleHelp,
  LockKeyhole,
  Filter,
  SlidersHorizontal,
  Globe2,
  Bookmark,
  BadgeCheck,
  MapPinned,
  WandSparkles,
  Handshake,
  FileText,
  CircleCheck,
  AlertCircle,
  Trash2,
  Pencil,
  Eye,
  EyeOff,
  Palette,
  ShoppingBag,
  Star,
  Award,
  GraduationCap,
  PenLine,
  Lightbulb,
  Download,
  Share2,
  ImagePlus,
  KeyRound,
  Route,
  Phone,
  Mail,
  AtSign,
} from "lucide-react";
import { contactKinds, contactLinks, cleanContact, invalidContactFields, type BusinessContact, type ContactKind } from "./contact";
import {
  ambassadors,
  ambassadorFor,
  ambassadorById,
  encounterStories,
  trails,
  achievements,
  type Memory,
} from "./encounters";
import {
  getOrCreateBeyondId,
  currentVisitorCode,
  checkVisitorCode,
  issueStampCode,
  redeemStampCode,
  normaliseId,
  VISITOR_CODE_WINDOW_MS,
  type PresenceResult,
} from "./handshake";
import { makePostcard } from "./postcard";
import { DEMO, storageKey, demoInitialState, demoMemories, feedbackThemes } from "./demoMode";
import {
  type YouthState,
  type ReviewStatus,
  emptyYouth,
  demoYouth,
  trainingModules,
  recordHosting,
  approvedStory,
  ambassadorSummary,
  today,
} from "./youth";
import {
  places,
  businesses as seedBusinesses,
  opportunities as seedOpportunities,
  initialStamps,
  defaultStampDesign,
  sourceLinks,
  type Locale,
  type Role,
  type Stamp,
  type Business,
  type Opportunity,
  type Place,
  type StampDesign,
} from "./data";

type Page =
  | "home"
  | "discover"
  | "businesses"
  | "business-category"
  | "community"
  | "passport"
  | "guide"
  | "profile"
  | "business-dashboard"
  | "offerings"
  | "business-feedback"
  | "staff"
  | "ambassador-passport"
  | "admin";
type Notice = { id: number; message: string; kind?: "success" | "error" };
const STORAGE = storageKey("beyond-demo-v3");
const txt = (en: string, ar: string, l: Locale) => (l === "ar" ? ar : en);
const money = "AED";
type PrivateFeedback = {
  businessId: string;
  serviceRating: number;
  qualityRating: number;
  experienceRating: number;
  message: string;
  date: string;
};
const businessCategories = [
  {
    id: "Crafts & design",
    ar: "الحرف والتصميم",
    title: "Crafts & design",
    description: "Handmade pieces and creative keepsakes",
    arDescription: "قطع يدوية وتذكارات إبداعية",
    icon: Palette,
  },
  {
    id: "Food & drink",
    ar: "الطعام والمشروبات",
    title: "Food & drink",
    description: "Coffee, refreshments and local flavours",
    arDescription: "القهوة والمرطبات والنكهات المحلية",
    icon: Coffee,
  },
  {
    id: "Culture & workshops",
    ar: "الثقافة والورش",
    title: "Culture & workshops",
    description: "Heritage, making and learning experiences",
    arDescription: "التراث وصناعة الأشياء وتجارب التعلم",
    icon: BookOpen,
  },
  {
    id: "Fashion & accessories",
    ar: "الأزياء والإكسسوارات",
    title: "Fashion & accessories",
    description: "Wearable pieces and useful accessories",
    arDescription: "قطع قابلة للارتداء وإكسسوارات عملية",
    icon: ShoppingBag,
  },
  {
    id: "Experiences & services",
    ar: "التجارب والخدمات",
    title: "Experiences & services",
    description: "Guided activities and visitor services",
    arDescription: "أنشطة بإرشاد وخدمات للزوار",
    icon: Compass,
  },
  {
    id: "Beauty & wellness",
    ar: "الجمال والعافية",
    title: "Beauty & wellness",
    description: "Fragrance, care and wellbeing concepts",
    arDescription: "العطور والعناية ومفاهيم العافية",
    icon: Leaf,
  },
];
const destinationStampPresets: StampDesign[] = [
  {
    ...defaultStampDesign,
    ink: "#293460",
    accent: "#DF9A3A",
    template: "heritage",
    ringText: "LIWA OASIS · AL DHAFRA",
    centerText: "L",
  },
  {
    ...defaultStampDesign,
    ink: "#B25738",
    accent: "#E4A956",
    template: "botanical",
    ringText: "TAL MOREEB · LIWA",
    centerText: "M",
  },
  {
    ...defaultStampDesign,
    ink: "#2C3458",
    accent: "#E1A249",
    template: "geometric",
    ringText: "SIR BANI YAS · UAE",
    centerText: "S",
  },
  {
    ...defaultStampDesign,
    ink: "#BA5B3B",
    accent: "#E0C69F",
    template: "classic",
    ringText: "DELMA ISLAND · UAE",
    centerText: "D",
  },
  {
    ...defaultStampDesign,
    ink: "#B25738",
    accent: "#E3A754",
    template: "botanical",
    ringText: "AL MIRFA · COAST",
    centerText: "A",
  },
  {
    ...defaultStampDesign,
    ink: "#302C29",
    accent: "#D69B48",
    template: "geometric",
    ringText: "MADINAT ZAYED · UAE",
    centerText: "Z",
  },
];
const businessStampPalettes = [
  { ink: "#B25738", accent: "#E4A956", template: "botanical" as const },
  { ink: "#293460", accent: "#DF9A3A", template: "heritage" as const },
  { ink: "#2C3458", accent: "#E1A249", template: "geometric" as const },
  { ink: "#BA5B3B", accent: "#E0C69F", template: "classic" as const },
  { ink: "#B25738", accent: "#E3A754", template: "botanical" as const },
  { ink: "#302C29", accent: "#D69B48", template: "geometric" as const },
];
function readState() {
  try {
    const raw = localStorage.getItem(STORAGE) || (DEMO ? null : localStorage.getItem("beyond-demo-v2"));
    return raw ? JSON.parse(raw) : DEMO ? demoInitialState() : {};
  } catch {
    return {};
  }
}
function restoreOpportunities(stored: Opportunity[] | undefined): Opportunity[] {
  const saved = Array.isArray(stored) ? stored : [];
  const known = new Set(saved.map((item) => item.id));
  return [...saved, ...seedOpportunities.filter((item) => !known.has(item.id))];
}
function restoreBusinesses(stored: Business[] | undefined): Business[] {
  const saved = Array.isArray(stored) ? stored : [];
  const presets = seedBusinesses.map((business, index) => ({
    ...business,
    stampDesign: business.stampDesign || {
      ...defaultStampDesign,
      ...businessStampPalettes[index % businessStampPalettes.length],
      ringText: business.name.toUpperCase(),
    },
  }));
  const merged = saved.map((item) => {
    const seed = presets.find((candidate) => candidate.id === item.id);
    return {
      ...seed,
      ...item,
      stampDesign: item.stampDesign || seed?.stampDesign || { ...defaultStampDesign },
    } as Business;
  });
  const known = new Set(merged.map((item) => item.id));
  return [...merged, ...presets.filter((item) => !known.has(item.id))];
}

function restoreStampInventory(stored: Stamp[] | undefined, showcase: boolean): Stamp[] {
  const saved = Array.isArray(stored) ? stored : [];
  const inventory = initialStamps.map((template) => {
    const match = template.businessId
      ? saved.find((item) => item.businessId === template.businessId && item.earned) ||
        saved.find((item) => item.businessId === template.businessId)
      : saved.find((item) => !item.businessId && item.placeId === template.placeId && item.earned) ||
        saved.find((item) => !item.businessId && item.placeId === template.placeId);
    if (match)
      return {
        ...template,
        earned: Boolean(match.earned),
        date: match.earned ? match.date || "VISIT RECORDED" : "—",
        ambassadorId: match.earned ? match.ambassadorId || ambassadorFor(template.id)?.id : undefined,
      };
    return {
      ...template,
      earned: showcase ? template.earned : false,
      date: showcase && template.earned ? template.date || "SAMPLE VISIT" : "—",
      ambassadorId: showcase && template.earned ? ambassadorFor(template.id)?.id : undefined,
    };
  });
  const isKnown = (item: Stamp) =>
    initialStamps.some((template) =>
      template.businessId
        ? item.businessId === template.businessId
        : !item.businessId && item.placeId === template.placeId,
    );
  const extras = saved.filter((item) => !isKnown(item));
  return [...inventory, ...extras];
}
function StampArt({ stamp, small = false }: { stamp: Stamp; small?: boolean }) {
  const shape = stamp.shape || "circle";
  const mark =
    stamp.centerText || (stamp.businessId ? "B" : (stamp.title.trim().charAt(0) || "A").toUpperCase());
  const ringId = `beyond-ring-${useId().replace(/:/g, "")}`;
  return (
    <div
      className={`stamp-art ${shape} ${small ? "small" : ""} stamp-template-${stamp.template || "heritage"} stamp-border-${stamp.border || "single"}`}
      style={
        {
          "--ink": stamp.ink || "#293460",
          "--accent": stamp.accent || "#DF9938",
          "--tilt": `${stamp.rotation || 0}deg`,
        } as CSSProperties
      }
    >
      <svg className="stamp-ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id={ringId} d="M50 9 A41 41 0 1 1 49.99 9" />
        </defs>
        <text>
          <textPath href={`#${ringId}`} startOffset="50%" textAnchor="middle">
            {stamp.ringText || "BEYOND · AL DHAFRA"}
          </textPath>
        </text>
      </svg>
      <div className="stamp-inner">
        <span className="stamp-symbol">{mark}</span>
        <strong>{stamp.title}</strong>
        <span className="stamp-date">{stamp.date === "—" ? "VISIT AHEAD" : stamp.date}</span>
        <span className="stamp-bottom">بيوند · الظفرة</span>
      </div>
    </div>
  );
}
function App() {
  const saved = readState();
  const [locale, setLocale] = useState<Locale>(saved.locale || "en");
  const [role, setRole] = useState<Role>(saved.role || "visitor");
  const [page, setPage] = useState<Page>("home");
  const [showcase, setShowcase] = useState<boolean>(saved.showcase || false);
  const [stamps, setStamps] = useState<Stamp[]>(() =>
    restoreStampInventory(saved.stamps, saved.showcase === true),
  );
  const [biz, setBiz] = useState<Business[]>(() => restoreBusinesses(saved.biz));
  const [ops, setOps] = useState<Opportunity[]>(() => restoreOpportunities(saved.ops));
  const [applied, setApplied] = useState<string[]>(saved.applied || []);
  const [feedback, setFeedback] = useState<PrivateFeedback[]>(saved.feedback || []);
  const [feedbackBusinessId, setFeedbackBusinessId] = useState<string>(
    saved.feedbackBusinessId || seedBusinesses[0]?.id || "",
  );
  const [savedPlaces, setSavedPlaces] = useState<string[]>(saved.savedPlaces || []);
  const [placeSearch, setPlaceSearch] = useState("");
  const [placeCategory, setPlaceCategory] = useState("All");
  const [businessSearch, setBusinessSearch] = useState("");
  const [selectedBusinessCategory, setSelectedBusinessCategory] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [selectedBiz, setSelectedBiz] = useState<Business | null>(null);
  const [selectedStamp, setSelectedStamp] = useState<Stamp | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [passportPage, setPassportPage] = useState(0);
  const [stampTarget, setStampTarget] = useState<Business | null>(null);
  const [stampDraft, setStampDraft] = useState<StampDesign>({ ...defaultStampDesign });
  const [selectedOp, setSelectedOp] = useState<Opportunity | null>(null);
  const [modal, setModal] = useState<
    | "login"
    | "new-business"
    | "new-opportunity"
    | "feedback"
    | "stamp"
    | "application"
    | "stamp-designer"
    | "pass"
    | "reveal"
    | "postcard"
    | "propose"
    | "story"
    | null
  >(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [guideInput, setGuideInput] = useState("");
  const [guideMessages, setGuideMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    {
      from: "bot",
      text: "Hi! I’m your BEYOND guide. I can help with Al Dhafra places, local businesses, youth opportunities and your passport.",
    },
  ]);
  const [visitorCode, setVisitorCode] = useState("7264 1802");
  const [scanCode, setScanCode] = useState("");
  const [beyondId] = useState(() => getOrCreateBeyondId());
  // Youth layer: ambassador passport and role proposals (this device only, no visitor identities)
  const YOUTH_KEY = storageKey("beyond-youth");
  const [youth, setYouth] = useState<YouthState>(() => {
    try {
      const raw = localStorage.getItem(YOUTH_KEY);
      if (raw) return { ...emptyYouth(), ...JSON.parse(raw) };
    } catch {
      /* ignore */
    }
    return DEMO ? demoYouth() : emptyYouth();
  });
  const emptyProposal = {
    title: "",
    what: "",
    why: "",
    place: "",
    skills: "",
    availability: "",
    under18: false,
    guardianAware: false,
  };
  const [proposalDraft, setProposalDraft] = useState(emptyProposal);
  const [storyDraft, setStoryDraft] = useState({ stampId: "", story: "", arStory: "" });
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [memories, setMemories] = useState<Memory[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey("beyond-memories"));
      return raw ? JSON.parse(raw) : DEMO ? demoMemories() : [];
    } catch {
      return [];
    }
  });
  const [now, setNow] = useState(() => Date.now());
  const [deskAmbassadorId, setDeskAmbassadorId] = useState<string>(
    saved.deskAmbassadorId || ambassadors[0].id,
  );
  const [deskVisitorId, setDeskVisitorId] = useState("");
  const [deskCode, setDeskCode] = useState("");
  const [deskResult, setDeskResult] = useState<PresenceResult | null>(null);
  const [deskVerifiedId, setDeskVerifiedId] = useState<string | null>(null);
  const [deskIssued, setDeskIssued] = useState<{ stampId: string; code: string } | null>(null);
  const [receiveCode, setReceiveCode] = useState("");
  const [receiveError, setReceiveError] = useState("");
  const [revealId, setRevealId] = useState<string | null>(null);
  const [revealBefore, setRevealBefore] = useState<string[]>([]);
  const [memoryDraft, setMemoryDraft] = useState<{ rating: number; note: string; photo?: string }>({
    rating: 0,
    note: "",
  });
  const [postcardUrl, setPostcardUrl] = useState<string | null>(null);
  const [newItem, setNewItem] = useState<{
    name: string;
    ar: string;
    category: string;
    area: string;
    description: string;
    price: string;
    contact: BusinessContact;
    stampDesign: StampDesign;
  }>({
    name: "",
    ar: "",
    category: "Crafts & design",
    area: "Liwa Village",
    description: "",
    price: "",
    contact: {},
    stampDesign: { ...defaultStampDesign },
  });
  const [newOp, setNewOp] = useState<{
    title: string;
    arTitle: string;
    kind: string;
    area: string;
    date: string;
    description: string;
    skills: string;
    supervisor: string;
    eligibility: string;
    safeguardingPlan: string;
  }>({
    title: "",
    arTitle: "",
    kind: "Hosting",
    area: "Liwa Village",
    date: "",
    description: "",
    skills: "",
    supervisor: "",
    eligibility: "",
    safeguardingPlan: "",
  });
  const isAr = locale === "ar";
  const dir = isAr ? "rtl" : "ltr";
  useEffect(() => {
    if (DEMO) document.title = "BEYOND · Presentation demo";
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale === "ar" ? "ar" : "en";
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  useEffect(() => {
    setGalleryIndex(0);
  }, [selectedPlace?.id]);
  useEffect(() => {
    localStorage.setItem(
      STORAGE,
      JSON.stringify({
        locale,
        role,
        stamps,
        biz,
        ops,
        applied,
        feedback,
        feedbackBusinessId,
        savedPlaces,
        showcase,
        deskAmbassadorId,
      }),
    );
  }, [locale, role, stamps, biz, ops, applied, feedback, feedbackBusinessId, savedPlaces, showcase, deskAmbassadorId]);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey("beyond-memories"), JSON.stringify(memories));
      localStorage.setItem(YOUTH_KEY, JSON.stringify(youth));
    } catch {
      /* quota handled when saving */
    }
  }, [memories, youth]);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const panel = document.querySelector<HTMLElement>(".chat-messages");
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [guideMessages]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(null), 3400);
      return () => clearTimeout(t);
    }
  }, [notice]);
  useEffect(() => {
    const dialog = document.querySelector<HTMLElement>('.overlay [role=\"dialog\"]');
    if (!dialog) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.setAttribute("tabindex", "-1");
    const focusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])',
        ),
      ).filter((el) => !el.hasAttribute("hidden") && el.getAttribute("aria-hidden") !== "true");
    const first = focusable()[0];
    (first || dialog).focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModal(null);
        setSelectedBiz(null);
        setSelectedPlace(null);
        setSelectedStamp(null);
        setSelectedOp(null);
        return;
      }
      if (event.key === "Tab") {
        const items = focusable();
        if (!items.length) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const firstItem = items[0],
          lastItem = items[items.length - 1];
        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault();
          lastItem.focus();
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault();
          firstItem.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [modal, selectedBiz?.id, selectedPlace?.id, selectedStamp?.id, selectedOp?.id]);
  const t = (en: string, ar: string) => txt(en, ar, locale);
  useEffect(() => {
    if (guideMessages.length === 1) {
      setGuideMessages([
        {
          from: "bot",
          text: t(
            "Hi! I’m your BEYOND guide. I can help with Al Dhafra places, local businesses, youth opportunities and your passport.",
            "مرحباً! أنا مرشد بيوند. يمكنني مساعدتك في معرفة أماكن الظفرة والأعمال المحلية وفرص الشباب وجوازك.",
          ),
        },
      ]);
    }
  }, [locale]);
  const earned = stamps.filter((s) => s.earned);
  const destinationStamps = stamps
    .filter((s) => !s.businessId)
    .map((st, index) => ({
      ...st,
      ...destinationStampPresets[index % destinationStampPresets.length],
      shape: st.shape || destinationStampPresets[index % destinationStampPresets.length].shape,
    }));
  const businessStamps = stamps
    .filter((s) => s.businessId)
    .map((st) => {
      const owner = biz.find((b) => b.id === st.businessId);
      return { ...st, ...(owner?.stampDesign || defaultStampDesign) };
    });
  const destinationPageCount = Math.max(1, Math.ceil(destinationStamps.length / 3));
  const businessPageCount = Math.max(1, Math.ceil(businessStamps.length / 3));
  const passportPageCount = 1 + destinationPageCount + businessPageCount;
  const currentPlaceGallery = selectedPlace?.gallery?.length
    ? selectedPlace.gallery
    : selectedPlace
      ? [
          {
            src: selectedPlace.image,
            caption: selectedPlace.name,
            arCaption: selectedPlace.ar,
            credit: selectedPlace.source,
            sourceUrl: selectedPlace.sourceUrl || "#",
          },
        ]
      : [];
  const activeGalleryImage =
    currentPlaceGallery[Math.min(galleryIndex, Math.max(0, currentPlaceGallery.length - 1))];
  const filteredPlaces = useMemo(
    () =>
      places.filter(
        (p) =>
          (placeCategory === "All" ||
            p.type.toLowerCase().includes(placeCategory.toLowerCase()) ||
            p.area.toLowerCase().includes(placeCategory.toLowerCase())) &&
          `${p.name} ${p.ar} ${p.area} ${p.type}`.toLowerCase().includes(placeSearch.toLowerCase()),
      ),
    [placeCategory, placeSearch],
  );
  const publicBusinesses = useMemo(() => biz.filter((b) => b.verified), [biz]);
  const filteredBiz = useMemo(
    () =>
      publicBusinesses.filter(
        (b) =>
          (!selectedBusinessCategory || b.category === selectedBusinessCategory) &&
          `${b.name} ${b.ar} ${b.area}`.toLowerCase().includes(businessSearch.toLowerCase()),
      ),
    [publicBusinesses, selectedBusinessCategory, businessSearch],
  );
  const openOps = useMemo(() => ops.filter((o) => o.status === "open"), [ops]);
  const selectedBusinessFeedback = useMemo(
    () => feedback.filter((f) => f.businessId === feedbackBusinessId),
    [feedback, feedbackBusinessId],
  );
  const feedbackSnapshot = useMemo(() => {
    if (!selectedBusinessFeedback.length) return null;
    const areas = [
      {
        key: "service",
        label: txt("Service", "الخدمة", locale),
        average:
          selectedBusinessFeedback.reduce((sum, f) => sum + f.serviceRating, 0) /
          selectedBusinessFeedback.length,
      },
      {
        key: "quality",
        label: txt("Quality", "الجودة", locale),
        average:
          selectedBusinessFeedback.reduce((sum, f) => sum + f.qualityRating, 0) /
          selectedBusinessFeedback.length,
      },
      {
        key: "experience",
        label: txt("Experience", "التجربة", locale),
        average:
          selectedBusinessFeedback.reduce((sum, f) => sum + f.experienceRating, 0) /
          selectedBusinessFeedback.length,
      },
    ];
    const sorted = [...areas].sort((a, b) => b.average - a.average);
    return {
      count: selectedBusinessFeedback.length,
      areas,
      best: sorted[0],
      focus: sorted[sorted.length - 1],
    };
  }, [selectedBusinessFeedback, locale]);
  const go = (p: Page) => {
    setPage(p);
    setMenuOpen(false);
    setSelectedPlace(null);
    setSelectedBiz(null);
    if (p === "businesses") setSelectedBusinessCategory(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const notify = (message: string, kind: "success" | "error" = "success") =>
    setNotice({ id: Date.now(), message, kind });
  const navItems: { id: Page; label: string; ar: string; icon: any; roles: Role[] }[] = [
    { id: "home", label: "Overview", ar: "الرئيسية", icon: Compass, roles: ["visitor"] },
    { id: "discover", label: "Explore places", ar: "استكشف الأماكن", icon: MapPinned, roles: ["visitor"] },
    { id: "businesses", label: "Local businesses", ar: "الأعمال المحلية", icon: Store, roles: ["visitor"] },
    {
      id: "community",
      label: "Youth opportunities",
      ar: "فرص الشباب",
      icon: Users,
      roles: ["visitor", "youth"],
    },
    { id: "passport", label: "My passport", ar: "جوازي", icon: BookOpen, roles: ["visitor", "youth"] },
    { id: "guide", label: "Ask BEYOND", ar: "اسأل بيوند", icon: Sparkles, roles: ["visitor", "youth"] },
    {
      id: "business-dashboard",
      label: "Business overview",
      ar: "لوحة الأعمال",
      icon: LayoutDashboard,
      roles: ["business"],
    },
    {
      id: "offerings",
      label: "Products & experiences",
      ar: "المنتجات والتجارب",
      icon: Store,
      roles: ["business"],
    },
    {
      id: "business-feedback",
      label: "Visitor feedback",
      ar: "آراء الزوار",
      icon: MessageCircle,
      roles: ["business"],
    },
    { id: "staff", label: "Ambassador desk", ar: "مكتب السفير", icon: QrCode, roles: ["staff"] },
    { id: "ambassador-passport", label: "Ambassador passport", ar: "جواز السفير", icon: Award, roles: ["staff"] },
    { id: "admin", label: "Admin review", ar: "مراجعة الإدارة", icon: ShieldCheck, roles: ["admin"] },
    {
      id: "profile",
      label: "My profile",
      ar: "ملفي",
      icon: UserRound,
      roles: ["visitor", "business", "youth", "staff", "admin"],
    },
  ];
  const visibleNav = navItems.filter((n) => n.roles.includes(role));
  const switchRole = (r: Role) => {
    setRole(r);
    go(
      r === "visitor"
        ? "home"
        : r === "business"
          ? "business-dashboard"
          : r === "staff"
            ? "staff"
            : r === "admin"
              ? "admin"
              : "community",
    );
    
  };
  const stampDate = () =>
    new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
  // ---------- Encounters: "Places show. People tell." ----------
  const styledStamps = [...destinationStamps, ...businessStamps];
  const styledStamp = (id: string) => styledStamps.find((s) => s.id === id);
  const stampName = (id: string) => {
    const st = styledStamp(id);
    return st ? (isAr ? st.arTitle : st.title) : id;
  };
  const visitorCodeNow = currentVisitorCode(beyondId, now);
  const secondsLeft = Math.max(0, Math.ceil((visitorCodeNow.expiresAt - now) / 1000));
  const earnedIds = earned.map((s) => s.id);
  const metAmbassadorIds = earned
    .map((s) => s.ambassadorId || ambassadorFor(s.id)?.id || "")
    .filter(Boolean);
  const unlockedAchievementIds = achievements
    .filter((a) => a.test({ earnedIds, ambassadorIds: metAmbassadorIds, memories }))
    .map((a) => a.id);
  const trailProgress = trails.map((tr) => ({
    ...tr,
    done: tr.stampIds.filter((id) => earnedIds.includes(id)).length,
  }));
  const nextEncounterId = (() => {
    const open = trailProgress
      .filter((tr) => tr.done < tr.stampIds.length)
      .sort((a, b) => b.done / b.stampIds.length - a.done / a.stampIds.length);
    for (const tr of open) {
      const id = tr.stampIds.find((x) => !earnedIds.includes(x));
      if (id) return id;
    }
    return null;
  })();
  const memoryFor = (id: string) => memories.find((m) => m.stampId === id);
  const openStampDetails = (id: string) => {
    const st = styledStamp(id);
    if (!st) return;
    setSelectedStamp(st);
    const existing = memoryFor(id);
    setMemoryDraft(existing ? { rating: existing.rating, note: existing.note, photo: existing.photo } : { rating: 0, note: "" });
    setModal("stamp");
  };
  const collectStamp = (stampId: string, ambassadorId: string) => {
    setStamps((prev) =>
      prev.map((s) =>
        s.id === stampId
          ? { ...s, earned: true, date: s.earned ? s.date : stampDate(), ambassadorId: s.ambassadorId || ambassadorId }
          : s,
      ),
    );
    setRevealId(stampId);
    setRevealBefore(unlockedAchievementIds);
    setMemoryDraft({ rating: 0, note: "" });
    setModal("reveal");
  };
  // Businesses approved after launch have no assigned ambassador yet; any ambassador may host them.
  const unassignedStampIds = stamps.filter((s) => s.businessId && !ambassadorFor(s.id)).map((s) => s.id);
  const redeem = (raw: string) => {
    const candidates = ambassadors.flatMap((a) =>
      [...a.stampIds, ...unassignedStampIds].map((stampId) => ({ stampId, ambassadorId: a.id })),
    );
    const match = redeemStampCode(beyondId, raw, candidates);
    if (!match) {
      setReceiveError(
        t(
          "That code doesn't match this passport. Check the characters, or ask the ambassador to issue it again for your BEYOND ID.",
          "هذا الرمز لا يطابق هذا الجواز. تحقق من الأحرف، أو اطلب من السفير إصداره مجدداً لمعرّف بيوند الخاص بك.",
        ),
      );
      return;
    }
    setReceiveError("");
    setReceiveCode("");
    if (stamps.find((s) => s.id === match.stampId)?.earned) {
      notify(t("This encounter is already in your passport.", "هذا اللقاء موجود بالفعل في جوازك."));
      openStampDetails(match.stampId);
      return;
    }
    collectStamp(match.stampId, match.ambassadorId);
  };
  // Ambassador desk
  const deskAmbassador = ambassadorById(deskAmbassadorId) || ambassadors[0];
  const storyFor = (id: string) => {
    const base = encounterStories[id];
    const own = approvedStory(youth, id);
    return own && base ? { ...base, story: own.story, arStory: own.arStory || own.story } : base;
  };
  const reviewProposal = (id: string, status: ReviewStatus) => {
    const note = (reviewNotes[id] || "").trim();
    if (status === "declined" && !note) {
      notify(t("Please add a short, kind reason before declining.", "يرجى كتابة سبب قصير ولطيف قبل الرفض."), "error");
      return;
    }
    setYouth((s) => ({ ...s, proposals: s.proposals.map((p) => (p.id === id ? { ...p, status, note } : p)) }));
    notify(status === "approved" ? t("Proposal approved. It now appears on the Youth page.", "تمت الموافقة على المقترح وأصبح ظاهراً في صفحة الشباب.") : t("Proposal declined with your note.", "تم رفض المقترح مع ملاحظتك."));
  };
  const reviewStory = (id: string, status: ReviewStatus) => {
    const note = (reviewNotes[id] || "").trim();
    if (status === "declined" && !note) {
      notify(t("Please add a short, kind reason before declining.", "يرجى كتابة سبب قصير ولطيف قبل الرفض."), "error");
      return;
    }
    setYouth((s) => ({ ...s, stories: s.stories.map((x) => (x.id === id ? { ...x, status, note } : x)) }));
    notify(status === "approved" ? t("Story approved. Visitors now unlock it at this encounter.", "تمت الموافقة على الحكاية وسيفتحها الزوار في هذا اللقاء.") : t("Story returned with your note.", "أُعيدت الحكاية مع ملاحظتك."));
  };
  const resetDesk = () => {
    setDeskVisitorId("");
    setDeskCode("");
    setDeskResult(null);
    setDeskVerifiedId(null);
    setDeskIssued(null);
  };
  const verifyVisitor = () => {
    const result = checkVisitorCode(deskVisitorId, deskCode, Date.now());
    setDeskResult(result);
    setDeskIssued(null);
    setDeskVerifiedId(result === "valid" ? normaliseId(deskVisitorId) : null);
  };
  const fillThisDeviceVisitor = () => {
    setDeskVisitorId(beyondId);
    setDeskCode(currentVisitorCode(beyondId).code);
    setDeskResult(null);
    setDeskVerifiedId(null);
    setDeskIssued(null);
  };
  const issueForVisitor = (stampId: string) => {
    if (!deskVerifiedId) return;
    setDeskIssued({ stampId, code: issueStampCode(deskVerifiedId, stampId, deskAmbassador.id) });
    setYouth((s) => recordHosting(s, deskAmbassador.id, stampId));
  };
  const deliverOnThisDevice = () => {
    if (!deskIssued) return;
    const code = deskIssued.code;
    resetDesk();
    setRole("visitor");
    setPage("passport");
    window.scrollTo({ top: 0 });
    redeem(code);
  };
  // Memories (stored only on this device)
  const pickPhoto = (file?: File) => {
    if (!file) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      setMemoryDraft((d) => ({ ...d, photo: canvas.toDataURL("image/jpeg", 0.72) }));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      notify(t("That photo couldn't be read. Try a JPEG or PNG.", "تعذرت قراءة الصورة. جرّب صيغة JPEG أو PNG."), "error");
    };
    img.src = url;
  };
  const saveMemory = (stampId: string) => {
    if (!memoryDraft.rating && !memoryDraft.note.trim() && !memoryDraft.photo) {
      notify(t("Add a rating, a few words or a photo first.", "أضف تقييماً أو بضع كلمات أو صورة أولاً."), "error");
      return;
    }
    const entry: Memory = {
      stampId,
      rating: memoryDraft.rating,
      note: memoryDraft.note.trim(),
      photo: memoryDraft.photo,
      date: stampDate(),
    };
    const next = [entry, ...memories.filter((m) => m.stampId !== stampId)];
    try {
      localStorage.setItem(storageKey("beyond-memories"), JSON.stringify(next));
    } catch {
      notify(
        t(
          "This device's storage is full, so the memory was not saved. Try again without a photo.",
          "مساحة التخزين على هذا الجهاز ممتلئة، لذا لم تُحفظ الذكرى. حاول مجدداً دون صورة.",
        ),
        "error",
      );
      return;
    }
    setMemories(next);
    setModal(null);
    notify(t("Memory saved on this device.", "تم حفظ الذكرى على هذا الجهاز."));
  };
  const openPostcard = async () => {
    if (!earned.length) {
      notify(t("Collect your first encounter to create a postcard.", "اجمع أول لقاء لتصنع بطاقتك."), "error");
      return;
    }
    const url = await makePostcard({
      locale,
      encounters: earned.map((s) => {
        const amb = ambassadorById(s.ambassadorId) || ambassadorFor(s.id);
        return { title: isAr ? s.arTitle : s.title, with: amb ? (isAr ? amb.ar : amb.name) : "" };
      }),
      trailsDone: trailProgress.filter((tr) => tr.done === tr.stampIds.length).map((tr) => (isAr ? tr.ar : tr.title)),
      photo: memories.find((m) => m.photo)?.photo,
    });
    setPostcardUrl(url);
    setModal("postcard");
  };
  const answerGuide = (raw: string) => {
    const q = raw.toLowerCase().trim();
    if (
      /^(hi|hello|hey|good morning|good afternoon|good evening)(\s+there)?[!.?]*$|^(مرحبا|مرحباً|السلام عليكم|هلا)[!.؟?]*$/.test(
        q,
      )
    )
      return t(
        "Hi! Good to have you here. I can help you explore Al Dhafra, understand the BEYOND passport, find local businesses, or learn about supervised youth opportunities.",
        "مرحباً! يسعدني وجودك هنا. يمكنني مساعدتك في استكشاف الظفرة وفهم جواز بيوند والعثور على الأعمال المحلية أو معرفة فرص الشباب الخاضعة للإشراف.",
      );
    if (/how are you|how r u|how are u|how r you|how's it going|how is it going|كيف حالك/.test(q))
      return t(
        "I’m doing well, thank you for asking. I’m here as your BEYOND guide. Are you curious about a place, a local business, the passport, or youth opportunities?",
        "أنا بخير، شكراً لسؤالك. أنا هنا كمرشد بيوند. هل تود معرفة المزيد عن مكان أو نشاط محلي أو الجواز أو فرص الشباب؟",
      );
    if (/what('?s| is) up|how are things|كيف الأمور/.test(q))
      return t(
        "All set here. What would you like to explore in Al Dhafra?",
        "كل شيء على ما يرام. ماذا تود أن تستكشف في الظفرة؟",
      );
    if (/thank you|thanks|شكراً|شكرا/.test(q))
      return t(
        "You’re welcome. I’m here whenever you need help finding your next Al Dhafra story.",
        "على الرحب والسعة. أنا هنا لمساعدتك في العثور على حكايتك التالية في الظفرة.",
      );
    if (/are you (ai|a bot)|are you real|من صنعك|هل أنت ذكاء اصطناعي|هل أنت روبوت/.test(q))
      return t(
        "I’m the BEYOND Guide prototype. My answers are selected from a curated set of bilingual rules and project information; I am not connected to a live generative AI service.",
        "أنا نموذج مرشد بيوند. أختار إجاباتي من مجموعة مختارة من القواعد والمعلومات ثنائية اللغة؛ ولست متصلاً بخدمة ذكاء اصطناعي توليدي مباشرة.",
      );
    if (/who are you|what are you|what is beyond|من أنت|ما هي بيوند|ما هو بيوند/.test(q))
      return t(
        "I’m the BEYOND guide. BEYOND connects visitors with Al Dhafra’s places, local businesses and community stories. The passport ties those experiences together through stamps collected after in-person visits.",
        "أنا مرشد بيوند. تربط بيوند الزوار بأماكن الظفرة وأعمالها المحلية وحكايات مجتمعها. ويربط الجواز هذه التجارب من خلال الأختام التي تُجمع بعد الزيارات الحضورية.",
      );
    const matchedBusiness = biz.find((b) => q.includes(b.name.toLowerCase()) || q.includes(b.ar));
    if (matchedBusiness)
      return t(
        `${matchedBusiness.name} is an illustrative demo listing in ${matchedBusiness.area}. ${matchedBusiness.description} It is not a confirmed festival vendor.`,
        `${matchedBusiness.ar} قائمة تجريبية توضيحية في ${matchedBusiness.area}. ${matchedBusiness.arDescription} وهي ليست جهة مشاركة مؤكدة في المهرجان.`,
      );
    const matchedPlace = places.find((p) => q.includes(p.name.toLowerCase()) || q.includes(p.ar));
    if (matchedPlace)
      return t(
        `${matchedPlace.name}: ${matchedPlace.description} Open its Discovery card for the official source and map-search link.`,
        `${matchedPlace.ar}: ${matchedPlace.arDescription} افتح بطاقة الوجهة في قسم الاستكشاف للوصول إلى المصدر الرسمي ورابط الخريطة.`,
      );
    if (/liwa village|قرية ليوا/.test(q))
      return t(
        "Liwa Village is the festival’s visitor hub. The official programme describes a mix of heritage experiences, workshops, food, entertainment and family activities. Check the live festival programme for what is running on your visit date.",
        "قرية ليوا هي مركز الزوار في المهرجان. ويصف البرنامج الرسمي مزيجاً من التجارب التراثية والورش والطعام والترفيه والأنشطة العائلية. تحقق من البرنامج المباشر لمعرفة ما سيكون متاحاً في تاريخ زيارتك.",
      );
    const matchedArea = places.find((p) => q.includes(p.area.toLowerCase()) || q.includes(p.arArea));
    if (matchedArea)
      return t(
        `${matchedArea.area} is the area for ${matchedArea.name}. ${matchedArea.description} Check the linked official source before travelling.`,
        `${matchedArea.arArea} هي منطقة ${matchedArea.ar}. ${matchedArea.arDescription} راجع المصدر الرسمي قبل السفر.`,
      );
    if (
      /how (do|can) i (get|collect|earn)|how does.*stamp|collect a stamp|claim.*stamp|passport|stamp|جواز|ختم|كيف.*اجمع/.test(
        q,
      )
    )
      return t(
        "Every BEYOND stamp is an encounter. Visit a place or local maker, meet the ambassador there, and show them your BEYOND ID and 6-digit code from the Passport. They give you a stamp code; enter it and the stamp unlocks their story. In this prototype the codes are verified on the devices, without a server.",
        "كل ختم في بيوند هو لقاء. زُر مكاناً أو صانعاً محلياً، وقابل السفير هناك، وأظهر له معرّف بيوند والرمز المكوّن من 6 أرقام من صفحة الجواز. سيعطيك رمز ختم؛ أدخله ليُفتح الختم وحكاية السفير. في هذا النموذج يتم التحقق من الرموز على الأجهزة دون خادم.",
      );
    if (/business|shop|store|maker|craft|coffee|food|restaurant|قهوة|مطعم|متجر|أعمال|حرف|أين.*أشتري/.test(q))
      return t(
        "Open Businesses to browse the categories first. Choose a category to see its listings, then open an individual business profile for its offerings, location, hours notes and passport-stamp instructions. All current listings are illustrative demo examples, not confirmed festival vendors.",
        "افتح قسم الأعمال لتصفح التصنيفات أولاً. اختر تصنيفاً لعرض القوائم، ثم افتح ملف النشاط لمعرفة العروض والموقع وملاحظات ساعات العمل وتعليمات ختم الجواز. جميع القوائم الحالية أمثلة تجريبية توضيحية وليست جهات مشاركة مؤكدة في المهرجان.",
      );
    if (/youth|volunteer|opportunit|job|role|فرص|الشباب|تطوع|مشاركة/.test(q))
      return t(
        "Open Youth to see supervised role concepts such as visitor hosting, welcome support and storytelling. The examples here are not live vacancies. Real participation needs programme approval, eligibility checks, an identified adult supervisor and guardian steps where required.",
        "افتح قسم الشباب للاطلاع على أفكار أدوار خاضعة للإشراف، مثل استضافة الزوار ودعم الاستقبال ورواية القصص. الأمثلة هنا ليست شواغر فعلية. تتطلب المشاركة الحقيقية موافقة البرنامج والتحقق من الأهلية ومشرفاً بالغاً محدداً وإجراءات ولي الأمر عند الحاجة.",
      );
    if (/where|direction|how do i get|location|وين|أين|الاتجاهات/.test(q))
      return t(
        "I can explain where a destination is, but I cannot see your live location or calculate live directions in this demo. Open Discovery, select a destination and use its map link. Check the route and local access information before travelling.",
        "يمكنني شرح موقع الوجهة، لكن لا أستطيع رؤية موقعك المباشر أو حساب الاتجاهات الحية في هذا العرض. افتح قسم الاستكشاف واختر وجهة واستخدم رابط الخريطة. تحقق من الطريق ومعلومات الوصول المحلية قبل السفر.",
      );
    if (/coast|beach|sea|شاطئ|بحر|المرفأ/.test(q))
      return t(
        "For a coastal visit, look at Al Mirfa and Delma Island. Al Mirfa is suited to a relaxed shoreline visit; Delma adds pearling and island heritage. Confirm weather, access and ferry schedules before travelling.",
        "للزيارة الساحلية، تعرّف إلى المرفأ وجزيرة دلما. يناسب المرفأ زيارة هادئة للشاطئ، بينما تضيف دلما تجربة تراث اللؤلؤ والجزر. تحقق من الطقس وإمكانية الوصول ومواعيد العبّارات قبل السفر.",
      );
    if (/wild|animal|nature|wildlife|حيوان|طبيعة/.test(q))
      return t(
        "Sir Bani Yas Island is known for protected wildlife, archaeological sites and marine habitats. Visitor access and activities are arranged through approved operators, so check current availability before planning.",
        "تشتهر جزيرة صير بني ياس بالحياة البرية المحمية والمواقع الأثرية والموائل البحرية. تُنظم الزيارات والأنشطة عبر جهات معتمدة، لذا تحقق من التوافر الحالي قبل التخطيط.",
      );
    if (/moreeb|dune|desert|تل مرعب|كثبان|صحراء/.test(q))
      return t(
        "Tal Moreeb is a landmark dune in the Liwa area, known for its steep slope and wide desert views. Organised festival activities are seasonal; check official schedules and access information before travelling.",
        "تل مرعب كثيب بارز في منطقة ليوا، يشتهر بانحداره وإطلالاته الصحراوية الواسعة. الأنشطة المنظمة خلال المهرجان موسمية؛ تحقق من الجداول الرسمية ومعلومات الوصول قبل السفر.",
      );
    if (/fort|heritage|history|تراث|تاريخ|حصن|سدو|لؤلؤ/.test(q))
      return t(
        "Al Dhafra’s heritage includes oasis life, date cultivation, forts, pearling and maritime traditions. Open Discovery to explore the destination notes and their listed sources.",
        "يشمل تراث الظفرة حياة الواحات وزراعة التمور والحصون واللؤلؤ والتقاليد البحرية. افتح قسم الاستكشاف لقراءة نبذات الوجهات ومصادرها.",
      );
    if (/what can i do|things to do|activities|family activities|ماذا أفعل|أنشطة|فعاليات/.test(q))
      return t(
        "The best choice depends on the area and date. Liwa can offer heritage experiences, workshops and festival activities when scheduled; Al Mirfa is a coastal option; Sir Bani Yas has operator-led nature experiences. Availability changes, so check official schedules and operators before travelling.",
        "يعتمد الخيار الأنسب على المنطقة والتاريخ. قد تقدم ليوا تجارب تراثية وورشاً وأنشطة مهرجان عند جدولتها؛ والمرفأ خيار ساحلي؛ وتضم صير بني ياس تجارب طبيعية عبر مشغلين معتمدين. يتغير التوافر، لذا تحقق من الجداول الرسمية والجهات المشغلة قبل السفر.",
      );
    if (/festival|liwa festival|مهرجان ليوا|مهرجان/.test(q))
      return t(
        "Liwa Festival is a seasonal event in Al Dhafra. Its programme can include cultural activities, entertainment and motorsport, but schedules and access details change. Check the official festival channels before planning a visit.",
        "مهرجان ليوا فعالية موسمية في الظفرة. وقد يتضمن برنامجه أنشطة ثقافية وترفيهية ورياضات المحركات، لكن الجداول ومعلومات الوصول تتغير. تحقق من القنوات الرسمية للمهرجان قبل التخطيط للزيارة.",
      );
    return t(
      "I don’t have a reliable answer to that specific question in this curated demo, and I don’t want to make something up. I can help with the BEYOND passport, Al Dhafra destinations, local business categories, youth role concepts or Liwa Festival basics.",
      "لا تتوفر لدي إجابة موثوقة عن هذا السؤال تحديداً في هذا العرض المختار، ولا أريد اختلاق معلومة. يمكنني المساعدة بشأن جواز بيوند ووجهات الظفرة وتصنيفات الأعمال المحلية وأفكار أدوار الشباب أو معلومات مهرجان ليوا الأساسية.",
    );
  };
  const sendGuideMessage = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    setGuideMessages((m) => [...m, { from: "user", text: q }, { from: "bot", text: answerGuide(q) }]);
    setGuideInput("");
  };
  const sendGuide = () => sendGuideMessage(guideInput);

  const openStampDesigner = (business: Business) => {
    setStampTarget(business);
    setStampDraft({ ...defaultStampDesign, ...business.stampDesign });
    setModal("stamp-designer");
  };
  const saveStampDesign = () => {
    if (!stampTarget) return;
    const design = { ...stampDraft };
    setBiz((v) => v.map((b) => (b.id === stampTarget.id ? { ...b, stampDesign: design } : b)));
    setStamps((v) =>
      v.map((st) =>
        st.businessId === stampTarget.id
          ? {
              ...st,
              shape: design.shape,
              ink: design.ink,
              accent: design.accent,
              template: design.template,
              ringText: design.ringText,
              centerText: design.centerText,
              border: design.border,
            }
          : st,
      ),
    );
    setSelectedBiz((v) => (v?.id === stampTarget.id ? { ...v, stampDesign: design } : v));
    setModal(null);
    notify(t("Your passport stamp design has been saved.", "تم حفظ تصميم ختم جواز نشاطك."));
  };
  const addBusiness = () => {
    if (
      !newItem.name.trim() ||
      !newItem.ar.trim() ||
      !newItem.category.trim() ||
      !newItem.area.trim() ||
      !newItem.description.trim() ||
      !newItem.price.trim()
    ) {
      notify(
        t(
          "Complete all business details, including the first product price.",
          "أكمل بيانات النشاط، بما في ذلك سعر المنتج الأول.",
        ),
        "error",
      );
      return;
    }
    const badContact = invalidContactFields(newItem.contact);
    if (badContact.length) {
      const names = badContact.map((k) => contactKinds.find((x) => x.kind === k)!).map((x) => t(x.en, x.ar));
      notify(
        t(`Check these contact details: ${names.join(", ")}.`, `تحقق من بيانات التواصل: ${names.join("، ")}.`),
        "error",
      );
      return;
    }
    const id = `b-${Date.now()}`;
    const b: Business = {
      id,
      name: newItem.name.trim(),
      ar: newItem.ar.trim(),
      category: newItem.category,
      area: newItem.area.trim(),
      description: newItem.description.trim(),
      arDescription: "ملف النشاط بانتظار المراجعة.",
      image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=80",
      verified: false,
      youthLed: false,
      hours: "Not provided",
      phone: "",
      contact: cleanContact(newItem.contact),
      stampDesign: { ...newItem.stampDesign },
      items: [
        {
          id: `i-${Date.now()}`,
          name: newItem.name.trim(),
          ar: newItem.ar.trim(),
          price: newItem.price.trim(),
          type: "First product",
        },
      ],
    };
    setBiz((v) => [b, ...v]);
    setNewItem({
      name: "",
      ar: "",
      category: "Crafts & design",
      area: "Liwa Village",
      description: "",
      price: "",
      contact: {},
      stampDesign: { ...defaultStampDesign },
    });
    setModal(null);
    notify(
      t(
        "Business draft saved locally and marked for admin review.",
        "تم حفظ مسودة النشاط محلياً وإرسالها للمراجعة الإدارية.",
      ),
    );
  };
  const addOpportunity = () => {
    if (
      !newOp.title.trim() ||
      !newOp.description.trim() ||
      !newOp.supervisor.trim() ||
      !newOp.eligibility.trim() ||
      !newOp.safeguardingPlan.trim()
    ) {
      notify(
        t(
          "Complete the title, description, supervisor, eligibility and safeguarding plan.",
          "أكمل العنوان والوصف والمشرف والأهلية وخطة السلامة.",
        ),
        "error",
      );
      return;
    }
    setOps((v) => [
      {
        id: `o-${Date.now()}`,
        title: newOp.title,
        arTitle: newOp.arTitle || newOp.title,
        kind: newOp.kind,
        area: newOp.area,
        date: newOp.date || "To be confirmed",
        description: newOp.description,
        arDescription: "الوصف قيد المراجعة.",
        skills: newOp.skills,
        supervisor: newOp.supervisor,
        eligibility: newOp.eligibility,
        safeguardingPlan: newOp.safeguardingPlan,
        status: "draft",
        applications: 0,
        isDemo: true,
      },
      ...v,
    ]);
    setModal(null);
    setNewOp({
      title: "",
      arTitle: "",
      kind: "Hosting",
      area: "Liwa Village",
      date: "",
      description: "",
      skills: "",
      supervisor: "",
      eligibility: "",
      safeguardingPlan: "",
    });
    notify(
      t(
        "Opportunity saved as a local draft for admin review.",
        "تم حفظ الفرصة كمسودة محلية لمراجعة الإدارة.",
      ),
    );
  };
  const apply = () => {
    if (!selectedOp) return;
    if (applied.includes(selectedOp.id)) {
      notify(
        t("You already expressed interest in this opportunity.", "لقد أبديت اهتمامك بهذه الفرصة بالفعل."),
      );
      return;
    }
    setApplied((v) => [...v, selectedOp.id]);
    setModal(null);
    notify(
      t(
        "Interest saved in this browser demo only. This is not a real application or confirmed programme place.",
        "تم حفظ الاهتمام في هذا العرض على هذا المتصفح فقط. هذا ليس طلباً فعلياً أو مقعداً مؤكداً في برنامج.",
      ),
    );
  };
  const submitFeedback = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedBiz) {
      notify(t("Choose a business before leaving feedback.", "اختر نشاطاً قبل إرسال الملاحظات."), "error");
      return;
    }
    const f = new FormData(e.currentTarget);
    const message = String(f.get("message") || "").trim();
    setFeedback((v) => [
      {
        businessId: selectedBiz.id,
        serviceRating: Number(f.get("serviceRating") || 5),
        qualityRating: Number(f.get("qualityRating") || 5),
        experienceRating: Number(f.get("experienceRating") || 5),
        message,
        date: new Date().toLocaleDateString(),
      },
      ...v,
    ]);
    setModal(null);
    notify(
      t(
        "Thank you. Your private feedback was saved in this demo.",
        "شكراً لك. تم حفظ ملاحظاتك الخاصة في هذا العرض التجريبي.",
      ),
    );
  };
  const titleFor = (p: Page) =>
    p === "business-category"
      ? businessCategories.find((c) => c.id === selectedBusinessCategory)?.[
          locale === "ar" ? "ar" : "title"
        ] || t("Business listings", "قوائم الأعمال")
      : navItems.find((n) => n.id === p)?.[locale === "ar" ? "ar" : "label"] || "BEYOND";
  const existingSelectedBizStamp = selectedBiz
    ? stamps.find((x) => x.businessId === selectedBiz.id)
    : undefined;
  const selectedBizStamp = selectedBiz
    ? {
        ...((existingSelectedBizStamp || {
          id: `preview-${selectedBiz.id}`,
          placeId: `business-${selectedBiz.id}`,
          businessId: selectedBiz.id,
          title: selectedBiz.name,
          arTitle: selectedBiz.ar,
          date: "—",
          rotation: 0,
          story: selectedBiz.description,
          arStory: selectedBiz.arDescription,
          earned: false,
        }) as Stamp),
        ...defaultStampDesign,
        shape: selectedBiz.stampDesign?.shape || existingSelectedBizStamp?.shape || defaultStampDesign.shape,
        ...selectedBiz.stampDesign,
      }
    : null;
  return (
    <div className={`app ${isAr ? "rtl" : ""}`} dir={dir}>
      <header className="topbar">
        <button
          className="icon-btn mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t("Open navigation menu", "افتح قائمة التنقل")}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-mark">B.</span>
          <span>
            <b>BEYOND</b>
            <small>بيوند · AL DHAFRA</small>
          </span>
        </button>
        <div className="top-tagline">{t("WHY STOP? GO BEYOND.", "لماذا نتوقف؟ لنذهب إلى أبعد.")}</div>
        <div className="top-actions">
          <button className="lang-btn" onClick={() => setLocale(isAr ? "en" : "ar")}>
            <Languages size={17} />
            {isAr ? "English" : "العربية"}
          </button>
          <button
            className="avatar"
            onClick={() => go("profile")}
            aria-label={t("Open my account", "افتح حسابي")}
          >
            <UserRound size={16} />
          </button>
        </div>
      </header>
      <div className="demo-bar" role="group" aria-label={t("Demo views", "عروض تجريبية")}>
        <span className="demo-bar-label">
          {DEMO ? t("PRESENTATION DEMO · SAMPLE DATA", "عرض تقديمي · بيانات نموذجية") : t("DEMO VIEW", "عرض تجريبي")}
        </span>
        {(
          [
            ["visitor", "Visitor", "الزائر"],
            ["staff", "Ambassador", "السفير"],
            ["business", "Business", "النشاط"],
            ["admin", "Admin", "الإدارة"],
          ] as [Role, string, string][]
        ).map(([r, en, ar]) => (
          <button key={r} className={role === r ? "active" : ""} onClick={() => switchRole(r)}>
            {t(en, ar)}
          </button>
        ))}
      </div>
      <div className="app-layout">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="side-label">{t("YOUR SPACE", "مساحتك")}</div>
          <div className="role-switch">
            <span className="role-dot" />
            <select value={role} onChange={(e) => switchRole(e.target.value as Role)} aria-label="Demo role">
              <option value="visitor">{t("Visitor view", "عرض الزائر")}</option>
              <option value="business">{t("Business owner view", "عرض صاحب النشاط")}</option>
              <option value="youth">{t("Youth participant view", "عرض مشارك شاب")}</option>
              <option value="staff">{t("Staff / ambassador view", "عرض الموظف / السفير")}</option>
              <option value="admin">{t("Admin view", "عرض الإدارة")}</option>
            </select>
            <ChevronDown size={14} />
          </div>
          <nav>
            {visibleNav.map((n) => (
              <button
                key={n.id}
                className={`nav-item ${page === n.id ? "active" : ""}`}
                onClick={() => go(n.id)}
              >
                <n.icon size={18} />
                <span>{n[locale === "ar" ? "ar" : "label"]}</span>
                {n.id === "passport" && <i>{earned.length}</i>}
              </button>
            ))}
          </nav>
          <div className="side-bottom">
            <div className="side-help">
              <div className="help-icon">
                <CircleHelp size={18} />
              </div>
              <b>{t("Need a hand?", "هل تحتاج مساعدة؟")}</b>
              <p>
                {t("Your guide can help you explore the region.", "يمكن لمرشدك مساعدتك في استكشاف المنطقة.")}
              </p>
              <button onClick={() => go("guide")}>
                {t("Ask BEYOND", "اسأل بيوند")} <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="demo-note">
              <span className="demo-pulse" />
              {t("Interactive demo mode", "وضع تجريبي تفاعلي")}
            </div>
            <small>© 2026 BEYOND · {t("Made for Al Dhafra", "صُنع للظفرة")}</small>
          </div>
        </aside>
        <main className="main-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                {t("THE WESTERN REGION, REIMAGINED", "المنطقة الغربية، برؤية جديدة")}
              </div>
              <h1>{titleFor(page)}</h1>
            </div>
            <div className="heading-right">
              <span className="season-chip">
                <span /> {t("LIWA FESTIVAL · AL DHAFRA", "مهرجان ليوا · الظفرة")}
              </span>
              <button className="outline-btn" onClick={() => go("profile")}>
                <UserRound size={16} />
                {t("My account", "حسابي")}
              </button>
            </div>
          </div>
          {page === "home" && (
            <>
              <section className="passport-peek encounter-peek">
                <div className="passport-peek-copy">
                  <div className="eyebrow">{t("YOUR NEXT ENCOUNTER", "لقاؤك التالي")}</div>
                  {nextEncounterId ? (
                    (() => {
                      const amb = ambassadorFor(nextEncounterId);
                      const story = storyFor(nextEncounterId);
                      return (
                        <>
                          <h2>
                            {amb ? t(`Meet ${amb.name}`, `قابل ${amb.ar}`) : ""} ·{" "}
                            {stampName(nextEncounterId)}
                          </h2>
                          <p>“{isAr ? story?.arTeaser : story?.teaser}”</p>
                          <div className="peek-actions">
                            <button className="primary-btn" onClick={() => setModal("pass")}>
                              <KeyRound size={16} />
                              {t("Show my BEYOND pass", "أظهر بطاقة بيوند")}
                            </button>
                            <button className="text-btn" onClick={() => openStampDetails(nextEncounterId)}>
                              {t("About this encounter", "عن هذا اللقاء")} <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </>
                      );
                    })()
                  ) : (
                    <>
                      <h2>{t("Every trail is complete.", "اكتملت كل المسارات.")}</h2>
                      <p>{t("Your passport is full of voices. Make your journey postcard.", "جوازك مليء بالأصوات. اصنع بطاقة رحلتك.")}</p>
                      <button className="primary-btn" onClick={openPostcard}>
                        <Share2 size={16} />
                        {t("Make my postcard", "اصنع بطاقتي")}
                      </button>
                    </>
                  )}
                </div>
                <button className="passport-peek-count" onClick={() => go("passport")}>
                  <span>{t("ENCOUNTERS", "اللقاءات")}</span>
                  <b>
                    {earned.length.toString().padStart(2, "0")}
                    <small> / {stamps.length.toString().padStart(2, "0")}</small>
                  </b>
                  <span>
                    {new Set(metAmbassadorIds).size} / {ambassadors.length} {t("voices met", "أصوات التقيتها")}
                  </span>
                  <div
                    className="passport-progress-track"
                    aria-label={`${earned.length} of ${stamps.length} stamps collected`}
                  >
                    <span
                      style={{ width: `${stamps.length ? (earned.length / stamps.length) * 100 : 0}%` }}
                    />
                  </div>
                </button>
              </section>
              <section className="hero hero-compact">
                <div className="hero-copy">
                  <div className="hero-kicker">
                    <span className="kicker-line" />
                    {t("LIWA FESTIVAL · AL DHAFRA", "مهرجان ليوا · الظفرة")}
                  </div>
                  <h2>
                    {t("Places show.", "الأماكن تُظهر.")}
                    <br />
                    <em>{t("People tell.", "والناس يروون.")}</em>
                  </h2>
                  <p>
                    {t(
                      "Go beyond the festival gate. Every BEYOND stamp is an encounter with a local ambassador who shares a story you won't find on a sign.",
                      "اذهب إلى ما وراء بوابة المهرجان. كل ختم في بيوند هو لقاء مع سفير محلي يروي لك حكاية لن تجدها على لافتة.",
                    )}
                  </p>
                  <div className="trail-chips">
                    {trailProgress.map((tr) => (
                      <button key={tr.id} className="trail-chip" onClick={() => go("passport")}>
                        <Route size={14} />
                        {isAr ? tr.ar : tr.title}
                        <b>
                          {tr.done}/{tr.stampIds.length}
                        </b>
                      </button>
                    ))}
                  </div>
                  <div className="hero-cta">
                    <button className="primary-btn" onClick={() => go("businesses")}>
                      {t("Meet local makers", "تعرّف إلى الصنّاع المحليين")} <ArrowUpRight size={17} />
                    </button>
                    <button className="text-btn home-discovery-link" onClick={() => go("discover")}>
                      <MapPinned size={17} />
                      {t("Explore destinations", "استكشف الوجهات")}
                    </button>
                    <button className="text-btn" onClick={() => go("community")}>
                      <Users size={17} />
                      {t("Become an ambassador", "كن سفيراً")}
                    </button>
                  </div>
                </div>
                <div
                  className="hero-image hero-brand-panel"
                  aria-label={t(
                    "BEYOND connects places, people and stories",
                    "تربط بيوند الأماكن والناس والحكايات",
                  )}
                >
                  <div className="hero-brand-panel-top">
                    <span>AL DHAFRA · UAE</span>
                    <span>BEYOND / 01</span>
                  </div>
                  <div className="hero-brand-arch">
                    <span>BEYOND</span>
                    <b>بيوند</b>
                    <small>PLACES SHOW · PEOPLE TELL</small>
                  </div>
                  <div className="hero-brand-panel-bottom">
                    <span>{t("A journey made of local encounters", "رحلة من اللقاءات المحلية")}</span>
                    <span>WHY STOP? GO BEYOND.</span>
                  </div>
                </div>
              </section>
            </>
          )}
          {page === "discover" && (
            <section className="content-section">
              <div className="intro-banner">
                <div>
                  <div className="eyebrow">{t("A REGION OF MANY WORLDS", "منطقة بعوالم متعددة")}</div>
                  <h2>{t("Find your way into Al Dhafra.", "اعثر على طريقك إلى الظفرة.")}</h2>
                  <p>
                    {t(
                      "Desert, coast, islands and living heritage — explore the region at your own pace.",
                      "الصحراء والساحل والجزر والتراث الحي — استكشف المنطقة على مهل.",
                    )}
                  </p>
                </div>
                <div className="banner-mark">
                  <MapPinned size={42} />
                </div>
              </div>
              <div className="filter-row">
                <div className="search-field">
                  <Search size={17} />
                  <input
                    value={placeSearch}
                    onChange={(e) => setPlaceSearch(e.target.value)}
                    placeholder={t("Search a place or area", "ابحث عن مكان أو منطقة")}
                  />
                </div>
                <div className="filter-chips">
                  {[
                    { en: "All", ar: "الكل" },
                    { en: "Desert", ar: "الصحراء" },
                    { en: "Oasis", ar: "الواحات" },
                    { en: "Nature", ar: "الطبيعة" },
                    { en: "Island", ar: "الجزر" },
                    { en: "Coast", ar: "الساحل" },
                    { en: "Town", ar: "المدن" },
                  ].map((c) => (
                    <button
                      key={c.en}
                      className={placeCategory === c.en ? "selected" : ""}
                      onClick={() => setPlaceCategory(c.en)}
                    >
                      {isAr ? c.ar : c.en}
                    </button>
                  ))}
                </div>
              </div>
              <div className="place-grid">
                {filteredPlaces.map((p, i) => (
                  <PlaceCard
                    key={p.id}
                    p={p}
                    locale={locale}
                    index={i}
                    onClick={() => setSelectedPlace(p)}
                    saved={savedPlaces.includes(p.id)}
                    onSave={() =>
                      setSavedPlaces((v) => (v.includes(p.id) ? v.filter((x) => x !== p.id) : [...v, p.id]))
                    }
                  />
                ))}
              </div>
              {filteredPlaces.length === 0 && (
                <Empty
                  title={t("No places found", "لم يتم العثور على أماكن")}
                  body={t("Try a different search or category.", "جرّب البحث أو التصنيف مرة أخرى.")}
                />
              )}
            </section>
          )}
          {page === "businesses" && (
            <section className="content-section business-directory">
              <div className="intro-banner">
                <div>
                  <div className="eyebrow">{t("THE PEOPLE BEHIND THE PLACE", "الأشخاص خلف المكان")}</div>
                  <h2>{t("Find the makers of Al Dhafra.", "اكتشف صُنّاع الظفرة.")}</h2>
                  <p>
                    {t(
                      "Choose a category first. Each category opens its own directory, and every listing has an individual profile. Demo examples are not confirmed festival vendors.",
                      "اختر التصنيف أولاً. يفتح كل تصنيف دليله الخاص، ولكل نشاط ملف مستقل. الأمثلة التجريبية ليست جهات مشاركة مؤكدة في المهرجان.",
                    )}
                  </p>
                </div>
                <span className="business-directory-mark">
                  <Store size={34} />
                </span>
              </div>
              <div className="business-category-grid">
                {businessCategories.map((c) => {
                  const CategoryIcon = c.icon;
                  const count = publicBusinesses.filter((b) => b.category === c.id).length;
                  return (
                    <button
                      className="business-category-card"
                      key={c.id}
                      onClick={() => {
                        setSelectedBusinessCategory(c.id);
                        setBusinessSearch("");
                        go("business-category");
                      }}
                    >
                      <span className="category-icon">
                        <CategoryIcon size={21} />
                      </span>
                      <span className="business-category-copy">
                        <b>{isAr ? c.ar : c.title}</b>
                        <small>{isAr ? c.arDescription : c.description}</small>
                      </span>
                      <span className="category-count">{count.toString().padStart(2, "0")}</span>
                      <ArrowUpRight className="category-arrow" size={16} />
                    </button>
                  );
                })}
              </div>
              <p className="demo-disclaimer">
                {t(
                  "Illustrative demo listings · No real partnerships or vendor participation are claimed.",
                  "قوائم تجريبية توضيحية · لا ندّعي وجود شراكات أو مشاركة فعلية من البائعين.",
                )}
              </p>
            </section>
          )}
          {page === "business-category" && (
            <section className="content-section business-category-page">
              <button className="back-to-categories" onClick={() => go("businesses")}>
                <ArrowLeft size={16} />
                {t("All business categories", "جميع تصنيفات الأعمال")}
              </button>
              <div className="category-page-heading">
                <div>
                  <div className="eyebrow">{t("LOCAL BUSINESS DIRECTORY", "دليل الأعمال المحلية")}</div>
                  <h2>
                    {businessCategories.find((c) => c.id === selectedBusinessCategory)?.[
                      isAr ? "ar" : "title"
                    ] || t("Business listings", "قوائم الأعمال")}
                  </h2>
                  <p>
                    {businessCategories.find((c) => c.id === selectedBusinessCategory)?.[
                      isAr ? "arDescription" : "description"
                    ] || ""}
                  </p>
                </div>
                <span className="category-page-count">
                  {filteredBiz.length.toString().padStart(2, "0")} {t("listings", "قوائم")}
                </span>
              </div>
              <div className="filter-row">
                <div className="search-field">
                  <Search size={17} />
                  <input
                    value={businessSearch}
                    onChange={(e) => setBusinessSearch(e.target.value)}
                    placeholder={t("Search this category", "ابحث في هذا التصنيف")}
                  />
                </div>
              </div>
              <div className="business-grid">
                {filteredBiz.map((b) => (
                  <BusinessCard key={b.id} b={b} locale={locale} onClick={() => setSelectedBiz(b)} />
                ))}
              </div>
              {filteredBiz.length === 0 && (
                <Empty
                  title={t("No listings in this category yet", "لا توجد قوائم في هذا التصنيف بعد")}
                  body={t(
                    "New demo listings will appear here after review.",
                    "ستظهر القوائم التجريبية الجديدة هنا بعد المراجعة.",
                  )}
                />
              )}
            </section>
          )}
          {page === "community" && (
            <section className="content-section">
              <div className="intro-banner community-banner">
                <div>
                  <div className="eyebrow">{t("YOUR PLACE IN THE STORY", "مكانك في الحكاية")}</div>
                  <h2>{t("Make your curiosity count.", "اجعل فضولك يصنع فرقاً.")}</h2>
                  <p>
                    {t(
                      "Explore supervised ways to contribute your skills, creativity and local knowledge.",
                      "اكتشف فرصاً بإشراف مناسب للمساهمة بمهاراتك وإبداعك ومعرفتك المحلية.",
                    )}
                  </p>
                </div>
                <div className="banner-mark">
                  <Users size={46} />
                </div>
              </div>
              <div className="notice-box">
                <ShieldCheck size={18} />
                <p>
                  {t(
                    "Youth participation is subject to programme eligibility, guardian consent where required, and a named adult supervisor. BEYOND does not enable private adult-to-minor messaging.",
                    "تخضع مشاركة الشباب لشروط البرنامج وموافقة ولي الأمر عند الحاجة ووجود مشرف بالغ محدد. لا تتيح بيوند مراسلات خاصة بين البالغين والقاصرين.",
                  )}
                </p>
              </div>
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("OPEN CALLS", "فرص متاحة")}</div>
                  <h2>{t("Opportunities to get involved", "فرص للمشاركة")}</h2>
                </div>
                <button className="outline-btn" onClick={() => setModal("new-opportunity")}>
                  <Plus size={16} />
                  {t("Post an opportunity", "أضف فرصة")}
                </button>
              </div>
              <div className="opportunity-list">
                {openOps.map((o) => (
                  <div className="opportunity-card" key={o.id}>
                    <div className="op-icon">
                      <Handshake size={23} />
                    </div>
                    <div className="op-main">
                      <div className="op-meta">
                        <span>{o.kind}</span>
                        <span>·</span>
                        <span>{o.area}</span>
                        <span className={`status ${o.status}`}>
                          {o.isDemo
                            ? t("DEMO EXAMPLE", "مثال تجريبي")
                            : o.status === "open"
                              ? t("Open", "متاحة")
                              : o.status === "draft"
                                ? t("Needs review", "بانتظار المراجعة")
                                : t("Closed", "مغلقة")}
                        </span>
                      </div>
                      <h3>{locale === "ar" ? o.arTitle : o.title}</h3>
                      <p>{locale === "ar" ? o.arDescription : o.description}</p>
                      <div className="op-details">
                        <span>
                          <CalendarDays size={14} />
                          {o.date}
                        </span>
                        {o.eligibility && (
                          <span>
                            <Users size={14} />
                            {o.eligibility}
                          </span>
                        )}
                      </div>
                      <small>
                        <ShieldCheck size={13} />
                        {t("Named adult supervisor:", "المشرف البالغ المحدد:")} {o.supervisor}
                      </small>
                    </div>
                    <div className="op-action">
                      <button
                        className="primary-btn"
                        disabled={o.status !== "open" || applied.includes(o.id)}
                        onClick={() => {
                          setSelectedOp(o);
                          setModal("application");
                        }}
                      >
                        {applied.includes(o.id) ? (
                          <>
                            <Check size={15} />
                            {t("Interested", "تم التسجيل")}
                          </>
                        ) : (
                          t("I’m interested", "أبدي اهتمامي")
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="propose-card">
                <div className="propose-icon">
                  <Lightbulb size={26} />
                </div>
                <div>
                  <div className="eyebrow">{t("GO BEYOND THE LIST", "ما وراء القائمة")}</div>
                  <h3>{t("Don't see your idea? Propose your own role.", "لم تجد فكرتك؟ اقترح دورك الخاص.")}</h3>
                  <p>
                    {t(
                      "Tell us what you would do for Liwa Festival and its visitors. An adult supervisor reviews every proposal and replies with a note.",
                      "أخبرنا بما ستقدمه لمهرجان ليوا وزواره. يراجع مشرف بالغ كل مقترح ويرد بملاحظة.",
                    )}
                  </p>
                </div>
                <button className="primary-btn" onClick={() => setModal("propose")}>
                  <Plus size={16} />
                  {t("Propose a role", "اقترح دوراً")}
                </button>
              </div>
              {youth.proposals.some((p) => p.status === "approved") && (
                <>
                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("CREATED BY YOUTH", "من إبداع الشباب")}</div>
                      <h2>{t("Roles young people proposed", "أدوار اقترحها الشباب")}</h2>
                    </div>
                  </div>
                  <div className="opportunity-list">
                    {youth.proposals
                      .filter((p) => p.status === "approved")
                      .map((p) => (
                        <div className="opportunity-card youth-made" key={p.id}>
                          <div className="op-icon">
                            <Lightbulb size={23} />
                          </div>
                          <div className="op-main">
                            <div className="op-meta">
                              <span>{t("Youth proposal", "مقترح شبابي")}</span>
                              <span>·</span>
                              <span>{p.place}</span>
                              <span className="status-chip approved">
                                <BadgeCheck size={12} />
                                {t("Approved", "معتمد")}
                              </span>
                            </div>
                            <h3>{p.title}</h3>
                            <p>{p.what}</p>
                            <small>
                              <ShieldCheck size={13} />
                              {p.note || t("Approved by an adult supervisor.", "اعتمده مشرف بالغ.")}
                            </small>
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              )}
              {youth.proposals.length > 0 && (
                <>
                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("YOUR PROPOSALS", "مقترحاتك")}</div>
                      <h2>{t("Where your ideas stand", "أين وصلت أفكارك")}</h2>
                    </div>
                  </div>
                  <div className="review-list">
                    {youth.proposals.map((p) => (
                      <div className="review-row" key={p.id}>
                        <div>
                          <b>{p.title}</b>
                          <small>
                            {p.place} · {p.date}
                          </small>
                          {p.note && <p>“{p.note}”</p>}
                        </div>
                        <span className={`status-chip ${p.status}`}>
                          {p.status === "approved"
                            ? t("Approved", "معتمد")
                            : p.status === "declined"
                              ? t("Not approved", "غير معتمد")
                              : t("Waiting for review", "بانتظار المراجعة")}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="fine-print">
                    {t(
                      "Prototype: proposals are saved on this device only. In production they would go to the youth programme's supervisors.",
                      "نموذج أولي: تُحفظ المقترحات على هذا الجهاز فقط. في الإنتاج تصل إلى مشرفي برنامج الشباب.",
                    )}
                  </p>
                </>
              )}
            </section>
          )}
          {page === "passport" && (
            <section className="content-section passport-page">
              <div className="passport-header">
                <div>
                  <div className="eyebrow">{t("YOUR JOURNEY, IN INK", "رحلتك، بالحبر")}</div>
                  <h2>{t("A passport made of people.", "جواز يصنعه الناس.")}</h2>
                  <p>
                    {t(
                      "Each stamp is signed by the ambassador you met and unlocks the story they told you.",
                      "كل ختم يوقّعه السفير الذي قابلته ويفتح الحكاية التي رواها لك.",
                    )}
                  </p>
                  <div className="peek-actions">
                    <button className="primary-btn" onClick={() => setModal("pass")}>
                      <KeyRound size={16} />
                      {t("Show pass / enter stamp code", "أظهر البطاقة / أدخل رمز الختم")}
                    </button>
                  </div>
                </div>
                <div className="passport-count">
                  <b>
                    {earned.length.toString().padStart(2, "0")}
                    <small> / {stamps.length.toString().padStart(2, "0")}</small>
                  </b>
                  <span>{t("stamps collected", "أختام جُمعت")}</span>
                  <div className="passport-progress-track">
                    <span
                      style={{ width: `${stamps.length ? (earned.length / stamps.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="passport-book-shell">
                <div className="passport-spine" />
                <div className="passport-book" key={passportPage}>
                  {passportPage === 0 ? (
                    <div className="passport-book-cover">
                      <div className="cover-emblem">
                        <span>BEYOND</span>
                        <b>B</b>
                        <small>AL DHAFRA · UAE</small>
                      </div>
                      <div className="cover-title">{t("VISITOR PASSPORT", "جواز الزائر")}</div>
                      <div className="cover-rule" />
                      <div className="cover-slogan">
                        {t("Why stop? Go beyond.", "لماذا نتوقف؟ لنذهب إلى أبعد.")}
                      </div>
                      <div className="cover-bottom">
                        <span>بيوند</span>
                        <span>{t("FIELD EDITION · 2026—27", "إصدار ميداني · ٢٠٢٦—٢٧")}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="passport-paper-page">
                      <div className="passport-page-heading">
                        <div>
                          <span className="eyebrow">
                            {passportPage <= destinationPageCount
                              ? t("DESTINATION RECORDS", "سجل الوجهات")
                              : t("LOCAL BUSINESS RECORDS", "سجل الأعمال المحلية")}
                          </span>
                          <h3>
                            {passportPage <= destinationPageCount
                              ? t("Places & memories", "أماكن وذكريات")
                              : t("People behind the place", "الأشخاص خلف المكان")}
                          </h3>
                          <small>
                            {passportPage <= destinationPageCount
                              ? t("Al Dhafra · Destination stamps", "الظفرة · أختام الوجهات")
                              : t("Al Dhafra · Business stamps", "الظفرة · أختام الأعمال")}
                          </small>
                        </div>
                        <div className="page-index-stamp">
                          <b>{String(passportPage).padStart(2, "0")}</b>
                          <small>BEYOND</small>
                        </div>
                      </div>
                      <div className="passport-stamp-grid">
                        {(passportPage <= destinationPageCount
                          ? destinationStamps.slice((passportPage - 1) * 3, (passportPage - 1) * 3 + 3)
                          : businessStamps.slice(
                              (passportPage - 1 - destinationPageCount) * 3,
                              (passportPage - destinationPageCount) * 3,
                            )
                        ).map((stamp) => (
                          <button
                            className={`passport-entry ${stamp.earned ? "is-earned" : "is-locked"}`}
                            key={stamp.id}
                            onClick={() => openStampDetails(stamp.id)}
                            aria-label={`${stamp.title} ${stamp.earned ? "collected" : "locked"}`}
                          >
                            <div className="passport-entry-art">
                              <StampArt stamp={stamp} />
                            </div>
                            <b>{isAr ? stamp.arTitle : stamp.title}</b>
                            <small>
                              {stamp.earned
                                ? (() => {
                                    const amb = ambassadorById(stamp.ambassadorId) || ambassadorFor(stamp.id);
                                    return amb ? t(`with ${amb.name}`, `مع ${amb.ar}`) : stamp.date;
                                  })()
                                : t("TO DISCOVER", "للاكتشاف")}
                            </small>
                          </button>
                        ))}
                      </div>
                      <div className="passport-page-footer">
                        <span>BEYOND · WHY STOP?</span>
                        <span>
                          {passportPage <= destinationPageCount
                            ? t("DESTINATIONS", "وجهات")
                            : t("LOCAL BUSINESSES", "أعمال محلية")}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="passport-turn-controls">
                <button
                  className="outline-btn"
                  onClick={() => setPassportPage((p) => Math.max(0, p - 1))}
                  disabled={passportPage === 0}
                >
                  <ArrowLeft size={16} />
                  {t("Previous page", "الصفحة السابقة")}
                </button>
                <div className="passport-turn-status">
                  <span>
                    {t("PAGE", "صفحة")} {String(passportPage + 1).padStart(2, "0")} /{" "}
                    {String(passportPageCount).padStart(2, "0")}
                  </span>
                  <div className="passport-page-dots">
                    {Array.from({ length: passportPageCount }, (_, i) => (
                      <button
                        key={i}
                        aria-label={`${t("Go to page", "انتقل إلى الصفحة")} ${i + 1}`}
                        className={passportPage === i ? "active" : ""}
                        onClick={() => setPassportPage(i)}
                      />
                    ))}
                  </div>
                </div>
                <button
                  className="outline-btn"
                  onClick={() => setPassportPage((p) => Math.min(passportPageCount - 1, p + 1))}
                  disabled={passportPage === passportPageCount - 1}
                >
                  {t("Next page", "الصفحة التالية")}
                  <ChevronRight size={16} />
                </button>
              </div>
              <section className="journey-section">
                <div className="journey-heading">
                  <div>
                    <div className="eyebrow">{t("THEMED TRAILS", "المسارات")}</div>
                    <h3>{t("Each trail ends with a keepsake page.", "كل مسار ينتهي بصفحة تذكارية.")}</h3>
                  </div>
                </div>
                <div className="trail-grid">
                  {trailProgress.map((tr) => {
                    const complete = tr.done === tr.stampIds.length;
                    return (
                      <article key={tr.id} className={`trail-card ${complete ? "complete" : ""}`}>
                        <div className="trail-card-top">
                          <Route size={18} />
                          <b>{isAr ? tr.ar : tr.title}</b>
                          <span>
                            {tr.done}/{tr.stampIds.length}
                          </span>
                        </div>
                        <p>{isAr ? tr.arDescription : tr.description}</p>
                        <div className="trail-dots">
                          {tr.stampIds.map((id) => (
                            <button
                              key={id}
                              className={earnedIds.includes(id) ? "on" : ""}
                              onClick={() => openStampDetails(id)}
                              title={stampName(id)}
                            >
                              <span>{stampName(id)}</span>
                            </button>
                          ))}
                        </div>
                        {complete ? (
                          <div className="keepsake">
                            <Award size={16} />
                            <div>
                              <b>{t(`Unlocked: ${tr.keepsake}`, `تم فتح: ${tr.arKeepsake}`)}</b>
                              <p>{isAr ? tr.arBonus : tr.bonus}</p>
                            </div>
                          </div>
                        ) : (
                          <small className="trail-locked">
                            <LockKeyhole size={13} />
                            {t(
                              `Complete the trail to unlock the ${tr.keepsake.toLowerCase()} and a bonus story.`,
                              `أكمل المسار لفتح ${tr.arKeepsake} وحكاية إضافية.`,
                            )}
                          </small>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
              <section className="journey-section">
                <div className="journey-heading">
                  <div>
                    <div className="eyebrow">{t("MILESTONES", "المحطات")}</div>
                    <h3>
                      {unlockedAchievementIds.length} / {achievements.length}{" "}
                      {t("milestones reached", "محطات مكتملة")}
                    </h3>
                  </div>
                </div>
                <div className="achievement-grid">
                  {achievements.map((a) => {
                    const on = unlockedAchievementIds.includes(a.id);
                    return (
                      <div key={a.id} className={`achievement ${on ? "on" : ""}`}>
                        <div className="achievement-badge">{on ? <Award size={20} /> : <LockKeyhole size={16} />}</div>
                        <b>{isAr ? a.ar : a.title}</b>
                        <small>{isAr ? a.arDescription : a.description}</small>
                      </div>
                    );
                  })}
                </div>
              </section>
              <section className="journey-section">
                <div className="journey-heading">
                  <div>
                    <div className="eyebrow">{t("MEMORY LIBRARY", "مكتبة الذكريات")}</div>
                    <h3>{t("Your photos and words, kept on this device.", "صورك وكلماتك، محفوظة على هذا الجهاز.")}</h3>
                  </div>
                  <button className="primary-btn" onClick={openPostcard}>
                    <Share2 size={16} />
                    {t("Make my journey postcard", "اصنع بطاقة رحلتي")}
                  </button>
                </div>
                {memories.length ? (
                  <div className="memory-grid">
                    {memories.map((m) => (
                      <button key={m.stampId} className="memory-card" onClick={() => openStampDetails(m.stampId)}>
                        {m.photo ? (
                          <img src={m.photo} alt={t(`Memory from ${stampName(m.stampId)}`, `ذكرى من ${stampName(m.stampId)}`)} />
                        ) : (
                          <div className="memory-placeholder">
                            <BookOpen size={22} />
                          </div>
                        )}
                        <div>
                          <b>{stampName(m.stampId)}</b>
                          {m.rating > 0 && (
                            <span className="memory-stars" aria-label={`${m.rating}/5`}>
                              {"★".repeat(m.rating)}
                              <i>{"★".repeat(5 - m.rating)}</i>
                            </span>
                          )}
                          {m.note && <p>“{m.note}”</p>}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="memory-empty">
                    <ImagePlus size={22} />
                    <p>
                      {t(
                        "No memories yet. After an encounter, open its stamp to add a photo, a rating and a few words.",
                        "لا توجد ذكريات بعد. بعد أي لقاء، افتح ختمه لإضافة صورة وتقييم وبضع كلمات.",
                      )}
                    </p>
                  </div>
                )}
              </section>
              <p className="fine-print">
                {t(
                  "Prototype: your passport and memories are stored only in this browser. Stamp codes are checked on the devices themselves without a server; sample ambassadors and businesses are fictional.",
                  "نموذج أولي: يُحفظ جوازك وذكرياتك في هذا المتصفح فقط. يتم التحقق من رموز الأختام على الأجهزة نفسها دون خادم؛ والسفراء والأعمال نماذج خيالية.",
                )}
              </p>
            </section>
          )}
          {page === "guide" && (
            <section className="content-section guide-page">
              <div className="guide-hero">
                <div className="guide-orb">
                  <Sparkles size={38} />
                </div>
                <div>
                  <div className="eyebrow">{t("A LOCAL LENS ON AL DHAFRA", "نافذتك المحلية على الظفرة")}</div>
                  <h2>{t("Ask with curiosity.", "اسأل بفضول.")}</h2>
                  <p>
                    {t(
                      "A bilingual guide to places, heritage and local discovery. Answers are based on the curated information in this demo; always confirm live details with official sources.",
                      "مرشد ثنائي اللغة للأماكن والتراث والاستكشاف المحلي. تستند الإجابات إلى المعلومات المختارة في هذا العرض؛ تحقق دائماً من التفاصيل المباشرة عبر المصادر الرسمية.",
                    )}
                  </p>
                </div>
              </div>
              <div className="chat-panel">
                <div className="chat-top">
                  <div className="guide-avatar">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <b>BEYOND Guide</b>
                    <small>
                      <span className="online-dot" />
                      {t("Curated regional knowledge", "معرفة مختارة عن المنطقة")}
                    </small>
                  </div>
                  <span className="beta-pill">BETA</span>
                </div>
                <div className="chat-messages" aria-live="polite" aria-relevant="additions">
                  {guideMessages.map((m, i) => (
                    <div key={i} className={`chat-message ${m.from}`}>
                      {m.from === "bot" && (
                        <span className="bot-avatar">
                          <Sparkles size={14} />
                        </span>
                      )}
                      <p>{m.text}</p>
                    </div>
                  ))}
                </div>
                <div className="suggestions">
                  {[
                    t("What should I see in Liwa?", "ماذا أزور في ليوا؟"),
                    t("Tell me about the coast", "حدثني عن الساحل"),
                    t("Find local crafts", "اعثر على الحرف المحلية"),
                  ].map((s) => (
                    <button key={s} onClick={() => sendGuideMessage(s)}>
                      {s}
                    </button>
                  ))}
                </div>
                <form
                  className="chat-input"
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendGuide();
                  }}
                >
                  <input
                    id="guide-input"
                    aria-label={t("Ask the BEYOND guide", "اسأل مرشد بيوند")}
                    value={guideInput}
                    onChange={(e) => setGuideInput(e.target.value)}
                    placeholder={t("Ask about Al Dhafra…", "اسأل عن الظفرة…")}
                  />
                  <button className="send-btn" type="submit" disabled={!guideInput.trim()}>
                    <Send size={17} />
                  </button>
                </form>
              </div>
              <div className="source-panel">
                <b>
                  <FileText size={16} />
                  {t("Knowledge sources", "مصادر المعرفة")}
                </b>
                {sourceLinks.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </section>
          )}
          {page === "profile" && (
            <section className="content-section">
              <div className="profile-card">
                <div className="profile-avatar">B</div>
                <div>
                  <div className="eyebrow">{t("YOUR BEYOND ID", "معرّف بيوند")}</div>
                  <h2>{DEMO ? t("Sara · demo visitor", "سارة · زائرة تجريبية") : "BEYOND Explorer"}</h2>
                  <p>
                    {showcase
                      ? t("Showcase account · fictional visit history", "حساب عرض · سجل زيارات خيالي")
                      : t(
                          "New visitor account · no collected stamps yet",
                          "حساب زائر جديد · لا توجد أختام مجمعة بعد",
                        )}
                  </p>
                  <span className="verified-chip">
                    <BadgeCheck size={14} />
                    {t("Local demo profile", "ملف تجريبي محلي")}
                  </span>
                </div>
              </div>
              <div className="settings-grid">
                <div className="setting-card">
                  <div className="setting-icon">
                    <Languages />
                  </div>
                  <div>
                    <b>{t("Language", "اللغة")}</b>
                    <p>{t("Choose your preferred language.", "اختر اللغة المفضلة.")}</p>
                  </div>
                  <button className="outline-btn" onClick={() => setLocale(isAr ? "en" : "ar")}>
                    {isAr ? "English" : "العربية"}
                  </button>
                </div>
                <div className="setting-card">
                  <div className="setting-icon">
                    <UserRound />
                  </div>
                  <div>
                    <b>{t("Account role", "دور الحساب")}</b>
                    <p>
                      {t("Switch between demo role experiences.", "التبديل بين تجارب الأدوار التجريبية.")}
                    </p>
                  </div>
                  <select value={role} onChange={(e) => switchRole(e.target.value as Role)}>
                    <option value="visitor">Visitor</option>
                    <option value="business">Business</option>
                    <option value="youth">Youth</option>
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="setting-card">
                  <div className="setting-icon">
                    <LockKeyhole />
                  </div>
                  <div>
                    <b>{t("Privacy by design", "الخصوصية أولاً")}</b>
                    <p>
                      {t(
                        "No continuous location tracking or private messaging. Feedback is anonymous by default; visitors' contact details are never collected. Only businesses choose to list their own.",
                        "لا يوجد تتبع مستمر للموقع أو مراسلات خاصة. الملاحظات مجهولة افتراضياً؛ ولا تُجمع بيانات تواصل الزوار أبداً، والأعمال وحدها تختار عرض بيانات تواصلها.",
                      )}
                    </p>
                  </div>
                </div>
                <div className="setting-card">
                  <div className="setting-icon">
                    <CircleHelp />
                  </div>
                  <div>
                    <b>{t("About this build", "حول هذا الإصدار")}</b>
                    <p>
                      {t(
                        "Independent demo build · Local browser storage · Supabase-ready schema included.",
                        "إصدار تجريبي مستقل · تخزين محلي في المتصفح · يتضمن مخططاً جاهزاً لـ Supabase.",
                      )}
                    </p>
                  </div>
                </div>
              </div>
              <div className="profile-demo-actions">
                <button
                  hidden={DEMO}
                  className="outline-btn"
                  onClick={() => {
                    const next = !showcase;
                    setShowcase(next);
                    setMemories(
                      next
                        ? [
                            {
                              stampId: "s-liwa",
                              rating: 5,
                              note: "Mariam showed us how to tell a ripe date by its colour. Sample memory.",
                              date: "18 DEC 2026",
                            },
                            {
                              stampId: "sb-dune-brew",
                              rating: 4,
                              note: "Learned to shake the cup when I'd had enough coffee! Sample memory.",
                              date: "18 DEC 2026",
                            },
                          ]
                        : [],
                    );
                    setStamps(
                      next
                        ? initialStamps.map((s) => ({ ...s }))
                        : initialStamps.map((s) => ({ ...s, earned: false, date: "—" })),
                    );
                    notify(
                      next
                        ? t(
                            "Showcase account loaded. These are fictional sample visits.",
                            "تم تحميل حساب العرض. هذه زيارات نموذجية خيالية.",
                          )
                        : t(
                            "New visitor passport restored with no collected stamps.",
                            "تمت استعادة جواز زائر جديد دون أختام مجمعة.",
                          ),
                    );
                  }}
                >
                  <BookOpen size={15} />
                  {showcase
                    ? t("Switch to new visitor account", "التبديل إلى حساب زائر جديد")
                    : t("Preview showcase account", "معاينة حساب العرض")}
                </button>
                <button
                  className="text-btn danger-text"
                  onClick={() => {
                    localStorage.removeItem(STORAGE);
                    localStorage.removeItem("beyond-demo-v2");
                    localStorage.removeItem(storageKey("beyond-memories"));
                    localStorage.removeItem(storageKey("beyond-youth"));
                    location.reload();
                  }}
                >
                  <Trash2 size={16} />
                  {DEMO
                    ? t("Restore the presentation data", "استعادة بيانات العرض التقديمي")
                    : t("Reset demo data on this device", "إعادة ضبط بيانات العرض على هذا الجهاز")}
                </button>
              </div>
            </section>
          )}
          {page === "business-dashboard" && (
            <section className="content-section">
              <div className="dashboard-welcome">
                <div>
                  <div className="eyebrow">
                    {t("YOUR BUSINESS, BEYOND THE COUNTER", "نشاطك، إلى ما وراء المتجر")}
                  </div>
                  <h2>{t("Make your place part of the journey.", "اجعل مكانك جزءاً من الرحلة.")}</h2>
                  <p>
                    {t(
                      "Manage your public profile, offerings and verified visitor feedback.",
                      "أدر ملفك العام وعروضك وملاحظات الزوار الذين تم التحقق منهم.",
                    )}
                  </p>
                </div>
                <button className="primary-btn" onClick={() => go("offerings")}>
                  <Plus size={16} />
                  {t("Manage offerings", "إدارة العروض")}
                </button>
              </div>
              <div className="dashboard-metrics">
                <Metric
                  icon={<Eye />}
                  number={biz.filter((b) => b.verified).length.toString()}
                  label={t("Published listings", "قوائم منشورة")}
                />
                <Metric
                  icon={<Ticket />}
                  number={earned.filter((s) => s.businessId).length.toString()}
                  label={t("Verified encounters (this device)", "لقاءات موثّقة (هذا الجهاز)")}
                />
                <Metric
                  icon={<MessageCircle />}
                  number={feedback.length.toString()}
                  label={t("Visitor feedback", "ملاحظات الزوار")}
                />
                <Metric
                  icon={<Clock3 />}
                  number={biz.filter((b) => !b.verified).length.toString()}
                  label={t("Pending review", "بانتظار المراجعة")}
                />
              </div>
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("YOUR LISTING", "قائمتك")}</div>
                  <h2>{t("Business profile", "ملف النشاط")}</h2>
                </div>
                <button className="outline-btn" onClick={() => setModal("new-business")}>
                  <Pencil size={15} />
                  {t("Add another listing", "إضافة قائمة أخرى")}
                </button>
              </div>
              <div className="business-grid business-manage-grid">
                {biz.map((b) => (
                  <div className="business-manage-card" key={b.id}>
                    <BusinessCard b={b} locale={locale} onClick={() => setSelectedBiz(b)} />
                    <button className="outline-btn stamp-edit-trigger" onClick={() => openStampDesigner(b)}>
                      <Palette size={15} />
                      {t("Customize passport stamp", "تخصيص ختم الجواز")}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
          {page === "offerings" && (
            <section className="content-section">
              <div className="dashboard-welcome">
                <div>
                  <div className="eyebrow">{t("WHAT VISITORS CAN EXPERIENCE", "ما يمكن للزوار تجربته")}</div>
                  <h2>{t("Your products & experiences", "منتجاتك وتجاربك")}</h2>
                  <p>
                    {t(
                      "Keep offerings clear, current and easy to understand. New items are saved in this demo.",
                      "اجعل العروض واضحة ومحدثة وسهلة الفهم. تُحفظ العناصر الجديدة في هذا العرض.",
                    )}
                  </p>
                </div>
                <button className="primary-btn" onClick={() => setModal("new-business")}>
                  <Plus size={16} />
                  {t("Add business listing", "أضف قائمة نشاط")}
                </button>
              </div>
              <div className="offerings-list">
                {biz.flatMap((b) =>
                  b.items.map((it) => (
                    <div className="offering-row" key={it.id}>
                      <div className="offering-icon">
                        <Store />
                      </div>
                      <div>
                        <b>{locale === "ar" ? it.ar : it.name}</b>
                        <small>
                          {b.name} · {it.type}
                        </small>
                      </div>
                      <strong>{it.price}</strong>
                      <span className={b.verified ? "status open" : "status closed"}>
                        {b.verified ? t("Published", "منشور") : t("Pending review", "بانتظار المراجعة")}
                      </span>
                    </div>
                  )),
                )}
              </div>
            </section>
          )}
          {page === "business-feedback" && (
            <section className="content-section">
              <div className="dashboard-welcome">
                <div>
                  <div className="eyebrow">{t("VERIFIED ENCOUNTERS ONLY", "من لقاءات موثّقة فقط")}</div>
                  <h2>{t("Feedback from people who were really there.", "آراء من أشخاص كانوا هنا فعلاً.")}</h2>
                  <p>
                    {t(
                      "Visitors can only leave feedback after an ambassador has stamped their passport at your business, so every response comes from a verified in-person encounter. Visitor identities are never shown. Prototype: feedback is saved in this browser and the listings are fictional.",
                      "لا يستطيع الزوار ترك ملاحظات إلا بعد أن يختم السفير جوازهم في نشاطك، لذا يأتي كل رد من لقاء حضوري موثّق. لا تُعرض هويات الزوار أبداً. نموذج أولي: تُحفظ الملاحظات في هذا المتصفح والقوائم خيالية.",
                    )}
                  </p>
                </div>
                <div className="metric-bubble">
                  <b>{selectedBusinessFeedback.length}</b>
                  <span>{t("responses", "ردود")}</span>
                </div>
              </div>
              <div className="feedback-business-select">
                <label htmlFor="feedback-business">{t("Business listing", "قائمة النشاط")}</label>
                <select
                  id="feedback-business"
                  value={feedbackBusinessId}
                  onChange={(e) => setFeedbackBusinessId(e.target.value)}
                >
                  {biz.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              {feedbackSnapshot && (
                <div className="feedback-insight-panel">
                  <div className="feedback-insight-heading">
                    <div>
                      <span className="eyebrow">{t("EARLY FEEDBACK SIGNAL", "مؤشرات أولية للملاحظات")}</span>
                      <b>{t("A small-sample snapshot", "ملخص لعينة صغيرة")}</b>
                    </div>
                    <span className="demo-chip">{t("LOCAL DEMO", "عرض محلي")}</span>
                  </div>
                  <div className="feedback-snapshot-grid">
                    {feedbackSnapshot.areas.map((area) => (
                      <div key={area.key}>
                        <span>{area.label}</span>
                        <b>
                          {area.average.toFixed(1)}
                          <small> / 5</small>
                        </b>
                      </div>
                    ))}
                  </div>
                  <p>
                    {t("Highest recorded area:", "أعلى جانب مسجل:")} <b>{feedbackSnapshot.best.label}</b>.{" "}
                    {t("Area to review:", "جانب يستحق المراجعة:")} <b>{feedbackSnapshot.focus.label}</b>.
                  </p>
                  <small>
                    {t(
                      `Based on ${feedbackSnapshot.count} local response(s). Descriptive only; not representative, not AI-generated, and never shown as a public score.`,
                      `استناداً إلى ${feedbackSnapshot.count} من الردود المحلية. وصف إرشادي فقط؛ لا يمثل عينة شاملة، وليس مولداً بالذكاء الاصطناعي، ولا يعرض كدرجة عامة.`,
                    )}
                  </small>
                </div>
              )}
              {selectedBusinessFeedback.length >= 3 &&
                (() => {
                  const themes = feedbackThemes(
                    selectedBusinessFeedback.map((f) => ({
                      message: f.message || "",
                      score: (f.serviceRating + f.qualityRating + f.experienceRating) / 3,
                    })),
                  );
                  const all = selectedBusinessFeedback.map(
                    (f) => (f.serviceRating + f.qualityRating + f.experienceRating) / 3,
                  );
                  const overall = all.reduce((a, b) => a + b, 0) / all.length;
                  const low = all.filter((v) => v < 3).length;
                  const label = (th: { en: string; ar: string }) => (isAr ? th.ar : th.en);
                  return (
                    <div className="theme-panel">
                      <div className="feedback-insight-heading">
                        <div>
                          <span className="eyebrow">{t("WHAT VISITORS ARE SAYING", "ماذا يقول الزوار")}</span>
                          <b>
                            {overall.toFixed(1)} / 5 {t("overall", "إجمالاً")} ·{" "}
                            {t(
                              `${selectedBusinessFeedback.length} verified responses, ${low} below 3`,
                              `${selectedBusinessFeedback.length} ردود موثّقة، ${low} أقل من 3`,
                            )}
                          </b>
                        </div>
                        <span className="demo-chip">{t("KEYWORD SUMMARY", "ملخص بالكلمات المفتاحية")}</span>
                      </div>
                      <div className="theme-columns">
                        <div>
                          <h4>{t("Keep doing", "حافظ على")}</h4>
                          {themes.strengths.map((th) => (
                            <div key={th.id} className="theme-row strength">
                              <span>
                                <b>{label(th)}</b>
                                <small>“{th.example}”</small>
                              </span>
                              <i>{th.count}</i>
                            </div>
                          ))}
                        </div>
                        <div>
                          <h4>{t("Worth fixing", "يستحق التحسين")}</h4>
                          {themes.improve.length ? (
                            themes.improve.map((th) => (
                              <div key={th.id} className="theme-row improve">
                                <span>
                                  <b>{label(th)}</b>
                                  <small>“{th.example}”</small>
                                </span>
                                <i>{th.count}</i>
                              </div>
                            ))
                          ) : (
                            <p className="fine-print">{t("No recurring complaints yet.", "لا توجد شكاوى متكررة بعد.")}</p>
                          )}
                        </div>
                      </div>
                      <small>
                        {t(
                          "Themes are counted with transparent keyword rules, not AI. Comments are anonymous and only visible to this business.",
                          "تُحسب المواضيع بقواعد كلمات مفتاحية واضحة، وليس بالذكاء الاصطناعي. التعليقات مجهولة ومرئية لهذا النشاط فقط.",
                        )}
                      </small>
                    </div>
                  );
                })()}
              {selectedBusinessFeedback.length ? (
                selectedBusinessFeedback.map((f, i) => (
                  <div className="feedback-row" key={`${f.businessId}-${i}`}>
                    <div className="feedback-rating-grid">
                      <span>
                        {t("Service", "الخدمة")} <b>{f.serviceRating}/5</b>
                      </span>
                      <span>
                        {t("Quality", "الجودة")} <b>{f.qualityRating}/5</b>
                      </span>
                      <span>
                        {t("Experience", "التجربة")} <b>{f.experienceRating}/5</b>
                      </span>
                    </div>
                    {f.message && <p>{f.message}</p>}
                    <small>
                      {f.date} ·{" "}
                      {t(
                        "Anonymous · private to this business demo view",
                        "مجهول · خاص بعرض النشاط التجريبي",
                      )}
                    </small>
                  </div>
                ))
              ) : (
                <Empty
                  title={t("No feedback for this listing yet", "لا توجد ملاحظات لهذه القائمة بعد")}
                  body={t(
                    "Once a visitor collects this business stamp and shares optional feedback, it will appear here in this local demo.",
                    "بعد أن يجمع الزائر ختم هذا النشاط ويشارك ملاحظة اختيارية، ستظهر هنا في هذا العرض المحلي.",
                  )}
                />
              )}
            </section>
          )}
          {page === "staff" && (
            <section className="content-section desk">
              <div className="staff-header">
                <div>
                  <div className="eyebrow">{t("AMBASSADOR DESK", "مكتب السفير")}</div>
                  <h2>{t("A visit becomes an encounter.", "الزيارة تصبح لقاءً.")}</h2>
                  <p>
                    {t(
                      "Check the visitor's live code, share your story, then give them a stamp code. Works on a separate phone, even offline.",
                      "تحقق من رمز الزائر المباشر، وشارك حكايتك، ثم أعطه رمز الختم. يعمل على هاتف منفصل حتى دون اتصال.",
                    )}
                  </p>
                </div>
                <label className="desk-ambassador">
                  <span className="desk-avatar">{deskAmbassador.initial}</span>
                  <span>
                    <small>{t("Signed in as (sample)", "مسجل باسم (نموذج)")}</small>
                    <select
                      value={deskAmbassadorId}
                      onChange={(e) => {
                        setDeskAmbassadorId(e.target.value);
                        setDeskIssued(null);
                      }}
                    >
                      {ambassadors.map((a) => (
                        <option key={a.id} value={a.id}>
                          {isAr ? `${a.ar} · ${a.arRole}` : `${a.name} · ${a.role}`}
                        </option>
                      ))}
                    </select>
                  </span>
                </label>
              </div>
              <div className="desk-steps">
                <div className={`desk-card ${deskVerifiedId ? "done" : ""}`}>
                  <div className="desk-step">
                    <span>01</span>
                    <div>
                      <b>{t("Check the visitor", "تحقق من الزائر")}</b>
                      <p>
                        {t(
                          "Ask the visitor to open their BEYOND pass. Type their ID and the 6-digit code on their screen.",
                          "اطلب من الزائر فتح بطاقة بيوند. اكتب معرّفه والرمز المكوّن من 6 أرقام الظاهر على شاشته.",
                        )}
                      </p>
                    </div>
                  </div>
                  <form
                    className="desk-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      verifyVisitor();
                    }}
                  >
                    <label>
                      {t("BEYOND ID", "معرّف بيوند")}
                      <input
                        value={deskVisitorId}
                        onChange={(e) => {
                          setDeskVisitorId(e.target.value.toUpperCase());
                          setDeskResult(null);
                          setDeskVerifiedId(null);
                        }}
                        placeholder="BYD-XXXX-XXXX"
                        autoCapitalize="characters"
                        autoComplete="off"
                        dir="ltr"
                      />
                    </label>
                    <label>
                      {t("6-digit code", "الرمز (6 أرقام)")}
                      <input
                        value={deskCode}
                        onChange={(e) => {
                          setDeskCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                          setDeskResult(null);
                          setDeskVerifiedId(null);
                        }}
                        inputMode="numeric"
                        placeholder="000000"
                        autoComplete="off"
                        dir="ltr"
                      />
                    </label>
                    <button className="primary-btn" type="submit">
                      <ShieldCheck size={16} />
                      {t("Verify visitor", "تحقق من الزائر")}
                    </button>
                  </form>
                  {deskResult && (
                    <div className={`desk-result ${deskResult}`} role="status">
                      {deskResult === "valid" ? <CircleCheck size={18} /> : <AlertCircle size={18} />}
                      {deskResult === "valid"
                        ? t(`Verified: ${deskVerifiedId} is here now.`, `تم التحقق: ${deskVerifiedId} موجود الآن.`)
                        : deskResult === "expired"
                          ? t(
                              "This code has expired. Ask the visitor to refresh their pass and read the new code.",
                              "انتهت صلاحية الرمز. اطلب من الزائر تحديث بطاقته وقراءة الرمز الجديد.",
                            )
                          : deskResult === "bad-id"
                            ? t(
                                "That BEYOND ID isn't complete. It looks like BYD-XXXX-XXXX.",
                                "معرّف بيوند غير مكتمل. شكله BYD-XXXX-XXXX.",
                              )
                            : t(
                                "Code doesn't match this BEYOND ID. Check both and try again.",
                                "الرمز لا يطابق معرّف بيوند. تحقق من الاثنين وحاول مجدداً.",
                              )}
                    </div>
                  )}
                  <button className="text-btn demo-shortcut" onClick={fillThisDeviceVisitor}>
                    <WandSparkles size={14} />
                    {t("Demo shortcut: use the visitor pass on this device", "اختصار تجريبي: استخدم بطاقة الزائر على هذا الجهاز")}
                  </button>
                </div>
                <div className={`desk-card ${deskVerifiedId ? "" : "is-disabled"}`}>
                  <div className="desk-step">
                    <span>02</span>
                    <div>
                      <b>{t("Share your story, then choose the encounter", "شارك حكايتك ثم اختر اللقاء")}</b>
                      <p>
                        {t(
                          "You can only issue the encounters you host.",
                          "يمكنك إصدار اللقاءات التي تستضيفها فقط.",
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="desk-encounters">
                    {[...deskAmbassador.stampIds, ...unassignedStampIds].map((id) => {
                      const st = styledStamp(id);
                      const story = storyFor(id);
                      return (
                        <button
                          key={id}
                          disabled={!deskVerifiedId}
                          className={deskIssued?.stampId === id ? "active" : ""}
                          onClick={() => issueForVisitor(id)}
                        >
                          {st && (
                            <div className="desk-encounter-art">
                              <StampArt stamp={{ ...st, earned: true }} small />
                            </div>
                          )}
                          <span>
                            <b>{stampName(id)}</b>
                            <small>{isAr ? story?.arTeaser : story?.teaser}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {deskIssued && (
                  <div className="desk-card desk-issued" role="status">
                    <div className="desk-step">
                      <span>03</span>
                      <div>
                        <b>{t("Show this stamp code to the visitor", "أظهر رمز الختم للزائر")}</b>
                        <p>
                          {t(
                            `Works only for ${deskVerifiedId}, today. The visitor enters it under “Enter stamp code”.`,
                            `يعمل فقط لـ ${deskVerifiedId} اليوم. يدخله الزائر في خانة "أدخل رمز الختم".`,
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="issued-code" dir="ltr">
                      {deskIssued.code}
                    </div>
                    <div className="issued-meta">
                      {stampName(deskIssued.stampId)} · {t("signed by", "بتوقيع")} {isAr ? deskAmbassador.ar : deskAmbassador.name}
                    </div>
                    <div className="peek-actions">
                      {deskVerifiedId === beyondId && (
                        <button className="primary-btn" onClick={deliverOnThisDevice}>
                          <ArrowUpRight size={16} />
                          {t("Demo: hand over to the visitor view", "تجريبي: انتقل إلى عرض الزائر")}
                        </button>
                      )}
                      <button className="outline-btn" onClick={resetDesk}>
                        <Users size={16} />
                        {t("Next visitor", "الزائر التالي")}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <p className="fine-print">
                {t(
                  "Prototype: ambassador sign-in is a sample selector. In production, ambassador accounts are approved by an administrator and stamp codes are redeemed on a server. Never photograph or keep visitor IDs.",
                  "نموذج أولي: اختيار السفير هنا نموذج. في الإنتاج يعتمد المسؤول حسابات السفراء وتُستبدل رموز الأختام على خادم. لا تصوّر معرفات الزوار ولا تحتفظ بها.",
                )}
              </p>
            </section>
          )}
          {page === "ambassador-passport" &&
            (() => {
              const sum = ambassadorSummary(youth, deskAmbassador.id);
              const myStories = sum.stories;
              return (
                <section className="content-section amb-passport">
                  <div className="amb-cover">
                    <div className="eyebrow">{t("AMBASSADOR PASSPORT · PRIVATE", "جواز السفير · خاص")}</div>
                    <h2>{t("A passport made of experience.", "جواز تصنعه التجربة.")}</h2>
                    <p>
                      {t(
                        "Visitors collect people. You collect experience. Only you see this, on this phone, and it never stores visitor names or IDs.",
                        "الزوار يجمعون الناس، وأنت تجمع التجربة. لا يراه غيرك على هذا الهاتف، ولا يحفظ أسماء الزوار أو معرفاتهم.",
                      )}
                    </p>
                    <div className="amb-id">
                      <span className="desk-avatar">{deskAmbassador.initial}</span>
                      <div>
                        <b>{isAr ? deskAmbassador.ar : deskAmbassador.name}</b>
                        <small>{isAr ? deskAmbassador.arRole : deskAmbassador.role}</small>
                      </div>
                    </div>
                    <div className="amb-stats">
                      <div>
                        <b>{sum.total}</b>
                        <span>{t("encounters hosted", "لقاءات مستضافة")}</span>
                      </div>
                      <div>
                        <b>{sum.hosted.length}</b>
                        <span>{t("places", "أماكن")}</span>
                      </div>
                      <div>
                        <b>{sum.milestones.filter((m) => m.reached).length}/{sum.milestones.length}</b>
                        <span>{t("milestones", "محطات")}</span>
                      </div>
                    </div>
                    {DEMO && <small className="amb-sample">{t("Sample data · presentation demo", "بيانات نموذجية · عرض تقديمي")}</small>}
                  </div>

                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("TRAINING", "التدريب")}</div>
                      <h2>{t("Three stamps before you host.", "ثلاثة أختام قبل أن تستضيف.")}</h2>
                    </div>
                  </div>
                  <div className="amb-stamps">
                    {trainingModules.map((m) => {
                      const done = sum.training.find((x) => x.id === m.id);
                      return (
                        <div className={`amb-stamp ${done ? "on" : ""}`} key={m.id}>
                          <div className="amb-seal">
                            <GraduationCap size={22} />
                          </div>
                          <b>{isAr ? m.ar : m.title}</b>
                          <p>{isAr ? m.arBody : m.body}</p>
                          {done ? (
                            <small className="amb-signed">
                              <BadgeCheck size={13} />
                              {t("Signed by programme supervisor (sample)", "وقّعه مشرف البرنامج (نموذج)")} · {done.date}
                            </small>
                          ) : (
                            <button
                              className="outline-btn"
                              onClick={() =>
                                setYouth((s) => ({
                                  ...s,
                                  training: {
                                    ...s.training,
                                    [deskAmbassador.id]: [...(s.training[deskAmbassador.id] || []), { id: m.id, date: today() }],
                                  },
                                }))
                              }
                            >
                              {t("Demo: supervisor sign-off", "عرض: توقيع المشرف")}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {!sum.trained && (
                    <p className="fine-print">
                      {t(
                        "In a live programme, the desk would unlock only after all three training stamps. In this prototype it stays open so the demo works.",
                        "في البرنامج الفعلي لا يُفتح المكتب إلا بعد أختام التدريب الثلاثة. في هذا النموذج يبقى مفتوحاً ليعمل العرض.",
                      )}
                    </p>
                  )}

                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("HOSTING", "الاستضافة")}</div>
                      <h2>{t("Every encounter you gave.", "كل لقاء قدّمته.")}</h2>
                    </div>
                  </div>
                  {sum.hosted.length ? (
                    <div className="amb-hosted">
                      {sum.hosted.map((h) => (
                        <div className="amb-host" key={h.stampId}>
                          <span className="amb-count">×{h.count}</span>
                          <div>
                            <b>{stampName(h.stampId)}</b>
                            <small>
                              {t("Last hosted", "آخر استضافة")} {h.last}
                            </small>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="amb-empty">
                      <p>{t("Issue your first stamp code at the desk and it appears here.", "أصدر أول رمز ختم من المكتب وسيظهر هنا.")}</p>
                      <button className="outline-btn" onClick={() => go("staff")}>
                        <QrCode size={16} />
                        {t("Open the desk", "افتح المكتب")}
                      </button>
                    </div>
                  )}

                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("STORY STUDIO", "استوديو الحكايات")}</div>
                      <h2>{t("Your words, your places.", "كلماتك، أماكنك.")}</h2>
                    </div>
                    <button
                      className="outline-btn"
                      onClick={() => {
                        setStoryDraft({ stampId: deskAmbassador.stampIds[0], story: "", arStory: "" });
                        setModal("story");
                      }}
                    >
                      <PenLine size={16} />
                      {t("Write a story", "اكتب حكاية")}
                    </button>
                  </div>
                  <p className="fine-print">
                    {t(
                      "Once an admin approves it, visitors unlock your story instead of the sample text when you stamp them.",
                      "بعد موافقة الإدارة، يفتح الزوار حكايتك بدلاً من النص النموذجي عندما تختمهم.",
                    )}
                  </p>
                  {myStories.length > 0 && (
                    <div className="review-list">
                      {myStories.map((x) => (
                        <div className="review-row" key={x.id}>
                          <div>
                            <b>{stampName(x.stampId)}</b>
                            <p>“{isAr && x.arStory ? x.arStory : x.story}”</p>
                            {x.note && <small>{t("Reviewer:", "المراجع:")} {x.note}</small>}
                          </div>
                          <span className={`status-chip ${x.status}`}>
                            {x.status === "approved"
                              ? t("Published", "منشورة")
                              : x.status === "declined"
                                ? t("Returned", "أُعيدت")
                                : t("Waiting for review", "بانتظار المراجعة")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="section-head compact">
                    <div>
                      <div className="eyebrow">{t("MILESTONES", "المحطات")}</div>
                      <h2>{t("What you have built.", "ما بنيته.")}</h2>
                    </div>
                  </div>
                  <div className="amb-milestones">
                    {sum.milestones.map((m) => (
                      <span className={`amb-milestone ${m.reached ? "on" : ""}`} key={m.id}>
                        <Award size={15} />
                        {isAr ? m.ar : m.title}
                      </span>
                    ))}
                  </div>
                </section>
              );
            })()}
          {page === "admin" && (
            <section className="content-section">
              <div className="dashboard-welcome">
                <div>
                  <div className="eyebrow">{t("PLATFORM STEWARDSHIP", "إدارة المنصة")}</div>
                  <h2>{t("Keep the community trustworthy.", "حافظ على موثوقية المجتمع.")}</h2>
                  <p>
                    {t(
                      "Review submissions before they appear publicly. This is a local demo queue.",
                      "راجع الطلبات قبل ظهورها للعامة. هذه قائمة مراجعة تجريبية محلية.",
                    )}
                  </p>
                </div>
                <div className="admin-badge">
                  <ShieldCheck size={25} />
                </div>
              </div>
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("AMBASSADORS", "السفراء")}</div>
                  <h2>{t("Who can issue stamps", "من يمكنه إصدار الأختام")}</h2>
                </div>
              </div>
              <div className="admin-ambassadors">
                {ambassadors.map((a) => (
                  <div key={a.id} className="admin-ambassador">
                    <span className="desk-avatar">{a.initial}</span>
                    <div>
                      <b>
                        {isAr ? a.ar : a.name} · <small>{isAr ? a.arRole : a.role}</small>
                      </b>
                      <p>{a.stampIds.map((id) => stampName(id)).join(" · ")}</p>
                    </div>
                    <span className="status-chip approved">
                      <BadgeCheck size={13} />
                      {t("Approved · sample", "معتمد · نموذج")}
                    </span>
                  </div>
                ))}
                <p className="fine-print">
                  {t(
                    "Each ambassador can only issue the encounters assigned to them. In production, ambassador accounts need administrator approval, supervision and guardian consent where required.",
                    "يمكن لكل سفير إصدار اللقاءات المخصصة له فقط. في الإنتاج تتطلب حسابات السفراء موافقة المسؤول والإشراف وموافقة ولي الأمر عند الحاجة.",
                  )}
                </p>
              </div>
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("YOUTH PROPOSALS", "مقترحات الشباب")}</div>
                  <h2>{t("Roles young people want to create", "أدوار يريد الشباب إنشاءها")}</h2>
                </div>
              </div>
              {youth.proposals.filter((p) => p.status === "pending").length === 0 ? (
                <p className="fine-print">{t("No proposals waiting.", "لا توجد مقترحات بانتظار المراجعة.")}</p>
              ) : (
                <div className="review-list">
                  {youth.proposals
                    .filter((p) => p.status === "pending")
                    .map((p) => (
                      <div className="review-card" key={p.id}>
                        <b>{p.title}</b>
                        <small>
                          {p.place} · {p.availability} · {p.date}
                        </small>
                        <p>
                          <strong>{t("What:", "ماذا:")}</strong> {p.what}
                        </p>
                        <p>
                          <strong>{t("Why it helps:", "لماذا يفيد:")}</strong> {p.why}
                        </p>
                        {p.skills && (
                          <p>
                            <strong>{t("Skills:", "المهارات:")}</strong> {p.skills}
                          </p>
                        )}
                        <small className={p.under18 ? "review-flag" : ""}>
                          <ShieldCheck size={13} />
                          {p.under18
                            ? t("Under 18 · guardian is aware · needs a named adult supervisor", "دون ١٨ · ولي الأمر على علم · يحتاج مشرفاً بالغاً محدداً")
                            : t("18 or over", "١٨ أو أكثر")}
                        </small>
                        <textarea
                          placeholder={t("Note to the young person (required to decline)", "ملاحظة للشاب (مطلوبة عند الرفض)")}
                          value={reviewNotes[p.id] || ""}
                          onChange={(e) => setReviewNotes((v) => ({ ...v, [p.id]: e.target.value }))}
                        />
                        <div className="review-actions">
                          <button className="primary-btn" onClick={() => reviewProposal(p.id, "approved")}>
                            <Check size={15} />
                            {t("Approve", "اعتماد")}
                          </button>
                          <button className="outline-btn" onClick={() => reviewProposal(p.id, "declined")}>
                            {t("Decline with note", "رفض مع ملاحظة")}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("AMBASSADOR STORIES", "حكايات السفراء")}</div>
                  <h2>{t("Stories waiting to be published", "حكايات بانتظار النشر")}</h2>
                </div>
              </div>
              {youth.stories.filter((x) => x.status === "pending").length === 0 ? (
                <p className="fine-print">{t("No stories waiting.", "لا توجد حكايات بانتظار المراجعة.")}</p>
              ) : (
                <div className="review-list">
                  {youth.stories
                    .filter((x) => x.status === "pending")
                    .map((x) => {
                      const a = ambassadorById(x.ambassadorId);
                      return (
                        <div className="review-card" key={x.id}>
                          <b>
                            {stampName(x.stampId)} · {a ? (isAr ? a.ar : a.name) : ""}
                          </b>
                          <small>{x.date}</small>
                          <p>“{x.story}”</p>
                          {x.arStory && <p dir="rtl">“{x.arStory}”</p>}
                          <textarea
                            placeholder={t("Note to the ambassador (required to return)", "ملاحظة للسفير (مطلوبة عند الإعادة)")}
                            value={reviewNotes[x.id] || ""}
                            onChange={(e) => setReviewNotes((v) => ({ ...v, [x.id]: e.target.value }))}
                          />
                          <div className="review-actions">
                            <button className="primary-btn" onClick={() => reviewStory(x.id, "approved")}>
                              <Check size={15} />
                              {t("Publish", "نشر")}
                            </button>
                            <button className="outline-btn" onClick={() => reviewStory(x.id, "declined")}>
                              {t("Return with note", "إعادة مع ملاحظة")}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("BUSINESS SUBMISSIONS", "طلبات الأعمال")}</div>
                  <h2>{t("Needs review", "تحتاج إلى مراجعة")}</h2>
                </div>
                <span className="count-pill">{biz.filter((b) => !b.verified).length}</span>
              </div>
              {biz.filter((b) => !b.verified).length ? (
                biz
                  .filter((b) => !b.verified)
                  .map((b) => (
                    <div className="review-row" key={b.id}>
                      <div>
                        <b>{b.name}</b>
                        <small>
                          {b.category} · {b.area} ·{" "}
                          {b.youthLed ? t("Youth-led", "بقيادة الشباب") : t("Business", "نشاط تجاري")}
                        </small>
                        {contactLinks(b.contact).length > 0 && (
                          <small dir="ltr" className="contact-review">
                            {contactLinks(b.contact).map((c) => c.text).join(" · ")}
                          </small>
                        )}
                      </div>
                      <div>
                        <button
                          className="outline-btn"
                          onClick={() => {
                            setBiz((v) => v.map((x) => (x.id === b.id ? { ...x, verified: true } : x)));
                            setStamps((v) =>
                              v.some((st) => st.businessId === b.id)
                                ? v
                                : [
                                    ...v,
                                    {
                                      id: `sb-${b.id}`,
                                      placeId: `business-${b.id}`,
                                      businessId: b.id,
                                      title: b.name,
                                      arTitle: b.ar,
                                      date: "—",
                                      ...defaultStampDesign,
                                      ...b.stampDesign,
                                      rotation: 0,
                                      story: b.description,
                                      arStory: b.arDescription,
                                      earned: false,
                                    },
                                  ],
                            );
                            notify(
                              t(
                                "Business approved in this local demo. Its stamp is now available in the passport catalogue.",
                                "تم اعتماد النشاط في هذا العرض المحلي، وأصبح ختمه متاحاً في دليل الجواز.",
                              ),
                            );
                          }}
                        >
                          <Check size={15} />
                          {t("Approve demo", "اعتماد تجريبي")}
                        </button>
                        <button
                          className="icon-btn"
                          onClick={() => setBiz((v) => v.filter((x) => x.id !== b.id))}
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </div>
                  ))
              ) : (
                <Empty
                  title={t("Nothing waiting for review", "لا توجد طلبات للمراجعة")}
                  body={t(
                    "Try it: switch to Business, choose “Add another listing”, then come back here to approve it.",
                    "جرّب: انتقل إلى النشاط، واختر \"أضف قائمة أخرى\"، ثم عد إلى هنا لاعتمادها.",
                  )}
                />
              )}
              <div className="section-head compact">
                <div>
                  <div className="eyebrow">{t("OPPORTUNITY SUBMISSIONS", "طلبات الفرص")}</div>
                  <h2>{t("Youth programme listings", "قوائم برنامج الشباب")}</h2>
                </div>
              </div>
              {ops.filter((o) => o.status === "draft").length === 0 && (
                <Empty
                  title={t("No opportunity drafts waiting", "لا توجد مسودات فرص بانتظار المراجعة")}
                  body={t(
                    "New youth opportunities are saved as drafts before admin review.",
                    "تُحفظ فرص الشباب الجديدة كمسودات قبل مراجعة الإدارة.",
                  )}
                />
              )}
              {ops
                .filter((o) => o.status === "draft")
                .map((o) => (
                  <div className="review-row" key={o.id}>
                    <div>
                      <b>{o.title}</b>
                      <small>
                        {o.kind} · {o.area} · {o.supervisor} ·{" "}
                        {o.eligibility || t("Eligibility missing", "الأهلية غير محددة")}
                      </small>
                      <p className="review-safeguarding">
                        {o.safeguardingPlan || t("Safeguarding plan missing", "خطة السلامة غير محددة")}
                      </p>
                    </div>
                    <div>
                      <button
                        className="outline-btn"
                        disabled={
                          !o.supervisor?.trim() || !o.eligibility?.trim() || !o.safeguardingPlan?.trim()
                        }
                        onClick={() => {
                          setOps((v) => v.map((x) => (x.id === o.id ? { ...x, status: "open" } : x)));
                          notify(
                            t(
                              "Opportunity approved in this local demo only.",
                              "تم اعتماد الفرصة في هذا العرض المحلي فقط.",
                            ),
                          );
                        }}
                      >
                        <Check size={15} />
                        {t("Approve demo listing", "اعتماد القائمة التجريبية")}
                      </button>
                      <button
                        className="icon-btn"
                        onClick={() => setOps((v) => v.filter((x) => x.id !== o.id))}
                        aria-label={t("Remove draft", "حذف المسودة")}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
            </section>
          )}
          <footer className="app-footer">
            <div>
              <b>BEYOND</b>
              <span>WHY STOP? GO BEYOND.</span>
            </div>
            <p>
              {t(
                "An independent prototype for community-led discovery in Al Dhafra.",
                "نموذج أولي مستقل للاستكشاف المجتمعي في الظفرة.",
              )}
            </p>
            <div className="footer-links">
              <a
                href="https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra"
                target="_blank"
                rel="noreferrer"
              >
                {t("Official region guide", "دليل المنطقة الرسمي")} <ExternalLink size={12} />
              </a>
              <a href="https://liwainternationalfestival.ae/" target="_blank" rel="noreferrer">
                {t("Liwa Festival", "مهرجان ليوا")} <ExternalLink size={12} />
              </a>
            </div>
          </footer>
          <nav className="mobile-bottom-nav" aria-label={t("Main navigation", "التنقل الرئيسي")}>
            {role === "visitor" || role === "youth" ? (
              <>
                <button className={page === "home" ? "active" : ""} onClick={() => go("home")}>
                  <Compass size={19} />
                  <span>{t("Home", "الرئيسية")}</span>
                </button>
                <button className={page === "discover" ? "active" : ""} onClick={() => go("discover")}>
                  <MapPinned size={19} />
                  <span>{t("Discover", "استكشف")}</span>
                </button>
                <button
                  className={page === "businesses" || page === "business-category" ? "active" : ""}
                  onClick={() => go("businesses")}
                >
                  <Store size={19} />
                  <span>{t("Businesses", "الأعمال")}</span>
                </button>
                <button className={page === "community" ? "active" : ""} onClick={() => go("community")}>
                  <Users size={19} />
                  <span>{t("Youth", "الشباب")}</span>
                </button>
                <button className={page === "passport" ? "active" : ""} onClick={() => go("passport")}>
                  <BookOpen size={19} />
                  <span>{t("Passport", "الجواز")}</span>
                </button>
              </>
            ) : role === "business" ? (
              <>
                <button
                  className={page === "business-dashboard" ? "active" : ""}
                  onClick={() => go("business-dashboard")}
                >
                  <LayoutDashboard size={19} />
                  <span>{t("Overview", "الرئيسية")}</span>
                </button>
                <button className={page === "offerings" ? "active" : ""} onClick={() => go("offerings")}>
                  <Store size={19} />
                  <span>{t("Listings", "القوائم")}</span>
                </button>
                <button
                  className={page === "business-feedback" ? "active" : ""}
                  onClick={() => go("business-feedback")}
                >
                  <MessageCircle size={19} />
                  <span>{t("Feedback", "الملاحظات")}</span>
                </button>
                <button className={page === "profile" ? "active" : ""} onClick={() => go("profile")}>
                  <UserRound size={19} />
                  <span>{t("Profile", "الملف")}</span>
                </button>
              </>
            ) : role === "staff" ? (
              <>
                <button className={page === "staff" ? "active" : ""} onClick={() => go("staff")}>
                  <QrCode size={19} />
                  <span>{t("Desk", "المكتب")}</span>
                </button>
                <button
                  className={page === "ambassador-passport" ? "active" : ""}
                  onClick={() => go("ambassador-passport")}
                >
                  <Award size={19} />
                  <span>{t("My passport", "جوازي")}</span>
                </button>
                <button className={page === "profile" ? "active" : ""} onClick={() => go("profile")}>
                  <UserRound size={19} />
                  <span>{t("Profile", "الملف")}</span>
                </button>
              </>
            ) : (
              <>
                <button className={page === "admin" ? "active" : ""} onClick={() => go("admin")}>
                  <ShieldCheck size={19} />
                  <span>{t("Review", "المراجعة")}</span>
                </button>
                <button className={page === "profile" ? "active" : ""} onClick={() => go("profile")}>
                  <UserRound size={19} />
                  <span>{t("Profile", "الملف")}</span>
                </button>
              </>
            )}
          </nav>
          <button
            className="floating-guide"
            onClick={() => go("guide")}
            aria-label={t("Open BEYOND guide", "افتح مرشد بيوند")}
          >
            <Sparkles size={20} />
            <span>{t("Ask BEYOND", "اسأل بيوند")}</span>
          </button>
        </main>
      </div>
      {selectedPlace && (
        <div className="overlay" onClick={() => setSelectedPlace(null)}>
          <div
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPlace ? selectedPlace.name : t("Place details", "تفاصيل المكان")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label={t("Close place details", "إغلاق تفاصيل المكان")}
              onClick={() => setSelectedPlace(null)}
            >
              <X />
            </button>
            <div className="destination-gallery">
              <div className="gallery-stage">
                <img
                  className="detail-hero"
                  src={activeGalleryImage?.src || selectedPlace.image}
                  alt={
                    locale === "ar"
                      ? activeGalleryImage?.arCaption || selectedPlace.ar
                      : activeGalleryImage?.caption || selectedPlace.name
                  }
                  onError={(e) => {
                    e.currentTarget.src = selectedPlace.image;
                  }}
                />
                <div className="gallery-overlay-top">
                  <span>{t("DESTINATION GALLERY", "معرض الوجهة")}</span>
                  <b>
                    {String(Math.min(galleryIndex + 1, currentPlaceGallery.length)).padStart(2, "0")} /{" "}
                    {String(currentPlaceGallery.length).padStart(2, "0")}
                  </b>
                </div>
                {currentPlaceGallery.length > 1 && (
                  <>
                    <button
                      className="gallery-arrow gallery-prev"
                      aria-label={t("Previous photo", "الصورة السابقة")}
                      onClick={() =>
                        setGalleryIndex(
                          (i) => (i - 1 + currentPlaceGallery.length) % currentPlaceGallery.length,
                        )
                      }
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      className="gallery-arrow gallery-next"
                      aria-label={t("Next photo", "الصورة التالية")}
                      onClick={() => setGalleryIndex((i) => (i + 1) % currentPlaceGallery.length)}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
              <div className="gallery-caption-row">
                <span>
                  {locale === "ar" ? activeGalleryImage?.arCaption || "" : activeGalleryImage?.caption || ""}
                </span>
                {activeGalleryImage?.sourceUrl && (
                  <a href={activeGalleryImage.sourceUrl} target="_blank" rel="noreferrer">
                    {t("Photo source", "مصدر الصورة")} <ExternalLink size={12} />
                  </a>
                )}
              </div>
              {currentPlaceGallery.length > 1 && (
                <div
                  className="gallery-thumbnails"
                  aria-label={t("Choose gallery photo", "اختر صورة من المعرض")}
                >
                  {currentPlaceGallery.map((photo, i) => (
                    <button
                      key={`${photo.src}-${i}`}
                      className={galleryIndex === i ? "active" : ""}
                      aria-label={`${t("Photo", "صورة")} ${i + 1}`}
                      onClick={() => setGalleryIndex(i)}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = selectedPlace.image;
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
              <div className="gallery-credit">{activeGalleryImage?.credit || selectedPlace.source}</div>
            </div>
            <div className="detail-content">
              <span className="eyebrow">
                {selectedPlace.area.toUpperCase()} · {selectedPlace.type.toUpperCase()}
              </span>
              <h2>{locale === "ar" ? selectedPlace.ar : selectedPlace.name}</h2>
              <p>{locale === "ar" ? selectedPlace.arDescription : selectedPlace.description}</p>
              <div className="source-note">
                <ShieldCheck size={15} />
                {t("Editorially curated · source:", "محتوى تحريري · المصدر:")} {selectedPlace.source} ·{" "}
                <a
                  href={
                    selectedPlace.sourceUrl || "https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra"
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Open source", "افتح المصدر")} <ExternalLink size={12} />
                </a>
              </div>
              <div className="detail-actions">
                <button
                  className="primary-btn"
                  onClick={() => {
                    setSavedPlaces((v) =>
                      v.includes(selectedPlace.id)
                        ? v.filter((x) => x !== selectedPlace!.id)
                        : [...v, selectedPlace!.id],
                    );
                    notify(t("Saved places updated.", "تم تحديث الأماكن المحفوظة."));
                  }}
                >
                  <Bookmark size={15} />
                  {savedPlaces.includes(selectedPlace.id)
                    ? t("Saved", "محفوظ")
                    : t("Save place", "احفظ المكان")}
                </button>
                <a
                  className="outline-btn"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedPlace.name + " Al Dhafra Abu Dhabi UAE")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} />
                  {t("Open directions", "افتح الاتجاهات")} <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      {selectedBiz && (
        <div className="overlay" onClick={() => setSelectedBiz(null)}>
          <div
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedBiz ? selectedBiz.name : t("Business details", "تفاصيل النشاط")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label={t("Close business details", "إغلاق تفاصيل النشاط")}
              onClick={() => setSelectedBiz(null)}
            >
              <X />
            </button>
            <img
              className="detail-hero"
              src={selectedBiz.image}
              alt={locale === "ar" ? selectedBiz.ar : selectedBiz.name}
            />
            <div className="detail-content">
              <span className="eyebrow">
                {selectedBiz.category.toUpperCase()} · {selectedBiz.area.toUpperCase()}
              </span>
              <h2>{locale === "ar" ? selectedBiz.ar : selectedBiz.name}</h2>
              <p>{locale === "ar" ? selectedBiz.arDescription : selectedBiz.description}</p>
              <div className="business-profile-meta">
                <span>
                  <MapPin size={14} />
                  {selectedBiz.area}
                </span>
                <span>
                  <Clock3 size={14} />
                  {selectedBiz.hours}
                </span>
              </div>
              <div className="business-flags">
                {selectedBiz.verified ? (
                  <span className="demo-chip">
                    {t("DEMO LISTING · NOT A CONFIRMED VENDOR", "قائمة تجريبية · ليست جهة مشاركة مؤكدة")}
                  </span>
                ) : (
                  <span className="status closed">{t("Pending review", "بانتظار المراجعة")}</span>
                )}
                {selectedBiz.youthLed && (
                  <span className="youth-chip">{t("Youth-led", "بقيادة الشباب")}</span>
                )}
              </div>
              <h3>{t("Contact", "التواصل")}</h3>
              {contactLinks(selectedBiz.contact).length ? (
                <div className="contact-links">
                  {contactLinks(selectedBiz.contact).map((c) => (
                    <a
                      key={c.kind}
                      className="contact-link"
                      href={c.href}
                      target={c.href.startsWith("https:") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      <ContactIcon kind={c.kind} />
                      <span>
                        <small>{t(contactKinds.find((k) => k.kind === c.kind)!.en, contactKinds.find((k) => k.kind === c.kind)!.ar)}</small>
                        <b dir="ltr">{c.text}</b>
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="contact-empty">
                  {t("This business has not shared contact details yet.", "لم يشارك هذا النشاط بيانات التواصل بعد.")}
                </p>
              )}
              <h3>{t("What you can find", "ما يمكنك العثور عليه")}</h3>
              {selectedBiz.items.map((it) => (
                <div className="offering-row" key={it.id}>
                  <div>
                    <b>{locale === "ar" ? it.ar : it.name}</b>
                    <small>{it.type}</small>
                  </div>
                  <strong>{it.price}</strong>
                </div>
              ))}
              <div className="business-stamp-preview">
                <StampArt stamp={selectedBizStamp!} small />
                <div>
                  <b>{t("Passport stamp", "ختم الجواز")}</b>
                  <small>
                    {selectedBizStamp?.earned
                      ? t("Already collected", "تم جمعه بالفعل")
                      : t("Available to collect after a verified visit", "متاح بعد زيارة يتم التحقق منها")}
                  </small>
                </div>
                {role === "business" && (
                  <button className="outline-btn" onClick={() => openStampDesigner(selectedBiz)}>
                    <Palette size={14} />
                    {t("Edit design", "تعديل التصميم")}
                  </button>
                )}
              </div>
              <div className="business-stamp-note">
                <BookOpen size={18} />
                <div>
                  <b>{t("How to collect this stamp", "كيفية جمع هذا الختم")}</b>
                  <p>
                    {t(
                      "Visit in person and ask an approved ambassador to verify your experience and add this business stamp to your passport.",
                      "زُر النشاط حضورياً واطلب من سفير معتمد التحقق من تجربتك وإضافة ختم النشاط إلى جوازك.",
                    )}
                  </p>
                </div>
              </div>
              <div className="detail-actions">
                <button
                  className="primary-btn"
                  onClick={() => {
                    if (!stamps.some((x) => x.businessId === selectedBiz?.id && x.earned)) {
                      notify(
                        t(
                          "Meet the ambassador here and collect this encounter stamp first. Only verified visitors can leave feedback.",
                          "قابل السفير هنا واجمع ختم هذا اللقاء أولاً. الملاحظات متاحة للزوار الموثّقين فقط.",
                        ),
                        "error",
                      );
                      return;
                    }
                    setModal("feedback");
                  }}
                >
                  <MessageCircle size={15} />
                  {t("Leave private feedback", "اترك ملاحظة خاصة")}
                </button>
                <a
                  className="outline-btn"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedBiz.area + " Al Dhafra UAE")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} />
                  {t("Directions", "الاتجاهات")} <ExternalLink size={13} />
                </a>
              </div>
              <p className="fine-print">
                {t(
                  "Only verified visitors can submit feedback in the live product. This prototype stores feedback locally and anonymously.",
                  "يمكن للزوار المعتمدين فقط إرسال الملاحظات في المنتج الفعلي. يحفظ هذا النموذج الملاحظات محلياً وبشكل مجهول.",
                )}
              </p>
            </div>
          </div>
        </div>
      )}
      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <div
            className="form-modal"
            role="dialog"
            aria-modal="true"
            aria-label={t("BEYOND dialog", "نافذة بيوند")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label={t("Close dialog", "إغلاق النافذة")}
              onClick={() => setModal(null)}
            >
              <X />
            </button>
            {modal === "stamp" && selectedStamp && (() => {
              const amb = ambassadorById(selectedStamp.ambassadorId) || ambassadorFor(selectedStamp.id);
              const story = storyFor(selectedStamp.id);
              const memory = memoryFor(selectedStamp.id);
              return (
                <>
                  <div className={`stamp-modal-art ${selectedStamp.earned ? "" : "is-locked"}`}>
                    <StampArt stamp={selectedStamp} />
                  </div>
                  <div className="eyebrow">
                    {selectedStamp.earned
                      ? t("COLLECTED ENCOUNTER", "لقاء مجموع")
                      : t("AN ENCOUNTER AHEAD", "لقاء ينتظرك")}
                  </div>
                  <h2>{isAr ? selectedStamp.arTitle : selectedStamp.title}</h2>
                  {amb && (
                    <div className="ambassador-line">
                      <span className="desk-avatar">{amb.initial}</span>
                      <span>
                        <b>
                          {selectedStamp.earned
                            ? t(`Stamped by ${amb.name}`, `بتوقيع ${amb.ar}`)
                            : t(`Your host: ${amb.name}`, `مضيفك: ${amb.ar}`)}
                        </b>
                        <small>
                          {isAr ? amb.arRole : amb.role} · {t("sample ambassador", "سفير نموذجي")}
                        </small>
                      </span>
                    </div>
                  )}
                  {selectedStamp.earned ? (
                    <p className="encounter-story">{story ? (isAr ? story.arStory : story.story) : isAr ? selectedStamp.arStory : selectedStamp.story}</p>
                  ) : (
                    <>
                      {story && <p className="encounter-teaser">“{isAr ? story.arTeaser : story.teaser}”</p>}
                      <div className="stamp-claim-instructions">
                        {t(
                          "How to collect it: go there in person, meet the ambassador, and show your BEYOND pass. They'll give you a stamp code that unlocks the full story.",
                          "كيفية جمعه: اذهب حضورياً، وقابل السفير، وأظهر بطاقة بيوند. سيعطيك رمز ختم يفتح الحكاية كاملة.",
                        )}
                      </div>
                    </>
                  )}
                  {selectedStamp.earned && (
                    <div className="memory-form">
                      <div className="eyebrow">{memory ? t("YOUR MEMORY", "ذكراك") : t("ADD A MEMORY", "أضف ذكرى")}</div>
                      <div className="star-row" role="radiogroup" aria-label={t("Rate this encounter", "قيّم هذا اللقاء")}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            role="radio"
                            aria-checked={memoryDraft.rating === n}
                            aria-label={`${n}/5`}
                            className={memoryDraft.rating >= n ? "on" : ""}
                            onClick={() => setMemoryDraft((d) => ({ ...d, rating: n }))}
                          >
                            <Star size={22} />
                          </button>
                        ))}
                        <small>{t("Private to you", "خاص بك")}</small>
                      </div>
                      <textarea
                        value={memoryDraft.note}
                        maxLength={280}
                        onChange={(e) => setMemoryDraft((d) => ({ ...d, note: e.target.value }))}
                        placeholder={t("What will you remember about this encounter?", "ما الذي ستتذكره من هذا اللقاء؟")}
                      />
                      <div className="photo-row">
                        {memoryDraft.photo && <img src={memoryDraft.photo} alt={t("Selected photo", "الصورة المختارة")} />}
                        <label className="outline-btn photo-pick">
                          <ImagePlus size={16} />
                          {memoryDraft.photo ? t("Change photo", "غيّر الصورة") : t("Add a photo", "أضف صورة")}
                          <input type="file" accept="image/*" onChange={(e) => pickPhoto(e.target.files?.[0])} hidden />
                        </label>
                        {memoryDraft.photo && (
                          <button className="text-btn" onClick={() => setMemoryDraft((d) => ({ ...d, photo: undefined }))}>
                            <Trash2 size={14} />
                            {t("Remove", "إزالة")}
                          </button>
                        )}
                      </div>
                      <button className="primary-btn full-btn" onClick={() => saveMemory(selectedStamp.id)}>
                        <Heart size={16} />
                        {t("Save memory on this device", "احفظ الذكرى على هذا الجهاز")}
                      </button>
                    </div>
                  )}
                  <button
                    className="outline-btn full-btn"
                    onClick={() => {
                      setModal(null);
                      if (selectedStamp.businessId) {
                        const b = biz.find((x) => x.id === selectedStamp.businessId);
                        if (b) setSelectedBiz(b);
                      } else {
                        const p = places.find((x) => x.id === selectedStamp.placeId);
                        if (p) setSelectedPlace(p);
                      }
                    }}
                  >
                    {t(
                      selectedStamp.businessId ? "Open business details" : "Open place details",
                      selectedStamp.businessId ? "افتح تفاصيل النشاط" : "افتح تفاصيل المكان",
                    )}{" "}
                    <ArrowUpRight size={15} />
                  </button>
                </>
              );
            })()}
            {modal === "pass" && (
              <div className="pass-modal">
                <div className="eyebrow">{t("YOUR BEYOND PASS", "بطاقة بيوند")}</div>
                <h2>{t("Show this to the ambassador.", "أظهر هذه للسفير.")}</h2>
                <div className="pass-card">
                  <small>{t("BEYOND ID", "معرّف بيوند")}</small>
                  <b className="pass-id" dir="ltr">{beyondId}</b>
                  <small>{t("LIVE CODE", "الرمز المباشر")}</small>
                  <div className="pass-code" dir="ltr" aria-live="polite">
                    {visitorCodeNow.code.slice(0, 3)} {visitorCodeNow.code.slice(3)}
                  </div>
                  <div className="pass-timer">
                    <span style={{ width: `${(secondsLeft * 1000 * 100) / VISITOR_CODE_WINDOW_MS}%` }} />
                  </div>
                  <small>
                    {t(`New code in ${secondsLeft}s`, `رمز جديد خلال ${secondsLeft} ث`)}
                  </small>
                </div>
                <form
                  className="receive-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    redeem(receiveCode);
                  }}
                >
                  <label>
                    {t("Enter stamp code", "أدخل رمز الختم")}
                    <input
                      value={receiveCode}
                      onChange={(e) => {
                        setReceiveCode(e.target.value.toUpperCase());
                        setReceiveError("");
                      }}
                      placeholder="XXXX-XXXX"
                      autoCapitalize="characters"
                      autoComplete="off"
                      dir="ltr"
                    />
                  </label>
                  <button className="primary-btn" type="submit" disabled={receiveCode.replace(/[^A-Za-z0-9]/g, "").length !== 8}>
                    <Check size={16} />
                    {t("Collect stamp", "اجمع الختم")}
                  </button>
                </form>
                {receiveError && (
                  <div className="desk-result invalid" role="alert">
                    <AlertCircle size={18} />
                    {receiveError}
                  </div>
                )}
                <p className="fine-print">
                  {t(
                    "Your ID never leaves your phone unless you show it. No location tracking, no account details shared.",
                    "لا يغادر معرّفك هاتفك إلا عندما تُظهره. لا تتبع للموقع ولا مشاركة لبيانات الحساب.",
                  )}
                </p>
              </div>
            )}
            {modal === "reveal" && revealId && (() => {
              const st = styledStamp(revealId);
              const amb = ambassadorById(st?.ambassadorId) || ambassadorFor(revealId);
              const story = storyFor(revealId);
              const onTrails = trailProgress.filter((tr) => tr.stampIds.includes(revealId));
              const newMilestones = achievements.filter(
                (a) => unlockedAchievementIds.includes(a.id) && !revealBefore.includes(a.id),
              );
              return (
                <div className="reveal">
                  <div className="reveal-burst" aria-hidden="true">
                    {Array.from({ length: 12 }, (_, i) => (
                      <i key={i} style={{ "--a": `${i * 30}deg` } as CSSProperties} />
                    ))}
                  </div>
                  <div className="reveal-art">
                    {st && <StampArt stamp={{ ...st, earned: true }} />}
                  </div>
                  <div className="eyebrow">{t("NEW ENCOUNTER", "لقاء جديد")}</div>
                  <h2>{stampName(revealId)}</h2>
                  {amb && (
                    <div className="ambassador-line">
                      <span className="desk-avatar">{amb.initial}</span>
                      <span>
                        <b>{t(`Stamped by ${amb.name}`, `بتوقيع ${amb.ar}`)}</b>
                        <small>{isAr ? amb.arRole : amb.role}</small>
                      </span>
                    </div>
                  )}
                  <p className="encounter-story">
                    {story ? (isAr ? story.arStory : story.story) : isAr ? st?.arStory : st?.story}
                  </p>
                  {onTrails.map((tr) => (
                    <div key={tr.id} className={`reveal-trail ${tr.done === tr.stampIds.length ? "complete" : ""}`}>
                      <Route size={15} />
                      <span>
                        {isAr ? tr.ar : tr.title}: {tr.done}/{tr.stampIds.length}
                        {tr.done === tr.stampIds.length && <b> · {t("Trail complete! Keepsake page unlocked.", "اكتمل المسار! تم فتح الصفحة التذكارية.")}</b>}
                      </span>
                    </div>
                  ))}
                  {newMilestones.map((a) => (
                    <div key={a.id} className="milestone-unlocked">
                      <Award size={16} />
                      <span>
                        <small>{t("MILESTONE UNLOCKED", "محطة جديدة")}</small>
                        <b>{isAr ? a.ar : a.title}</b>
                      </span>
                    </div>
                  ))}
                  <div className="peek-actions">
                    <button className="primary-btn" onClick={() => openStampDetails(revealId)}>
                      <ImagePlus size={16} />
                      {t("Add a memory", "أضف ذكرى")}
                    </button>
                    <button className="outline-btn" onClick={() => setModal(null)}>
                      {t("Done", "تم")}
                    </button>
                  </div>
                </div>
              );
            })()}
            {modal === "postcard" && postcardUrl && (
              <div className="postcard-modal">
                <div className="eyebrow">{t("JOURNEY POSTCARD", "بطاقة الرحلة")}</div>
                <h2>{t("Your Al Dhafra, in one card.", "ظفرتك في بطاقة واحدة.")}</h2>
                <img src={postcardUrl} alt={t("Your BEYOND journey postcard", "بطاقة رحلتك في بيوند")} />
                <div className="peek-actions">
                  <a className="primary-btn" href={postcardUrl} download="beyond-journey.png">
                    <Download size={16} />
                    {t("Save image", "احفظ الصورة")}
                  </a>
                  <button
                    className="outline-btn"
                    onClick={async () => {
                      try {
                        const blob = await (await fetch(postcardUrl)).blob();
                        const file = new File([blob], "beyond-journey.png", { type: "image/png" });
                        if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "BEYOND" });
                        else notify(t("Sharing isn't available here. Use Save image instead.", "المشاركة غير متاحة هنا. استخدم حفظ الصورة."), "error");
                      } catch {
                        /* user cancelled */
                      }
                    }}
                  >
                    <Share2 size={16} />
                    {t("Share", "مشاركة")}
                  </button>
                </div>
                <p className="fine-print">{t("Created on your device. Nothing was uploaded.", "أُنشئت على جهازك. لم يُرفع أي شيء.")}</p>
              </div>
            )}
            {modal === "new-business" && (
              <>
                <div className="eyebrow">{t("JOIN THE DIRECTORY", "انضم إلى الدليل")}</div>
                <h2>{t("Create your business profile", "أنشئ ملف نشاطك")}</h2>
                <p>
                  {t(
                    "Add your details, then design a stamp visitors will remember. Your listing stays a draft until admin review.",
                    "أضف بياناتك ثم صمّم ختماً يتذكره الزوار. تبقى قائمتك مسودة حتى مراجعة الإدارة.",
                  )}
                </p>
                <form
                  className="stack-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    addBusiness();
                  }}
                >
                  <label>
                    {t("Business name", "اسم النشاط")}
                    <input
                      required
                      value={newItem.name}
                      onChange={(e) => setNewItem((v) => ({ ...v, name: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Arabic business name", "اسم النشاط بالعربية")}
                    <input
                      required
                      value={newItem.ar}
                      onChange={(e) => setNewItem((v) => ({ ...v, ar: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Category", "التصنيف")}
                    <select
                      required
                      value={newItem.category}
                      onChange={(e) => setNewItem((v) => ({ ...v, category: e.target.value }))}
                    >
                      <option>Crafts & design</option>
                      <option>Food & drink</option>
                      <option>Culture & workshops</option>
                      <option>Fashion & accessories</option>
                      <option>Experiences & services</option>
                      <option>Beauty & wellness</option>
                    </select>
                  </label>
                  <label>
                    {t("Area", "المنطقة")}
                    <input
                      required
                      value={newItem.area}
                      onChange={(e) => setNewItem((v) => ({ ...v, area: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Short description", "وصف مختصر")}
                    <textarea
                      required
                      value={newItem.description}
                      onChange={(e) => setNewItem((v) => ({ ...v, description: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("First product price", "سعر المنتج الأول")}
                    <input
                      required
                      value={newItem.price}
                      onChange={(e) => setNewItem((v) => ({ ...v, price: e.target.value }))}
                      placeholder="AED 25"
                    />
                  </label>
                  <fieldset className="contact-fieldset">
                    <legend>{t("Contact details (optional)", "بيانات التواصل (اختياري)")}</legend>
                    <p>
                      {t(
                        "Shown publicly on your listing once approved. Add only business contacts you are happy for visitors to use.",
                        "تظهر للجميع في صفحة نشاطك بعد الاعتماد. أضف فقط وسائل تواصل النشاط التي ترغب أن يستخدمها الزوار.",
                      )}
                    </p>
                    <div className="contact-grid">
                      {contactKinds.map((c) => (
                        <label key={c.kind}>
                          {t(c.en, c.ar)}
                          <input
                            dir="ltr"
                            type={c.kind === "email" ? "email" : c.kind === "phone" || c.kind === "whatsapp" ? "tel" : "text"}
                            value={newItem.contact[c.kind] ?? ""}
                            onChange={(e) =>
                              setNewItem((v) => ({ ...v, contact: { ...v.contact, [c.kind]: e.target.value } }))
                            }
                            placeholder={c.placeholder}
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="stamp-designer-divider">
                    <span>{t("YOUR BUSINESS STAMP", "ختم نشاطك")}</span>
                    <p>
                      {t(
                        "Choose a template, shape, ink and the words visitors will see around your stamp. No drawing required.",
                        "اختر قالباً وشكلاً وحبراً والكلمات التي ستظهر حول ختمك. لا حاجة للرسم.",
                      )}
                    </p>
                  </div>
                  <StampDesigner
                    value={newItem.stampDesign}
                    onChange={(stampDesign) => setNewItem((v) => ({ ...v, stampDesign }))}
                    title={newItem.name || t("Your business", "نشاطك")}
                    locale={locale}
                  />
                  <button className="primary-btn full-btn" type="submit">
                    {t("Save business draft", "احفظ مسودة النشاط")}
                  </button>
                </form>
              </>
            )}
            {modal === "stamp-designer" && stampTarget && (
              <>
                <div className="eyebrow">{t("BUSINESS IDENTITY", "هوية النشاط")}</div>
                <h2>{t("Customize your passport stamp", "خصّص ختم جواز نشاطك")}</h2>
                <p>
                  {t(
                    "This design is used in your business profile and on the stamp visitors collect. You can change it whenever you like.",
                    "يُستخدم هذا التصميم في ملف نشاطك وعلى الختم الذي يجمعه الزوار. يمكنك تغييره متى شئت.",
                  )}
                </p>
                <StampDesigner
                  value={stampDraft}
                  onChange={setStampDraft}
                  title={stampTarget.name}
                  locale={locale}
                />
                <button className="primary-btn full-btn" onClick={saveStampDesign}>
                  {t("Save stamp design", "احفظ تصميم الختم")}
                </button>
              </>
            )}
            {modal === "propose" && (
              <>
                <div className="eyebrow">{t("GO BEYOND THE LIST", "ما وراء القائمة")}</div>
                <h2>{t("Propose your own role", "اقترح دورك الخاص")}</h2>
                <p>
                  {t(
                    "Describe what you would do to help Liwa Festival and its visitors. An adult supervisor will approve it or reply with a note.",
                    "صف ما ستفعله لمساعدة مهرجان ليوا وزواره. سيعتمده مشرف بالغ أو يرد بملاحظة.",
                  )}
                </p>
                <form
                  className="stack-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (proposalDraft.under18 && !proposalDraft.guardianAware) {
                      notify(t("Please confirm a parent or guardian knows about your idea.", "يرجى تأكيد أن ولي أمرك على علم بفكرتك."), "error");
                      return;
                    }
                    setYouth((s) => ({
                      ...s,
                      proposals: [...s.proposals, { ...proposalDraft, id: `pr-${Date.now()}`, status: "pending", date: today() }],
                    }));
                    setProposalDraft(emptyProposal);
                    setModal(null);
                    go("community");
                    notify(
                      t(
                        "Sent for review by an adult supervisor. Saved on this device only.",
                        "أُرسل للمراجعة من مشرف بالغ. محفوظ على هذا الجهاز فقط.",
                      ),
                    );
                  }}
                >
                  <label>
                    {t("Your role idea", "فكرة دورك")}
                    <input
                      required
                      maxLength={80}
                      placeholder={t("e.g. Sunset Sadu corner for children", "مثال: ركن السدو للأطفال عند الغروب")}
                      value={proposalDraft.title}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, title: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("What would you do?", "ماذا ستفعل؟")}
                    <textarea
                      required
                      maxLength={400}
                      value={proposalDraft.what}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, what: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("How does it help visitors or the festival?", "كيف يساعد الزوار أو المهرجان؟")}
                    <textarea
                      required
                      maxLength={400}
                      value={proposalDraft.why}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, why: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Where?", "أين؟")}
                    <input
                      required
                      placeholder={t("A place, business or trail", "مكان أو نشاط تجاري أو مسار")}
                      value={proposalDraft.place}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, place: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Your skills", "مهاراتك")}
                    <input
                      value={proposalDraft.skills}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, skills: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("When are you available?", "متى تكون متاحاً؟")}
                    <input
                      required
                      value={proposalDraft.availability}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, availability: e.target.value }))}
                    />
                  </label>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={proposalDraft.under18}
                      onChange={(e) => setProposalDraft((v) => ({ ...v, under18: e.target.checked }))}
                    />
                    {t("I am under 18", "عمري أقل من ١٨")}
                  </label>
                  {proposalDraft.under18 && (
                    <label className="check-row">
                      <input
                        type="checkbox"
                        checked={proposalDraft.guardianAware}
                        onChange={(e) => setProposalDraft((v) => ({ ...v, guardianAware: e.target.checked }))}
                      />
                      {t("A parent or guardian knows about my idea", "ولي أمري على علم بفكرتي")}
                    </label>
                  )}
                  <p className="fine-print">
                    {t(
                      "No contact details are collected or shared. Approved roles always have a named adult supervisor.",
                      "لا تُجمع أي بيانات تواصل ولا تُشارك. الأدوار المعتمدة يكون لها دائماً مشرف بالغ محدد.",
                    )}
                  </p>
                  <button className="primary-btn" type="submit">
                    <Send size={16} />
                    {t("Send for review", "أرسل للمراجعة")}
                  </button>
                </form>
              </>
            )}
            {modal === "story" && (
              <>
                <div className="eyebrow">{t("STORY STUDIO", "استوديو الحكايات")}</div>
                <h2>{t("Tell it in your own words.", "احكها بكلماتك.")}</h2>
                <p>
                  {t(
                    "A true story about this place, short enough to tell in two minutes. An admin reviews it before visitors see it.",
                    "قصة حقيقية عن هذا المكان، قصيرة بما يكفي لتُروى في دقيقتين. تراجعها الإدارة قبل أن يراها الزوار.",
                  )}
                </p>
                <form
                  className="stack-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setYouth((s) => ({
                      ...s,
                      stories: [
                        ...s.stories,
                        {
                          id: `st-${Date.now()}`,
                          ambassadorId: deskAmbassador.id,
                          stampId: storyDraft.stampId,
                          story: storyDraft.story.trim(),
                          arStory: storyDraft.arStory.trim(),
                          status: "pending",
                          date: today(),
                        },
                      ],
                    }));
                    setModal(null);
                    notify(t("Story sent for review.", "أُرسلت الحكاية للمراجعة."));
                  }}
                >
                  <label>
                    {t("Encounter", "اللقاء")}
                    <select
                      value={storyDraft.stampId}
                      onChange={(e) => setStoryDraft((v) => ({ ...v, stampId: e.target.value }))}
                    >
                      {deskAmbassador.stampIds.map((id) => (
                        <option key={id} value={id}>
                          {stampName(id)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("Your story (English)", "حكايتك (بالإنجليزية)")}
                    <textarea
                      required
                      minLength={40}
                      maxLength={600}
                      value={storyDraft.story}
                      onChange={(e) => setStoryDraft((v) => ({ ...v, story: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Your story (Arabic, optional)", "حكايتك (بالعربية، اختياري)")}
                    <textarea
                      dir="rtl"
                      maxLength={600}
                      value={storyDraft.arStory}
                      onChange={(e) => setStoryDraft((v) => ({ ...v, arStory: e.target.value }))}
                    />
                  </label>
                  <button className="primary-btn" type="submit">
                    <Send size={16} />
                    {t("Send for review", "أرسل للمراجعة")}
                  </button>
                </form>
              </>
            )}
            {modal === "new-opportunity" && (
              <>
                <div className="eyebrow">{t("COMMUNITY CONTRIBUTION", "مساهمة مجتمعية")}</div>
                <h2>{t("Post an opportunity", "أضف فرصة")}</h2>
                <p>
                  {t(
                    "Opportunities remain drafts until eligibility, supervision and safeguarding details are approved.",
                    "تبقى الفرص مسودات حتى اعتماد الأهلية والإشراف ومتطلبات السلامة.",
                  )}
                </p>
                <form
                  className="stack-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    addOpportunity();
                  }}
                >
                  <label>
                    {t("Title", "العنوان")}
                    <input
                      required
                      value={newOp.title}
                      onChange={(e) => setNewOp((v) => ({ ...v, title: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Arabic title", "العنوان بالعربية")}
                    <input
                      value={newOp.arTitle}
                      onChange={(e) => setNewOp((v) => ({ ...v, arTitle: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Opportunity type", "نوع الفرصة")}
                    <select
                      value={newOp.kind}
                      onChange={(e) => setNewOp((v) => ({ ...v, kind: e.target.value }))}
                    >
                      <option>Hosting</option>
                      <option>Creative</option>
                      <option>Visitor support</option>
                      <option>Storytelling</option>
                    </select>
                  </label>
                  <label>
                    {t("Location", "الموقع")}
                    <input
                      value={newOp.area}
                      onChange={(e) => setNewOp((v) => ({ ...v, area: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Dates / shifts", "التواريخ / المناوبات")}
                    <input
                      value={newOp.date}
                      onChange={(e) => setNewOp((v) => ({ ...v, date: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Description", "الوصف")}
                    <textarea
                      value={newOp.description}
                      onChange={(e) => setNewOp((v) => ({ ...v, description: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Skills", "المهارات")}
                    <input
                      value={newOp.skills}
                      onChange={(e) => setNewOp((v) => ({ ...v, skills: e.target.value }))}
                    />
                  </label>
                  <label>
                    {t("Named adult supervisor", "اسم المشرف البالغ")}
                    <input
                      required
                      value={newOp.supervisor}
                      onChange={(e) => setNewOp((v) => ({ ...v, supervisor: e.target.value }))}
                      placeholder={t("Supervisor name and role", "اسم المشرف ودوره")}
                    />
                  </label>
                  <label>
                    {t("Eligibility requirements", "شروط الأهلية")}
                    <input
                      required
                      value={newOp.eligibility}
                      onChange={(e) => setNewOp((v) => ({ ...v, eligibility: e.target.value }))}
                      placeholder={t(
                        "Age range and programme requirements",
                        "الفئة العمرية ومتطلبات البرنامج",
                      )}
                    />
                  </label>
                  <label>
                    {t("Supervision and safeguarding plan", "خطة الإشراف والسلامة")}
                    <textarea
                      required
                      value={newOp.safeguardingPlan}
                      onChange={(e) => setNewOp((v) => ({ ...v, safeguardingPlan: e.target.value }))}
                      placeholder={t(
                        "Describe supervision, safe duties and escalation contact",
                        "وضح الإشراف والمهام الآمنة وجهة التصعيد",
                      )}
                    />
                  </label>
                  <div className="notice-box">
                    <ShieldCheck size={16} />
                    <p>
                      {t(
                        "A named adult supervisor and safe participation plan are mandatory before publication.",
                        "يلزم تحديد مشرف بالغ وخطة مشاركة آمنة قبل النشر.",
                      )}
                    </p>
                  </div>
                  <button className="primary-btn full-btn" type="submit">
                    {t("Save draft", "احفظ كمسودة")}
                  </button>
                </form>
              </>
            )}
            {modal === "application" && selectedOp && (
              <>
                <div className="eyebrow">{t("EXPRESS INTEREST", "إبداء الاهتمام")}</div>
                <h2>{locale === "ar" ? selectedOp.arTitle : selectedOp.title}</h2>
                <p>{locale === "ar" ? selectedOp.arDescription : selectedOp.description}</p>
                <div className="notice-box">
                  <ShieldCheck size={16} />
                  <p>
                    {t(
                      "This demo records interest only. It does not submit personal contact details. Real youth participation requires programme approval and guardian/supervisor steps.",
                      "يسجل هذا العرض الاهتمام فقط ولا يرسل بيانات اتصال شخصية. تتطلب المشاركة الفعلية للشباب موافقة البرنامج وإجراءات ولي الأمر والمشرف.",
                    )}
                  </p>
                </div>
                <button className="primary-btn full-btn" onClick={apply}>
                  {t("Confirm interest", "تأكيد الاهتمام")}
                </button>
              </>
            )}
            {modal === "feedback" && (
              <>
                <div className="eyebrow">{t("YOUR VOICE MATTERS", "رأيك مهم")}</div>
                <h2>{t("Share an experience", "شارك تجربتك")}</h2>
                <p>
                  {t(
                    "Feedback is saved only in this browser demo and is not published as a public review. Do not include personal contact information.",
                    "تُحفظ الملاحظات في عرض هذا المتصفح فقط ولا تُنشر كتقييم عام. لا تدرج معلومات الاتصال الشخصية.",
                  )}
                </p>
                <form className="stack-form" onSubmit={submitFeedback}>
                  <p className="private-feedback-note">
                    {t(
                      "This is a local business-feedback demonstration, not a public review or ranking. A live product must enforce business-only access on the server.",
                      "هذا عرض محلي لملاحظات الأعمال وليس تقييماً عاماً أو ترتيباً. يجب أن يفرض المنتج الفعلي صلاحية وصول النشاط إلى ملاحظاته عبر الخادم.",
                    )}
                  </p>
                  <label>
                    {t("Welcome & service", "الترحيب والخدمة")}
                    <select name="serviceRating" defaultValue="5">
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Good</option>
                      <option value="3">3 — Okay</option>
                      <option value="2">2 — Could improve</option>
                      <option value="1">1 — Poor</option>
                    </select>
                  </label>
                  <label>
                    {t("Product or experience quality", "جودة المنتج أو التجربة")}
                    <select name="qualityRating" defaultValue="5">
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Good</option>
                      <option value="3">3 — Okay</option>
                      <option value="2">2 — Could improve</option>
                      <option value="1">1 — Poor</option>
                    </select>
                  </label>
                  <label>
                    {t("Overall experience", "التجربة بشكل عام")}
                    <select name="experienceRating" defaultValue="5">
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Good</option>
                      <option value="3">3 — Okay</option>
                      <option value="2">2 — Could improve</option>
                      <option value="1">1 — Poor</option>
                    </select>
                  </label>
                  <label>
                    {t("Optional note", "ملاحظة اختيارية")}
                    <textarea
                      name="message"
                      maxLength={500}
                      placeholder={t(
                        "Anything you would like the business to know?",
                        "هل هناك شيء تود أن يعرفه النشاط؟",
                      )}
                    />
                  </label>
                  <button className="primary-btn full-btn" type="submit">
                    {t("Send private feedback", "إرسال ملاحظات خاصة")}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      {notice && (
        <div className={`toast ${notice.kind || "success"}`}>
          <span>{notice.kind === "error" ? <AlertCircle size={17} /> : <Check size={17} />}</span>
          {notice.message}
          <button onClick={() => setNotice(null)}>
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

type StampDesignerProps = {
  value: StampDesign;
  onChange: (value: StampDesign) => void;
  title: string;
  locale: Locale;
};
function StampDesigner({ value, onChange, title, locale }: StampDesignerProps) {
  const ar = locale === "ar";
  const palettes = [
    { name: "Heritage burgundy", ink: "#293460", accent: "#DF9A3A" },
    { name: "Palm grove", ink: "#B25738", accent: "#E4A956" },
    { name: "Terracotta", ink: "#BA5B3B", accent: "#E0C69F" },
    { name: "Desert night", ink: "#2C3458", accent: "#E1A249" },
    { name: "Charcoal", ink: "#302C29", accent: "#D69B48" },
    { name: "Olive", ink: "#B25738", accent: "#E3A754" },
  ];
  const preview: Stamp = {
    id: "stamp-preview",
    placeId: "business-preview",
    businessId: "business-preview",
    title: title || (ar ? "نشاطك" : "Your business"),
    arTitle: title || "نشاطك",
    date: "PREVIEW",
    shape: value.shape,
    ink: value.ink,
    accent: value.accent,
    template: value.template,
    ringText: value.ringText,
    centerText: value.centerText,
    border: value.border,
    rotation: 0,
    story: "",
    arStory: "",
    earned: false,
  };
  const update = (patch: Partial<StampDesign>) => onChange({ ...value, ...patch });
  return (
    <div className="stamp-designer">
      <div className="stamp-designer-preview">
        <span className="eyebrow">{ar ? "معاينة مباشرة" : "LIVE PREVIEW"}</span>
        <StampArt stamp={preview} />
        <small>{ar ? "يتغير الختم فوراً مع خياراتك" : "Your stamp updates as you customize it."}</small>
      </div>
      <div className="stamp-designer-controls">
        <fieldset>
          <legend>{ar ? "القالب" : "Template"}</legend>
          <div className="stamp-option-row">
            {(["heritage", "botanical", "geometric", "classic"] as StampDesign["template"][]).map((v) => (
              <button
                type="button"
                key={v}
                className={value.template === v ? "selected" : ""}
                onClick={() => update({ template: v })}
              >
                {v}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{ar ? "الشكل" : "Shape"}</legend>
          <div className="stamp-option-row">
            {(["circle", "oval", "rect", "post"] as StampDesign["shape"][]).map((v) => (
              <button
                type="button"
                key={v}
                className={value.shape === v ? "selected" : ""}
                onClick={() => update({ shape: v })}
              >
                {v === "rect" ? "Rectangle" : v === "post" ? "Postmark" : v}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{ar ? "لوحة الحبر" : "Ink palette"}</legend>
          <div className="stamp-palette-grid">
            {palettes.map((p) => (
              <button
                type="button"
                key={p.name}
                className={value.ink === p.ink ? "selected" : ""}
                onClick={() => update({ ink: p.ink, accent: p.accent })}
                aria-label={p.name}
                title={p.name}
              >
                <span style={{ background: p.ink }} />
                <span style={{ background: p.accent }} />
                <small>{p.name}</small>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="stamp-color-pickers">
          <label>
            {ar ? "لون الحبر" : "Ink color"}
            <input type="color" value={value.ink} onChange={(e) => update({ ink: e.target.value })} />
          </label>
          <label>
            {ar ? "لون التفاصيل" : "Accent color"}
            <input type="color" value={value.accent} onChange={(e) => update({ accent: e.target.value })} />
          </label>
        </div>
        <div className="stamp-designer-fields">
          <label>
            {ar ? "النص حول حافة الختم" : "Text around the stamp"}
            <input
              maxLength={32}
              value={value.ringText}
              onChange={(e) => update({ ringText: e.target.value })}
              placeholder="BEYOND · AL DHAFRA"
            />
          </label>
          <label>
            {ar ? "الرمز أو الأحرف في الوسط" : "Center mark / initials"}
            <input
              maxLength={3}
              value={value.centerText}
              onChange={(e) => update({ centerText: e.target.value.toUpperCase() })}
              placeholder="B"
            />
          </label>
          <label>
            {ar ? "إطار الختم" : "Border style"}
            <select
              value={value.border}
              onChange={(e) => update({ border: e.target.value as StampDesign["border"] })}
            >
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="dashed">Dashed</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}

function PlaceCard({
  p,
  locale,
  index,
  onClick,
  saved,
  onSave,
}: {
  p: Place;
  locale: Locale;
  index: number;
  onClick: () => void;
  saved: boolean;
  onSave: () => void;
}) {
  return (
    <article className="place-card">
      <button className="place-image" onClick={onClick} aria-label={`Open ${p.name}`}>
        <img src={p.gallery?.[0]?.src || p.image} alt={locale === "ar" ? p.ar : p.name} loading="lazy" />
        <span className="image-index">
          {String(1).padStart(2, "0")} / {String(p.gallery?.length || 1).padStart(2, "0")}
        </span>
        <span className="image-arrow">
          <ArrowUpRight size={19} />
        </span>
      </button>
      <div className="place-card-body">
        <div className="card-meta">
          <span>{p.area}</span>
          <span className="verified-dot">
            <BadgeCheck size={13} />
            {locale === "ar" ? "محتوى موثق" : "Sourced guide"}
          </span>
        </div>
        <h3>{locale === "ar" ? p.ar : p.name}</h3>
        <p>{locale === "ar" ? p.arDescription : p.description}</p>
        <div className="card-foot">
          <span>{locale === "ar" ? p.arTag : p.tag}</span>
          <button
            className={`save-btn ${saved ? "saved" : ""}`}
            onClick={onSave}
            aria-label={
              locale === "ar"
                ? saved
                  ? "إزالة المكان من المحفوظات"
                  : "احفظ المكان"
                : saved
                  ? "Remove saved place"
                  : "Save place"
            }
          >
            <Heart size={16} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
function BusinessCard({ b, locale, onClick }: { b: Business; locale: Locale; onClick: () => void }) {
  return (
    <article className="business-card">
      <button className="business-image" onClick={onClick} aria-label={`Open ${b.name}`}>
        <img src={b.image} alt={locale === "ar" ? b.ar : b.name} loading="lazy" />
        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </button>
      <div className="business-card-body">
        <div className="card-meta">
          <span>{b.category}</span>
          {b.youthLed && <span className="youth-chip">{locale === "ar" ? "مشروع شبابي" : "Youth-led"}</span>}
        </div>
        <h3>{locale === "ar" ? b.ar : b.name}</h3>
        <p>{locale === "ar" ? b.arDescription : b.description}</p>
        <div className="business-foot">
          <span>
            <MapPin size={13} />
            {b.area}
          </span>
          <span className={b.verified ? "verified-text" : "pending-text"}>
            {b.verified ? (
              <>
                <BadgeCheck size={13} />
                {locale === "ar" ? "قائمة تجريبية" : "Demo listing"}
              </>
            ) : locale === "ar" ? (
              "بانتظار المراجعة"
            ) : (
              "Pending review"
            )}
          </span>
        </div>
        <button className="business-open" onClick={onClick}>
          {locale === "ar" ? "عرض النشاط" : "View business"} <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}
function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="empty-state">
      <div>
        <Compass size={25} />
      </div>
      <b>{title}</b>
      <p>{body}</p>
    </div>
  );
}
function Metric({ icon, number, label }: { icon: ReactNode; number: string; label: string }) {
  return (
    <div className="metric-card">
      <span>{icon}</span>
      <b>{number}</b>
      <small>{label}</small>
    </div>
  );
}
export default App;

function ContactIcon({ kind }: { kind: ContactKind }) {
  if (kind === "phone") return <Phone size={16} />;
  if (kind === "whatsapp") return <MessageCircle size={16} />;
  if (kind === "email") return <Mail size={16} />;
  if (kind === "website") return <Globe2 size={16} />;
  return <AtSign size={16} />;
}
