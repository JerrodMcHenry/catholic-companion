# Journey to Catholicism & OCIA Companion: Implementation Proposal (2026-11-26)

Status: **proposal for approval. Not implemented.** No topics have been written for it. AI-assisted planning; not reviewed by a catechist, OCIA director, priest, or theologian. Catholic Companion supplements parish formation; it never replaces it.

## Summary of the recommendation

Repurpose the existing **Where to begin** page (`/start`), which already holds three reading paths, into **Journey to Catholicism**: one page with three starting points, eight plain-language stages drawn from existing topics, an OCIA companion section, and a hand-off to Live the Faith. Keep the URL `/start` and its anchors so every existing link keeps working. Feature it prominently in Discover. One new topic is justified (what Jesus taught and did, including the Beatitudes); four small paragraph additions close the other gaps. No new navigation destination, no accounts, no progress tracking.

## 1. Recommended information architecture

```
Discover (/explore)
 └─ Featured: Journey to Catholicism  →  /start  (existing route, renamed page)
      ├─ Three starting points (links to anchors on the same page)
      │    ├─ I'm curious about Catholicism        → #curious  (Stage 1)
      │    ├─ I'm considering becoming Catholic     → #considering (Stage 3, then Stage 7)
      │    └─ I'm in OCIA                           → #ocia (OCIA companion)
      ├─ Eight stages (#stage-1 … #stage-8), each with:
      │    ├─ plain title + one-line description + the Catechism pillar it serves
      │    ├─ 4–5 essential topics, in order (existing topic pages)
      │    └─ "Go deeper" (collapsed): optional topics, common questions, Watch & Learn
      ├─ OCIA companion (#ocia; old #becoming anchor kept as an alias)
      │    ├─ essentials by need (teachings, Mass, sacraments, prayers, terms)
      │    └─ questions to bring to your priest or catechist
      └─ After you're received (#new-catholic, existing anchor) → Live the Faith, Faith & Life
```

The page lists existing topics; topics keep their own category, URL, and bookmarks. Nothing is duplicated.

## 2. Wireframes

Mobile (390 px):

```
┌──────────────────────────────┐
│ ✠ Catholic Companion   🔍  🔖 │
├──────────────────────────────┤
│ ‹ Discover                   │
│ Journey to Catholicism       │
│ Explore the Catholic faith   │
│ at your own pace, from first │
│ questions to life in the     │
│ Church.                      │
│ ┌──────────────────────────┐ │
│ │ I'm curious about        │ │ ← three cards (existing
│ │ Catholicism            › │ │   GuideCard), soft yellow
│ ├──────────────────────────┤ │   for the first
│ │ I'm considering becoming │ │
│ │ Catholic               › │ │
│ ├──────────────────────────┤ │
│ │ I'm in OCIA            › │ │
│ └──────────────────────────┘ │
│ The journey, step by step    │
│ 1 Discovering God            │
│   What we believe            │
│   ① Does God exist?        › │
│   ② Who is God?            › │
│   ③ Why did God create us? › │
│   ④ How has God revealed…  › │
│   ▸ Go deeper (6)            │ ← existing <details> pattern
│ 2 Discovering Jesus Christ   │
│   …                          │
│ … stages 3–8 …               │
│ For OCIA                     │
│   Essentials · Questions to  │
│   bring to your catechist    │
│ After you're received        │
│   → Live the Faith           │
├──────────────────────────────┤
│ Home Discover Life Practice Warf│
└──────────────────────────────┘
```

Desktop (1280 px):

```
┌────────────────────────────────────────────────────────────────┐
│ ✠ Catholic Companion  Home  Discover  Faith & Life  Live the Faith  Spiritual Warfare  🔍 🔖 │
├────────────────────────────────────────────────────────────────┤
│ ‹ Discover                                                     │
│ Journey to Catholicism                                         │
│ Explore the Catholic faith at your own pace…                   │
│ ┌ I'm curious ──────┐ ┌ I'm considering ──┐ ┌ I'm in OCIA ─────┐ │
│ └───────────────────┘ └───────────────────┘ └──────────────────┘ │
│ The journey, step by step                                      │
│ ┌ 1 Discovering God · What we believe ─────────────────────────┐ │
│ │ ① Does God exist? ② Who is God? ③ Why did God create us? ④ … │ │
│ │ ▸ Go deeper                                                   │ │
│ └───────────────────────────────────────────────────────────────┘ │
│ (stages 2–8 in the same style, two columns of topic rows)      │
│ ┌ For OCIA ──────────────────┐ ┌ After you're received ─────────┐ │
│ └────────────────────────────┘ └────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
```

