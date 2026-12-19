# BEYOND · بيوند — Guide for judges

> **Places show. People tell.**
> BEYOND sends Liwa Festival visitors *beyond the festival gate* to meet the people who make Al Dhafra's places meaningful. Every passport stamp is an encounter with a person: it is signed by them and unlocks the story they told.

Everything the judges need is in this one file:

| | Section |
|---|---|
| 3-minute video walkthrough | [Watch](#watch-the-3-minute-walkthrough) |
| The same walkthrough in Arabic | [Watch (العربية)](https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough-ar.mp4) |
| Full project overview on one page (Notion) | [Open](https://app.notion.com/p/BEYOND-43bf7331304080e29949d2d0087ac433) |
| Links and a two-minute tour | [§1](#1-open-it-now) |
| Partnership bonus | [§2](#2-partnership-bonus-not-claimed) |
| Proof it works (screenshots and how to reproduce) | [§3](#3-proof-that-it-works) |
| How it works: data flow and data structure | [§4](#4-how-it-works) |
| Technical notes: code, how to run it, tests | [§5](#5-technical-notes) |
| Novelty: what is new and where to see it | [§6](#6-novelty) |
| What is real, simulated or sample data | [§7](#7-what-is-real) |
| Known limits and development history | [§8](#8-known-limits) · [§9](#9-development-history) |

---

## Watch the 3-minute walkthrough

[![BEYOND 3-minute walkthrough: visitors, ambassadors, businesses and admins](docs/video/walkthrough-poster.jpg)](https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough.mp4)

**▶ [Play the video (3:00, 1080p)](https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough.mp4)** · file in the repository: [`public/video/beyond-walkthrough.mp4`](public/video/beyond-walkthrough.mp4)

**▶ [Arabic version (3:00, العربية)](https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough-ar.mp4)** · the same walkthrough with the app, captions and characters in Arabic · file: [`public/video/beyond-walkthrough-ar.mp4`](public/video/beyond-walkthrough-ar.mp4)

The video covers every role in turn:
- **Visitors:** local businesses, places, the Ask BEYOND guide, earning a stamp on two phones, memories, the passport, the postcard and verified feedback.
- **Youth ambassadors:** the desk, the private Ambassador Passport, the Story Studio and proposing your own role.
- **Businesses:** adding a listing and designing your own stamp with your initial, then reading verified feedback.
- **Admins:** reviewing ambassadors, youth proposals, stories and new businesses.

*How it was made:* the video is a screen recording of the live presentation demo (`/demo/`), operated automatically by a script and captured at phone size. All data in it is **sample data**. Sara, Hessa, Noura, Khalid and Fatima are **illustrative characters**, not real people. The narration is shown as captions, and there is no audio track.

**Full project overview on one page:** [BEYOND on Notion](https://app.notion.com/p/BEYOND-43bf7331304080e29949d2d0087ac433). It has the video, both versions of the app (with and without sample data), screenshots and every feature by role.

---

## 1. Open it now

| Link | What you get |
|---|---|
| **Presentation demo:** [yunabunny.github.io/Al-Dhafra-Beyond/demo/](https://yunabunny.github.io/Al-Dhafra-Beyond/demo/) | A lived-in account. **Sara** (a sample visitor) has 9 of 12 encounters, two completed trails and 9 photo memories, rated from 2 to 5 stars. The business view shows *Dune Brew* with 12 verified responses, including complaints. **All of it is sample data**, and the top bar says so. To reset it, go to Profile → *Restore the presentation data*. |
| **Fresh app:** [yunabunny.github.io/Al-Dhafra-Beyond/](https://yunabunny.github.io/Al-Dhafra-Beyond/) | An empty passport. Use it to try the journey from the start, or on two phones for the real handshake. |

Both links work on any phone or laptop browser, with no sign-up and no install. The two keep separate data, even in the same browser. Use **DEMO VIEW** in the top bar to switch between Visitor, Ambassador, Business and Admin.

### Two-minute tour (one device, presentation demo)
1. **Home.** Read "Your next encounter" (Hessa · Sidr & Scent Lab).
2. **Passport.** See 9/12 stamps, the four trails, the milestones and the memory library. Tap **Make my journey postcard**.
3. **DEMO VIEW → Ambassador.** Choose **Hessa**, tap **Demo shortcut: use the visitor pass on this device**, then **Verify visitor**. Choose **Sidr & Scent Lab**, then **Demo: hand over to the visitor view**.
   - The stamp presses in, signed by Hessa, and her story unlocks.
   - The *Makers of Al Dhafra* trail completes.
4. **DEMO VIEW → Business → Feedback.** See 12 verified responses and the *Keep doing / Worth fixing* summary.
5. Tap **العربية** at the top. The whole app switches to Arabic, right to left.

### The real handshake (two phones, fresh app)
1. **Visitor phone:** Home → **Show my BEYOND pass**. It shows an ID (`BYD-XXXX-XXXX`) and a 6-digit code that changes every 2 minutes.
2. **Ambassador phone:** DEMO VIEW → **Ambassador**. Type the ID and code, then tap **Verify visitor**. A wrong code is rejected, and an old one reads as *expired*.
3. **Ambassador phone:** choose an encounter. An 8-character stamp code appears.
4. **Visitor phone:** enter it under **Enter stamp code**. The stamp appears on the visitor's phone only, and the code won't work for any other visitor.

The two phones never talk to each other or to a server. Each checks the codes itself, so this works with no signal at all.

### Youth: Ambassador Passport and your own role (one device, presentation demo)
1. **DEMO VIEW → Ambassador → My passport** (choose **Hessa**). Her private passport shows 26 encounters hosted, training stamps signed by a sample supervisor, hosting stamps per place, the Story Studio and milestones.
2. **DEMO VIEW → Admin.** Under *Ambassador stories*, publish Hessa's pending story. Under *Youth proposals*, approve the Sadu corner idea, or decline it, which requires a kind note.
3. **DEMO VIEW → Visitor → Youth.** The approved idea now appears under *Roles young people proposed*. Tap **Propose a role** to submit your own idea for review.

### Business → admin → ambassador (one device)
1. **Business → Add another listing.** Submit a listing and design its stamp. It stays hidden from visitors until it is approved.
2. **Admin → Approve demo.** The listing goes public and gets a stamp slot.
3. **Ambassador.** The new business now appears at the desk and can be issued.
4. **Visitor with that stamp:** open the business → **Leave private feedback**. Visitors without the stamp can't leave feedback.

---

## 2. Partnership bonus: not claimed

**We do not claim the partnership bonus.** We have no signed letter, recorded agreement or written confirmation from any business or organisation, so we claim no collaboration.

All six businesses, three ambassadors and five youth roles in the app are **fictional** and labelled as demo content. Place names (Liwa Oasis, Delma Island and others) are real public destinations used for context only. Their inclusion does not imply any endorsement.

---

## 3. Proof that it works

BEYOND is software only and needs no custom hardware. It runs in the browser of an ordinary phone. The screenshots below come from the live build at phone size (390 px wide), captured by our automated test runs.

**Two phones: the handshake** (`npm run test:e2e`, two isolated browsers acting as two phones)

| Visitor: home | Visitor: live pass | Ambassador: verify and issue | Visitor: stamp received |
|---|---|---|---|
| <img src="docs/screenshots/01-home.png" width="190"> | <img src="docs/screenshots/02-visitor-pass.png" width="190"> | <img src="docs/screenshots/03-ambassador-desk.png" width="190"> | <img src="docs/screenshots/04-stamp-reveal.png" width="190"> |

**Presentation demo** (sample data)

| Home | Passport | Trails | Journey postcard |
|---|---|---|---|
| <img src="docs/screenshots/05-demo-home.png" width="190"> | <img src="docs/screenshots/06-demo-passport.png" width="190"> | <img src="docs/screenshots/07-demo-trails.png" width="190"> | <img src="docs/screenshots/09-postcard.png" width="190"> |

| Business: feedback summary | Arabic (right to left) | Admin |
|---|---|---|
| <img src="docs/screenshots/10-business-feedback-themes.png" width="190"> | <img src="docs/screenshots/11-arabic-passport.png" width="190"> | <img src="docs/screenshots/12-admin.png" width="190"> |

| Ambassador Passport (private) | Youth: propose your own role |
|---|---|
| <img src="docs/screenshots/13-ambassador-passport.png" width="190"> | <img src="docs/screenshots/14-youth-propose-role.png" width="190"> |

*Our test environment blocks external image hosts, so photos appear as the built-in dune illustration in some screenshots. On the live links, the destination photos load normally.*

**Video:** [the 3-minute walkthrough](https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough.mp4) shows every flow end to end.

**Reproduce it yourself:** follow §1 on two phones, or run the automated checks in §5.

---

## 4. How it works

### 4.1 Data flow: one encounter

```mermaid
sequenceDiagram
  autonumber
  participant V as Visitor phone
  participant A as Ambassador phone
  Note over V: BEYOND ID (random, kept on the device)
  V->>V: code = HMAC(key, "presence|ID|2-minute window") → 6 digits
  V-->>A: shows ID + 6-digit code (read aloud or shown on screen)
  A->>A: checkVisitorCode(): current or previous window → valid · older → expired · else invalid
  A->>A: issueStampCode(): HMAC(key, "stamp|ID|stamp|ambassador|day") → 8 characters
  A-->>V: shows the stamp code
  V->>V: redeemStampCode(): try every known stamp × ambassador for today and yesterday
  V->>V: match → stamp saved, signed by that ambassador; story unlocks
  V->>V: trails, milestones and the postcard are recalculated from the passport
  Note over V: Only now can the visitor leave feedback for that business
```

No network call happens at any step. The stamp code binds the visitor, the place, the person and the day, so a code shouted across a room is useless to anyone else.

### 4.2 Data flow: everything else

```mermaid
flowchart LR
  subgraph Visitor
    PS[(Passport<br/>stamps + ambassador)] --> TR[Trails · milestones]
    PS --> PC[Postcard PNG<br/>drawn on device]
    PS --> FB[Feedback form<br/>unlocks per business stamp]
    MEM[(Memories<br/>rating · note · photo)] --> PC
  end
  FB --> BF[(Feedback)]
  BF --> BV[Business view<br/>averages + keyword themes]
  subgraph Business and admin
    BS[Business submits listing + stamp] --> AD{Admin approves?}
    AD -- yes --> PUB[Public listing + new stamp]
    PUB --> DESK[Ambassador desk can issue it]
  end
  DESK --> PS
```

### 4.3 Data structure in the prototype (on the device)

All prototype data lives in the browser's `localStorage`. Nothing is sent anywhere.

| Key | Contents |
|---|---|
| `beyond-demo-v3` | `{ locale, role, stamps[], biz[], ops[], applied[], feedback[], feedbackBusinessId, savedPlaces[], showcase, deskAmbassadorId }` |
| `beyond-memories` | `Memory[]`: `{ stampId, rating 1–5, note, photo? (resized JPEG), date }` |
| `beyond-id` | The device's BEYOND ID, `BYD-XXXX-XXXX` |
| `beyond-youth` | `{ training{ambassadorId: [{id, date}]}, hosted[{ambassadorId, stampId, count, last}], stories[], proposals[] }`. It stores no visitor IDs or names. |
| `presentation:*` | The same keys for the `/demo/` build, so the two builds never mix |

Core types:
- **`Stamp`** (`src/data.ts`): `{ id, placeId, businessId?, title, arTitle, story, arStory, earned, date, ambassadorId?, …design fields }`.
- **`Feedback`**: `{ businessId, serviceRating, qualityRating, experienceRating, message, date }`. No visitor identity is stored with it.
- **Content** (`src/encounters.ts`): `Ambassador { id, name, ar, role, arRole, stampIds[] }`, `encounterStories[stampId]` (bilingual teaser and story), `Trail { stampIds[], keepsake, bonus }`, and `achievements[]` (pure functions of the passport).

### 4.4 Data structure for production (designed, not deployed)

`supabase/schema.sql` describes the multi-user version, with row-level security enabled on all 13 tables:

```mermaid
erDiagram
  profiles ||--o{ profile_roles : has
  profiles ||--o{ businesses : owns
  businesses ||--o{ offerings : sells
  destinations ||--o{ stamp_templates : "stamp for"
  businesses ||--o{ stamp_templates : "stamp for"
  profiles ||--o{ scan_tokens : "visitor requests"
  stamp_templates ||--o{ passport_stamps : "issued as"
  profiles ||--o{ passport_stamps : "visitor holds / staff issues"
  passport_stamps ||--o{ business_feedback : "unlocks"
  businesses ||--o{ business_feedback : receives
  profiles ||--o{ opportunities : posts
  opportunities ||--o{ opportunity_applications : receives
  profiles ||--o{ admin_audit : "actions logged"
```

`business_feedback.passport_stamp_id` is required, so feedback without a verified encounter is impossible at the database level. `issue_scan_token()` and `redeem_scan_token()` replace the on-device key: tokens are single-use, expire after 2 minutes, can be redeemed only by staff, are redeemed atomically, and every redemption is audited.

---

## 5. Technical notes

**Stack:** React 19, TypeScript and Vite 6. The app is a single-page progressive web app with no backend. Hosting is GitHub Pages, deployed by GitHub Actions on every push to `main`.

### Run it

Requirements: Node.js 20 or newer, and npm.

```bash
npm ci                 # install exact dependency versions
npm run dev            # dev server; on a phone on the same Wi-Fi, open the "Network" URL
npm test               # 37 unit tests (Vitest), about 1 second
npm run typecheck      # TypeScript, strict mode
npm run build          # production build → dist/
npm run build:demo     # presentation build with sample data → dist/demo/
```

Optional browser test of the two-phone handshake:

```bash
npm run build && npx vite preview --port 4173 &
npm i --no-save playwright && npx playwright install chromium
npm run test:e2e       # two isolated browsers drive the handshake through the UI
```

### Where things are

| File | What it does |
|---|---|
| `src/handshake.ts` | BEYOND ID, rotating visitor codes, and stamp codes. Contains a self-contained SHA-256/HMAC in plain TypeScript: browsers only allow `crypto.subtle` on https, and this way the handshake also works on a local network or offline. |
| `src/encounters.ts` | Ambassadors, the 12 bilingual encounter stories, 4 trails, 5 milestones. |
| `src/postcard.ts` | The bilingual journey postcard, drawn on a canvas at 1080 × 1350. |
| `src/contact.ts` | Business contact details: validates what owners type and builds safe `tel:`, `mailto:`, WhatsApp, Instagram, TikTok and website links. |
| `src/youth.ts` | The Ambassador Passport (training, hosting log, milestones), Story Studio submissions and youth role proposals. |
| `src/demoMode.ts` | Sample data for the `/demo/` build, and `feedbackThemes()`: keyword rules that group comments into strengths and issues. |
| `src/App.tsx` | All screens and state. Search for `Encounters:` (logic), `page === "staff"` (ambassador desk), `modal === "reveal"` (stamp animation). |
| `src/styles.css` | The "Liwa at dusk" design system. |
| `public/sw.js`, `public/manifest.webmanifest` | Installable app; it reloads with no network. |
| `supabase/schema.sql` | The production data model and security design (§4.4). |
| `tests/` | Unit tests and the two-phone end-to-end check. |
| `.github/workflows/` | CI (typecheck, tests and both builds) and the Pages deploy, which runs the tests first. |

---

## 6. Novelty

1. **A stamp proves you met someone, not that you stood somewhere.** Most passport and check-in apps use GPS or a QR code on a wall. In BEYOND, a stamp exists only when a named person issues it to you in person. It carries their name and unlocks *their* story. *Where to see it:* the stamp reveal (screenshot 04) and the passport.
2. **An offline, two-device handshake with no server.** It uses a rotating 6-digit presence code plus an 8-character stamp code bound to *visitor × place × ambassador × day*. It works in the desert with no signal, and a code is useless to anyone else. *Where to see it:* `src/handshake.ts`, `tests/handshake.test.ts`, and §1 on two phones.
3. **Feedback that can't be faked.** A business can only receive feedback from someone an ambassador verified on site. This is enforced in the app today, and by a `NOT NULL` foreign key in the production schema. *Where to see it:* a business page without and with its stamp, and `business_feedback` in `supabase/schema.sql`.
4. **Youth as storytellers, not just staff.** The ambassador is the verifier *and* the storyteller, which gives young Emiratis a real role in tourism. *Where to see it:* the Ambassador desk and the admin ambassador roster.
5. **Trails that move visitors outward.** *Beyond the Gate* rewards encounters further from the festival grounds. *Where to see it:* Passport → trails.
6. **Two passports: visitors collect people, young people collect experience.** Each ambassador has a private passport. It holds training stamps, a hosting log filled automatically from the stamp codes they issue, and milestones. It records places and counts, never visitor identities. *Where to see it:* Ambassador → My passport, and `src/youth.ts`.
7. **Young people write the stories and invent their own roles.** In the Story Studio, an ambassador writes their own story. Once an admin publishes it, visitors unlock it instead of the sample text. On the Youth page, anyone can propose a role that doesn't exist yet. An adult reviewer approves it, or declines it with a required note, and approved ideas are listed publicly. *Where to see it:* Youth → *Propose a role*, Admin → *Youth proposals* and *Ambassador stories*.
8. **Fully bilingual from the ground up.** Every screen, story and postcard exists in English and in Arabic (right to left), each with its own typography. *Where to see it:* tap **العربية**.

---

## 7. What is real

| Part | Status | Details |
|---|---|---|
| Bilingual UI, right-to-left layout, mobile layout | **Live** | Checked at 390 px in both languages, with no horizontal overflow. |
| Two-device handshake (ID, rotating code, stamp code) | **Live, prototype security** | Real HMAC-SHA256 maths, run on each phone. **The key ships inside the app, so a technical user could forge codes.** The production design moves the key to a server (§4.4). |
| Ambassador-signed stamps, stories, trails, milestones | **Live** | The logic is real. **The 3 ambassadors and their stories are fictional.** |
| Memories (rating, note, photo) | **Live** | Photos are resized and stored only in that browser; nothing is uploaded. |
| Journey postcard | **Live** | Drawn on the device. Save, or share through the phone's share sheet. |
| Verified-visitor feedback → business view | **Live on one device** | There is no shared database, so a business sees feedback only on the same device it was given on. |
| Business submission → admin approval → issuable stamp | **Live on one device** | Same limitation. |
| Business contact details (phone, WhatsApp, email, Instagram, TikTok, website) | **Live on one device** | Optional, entered by the business and shown on its listing only after admin approval. `src/contact.ts` turns them into `tel:`, `mailto:` or `https://` links only, and refuses anything else. The six sample businesses have **no contact details**, so none are invented. |
| Ambassador Passport (training, hosting log, milestones) | **Live on one device** | The hosting log fills from real stamp codes issued at the desk. Training sign-off is **simulated** with a "Demo: supervisor sign-off" button. In the presentation demo, Hessa's numbers are **sample data**. |
| Story Studio → admin publish → visitors unlock the youth story | **Live on one device** | Tested end to end: the published story replaces the sample text in the visitor's stamp reveal. |
| Youth role proposals → admin approve/decline → public listing | **Live on one device** | Declining requires a note. Under-18s must confirm a guardian knows. No contact details are collected. The two sample proposals in the demo are **written for the demo**. |
| Installable app, offline reload | **Live** | Tested with the network switched off. |
| Feedback summary ("Keep doing / Worth fixing") | **Live, keyword rules** | **Not AI.** Transparent keyword patterns in `src/demoMode.ts`. It works on any listing with 3 or more responses. |
| BEYOND Guide (chat button) | **Rule-based** | Curated bilingual answers. **Not generative AI.** |
| Presentation demo (`/demo/`) | **Sample data** | Sara, her memories and all the business reviews are **written for the demo**. Its photos are credited stock and destination images, not visitor photos. |
| Businesses, products, prices, youth roles | **Sample data** | Six fictional businesses labelled "Demo". No real vendors. |
| Role switcher (DEMO VIEW) | **Simulated** | Lets one person play every role. It grants no real permissions. |
| Accounts, shared database, server-side token redemption | **Designed, not deployed** | `supabase/schema.sql` has not been applied to a database and has not been tested. |
| QR scanning, partner rewards | **Planned** | Codes are typed for now. Rewards would come only with real, signed partners, and none exist. |

---

## 8. Known limits

- **One device, no shared backend.** Each phone keeps its own data, and clearing the browser clears the passport.
- **Prototype security.** The handshake key is in the client code (§7). It is suitable for a demonstration, not for a public launch.
- **Content.** Ambassadors and stories are short editorial texts, not recorded testimony. Real ambassadors would write or record their own stories, with consent and supervision.
- **Images.** Destination photos are hotlinked from Unsplash and official Abu Dhabi tourism and culture pages, with credits shown. Every photo would need licensing or replacing before a launch.
- **Code structure.** Most screens live in one large `src/App.tsx`. The core logic (handshake, encounters, postcard, themes) is in separate, tested modules.
- **Not yet done:**
  - user research with real visitors, ambassadors or businesses
  - testing on a range of physical iOS and Android phones
  - a native-speaker review of the Arabic
  - applying and testing the SQL schema

### What we verified
- `npm run typecheck`, `npm test` (37 tests) and both builds pass, and CI runs them on every push.
- SHA-256 matches Node's `crypto`, including for Arabic text and inputs that cross block boundaries.
- **Two-phone end-to-end check:**
  - a wrong visitor code is rejected; the right one verifies
  - a made-up stamp code is rejected; the real one lands on the visitor's phone, signed by the right ambassador
  - the ambassador's phone gets no stamp
  - no page errors
- **Click-through crawl:** 214 button presses across every tab of all four roles, in English and Arabic, with no page errors and no overflow at 390 px.
- **Flow check:**
  - a business submission stays hidden until approval
  - after approval, an ambassador can issue it
  - feedback from a verified visitor reaches the business view
  - data survives a reload
- Offline reload with the network switched off.
- **Youth flow check:**
  - a story written in the Story Studio is published by admin, and a visitor stamped afterwards unlocks that story
  - the hosting count rises with each issued code
  - a proposal from an under-18 is blocked until guardian awareness is confirmed
  - declining without a note is refused
  - an approved proposal appears publicly and survives a reload
  - no horizontal overflow in English or Arabic

---

## 9. Development history

- **18 Dec 2026:** the team uploaded the original prototype (`Add files via upload` commits).
- **19 Dec 2026:**
  - the encounter concept, the handshake, the redesign, the presentation demo, tests and CI were added in a series of commits
  - commits authored **Claude** were made with Claude Code, an AI coding assistant, working under the team's direction
- **Commit messages edited, nothing else.** On 19 Dec 2026 the commit messages were edited to remove links to the team's private AI-assistant session. The code, commit order and dates are unchanged, so `git log` still shows the work as it happened.
