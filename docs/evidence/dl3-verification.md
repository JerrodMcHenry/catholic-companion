# DL3: Prayer Companion verification (2026-11-29)

**What was tested:** `/prayer` and its 14 collections, on the production server (`next build` and `next start`), using headless Chrome over the DevTools protocol.

**What these results are:**
- These are automated and scripted checks.
- **No human accessibility, screen-reader or usability test was performed** (review item 12.5).
- No qualified theological, liturgical, pastoral, clinical, deliverance or copyright review was performed (items 2.12, 4.7, 7.6, 9.6, 10.12).

## 1. Calendar-linked guidance (page clock pinned to each date)

| Date | Rendered on `/prayer/through-the-day` |
|---|---|
| 2026-07-15 (Ordinary Time) | "Today the Angelus is customary; in Easter Time the Regina Caeli takes its place." |
| 2026-04-10 (Easter Friday) | "Today is in Easter Time, so the Regina Caeli is customary in place of the Angelus." |
| 2026-05-24 (Pentecost) | Regina Caeli (Easter Time ends on Pentecost) |
| 2026-05-25 (the day after Pentecost) | Angelus |

On `/prayer/rosary`, the suggested mysteries were correct on three dates: Joyful on Monday 2026-11-30, Luminous on Thursday 2026-12-03 and Glorious on Sunday 2026-12-06, each with "Any set may be prayed on any day."

## 2. Accessibility (automated only)

**Pages tested:** `/prayer`, `/prayer/morning`, `/prayer/rosary`, `/prayer/seasons-of-life`, `/prayer/spiritual-protection`, `/prayer/stations-of-the-cross`, `/today` and `/live`, each at 390 and 1280 px in light and dark.

**Results (32 runs):**
- axe-core 4.14.0 (WCAG 2.0, 2.1 and 2.2 A/AA): **0 violations**.
- No link, button or disclosure under 44 px. The compact save button measured 48×22 on the first run; it was replaced with the standard save button.
- No horizontal overflow, including at 200% text.
- No skipped heading levels.
- No console errors.

**Readability:**
- Prayer text is 19 px Inter at 1.75 line height, on a card.
- The source sits in small print beneath each prayer, with full edition details once per page ("About these texts").
- ℣ and ℟ are read aloud as "Leader" and "All".

## 3. Performance (390 px, cache disabled, 4× CPU slowdown, 4 runs each; first contentful paint and load, ms)

| Page | Slow 4G FCP | Slow 4G load | 3G FCP | 3G load | JavaScript (transfer) | HTML (transfer) |
|---|---|---|---|---|---|---|
| `/prayer/morning` | 692 / 692 / 728 / 684 | median 1,634 | median 1,274 | median 3,414 | 147,438 B | 15,527 B |
| `/prayer/rosary` | 708 / 672 / 744 / 716 | median 1,671 | median 1,256 | median 3,394 | 147,438 B | 18,392 B |
| `/` | 732 / 696 / 816 / 664 | median 1,676 | median 1,216 | median 3,411 | 150,773 B | 24,175 B |

**Payload:**
- Prayer pages load no calendar file unless they show the Angelus note, which uses the cached year file.
- No prayer data is in client JavaScript: the prayer texts are in the prerendered HTML.

**Static export, compared with the DL2 commit built the same way:**

| Measure | DL2 | DL3 | Change |
|---|---|---|---|
| Files | 14,188 | 14,279 | +91 (15 pages); 71.4% of the 20,000-file limit |
| Bytes | 157,381,589 | 160,734,507 | +3.35 MB |
| All JavaScript | 1,866,871 | 1,882,619 | +15.7 KB |
| Homepage JavaScript | 608,254 B | 608,264 B | +10 B |
| `/prayer/morning` JavaScript | — | 596,571 B (184,581 gzip) | — |
| Search page (gzip) | 477,912 B | 480,161 B | +2.2 KB, 15 new entries |

`next build` takes about 9.7 s for 517 pages.

**For F2:** each prayer page repeats the shared JavaScript (about 147 KB transfer). The export grew 3.35 MB, mostly HTML and RSC payloads for prayer-text pages.

## 4. Search and Saved

**Search (2,325 entries, +15).** Each query reached the expected destination in the top three (`check:prayer`):
- morning prayer, evening prayer, night prayer;
- how to pray;
- Catholic prayers;
- Rosary mysteries;
- Divine Mercy Chaplet;
- Angelus, Regina Caeli;
- Lectio Divina;
- Liturgy of the Hours;
- Stations of the Cross;
- prayer for work, financial hardship, anxiety, healing and family.

**Crisis safety:** crisis searches still pass 70/70. Spiritual Protection is hidden in crisis results. Seasons of Life follows the existing grief rule.

**Saved:** collections can be saved (a new "Prayers" group on `/saved`). Nothing about prayer activity is stored.
