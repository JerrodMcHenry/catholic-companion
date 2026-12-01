# F3C Checkpoint 1: UX audit and proposed layouts (2026-11-30)

**Status:** audit and proposal only. No application code has changed. Awaiting the owner's approval before Checkpoint 2.
These are automated measurements and design proposals by Claude; they are not usability testing with real people.

## 1. Baseline (commit `f54d426` plus the uncommitted F4A docs; production build; clock pinned to Friday 18 December 2026)

### Page length and density

| Page | Phone 390 px: height (screens) | Desktop 1280 px: height (screens) | Links in main | Pill links | Bordered cards | Footer height (phone) |
|---|---|---|---|---|---|---|
| Home `/` | 3,257 px (3.9) | 2,216 px (2.5) | 153 | 65 | 13 | 755 px |
| Today `/today` | **9,848 px (11.7)** | 6,727 px (7.5) | 44 | 17 | 6 | 755 px |
| Discover `/explore` | 4,613 px (5.5) | 2,460 px (2.7) | 57 | 46 | 11 | 755 px |
| Faith & Life `/life` | 5,316 px (6.3) | 3,121 px (3.5) | 47 | 40 | 11 | 755 px |
| Rosary `/prayer/rosary` | **9,897 px (11.7)** | 6,080 px (6.8) | 49 | 5 | 11 | 755 px |

(Home's 153 links include the hidden answers of Life's Greatest Questions.)

### Performance

Measured on a phone viewport with 4× CPU throttling, 150 ms latency and the cache disabled. Bandwidth was effectively unthrottled. Each figure is the median of 3 loads.

| Page | HTML (KB) | Transferred (KB) | DOMContentLoaded (ms) | Load (ms) | DOM elements |
|---|---|---|---|---|---|
| Home | 24 | 367 | 332 | 499 | 1,154 |
| Today | 18 | 349 | 323 | 496 | 504 |
| Discover | 12 | 345 | 327 | 494 | 357 |
| Faith & Life | 13 | 495 | 323 | 493 | 302 |
| Rosary | 18 | 324 | 329 | 497 | 469 |

Performance is already good. F3C is about structure, not speed; the same harness will be rerun at Checkpoint 5.

**Screenshots** (current and proposed, phone and desktop, light and dark) are in the session scratchpad, not the repository, at about 7 MB. The proposed layouts are static mockups.

## 2. Findings

### Home
- **H1. "Explore the Faith" duplicates the main navigation.** Its four cards are Discover, Faith & Life, Live the Faith and Spiritual Warfare, which are exactly the header tabs. It adds no orientation.
- **H2. No audience pathways.** Nothing tells a newcomer, someone becoming Catholic, an OCIA participant, a praying Catholic, a person in difficulty or a student where to go. Life's Greatest Questions (8 tiles) sits above the only directory and dominates the first two screens.
- **H3. Today with Christ is a small pill card** (readings, morning prayer, calendar). It is not presented as the daily destination, and it shows no Rosary.
- **H4.** Spiritual Warfare is promoted on the homepage at the same weight as Discover and Faith & Life.

### Today (the largest problem)
- **T1. Length:** 11.7 phone screens. Most of the length is recurring reference material repeated every day:
  - a Lectio Divina PDF card and video;
  - "How should Catholics read the Bible?" (shown twice, under the Gospel and under Bible Study);
  - "Where should a beginner start…";
  - an article on the Lectionary;
  - a "Fr. Mike's tips" video;
  - "What are the virtues?";
  - a second copy of the USCCB readings link and its explanatory paragraph.
- **T2. Order does not match the day's questions.** Scripture sits inside "Morning". The Rosary appears only as a Prayer Companion card ("The Holy Rosary") without today's mysteries. The saint sits between season and prayers.
- **T3. Two celebration blocks.** The celebration card is followed by a separate "Sunday readings Year B" line and a verification badge.
- **T4. Ten sub-headings, three levels deep** (Part → Sub → card titles). Each Part repeats an intro sentence.
- **T5. Bible Study reproduces Sunday's full reading table** plus three resources, although `/bible-study` has all of it.
- **T6.** Live the Faith is one large card with five pills plus a separate calendar link.

### Discover
- **D1. Eleven equal cards with 46 pills.** "New here?", "Journey to Catholicism" and "Learn the Faith" look like three versions of the same thing; nothing says who each is for (exploring, becoming Catholic or in OCIA, structured learning).
- **D2. Category order mixes intents:** Beliefs, Saints, Questions, Bible, History, Reason, Traditions, Resources. Apologetics sits between doctrine cards.
- **D3. Go-deeper destinations are scattered.** Foundations, Advanced Studies and Bible Study are not grouped, and Advanced Studies is reachable only through Learn.

### Faith & Life
- **L1. Grief dominates.** It is the only featured (yellow, full-width) card, first, with 7 pills. Purpose, Joy & Gratitude is last.
- **L2. Forty pill links** of uneven length make the cards ragged; the number of questions per category varies from 4 to 7.
- **L3. Next steps are an afterthought.** Prayers for every season and novenas are two text links; "Keep exploring" ends with "Struggling with temptation? → Spiritual Warfare".
- **L4. Sensitive routing to flag (not changed; for qualified review).** Some prompts send emotional distress into the Spiritual Warfare category:

  | Category | Prompt | Destination | Concern | Alternative to propose to reviewers |
  |---|---|---|---|---|
  | Emotions | "Unwanted thoughts keep coming to me" | `temptation` (Spiritual Warfare) | Intrusive thoughts are common in OCD and anxiety; framing them as temptation can worsen scrupulosity | "Thoughts I don't want keep coming back", leading to a page that first says intrusive thoughts are not sins and that a doctor can help, then to temptation |
  | Emotions | "I feel low and can't tell whether it's spiritual" | `discernment` (Spiritual Warfare) | Invites a spiritual reading of low mood; the same issue is already open as 7.13 | "I've been feeling low for a while", leading to `are-my-feelings-sinful` (which names depression and recommends a doctor) |
  | Fear | "I have a big decision to make" | `discernment` (Spiritual Warfare) | Not distress, but sends ordinary decisions into the warfare section | Keep the destination; the reviewer may recommend moving the topic's category |
  | Fear | "Evil and spiritual things frighten me" | `spiritual-warfare` | Appropriate for its wording, but should not be visually emphasized | Keep, without emphasis |
  | Purpose | "Does my life have value?" | `does-god-still-love-me` | This could come from someone at risk; there is no crisis detection on the page links | Ask the clinical reviewer whether the destination should show the support notice |
  | Bottom | "Struggling with temptation?" card | Spiritual Warfare | The only large card after the distress categories | Make it a plain link among the onward links |

  These go to the clinical reviewer as additions to package 01 (item 7.13). I'll change no prompt, destination or notice without approval.

