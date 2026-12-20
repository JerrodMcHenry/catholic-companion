# Final product stabilization (2026-12-19)

The record of the read-only product acceptance audit (Phase 1), the cleanup that followed it (Phase 2) and the final
accessibility correction of page titles under enlarged text. Automated
checks and simulated journeys are reported as what they are: no screen reader, real device or human usability test
was used, and nothing here is qualified, human or ecclesiastical review.

## Starting state

- HEAD `7dd9ba0`, working tree clean, nothing staged; source checksum `c09b157e96fdc4aa`.
- 265 topics, 17 categories, 699 built pages; nine primary destinations (Home, Today, Mass, Learn, Defend, Pray, Live,
  Spiritual Warfare, Parishes).
- Review register: **319** items (packages 1–12), every one *Not started*. The audit's "320 entries, one held" was a
  miscount: 320 is the CSV's line count with its header, and "held" and "deferred" appear in other columns (beta,
  public, content), not in the status column.

## Corrections

| Finding | Correction |
|---|---|
| P1: the Sacraments page listed six sacraments | `/category/sacraments` also lists `bishops-priests-deacons`, in the Catechism's order (before Marriage), labelled "Holy Orders" through the card's existing eyebrow. The topic, its route and its Church category are unchanged; no new text. |
| P1: `/learn` duplicate id and a skipped heading | The Connected Faith Journeys card's heading is now `faith-journeys-title` (it shared `understand-title` with the section heading); `/learn/faith-journeys` links back to it. In Go Deeper, the Advanced Catholic Studies card is an h3 (it sits directly under the section's h2) and its part labels h4; styles unchanged. |
| P2: search duplicates | `search()` lists each address once, at its best rank (`lib/search.ts`). Every entry stays indexed, so no alias is lost; `#anchor` addresses stay distinct. |
| P2: search aliases | Through the existing `searchCorrections` table: "10 Commandments"; humility (virtues, capital sins); "Catholic Bible", "Protestant Bible", "Catholic vs Protestant Bible"; Spanish names (Rosario, Santo Rosario, Bautismo, Virgen María, and "Padre Nuestro" among the Our Father's names). "Misa" is weighted as context on `/mass`, so the Spanish participation guide stays first for it (as `check:mass` requires) and `/mass` follows. Results stay English pages; nothing implies a translation. |
| P2: the Creed | The Creed topic links to the Apostles' Creed text to pray (`/prayer/essential-prayers#prayer-apostles-creed`, by `prayerHref`) and lists the Creed at Mass (`mass-creed`) among its related topics. No text is duplicated. |
| P2: the map attribution over "Show all results" | The button now sits below the map instead of over it; the map's container grows by that row (3.25rem), so the map keeps its size. The attribution is untouched and whole. |
| P2: `/start` overflow at 768px, 200% text | Root cause: the media card's thumbnail is 10rem wide (320px at 200% text) and could not shrink in a 212px card. The card may now wrap (text needs at least 3rem beside the thumbnail) and the thumbnail is capped at the card's width. At normal text sizes no card wraps (816 cards checked at nine widths). |
| P2: no Parishes regression tests | A Parishes suite in `check:browser` (below). |

### Scope reconciliation

The Phase 2 report said "six of seven P2 corrections". That miscounted: Padre Pio was a **P3** finding, not a P2. Against
the approved scope:
- **P1:** both corrected (the Sacraments page; `/learn` ids and headings).
- **P2:** all seven approved items corrected (search duplicates; English aliases; Spanish aliases; the Creed; the map
  attribution; the `/start` overflow; Parishes regression tests).
- **P3:** "padre pio" investigated and deferred, as the brief allowed (below). It needs no further work.

### Padre Pio (P3: investigated, deferred)

"padre pio" matched three unrelated resources by ordinary word rules: the exact word "Pio" (a presenter's name) and
the prefixes "Pioske" and "pious". A general correction would mean dropping three-letter prefix matching, which
search-as-you-type relies on ("ros" → rosary). A query-specific exception was not allowed, so the issue is
deferred. Since "Padre Nuestro" became one of the Our Father's names, the Our Father now lists first for this query.
There are still three unrelated results, as before.

## Earlier maintenance findings

- **Crisis and pastoral links:** every link in the crisis notices (988, 911, 988lifeline.org, Find a Helpline) is
  inline in a sentence. Each is keyboard reachable with a visible 3px focus ring, and each is 20px tall. WCAG's target
  size criterion exempts inline links, and there is no standalone critical action, so nothing was changed. A qualified
  accessibility reviewer may still prefer larger crisis targets.
- **Release readiness:** the authoritative Phase 8 inventory already states "216 lessons in 17 subjects". The dated
  E1 table still read "framework only", so a dated note marks it superseded. The academic-review blocker (P0-12) is
  unchanged.
- **Spiritual Life category:** `/category/spiritual-life` is built and says its topics are still being written. No
  page, search entry or sitemap leads to it, so it has no user-facing effect and was left alone.

## Search benchmark

`npm run check:search-benchmark` keeps the audit's 107 queries and expected pages unchanged.

| | Audit | Now |
|---|---|---|
| Intended page first | 85 | 90 |
| Intended page in the top three | 96 | 100 |
| Median results | 25 | 24 |
| Queries with a page listed twice (top ten) | 2 | 0 |

- **Regressions:** none. No query ranks its page lower than at the audit.
- **Misspellings:** all seven still rank first.
- **Spanish:** "rosario", "padre nuestro", "bautismo" and "virgen maría" now open the right page first.
  - "misa" lists the Spanish guide, then `/mass`.
  - "misa en español" still lists the Spanish guide first.

Seven queries still miss the top three. In five, the expected pattern names a page that doesn't exist, though the
content does (shown here; the expectations are left unchanged):

| Query | First result |
|---|---|
| "beatitudes" | `what-did-jesus-teach`, which quotes all eight |
| "precepts of the church" | `/start#daily-life`, which lists them |
| "catholic bible vs protestant bible" | `catholic-bible-books`, the intended page; the audit's pattern did not match its address |
| "pornography" | `sexuality` |
| "how do i become catholic" | `how-to-become-catholic` (the pattern expected `/start`, now fourth) |

The other two:
- "doubt" opens `feeling-far-from-god`; there is no page on doubt itself.
- "padre pio" has no matching page (above).

Counting those five as found, 105 of 107 queries (98%) reach their content in the top three. The other two are
subjects with no page of their own.

## Parishes regression suite

The suite tests the app's behavior, not any parish's information. Church data comes from OpenStreetMap and this app
never confirms it.

- **Its own headless browser,** with software WebGL so the real map renders.
- **No third-party traffic:**
  - the third-party map style (OpenFreeMap) is answered with a local stand-in, or refused to test a map failure;
  - locations are emulated;
  - the church data is the export's own;
  - the test asserts that no request carries the location and that nothing leaves the site except the (intercepted)
    style.
- **Covered:**
  - the page before a search: the MassTimes.org fallback and the data disclosure, with no typed place search;
  - location allowed: results, one marker per church, directions and Show on map for each, nearest first;
  - the warnings: confirm details, "not necessarily a parish", "not verified by any diocese";
  - marker → list selection and focus, and Show on map → marker;
  - markers out of the Tab order, visible focus through the results, and Directions from the keyboard;
  - the attribution whole and clear of "Show all results" at 320, 375, 390, 430, 768 and 1280px, light and dark, and
    at 390px with 200% text;
  - location refused, location unavailable, location timed out, and no churches nearby;
  - the church data failing, then a successful retry;
  - the map failing, with the list standing alone.
- **Location timeout:** the app gives up after 10 seconds. Waiting that out would make the run slow and dependent on
  timing, so for one page load the browser's location call is replaced by one that reports the standard TIMEOUT error
  at once. This tests the app's handling of a timeout (its message, the retry invitation and the MassTimes.org
  fallback), not the browser's own timer.

## Validation

All of the following passed on the final tree:
- TypeScript;
- lint: 0 errors; 1 warning, which predates this phase (`scripts/checks/browser.mjs`, the protocol reply handler);
- unit tests: 121 of 121;
- build and static export verification;
- `npm run check`: every content check, including the new search benchmark;
- `npm run check:browser`: 1,425 of 1,425, in 11 suites, with no known exceptions left.

Rendered pages were checked at widths from 320 to 1440px, in light and dark, with 200% text, by keyboard and without
JavaScript. Only the corrected pages changed:
- Sacraments grew by 112px at 390px;
- Learn's skipped heading is gone;
- every other destination keeps its height and links.

The audit's ten simulated journeys give the same taps and scrolling. The Creed now reaches its prayer on the first
screen.

### After the final accessibility correction

Each command ran on its own, with its output sent to a file and its exit status captured directly (no pipes):

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run lint` | 0 | 0 errors; 1 warning, which predates this work (`scripts/checks/browser.mjs`, the protocol reply handler) |
| `npm test` | 0 | 121 of 121; none skipped |
| `npm run build` | 0 | |
| `npm run export:verify` | 0 | Export verified |
| `npm run check` | 0 | every content check |
| `npm run check:search-benchmark` | 0 | 107 of 107 hold their accepted rank |
| `npm run review:register` | 0 | 319 items, regenerated with no change in `docs/review` |
| `npm run check:browser` | 0 | 1,801 of 1,801 in 12 suites, including page titles (375) and Parishes (33) |

The search benchmark is unchanged by this correction:
- **Strict, against the audit's unchanged expectations:** the intended page is first for 90 of 107 queries and in the
  top three for 100 of 107 (93%).
- **Counting the five pattern mismatches as found** (the right content ranks first, but the expectation names another
  address): 105 of 107 (98%).

These are separate measures, and only the first meets the expectations as written.

One browser run during development stopped two suites with a protocol timeout. It happened while extra diagnostic
browsers were running beside the suite. Run alone, as here, nothing timed out.

## Final accessibility correction: page titles under enlarged text

Phase 2 verification found titles beside artwork breaking into fragments at 200% browser zoom or with 200% text. The
owner approved a correction.

### Three kinds of enlargement

They lay pages out differently, so each is tested on its own:
- **Browser zoom (200%):** the page gets half as many CSS pixels, so a 390px phone lays out like a 195px one and the
  breakpoints move. It is emulated by that effect: a CSS viewport half as wide at twice the pixel density.
- **Page text at 200%:** the root font size doubles but the breakpoints do not move, so twice the text has to fit the
  same layout (as with text-only zoom).
- **A larger default font (32px):** set in the browser's settings, so it moves the rem breakpoints with the text.

### Root cause

Each title sat in a fixed slot beside its artwork. The slot did not grow when the text did:
- **`/learn`:** the header is a flex row whose figure could not shrink. Its caption grew with the text, leaving the
  title 43px (at zoom) or 86px (with 200% text) for "Learn the Faith".
- **`ArtHeader`** (Sacraments and other categories, Live, Pray, Spiritual Warfare, the Mass, topics, prayers, studies,
  apologetics subjects): a two-column grid from 640px gave the artwork a fixed 13rem or 16rem column. That is 416 or
  512px with 200% text, leaving the title a narrow strip (94px for "Spiritual Warfare" at 768px).
- **Home** (from 1024px): a fixed 22rem or 26rem artwork column did the same with 200% text (272px for "Discover the
  Catholic Faith").
- **`/start` and `/apologetics`:** the title flows beside floated artwork, and its line boxes shrink to whatever room
  the float leaves. `/start` broke "Companion" even at 320px with normal text.
- **`/prayer/[slug]`:** the title shares a row with the Save button. "Sacraments" broke at 320px with normal text, and
  longer words broke with enlarged text.

Overflow checks could not see this: nothing became wider than the screen, because body text may break anywhere
(`overflow-wrap: anywhere`, added on 2026-12-12 to prevent overflow).

### Correction

Each title now claims a minimum share of the line in units that grow with the text. When that share isn't available,
the artwork or button moves below the title instead of squeezing it. No font size was reduced, no overflow is hidden,
and no artwork, caption, attribution or alternative text was removed.

| Where | Change |
|---|---|
| `ArtHeader` (`components/artwork.tsx`) | A wrapping flex row: the title needs at least 18rem beside the work (13rem or 16rem wide, as before). On phones the work is below the title, as before. |
| `/learn` (`app/learn/page.tsx`) | The header row may wrap; the title needs at least 10rem. |
| Home (`app/page.tsx`) | From 1024px, a wrapping flex row; the words need at least 24rem beside the work (22rem or 26rem wide, as before). |
| `/start`, `/apologetics` | The title is a block that avoids the float and is at least as wide as its longest word, so it moves below the work when that word does not fit beside it. In a header narrower than 14rem it always goes below, and a word longer than the whole column may break rather than overflow. |
| `/prayer/[slug]` | The title row may wrap: the Save button moves below the title only when the title's longest word cannot fit beside it. |

These titles (on `/start`, `/apologetics` and the prayer pages) use `overflow-wrap: break-word` instead of the
inherited `anywhere`, so that their minimum width counts whole words. Words still break when they alone are wider than the column.

### Normal text sizes

The layouts are unchanged, except where a word was already splitting:
- **`ArtHeader`:** the work stays beside the title in all 104 header layouts measured at 640, 768, 1024 and 1280px.
  These were every category, prayer and apologetics subject, a third of the topics, and the Mass, Studies, Pray and
  Live.
- **Home:** the work stays beside the words at 1024, 1280 and 1440px.
- **`/start` and `/apologetics`:** the same title lines in the same position at 390, 768 and 1280px (and at 320px for
  `/apologetics`).
- **Two pages change at 320px,** where a word had split at normal size:
  - on `/start` the title now sits below the work;
  - on `/prayer/eucharist` the Save button moves below the title.

  The Save button stays beside the title in the other 55 prayer-page layouts (14 prayer pages at 320, 390, 768 and
  1280px).

### Measured before and after

The same measurement ran on the build before and after the correction: 14 pages under 13 conditions, 182 title
layouts. It compares each title's widest word with the title's width.

| | Before | After |
|---|---|---|
| Titles narrower than their widest word | 22 | 15 |
| `/learn` title width at 390px with 200% text | 86px | 326px (the full column) |
| Spiritual Warfare at 768px with 200% text | 94px | 558px |
| Home at 1280px with 200% text | 272px | 1,184px |
| Horizontal overflow | 0 | 0 |

The 15 remaining are all at 195px (zoom) or with 200% text on a 390px phone. In each, one word in a 2.5rem or 3rem
title ("Sacraments", "Companion", "Foundations", "Discover", "Catholic") is wider than the entire column. Only smaller
text could keep such a word whole, and the brief rules that out. Those words break inside the full-width title instead
of a narrow strip. This measurement looks at the title's box, not its lines, so it does not see the float and Save
button cases; the permanent check below does.

### Permanent regression check

The `page titles` suite in `npm run check:browser` reads the rendered lines of each title, not its text or its overflow.
It fails if a word is split across lines when that word alone would fit the content column. It covers:
- the nine destinations, the OCIA Companion, Sacraments, a study, a topic and a prayer;
- 320, 390, 768 and 1280px at normal size;
- 200% browser zoom at 390, 768 and 1280px;
- 200% page text and a 32px default font at 390, 768 and 1280px;
- that the header artwork and its alternative text remain, as at normal size.

The checks name no title, so they follow content changes. On the build before the final changes it found the `/start`,
`/apologetics` and prayer-page cases that the box measurement had missed.