Discover page: the existing "Not sure where to begin?" card becomes the featured **Journey to Catholicism** card (same link, `/start`), shown first and on the soft yellow surface.

## 3. Recommended core learning sequence

Eight stages, four or five essential topics each: **38 essential topics** out of 197. Everything else is optional depth. The user-facing labels use plain language; the pillar shows which part of the Catechism each stage serves.

| Stage | Plain title | Pillar | Essential topics (in order) |
|---|---|---|---|
| 1 | Discovering God | What we believe | does-god-exist, who-is-god, why-did-god-create-us, divine-revelation |
| 2 | Discovering Jesus Christ | What we believe | who-is-jesus, divinity-of-jesus, why-did-jesus-die, resurrection, how-are-we-saved |
| 3 | Why the Catholic Church? | What we believe | did-jesus-found-a-church, peter-the-rock, apostolic-succession, what-is-sacred-tradition |
| 4 | What Catholics believe | What we believe | what-do-catholics-believe, what-is-the-trinity, what-is-the-church, who-is-mary, what-happens-when-we-die |
| 5 | Honest questions | (all four) | why-honor-mary, sola-scriptura, faith-and-works, real-presence, what-is-the-church (abuse and "why a Church?") |
| 6 | How Catholics worship: the Mass and the sacraments | How we worship | seven-sacraments, what-happens-at-mass, first-time-at-mass, what-is-the-eucharist, baptism, confession |
| 7 | Becoming Catholic | How we worship (initiation) | how-to-become-catholic, what-is-ocia, catechumen-or-candidate, stages-of-ocia, finding-a-parish |
| 8 | Living as a Catholic | How we live · How we pray | after-becoming-catholic, how-to-pray, why-go-to-mass-on-sunday, ten-commandments, virtues |

## 4. Complete mapping to existing topics (essential and optional)

| Stage | Essential | Go deeper (optional) |
|---|---|---|
| 1 Discovering God | does-god-exist; who-is-god; why-did-god-create-us; divine-revelation | what-is-truth; what-is-faith; faith-and-science; creation; creation-and-evolution; human-life-dignity; problem-of-evil |
| 2 Discovering Jesus | who-is-jesus; divinity-of-jesus; why-did-jesus-die; resurrection; how-are-we-saved | incarnation; did-jesus-exist; was-jesus-crucified; original-sin; what-is-grace; who-is-the-holy-spirit; salvation-history; trinity-in-scripture; **new: what Jesus taught (J1)** |
| 3 Why the Church | did-jesus-found-a-church; peter-the-rock; apostolic-succession; what-is-sacred-tradition | what-is-the-pope; papal-infallibility; what-is-the-magisterium; sola-scriptura; catholic-bible-books; early-church; who-are-the-church-fathers; fathers-on-the-eucharist; council-of-nicaea; what-is-dogma (development of doctrine); church-history-overview; catholic-and-protestant-differences; catholic-and-orthodox-differences; what-does-catholic-mean |
| 4 Beliefs | what-do-catholics-believe; what-is-the-trinity; what-is-the-church; who-is-mary; what-happens-when-we-die | what-is-the-creed; heaven; hell; purgatory; what-is-a-saint; angels; what-is-sin; mortal-and-venial-sin; faith-and-works; mother-of-god; immaculate-conception; salvation-of-non-christians |
| 5 Questions | why-honor-mary; sola-scriptura; faith-and-works; real-presence; what-is-the-church | Priority questions from the brief, all answered today: praying-to-saints; peter-the-rock / what-is-the-pope; why-confess-to-a-priest; mass-as-sacrifice; purgatory; early-church (Constantine; pagan origins); after-becoming-catholic (too many rules); what-is-the-church (scandal and abuse; why a Church is needed). Full list: the 41 common objections on Common Questions (`/apologetics`) |
| 6 Worship | seven-sacraments; what-happens-at-mass; first-time-at-mass; what-is-the-eucharist; baptism; confession | what-is-a-sacrament; real-presence; mass-as-sacrifice; confirmation; marriage-sacrament; bishops-priests-deacons; anointing-of-the-sick; non-catholics-at-mass; who-can-receive-communion; how-to-receive-communion; mass-postures; mass-gestures; mass-responses; mass-etiquette; the 41-part Mass guide (from what-happens-at-mass); eucharistic-adoration; sacramentals |
| 7 Becoming Catholic | how-to-become-catholic; what-is-ocia; catechumen-or-candidate; stages-of-ocia; finding-a-parish | already-baptized; married-before-ocia; telling-family; easter-vigil; lent; how-to-go-to-confession; returning-to-the-church; after-becoming-catholic |
| 8 Living as a Catholic | after-becoming-catholic; how-to-pray; why-go-to-mass-on-sunday; ten-commandments; virtues | basic-catholic-prayers; the-rosary; where-to-start-reading-the-bible; how-catholics-decide-right-and-wrong; conscience; what-is-catholic-social-teaching; fasting-and-abstinence; liturgical-year; holy-days-of-obligation; daily-spiritual-life; spiritual-warfare; temptation; raising-children-in-faith; discovering-your-vocation; the Faith & Life page |

