# DL2: Today with Christ verification (2026-11-29)

**Pages:** `/today` and the homepage card, on the production server (`next build` and `next start`). Testing used headless Chrome over the DevTools protocol, with the page clock pinned to each test date by a script injected before load, and Claude in Chrome.

**What these results are:**
- These are automated and scripted checks.
- **No human usability, accessibility or screen-reader test was performed** (review item 12.4, extended to Today).
- No liturgical or copyright review was performed (items 4.6, 10.11).

## 1. Representative dates (rendered text read back)

| Date (pinned clock) | Rendered on `/today` (header and readings) | Annual files fetched |
|---|---|---|
| 2026-12-02 Advent weekday | Advent Weekday, violet, Advent; First Reading Is 25:6-10a, Gospel Mt 15:29-37, no. 177; season link "Advent"; Sunday study: Second Sunday of Advent (no. 5) | 2026 |
| 2025-12-25 Christmas | The Nativity of the Lord, solemnity; four Masses each with roles and its USCCB page; holy day of obligation; study: Holy Family (no. 17) | 2025 |
| 2026-07-15 memorial | Saint Bonaventure, memorial; weekday Year II | 2026 |
| 2026-09-17 optional memorials | Weekday, "or the optional memorial of Saint Robert Bellarmine …; Saint Hildegard …" | 2026 |
| 2026-03-06 Lent Friday | Lenten Weekday; "A Friday of Lent: a day of abstinence from meat" | 2026 |
| 2027-03-19 St Joseph on a Friday of Lent | Solemnity; "the usual Friday penance does not apply today" | 2027 |
| 2026-03-31 Holy Week | Tuesday of Holy Week; "Lent, Holy Week"; season link "Holy Week"; study: Easter Sunday (references shown without roles: alternatives) | 2026 |
| 2026-04-05 Easter | Easter Sunday; nos. 42, 41, 46 (no roles: alternatives); Sunday obligation | 2026 |
| 2026-05-14 and 05-17 Ascension | Two province cards each day, with roles, numbers, obligations; standing note | 2026 |
| 2026-05-24 Pentecost | Vigil (roles), Extended Vigil (no roles), Day; red | 2026 |
| 2029-06-01 provisional | Provisional notice; "Lectionary no. 351 (calculated)", "References not yet available"; penance prefixed "Expected"; study: Corpus Christi, calculated | 2029 |
| 2026-12-31 civil year end | Seventh Day within the Octave; study reaches Sunday 3 January 2027 | 2026, 2027 (the only two-file case) |
| 2028-02-29 | Weekday, Ordinary Time, weekday Year II | 2028 |
| 2032-03-01 unsupported | "The calendar covers 2025 to 2031", USCCB readings calendar link | none |
| Homepage on 2026-11-29, 2026-05-14 and 2030-12-09 | "First Sunday of Advent · Advent · Sunday readings Year B"; "The Ascension of the Lord in five provinces; Saint Matthias, Apostle elsewhere"; provisional line for 2030 | one file each |
| Missing file (404) and invalid file (intercepted) | Today: "Today's calendar is temporarily unavailable", USCCB link, **Try again**. Homepage card: "could not be loaded", readings link still present | — |

**Further checks:**
- **The daily reflection link** appears only for the current date.
- **Saved:** a resource on Today was saved, appeared on `/saved`, and was removed again.
- **Navigation** marks Today as current on `/today`, on the Confession topic and on `/live`. `/live` returns 200.
- **Homepage keyboard order** after the search field: Today's Mass readings, Morning prayer, Liturgical calendar, Open Today with Christ, then Life's Greatest Questions.
- **Two actions to Mass and Confession:** Today (navigation), then the Live the Faith card's "The Mass, step by step" or "How to go to Confession". This is enforced by `check:today`.

**Date behaviour, covered by unit tests and DL1C:** local midnight, time zones (UTC−11 to UTC+14), daylight saving, refresh. The shared store re-checks the date at local midnight, whenever the page becomes visible and whenever it regains focus. That also covers a device time-zone change while the page is open, which is an assumption: it was not reproduced in a browser.

## 2. Accessibility (automated only)

- **axe-core 4.14.0** (WCAG 2.0, 2.1 and 2.2 A/AA): `/`, `/today`, `/today` on Ascension Thursday and `/find-a-parish`, at 390 and 1280 px, light and dark, disclosures open. **0 violations in 14 runs.**
- **Targets:** no link, button, select or disclosure under 44 px in the header, navigation or main content.
- **Headings:**
  - `/today` reads h1, h2 (the celebration), h2 for each part, h3 within. The celebration was an h3 on the first run and was corrected.
  - The homepage reads h1, h2 (Today with Christ), h2 (Life's Greatest Questions) and onward.
- **200% text (root font size):**
  - `/today`: no overflow at 390 or 1280 px.
  - **Header fixed:** `/find-a-parish` at 1280 px went from 313 px of overflow in DL1C to 0. The navigation now wraps instead of overflowing.
  - The homepage still overflows by 52 px at 1280 px. The cause is the existing "Explore the Faith" four-column card grid (the Spiritual Warfare card's chevron), not the header or the Today card. That section is outside DL2 and is recorded for F3.
- No console errors in any run.

## 3. Performance (headless Chrome, 390 px, cache disabled, 4× CPU slowdown, production server with gzip, 4 runs each)

| Page and profile | First contentful paint (each run) | Today information ready (each run) |
|---|---|---|
| `/` Slow 4G | 636 / 652 / 640 / 696 ms (median 646) | 1,946 / 1,959 / 1,949 / 1,995 ms (median 1,954) |
| `/` 3G | 1,320 / 1,188 / 1,212 / 1,176 ms (median 1,200) | 4,246 / 4,046 / 4,070 / 4,040 ms (median 4,058) |
| `/today` Slow 4G | 656 / 716 / 716 / 656 ms (median 686) | 1,994 / 2,005 / 2,006 / 1,966 ms (median 2,000) |
| `/today` 3G | 1,076 / 1,236 / 1,244 / 1,268 ms (median 1,240) | 4,064 / 4,051 / 4,055 / 4,096 ms (median 4,060) |

The hero and search paint first; the card fills in when the year's file arrives. Each page fetches one annual file of 21.6 KB.

**Static export, compared with the DL1C commit built the same way:**

| Measure | DL1C | DL2 |
|---|---|---|
| Files | 14,181 | 14,188 (+7, the `/today` page files) |
| Bytes | 156,870,862 | 157,386,745 (+0.52 MB, mostly the new page and the navigation in every page's data) |
| All JavaScript | 1,826,275 | 1,866,871 (+40.6 KB) |
| Homepage JavaScript | 597,621 B (183,810 gzip) | 608,254 B (187,898 gzip): **+4.1 KB gzip** |
| `/today` JavaScript | — | 609,816 B (187,556 gzip) |
| Search page (gzip) | 477,517 B | 477,912 B (+395 B: two new search entries) |
| Find a Parish JavaScript | 607,347 B | 607,427 B (navigation change only) |

`next build` takes 6.9 s for 502 pages.

**For F2:** the homepage card waits about 2 s on slow 4G and 4 s on 3G for its year file, after about 150 KB of shared JavaScript. A static "today" line built at export time cannot be used, because the date must be the visitor's own. F2 could inline a small "this month" slice or preload the current year's file.
