# F3A: usability, navigation and accessibility audit (2026-11-30)

This is an audit and recommendation record. **Nothing was changed in the application.**

**Method:**
- scripted walkthroughs and measurements in headless Chrome, against a local production build;
- automated checks (axe-core, WCAG 2.2 AA);
- 55 representative search queries;
- temporary in-browser prototypes for the proposed changes.

**This is not user research, and the automated checks do not establish human accessibility.** Screenshots are kept in the session scratchpad, outside the repository.

## 1. Baseline reconciliation

| Item | Expected | Found |
|---|---|---|
| Pages | 538 + 2 search data endpoints | 540 built routes (538 pages + `/search-index.json` + `/search-rest.json`) |
| Topics | 205 teaching + 37 profiles (43 people) | Same |
| Lessons, studies, prayers, collections, novenas, devotions, journeys | 216, 194, 48, 14, 8, 12, 7 | Same |
| Unit tests, check suites, safety searches, held recordings | 97, 12, 70, 72 | Same |
| Static export | 14,420 files, 161.4 MB | Same (F2) |

**Discrepancy:** F1-13, an automatic check that every generated bible.usccb.org link has a valid book and chapter, was approved for F2 in `docs/final-curriculum-reconciliation.md` §21.5 but not delivered in F2. It is listed below as a small technical item (P2-5).

## 2. Overall assessment

The application is coherent, calm and consistent.
- Fonts follow the approved pairing (Cormorant Garamond headings, Inter text).
- Body text is 17–20 px with comfortable line heights.
- Every interactive target is at least 44 px.
- Dark mode is complete.
- Automated accessibility is clean on every page checked (124 views across DL9 and F3A).

The main usability problems are **length and wayfinding**, not visual design:
- three long pages on phones;
- no single "start here" for newcomers;
- a few search queries that lead ordinary people astray;
- one contradictory message in Find a Parish.

One **safety-related** search behavior needs a clinical decision (P0-1).

## 3. Page measurements (390 × 844 phone; "screens" = page height ÷ viewport)

| Page | Screens (phone) | Notes |
|---|---|---|
| Home | 3.9 | First screen: title, welcome, verse, search, Today card. Good |
| Today | **11.6** | First screen: title and the day's celebration only; no in-page menu |
| Discover | 5.1 | Nine areas; Journey, Educational Paths and What Catholics Believe compete as starting points |
| Journey to Catholicism | 9.2 | A prominent "Where the eight Journey stages are now" box |
| Educational Paths | 2.3 | Clear, but its name is vague |
| Foundations | **14.5** | Long but structured, with unit links at the top on desktop |
| Faith & Life | 6.3 | Compassionate; crisis line in the first screen |
| Topic (`what-is-grace`) | 4.4 | 19 px text; about 70 characters per line on desktop. Good |
| Mary, Saints & Martyrs | 12.1 | Section chips at the top |
| Novenas and Devotions | **34.6** | Every novena and devotion fully expanded |
| Seasonal Journeys | 7.3 | Disclosures keep it short |
| Search ("pray") | 31.4 | 136 results; grouped |
| Find a Parish | 1.5 | Before location: only the button |

**Desktop reading width:** some paragraphs on Today (103–128 characters per line), Novenas (up to 122) and the Journeys (up to 122) exceed a comfortable measure (about 45–90). Topics, lessons and studies are already within it.

## 4. Findings by area

### Homepage
- **No change needed.** Purpose, welcome, Scripture verse, search, Today and Life's Greatest Questions are all in the first screens.
- The only gap is a newcomer path, which is better solved on Discover (P1-1), where "Explore the Faith → Discover" leads.

### Navigation
- **The five destinations are distinct.**
- On phones, the bottom bar shortens "Faith & Life" to "Life" and "Spiritual Warfare" to "Warfare". "Warfare" alone may puzzle or alarm a newcomer, but there is no evidence yet. Test it in the beta (T-tasks) before changing primary navigation (P3-2).
- **Terminology overlaps** (F1-07): "Discover" (tab), "Discover the Faith" (`/explore`) and "Discover the Catholic Faith" (home title). "Educational Paths" next to "Journey to Catholicism". Recommendation: keep the URLs, rename "Educational Paths" to "**Learn the Faith**", and add one "New here? Start here" card (P1-1).
- **Dead ends:** none in the server-rendered pages (DL9: 0 broken links). Saved, Search and Resources are generated in the browser by design.

