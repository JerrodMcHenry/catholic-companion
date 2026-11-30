# DL4 verification: Saint of the Day (2026-11-29)

**Scope:** the reduced-scope plan in `docs/saint-of-the-day-plan.md`:
- 13 new profiles (37 in total);
- the Saint of the day section in *Walking with God* on `/today`.

**Not changed:** the homepage card. **Not added:** routes, images or dependencies.

**What was tested:**
- **Automated checks:** the repository's own.
- **Browser checks:** headless Chrome against the production build.

No human or assistive-technology testing has been done (review item 12.6).

## 1. Automated checks

| Check | Result |
|---|---|
| Lint, TypeScript | 0 problems; types pass |
| Unit tests (`npm test`) | 72/72, including 7 new tests in `lib/saint-of-the-day.test.ts` |
| Build | 530 pages (517 + 13 profiles) |
| `check:safety` | 70/70 |
| `check:held` | 0 problems; 72 held recordings; 2,360 search entries; 3,923 generated files |
| `check:saints` | 1,099/1,099 (was 895). Adds the 13 profiles, statuses (Ozanam as Blessed; Newman as Doctor), searches and spellings, collections, the 37-profile ceiling, and the sensitive-wording notes |
| `check:learning`, `check:studies` | 355/355, 17,695/17,695 |
| `check:liturgy` | 33,896/33,896 |
| `check:today` | 9,035/9,035 (was 94). Runs the selection rules on all 2,556 supported dates |
| `check:prayer` | 582/582 |

## 2. Daily selection across all 2,556 dates (2025–2031)

| Result | Days |
|---|---|
| A saint is the day's celebration | 497 |
| Only optional memorials of saints | 554 |
| Several saints on one day (part of the two rows above) | 124 |
| The Lord's day: no saint featured | 519 |
| A Marian, angels or All Saints celebration, pointing to its topic | 120 |
| A saint for reflection (a free weekday) | 866 |
| Provisional (calculated) dates among them | 1,124 |

**What the check confirms on every date:**
- Every saint the calendar celebrates is shown.
- Nothing that is not a saint's celebration is shown as one.
- Roles match the calendar.
- Every saint has a profile or a verified link.
- Sundays and the Triduum show no saint unless a saint's solemnity replaces the Sunday.
- A saint for reflection appears only on a free weekday, and never from a held profile.
- Results are deterministic.
- 29 February 2028 is present.
- Missing data gives a labelled saint for reflection.

The check found one real gap while it was being written: the Easter octave weekdays (ranked as solemnities) were being presented as saints. They are now classified as days of the Lord.

## 3. Browser checks (production server, Chrome with the clock pinned to each date)

**18 dates, each read back from the page:**

| Date | Case | Shown |
|---|---|---|
| 2026-01-28 | Memorial with a profile | St Thomas Aquinas: introduction, "For today", profile link |
| 2026-07-18 | Optional memorial; U.S. date differs from Vatican News | Camillus de Lellis: link to Vatican News 14 July |
| 2026-11-29, 2026-03-31, 2026-04-03, 2026-04-11 | Sunday, Holy Week, Good Friday, Easter octave | "Today the Church keeps the day of the Lord…" |
| 2026-10-02 | Guardian Angels | Celebration with a link to *Angels* |
| 2026-12-29 | Octave day with an optional memorial | The octave day first, then Thomas Becket |
| 2026-08-27, 2026-07-14 | Profiles held for review (Monica, Kateri) | Name, rank and profile link only |
| 2026-10-09 | Several saints | Newman (profile) first, then Denis and Companions, and John Leonardi |
| 2026-01-05 | Saint without a profile | John Neumann: link to Vatican News |
| 2026-01-08 | Free weekday | Saint for reflection (the Martins), labelled as not today's celebration |
| 2028-02-29 | Leap day | Saint for reflection (Juan Diego) |
| 2031-12-31 | Year boundary, provisional | Octave day, then Sylvester I |
| 2032-01-01 | Unsupported year | Saint for reflection, "Today's calendar is not available" |
| 2026-12-26, 2026-03-19 | Saints' feast and solemnity | Stephen (held: name and link); Joseph (featured) |
| 2026-06-10, year file missing (404) | Missing data | Saint for reflection; no celebration claimed |

**Views:**
- 6 kinds of day (profile, reflection, external, Lord's day, topic, held), each at 390 and 1280 px, in light and dark: 24 runs.
- axe-core (WCAG 2.2 AA): **0 violations** in all 24.
- No controls under 44 px in the section; no horizontal overflow at 100% or 200% text; no heading skips; no console errors.

**Screenshots:** `saint-<kind>-<width>-<scheme>.png`, kept in the session scratchpad (not committed).

## 4. Performance and size

**Cold loads of `/today`** (390 px, cache disabled, 4× CPU, 4 runs each), measured as the time until the Saint of the day section shows:

| Profile | DL4 (each run) | DL2 baseline |
|---|---|---|
| Slow 4G | 1,989 / 1,966 / 2,048 / 1,984 ms (median 1,987) | 2,000 ms (Today information ready) |
| 3G | 4,206 / 4,112 / 4,139 / 4,078 ms (median 4,126) | 4,060 ms |

The section appears with the calendar data the page already loads. It adds no request.

**Static export** (`output: "export"` in a copy):

| | DL3 | DL4 | Change |
|---|---|---|---|
| Files | 14,279 | 14,357 | +78 (71.8% of 20,000) |
| Bytes | 160,734,507 | 164,372,656 | +3.64 MB |
| `search.html` (gzip) | 480,161 | 496,053 | +15.9 KB (+3.3%) |
| `/today` scripts (gzip) | 187,556 (DL2) | 190,829 | +3.3 KB (DL3 and DL4 together) |
| `/today` HTML (gzip) | 13,499 (DL2) | 16,727 | +3.2 KB (DL3 and DL4 together) |
| Homepage scripts (gzip) | 187,898 (DL2) | 187,906 | +8 B (unchanged) |

**Variance from the plan:**
- The plan estimated +3–4 KB for search. The measured growth is 15.9 KB, because the profiles' full text is indexed like every topic.
- This adds to the search-speed problem that F2 addresses (`docs/f2-performance-proposal.md`). It is not a new blocker.
