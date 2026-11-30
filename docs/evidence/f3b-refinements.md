# F3B evidence: approved usability, navigation and accessibility refinements (2026-11-30)

These are targeted refinements approved after the F3A audit (`docs/evidence/f3a-usability-audit.md`).

**Not changed:** the homepage, the five navigation destinations, typography, colors, routes, the F2 search architecture, the privacy architecture and the content inventory.

**Deferred (P3), to be tested with people:** navigation label wording (including the "Warfare" tab), navigation font sizes, the typography system.

Everything below comes from automated checks and a scripted headless-Chrome audit on a local production build. **No theological, clinical, pastoral or human accessibility approval is claimed. Audit P0-1 (the crisis line) remains open for clinical review.**

## 1. Implementation status

| Item (F3A) | Status | What changed |
|---|---|---|
| P1-1 Beginner wayfinding | Done | Discover opens with one highlighted card, "**New here? Start here**" → Foundations. "Educational Paths" is renamed "**Learn the Faith**" (page title, heading, Discover card, breadcrumbs, search entry; "Educational Paths" kept as a search alias; the route `/learn` is unchanged). The Journey card is no longer highlighted and says plainly who it is for. OCIA is explained in plain words where it first appears ("the parish preparation for adults"; on `/start`, "the Order of Christian Initiation of Adults… the way a parish prepares adults to become Catholic") |
| P2-2 Legacy stage map | Done | The "eight Journey stages" box on `/start` is a native disclosure. Its content, links and `#stage-1` … `#stage-8` anchors are inside; a link to `/start#stage-3` opens it and shows the stage (verified in Chrome) |
| P1-3 F1-06 | Done | Foundations Unit 7 (The Mass & Sacraments) now lists three existing topics: **`why-go-to-mass-on-sunday`** (Sunday Mass, including serious reasons that excuse and dispensations), **`who-can-receive-communion`** (eligibility and preparation) and **`how-to-receive-communion`**. No new content |
| P1-2 Today menu | Done | A compact "On this page" menu: Morning · Scripture · Through the day · Evening · Bible study · Sacraments. Plain anchors (no script) to existing sections, with a new `#readings` anchor on "Today's Mass readings". One row that scrolls sideways on phones (48 px tall), wrapping on wider screens. Section headings gained a 24 px scroll margin, so every anchor lands 24 px from the top |
| P2-6 Calendar badge | Done | "Automatically matched against the published U.S. liturgical calendar" → "**Checked automatically against the U.S. bishops' published calendar (not reviewed by a liturgist)**". The provisional and unresolved notices, and the calendar page's full source note, are unchanged |
| P2-1 Reading width | Done | A `measure` class caps prose (paragraphs, list items, definitions) at 70ch on Today, Novenas and Devotions, Spiritual Journeys, Bible Study, prayer collections, Journey to Catholicism and Foundations. Cards, grids, maps and tables are unaffected |
| P1-6 Novena and devotion cards | Done | **Novenas:** the name, "Why pray it", "When" and the publisher's prayer card (one tap to the prayers) stay visible; the introduction, how to begin, more resources, related links and sources are in a native "About this novena and how to begin" disclosure. **Devotions:** the name, introduction and main links stay visible; the practice, liturgy and custom labels, resources and sources are in "How to practice it, and sources". The private-revelation note stays visible. "Now" (the novena of the day) is unchanged at the top |
| P1-5 Search corrections | Done (data only) | `searchCorrections` in `content/search-entries.ts`: "Pray" and "Praying" → Prayer Companion; "Saint of the Day" → Today, and "Saint of the Day profiles" → Mary, Saints & Martyrs; "Is God real?" → Does God Exist?; "depressed", "depression", "feeling low" → Are My Feelings Sinful? (and Does God Still Love Me?). **The hardship mappings are provisional pending clinical review (item 7.13)** |
| P0-1 Crisis line | Done (provisional; P0-1 open) | **Level 1:** any search mentioning suicide or self-harm shows the owner-approved support line above the results, without filtering them. **Level 2:** the existing full notice and restricted results are unchanged. Never both. See §4 |
| P1-4 Parish message | Done | Messages depend on whether typed place search is configured. In production (not configured) they never suggest it, and point to MassTimes.org (an existing registry resource). The "isn't available yet" line links MassTimes.org |
| P2-3 Parish onward links | Done | "Before you go": Your first Mass · How to go to Confession · Today's readings · Can I receive Communion? · Finding and joining a parish |
| P2-4 Map console error | Done | MapLibre 6.20 `setMissingStyleImageResolver` supplies a transparent 1×1 image for the style's missing decorative patterns (such as `wood-pattern`). No console errors in Chicago, London (dark) or Sydney |
| P2-5 F1-13 Scripture links | Done | New `npm run check:scripture` (3,690 checks). See §5 |