Essential prayers (shown in Stage 8 and the OCIA section):

| Prayer | Existing coverage | Notes |
|---|---|---|
| Sign of the Cross | sign-of-the-cross | Meaning and Scripture |
| Our Father | our-father | Meaning, line by line |
| Hail Mary | hail-mary | Meaning and Scripture |
| Glory Be | basic-catholic-prayers (text given) | Traditional text |
| Apostles' Creed | what-is-the-creed, basic-catholic-prayers | Text linked to the Compendium |
| Nicene Creed | what-is-the-creed; mass-creed | Liturgical text (ICEL); linked, not reproduced |
| Act of Contrition | basic-catholic-prayers (named; several approved versions) | Gap: no text; add one approved version only after permissions check, or link |
| Prayer to the Holy Spirit | Mentioned in prayer topics | Gap: no text; same handling |
| The Rosary | the-rosary | Optional devotion, clearly labeled |
| Before and after Communion | how-to-receive-communion; mass-thanksgiving-after-communion; returning-after-mortal-sin (spiritual communion) | Liturgical responses linked under the ICEL policy |
| Personal prayer | how-to-pray; what-is-prayer | — |

Liturgical prayers (the Creed and responses at Mass) are distinguished from optional devotions (Rosary, Angelus); the stage text should say so.

## 5. Essential versus optional

Essential = the 38 topics above plus the prayer guides: enough for a newcomer to understand the core of the faith, the Church's claims, the sacraments, OCIA, and Catholic life. Optional = everything in "Go deeper", the 41 objections, the 41-part Mass guide, Faith & Life, Spiritual Warfare, and history. No one needs to read all 197 topics; every stage can be opened on its own.

## 6. Coverage against the four pillars of the Catechism

Approximate topic counts by area (a topic can serve more than one):

