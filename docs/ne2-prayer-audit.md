# NE2 Checkpoint 1: Prayer Experience Audit (2026-12-12)

**Status:** approved by the owner (2026-12-12), with R1–R10 all approved. Implemented: see `docs/evidence/ne2-prayer.md`.
This document is kept as the audit record.
- No application code, content or Today was changed.
- Nothing is staged, committed, pushed or deployed.

**Method:** measurements are by Claude, scripted on the production build in headless Chrome. The phone was 390×844 with
the bottom bar subtracted, so one "screen" is 779px. They are not testing with real people and not a theological,
pastoral or accessibility review. Each finding is marked:
- **[Usability]:** a genuine usability problem, backed by a measurement.
- **[Preference]:** a subjective design choice.

**Screenshots:** `…/scratchpad/shots/ne2-audit/`.
- **Phone (390px):** the Pray page, Essential Prayers, the Rosary (its top, "Today's Rosary" and the steps), Novenas,
  Examination of Conscience, Divine Mercy, Learning to Pray, Prayer in Every Season and the Liturgy of the Hours.
- **Full-page:** Pray, the Rosary and Essential Prayers.
- **Desktop:** Pray, the Rosary and Novenas.

## 1. What exists (inventory)

**Pray (`/prayer`, 7.6 phone screens).** In order:
1. A link to Today.
2. Learning to Pray.
3. Through the day: Morning, Through the Day, Evening.
4. Prayers of the Church: Essential Prayers, Rosary, Divine Mercy, Praying with Mary, Stations, Liturgy of the Hours.
5. Scripture and the sacraments: Praying with Scripture, the Eucharist.
6. Novenas (all 8 named).
7. Confession: Examination, How to go to Confession, the evening Examen.
8. The Church's year: Journeys, Bible Study, Today, the Calendar, the Church Year.
9. Every season of life, Spiritual Protection and Spiritual Warfare.
10. Teaching topics about prayer.

It shows **no prayer text**, and names only some prayers. Glory Be, Memorare, Act of Contrition, the Creed and the St
Michael prayer appear nowhere on it.

**14 prayer collections and 48 prayer texts** (`content/prayers.ts`):
- 30 traditional texts, all public domain with page-level sources (Baltimore Catechism 1885, Raccolta 1910, Blessed Be
  God 1925), plus short common formulas.
- 18 original prayers, labelled "Written for Catholic Companion".
- 23 of the 48 texts appear in more than one collection. For example, the Sign of the Cross, Come Holy Spirit, the
  Guardian Angel prayer and Hail Holy Queen each appear in 4.

| Page | Phone screens | First prayer text at | Prayer texts | Recordings | Notes |
|---|---|---|---|---|---|
| Learning to Pray | 9.6 | none | 0 | 5 | Teaching and steps; no prayer to pray |
| Morning with God | 12.1 | 1.0 | 9 | 0 | |
| Prayer Through the Day | 12.1 | 1.4 | 8 | 1 | The Angelus, and Today's Angelus or Regina Caeli note |
| Evening with God | 12.8 | 1.0 | 10 | 0 | Act of Contrition at 3.5 |
| Essential Catholic Prayers | **19.8** | 1.1 | 18 | 0 | Our Father 1.6, Creed 3.5, Act of Contrition 7.3, Memorare **8.3** |
| The Holy Rosary | 10.8 | 2.8 | 6 (in 10 closed panels) | 12 | Today's Rosary at 1.0, steps at 2.2, all mysteries at 4.7 |
| Divine Mercy Chaplet | 5.2 | none | 0 | 1 | Words not reproduced (copyright); links to the Marian Fathers |
| Praying with Mary | 11.9 | 1.0 | 7 | 0 | |
| Praying with Scripture | 6.4 | none | 0 | 2 | Lectio divina steps |
| The Eucharist | 9.7 | 1.0 | 3 | 2 | |
| Stations of the Cross | 6.6 | none | 0 | 0 | 14 stations with Scripture; meditations linked to the USCCB |
| Liturgy of the Hours | 4.7 | none | 0 | 0 | Texts linked (ICEL copyright) |
| Prayer in Every Season of Life | **19.8** | 1.6 | 17 | 0 | Crisis notice; 12 situations; "Praying for others" at 15.7 |
| Spiritual Protection | 10.1 | 0.7 | 6 | 0 | Church guidance and safety notes |
| Novenas and Devotions | **29.4** | none | 0 | 0 | 21 closed panels; "Novenas" heading at **14.5**, "Devotions" at 22.1 |
| Examination of Conscience | 17.3 | 6.7 | 1 | 1 | Daily Examen 2.1, Preparing for Confession 4.2, examinations 7.7 |
| Spiritual Journeys | 7.7 | none | 0 | 0 | 6 closed panels, one per season |
| Today (protected) | 9.5 | 2.1 | 2 | 4 | Not to be changed; reference only |

