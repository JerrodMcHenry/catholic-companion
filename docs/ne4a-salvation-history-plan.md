# NE4A: Salvation History: planning and architecture (2026-12-13)

**Status (updated 2026-12-13):** approved by the owner with refinements and committed (`67cbcdc`). Batch A1 (the
architecture, the overview, eras 1–2, entry points, search, bookmarks and checks) is approved and committed (`5e860ff`):
`docs/evidence/ne4a-batch-a1.md`. Batch A2 (eras 3–4, with the Foundations and OCIA links of §10) is approved and
committed (`3b16a2d`): `docs/evidence/ne4a-batch-a2.md`. Batch A3 (eras 5–6, with the regression snapshot of the A2
eras) is approved and committed (`c49bf4f`): `docs/evidence/ne4a-batch-a3.md`. Batch A4 (eras 7–8, with the regression
snapshot of the A3 eras; the covenant thread's Jeremiah stop moved to Era 8) is approved and committed (`584e015`):
`docs/evidence/ne4a-batch-a4.md`. Batch A5 (eras 9–10, with the regression snapshot of the A4 eras; the covenant
thread's last stop linked to Era 10's Last Supper) is approved and committed (`be6f58e`): `docs/evidence/ne4a-batch-a5.md`.
The owner's A5 brief brought Era 10 forward from A6. Batch A6 (eras 11–12, with the regression snapshot of the A5 eras;
all twelve eras now written, so the overview no longer lists eras in preparation and Era 12 leads back to the overview)
is approved and committed (`fb7a358`): `docs/evidence/ne4a-batch-a6.md`. The owner's A6 brief brought Era 12 forward
from A7 and redefined A7 as the NE4A presentation evaluation. The A7 assessment
(`docs/ne4a-a7-presentation-assessment.md`, committed `b0942ba`) is approved in principle, with Option A+ (one
continuous page per era). A7 Step 1 (the reading experience: numbered contents in a disclosure, a contents column on
wide screens, section positions and "Next / Contents" links, sources in a disclosure, the A6 regression snapshot) is
implemented and awaiting the owner's review: `docs/evidence/ne4a-batch-a7-step-1.md`. Steps 2–4 (the Revelation 21:3
stop, two threads, the Home link, nine back-links, source corrections, search terms) are approved in principle and not
built. NE4A is not complete. The batch table below is kept as originally
planned. Completing the content of the twelve eras is not the presentation evaluation and is not qualified review. The original status, kept as written: a planning proposal for the owner's review. **Nothing here is implemented.** No page, route, navigation,
content, check or registry entry has changed. Every claim in a future era page stays *Draft* until qualified review.
Automated checks are not qualified, human or ecclesiastical review.

**Baseline:** NE3 Batches 0–9 approved; Batch 9 committed as `f818a40`. The tree was clean and nothing staged when
planning began.

**Read for this plan:**
- `CLAUDE.md`, `docs/educational-vision.md` (§§2.1, 3, 5, 6), `docs/ne3-standard.md` (§4 "Integration with NE4") and
  `docs/ne3-depth-audit.md` (§10).
- The NE3 evidence reports (Batches 0–9) and `docs/master-curriculum.md`.
- Content: `content/learning.ts` (Foundations), `content/ocia.ts` and `content/journey.ts` (OCIA, `/start`),
  `content/studies.ts` and `content/curriculum/*` (Advanced Studies), and `content/bible-study/*` (Liturgical Bible
  Study).
- The `salvation-history` topic and all 254 topics (category lists and paragraph anchors).
- The resource registries.
- Pages and components: the Learn and Home pages, the lesson page, bookmarks (`lib/bookmarks.ts`) and search
  (`lib/search.ts`, `content/search-entries.ts`).

---

## 1. Existing coverage audit

### 1.1 What already exists

| Asset | What it gives NE4A | Gap |
|---|---|---|
| `salvation-history` topic ("What is the story of the Bible?", 12 paragraphs, `core: 2`, 13 Scripture notes) | The whole story in one page; covenants; typology sorted into explicit NT / later reading; "Not a story of replacement" | A summary, not a journey. Only 8 topics link to it (they were 0 at the NE3 audit) |
| NE3 "In the Old Testament" paragraphs | 141 labelled, anchored paragraphs whose labels touch Old Testament or covenant themes (about 100 substantive). Examples: `who-is-god#abraham`, `#moses-and-the-covenant`; `mass-in-scripture#the-passover`, `#the-manna`, `#melchizedek-and-a-priest-for-ever`; `why-did-jesus-die#the-suffering-servant-in-context`; `what-is-the-church#the-assembly-at-sinai`; `confession#david-and-nathan`; `problem-of-evil#the-prayer-of-lament`; `ascension#daniel-7-in-its-setting`; `peter-the-rock#isaiah-22-in-its-setting` | Scattered by doctrine, not by story. Nothing on the Judges, the divided kingdom, the return from exile or the Second Temple world in their own right |
| Advanced Studies, Subject 5 "Sacred Scripture" | Lessons `genesis-1-11`, `covenant-and-law`, `the-prophets`, `wisdom-and-psalms`, `typology`, `christian-and-jewish-readings`, the Gospel and Paul lessons; and in Subject 14, `church-and-jewish-people` | University-level reading lists, not a narrative |
| Foundations unit 3 "Sacred Scripture" | Lists `salvation-history` as essential reading | No onward journey |
| OCIA subject "Sacred Scripture" | Starts at `what-is-the-bible` | No link to the story of the Bible as a whole |
| Liturgical Bible Study | A study of each Sunday's readings, many from the Old Testament | Organized by the Lectionary, not by the story. **Protected; not to be changed** |
| Resource registry (2,034) | Yale RLST 145 (Christine Hayes, Hebrew Bible) lectures 1, 3, 4, 8, 10, 15, 17, 19, 20, 21; RLST 152 (New Testament); *Dei Verbum*; *Verbum Domini*; PBC 1993, 2001 and 2014; Sefaria texts (Rashi, Maimonides, Talmud, Targum); Ascension (80), Thomistic Institute (69), Barron and Word on Fire (59), St. Paul Center (6), Bergsma and Pitre, The Bible in a Year | No archaeology sources. No free Catholic overview of the whole biblical story is yet verified for this purpose |

### 1.2 What is missing

