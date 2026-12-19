/**
 * "Places show. People tell."
 *
 * Every BEYOND stamp records an encounter with a person: the ambassador who met the visitor
 * and shared a story. This file holds the encounter layer on top of the existing stamp catalogue:
 * sample ambassadors, the story each encounter unlocks, themed trails and achievements.
 *
 * ALL AMBASSADORS ARE SAMPLE PROFILES written for the prototype. They are not real people,
 * and the stories are short editorial texts, not recorded testimony. In a live programme each
 * story would be written or recorded by a real, consenting, supervised youth ambassador.
 */

export type Ambassador = {
  id: string;
  name: string;
  ar: string;
  role: string;
  arRole: string;
  initial: string;
  stampIds: string[];
};

export const ambassadors: Ambassador[] = [
  {
    id: "amb-mariam",
    name: "Mariam",
    ar: "مريم",
    role: "Oasis storyteller",
    arRole: "راوية الواحة",
    initial: "M",
    stampIds: ["s-liwa", "s-moreeb", "sb-palm-clay", "sb-dune-brew"],
  },
  {
    id: "amb-saeed",
    name: "Saeed",
    ar: "سعيد",
    role: "Coast & islands host",
    arRole: "مضيف الساحل والجزر",
    initial: "S",
    stampIds: ["s-delma", "s-mirfa", "s-sir-bani-yas", "sb-desert-frame"],
  },
  {
    id: "amb-hessa",
    name: "Hessa",
    ar: "حصة",
    role: "Makers' guide",
    arRole: "مرشدة الصنّاع",
    initial: "H",
    stampIds: ["sb-sadu-stories", "sb-thread-liwa", "sb-sidr-scent", "s-madinat-zayed"],
  },
];

export const ambassadorFor = (stampId: string) => ambassadors.find((a) => a.stampIds.includes(stampId));
export const ambassadorById = (id?: string) => ambassadors.find((a) => a.id === id);

