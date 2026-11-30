# Liturgical calendar: implementation and maintenance (DL1B, 2026-11-29)

The shared calendar foundation for the Daily Catholic Companion: Roman Rite, dioceses of the United States, civil years 2025–2031. No interface uses it yet; the review page `/liturgical-calendar` comes in DL1C.

**What "verified" means here:** a date marked `matched` agrees with the USCCB annual calendar for its year, field by field, in an automated comparison with an independent calculation. That is **technical verification only**. No qualified liturgist has reviewed the data (review item 4.6), and nothing here is an ecclesiastical approval.

Research and sources: `docs/evidence/dl1-calendar-verification.md`. Reconciliation results: `docs/evidence/dl1b-reconciliation.md`.

## 1. Data flow, from a civil date to its entry

1. **Date.** The page takes the date from the device's own clock and time zone (`localDateKey` in `lib/liturgical-day.ts`): local midnight decides the date, never UTC. No location is asked for or stored.
2. **Year file.** It fetches only that civil year's file, `/liturgy/<year>.json` (under 20 KB compressed). If the year is outside 2025–2031 the state is `unsupported`; if the file cannot be loaded or lacks the date, the state is `unavailable`. Nothing is guessed.
3. **Entry.** The entry for the date carries:
   - season and week;
   - celebration, rank and colours;
   - optional memorials;
   - Masses, each with its label, Lectionary numbers and references;
   - obligation and penance;
   - regional alternatives;
   - source page and status.
4. **Readings.** The readings link is built from the date (`bible.usccb.org/bible/readings/MMDDYY.cfm`). The per-Mass pages are linked only where they were verified (Christmas and Pentecost). The USCCB readings calendar is the fallback.

**How each year file is built (at build time, by people, never at run time):**

```text
USCCB PDF (.liturgy-sources/, git-ignored)
  └─ scripts/liturgy/transcribe.mjs ── pdf-text.mjs + parse-usccb.mjs + content/liturgy/corrections.json
       └─ content/liturgy/transcribed/lyYYYY.json      facts only, one record per date, with PDF page
            └─ scripts/liturgy/build-calendar.mjs ── lib/liturgical-calendar.ts (independent calculation)
                                                    + compare.mjs + content/liturgy/reconciliation.json
                 └─ public/liturgy/YYYY.json            source data where covered; calculation elsewhere
                 └─ docs/evidence/dl1b-reconciliation.json and dl1b-review-inventory.csv
```

The calculator never overrides the transcription. Where both exist, the transcription is published and every disagreement must be explained in `reconciliation.json`, or the build stops.

## 2. Files

| File | Purpose |
|---|---|
| `content/liturgy/sources.json` | The four USCCB calendars used: URL, SHA-256, printings, emendations, download date, coverage, cycles |
| `content/liturgy/transcribed/ly2025.json` … `ly2028.json` | Generated. Facts transcribed from each calendar (title as printed, rank, colours, optional memorials, obligation markers, Masses with Lectionary numbers and references, psalter week, PDF page). Not shipped to browsers |
| `content/liturgy/corrections.json` | Reviewed corrections to the automatic transcription: date, field, extracted value, corrected value, reason, page |
| `content/liturgy/reconciliation.json` | Every explained difference between transcription and calculation; title aliases; the verification date |
| `content/liturgy/sanctoral-us.ts` | The fixed-date calendar of saints and U.S. observances (rank, colour, proper Lectionary numbers), written independently of the transcription |
| `lib/liturgical-calendar.ts` | The calculator: computus, seasons and weeks, the Proper of Time, precedence, transfers, the Ascension by province, obligations, penance |
| `lib/liturgical-day.ts` | The browser-side resolver: local date, one-year loading, readings links, standing notes |
| `scripts/liturgy/pdf-text.mjs` | Dependency-free text extraction for these PDFs (object streams, character maps) |
| `scripts/liturgy/parse-usccb.mjs` | Splits a calendar's text into one record per civil date; reports what it cannot read |
| `scripts/liturgy/transcribe.mjs` | Checks each PDF's hash, extracts, parses, applies corrections, writes atomically |
| `scripts/liturgy/compare.mjs` | The field-by-field comparison used by the build and the check |
| `scripts/liturgy/build-calendar.mjs` | Builds `public/liturgy/2025.json` … `2031.json`, the reconciliation report and the review inventory |
| `public/liturgy/2025.json` … `2031.json` | Generated, committed. The calendar the app loads, one civil year per file |
| `scripts/checks/liturgy.mjs` | The permanent regression check (`npm run check:liturgy`, part of `npm run check`) |
| `lib/liturgical-calendar.test.ts`, `lib/liturgical-day.test.ts` | Unit tests (`npm test`) |
| `docs/evidence/dl1b-reconciliation.json`, `.md` | Comparison results (generated) and their explanation |
| `docs/evidence/dl1b-review-inventory.csv` | Generated. One row per verified date, for a qualified reviewer |