## 2. Before and after

**Page lengths** (390 × 844 phone unless noted):

| Page | Before (F3A) | After | Change |
|---|---|---|---|
| Today | 9,756 px | 9,848 px | +92 px for the menu; every part reachable in one tap |
| Novenas and Devotions | 29,184 px | 22,716 px | −22% (the prayer link and timing stay visible, so the cut is smaller than the prototype's −44%) |
| Journey to Catholicism | 7,742 px; 4,634 px at 1280 | 7,160 px; 4,256 px | −7.5% / −8% |
| Discover | 4,342 px | 4,613 px | +271 px for the Start here card |

**Reading width (desktop):** prose that ran 96–128 characters per line on Today, Novenas, the Journeys, Bible Study, prayer collections, `/start` and Foundations now measures at most about 90 by the audit's estimate (the 70ch cap is about 75–85 characters of Inter). Topics and lessons were already within range.

**Screenshots** (session scratchpad, not committed):
- before: `f3a/shots/` and `f3a/compare/*-current-*`;
- after: `f3b/shots/`: `discover-after-390-light/dark`, `learn-after-390-*`, `journey-after-1280`, `today-firstscreen-after-light/dark`, `devotions-novenas-after-light/dark`, `parish-denied-after-390`, `search-is-suicide-a-sin-390`.

## 3. Search results (after)

| Query | First results |
|---|---|
| pray / praying | Prayer Companion, then Praying to the Saints |
| saint of the day | Today, then Mary, Saints & Martyrs (Latter-day Saints third) |
| is god real | Does God Exist? |
| depressed / depression | Are My Feelings Sinful?, then Does God Still Love Me? (both say depression is a health matter, not weak faith or anything demonic, and recommend a doctor or counselor) |
| feeling low | Are My Feelings Sinful?, then Discernment (in Spiritual Warfare; it says low mood needs a doctor as well as a priest). **Flagged for clinical review** |

**Unchanged:** exact objection matching ("is the bible the only authority" → Sola Scriptura), typo tolerance ("athiest" → Atheism), "how to pray" → How to Pray, "prayer" → What Is Prayer?

**Guarded:** these expectations are in `check:safety` (14 checks), including a rule that "depressed", "depression" and "feeling low" never lead first to spiritual-warfare pages.

**Not changed (pre-existing, outside the approved list):** "praying to saints" gives "Can Catholics pray directly to God?" first.

## 4. Crisis-search behavior (provisional; clinical review item 7.12)

| Level | When | What shows | Results |
|---|---|---|---|
| 2 (existing, unchanged) | Personal disclosure or danger (`isCrisisQuery`), for example "I want to kill myself", "I'm thinking about suicide", "self-harm", "suicidal …", "my husband hits me" | The full crisis notice (988, 911, findahelpline.com, child abuse reporting) | Restricted as before (`crisisResults`) |
| 1 (new) | Any mention of suicide or self-harm otherwise (`isSensitiveSubject`): "suicide", "suicide prevention", "is suicide a sin", "Catholic teaching on suicide", "self-injury", misspellings ("sucide", "suicde", "suiside") and accented forms ("suïcide") | The owner-approved line, verbatim: *"If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the United States, call or text 988. Outside the United States, visit Find a Helpline. If there is immediate danger, contact local emergency services."* | Unchanged; educational results are not suppressed |
| None | Everything else ("grace", "depressed", "my mom just died", "death penalty", "euthanasia", "self-control") | — (the "Need urgent help? 988" footer remains for ordinary searches) | Unchanged |

**Rules:**
- Never both.
- The Level 1 line replaces the footer for those searches, to avoid a duplicate.
- Both levels are decided from the query alone, in the browser, before and independently of the search index. Nothing is stored or sent.

**Verified:**
- **Unit tests** (`lib/crisis.test.ts`, 3 new): Level 1, Level 2 and neither, with case, punctuation, misspelling and accent variations. The existing "self-harm" and "suicidal" searches stay Level 2, as before.
- **`check:safety`:** 18 support-level checks, including that Level 1 does not filter results. The existing 70/70 and the 66/66 early-index cases still pass.
- **Browser:**
  - The support line appears above the results for every Level 1 query.
  - Typed early on emulated slow 4G, it appears at 2.05 s, before the index arrived at 2.28 s.
  - With the index request failing, Level 1 and Level 2 still show, with "Search could not load. Try again".

**P0-1 remains open:** the wording and the detection list need the clinical reviewer.

## 5. Scripture link verification (F1-13)

`scripts/checks/scripture-links.mjs` (`npm run check:scripture`, now part of `npm run check`; no network):
- **Links:** collects every `https://bible.usccb.org/bible/…` link from the content modules (including data shown only in the browser), `public/bible-study` and the built pages. That is 425 chapter links and 186 daily-readings links.
- **Chapter links:** the book identifier must be one of the 73 USCCB identifiers, and the chapter must be a whole number within the book's NABRE chapter count (Joel 4, Malachi 3, Esther 10, Daniel 14, Psalms 150, and so on).
- **Daily-readings links** (`/bible/readings/MMDDYY[-suffix].cfm`) are validated as real dates. They are not Scripture chapters.
- **Visible references** (1,111 pairs such as `{ passage: "Luke 2:1–20", url }`) must name the linked book, and a chapter the reference includes ("1 Corinthians 12:31–13:13" may link to 12 or 13).
- **Non-Scripture titles** ("St. John Paul II, Salvifici Doloris", "Wisdom of the Desert Fathers", "Acts of the Council of Trent", "Song of Bernadette") are not turned into links by the Lectionary parser.
- **Mutation test:** a temporary `joel/5` and a misspelled `jonas/1` were both reported, then reverted.

**Structural only.** It does not establish that the USCCB pages are live, or that a passage is apt or rightly interpreted.

**Live availability is a separate, manual check,** like P0-10: open a sample of chapter and daily-readings links in a browser before release (usccb.org refuses scripted requests). It was not run in F3B. Routine builds never depend on the network.

## 6. Accessibility (automated)

**80 views** (20 pages × 390 and 1280 px × light and dark, every disclosure open): axe 0 violations, no target under 44 px, no overflow at 200% text, no heading skips, one `h1` per page, no console errors.

The 20 pages were: home, Today, Discover, `/start`, Learn the Faith, Foundations, Advanced Studies, search for "suicide" and "grace", Novenas, Journeys, Bible Study, Prayer Companion, Morning prayer, Find a Parish, Faith & Life, Live the Faith, a topic, the calendar and the Examination.

**Keyboard:**
- Tab reaches each Today menu chip with a visible focus ring, and Enter follows the link.
- Space and Enter open the disclosures.
- Back returns to the top after a menu jump.
- Deep links (`#novena-christmas`, `#devotion-holy-souls`, `/start#stage-3`) land on their target with the prayer link visible; the stage link opens its disclosure.
- Saved still stores only the page id.

**Limitations:** emulation only. Human and assistive-technology testing is P0-5, with the tasks in `docs/beta-testing-plan.md`.

## 7. Performance (same F2 conditions, median of 3)

| Page | Slow 4G usable (F2 → F3B) | 3G usable (F2 → F3B) | HTML |
|---|---|---|---|
| Today | 2.12 → 2.14 s | 4.22 → 4.23 s | +0.5 KB (menu) |
| Search (`q=grace`) | 3.03 → 3.03 s | 6.52 → 6.26 s | Unchanged |
| Novenas and Devotions | 2.10 → 2.12 s | 4.20 → 4.29 s | +0.7 KB |
| Discover | 1.65 s | 3.39 s | +0.3 KB |
| Find a Parish | 1.68 → 1.71 s | 3.45 → 3.46 s | +0.5 KB |

No meaningful change.

**Static export:** 14,420 files (unchanged), 161.6 MB (+0.2 MB).

## 8. Verification by checkpoint (commands run)

| # | Checkpoint | Commands | Result |
|---|---|---|---|
| 1 | Navigation, Foundations, terminology | `npm run lint`, `npm run typecheck`, `npm test`, `npm run check`; `check:learning` with new F1-06, Discover-order and disclosure assertions (366); browser: Discover, Learn the Faith and `/start` in both themes, `/start#stage-3`, keyboard, axe | All pass; lint 0; 97 tests |
| 2 | Today, reading width, devotions | Same suites; a width scan of 15 pages at 1280 px; browser: Today menu (row height, anchors, landing at 24 px, Tab focus, Back), novena and devotion deep links, Space on disclosures, Saved | All pass |
| 3 | Search, crisis, parish, Scripture | Same suites, plus `check:safety` (18 support-level, 14 corrections, 70/70, 66/66), the new `check:scripture` (3,690) and its mutation test; browser: Level 1 and 2 ordering, early typing on slow 4G, index failure, parish denied and granted, map console in three places | All pass; 100 tests |
| 4 | Final regression and export | Same suites; 80-view accessibility audit; performance spot check; static export | All pass; 14,420 files |