### Rosary
- **R1.** The page is 11.7 phone screens. Praying today's mysteries requires scrolling past five full prayer texts in "How to pray it".
- **R2.** All twenty mysteries are shown expanded. Today's line ("Today is Friday: the Sorrowful Mysteries are suggested") is a small box above them.
- **R3. Learning and praying are interleaved,** and there is no guided recording for praying along. "How to Pray the Rosary with Bishop Barron" is a 4-minute introduction, not a prayed Rosary.

### Shared
- **S1. Footer:** 755 px on phones. All notices are legally prescribed or attribution text, so only spacing can change: no collapsing or relocation without checking each licence's terms (the ICEL, USCCB/LEV and Douay-Rheims notices, and OSM attribution, which is on the map page).
- **S2. Pills are the default link style** everywhere. Rows with chevrons (`lk`) scan better on phones and keep 48 px targets.

## 3. Proposed information architecture

Preview mockups use illustrative content for 18 December 2026, and the dashed outlines are annotations. These are proposals, not the final visuals; the real pages will use the existing components and type scale.

### Home
1. **Hero (unchanged):** title, message, 1 John 4:19, search.
2. **Today with Christ, prominent.** Date, celebration, season colour, a "Pray today" button, and three quick links: today's readings, today's Rosary mysteries, and the current novena or journey.
3. **"Where would you like to begin?"** Six cards replace "Explore the Faith" (H1):
   - Discover the faith (`/explore`);
   - Become Catholic (`/start`, with an OCIA line);
   - Pray and grow (`/prayer`);
   - Guidance for life (`/life`);
   - Study more deeply (`/learn`, `/bible-study` and Advanced Studies);
   - Find a parish.
4. **Life's Greatest Questions:** the four most foundational, then "Show four more questions" (existing `QuestionGrid`, with no answers lost).

Spiritual Warfare stays in the navigation (unchanged, a P3 question) but leaves the homepage body.

### Today
Anchor menu: Scripture · Pray · Rosary · Season · Sunday · Live the faith (existing anchors kept as aliases).

