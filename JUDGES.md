# BEYOND · بيوند — Guide for judges

> **Places show. People tell.**
> BEYOND sends Liwa Festival visitors *beyond the festival gate* to meet the people who make Al Dhafra's places meaningful. Every passport stamp is an encounter with a person, and it unlocks the story that person told.

This page explains what we built, how to try it in two minutes, and what is real, simulated or planned.

---

## 1. The problem

- **Visitors gather where the event is.** A festival like Liwa draws visitors to one site for a short season. Villages, coastal towns and small makers across Al Dhafra are a drive away, and nothing invites visitors to go there or tells them why they should. *This is our working hypothesis; we have not yet measured it.*
- **Places don't explain themselves.** A dune, an oasis or a weaving stall shows you very little until someone tells you its story. The people who can tell it, including young Emiratis, have no structured way to take part in tourism.
- **Small businesses can't tell real feedback from noise.** Public star ratings are easy to fake, and a home-based maker in Liwa has no channel for honest feedback from visitors who actually came.

## 2. The solution

| For | BEYOND gives |
|---|---|
| **Visitors** | A passport of *encounters*. Each stamp is signed by the ambassador you met and unlocks their story. Themed trails pull you to the next place, and the visit ends with a bilingual journey postcard and a private memory library. |
| **Youth ambassadors** | A real role: host, storyteller and verifier. The person who stamps your passport *is* the storyteller. |
| **Local businesses** | Feedback only from verified visitors: you can only leave feedback after an ambassador stamps you at that business. |
| **The region** | Trails such as **Beyond the Gate** reward visits to places further from the festival grounds, spreading visitors and spending. |

**What makes it different:** most stamp apps prove you stood somewhere. BEYOND proves you *met someone*, and it uses that proof to build trust in feedback.

## 3. Try it in two minutes

