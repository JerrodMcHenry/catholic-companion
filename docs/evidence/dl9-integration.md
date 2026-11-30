# DL9 evidence: Daily Catholic Companion final integration and verification (2026-11-30)

Everything below comes from automated checks, scripted link analysis and a scripted headless-Chrome audit, run against a local production build. **The walkthroughs are scripted, not user research. No human, assistive-technology, theological, pastoral, liturgical, canonical or copyright review has taken place, and no ecclesiastical approval is claimed.**

## 1. Baseline reconciliation (checkpoint 1)

| Item | Expected | Found | Note |
|---|---|---|---|
| Application pages | 534 | 534, then **538** | +4 DL9 topics |
| Topics | 238 | 238, then **242** | 201 teaching topics plus 37 saint profiles; the "238 teaching topics" in the brief includes the profiles. DL9 adds 4 teaching topics (205) |
| Saint profiles | 37 covering 43 people | 37 covering 43 | |
| Advanced Studies | 216 lessons, 17 subjects | 216, 17 | |
| Foundations units | 10 | 10 | |
| Bible studies | 194 | 194 | |
| Prayers / collections | 48 / 14 | 48 / 14 | |
| Novenas / devotions / journeys | 8 / 12 / 7 | 8 / 12 / 7 | |
| Unit tests | 93 | 93, then **93** | One test removed with `cycleOf`; one added for the regional Ascension |
| Static export files | 14,394 | 14,394, then **14,418** | +24: 4 topic routes × 6 files |
| Held recordings | 72 | 72 | `docs/release-readiness.md` P1-8 still said 64; updated |
| Crisis-search cases | 70 | 70/70 | |

**Git state at the start:** commit `81ae2c4` (DL6C and DL7). The DL7 closeout and DL8 work was still uncommitted in the working tree, and the baseline includes it.

## 2. The four foundational topics (checkpoint 1)

**Confirmed gaps:** no topic had Christmas, the Epiphany, the Ascension or Pentecost as its subject. They appeared only as keywords: Christmas in `incarnation`, `advent`, `liturgical-year` and `holy-days-of-obligation`; the Ascension in `holy-days-of-obligation`; Pentecost in `who-is-the-holy-spirit`, `confirmation`, `salvation-history` and a Mass-part topic; the Epiphany nowhere.

**Added** to `content/topics/church-year.ts` (category The Church Year): `christmas`, `epiphany`, `ascension` and `pentecost`.
- Each is concise: a summary plus 4–5 points, Catechism and Scripture references, the existing Universal Norms and Directory documents, and related topics.
- No new resources.
- Every quotation was checked against the Universal Norms on the Liturgical Year (catholicculture.org: 7, 23, 25–26, 32–35, 37–38) and the Catechism on vatican.va (525–526, 528, 535–537, 659–664, 731–732, 456–460, 1830–1832).

**Corrections made while writing:**
- The Ascension provinces were first written with "Newark" from memory. They now match the calendar data exactly (Boston, Hartford, New York, Omaha, Philadelphia), and `check:journeys` enforces it.
- A Catechism page code was corrected (456–460 is on `__P1J`).
- The two Epiphany references were merged onto one page link, as the content rules require.

**Integrated:**
- the Christmas, Easter and Pentecost journeys (teaching and moment links);
- Today's "This season" chips (Christmas Time and the Epiphany; the Ascension and Pentecost in Easter Time);
- the topic pages' journey cards;
- search: "Christmas", "Epiphany", "Ascension" and "Pentecost" each return their topic first; "is Ascension a holy day of obligation" keeps `holy-days-of-obligation` first.

**Theological care:**
- Pentecost is "the last day of Easter Time, not a separate season".
- The Pentecost novena "is a recommended practice, not an obligation, and does not change the liturgy of the day".
- Christmas is distinguished from the civil holiday.

## 3. Cross-feature integration (checkpoint 2)

**Link integrity:** a scan of the production build (`.next/server/app`, 537 HTML pages, 11,066 internal links) found **0** links to missing pages and **0** missing in-page anchors. Anchors created in the browser, such as `#study-…` and `#journey-…`, are covered by `check:bible-study` and `check:journeys`.

**Feature-to-feature links:** before DL9, Live the Faith did not link Bible Study, the calendar or the journeys; the Prayer Companion's Scripture page did not link Bible Study; and Novenas and Devotions and Bible Study did not link the journeys. Added:
- Live the Faith: "Sunday Bible study" on the Prayer Companion card; "Liturgical calendar" and "Seasonal journeys" on The Catholic Calendar card;
- Prayer Companion: a Bible Study card beside the journeys; a Bible Study link in Praying with Scripture → Meditating on the Gospels;
- Novenas and Devotions → journeys; Bible Study → journeys.