## 3. Data model (one entry per civil date)

| Field | Meaning | Source |
|---|---|---|
| `date`, `liturgicalYear` | Civil date; the liturgical year it belongs to (named for the year in which it ends) | Rules |
| `season`, `subdivision`, `week` | `advent`, `christmas`, `ordinary`, `lent`, `triduum` or `easter`. Subdivision: `late-advent`, `octave-of-christmas`, `holy-week` or `octave-of-easter`. Holy Week and Pentecost are not seasons | Rules (UNLY §§17–44); checked through titles and the printed psalter week |
| `sundayCycle`, `weekdayCycle` | A/B/C; I/II on Ordinary Time weekdays only | Rules; checked against each calendar's cycles box |
| `status` | `matched`, `provisional` or `unresolved`. Unsupported dates have no entry | Build |
| `celebration` | `id` (stable), `title` (as printed), `rank`, `kind` (`celebration` or `observance`), `colors`, `colorChoice` (the colours are alternatives), `usProper` | Transcription; rank from the rules where none is printed |
| `optional` | Optional memorials (and U.S. observances listed beside a weekday), each with a stable `id` | Transcription |
| `transferredFrom`, `omitted` | A solemnity moved to this date; celebrations impeded on this date | Rules (UNLY §60); checked through titles |
| `masses` | One per Mass (`Vigil`, `Night`, `Dawn`, `Day`, `Chrism Mass`, `Easter Vigil`, `Extended Vigil` and others): `lectionary` numbers and `refs` (references only; `null` when not established) | Transcription; calculated numbers only for provisional dates |
| `obligation` | `mass`: `sunday`, `holy-day`, `none` or `unresolved`; `abrogated` | Rules (cann. 1246–1248; USCCB complementary norm); checked against printed markers and a hand-written fixture |
| `penance` | `penitentialSeason`, `fridayPenance`, `abstinence` (`required`, `encouraged` or `null`), `fast` | Rules (cann. 1250–1253; USCCB norms; 1966 statement); hand-written fixture. Not printed in the calendars |
| `regional` | On the two Ascension days only: one alternative for the five Thursday provinces, one for all others, each with its own celebration, Masses and obligation | Transcription; rules for obligation |
| `source` | Calendar and PDF page; `null` for provisional dates | Transcription |

**What the files do not contain:**
- biographies, prayers, reflections or Bible-study content (later milestones read the calendar by `id`);
- any Lectionary, Missal or calendar prose.

The base entry on the two Ascension days is the observance of the provinces that keep the Ascension on Sunday, the DL0 default. Both alternatives are always present, and nothing is stored about which one applies.

## 4. Coverage (confirmed against the documents)

| Civil dates | Status | Basis |
|---|---|---|
| 2025-01-01 to 2025-11-29 | matched | USCCB LY2025 |
| 2025-11-30 to 2026-11-28 | matched | USCCB LY2026 |
| 2026-11-29 to 2027-11-27 | matched | USCCB LY2027 |
| 2027-11-28 to 2028-12-02 | matched | USCCB LY2028 (`2029cal.pdf` returned 404 on 2026-11-29) |
| 2028-12-03 to 2031-12-31 | provisional | Calculated only |

The figures:
- 1,432 matched dates;
- 1,124 provisional dates;
- 0 unresolved dates.