| Catechism part | Main existing coverage | Count | Notes |
|---|---|---|---|
| I. Profession of faith (CCC 26–1065) | beliefs (29), church (12), Mary and the saints (7), Bible and Tradition (8), history (7), faith and reason (4), objections (5), angels and the devil (2) | ~74 | Revelation, faith, every article of the Creed, the Church's marks, communion of saints, last things. Gap: Jesus' public ministry and teaching (CCC 512–560: the Kingdom, miracles, Transfiguration) |
| II. Celebration of the Christian mystery (CCC 1066–1690) | sacraments (16), Mass (10 practical + 41 parts), church year (7), sacramentals, funerals, becoming Catholic (initiation) | ~85 | All seven sacraments, liturgy, liturgical year, sacramentals, funerals |
| III. Life in Christ (CCC 1691–2557) | morality (9), Faith & Life (most of 12), Spiritual Warfare (temptation, capital sins, occult), catholic life (fasting, mortal sin), precepts (after-becoming-catholic) | ~27 | Dignity, passions (are-my-feelings-sinful), conscience, virtues, sin, grace and justification, precepts, Ten Commandments, social teaching. Gaps: the Beatitudes (CCC 1716–1729) have no treatment; works of mercy (CCC 2447) are mentioned only in passing |
| IV. Christian prayer (CCC 2558–2865) | prayer (7), daily-spiritual-life, discernment, unanswered-prayer, thanking-god-for-blessings | ~11 | Forms and expressions of prayer, the Our Father, dryness, the battle of prayer |

Checked against the Catechism's own outline (local vatican.va text). The *General Directory for Catechesis* and *Directory for Catechesis* (2020) were not re-read for this proposal; a catechist should confirm the stage order against them.

## 7. Coverage of OCIA participant circumstances

| Circumstance | Existing coverage | Gap |
|---|---|---|
| Unbaptized adult | what-is-ocia, stages-of-ocia, catechumen-or-candidate, easter-vigil | — |
| Baptized in another Christian community | already-baptized, catechumen-or-candidate (candidates; "convert" not used, Norm 18) | — |
| Orthodox Christian | already-baptized ¶6 | Form of reception left to the parish (correct) |
| Baptized Catholic never confirmed or never received Communion | catechumen-or-candidate ¶4 | — |
| Previously married | married-before-ocia | Individual cases to the parish and tribunal (correct) |
| Family opposition | telling-family | — |
| Returning Catholic | returning-to-the-church, returning-after-mortal-sin | — |
| Unbaptized children of catechetical age | none | Gap: one paragraph in what-is-ocia (verify against the 2024 National Statutes and the ritual) |
| Sponsors and godparents | one sentence in how-to-become-catholic | Gap: one paragraph (role, who can be one; canon 872–874 to verify) |
| Not every reception happens at the Easter Vigil | what-is-ocia (no single length), already-baptized (preparation fits the person) | Make explicit in the Journey page copy |
| Newly received (mystagogy) | after-becoming-catholic, newCatholicPath | — |

The rites themselves (Acceptance, Welcoming, Election, Call to Continuing Conversion, Scrutinies) still rest on catechetical guides; verification against the current *Order of Christian Initiation of Adults* ritual book remains a release blocker.

## 8. Resource and multimedia mapping

No separate video library. Each stage's "Go deeper" lists Watch & Learn items already attached to its topics, at their existing review levels (all Level 1 or Level 2; none watched in full). Strongest existing coverage by stage:
- Stages 1–2: Bishop Barron (God, Jesus, Trinity, suffering), Fr. Mike Schmitz, Thomistic Institute, Jimmy Akin (did Jesus exist).
- Stage 3: Akin and Catholic Answers (Peter, papacy, Tradition; several at Level 2 via transcripts), Joe Heschmeyer (sola scriptura), Scott Hahn and Brant Pitre (priesthood, Eucharist).
- Stages 4–5: Trent Horn (Mary), Akin (saints, purgatory, indulgences), Karlo Broussard (baptism), Tim Staples (Confession, the Rosary).
- Stage 6: Pitre (Real Presence), Ascension Confession guides, the Arlington and Springfield Mass videos.
- Stage 7: Catholic Answers OCIA guide, Ascension's step-by-step guide, Catholic Central.
- Stage 8: Schmitz (prayer, Bible, Sunday obligation), Barron (Rosary), Pine (virtue).
Sam Shamoun: still no verified material; none attributed. Fr. Ripperger: Spiritual Warfare texts only.

## 9. Genuine content gaps