**Not changed:** the homepage and global navigation. Find a Parish links Today and Live the Faith; that is enough for its purpose.

## 4. Calendar consistency (checkpoint 2)

**One authority:** every date-aware feature reads the calendar files through `lib/liturgical-day.ts` (`useDay`, `loadYear`). That covers Today, the calendar page, Saint of the Day, Bible Study, Novenas (the movable feasts) and the journeys.

**Defect fixed:** Bible Study's Browse filter computed the Sunday cycle itself (`cycleOf`, from the Sunday on or after November 27). It agreed with the calendar on every date, but it was a second source. Browse now takes `sundayCycle` from the calendar day. `cycleOf` and its test were removed, and `check:bible-study` now fails if such arithmetic returns. The check count fell from 9,063 to 6,508 because the per-date comparison is no longer needed.

**Defect fixed: the regional Ascension, inconsistent across features.**
- **Before:** on Ascension Thursday (2027-05-06) the Saint of the Day card said "Today the Church keeps … The Ascension of the Lord". On the Seventh Sunday of Easter (2027-05-09) it said "Seventh Sunday of Easter". It always showed the first regional entry (the five Thursday provinces). Meanwhile the journeys page showed the calendar's main celebration (the Ascension on Sunday), and Bible Study selected the Thursday-province study first.
- **Now:** Saint of the Day and the journeys name both celebrations, "… or …, depending on your province" (`regionalTitle` in `lib/saint-of-the-day.ts`), as Today's header already did with its two regional cards. Bible Study still offers both, and selects the practice of most U.S. provinces first.
- Unit tests were added for both. Wording review: item 4.13.

**Browser audit across features** (Today, its chips, Saint of the Day, journeys "Now", Bible Study "This Sunday", Novenas "Now", and the calendar page), with the clock pinned:

| Date | Result |
|---|---|
| 2026-12-24 / 25 | Advent then Christmas in every feature; day 9 of the Christmas novena, then none; Bible Study offers "Today: The Nativity" plus Holy Family on Sunday |
| 2026-12-31 / 2027-01-01 | Octave day 7, then Mary, Mother of God (holy day); the journey stays Christmas across the civil year |
| 2027-02-09 / 10 | Ordinary Time, then Ash Wednesday (fasting line, Lent journey) |
| 2027-02-28 | Lent 3 B; the scrutiny choice in Bible Study (DL6C) |
| 2027-03-25 / 26 | Holy Thursday (Lent until evening; the Holy Week journey), then Good Friday (Triduum; day 1 of the Divine Mercy novena) |
| 2027-03-28, 04-04 | Easter (novena day 3); Divine Mercy Sunday |
| 2027-05-06 / 09 | Both regional celebrations named everywhere after the fix; Sunday is day 3 of the Holy Spirit novena and in the Pentecost journey |
| 2027-05-16 | Pentecost in every feature; the novena has ended |
| 2028-03-19 / 20 | Sunday of Lent, then St. Joseph (transferred): Saint of the Day shows the solemnity; the novena kept March 10–18 (DL7 closeout) |
| 2028-10-01 | Sunday replaces St. Thérèse; no saint is claimed |
| 2030-12-25 | Provisional year: "Expected:" obligations, status notice |
| 2032-03-01 | Unsupported: each feature explains and still allows browsing |
| Midnight, 2027-05-15 → 16 | The journeys hub and Today move from "Easter Weekday" to Pentecost Sunday without a reload |

**No console errors on any date.** The novena and journey wording keeps devotional preparation apart from the liturgical celebration.

## 5. End-to-end walkthroughs (checkpoint 3; scripted)

Shortest click paths from the homepage through the built site's links (including the header), plus a reading of each page:

