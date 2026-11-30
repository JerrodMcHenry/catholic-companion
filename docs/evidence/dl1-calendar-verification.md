# DL1A: Liturgical calendar research and verification (2026-11-29)

**Status:** DL1A complete and approved. DL1B (implementation and data verification) complete on 2026-11-29 and awaiting approval before DL1C; see §14. All release blockers remain open except P0-10 (closed for link availability only).

**Corrections made in DL1B** (marked "corrected in DL1B" where they occur below):
- **Emendations:** each USCCB calendar lists its full printing history, and several carry more than one emendation (§9). DL1A had read only the first.
- **Dates of the additions:** St Teresa of Calcutta is in the U.S. calendar from 5 September 2025 (LY2025, by the February 2025 emendation). St John Henry Newman is in it from 9 October 2026 (LY2026, by the February 2026 emendation), not from LY2027.
- **The architecture as built** differs from the proposal in §10 in small ways, recorded in §14.

**Labels:**
- **Confirmed:** read in a primary source during DL1A.
- **Provisional:** an interpretation or recommendation.
- **Open:** not established; needs further evidence.

Master plan: `docs/daily-catholic-companion-plan.md` (§26 and §27).

---

## 1. Primary sources used (all accessed 2026-11-29)

| # | Source | Where | Notes |
|---|---|---|---|
| S1 | *Universal Norms on the Liturgical Year and the General Roman Calendar* (current English translation) | Catholic Culture copy, `catholicculture.org/culture/library/view.cfm?recnum=10842` | The authoritative text is in the Roman Missal (ICEL © 2010). Cross-check copy: Liturgy Office of England and Wales, `liturgyoffice.org/Calendar/Info/GNLY.pdf`. Paragraph numbers quoted below |
| S2 | USCCB *Liturgical Calendar for the Dioceses of the United States of America*, liturgical years 2024–2028 | `usccb.org/resources/2024cal.pdf` … `2028cal.pdf` (all HTTP 200; `2029cal.pdf` is 404, not yet published) | © USCCB, all rights reserved. Each carries an emendation note (§9) |
| S3 | *General Introduction to the Lectionary* (2nd ed., 1981) | EWTN library copy | §§66–69 (cycles), §§67–68 (harmony) |
| S4 | Code of Canon Law, cann. 1246–1253 | `vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html` | |
| S5 | USCCB complementary norm to canon 1246 §2 (holy days; 1991 decree, effective 1 January 1993) and its Subsequent Action on the Ascension (1999) | usccb.org (read in a browser) | |
| S6 | USCCB complementary norm to canons 1252–1253 (fasting age amended to 18; the 1966 norms remain in force) | usccb.org (browser) | |
| S7 | NCCB *Pastoral Statement on Penance and Abstinence* (18 November 1966), §§17, 24 | usccb.org (browser) | |
| S8 | USCCB "Fast & Abstinence" information page | usccb.org (browser) | |
| S9 | USCCB daily readings pages (`bible.usccb.org/bible/readings/MMDDYY.cfm` and variants) | browser | |
| S10 | *Feist Publications v. Rural Telephone Service*, 499 U.S. 340 (1991) | `law.cornell.edu/supremecourt/text/499/340` | |
| S11 | U.S. Copyright Office, Circular 33, *Works Not Protected by Copyright* | `copyright.gov/circs/circ33.pdf` | |

**Not used as an authority:** Wikipedia, gcatholic.org, catholic-hierarchy.org, other apps, other calendar websites. Where these were consulted (province membership), they are labelled secondary.

## 2. The twelve verification requirements

