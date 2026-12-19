# BEYOND · بيوند

A bilingual (Arabic/English) passport web app for the Liwa Festival in Al Dhafra. Visitors earn stamps by meeting local youth ambassadors and businesses, and each visit is verified phone to phone, even offline. Businesses receive feedback from verified visitors, and young people build a record of their experience.

![BEYOND walkthrough](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/video/walkthrough-poster.jpg)

## Quick links

- Live demo, with sample data: https://yunabunny.github.io/Al-Dhafra-Beyond/demo/
- Fresh app, with an empty passport: https://yunabunny.github.io/Al-Dhafra-Beyond/
- 3-minute video walkthrough: https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough.mp4
- GitHub repository: https://github.com/yunabunny/Al-Dhafra-Beyond
- Guide for judges (JUDGES.md): https://github.com/yunabunny/Al-Dhafra-Beyond/blob/main/JUDGES.md

Both app links work in any phone or laptop browser, with no sign-up and no install. In the top bar, DEMO VIEW switches between Visitor, Ambassador, Business and Admin.

## Video walkthrough

https://yunabunny.github.io/Al-Dhafra-Beyond/video/beyond-walkthrough.mp4

The 3-minute video covers visitors, youth ambassadors, businesses and admins. It is a screen recording of the live demo. All data in it is sample data, and the characters (Sara, Hessa, Noura, Khalid and Fatima) are illustrative, not real people.

## The problem

Most Liwa Festival visitors stay at the festival grounds. They rarely meet the makers, families and young people of Al Dhafra, who are the ones that can explain what its places mean.

## The idea

Places show. People tell.

In BEYOND, a passport stamp proves that you met someone, not just that you stood somewhere. A stamp exists only when a real person, a youth ambassador or a local business, issues it to you in person. It carries their name and unlocks the story they told.

## Who it is for

### Visitors
- Browse local businesses by category, each with its own passport stamp and contact details.
- Discover destinations across Al Dhafra, with sourced guides and photo galleries.
- Ask BEYOND: a bilingual guide with prepared answers to common questions. It is rule-based, not AI.
- Collect stamps through a two-phone handshake with an ambassador.
- Keep private memories (rating, note, photo), follow themed trails and unlock milestones.
- Make a journey postcard of everyone they met, ready to share.
- Leave private feedback for a business, which only visitors with a stamp from it can do.

### Youth ambassadors
- The desk: verify a visitor's live code and issue a stamp code, even with no signal.
- A private Ambassador Passport with training stamps, a hosting log and milestones. It never stores visitor names or IDs.
- Story Studio: write their own story. Once an admin publishes it, visitors unlock it.
- Propose their own role. If no role fits, a young person can describe one, and an adult reviewer approves it or declines it with a note. Under-18s must confirm that a guardian knows.

### Local businesses
- Add a listing with an English and Arabic name, category, description and first product.
- Add optional contact details: phone, WhatsApp, email, Instagram, TikTok and website.
- Design their own passport stamp with their initial: template, shape, ink and wording, with no drawing needed.
- Read verified feedback, with scores, comments and a "Keep doing / Worth fixing" summary built from transparent keyword rules.

### Admins
- See which ambassador may issue which stamps.
- Approve youth role proposals, or decline them with a note.
- Publish ambassador stories before visitors see them.
- Approve new business listings. A business and its stamp stay hidden until approval.

## How a stamp works

1. The visitor taps "Show my BEYOND pass". It shows an ID and a 6-digit code that changes every 2 minutes.
2. The ambassador types both into their own phone and taps "Verify visitor". Old or wrong codes are rejected.
3. The ambassador chooses the encounter, and an 8-character stamp code appears. It is tied to that visitor, place, ambassador and day.
4. The visitor enters the code. The stamp lands, signed by the ambassador, and their story unlocks.

Everything runs on the two phones, with no server and no internet needed. The codes are made with HMAC-SHA256.

## Screenshots

Visitor: home
![Visitor home](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/01-home.png)

Visitor: live pass
![Visitor pass](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/02-visitor-pass.png)

Ambassador: verify and issue
![Ambassador desk](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/03-ambassador-desk.png)

Visitor: stamp received
![Stamp reveal](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/04-stamp-reveal.png)

Passport
![Passport](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/06-demo-passport.png)

Trails
![Trails](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/07-demo-trails.png)

Journey postcard
![Postcard](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/09-postcard.png)

Business: feedback summary
![Feedback summary](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/10-business-feedback-themes.png)

Arabic, right to left
![Arabic passport](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/11-arabic-passport.png)

Admin
![Admin](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/12-admin.png)

Ambassador Passport (private)
![Ambassador Passport](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/13-ambassador-passport.png)

Youth: propose your own role
![Propose a role](https://raw.githubusercontent.com/yunabunny/Al-Dhafra-Beyond/main/docs/screenshots/14-youth-propose-role.png)

## What makes it new

1. A stamp proves you met a person, not that you scanned a QR code on a wall.
2. The handshake works offline between two phones, and a stamp code is useless to anyone else.
3. Businesses only get feedback from visitors who were verified on site.
4. Young people are storytellers, not just staff, and they can invent their own roles.
5. There are two passports: visitors collect people, and young people collect experience.
6. Every screen, story and postcard is in both Arabic and English.

## Privacy

- No continuous location tracking, no facial recognition and no user-to-user messaging.
- Feedback is anonymous by default.
- Visitors' contact details are never collected. Only businesses choose to list their own.
- All data stays on the device. Nothing is uploaded.

## What is real and what is sample data

- Live: the app, the two-phone handshake, stamps, memories, the postcard, verified feedback, the Ambassador Passport, Story Studio, role proposals, business listings with contact details, admin approval, offline use, and Arabic/English.
- Live on one device only: there is no shared database yet, so each phone keeps its own data.
- Sample data: the businesses, ambassadors, stories, reviews and Sara's passport in the demo are written for the demo. No real vendors or partnerships are claimed.
- Rule-based, not AI: the Ask BEYOND guide and the feedback summary.
- Prototype security: the handshake key ships inside the app. A real launch would move it to a server.

## Built with

React, TypeScript and Vite, as an installable web app that works offline. Code checks: 37 unit tests, a two-phone browser test, and CI on every push. The app is deployed on GitHub Pages.