Provisional dates carry calculated Lectionary numbers but no references. Their obligations are rule-based, and a transferred holy day is `unresolved` (2030-12-09).

## 5. Annual update procedure (when the USCCB publishes a new calendar, usually in spring)

1. Download `https://www.usccb.org/resources/<YEAR>cal.pdf` by hand into `.liturgy-sources/`. Never commit it.
2. Add an entry to `content/liturgy/sources.json` with:
   - its `sha256` (`shasum -a 256`);
   - printings and emendations as printed on its copyright page;
   - start and end, from its cycles box;
   - the cycles;
   - the download date.
3. Run `npm run liturgy:transcribe -- --ly <YEAR>`. It stops on any date it cannot read; fix the parser or add a reviewed correction.
4. Raise `LAST_YEAR` and the file range only if the supported civil range is extended (a decision for the owner).
5. Run `npm run liturgy:build`. Every difference from the calculation is listed with the source and calculated values.
6. For each difference, read the printed entry on the PDF page given, then do one of the following:
   - correct the calculator or the sanctoral table;
   - add a correction (transcription error, with page and reason);
   - add an explained difference to `reconciliation.json` (the calendar is right and the calculator does not model the case, or the calendar prints a variant).

   Never edit a transcription to match the calculation without reading the page.
7. Update `verifiedOn` in `reconciliation.json`; run `npm run check`, `npm test` and `npm run build`; record the result in `docs/content-log.md`.

**Emendations.** The USCCB reissues calendars with emendations after printing; every calendar used so far carries one or more. Each year, and before each liturgical year begins, re-download every calendar still in use:
- **Hash unchanged:** nothing has changed.
- **Hash changed:** `transcribe` refuses the file. Read the new emendation note, update `sources.json`, then transcribe and build again.

**Failure behaviour:**
- `transcribe` and `build-calendar` write to a temporary folder and move files into place only when every year succeeds.
- A failed run leaves the last good `content/liturgy/transcribed/` and `public/liturgy/` untouched.
- `npm run check:liturgy` fails if the committed files differ from a fresh build.
- No runtime service is involved: the app depends only on its own static files.

## 6. Standing guidance (in `lib/liturgical-day.ts`, to be shown by DL1C)

There are standing notes on:
- obligations (general information, not a ruling; evening anticipation; excusing causes; dispensation by a pastor; Eastern Catholics);
- penance (ages; who is not held; substitution on Fridays outside Lent; Ember Days are a tradition, not an obligation);
- readings (your Mass may differ; references and links only);
- each status;
- regional Ascension ("your diocese's province decides; this app does not know where you are").

Wherever local rules or personal circumstances matter, the notes send people to their parish or diocese.

## 7. Size and performance (measured 2026-11-29)

| Measure | Before (DL0 baseline) | After DL1B |
|---|---|---|
| Static export files | 14,167 | 14,174 (+7 annual files) |
| Static export bytes | 155,313,490 | 156,740,290 (+1.43 MB) |
| Application pages | 500 | 500 |
| JavaScript in the export | 1,798,781 bytes | 1,798,781 bytes (unchanged) |
| Search entries; search page (gzip) | 2,308; 477,529 bytes | 2,308; 477,530 bytes (build-ID difference only) |
| `next build` (warm cache, two runs each) | 5.69–5.77 s | 5.67–5.78 s |
| Cloudflare Pages file use | 70.8% of 20,000 | 70.9% |

| Annual file | Raw | gzip | Brotli |
|---|---|---|---|
| 2025–2028 (verified) | 212.0–213.1 KB | 19.4–19.9 KB | 15.3–15.6 KB |
| 2029–2031 (provisional) | 192.5–192.7 KB | 12.3–12.4 KB | 9.4–9.5 KB |
| All seven | 1.43 MB (1,427,907 bytes) | 116 KB | 90 KB |

Further figures:
- `liturgy:transcribe` takes 0.4 s; `liturgy:build` 4.7 s; `check:liturgy` 5.6 s.
- No page or component imports the calendar data, which the check enforces.
- Pages that use it will fetch one year's file, about 20 KB.

F2 (search and export optimisation) is not part of this milestone.