| # | Requirement | Status | Finding (sources) |
|---|---|---|---|
| 1 | Precedence | **Confirmed** | S1 §59: precedence "is governed solely by" the Table of Liturgical Days (13 ranked groups in three tiers). §5: Sundays give way only to solemnities and Feasts of the Lord; the Sundays of Advent, Lent and Easter take precedence over all of them. §16: Ash Wednesday and Monday–Thursday of Holy Week take precedence over all; 17–24 December and the weekdays of Lent take precedence over obligatory memorials. §14: obligatory memorials on Lenten weekdays become optional; only one of several optional memorials may be celebrated. §15: an optional Memorial of the BVM on Ordinary Time Saturdays with no obligatory memorial |
| 2 | Transfers | **Confirmed** | S1 §60: an impeded solemnity moves to the closest day not in groups 1–8, subject to §5; "Other celebrations are omitted in that year". The Annunciation in Holy Week always moves to the Monday after the Second Sunday of Easter. §5: solemnities on Advent, Lent or Easter Sundays move to the Monday, except on Palm Sunday or Easter Sunday. **Examples in S2:** Annunciation → 8 April 2024 and 5 April 2027; Immaculate Conception (Advent Sunday) → Monday 9 December 2024 (Juan Diego omitted); St Joseph (a Lenten Sunday) → Monday 20 March 2028 |
| 3 | Movable celebrations | **Confirmed** | S1: §6 (Holy Family, the Sunday within the Octave; Baptism, the Sunday after 6 January; Trinity; Christ the King); §7 and §§25, 37 (Epiphany on the Sunday 2–8 January, Ascension on the 7th Sunday of Easter, Corpus Christi on the Sunday after Trinity, where these are not holy days); §35 (Holy Family on 30 December when there is no Sunday); §36 (Second Sunday after the Nativity, the Sunday 2–5 January); §§22–25 (Easter Time, the Octave, the Ascension); §§28–30 (Lent). **US rules in S2:** the Baptism of the Lord on Monday when the Epiphany is on 7 or 8 January ("Monday, January 8", 2024, with one reading before the Gospel); Mary, Mother of the Church takes precedence over a coinciding obligatory memorial (CDW notification, 24 March 2018, Prot. n. 138/18: Boniface omitted on 5 June 2028); the Immaculate Heart becomes optional when it conflicts with another obligatory memorial (CDW, 8 December 1998, Prot. n. 2671/98/L: 28 June 2025, 13 June 2026, 5 June 2027). Easter is computed by the Gregorian computus (*provisional*: verified only through S2's Easter dates, below) |
| 4 | Lectionary cycles | **Confirmed** | S3: "The letter C designates a year whose number is divisible into three equal parts", with the cycle beginning at Advent of the preceding civil year. "Year I is used during odd-numbered years; Year II, during even-numbered years" (weekdays in Ordinary Time). **S2 confirms:** LY2024 B, weekday II; LY2025 C, I; LY2026 A, II; LY2027 B, I; LY2028 C, II. Weekday-cycle ranges include 10 January–29 February 2028 (leap day) |
| 5 | Regional Ascension | **Confirmed (rule and provinces); provisional (diocese lists)** | S5: "the Ecclesiastical Provinces of the United States may transfer the Solemnity of the Ascension … to the Seventh Sunday of Easter", by a two-thirds vote of each province's bishops (decree confirmed 5 July 1999; effective 8 September 1999). S2, **identical in LY2024–2028**: Thursday is kept "in the ecclesiastical provinces of Boston, Hartford, New York, Omaha, and Philadelphia"; all other provinces transfer it. See §4 for the dioceses |
| 6 | Holy days of obligation | **Confirmed** | S4 can. 1246 (the universal list; conferences may suppress or transfer); can. 1248 §1 (the obligation is satisfied "on the feast day itself or in the evening of the preceding day"). S5 (US): 1 January, the Ascension (Thursday of the 6th week of Easter), 15 August, 1 November, 8 December, 25 December. When 1 January, 15 August or 1 November falls on a Saturday or Monday, "the precept to attend Mass is abrogated". **S2 examples:** 1 January 2024 (Monday), 1 November 2025 (Saturday), 15 August 2026 (Saturday), 1 November 2027 (Monday), 1 January 2028 (Saturday) |
| 7 | Fasting and abstinence | **Confirmed** | S4 cann. 1250–1253: penitential days are every Friday and Lent; Friday abstinence "unless a solemnity should fall on a Friday"; fasting and abstinence on Ash Wednesday and Good Friday; abstinence from the completion of the 14th year; fasting from majority to the beginning of the 60th year; conferences may substitute. S6: fasting "from the completion of the eighteenth year to the beginning of the sixtieth". S8: Ash Wednesday and Good Friday are fast and abstinence days; Lenten Fridays are abstinence days; Eastern Catholics follow their own law. S7 §24: the traditional Friday abstinence outside Lent no longer binds "under pain of sin", with "first place" given to voluntary abstinence. S1 §20 and S8: the paschal fast may continue to the Easter Vigil. **Not in S2:** the calendar PDFs carry no fasting data (§7) |
| 8 | Vigils | **Confirmed** | S1 §34: the Christmas Vigil Mass on the evening of 24 December. §21: the Easter Vigil after nightfall. S2: Vigil readings for Christmas, Pentecost (with an extended vigil), and others. S4 can. 1248 §1: evening anticipation. S9: separate USCCB pages for each Mass (§6) |
| 9 | Optional memorials | **Confirmed** | S1 §14; §59 group 12 (may be celebrated in a special manner even on group-9 days; obligatory memorials on Lenten weekdays as optional). S2 marks them "in italics within brackets". The Immaculate Heart and Mother of the Church rules are under #3 |
| 10 | Ember and Rogation Days | **Confirmed (status), open (any national arrangement)** | S1 §§45–47: the conferences of bishops "should arrange the time and manner". S7 §17: "Vigils and Ember Days … no longer oblige to fast and abstinence". S2 (2024–2028): no Ember or Rogation entry (text search: 0). No current USCCB arrangement was found. **Present them, if at all, only as an optional tradition, never as an obligation** |
| 11 | Recent changes | **Confirmed in S2; decree texts partly open** | Present in the S2 calendars: Mary, Mother of the Church (Monday after Pentecost; CDW 2018); Our Lady of Loreto (10 December); St Paul VI (29 May); St Faustina (5 October); St John of Avila (10 May; spelled "John De Avila" in 2027–2028); St Hildegard (17 September); Sts Martha, Mary and Lazarus (29 July); Gregory of Narek (27 February; listed in S2's sanctoral appendix); **St Teresa of Calcutta** (5 September; corrected in DL1B: from LY2025, 5 September 2025, by the February 2025 emendation of both LY2025 and LY2026); **St John Henry Newman, Priest and Doctor** (9 October; corrected in DL1B: from LY2026, 9 October 2026, by the February 2026 emendation of both LY2026 and LY2027). The Vatican decree texts for each addition were not all retrieved (open, low risk: S2 already reflects them) |
| 12 | Reuse permissions | **Provisional (legal interpretation for the permissions reviewer)** | S10: "facts are not copyrightable"; a compilation's protection extends only to its selection and arrangement. S11: "short phrases, such as names, titles … are uncopyrightable". S2 is "All rights reserved". **Interpretation:** dates, ranks, colours, celebration titles, Lectionary numbers and reading references can be recorded as facts in our own structure. S2's document text, introductions, notes and layout must not be reproduced. The rule system is the Church's (S1), not a USCCB creative selection. Confirmation by a copyright reviewer is tracked as an open item (§12) |

**Easter dates confirmed in S2:**

| Liturgical year | Easter | Ash Wednesday | Pentecost | Ascension (Thursday provinces) |
|---|---|---|---|---|
| 2024 | 31 March 2024 | 14 February | 19 May | 9 May |
| 2025 | 20 April 2025 | 5 March | 8 June | 29 May |
| 2026 | 5 April 2026 | 18 February | 24 May | 14 May |
| 2027 | 28 March 2027 | 10 February | 16 May | 6 May |
| 2028 | 16 April 2028 | 1 March | 4 June | 25 May |

## 3. Calendar scope: how things must be represented

- **Seasons (S1 §§17–44):** Advent; Christmas Time (to the Baptism of the Lord); Ordinary Time (two parts); Lent (Ash Wednesday to before the Mass of the Lord's Supper); the **Paschal Triduum** (its own period, the summit of the year, not part of Lent or Easter); Easter Time (fifty days, ending with Pentecost).
- **Not seasons:**
  - Holy Week is the last week of Lent (S1 §31).
  - Pentecost is the last day of Easter Time (S1 §23).
  - The Octaves of Christmas and Easter, 17–24 December, and the days between the Ascension and Pentecost are subdivisions.
  - Devotional months are not part of the calendar at all.
- **Ranks:** solemnity, feast, obligatory memorial, optional memorial, weekday (with its group in §59). **Colours** come from S2 per day, including alternatives (for example "violet or white or black" for All Souls, rose on Gaudete and Laetare Sundays), and are always shown with a text label.
- **A day entry is not every Mass on that date:** ritual, votive, funeral and wedding Masses, local feasts, and evening anticipated Masses of the next day are outside the entry. Copy must say so.

## 4. Regional Ascension

**Rule (confirmed, S5):** each **ecclesiastical province** decides by a two-thirds vote of its bishops. The unit is the province, **not** the metropolitan archdiocese.

**Thursday provinces (confirmed, S2, unchanged LY2024–2028):** Boston, Hartford, New York, Omaha, Philadelphia.

**Constituent dioceses (provisional; secondary sources consistent; official confirmation open):**

| Province | Dioceses | States covered |
|---|---|---|
| Boston | Boston, Burlington, Fall River, Manchester, Portland (ME), Springfield (MA), Worcester | MA, ME, NH, VT |
| Hartford | Hartford, Bridgeport, Norwich, Providence | CT, RI (and Fishers Island, NY, in Norwich) |
| New York | New York, Albany, Brooklyn, Buffalo, Ogdensburg, Rochester, Rockville Centre, Syracuse | NY |
| Omaha | Omaha, Grand Island, Lincoln | NE |
| Philadelphia | Philadelphia, Allentown, Altoona–Johnstown, Erie, Greensburg, Harrisburg, Pittsburgh, Scranton | PA |

**Implications:**
- The Thursday region coincides with **nine whole states**: CT, ME, MA, NE, NH, NY, PA, RI, VT. No state is split.
- **Eastern Catholic eparchies** (for example the Ukrainian Catholic Archeparchy of Philadelphia) follow their own calendars and are outside the Roman-Rite scope.
- **The Archdiocese for the Military Services** is open.

**Proposed presentation (no storage, no location):**
- On the two affected days only, show both alternatives inline.
- **Thursday of the 6th week of Easter:** "Ascension of the Lord (holy day of obligation) in CT, ME, MA, NE, NH, NY, PA, RI and VT; elsewhere in the US, an Easter weekday (the Ascension is kept on Sunday)."
- **Seventh Sunday of Easter:** the reverse.
- No preference needs to be stored. Re-verify the provinces every year from the new USCCB calendar.

## 5. Holy days, fasting and abstinence: distinctions for display

| Kind | Example | Source | Display |
|---|---|---|---|
| Liturgical celebration | Solemnity of St Joseph | S2 | Celebration and rank |
| Holy day of obligation | 15 August (unless Saturday or Monday) | S4, S5 | "Holy day of obligation", with the abrogation shown when it applies |
| Penitential day | Every Friday; Lent | S4 can. 1250 | "A day of penance" |
| Mandatory fast and abstinence | Ash Wednesday, Good Friday | S4, S6, S8 | "Fasting and abstinence (ages 18–59 for fasting; 14 and over for abstinence)" |
| Mandatory abstinence | Fridays of Lent, **except when a solemnity falls on Friday** (for example 19 March 2027) | S4 can. 1251, S8 | "Abstinence from meat (14 and over)" |
| Recommended, not required | Fridays outside Lent | S7 §24 | "Friday penance; abstaining from meat is encouraged" |
| Optional tradition | Ember Days; paschal fast to the Vigil | S1, S7 §17, S8 | Optional, if shown |

**Standing note (provisional wording):**

> General information, not a ruling on your situation. Illness, pregnancy, age and other circumstances can excuse; your bishop may grant dispensations (for example when a feast falls on a Friday); Eastern Catholics follow their own Church's law. Ask your parish if unsure.

## 6. Daily readings: URLs and the Lectionary (confirmed, S9, browser)

| Pattern | Example | Observed |
|---|---|---|
| `…/readings/MMDDYY.cfm` | 112926 | First Sunday of Advent, "Lectionary: 2" (matches S2) |
| Past dates persist | 041317 | Holy Thursday 2017 |
| Future dates exist | 052327 | Most Holy Trinity, 23 May 2027 |
| Christmas | 122526 → `122526-Vigil`, `-Night`, `-Dawn`, `-Day` | Four Masses |
| Easter Vigil | 032727 (Holy Saturday page) | "Lectionary: 41" |
| Pentecost | 051627 → `-Vigil`, `-Extended`, `-Day` | Base page "Lectionary: 62" |
| Ascension Thursday | 050627 | "Lectionary: 58, 294": **both regional observances on one page** |

**Fallbacks:**
- `bible.usccb.org/readings/calendar`.
- **Caveat on every card:** "The readings at your Mass may differ (local feasts, ritual or votive Masses, chosen options)."
- No Lectionary text is reproduced; references only.

## 7. Year coverage

**A liturgical year ≠ a civil year.** Civil dates in 2025–2027 need the LY2025, LY2026, LY2027 and LY2028 calendars. All four are published.

| Civil year | Classification after DL1B (proposed) | Basis |
|---|---|---|
| 2025 | **Verifiable** | LY2025 (to 29 November 2025) and LY2026 |
| 2026 | **Verifiable** | LY2026 and LY2027 |
| 2027 | **Verifiable** | LY2027 and LY2028 (from 28 November 2027) |
| 2028 | **Verifiable to 2 December 2028** (LY2028); provisional from 3 December | LY2029 is not yet published (HTTP 404 on 2026-11-29) |
| 2029–2031 | **Provisional** | Calculated only |

**No year is classified "verified" until its comparison passes (§8).**

**Provisional presentation (proposed):**
- Celebrations shown with "Calculated, not yet confirmed against the official US calendar".
- Obligations and fasting shown as "expected, check your parish".
- A readings link only where the USCCB page exists.

**Unsupported dates** (before 2025 or after 2031): "Calendar not available for this date", with the USCCB calendar link.

## 8. Validation design (independent, not circular)

**Two independent paths:**
1. **Transcription:** structured facts extracted from the USCCB calendars (S2) for every day of LY2025–LY2028. Expected values come from the documents, not from our rules.
2. **Computation:** our rules (S1 plus a sanctoral table) generate the same days.

DL1B passes only when the two agree for **all 1,095 civil days of 2025–2027**, and for 2028 to 2 December. Every disagreement is resolved by reading the PDF page, and either the rule or the transcription is corrected and the case documented. The transcription is never edited to match the computation without reading the source.

**Extraction findings (DL1A feasibility, so the fixture is reliable):**
- Raw PDF text loses information unless parsed carefully. A first extractor dropped all bracketed optional memorials, and 2028 needs character-map decoding.
- After correction, residual omissions are about one day a year (24 July), and the 2024 text shows fewer holy-day markers than other years.
- **Spelling varies** between years ("John of Avila" / "John De Avila"), so titles are normalised to celebration identifiers.
- **Each calendar has an emendation** (§9), so the fixture records its source printing.
- **Per-entry review is required:** automated extraction followed by checks on every day with an optional memorial, a transfer, a regional note or an obligation.

**Fields compared, and their sources:**

| Field | Compared against | Note |
|---|---|---|
| Celebration identity and title | S2 day entry | Normalised identifier |
| Rank | S2 (Solemnity, Feast, Memorial; brackets = optional) | |
| Season and week | S2 headings, "Pss" week markers, S1 rules | |
| Colour(s) | S2 | Alternatives kept |
| Sunday and weekday cycle | S2 "Cycles" box | Switch dates checked |
| Lectionary number(s) | S2 "(n)" | Plus Mass variants |
| Reading references | S2 | Facts only |
| Optional memorials | S2 brackets | Every one |
| Regional alternatives | S2 notes (Ascension) | |
| Transfers and omissions | S2 "During the year" notes | |
| Holy-day obligation and abrogation | S2 markers and notes, cross-checked with S5 | |
| **Fasting and abstinence** | **Not in S2.** Rule-based from S4, S6, S8; validated by a hand-written list of expected days for 2025–2028 (Ash Wednesdays, Good Fridays, Lenten Fridays, solemnity-on-Friday exceptions) | Independent of the algorithm |

**Representative edge cases** (✓ = primary evidence in S2; P = provisional calculated expectation outside the verified range):

| Case | Date | Evidence |
|---|---|---|
| Liturgical-year transitions | 1 December 2024; 30 November 2025; 29 November 2026; 28 November 2027; 3 December 2028 | ✓ |
| Baptism of the Lord on Monday (Epiphany on 7 January) | 8 January 2024 | ✓ (LY2024, outside the target range, kept as a regression case) |
| Epiphany on Sunday, 2–8 January | 5 January 2025; 4 January 2026; 3 January 2027; 2 January 2028 | ✓ |
| Ash Wednesday | 5 March 2025; 18 February 2026; 10 February 2027; 1 March 2028 | ✓ |
| St Joseph on a Lenten Sunday → Monday | 20 March 2028 | ✓ |
| St Joseph on a Lenten Friday (abstinence exception) | 19 March 2027 | ✓ celebration; the rule from S4 |
| Annunciation in Holy Week | 8 April 2024; 5 April 2027; Palm Sunday 25 March 2029 → 9 April 2029 | ✓, ✓, P |
| Triduum and Easter | Holy Thursday to Easter Sunday in each year | ✓ |
| Ascension (both regions) | 29 May / 1 June 2025; 14 May (St Matthias in Sunday provinces) / 17 May 2026; 6 / 9 May 2027; 25 / 28 May 2028 | ✓ |
| Pentecost and Mother of the Church | 9 June 2025; 25 May 2026; 17 May 2027; 5 June 2028 (Boniface omitted) | ✓ |
| Trinity and Corpus Christi | From S2 each year | ✓ |
| Sacred Heart and the Immaculate Heart conflicts | 28 June 2025; 13 June 2026; 5 June 2027 | ✓ |
| All Saints and All Souls | 1 November 2025 (Saturday, abrogated); All Souls on Sunday 2 November 2025 | ✓ |
| Immaculate Conception on an Advent Sunday | 9 December 2024; 8 December 2030 → 9 December 2030 | ✓, P |
| Guadalupe on an Advent Sunday (omitted) | 12 December 2027 | ✓ |
| Christmas on Saturday → Holy Family Sunday 26 December; St Stephen omitted | 2027 | ✓ |
| Holy Family on 30 December (Christmas on Sunday) | 2033 | P (outside range; algorithm test) |
| 1 January on Saturday or Monday (abrogated) | 2024 Monday; 2028 Saturday | ✓ |
| Christ the King | Last Sunday of each liturgical year | ✓ |
| Leap year | 29 February 2028 (Ordinary Time weekday; cycle range ends 29 February) | ✓ |
| Optional-memorial collisions | For example 9 October 2027 (Denis, John Leonardi, Newman, BVM) | ✓ |
| Midnight and time zones | The local civil date at 23:59 and 00:00 in UTC−10 and UTC−5; daylight-saving changes (8 March, 1 November 2026) | Unit tests, no source needed |

## 9. Emendations (confirmed, S2)

| Calendar | Printing | Emendation |
|---|---|---|
| LY2024 | — | September 2023 (correction of the St Irenaeus entry) |
| LY2025 | First printing April 2023 | November 2024 (miscellaneous notes; 8 December 2024; 24 November 2025); **February 2025 (5 September 2025)** (corrected in DL1B) |
| LY2026 | First printing April 2024; **second printing December 2024** | February 2025 (5 September 2026); **February 2026 (9 October 2026)** (corrected in DL1B) |
| LY2027 | First printing April 2025 | February 2026 (9 October 2027: St John Henry Newman) |
| LY2028 | First printing April 2026 | — |

**Implication:** annual maintenance must re-download each current calendar and check for new emendations before the year begins.

## 10. Architecture proposal (for DL1B and DL1C)

**Options compared:**

| Option | Accuracy | Auditability | Maintenance | Verdict |
|---|---|---|---|---|
| Custom calculator only | Good, if rules are complete | Opaque; errors silent | An annual check | **No**: risks unverified obligations |
| Curated annual data only (from S2) | High for verified years | High (each day traceable to a page) | Annual transcription; **no future years** | Not sufficient alone |
| **Hybrid: curated verified data, plus a calculator for provisional years and cross-checking** | High; disagreements surface errors in both | High | Annual transcription and comparison | **Recommended** |

**Proposed files (smallest practical set):**

| File | Purpose |
|---|---|
| `content/liturgy/types.ts` | The day-entry types (below) |
| `content/liturgy/verified/ly2025.json` … `ly2028.json` | Facts transcribed from the USCCB calendars, with source printing and emendation; the **source of truth** for verified dates |
| `content/liturgy/rules.ts` | The computus, seasons, cycles, US movable rules, precedence and transfer (S1 §§5–7, 14–16, 59–60) |
| `content/liturgy/sanctoral-us.ts` | Fixed celebrations (date, identifier, title, rank, colour, US-proper flag), for computation |
| `content/liturgy/sunday-readings.ts` | Lectionary numbers and references for Sundays and solemnities by cycle, needed only for provisional years |
| `content/liturgy/penance.ts` | Holy-day, abrogation, fasting and abstinence rules (S4–S8) |
| `scripts/liturgy/build-years.mjs` | Writes `public/liturgy/2025.json` … `2031.json` (verified data where available; calculated otherwise; every day labelled) |
| `lib/liturgical-day.ts` | In the browser: local date → day entry; out-of-range and missing-data fallbacks; regional alternatives |
| `lib/liturgical-day.test.ts` | Computus, cycles, precedence, midnight and time-zone tests |
| `scripts/checks/liturgy.mjs` | Computation vs transcription for every verified day; the edge-case list; fasting expectations; JSON schema; no Lectionary text present |
| `app/liturgical-calendar/page.tsx` (DL1C) | The minimal review page; **not linked** from navigation |

**Day entry (proposed shape):**

```text
{ date, liturgicalYear, status: "verified"|"provisional", source: {calendar, emendation},
  season, week, celebration: {id, title, rank, colors[], usProper},
  optionalMemorials: [{id, title, colors[]}], sundayCycle, weekdayCycle,
  masses: [{name: "Day"|"Vigil"|"Night"|"Dawn"|"Extended", lectionary: [n], refs }],
  obligation: {holyDay, abrogated}, penance: {penitentialDay, abstinence, fast},
  regional: [{region: "ascension-thursday"|"ascension-sunday", celebration, obligation, lectionary}],
  notes: [] }
```

**Payload estimate (provisional):**
- About 365 entries × about 350 bytes ≈ 130 KB raw per civil year, about 20–25 KB gzipped.
- Seven years ≈ 0.9 MB raw; **7 files**.
- Loaded only by `/today` and the calendar page (one year at a time). There is no effect on search or other pages.
- Export: +7 files, plus 1 review page (about 6 files).

## 11. Calendar page proposal (DL1C; structure only)

- **Route:** `/liturgical-calendar`. It is **not linked** in navigation, but it is still public and not access-controlled.
- **Top:** today (local date) with the season label, celebration and rank, colour as text plus a swatch, a "verified" or "calculated" badge, and the source.
- **Day detail:**
  - optional memorials;
  - Lectionary numbers and references with USCCB links (all Mass variants);
  - holy-day status (with abrogation);
  - penitential, fasting and abstinence notes with the standing note;
  - regional alternatives inline;
  - "Readings at your Mass may differ".
- **Browse:** previous and next day; a month list (accessible table, not a colour grid); date input.
- **States:** unavailable date; provisional year; missing data.
- **Accessibility:** colour never alone; 44 px targets; screen-reader labels; light and dark themes; no global navigation change.

## 12. Open questions

1. **Official province-membership statement** for the five Thursday provinces (the Annuario Pontificio or archdiocesan statements). Secondary sources agree.
2. **Archdiocese for the Military Services:** which Ascension observance applies.
3. **Copyright reviewer:** confirm the facts interpretation (§2, #12).
4. **Vatican decree texts** for each recent calendar addition (S2 reflects them; the texts are for the record).
5. **The 2024 holy-day markers and the 24 July residual:** resolve by inspection in DL1B.
6. **LY2029 calendar:** expected about April 2027. Until then, December 2028 onward is provisional.

## 13. DL1B acceptance criteria

- [ ] **No new dependency.** No application route except as DL1C allows. No navigation change.
- [ ] `ly2025.json` … `ly2028.json` transcribed from the USCCB calendars, with the printing and emendation recorded; every day with an optional memorial, transfer, regional note or obligation **individually checked** against the PDF.
- [ ] Rules implemented per S1 §§5–7, 14–16, 59–60 and the US rules (S2, S5).
- [ ] **Comparison passes for all 1,095 civil days of 2025–2027** and for 1 January–2 December 2028 on: identity, rank, season and week, colour(s), cycles, Lectionary numbers, optional memorials, regional alternatives, transfers and omissions, obligations. Each disagreement documented and resolved from the source.
- [ ] Fasting and abstinence match a hand-written expected list for 2025–2028.
- [ ] Every edge case in §8 is a passing test; the provisional cases (2029, 2030, 2033) are labelled calculated.
- [ ] `public/liturgy/2025.json` … `2031.json` generated; each day carries `status`. 2029–2031 and December 2028 are `provisional`.
- [ ] No Lectionary or prayer text is stored (a check enforces it); references and links only.
- [ ] Unit tests: computus 2025–2035 against S2's dates where available; local midnight and DST handling.
- [ ] `npm run check` includes `check:liturgy`; lint, typecheck, tests, build and all existing checks pass.
- [ ] Sizes recorded; export and search compared with the DL0 baselines (14,167 files; 2,308 entries).
- [ ] A liturgist review item is added; a copyright review item for the facts interpretation is added.
- [ ] **Stop for owner approval** before DL1C.

## 14. DL1B: what was built and verified (2026-11-29)

**Full maintenance guide:** `docs/liturgical-calendar.md`. **Reconciliation evidence:** `docs/evidence/dl1b-reconciliation.md`.

**Status of the §13 acceptance criteria:**

| Criterion | Result |
|---|---|
| No new dependency, route or navigation change | Met. No package added; no route; navigation untouched |
| LY2025–LY2028 transcribed, with printing and emendations recorded | Met. `content/liturgy/transcribed/ly2025.json` … `ly2028.json`; 1,463 day records with PDF page numbers; 17 reviewed corrections (`content/liturgy/corrections.json`) |
| Rules per UNLY and the U.S. norms | Met (`lib/liturgical-calendar.ts`) |
| Comparison for every date of 2025–2027 and 1 January–2 December 2028 | Met. 1,432 dates; 0 unexplained differences; 7 explained differences; 0 unresolved dates |
| Fasting and abstinence against a hand-written list | Met (`scripts/checks/liturgy.mjs`) |
| Every §8 edge case is a passing test | Met (unit tests and check fixtures); provisional cases (2029, 2030, 2033) are labelled calculated |
| `public/liturgy/2025.json` … `2031.json`, each day with a status | Met. 1,432 matched; 1,124 provisional; 0 unresolved |
| No Lectionary or prayer text stored | Met; enforced by a vocabulary allowlist in the check |
| Unit tests (computus, midnight, daylight saving) | Met (16 new tests) |
| `check:liturgy` in `npm run check` | Met |
| Sizes and baselines recorded | Met (`docs/liturgical-calendar.md` §7) |
| Review items added | Met (`docs/review-packages.md` 4.6 and 10.11) |
| Stop before DL1C | Met |

**Differences from the §10 proposal:**
- The calculator is `lib/liturgical-calendar.ts` (not `content/liturgy/rules.ts`), so that the existing `npm test` runs its tests.
- There is no separate `sunday-readings.ts` or `penance.ts`. Sunday Lectionary numbers follow from the Lectionary's numbering, and penance and obligations are two short functions in the calculator.
- Reading references come only from the transcription. Provisional dates carry Lectionary numbers but no references (no citation is derived or invented).
- There is no separate generator for the transcription format. The source PDFs are read by a small, dependency-free extractor (`scripts/liturgy/pdf-text.mjs`).