/** The story an ambassador tells at each encounter. Teaser is visible before; story after the stamp. */
export const encounterStories: Record<string, { teaser: string; arTeaser: string; story: string; arStory: string }> =
  {
    "s-liwa": {
      teaser: "Ask why families once came to the oasis in summer.",
      arTeaser: "اسأل لماذا كانت العائلات تأتي إلى الواحة صيفاً.",
      story:
        "For generations, families spent the hot months in the Liwa oases to tend and harvest the date palms. The oasis was not only farmland: it was where news was shared, marriages were arranged and children learned the names of each palm variety.",
      arStory:
        "على مدى أجيال، كانت العائلات تقضي أشهر الحر في واحات ليوا لرعاية النخيل وجني التمر. لم تكن الواحة مجرد مزرعة، بل مكاناً تُتبادل فيه الأخبار وتُعقد فيه الزيجات ويتعلم فيه الأطفال أسماء أصناف النخيل.",
    },
    "s-moreeb": {
      teaser: "Ask what the name Moreeb is said to mean.",
      arTeaser: "اسأل عن المعنى المتداول لاسم مرعب.",
      story:
        "Moreeb is often translated as 'the frightening one', a name that makes sense when you stand at the foot of the dune. Locals will tell you that respecting the desert starts with knowing when not to climb.",
      arStory:
        "يُفسَّر اسم مرعب غالباً بأنه 'المخيف'، وهو اسم تفهمه عندما تقف عند سفح الكثيب. وسيخبرك أهل المنطقة أن احترام الصحراء يبدأ بمعرفة متى لا تصعد.",
    },
    "s-sir-bani-yas": {
      teaser: "Ask how an island became a refuge for wildlife.",
      arTeaser: "اسأل كيف أصبحت جزيرة ملاذاً للحياة البرية.",
      story:
        "Sir Bani Yas was turned into a wildlife reserve under the vision of Sheikh Zayed, who brought animals such as the Arabian oryx back to the island. The island also holds archaeological remains of a centuries-old Christian monastery.",
      arStory:
        "تحولت صير بني ياس إلى محمية للحياة البرية برؤية الشيخ زايد الذي أعاد إليها حيوانات مثل المها العربي. وتضم الجزيرة أيضاً آثار دير مسيحي يعود إلى قرون مضت.",
    },
    "s-delma": {
      teaser: "Ask what the pearl divers sang at sea.",
      arTeaser: "اسأل عمّا كان يغنيه الغواصون في البحر.",
      story:
        "Delma was one of the Gulf's important pearling centres. Crews spent months at sea, and the nahham — the boat's singer — kept the rhythm of the work and the spirits of the divers with songs that are still performed today.",
      arStory:
        "كانت دلما من أهم مراكز الغوص على اللؤلؤ في الخليج. كانت الأطقم تقضي أشهراً في البحر، وكان النهّام يضبط إيقاع العمل ويرفع معنويات الغواصين بأغانٍ لا تزال تُؤدّى حتى اليوم.",
    },
    "s-mirfa": {
      teaser: "Ask how a gargoor fish trap is made.",
      arTeaser: "اسأل كيف تُصنع القرقور.",
      story:
        "Along this coast, fishing families used the gargoor, a dome-shaped trap once woven from palm material and later from wire. Knowing where to set it — and when to leave the sea alone — was knowledge passed from parent to child.",
      arStory:
        "على هذا الساحل استخدمت عائلات الصيادين القرقور، وهو فخ على شكل قبة كان يُنسج من سعف النخيل ثم من الأسلاك. وكانت معرفة مكان وضعه ومتى يُترك البحر في راحته معرفة تنتقل من الآباء إلى الأبناء.",
    },
    "s-madinat-zayed": {
      teaser: "Ask what makes a camel beautiful.",
      arTeaser: "اسأل ما الذي يجعل الناقة جميلة.",
      story:
        "Madinat Zayed is home to the Al Dhafra Festival, famous for its camel beauty competition. Judges look at the head, neck, posture and more — criteria that owners understand intuitively after years of living alongside their herds.",
      arStory:
        "تحتضن مدينة زايد مهرجان الظفرة المشهور بمسابقة مزاينة الإبل. ينظر المحكّمون إلى الرأس والرقبة والوقفة وغيرها، وهي معايير يفهمها الملّاك بالفطرة بعد سنوات من العيش مع قطعانهم.",
    },
    "sb-palm-clay": {
      teaser: "Ask how one palm tree can furnish a home.",
      arTeaser: "اسأل كيف يمكن لنخلة واحدة أن تؤثث بيتاً.",
      story:
        "Fronds became mats and baskets (khoos), trunks became beams, fibres became rope. Nothing from the palm was wasted. The studio's pieces start from that same idea: make with what the land gives you.",
      arStory:
        "صار السعف حُصراً وسلالاً (الخوص)، والجذوع عوارض، والليف حبالاً. لم يُهدر شيء من النخلة. وتنطلق قطع الاستوديو من الفكرة نفسها: اصنع مما تعطيك الأرض.",
    },
    "sb-dune-brew": {
      teaser: "Ask how to tell your host you've had enough coffee.",
      arTeaser: "اسأل كيف تخبر مضيفك أنك اكتفيت من القهوة.",
      story:
        "Gahwa is poured in small amounts and refilled until you gently shake the cup from side to side. It is served with the right hand and is often paired with dates — hospitality expressed in a single gesture.",
      arStory:
        "تُصب القهوة بكميات صغيرة ويُعاد ملء الفنجان حتى تهزه برفق يميناً ويساراً. تُقدَّم باليد اليمنى وغالباً مع التمر، فتختصر الضيافة في حركة واحدة.",
    },
    "sb-sadu-stories": {
      teaser: "Ask what the patterns in Al Sadu weaving mean.",
      arTeaser: "اسأل عن معاني نقوش السدو.",
      story:
        "Al Sadu is the Bedouin weaving tradition of the region. Its geometric bands record the weaver's surroundings — dunes, palms, stars — and were traditionally passed down from women to girls at the loom.",
      arStory:
        "السدو هو فن النسيج البدوي في المنطقة. تسجّل أشرطته الهندسية محيط الناسجة من كثبان ونخيل ونجوم، وكانت تنتقل تقليدياً من النساء إلى الفتيات عند النول.",
    },
    "sb-thread-liwa": {
      teaser: "Ask how talli braid is made by hand.",
      arTeaser: "اسأل كيف تُصنع التلي.",
      story:
        "Talli is a braided trim of coloured and metallic threads, worked on a small cushion called the kajooja. It edges sleeves and necklines, and a skilled maker can recognise another's work by its pattern.",
      arStory:
        "التلي شريط مضفور من خيوط ملونة ومعدنية، يُشغل على وسادة صغيرة تسمى الكاجوجة. يزيّن الأكمام وفتحات الرقبة، وتستطيع الحرفية الماهرة تمييز عمل غيرها من نقشه.",
    },
    "sb-desert-frame": {
      teaser: "Ask when the desert has its best light.",
      arTeaser: "اسأل متى يكون ضوء الصحراء في أجمل حالاته.",
      story:
        "Photographers in the desert talk about the first and last hour of sun, when dune ridges cast long shadows. Your guide will also tell you what not to photograph: people and homes without permission.",
      arStory:
        "يتحدث المصورون في الصحراء عن الساعة الأولى والأخيرة من الشمس حين تلقي قمم الكثبان ظلالاً طويلة. وسيخبرك مرشدك أيضاً بما لا يجب تصويره: الناس والبيوت دون إذن.",
    },
    "sb-sidr-scent": {
      teaser: "Ask why homes are perfumed before guests arrive.",
      arTeaser: "اسأل لماذا تُعطَّر البيوت قبل وصول الضيوف.",
      story:
        "Bakhoor — fragrant wood chips — is burned to welcome guests, and the incense burner (mabkhara) is often passed around at the end of a visit. Scent is part of how Emirati homes say 'you are welcome here'.",
      arStory:
        "يُحرق البخور لاستقبال الضيوف، وغالباً ما تُمرَّر المبخرة في نهاية الزيارة. فالعطر جزء من طريقة البيوت الإماراتية في قول 'أهلاً بك هنا'.",
    },
  };