**Recordings for prayer** (all labelled "supplementary"; content not reviewed):
- **Barron's guided Rosary, watch and listen for each set:** shown inside Today's Rosary for the day's set, and in each
  set's panel.
- **Ascension, "Pray with Us: The Holy Rosary":** in the last section, "Understanding the Rosary".
- **Ascension, "Pray with Us: The Chaplet of Divine Mercy":** in "How the Chaplet is prayed".
- **Others:** the Angelus explained, lectio divina (2), before Mass, Adoration, and 5 on learning to pray (Schmitz,
  Barron).

**Search** (top three results for prayer names):
- It reaches the right collection, **never the prayer itself**: every result opens at the top of the collection.
- "Our Father" and "Lord's Prayer" rank the teaching topic first. "Lord's Prayer" does not show the prayer text's
  collection in the top three.
- "Act of Contrition" ranks How to Go to Confession first.

## 2. The six people

| Person | What they need | What happens now | Main friction |
|---|---|---|---|
| **Never prayed before** | Permission to begin, one simple prayer, what to say | Pray, then "New to prayer? Begin here", then Learning to Pray: 9.6 screens of guidance, with no prayer on the page to try | The front door is a lesson, not a prayer [Usability, mild] |
| **Exploring Catholicism** | Why Catholics pray this way (Mary, saints, Rosary) | Good: Learning to Pray, Praying with Mary and the teaching topics are linked; the Defend topics are reachable | Learning and praying sit side by side without labels [Usability, mild] |
| **OCIA participant** | Learn the core prayers by heart; prepare for first Confession | The Essential Prayers text is excellent, but 19.8 screens long; the Memorare is 8 screens down. Confession: Pray, then Examination, then 4.2 screens to "Preparing for Confession" | Finding one prayer in a long page [Usability] |
| **Practising Catholic** | Pray the Rosary or a novena now, on a phone | Rosary: today's mysteries at 1 screen, but the steps hold each prayer in a closed panel, and the mysteries sit in a separate box above. Novena: the list starts at 14.5 of 29.4 screens | Following along while praying; buried novena list [Usability] |
| **In a difficult period** | Comfort and a prayer, fast, with no clutter | Pray, then "In every season of life", then Prayer in Every Season: crisis notice first, then grief at 1.5 screens. Good | 12 situations on one 19.8-screen page; the in-page menu helps [Usability, minor] |
| **Building a daily habit** | A simple rhythm: morning, day, evening, Examen | Today already offers exactly this rhythm (protected). Pray has Morning, Through the Day and Evening, and the Examen is on Examination | No single "daily rhythm" explanation on Pray [Preference] |

## 3. The ten questions

1. **Can users immediately find and begin their desired prayer? Partly.**
   - Collections are easy to find: one tap from Pray.
   - Individual prayers are not: 2 taps and up to 8 screens of scrolling. Five of the most common prayers are not named
     on Pray at all, and search never opens a prayer's text. **[Usability]**
2. **Are important prayers buried inside collections? Yes, for the essential prayers and the novenas.**
   - The Memorare is at 8.3 screens and the Act of Contrition at 7.3 in Essential Prayers.
   - The novena list is at 14.5 screens.
   - The Rosary and Divine Mercy are not buried. **[Usability]**
3. **Is the difference between learning about prayer and praying clear? Not consistently.**
   - Cards for teaching (Learning to Pray, the Liturgy of the Hours, Stations, which links to texts) and cards with
     prayers to pray look identical.
   - Search often ranks the teaching topic above the prayer.
   - The Rosary page does it well: "praying first, learning last" (F3C). **[Usability, moderate]**
4. **Can beginners understand how and why Catholics pray? Yes.**
   - Learning to Pray, the teaching topics and the original plain-language prayers are strong.
   - The gap is only that the beginner's page offers no prayer to try in place (Q3).
