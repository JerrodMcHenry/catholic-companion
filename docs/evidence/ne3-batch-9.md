# NE3 Batch 9: Suffering, Evil and Christian Hope (2026-12-13)

Baseline: the committed `a61b4a0` (NE3 Batch 8, approved). I confirmed it before starting: a clean tree, `main` level
with `origin/main`, and nothing staged. The baseline export was saved before any change. Every topic stays *Draft*.
Nothing here has had qualified, human or ecclesiastical review. Matching a text against its source is not review.

## 1. Scope decisions and the pastoral restriction

- **Assigned topic.** Standard §3 row 9 assigns `problem-of-evil` only, marked **pastoral review first**. The page is a
  crisis-support page (`support: "crisis"`), so it shows the always-visible crisis notice. Crisis searches lead to it
  ("I want to die", "suicidal", "self-harm", "I feel hopeless", "is God punishing me").
- **What was done on `problem-of-evil`:**
  - It stays on the KEEP list: no teaching shown open (`core`) and no Scripture notes. This follows the Batch 6 and
    Batch 8 precedent for pastoral pages.
  - 16 labelled paragraphs were added in Learn more: theology, philosophy, Scripture and history only.
  - Nothing was removed or reworded. The summary, search keywords, crisis notice and every earlier paragraph are
    unchanged. "If you are suffering now", with the 988 line, is still the last paragraph.
  - References, resources, related topics, one debate argument and two Fathers were added. The Catechism and Scripture
    entries already on the page keep their exact wording.
- **Model pages:** `unanswered-prayer` and `coping-with-grief` are wholly protected (standard §2.6). They are unchanged in
  every field. The carried-forward Gethsemane / Hebrews 5:7 / CCC 2741 item is **documented and deferred** (§12).
- **New regression protection (brief §15):** `docs/evidence/suffering-snapshot.json`, generated from `a61b4a0`, plus a
  Batch 9 block in `check:depth`. See §10.
- **Not changed:** crisis detection, the crisis notice, safety searches, the Confession snapshot, saint-profile
  safeguards, the spiritual-warfare pages, the Seasons-of-Life prayers, any lesson, any navigation, and the seven
  destinations (Home · Today · Learn · Defend · Pray · Live · Warfare). No new page, objection or tradition page was
  added. The existing objection "A loving God would not allow suffering." already points to this page.

## 2. Coverage found before the batch (brief §1)

