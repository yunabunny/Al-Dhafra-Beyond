export type Locale = "en" | "ar";
export type Role = "visitor" | "business" | "youth" | "staff" | "admin";
export type GalleryImage = {
  src: string;
  caption: string;
  arCaption: string;
  credit: string;
  sourceUrl: string;
};
export type StampDesign = {
  template: "heritage" | "botanical" | "geometric" | "classic";
  shape: "circle" | "oval" | "rect" | "post";
  ink: string;
  accent: string;
  ringText: string;
  centerText: string;
  border: "single" | "double" | "dashed";
};
export const defaultStampDesign: StampDesign = {
  template: "heritage",
  shape: "circle",
  ink: "#713F43",
  accent: "#B98B50",
  ringText: "BEYOND · AL DHAFRA",
  centerText: "B",
  border: "double",
};
export type Place = {
  id: string;
  name: string;
  ar: string;
  type: string;
  area: string;
  arArea: string;
  description: string;
  arDescription: string;
  image: string;
  gallery?: GalleryImage[];
  tag: string;
  arTag: string;
  verified: boolean;
  source: string;
  sourceUrl?: string;
  lat?: number;
  lng?: number;
};
export type Stamp = {
  ambassadorId?: string;
  id: string;
  placeId: string;
  businessId?: string;
  title: string;
  arTitle: string;
  date: string;
  shape: string;
  ink: string;
  rotation: number;
  story: string;
  arStory: string;
  earned: boolean;
  template?: string;
  accent?: string;
  ringText?: string;
  centerText?: string;
  border?: string;
};
export type Business = {
  id: string;
  name: string;
  ar: string;
  category: string;
  area: string;
  description: string;
  arDescription: string;
  image: string;
  verified: boolean;
  youthLed: boolean;
  hours: string;
  phone: string;
  stampDesign?: StampDesign;
  items: { id: string; name: string; ar: string; price: string; type: string }[];
};
export type Opportunity = {
  id: string;
  title: string;
  arTitle: string;
  kind: string;
  area: string;
  date: string;
  description: string;
  arDescription: string;
  skills: string;
  supervisor: string;
  status: "draft" | "open" | "closed";
  applications: number;
  eligibility?: string;
  safeguardingPlan?: string;
  isDemo?: boolean;
};
export const places: Place[] = [
  {
    id: "liwa",
    name: "Liwa Oasis",
    ar: "واحة ليوا",
    type: "Oasis & heritage",
    area: "Liwa",
    arArea: "ليوا",
    description:
      "A historic oasis at the edge of the Empty Quarter, where shallow groundwater supports long arcs of date-palm groves and old forts. Visit to understand how farming, water and family life shaped the region; explore the oasis landscape and heritage sites, checking access before you go.",
    arDescription:
      "واحة تاريخية على أطراف الربع الخالي، تدعم فيها المياه الجوفية بساتين النخيل والحصون القديمة. تتيح الزيارة فهم كيف شكّلت الزراعة والمياه والحياة الأسرية المنطقة، مع استكشاف المشهد ومواقع التراث بعد التحقق من إمكانية الدخول.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1753014937496-9325b45b2b6b?auto=format&fit=crop&w=1800&q=85",
        caption: "An oasis blooms among the desert sands",
        arCaption: "واحة تزدهر وسط رمال الصحراء",
        credit: "Unsplash · Liwa Desert Safari Abu Dhabi",
        sourceUrl: "https://unsplash.com/photos/an-oasis-blooms-amidst-the-desert-sands-uWuzDwbtVnc",
      },
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/images/cultural-sites/liwa-oasis/liwa-oasis-gallery-1.jpg?iar=0&rev=0d2b74db98af45e4b6c6156b61e2997f",
        caption: "Liwa Oasis · heritage landscape",
        arCaption: "واحة ليوا · مشهد تراثي",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
      },
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/images/cultural-sites/liwa-oasis/liwa-oasis-gallery-2.jpg?iar=0&rev=615c3dfff88a42c88e83f4c02041068e",
        caption: "Palm groves and the oasis landscape",
        arCaption: "بساتين النخيل ومشهد الواحة",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
      },
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/images/cultural-sites/liwa-oasis/liwa-oasis-gallery-3.jpg?iar=0&rev=e76b698c24274027920bd03f5a57e643",
        caption: "A view across historic Liwa",
        arCaption: "إطلالة على ليوا التاريخية",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
      },
      {
        src: "https://images.unsplash.com/photo-1645616672289-3681f160db22?auto=format&fit=crop&w=1800&q=85",
        caption: "A camel crossing the Liwa dunes at sunset",
        arCaption: "جمل يعبر كثبان ليوا عند الغروب",
        credit: "Unsplash · Sajimon Sahadevan",
        sourceUrl: "https://unsplash.com/photos/a-man-and-a-camel-in-the-desert-at-sunset-6GFv3q2VuaU",
      },
      {
        src: "https://images.unsplash.com/photo-1633369100000-1346d6f70c0f?auto=format&fit=crop&w=1800&q=85",
        caption: "The Empty Quarter dune field near Liwa",
        arCaption: "كثبان الربع الخالي قرب ليوا",
        credit: "Unsplash · Jonathan Adeline",
        sourceUrl: "https://unsplash.com/photos/a-large-sand-dune-in-the-middle-of-a-desert-NXrN4l2pgFY",
      },
    ],
    tag: "Living heritage",
    arTag: "تراث حي",
    verified: true,
    source: "Abu Dhabi Culture — Liwa Oasis",
    sourceUrl:
      "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
  },
  {
    id: "moreeb",
    name: "Tal Moreeb",
    ar: "تل مرعب",
    type: "Desert landmark",
    area: "Mahader Liwa",
    arArea: "محاضر ليوا",
    description:
      "A landmark dune more than 300 metres high, known for its steep slope and Liwa motorsport history. Visit for the vast desert views, photography at sunrise or sunset, and—during the festival season—organised events at its base. Check the official calendar before travelling.",
    arDescription:
      "كثيب بارز يزيد ارتفاعه على 300 متر، ويشتهر بانحداره الحاد وتاريخه في رياضة المحركات بليوا. تستحق الزيارة لمشاهدة امتداد الصحراء والتصوير عند الشروق أو الغروب، ولمتابعة الفعاليات المنظمة عند سفحه خلال موسم المهرجان. تحقق من التقويم الرسمي قبل السفر.",
    image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1753014942993-bf4d1891f4d4?auto=format&fit=crop&w=1800&q=85",
        caption: "A vehicle ascending a Liwa dune",
        arCaption: "مركبة تصعد أحد كثبان ليوا",
        credit: "Unsplash · Liwa Desert Safari Abu Dhabi",
        sourceUrl: "https://unsplash.com/photos/a-car-ascends-a-sand-dune-in-the-desert-Mirifu3mh6M",
      },
      {
        src: "https://images.unsplash.com/photo-1753014932689-b392d7a6d95b?auto=format&fit=crop&w=1800&q=85",
        caption: "Desert driving in the Liwa region",
        arCaption: "القيادة الصحراوية في منطقة ليوا",
        credit: "Unsplash · Liwa Desert Safari Abu Dhabi",
        sourceUrl: "https://unsplash.com/photos/a-car-kicks-up-sand-in-the-desert-JyXDZIaXVes",
      },
      {
        src: "https://images.unsplash.com/photo-1633369100000-1346d6f70c0f?auto=format&fit=crop&w=1800&q=85",
        caption: "A wide dune ridge in Liwa",
        arCaption: "حافة كثيب واسعة في ليوا",
        credit: "Unsplash · Jonathan Adeline",
        sourceUrl: "https://unsplash.com/photos/a-large-sand-dune-in-the-middle-of-a-desert-NXrN4l2pgFY",
      },
      {
        src: "https://images.unsplash.com/photo-1645616672289-3681f160db22?auto=format&fit=crop&w=1800&q=85",
        caption: "Liwa dunes at sunset",
        arCaption: "كثبان ليوا عند الغروب",
        credit: "Unsplash · Sajimon Sahadevan",
        sourceUrl: "https://unsplash.com/photos/a-man-and-a-camel-in-the-desert-at-sunset-6GFv3q2VuaU",
      },
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/images/cultural-sites/liwa-oasis/liwa-oasis-gallery-1.jpg?iar=0&rev=0d2b74db98af45e4b6c6156b61e2997f",
        caption: "The wider Liwa landscape",
        arCaption: "مشهد أوسع لمنطقة ليوا",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
      },
      {
        src: "https://images.unsplash.com/photo-1753014937496-9325b45b2b6b?auto=format&fit=crop&w=1800&q=85",
        caption: "Oasis palms at the edge of the dunes",
        arCaption: "نخيل الواحة عند أطراف الكثبان",
        credit: "Unsplash · Liwa Desert Safari Abu Dhabi",
        sourceUrl: "https://unsplash.com/photos/an-oasis-blooms-amidst-the-desert-sands-uWuzDwbtVnc",
      },
    ],
    tag: "Desert landscape",
    arTag: "مشهد صحراوي",
    verified: true,
    source: "Experience Abu Dhabi — Tel Moreeb",
    sourceUrl: "https://visitabudhabi.ae/en/things-to-do/nature-and-wildlife/natural-wonders/tel-moreeb",
  },
  {
    id: "sir-bani-yas",
    name: "Sir Bani Yas Island",
    ar: "جزيرة صير بني ياس",
    type: "Nature & wildlife",
    area: "Jebel Dhanna",
    arArea: "جبل الظنة",
    description:
      "A protected island nature destination known for the Arabian Wildlife Park, archaeological sites and marine habitats. Visitors can look into guided wildlife safaris and selected water-based experiences through approved operators; access, transport and availability must be checked in advance.",
    arDescription:
      "وجهة جزيرية طبيعية محمية تشتهر بمنتزه الحياة البرية العربية والمواقع الأثرية والموائل البحرية. يمكن للزوار الاستفسار عن رحلات الحياة البرية والأنشطة المائية عبر الجهات المعتمدة؛ ويجب التحقق مسبقاً من الدخول والنقل والتوافر.",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://visitabudhabi.ae/-/media/project/vad/plan-your-trip/article-hub/guide-to-sir-bani-yas-island/article/sir-bani-yas.jpg",
        caption: "Sir Bani Yas Island coastline and lagoon",
        arCaption: "ساحل جزيرة صير بني ياس والبحيرة",
        credit: "Experience Abu Dhabi",
        sourceUrl: "https://visitabudhabi.ae/en/plan-your-trip/article-hub/guide-to-sir-bani-yas-island",
      },
      {
        src: "https://media3.thrillophilia.com/filestore/awqs20zp50e4st37qznqqqqfnph3_sirbaniyasae-20190213-0001.jpg?dpr=2&w=1200",
        caption: "Arabian gazelles near a safari vehicle",
        arCaption: "غزلان عربية قرب مركبة سفاري",
        credit: "Thrillophilia · Arabian Wildlife Park",
        sourceUrl: "https://www.thrillophilia.com/tours/arabian-wildlife-park-tickets",
      },
      {
        src: "https://www.thehotelguru.com/_images/93/0e/930ec31774438f9f0126d528b4f7e9d7/s1654x900.jpg",
        caption: "Mangrove channels and island shoreline",
        arCaption: "قنوات القرم وساحل الجزيرة",
        credit: "The Hotel Guru · Sir Bani Yas",
        sourceUrl: "https://www.thehotelguru.com/hotel/anantara-sir-bani-yas-island-abu-dhabi",
      },
      {
        src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85",
        caption: "Wildlife landscape in the island reserve",
        arCaption: "مشهد للحياة البرية في محمية الجزيرة",
        credit: "Unsplash · regional image",
        sourceUrl: "https://visitabudhabi.ae/en/where-to-go/islands/sir-bani-yas-island/",
      },
    ],
    tag: "Wildlife",
    arTag: "حياة برية",
    verified: true,
    source: "Experience Abu Dhabi — Sir Bani Yas Island",
    sourceUrl: "https://visitabudhabi.ae/en/where-to-go/islands/sir-bani-yas-island/",
  },
  {
    id: "delma",
    name: "Delma Island",
    ar: "جزيرة دلما",
    type: "Island & pearling",
    area: "Delma",
    arArea: "دلما",
    description:
      "One of the UAE’s oldest inhabited islands and an important centre in the historic pearl trade. Visit Delma Museum in a former pearl merchant’s home, explore the historic town and learn about fishing and date-farming traditions. The ferry journey from Jebel Dhanna takes around 90 minutes; confirm schedules before planning a day trip.",
    arDescription:
      "من أقدم الجزر المأهولة في الإمارات، وكانت مركزاً مهماً لتجارة اللؤلؤ. يمكن زيارة متحف دلما في منزل تاجر لؤلؤ سابق، واستكشاف البلدة التاريخية والتعرّف إلى تقاليد الصيد وزراعة التمور. تستغرق العبّارة من جبل الظنة نحو 90 دقيقة؛ تحقق من المواعيد قبل التخطيط للرحلة.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/abudhabiculture/images/cultural-heritage/heritage-register/new/dl-1.jpg?h=500&iar=0&rev=eaea10b9850c4ca1a2f75541623f7f2f&w=1328",
        caption: "Historic architecture on Delma Island",
        arCaption: "عمارة تاريخية في جزيرة دلما",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Delma-Island",
      },
      {
        src: "https://abudhabiculture.ae/-/media/abudhabiculture/abudhabiculture/images/cultural-heritage/heritage-register/new/dl-2.jpg?h=500&iar=0&rev=bdc9b97c2fa64cd0807a9cb61991d0d2&w=1328",
        caption: "A second view of Delma heritage",
        arCaption: "مشهد آخر من تراث دلما",
        credit: "Abu Dhabi Culture",
        sourceUrl:
          "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Delma-Island",
      },
      {
        src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85",
        caption: "The island's coastal setting",
        arCaption: "المشهد الساحلي للجزيرة",
        credit: "Unsplash · illustrative coastal image",
        sourceUrl: "https://visitabudhabi.ae/where-to-go/islands/dalma-island",
      },
    ],
    tag: "Pearling heritage",
    arTag: "تراث اللؤلؤ",
    verified: true,
    source: "Experience Abu Dhabi — Dalma Island",
    sourceUrl: "https://visitabudhabi.ae/where-to-go/islands/dalma-island",
  },
  {
    id: "mirfa",
    name: "Al Mirfa",
    ar: "المرفأ",
    type: "Coast & community",
    area: "Al Mirfa",
    arArea: "المرفأ",
    description:
      "A quiet west-coast town centred on Mirfa Beach. Visit for a relaxed shoreline day, a picnic or seasonal watersports; the area also has a restored fort museum and mangrove experiences nearby. Check operator availability, weather and event dates before setting out.",
    arDescription:
      "بلدة هادئة على الساحل الغربي تتمحور حول شاطئ المرفأ. يمكن زيارتها لقضاء يوم هادئ على الساحل أو التنزه أو الاستمتاع بالرياضات المائية الموسمية؛ وتضم المنطقة أيضاً حصناً مرمماً ومتحفاً وتجارب قريبة في أشجار القرم. تحقق من توافر الأنشطة والطقس ومواعيد الفعاليات قبل الانطلاق.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://images.mindtrip.ai/attractions/587a/a86c/6019/fd99/a805/4b3f/1f36/f481",
        caption: "Al Mirfa beach boardwalk",
        arCaption: "ممشى شاطئ المرفأ",
        credit: "Mindtrip · Al Mirfa Beach",
        sourceUrl: "https://mindtrip.ai/attraction/mirfa-emirate-abu-dhabi/al-mirfa-beach/at-bSNUlaUp",
      },
      {
        src: "https://desertleapsafari.com/wp-content/uploads/2025/03/Are-There-Picnic-Areas-with-Stunning-Sunset-Views-at-Al-Mirfa-Beach-1024x768.webp",
        caption: "Mangrove boardwalk near Al Mirfa",
        arCaption: "ممشى أشجار القرم قرب المرفأ",
        credit: "Desert Leap Safari",
        sourceUrl: "https://desertleapsafari.com/al-mirfa-beach/",
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
        caption: "Open shoreline and sea views",
        arCaption: "إطلالات مفتوحة على الساحل والبحر",
        credit: "Unsplash · coastal image",
        sourceUrl: "https://visitabudhabi.ae/en/where-to-go/marinas-waterfronts/al-mirfa",
      },
    ],
    tag: "Coastal life",
    arTag: "حياة ساحلية",
    verified: true,
    source: "Experience Abu Dhabi — Al Mirfa",
    sourceUrl: "https://visitabudhabi.ae/en/where-to-go/marinas-waterfronts/al-mirfa",
  },
  {
    id: "madinat-zayed",
    name: "Madinat Zayed",
    ar: "مدينة زايد",
    type: "Town & culture",
    area: "Madinat Zayed",
    arArea: "مدينة زايد",
    description:
      "A regional town and practical base for exploring the wider Al Dhafra area. Visit for local services and markets when operating, and use it as a starting point for planning nearby heritage and desert stops; confirm individual venues and seasonal events before travelling.",
    arDescription:
      "مدينة إقليمية وقاعدة عملية لاستكشاف أنحاء الظفرة. يمكن زيارتها للاستفادة من الخدمات والأسواق المحلية عند عملها، واتخاذها نقطة انطلاق للتخطيط لزيارة المواقع التراثية والصحراوية القريبة؛ تحقق من الأماكن والفعاليات الموسمية قبل السفر.",
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1800&q=85",
        caption: "A regional streetscape",
        arCaption: "مشهد من بلدة في المنطقة",
        credit: "Unsplash · regional illustrative image",
        sourceUrl: "https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra",
      },
      {
        src: "https://images.unsplash.com/photo-1645616672289-3681f160db22?auto=format&fit=crop&w=1800&q=85",
        caption: "A traditional desert landscape in Al Dhafra",
        arCaption: "مشهد صحراوي تقليدي في الظفرة",
        credit: "Unsplash · Liwa, Al Dhafra",
        sourceUrl: "https://unsplash.com/photos/a-man-and-a-camel-in-the-desert-at-sunset-6GFv3q2VuaU",
      },
      {
        src: "https://images.unsplash.com/photo-1753014937496-9325b45b2b6b?auto=format&fit=crop&w=1800&q=85",
        caption: "Oasis palms in the wider region",
        arCaption: "نخيل الواحات في المنطقة",
        credit: "Unsplash · Liwa, Al Dhafra",
        sourceUrl: "https://unsplash.com/photos/an-oasis-blooms-amidst-the-desert-sands-uWuzDwbtVnc",
      },
    ],
    tag: "Community",
    arTag: "مجتمع",
    verified: true,
    source: "Experience Abu Dhabi — Al Dhafra",
    sourceUrl: "https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra",
  },
];
export const businesses: Business[] = [
  {
    id: "b1",
    name: "Palm & Clay Studio",
    ar: "استوديو النخلة والطين",
    category: "Crafts & design",
    area: "Liwa Village",
    description:
      "Small-batch keepsakes inspired by palm textures, desert colours and local craft traditions.",
    arDescription: "تذكارات مصنوعة بكميات محدودة، تستلهم ملمس النخيل وألوان الصحراء والحرف المحلية.",
    image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: true,
    hours: "Festival hours · confirm on arrival",
    phone: "",
    items: [
      {
        id: "i1",
        name: "Palm-weave bookmark",
        ar: "فاصل كتاب من سعف النخيل",
        price: "AED 25",
        type: "Product",
      },
      { id: "i2", name: "Clay keepsake", ar: "تذكار من الطين", price: "AED 40", type: "Product" },
    ],
  },
  {
    id: "b2",
    name: "Dune Brew",
    ar: "ديون برو",
    category: "Food & drink",
    area: "Liwa Village",
    description: "A local coffee pop-up serving Arabic coffee and seasonal drinks for festival evenings.",
    arDescription: "ركن قهوة محلي يقدم القهوة العربية ومشروبات موسمية لأمسيات المهرجان.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: false,
    hours: "Festival hours · confirm on arrival",
    phone: "",
    items: [
      { id: "i3", name: "Arabic coffee", ar: "قهوة عربية", price: "AED 15", type: "Menu" },
      { id: "i4", name: "Date iced latte", ar: "لاتيه التمر البارد", price: "AED 24", type: "Menu" },
    ],
  },
  {
    id: "b3",
    name: "Sadu Stories",
    ar: "حكايا السدو",
    category: "Culture & workshops",
    area: "Liwa Village",
    description: "Hands-on introductions to the patterns, materials and stories behind traditional weaving.",
    arDescription: "تجارب عملية للتعرّف إلى نقوش السدو ومواده والحكايات المرتبطة بالنسيج التقليدي.",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: true,
    hours: "Session times vary",
    phone: "",
    items: [
      { id: "i5", name: "Sadu introduction", ar: "مقدمة في السدو", price: "From AED 35", type: "Experience" },
    ],
  },
  {
    id: "b4",
    name: "Thread of Liwa",
    ar: "خيط من ليوا",
    category: "Fashion & accessories",
    area: "Liwa Village",
    description:
      "A fictional demo label for locally inspired accessories and wearable keepsakes. Listing details are illustrative, not a confirmed festival vendor.",
    arDescription:
      "اسم تجريبي خيالي لإكسسوارات وتذكارات قابلة للارتداء مستوحاة من المكان. تفاصيل القائمة توضيحية وليست جهة مشاركة مؤكدة.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: true,
    hours: "Demo listing · schedule not confirmed",
    phone: "",
    items: [
      {
        id: "i6",
        name: "Woven key charm",
        ar: "تعليقة مفاتيح منسوجة",
        price: "Sample · AED 30",
        type: "Product",
      },
      {
        id: "i7",
        name: "Patterned tote",
        ar: "حقيبة قماشية مزخرفة",
        price: "Sample · AED 55",
        type: "Product",
      },
    ],
  },
  {
    id: "b5",
    name: "Desert Frame Walks",
    ar: "جولات إطار الصحراء",
    category: "Experiences & services",
    area: "Liwa · by arrangement",
    description:
      "A fictional demo experience concept for guided photography walks focused on landscape, light and place stories. Availability is not confirmed.",
    arDescription:
      "فكرة تجربة تجريبية خيالية لجولات تصوير بصحبة مرشد، تركز على المشهد والضوء وحكايات المكان. التوافر غير مؤكد.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: false,
    hours: "Demo listing · availability not confirmed",
    phone: "",
    items: [
      {
        id: "i8",
        name: "Guided photo walk",
        ar: "جولة تصوير بإرشاد",
        price: "Sample · AED 60",
        type: "Experience",
      },
    ],
  },
  {
    id: "b6",
    name: "Sidr & Scent Lab",
    ar: "مختبر السدر والعطور",
    category: "Beauty & wellness",
    area: "Madinat Zayed · demo area",
    description:
      "A fictional demo concept exploring fragrance and small-batch personal-care gifts inspired by regional botanicals. No real seller is represented.",
    arDescription:
      "فكرة تجريبية خيالية لاستكشاف العطور وهدايا العناية الشخصية المصنوعة بكميات محدودة والمستوحاة من نباتات المنطقة. لا تمثل بائعاً حقيقياً.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80",
    verified: true,
    youthLed: true,
    hours: "Demo listing · not operating",
    phone: "",
    items: [
      {
        id: "i9",
        name: "Sidr-inspired gift set",
        ar: "مجموعة هدايا مستوحاة من السدر",
        price: "Sample · AED 45",
        type: "Product",
      },
    ],
  },
];
export const opportunities: Opportunity[] = [
  {
    id: "o1",
    title: "Young Heritage Host",
    arTitle: "مضيف تراثي شاب",
    kind: "Hosting",
    area: "Liwa Village",
    date: "Festival dates · scheduled shifts",
    description:
      "Welcome visitors, introduce approved heritage activities and help guests find their way around.",
    arDescription: "استقبال الزوار والتعريف بالأنشطة التراثية المعتمدة ومساعدة الضيوف في التنقل.",
    skills: "Communication · Arabic/English helpful",
    supervisor: "Festival youth programme supervisor",
    status: "open",
    applications: 0,
    eligibility: "Programme age range to be confirmed",
    safeguardingPlan: "Named adult supervisor and approved visitor-facing duties required",
    isDemo: true,
  },
  {
    id: "o2",
    title: "Community Story Collector",
    arTitle: "موثّق حكايات المجتمع",
    kind: "Creative",
    area: "Liwa & nearby",
    date: "By arrangement",
    description: "Record short, consent-based stories from participating local makers and community members.",
    arDescription: "توثيق حكايات قصيرة بموافقة المشاركين من الحرفيين وأفراد المجتمع.",
    skills: "Listening · Writing · Photography",
    supervisor: "Named adult programme coordinator",
    status: "open",
    applications: 0,
    eligibility: "Programme age range to be confirmed",
    safeguardingPlan: "Consent-based story collection with an adult supervisor; no private messaging",
    isDemo: true,
  },
  {
    id: "o3",
    title: "Visitor Welcome Assistant",
    arTitle: "مساعد استقبال الزوار",
    kind: "Visitor support",
    area: "Liwa Village",
    date: "Evening shifts · illustrative only",
    description:
      "Support the welcome desk, help coordinate visitor flow and scheduled family activities, and direct guests to official information under an adult team lead.",
    arDescription:
      "دعم مكتب الاستقبال والمساعدة في تنظيم حركة الزوار والأنشطة العائلية المجدولة، وتوجيه الضيوف إلى المعلومات الرسمية تحت إشراف قائد فريق بالغ.",
    skills: "Friendly communication · Organisation · Teamwork",
    supervisor: "Festival operations lead",
    status: "open",
    applications: 0,
    eligibility: "Programme age range and shifts to be confirmed",
    safeguardingPlan:
      "Named adult supervisor, scheduled shifts, defined public-facing duties and a clear escalation contact required",
    isDemo: true,
  },
  {
    id: "o4",
    title: "Creative Workshop & Performance Assistant",
    arTitle: "مساعد الورش الإبداعية والعروض",
    kind: "Creative",
    area: "Liwa Village",
    date: "Only on approved programme dates",
    description:
      "Help prepare materials for supervised creative workshops or support approved cultural performances. Duties, rehearsal arrangements and any public photography must be approved by the programme team.",
    arDescription:
      "المساعدة في تجهيز مواد الورش الإبداعية الخاضعة للإشراف أو دعم العروض الثقافية المعتمدة. يجب اعتماد المهام وترتيبات التدريب وأي تصوير عام من فريق البرنامج.",
    skills: "Creative practice · Preparation · Respectful teamwork",
    supervisor: "Named adult arts or programme coordinator",
    status: "open",
    applications: 0,
    eligibility: "Programme age range, activity and dates to be confirmed",
    safeguardingPlan:
      "Adult-supervised preparation and performance; approved venues and schedules; guardian steps where required; no private adult-to-minor messaging",
    isDemo: true,
  },
  {
    id: "o5",
    title: "Youth Business Showcase Assistant",
    arTitle: "مساعد عرض المشاريع الشبابية",
    kind: "Community enterprise",
    area: "Liwa Village",
    date: "By approved business schedule",
    description:
      "Support a youth-led demo business with supervised display setup, product storytelling and visitor welcome. No unsupervised sales handling or private contact with visitors is part of this role concept.",
    arDescription:
      "دعم مشروع شبابي تجريبي من خلال تجهيز العرض تحت الإشراف والتعريف بالمنتجات واستقبال الزوار. لا يتضمن هذا الدور التعامل غير الخاضع للإشراف مع المبيعات أو التواصل الخاص مع الزوار.",
    skills: "Storytelling · Display setup · Customer welcome",
    supervisor: "Named adult business or programme mentor",
    status: "open",
    applications: 0,
    eligibility: "Programme age range and participating business to be confirmed",
    safeguardingPlan:
      "Named adult supervisor present throughout; approved tasks and shifts; clear handling of money and visitor questions by the adult lead; no private messaging",
    isDemo: true,
  },
];
export const initialStamps: Stamp[] = [
  {
    id: "s-liwa",
    placeId: "liwa",
    title: "Liwa Oasis",
    arTitle: "واحة ليوا",
    date: "18 DEC 2026",
    shape: "circle",
    ink: "#71454c",
    rotation: 0,
    story:
      "A visit to the oasis reveals how water, date palms and family life shaped this landscape over generations.",
    arStory: "تكشف زيارة الواحة كيف شكّلت المياه والنخيل والحياة الأسرية هذا المشهد عبر الأجيال.",
    earned: true,
  },
  {
    id: "s-moreeb",
    placeId: "moreeb",
    title: "Tal Moreeb",
    arTitle: "تل مرعب",
    date: "—",
    shape: "oval",
    ink: "#71806c",
    rotation: 0,
    story:
      "A wide desert horizon and a landmark dune known throughout the Liwa area. Check access and seasonal event information before travelling.",
    arStory:
      "أفق صحراوي واسع وكثيب بارز معروف في منطقة ليوا. تحقق من إمكانية الوصول ومعلومات الفعاليات الموسمية قبل السفر.",
    earned: false,
  },
  {
    id: "s-sir-bani-yas",
    placeId: "sir-bani-yas",
    title: "Sir Bani Yas Island",
    arTitle: "جزيرة صير بني ياس",
    date: "—",
    shape: "rect",
    ink: "#71806c",
    rotation: 0,
    story:
      "A protected island destination with wildlife, archaeological and marine experiences offered through approved operators.",
    arStory: "وجهة جزيرية محمية تضم تجارب للحياة البرية والآثار والبيئة البحرية عبر الجهات المعتمدة.",
    earned: false,
  },
  {
    id: "s-delma",
    placeId: "delma",
    title: "Delma Island",
    arTitle: "جزيرة دلما",
    date: "—",
    shape: "post",
    ink: "#71806c",
    rotation: 0,
    story:
      "Explore the island’s pearling heritage, historic town and museum. Ferry schedules must be checked before planning a visit.",
    arStory: "اكتشف تراث اللؤلؤ والبلدة التاريخية والمتحف. يجب التحقق من مواعيد العبّارة قبل التخطيط للزيارة.",
    earned: false,
  },
  {
    id: "s-mirfa",
    placeId: "mirfa",
    title: "Al Mirfa",
    arTitle: "المرفأ",
    date: "—",
    shape: "circle",
    ink: "#71806c",
    rotation: 0,
    story:
      "A west-coast community for a relaxed shoreline visit, with seasonal activities subject to weather and operator availability.",
    arStory:
      "مجتمع على الساحل الغربي يناسب زيارة هادئة للشاطئ، مع أنشطة موسمية تعتمد على الطقس وتوافر المشغلين.",
    earned: false,
  },
  {
    id: "s-madinat-zayed",
    placeId: "madinat-zayed",
    title: "Madinat Zayed",
    arTitle: "مدينة زايد",
    date: "—",
    shape: "oval",
    ink: "#71806c",
    rotation: 0,
    story:
      "A practical regional base for exploring nearby heritage and desert destinations. Confirm individual venue details before travelling.",
    arStory:
      "قاعدة إقليمية عملية لاستكشاف الوجهات التراثية والصحراوية القريبة. تحقق من تفاصيل كل موقع قبل السفر.",
    earned: false,
  },
  {
    id: "sb-palm-clay",
    placeId: "business-b1",
    businessId: "b1",
    title: "Palm & Clay Studio",
    arTitle: "استوديو النخلة والطين",
    date: "—",
    shape: "rect",
    ink: "#71806c",
    rotation: 0,
    story:
      "A demo business profile featuring keepsakes inspired by palm textures and local craft traditions.",
    arStory: "ملف نشاط تجريبي يعرض تذكارات مستوحاة من ملمس النخيل والحرف المحلية.",
    earned: false,
  },
  {
    id: "sb-dune-brew",
    placeId: "business-b2",
    businessId: "b2",
    title: "Dune Brew",
    arTitle: "ديون برو",
    date: "16 DEC 2026",
    shape: "post",
    ink: "#71806c",
    rotation: 0,
    story:
      "A demo café concept featuring Arabic coffee and seasonal drinks. Listing and operating details are illustrative.",
    arStory: "فكرة مقهى تجريبية تقدم القهوة العربية والمشروبات الموسمية. تفاصيل القائمة والتشغيل توضيحية.",
    earned: true,
  },
  {
    id: "sb-sadu-stories",
    placeId: "business-b3",
    businessId: "b3",
    title: "Sadu Stories",
    arTitle: "حكايا السدو",
    date: "—",
    shape: "circle",
    ink: "#71806c",
    rotation: 0,
    story: "A demo workshop profile introducing traditional weaving patterns, materials and stories.",
    arStory: "ملف ورشة تجريبي يعرّف بنقوش النسيج التقليدي ومواده وحكاياته.",
    earned: false,
  },
  {
    id: "sb-thread-liwa",
    placeId: "business-b4",
    businessId: "b4",
    title: "Thread of Liwa",
    arTitle: "خيط من ليوا",
    date: "—",
    shape: "oval",
    ink: "#71806c",
    rotation: 0,
    story: "A fictional demo label for locally inspired accessories and wearable keepsakes.",
    arStory: "اسم تجريبي خيالي لإكسسوارات وتذكارات قابلة للارتداء مستوحاة من المكان.",
    earned: false,
  },
  {
    id: "sb-desert-frame",
    placeId: "business-b5",
    businessId: "b5",
    title: "Desert Frame Walks",
    arTitle: "جولات إطار الصحراء",
    date: "—",
    shape: "rect",
    ink: "#71806c",
    rotation: 0,
    story: "A fictional demo concept for guided photography walks. Availability is not confirmed.",
    arStory: "فكرة تجريبية خيالية لجولات تصوير بإرشاد. التوافر غير مؤكد.",
    earned: false,
  },
  {
    id: "sb-sidr-scent",
    placeId: "business-b6",
    businessId: "b6",
    title: "Sidr & Scent Lab",
    arTitle: "مختبر السدر والعطور",
    date: "—",
    shape: "post",
    ink: "#71806c",
    rotation: 0,
    story: "A fictional demo concept for fragrance and personal-care gifts inspired by regional botanicals.",
    arStory: "فكرة تجريبية خيالية للعطور وهدايا العناية الشخصية المستوحاة من نباتات المنطقة.",
    earned: false,
  },
];
export const sourceLinks = [
  {
    label: "Experience Abu Dhabi — Al Dhafra",
    url: "https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra",
  },
  {
    label: "Abu Dhabi Culture — Liwa Oasis",
    url: "https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis",
  },
  {
    label: "Experience Abu Dhabi — Tel Moreeb",
    url: "https://visitabudhabi.ae/en/things-to-do/nature-and-wildlife/natural-wonders/tel-moreeb",
  },
  {
    label: "Experience Abu Dhabi — Dalma Island",
    url: "https://visitabudhabi.ae/where-to-go/islands/dalma-island",
  },
  {
    label: "Experience Abu Dhabi — Sir Bani Yas Island",
    url: "https://visitabudhabi.ae/en/where-to-go/islands/sir-bani-yas-island/",
  },
  {
    label: "Experience Abu Dhabi — Al Mirfa",
    url: "https://visitabudhabi.ae/en/where-to-go/marinas-waterfronts/al-mirfa",
  },
  {
    label: "Experience Abu Dhabi — Liwa International Festival",
    url: "https://visitabudhabi.ae/en/events/liwa-international-festival",
  },
  {
    label: "Abu Dhabi Media Office — Liwa 2027 announcement",
    url: "https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/",
  },
  {
    label: "Official Liwa Festival — Plan your visit",
    url: "https://liwainternationalfestival.ae/en/plan-your-visit",
  },
  { label: "Abu Dhabi Government — About Abu Dhabi", url: "https://www.abudhabi.gov.ae/en/about-abu-dhabi/" },
];
