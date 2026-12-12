# NE2: Prayer Experience (2026-12-12)

**Status:** implemented locally, awaiting the owner's personal review. Nothing is staged, committed, pushed or deployed.
- **Scope:** recommendations R1–R10 of `docs/ne2-prayer-audit.md`, all approved by the owner.
- **Method:** measurements are by Claude, scripted on the production build in headless Chrome. A phone is 390×844 with
  the bottom bar subtracted, so one "screen" is 779px.
- **Not:** testing with real people or assistive technology, and not theological, pastoral, clinical or accessibility
  review.

## 1. What changed

| Rec. | Change | Where |
|---|---|---|
| R1 | **Pray a prayer now:** 12 common prayers at the top of Pray, each opening on the prayer's text. Pray along with a recording: the Rosary, the Divine Mercy Chaplet, lectio divina | `app/prayer/page.tsx`; `prayerHref` in `content/prayers.ts` |
| R2 | **Search by intent:** one entry per traditional prayer text (28), opening at the text. A small exact-name preference (`exact` in `lib/search.ts`) applies only when the whole query is the prayer's name | `content/search-entries.ts`, `lib/search.ts` (+1 unit test) |
| R3 | **Guided Rosary:** every prayer visible in the steps (no closed panels). On its first appearance a prayer is shown in full with its source; when it recurs, its words are shown in place. The decades step lists the five decades of today's set (any set can be chosen), each with its mystery, its Scripture and the Our Father, Hail Mary ("ten times") and Glory Be written out. Pray-along recordings open the steps, and Bishop Barron's recording for the chosen set sits above the decades | `components/prayer.tsx`, `components/prayer-today.tsx` (`RosaryDecades`), `content/prayers.ts` |
| R4 | **All novenas and devotions:** a directory right after "Now" (8 novenas, 12 devotions), each opening at its entry | `app/novenas-and-devotions/page.tsx` |
| R5 | **The prayers on this page:** all 18 Essential Prayers listed at the top, each opening at its text | `app/prayer/[slug]/page.tsx` (`directory`) |
| R6 | **Labels:** collection cards on Pray and "More from the Prayer Companion" read *Prayers*, *Guided prayer* or *Begin here*. Teaching cards on the collection pages read *Learn*. Pray's teaching section is "Learn about prayer" | `collectionLabel` in `content/prayers.ts`; `components/prayer.tsx`; `app/prayer/page.tsx` |
| R7 | **Learning to Pray:** "Pray now: three prayers to begin with" (the Our Father, Hail Mary and Glory Be, with their sources), right after "How to begin". All guidance is kept | `content/prayers.ts` |
| R8 | **Pray along:** the Ascension "Pray with Us: The Holy Rosary" recording moves from "Understanding the Rosary" to the start of the steps. The Divine Mercy pray-along moves up beside the complete prayers. Review labels are unchanged | `content/prayers.ts`, `components/prayer.tsx` |
| R9 | **Confession in three steps:** choose an examination, the Act of Contrition, how to go to Confession. Links at the top of "Preparing for Confession"; the teaching and safeguarding text is unchanged | `app/examination-of-conscience/page.tsx` |
| R10 | **Divine Mercy:** the link to the complete prayers (Marian Fathers) and the pray-along recording come before the steps. The words are still not reproduced (copyright) | `content/prayers.ts` |

**What was not changed:**
- No prayer text, explanation, recording, route, destination or collection was added or removed.
- Today, the seven destinations, the copyright notices and source footers, the crisis notices and the review labels
  are untouched.
- No tracking, counters, accounts or storage were added.

`PrayerCard` gains an optional `flat` variant, used only inside the Rosary steps; its default, which Today uses, is
unchanged.

## 2. Before and after (phone)

