# DL5 verification: Examination of Conscience (2026-11-30)

**What was tested:**
- **Automated checks:** the repository's own.
- **Browser checks:** headless Chrome against the production build.

No human, screen-reader or qualified review has been done.

## Baseline reconciliation (DL4 → DL5)

| Item | DL4 | DL5 | Note |
|---|---|---|---|
| Pages built | 530 | 531 | +1 (`/examination-of-conscience`) |
| Saint profiles | 37 (43 people) | 37 (43 people) | Unchanged (V1 ceiling) |
| Prayer collections and texts | 14 and 48 | 14 and 48 | Unchanged; one link added to the evening prayers |
| Advanced Catholic Studies | 17 subjects, 77 modules, 216 lessons | Same | Unchanged |
| Held recordings | 72 | 72 | Unchanged; none reachable |
| Unit tests | 72 | 73 | +1 (the Saved "page" kind) |
| Calendar dates | 2,556 | 2,556 | Unchanged |
| Static export files | 14,357 | 14,363 | +6 |
| Search entries | 2,360 | 2,369 | +9 (1 page entry and 8 resources) |

## Automated checks

| Check | Result |
|---|---|
| Lint, TypeScript | 0 problems; types pass |
| Unit tests | 73/73 |
| Build | 531 pages |
| `check:safety` | 70/70 |
| `check:held` | 0 problems; 72 held; 2,369 search entries; 3,938 generated files |
| `check:saints` | 1,099/1,099 |
| `check:learning`, `check:studies` | 355/355, 17,695/17,695 |
| `check:liturgy` | 33,897/33,897 (+1: the new page file is scanned for calendar imports) |
| `check:today` | 9,035/9,035 (the Martha, Mary and Lazarus override is recorded and checked) |
| `check:prayer` | 583/583 (+1: the evening link to the page is allowed) |
| `check:examination` (new) | 129/129: privacy, curation, teaching and safeguarding text, navigation, search and crisis exclusion, and the built page |

**Searches** (top results, as displayed):
- "examination of conscience", "daily examen", "preparing for confession", "first confession", "returning to confession", "scrupulosity" and the audience searches now reach the page.
- "ten commandments", "mortal sin", "venial sin" and "act of contrition" keep their existing first results.
- Crisis searches ("I want to die because of my sins", "my husband hits me and I feel guilty") never show the page; it is marked `avoid-in-crisis`.

## Browser checks

**Accessibility:**
- `/examination-of-conscience` and `/today`, at 390 and 1280 px, in light and dark: 8 runs.
- axe-core (WCAG 2.2 AA): **0 violations**.
- No controls under 44 px; no horizontal overflow at 100% or 200% text; no heading skips; **0 inputs, textareas, selects or forms**; no console errors.

**Keyboard:**
- 25 Tab presses from the top of the page, through the skip link, navigation, Save, the six in-page chips, links and cards.
- Every focused element showed a visible focus indicator.

**Privacy:**
- After loading the page and following an in-page link: localStorage, sessionStorage and cookies were all empty.
- After pressing Save: the only stored item was `[{"kind":"page","id":"examination-of-conscience"}]`, and `/saved` listed the page under "Guides".
- The page's own requests were same-origin page prefetches (GET) only. No other requests, and nothing sent.

**Screenshots** (session scratchpad, not committed):
- `exam-<width>-<scheme>.jpg` (full page);
- `today-examen-<width>-<scheme>.png`.

## Size (static export, compared with DL4)

| Measure | DL4 | DL5 | Change |
|---|---|---|---|
| Files | 14,357 | 14,363 | +6 (71.8% of 20,000) |
| Bytes | 164,372,656 | 164,864,286 | +0.49 MB |
| `search.html` (gzip) | 496,053 | 497,505 | +1.45 KB |
| `/today` HTML (gzip) | 16,727 | 17,512 | +0.79 KB (the Evening Examen) |
| `/today` scripts (gzip) | 190,829 | 190,926 | +97 B |
| Homepage HTML and scripts (gzip) | 23,683 and 187,906 | 23,686 and 187,910 | Unchanged within a few bytes |
| `/examination-of-conscience` (gzip) | — | HTML 23,578; scripts 184,584 (shared) | New |

The page adds no new client code. It is prerendered, with only the Save button interactive.

## DL5 closeout (2026-11-30)

**Changes:** forgotten-sin wording corrected; youth examinations held.

**Checks:**
- `check:examination`: 125/125. Its checks were reorganized: youth groups and searches were removed, and the hold and the wording are now checked.
- `check:held`: 2,367 search entries (−2 youth resources).
- `check:safety`: 70/70.