export type Trail = {
  id: string;
  title: string;
  ar: string;
  description: string;
  arDescription: string;
  stampIds: string[];
  keepsake: string;
  arKeepsake: string;
  bonus: string;
  arBonus: string;
};

export const trails: Trail[] = [
  {
    id: "oasis",
    title: "Oasis & Dates",
    ar: "الواحة والتمر",
    description: "The palm, the dune and the coffee cup: life in the Liwa oases.",
    arDescription: "النخلة والكثيب وفنجان القهوة: الحياة في واحات ليوا.",
    stampIds: ["s-liwa", "s-moreeb", "sb-palm-clay", "sb-dune-brew"],
    keepsake: "Palm keepsake page",
    arKeepsake: "صفحة النخلة التذكارية",
    bonus:
      "Bonus story: date varieties have names that families still argue about — Khalas, Fardh, Lulu, Khenaizi. Ask any Liwa grower for their favourite and you will hear a story, not a fact.",
    arBonus:
      "حكاية إضافية: لأصناف التمر أسماء لا تزال العائلات تختلف حولها — خلاص وفرض ولولو وخنيزي. اسأل أي مزارع في ليوا عن صنفه المفضل وستسمع حكاية لا معلومة.",
  },
  {
    id: "sea",
    title: "Sea & Pearls",
    ar: "البحر واللؤلؤ",
    description: "Islands, fishing and pearling along the western coast.",
    arDescription: "الجزر والصيد والغوص على اللؤلؤ على الساحل الغربي.",
    stampIds: ["s-delma", "s-mirfa", "s-sir-bani-yas"],
    keepsake: "Pearl keepsake page",
    arKeepsake: "صفحة اللؤلؤ التذكارية",
    bonus:
      "Bonus story: before the pearling season, families gathered on the shore to see the boats off. The day the fleet returned was one of the most celebrated of the year.",
    arBonus:
      "حكاية إضافية: قبل موسم الغوص كانت العائلات تجتمع على الشاطئ لتوديع السفن، وكان يوم عودة الأسطول من أكثر أيام السنة احتفالاً.",
  },
  {
    id: "makers",
    title: "Makers of Al Dhafra",
    ar: "صنّاع الظفرة",
    description: "Weaving, braiding, scent and craft — meet the hands behind them.",
    arDescription: "النسيج والتلي والعطور والحِرف — تعرّف إلى الأيادي التي تصنعها.",
    stampIds: ["sb-sadu-stories", "sb-thread-liwa", "sb-sidr-scent", "sb-palm-clay"],
    keepsake: "Maker's keepsake page",
    arKeepsake: "صفحة الصنّاع التذكارية",
    bonus:
      "Bonus story: many crafts were learned by watching, not by instruction. Makers often say the first lesson is patience — the second is to undo your work and start again.",
    arBonus:
      "حكاية إضافية: تعلّم كثيرون الحِرف بالمشاهدة لا بالتعليم. ويقول الصنّاع غالباً إن الدرس الأول هو الصبر، والثاني أن تفك عملك وتبدأ من جديد.",
  },
  {
    id: "beyond-gate",
    title: "Beyond the Gate",
    ar: "ما وراء البوابة",
    description: "Encounters further from the festival grounds, where fewer visitors go.",
    arDescription: "لقاءات أبعد عن أرض المهرجان، حيث يذهب عدد أقل من الزوار.",
    stampIds: ["s-madinat-zayed", "s-delma", "s-sir-bani-yas", "sb-desert-frame"],
    keepsake: "Explorer's keepsake page",
    arKeepsake: "صفحة المستكشف التذكارية",
    bonus:
      "Bonus story: Al Dhafra covers most of Abu Dhabi's land area. Every stamp on this trail helped a visit travel a little further into it.",
    arBonus: "حكاية إضافية: تغطي الظفرة معظم مساحة أبوظبي. كل ختم في هذا المسار ساعد زيارة على الوصول أبعد قليلاً داخلها.",
  },
];

