# NE1: Navigation and Information Architecture (2026-12-11)

**Status:** implemented locally, awaiting the owner's approval. Nothing is staged, committed, pushed or deployed. The planning
baseline is `docs/next-evolution-audit.md` (Phase 1, approved).

These are automated, scripted measurements by Claude on the production build. They are not usability testing with real
people, and they are not qualified accessibility, theological or pastoral review.

> **Status, 2026-12-12:** the seven-destination navigation is the owner's approved direction. Section 7 records the
> final NE1 work: reflow at enlarged text, the crisis notice on `/live`, and the final verification. It awaits the
> owner's personal review.
>
> **Correction, 2026-12-12 (owner).** After using NE1, the owner restored **Today** and **Spiritual Warfare** as primary
> destinations. The navigation is now **Home · Today · Learn · Defend · Pray · Live · Warfare**. The owner's standing rule:
> no navigation destination or feature is removed, consolidated or diminished without their explicit approval. Section 6
> records the correction and supersedes anything below that describes Today inside Pray, or Spiritual Warfare inside
> Live, as a five-tab bar.

## 1. What changed

**Navigation.** Five destinations, in the same order on desktop (header) and mobile (bottom bar): **Home · Learn ·
Defend · Pray · Live**. Search and Saved stay in the header at every width. The Today, Discover, Life and Warfare tabs
are retired. The yellow Warfare accent stays on the Spiritual Warfare page itself.

**Active state.** One shared map, `content/navigation.ts`, sets the highlighted tab for every route and topic category
(`components/nav.tsx`, `app/layout.tsx`). The same map sets the back link on every category page, so the two cannot
disagree. A topic is highlighted under its own category's destination, which is also where its back link leads. A
content check fails the build if any category has no destination.

**Landing pages** (existing routes only; no new routes):
| Destination | Route | Now contains |
|---|---|---|
| Home | `/` | Hero and search (unchanged). Your Journey: Journey to Catholicism & OCIA (featured), then Learn, Defend (with the six most-asked objections and "All 41 objections"), Pray, and Live (the eight Faith Through Every Season groups). Daily Catholic Companion card. **Life's Greatest Questions, visible** as eight compact questions; each answer still opens on request. Find a Parish. The separate "Understand & Defend" section became the Defend card's links |
| Learn | `/learn` | Start Here (New here?, Journey to Catholicism & OCIA with the OCIA companion and Becoming Catholic, Catholic Foundations); Understand the Catholic Faith (beliefs, Bible & Tradition, **the Mass & the Sacraments**, Mary, Saints & Martyrs, history); Questions & Objections (a pointer to Defend); Go Deeper (Advanced Studies, Bible Study, Resources); how the paths work |
| `/explore` | alias | Renders the Learn page. Keeps `#start`, `#understand`, `#questions` and `#deeper`. Marked as Learn; `noindex, follow`. No hosting redirect |
| Defend | `/apologetics` | A page menu. **All 41 objections visible** under their six group headings (previously 6 closed groups). Questions people often ask. Biblical foundations, Historical foundations, Faith and reason (existing topics, grouped). Other Christian traditions and religions (the 8 top-level tradition pages, split Christian / other; denominations stay on their parent page). More answers to objections. Apologetics resources (three Advanced Studies subjects, Trusted Resources). `#questions`, `#arguments` and `#traditions` are kept |
| Pray | `/prayer` | A page menu. **The Daily Catholic Companion card first** (today's celebration, readings, morning prayer, today's Rosary, "Open the Daily Catholic Companion" → `/today`). Then Begin here, Through the day, Prayers of the Church (essential prayers, Rosary, Divine Mercy, Marian, Stations, Liturgy of the Hours), Scripture and sacraments, **Novenas and devotions with all 8 novenas linked**, Examination of Conscience and Confession, the Church's year (journeys, Bible study, Today, calendar, the Church Year), every season of life (prayers, Spiritual Protection, Faith Through Every Season, Spiritual Warfare), and Understand prayer. The old heading anchors (`#g-learning-to-pray` … `#g-examination`) are kept |
| Live | `/live` | A page menu. Faith Through Every Season of Life (featured, the 8 groups → `/life`); Grow in Holiness (moral life, holiness, **Spiritual Warfare**, a life of prayer); Mass, Confession and your parish (Find a Parish, parish life); Everyday Catholic life (family, work and vocation, life as a Catholic, new and returning Catholics). `#essentials` and `#grow` are kept |