- **Topic pages on Old Testament figures and institutions.** There is no page for Abraham, Moses, David, the Exodus,
  Passover, the Temple, the prophets, the exile or the Maccabees. That material exists only as paragraphs inside
  doctrinal topics. The gap is real, and NE4A should fill it in the journey itself, not with dozens of new topics (§10).
- **Narrative gaps.** Joshua and Judges, the divided kingdom, the return (Ezra and Nehemiah) and the Second Temple world
  have almost no coverage anywhere.
- **Historical and archaeological evidence.** It is almost absent. NE3 deliberately built no timelines (standard §4).

### 1.3 Observations made in passing (not acted on)

- `/learn` hardcodes "All 41 objections"; the real count is 47. Home computes the count correctly.
  - Pre-existing. It needs a one-line fix, which I left alone because this checkpoint changes nothing.
  - Proposed for A1 or for any earlier change the owner prefers.
- The PBC document *The Jewish People and their Sacred Scriptures in the Christian Bible* (2001) is registered twice:
  `st-pbc-jewish-people` and `pbc-jewish-people-2001`. Proposed fix: reuse one id in NE4A and merge the two later.

---

## 2. Evaluation of the proposed structure

The owner's twelve-stage outline is sound and matches the Catechism's own outline of salvation history:
- CCC 54–55: our first parents.
- CCC 56–58: the covenant with Noah.
- CCC 59–61: Abraham.
- CCC 62: Israel, the Exodus and Sinai.
- CCC 64: the prophets.
- CCC 65–67: Christ.

I recommend four refinements. Each is a decision for the owner (§17, D1).

1. **Join stages 1 and 2 as one era, "In the Beginning (Genesis 1–11)".**
   - Genesis 1–11 is one literary unit, the primeval history. It is written in a different mode from the stories of
     the patriarchs.
   - The Church reads it with care for its genre: CCC 390 says Genesis 3 "uses figurative language, but affirms a
     primeval event". Noah and Babel belong with Creation and the Fall in that reading.
   - A separate "Noah" era would suggest a datable period, which §6 of the brief rules out.
   - Noah keeps his own section and anchor (`#noah`) and is still marked as the first explicit covenant (Genesis 9).
2. **Split "Moses and the Exodus" in two: "Passover and the Exodus", then "Sinai: Covenant, Law and Worship".**
   - The second era carries the Law, the Tabernacle, the priesthood and sacrifice, and the wilderness, the substance
     of Exodus 19 to Deuteronomy.
   - This is where a subdivision genuinely helps. Worship, sacrifice and priesthood are the Old Testament institutions
     most needed to understand the Mass, the priesthood and the Cross.
   - Those connections are already written in NE3; they need a home in the story.
3. **Rename stage 9 to "The Second Temple World" and give it an explicit span (c. 515 BC – AD 70).**
   - Avoid "between the Testaments". In the Catholic canon, books such as Maccabees, Sirach and Wisdom were written in
     this period, so it is not a gap between Scripture.
   - This era is also "the world of Jesus".
4. **Make stage 12 "The Fulfillment: the Church's Hope and the New Creation".** It ends with Revelation and the last
   things, and with the liturgy as the story still being lived. It must not become a doctrinal timeline (that is NE4E)
   or Church history (NE4D).

**Result: still twelve eras** (§3), plus an overview page.

**Literature that does not fit a timeline.** Wisdom, poetry, prayer and prophecy are not forced into one date. Each era
has a **"Reading along the way"** section that places a book where its setting or reception belongs, and says plainly
when its composition is later or uncertain:
- the Psalms with David, noting that the Psalter grew over centuries;
- Job as undated;
- Tobit, Judith, Esther and Daniel: set in exile or the diaspora; their composition dates are discussed, not assumed;
- Lamentations with the exile;
- Sirach, Wisdom and the Maccabees with the Second Temple world.

**Threads across eras** (covenant first; also worship and sacrifice, kingship and messiah, prophecy, wisdom and prayer,
exile and hope) are shown as lists on the overview page that point into era sections. They are not separate pages.

**Similarity to the Great Adventure.** A twelve-period outline also resembles popular period-based Bible reading plans,
notably Ascension's *Great Adventure* Bible Timeline. I could not open the publisher's pages to verify that scheme's
period names, so this plan makes no claim about them. NE4A will use its own structure and wording and will not
reproduce a commercial chart, its colour coding or its period names (D11).

---

## 3. Proposed curriculum: the twelve eras