5. **Are the Rosary and other longer prayers easy to follow on a phone? Partly.**
   - Text size (19px, line height 1.75) and contrast are good.
   - In the Rosary steps, each prayer is a closed panel, so you tap to open every one, and the Hail Mary step is repeated
     by instruction rather than shown in sequence.
   - The day's mysteries are a separate list above the steps, so during each decade you must scroll up to find the next
     mystery. **[Usability]**
   - Divine Mercy cannot reproduce its words (copyright); the link to the full text is the third item in "How".
     **[Usability, minor]**
6. **Are the audio and video recordings easy to reach? Mostly.**
   - Barron's guided Rosary is excellent, inside Today's Rosary.
   - Ascension's "Pray with Us: The Holy Rosary", a pray-along recording, sits in the last, learning section of the Rosary
     page.
   - Pray never mentions that you can pray along with a recording. **[Usability, minor]**
7. **Are novenas and devotions organised intuitively? The organisation is sound; its order isn't.**
   - Before reaching any novena, you read "What novenas are" (an explanation) and "For life's circumstances" (about 10
     screens).
   - "Now", at the top, is good.
   - Pray does name all 8 novenas, linked to their anchors, which mitigates this. **[Usability]**
8. **Can users easily prepare for Confession? Yes, with some scrolling.**
   - Pray has a Confession section; Examination has an in-page menu.
   - The Act of Contrition text is at 6.7 screens, and How to Go to Confession is a separate topic.
   - It works; a short "prepare in three steps" entry would shorten it. **[Usability, minor]**
9. **Is there unnecessary duplication or excessive scrolling?**
   - **Duplication: mostly intentional and helpful.** A prayer appears where it is prayed: the Acts in Morning, the Our
     Father in the Rosary steps. **[Preference: keep]**
   - **Scrolling: excessive on three pages.** Novenas (29.4 screens), Essential Prayers (19.8) and Prayer in Every Season
     (19.8). Each prayer card carries its source and Scripture footer, which permissions require; that is right but adds
     length. **[Usability on Novenas and Essential; Preference on footers: keep]**
10. **Can existing content be presented more effectively without adding complexity? Yes.** Every recommendation below
    reuses existing texts, anchors, recordings and components. None adds a prayer text, explanation, recording or
    destination.

## 4. Recommendations, in priority order

All of these reuse existing content and existing components. None touches Today, removes or moves a resource, adds a
prayer text or explanation, or stores anything.

### Priority 1: genuine usability problems with the largest benefit

**R1. "Pray a prayer now" on Pray: direct links to the most-used prayer texts.**
- **What:** a compact list of chips near the top of Pray: Sign of the Cross, Our Father, Hail Mary, Glory Be, Apostles'
  Creed, Act of Contrition, Memorare, St Michael, Angelus, Morning Offering, Guardian Angel, Eternal Rest. Each opens the
  existing prayer card at its existing anchor (for example `/prayer/essential-prayers#prayer-memorare`).
- **Benefit:** the Memorare goes from 2 taps plus 8.3 screens to 1 tap, landing on the text. It answers Q1 and Q2 for
  the commonest need.
- **Cost:** about 15 lines; no new content.

**R2. Search opens the prayer itself.**
- **What:** one search entry per traditional prayer text, pointing to its anchor in its main collection, with the
  existing titles and keywords. For an exact prayer-name query, the prayer ranks above the teaching topic; the topic stays
  second.
- **Benefit:** "Our Father", "Lord's Prayer" and "Memorare" open on the words of the prayer.
- **Guardrails:** search-safety checks must pass unchanged. Original prayers for distress (grief, anxiety) keep their
  current crisis handling and are not promoted for crisis searches.

**R3. A guided Rosary that keeps you in one place.**
- **What:** in "How to pray the Rosary", the decade step lists the five decades of the chosen set (today's by default,
  any set selectable). Each shows the mystery and its Scripture, then the Our Father, Hail Mary ×10 and Glory Be as links
  to the texts already on the page.
- **Benefit:** you never scroll up to find the next mystery.
- **Uses:** the existing `mysteries`, `rosaryFor` and prayer anchors.
- **Not included:** no bead counter, no progress state and no storage.
- **Owner decision:** should the core prayers in the steps be **open by default** rather than in closed panels? Open
  makes the page longer but needs no taps while praying.

**R4. Novenas: the list within reach.**
- **What:** under "Now", a compact index of all 8 novenas and the devotions, as links to their existing panels. "What
  novenas are" and "For life's circumstances" stay, in the same order.