| Theme | Before (a61b4a0) | Batch 9 |
|---|---|---|
| God's goodness and creation | CCC 309–310 only; Genesis 50 | "A good creation": Genesis 1:27, 1:31, 3; CCC 357, 385, 391, 395, 400, 1008 |
| What evil is | Not stated (audit §3.12 gap) | "What evil is": privation in Augustine (City of God 11.9; Enchiridion 11) and Aquinas (I q.48 aa.3, 5), without making suffering unreal |
| Moral and natural evil, freedom | Present (CCC 310–311; Schmitz) | "What free will does not explain" states its limits |
| Forms of the problem | Logical and evidential, briefly | "The strongest case" (Mackie 1955; Rowe 1979, the fawn); "Defense and theodicy" (Plantinga; Mackie's later concession; skeptical theism; Hick), marked as philosophy, not doctrine |
| Providence | Augustine, Aquinas I q.2 a.3, Genesis 50:20, CCC 314 | "Providence works through creatures" (CCC 301, 306, 308): no lesson plan, no excuse for wrongdoing; "All things for good": Romans 8:28 in its chapter |
| Job | God's answer; SD 11; Barron | "Job's friends": the prologue, Eliphaz, Bildad and Zophar, and God's verdict (42:7) |
| Lament | Psalms 13 and 22 (closing paragraph) | "The prayer of lament": Psalms 13, 22, 42, 88; Lamentations 3; Ecclesiastes 9 |
| Isaiah 53, resurrection hope in the Old Testament | None on this page (Isaiah 53 in context lives on `why-did-jesus-die`, Batch 2) | "Israel's suffering and hope": Ezekiel 37, Isaiah 52:13–53:12 with Rashi's reading kept apart, Daniel 12:2, 2 Maccabees 7, *Nostra Aetate* 4 |
| Christ and suffering | The Cross, Psalm 22, CCC 603, Sheen | "Jesus and those who suffer": Matthew 5:4, 25:31–46; Luke 13:1–5; John 11:35; Gethsemane; Hebrews 4:15, 5:7; CCC 1505 |
| Redemptive suffering | One sentence (Colossians 1:24; CCC 1521) | "Suffering joined to Christ, rightly understood": CCC 618, SD 24, with its safeguards |
| Christian response | "If you are suffering now" (pastoral) | "Answering suffering with love": SD 30, CCC 2447–2448 |
| Death and resurrection | Revelation 21:4, Romans 8:18 | "The hope of resurrection": 1 Corinthians 15:20; 1 Thessalonians 4:13; Romans 8:19–21; Revelation 21:3–4; CCC 1042, 1047 |
| Fathers and saints | Augustine only | "Witnesses across the centuries": Irenaeus, Athanasius, Augustine, Gregory the Great, Aquinas, John Paul II; two Fathers added to the debate |
| Other perspectives | Atheism and agnosticism (debate) | "Other voices": Maimonides, the OCA, Westminster 5.4, atheists and agnostics; one new atheist argument (natural evil) |
| Prayer | `unanswered-prayer` (model page) | Unchanged; proposal deferred |
| Grief | `coping-with-grief` (model page) | Unchanged |

**Earlier batches reused rather than repeated:**
- Isaiah 53 in context and the Jewish reading: `why-did-jesus-die`, Batch 2.
- The Resurrection: `resurrection`, Batch 2.
- Creation and original sin: `creation` and `original-sin`, Batches 1 and 6.
- Grace and salvation: Batch 6.

These are now linked under related topics.

## 3. Summary (before → after, from the data and the build)

| Measure | Before | After |
|---|---|---|
| `problem-of-evil` paragraphs / words | 9 / 1,183 | 25 / 3,294 |
| Scripture entries / Catechism entries / documents | 8 / 3 / 1 | 22 / 9 / 2 (adds *Nostra Aetate*) |
| Resources / related topics / Fathers | 7 / 4 / 1 | 20 / 12 / 3 |
| Debate arguments (atheism, agnosticism) | 2, 1 | 3, 1 |
| Topics / built pages | 254 / 551 | 254 / 551 |
| Topics with teaching shown open / Scripture notes | 63 / 385 | 63 / 385 (none on pastoral pages) |
| Paragraph anchors | 1,726 | 1,742 |
| Resources | 2,026 | 2,034 |
| Debate topics / common objections | 43 / 47 | 43 / 47 |
| Review register | 231 items, 19 release blockers | 237 items, 19 release blockers |

## 4. Biblical foundations (paraphrased; KJV only where named)

**Old Testament.** Each passage is read in its own setting. New Testament readings and later interpretation are
labelled as such. The page never suggests that suffering results from personal sin.
- **Genesis 1–3:** a good creation (1:31), the image of God (1:27), and the broken trust of Genesis 3. The Church's
  teaching that death entered through the first sin is attributed to the Church (CCC 400, 1008), not to Genesis alone.
- **Job:**
  - The prologue (1–2) tells the reader what Job never learns.
  - Each friend's explanation is cited: Eliphaz (4:7, KJV), Bildad (8:4) and Zophar (11:6). God rejects them (42:7, KJV).
  - John Paul II, SD 11: Job "challenges the truth of the principle that identifies suffering with punishment for sin."
- **Lament:**
  - Psalms 13, 22, 42 and 88. Psalm 88 ends unresolved (88:18, KJV).
  - Lamentations 3:22–23 (KJV) and Ecclesiastes 9:11 (KJV).
- **Prophets and later books:**
  - Ezekiel 37:11–14.
  - Isaiah 52:13–53:12: the servant is unnamed in the poem. Rashi reads him as Israel (Sefaria, Rashi on 53:3); the New
    Testament reads him as Jesus. The page points to `why-did-jesus-die` for the fuller treatment.
  - Daniel 12:2 and 2 Maccabees 7, on resurrection hope.
- **Non-replacement.** Jewish suffering is never presented as punishment for rejecting Jesus. The page says so plainly
  and quotes *Nostra Aetate* 4.

**New Testament:**
- Matthew 5:4; Matthew 25:31–46.
- Luke 13:1–5: Jesus says the victims were not worse sinners.
- John 9:1–3, kept from the existing text.
- John 11:35.
- Mark 14:32–36 (Gethsemane).
- Hebrews 4:15; Hebrews 5:7 (KJV): "was heard in that he feared".
- Colossians 1:24.
- Romans 8:18–39, with 8:28 read in its chapter.
- 1 Corinthians 15:20; 1 Thessalonians 4:13; Revelation 21:3–4.

**Scripture entries.** The added entries carry no notes, because pastoral pages may not have them. The overlapping
entries the audit reported (Genesis 50, Job 38 and Romans 8 each appear twice) are left alone. The snapshot keeps
every earlier entry, and tidying them is deferred (§12).

## 5. Philosophy, kept apart from doctrine

Both philosophy paragraphs carry these statements:
- "This paragraph and the next summarize philosophical arguments, not Church teaching."
- "None of these is Church doctrine, and none has persuaded everyone."

The skeptical arguments are given in their strongest form:
- **Mackie's** inconsistency argument (1955).
- **Rowe's** fawn (1979). The page notes that Rowe claimed only that such suffering *appears* pointless (IEP, Trakakis).

The replies:
- **Plantinga's free-will defense.**
  - Defense and theodicy are distinguished (IEP, Beebe).
  - Mackie's later concession is recorded (Mackie 1982, as reported by the IEP).
  - The page says many philosophers regard the logical form as answered, and that the evidential form remains debated.
- **Skeptical theism** (Wykstra, Alston, through the IEP).
- **Hick's soul-making theodicy.** The page notes it drew on Irenaeus and set aside the traditional account of the Fall.

What the page does not claim:
- That the free-will answer explains natural evil. A new paragraph and a new debate argument say so.
- That the objections are resolved.

The page also states that "doubting God because of suffering is not a moral failing."

The debate's natural-evil reply mentions natural-law theodicies. The IEP names Reichenbach's.

## 6. History, the Fathers and other traditions

**Augustine:**
- His Manichaean past and its rival-powers view: Confessions 7.
- City of God 11.9: "evil has no positive nature; but the loss of good has received the name evil."
- Enchiridion 11: disease and wounds are "nothing but the absence of health."

**Aquinas:**
- I q.48 a.3: not every absence of good is evil (the lion's strength).
- I q.48 a.5: the stone that cannot see.
- I q.22 a.2 ad 2: providence permits some defects lest much good be lost.

**Other Fathers and saints:**
- **Irenaeus,** Against Heresies 4.38: humanity, like an infant, could not yet receive perfection.
- **Athanasius,** On the Incarnation 27: death defeated by the Cross. The page does not reproduce chapter 28's praise of
  those who "practise to die", so there is no glorifying of death or martyrdom.
- **Gregory the Great:** described only as the author of the *Moralia* on Job, through the Catholic Encyclopedia. The
  *Moralia* itself was not read (§12).
- **John Paul II,** *Salvifici Doloris* 11, 13, 24 and 30.

**Saints quoted by the Catechism.** CCC 313 quotes Catherine of Siena, Thomas More and Julian of Norwich. They are not
quoted on the page, and saints are not used to press readers.

**Other traditions, each from its own source:**
- **Jewish:** Maimonides, *Guide for the Perplexed* 3.12 (Friedländer, public domain, via Sefaria). He names three
  kinds of evil and holds that most come from the second and third kinds. Rashi on Isaiah 53.
- **Orthodox:** the OCA's *The Orthodox Faith*, "Creation": there is no teaching that matter is evil.
- **Reformed:** the Westminster Confession 5.4 (OPC text): providence extends to sin, and its sinfulness proceeds "only
  from the creature, and not from God".
- **Atheists and agnostics:** treated as asking a real question. They are never called morally deficient, and suffering
  is not used as a conversion argument.

**Deferred.** Lutheran theology of the cross and post-Holocaust Jewish theology were not read (§12).

## 7. Objections addressed

- **"A loving God would not allow suffering."** The existing objection. It now links to a much fuller page.
- **"Free will may explain the evil people do, but not earthquakes, disease or the suffering of animals."** New debate
  argument. The point is granted where fair.
- **Suffering as punishment for personal sin.** Answered by Job's friends, Luke 13 and John 9.
- **Evil as a rival power.** Answered by privation and CCC 391, 395.
- **Providence as excuse.** "Providence never excuses wrongdoing or makes it right to stand by".
- **Romans 8:28 as a promise of visible benefit.** Answered from its own chapter.
- **Appeals to mystery as evasion.** Already on the page, kept.

## 8. Pastoral safeguards in the new text (brief §§7–15)

- **Redemptive suffering, with its safeguards:**
  - Christ's sacrifice is unique, and "nothing is missing from it" (CCC 618).
  - Redemption "was completely achieved" (SD 24).
  - "Suffering is not good in itself."
  - The Church "does not ask anyone to seek it, to refuse treatment, to stay in danger or to put up with abuse."
  - No instruction on "offering up"; it is "a matter for prayer and wise guidance, not for a general rule."
- **Faith and care:**
  - Faith does not remove suffering in this life.
  - Christ's suffering does not make anyone else's small.
  - Prayer "never replaces" the care of doctors and counselors.
- **Grief and destiny:**
  - "Hope does not mean that grief shows weak faith" (Jesus wept).
  - No claim about any person's eternal destiny.
- **No forbidden framings:** no spiritual diagnosis, no demonic causation, no illness as punishment, no promised
  outcome, no new individual pastoral instruction. `check:depth` enforces a list of forbidden phrases on the new text.
- **Protections identified and left untouched** (§15 list):
  - Grief (`coping-with-grief`, `catholic-funerals-and-grief`), anxiety (`trusting-god-when-anxious`), loneliness
    (`coping-with-loneliness`), unanswered prayer (`unanswered-prayer`).
  - Abuse and reporting help (`abuse-crisis`; the Confession seal paragraphs).
  - Crisis notices (13 pages, unchanged), suicide and self-harm searches (`check:safety` 75/75 and 71/71).
  - Scrupulosity (Examination of Conscience and the Confession snapshot), spiritual warfare (category pages unchanged),
    financial hardship (`money-worries-and-job-loss`), and forgiveness after harm (`forgiving-someone-who-hurt-you`).
  - Depression and intrusive thoughts: the existing pages and crisis routing, unchanged.

## 9. Sources and verification (each opened and read on 2026-12-13)

Fetched with curl; none needed a browser. Quotations were checked word for word.

| Source | Used for |
|---|---|
| CCC 279–324, 357, 385–412, 618, 1008, 1042–1047, 1500–1505, 1521, 2447–2448, 2606, 2734–2741 (vatican.va, cached pages) | Doctrine quoted and cited |
| *Salvifici Doloris* (vatican.va) §§11, 13, 24, 30 | Job, the limits of explanation, "completely achieved", the Good Samaritan |
| *Nostra Aetate* 4 (vatican.va) | Non-replacement sentence |
| Augustine, City of God 11 (ch. 9), Confessions 7, Enchiridion (New Advent) | Privation |
| Aquinas, Summa I q.22, q.48 (New Advent) | Providence; privation |
| Irenaeus, Against Heresies 4.38; Athanasius, On the Incarnation 27 (New Advent) | Fathers |
| Catholic Encyclopedia, "Pope St. Gregory I" and "Evil" (New Advent) | Gregory's *Moralia*; background |
| IEP, "Logical Problem of Evil" (Beebe) and "The Evidential Problem of Evil" (Trakakis); SEP, "The Problem of Evil" (Tooley) | Mackie, Rowe, Plantinga, defense and theodicy, skeptical theism, Hick, natural-law theodicies |
| Sefaria API: Rashi on Isaiah 53:3 (Judaica Press, CC-BY); Maimonides, Guide 3.12 (Friedländer, public domain) | Jewish readings |
| OCA, *The Orthodox Faith*, "Creation"; Westminster Confession (OPC) 5.4 | Orthodox and Reformed |

**What was narrowed or omitted:**
- Gregory's *Moralia* is described only, not quoted or summarized.
- The page cites no Gaudium et Spes paragraph. It was fetched, but nothing it says was needed that the Catechism did not
  already state.
- No figures were given for any philosophical "consensus" beyond what the IEP states.

## 10. Checks (against the committed baseline `a61b4a0`)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | 0 errors |
| `npm run lint` | clean |
| `npm test` | 111/111 |
| `npm run build` / `npm run export:verify` | exit 0 / "Export verified." |
| `npm run check` | exit 0. Safety 75/75 and 71/71; support levels 18/18; privacy 7/7; held recordings 0 problems; saints 1100; learning 798; studies 18802; liturgy 33916; Today 9041; prayer 753; examination 125; Bible study 6429; devotions 489; journeys 3137; Scripture links 4767 (was 4705); navigation 13182 (551 pages); depth 8711 (was 8636) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| Confession snapshot | Still passes, unchanged |

**New `check:depth` assertions (Batch 9 block):**
- **All three pages:**
  - They stay on the KEEP list, with no `core` and no notes.
  - `support: "crisis"` is kept.
  - The model pages are identical in every field to the snapshot.
- **`problem-of-evil` keeps, from the snapshot:**
  - its summary and keywords, and every earlier paragraph in order;
  - the closing paragraph as the last one;
  - the earlier Scripture, Catechism, documents, resources and related topics;
  - its earlier debate arguments and the Catholic position.
- **16 new anchors.**
- **Wording assertions** for each safeguard in §§5–8.
- **A forbidden-phrase test** on the added text: blame, spiritual diagnosis, promised outcomes and "offer it up".

**Built-site comparison with the baseline export:**
- Routes 551 → 551; none missing.
- Element ids 8,772 → 8,788; none missing.
- Internal link targets unchanged.
- Crisis-notice pages 13 → 13.
- Main content changed on 3 pages:
  - `/topic/problem-of-evil`;
  - `/resources`;
  - `/topic/salvation-history`, where the visible "CCC 1042–1047" became a link. That Catechism page is now registered;
    the text is unchanged.

**Search spot-checks against the baseline (top three results):**
- **Unchanged:** "I want to die", "suicidal", "self-harm", "I feel hopeless", "is God punishing me", "my mom just died",
  "grief", "unanswered prayer", "why me", "why does God allow suffering" and "problem of evil".
- **Changed:**
  - "privation", "Rowe" and "lament" now find the new material.
  - "Psalm 88" now ranks `problem-of-evil` second.
  - **Limitation:** for "Isaiah 53" the new Rashi resource now takes third place, and `why-did-jesus-die` drops out of
    the top three. Renaming the resource did not change this. I left it as it is; it is recorded in §12.

**Browser** (Chrome, headless, axe-core):
- 70 views of 10 pages at 7 settings: 320, 390 and desktop, dark mode, and 200% text.
- **0 axe violations.**
- 6 anchors opened under Learn more.
- The only overflow is the `/apologetics` tab strip at 320 and 390. It was there before and is identical in the baseline.

## 11. Permissions

- **Scripture:** quoted only from the KJV where named, or as quoted by the Catechism. The NABRE is not reproduced.
- **Short quotations from:**
  - vatican.va: the CCC, SD and NA;
  - New Advent: Augustine and Aquinas;
  - the OPC text of Westminster.
- **Paraphrased:** Rashi (CC-BY), Maimonides (public domain), and the IEP and SEP.
- **Review item:** 10.28.

## 12. Deferred proposals (recorded in `docs/educational-vision.md`; not built)

**`unanswered-prayer` (model page; audit item 9).** The page says Jesus's Gethsemane prayer "did not" pass. A proposed
sentence, for pastoral review only, would add:
- Hebrews 5:7: he was heard;
- CCC 2741: all our petitions were gathered up in his cry on the Cross and heard by the Father in the Resurrection.

It would add the nuance without promising any outcome.

**Other deferred items:**
- **`coping-with-grief`:** links to "The hope of resurrection" and "The prayer of lament".
- **`problem-of-evil`:**
  - `core` and Scripture notes;
  - a pointer at the top of Learn more to `#if-you-are-suffering-now`;
  - tidying the overlapping Scripture entries.
- **Philosophy in Advanced Studies:** moving or duplicating it into the lesson "The Problem of Evil".
- **Unread sources:** Gregory's *Moralia* in full, Lutheran theology of the cross, Orthodox treatments of suffering, and
  post-Holocaust Jewish thought, all from verified editions.
- **Search:** the "Isaiah 53" ranking (§10).
- **NE5 gaps:**
  - Aquinas 101 on privation and providence;
  - Barron on Job;
  - Schmitz on redemptive suffering (only with pastoral review);
  - a philosopher on the evidential argument;
  - a Jewish teacher on Job;
  - an Orthodox presentation.

No recordings were added.

## 13. Limitations and review requirements

- **Length.** The page is long for a crisis-support page. The crisis notice remains above the explanation and all new
  text is collapsed, but whether that is enough needs clinical and pastoral judgment (items 1.22, 7.17).
- **Philosophy.** It is summarized from encyclopedias (IEP, SEP), not from Mackie, Rowe or Plantinga directly.
- **Gregory the Great** is attested only through a secondary source.
- **Review rows added:** 1.22 (priest), 2.36 (theology), 6.25 (history and interreligious), 7.17 (mental health),
  8.13 (safeguarding), 10.28 (copyright).

## 14. Cumulative NE3 assessment (Batches 0–9)

**Completed (Batches 0–8 approved and committed; Batch 9 awaiting approval):**
- **Structure (Batch 0):**
  - stable paragraph anchors, from 1,230 at Batch 0 to 1,742 now;
  - essential teaching shown open, on 54 topics at Batch 0 and 63 now;
  - Scripture notes (introduced in Batch 1), from 0 to 385;
  - documented corrections;
  - `check:navigation` and `check:depth`.
- **Topics deepened (about 50 existing topics):**
  - God and the Trinity: 6.
  - Jesus Christ: 8.
  - Eucharist and Mass: 9.
  - Church and papacy: 6.
  - Scripture and Tradition: 6.
  - Salvation and grace: 6.
  - Mary, with the Rosary: 5.
  - Confession: 3.
  - Suffering and evil: 1.
- **New pages (each authorized by the owner or the brief):**
  - six topics: `understanding-the-four-gospels`, `marks-of-the-church`, `abuse-crisis`, `inerrancy`,
    `perpetual-virginity`, `assumption`;
  - one tradition page: `/apologetics/oriental-orthodoxy`.
  - Topics went from 248 to 254, and tradition pages from 10 to 11.
- **Scripture and the Old Testament:**
  - Old Testament foundations were added in every doctrinal batch: the Shema and Wisdom, the Passover and todah, the
    Davidic covenant, Leviticus and the Day of Atonement, Isaiah 53 in its setting, the laments, and Job.
  - New Testament readings and typology are kept apart from the original sense.
  - A non-replacement framework is used throughout.
- **History, philosophy and other perspectives:**
  - Dated histories: councils, the papacy (including the Honorius and abuse material), the canon, penance and Marian
    doctrine.
  - Philosophy: the existence of God, and now evil.
  - Other traditions' perspectives were added from their own sources: Protestant (several confessions), Eastern and
    Oriental Orthodox, Jewish, atheist and agnostic.
  - Debate topics rose from 39 (before Batch 4) to 43.
- **Objections and connections:**
  - Common objections rose from 41 to 47.
  - Related topics, Go-deeper lessons and anchors link the topics to Foundations, OCIA, Advanced Studies and the
    Bible Study.
  - Resources rose from 1,829 to 2,034.
- **Protected functionality:**
  - the seven destinations and every established function;
  - crisis detection and safety searches (unchanged throughout);
  - the model pastoral pages (unchanged);
  - the Confession and suffering snapshots;
  - saint-profile safeguards;
  - privacy checks.

**Deferred** (recorded per batch in `docs/educational-vision.md`, none authorized):
- `core` and notes on pastoral pages;
- the Gethsemane / Hebrews 5:7 proposal;
- the scrupulosity navigation card (item 7.16);
- interactive histories (NE4);
- multimedia gaps (NE5);
- the unread sources each batch lists.

**Outstanding review (none started; nothing approved by a qualified reviewer):** 237 register items, 19 release
blockers. Every NE3 page remains *Draft*. The pastoral-first pages need priest, clinical and safeguarding review before
any further change. The owner's approval of a batch is not qualified, human or ecclesiastical review.

No blanket rewrite is proposed. Further deepening should follow the same batch-by-batch, approval-gated method.

## 15. Files changed in Batch 9

- `content/topics/apologetics.ts`: `problem-of-evil`.
- `content/resources.ts`: 8 resources.
- `scripts/checks/depth.mjs`: Batch 9 block.
- `docs/evidence/suffering-snapshot.json`: new.
- `docs/evidence/ne3-batch-9.md`: new.
- `docs/content-log.md`.
- `docs/educational-vision.md`.
- `docs/feature-freeze.md`.
- `docs/ne3-standard.md`.
- `docs/review-packages.md`, with the regenerated `docs/review/register.md`, `docs/review/register.csv` and
  `docs/review/packages/*`.