| # | Gap | Proposal | Justification |
|---|---|---|---|
| J1 | Jesus' public ministry and teaching: the Kingdom of God, the Beatitudes, the great commandments, parables, miracles, the call to discipleship (CCC 512–560, 1716–1729) | **One new topic:** "What did Jesus teach?" (Stage 2, linked from Stage 8) | who-is-jesus answers who he is; no topic presents what he taught and did, which is how most newcomers first meet him. The Beatitudes, the opening of the Catechism's Part III, appear nowhere except one passing mention |
| J2 | Sponsors and godparents | Paragraph in how-to-become-catholic | Covered by one sentence; a paragraph suffices |
| J3 | Children of catechetical age in OCIA | Paragraph in what-is-ocia | A parent with an unbaptized older child currently finds nothing |
| J4 | Works of mercy | Paragraph in virtues or Catholic social teaching | Listed by the brief for Stage 8; mentioned only in passing |
| J5 | Act of Contrition and Prayer to the Holy Spirit texts | Add one approved text each to basic-catholic-prayers after a permissions check, or link to the Compendium | Newcomers preparing for Confession need a text |

No other new topics are proposed. Discussion questions for the OCIA section are page copy, not topics.

## 10. Proposed navigation and route changes

- **No new navigation destination.** Journey to Catholicism lives inside Discover (the Discover tab stays active on `/start`).
- **Keep `/start`** as the route; retitle the page "Journey to Catholicism". Keep the anchors `#curious`, `#becoming`, `#new-catholic` (existing links from Discover, Live the Faith, category pages, and Saved); add `#considering`, `#ocia`, `#stage-1` … `#stage-8`.
- Update link labels only: Discover's featured card; category pages' "New to Catholicism? Start here" → "Journey to Catholicism"; Live the Faith's "I'm becoming Catholic" card (→ `/start#ocia`); the Becoming Catholic category page gets a card to the OCIA section.
- Contextual links: OCIA topics (how-to-become-catholic, what-is-ocia) and first-time-at-mass get the journey in their related links; the Faith & Life "Questions about faith itself?" bridge points to the journey.
- Homepage: no new section; optionally the Discover card's description mentions the journey.

## 11. Search and discoverability

- Add a search entry for the journey page with keywords people use: "become Catholic", "converting to Catholicism", "RCIA", "OCIA", "where do I start", "learn about Catholicism", "Catholic for beginners", "I'm Protestant and curious".
- Stage titles indexed as entries pointing to their anchors (so "why the Catholic Church" or "Catholic sacraments explained" can surface the stage).
- Regression additions: "how do I become Catholic", "RCIA", "I'm curious about Catholicism", "what do Catholics believe", "OCIA questions to ask", "converting from Protestant", each expected to reach the journey page or the right stage topic in the top three, without displacing existing topic results (303 + 14 + 37 + 36 + 22 checks must still pass).

## 12. Minimal engineering changes

1. `content/journey.ts`: data only (stages with title, pillar, description, essential and optional slugs; three starting points; OCIA discussion questions). Build validation fails on any unknown slug, as for Faith & Life.
2. `app/start/page.tsx`: rebuilt from existing components (`GuideCard`, `SectionTitle`, the numbered topic rows already on this page, the existing `<details>` disclosure). `startHere`, `becomingPath`, and `newCatholicPath` are replaced by the stage data or kept as derived lists.
3. Small link-label edits in `app/explore/page.tsx`, `app/live/page.tsx`, `app/category/[slug]/page.tsx`, `components/saved-list.tsx`.
4. One search entry plus stage entries in `content/search-entries.ts`.
5. Content (after approval, with the batch methodology): J1 topic; J2–J5 paragraphs.
No new dependencies, routes, accounts, progress tracking, quizzes, or chatbot.

## 13. Implementation sequence

1. Owner approval of this proposal (stage names, essential lists, the J1 topic).
2. Shell: data file, rebuilt `/start` page, link labels, search entries, using existing topics only; regression checks, screenshots, axe.
3. Content: J1 topic (research, evidence map, independent verification), then J2–J5 paragraphs.
4. Review: catechist and OCIA director read-through of the stage order, essentials, OCIA section, and discussion questions; priest or theologian review of J1.
5. Usability sessions with the three audiences (curious, considering, in OCIA) before public release.

