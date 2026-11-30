# F2: search and export performance (proposal 2026-11-29; F2 results 2026-11-30)

**Status:** F2 completed on 2026-11-30 (results in §6); the proposal below is kept as history. No paid infrastructure, dependencies or backend were added.

## 1. Where things stand (measured)

| Measure | Value | Source |
|---|---|---|
| Search: cold load to results, median of 16 runs | Slow 4G 4.26 s; 3G 8.61 s | DL0 baseline (`docs/daily-catholic-companion-plan.md` §26) |
| Search page (gzip) | 481 KB (DL0); 480,161 B (DL3) | DL3 export |
| Search entries | 2,308 (DL0); 2,325 (DL3); about 2,555 projected after DL4 | `check:held` output; saint plan §11 |
| Static export | 14,279 files (71.4% of Cloudflare's 20,000), 160.73 MB | DL3 export |
| Parish dataset | 11,135 files (78% of all files) | DL0 baseline |
| Calendar data on Today and the homepage | One year file, about 21.6 KB gzip; the day appears about 2.0 s (slow 4G) and 4.1 s (3G) after a cold load | DL2 evidence |

**Targets (owner):** search under 2 s on slow 4G and under 4 s on 3G, with no loss of accuracy or safety.

## 2. Why search is slow (to confirm with a profile before changing anything)

The whole index (every entry's searchable text) is shipped inside the search page's data, so the browser must download and parse about 480 KB compressed before the first query can run.

## 3. Options (smallest first; each measured before and after)

1. **Two-stage index.**
   - A small first-stage index, with titles, alternative names and crisis keywords (estimated at a tenth of the size), loads with the page and answers most queries at once.
   - The full index loads in the background, and results refine when it arrives.
   - Crisis detection stays in the first stage, so safety never waits.
2. **The index as a static, cached JSON file** fetched by the search page, instead of being embedded in the page's data. The browser can cache it across visits, and other pages stop carrying it.
3. **A leaner index:**
   - remove duplicated text;
   - shorten the lowest-weight "detail" fields;
   - store field weights once.

   Accuracy is guarded by the 70 safety searches and a fixed set of expected results.
4. **Prefetch when idle** from pages that link to search (not on the homepage's first load).

**Export and file count:**

5. **Parish dataset:** larger cells (for example doubling the cell size) would cut its 11,135 files by about three quarters, keeping file sizes small. This is the single biggest headroom gain under the 20,000-file limit.
6. **Calendar loading:** a `<link rel="preload">` for the current year's file on `/` and `/today`, or a small current-month slice, would shorten the time before the Today card shows the day.

## 4. Guardrails

- Search accuracy: the existing search tests plus a new fixed list of query-to-result expectations.
- Search safety: `check:safety` stays 70/70, and crisis results are never delayed by the second stage.
- No change to Saved, the held-recording rules or content.
- Measure with the same throttled harness as DL0, 16 runs per profile, every run reported.

## 5. Proposed order

1. Profile the search page (CPU versus network).
2. Option 2, then option 1, measuring after each.
3. Option 5 (parish files).
4. Option 6 (calendar).
5. Option 3 only if still needed.

Each step is a separate, reversible change.

## 6. F2 results (2026-11-30)

All figures come from Chrome emulation on a local production server (`next start`, gzip): a 390 px mobile viewport, cache disabled, CPU slowed 4×, median of 5 cold runs. **These are simulated laboratory results, not real-device or real-network measurements, and no real-world performance is claimed.** Cloudflare Pages serves brotli, which makes every payload smaller still.

### Reproduced baseline (before F2)

**Inventory:** as expected.
- 538 pages (as `next build` counts them: 540 after F2, with the two index routes).
- 205 teaching topics, plus 37 profiles covering 43 people.
- 216 lessons, 194 studies, 48 prayers, 14 collections, 8 novenas, 12 devotions, 7 journeys.
- 93 tests, 12 check suites, 70/70 safety searches, 72 held recordings.
- 14,418 files, 167.8 MB.

**Search:**
- Results for `?q=grace`: slow 4G 4.52 s; 3G 8.99 s.
- A query typed into the box before the page was ready: the box is ready at 4.10 s / 8.61 s, results at 4.49 s / 9.01 s.
- Main-thread long tasks: about 290–320 ms.
- These are slightly slower than DL9's 4.0 s / 8.5 s because this harness waits for the results to render, not only for loading to finish.

**Other pages:** usable in 1.65–2.35 s on slow 4G and 3.4–4.7 s on 3G, the same as DL9.

**Shared scripts:** 142–151 KB transferred on a simple page. DL9's "about 180 KB" summed every script tag, including a 39 KB polyfill bundle that modern browsers skip (`noModule`).

### Bottlenecks found

1. **Search:** the whole index (2,390 entries, 2.05 MB as JSON, 484 KB gzip) travelled inside the page, so results waited for the whole download, for parsing and for hydration. Network transfer dominates. Building the index takes about 71 ms and the slowest typo-tolerant query about 120 ms, unthrottled.
2. **Shared scripts:** about 139 KB of the shared payload is the framework (React DOM about 72 KB, the Next.js router about 46 KB, Next.js internals about 21 KB). The app's own shared code is about 1 KB; page code is 6–16 KB, already split per page.
3. **Today:** its page bundle (16.4 KB) carried the whole journeys and devotions modules, including the hubs' "Now" panels, for two one-line components. Two modules also each had their own copy of a calendar-year hook.
4. **Parish data:** 11,132 cell files (77% of all files; 29.7 MB in the export).

### Implemented

1. **Two-stage static search index** (owner-approved architectural change).
   - The search page no longer embeds the index.
   - Two files are built from `content/search-entries.ts` by static route handlers (`app/search-index.json/route.ts`, `app/search-rest.json/route.ts`, using `lib/search-data.ts`):
     - first, the app's own pages with their strongest fields (weight 3 and above): 123 KB gzip, 97 KB brotli;
     - then everything else: the remaining fields and every resource, 409 KB gzip, 309 KB brotli. It is fetched after the first, so the two never compete for bandwidth.
   - The first file is preloaded. Results appear from the first part and refine when the rest arrives; the status reads "· more results loading…".
   - On failure, the message is "Search could not load. Try again", or "Some results could not load. Try again", with first-part results kept.
   - Crisis guidance never waits for the index (`isCrisisQuery` uses its own phrase list), and a query typed before the page is ready is kept.
2. **Today's seasonal lines** moved to `components/today-seasonal.tsx`, and the shared hooks to `components/calendar-hooks.ts` (one copy of `useYear` and `useCurrentJourney`).

### Before and after

| Measure | Before | After |
|---|---|---|
| Search page HTML (gzip) | 505.8 KB | 7.5 KB |
| Search results, `?q=grace`: slow 4G / 3G | 4.52 s / 8.99 s | **3.03 s / 6.52 s** |
| Query typed early, results: slow 4G / 3G | 4.49 s / 9.01 s | **3.01 s / 4.9 s** (3G re-measured directly, 3 runs; the harness missed this case) |
| Box and crisis guidance ready (typed early): slow 4G | 4.10 s | **2.15–2.61 s**; the crisis notice for a typed disclosure at 2.15 s, before the index arrives |
| Search main-thread long tasks | about 300 ms | about 40 ms |
| Today scripts (gzip, all script tags) | 195.6 KB | 192.8 KB (−2.8 KB) |
| Today usable: slow 4G / 3G | 2.16 / 4.27 s | 2.12 / 4.22 s |
| Other pages | 1.65–2.35 s / 3.4–4.7 s | unchanged within noise |
| Static export | 14,418 files, 167.8 MB | **14,420 files, 161.4 MB** (−6.4 MB: the index is no longer copied into the search page's generated files) |

**The owner's targets** (under 2 s on slow 4G, under 4 s on 3G) **were not met for search results.** Fonts (87 KB) and the framework (about 140 KB) take most of that budget before any index byte. The box and crisis guidance do meet the slow-4G target in most runs. The best verified improvement is above.

### Accuracy and safety (unchanged behavior)

- **Final results:** identical to before, scores included. Checked on 2,917 queries in the scratch copy (every title and alias, and hard cases), and in `lib/search-data.test.ts` on a sample of about 280 queries.
- **Nothing lost:** the split-and-merge round trip preserves every entry and field (test). The built JSON files must equal the source (`check:safety`).
- **Safety:** `check:safety` runs on the index exactly as the browser merges it (70/70). It also checks the danger rules on the first part alone (66/66): banned pages never appear first or in the top 3 during the interim.
- **Interim results:** the first part alone gives the same top result for 51% of the 2,917 queries. Most misses are searches for an outside resource's title, which arrive with the second part. The status line says more results are loading.
- **Unchanged:** normalization, typo tolerance and exact objection matching (`lib/search.ts` is untouched); held exclusions (0 problems; the check scans the new JSON files); privacy (search runs in the browser; no query leaves the device).

### Assessed and not changed (rejected or deferred)

| Option | Result | Decision |
|---|---|---|
| One static index file | Results 4.0 s / 9.1 s: only about 11% sooner | Rejected for the two-stage design |
| Core plus detail split (all entries, detail text later) | 273 KB first file; results 4.0 s on slow 4G | Rejected: too little gain |
| Drop the detail text from the index (Phase 8 experiment) | Two regression cases failed | Not repeated; no searchable text was removed |
| Compact lossless encoding of the index | About 6% smaller after gzip | Rejected: not worth the complexity |
| 1° parish cells | Files 11,132 → 5,036, requests per search 4 → 2, but data per search about 17 → 28 KB median, 41 → 89 KB 90th percentile | **Owner decision: keep 0.5°**; 1° is the lever if file headroom is needed |
| A current-month calendar slice for Today | Would save about 20 KB once, but adds 84 files and a second calendar format, and the hubs need the whole year | Rejected: duplicate data |
| Not preloading fonts | Saves 87 KB from first loads, but causes a font swap on every page | Not done: design change, outside F2 |
| Reducing framework code | No reasonable application-level change | Not attempted |

### Remaining limitations

- **Search results on 3G** still take about 5–6.5 s; the full result set about 12 s, while the 409 KB second part arrives.
- **Shared framework scripts** (about 140 KB) and fonts (87 KB) dominate every first visit.
- **Parish files** remain 77% of the export's file count (14,420 of 20,000 used).
- **Not measured:** real devices, real networks or brotli delivery.