**Two live links:**
- **Presentation demo:** [https://yunabunny.github.io/Al-Dhafra-Beyond/demo/](https://yunabunny.github.io/Al-Dhafra-Beyond/demo/). Opens with a lived-in account: "Sara" (a sample visitor) has 9 of 12 encounters, two completed trails and 9 photo memories with ratings from 2 to 5. The business view shows *Dune Brew* with 12 verified responses, including complaints about queues and signage, plus a keyword summary of what to keep and what to fix. Profile → *Restore the presentation data* resets it. Everything in it is sample data.
- **Fresh app:** [https://yunabunny.github.io/Al-Dhafra-Beyond/](https://yunabunny.github.io/Al-Dhafra-Beyond/). Starts from an empty passport. Use it to try the journey from the beginning.

The two links keep separate data, even in the same browser.

To run it locally instead (`npm run build:demo` builds the presentation version):

```bash
npm install
npm run dev        # open the printed URL; on a phone use the Network URL
```

### Single device (best for a quick look)
1. On **Home**, note "Your next encounter" and the trail chips.
2. In the **DEMO VIEW** bar at the top, choose **Ambassador**.
3. Tap **Demo shortcut: use the visitor pass on this device**, then **Verify visitor**.
4. Choose **Liwa Oasis**. A stamp code appears.
5. Tap **Demo: hand over to the visitor view**. The stamp presses into the passport, signed by Mariam, and her story unlocks.
6. Tap **Add a memory**: rate it, write a line, add a photo, then save.
7. Open **Passport** to see the trails, milestones and memory library, then **Make my journey postcard**.

### Two phones (the real handshake)
1. **Visitor phone:** Home → **Show my BEYOND pass**. It shows a BEYOND ID and a 6-digit code that changes every 2 minutes.
2. **Ambassador phone:** DEMO VIEW → **Ambassador**. Type the ID and code, then tap **Verify visitor**.
   - A wrong code is rejected, and an old code reads as *expired*.
3. **Ambassador phone:** choose an encounter. An 8-character stamp code appears.
4. **Visitor phone:** enter the code under **Enter stamp code**. The stamp appears on the visitor's phone only.
   - The code doesn't work for any other visitor ID.

No server or internet connection is needed for the handshake. The codes are checked on the phones themselves.

### Business and admin (approval → issuance → verified feedback)
1. DEMO VIEW → **Business** → **Add another listing**. Fill in the form and design the stamp, then submit. The listing is hidden from visitors until it is approved.
2. DEMO VIEW → **Admin** → **Approve demo**. The listing goes public and gets a passport stamp slot. The admin view also lists which ambassador may issue which encounters.
3. DEMO VIEW → **Ambassador**: the newly approved business now appears at the desk and can be issued like any other encounter.
4. As a visitor holding a business stamp, open that business → **Leave private feedback**. DEMO VIEW → **Business** → **Feedback** shows it, without visitor identity. Visitors without the stamp cannot leave feedback.

**Showcase account:** Profile → *Preview showcase account* loads a passport with two sample encounters and sample memories. **Reset:** Profile → *Reset demo data on this device*.

## 4. What is implemented, simulated or planned

| Feature | Status | Notes |
|---|---|---|
| Bilingual UI (English/Arabic), right-to-left layout, mobile layout | ✅ Implemented | Main screen of every role checked at 390 px in both languages: no horizontal overflow. |
| Persistent BEYOND ID per device | ✅ Implemented | Random `BYD-XXXX-XXXX`, stored on the device. No account sign-up. |
| Two-device encounter handshake | ✅ Implemented (prototype security) | HMAC-SHA256 codes. The visitor code rotates every 2 minutes; the stamp code is bound to visitor, stamp, ambassador and day. **The key ships in the app, so a technical user could forge codes.** |
| Ambassador-signed stamps and story unlocks | ✅ Implemented | 3 **sample** ambassadors and 12 stories. The ambassadors are fictional, not real people. |
| Themed trails, keepsake pages, milestones | ✅ Implemented | 4 trails and 5 milestones, calculated from your passport. No points, no leaderboards. |
| Memories: rating, note, photo | ✅ Implemented | Photos are resized and stored **only in this browser**; nothing is uploaded. |
| Journey postcard | ✅ Implemented | Drawn on the device as a PNG. Save or share using the phone's share sheet. |
| Verified-visitor business feedback | ✅ Implemented on one device | The feedback form unlocks only after that business's stamp. Feedback lives in the browser, so the business owner sees it only on the same device. |
| Installable app with offline reload | ✅ Implemented | Manifest and service worker; tested reloading with the network off. |
| Business submission → admin approval → issuable encounter | ✅ Implemented on one device | Unapproved listings stay hidden from visitors; once approved, any ambassador can host them. |
| Milestone celebration on the stamp reveal | ✅ Implemented | Newly reached milestones appear in the reveal; respects reduced-motion settings. |
| Presentation demo build (`/demo/`) | ✅ Implemented | Same code with `VITE_DEMO_MODE=1`: pre-filled **sample** visitor, memories and business feedback (`src/demoMode.ts`), separate storage keys, its own install name and cache. |
| Feedback theme summary | ✅ Implemented | Groups comments into strengths and issues using transparent keyword rules (`feedbackThemes` in `src/demoMode.ts`). **Not AI.** Works in both builds once a listing has 3 or more responses. |
| Branded image fallback | ✅ Implemented | Any photo that fails to load is replaced with a dune illustration instead of a broken image. |
| Role switching (Visitor / Ambassador / Business / Admin) | 🟡 Simulated | The DEMO VIEW bar is intentional for demonstration. It grants no real permissions. |
| Businesses, products, youth roles | 🟡 Demo content | Six fictional businesses, all labelled "Demo". No real partners are claimed. |
| BEYOND Guide | 🟡 Rule-based | Curated bilingual answers. Not generative AI. |
| Server accounts, server-side redemption, shared database | 📐 Planned and designed | `supabase/schema.sql`: row-level security plus `issue_scan_token()` and `redeem_scan_token()` (2-minute, single-use, atomic, staff-only, audited). **Not applied to a live database and not tested.** |
| Camera QR scanning | 📐 Planned | Codes are typed for now. |
| Rewards from partners (discounts, physical gifts) | 📐 Future | Only with real, signed partners. None exist today. |

**Partnerships:** none are claimed. All businesses, ambassadors and youth roles in the app are illustrative.

## 5. Architecture

```mermaid
flowchart LR
  subgraph V[Visitor phone]
    P[BEYOND pass<br/>ID + 6-digit code<br/>rotates every 2 min]
    R[Enter stamp code]
    PP[(Passport + memories<br/>localStorage)]
  end
  subgraph A[Ambassador phone]
    C[Verify visitor<br/>checkVisitorCode]
    I[Issue stamp code<br/>issueStampCode]
  end
  P -- read aloud / shown --> C
  C -- valid --> I
  I -- 8-char code shown --> R
  R -- redeemStampCode --> PP
  PP --> T[Trails · milestones · postcard]
```

Production path: the same flow, with the key held by a server. `issue_scan_token` and `redeem_scan_token` in `supabase/schema.sql` replace the on-device HMAC, and redemption becomes single-use and audited.

## 6. Design system: "Liwa at dusk"

| Token | Colour | Used for |
|---|---|---|
| Liwa Night | `#273260` → `#1A2245` | Primary actions, passport cover, the visitor pass |
| Dune clay | `#A9512F` | Secondary accent, ambassadors, the "People tell." line |
| Saffron | `#D78E29` / `#E9A54A` | Highlights, milestones, the stamp-burst celebration |
| Sand paper | `#F5EFE6` | Backgrounds, with a soft dusk gradient |

- **Typography:** Fraunces (an editorial serif) for English headings, Noto Kufi Arabic for Arabic headings, DM Sans and Noto Sans Arabic for body text.
- **Status colours** sit outside the brand palette: green for success, red for errors.
- **Motion:** stamp press and burst, milestone pop, card lift, press feedback. All of it is disabled when the device asks for reduced motion.

## 7. Where to look in the code

| File | What it holds |
|---|---|
| `src/handshake.ts` | BEYOND ID, rotating visitor codes, stamp codes, and a plain-TypeScript SHA-256/HMAC (so it also works over local-network http). |
| `src/encounters.ts` | Ambassadors, encounter stories, trails, milestones. |
| `src/postcard.ts` | Canvas-drawn bilingual journey postcard. |
| `src/App.tsx` | The app. Search for `Encounters:` (logic), `page === "staff"` (ambassador desk) and `modal === "reveal"` (stamp animation). |
| `src/styles.css` | The visual system. The encounter layer is the final section. |
| `supabase/schema.sql` | Production data model and security design. |
| `public/sw.js`, `public/manifest.webmanifest` | Installable app with offline reload. |
| `src/imageFallback.ts` | Branded fallback for images that fail to load. |

## 8. Verification we actually ran

- `npm run typecheck` and `npm run build`: both pass.
- The SHA-256 implementation was compared against Node's `crypto` on 6 inputs, including Arabic text and inputs that span block boundaries.
- **Two-phone test:** two isolated headless browser sessions acting as separate phones, driven only through the UI:
  - a wrong visitor code is rejected
  - the correct code verifies
  - a stamp code is issued
  - a wrong stamp code is rejected
  - the correct code adds the stamp, with the right ambassador, to the visitor only (the ambassador's browser stays at 0 stamps)
  - the "First encounter" milestone appears
  - a memory with rating and photo is saved
  - the postcard renders
- **Full click-through crawl:** 206 button presses across every tab of all four roles, in English and in Arabic. No page errors, and no horizontal overflow at 390 px.
- **Flow test:**
  - a business submission is hidden until admin approval
  - an ambassador can then issue it
  - verified feedback reaches the business view
  - data survives a page reload
- Offline reload verified with the network disabled.
- **Not done:** testing on physical iOS or Android devices, a native-speaker review of the Arabic, an automated test suite in the repository, and applying the SQL to a database. External photos could not be loaded in our test environment (blocked network), so we verified the branded fallback rather than the photos themselves.

## 9. Known limits

- Everything is stored on each device. Clearing browser data clears the passport.
- Destination photos are hotlinked from Unsplash and official Abu Dhabi tourism and culture sites, with credits in the gallery. Images from commercial sites were removed. Before a public launch, every photo needs licensing or replacing.
- Ambassador stories are short editorial texts, not recorded testimony. In a live programme, real youth ambassadors would write or record them with consent and supervision.
