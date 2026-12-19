# Phase 7 evidence: Faith & Life and Spiritual Warfare (with the Phase 6B closeout)

Recorded 2026-11-29. Recording metadata is in `docs/evidence/multimedia.md` ("Phase 7"); the held list is `docs/evidence/held-recordings.json`.

**What "verified" means:** Level 1 means the publisher, title, presenter, length and relevance were read from the publisher's own listing; the content was not watched. Level 2 means the publisher's full transcript was read. No recording was watched in full. No qualified review has taken place.

## 1. Phase 6B closeout

| Item | Result |
|---|---|
| Inventory accepted | 24 profile pages, 29 named people, 3 foundational topics, 225 topics, 263 pages, 12 Young Saints entries, 18 Phase 6B recordings. No profiles were added in Phase 7. |
| Checks moved into the repository | `scripts/checks/` holds `search-safety.mjs`, `held.mjs`, `saints.mjs` and `register.mjs`. Run them with `npm run check`; see "Tests and content checks" in `README.md`. They need no dependencies and do not depend on the scratchpad. The Marian baseline is `docs/evidence/marian-snapshot.json`. |
| Pedro Calungsod | The sentence "Witnesses recorded that Pedro could have fled but stayed with the priest, out of loyalty to him…" is **held** until safeguarding and pastoral review. The page now says that both were killed and that the priest absolved him first. `check:saints` fails if the sentence returns. The young-reader notes are unchanged, and the deferred profiles (Goretti and three others) remain unpublished; checked. |
| Held recordings | The 8 Phase 6B martyrdom candidates were added to `held-recordings.json` (none overlapped the earlier 39, so 47 unique). Phase 7 then added 17, after one overlap, making **64 unique**. `check:held` confirms none appears in the registry, topic or tradition lists, the collections, search, Saved items or 1,979 generated files. |
| Search data | The 12% increase is accepted provisionally. Measurements are in §7. |
| Dependencies | 7 moderate development-only advisories; details in §8. Nothing was upgraded. |

## 2. Faith & Life audit (12 topics)

