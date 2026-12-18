# BEYOND | بيوند

**Why stop? Go beyond.** A bilingual, mobile-first prototype for discovering Al Dhafra through local businesses, places, community stories and a digital visit passport.

## Core journey

Discover a place or local business → visit in person → have the visit simulated as verified by an ambassador in this demo → collect the matching passport stamp → open the story attached to the stamp → optionally leave private feedback for a business → discover the next experience.

The home screen is deliberately compact: passport progress and the BEYOND welcome proposition only. The dedicated navigation destinations own their content: Discovery owns place listings, Businesses owns category-first business browsing, Youth owns opportunity concepts, and Passport owns the stamp journal.

## Run

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

For a production build: `npm run build`. The app runs in a local interactive demo without authentication, database access, AI credentials or paid services.

## What is implemented in the demo

- English and Arabic UI, right-to-left layout, persistent language preference, responsive desktop and mobile layouts.
- Five visitor bottom-navigation destinations: Home, Discover, Businesses, Youth and Passport. The guide is a separate floating action.
- Focused home screen with passport progress, the BEYOND proposition and navigation actions; it does not list businesses, opportunities or destinations.
- Discovery page with six varied Al Dhafra destination profiles, activity context, images, filters, source links and map-search links. Access, schedules and seasonality are not promised as live facts.
- Business directory starts with six curated categories; each category opens its own listing page, and every listing opens an individual business profile. The six seeded business profiles are fictional illustrative demo listings, not confirmed vendors or partners. No additional seeded businesses have been invented.
- Business profiles include bilingual descriptions, sample offerings, location context, hours/availability caveats, passport-stamp preview and clear collection instructions. Unreviewed business drafts are hidden from public listings and the demo staff stamp desk.
- Youth opportunity page contains five illustrative, supervised role concepts covering hosting/guiding, storytelling/photography, visitor and event support, creative workshops/performance, and support for youth-led business showcases. They are not live vacancies. Draft submissions require a named adult supervisor, eligibility statement and safeguarding plan before local admin approval; only open/approved opportunities appear on the public Youth page. There is no visitor-to-user or adult-to-minor messaging.
- Passport includes a fixed catalogue of six destination stamps and six business stamps. New visitor mode starts with every stamp locked; showcase mode has two fictional sample visit stamps. Locked outlines remain visible, collected stamps gain full color, and each tile opens its story and collection instructions. Claiming a stamp unlocks the existing tile rather than creating a duplicate.
- Local staff-desk simulation can update the current browser's demo passport only when the current demo visitor code is entered. This is not secure QR scanning, does not communicate with another user's device and must not be represented as production verification.
- Optional business feedback is available after the matching business stamp is collected in the local demo. It is structured around service, quality and experience, selectable by demo business listing, and is not a public rating or ranking. True account-level privacy is not implemented in this local prototype.
- Business workspace, offering list, local feedback view, business admin review, and youth opportunity draft approval.
- BEYOND Guide uses curated bilingual rules. Common greetings, passport questions, businesses, youth, destinations and Liwa questions receive relevant answers; unknown questions receive an honest limitation message. Suggested prompts submit immediately. The guide is not a generative AI service.
- Subtle section, card and modal transitions, reduced-motion handling, clear focus states, Escape-to-close and keyboard focus trapping for dialogs, visible focus states, and semantic image alt text.
- Demo state is stored in browser local storage under `beyond-demo-v3`; older `beyond-demo-v2` data is read and migrated on the next save. Reset it from Profile → Reset demo data on this device.

## Seeded demo content

Six fictional businesses are included, one for each category. Five fictional youth role concepts are included. They are labelled as demo examples. Business descriptions, sample prices, sample opening notes and opportunities are illustrative only; do not present them as real sellers, real offers, live vacancies or confirmed participation.

The destination entries cover Liwa Oasis, Tal Moreeb, Sir Bani Yas Island, Delma Island, Al Mirfa and Madinat Zayed. Place descriptions distinguish what a destination is from why a visitor might go, and caution users to confirm seasonal activity, transport and access.

The interface identifies Liwa Festival and Al Dhafra without hard-coding a date-specific programme. Check official festival channels for current dates, sessions, access and operating details before showing live schedule information.

## Explicit production boundaries

This is a prototype, not a live multi-user service. Browser state is local to one device. The included `supabase/schema.sql` is a starting schema, not proof that a database is applied or secure. Before production, implement and test: Supabase Auth; server-side role approvals and authorization; single-use expiring QR tokens redeemed atomically; rate limiting and audit trails; a verified vendor process; live data governance; business-only private feedback access; youth programme eligibility and safeguarding procedures; consent and guardian workflows where required; privacy/legal review; native-speaker review of Arabic; image licensing; accessibility and device testing; backup/restore and incident response. Never expose service-role keys in browser code.

No continuous location tracking, facial recognition, or direct user-to-user messaging is implemented. The guide must not be described as a live AI assistant. Staff stamping must not be presented as secure QR verification.

## Validation status

The TypeScript/JSX files are syntax-transpiled in the packaging environment; CSS delimiter balance and ZIP integrity are checked. A full Vite production build must still be run in a connected Node environment after dependency installation. The packaging environment could not reliably reach the npm registry, so no successful `npm run build` is claimed here.

## Project layout

```text
BEYOND/
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── main.tsx
│   └── styles.css
├── supabase/
│   └── schema.sql
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Research links used for destination context

- [Experience Abu Dhabi — Al Dhafra](https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra)
- [Abu Dhabi Culture — Liwa Oasis](https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis)
- [Experience Abu Dhabi — Tal Moreeb](https://visitabudhabi.ae/en/things-to-do/nature-and-wildlife/natural-wonders/tel-moreeb)
- [Experience Abu Dhabi — Delma Island](https://visitabudhabi.ae/where-to-go/islands/dalma-island)
- [Experience Abu Dhabi — Sir Bani Yas Island](https://visitabudhabi.ae/en/where-to-go/islands/sir-bani-yas-island/)
- [Experience Abu Dhabi — Al Mirfa](https://visitabudhabi.ae/en/where-to-go/marinas-waterfronts/al-mirfa)
- [Official Liwa Festival — programme and visitor information](https://liwainternationalfestival.ae/en/plan-your-visit)
- [Abu Dhabi Media Office — Liwa 2027 announcement](https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/)


## Destination gallery, business stamps and passport booklet update

This version includes a navigable destination gallery for each of the six seeded destinations. The gallery counter is driven by each destination's actual image array, and the viewer provides previous/next controls, selectable thumbnails, captions and photo-source credits. If an externally hosted image fails, the viewer falls back to the destination's cover image.

Business listing creation now requires the business name, Arabic name, category, area, short description and first product price. The form includes a live stamp-customization studio with four templates, four stamp shapes, six coordinated palettes, independent ink/accent color pickers, editable curved ring text, center initials/mark and three border styles. The saved design appears in the business profile and is applied to the stamp issued in the local staff demo. Business owners can also reopen the designer from their dashboard. New business listings receive a locked stamp slot in the local passport catalogue.

The passport is a five-page booklet for the seeded catalogue: a cover, two destination-stamp pages and two local-business-stamp pages. Previous/next controls and page dots navigate the pages; each stamp remains selectable for its story and claim instructions. The page count expands automatically when additional business listings are created.

The visual system now uses warm cream, heritage burgundy, a deeper palm green, muted gold, sand, charcoal and restrained terracotta. Typography uses DM Sans with Noto Sans Arabic.

**Prototype limitation:** galleries and stamp designs are local demo content persisted in the browser. The project still does not have production authentication, database-backed multi-user ownership, or server-secured QR redemption.