| # | Era (working title) | Span shown | Main books (setting, not a book directory) | Principal sections (anchors) |
|---|---|---|---|---|
| — | **Overview: Salvation History, the Story of the Bible** | — | — | How to read this story; the twelve eras; covenant and the other threads; how the Testaments fit together; where to go next |
| 1 | In the Beginning | No date: "the beginning" | Genesis 1–11 | `#creation`, `#humanity-in-gods-image`, `#the-fall`, `#cain-and-abel`, `#noah`, `#babel`, `#reading-genesis-1-11` |
| 2 | Abraham and the Patriarchs | No secure dates; how scholars approach the question | Genesis 12–50 | `#the-call-of-abraham`, `#covenant-with-abraham`, `#isaac` (Genesis 22 with care), `#jacob-becomes-israel`, `#joseph`, `#what-history-can-say` |
| 3 | Passover and the Exodus | Dates disputed: two main scholarly proposals; neither is required by faith | Exodus 1–18 | `#slavery-in-egypt`, `#moses-and-the-burning-bush`, `#the-name-of-god`, `#the-plagues`, `#passover`, `#crossing-the-sea`, `#the-exodus-and-history` |
| 4 | Sinai: Covenant, Law and Worship | — | Exodus 19–40, Leviticus, Numbers, Deuteronomy | `#the-covenant-at-sinai`, `#the-ten-words`, `#the-law-as-gift`, `#tabernacle-and-presence`, `#priesthood-and-sacrifice`, `#the-day-of-atonement`, `#the-wilderness`, `#deuteronomy-and-the-shema` |
| 5 | The Promised Land and the Judges | c. 1200–1000 BC (approximate) | Joshua, Judges, Ruth | `#the-land`, `#joshua-and-the-conquest-narratives` (difficult texts), `#the-judges`, `#ruth`, `#early-israel-and-archaeology` |
| 6 | David and the Kingdom | c. 1000–930 BC (approximate) | 1–2 Samuel, 1 Kings 1–11, 1 Chronicles; reading along: Psalms, Proverbs, Song of Songs | `#samuel-and-saul`, `#david`, `#the-covenant-with-david`, `#jerusalem-and-the-temple`, `#solomon`, `#the-queen-mother`, `#psalms-and-wisdom` |
| 7 | The Divided Kingdom and the Prophets | c. 930–587 BC | 1 Kings 12 – 2 Kings 25; Amos, Hosea, Isaiah 1–39, Micah, Jeremiah and others | `#two-kingdoms`, `#elijah-and-elisha`, `#what-a-prophet-is`, `#justice-and-the-poor`, `#the-fall-of-samaria`, `#hezekiah-and-isaiah`, `#josiahs-reform`, `#the-fall-of-jerusalem` |
| 8 | Exile and Return | 587 – c. 400 BC | Lamentations, Ezekiel, Isaiah 40–55, Ezra, Nehemiah, Haggai, Zechariah; reading along: Tobit, Esther, Judith, Daniel, Job | `#by-the-rivers-of-babylon`, `#ezekiel-and-the-glory`, `#comfort-my-people`, `#the-servant-songs`, `#cyrus-and-the-return`, `#rebuilding-the-temple`, `#ezra-and-the-law`, `#stories-of-the-diaspora` |
| 9 | The Second Temple World | c. 515 BC – AD 70 | 1–2 Maccabees, Sirach, Wisdom, Baruch, Daniel; the Septuagint (context only, NE4C for the canon) | `#persia-greece-rome`, `#the-maccabees-and-hanukkah`, `#synagogue-temple-and-diaspora`, `#pharisees-sadducees-essenes`, `#the-dead-sea-scrolls`, `#hopes-for-a-messiah` (plural and varied), `#resurrection-hope`, `#herod-and-rome` |
| 10 | Jesus Christ and the New Covenant | c. 6/4 BC – c. AD 30/33 | The four Gospels | `#the-word-made-flesh`, `#the-kingdom-of-god`, `#signs-and-teaching`, `#the-twelve`, `#the-last-supper`, `#the-cross`, `#the-resurrection` |
| 11 | Pentecost and the Apostolic Church | c. AD 30 – c. 100 | Acts, the Letters, Hebrews | `#pentecost`, `#the-first-community`, `#the-gentiles-and-the-council-of-jerusalem`, `#paul`, `#the-fall-of-the-temple`, `#the-apostolic-writings`, `#where-church-history-begins` (hand-off to NE4D) |
| 12 | The Fulfillment: the Church's Hope and the New Creation | — | Revelation; 1 Corinthians 15; Romans 8 | `#the-story-continues-in-the-liturgy`, `#the-return-of-christ`, `#resurrection-of-the-body`, `#the-new-jerusalem`, `#hope-for-every-reader` |

**Reading the table**
- **Spans** are approximate display strings. Their wording follows §7, and every one is verified in its batch.
- **Anchor names** are proposals; they are fixed when the era is written.
- **Prayer** gets its own attention as the Psalms (6), Lamentations (8), the prayers of Daniel and Tobit (8–9), the
  Benedictus, Magnificat and Our Father (10), and the prayer of the first Christians (11). It is linked, never
  rewritten, to the protected prayer and lament pages.

---

## 4. Era page structure (each era)

1. **Header:**
   - "Era *n* of 12";
   - the title;
   - the span, with a standard reliability label (§7);
   - the books in which the era is told.
2. **In brief:** four to six sentences, readable by someone who has never opened a Bible.
3. **The story:** the narrative sections, each paragraph labelled with an anchor. Each section says what the text
   narrates and what it meant in its original setting.
4. **The world behind the story:** historical, cultural and Ancient Near Eastern background, with archaeology where it
   exists.
5. **What we know, and how:** the evidence panel (§7). It covers the Scripture, Catholic teaching, the evidence,
   reconstruction, what is debated, and what is open.
6. **Reading along the way:** wisdom, poetry, prayer and prophecy belonging to this era, with composition questions
   noted.
7. **Read it yourself:** three to six passages, each with a one-line reason. Links go to the USCCB Bible through the
   existing `bible()` helper; the text is never reproduced.
8. **Where this leads:** connections forward, sorted into three groups:
   - fulfilment the New Testament states explicitly;
   - traditional Christian typology;
   - later theological interpretation.

   It also carries a short "How Jews read this" note, from Jewish sources, where relevant.
9. **Go deeper:** existing topic sections (anchors), Advanced Studies lessons and free resources.
10. **Previous / Next**, plus the era list.

**Optional per era:**
- a short content note on difficult passages (the pattern of the lesson `contentNote`);
- a "Key people" list of names with one line each, used for search.

---

## 5. Learning objectives

### 5.1 For the journey as a whole

The reader can:
- tell the story of the Bible from Creation to the new creation in their own words;
- explain covenant as the relationship that binds the story together, and name the covenants Scripture itself calls
  covenants;
- explain why God created humanity, what sin did, and how God stayed faithful;
- explain Passover, the Law, Israel's worship, the Davidic covenant, the prophets, and exile and return, first in
  their own setting;
- describe the world Jesus was born into;
- explain how Jesus' preaching of the Kingdom, his death and Resurrection, the New Covenant and Pentecost fulfil that
  story, distinguishing what the New Testament states from later typology;
- explain how the Church understands Christian hope as the story's end;
- tell the difference between what Scripture narrates, what the Church teaches, what history can establish, and what is
  uncertain or disputed.

### 5.2 How the themes relate (the overview page states this)

1. Creation shows why: God made humanity for communion with him (CCC 54).
2. Sin explains the rupture.
3. Covenant is God's faithful answer, renewed and widened:
   - Noah, for all peoples (CCC 56);
   - Abraham, a blessing for the nations (CCC 59);
   - Sinai, a people formed by liberation, law and worship (CCC 62);
   - David, a king and a house.
4. The prophets interpret Israel's failures and promise a new covenant (CCC 64; Jeremiah 31).
5. Exile and return deepen that hope.
6. The Second Temple world is where it lives on.
7. Jesus proclaims the Kingdom and seals the New Covenant at Passover in his blood.
8. Pentecost gathers the Church.
9. The story ends in a new creation.

### 5.3 For each era

- **Three to five objectives,** written as understanding, not performance.
- **No tests, quizzes, assignments, grades, certificates or tracking** (Learn page rule).

---

## 6. Content reuse map (no duplication)

