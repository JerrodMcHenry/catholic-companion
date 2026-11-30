# F2: search and export performance proposal (prepared during DL4A, 2026-11-29)

**Status:** proposal only. Nothing has been implemented. F2 is a separate workstream that needs its own approval. No paid infrastructure.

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
