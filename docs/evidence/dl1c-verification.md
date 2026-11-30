# DL1C: calendar page verification (2026-11-29)

**Page:** `/liturgical-calendar`, on the production server (`next build` and `next start`). Testing used Chrome (Claude in Chrome) and headless Chrome over the DevTools protocol.

**What these results are:**
- These are automated checks and scripted browser tests.
- **No human accessibility test and no screen-reader test was performed** (review item 12.4).
- No qualified liturgical review was performed (item 4.6).

## 1. Representative dates (rendered text read in the browser)

| Date | Expected (source evidence) | Rendered |
|---|---|---|
| 2026-11-29 | First Sunday of Advent, violet, Year B, Lectionary 2, Sunday obligation (LY2027 p. 13) | As expected |
| 2025-12-25 | The Nativity of the Lord, solemnity, four Masses (Vigil 13, Night 14, Dawn 15, Day 16) with per-Mass USCCB links | As expected. The obligation line was not read in the browser; the data's holy-day status is covered by the fixture |
| 2026-02-18 | Ash Wednesday, violet, no. 219, fasting and abstinence | As expected; no misleading "weekday" rank (fixed during testing) |
| 2027-03-19 | St Joseph, solemnity, on a Lenten Friday: "the usual Friday penance does not apply" | As expected |
| 2026-04-03 | Good Friday, red, no. 40, fasting and abstinence; season "The Paschal Triduum" | As expected (wording "week 6" removed during testing) |
| 2026-04-05 | Easter Sunday, Lectionary 42, 41 and 46, Sunday obligation | As expected |
| 2026-05-14 | Two cards: five provinces, Ascension, holy day, no. 58. All other provinces: St Matthias, "Not a holy day of obligation in these provinces", no. 564 | As expected |
| 2026-05-17 | Two cards: five provinces, Seventh Sunday of Easter, no. 59. All other provinces: Ascension, no. 58. Both a Sunday obligation | As expected |
| 2026-05-24 | Pentecost, red; Vigil (62), Extended Vigil, Day (63), each with its USCCB page | As expected |
| 2025-11-02 | All Souls on a Sunday; "violet, white or black"; nos. 668 and 1011–1016 | As expected; the rank shows "Commemoration" (corrected during testing from "Solemnity") |
| 2027-04-05 | The Annunciation, "Moved here from Thursday, March 25, 2027" | As expected |
| 2028-02-29 | Ordinary Time weekday, week 8, weekday Year II, no. 348 | As expected |
| 2028-12-02 | Last verified date: Saturday of week 34, BVM optional memorial, no. 508, "Matches the official…" | As expected |
| 2028-12-03 | First provisional date: provisional notice; First Sunday of Advent; "Lectionary no. 1 (calculated)"; "References not yet available" | As expected |
| 2030-12-09 | Provisional; the Immaculate Conception moved from 8 December; "Obligation not established … Ask your parish or diocese" | As expected; not presented as settled |
| 2032-01-01 | "This calendar covers 2025 to 2031", with the USCCB readings calendar link; the grid stops at December 2031 and the next-month button is disabled | As expected |
| 2029 file missing (HTTP 500 in the test) | "The calendar for 2029 is temporarily unavailable", Try again, link to the date's readings; the grid shows no colours | As expected. After the file was restored, **Try again** loaded the year |
| 2030 file invalid (one day only) | Treated as unavailable | As expected |
| `?date=2026-02-30` | "“2026-02-30” is not a valid date, so today is shown." | As expected |

The test files were restored afterwards, and `npm run check:liturgy` confirmed that every annual file matches a fresh build.

## 2. Date handling and navigation

| Behaviour | Method | Result |
|---|---|---|
| Local date, not UTC | Unit tests in Los Angeles, Honolulu, New York, Kiritimati (UTC+14) and Pago Pago (UTC−11) time zones (`lib/liturgical-day.test.ts`) | Pass |
| Daylight saving (8 March, 1 November 2026) | Unit tests, including the repeated hour | Pass |
| Arrow keys, Home, End, PageUp, PageDown; crossing a month, a civil year (December 2026 to January 2027) and a liturgical year | Scripted key events in Chrome | All moves correct; one tab stop; the live region announced "January 2027" |
| Selecting a date | Click or Enter | `aria-pressed`, the heading, the live announcement ("Selected Saturday, January 30, 2027…") and the address all update |
| Browser refresh | Reload with `?date=` | The chosen date is kept |
| Today | Button | Returns to today and clears the address |
| Page left open across midnight | Clock moved forward one day in the page, then a `visibilitychange` | Following today: moves to the new day. A chosen date: kept, while the "today" marker moves |
| Rapid year changes (seven in a row) | Scripted select changes | The final year's grid and labels are correct |
| A time-zone change while the page is open | Not tested in the browser (it cannot be emulated mid-session). The page recomputes the date on each wake-up, using the device's current zone | Assumption, partly covered by unit tests |

## 3. Accessibility (automated only)

- **axe-core 4.14.0** (WCAG 2.0, 2.1 and 2.2 A/AA rules) on 5 page states (Advent Sunday, Ascension Thursday, the provisional 2030 date, Good Friday, unsupported). Each was tested at 390 and 1280 px, light and dark, with every disclosure open: **0 violations in 20 runs** (33 passing rules each).
- **Targets:** at 390 px, every link, button, select and disclosure in the page's main area is at least 44 px. Day buttons were 43 px wide on the first run; corrected.
- **Text zoom** (root font size 200%):
  - no horizontal overflow at 390 px;
  - at 1280 px the existing global header overflows by 313 px. It does so identically on `/find-a-parish` and `/topic/advent`, so this is a pre-existing header behaviour under this approximation (real browser zoom switches to the mobile layout). Not changed: navigation is outside DL1C.
- No console errors in any run.
- **Semantics:**
  - native table with column headers (full weekday names in `abbr`);
  - native buttons and selects with labels;
  - one polite live region;
  - headings for month and day;
  - colour always with a written name.
- **Not done:** VoiceOver, TalkBack, keyboard-only use by a person, real browser zoom, or Windows High Contrast. These are review item 12.4.

## 4. Performance (headless Chrome, 390 px, cache disabled, 4× CPU slowdown, 4 runs per profile, every run shown)

**Measured on:** the production server (gzip), `/liturgical-calendar?date=2027-03-19`. "Ready" means the grid shows its colours and the day's details are shown.

| Profile | Ready (ms), each run | Median | Select a date in the same year | Next month | Change year (one file fetched) |
|---|---|---|---|---|---|
| Slow 4G (150 ms, 200 KB/s) | 1,994 / 2,032 / 2,004 / 2,025 | 2,015 | 18 ms | 15 ms | 332 ms |
| 3G (300 ms, 94 KB/s) | 4,127 / 4,097 / 4,078 / 4,122 | 4,110 | 15 ms | 14 ms | 671 ms |

**Transfer for one load:**
- HTML 7.3 KB;
- JavaScript 152 KB in 8 files, of which only 9.2 KB gzip is the calendar's own chunk (the rest is shared by every page);
- one annual file of 21.6 KB.

No other year file is requested.

For comparison, the DL0 baseline for the search page was 4.26 s on slow 4G and 8.61 s on 3G (a different page). F2 is not part of DL1C.