| Journey | Before NE2 | After NE2 (tapped in the browser) |
|---|---|---|
| Pray the Memorare | Pray, Essential Prayers, then 8.3 screens of scrolling | Pray, "Memorare" (0.9 screens down): lands on the text |
| Pray the Act of Contrition | Pray, Essential Prayers, then 7.3 screens | Pray, "Act of Contrition": lands on the text |
| The Angelus, the Morning Offering | Pray, a collection, then scroll | One tap from Pray: lands on the text |
| Search "Our Father" | The teaching topic first; the collection third | **The prayer's text first**; the teaching topic second |
| Search "What does the Our Father mean?" | The teaching topic | The teaching topic (unchanged) |
| Pray the Rosary decade by decade | Mysteries in a box at 1.0 screens, steps at 2.2, every prayer behind a closed panel (10 panels) | Read straight down: opening prayers in full, then five decade cards, each with its mystery and prayers; no panels |
| Rosary pray-along video ("Pray with Us") | 6.0 screens down, in "Understanding" | 2.4 screens down, at the start of the steps; one tap from Pray |
| Beginner's first prayer | Learning to Pray had none | The Our Father at 2.4 screens, after "How to begin" |
| St Joseph novena (Novenas page) | 14.5 screens down | Directory at 1.3 screens: one tap |
| A devotion (First Saturdays) | About 22 screens down | One tap from the directory |
| Memorare on Essential Prayers | 8.3 screens down | Directory at 1.1 screens: one tap |
| Act of Contrition on Examination | 6.7 screens down | "2. The Act of Contrition" at the top of Preparing for Confession: one tap |
| Divine Mercy complete prayers | Third item, 1.8 screens down | First, 1.2 screens down |

**Page lengths on a phone (screens):**

| Page | Before | After | Why |
|---|---|---|---|
| Pray | 7.6 | 8.8 | The prayer links |
| Learning to Pray | 9.6 | 12.5 | The three prayers |
| Essential Prayers | 19.8 | 21.1 | The directory |
| **Rosary** | **10.8** | **21.4** | Every prayer visible, and the five decades written out |
| Novenas | 29.4 | 30.9 | The directory |
| Other collections | | +0.1–0.6 | The "Learn" labels |
| Today | 9.5 | 9.5 | Unchanged |

**The Rosary on desktop:** 14 screens; the decades start at 4.3 screens.

## 3. Verification (final build)

**Build and checks:**
- `npm run build` passed, from a clean `.next`.
- `npm run check`: all 14 suites passed. Prayer is 751/751 (new NE2 assertions included). Safety is 75/75 and 71/71
  safety searches, and 18/18 support-level checks. Held recordings: 0 problems. Navigation: 13,015/13,015.
- `npm test`: 107/107 (one new search test). Lint and typecheck are clean. `export:verify` passed.

**New assertions in `check:prayer`:**
- **Prayer links (R1, R5):** the 12 links on Pray and the 18 in the Essential Prayers directory each land on an
  `<article id="prayer-…">`.
- **Rosary (R3):** no closed panel in the steps; the opening prayers are in full; there is a decades step; nothing is
  stored or counted; the pray-along recordings open the steps (in the prerendered page); all four sets and "Understanding
  the Rosary" are kept.
- **Learning to Pray (R7):** the three prayers come after "How to begin", and the guidance is kept.
- **Novenas (R4):** all 8 novenas and 12 devotions are in the directory, which comes after "Now" and before the
  explanations.
- **Labels (R6), pray-along links (R8), Confession steps (R9) and Divine Mercy order (R10).**
- **Search by intent (R2):**
  - Eight exact names open the text: Our Father, Lord's Prayer, Hail Mary, Glory Be, Memorare, Act of Contrition, St
    Michael prayer, Hail Holy Queen.
  - Four questions open the teaching: "What does the Our Father mean?", "Why do Catholics pray to Mary?", "history of the
    Hail Mary", "is the Hail Mary biblical".
  - There is one entry per traditional prayer, each kept out of crisis results.
- **Mutation test:** without the exact-name preference, the "Our Father" and "Hail Mary" assertions fail.

**Today unchanged:** Today's main content is byte-identical to the pre-NE2 build, and so are Home's and the calendar's.

