# DL0 research log: Daily Catholic Companion (started 2026-11-29)

**Purpose:** a durable record of research progress and evidence for `docs/daily-catholic-companion-plan.md`, so that an interrupted session does not repeat completed research.

**Evidence labels:**
- **Primary:** read on the publisher's own page or official document.
- **Third-party:** a credible report about a product or source.
- **Marketing:** the provider's own claims, not tested.
- **Not tested:** apps and subscription features were not installed or used.

## Status

| Area | Status | Notes |
|---|---|---|
| Preflight and baseline | Done | `d44062c`; 225 / 17 / 77 / 216; 1,070 lesson resources; 117 review items; 72 held; 5 paid courses; 500 pages |
| Daily readings: rights and access | Done | See below |
| Liturgical calendar: sources and libraries | Done | See below |
| Bible-study prototype readings | Done | See below |

## Daily readings: rights and access (primary, 2026-11-29)

- **USCCB "Subscribe to RSS Feeds"** (usccb.org/subscribe/rss, read in a browser), under "Web and other digital Media Usage":
  - "No permission or fee is needed to display the daily readings on an RSS feed only on a website which does not condition access by users on the users giving anything of value to the website operator."
  - "E-books and digital applications for sale or for free distribution require a license and a royalty payment or permissions fee."
  - Podcasting the daily or Sunday readings and projecting them during liturgy: permission may not be granted.
- **The feed** (`https://bible.usccb.org/readings.rss`, application/rss+xml) sits behind the same JavaScript proof-of-work challenge ("Checking connection") as the rest of bible.usccb.org, and sends no CORS header. Neither a build script nor a visitor's browser can fetch it reliably. **Not usable for a static site.**
- **USCCB permissions policy** (third-party summary of the policy page; the policy page itself was not reached in the browser):
  - an unframed link to the NAB or the readings at usccb.org needs no permission;
  - the NABRE may be quoted up to 5,000 words in print, sound or eBook without permission (the web rules were not seen);
  - regular reproduction of Lectionary text needs a written agreement.
  - **Treat full-text reproduction as not permitted** without a CCD licence.
- **USCCB annual calendar PDFs:**
  - `https://www.usccb.org/resources/2025cal.pdf`, `2026cal.pdf` and `2027cal.pdf` all return 200.
  - "Copyright © 2025, United States Conference of Catholic Bishops … All rights reserved."
  - They are used as a validation source for facts (dates, ranks, references), not reproduced.

## Liturgical calendar: libraries and sources (primary)

| Option | Licence | Status | Notes |
|---|---|---|---|
| romcal (npm) | MIT | Latest stable 1.3.0 (26 Jan 2020); v3 only alpha or dev (3.0.0-dev.144) | Stable release depends on moment, moment-range, moment-recur and lodash (4.6 MB unpacked); US calendar via `country: 'unitedStates'`. The 2020 data predates later additions, such as St John Henry Newman, added in the US by a 2026 emendation |
| Liturgical-Calendar/LiturgicalCalendarAPI | Apache-2.0 | Active (pushed 2026-11-25) | A PHP API: hosting it or depending on someone else's endpoint |
| litcal-roman (PyPI), calendarium-romanum (Ruby) | Not verified | — | Wrong language for build-time use; not pursued |

**USCCB 2027 calendar (Liturgical Year 2027), text extracted from the official PDF (first printing April 2025; emendation February 2026, 9 October 2027):**
- Sunday Cycle **Year B**: 29 November 2026 to 21 November 2027. Weekday **Cycle I**: 11 January–9 February and 17 May–27 November 2027. Year C begins 28 November 2027.
- Principal dates: First Sunday of Advent 29 November 2026; Ash Wednesday 10 February 2027; Easter 28 March; Ascension Thursday 6 May; Pentecost 16 May; Body and Blood of Christ 30 May.
- **Transfers:** the Annunciation moves to Monday 5 April 2027 (25 March is Holy Thursday).
- **Regional variation:** the Ascension is kept on Thursday 6 May only in the provinces of Boston, Hartford, New York, Omaha and Philadelphia; elsewhere it moves to Sunday 9 May.
- **Holy days of obligation marked:** Immaculate Conception (8 December 2026, a Tuesday); Christmas; Mary, Mother of God (1 January 2027).
- **Epiphany:** USA, Sunday 3 January 2027.
- **New optional memorial:** St John Henry Newman, Priest and Doctor, on 9 October (emendation).
- Each day lists rank, colour, reading references and Lectionary numbers.

## Bible-study prototype readings (Year B, from the USCCB 2027 calendar)

