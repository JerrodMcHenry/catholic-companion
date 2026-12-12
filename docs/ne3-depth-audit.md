# NE3 Checkpoint 1: Understanding the Why, an educational depth audit (2026-12-12)

**Status:** **approved by the owner on 2026-12-12**, with decisions D1–D7 (§11). The approved standard and batch plan are
in `docs/ne3-standard.md`; Batch 0 is recorded in `docs/evidence/ne3-batch-0.md`. The audit itself changed no application
code or teaching content. The findings below are kept as written at the audit; the §7.1 items are resolved or carried
forward as recorded in the Batch 0 evidence.

**Read first:**
- `docs/educational-vision.md`: the mission, standards and roadmap.
- `docs/next-evolution-audit.md` §D: the Phase 1 depth audit, which this extends.
- `docs/evidence/batch-8.md`: the verification class of every topic.
- `docs/review/register.md`: 180 qualified-review items, all "Not started".

**How this audit was made:**
- **Measurements:** Claude measured all 211 teaching topics from the content files: Scripture by Testament, Catechism and
  documents, Fathers, debates, recordings and links. Claude also traced how a topic page presents them.
- **Close reading:** four parallel review passes by Claude read the 66 topics in the twelve priority clusters in full,
  against the criteria in the NE3 brief. Each pass's specific claims were spot-checked against the text by Claude
  before inclusion.
- **Labels used below:**
  - **[Verified]:** checked in the content by Claude.
  - **[Reported]:** a reviewer pass's judgment, plausible but not independently checked.
  - **[To verify]:** needs a primary source or qualified review.
  - **[Recommendation]** and **[Preference]:** proposals, not findings.
- **This is not** theological, historical, pastoral or ecclesiastical review. Nothing in it is reviewed or approved.

---

## 1. Inventory of existing educational content [Verified]

| Layer | What exists | Where |
|---|---|---|
| Teaching topics | **211** (plus 37 saint profiles) in 17 categories; 37 carry a debate | `content/topics/*.ts` |
| Topic shape | Summary (always visible). `explanation[]` behind a **closed "Learn more"**. Scripture and Catechism as **link chips with no context**. Church documents. Debate: authority label, perspectives, claims and responses, Fathers. Resources, recordings, related links | `app/topic/[slug]/page.tsx`, `content/types.ts` |
| Catholic Foundations | 10 units | `content/learning.ts` |
| Advanced Catholic Studies | 17 published subjects, **216 lessons**, each with `related` topic slugs | `content/studies.ts` |
| Apologetics | 41 common objections; 8 tradition pages | `content/index.ts`, `content/traditions.ts` |
| Recordings | 478 in the registry, 360 on topics; 0 "content reviewed" | `content/resources.ts`; next-evolution-audit §E |
| Verification records | Batch 8 classes per topic: A (60), B (59), C (66, earlier phases), plus later topics | `docs/evidence/batch-8.md` |

**Scripture across the 211 teaching topics:**
- 719 references in all: **128 Old Testament (18%)**, 591 New Testament.
- **130 of 211 topics cite no Old Testament passage.**

**Fathers:** Church Fathers listed in the structured `fathers` field on **21 topics**. Many more cite a Father inside the
explanation text.