**Rule (ne3-standard §4):** topics remain the single home of each doctrine's explanation.
- Era pages tell the story and give background.
- For doctrine they give one or two sentences and link the topic section that explains it.
- They never hold a parallel copy.

| Era | Existing sections to link (examples; verified per batch) | Lessons | Registry resources |
|---|---|---|---|
| Overview | `salvation-history` (all), `divine-revelation#the-covenants`, `how-to-read-the-bible#reading-the-old-testament`, `what-is-the-bible#the-old-testament-in-its-own-right` | `typology`, `senses-of-scripture`, `christian-and-jewish-readings` | `dei-verbum`, `verbum-domini`, PBC 1993 and 2001 |
| 1 | `creation#reading-genesis`, `original-sin#what-genesis-teaches`, `#reading-genesis-3`, `creation-and-evolution#reading-genesis`, `problem-of-evil#a-good-creation`, `marriage-sacrament#from-creation`, `why-did-god-create-us` | `genesis-1-11` | Yale RLST 145 lectures 3–4 |
| 2 | `who-is-god#abraham`, `salvation-history#covenants`, `mass-in-scripture#melchizedek-and-a-priest-for-ever`, `faith-and-works` (Genesis 15:6 in Paul and James) | `covenant-and-law` | Sefaria texts (to verify per batch) |
| 3 | `who-is-god#moses-and-the-covenant`, `mass-in-scripture#the-passover`, `#the-manna`, `why-did-jesus-die#passover-and-the-lamb`, `real-presence#the-jewish-roots` | `covenant-and-law` | Yale lecture 8 |
| 4 | `what-is-the-church#the-assembly-at-sinai`, `#moses-shares-his-authority`, `who-is-god#the-shema-in-its-setting`, `bishops-priests-deacons#old-testament-priesthood`, `mass-as-sacrifice#what-sacrifice-meant`, `mass-in-scripture#the-day-of-atonement`, `confession#confessing-sin-in-the-law`, `ten-commandments`, `how-catholics-decide-right-and-wrong#a-law-revealed`; typology, labelled as such: `immaculate-conception#the-ark-of-the-covenant` | `covenant-and-law` | Yale lecture 10 |
| 5 | Little exists; mostly new | — | (archaeology sources needed) |
| 6 | `what-is-sin#david-and-nathan`, `confession#david-and-nathan`, `why-honor-mary#the-queen-mother-and-its-limits`, `ascension#psalm-110-in-its-setting`, `who-is-jesus#what-israel-hoped-for` | `wisdom-and-psalms` | Yale lecture 21 |
| 7 | `salvation-history#the-prophets-and-a-new-covenant`, `confession#the-prophets-call`, `peter-the-rock#isaiah-22-in-its-setting`, `advent#israels-hope-renewed` | `the-prophets` | Yale lectures 15, 17 |
| 8 | `problem-of-evil#israels-suffering-and-hope`, `#the-prayer-of-lament`, `#jobs-friends`, `why-did-jesus-die#the-suffering-servant-in-context`; `unanswered-prayer#honest-lament-is-prayer` (link only; protected page) | `the-prophets` | Yale lectures 19–20 |
| 9 | `resurrection#israels-hope-of-resurrection`, `does-god-exist#wisdom-13-in-context`, `trinity-in-scripture#gods-wisdom`, `ascension#daniel-7-in-its-setting`, `what-is-the-bible#how-israels-scriptures-were-gathered` (canon detail: NE4C) | `christian-and-jewish-readings`, `church-and-jewish-people` | Sefaria, PBC 2001 |
| 10 | `who-is-jesus`, `what-did-jesus-teach#the-kingdom-has-begun`, `#rooted-in-israels-scriptures`, `#fulfilling-the-law`, `understanding-the-four-gospels`, `incarnation`, `why-did-jesus-die`, `resurrection`, `did-jesus-exist`, `mass-in-scripture#the-last-supper-and-the-passover`, `who-is-mary#a-woman-of-israel` | Gospel lessons | Yale RLST 152 |
| 11 | `pentecost`, `what-is-the-church`, `did-jesus-found-a-church`, `apostolic-succession`, `peter-the-rock`, `confirmation#the-spirit-promised-in-the-old-testament`, `early-church` (the hand-off) | Paul lessons | Yale RLST 152 |
| 12 | `salvation-history#the-end-of-the-story`, `what-happens-when-we-die`, `heaven`, `resurrection`, `problem-of-evil#the-hope-of-resurrection`, `liturgical-year`, `what-is-the-eucharist` | Last-things lessons (Subject 10) | — |

### 6.1 The existing `salvation-history` topic

- **Keep it** as the short doctrinal answer to "What is the story of the Bible?". It is its single home.
- **Add one link** "Follow the whole story, era by era" to the journey (A1). This is a single data change to a non-pastoral
  topic, and it needs the owner's approval (D4).
- **Topics that gain a back-link:** the topics an era links to gain a link back only where the owner approves it, in
  A7. Nothing is added to a protected or pastoral page.

---

## 7. Historical evidence framework

### 7.1 Kinds of claim

Every factual statement on an era page belongs to one of these kinds. Pages show the kind in words, never by colour
alone.

| Kind | Shown as | Example of use |
|---|---|---|
| Scripture narrates | "In the biblical account" | "Genesis tells how Abram left Haran…" |
| Catholic teaching | "The Church teaches" (with the CCC or council reference and its weight, as in NE3) | CCC 390 on the Fall; CCC 121 that the Old Covenant has never been revoked |
| Explicit New Testament reading | "The New Testament says" | Paul calls Adam a type (Romans 5:14) |
| Traditional typology | "Christian tradition has seen" | The ark of the covenant and Mary |
| Theological interpretation | "Theologians interpret" (named) | Covenant-family readings |
| Established historical evidence | "Historians agree" (cited) | The Babylonian conquest of Jerusalem in 587/586 BC |
| Archaeological evidence | "Archaeology has found" (object, place, date, publication) | Candidate examples, each to verify in its batch: the Merneptah Stele, the Tel Dan inscription, the Mesha Stele, Sennacherib's annals and the Lachish reliefs, the Babylonian Chronicles, the Cyrus Cylinder, the Dead Sea Scrolls |
| Historical reconstruction | "Many scholars reconstruct" | Models of Israel's emergence in Canaan |
| Disputed | "Scholars disagree" (positions named fairly) | The date of the Exodus; the extent of the united monarchy |
| Traditional chronology or attribution | "Traditionally" | Moses as author of the Torah; Solomon and Proverbs |
| Literary genre | "This is written as…" | Primeval history, saga, law, poetry, prophecy, apocalyptic, edifying story |
| Open question | "We do not know" | Dates for the patriarchs |