**Preservation** (pre-NE2 build against the final build):

| Item | Before | After |
|---|---|---|
| Routes | 544 | 544 |
| Section anchors | 5,595 | 5,611 (none missing) |
| Internal link targets | 985 | 1,017 (none lost) |
| External links: resources, recordings, Scripture, Catechism, helplines | 2,248 | 2,248 |
| Save controls (bookmarks) | 3,103 on 492 pages | the same |
| Pages with a crisis notice | 13 | 13 |

**Guided Rosary in the browser:**
- Settings tested: 390px, dark mode, 320px at 200% text, and 1280px.
- Today's set (Joyful, on Saturday 12 December 2026) is chosen automatically.
- There are five decades, each with three prayers.
- Choosing Sorrowful changes the heading, the first mystery ("The Agony in the Garden") and Bishop Barron's recording.
- No horizontal overflow.

**Reflow** (the NE1 method):
- The 18 changed pages were crawled at all 18 settings (324 page views):
  - 320, 360, 390 and 414px with text from 100% to 200%;
  - zoom equivalents of 427 and 640px;
  - 768 and 1024px at 100% and 200%;
  - 1280px in dark mode at 100% and 200%.
- The whole site was crawled at 320px (100%) and 390px (200%).
- No page overflows. The only spill is the known 2px badge on Today from before NE2 (NE1 evidence, section 7.5).

**Accessibility:**
- axe-core: 0 violations on 77 combinations: 11 pages, Today included, × 7 settings (390, 320, 320 at 200% text, dark
  at 150%, desktop, desktop dark, 1024 at 200%).
- Real Tab presses (479, on the Rosary, Pray and Novenas, at enlarged text): focus never ended up under the fixed bar.
- The set buttons are native buttons with `aria-pressed`. Each decade is a section labelled by its mystery. The set
  heading is announced when it changes.

**Problems found and fixed during NE2:**
- The pray-along link first pointed to an anchor that exists only after the page's script runs, so it did not land; the
  recordings are now prerendered.
- Nested padding made the Rosary steps very narrow at enlarged text; the prayers now use the card's full width (`flat`).
- Two search names joined into one field defeated the exact match; each name is now its own field.
- A React lint error (setting state inside an effect) was fixed by deriving the chosen set instead.

## 4. Remaining limitations and review requirements
1. **The Rosary page is twice as long on a phone (10.8 → 21.4 screens).** That is the owner's requested trade-off:
   prayers visible by default and no scrolling back. The Our Father, Hail Mary and Glory Be words appear in each of the
   five decades.
   - Their full source notes stay on the first, full appearance in the opening steps, and in "About these texts".
   - The decades say the texts and sources are given in full above.
   - If the owner prefers less repetition, the alternative is one decade at a time with "next mystery". It is not built,
     because it adds interactive state close to the "no counters" rule.
2. **The guided decades need JavaScript to choose the set.**
   - Before the script runs, or without it, a note points to all four sets, which are listed in full (prerendered)
     further down.
   - The opening prayers, the pray-along recordings and the steps are always prerendered.
3. **The labels "Prayers", "Guided prayer", "Begin here" and "Learn" are interface wording,** not teaching. So are "Pray
   a prayer now", "Pray along with a recording", "All novenas and devotions" and the Confession step labels. The owner
   may wish to review them.
4. **Search entries for prayers cover the 28 traditional texts only.**
   - The plain-language prayers written for Catholic Companion stay within their collections, with their pastoral
     framing.
   - All prayer-text entries are excluded from crisis results, so crisis search behaviour is unchanged.
5. **Review is still needed:**
   - The recordings are still "supplementary: content not yet reviewed".
   - Prayer texts and their permissions basis are unchanged (`docs/evidence/dl3-prayer-permissions.md`).
   - The theological, pastoral, clinical and safeguarding review requirements, and every release blocker, are
     unchanged.
6. **Not tested:** real users, real screen readers, or iOS and Android text-size settings.