## 14. Acceptance criteria

- `/start` keeps working, with all existing anchors; no existing topic URL or bookmark changes.
- Three starting points visible without scrolling on a 390 px phone; each leads to the right section in one tap.
- Every stage shows four to six essential topics and a collapsed "Go deeper"; no stage is empty; every link resolves (build-validated).
- The page states plainly that it supplements parish formation, that schedules and sacraments differ by person, and that not everyone is received at the Easter Vigil.
- No assignments, completion marks, or language implying parish approval.
- Search additions reach the journey; all existing search suites still pass.
- Axe 0 violations, no overflow from 320 to 1536 px; header and tab bar unchanged.

## 15. Qualified review requirements

- **Catechist and OCIA director:** stage order and essentials; OCIA section and discussion questions; terminology (catechumen, candidate, elect, neophyte, reception into full communion); that the page supports rather than replaces parish formation.
- **Priest or theologian:** J1 and any paragraph additions; Stage 3 and Stage 5 framing (historical evidence vs. doctrinal claims).
- **Ritual verification:** OCIA rites against the current approved ritual book; Mass texts against the U.S. Missal.
- **Permissions:** any prayer text added (J5).
- **Usability and accessibility:** sessions with curious non-Catholics, Protestants, people considering conversion, and current OCIA participants; screen-reader and keyboard testing.
- All existing blockers remain (theological, pastoral, clinical, safeguarding, multimedia, permissions, usability, assistive technology, Missal, OCIA ritual). AI-assisted planning is not Church approval.

## Example questions to bring to your priest or catechist (draft page copy)

- Has my baptism been recorded, and do I need a copy of the certificate?
- Do my circumstances (previous marriage, baptism in another church, children) affect my preparation?
- When and how would I be received, and what will that celebration involve?
- Who could be my sponsor or godparent, and what will they do?
- How should I prepare for my first Confession?
- Which teaching do I find hardest, and can we talk about it?
- How can I get involved in the parish now?
- What happens after I'm received?

These are suggestions for conversation, not assignments or requirements.


## Implementation results (2026-11-26)

Implemented as approved, with the stage names the owner set (Discovering God; Discovering Jesus Christ; Why Catholicism?; Essential Catholic Beliefs; Common Questions & Objections; The Mass & Sacraments; Becoming Catholic; Living as a Catholic) and the three starting points "I'm curious about Catholicism", "I'm considering becoming Catholic", and "I'm currently in OCIA". Full record: `docs/evidence/journey-to-catholicism.md`.

- Data: `content/journey.ts` (stages, "Need something today?", the considering path, OCIA groups and discussion questions, "After you're received"); every slug and the one-stage-per-essential rule are build-checked in `content/index.ts`.
- Page: `app/start/page.tsx`, built from existing patterns (topic rows, chips, `<details>`). Old anchors kept (`#curious`, `#becoming` → OCIA companion, `#new-catholic`); new anchors `#considering`, `#ocia`, `#stage-1` … `#stage-8`.
- Essentials: 40 (the approved 38, plus `what-did-jesus-teach` in Stage 2, plus `why-confess-to-a-priest` replacing the duplicate `what-is-the-church` in Stage 5, which moved to that stage's "Go deeper").
- OCIA companion: five groups open (stages and terms, sponsors and godparents, Confession, Communion, prayers); six that repeat stage content under "More for OCIA".
- Discover's first card is now the featured Journey to Catholicism card (soft yellow); the Becoming Catholic category opens with an OCIA companion card; Live the Faith's "I'm becoming Catholic" card became "I'm in OCIA" (→ `#ocia`); Discover is marked active on `/start`. No new navigation destination; homepage unchanged.
- Search: one journey entry; stage entries deliberately not added (they would compete with direct answers). 24/24 scenarios pass.
- New topic `what-did-jesus-teach` and the four additions (J2–J5) written, independently verified, and corrected.
- `startHere`, `becomingPath`, and `newCatholicPath` were removed in the release audit (2026-11-27) after confirming no consumers; they were previously no longer used by the page; they are kept (still build-validated) rather than deleted without approval.