**Faith & Life and Live the Faith.** There is now one destination, Live. `/life` keeps its content, crisis notice and
search box unchanged, gains a back link to Live the Faith, and its title matches its heading ("Faith Through Every
Season of Life"). Topic back links read "Every Season of Life" instead of "Faith & Life".

**Smaller changes:**
- Back links and labels: Journey to Catholicism and Resources → "Learn the Faith". Prayer collections → "Pray". Debate topics and tradition pages → "Defend the Faith". Spiritual Warfare → "Live the Faith" (new back link). Category pages → their destination.
- The 404 page and the empty Saved page link "Learn the Faith" instead of "Discover the Faith".
- Today's links to `/prayer` and `/live` have updated wording.
- Search: "Pray" (the hub), a new "Defend the Faith" entry, a new "Live the Faith" entry, a new **"OCIA Companion"** entry (`/start#ocia`), and "Discover the Faith" as an alias of Learn. Section entries point at the new destinations.

**Not changed:** teaching content, topics, prayers, recordings and their review labels, held recordings, crisis
handling, footer notices, colours, typography and icons. Every icon reuses an existing glyph.

## 2. Content mapping (before → after)

| Before | Where it was | After |
|---|---|---|
| Discover (`/explore`) | tab | Learn (`/learn`); `/explore` is an alias |
| Journey to Catholicism & OCIA (`/start`) | Discover | Learn: first card; Home: featured |
| Foundations, Advanced Studies, Bible Study, Resources | Discover / Learn | Learn (Bible Study also in Pray) |
| Belief, Church, Bible, history, Mary & saints categories | Discover | Learn |
| Mass, sacraments and becoming-Catholic categories | Live the Faith (marked **Today**) | Learn; the practical Mass and Confession guides are also in Live |
| Common Questions & Objections (`/apologetics`), tradition pages | Discover | Defend |
| Faith & reason, objections | Discover | Defend |
| Prayer Companion (`/prayer`) and its collections | no tab (Live the Faith, Today) | Pray |
| Today (`/today`) | tab | Pray (card first on Pray; card on Home) |
| Novenas, journeys, examination, calendar | no tab | Pray |
| Prayer and Church-year categories | Live the Faith (marked Today) | Pray |
| Faith & Life (`/life`) | tab | Live (first section) |
| Live the Faith (`/live`) | no tab (marked Today) | Live (the destination's landing page) |
| Morality, Catholic life, Faith & Life categories | Live the Faith / Life | Live |
| Spiritual Warfare (`/category/spiritual-warfare`) | tab | Live (and linked from Pray), whole and unchanged |
| Find a Parish | Home, Live the Faith (marked Today) | Home, Live |

## 3. Verification

**Build and checks (all on the final build):**
- `npm run build`: passed. 544 routes before and after, with the identical list of 544 HTML files.
- `npm run check`: all 14 suites passed, including the new `check:navigation` (9,684/9,684).
- `npm test`: 106/106.
- `npm run export:verify`: "Export verified" (14,091 internal links in 544 pages).
- `npm run lint` and `npm run typecheck`: clean.

**New check, `scripts/checks/navigation.mjs`** (`npm run check:navigation`, added to `npm run check`):
- Every built page has the five destinations in order in both navigations, and no retired tab label.
- Every page highlights exactly the expected destination; Search, Saved, Privacy and 404 highlight none.
- 33 representative pages are checked against the expected tab, stated independently of the map.
- Every pre-NE1 route and section anchor still exists, including `/explore` and its anchors.
- `/explore` carries `noindex`.
- Every category page's back link leads to its destination.
- A deliberate mutation (expecting Today under Live, and the old back-link label) made it fail with 3 errors, so the check
  is not vacuous.

**Checks updated because the approved structure changed (none removed, none loosened):**
| Check | Was | Now |
|---|---|---|
| `today.mjs` navigation | Tabs `home, today, discover, life, warfare`; "Today replaces Live the Faith" | Tabs `home, learn, defend, pray, live`; Today and the calendar are marked under Pray; Pray renders the Daily Catholic Companion card and links `/today` (new assertions) |
| `learning.mjs` Discover block | `/explore` section order, three starting points, links | The same assertions on `/learn`, more required links (OCIA companion, the sacraments, the Mass, becoming Catholic, Defend), and `/explore` renders Learn with its four anchors |
| `learning.mjs` search | "OCIA companion" → `/start` first | → `/start#ocia` first (the companion itself), plus "Learn the Faith" and "Discover the Faith" → `/learn` |
| `bible-study.mjs` | Discover's source links the hub | Learn's source links it, and Pray's does too (new) |

The "no new navigation tab" checks for Bible Study, devotions and journeys still hold. The route map lives in
`content/navigation.ts`, not in the navigation component.

**Accessibility (automated, axe-core 4 in headless Chrome):**
- Rules: WCAG 2.0/2.1/2.2 A and AA, plus best practice.
- Pages: Home, `/explore`, Learn, Defend, Pray, Today, Live, `/life` and Spiritual Warfare.
- Viewports: phone (390 px) light, desktop (1280 px) light, and phone dark.
- Result: **0 violations before and after.**

| Fit test | Before | After |
|---|---|---|
| Header at 1024 px | one row (65 px) | one row (65 px) |
| Header at 1024 px with root text doubled | links on 2 rows | one row |
| Bottom bar at 320 px with root text doubled | the "Discover" label overflowed its cell | every label fits; the decorative 3rem highlight pill exceeds its cell by about 2 px |

Not tested: human screen-reader, keyboard-only and switch use (release blocker P0-5 is unchanged).

**Page length** (phone 390 × 844 and desktop 1280 × 800, in screens; closed disclosures in the main content):
| Page | Phone | Desktop | Disclosures |
|---|---|---|---|
| Home | 6.2 → 6.4 | 4.1 → 4.2 | 1 → 0 |
| Learn (`/learn`) | 2.6 → 6.7 | 1.9 → 4.3 | 0 → 0 |
| `/explore` | 6.0 → 6.7 | 3.6 → 4.3 | 0 → 0 |
| Defend (`/apologetics`) | 5.3 → **12.7** | 4.4 → 9.9 | **7 → 0** |
| Pray (`/prayer`) | 5.0 → 7.7 | 3.6 → 5.3 | 0 → 0 |
| Live (`/live`) | 5.9 → 7.0 | 3.4 → 3.9 | 0 → 0 |
| Today, `/life`, Spiritual Warfare | unchanged (±0.1) | unchanged | unchanged |

Defend is long because every objection is now visible, as the brief asks. Its page menu reaches each part in one tap.

**Reachability** (a crawl of the built HTML from Home, through the main content and the tabs):
- The same 248 topics are reached as before, at the same depths: 30 in 1 click, 145 in 2, 73 in 3.
- Every category with a page is now within 2 clicks (two were at 3).
- The 15 prayer pages are within 2 clicks (4 in 1).
- The only page no longer linked is `/explore`, deliberately; it is still served.

## 4. Representative tasks (phone, scripted)

Each route below is my judgement of the likely path from the most fitting tab. The script followed it on both builds and
checked that every link exists. "Clicks" includes the tab. "Screens" is how far down each page the link sits. This
measures structure, not real users.

| Task | Before | After |
|---|---|---|
| Find the Rosary | Today → "Pray the Rosary": 2 clicks, 5.5 screens | Pray → "Today's Rosary": 2 clicks, 0.9 screens |
| Find a prayer for the morning | Today → "More morning prayers": 2, 2.8 screens | Pray → "Morning prayer": 2, 0.8 screens |
| Find today's Mass readings | Today → Scripture: 2, 0.4 screens | Pray → "Today's Mass readings": 2, 0.7 screens. Also Home's card, unchanged |
| Find OCIA learning material | Discover → Journey → "I'm currently in OCIA": 3, 1.5 screens | Learn → "OCIA companion": 2, 0.9 screens. Search now finds it first |
| Learn why Catholics believe in the Real Presence | Discover → "The Eucharist": 2, 3.4 screens | Defend → "The Eucharist is only a symbol": 2, 3.0 screens. Also Learn → The Mass & the Sacraments |
| Respond to a Protestant objection ("Scripture alone") | Discover → Common Questions → open a group → objection: 3 clicks + 1 disclosure, 5.1 screens | Defend → objection: 2 clicks, 0 disclosures, 0.8 screens |
| Find guidance after losing a loved one | Life → "I've lost someone I love": 2, 1.9 screens | **Live → "Death, Grief & Eternal Life" → "I've lost someone I love": 3, 2.9 screens** (from Home: 2 clicks, as before) |
| Prepare for Confession | Today → Examination of Conscience: 2, 7.3 screens | Pray → Examination of Conscience: 2, 4.2 screens (or 1 tap on the "Confession" menu chip). Also Live → How to Go to Confession |
| Find spiritual warfare guidance | Warfare tab: 1 | **Live → Spiritual Warfare: 2 clicks, 2.1 screens** (or 1 tap on the "Spiritual warfare" menu chip); also from Pray |
| Begin advanced Catholic studies | Discover → Advanced Studies: 2, 4.3 screens | Learn → Advanced Studies: 2, 4.3 screens. Also Home → Learn card chip: 1 |
| Find a local parish | Home: 1, 4.9 screens | Home: 1, 5.1 screens. Also Live |

**Label clarity** (my assessment, not user testing):
- "Pray", "Defend", "Learn" and "Live" each name the action a reader has in mind.
- "Life"/"Live the Faith" and the misleading "Today" highlight on Mass, OCIA and prayer pages are gone.
- "Defend" may read as combative to some newcomers. The page itself is titled "Defend the Faith", with an explanatory first
  paragraph and the established, respectful answers.

**Regressions:** grief guidance (+1 click from the tab) and Spiritual Warfare (+1 click). Both are inherent in retiring
those tabs, which the owner approved.

## 5. Limitations and decisions for the owner

- **The crisis notice and the Live tab.** Before, the "Life" tab opened `/life`, which shows the brief crisis line at the
  top. The Live tab now opens `/live`, which does not, and `/life` is one tap further. I did not add the notice to
  `/live`, because which pages show it is under clinical and safeguarding review (P0-8, register 7.12–7.14). Please decide
  whether `/live` should carry the brief notice; it is a one-line change.
- `/explore` relies on `noindex, follow` rather than a canonical link, because no `metadataBase` is configured.
- The scripted task routes are my judgement, not observed behaviour. Human usability testing with the personas from the
  Phase 1 audit is still needed (see `docs/beta-testing-plan.md`).
- Screenshots (before and after, phone and desktop, dark scheme as the headless browser reported it) are in the session
  scratchpad, not the repository. Full-page captures show the fixed tab bar part-way down the image; that is an artefact
  of capturing, not of the page.
- Release blockers and review items are unchanged. No content was described as reviewed.

## 6. Correction: Today and Spiritual Warfare restored (2026-12-12)

**What changed**
- **Navigation:** seven destinations, in this order: Home, Today, Learn, Defend, Pray, Live, Spiritual Warfare (shown as
  "Warfare" in the tab bar, read out in full).
  - Today keeps its sun icon. Spiritual Warfare keeps its shield and gold styling, as before NE1.
  - `content/navigation.ts` gains the `today` and `warfare` destinations.
  - `/today` and `/liturgical-calendar` highlight Today. The spiritual warfare category and its ten topics highlight
    Warfare.
- **Today (`/today`):** unchanged; NE1 had not altered it. Compared with the pre-NE1 build: the same 115 text blocks,
  42 links and 15 anchors. Only two link labels differ, both updated in NE1: "The Prayer Companion" now reads "Pray",
  and the Live the Faith link describes the new Live page.
- **Spiritual Warfare (`/category/spiritual-warfare`):** identical to the pre-NE1 build: 25 text blocks, 14 links and
  9 anchors. The back link to Live that NE1 added is removed, because the page is a destination again.
- **Pray (`/prayer`):** no longer opens with the Daily Catholic Companion card. Before NE1 it never carried the card.
  - A line under the title links Today, and the Church's-year section keeps its Today card.
  - Its menu begins with "Begin".
  - Descriptions of Pray across the app no longer promise "today's prayer".
- **Home:** keeps the Daily Catholic Companion card. The pre-NE1 anchors `/#defend` and `/#seasons` exist again (on the
  Defend card and the Live card). The Live card links `/life` directly ("What's on your heart?"), as the pre-NE1 Faith
  Through Every Season of Life section did.
- **Defend:** the pre-NE1 anchor `/apologetics#christians-title` exists again. It is the only pre-NE1 anchor that a full
  comparison found missing.
- **Live:** keeps its link to Spiritual Warfare (`/live#warfare`) and everything else from NE1.

**Mobile layout for seven tabs**
- The tab bar is one row of seven while every label fits. Below that it becomes two rows (four, then three); no tab is
  hidden, scrolled away, truncated or shrunk.
- The switch is a container query at 22.25rem, which follows the text size. The widest label, "Warfare" in semibold, is
  2.9rem; with its padding, seven of them need 22.25rem.
- Measured on the production build (Chrome, mobile emulation; root text enlarged by script):

| Width | Standard text | 125% | 150% | 200% |
|---|---|---|---|---|
| 320px | 2 rows | 2 rows | 2 rows | 2 rows |
| 360px | 1 row | 2 rows | 2 rows | 2 rows |
| 375 / 390 / 414px | 1 row | 2 rows | 2 rows | 2 rows |
| 768px | 1 row | 1 row | 1 row | 1 row |

- In every case no label overflows its cell, no pill exceeds its cell, and the last footer line stays above the bar.
- The bar is about 65px tall in one row, and 129px (standard text) to 257px (200% text) in two rows.
- The footer's bottom padding was raised from 7rem to 9rem plus the safe area, so two rows never cover it.

**Desktop header**
- With seven text links ("Spiritual Warfare" in full), the header is one line from 1024px at standard text. This needed
  link padding of 0.625rem below 1280px (was 0.75rem); from 1280px it is unchanged.
- At 150% text it is still one line. At 200% the links wrap to two lines, the same as before NE1.

**Checks**
- `check:navigation` now expects the seven destinations, in order, in both navigations on every page. It checks:
  - which tab is highlighted, for Today, the calendar, Spiritual Warfare and its topics;
  - the restored anchors (`/#defend`, `/#seasons`, `/apologetics#christians-title`);
  - that the Spiritual Warfare page has no back link.
- A mutation test removing either restored tab from the expectations produced 1,084 failures.
- `check:today` expects Today as a destination again, its pages highlighted under it, and Pray linking `/today` without
  repeating its card.
- No check was removed or loosened.

**Results** (after the final build)
- `npm run build`: passed.
- `npm run check`: all 14 suites passed (navigation 11,861/11,861).
- `npm test`: 106/106.
- `npm run export:verify`: passed.
- Lint and typecheck: clean.
- axe-core: 0 violations on 10 pages at 390px, 320px, desktop and dark mode. The pages were Home, Today, Learn, Defend,
  Pray, Live, Spiritual Warfare, Faith Through Every Season of Life, the calendar, and a warfare topic.
- All 544 pre-NE1 pages exist, and no pre-NE1 anchor is missing.

**Tasks affected**
- Today's readings: Today tab (1 tap), the same page and position as before NE1.
- Spiritual warfare: Warfare tab (1 tap), as before NE1. The two regressions reported in Section 4 for these paths are
  resolved; for warfare it was +1 click.
- Grief is still 3 taps through the Live tab, or 2 from Home's Live card (the "What's on your heart?" link).
- The other tasks were not re-run. Their routes are unchanged, except that Pray's prayer collections now start higher on
  the page because the card is gone.

**Limitations found**
- With root text at 200% in a 390px phone, some pages are wider than the screen. The browser then zooms out, and the
  bar sits partly below the visible area.
- This predates NE1: on the pre-NE1 build at the same setting, Home, Today, Live, Life, Start and Discover all exceeded
  390px.
- The causes are wide cards and long words at extreme text sizes, not the navigation.
- After NE1, Learn (now cards like Discover's) and Pray also exceed it.
- This should be fixed as its own item with the owner's approval. It was not changed here.
- Two rows of tabs take 15% (standard text, 320px) to about 30% (200% text) of a phone screen. That is the cost of
  showing all seven destinations without hiding any.
- These are scripted measurements, not testing with real users or assistive technology.

## 7. Final NE1: reflow at enlarged text, the crisis notice on Live, and final verification (2026-12-12)

The owner approved the seven-destination navigation and asked for two remaining issues to be fixed before NE1 closes.
These are automated, scripted measurements by Claude, not testing with real people or assistive technology, and not
clinical, safeguarding, theological or accessibility review.

### 7.1 Crisis notice on Live
- `/live` shows the existing brief crisis notice (`<CrisisNotice variant="brief" />`), with its existing wording, under
  the page's menu and before Faith Through Every Season of Life. That matches its place on `/life`, which the Life tab
  opened before NE1.
- Nothing about the notice changed. Its wording and placement stay under the outstanding clinical and safeguarding
  review (P0-8; release-readiness 7.12–7.14).
- `check:navigation` now asserts the notice and its 988 link on both `/live` and `/life`.
- The pages with a crisis notice went from 12 before NE1 to 13 (`/live` added); none was lost.

### 7.2 Horizontal overflow: causes found and fixes
How the overflow was found:
- Every built page (542) was loaded in headless Chrome at each setting.
- Any element extending past the screen, or past its own box, was reported, along with the element responsible.
- Enlarged text was simulated by raising the root text size, which every rem-based size follows. Browser zoom on a
  1280px window was simulated by its effective width: 640px is 200% zoom, about 427px is 300%, and 320px is 400% zoom
  (the WCAG reflow width).

Baseline:
- **Before NE1:** 1,064 page views were wider than the screen. That was all 542 pages at 320px and at 390px with 200%
  text, 23 at 768px with 200%, 3 at 1024px with 200%, and 4 pages (Today, the calendar, Bible Study, Start) at 320px
  with standard text.
- **Before this work:** the first crawl found 1,055 across three settings.

The causes, and what was done:
1. **Long words in flex and grid items.**
   - A word cannot break, so at 200% text "Catholicism" or "Transubstantiation" was wider than a phone screen. It
     pushed its card, and then the page, wider.
   - Fix: `overflow-wrap: anywhere` on the body (`app/globals.css`). A word breaks only when it cannot fit a line on its
     own, so text at ordinary sizes is unchanged.
   - The two uses of `break-words` are now `wrap-anywhere`. `break-words` still counts the longest word in a box's
     minimum width, which is what widened the cards.
2. **The tab bar.**
   - At 320px with enlarged text, even two rows of tabs could not fit.
   - Fix: the third, in-page state (see `docs/navigation-architecture.md`). It is chosen by container queries in rem, so
     it follows the text size.
3. **Rows that could not wrap.**
   - The Back and Save row on topic, tradition and lesson pages now wraps.
   - The calendar's header and its month controls now wrap.
   - The compact Save button beside a card moves below the card when the row is narrower than about 15.5rem
     (`components/save-row.ts`). That only happens with greatly enlarged text on a narrow screen. The button also gains
     a 44px minimum height for that case.
4. **Multi-column layouts chosen by screen width, not by room.**
   - Card grids on Home, Learn, Start and Faith Through Every Season of Life, the PDF guide card, and the calendar's
     two-column desktop layout used to keep their columns at 768px or 1024px whatever the text size. At 200% text the
     columns became too narrow for their content.
   - They now use container queries in rem. The thresholds equal the old breakpoints at the standard text size (for
     example, 45rem is exactly the list's width at 768px), so standard-text layouts are unchanged. With enlarged text
     the columns stack.
5. **Fixed-width controls.**
   - The calendar's month and year selects may now be narrower than their longest option.
   - So may the Bible Study's season and cycle selects.
6. **Decorative icons.** In the Daily Catholic Companion card's rows, the decorative icon tile steps aside when a row is
   too narrow for it and its words (a container query on the row). The title, detail and arrow stay.
7. **The calendar's day grid.**
   - It is a two-dimensional layout, which WCAG's reflow rule exempts. When seven columns cannot fit at the current text
     size, it scrolls sideways inside its own box; day numbers never break.
   - At the standard text size it fits at 320px without scrolling.

No text was made smaller, no content was clipped, and no navigation destination is hidden. Colours, fonts, text sizes
and the standard-text layouts are unchanged.

### 7.3 Results on the final build
- **Overflow, all 542 pages × 18 settings (9,756 page views):**
  - Phone widths 320, 360, 390 and 414px with text from 100% to 200%.
  - Zoom equivalents: 427px (300%) and 640px (200%).
  - 768px and 1024px with standard and 200% text.
  - 1280px in dark mode with standard and 200% text.
  - Result: no page wider than the screen. No element runs out of its own box, apart from item 2 in 7.5.
- **Tab bar, 60 combinations (5 widths × 4 text sizes × 3 pages, mobile emulation):**
  - The page keeps the screen's width, so the bar no longer slips partly below the screen.
  - All seven destinations are visible and every label fits.
  - The footer's last line is always above a fixed bar.
  - States:
    - One row at the standard text size from 360px. The bar is 7–9% of the screen.
    - Two rows at 320px, or with text at 125–150%. The bar is 16–28% of the screen.
    - In the page with text at 200% below 414px.
- **Keyboard focus:** about 800 real Tab presses across 9 pages and settings. No focused element ended up under the
  fixed bar.
- **axe-core:** 0 violations on 105 page and setting combinations. Fifteen pages (Home, Today, Learn, Defend, Pray,
  Live, Spiritual Warfare, Life, Start, the calendar, Bible Study, the Mass category, a topic, Novenas, Advanced Studies)
  at:
  - 390px and 320px;
  - 320px with 200% text;
  - dark mode with 150% text;
  - desktop and desktop dark;
  - 1024px with 200% text.
- **A build-cache fault found and fixed:** one edit to `app/globals.css` (the scroll padding) was missed by the
  bundler's cache, and the stale stylesheet was served. I cleared `.next` (a disposable, git-ignored build cache) and
  re-ran every measurement above on the clean build.
- **A second bug found and fixed:** two class-name strings were first exported from a client module (`save-button.tsx`)
  and rendered as an error message in server components. I moved them to `components/save-row.ts`. `check:navigation`
  now fails if any built page contains such a message.

### 7.4 Pre-NE1 features, content, routes, anchors, resources and bookmarks
Pre-NE1 build compared with the final build:

| Item | Before NE1 | Final | Missing |
|---|---|---|---|
| Routes (pages) | 544 | 544 | none |
| Section anchors (`id`s in page content) | 5,551 | 5,595 | none |
| External links: resources, recordings, Scripture, Catechism, helplines | 2,248 | 2,248 | none |
| Save controls (bookmarks), and the pages they are on | 3,103 on 492 | 3,103 on 492 | none |
| Pages with a crisis notice | 12 | 13 (+ `/live`) | none |
| Search entries | 2,406 | 2,409 | none (see below) |
| Internal link targets | 968 | 985 | `/explore` only (see below) |

- `/explore` still exists, renders Learn and keeps its anchors. It is no longer linked from other pages, by design: it is
  the compatibility alias.
- Its search entry now points to Learn, with "Discover" as an alias. A search for "Discover" still finds it.
- Bookmarks are stored on the device by item ID. No topic, resource or recording ID changed, so existing bookmarks still
  open.

### 7.5 Remaining limitations
1. With greatly enlarged text on a narrow phone, a fixed bar of two rows takes 16–28% of the screen. That is the cost of
   showing all seven destinations without hiding any. Beyond that, the navigation is drawn in the page instead.
2. On Today, at 320px with 200% text, the "Checked automatically" badge in the day's calendar details runs 2px past its
   parent, still inside its panel. Three nested padded panels leave a column about 124px wide there. Changing Today's
   nested panels would be a redesign, so it was left.
3. At extreme text sizes, long words now break across lines rather than widening the page. That is readable but not
   elegant. The calendar's day grid scrolls sideways within its box instead.
4. Enlarged text was simulated through the root text size, and zoom by width. Real devices' text-size settings (iOS
   Dynamic Type, Android font scaling) and real screen readers have not been tested. That is still needed, with real
   users.
5. The browser crawl is a scratch method recorded here. The repository's `check:navigation` asserts the structural rules
   it relies on (`overflow-wrap: anywhere`, no `break-words`, the scroll padding, the bar's three states, and the bar and
   spacer on every page), not the rendered layout itself.
6. All release blockers are unchanged, including the clinical and safeguarding review of crisis guidance.
