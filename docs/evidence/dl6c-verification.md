# DL6C verification: Liturgical Bible Study integration (2026-11-30)

All results below come from automated checks and a scripted headless Chrome audit (Chrome DevTools Protocol, axe-core). **No human, assistive-technology, theological or ecclesiastical review has taken place.** Nothing here should be read as one.

## What was built

| File | Purpose | Why a separate file |
|---|---|---|
| `app/bible-study/page.tsx` | The hub (server, prerendered, `noindex` while in development). It contains This Sunday, Browse, How to use and Resources. | The one approved route |
| `components/bible-study.tsx` | Client islands: `ThisSunday`, `BrowseStudies` and `StudyView` (the six parts), plus a cached JSON loader | Keeps study code out of every other page's bundle |
| `lib/bible-study.ts` | Pure selection functions: `studyOptions`, `findStudy`, `defaultOption`, `targetSunday`, `cycleOf`, browse groups and `scriptureLinks` | Shared by the build, the hub, the tests and the checks, without duplicating calendar logic (the calendar still decides the date, cycle and Masses) |
| `lib/bible-study.test.ts` | 11 unit tests | Same pattern as other `lib` tests |
| `scripts/bible-study/build-data.mjs` | Generates `public/bible-study/*.json` from `content/bible-study/` (`npm run bible-study:build`) | Same pattern as `public/liturgy` |
| `public/bible-study/` (10 JSON files) | `index.json` (one line per study, 4.1 KB gzip) and one file per season, with Ordinary Time split by year (largest 11.9 KB gzip) | Loads only the season needed |

**Edited:**
- `app/today/page.tsx`: a prominent link in "This Week's Bible Study";
- `app/explore/page.tsx`: a link on the Bible guide card;
- `app/topic/[slug]/page.tsx`: a card on 7 Scripture and Mass topics;
- `app/learn/studies/[subject]/page.tsx`: a card on Sacred Scripture;
- `content/search-entries.ts`: one entry with aliases;
- `content/index.ts`: `page:bible-study` in Saved;
- `scripts/checks/bible-study.mjs` and `package.json`.

**Not changed:**
- the homepage (its export is byte-identical);
- navigation tabs;
- the calendar;
- the study content (no studies added or edited).

No dependency, backend, account, external runtime API, storage, form or text field was added.

## Checkpoint verification

| # | Checkpoint | Verified | Result |
|---|---|---|---|
| 1 | Data generation and reading-set selection | Unit tests; `check:bible-study` sections 6–8 (stale-file check, file placement, links, secondary flags, selection on every in-scope date 2025–2031) | 10/10 tests; 6,466/6,466 checks |
| 2 | Hub and study presentation | Typecheck, lint and build; scripted audit on 11 pinned dates; browsing, deep links, rapid switching, failed and invalid data | All 11 dates correct, no console errors. Two defects found and fixed (below) |
| 3 | Navigation, search and Saved | `check:bible-study` section 9 (links, search, Saved, labels, no storage, built page carries no study data); safety, held, today and examination suites | 6,499/6,499 checks, then the full suite |
| 4 | Final regression and production export | Every suite, the tests, typecheck, lint, build, static export, and the accessibility and performance audit | Below |

**Combined steps:** at checkpoint 2 the full `npm run check` and `npm test` were not re-run. Typecheck, lint, build, `check:bible-study` and the browser audit were. Both were run at checkpoints 3 and 4.

**Defects found and fixed:**
- **Browse kept a stale study.** Opening a second deep link (`#study-…`) left the first study showing. Browse now takes the open study from the address, so links, choices and Back agree.
- **A wrong statement.** The USCCB-page note said "the last time this Sunday was celebrated". For L119 (2015) that is untrue, so it now reads "a year when this Sunday was celebrated".

**Improvement after screenshot review:** Browse listed about 80 Ordinary Time studies with "All years". The year filter now starts at the current liturgical year, or at the linked study's year, so a list holds at most about 40. "All years" remains one choice away.

**Mutation check:** removing the Palm Sunday rule or the scrutiny alternative from `lib/bible-study.ts` makes `check:bible-study` fail. Both were restored.

## Final regression (checkpoint 4)

| Suite | Baseline | DL6C |
|---|---|---|
| Unit tests | 73 | 84 (+11 Bible Study) |
| Safety searches | 70/70 | 70/70 |
| Held recordings | 72, 0 problems | 72, 0 problems (2,372 search entries) |
| Saints, learning, studies | 1,099 / 355 / 17,695 | unchanged, all pass |
| Liturgical calendar | 33,900 | 33,900 |
| Today | 9,035 | 9,035 |
| Prayer, examination | 583 / 125 | 583 / 125 |
| Bible Study | 4,349 | 9,055 |
| Pages | 531 | 532 (+ `/bible-study`) |
| Studies, saint profiles, prayer collections, prayers, lessons | 194, 37, 14, 48, 216 | unchanged |

Typecheck and lint are clean. `git diff --cached --name-only` is empty.

## Sunday selection, as tested in the browser