### Beginners and OCIA
- The OCIA companion lives on `/start` ("Journey to Catholicism") and is labelled "I'm in OCIA" on Live the Faith. These are consistent enough; no rename is proposed.
- The legacy "eight Journey stages" box is noise for new readers. Collapse it (P2-2; prototype saves about 440 px on desktop).
- **F1-06 still open:** `why-go-to-mass-on-sunday`, `who-can-receive-communion` and `how-to-receive-communion` are in no Foundations unit (only `first-time-at-mass` is, in Unit 7). Add them as further topics in Unit 7 (P1-3).

### Today with Christ
- **Content is complete** (DL9). The problem is length on phones (11.6 screens) with no way to jump.
- Proposed: a compact in-page menu (Morning · Readings · Saint · Through the day · Evening · Sunday's study · Mass & Confession), as Bible Study and Novenas already have (P1-2).
- The prototype shows that seven chips take most of the first screen. **Use one horizontally scrollable row, or five chips.** "Readings" needs an anchor id.
- The first-screen badge "Automatically matched against the published U.S. liturgical calendar" is technical for beginners. Move it into the existing "About" disclosure, or shorten it to "Checked against the U.S. Church calendar" (P2-6). Its meaning must be kept: the verified/provisional distinction is required.

### Discover and education
- The layers are distinct in content (F1), but the entry points are not. P1-1 (one "Start here", "Learn the Faith") is the smallest effective correction.
- No curriculum change.

### Faith & Life
- **The language is compassionate.** The crisis line is in the first screen, and the prompts are written as people speak ("I've lost someone I love").
- No change proposed.
- **Search gaps** for hardship words are in P1-5 ("depressed", "hopeless"), and need clinical review.

### Search (two-stage, F2)
- **Loading and status** ("Preparing search…", "· more results loading…", "Some results could not load. Try again"), the empty state, Back and keyboard use all work.
- **Ranking problems** (55 queries):

| Query | Now | Cause | Proposed correction (data only) |
|---|---|---|---|
| "pray", "praying" | Praying to the Saints first (tie at 42 with three others) | Several titles contain "pray"; ties fall to list order | Add the alias "Pray" / "Praying" to `how-to-pray` (an exact alias earns the phrase bonus) |
| "saint of the day" | Latter-day Saints second | "Latter-day Saints" contains "day" and "saint" | Add the alias "Saint of the Day" to `/category/mary-and-the-saints`, which moves LDS to 4th |
| "is god real" | Hell and Satan above Does God Exist? | "real" matches "real" in their text | Add the alias "Is God real?" to `does-god-exist` |
| "depressed" | Only unrelated lessons (score 6) | No page uses the word | Add "depressed, depression, feeling low, hopeless" as keywords to the Faith & Life topics that address them (`are-my-feelings-sinful`, `discernment`'s low-mood prompt, `coping-with-loneliness`), after clinical review |
| "love", "hope" | Coping with Grief first | Keyword overlap | P3; acceptable |

- **Guards for the corrections:** each is a keyword or alias in `content/search-entries.ts` or the topic, with no algorithm change. The search and safety suites must stay at 303/303 and 70/70 (plus 66/66 interim), with typo tolerance and exact objection matching untouched.

### Reading and visual consistency
- **Typography and contrast pass automated checks.** Body text 17–20 px. Card density is consistent.
- **Reading width:** some desktop paragraphs are too wide (see §3). A shared `max-w-[42rem]` on those prose blocks brings them to 71–84 characters per line (prototype on Today) (P2-1).
- **Small text:** bottom-navigation labels are 12 px, and uppercase eyebrow labels 13 px. Common practice, but worth testing with older adults (P3-1).

### Find a Parish
- **Location permission** is asked only on a button press. Results are clear (distance, directions in Apple Maps, Google Maps and OpenStreetMap, the website, and the OSM attribution and limitation).
- **P1-4, contradictory message:** with location denied, the page says "Search by city or postal code instead…", while two lines above it says city search is not available. Proposed: "Location is turned off for this site. To search, allow location in your browser settings. You can also look up Mass times at masstimes.org." (`masstimes.org` is already in the registry.)
- **P2-3, onward links:** none, before or after results. Proposed: a small "Before you go" row (Your first Mass · How to go to Confession · Today's readings · Can I receive Communion?).
- **P2-4, map console error:** MapLibre logs `Image "wood-pattern" could not be loaded` (a sprite missing from the map style). Not visible to users, but it is the only console error found in DL9–F3A, and DL9's audit did not open the map.

### Accessibility (automated)
- **124 views,** at 390 and 1280 px in light and dark (68 in DL9 and 56 in F3A): axe 0 violations, no target under 44 px, no overflow at 200% text, no heading skips, one `h1` per page.
- **Every page in the brief** was covered: home, Today, Discover, Journey, Educational Paths, Foundations, Advanced Studies and a lesson, Faith & Life, Live the Faith, a topic, Objections, Saints, Bible Study, Prayer Companion and Seasons of Life, Novenas, Journeys, Search, Find a Parish (including results), Resources, Spiritual Warfare and Saved.
- **Limitations:** emulation only. No VoiceOver, TalkBack, real zoom, Windows high contrast or real devices (P0-5 stays open).

## 5. Prioritized inventory

| # | Priority | Problem (evidence) | Affected | Correction (smallest) | Benefit | Complexity | Regression risk |
|---|---|---|---|---|---|---|---|
| P0-1 | **P0 (safety; clinical decision)** | The bare word "suicide" (and "suicide prevention", "is suicide a sin") does not trigger crisis guidance. The top result is Catholic Funerals and Grief, and the "Need urgent help? 988" line sits below all results. The narrow detection is deliberate (`lib/crisis.ts`) | Anyone at risk | Show the calm *brief* crisis line (`CrisisNotice variant="brief"`) at the top for any query containing `suicid*` or self-harm words, keeping the full notice narrow. **Needs the clinical reviewer's decision (P0-2, package 7)** | The help line is visible at once | Small | Notice fatigue on moral questions (mitigated by the brief variant); safety suite to extend |
| P1-1 | P1 | No single newcomer starting point; three "Discover" names; "Educational Paths" is vague (F1-07; screenshots) | Newcomers, the curious, Protestants | A "New here? Start here → Foundations" card at the top of Discover; rename the "Educational Paths" label to "Learn the Faith" (URL unchanged) | One obvious first step | Small | None to URLs; update labels in checks |
| P1-2 | P1 | Today is 11.6 screens on phones with no jump links | Daily users, older adults | A compact in-page menu (one scrollable row) with anchors, including "Readings" | Reach any part in one tap | Small | First-screen space; focus order |
| P1-3 | P1 | Sunday obligation and Communion topics are in no Foundations unit (F1-06, approved) | Newcomers, the newly received | Add three existing topics to Unit 7 "further" | Practical faith in the path | Very small | Foundations checks |
| P1-4 | P1 | Contradictory "search by city" message when location is denied | Anyone without location | Replace the sentence | Not a dead end | Very small | None |
| P1-5 | P1 | "is god real", "depressed", "pray", "saint of the day" lead astray | Seekers; people in hardship | Aliases and keywords as in §4 Search | Right first result | Small | Search and safety suites must stay green; clinical review for the hardship words |
| P1-6 | P1 | Novenas and Devotions is 34.6 screens on phones | Mobile readers | Each novena and devotion as a disclosure showing its name and first line (prototype −44% height) | Scannable | Small–medium | Deep links `#novena-…` must open their disclosure; checks |
| P2-1 | P2 | Desktop prose up to 128 characters per line on Today, Novenas and the Journeys | Desktop readers, low vision | Cap those prose blocks at about 42rem | Easier reading | Very small | None |
| P2-2 | P2 | Legacy stage map on `/start` | New readers | Collapse into a disclosure | Shorter, clearer page | Very small | None |
| P2-3 | P2 | No onward links from Find a Parish | Visitors and returners | "Before you go" row | Next step | Very small | None |
| P2-4 | P2 | MapLibre missing-image console error | — | Add the sprite or a missing-image resolver | Clean console | Small | Map style |
| P2-5 | P2 | F1-13 check not delivered | — | Add the bible-link validity check | Prevents broken Scripture links | Small | None |
| P2-6 | P2 | Technical calendar badge in Today's first screen | Beginners | Plainer wording, or move it into "About" | Less jargon | Very small | Keep the verified/provisional meaning |
| P3-1 | P3 | 12 px navigation labels, 13 px eyebrows | Older adults | Test; consider 13–14 px | Legibility | Very small | Layout of the 5-tab bar |
| P3-2 | P3 | "Warfare" short label | Newcomers | Test in the beta before any change | — | — | Primary navigation needs owner approval |
| P3-3 | P3 | "love" and "hope" rank Coping with Grief first | — | Optional keywords | — | Very small | — |

## 6. Recommended F3B scope and effort

**Recommended for F3B** (all small; no new features, content collections, fonts or navigation tabs): P1-1, P1-2, P1-3, P1-4, P1-5 (with clinical review of the hardship keywords), P1-6, P2-1, P2-2, P2-3, P2-4, P2-5 and P2-6.

**Estimated effort:** about one focused implementation milestone, done like DL milestones with checkpoints:
- the label and copy changes and the Foundations change: a few hours;
- the Today menu and the Novenas disclosures: a few hours each, including deep-link and accessibility checks;
- the search aliases: an hour plus the regression suites;
- the map sprite and the F1-13 check: an hour each.

**P0-1** should be decided with the clinical reviewer. If approved, it is a small change with new safety cases.

**Not recommended:** a homepage redesign, new navigation tabs, font changes, search architecture changes, or renaming the Journey or OCIA.

## 7. Human usability and accessibility testing plan

Extends `docs/beta-testing-plan.md` (tasks T1–T10) and P0-5; nothing is claimed until done.

| Who | Devices and technology | Tasks (in addition to T1–T10) | Pass criterion |
|---|---|---|---|
| 2 newcomers (no Christian background) | iPhone Safari; Android Chrome | "Find where to start learning"; "Find out what Catholics believe about Jesus" | Reach Foundations or the topic in ≤ 2 taps without help |
| 2 Protestants | Desktop Chrome | "Find the Catholic answer to *sola scriptura*" | First result or one tap |
| 2 OCIA participants | Phone | "Prepare for first Confession"; "Find what to do at Mass" | Find the companion and the guides |
| 2 practicing Catholics | Phone | "Read today's readings, then tonight's Examen"; "Find this Sunday's study" | Using the Today menu (after F3B) |
| 2 older adults (65+) | Phone at the largest system text size; tablet | Today, a topic, Find a Parish | No tap errors; text legible; the navigation labels understood |
| 1 VoiceOver user | iPhone Safari | Search (interim and final results announced), Today, a novena disclosure | Status announcements heard; disclosures operable |
| 1 TalkBack user | Android Chrome | Same, plus Find a Parish | Same |
| 1 low-vision user | Desktop, 200–400% browser zoom, Windows high contrast | A long topic, a lesson, Today | No horizontal scrolling; focus visible |
| Extended reading (2 people) | Phone and desktop | Read one Advanced lesson (20 minutes) and one Bible study | Comfort reported; no fatigue complaints about width or contrast |

**Safety tasks:** reviewer-led only (package 8). They are never given to beta testers in distress.

**Logging:** findings in the beta log, each classified P0–P3. Blockers are fixed before public release.

## 8. Release blockers (unchanged)

P0-1 to P0-9 in `docs/release-readiness.md` remain open (qualified reviews, permissions, privacy notice, human accessibility testing, hosting, parish pipeline, safety sign-off, multimedia review). **P0-1 in this audit** (search crisis line) is added for the clinical reviewer's decision. Nothing here closes a review.