- **Benefit:** any novena within one screen, instead of 14.5. Nothing is moved or removed.

**R5. Essential Prayers: a list of the prayers at the top.**
- **What:** the section menu gains, or is joined by, a list of the 18 prayers as jump links.
- **Benefit:** every prayer within one tap of the top, instead of up to 8 screens of scrolling.

### Priority 2: clarity, from existing material

**R6. Label learning and praying.**
- **What:** a small "Pray" or "Learn" label on Pray's cards (the existing eyebrow style) and on the collection pages'
  "Learn more" parts.
- **Benefit:** answers Q3.

**R7. Give the beginner a prayer to try in place.**
- **What:** on Learning to Pray, under "how to begin", show three existing short texts (the Sign of the Cross, the Our
  Father and a short prayer from "Short prayers"), or link straight to them.
- **Decision for the owner:** show the texts (a little longer) or links (no added length)?

**R8. "Pray along" with the existing recordings.**
- **What:** move "Pray with Us: The Holy Rosary" from "Understanding" to beside Barron's guided Rosary. On Pray, add a
  short "Pray along with a recording" line linking the Rosary, Divine Mercy and lectio divina recordings where they
  already appear.
- **Guardrail:** labels ("supplementary", content not reviewed) unchanged.

**R9. Prepare for Confession in three steps.**
- **What:** at the top of "Preparing for Confession", three links: examine (the existing examinations), the Act of
  Contrition (the existing text), and how to go (the existing topic).
- **Benefit:** a shorter path; no new teaching.

**R10. Divine Mercy: put the link to the full prayers first.**
- **What:** the Marian Fathers' link moves up to sit right under the opening of "How the Chaplet is prayed", with the
  existing copyright sentence.
- **Benefit:** someone who wants to pray it now does not miss it.

### Considered and not recommended
- **Removing duplicated prayer texts across collections.** They are deliberate, and helpful for praying in place.
  **[Preference: keep]**
- **Collapsing the source footers on prayer cards.** They carry the permissions record. Keep.
- **A "daily prayer plan", reminders, streaks or a progress counter.** Out of scope: no tracking or gamification. Today
  already offers the daily rhythm.
- **Anything that absorbs Today into Pray, or changes Today.** Protected.
- **Splitting Novenas or Prayer in Every Season into more pages.** More navigation for no clear gain; R4 and the existing
  in-page menus address the length.

## 5. Expected effect (estimated from the measurements; not user-tested)

| Task (phone) | Now | After R1–R5 |
|---|---|---|
| Pray the Memorare | 2 taps + 8.3 screens | 1 tap, at the text |
| Pray the Act of Contrition | 2 taps + 7.3 screens | 1 tap, at the text |
| Search "Our Father" | Teaching topic first; collection top | The prayer's text first |
| Pray today's Rosary, decade by decade | Scroll between the mysteries (1.0) and the steps (2.2); tap open each prayer | One sequence, no scrolling back |
| Find the St Joseph novena | 1 tap on Pray (already linked), or 14.5 screens on Novenas | Also within 1 screen on Novenas |
| Prepare for Confession | 2 taps + 4.2 screens | 2 taps + about 1 screen |

## 6. Constraints that apply to implementation
- **No prayer texts or explanations beyond UI labels.**
  - Any new label wording is interface text, not theology.
  - Owner review applies to any sentence that could read as teaching.
- **Content, rights and review:**
  - No new recordings.
  - Copyright notices and source footers unchanged.
  - Divine Mercy and the Liturgy of the Hours texts stay linked, not reproduced.
- **Protected:**
  - Crisis notices on Prayer in Every Season, Novenas' circumstances and `/live` unchanged; search-safety checks
    unchanged.
  - Today, the seven destinations and every existing route and anchor unchanged.
- **Verification:**
  - Re-run the NE1 reflow crawl (all pages, 18 settings), axe, Tab-key focus and `npm run check`.
  - Add checks for any new anchors and search entries.

## 7. Decisions for the owner
1. Approve R1–R5 (priority 1) as the NE2 implementation scope, with or without R6–R10.
2. R3: core Rosary prayers **open** in the steps, or kept in closed panels?
3. R7: show the three short prayers on Learning to Pray, or link to them?
4. R2: should prayer search results rank **above** teaching topics for exact prayer names?