| Date (clock pinned) | Shown |
|---|---|
| Sun 2026-11-29 | First Sunday of Advent, Year B (today), L2 |
| Mon 2026-11-30 | Second Sunday of Advent, 6 December |
| Fri 2026-12-25 | Holy Family, Year B (L17-B) for Sunday, plus a "Today: The Nativity of the Lord" choice |
| Sun 2027-02-28 | Lent 3 B with "Which readings?": the readings of the day (L29) or the Year A scrutiny readings (L28), with the parish note |
| Thu 2027-03-25 | Easter Sunday B for Sunday, plus a "Today: Holy Thursday" choice |
| Sun 2027-05-09 | Two regional choices (Seventh Sunday of Easter, or the Ascension) with the regional note |
| Sun 2026-05-24 | Pentecost: Vigil, Extended Vigil (Vigil study) and Day (default) |
| Sun 2026-11-01 | All Saints (L667) replaces the Sunday |
| 2028-02-29 | First Sunday of Lent, Year C, 5 March |
| 2031-12-29 | Unsupported (2032): an explanation, the USCCB calendar and Browse still available |

**Midnight transitions:** at Saturday 23:59:57 the date became "(today)" at midnight. At Sunday 23:59:57 it moved to the next Sunday, without a reload.

**Selection check:** 457 dates (every Sunday and every in-scope celebration from 2025 to 2031), 15 of which offer the scrutiny readings and 14 of which are regional Ascension days. Every relevant option has a study.

## Accessibility (automated)

| View | axe (WCAG 2.2 AA) | Targets under 44 px | Overflow at 200% text | Heading skips |
|---|---|---|---|---|
| 390 light / dark | 0 / 0 | 0 | 0 | 0 |
| 1280 light / dark | 0 / 0 | 0 | 0 | 0 |
| `/today` 390 light / dark | 0 / 0 | — | — | — |

Further automated results:
- **Keyboard:** the season select works with arrow keys, and Tab reaches each study button with a visible focus ring. Enter opens the study, moves focus to its heading (`H3`, `tabIndex=-1`) and sets `#study-L14`.
- **Native controls:** radios in a `fieldset` with a `legend`, labelled selects and buttons with `aria-current`. A `role=status` region gives the study count and loading states.
- **No text inputs or forms:** 0 found.
- **Loading and errors:**
  - A missing `index.json` shows "could not be loaded", the USCCB calendar link and Try again.
  - An invalid season file shows the study error with Try again.
  - Failures are not cached.
- **Rapid switching:** 40 season and year changes followed by two quick choices showed the last study chosen.

These are automated results only. Testing with VoiceOver, TalkBack and real zoom is review item 12.8.

**Screenshots** (session scratchpad, not committed):
- `bible-study-390-light.jpg`, `bible-study-390-dark.jpg`, `bible-study-1280-light.jpg`, `bible-study-1280-dark.jpg`;
- `today-study-390-light.png`, `today-study-390-dark.png`.

## Performance and hosting

**Cold load of `/bible-study`** on a 390 px mobile viewport, with the cache disabled and the CPU slowed 4×; 4 runs per network profile (Chrome network emulation, not a real network):

| Profile | First contentful paint | This Sunday's study usable |
|---|---|---|
| Slow 4G | 660–724 ms | 2.22–2.25 s |
| 3G | 1.22–1.28 s | 4.55–4.68 s |

**What This Sunday loads:**
- `index.json`: 4.5 KB;
- the calendar year: 21.6 KB, shared with Today;
- one season file: 4.7 KB (Advent).

The largest season file is 11.9 KB gzip.

**Browse:**
- Choosing a season or year loads nothing.
- Opening a study loads its season file once.
- At most about 40 studies are listed at a time; never all 194.

**No Bible Study data on other pages:** no `/bible-study/` request on `/`, `/today`, `/search?q=bible` or `/topic/how-to-read-the-bible`. No app, component or lib file imports `content/bible-study`.

**Static export**, compared with an export of the DL6B commit built the same way:

| Measure | DL6B | DL6C | Change |
|---|---|---|---|
| Files | 14,363 | 14,380 | +17 (10 data files, 7 route files; 71.9% of 20,000) |
| Bytes | 164,852,269 | 165,495,386 | +0.64 MB |
| Homepage HTML and scripts (gzip) | 24,041 and 188,510 | 24,041 and 188,510 | Identical |
| `/today` HTML and scripts (gzip) | 17,729 and 191,531 | 18,098 and 191,535 | +369 B (the link card) and +4 B |
| `search.html` (gzip) | 500,982 | 501,241 | +259 B (one entry) |
| `/bible-study` (gzip) | — | HTML 13,908; scripts 191,059 | New |

No F2 work was done.

## Search (tested in `check:bible-study`)

All of these return `/bible-study` first:
- "Catholic Bible study", "Sunday Bible study", "Sunday Gospel study";
- "Liturgical Bible study", "Advent Bible study", "Lent Bible study";
- "Bible study Year A", "Bible study Year B", "Bible study Year C";
- "Sunday Mass preparation".

Existing results keep first place:
- "how to read the bible" → its topic;
- "advent" → `/topic/advent`;
- "lent" → `/topic/lent`;
- "daily Mass readings" → `/today`.

The 70 crisis and safety searches are unchanged.

## *Catena Aurea* provenance (review item 10.15, automated evidence)

**Method:**
- The Oxford volumes were taken from archive.org scans: Vol. III, *St. Luke* (Oxford: Parker, 1843; `catenaaureacomme03thom`) and Vol. IV, *St. John* (1845; `catenaaureacomme04thom`).
- Forty random 8-word phrases were taken from each isidore.co page and searched for in the scan text.

**Results:**
- Luke: 28 of 40 found.
- John: 21 of 40 found.
- Control (Matthew phrases against the Luke scan): 0 of 40.

Misses are consistent with OCR errors in the scans.

**Conclusion:** the isidore.co Luke and John text is the Oxford translation (public domain). The hub labels the link "Oxford translation, 1841–45". Item 10.15 still asks a copyright reviewer to confirm this and the linking question. It remains open.