### 7.2 Rules

- **No dates before Abraham.** Era 1 shows no date. Era 2 explains why no secure date exists.
- **Era 3 (the Exodus):** the main proposed dates are set out as disputed. Faith does not depend on choosing one.
- **Approximate dates** use "c.". BC/AD is the proposed convention, the form the site already uses where it gives dates
  (D10).
- **Setting versus writing.** The setting of a story is kept apart from when its text was written and passed on. For
  example, "set in the Babylonian exile; most scholars date its final form to the second century BC; the Church does
  not require a particular date". Composition detail belongs to NE4B book introductions and is linked forward, not
  written twice.
- **No single standard of history-writing.** No genre is judged by modern historiography alone. *Dei Verbum* 12 and
  CCC 110 (literary forms) and the PBC 1993 document are the framework.
- **No required reconstruction.** No page implies that Catholic faith requires one disputed historical reconstruction.
  Equally, no page implies that the events are "just stories" where the Church affirms their reality (CCC 390). A
  theological reviewer checks this balance (§15).
- **Sources for every claim.** Every historical or archaeological claim carries its source, read in the batch. A claim
  that cannot be verified is narrowed, omitted or flagged, as in NE3.

### 7.3 Non-replacement and respect for Judaism (carried forward from NE3)

The Church's teaching on this is set out in four sources:
- CCC 121: the Old Covenant "has never been revoked";
- CCC 839;
- *Nostra Aetate* 4;
- the PBC (2001).

Rules for the era pages:
- Jewish practice and readings are described from Jewish sources: Sefaria, and official or recognized Jewish
  institutions.
- Judaism after the Second Temple is never presented as a closed chapter.
- Jewish suffering is never presented as punishment.
- The Passion narratives and John's phrase "the Jews" are read with the Church's guidance (*Nostra Aetate* 4).

---

## 8. Covenant as the connecting thread

### 8.1 Explicit biblical covenant language (verified per batch)

- **Noah:** Genesis 9:8–17.
- **Abraham:** Genesis 15 and 17.
- **Sinai:** Exodus 19–24, including the blood of the covenant in 24:8.
- **The Sabbath** as a covenant sign: Exodus 31:16–17.
- **David:** 2 Samuel 7 promises a dynasty without using the word "covenant"; the word appears in 2 Samuel 23:5 and
  Psalms 89 and 132. That is a detail the page should state.
- **The new covenant:** Jeremiah 31:31–34 and Ezekiel 36–37.
- **Jesus:** at the Last Supper (Luke 22:20; 1 Corinthians 11:25; Matthew 26:28; Mark 14:24).
- **Hebrews 8–9.**

### 8.2 Later frameworks, labelled as such

- A "covenant with creation" or "with Adam". Hosea 6:7 is disputed, and Sirach 17:12 and Jeremiah 33:20–25 are
  relevant.
- Numbered schemes of six or seven covenants, as some Catholic teachers present them (for example, Scott Hahn).

These are useful, but they are theological frameworks, not defined doctrine. Pages say so.

### 8.3 Catholic teaching

- **The Catechism's stages of revelation:** CCC 54–67.
- **The Eucharist** as the New Covenant in Christ's blood: CCC 1339 and 1365, verified per batch.
- **The Church** as the people of the New Covenant: CCC 762 and 781, verified per batch.

The Eucharist and the Church are reached by links into NE3 topics, not by retelling.

### 8.4 Presentation

The overview shows the covenant thread as an ordered list of stops. Each stop names the passage, says in one line what
the covenant meant then, and links to the era section. Other threads use the same pattern.

---

## 9. The learning experience

- **One overview page plus one page per era.** Sections within a page, not separate lesson pages. The order is a story
  told in twelve chapters; it should not feel like a course.
- **Previous and next** sit at the end of each era, and at the top on wide screens. The overview lists all twelve eras.
- **Self-directed.** Readers can start anywhere. There is no progress tracking and no accounts. The existing Save
  button keeps a page (D9).
- **Time to read:** about 12–20 minutes per era at the standard depth. Every section is anchored, so topics and future
  NE4B–E pages can link to a moment in the story.
- **Not yet written.** Unwritten eras appear on the overview as "In preparation", unlinked, as Advanced Studies did. A
  reader never meets a half-written page.

---

## 10. Navigation and discoverability

The seven destinations stay exactly as they are (Home · Today · Learn · Defend · Pray · Live · Warfare). Today is not
touched.

| Where | Proposal | When |
|---|---|---|
| Route | `/learn/salvation-history` (overview) and `/learn/salvation-history/[era]`. It lives under Learn, beside Foundations and Advanced Studies | A1 |
| Learn page | One new card, "The Story of Salvation", in "Understand the Catholic Faith", placed beside "The Bible & Sacred Tradition". No existing card is removed, moved out of its section or shortened | A1 |
| `salvation-history` topic | One link to the journey | A1 |
| Foundations unit 3 | One `next` link (the field exists) | A1 or A2 |
| OCIA subject "Sacred Scripture" | One `deeper` link (the field exists) | A2 |
| Home | One extra link in the existing "Learn the Faith" card: Foundations · Advanced Studies · Bible Study · **The Story of Salvation**. No new card or section | A7, once most eras are published |
| Defend | None at first. Later, possibly a link from objections about Old Testament violence, only if such an objection is added under its own approval | Deferred |
| Search | Era pages are searchable by title, summary, section titles and key people. Pages with violent or judgment material carry the existing `safety: "avoid-in-crisis"` flag | A1 onward |

**Why this does not create confusing duplicates:**
- The topic stays the short answer; the journey is the long story; the Advanced Studies lessons stay the university
  reading lists. Each links to the others, and each says what it is.