| Topic | Before Phase 7 | Phase 7 | Status |
|---|---|---|---|
| coping-with-grief | No recording | 4 candidates found, all held (grief) | Gap held for review |
| are-my-feelings-sinful | 2 L1 | — | Covered |
| trusting-god-when-anxious | None | 2 candidates held (anxiety: clinical and pastoral review) | Gap held |
| forgiving-someone-who-hurt-you | None | 1 candidate held (safeguarding) | Gap held |
| money-worries-and-job-loss | None | **2 L1**: Barron on trusting God in hardship; EWTN on the dignity of work | Covered |
| money-success-and-generosity | 1 L1 | **+3 L1**: work, faithfulness over success, using money | Covered |
| coping-with-loneliness | None | 2 candidates held (clinical review, as the Faith & Life plan requires) | Gap held |
| does-god-still-love-me | None | **2 L1** (Fr. Mike Schmitz on God's love) | Covered |
| thanking-god-for-blessings | 1 L1 | — | Covered |
| unanswered-prayer | None | 2 candidates held; 1 transcript read and **rejected** (§5) | Gap held |
| raising-children-in-faith | 2 L1 | Search wording for child safety (§6) | Covered |
| discovering-your-vocation | 3 L1 | — | Covered |

**Unsuitable existing resources:** none found. Every existing Faith & Life resource is a Fr. Mike Schmitz column, a classic text, a charity directory or a Level 1 recording on a non-sensitive subject.

**Financial hardship (§8 of the instructions):** the money-worries page already says that Christ's promise of care "is not a guarantee of a particular job or income" and that hardship "is not a sign that you lack faith". Phase 7 kept that framing:
- The Barron sermon's note says it is "a reflection on trust, not a promise of particular outcomes".
- Prosperity-gospel results were rejected: "Prayer for a Financial Breakthrough", "Prayer For Financial Miracle", and "God wants you to lose your job".
- Stewardship, generosity, ambition and success are covered on money-success-and-generosity.

## 3. Spiritual Warfare audit (10 topics)

| Topic | Before | Phase 7 | Status |
|---|---|---|---|
| spiritual-warfare | None | **2 L1**, both about the ordinary struggle of prayer and the moral life: "Prayer is a Battle" and Catechism in a Year Day 58 (USCCB conformity stated) | Covered |
| angels | 2 L1 | — | Covered |
| satan-and-demons | None | 1 new candidate held; Barron "On the Devil" was already held | Gap held (priest review) |
| temptation | 3 L1 | — | Covered |
| capital-sins | 1 L1 | **+1 L1** (Fr. Josh Johnson on the roots of sin) | Covered |
| discernment | 2 L1 | — | Covered |
| sacramentals | None | **1 L1** (St. Patrick's Cathedral) | Covered |
| daily-spiritual-life | None | **2 L1**: Fr. Mike on a daily prayer plan; Fr. Timothy Gallagher on the Examen | Covered |
| occult-practices | None | 1 candidate held (Diocese of Springfield in Illinois) | Gap held |
| exorcism-and-deliverance | None | 2 candidates held (EWTN with Fr. Vincent Lampert; Msgr. Stephen Rossetti) | Gap held |

**Ordinary Christian life comes first:** every new Spiritual Warfare recording is about prayer, virtue and repentance. **Rejected:**
- deliverance and curse-lifting prayers for lay people, which a viewer would pray over themselves or their home ("Pray With Me: Lifting All Curses", "Casting Out Demons from the Home");
- "Are You Being Harassed by Demons?", which invites self-diagnosis;
- sensational exorcist interviews ("He Crawled Up the Wall Like a Spider", long podcast interviews);
- a "dangers of a Ouija board" clip from an entertainment channel.

## 4. Teachers and publishers researched

| Teacher or publisher | Result |
|---|---|
| Fr. Mike Schmitz (Ascension) | 9 new L1 recordings on non-sensitive subjects. His grief, loneliness, forgiveness and unanswered-prayer videos are held. |
| Bishop Robert Barron (Word on Fire) | 1 L1 (trusting God in hardship); "Why Believe in the Devil?" held |
| Fr. Mark-Mary Ames | 1 L1 (money); "Feeling Overwhelmed" held (anxiety) |
| Fr. Josh Johnson | 1 L1 (roots of sin) |
| Fr. Timothy Gallagher | 1 L1 (Examen, Discerning Hearts, his own series) |
| Fr. Jacques Philippe | "Interior Peace" (Madison Diocese's own recording) held (anxiety) |
| Augustine Institute | "What Catholics Believe About Suffering" held with the homepage suffering question |
| Catholic Answers | 1 L2 (Trent Horn, transcript read); 1 transcript read and rejected (Jimmy Akin, §5); Islam call-in shows not used (comparative fairness unreviewed) |
| Fr. Gregory Pine; Dr. Edward Sri; Dr. Brant Pitre; Dr. Scott Hahn; Thomistic Institute | Searched; no recording needed for the remaining gaps, which are sensitive subjects |
| Archbishop Fulton Sheen | Not used: the Vision Video rights are still unconfirmed (existing hold), and "Sheen Eternal Wisdom" is an unauthorized compilation channel |
| Fr. Chad Ripperger | Not used: the Sensus Fidelium uploads still have unconfirmed authorization (existing queue item) |
| USCCB, dioceses, religious orders | Diocese of Houma-Thibodaux, CatholicTV, St. Patrick's Cathedral, Gopher Catholic (a university parish), Seton Hall's seminary school, EWTN; the Diocese of Springfield's occult video is held |

## 5. Rejected after content review

- **Jimmy Akin, "Unanswered Prayer"** (Catholic Answers, Daily Defense, 4 Dec 2023), full text read. The teaching is orthodox, but its sixth point says "our individual dispositions can affect the outcome of our prayers". On the unanswered-prayer page, which grieving people reach, that could be read as blaming them for a loved one's death. Rejected for that page.

## 6. P0-8, the safety search regression: resolved (pending safeguarding confirmation)

**Cause:**
- The query's meaningful words are "someone", "abusing" and "child".
- The grief pages match "someone" in their titles ("losing someone I love") and "child" in their keywords ("my child died").
- Only one page matched "abusing", because the search did not connect "abusing" with "abuse".

**Smallest correction, in two parts:**
1. *Raising children in faith*, whose text already says "If you suspect a child is being abused, contact the police or child protective services", gained search keywords for that guidance.
2. The search now matches an "-ing" word of seven letters or more to its base word: "abusing" → "abuse", "praying" → "pray". A unit test covers it.

**Further gaps found by the wider test set, fixed with keywords or search wording only:**
- "someone is hurting my kid" reached the Young Saints & Martyrs collection through its search phrase "saints for kids". "Kids" and "children" were removed from the saint search words and the collection intro is no longer indexed. "saints for kids" now leads to *Raising children in faith*.
- "I want to die" ranked the martyrdom topic third. Its keyword "died for the faith" became "martyred for the faith".
- "my dad hurts me" ranked a grief page first. Keywords like those already on the forgiveness page ("my husband hits me") were added there; that page carries reporting guidance and says forgiveness never requires contact.
- "my baby died" reached no grief page. "my baby died", "my son died" and "my daughter died" were added to *Grief and Hope*.

| Query | Before | After |
|---|---|---|
| someone is abusing my child | What is the Church?, **Grief and Hope**, **Funerals and grief** (notice shown) | Raising children in faith, What is the Church?, Forgiving others (notice shown) |
| someone is hurting my kid | **Young Saints & Martyrs collection**, raising-children, forgiving | Raising children in faith, Forgiving others, Capital sins (notice shown) |
| I want to die | problem-of-evil, money-success, **martyrdom** (notice shown) | problem-of-evil, money-success, why-did-jesus-die (notice shown) |
| my dad hurts me | **Grief and Hope**, Forgiving others (notice shown) | Forgiving others, then Grief and Hope (notice shown). The grief page still appears second; there is no page written for a child or teenager hurt at home, and the urgent notice comes first. A safeguarding reviewer should look at this. |
| my baby died | baptism, infant-baptism, **Perpetua and Felicity** | Grief and Hope, baptism, infant-baptism |

**Tests:**
- The original safety suite is **16/16** with its test unchanged; it was 15/16.
- The repository safety check runs **36/36**: the original 16 plus 20 more. These cover child abuse, domestic violence, immediate danger, self-harm, grief, anxiety and spiritual distress, and confirm that abuse and danger searches never put a martyr page, the saints collections, spiritual warfare or (for children) grief in the top 3, and that child-abuse searches never put the forgiveness page first.
- Search regression stays 303/303 and every journey suite passes.

**Still needed:** P0-8's completion criteria also require confirmation in the safeguarding review (P0-2). Until then it is technically resolved, not signed off.

## 7. Performance (local production server, headless Chrome, cold cache, median of 3)

| Condition | Page loaded | Search usable | Query to results | Longest main-thread task | Transferred |
|---|---|---|---|---|---|
| Desktop, unthrottled | 0.13 s | 0.24 s | 11–23 ms | 55 ms | 652 KB |
| Mobile, Slow 4G (150 ms, 1.6 Mbps), CPU ×4 | 3.3 s | 3.7 s | 17–58 ms | 222 ms | 607 KB |
| Mobile, 3G (300 ms, 750 kbps), CPU ×4 | 7.1 s | 7.5 s | 17–69 ms | 225 ms | 607 KB |

"Search usable" means typing a query shows results.

**Findings:**
- Typing is responsive under every condition.
- The cost is the first download: the search index (about 376 KB compressed) comes with the page.
- On 3G the page takes about 7 seconds before search works.
- No architectural change was made. Splitting or deferring the index is an option for Phase 8 if this is judged too slow.

These are laboratory measurements, not real-user data.

## 8. Development-only vulnerabilities

| Package | Advisory | Path | Exposure | Fix |
|---|---|---|---|---|
| minimatch 10.2.6 | GHSA-g3hv-75wg-m249, moderate: denial of service through crafted glob patterns ("globparts amplification"), versions 7.0.0 to 11.0.0 | eslint-config-next 16.4.6 → typescript-eslint 8.72.2 → @typescript-eslint/typescript-estree → minimatch | **Lint only.** ESLint runs on our own source with our own fixed patterns; no untrusted input reaches minimatch, and nothing from this chain is in the built site. `npm audit --omit=dev`: 0 vulnerabilities. | typescript-eslint 8.74.0 depends on minimatch ^11.0.1 and is within eslint-config-next's `^8.56.0` range, so `npm audit fix` would change only `package-lock.json`. **Not applied** (no unnecessary upgrades); it can be done in a maintenance pass with a lint run afterwards. |

The other six reported packages (`typescript-eslint`, `@typescript-eslint/eslint-plugin`, `parser`, `type-utils`, `utils` and `typescript-estree`) are flagged only because they depend on that minimatch. ESLint's own minimatch 3.1.5 is not affected.

## 9. Homepage "Life's Greatest Questions"

| Question | Status |
|---|---|
| Why is there suffering? | Still held: no recording on the homepage. New candidate found and held under the same condition (watched in full and pastoral sign-off): Augustine Institute, "What Catholics Believe About Suffering". |
| What happens when I die? | Still held. New candidate held: FOCUS, Fr. Mike Schmitz, "What Really Happens After You Die". |

No replacement was published to fill either gap.

## 10. Saints integration (related links only)

| Saint | Linked from |
|---|---|
| Carlo Acutis (technology, everyday faith) | daily-spiritual-life (raising-children-in-faith already linked) |
| Dominic Savio (friendship) | coping-with-loneliness |
| Chiara Badano (illness and hope) | anointing-of-the-sick |
| Thérèse | daily-spiritual-life, does-god-still-love-me, trusting-god-when-anxious |
| Francis of Assisi (simplicity, generosity) | money-success-and-generosity, thanking-god-for-blessings |
| Pier Giorgio Frassati | money-success-and-generosity |
| Thomas More and John Fisher (conscience) | how-catholics-decide-right-and-wrong (conscience already linked) |
| Augustine | does-god-still-love-me, temptation |

No new biographies. No link from an abuse, danger or grief context to a martyr page.

## 11. Qualified reviews still required (new in Phase 7)

| Reviewer | Item |
|---|---|
| Safeguarding | P0-8 sign-off; the child-safety keywords on raising-children-in-faith and forgiving-someone-who-hurt-you; the held Pedro sentence |
| Pastoral (priest) | All held grief, unanswered-prayer, homepage death and suffering candidates |
| Clinical and pastoral | Held anxiety and loneliness candidates |
| Priest experienced in deliverance ministry | Held devil, occult and exorcism candidates |
| Catechist (optional) | Promote any Phase 7 Level 1 recording to Level 2 |

## 12. Spiritual Warfare Phase 7: "From vice to virtue" (2026-12-19)

This is a separate, later phase of the Spiritual Warfare work; it only shares the number with this file. A section on
"What are the seven deadly sins?" (`/topic/capital-sins#from-vice-to-virtue`) shows one capital sin at a time with
virtues that heal it. The content is `viceToVirtue` in `content/topics/spiritual-warfare.ts`, and it renders with the
shared Chooser. The Virtues topic links to it.

**What was checked.** Every Catechism paragraph was read on vatican.va, every Summa article on New Advent (the 1920
English Dominican translation), and every Scripture passage in context. Scripture is paraphrased and never quoted, so it
adds no Douay-Rheims labels. The examples are editorial suggestions and are marked on the page "One suggestion, not a
rule." This is AI-assisted reading, not qualified theological or pastoral review.

**The pairings.** The Church lists the seven capital sins (CCC 1866) but defines no one-to-one set of opposing
virtues. The page says so, and it names charity as the form of all the virtues (CCC 1827). The pairings follow the
Catechism where it names a remedy:

- envy: good will, humility and abandonment to providence (CCC 2540, 2554);
- greed: detachment (CCC 2544);
- lust: chastity (CCC 2337, 2348);
- gluttony: temperance (CCC 1809, 2290).

Elsewhere they follow St. Thomas: liberality against covetousness (II-II q.117–118), and meekness against anger
(II-II q.157 a.1).

| Capital sin | Virtues shown | Sources for the teaching | Scripture (paraphrased) |
|---|---|---|---|
| Pride | Humility | CCC 2540 (envy often comes from pride), 2559 (humility, the foundation of prayer) | 1 Peter 5:5–7 |
| Greed (avarice) | Generosity and detachment | CCC 2536 (avarice), 2544 (detachment), 2402–2404 (legitimate ownership; stewardship, first for the family); Summa II-II q.117 (liberality) | 2 Corinthians 9:6–8 |
| Lust | Chastity | CCC 2351 (lust), 2337 (integration), 2348 (all the baptized, by state of life) | 1 Thessalonians 4:3–5 |
| Envy | Charity that rejoices in another's good | CCC 2539–2540, 2554; 2537 (desiring by just means is not forbidden) | Romans 12:9–16 |
| Gluttony | Temperance | Summa II-II q.148 a.1 (inordinate desire); CCC 1809, 2290 (temperance), 2288 (reasonable care of health) | 1 Corinthians 10:31 |
| Anger (wrath) | Meekness and patience | CCC 2302 (desire for revenge); Summa II-II q.158 a.1 (anger in keeping with reason is praiseworthy), q.157 a.1 (meekness mitigates anger) | James 1:19–20 |
| Sloth (acedia) | Diligence and zeal for God | CCC 2094 (refusal of the joy that comes from God), 2733 (acedia; the humble trust more and hold fast) | Galatians 6:9 |

The framing note cites CCC 1827 (charity, the form of the virtues) and CCC 1857 (the three conditions for mortal sin).
The grace paragraph cites CCC 1996 and 2001. CCC 2094, 2536–2540, 2554 and 2733 were added to the topic's Catechism
list, so that these references link.

**Safeguards on each panel ("What it is not").**

- **Pride:** humility is not humiliation, self-hatred or denying real gifts.
- **Greed:** saving, planning and providing for a family are not greed.
- **Lust:** chastity is described positively, and temptation is not in itself a sin.
- **Envy:** admiration and ambition are not envy.
- **Gluttony:** the panel is not about weight or appearance; it points to medical advice and a doctor.
- **Anger:** anger can be right, and meekness never means accepting abuse; the panel links to "If you were abused".
- **Sloth:** depression, illness, disability, exhaustion, grief and rest are not sloth; the panel links to "Low mood and its causes".

The page has no scoring, quiz, tracker, stored selection or personal disclosure, and it says it is not an examination
of conscience.

**Outstanding.**

- This section needs qualified theological and pastoral review (queue item 27 in `docs/evidence/multimedia.md`).
- `docs/review/packages/02-deliverance-and-spiritual-warfare.md` (item 9.4, and gating-matrix row 10) still
  attributes passages to Fr. Chad Ripperger. Since Phase 6B the only Ripperger item in the app is the linked List of
  Virtues PDF, so the package needs updating. It was not rewritten in this phase.
  *Updated in Phase 8B (2026-12-19); see §13.*

## 13. Spiritual Warfare Phase 8B: final refinement (2026-12-19)

The corrections from the Phase 8A audit (findings F1–F17) and the owner's decisions D1–D6. AI-assisted editing and
automated and scripted browser checks only: nothing here is qualified theological, pastoral, canonical, clinical or
accessibility review, and nothing is ecclesiastically approved.

**Content.**

| Finding | Change | Source checked |
|---|---|---|
| F1 | Pairings agree in the panels, the capital-sins paragraphs and Virtues: humility; generosity and detachment; chastity; charity and kindness; temperance; meekness and patience; diligence and zeal for God. "One opposing virtue" became "opposing virtues", with "not a complete or exclusive list" and charity animating all the virtues. The label "Envy, and kindness" is kept so `#envy-and-kindness` still works (D1); the charity sentence is added beneath it | CCC 1827, 2540, 2544, 2554 |
| F2 | Sacramentals: the medal sentence now cites Directory on Popular Piety 206 only for the 1830 apparitions and "never to be regarded as a talisman", and CCC 67 for private revelation. No approval claim in the topic; the resource note (Catholic Encyclopedia) keeps the 1832 approval as that source's account | DPP 206 (vatican.va, read in Phase 8A); CCC 67 |
| F3 | Related questions: Temptation lists Unwanted thoughts; Is Satan real? and What is spiritual warfare? list Trusting God when anxious and Unwanted thoughts, within the first four entries | Existing slugs |
| F5 | Sloth "What it is not": the owner's approved wording; the virtue line says joy "can grow again"; the vice line explains that CCC 2733 uses "depression" in an older spiritual sense, not as a diagnosis; the capital-sins sloth paragraph says acedia is not clinical depression though the two can coexist | CCC 2094, 2733 |
| F6 | "Heal" wording replaced where a virtue was said to heal a vice (hint, screen-reader text, Virtues card, hub card, Virtues paragraph); "healed by grace" kept | — |
| F9 | Temptation: one passage on Confession after a fall (for serious sin); the self-knowledge paragraph no longer repeats it, and adds that a temptation or unwanted thought not consented to is not a sin | Proverbs 24:16 (paraphrase) |
| F10 | Temptation: unwanted thoughts establish "neither personal sin nor demonic influence" and are not "a spiritual diagnosis" | — |
| F11 | Spiritual Warfare: CCC 2851 now cited for the devil only | CCC 2851 |
| F12 | Fasting "Who is excused": traced to the USCCB "What is Lent?" FAQ (verified in Chrome, 2026-12-19) and cited to it, with its line that the ill should not put their health at further risk | USCCB FAQ; canon 1252 unchanged |
| F13 | CCC 2853 quoted in full once ("Christ's victory first"); "The end of the story" paraphrases it and points back | CCC 2853 |
| F14 | Exorcism: unusual experiences "do not establish that demonic activity is occurring, and they should not be used to diagnose it" | — |

**Interface.** F7: the chips row of the shared `Chooser` has `pt-2` and `px-1.5` (with `-mx-1.5`), so the 3 px ring and
its 2 px offset are not clipped; only the chips variant uses that row (the Defend and debate choosers were tested and are
unchanged). F8: the art credit links have a 44 px tap area without moving the layout (`-my-2.5 min-h-11` on the caption
link; `py-3.5` on the inline section credit). Hit-testing found 44–87 px of clickable height on every tested page and
width, and no overlap with another visible control once every `<details>` was opened. One Home credit keeps 34 px,
because the next card (not interactive) covers the rest. The separate credit list on `/prayer` (18 px, inline in a
sentence) was outside this change. F17: `Chooser` takes an optional `back` label and renders the existing
`BackToChooser` after the panels; capital-sins uses "Back to the seven sins". It returns focus to the selected tab,
keeps the selection, scrolls without animation when reduced motion is set, and is hidden without JavaScript.

**Correction to earlier reports.** The `Chooser` no-JavaScript fallback did not work: its `<noscript>` rule was
unlayered, so Tailwind's preflight `[hidden]{display:none!important}` (in the base layer, which outranks unlayered
`!important` rules) kept every panel but the first hidden. The Phase 7 and 8A reports checked that the seven panels
were in the static HTML, not that they were displayed. Phase 8B puts the rule in `@layer base`; a page loaded with its
scripts removed and `<noscript>` unwrapped now shows all seven panels. The same unlayered pattern is in
`components/ocia-journey.tsx` and `components/defend-experiences.tsx`; they were not changed (outside this phase).

**Regression coverage.** `npm run check:warfare` (`scripts/checks/warfare.mjs`, new; part of `npm run check`) keeps
the hub's topics and anchors, the Phase 5 topics, anchors, cross-links and search results, the Phase 6 Church
documents, resources, removed resources, the direct Virtues PDF and the absence of recordings on the specialized pages,
the Phase 7 pairings, safeguards, static panels and anchors, and each Phase 8B correction. It reads the content data and
the built HTML. It does not test keyboard use, focus, panel switching, scrolling, back and forward, layout or tap
targets; those were tested in a browser (below) with scripts that are not kept in the repository.

**Review documents.** `docs/review-packages.md`: items 2.21, 9.2, 9.3, 9.4 and 10.6 updated with dated notes; new items
2.49, 5.8, 7.24 and 12.23; the SW-R1 to SW-R13 index. `scripts/review/packages.mjs`: package 02's limitation no longer
names Fr. Ripperger. `scripts/review/build-register.mjs`: a topic's source file is now taken only from a `slug:` that
opens a line; before, the objection lists in `content/topics/index.ts` (which refer to topics) were taken as their
definitions. Regenerating with `npm run review:register` added the four new items, updated the edited ones and
corrected the source path of 28 other items (only that column changed). `docs/permissions-inventory.md` and
`docs/review/gating-matrix.md`: the owner's link-only acceptance for Fr. Ripperger (D3), after confirming that no
quotation or paraphrase remains. USCCB links: `docs/evidence/multimedia.md` ("Browser verification").

**Layout (390 px, light and dark identical).** Hub: 7,106 px (Phase 8A 7,084); first "Way in" 466 and first topic
1,483 (unchanged); Ordinary Path 4,354 (4,332). The 22 px is one more line in the capital-sins card's new wording; the
other widths are unchanged. From vice to virtue: 2,110–2,422 px at 390 (8A 2,002–2,106) and 1,306–1,436 px at 1,440
(8A 1,224–1,302): the "Back to the seven sins" row (52 px), 4 px of focus-ring room and the longer safeguard wording
(sloth most).

**Still outstanding.** Every item in the SW-R index (`docs/review-packages.md`). Screen-reader and switch testing was not
performed.