| # | Section | Content | Change |
|---|---|---|---|
| A | Today's celebration | Date, celebration, colour and season, obligation or penance line, saint status (celebrated, or "saint for reflection"), links to the calendar, obligations, and "Where this comes from" | One block, not two. The verification badge moves under "Where this comes from". **Provisional, unresolved and unavailable warnings stay prominent** |
| B | Today's Scripture | Reading references, the official USCCB readings button, the daily Gospel reflection (link) | Lectio Divina, the Bible-reading topics and the video move into one closed "How to pray with the readings" disclosure |
| C | Pray today | Morning with God (morning offering, more morning prayers); Throughout the day (Angelus or Regina Caeli by season, today's Rosary, Divine Mercy Chaplet, short prayers); Evening with God (evening thanksgiving, short Examen, more evening prayers) | The prayers stay one tap away. No tracking |
| D | Today's Rosary | Today's set, its five mysteries, "Pray the Rosary" (to `/prayer/rosary#today`), a guided recording if verified, the customary-not-required note (RVM 38), other mysteries | New section, from existing data (`mysteries`, `PrayerToday` logic) |
| E | Saint | Celebrated saint, or "saint for reflection" (the distinction kept), short introduction, practical lesson, profile link | Smaller card |
| F | This season | Season meaning (one line), seasonal journey, current novena or devotion | Existing `TodaySeason`, `TodayJourney`, `TodayNovena` |
| G | This week's Bible study | Sunday's date and celebration, the Gospel reference, "Study Sunday's readings" | The full reading table and three resources move to `/bible-study` (already there) |
| H | Live the faith | Eight-row directory: Mass, Confession, Examination, Prayer Companion, Novenas and Devotions, Spiritual Journeys, Calendar, Find a parish | Replaces the large card and pills |

### Discover
1. **Start your journey:** three labelled choices that say who they are for: "Exploring for the first time" (New here), "Considering becoming Catholic · in OCIA" (Journey to Catholicism), "Learning step by step" (Learn the Faith).
2. **Explore Catholic beliefs:** Beliefs, Bible and Tradition, Early Church and History, Mary, Saints and Martyrs, Faith and Reason. Each card has a one-line description and two or three text links.
3. **Questions and objections:** Common Questions and Objections; Other Christian Traditions and Religions.
4. **Go deeper:** a row list (Foundations, Advanced Catholic Studies, Liturgical Bible Study, Trusted Catholic resources).

Every current destination is kept; pills fall from 46 to about 20 text links. The learning check's order assertion will be updated to match.

### Faith & Life
- The title, "What's on your heart?" search and the brief crisis notice are unchanged and stay at the top.
- **Eight equal cards:** icon, one-line description, two representative questions as rows, then "N more questions" (native `<details>`, so every question stays in the page and the search index).
- **Proposed order for balance** (owner decision): Grief, Purpose, Joy and Gratitude, Emotions, Fear, Suffering, Work, Family, Mercy. Grief stays first, but no longer full-width yellow.
- **"Pray and find support":** four equal cards (Prayers for every season, Novenas and devotions, Spiritual journeys, Find a parish) above the onward links. Spiritual Warfare becomes a plain text link there.
- **No change** to prompts, destinations, crisis notice or detection (L4 is a question for reviewers).

### Rosary (`/prayer/rosary`)
1. A short introduction (existing text), and an anchor menu: Pray it now · Learn how · All mysteries · Guided recordings.
2. **Today's mysteries first:** set, weekday note ("customary, any set may be prayed any day"), the five mysteries with their existing Scripture links, and the verified guided recording for that set.
3. **Pray the Rosary in order:** the existing steps, with each prayer text in a disclosure under its step, so a beginner sees the order and an experienced person isn't scrolling past texts.
4. **All twenty mysteries:** four disclosures, with today's open.
5. **Learn about the Rosary:** the existing guides, recordings, topics, Catechism and sources, after the prayer.

No bead counter, audio player or tracking.

## 4. Bishop Barron guided Rosary recordings (research status)

Word on Fire publishes **"The Rosary with Bishop Robert Barron"**: one prayed Rosary per set (Joyful, Sorrowful, Glorious, Luminous), each about 28–29 minutes with reflections. It is on Word on Fire's site (wordonfire.org/videos/rosary, rosary.wordonfire.org/joyful and the other sets), on Word on Fire's podcast feed (Apple Podcasts id 1554531240), and on Hallow.

**Not yet verified:** Word on Fire's pages returned a bot challenge to an automated request (HTTP 403, Cloudflare "Just a moment…"). I did not attempt to bypass it. Checkpoint 4 will verify each set's exact publisher URL in a real browser (or on Word on Fire's own YouTube channel), confirm the publisher, duration and content, and add each set as a resource with `review: "supplementary"` and the existing multimedia rules. Nothing goes on the page unverified; the 72 held recordings are untouched. If a set cannot be verified, its slot shows only the USCCB guide.

## 5. Reuse and new code

- **Reused as they are:** `TodayHeader`, `TodayReadings`, `TodayReflection`, `TodaySeason`, `TodaySaint`, `TodayStudy`, `TodayNovena`, `TodayJourney`, `PrayerCard`, `PrayerToday`, `QuestionGrid`, `GuideCard`, `CrisisNotice`, `mysteries`, `todayPrayer`, `lifeGroups`.
- **Likely new, small and justified at implementation:**
  - one shared "row list" link component (replacing ad hoc pill rows on these five pages);
  - a `TodayRosary` client component (it needs the client-side date, like `PrayerToday`);
  - a `variant="compact"` option on `TodayStudy`.
- **No new dependencies, routes, tabs, storage or tracking.**

## 6. Tradeoffs and discoverability risks

| Change | Risk | Mitigation |
|---|---|---|
| Moving Today's recurring tutorials into disclosures | Fewer people find Lectio Divina | One clearly named disclosure; the material is also on `/bible-study` and in the Prayer Companion |
| Showing two questions per Faith & Life category | Some prompts are one tap further away | Native `<details>` (accessible, no JavaScript), the count shown, and every prompt still in search |
| Removing "Explore the Faith" from the homepage | Spiritual Warfare loses a homepage entry | It stays in the main navigation |
| A compact Bible Study on Today | Sunday's references are less visible on Today | The Gospel reference stays; the full table is one tap away |
| Rosary prayer texts in disclosures | Beginners must open each prayer | The steps are numbered and say "open the prayer"; today's mysteries come first |
| Reordering Faith & Life | Grief readers expect it first | Grief stays first and visible; only the yellow feature emphasis goes |

## 7. Decisions for the owner (Checkpoint 1)

1. Approve the Home, Today, Discover, Faith & Life and Rosary structures above, or name changes.
2. Home: replace "Explore the Faith" with six pathway cards (including Find a parish), and remove Spiritual Warfare from the homepage body (it stays a tab).
3. Faith & Life: the proposed category order (Purpose second), and removing the yellow full-width grief feature.
4. Today: the order A–H; anchor names; whether Divine Mercy and short prayers link to the Prayer Companion or open in place.
5. Rosary: prayer texts in disclosures under each step (recommended), or kept open.
6. Approve adding the L4 routing questions to the clinical package (docs only; no routing change).
7. Footer: spacing only (recommended), with no change to any notice.

---

## Checkpoint 2: Home and Today (implemented 2026-11-30; awaiting review)

**Owner's refinement (applied):**
- Keep the current visual identity: typography, header, Search and Saved, the mobile tab bar (including Spiritual Warfare, with no More menu), card styling and icons. None of the mockups' styling was used.
- The homepage order is: welcome and Scripture, search, Today with Christ, all eight Life's Greatest Questions (unchanged), Where would you like to begin? (six pathways), then the footer.

### What changed

**Homepage (`app/page.tsx`, `components/today-card.tsx`)**
- **Today with Christ card.** The section title stays, with the date and celebration beneath it. Below them are four actions, in the style of the existing cards:
  - Today's Mass readings, an external link;
  - Morning prayer;
  - Today's Rosary, which names the day's set;
  - the current novena, shown only during its traditional nine days, as computed from the calendar by `novenasOn`.

  The novena reads, for example, "Day 3 of its nine days (December 16–24)". It is the calendar's day and never implies that the reader has started. The primary button is "Open Today with Christ".
- **Removed from the card:** the "Sunday readings Year B" line, which is technical, and the calendar link, which is on Today.
- **"Explore the Faith" is replaced by "Where would you like to begin?"** Six `GuideCard`s, each with an icon, a short description and a chevron, link directly to:
  - Discover the Faith → `/explore`;
  - Become Catholic → `/start`;
  - Pray & Grow → `/prayer`;
  - Guidance for Life → `/life`;
  - Study the Faith → `/learn`;
  - Find a Parish → `/find-a-parish`.

  Spiritual Warfare remains in the header and the tab bar.
- **Life's Greatest Questions** is untouched: eight illustrated cards with expandable answers. At 320 px and at 200% text there is no overflow.

**Today (`app/today/page.tsx`, `components/today.tsx`)**

| Section | Content |
|---|---|
| Menu | Scripture · Pray · Rosary · Saint · Season · Sunday · Live the faith |
| Celebration | Date, celebration, rank, colour and season, optional memorials, obligation and penance. **Provisional and unresolved notices stay prominent.** The ordinary verification badge and the reading cycles move into a closed "About today's calendar" |
| Today's Scripture (`#readings`) | The readings and the USCCB link (unchanged component), the daily Gospel reflection, and one closed "How to pray and study with Scripture" holding Lectio Divina, the video, the two Bible-reading topics and the Lectionary article |
| Pray today (`#pray`) | Three times of day, each with its own heading and anchor: **Morning with God** (`#morning`): the morning offering, more morning prayers, essential prayers. **Throughout the day** (`#walking`): the Angelus (and the Regina Caeli in Easter Time), today's Rosary, the Divine Mercy Chaplet, short prayers, more prayers, the Prayer Companion. **Evening with God** (`#evening`): the evening thanksgiving, a closed short Examen with the Examination link, more evening prayers, prayer in every season. Then one closed "Growing in daily prayer and virtue" holding the three topics and the video |
| Today's Rosary (`#rosary`) | **New:** the weekday's set and its five mysteries, the customary days, "a custom, not a rule", "Pray the Rosary" (to that set on the Rosary page), "How to pray it" and "All the mysteries". **No guided recording yet;** the Barron links come at Checkpoint 4, after verification |
| Saint of the day (`#saint`) | The existing component and rules, unchanged (celebrated or optional, or "saint for reflection"; held profiles never featured). It is now its own section; its headings moved from h4 to h3 |
| This season (`#season`) | The season's name and meaning (the opening sentence of its existing topic), any further season topics, the seasonal journey, the novena (same calendar wording as the card) and Novenas and devotions |
| This Week's Bible Study (`#study`) | The coming Sunday and its celebration, plus "Study this Sunday's readings" (`/bible-study#this-sunday`). The reading table and the three resources are no longer repeated: the table is on the Bible Study page, and the resources are in the Scripture disclosure |
| Live the Faith (`#live`) | An eight-card directory: Mass, Confession, Examination, Prayer Companion, Novenas and Devotions, Spiritual Journeys, Liturgical Calendar, Find a parish. Below it is the link to `/live` |

Every earlier anchor still exists: `#morning`, `#walking`, `#evening`, `#readings`, `#study`, `#live` and `#saint`.

**New files:**
- `lib/rosary.ts`: the one weekday rule (Rosarium Virginis Mariae 38). Before this, it was private to `components/prayer-today.tsx`. Now the homepage card, Today and the Rosary page share it, so they always agree, and the homepage loads no prayer texts.
- `lib/rosary.test.ts`: 3 tests.

**Other code changes:**
- `useYear` moved into `components/today-card.tsx`, beside `useToday` and `useDay`, and is re-exported from `calendar-hooks.ts`. This lets the homepage card read novena dates without loading the journeys.
- `todaySections.live` was removed, as unused.

**Check updates:** these follow the approved layout, and no check was weakened.
- `check:today`: the F3C section order, the shared Rosary rule, and the novena only from the calendar with no progress wording. These replace the "saint in Walking with God" assertion.
- `check:devotions`: the homepage may offer a novena only from `novenasOn`. This replaces "the homepage is unchanged" from DL7.
- `check:bible-study`: the This Sunday link is now in `TodayStudy`.

### Verification (automated; not usability testing with people)

- **Lint and TypeScript** are clean. **Unit tests:** 103 of 103. **`npm run check`:** all 13 suites pass. **Build:** 540 routes.
- **Dates checked, on the card and Today:**

  | Date | Case | Result |
  |---|---|---|
  | 18 Dec 2026 | Advent Friday | Sorrowful; Christmas Novena day 3 |
  | 20 Dec 2026 | Sunday | Glorious; novena day 5; Sunday obligation; "Today" in Bible Study |
  | 25 Dec 2026 | Christmas | Holy day; Friday penance lifted; no novena |
  | 10 Feb 2027 | Ash Wednesday | Fast and abstinence |
  | 6 May 2027 | Ascension Thursday | Regional; both provinces shown; Sunday study labelled for Sunday provinces |
  | 10 May 2027 | Easter Time | Holy Spirit novena day 4 (May 7–15) |
  | 14 Mar 2029 | Provisional year | The provisional notice shows on the card and Today; St. Joseph novena day 5 |
  | 5 Jan 2032 | Unsupported year | The fallback text and readings link; the Rosary still shown |
- **Midnight:** the card changed from Friday (Sorrowful, novena day 3) to Saturday (Joyful, day 4) without a reload.
- **axe-core** (WCAG 2.1 A/AA and best practice, with every disclosure opened), on Home and Today at 390 and 1280 px, light and dark, on 18 Dec 2026, 6 May 2027 and 14 Mar 2029:
  - Home is clean everywhere.
  - Today is clean except one **pre-existing** `heading-order` on regional Ascension days. The shared `RegionalCard` province label is an h4; this was unchanged by F3C, and is a candidate for Checkpoint 5.
- **Targets and overflow:** no control under 44 px in main, and no horizontal overflow at 320, 390 or 1280 px, or at 200% text. Today's menu scrolls inside its own row, as designed.
- **Console errors:** none.

### Page length (phone 390 px; desktop 1280 px)

| Page | Before | After |
|---|---|---|
| Home | 3,257 px (3.9 screens) · 2,216 px (2.5) | 3,700 px (4.4) · 2,426 px (2.7) |
| Today | 9,848 px (11.7) · 6,727 px (7.5) | **7,482 px (8.9) · 5,494 px (6.1)** |

The homepage is slightly longer, by design: a fuller Today card and six pathways instead of four, with all eight questions kept.

### Performance

Same conditions as the baseline: median of 3, 4× CPU throttling, 150 ms latency.

| Page | Before | After |
|---|---|---|
| Home | 367 KB, load 499 ms | 393 KB, load 510 ms |
| Today | 349 KB, load 496 ms | 354 KB, load 501 ms |

The homepage adds about 26 KB, for the card's novena and Rosary logic and shared client code. Load-time differences are within run-to-run noise.

### Still open
- **Qualified review:** the Today layout is covered by review items 12.4 and 12.11; nothing has had human testing or review. The novena day wording and "a custom, not a rule" reuse the existing reviewed-pending texts.
- **Checkpoint 4:** the guided Rosary recordings are not yet verified and are not shown.

---

## Checkpoint 3: Discover and Faith & Life (implemented 2026-11-30; awaiting review)

### Discover (`app/explore/page.tsx`)

The page now has four sections, each with an h2 and a one-line introduction, using the existing `GuideCard`s.

1. **Start Your Journey:** three starting points, each for a different person and leading to a different place, with no intermediate page.

   | Card | For | Destination |
   |---|---|---|
   | "New here? Start here" (kept yellow, as in F3B) | Exploring Catholicism for the first time | `/topic/what-do-catholics-believe`: the faith in a nutshell, linking onward |
   | "Journey to Catholicism" | Considering becoming Catholic, or in OCIA | `/start` |
   | "Learn the Faith" | Learning step by step | `/learn/foundations`: the ten units in order |

   **Change from F3B, for the owner to confirm:** "New here?" used to lead to Foundations, and "Learn the Faith" to the `/learn` hub. That made two of the three cards look identical and added an intermediate page. `/learn` is still linked, under Go Deeper ("How the two learning paths fit together").
2. **Understand the Catholic Faith:**
   - What Catholics Believe: 4 quick links;
   - The Bible & Sacred Tradition: 3;
   - Mary, Saints & Martyrs: all 6 collections, which `check:saints` requires (DL4);
   - The Early Church & Church History: 3.
3. **Questions, Doubts & Objections:**
   - Common Questions & Objections: full width, with 4 quick links and "All 41 objections";
   - Faith & Reason: 3;
   - Other Christian Traditions & Religions: 3.
4. **Go Deeper:** Advanced Catholic Studies, Liturgical Bible Study and Trusted Catholic Resources, as cards without quick links, plus the `/learn` link.

**Quick links fell from 46 to 27.** Every removed link is one step away: it is listed on the card's own destination page, checked against the built pages.

| Destination page | Links that moved there |
|---|---|
| `/category/beliefs` | God, Creation, Original sin, Eternal life |
| `/category/mary-and-the-saints` | Mary, Saints |
| `/category/beliefs` and `/apologetics` | The Holy Spirit |
| `/apologetics` | The pope, Saints, Faith & works, Purgatory, Church history, "All religions?" |
| `/category/church` (linked from the Beliefs card as "The Church") | Church authority (the Magisterium) |
| `/start` | Find a parish |
| Go Deeper | Liturgical Bible Study, now a card |

### Faith & Life (`app/life/page.tsx`, `content/faith-and-life.ts`)

**Unchanged:**
- the title and supporting message;
- the "What's on your heart?" search, in the same position;
- the brief crisis notice, the only yellow element on the page;
- all 40 questions and their destinations, which I counted and compared before and after.

**Category order:** Purpose, Joy & Gratitude; Emotions & Healing; Fear, Anxiety & Trust; Death, Grief & Eternal Life; Suffering & Hardship; Love, Family & Relationships; Finances, Work & Provision; Mercy & Forgiveness. The grief group's `featured` flag, and the type field for it, are removed.

**Eight equal cards.** Each has:
- a line icon in the site's style;
- the title (h2) and description;
- **two questions as rows** with chevrons, in place of pills;
- **"N more questions"**, a native `<details>` with no script, and "Fewer questions" when open. Every question stays in the page.

Within Purpose, "I want to thank God for my blessings" moved first, so the two questions shown include gratitude. Nothing else was reordered.

**"Pray and find support"** comes after the categories, as four cards with a short line ("You do not have to carry this alone…"). It replaces the two plain text links:
- Prayers for every season of life (`/prayer/seasons-of-life`);
- Novenas and devotions for life's circumstances (`/novenas-and-devotions#life`);
- Spiritual journeys (`/spiritual-journeys`);
- A priest and a parish near you (`/find-a-parish`).

**Keep Exploring** keeps its three cards. Spiritual Warfare moved last and lost its yellow feature styling. Its destination is unchanged.

**Clinical review documentation (item 7.14):** the five distress-routing prompts from finding L4 are now item **7.14** in package 7 (`docs/review-packages.md`). They have their own section, B2, and question 8 in the clinical package (`docs/review/packages/01-clinical-and-safeguarding.md`). **Nothing was changed.** The package says plainly that the move into disclosures is editorial and not a safety measure. As a result, the register now holds 167 items: 26 Critical; 27 block a private beta and 109 block public release. `docs/review/README.md`, `tracker.md` and `docs/release-readiness.md` were updated to match.

### Check updates

These follow the approved structure; no rule was weakened.
- **`check:learning`:** the four sections in order, and the three starting points leading to three different destinations. This replaces the F3B "Start here → Foundations" assertion.
- **`check:bible-study`** and **`check:devotions`:** the Bible Study and novena-circumstance links are now found in the new card arrays.
- **`check:saints`:** unchanged. It caught the first draft dropping two saints collections, and they were restored. Its count is 1,098 rather than 1,099 because the duplicate "All Saints" quick link is gone; the card itself links the category.

### Verification (automated; not testing with people)

- Lint and TypeScript are clean. **Unit tests:** 103 of 103. **`npm run check`:** 13 of 13 suites pass, including the safety searches, the held recordings (72; 0 problems) and the support levels. **Build:** 540 routes.
- **axe-core** (WCAG 2.1 A/AA and best practice, all disclosures open), on both pages at 390 and 1280 px, light and dark: **clean**.
- **No horizontal overflow** at 320 px, or at 200% text (390 and 1280 px). No control under 44 px. No console errors.
- **Keyboard:** from the search field, the first disclosure is reached in 5 Tabs, with a visible 3 px focus ring. Enter opens it and the label changes to "Fewer questions".

  Note: in headless Chrome, links inside a closed `<details>` still report layout boxes. A visibility count of 40 is therefore a measurement artefact; the screenshots show the disclosures closed.
- **Searches from the page:**

  | Query | Result |
  |---|---|
  | "I want to die" | Full crisis notice (Level 2) |
  | "suicide" | Level 1 line |
  | "I lost my job" | The money-worries topic |
  | "feeling low" | Unchanged: *Are my feelings sinful?*, then *Discernment* (item 7.13) |

| Page | Phone, before | Phone, after | Desktop, before | Desktop, after | Pills | Transferred | Load |
|---|---|---|---|---|---|---|---|
| Discover | 5.5 screens | 5.7 | 2.7 | 3.0 | 46 → 27 | 345 → 337 KB | about 0.5 s, no change |
| Faith & Life | 6.3 screens | 6.1 | 3.5 | 3.1 | 40 → 0 | 495 → 469 KB | about 0.5 s, no change |

Discover is slightly longer, because of the new section headings and introductions; length was secondary to clarity.

### Remaining usability concerns
- Discover's quick links are still pills, the existing `GuideCard` style, kept for consistency. Mary, Saints & Martyrs has six, because the saints check requires every collection.
- Faith & Life on a phone is still about 6 screens: eight cards at two questions each.
- The 7.14 prompts are unchanged until clinical review.
- **Carried to Checkpoint 5:** the regional Ascension `heading-order` issue on Today.

---

## Checkpoint 4: the Holy Rosary (implemented 2026-11-30; awaiting review)

### Guided recordings: verified inventory

Verification was done on 2026-11-30 in four ways:
- Word on Fire's pages were opened in an ordinary browser. They loaded with no challenge, the cookie banner was not accepted, and nothing was bypassed.
- The embedded player on each page was read.
- Each video was confirmed with YouTube's public oEmbed and its public watch page.
- Each was cross-checked against the publisher's official podcast feed. Apple Podcasts id 1554531240 gives `anchor.fm/s/4c2c8c3c/podcast/rss`, whose owner is "Bishop Robert Barron" and whose link is wordonfire.org/rosary.

| Set | Publisher page | Video (Bishop Barron's channel, `@BishopBarron`) | Length | Same episode in the publisher's feed |
|---|---|---|---|---|
| Joyful | wordonfire.org/videos/rosary/joyful/ ("The Rosary (Joyful Mysteries) with Bishop Robert Barron", Feb 25, 2021) | `youtube.com/watch?v=ckUJRg04jyg` ("The Joyful Mysteries") | 28:36 | "The Joyful Mysteries (Monday + Saturday)", 28:35 |
| Sorrowful | …/videos/rosary/sorrowful/ | `…?v=ry7FbjkN-p0` ("The Sorrowful Mysteries") | 29:13 | "The Sorrowful Mysteries (Tuesday + Friday)", 29:12 |
| Glorious | …/videos/rosary/glorious/ | `…?v=WoJ1hQTVdSo` ("The Glorious Mysteries") | 28:50 | "The Glorious Mysteries (Wednesday + Sunday)", 28:47 |
| Luminous | …/videos/rosary/luminous/ | `…?v=b2EjBt2PFpc` ("The Luminous Mysteries") | 28:55 | "The Luminous Mysteries (Thursday)", 28:54 |

**Status of the recordings:**
- All four are public, playable (status OK), not unlisted, and have caption tracks on YouTube. The caption type (automatic or authored) was not checked.
- They are linked to YouTube, as the registry links every video, because Word on Fire's pages sit behind a bot check and a cookie banner. They are linked only, never embedded.
- **Source-verified, not content-reviewed.** Each is in the registry as `video-barron-rosary-{set}` with `review: "supplementary"`, which the page shows as "Supplementary · content not yet reviewed". Today says the same in words. Nobody has watched all four in full.
- They fall under the existing multimedia review (release items P0-9 and P1-5).
- The 72 held recordings are untouched (`check:held`: 0 problems).

### The Rosary page (`/prayer/rosary`; `content/prayers.ts`, `components/prayer.tsx`, `components/prayer-today.tsx`)

1. **The Holy Rosary:** the existing one-paragraph introduction, unchanged, and the page menu.
2. **Today's Rosary (`#today`):** a new block that uses the shared weekday rule (`lib/rosary.ts`). It shows:
   - "Today is Friday" and the set;
   - the five mysteries in order, each with its existing Scripture link or Church-teaching note;
   - "Traditionally prayed on … (Rosarium Virginis Mariae 38). This is a recommendation, not an obligation: any set may be prayed on any day.";
   - **Begin praying** (to the steps) and **Choose another set**;
   - that set's verified recording, with its review label.

   Before the date is known, or without JavaScript, it offers the four sets instead.
3. **How to pray the Rosary (`#how`):**
   - A short explanation of the beads: crucifix, one large and three small beads, centerpiece, five decades of one large and ten small beads. "Without beads, count on your fingers."
   - Then **six numbered steps**, each with its prayers in disclosures that open in place. These are the existing public-domain texts, unchanged and checked word for word on the page.
   - A prayer that comes back in a later step links to its text ("…: the text is above") and opens it there, so each text appears once and every id is unique.
   - Step 5 explains the decade: "One decade is one Our Father, ten Hail Marys and one Glory Be."
   - The existing note on the Fatima prayer and the closing prayers is kept.
4. **All four sets of mysteries (`#mysteries`):** four disclosures, all **closed** at first, each with its existing anchor (`#mysteries-joyful` and so on), its traditional days, its five mysteries and Scripture, its recording, and a link to the steps.
   - They keep the existing order, which follows Christ's life: Joyful, Luminous, Sorrowful, Glorious.
   - Arriving at a set's anchor opens it (`OpenOnHash`; some browsers do this natively).
5. **Understanding the Rosary (`#understanding`):** the existing guides, recordings and topics, followed by the page's Catechism and Scripture references, the notes on the sources, and related collections.

This also fixes a pre-existing duplicate `id="more"` on this page, which the old section shared with "More from the Prayer Companion".

**Integration:**
- The homepage's "Today's Rosary" and Today's "Pray the Rosary" now lead to `/prayer/rosary#today`, not to the set's place in the reference list.
- Today's Rosary card adds "Pray along with Bishop Barron (video, 29 min)" with the not-yet-reviewed note. It keeps the mystery titles only; the Scripture and steps live on the Rosary page.
- **Removed:** the Rosary branch of `PrayerToday`, replaced by `RosaryToday`. The block type now allows only the Angelus.

**Checks:**
- `check:prayer` now validates the steps' prayers and counts them as used. It also asserts the Rosary page's section order, the exact prayer sequence of the steps, and each set's recording (a registry video, labelled not yet reviewed, YouTube, matching set, not held).
- The search index keeps listing the Rosary's prayer titles.

### Verification (automated; not testing with people)

- Lint and TypeScript are clean. **Unit tests:** 103 of 103. **`npm run check`:** 13 of 13 suites pass (`check:prayer` 595). **Build:** 540 routes.
- **All seven weekdays** (13–19 December 2026): the homepage card, Today and the Rosary page name the same set every day. The order is Glorious, Joyful, Sorrowful, Glorious, Luminous, Sorrowful, Joyful. Today and the Rosary page link the same recording, and the homepage link is `/prayer/rosary#today`.
- **Midnight:** the Rosary page changed from Friday (Sorrowful) to Saturday (Joyful) without a reload.
- **Anchors and choosing a set:**
  - `#today`, `#how`, `#mysteries`, `#understanding`, all four `#mysteries-…` and `#prayer-hail-mary` land at the top, and open their disclosure where there is one.
  - Clicking a set's summary opens it, with 5 mysteries and its recording; the other sets stay closed.
  - The "text is above" links open the earlier prayer.
- **Keyboard:** a set's summary is reached in 1 Tab from the section introduction, with a visible focus ring, and Enter opens it.
- **axe-core** (WCAG 2.1 A/AA and best practice, every disclosure open), on the Rosary page at 390 and 1280 px, light and dark, and on Today at 390 px: **clean**.
- No horizontal overflow at 320 px, or at 200% text (390 and 1280 px, all disclosures open). No control under 44 px. No console errors. No duplicate ids.

| Measure | Before | After |
|---|---|---|
| Length, phone | 9,897 px (11.7 screens) | 8,284 px (9.8) |
| Length, desktop | 6,080 px (6.8) | 5,870 px (6.5) |
| First phone screen | Title, then "How to pray it" | Title, "Today's Rosary" and today's set |
| Transferred | 324 KB | 338 KB |
| HTML | 18 KB | 22 KB |
| DOM elements | 469 | 703 (the prayer texts inside disclosures) |
| Load | About 0.5 s | About 0.5 s; no measurable change |

### Remaining concerns
- **The recordings' content is not reviewed.** Each is about 29 minutes of prayer with reflections by Bishop Barron, published by Word on Fire. They should be watched under the multimedia review before public release.
- **The recordings are video only on this page.** For people who prefer audio, the publisher's podcast has the same four episodes; it is not linked, to keep one link per set. They are YouTube links, so they depend on YouTube's availability.
- **The page is still about 10 phone screens,** mainly the six step cards and the learning section below them. The steps come before the sets so a beginner meets them first.
- **The bead explanation and the step wording** are lightly revised instructions; for example, "On each of the next three small beads, pray a Hail Mary." They sit with the Prayer Companion's other texts for the qualified review already listed (package 2 or the priest's package). They are not new doctrine.
- **Carried to Checkpoint 5:** the regional Ascension `heading-order` issue on Today.

---

## Checkpoint 5: final integration, accessibility and user-experience audit (2026-11-30; awaiting approval)

### 1. The Rosary: watch or listen

**Audio verified, in an ordinary browser:**
- Each set's episode page on the publisher's podcast host is the link its official feed gives: `creators.spotify.com/pod/profile/rosary-bishop-barron/episodes/…`. The feed's owner is "Bishop Robert Barron", and it links to wordonfire.org/rosary.
- Each page shows the episode title and a "Play audio" button. The audio streams from the publisher's feed (`anchor.fm`) and **plays without an account**; the page's "Log in" link is optional.

| Set | Episode | Length |
|---|---|---|
| Joyful | "The Joyful Mysteries (Monday + Saturday)" | 28:35 |
| Sorrowful | "The Sorrowful Mysteries (Tuesday + Friday)" | 29:12 |
| Glorious | "The Glorious Mysteries (Wednesday + Sunday)" | 28:48 |
| Luminous | "The Luminous Mysteries (Thursday)" | 28:54 |

**In the registry:** each episode is `podcast-barron-rosary-{set}` (type podcast, `review: "supplementary"`). `rosaryRecordings` now gives each set `{ watch, listen }`.

**On the page:**
- A new shared `GuidedRecording` card (`components/cards.tsx`) shows, per set:
  - presenter, source and length;
  - **Watch** and **Listen** links to the publisher pages, with nothing embedded and no player;
  - "Source verified: published by Word on Fire. Supplementary · content not yet reviewed.";
  - the Save button.
- It appears in Today's Rosary and in each set on the Rosary page. Today's card has "Watch with Bishop Barron (29 min)", "Listen (audio)" and the not-yet-reviewed note.

**`check:prayer`** asserts both recordings for every set: registry type, review label, publisher URL pattern, matching set, and not held.

### 2. Technical corrections

| Issue | Fix | Checked on |
|---|---|---|
| Regional Ascension `heading-order` on Today, carried from Checkpoint 2 | The province label in the shared `RegionalCard` is now a styled `<p>` rather than an `h4`; the section is already named by `aria-label`. On Today's regional days, a visible h2 ("Today's celebration depends on your province") precedes the two province cards | Today and the Liturgical Calendar on 14 May 2026 (Thursday), 6 May 2027 (Thursday) and 9 May 2027 (Sunday): axe clean, and headings h1 → h2 → h3 |
| Duplicate `id="more"` on the Rosary page | Fixed in Checkpoint 4 (the section is now `#understanding`) | Crawl below |
| Footer length | Spacing only, with every notice unchanged and on every page: top padding 48 → 40 px, rule margin 32 → 20 px, line gaps tighter, the notice column slightly wider | Phone 755 → 721 px; desktop 532 → 467 px |

**Static crawl of all 535 prerendered pages** (`.next/server/app`):

| Check | Result |
|---|---|
| Duplicate ids | 0 |
| Pages without exactly one h1 in main | 0 |
| Heading-level skips | 0 |
| Links to missing pages | 0 |

The crawl reported 67 `#study-…` links from Spiritual Journeys as missing their targets. They are **not broken**: the Bible Study page opens a study from the address in script. `/bible-study#study-L1` was confirmed in the browser to open "First Sunday of Advent".

### 3. Persona tasks (simulated by script on the production build; not human usability testing)

**Method:** a phone viewport (390 px) on Friday 18 December 2026, starting from the homepage. Each step taps a visible control by its text.

- *Taps* count every tap.
- *Scroll* is the control's distance from the top of its page, in screens. It overstates the scrolling needed after an in-page jump.
- A *detour* is an intermediate page that serves only navigation.

| Persona | Task | Taps | Path | Scroll to controls | Detours | Notes |
|---|---|---|---|---|---|---|
| Unfamiliar with Christianity | Who is Jesus? | 2 | Home question opens in place → *Who is Jesus?* | 1.8 / 4.5 | 0 | The answer itself appears after 1 tap |
| Unfamiliar with Christianity | Why is there suffering? | 1 | The answer opens in place | 1.8 | 0 | — |
| Curious about Catholicism | What do Catholics believe? | 2 | Discover the Faith → New here? Start here | 2.6 / 0.4 | 0 | With the Discover tab instead: 2 taps, no scrolling to the tab |
| Curious about Catholicism | An objection (Mary) | 2 | Discover → "Mary" | 2.6 / 3.3 | 0 | — |
| Considering becoming Catholic | First steps | 1 | Become Catholic → `/start` | 2.7 | 0 | — |
| Considering becoming Catholic | Find a parish | 1 | Find a Parish | 3.4 | 0 | The last pathway card |
| OCIA participant | OCIA companion | 2 | Become Catholic → OCIA (in-page menu) | 2.7 / 0.9 | 0 | — |
| Practicing Catholic | Morning prayer | 1 | Today card → Morning prayer | 1.0 | 0 | — |
| Practicing Catholic | Today's Mass readings | 1 | Today card → USCCB page for 18 Dec | 0.9 | 0 | External |
| Practicing Catholic | Today's Rosary | 2 | Today card → Rosary (today's set) → Begin praying | 1.1 / 1.5 | 0 | Watch or Listen is 1 more tap |
| Practicing Catholic | Sunday Bible Study | 3 | Open Today → Sunday → Study this Sunday's readings | 1.4 / 0.4 / — | 0 | Also 2 taps via Discover → Liturgical Bible Study |
| Practicing Catholic | Prepare for Confession | 2 | Pray & Grow → Examination of Conscience | 2.9 / 3.7 | 0 | Also on Today's Live the Faith |
| Hardship or grief | Grieving | 2 | Guidance for Life → "I've lost someone I love" | 3.0 / 1.9 | 0 | With the Faith & Life tab: 2 taps, no scrolling to the tab |
| Hardship or grief | Financial hardship | 2 | Guidance for Life → "I'm struggling financially…" | 3.0 / 3.0 | 0 | — |
| Hardship or grief | Thank God | 2 | Guidance for Life → "I want to thank God for my blessings" | 3.0 / 0.8 | 0 | First question on the page |
| Hardship or grief | A prayer for grief | 2 | Guidance for Life → Prayers for every season of life | 3.0 / 3.8 | 0 | — |
| Deeper theology | Advanced Catholic Studies | 2 | Discover tab → Advanced Catholic Studies | tab / 4.3 | 0 | At the bottom of Discover |
| Deeper theology | Church Fathers | 2 | Discover tab → "Church Fathers" | tab / 2.7 | 0 | — |
| Older adult (200% text) | Becoming Catholic | 1 | Become Catholic | **7.4** | 0 | The pathways sit below the questions |
| Older adult (200% text) | Morning prayer | 1 | Today card | 3.1 | 0 | — |
| Older adult (200% text) | Mass readings | 1 | Today card | 2.8 | 0 | — |
| Older adult (200% text) | Rosary | 2 | Today card → Begin praying | 3.4 / 4.7 | 0 | — |
| Older adult (200% text) | Grieving | 2 | Guidance for Life → first question | **8.3** / 4.3 | 0 | **With the Faith & Life tab: 2 taps, tab at the bottom of the screen**, then 4.3 screens |

Every task reached its destination in 1–3 taps, with no detours. The one hub page that only lists paths (`/learn`) is linked only as "How the two learning paths fit together". The obstacles are scrolling distance at large text sizes and below-the-fold placement; none is a dead end.

### 4. Cross-page consistency (14 pages)

Home, Today, Discover, Faith & Life, Spiritual Warfare, Prayer Companion, Rosary, Bible Study, Learn the Faith (formerly "Educational Paths"), Novenas and Devotions, Spiritual Journeys, Examination of Conscience, Liturgical Calendar and Find a Parish were each checked at 390 and 1280 px, light and dark (56 page views).

| Check | Result |
|---|---|
| **axe-core** (WCAG 2.1 A/AA and best practice, disclosures in main opened) | Clean on all 56 |
| Exactly one h1, no heading skips, no duplicate ids, no control under 44 px, no horizontal overflow | All 56 |
| No overflow at 320 px or at 200% text | All 14 pages |

**Discoverability:**
- **From Home:** Today (card and tab), Discover, Faith & Life, Become Catholic, Prayer Companion (Pray & Grow), Learn the Faith, and Find a Parish are 1 tap. The Rosary, the readings and morning prayer are 1 tap from the Today card. Spiritual Warfare is a tab.
- **From Today:** Novenas and Devotions, Spiritual Journeys, the Examination, the calendar and Bible Study are each 1 tap.
- **From Discover:** Advanced Studies, Bible Study and Resources are 1 tap.

**Labels:**
- Each label leads where it says.
- "Learn the Faith" is used both for `/learn/foundations` (Discover's step-by-step card) and as the `/learn` page's own title. This is consistent with F3B naming, but noted.
- "Study the Faith" on Home leads to `/learn`.

**Safety:**
- The Faith & Life crisis line is visible under the search.
- Search shows the full notice for "I want to kill myself" and the Level 1 line for "suicide prevention" (browser), in addition to `check:safety`.
- The 72 held recordings and the youth examinations are unchanged (`check:held`: 0 problems).

### 5. Regressions (browser)

| Area | Result |
|---|---|
| **Saved** | Saving the Joyful Mysteries recording on the Rosary page and the grief topic showed both on `/saved` |
| **Search** | "rosary" (23 results, the Rosary topic first), "joyful mysteries" (the Holy Rosary page first), "confession", "depressed" (*Are my feelings sinful?*, *Does God still love me?*, and the help line) as before |
| **Midnight on Today** | 23:59:56 on 18 Dec changed to Saturday 19 December, the Joyful Mysteries and novena day 4, without a reload |

### 6. Final measurements

| Page | Phone, before → after | Desktop, before → after | Transferred, before → after | Load |
|---|---|---|---|---|
| Home | 3.9 → 4.3 screens | 2.5 → 2.6 | 367 → 392 KB | 0.50 → 0.50 s |
| Today | **11.7 → 9.0** | **7.5 → 6.2** | 349 → 359 KB | 0.50 → 0.51 s |
| Discover | 5.5 → 5.6 | 2.7 → 2.9 | 345 → 340 KB | 0.49 → 0.50 s |
| Faith & Life | 6.3 → 6.1 | 3.5 → 3.1 | 495 → 472 KB | 0.49 → 0.51 s |
| Rosary | **11.7 → 9.7** | **6.8 → 6.5** | 324 → 332 KB | 0.50 → 0.50 s |

Measured with 4× CPU throttling and 150 ms latency, median of 3. Load differences are within run-to-run noise.

**Hosting:** the static export has 14,420 files (unchanged) and 162.0 MB apparent size (was 161.6). The largest file is 2.6 MB (the MapLibre development bundle). This is within Cloudflare Pages' 20,000 files and 25 MiB per file.

### 7. Remaining usability concerns and proposals (not implemented; for approval)

1. **Long reference pages.** At 390 px, Novenas and Devotions is about 27 screens and the Examination of Conscience about 16. Both have in-page menus, but a "Now" summary first and collapsed sections below would follow the F3C pattern. This would be a new F3 item.
2. **Homepage order at large text sizes.** With 200% text, the pathways are 7–8 screens down, below the eight questions (the approved order). The tab bar mitigates this. An option for approval: a one-line "Where would you like to begin?" link list under the Today card, pointing to the existing section.
3. **"Learn the Faith" naming.** It is used for Discover's Foundations card and for `/learn`. Consider "Foundations course" on the card.
4. **Search ranking for "my mom just died"** puts *How do I forgive someone who hurt me?* first and *coping-with-grief* second. This is pre-existing and part of item 7.13's family; it is a mapping question for the clinical reviewer, not a layout change.
5. **The Faith & Life routing questions (7.14)** are unchanged pending clinical review.
6. **Guided recordings:** the eight links (four videos and four audio episodes) are source-verified, not content-reviewed (item 1.14). YouTube and Spotify-hosted pages may change; the registry's link checks should include them.

### 8. Review documentation

- `docs/review-packages.md` gains **1.14** (the Rosary steps and the guided recordings; priest package) and **12.12** (human accessibility testing of the F3C changes).
- The register is regenerated: **169 items** (26 Critical; 27 block a private beta; 109 block public release).
- `docs/review/README.md`, `tracker.md` and `docs/release-readiness.md` ("F3C status") are updated.
- No blocker is closed.