| # | Person | Path | Clicks | Friction | Action |
|---|---|---|---|---|---|
| 1 | New to Christianity | Home → Who is Jesus? | 1 | None | — |
| 2 | Non-Catholic exploring | Home → What do Catholics believe → The Church | 2 | Several similar entry points (F1-06/07) | F3 |
| 3 | Considering conversion | Home → How to become Catholic | 1 | None | — |
| 4 | OCIA participant | Home → Live the Faith → Journey (/start#ocia) | 2 | The OCIA companion is labelled "Journey" in some places and "I'm in OCIA" in others | F3 labels |
| 5 | Newly received | Home → Live the Faith → /start#new-catholic | 2 | As above | F3 |
| 6 | Daily prayer | Home → Today (or Morning prayer) | 1 | Today is long on phones (about 6,400 px at desktop width) | F3: consider collapsible parts |
| 7 | Preparing for Sunday Mass | Home → Today → This Week's Bible Study (or Live the Faith → Bible Study) | 2 | Before DL9 Bible Study was not on Live the Faith | Fixed |
| 8 | Parish Bible study | Live the Faith → Bible Study → How to use | 2 | None | — |
| 9 | Returning to Confession | Home → How to go to Confession (1), or Live the Faith → Examination of Conscience → "First Confession, or coming back" (2) | 1–2 | None | — |
| 10 | Grief, anxiety, hardship | Faith & Life (header) → the prompt (2); Seasons of life prayers (2) | 2 | The Faith & Life prompts are clear; Novenas "For life's circumstances" also reachable from Faith & Life | — |
| 11 | Finding a church | Home → Find a Parish | 1 | Find a Parish has few onward links | Acceptable; F3 may add "Mass and Confession" links |
| 12 | Advanced theology | Home → Discover → Advanced Catholic Studies | 2 | None | — |
| — | Novenas, journeys, calendar, saints | ≤ 2 clicks each | | | |

**Pages with only global navigation:** Saved, Search and the Resources directory. Their content is generated in the browser by design.

## 6. Search and Saved (checkpoint 3)

**Search:** 45 ordinary queries checked. Teaching queries keep their topics first; every Daily feature is first for its own name ("today", "daily readings", "saint of the day", "examination of conscience", "novena", "Bible study", "spiritual journey", "find a parish", "calendar").

**Existing ranking quirks,** recorded for F3 and not retuned in DL9:
- "pray" returns Praying to the Saints first.
- "saint of the day" lists the Latter-day Saints tradition page second.

**Safety:** 70/70 safety searches. Novenas and Devotions and the journeys are excluded from crisis results. Held recordings: 0 problems over 2,390 search entries.

**Saved (in the browser):**
- Saving the journeys and devotions hubs stored exactly `[{kind:"page",id:"novenas-and-devotions"},{kind:"page",id:"spiritual-journeys"}]` in `catholic-companion:saved:v1`. Saved lists both under "Guides", and Back returns to the previous page.
- Nothing else is stored: no examination answers, intentions, reflections, novena progress or journey progress (also enforced by the checks).

**Deep links and Back:**
- `/bible-study#study-L16` opened the study.
- `/spiritual-journeys#journey-easter` opened Easter.
- Back returned to `/bible-study#study-L16`, with the study shown.

**Rapid navigation:** 15 quick navigations between the Daily pages produced no console errors.

## 7. Accessibility (automated; checkpoint 3)

**Pages:** 17 (home, Today, search, calendar, Prayer Companion and the Rosary, Examination, Bible Study, Novenas, journeys, the Christmas and Pentecost topics, an Advanced Studies subject, Live the Faith, Faith & Life, Find a Parish, Saved). Each was checked at 390 and 1280 px, in light and dark: 68 views, with every disclosure open.

**First run:** axe (WCAG 2.2 AA) found 0 violations. No tap target was under 44 px, and no heading level was skipped. But at **1280 px with text at 200%**, two pages overflowed sideways:
1. **Home:** the shared `GuideCard` text column could not shrink. Fixed with `min-w-0` and `break-words`, which also covers every other page that uses the card.
2. **Liturgical calendar:** the day-details list (DL1C) squeezed its value column to 0 px. Fixed with a container query, so it uses two columns only when its own box is at least 28rem wide.

**After the fixes:** 68/68 views have no findings (axe 0, overflow 0 at 200%, targets, headings, one `h1` each, no console errors).

**Limitations:** this is Chrome emulation only. No real devices, VoiceOver, TalkBack, Windows high contrast or real browser zoom were used (P0-5; items 12.1–12.10).

**Screenshots** (session scratchpad, not committed): `today-<width>-<scheme>.jpg` and `topic_pentecost-<width>-<scheme>.jpg`.

## 8. Performance baseline (checkpoint 4)

**Method:** cold loads on a 390 px mobile viewport, with the cache disabled and the CPU slowed 4×; Chrome network emulation, median of 3. "Usable" means the load is complete and no "Loading…" status remains, measured inside the page.

| Page | FCP slow 4G | Usable slow 4G | FCP 3G | Usable 3G | HTML (transfer) | Scripts (transfer) | Data |
|---|---|---|---|---|---|---|---|
| Home | 644 ms | 1.62 s | 1.20 s | 3.39 s | 24.4 KB | 188 KB | 21.6 KB (calendar year) |
| Today | 696 ms | 2.04 s | 1.20 s | 4.14 s | 18.6 KB | 182 KB | 21.6 KB |
| Search ("grace") | 740 ms | 4.01 s | 1.26 s | **8.49 s** | **506 KB** | 179 KB | — |
| Liturgical calendar | 700 ms | 2.01 s | 1.23 s | 4.08 s | 7.6 KB | 182 KB | 21.6 KB |
| Prayer Companion | 664 ms | 1.59 s | 1.26 s | 3.33 s | 10.7 KB | 178 KB | — |
| Examination | 700 ms | 1.63 s | 1.24 s | 3.37 s | 23.5 KB | 178 KB | — |
| Bible Study | 728 ms | 2.29 s | 1.23 s | 4.61 s | 14.3 KB | 184 KB | 30.8 KB (index, year, season) |
| Novenas and Devotions | 632 ms | 1.95 s | 1.19 s | 4.06 s | 33.1 KB | 179 KB | 21.6 KB |
| Seasonal Journeys | 696 ms | 2.01 s | 1.22 s | 4.10 s | 26.6 KB | 183 KB | 21.6 KB |
| Topic (Christmas) | 672 ms | 1.60 s | 1.22 s | 3.30 s | 11.9 KB | 183 KB | — |
| Advanced Studies subject | 704 ms | 1.62 s | 1.23 s | 3.30 s | 11.4 KB | 184 KB | — |
| Find a Parish | 664 ms | 1.63 s | 1.24 s | 3.39 s | 8.4 KB | 181 KB | — (map and data on request) |

**Static export,** compared with DL8 built the same way:

| Measure | DL8 | DL9 | Change |
|---|---|---|---|
| Files | 14,394 | 14,418 | +24 (four topic routes); 72.1% of Cloudflare's 20,000 |
| Bytes | 166,931,123 | 167,798,838 | +0.87 MB |

The parish dataset is 11,135 files (77% of all files, 63 MB). The calendar is 1.6 MB, Bible Study data 444 KB, and scripts 2.2 MB in total. The largest script is MapLibre (302 KB compressed), loaded only on Find a Parish.

**Largest opportunities for F2** (not done in DL9):
1. **Search:** the HTML carries the whole index (506 KB compressed); usable at 4.0 s on slow 4G and 8.5 s on 3G.
2. **Shared scripts:** about 178–190 KB compressed on every page, which is most of first-load cost.
3. **Parish files:** 77% of the file count, the main risk to the 20,000-file limit.
4. **Today's scripts:** grew by about 4 KB in DL6C–DL8 (the island modules), and the calendar year file (21.6 KB) is fetched separately by Today, the hubs and the homepage card. Caching already shares it within a session.

## 9. Verification by checkpoint (commands actually run)

| # | Checkpoint | Commands | Result |
|---|---|---|---|
| 1 | Baseline and topics | `npm run lint`; `npx tsc --noEmit`; `npm test`; `npm run check` (first failed: `check:learning` "all 242 topic pages built", before the build); `npm run build`; `npm run check` again | Lint 0; types clean; 93/93; all suites pass; 538 pages |
| 2 | Integration and calendar | Link-integrity scan of the build; feature link matrix; `npx tsc --noEmit`; `npm run lint`; `npm test`; `npm run check:today`; `npm run check:bible-study`; browser calendar audit of 21 dates plus 2 midnight transitions | 0 broken links; 2 defects fixed (cycle arithmetic; regional Ascension); 93/93; 9,037 and 6,508 checks |
| 3 | Walkthroughs, search, Saved, accessibility | Click-path analysis; 45-query search review; `check:journeys` (3,137); browser audit (68 views, Saved, Back, deep links, rapid navigation); fixes; re-audit; `npm run lint`; `npm run typecheck`; `npm test`; `npm run check` (first failed: `check:prayer` "unexpected link /bible-study"; its allowed list was extended); `npm run check` again | 68/68 clean; all suites pass |
| 4 | Final regression and export | `npm run build`; static export (`output: "export"` in a copy); payload and timing measurements | 538 pages; 14,418 files; numbers above |