| Celebration | Date | Readings (Lectionary no.) |
|---|---|---|
| First Sunday of Advent | 29 November 2026 | Is 63:16b–17, 19b; 64:2–7 / 1 Cor 1:3–9 / Mk 13:33–37 (2) |
| Nativity of the Lord, Mass during the Day | 25 December 2026 | Is 52:7–10 / Heb 1:1–6 / Jn 1:1–18 or 1:1–5, 9–14 (16). Also Vigil (13), Night (14), Dawn (15) |
| Third Sunday in Ordinary Time | 24 January 2027 | Jon 3:1–5, 10 / 1 Cor 7:29–31 / Mk 1:14–20 (68) |
| Third Sunday of Lent | 28 February 2027 | Ex 20:1–17 or 20:1–3, 7–8, 12–17 / 1 Cor 1:22–25 / Jn 2:13–25 (29); or the Year A readings (28) where the scrutinies are celebrated |
| Good Friday | 26 March 2027 | Is 52:13–53:12 / Heb 4:14–16; 5:7–9 / Jn 18:1–19:42 (40) |
| Easter Vigil | 27 March 2027 | Seven Old Testament readings (Gn 1; Gn 22; Ex 14:15–15:1; Is 54:5–14; Is 55:1–11; Bar 3:9–15, 32–4:4; Ez 36:16–17a, 18–28) / Rom 6:3–11 / **Mk 16:1–7** (Year B) (41) |
| Easter Sunday | 28 March 2027 | Acts 10:34a, 37–43 / Col 3:1–4 or 1 Cor 5:6b–8 / Jn 20:1–9 (42), or Mk 16:1–7, or at an evening Mass Lk 24:13–35 |
| Pentecost Sunday (Day) | 16 May 2027 | Acts 2:1–11 / 1 Cor 12:3b–7, 12–13 or Gal 5:16–25 / Jn 20:19–23 or Jn 15:26–27; 16:12–15 (63). The Vigil (62) has options, including an extended form |


## Further research (2026-11-29)

| Area | Status | Key evidence |
|---|---|---|
| Apps and services | Done (listings and reports only; nothing installed) | See plan §4 |
| Lectionary harmony | Done | General Introduction to the Lectionary §§67–68 (EWTN library copy): in Ordinary Time, the apostolic and Gospel readings are "semicontinuous", "whereas the Old Testament reading is harmonized with the Gospel"; no "organic harmony of themes" |
| Directory on Popular Piety | Done | vatican.va: §12 (no "magic, superstition"), §16 (texts inspired by Scripture, the liturgy, the Fathers and the Magisterium), §90 (private revelation), §103, §154, §155, §§166–173 (First Fridays: avoid "overestimation of temporal factors"), §189 |
| Saints on the 2027 calendar | Done (approximate parse) | About 62 obligatory memorials; about 96 optional entries; about 116 weekdays with no saint observance. 13 of the 24 profiles are on the 2027 calendar; Perpetua and Felicity (Lenten Sunday) and Teresa of Calcutta (Sunday) are displaced; 9 are not on the US General Calendar |
| USCCB examinations and prayers | Done (browser) | 7 examinations (Ten Commandments; public square; Catholic social teaching; children; young adults; single people; married persons); 327 prayers |
| Link targets | Done (HTTP 200) | Vatican News saint of the day (`/en/saints/11/29.html`) and prayers; Directory on Popular Piety; usccb.org/prayers; archive.org *Raccolta* (1910); Compendium |
| Prayer rights | Partial | Liturgy of the Hours: ICEL, permission needed (*third-party*). Divine Mercy *Diary*: © Marian Fathers (*third-party*). 1910 *Raccolta*: public domain (pre-1931; translator died 1875), but its indulgence grants are obsolete |
| Catena Aurea | Lead only | Newman's 1841 translation on CCEL and archive.org (*third-party*); the edition and rights are to be verified |
| Hosting | From existing docs | Cloudflare Pages free plan: 20,000 files; the export is 14,161 (E6); about 6 files per page |

**Not done in DL0, deliberately:** artwork rights; novena-by-novena text rights; the General Norms precedence table text; Ember-day paragraph numbers. All are scheduled in the relevant DL milestones.

## DL0 closeout (2026-11-29)

**USCCB readings URL format** `bible.usccb.org/bible/readings/MMDDYY.cfm` resolves in a browser for:
- `041317.cfm` (Holy Thursday 2017);
- `112926.cfm` (First Sunday of Advent, "Lectionary: 2", matching the 2027 calendar);
- `052327.cfm` (Most Holy Trinity, 23 May 2027).

Fallback: `bible.usccb.org/readings/calendar` (200).

**Ascension provinces:** the USCCB 2027 calendar names "the ecclesiastical provinces of Boston, Hartford, New York, Omaha, and Philadelphia". Provinces include suffragan dioceses; the diocese list is to be verified in DL1 phase 1.

**Baselines measured:**
- the build: 500 pages;
- a fresh static export (scratch copy with `output: "export"`): 14,167 files, of which 11,135 parish, 155.3 MB;
- search: 2,308 entries, 1.97 MB raw, search page 481 KB gzipped;
- 32-run cold-load test: slow 4G 16/16, median 4.26 s; 3G 16/16, median 8.61 s.