- The Liturgical Bible Study stays organized by Sunday. Era pages link to it only in general terms ("Hear these texts
  at Mass"), and no Bible Study data changes.

---

## 11. Boundaries with later phases

| Phase | Its home | NE4A does | NE4A does not |
|---|---|---|---|
| NE4B, the Story of Sacred Scripture (73 books) | Book introductions: authorship, dating, structure, themes | Names the books an era is told in. A forward-link slot `bookIntro` stays empty until NE4B | Write book introductions, authorship debates or a book directory |
| NE4C, How We Got the Bible | Canon, Septuagint, manuscripts, translations | One sentence on the Septuagint in era 9, as context | Canon history, the deuterocanon controversy, manuscripts |
| NE4D, The History of Christ's Church | From the apostolic age onward | Era 11 ends c. AD 100 with a hand-off section | The Fathers, councils, persecution history |
| NE4E, Catholic Beliefs Through History | Doctrinal pathways (Old Testament foundations → today) | Shows the Old Testament event in its setting and links the topic | The doctrine's development, councils and controversies |
| NE5, multimedia | New recordings, verification and quality | Attaches only already-verified registry items, plus free resources verified in the batch under existing rules | Begin NE5 or add sensitive recordings |
| NE6, connected learning and evaluation | Cross-links and user testing | Keeps anchors stable so NE6 can use them | User testing or analytics |

---

## 12. Source hierarchy

Sources in order of precedence (vision §3):

1. **Sacred Scripture in context,** linked through `bible()` (USCCB), never reproduced. Quotations only from the KJV
   where named, or as quoted by Church documents (the NE3 rule).
2. **The Magisterium:**
   - the Catechism (54–67, 101–141, 279–421, 839–840, 1093–1096 and others);
   - *Dei Verbum* (11–16);
   - *Verbum Domini*;
   - *Nostra Aetate* 4.
3. **The Pontifical Biblical Commission,** with its authority stated accurately:
   - Since its 1971 reform the PBC is a consultative commission of scholars. Its documents are not acts of the
     Magisterium, even when popes have commended them.
   - The exact wording of this statement is to be verified from the documents' own prefaces in A1.
   - Documents: *The Interpretation of the Bible in the Church* (1993); *The Jewish People and their Sacred Scriptures
     in the Christian Bible* (2001); *The Inspiration and Truth of Sacred Scripture* (2014).
4. **Original historical sources:**
   - Ancient Near Eastern texts in reputable editions or museum records;
   - Josephus;
   - the Dead Sea Scrolls (official digital libraries);
   - Philo where relevant.
5. **Credible biblical and archaeological scholarship:** peer-reviewed or university-published, preferably free (Open
   Yale Courses, university pages, museum collections). Positions in dispute are named fairly.
6. **Jewish sources:** Sefaria texts (with their licences); recognized Jewish institutions for practice.
7. **Catholic educators** (Barron and Word on Fire, Schmitz and Cavins with Ascension, Aquinas 101, Hahn and the
   St. Paul Center, Pitre, Bergsma):
   - They are used for accessible explanation and for theological readings, labelled as such.
   - They are not used as the sole source for a historical or archaeological claim.
   - Popularity is not authority. A named scheme (for example a numbered covenant scheme) is attributed to its author.
8. **Existing verified registry resources** are preferred to new ones.

**New resources follow the existing rules:**
- free and legitimate access first;
- availability verified by request;
- the `review` level stated honestly;
- no held recordings;
- copyright limits on quotations.

---

## 13. Representative page outline: Era 2, "Abraham and the Patriarchs"

This is an outline only; no content was written.

- **Header:** Era 2 of 12 · Abraham and the Patriarchs · "No secure dates (see 'What we know, and how')" · Told in
  Genesis 12–50.
- **In brief:** God calls Abram to leave his homeland and promises land, descendants and blessing for all nations. The
  promise passes through Isaac and Jacob, renamed Israel, and Joseph's story brings the family to Egypt.
- **The story:**
  - `#the-call-of-abraham` (Genesis 12:1–3; CCC 59);
  - `#covenant-with-abraham` (Genesis 15 and 17: the explicit covenant; circumcision as its sign);
  - `#isaac` (Genesis 22, with a content note: what the story meant against child sacrifice in its world; how Jewish
    tradition, the Akedah, and Christian tradition read it; labelled kinds);
  - `#jacob-becomes-israel`;
  - `#joseph` (Genesis 50:20, linking `problem-of-evil#providence`).
- **The world behind the story:** Mesopotamian and Canaanite background; pastoral life; what household gods and
  covenant ceremonies meant (sources to verify).
- **What we know, and how:**
  - Scripture: the narratives.
  - Church teaching: CCC 59–61 and 145–146 (Abraham as the model of faith).
  - History: no extra-biblical source names the patriarchs.
  - Reconstruction and debate: the range of scholarly views on the traditions' age and setting.
  - Open: dates.
  - Faith does not depend on a reconstructed date.
- **Reading along the way:** Job (undated; often read with the patriarchal world in view; composition questions noted).
- **Read it yourself:** Genesis 12:1–9; 15:1–21; 22:1–19; 28:10–22; 45:1–15.
- **Where this leads:**
  - Explicit in the New Testament: Galatians 3, Romans 4, Hebrews 11, and James 2 (Genesis 15:6).
  - Typology: the sacrifice of Isaac and the Cross (labelled).
  - Melchizedek: `mass-in-scripture#melchizedek-and-a-priest-for-ever`.
  - How Jews read Abraham: from Jewish sources.
  - Abraham in Islam: one sentence, linking `catholics-and-muslims`.
- **Go deeper:** `who-is-god#abraham`; `faith-and-works`; the lesson `covenant-and-law`; free resources (to verify).
- **Previous:** In the Beginning · **Next:** Passover and the Exodus.

---

## 14. Mobile and desktop presentation

- **Reading width.** Single column at reading width (`max-w-3xl`) on all sizes, matching topic and lesson pages. The
  site's existing type scale and `@container` grids are used.
- **Overview page:**
  - an ordered list (`<ol>`) of the twelve eras as cards (number, title, span label, one line, status), in one column
    on phones and two columns from 45rem (the Learn page rule);
  - thread lists below, as plain lists of links.
- **Era page.** "On this page" is an anchor list: a `<details>` on phones and an open list on wide screens. No sticky
  sidebar is needed; it is proposed only if user testing (NE6) asks for it.
- **Evidence panel.** A tinted box using the existing `bg-tint` pattern, with its kinds as text headings.
- **Navigation.** Previous and next are full-width pills, at least 44px tall, labelled with the era names. The current
  era is announced ("Era 2 of 12").
- **No charts or graphics in NE4A A1–A7.** A visual timeline is a candidate for NE6 or NE5. It would need its own
  accessibility work (a text equivalent, no colour-only coding).
- **Accessibility:**
  - heading order;
  - no colour-only labels;
  - 200% text reflow without horizontal overflow;
  - dark mode;
  - reduced motion (there is none);
  - axe-core clean;
  - checked at 320, 390 and desktop, as in NE3.

---

## 15. Technical architecture (proposal; not implemented)

**Smallest maintainable option:** one typed data file and two routes, reusing existing components. No dependency, no
backend, still a static export.

**Data: `content/salvation-history.ts`**

```ts
type ClaimKind = "scripture" | "teaching" | "nt" | "typology" | "interpretation" | "history"
  | "archaeology" | "reconstruction" | "disputed" | "traditional" | "genre" | "open";
type ShSection = { id: string; title: string; paragraphs: string[]; kind?: "story" | "world" | "reading-along" };
type ShEra = {
  slug: string; number: number; title: string; status: "in-preparation" | "published";
  span: { label: string; reliability: "none" | "traditional" | "approximate" | "disputed" | "established" };
  books: string[];                      // display only; NE4B fills bookIntro later
  summary: string;                      // In brief
  objectives: string[];
  sections: ShSection[];                // explicit ids: anchors never derive from editable titles
  evidence: { kind: ClaimKind; text: string; sources?: string[] }[];
  readings: { passage: string; url: string; why: string }[];   // url via bible()
  leadsTo: { kind: "nt" | "typology" | "interpretation" | "jewish"; text: string; href?: string }[];
  topics: string[];                     // "slug" or "slug#anchor", checked
  lessons?: string[]; resources?: string[];
  contentNote?: string; people?: { name: string; note: string }[];
  threads?: string[];
};
```

**Routes**
- `app/learn/salvation-history/page.tsx` for the overview.
- `app/learn/salvation-history/[era]/page.tsx`, with `dynamicParams = false`. `generateStaticParams` covers published
  eras only, as the Advanced Studies subjects do.

**Components reused:** `BackLink`, `SectionTitle`, `TopicList`, `GuideCard`, `SaveButton`, `quickLink`, the
`ResourceList` used on topic pages, and the lesson page's previous/next pattern. No new client components; the pages
are server-rendered and static.

**Bookmarks**
- Use the existing `"page"` kind: id `salvation-history`, and `salvation-history-<slug>` per era.
- Register them in the items map in `content/index.ts`, beside `page:examination-of-conscience`.
- `lib/bookmarks.ts` and its tests are untouched.

**Search**
- Add one entry builder in `content/search-entries.ts` for published eras: title, summary, section titles and key
  people. Weights sit below topics, so doctrinal questions still open topics first.
- The `safety` flag goes on sensitive eras.
- `check:safety` must pass unchanged (75/75, 71/71), with new assertions that crisis, grief and abuse queries never
  surface an era page.

**Checks**
- **A new suite, `scripts/checks/salvation-history.mjs`,** wired into `npm run check`:
  - every topic, anchor, lesson and resource id resolves;
  - section ids are unique and stable;
  - the previous/next chain is complete over published eras;
  - unpublished eras are not linked;
  - each published era has evidence of the kinds `scripture`, `teaching` and `history` or `open`, and at least one
    `disputed` or `open` where its span is not `established`;
  - eras 1–2 contain no year figures;
  - every reading uses `bible()`;
  - sensitive eras carry a content note and the search safety flag;
  - non-replacement wording is present on the overview and in eras 9–11;
  - a forbidden-phrase list (for example "replaced Israel", "the Jews killed", "rejected by God", "just a myth") is
    checked against era text;
  - no topic text is duplicated (a check that no era paragraph matches a topic paragraph word for word).
- **Existing suites extended:**
  - `check:navigation` covers the new routes; the seven destinations are unchanged.
  - `check:depth` already fails on broken topic anchors anywhere in the site, so era links are protected.
  - `check:learning` covers the new Learn card and the Foundations and OCIA links.
- **Snapshots** for every protected pastoral page stay in force (the Confession and suffering snapshots).

**Anchors for NE4B–E:** era and section anchors are stable public URLs, listed in the evidence file of each batch.

**Rejected as unnecessary for now:** MDX, a CMS, a timeline library, client-side state, a new bookmark kind, new
reviewer tooling.

---

## 16. Implementation batches

**Rules for every batch:**
- source-verified;
- its own evidence file (`docs/evidence/ne4a-batch-N.md`) and review-register rows;
- a stop for the owner's approval;
- no mass generation.

| Batch | Scope | Depends on |
|---|---|---|
| **A1 (recommended first)** | The architecture (§15): data type, two routes, the check suite, search, bookmarks. The overview page (how to read the story; the evidence framework in reader-friendly form; the twelve eras, ten of them "in preparation"; the covenant thread). **Eras 1 and 2** (Genesis). The Learn card and the topic link. The `/learn` objection-count fix if approved | — |
| A2 | Eras 3 and 4 (Exodus, Passover, Sinai, Law, worship, priesthood, sacrifice). Foundations and OCIA links | A1 |
| A3 | Eras 5 and 6 (land, Judges, Ruth, monarchy, David, Temple, Psalms and Wisdom). The heaviest difficult-texts review (conquest) | A2 |
| A4 | Eras 7 and 8 (prophets, fall of the kingdoms, exile, return; the diaspora stories) | A3 |
| A5 | Era 9 (the Second Temple world; the Maccabees; Sirach and Wisdom; Jewish groups; Qumran; messianic hopes) | A4 |
| A6 | Eras 10 and 11 (mostly links to NE3 Christology and Church topics; the AD 70 and apostolic-age hand-off) | A5 |
| A7 | Era 12; the other threads on the overview; the Home Learn-card link; approved back-links from topics; cumulative verification | A6 |

**Why A1 is Genesis rather than a single era:**
- The overview needs at least the first two eras published, or "start at the beginning" leads nowhere.
- Genesis also tests the two hardest framework questions at once: genre and CCC 390 in era 1, and undatable history in
  era 2.

**Alternative (D7):** A1 builds only the architecture, the overview and era 2. It is smaller and avoids Genesis 1–11
until the framework has been reviewed.

---

## 17. Verification requirements (each batch)

Each batch, like NE3:
- **Code and build:** `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, `npm run export:verify`.
- **Content suites:** `npm run check` (all suites, including the new one) and `node scripts/curriculum.mjs`.
- **Built-site comparison with the previous baseline export:**
  - no route or element id lost;
  - the crisis-notice page count unchanged;
  - only the intended pages changed.
- **Search spot-checks** against the baseline. Crisis, grief and abuse queries unchanged; doctrinal queries still open
  their topics.
- **Browser:**
  - axe-core on the overview, each new era and the changed Learn page;
  - 320, 390 and desktop; dark mode; 200% text;
  - every anchor opened.
- **Sources:** every source opened and read, with quotations checked word for word.
- **Evidence file** and **register rows**; `git diff --cached --name-only` empty at the end.

---

## 18. Qualified-review requirements

No existing requirement is weakened. Each batch adds rows to the existing packages:

| Package | What it must review in NE4A |
|---|---|
| 2, theologian or qualified catechist | Doctrinal statements and their weight; CCC 390 and the genre of Genesis 1–11; covenant frameworks labelled as frameworks; typology categories |
| 6, Church historian (with readers from the traditions concerned) | Dates, archaeology, reconstructions and disputes fairly stated; **a Jewish reader for the representation of Judaism and the Second Temple world** |
| 11, academic reviewers | A biblical scholar and, for eras 2–9, someone qualified in the archaeology of the Levant (a new reviewer type, recorded in the register) |
| 1, priest | Pastoral framing of judgment, sacrifice and suffering texts |
| 7, mental-health professional | Texts that can frighten (judgment, the Flood, the sacrifice of Isaac, plagues), for scrupulous or anxious readers |
| 8, safeguarding professional | Passages of sexual violence and abuse of power (Genesis 34; Judges 19; 2 Samuel 11–13), so nothing excuses or sensationalizes |
| 10, copyright | Quotations, paraphrase distance, images (none planned) |
| 12, accessibility | The new pages |

**Sensitive subjects needing review**

Each era that carries one gets a content note. These passages are explained in their setting: no new pastoral
guidance, no defence of the indefensible, no glib harmonizing.
- **Violence and warfare:** the conquest narratives and *ḥerem* (Joshua; Deuteronomy 20; Numbers 31; 1 Samuel 15).
- **Slavery laws:** Exodus 21; Leviticus 25; Deuteronomy 15.
- **Sexual violence:** Genesis 34; Judges 19; 2 Samuel 11–13.
- **Sacrifice:** Genesis 22; Judges 11 (Jephthah); child sacrifice in the prophets.
- **Divine judgment:** the Flood; the plagues and the firstborn; the exile read as judgment.
- **Difficult prayers and texts:** imprecatory psalms (Psalm 137:9); Ezra 9–10.
- **Martyrdom:** 2 Maccabees 6–7, without glorifying it.
- **Anti-Jewish readings:** Matthew 27:25; "the Jews" in John; supersessionist readings of Hebrews.

---

## 19. Risks, uncertainties and limitations

| Risk | Mitigation |
|---|---|
| **Scope creep** into NE4B, NE4C or NE4E (book introductions, canon, doctrine timelines) | The boundaries in §11, enforced in review; forward-link slots stay empty |
| **Duplication** of NE3 topics | Link, don't retell (§6); the duplicate-text check (§15) |
| **Dating and archaeology disputes**, and the risk of sounding either credulous or dismissive | The framework (§7); a specialist reviewer; claims narrowed where unverified |
| **Antisemitism** or replacement readings | §7.3; the forbidden-phrase check; a Jewish reader in review |
| **Distressing texts** reaching people in crisis | Content notes; the search safety flags; the safety suite unchanged |
| **Search dilution:** era pages outranking topics, as happened with "Isaiah 53" in Batch 9 | Lower weights; spot-checks per batch |
| **Size:** twelve substantial pages are a large writing task | Seven batches; no mass generation |
| **Draft content** mistaken for reviewed | Every era is labelled Draft until review, as Advanced Studies does |
| **Commercial schemes:** resemblance to the Great Adventure or other copyrighted timelines | Own structure and wording (D11) |
| **Sources:** no verified free archaeology sources yet in the registry | A1 and A3 must find legitimate free ones (museum collections, university pages). If none can be verified, claims are narrowed |
| **Unverified in this plan:** the anchor names, the CCC 1339/1365/762/781 references, the PBC authority wording and the candidate archaeological items | Each is to be verified in its batch; nothing here should be cited as verified |

---

## 20. Decisions requiring the owner's approval

- **D1. Era structure:** the twelve eras in §3, which join stages 1–2, split Moses and Sinai, rename stage 9 and
  reframe stage 12. Alternatively, the owner's original twelve stages.
- **D2. Name and route:** "Salvation History: The Story of the Bible" at `/learn/salvation-history`, with the Learn
  card titled "The Story of Salvation". Or another title.
- **D3. Format:** one page per era with anchored sections (recommended), rather than separate lesson pages within eras.
- **D4. Entry points:**
  - the Learn card and the `salvation-history` topic link in A1;
  - Foundations unit 3 and OCIA "Sacred Scripture" links in A1–A2;
  - one Home link inside the existing Learn card in A7;
  - nothing in Defend for now.
- **D5. The evidence panel visible to readers** on every era page (recommended), rather than kept in the data only.
- **D6. Threads:** covenant as the primary thread, with the other threads shown as lists on the overview, not as
  separate pages.
- **D7. First batch:** A1 = architecture, overview and eras 1–2 (recommended), or the smaller alternative
  (architecture, overview and era 2).
- **D8. Search:** era pages searchable, ranked below topics, with the crisis-avoidance flag on sensitive eras.
- **D9. Bookmarks:** the existing `page` kind (no new kind).
- **D10. Date convention:** BC/AD with "c." (recommended, as the site already uses), or BCE/CE.
- **D11. Multimedia and schemes:**
  - existing verified registry items plus free resources verified per batch;
  - no reproduction of a commercial timeline;
  - no new recordings (NE5 is not begun).
- **D12. Housekeeping:** fix the stale "All 41 objections" on `/learn` in A1, and merge the duplicate PBC 2001
  registry entries when convenient.

## 21. Recommendation

Approve D1–D12 as recommended and authorize **A1**:
- the architecture;
- the overview;
- eras 1 and 2;
- the Learn card and the `salvation-history` topic link.

Each later batch follows only with the owner's approval.
