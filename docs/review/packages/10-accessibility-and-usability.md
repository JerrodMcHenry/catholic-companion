# Human accessibility and usability testing

**Package for:** An accessibility specialist; screen-reader users (VoiceOver and TalkBack); older adults; low-vision users; beta testers per `docs/beta-testing-plan.md`.
**Priority:** High (P0-5 blocks public release). **Items:** 25 (High 2; Medium 23); 0 block a private beta. **Estimated time:** 15–30 hours (about 10–14 participant sessions of 45–60 minutes, plus a specialist's 6–10 hour review and analysis) (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Find barriers that automated checks cannot: real screen readers, real zoom, motor and cognitive load, and whether people can complete key tasks.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Tasks: `docs/beta-testing-plan.md` (T1–T10, the F3A addendum, and F3-1 to F3-10). Automated results so far: 0 axe violations in 124+80 views (Chrome emulation only).

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 12.1 | High | No / Yes | Whole site | Assistive-technology testing: VoiceOver (iPhone and Safari) and TalkBack (Android and Chrome), keyboard only, zoom to 200% | Can every task be completed? What blocks? |
| 12.4 | High | If the calendar is in the beta / Yes | `/liturgical-calendar` (DL1C), `/today` and the homepage Today card (DL2) | The month grid (arrow keys, announcements), the selects, the day details and disclosures, with VoiceOver, TalkBack, keyboard only and real 200% zoom | Can a screen-reader user find a date and hear its celebration? Is the grid's keyboard model clear? On Today and the homepage: is the day announced sensibly, and are the four parts easy to move between? The homepage Explore grid overflows at 200% text (F3) |
| 12.2 | Medium | No / No (recommended) | Home, Discover, Journey, Educational Paths | Guided usability tasks T1–T9 | Where do people get lost? |
| 12.3 | Medium | No / No (recommended) | `/`, `/explore`, `/start`, `/learn` | Beginner wayfinding (F1 findings F1-06 and F1-07, approved for F3) | Does the F3 design give one clear starting point? |
| 12.5 | Medium | No / No (recommended) | `/prayer` and its collections (DL3) | Reading prayer texts with a screen reader (the ℣ and ℟ markers are announced as "Leader" and "All"), page navigation chips, real zoom, keyboard use | Can someone pray from these pages comfortably with assistive technology? |
| 12.6 | Medium | No / No (recommended) | `/today` Saint of the day (DL4) | The Saint of the day section: labels for celebrations, optional memorials and saints for reflection; external links that open new tabs | Is the section clear and comfortable with a screen reader, keyboard and zoom? |
| 12.7 | Medium | No / No (recommended) | `/examination-of-conscience` and the Evening Examen on `/today` (DL5) | Long page with an in-page menu, PDF and web cards, the Act of Contrition | Is the page comfortable with a screen reader, keyboard and zoom? |
| 12.8 | Medium | No / No (recommended) | `/bible-study` and the Bible Study link on `/today` (DL6C) | This Sunday's reading choices (radios), Browse (selects, study buttons, focus moving to the opened study), the six-part study, external links | Can someone choose Sunday's readings, browse and open a study with a screen reader, keyboard only and real zoom? |
| 12.9 | Medium | No / No (recommended) | `/novenas-and-devotions` and the novena line on `/today` (DL7) | A long page with an in-page menu, a dates table inside a disclosure, cards and external links | Is the page easy to use with a screen reader, keyboard only and real zoom? |
| 12.10 | Medium | No / No (recommended) | `/spiritual-journeys` and the journey line on `/today` (DL8) | Seven `<details>` journeys that open by date or link, the "Now" card with obligations, keyboard use | Are the disclosures and the automatic opening clear with a screen reader? |
| 12.11 | Medium | No / No (recommended) | F3B refinements | The Today in-page menu (horizontal scroll on phones), the novena and devotion disclosures, the `/start` stage-map disclosure (anchor opening), the Start here card, the search support line | Are these clear with VoiceOver, TalkBack, a keyboard and real zoom? |
| 12.12 | Medium | No / No (recommended) | F3C refinements | Home (Today card actions, six pathways), Today (new order, closed guide disclosures, Today's Rosary), Discover (four sections), Faith & Life (two questions per category with "more questions" disclosures; support cards), the Rosary (steps with prayer disclosures; four collapsed sets; Watch and Listen links), the regional Ascension heading fix | Are these clear with VoiceOver, TalkBack, a keyboard and real zoom? Can an older adult find the daily tasks without help? |
| 12.13 | Medium | No / No (recommended) | `/learn/salvation-history` and its two era pages, the Learn card and the topic link (NE4A Batch A1) | Long narrative pages with an in-page menu of chips, boxed notes, a people list linking to sections, external Bible links, a dashed "in preparation" list of ten future eras, and previous/next navigation | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Is "in preparation" understood as not yet available? |
| 12.14 | Medium | No / No (recommended) | The two new era pages (NE4A Batch A2) and the two new links from Foundations unit 3 and the OCIA subject "Sacred Scripture" | Two long narrative pages (14 and 19 sections, five boxed notes with bold labels), the Era 2 "next" link now live, the overview listing four available eras and eight in preparation | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Is the length manageable with the chips menu? |
| 12.15 | Medium | No / No (recommended) | The two new era pages (NE4A Batch A3) | Two long narrative pages (16 and 21 sections, nine boxed notes with bold labels; Era 6 is the longest page so far, about 49,800 px at 390 px wide), the Era 4 "next" link now live, the overview listing six available eras and six in preparation | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Is Era 6's length manageable with the chips menu, or should it be split? |
| 12.16 | Medium | No / No (recommended) | The two new era pages (NE4A Batch A4) | Two long narrative pages (17 and 14 sections, 20 boxed notes with bold labels; Era 7 about 50,800 px and Era 8 about 50,500 px at 390 px wide, both slightly longer than Era 6), the Era 6 "next" link now live, the overview listing eight available eras and four in preparation | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Are Eras 6–8 manageable with the chips menu, or should they be shortened or split? |
| 12.17 | Medium | No / No (recommended) | The two new era pages (NE4A Batch A5) | Two long narrative pages (17 and 19 sections, 24 boxed notes with bold labels; Era 9 about 57,300 px and Era 10 about 59,500 px at 390 px wide, the longest so far), the Era 8 "next" link now live, the overview listing ten available eras and two in preparation, the covenant thread's last stop linked to Era 10 | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Are Eras 9–10 manageable with the chips menu (17 and 19 chips; corrected 2026-12-13 from 18 and 20, which counted the back link, see `docs/evidence/ne4a-batch-a5.md`), or should they be shortened or split? |
| 12.18 | Medium | No / No (recommended) | The two new era pages and the completed course (NE4A Batch A6) | Two narrative pages (18 and 16 sections, 14 boxed notes; Era 11 about 64,600 px at 390 px wide, now the longest, and Era 12 about 38,900 px), Era 10's "next" link now live, Era 12's "Overview ›" card, the overview listing all twelve eras with no "in preparation" state; the twelve-era inventory and presentation findings in `docs/evidence/ne4a-batch-a6.md` §10 and §14 | Are the long pages comfortable with VoiceOver, TalkBack, a keyboard and real zoom? Is the course, at 20,000–65,000 px per era, manageable, and which of the A7 findings should be acted on? |
| 12.19 | Medium | No / No (recommended) | The reading experience of all twelve era pages (NE4A A7 Step 1) | A numbered contents list in a closed disclosure (phones and narrow windows) or a sticky contents column (wide windows, chosen by a container query so enlarged text falls back to the disclosure); "Section N of M" above each section and "Next / Contents" links after it; the sources in a closed disclosure that opens for a direct link (`OpenOnHash`); boxed notes unchanged and open | With VoiceOver, TalkBack, NVDA, a keyboard, real zoom and Dynamic Type: are the disclosures, the position lines and the contents column clear? Is the closed sources panel discoverable? Do Safari and Firefox open a disclosure for a direct link and in find-in-page? Accepted for now (owner, 2026-12-13), to evaluate: with JavaScript off a direct link to the sources shows the closed panel, not the list; a second "Contents" click after closing the contents leaves them closed |
| 12.20 | Medium | No / No (recommended) | Sacred Scripture: the overview, 73 book pages and How We Got the Bible (NE4B–NE4C) | A "Jump to" list of the nine groups; books numbered 1–73 with deuterocanonical marks; each book's glance list, six sections, places to begin with USCCB links, and previous / next; an "On this page" list on How We Got the Bible | With a screen reader, keyboard, real zoom and Dynamic Type: is the long overview easy to navigate? Are the glance list and the deuterocanonical note read sensibly? |
| 12.21 | Medium | No / No (recommended) | Church History and Beliefs Through History: two overviews, 12 period pages and 9 belief pages (NE4D–NE4E) | A chip row (periods, continuity, difficult chapters, other traditions); "On this page" lists; kind labels on sections and dated items; people, primary sources and go-deeper lists with Watch and listen; previous / next | With a screen reader, keyboard, real zoom and Dynamic Type: are the long period pages easy to navigate? Are the kind labels announced sensibly? |
| 12.22 | Medium | No / No (recommended) | Recording labels and the connections between features (NE5–NE6) | Every recording now shows its review label and, where clear, its depth; new link lists on Advanced Studies subject and lesson pages ("New to this subject? Begin with", "Where this lesson fits in Learn"), Salvation History eras 11–12, How We Got the Bible, six tradition pages and Defend's Scripture section | With a screen reader: is the label line read sensibly after each title? Are the new link lists easy to find? |
| 12.23 | Medium | No / No (recommended) | Spiritual Warfare (Phases 1–8B): the hub's "Ways in" and group sections; the "From vice to virtue" tabs on /topic/capital-sins with the "Back to the seven sins" link; the art credit links (44 px tap area, Phase 8B) (`content/topics/spiritual-warfare.ts`) | Tabs (arrow keys, Home and End), focus moving back to the selected tab, long panels on phones | Can a screen-reader and a switch user choose a sin, read its panel and return? |
| 12.24 | Medium | No / No (recommended) | The Holy Mass (Phase 2, 2026-12-19): the nine-destination navigation (the header from 1024px; the tab bar of two rows of five, one row of nine, or in the page with enlarged text); /mass, its six ways in and the guided Order (a tab list of six groups, `<details>` for each moment, and links such as /mass#mass-gloria that open a group and move focus to the moment) | Tabs, disclosure, focus after following a link, long panels on phones, the Warfare label read as "Spiritual Warfare" | Can a screen-reader, keyboard and switch user reach Mass from the navigation, choose a group, open a moment and return? Phase 4 (2026-12-19): the "Go to a moment" index (a native `<details>` with a `<nav aria-label="Moments of the Mass">` of 41 numbered links by section) opens the group and moves focus to the moment; `npm run check:browser` now checks the keyboard, focus, history, reload and no-JavaScript paths on every build, automatically, without a screen reader. Does the index announce sensibly, and is focus after a link clear? |
| 12.25 | Medium | No / No (recommended) | The Holy Mass Phase 3 (2026-12-19): the "At this moment" strip on the 41 part pages (an `<h2>`, a definition list and a link into the guided Order), the compact rows on /mass and /topic/first-time-at-mass, the single-row printable guides with their bookmark, "Why it matters" beside "More about …" on each moment (`content/topics/mass.ts`) | Headings, list semantics, link names, the Spanish title's language, focus and tap targets on phones and at 200% text | Is the strip announced sensibly, and are the compact rows and guides clear with a screen reader and a keyboard? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

WCAG 2.2 AA.

## Known limitations

No human testing has been done.

**How to record your review** (the full process is in `docs/review/feedback-process.md`; a reply by email or in a document is fine, and the owner transfers it):

1. **You:** name, qualification relevant to this package, and any limits on what you can judge.
2. **What you reviewed:** the package, the item IDs you covered (and any you did not), the content version (the commit or date the owner gave you), and the date of your review.
3. **Item by item:**

| Item ID | Decision (Approved / Approved with corrections / Not approved / Needs discussion / Outside my competence) | Finding (quote the passage) | Required correction (exact replacement text where possible) | Recommended improvement (optional) | Needs another specialist? Which? | Re-review needed after correction? |
|---|---|---|---|---|---|---|
| | | | | | | |

4. **Limits of your approval:** anything your approval does not cover.

"Approved with corrections" means the item may be used once the corrections are made exactly as written. Your review covers only the items and version you name; it is not an approval of the whole application.

## If these items stay unresolved

P0-5 stays open until blocking issues found by people are fixed.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