export type Memory = { stampId: string; photo?: string; note: string; rating: number; date: string };

export type AchievementInput = {
  earnedIds: string[];
  ambassadorIds: string[];
  memories: Memory[];
};

export const achievements = [
  {
    id: "first",
    title: "First encounter",
    ar: "اللقاء الأول",
    description: "Receive your first ambassador stamp.",
    arDescription: "احصل على أول ختم من سفير.",
    test: (s: AchievementInput) => s.earnedIds.length >= 1,
  },
  {
    id: "three-voices",
    title: "Three voices",
    ar: "ثلاثة أصوات",
    description: "Meet all three ambassadors.",
    arDescription: "تعرّف إلى السفراء الثلاثة.",
    test: (s: AchievementInput) => new Set(s.ambassadorIds).size >= 3,
  },
  {
    id: "beyond",
    title: "Went beyond",
    ar: "ذهبت أبعد",
    description: "Collect an encounter on the Beyond the Gate trail.",
    arDescription: "اجمع لقاءً من مسار ما وراء البوابة.",
    test: (s: AchievementInput) => trails[3].stampIds.some((id) => s.earnedIds.includes(id)),
  },
  {
    id: "trail",
    title: "Trail complete",
    ar: "مسار مكتمل",
    description: "Complete any themed trail.",
    arDescription: "أكمل أي مسار.",
    test: (s: AchievementInput) => trails.some((t) => t.stampIds.every((id) => s.earnedIds.includes(id))),
  },
  {
    id: "keeper",
    title: "Memory keeper",
    ar: "حافظ الذكريات",
    description: "Save three memories with your own words or photos.",
    arDescription: "احفظ ثلاث ذكريات بكلماتك أو صورك.",
    test: (s: AchievementInput) => s.memories.length >= 3,
  },
];