**Labelled paragraphs:** 186 topics already use labelled paragraphs ("Scripture:", "Other Christians:", "What it is
not:"). The labels vary widely, though, and a "Why" or "Why it matters" label appears on only 17 topics.

**Advanced Studies:** the lessons link to topics through `related`, **but no topic page links to a lesson**. The page
shows no "go deeper" link to Advanced Studies; its only link of that kind is to a seasonal journey. The material that
would carry the "why" already exists, one tap away, but is unreachable from the topic. For the twelve priority clusters:

| Cluster | Related lessons |
|---|---|
| God's existence | 35 |
| Trinity | 11 |
| Jesus Christ | 17 |
| Salvation and grace | 21 |
| Eucharist | 4 |
| Church | 18 |
| Papacy | 9 |
| Scripture and Tradition | 14 |
| Mary | 7 |
| Confession | 2 |
| Mass | 4 |
| Suffering | 7 |

---

## 2. Content-depth assessment (cross-cutting)

**What is consistently strong:**

| Strength | Status |
|---|---|
| Beginner summaries: clear, accurate and short | [Reported, consistent across all four passes] |
| Authority labels on debates (dogma, doctrine, opinion, pastoral, apologetic) | [Verified] |
| Other traditions quoted from their own confessions: Westminster, Augsburg, Smalcald, Baptist Faith and Message, Ravenna, Moscow 2013 | [Verified on the pages spot-checked] |
| Honest development in places: `real-presence` ("the technical term came later"), `immaculate-conception`, `catholic-bible-books`, `council-of-nicaea`, `trinity-in-scripture` | [Reported; examples in §4] |
| Pastoral calibration in Confession, grief and suffering | [Reported] |

**Recurring gaps,** in order of how much they limit understanding of the why:
1. **Old Testament foundations missing or only listed** [Verified by count; specifics Reported].
   - In almost every cluster the Old Testament background a Catholic treatment relies on is missing, or appears only as a
     chip:
     - the Eucharist and the Mass: Passover, manna, Melchizedek, the todah, Exodus 24's covenant blood, Malachi 1:11;
     - the cross: the Day of Atonement, Isaiah 53 in context;
     - the Church: the qahal, the Twelve and the twelve tribes;
     - succession: Moses, Joshua and the elders;
     - the Trinity: Wisdom and the Word;
     - Mary: Isaiah 7:14, Genesis 3:15 in its original sense, the queen mother;
     - Confession: Leviticus 5:5, Nathan and David, Psalm 51;
     - justification: Genesis 15:6, Habakkuk 2:4.
   - The approved vision gives the Old Testament equal weight; today it carries 18% of references.
2. **History asserted rather than shown** [Reported; several Verified].
   - Arguments appeal to the early Church without citing it:
     - Justin Martyr in `what-happens-at-mass` [Verified];
     - "reliance on Rome" in `papal-infallibility`;
     - "from the earliest days" on prayer for the dead in `coping-with-grief`.
   - Key primary witnesses are absent: the Didache in `fathers-on-the-eucharist`; Peter in Rome; 1 Clement, Victor, Sardica
     and Leo for the primacy; Hippo, Carthage and Innocent I for the canon; Augustine and Pelagius for grace;
     Constantinople 381 for the Holy Spirit.
3. **The hard evidence is missing** [Reported].
   - Charity and credibility need the difficult cases, and several pages omit them:
     - Honorius and Liberius (`papal-infallibility`);
     - Cyprian against Stephen (`peter-the-rock`);
     - Melito's shorter canon (`catholic-bible-books`);
     - the development of extra ecclesiam nulla salus (`salvation-of-non-christians`);
     - public to private penance (`why-confess-to-a-priest`).
   - This is the "do not ignore evidence that complicates an argument" standard.
4. **The reasoning stops at the conclusion on hub pages** [Reported].
   - `what-is-the-trinity` never explains person, nature or relation.
   - `who-is-god` never explains simplicity, eternity or why God is one.
   - `what-is-grace` never says why grace must come first.
   - `incarnation` names no heresy or council.
   - Substance and accidents is never explained.
   - `what-is-the-eucharist` delegates everything.
   - The detail sits in Advanced Studies, which these pages do not link.
5. **The Orthodox perspective is largely absent** [Reported].
   - It is missing on theosis, ancestral sin, Theotokos, the Eucharist (metabolē, the change of the gifts), the Holy
     Spirit and the procession, intercession of saints, and the Dormition.
   - On several of these the Orthodox agree with Catholics, which would help Protestant readers.
6. **Scripture is cited but not read** [Verified for presentation].
   - References are chips with no note.
   - Where the text does explain a passage, it rarely separates the original sense from the Christian reading. Exceptions
     are `salvation-history` and `bishops-priests-deacons`.
7. **Two dogmas and one core concept have no topic of their own** [Verified by search].
   - The **Assumption** is covered only as one paragraph of `who-is-mary` (explanation 7) and in passing elsewhere.
   - **Perpetual virginity** likewise.
   - The **four marks of the Church** have no topic; only "Catholic" has one (`what-does-catholic-mean`, the thinnest
     page reviewed).
8. **Connections are weak** [Verified].
   - `salvation-history`, the natural spine for NE4A, has **0** inbound topic links.
   - `fathers-on-the-eucharist`, `what-did-jesus-teach` and `council-of-nicaea` have 1 each.
   - `divinity-of-jesus` (13 inbound) links out to none of its Christological siblings.
   - Phase 1 counted 474 of 1,000 related links as one-way.

**Not a problem** [Preference]:
- Length. Several of the best pages are short.
- Some long pages repeat themselves: `original-sin` quotes CCC 390 twice and lists Romans 5 and Genesis 3 twice
  [Verified as reported]; `problem-of-evil` lists duplicate Scripture and *Salvifici Doloris* entries [Reported].
- Word count is not used as a quality measure here.

---

## 3. The twelve priority topics

**Verdict scale:**
- **model:** keep as the house example;
- **sound:** minor gaps;
- **deepen:** gives the teaching without the reasons;
- **restructure:** the page's balance needs changing.

Each table lists [Reported] verdicts; the main gaps are summarised under each table.

### 3.1 God's existence

| Topic | Verdict |
|---|---|
| `what-is-truth` | **model** |
| `creation-and-evolution` | **model** |
| `does-god-exist` | sound |
| `what-is-faith` | sound |
| `faith-and-science` | sound |
| `creation` | sound |
| `who-is-god` | **deepen** |
| `divine-revelation` | **deepen** |

- **Main gaps:**
  - Only the First Way is sketched, and the reason an infinite regress fails is not given.
  - Wisdom 13 and Romans 1 are not read in context.
  - No Fathers: Augustine, Athanasius, Theophilus.
  - `who-is-god` gives no reasons for oneness, simplicity or eternity, and leaves out Isaiah 40–45 and the Shema in
    context.
  - Galileo is mentioned but not told.
  - Genesis 1 is not read in its ancient Near Eastern setting.
  - None of the 35 related lessons (the Five Ways, the cumulative case, the act of faith) is linked.

### 3.2 The Holy Trinity

| Topic | Verdict |
|---|---|
| `council-of-nicaea` | **model** |
| `trinity-in-scripture` | sound |
| `what-is-the-trinity` | **deepen** (the hub) |
| `who-is-the-holy-spirit` | **deepen** |

- **Main gaps:**
  - The Old Testament is absent beyond Deuteronomy 6:4: Proverbs 8, Wisdom 7, Sirach 24, Psalm 33:6 and Isaiah 63 are
    missing. Genesis 1:26 and 18 need marking as the Fathers' later reading.
  - 1 Corinthians 8:6, the Shema reworked around Christ, is missing.
  - The hub never explains person, nature or relation, or why "God is love" implies an eternal Other.
  - Constantinople 381, Basil and the procession are missing from the Holy Spirit topic.
  - Arius is not stated in his own words.

### 3.3 Jesus Christ

| Topic | Verdict |
|---|---|
| `divinity-of-jesus` | **model** (needs out-links) |
| `what-did-jesus-teach` | **model** |
| `who-is-jesus` | sound |
| `did-jesus-exist` | sound |
| `was-jesus-crucified` | sound |
| `resurrection` | sound |
| `incarnation` | **deepen** |
| `why-did-jesus-die` | **deepen** |

- **Main gaps:**
  - The Old Testament sacrificial background of the cross is missing: Passover, Exodus 24:8, Leviticus 16, Isaiah 53 in
    context, Psalm 22.
  - There is no atonement theology: Anselm, Aquinas, or a fair statement of penal substitution. No debate section either.
  - `incarnation` names no heresies or councils (Ephesus, Chalcedon).
  - Messianic background is missing: 2 Samuel 7, Psalm 2, Daniel 7.
  - The resurrection answers only the hallucination alternative.
  - The main Josephus passage about Jesus (*Antiquities* 18.63–64) is not discussed [Verified: only 20.200 is cited].
  - Cross-links within the cluster are poor.

### 3.4 Salvation, grace, faith and works

| Topic | Verdict |
|---|---|
| `faith-and-works` | **model** (one factual update) |
| `how-are-we-saved` | sound |
| `original-sin` | sound (de-duplicate) |
| `salvation-of-non-christians` | sound (history gap significant) |
| `what-is-grace` | **deepen** |
| `what-is-sin` | **deepen** |

- **Main gaps:**
  - The Old Testament sources Paul himself uses are absent: Genesis 15:6, Habakkuk 2:4, Psalm 32.
  - Augustine, Pelagius and Orange 529 are missing.
  - The history of "outside the Church no salvation" is untold: Cyprian, Florence, Pius IX, the 1949 letter.
  - There is no Orthodox perspective: theosis, ancestral sin.
  - `what-is-grace` quotes Augustine without naming him.

### 3.5 The Eucharist and Real Presence

| Topic | Verdict |
|---|---|
| `real-presence` | sound (one wording fix) |
| `fathers-on-the-eucharist` | sound |
| `eucharistic-adoration` | sound |
| `who-can-receive-communion` | sound |
| `what-is-the-eucharist` | **deepen** (the hub) |

- **Main gaps:**
  - Melchizedek, the todah, the bread of the Presence and Malachi 1:11 are not in the cluster's own text.
  - Substance and accidents is never explained.
  - The Didache and Ambrose are missing from the Fathers page, and the "figurative" texts critics cite are not engaged.
  - There is no Orthodox Eucharistic theology.
  - The hub does not link to the Fathers page.

### 3.6 The Church and apostolic succession

| Topic | Verdict |
|---|---|
| `bishops-priests-deacons` | **model** |
| `did-jesus-found-a-church` | sound |
| `apostolic-succession` | sound |
| `what-is-the-magisterium` | **deepen** |
| `what-does-catholic-mean` | **deepen** |
| `what-is-the-church` | **restructure** |

- **`what-is-the-church`:** 546 of its 801 explanation words are about the abuse crisis [Verified]. That material is
  careful and should be kept. It crowds out the theology: the images of the Church, the four marks, the qahal and the
  Twelve.
- **Other gaps:**
  - The Old Testament roots of the Church and of succession are missing: Deuteronomy 4:10 (qahal), the Twelve,
    Numbers 11 and 27.
  - The scholarly questions on Matthew 16:18 and on the rule of a single bishop are not acknowledged.
  - The Magisterium is not grounded in history: Acts 15, Irenaeus, Vincent of Lérins.

### 3.7 The Papacy

| Topic | Verdict |
|---|---|
| `peter-the-rock` | sound (needs a history section) |
| `papal-infallibility` | sound |
| `what-is-the-pope` | sound (it is an entry point) |

- **Main gaps:**
  - The evidence for **Peter in Rome** is missing: 1 Peter 5:13, 1 Clement 5, Ignatius, Irenaeus, Gaius, the
    excavations.
  - The first-millennium exercise of the primacy is missing: 1 Clement, Victor, Sardica, Leo.
  - The **difficult cases** are missing: Honorius, Liberius, Cyprian against Stephen, Galatians 2:11, Chalcedon canon
    28.
  - So is the path from primacy to 1870, including Gasser's explanation of the definition's limits.

### 3.8 Scripture and Sacred Tradition

| Topic | Verdict |
|---|---|
| `catholic-bible-books` | sound (a model of honesty) |
| `salvation-history` | sound (orphaned) |
| `what-is-sacred-tradition` | sound |
| `sola-scriptura` | sound |
| `inspiration-of-scripture` | sound |
| `how-to-read-the-bible` | sound |
| `what-is-the-bible` | **deepen** |
| `divine-revelation` | **deepen** |

- **Main gaps:**
  - There is no history of how the Bible came to be, which is deliberately NE4C's subject. Do not build it here.
  - Development of doctrine is missing everywhere: Dei Verbum 8, Vincent, Newman.
  - Modern teaching on interpretation is absent: *Divino Afflante Spiritu*, the Pontifical Biblical Commission (1993).
  - Protestant "sola vs solo" and perspicuity are not stated as Protestants state them.
  - The Old Testament types are missing from `salvation-history`.

### 3.9 The Blessed Virgin Mary

| Topic | Verdict |
|---|---|
| `immaculate-conception` | **model** (the best treatment of development in the app) |
| `why-honor-mary` | sound |
| `mother-of-god` | sound |
| `praying-to-saints` | sound |
| `who-is-mary` | **restructure** (it carries two dogmas) |

- **Main gaps:**
  - **No Assumption topic and no perpetual virginity topic,** so no debate section and no Orthodox Dormition view.
  - The Old Testament foundations are scattered: Isaiah 7:14 (Hebrew *ʿalmah* against Greek *parthenos*) appears
    nowhere; Genesis 3:15 lacks its original sense; the Ark and the queen mother are split across pages.
  - Historical evidence is missing: the Collyridians, Nicaea II, *Sub tuum*, the catacomb graffiti, the steps toward
    1854.

### 3.10 Confession

| Topic | Verdict |
|---|---|
| `how-to-go-to-confession` | **model** |
| `returning-after-mortal-sin` | **model** |
| `confession` | sound |
| `why-confess-to-a-priest` | sound |
| `mortal-and-venial-sin` | sound |

- **Main gaps:**
  - No Old Testament background: Leviticus 5:5, Numbers 5:6–7, 2 Samuel 12 with Psalm 51, Leviticus 16.
  - Trent Session 14 is never used.
  - Development from public to private penance is passed over in one sentence.
  - The "why" of the sacrament is handed off from `confession` to other pages.
- **Pastoral caution:** deepen only with pastoral review. Never add catalogues of grave matter. Frame any history of
  public penance as a past discipline. Leave the two model pages alone.

### 3.11 The Holy Sacrifice of the Mass

| Topic | Verdict |
|---|---|
| `mass-as-sacrifice` | sound (near model) |
| `mass-consecration` | sound |
| `mass-eucharistic-prayer` | sound |
| `what-happens-at-mass` | **deepen** (lightly) |
| `mass-in-scripture` | **deepen** |
| `why-go-to-mass-on-sunday` | **deepen** |

- **Main gaps:**
  - The sacrificial typology is never developed in one place: Passover, todah, Melchizedek and Psalm 110, Exodus 24:8,
    Malachi 1:11.
  - The second-century witnesses are thin or uncited.
  - `what-happens-at-mass` never uses the word "sacrifice" [Verified].
  - Sunday is not explained through the Sabbath and the "eighth day".
  - The Synoptic account of the Supper as a Passover meal is presented without noting John's different chronology.
  - The Mass pages do not link to `mass-as-sacrifice`.

### 3.12 Suffering and evil

| Topic | Verdict |
|---|---|
| `unanswered-prayer` | **model** |
| `coping-with-grief` | **model** |
| `problem-of-evil` | sound |
| `why-did-jesus-die` | **deepen** (see 3.3) |

- **Main gaps:**
  - **Evil as privation** (Augustine, Aquinas), the central Catholic philosophical answer, is never stated.
  - The lament tradition is thin: Psalm 88, Lamentations.
  - Isaiah 53's original sense is not separated from the Christian reading.
  - *Salvifici Doloris* is underused. It needs careful pastoral framing, so that suffering readers never hear that their
    pain is deserved or required.

---

## 4. Examples of excellent explanations (keep as models) [Verified quotations]

| Topic | Quotation | Why it is a model |
|---|---|---|
| `council-of-nicaea` | "It did not invent belief in Christ's divinity, and it did not decide which books belong in the Bible." | It corrects two popular myths from the council's own record |
| `real-presence` | The technical term came later, with Lateran IV (1215) and Trent | It distinguishes the belief from its later terminology |
| `faith-and-works` | "Trent rejects 'faith alone' in this sense, not every use of the phrase." | It explains the doctrine instead of trading slogans, with Trent and the Joint Declaration cited by paragraph |
| `salvation-history` | "Readings like that are interpretations, not statements of the original text." | It separates typology from the original sense |
| `mass-as-sacrifice` | "Christ is not crucified again, does not suffer again, and does not die again at Mass." | It answers the main objection precisely |
| `problem-of-evil` | "Christians do not claim to see the reason for each evil." | Honest about mystery; it states the skeptic's argument fairly |
| `what-is-truth` | "Disagreement shows that a question is hard, not that it has no answer." | It reasons rather than asserts |
| `bishops-priests-deacons` | "Christians have long seen a figure" (Melchizedek) | Typology is labelled as typology |

Other models:
- `immaculate-conception` traces Bernard, Bonaventure, Aquinas and Scotus honestly.
- `catholic-bible-books` tells "The early doubts, honestly".
- `did-jesus-exist` marks its historical paragraph as "historical evidence, not Church teaching".

## 5. Explanations that need improvement, and why [Reported, with the Verified items marked]

| Topic | Problem | Why it matters |
|---|---|---|
| `what-is-the-trinity` | States "one nature, three persons" without saying what a person or relation is | The first question every reader asks ("isn't that a contradiction?") goes unanswered on the hub page |
| `what-is-the-church` | The abuse crisis takes 68% of the explanation [Verified] | Honest and needed, but the reader never learns what the Church *is* |
| `who-is-mary` | Two dogmas (perpetual virginity, the Assumption) carried in one overview | No debate section, no Orthodox view, no typology |
| `why-did-jesus-die` | No Old Testament sacrificial background, no atonement theology, no debate | Readers cannot see *why* a death saves, or how the Catholic view differs from penal substitution |
| `papal-infallibility` | Answers "invented in 1870" with an uncited appeal to "reliance on Rome"; omits Honorius | It ignores the evidence most often raised against it |
| `what-happens-at-mass` | Never says "sacrifice"; appeals to Justin without a citation [Verified] | The newcomer's main page on the Mass omits its central meaning |
| `what-is-grace`, `what-is-sin` | Catechism definitions without reasons; Scripture as chips | Correct, but not understood |

## 6. Existing material to reuse [Verified that it exists]

- **216 Advanced Studies lessons.** Their `related` lists already name the topics they deepen (§1), so the "go deeper"
  link can be derived with no new content. Examples:
  - `god-trinity-christ/processions-relations-persons` (Trinity);
  - `being-nature-and-god/substance-and-accidents` (Eucharist);
  - `creation-grace-salvation/theories-of-the-atonement` (why Jesus died);
  - `church-mary-saints/peter-and-the-early-church` (papacy);
  - `church-mary-saints/immaculate-conception-and-assumption` (Mary);
  - `being-nature-and-god/the-problem-of-evil` (suffering).
- **Sibling topics that already hold missing pieces** and only need links: `divinity-of-jesus` (the best Old-to-New
  Testament Christology), `salvation-history`, `fathers-on-the-eucharist`, `council-of-nicaea`, `real-presence` (the
  Passover and manna), `bishops-priests-deacons` (Melchizedek).
- **Registered primary sources already in `content/resources.ts`:** the Didache, Ignatius, Justin, Irenaeus, Cyprian,
  Athanasius, Theophilus, Tertullian and Augustine texts (New Advent and CCEL); the Trent and Vatican documents; and the
  Joint Declaration.
- **Preferred recordings already on these pages:** Bishop Barron, Fr Mike Schmitz and Aquinas 101 cover most of clusters
  1, 3, 4 and 5.
- **Priority topics with no preferred-source recording, for NE5:** `peter-the-rock`, `papal-infallibility`,
  `apostolic-succession`, `mother-of-god`, `catholic-bible-books`, `sola-scriptura`, `council-of-nicaea`,
  `divinity-of-jesus`, `was-jesus-crucified`, `mass-in-scripture`, `what-happens-at-mass`, `mass-eucharistic-prayer`.
  `problem-of-evil` and `returning-after-mortal-sin` have **no recordings at all** [Verified]. NE5 handles sourcing.

## 7. Missing evidence and verification requirements

### 7.1 Factual items found by this audit
These are not fixed: the audit changes nothing.

**Checked against the text [Verified]:**
1. **Tacitus, *Annals* 15.44.** Quoted in two different translations ("suffered the extreme penalty…" in
   `was-jesus-crucified`; "had undergone the death penalty…" in `did-jesus-exist`), both credited to the same source. At
   most one matches it.
2. **`inspiration-of-scripture`** promises "a separate topic on inerrancy" that does not exist.
3. **`real-presence`** explanation 2: "The Council of Trent named this change transubstantiation". The page's own
   explanation 8 dates the term to Lateran IV (1215).
4. **`faith-and-works`:** "other Protestant churches are not parties to it" (the Joint Declaration). **[To verify]:** the
   World Methodist Council (2006), the Anglican Communion (2016) and the World Communion of Reformed Churches (2017) have
   since associated themselves with it, to the best of Claude's knowledge. If confirmed, the sentence is outdated.
5. **`mass-eucharistic-prayer`:** "center and summit". **[To verify]:** the U.S. GIRM 78 is believed to read "center and
   high point".
6. **`what-is-the-magisterium`:** "Bishops, with priests as co-workers, are 'authentic teachers' (CCC 888)". The
   Catechism applies the phrase to bishops.
7. **`what-happens-at-mass`:** Justin Martyr is described without a citation (*First Apology* 65–67).
8. **`praying-to-saints`:** 2 Maccabees 15:12–16 is given as a description of Jeremiah praying, without noting that it is
   Judas's dream or vision.
9. **`unanswered-prayer`:** Gethsemane is called a prayer that "did not" pass, without the nuance of Hebrews 5:7 and CCC
   2741. Pastoral review is needed before any change.
10. **`what-is-grace`:** a sentence of Augustine's, quoted in CCC 2001, appears without his name.

**Reported by a review pass, not yet checked [To verify]:**
- Socrates, *Ecclesiastical History* 1.8: the bishop count in `council-of-nicaea` ("five refused… two later accepted").
- *Communion and Stewardship* 70: the paragraph cited in `faith-and-science`.
- The Marian titles "Mediatrix" and "Co-redemptrix" in `why-honor-mary`. Check against the Dicastery for the Doctrine of
  the Faith's doctrinal note on Marian titles, reported as *Mater Populi Fidelis* (2025).
- The unhedged Septuagint claim in a `catholic-bible-books` response.
- "The earliest Christian creed" (`why-did-jesus-die`).
- John 8:58 stated as fact, and "a new teaching" (`divinity-of-jesus`).
- The "one name" grammatical argument (`trinity-in-scripture`).
- "The threefold ministry was recognized in the early second century" (`apostolic-succession`).
- *Amoris Laetitia* ch. 8 (`who-can-receive-communion`).
- The authority label of the Jewish-covenant response (`salvation-of-non-christians`).
- The Passover dating of the Supper and Hebrews 13:10 (`mass-in-scripture`).
- An apologetic inference presented as explanation, and the reading of James 5:16 (`why-confess-to-a-priest`).
- Psalm numbering and Ignatius's dating (`fathers-on-the-eucharist`).
- The *Presbyterorum Ordinis* 5 compression (`what-is-the-eucharist`).
- Duplicate entries (`problem-of-evil`, `original-sin`).

### 7.2 Candidate sources
- The four review passes named about 300 candidate primary sources: Scripture passages, Fathers by work and chapter,
  councils and canons, magisterial documents, Catechism paragraphs.
- **Every one is unverified.** They are a research starting list, recorded in the passes' reports in the session
  scratchpad. They are summarised per batch in §9 rather than copied here, so that no unverified citation enters the
  repository's documentation as if it were established.

### 7.3 Verification requirements for NE3
Unchanged project rules, applied per batch:
- **Fetch and read every new citation at its source.** Scripture at bible.usccb.org. The Catechism and magisterial
  documents at vatican.va. The Fathers on New Advent or CCEL (public-domain translations). Councils from published
  editions available online.
- **Never invent a URL or a quotation.** Quotations are short and machine-matched against the fetched text.
- **Mark every new or changed paragraph** with the distinction it makes (§8.3).
- **Re-verify the topic's class:** a rewritten topic leaves Batch 8 class C and is re-verified.
- **Record each batch** in `docs/content-log.md` and a `docs/evidence/ne3-batch-N.md`. Add review-register items through
  `docs/review-packages.md`: doctrinal, historical, and pastoral where relevant.
- **Nothing is called reviewed.** 36 of the 66 priority topics already carry "qualified review" flags or register items
  (for example 1.1, 1.3, 2.1, 2.3, 2.4, 2.5, 5.3, 6.1). Those items stay open, and a rewrite adds to them; it never
  closes them.

---

## 8. Proposed content-quality standard: "Understanding the Why" [Recommendation]

### 8.1 Principles
- **Beginner first.** The summary stays the short, clear answer a newcomer reads first; the depth goes beneath it.
- **A toolkit, not a template.** These labelled sections are available; a topic uses only the ones it needs, in the
  order that suits it. The house style already exists in 186 topics, and this standardises the labels.

| Label | Purpose | Use when |
|---|---|---|
| **What the Church teaches** | The teaching, with its authority level (dogma, doctrine, common teaching, opinion) | Every essential doctrinal topic |
| **Why** | The Church's reasons: theological and, where relevant, philosophical | Every essential doctrinal topic |
| **In Scripture** | Key passages **read in context**: what the text says, then how the Church reads it | Always, where Scripture bears on it |
| **In the Old Testament** | Foundations and figures, **original sense first**, then the New Testament or Christian reading, labelled | Wherever a real Old Testament foundation exists (most priority topics) |
| **In the early Church** | Primary witnesses, cited by work and chapter, with honest dating | Whenever an argument appeals to history |
| **How the teaching developed** | What was explicit early, what was defined later, and why that is development, not invention | Defined doctrines: the Trinity, Christ, the Eucharist, Mary, the papacy, the canon |
| **Other Christians** / **Common questions** | Each view as its holders state it, from their own sources; the Catholic response with its authority label | Where Christians differ. Include the Orthodox where relevant |
| **For your life** | Spiritual and practical significance | Most topics |
| **Go deeper** | Links to the Advanced Studies lessons and the future NE4 pathways | Automatic, where lessons exist |

### 8.2 Rules for essential doctrinal topics
These are the 66 topics in the twelve clusters, plus later batches.
1. The summary answers the question in plain words. It is not lengthened.
2. "What the Church teaches" and "Why" are present.
3. Where a real Old Testament foundation exists, it is present and labelled as such. Across a cluster, the Old and New
   Testaments both carry the argument.
4. Every appeal to history cites a primary source, or is marked as a scholarly summary.
5. A defined doctrine says how it developed.
6. Known counter-evidence is acknowledged and answered.
7. Other traditions are stated in their own words.
8. Paragraphs are marked when they are interpretation, typology, historical argument, opinion or uncertainty (§8.3).
9. The topic links to its siblings in both directions, and to its lessons.

### 8.3 Distinction markers
These follow the existing house style; no new component is needed.
- **Historical evidence:** "(This paragraph summarizes historical evidence, not Church teaching.)", as in
  `did-jesus-exist`.
- **Typology:** "Christians have long seen in … a figure of …", or "The Fathers read … as …", always after the original
  sense.
- **Interpretation:** "Catholics read this passage as …"; "This is the Church's reading (CCC …)".
- **Opinion and debate:** the authority label "theological opinion"; "Theologians differ on …".
- **Uncertainty:** "Scholars debate …", with both sides in one sentence each.
- **Traditional attribution:** "Tradition attributes … to …; many scholars date it …".

### 8.4 Pastoral rule
- **Applies to:** Confession, sin, grief, suffering, salvation, and any page with a crisis or scrupulosity concern.
- Deepening goes into theology and hope, never into lists of grave matter or warnings.
- Any change to these pages enters a pastoral (and where relevant safeguarding) review item.
- The model pages (`how-to-go-to-confession`, `returning-after-mortal-sin`, `unanswered-prayer`, `coping-with-grief`) are
  left as they are unless review asks otherwise.

### 8.5 What the standard does **not** do
- It does not add a new page type or route.
- It does not duplicate NE4 timelines.
- It does not rewrite topics that are already models.
- It does not change any review status.

---

## 9. Batch-based implementation plan [Recommendation]

**Batch size:** 4–7 topics, so that each batch can be source-verified completely and reviewed by the owner.

**Every batch follows the same steps:**
1. A short plan.
2. Source fetching and verification.
3. Drafting to the standard.
4. An independent verification pass that matches every quotation against its source.
5. `npm run check`.
6. An evidence file.
7. Review-register items.
8. A stop for the owner's review.

| Batch | Scope | Topics | Notes |
|---|---|---|---|
| **0: structure, no new teaching** | (a) "Go deeper" links on topic pages, derived from the lessons' existing `related` lists. (b) Two-way related links inside the twelve clusters. (c) Corrections of the §7.1 items, after verification. (d) Remove the duplicate Scripture and document entries. (e) Stable anchors for labelled paragraphs, so NE4 can link into a topic later | All priority topics | The largest gain for the least risk. Needs owner decisions D1–D3 |
| **1: God and the Trinity** | Oneness and attributes; person, nature and relation; Old Testament Wisdom and Word; Constantinople 381 | `who-is-god`, `what-is-the-trinity`, `who-is-the-holy-spirit`, `divine-revelation`, plus Old Testament additions to `trinity-in-scripture` | Phase 1 priority list items 1–3 |
| **2: Jesus Christ** | Atonement (with a debate section), the Old Testament background of the cross, the councils, the messianic background, the resurrection alternatives | `why-did-jesus-die`, `incarnation`, `who-is-jesus`, `resurrection`, `did-jesus-exist` | |
| **3: the Eucharist and the Mass** | One clear account of the sacrificial and Passover typology (original sense first); the Didache, Justin and Ambrose; substance and accidents; the Orthodox view | `what-is-the-eucharist`, `mass-in-scripture`, `real-presence`, `fathers-on-the-eucharist`, `what-happens-at-mass`, `why-go-to-mass-on-sunday` | May split into 3a and 3b |
| **4: the Church and the papacy** | Restructure `what-is-the-church` (D5); the four marks; the Old Testament qahal and the Twelve; Peter in Rome; the first-millennium primacy; the difficult cases; development to 1870 | `what-is-the-church`, `what-does-catholic-mean`, `what-is-the-magisterium`, `apostolic-succession`, `peter-the-rock`, `papal-infallibility` | Historical review is heavy |
| **5: Scripture and Tradition** | Development of doctrine; modern teaching on interpretation; the Protestant "sola" position as Protestants state it; Old Testament types in `salvation-history` | `what-is-sacred-tradition`, `sola-scriptura`, `what-is-the-bible`, `inspiration-of-scripture`, `how-to-read-the-bible`, `salvation-history` | Canon history is left to NE4C, with a link |
| **6: salvation and grace** | Old Testament sources of justification; Augustine, Pelagius and Orange; the history of *extra ecclesiam*; the Orthodox perspective; the Joint Declaration update | `what-is-grace`, `what-is-sin`, `original-sin`, `how-are-we-saved`, `salvation-of-non-christians`, `faith-and-works` | Several register items (2.1, 2.5) |
| **7: Mary** | D4 (Assumption and perpetual virginity); the Old Testament foundations on one page; the Orthodox perspective; the historical witnesses | `who-is-mary`, `mother-of-god`, `why-honor-mary`, `praying-to-saints` (+ any approved new topics) | Register item 2.4 |
| **8: Confession** | The Old Testament background, Trent Session 14, and a short, carefully framed history of penance | `confession`, `why-confess-to-a-priest`, `mortal-and-venial-sin` | **Pastoral review first.** The model pages are untouched |
| **9: suffering and evil** | Evil as privation; lament; Isaiah 53 in context; *Salvifici Doloris*, with pastoral framing | `problem-of-evil` (+ any remaining from batch 2) | **Pastoral review** |

**After the priority batches:** the Phase 1 priority list items not covered (the major feasts, `seven-sacraments`,
`are-catholics-christians`), then the remaining categories, by the same standard.

**Checks to add, reported rather than enforced:**
- Essential topics carry "What the Church teaches" and "Why" labels.
- Old Testament references per cluster.
- Every historical appeal has a citation (heuristic).
- Related links are two-way inside a cluster.
- Every topic with related lessons shows them.

## 10. Integration with the future NE4 experiences [Recommendation]

**Principle:** NE3 topics remain **the single home of each doctrine's explanation.** NE4 experiences are journeys that
link into topics (their labelled sections, via the Batch 0 anchors); they never hold parallel copies. NE3 builds no
timelines.

| NE4 experience | Existing seeds | What NE3 should prepare |
|---|---|---|
| **4A: Salvation History** | `salvation-history` (0 inbound links), `divine-revelation` (the covenants), `creation`, `original-sin` | "In the Old Testament" sections across clusters, which become the stops on the journey; link `salvation-history` from the clusters |
| **4B: The Story of Sacred Scripture** | `what-is-the-bible`, the Liturgical Bible Study, `sacred-scripture/*` lessons | Scripture read in context on topics, so book introductions can point to them |
| **4C: How We Got the Bible** | `catholic-bible-books`, `inspiration-of-scripture`, `sola-scriptura`, `sacred-scripture/the-canon` | Keep canon history out of NE3 except where an argument needs a sentence; link forward |
| **4D: The History of Christ's Church** | `church-history-overview`, `early-church`, `council-of-nicaea`, `great-schism`, `protestant-reformation`, `who-are-the-church-fathers`, the saint profiles | "In the early Church" citations become anchor points for the timeline |
| **4E: Catholic Beliefs Through History** | `fathers-on-the-eucharist`, `trinity-in-scripture` (its explanation 7 is a ready timeline seed), `immaculate-conception` (the development model), `real-presence` (explanation 8) | The "How the teaching developed" sections are the core of each pathway. Batches 1–7 match the vision's six priority pathways |

## 11. Decisions for the owner

**Decided by the owner on 2026-12-12:** all seven approved. D1 the reasoning shown by default; D2 optional Scripture
notes, not mass-generated; D3 Go deeper links; D4 four new topics in their batches (the Assumption, the Perpetual
Virginity, the Four Marks, Inspiration and Inerrancy), not Batch 0; D5 the abuse-crisis material to its own prominently
linked topic after safeguarding and pastoral review, not Batch 0; D6 Eastern Orthodox, Oriental Orthodox and Protestant
positions distinguished; D7 the flexible standard. Details in `docs/ne3-standard.md` §1. The options as proposed:

- **D1: Visibility of the "why".** Today all depth is behind a closed "Learn more".
  - Options: keep it as is; or show "What the Church teaches" and "Why" open, with the rest under "Learn more".
  - The second is a small presentation change on topic pages; Today and the other pages are unaffected.
- **D2: Scripture notes.** Add an optional one-line `note` to a Scripture reference, so that a chip can say why the
  passage matters. It is a schema addition, first proposed in Phase 1.
- **D3: "Go deeper" links to Advanced Studies on topic pages,** derived automatically. No new content.
- **D4: New topics.**
  - **The Assumption** and **perpetual virginity**: own topics with debate sections, or deeper sections within
    `who-is-mary`?
  - **The four marks of the Church**: one topic, or folded into a restructured `what-is-the-church`?
  - **Inerrancy**: write the promised topic, or remove the dangling reference?
- **D5: `what-is-the-church`.** Move the abuse-crisis material, unchanged, into its own linked topic, which keeps it
  prominent, so the Church page can teach what the Church is. The material is not diminished, but this needs your
  approval and safeguarding review.
- **D6: Orthodox perspectives** in debates on the Eucharist, Mary, the Holy Spirit and grace, using the existing
  `eastern-orthodoxy` tradition.
- **D7:** Approve the quality standard (§8) and Batch 0 as the first implementation step.
