# NE3 Batch 4: The Church and the papacy (2026-12-12)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed or created here is *Draft*. Nothing in this batch is qualified, human or ecclesiastical review, and no review
item or release requirement is closed or downgraded. The checks described below are automated checks only.

**Final checkpoint:** Part II (below) records the owner's final checkpoint: the source-verification gaps of §13, and the
owner-authorized reorganization of the abuse material. Where Part II and Part I differ (notably §1 on the abuse content,
§2 and §10 counts, and §13 limitations), Part II is current.

**Baseline:** `beca4e3` (NE3 Batch 3 with its extension, approved and committed). Standard: `docs/ne3-standard.md`
(Batch 4 row: "Heavy historical review. Honorius; Cyprian and Stephen"). Audit: `docs/ne3-depth-audit.md`. Earlier
evidence: `docs/evidence/ne3-batch-1.md`, `-2.md`, `-3.md`.

**Scope (as approved):**
- Six topics deepened: `what-is-the-church`, `what-does-catholic-mean`, `what-is-the-magisterium`,
  `apostolic-succession`, `peter-the-rock` and `papal-infallibility`.
- One new topic: the Four Marks, `marks-of-the-church`. The inventory planned it as `four-marks`; that slug was never
  used, so nothing was renamed.
- These topics were reused and linked but not edited: `did-jesus-found-a-church`, `what-is-the-pope`,
  `bishops-priests-deacons`, `why-become-catholic`, `are-catholics-christians` and `great-schism`.
- No other page was created, and no destination, route or anchor was removed.

## 1. Scope decisions

### The abuse content (D5)

The owner's instruction was: "Do not relocate, shorten or otherwise substantively modify existing abuse-related content
without explicit approval and appropriate safeguarding review."

- **Unchanged.** The first nine paragraphs of `what-is-the-church` are the original page. They include the four abuse
  paragraphs: "The abuse crisis", "Accountability and repentance", "If you have been harmed" and "The Church's claims
  and its members' conduct". These nine paragraphs are unchanged byte for byte. `check:depth` now asserts the SHA-256 of
  the first nine paragraphs (`85777278…66bf2b`, computed at `beca4e3`), and also asserts that the reporting resources
  and documents are still present.
- **Presentation kept.** The page stays on the KEEP list: it has no open summary (`core`) and no Scripture notes, as
  before.
- **What changed.** Ten new paragraphs were appended after the original nine. As a result, the reporting paragraph is no
  longer near the end of the page: it is paragraph 7 of 19.
- **Not done: restructuring.** A D5 restructuring is recommended and deferred. Options would be a short open summary
  that links directly to "If you have been harmed", or a separate section for the abuse material near the top. This
  needs safeguarding review first, and is recorded as review item **8.11**. The search behaviour is unchanged: "a priest
  abused me", "report abuse" and the other 75 safety searches give the same results as the Batch 3 baseline.
- **The new page.** `marks-of-the-church` mentions the abuse crisis in one sentence ("Holiness and sin") and links to
  "What is the Church?". It gives no reporting guidance of its own, so there is only one source of that guidance.

### Other decisions

- **No new validity judgments.** `apostolic-succession` ("How Christians differ") describes what the Catholic Church
  has said, citing CDF 2007, q. 4, CCC 838 and Augsburg VII. It then says plainly that judgments about particular communities'
  orders belong to the Church's authorities and that "this page makes none". Anglican orders are not discussed.
- **Teaching kept apart from apologetics.** `papal-infallibility` closes with "Teaching and explanation". Defined
  teaching (Pastor Aeternus 4; LG 25) is stated as such. The explanations of the Honorius, John XXII and Liberius cases
  are labelled: "These explanations are theological arguments, not definitions of the Church."
- **Dialogue texts are not doctrine.** Ravenna (2007), Chieti (2016) and Alexandria (2023) are described as statements
  of a joint commission that "are not binding doctrine for either side". Ravenna and Chieti are linked in the documents
  list, and Alexandria is linked as a document. The Moscow Patriarchate's absence and withdrawal are noted.
- **Three separate communions.** The Eastern Orthodox, the Oriental Orthodox and the Assyrian Church of the East are
  kept distinct in `peter-the-rock` ("Other ancient Churches"). The Oriental Orthodox view is cited to CNEWA and the
  Batch 3 tradition page. No Oriental Orthodox debate perspective was added: the topic is not in that page's inventory
  list, and adding one would widen the scope.
- **Not built: NE4D and NE4E.** Links to Church history (NE4D, The History of Christ's Church) and to beliefs traced through history (NE4E, Catholic Beliefs Through History) are prepared but
  not built. `peter-the-rock` contains "Evidence, exercise, interpretation, definition" and "The second millennium" (a
  single paragraph from the Dictatus Papae to Vatican II); each is a natural point to link once those studies exist
  (§11).
- **Small, additive integration:**
  - `marks-of-the-church` is listed in learning-path unit 4 ("deeper") after `what-does-catholic-mean`.
  - Search keywords were added to four existing Batch 4 topics, so that "Honorius", "John XXII", "was Peter in Rome",
    "Matthias" and "must Catholics agree with the pope" find the right page.
  - OCIA, `/start`, the common objections and the homepage were not edited. The count of common objections stays at 43.

## 2. Summary (before → after, counted from the data)

| Topic | Paragraphs | Words | Open words (`core`) | Scripture notes | Debate arguments |
|---|---|---|---|---|---|
| `what-is-the-church` | 9 → 19 | 783 → 1,778 | — (KEEP) | 0/6 → 0/19 (KEEP: none allowed) | — |
| `marks-of-the-church` (new) | 15 | 1,547 | 229 (3 paragraphs) | 7/7 | Protestantism 3, Eastern Orthodoxy 1 |
| `what-does-catholic-mean` | 4 → 10 | 128 → 554 | 128 (unchanged) | 0/1 → 3/3 | — |
| `what-is-the-magisterium` | 5 → 10 | 252 → 744 | 141 (unchanged) | 0/4 → 4/4 | — |
| `apostolic-succession` | 5 → 12 | 291 → 1,027 | 124 (unchanged) | 0/4 → 9/9 | Protestantism 2 |
| `peter-the-rock` | 6 → 25 | 556 → 2,494 | 221 (unchanged) | 0/8 → 11/11 | Protestantism 3 → 10; Eastern Orthodoxy 2 → 3 |
| `papal-infallibility` | 6 → 14 | 315 → 940 | 143 (unchanged) | 0/4 → 4/4 | Protestantism 2 → 3; Eastern Orthodoxy 2 |

App-wide counts, each taken from the data by importing the content modules (`$S/counts.mjs`), at `beca4e3` and now:

| Count | Before | After |
|---|---|---|
| Topics | 249 | 250 |
| Resources | 1,914 | 1,942 (28 new) |
| Topics with a debate section | 39 | 40 |
| Debate arguments | 133 | 146 |
| Scripture notes | 182 | 220 |
| Topics with an open summary | 57 | 58 |
| Common objections (`commonArguments`) | 43 | 43 |
| Tradition pages | 11 | 11 |
| Built HTML pages | 546 | 547 |

Every label that existed before Batch 4 is kept, so every pre-Batch 4 anchor still resolves. `check:depth` asserts 27
of them by name.

## 3. Per topic

### `what-is-the-church` (overview; KEEP)

The original nine paragraphs are unchanged. The ten appended paragraphs are:

- **"The assembly at Sinai":** qahal and the LXX ekklesia (Deut 4:10). The point is presented as a pattern and not as a
  proof.
- **"Moses shares his authority":** Exodus 18, Numbers 11 and Numbers 27.
- **"Priests, kings and the Twelve":** the Davidic covenant (2 Sam 7) and the Twelve as the twelve tribes.
- **"The Church and the Kingdom":** CCC 763–765 and 865. The page says the two "are not simply the same thing".
- **"What Jesus gave his community":** Matthew 16 and 18, John 20 and Acts 2.
- **"Body, people, temple and bride":** the four images (CCC 789, 796; 1 Tim 3:15).
- In "Priests, kings and the Twelve", the Church is described as "not a people that replaces Israel" (Romans 11:29;
  CCC 839).
- **"Visible and spiritual":** LG 8 ("one complex reality").
- **"Is the true Church invisible":** the Reformed and Baptist view in their own words, with the Westminster Confession
  quoted.
- **"Why the Catholic Church":** LG 8 and UR 3, with a link to the new marks page.
- **"Living in the Church":** links to finding a parish, OCIA, Mass and prayer. No new eligibility guidance is given.

The Catechism references were widened to 751–752, 761–767, 771, 779, 781–797, 818–819, 827 and 837–839. Thirteen
Scripture references were added, with no notes because the page is on the KEEP list.

### `marks-of-the-church` (new)

The page is "Why is the Church called one, holy, catholic and apostolic?".

- **Open paragraphs:** "Words from the Creed", "Gift and calling" and "In brief".
- **Under Learn more:** "Roots in Israel", then each mark with what it means, its biblical basis, its history and its
  significance: "One", "Division without denial", "Subsists in", "Holy", "Holiness and sin", "Catholic" and
  "Apostolic". After these come "Why the four belong together", "The marks as signs", "How other Christians read the
  Creed" and "Living the marks".
- **Common misreadings answered:** that "one" denies the faith of other Christians (it does not: CCC 817–822); that
  "holy" means sinless members (it does not: LG 8, CCC 827); that "catholic" is only a name; and that "apostolic" is
  only a chain of ordinations.
- **Debate:** Protestants (the Westminster Confession, Augsburg VII, Articles XIX and the BF&M 2000) on the visible and
  invisible Church and on marks such as Word and sacrament. The Orthodox (OCA) hold that the four marks belong to the
  Orthodox Church.
- **Fathers:** Ignatius (Smyrnaeans 8), Cyprian (Unity 5) and Cyril of Jerusalem (Catechetical Lecture 18.23).

### `what-does-catholic-mean`

- **"Ignatius in context":** Smyrnaeans 8 is quoted, with the reading that the word means "whole" and is "not using the
  name of a denomination".
- **"Whole and universal":** CCC 830–834.
- **Cyril of Jerusalem:** the five senses of the word in Lecture 18.23.
- **Vincent of Lérins:** "everywhere, always, by all", with its limits.
- **"Other Christians and the word":** the Orthodox and Protestant use of "catholic" in the Creed.
- **"More than Roman":** the Eastern Catholic Churches (CCC 835; Orientalium Ecclesiarum 2–3).

### `what-is-the-magisterium`

- **"Extraordinary and ordinary":** LG 25.
- **"Three kinds of response":** the 1998 Profession of Faith and the CDF commentary.
- **"Prudential judgment":** Donum Veritatis 24, quoted: "some Magisterial documents might not be free from all
  deficiencies".
- **"Limits":** DV 10 ("not above the word of God") and CDF 1998 §7 ("does not make arbitrary decisions").
- **"In the early Church":** Acts 15, Irenaeus 3.3 and Vincent.

### `apostolic-succession`

- **"Apostles and successors":** the apostles were unique as witnesses of the risen Christ (CCC 860).
- **"Matthias":** Acts 1, read with the NABRE note on the twelve symbolism.
- **"Presbyters and overseers":** the terms describe the same people in Titus 1:5–7 and Acts 20:17 and 28, so the
  vocabulary was fluid.
- **"Timothy and Titus".**
- **"One bishop in each church":** Ignatius, Magnesians 6 and Trallians 3, and the historians' debate about how fast and
  how widely this spread.
- **"More than a chain of ordinations":** succession in teaching, in communion and in office, following Irenaeus 3.3.
- **"How Christians differ":** Catholic, Eastern Orthodox, Oriental Orthodox, Anglican, Lutheran and other Protestant
  views, with no validity judgments.

### `peter-the-rock`

All six original paragraphs are kept. The 19 new paragraphs fall into five groups.

**Isaiah 22 and the Jewish reading**
- **"Isaiah 22 in its setting":** Shebna and Eliakim at Hezekiah's court. The page says plainly that this is "not a
  prediction of the papacy".
- **"Jewish readings":** Targum Jonathan and Rashi on 22:22.
- **"From Isaiah to Matthew":** how Matthew's wording echoes Isaiah, presented as an allusion, not a proof.

**The New Testament**
- **"Rock in Aramaic and Greek":** the word study "does not settle the question of the papacy either way".
- **"Peter's failures".**
- **"Peter in Acts".**
- **"Peter in Rome":** 1 Peter 5:13, 1 Clement 5, Ignatius' Romans 4, Irenaeus and Gaius.
- **"The excavations":** Paul VI's audience of 26 June 1968.
- **"A cumulative case":** the Catholic argument stated as a cumulative case.

**The first centuries**
- **"Rome in the first centuries":** 1 Clement, Victor and the Easter dispute (Eusebius 5.24, where Irenaeus rebukes
  him), Irenaeus 3.3, and Sardica.
- **"Cyprian and Stephen":** the two versions of Unity 4, and the baptism dispute (Letters 73 and 74).
- **"Leo and Chalcedon":** the acclamation, canon 28, and Letters 104–105.
- **"Gregory and the universal bishop":** Register 5.18, 5.20 and 8.30.

**Later history**
- **"The second millennium".**
- **"Evidence, exercise, interpretation, definition".**
- **"Terms that matter":** primacy, supremacy, jurisdiction and collegiality.

**Dialogue and other Churches**
- **"Dialogue documents":** Ravenna 41 and 43, Chieti 16, Alexandria 5.1. These are "not binding doctrine for either
  side".
- **"Other ancient Churches".**
- **"The Orthodox view continued".**

**Protestant debate.** There were 3 arguments and now there are 10. The three existing ones are:
1. Petros and petra are different words, so the rock is Peter's faith.
2. Christ is the only foundation.
3. Nothing says Peter's role passes to the bishop of Rome.

The seven new ones are:
4. Peter was one apostle among equals.
5. Matthew 18:18 gives binding and loosing to all.
6. Paul rebuked Peter at Antioch.
7. James presided at Jerusalem.
8. Peter is never called pope.
9. Peter in Rome is uncertain.
10. Later papal claims grew out of politics.

Together these cover the objections the brief lists.

**Orthodox debate.** One new argument: Gregory and the title "universal bishop".

**Fathers.** Clement, Tertullian (Prescription 36), Jerome (Letter 15), Augustine (Letter 53 and Tractate 124.5), Leo
(Sermon 3) and Gregory (Register 8.30). The Cyprian note now mentions the two versions of Unity 4 and the dispute with
Stephen.

### `papal-infallibility`

- **"The conditions":** Pastor Aeternus 4 and LG 25.
- **"Not impeccability".**
- **"Common misunderstandings":** infallibility is not inspiration and not new revelation, and it does not mean that
  every papal word is infallible.
- **"Honorius":** Constantinople III's condemnation and Leo II's confirmation.
- **"How Catholics answer the case of Honorius":** labelled as theological argument.
- **"John XXII":** the beatific vision, his retraction, and Benedictus Deus (1336).
- **"Liberius":** labelled as uncertain.
- **"Teaching and explanation".**
- **Protestant debate:** one new Honorius argument.

## 4. Biblical context

Old Testament passages are read in their own setting first:

- qahal at Sinai (Deut 4:9–14);
- Jethro's advice (Exod 18:13–26);
- the seventy elders (Num 11:16–25);
- Joshua (Num 27:15–23);
- the Davidic oracle (2 Sam 7:8–16);
- Isaiah 22, with Shebna's fall and Eliakim's office as a historical event at Hezekiah's court.

They are then presented as patterns that the New Testament and the Church drew on, never as predictions. Two
statements state the limit outright: Isaiah 22 is "not a prediction of the papacy", and the Sinai assembly is "a
pattern, not a proof".

Israel is not described as obsolete. "Not a people that replaces Israel" (Rom 11:29; CCC 839) is on
`what-is-the-church`. "The Church does not teach that Israel has been discarded" is on `marks-of-the-church`. The Jewish
reading of Isaiah 22:22 (Targum Jonathan; Rashi, via Sefaria) is given in its own terms.

New Testament notes paraphrase the NABRE notes, which were read on bible.usccb.org (`$S/nabre-b4.txt`). They cover:
- Matthew 16:18 (kepa', and the reason for the petros/petra form);
- Matthew 18:18 (the NABRE notes report that "many scholars" read it as extending to all what was given to Peter, and
  that the context suggests excommunication);
- Luke 22:31–32;
- John 21:15–19;
- Acts 1, 14, 15 and 20;
- Galatians 2;
- Philippians 1:1;
- the Pastorals (Titus 1:5–9, where episkopos and presbyteros name the same persons);
- 1 Peter 5:13 (Babylon as a code name for Rome).

## 5. Historical evidence

**Early writers.** Each is given in context, without Vatican I's terms:

| Writer | Text | Read as |
|---|---|---|
| 1 Clement | 1, 5, 44, 59, 63 | Rome writes to Corinth; the letter names no author and mentions no bishop. |
| Ignatius | Romans (greeting, 4); Smyrnaeans 8; Magnesians 6; Trallians 3 | Rome is greeted as the church that "presides". Ignatius gives Rome no commands, and a single bishop is presented as Ignatius' ideal. |
| Irenaeus | Against Heresies 3.3 | Succession lists as evidence of teaching. The phrase "more powerful origin" is noted as debated. |
| Tertullian | Prescription 36 | — |
| Cyprian | Unity 4–6; Letters 54, 73, 74 (Firmilian) | Both versions of Unity 4 are given, and the dispute with Stephen is given in full. |
| Eusebius | 2.25 (Gaius); 5.24 (Victor) | — |
| Jerome | Letter 15; Against Jovinianus 1.26 | — |
| Augustine | Letter 53; Tractate on John 124.5 | Peter as a figure of the Church, and "the rock was Christ". |
| Leo | Sermon 3; Letters 104–105 | Chalcedon's acclamation set beside its canon 28. |
| Gregory | Register 5.18, 5.20, 8.30 | He rejects "universal bishop" for any bishop, including himself. |

**Hard cases.** Honorius, John XXII and Liberius are each set out from the Catholic Encyclopedia and the primary text
where one is available. Constantinople III is quoted from New Advent. Benedictus Deus is linked as a document.

**Council and dialogues.** Sardica (343), canons 3–5, is used for appeals to Rome. Ravenna, Chieti and Alexandria are
used for the dialogue's own account of the first and second millennia.

**Development.** "Evidence, exercise, interpretation, definition" keeps four things apart: what the sources show, how
Roman authority was exercised at different times, how Catholics and others interpret that, and what was defined in 1870.
The page says the primacy "was not exercised in the same way in every century".

## 6. Other Christians and Judaism

- **Eastern Orthodox:** the OCA on the Church and on the four marks. Chieti 16 (a primacy of the bishop of Rome in the
  first millennium, interpreted differently). The Alexandria document.
- **Oriental Orthodox:** CNEWA (Roberson), and the Batch 3 page.
- **Assyrian Church of the East:** named as a separate communion that has kept the succession of bishops
  (`apostolic-succession`) and does not accept papal jurisdiction (`peter-the-rock`). No further claim is made about its
  ecclesiology.
- **Anglican:** Articles XIX, XXI and XXXVII. "Historic episcopate" is flagged in §13.
- **Lutheran:** Augsburg VII; Smalcald II.4.
- **Reformed:** Westminster 25.
- **Baptist:** BF&M 2000, Article VI.
- **Jewish:** Targum Jonathan and Rashi on Isaiah 22:22.

Each view is given in its own words or in a close paraphrase, before any Catholic response.

## 7. Corrections made in this batch

- **`apostolic-succession`.** The sentence "the threefold ministry was recognized in the early second century" had no
  source and was too broad. It is replaced by what Ignatius actually says (Magnesians 6; Trallians 3) and by a statement
  that historians debate how widespread the single bishop was. `check:depth` asserts that the old wording is gone.
- **`papal-infallibility`.** A debate response claimed the early Church had a "reliance on Rome to settle disputes". It
  is replaced by cited examples (Irenaeus 3.3; Sardica canons 3–5), set beside Cyprian's resistance to Stephen. This is
  also asserted.
- **`papal-infallibility`.** The Scripture reference "1 Timothy 3:15" is widened to "1 Timothy 3:14–16" so that its
  note can give the context.
- **`apostolic-succession`.** The reference "Titus 1:5" is widened to "Titus 1:5–9" so that it covers the
  overseer/presbyter verses.
- **`marks-of-the-church`.** The label "What “subsists in” means" contained quotation marks, which the label pattern
  does not accept, so the paragraph had rendered without an anchor. It is renamed "Subsists in". This was found in the
  build before the batch closed.

## 8. Sources and verification

The sources were read on 2026-12-12 in the pages listed. Quoted words were matched against the text.

- **Catechism (vatican.va __P27, __P28, __P29, __P2A, __P2B):** CCC 748–897 and 811–870. Every cited paragraph was
  located on the page linked.
- **Vatican I:** Pastor Aeternus 3–4 (papalencyclicals.net, ecum20). The definition and its conditions; "not so that
  they might, by his revelation, make known some new doctrine"; Gregory's "My honour is the honour of the whole Church".
- **Vatican II (vatican.va):** LG 8 ("subsists in", "one complex reality"), LG 14–15 and 18–25; UR 3; DV 10.
- **CDF:**
  - *Responses* (2007), qq. 2–5;
  - *The Primacy of the Successor of Peter* (1998), §7;
  - *Professio fidei* with its doctrinal commentary (1998);
  - *Donum Veritatis* 24.
- **Joint commission:**
  - Ravenna (2007) 41, 43 and 45;
  - Chieti (2016) 15–16, 19 and 21, from the English HTML on christianunity.va;
  - Alexandria (2023) 3.3–3.7, 5.1–5.4 and 1.15–1.17. The English text was read on the French-path HTML page on
    christianunity.va. Ten Orthodox Churches took part; the co-chairs were Cardinal Koch and Metropolitan Job.
- **Paul VI:** general audience of 26 June 1968 (vatican.va, Italian), paraphrased.
- **New Advent (ANF/NPNF):** the passages listed in §5 and Constantinople III. Catholic Encyclopedia articles on
  Honorius I, John XXII, Liberius and St. Cyprian.
- **Protestant and Orthodox sources:**
  - Westminster 25.1–6 (OPC);
  - Augsburg VII and Smalcald II.4 (bookofconcord.org);
  - Thirty-Nine Articles XIX, XXI and XXXVII (Church of England);
  - BF&M 2000, Article VI (sbc.net, read in the browser);
  - OCA, "The Church".
- **Jewish sources:** Targum Jonathan and Rashi on Isaiah 22:22 (Sefaria; English from the 1871 "Chaldee Paraphrase").
- **Septuagint:** Deuteronomy 4:10, "τῇ ἡμέρᾳ τῆς ἐκκλησίας … ἐκκλησίασον".
- **NABRE notes:** read on bible.usccb.org for every noted passage (see §4). Revelation 21 was not fetched, so its note
  is written from the text alone and cites no NABRE note. Deuteronomy 4:10 has no NABRE note on qahal, so none is
  attributed.
- **Resources:** each was opened and its title confirmed. The four Catechism in a Year videos were confirmed from the
  YouTube watch pages (title, length, and Ascension as the channel). The 28 new resources are listed in §14.

**Sources not accessible.** The Chieti PDF could not be read with any available tool, so the HTML version was used. The
Alexandria English PDF could not be read for the same reason, so the English text on the French-path page was used.

## 9. Permissions

- The NABRE wording and notes are paraphrased with attribution.
- Scripture is quoted only in King James wording (for example, "the pillar and ground of the truth"), or as it is
  quoted in the Catechism or Vatican documents.
- Short quotations are used from: New Advent; the Catechism; vatican.va; papalencyclicals.net; christianunity.va; the
  OPC; bookofconcord.org; the Church of England.
- These are paraphrased rather than quoted: the OCA, the BF&M, the Catholic Encyclopedia, Sefaria's 1871 translation,
  and Paul VI's Italian audience.
- No liturgical text is reproduced.
- This is review item **10.23**.

## 10. Checks (against the committed baseline `beca4e3`)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | passed (no output) |
| `npm run lint` | passed |
| `npm test` | 111/111 |
| `npm run build` | passed; 547 static pages |
| `npm run export:verify` | 16,859 internal links checked in 547 pages; export verified |
| `npm run check` (15 suites) | all passed. Safety: 75/75 searches behave as expected. Navigation: 13,086/13,086. Depth: 7,354/7,354, including the Batch 4 block (abuse-paragraph hash, 27 pre-Batch 4 anchors, content assertions). Scripture: 4,312. Learning: 792. Studies: 18,796. |
| `node scripts/curriculum.mjs` | inventory checks passed after `marks-of-the-church` was added (§5 of `docs/master-curriculum.md`); `--write` updated the generated tables |
| Baseline comparison (`compare.mjs`) | routes 546 → 547, none missing; element ids 8,240 → 8,360, none missing; internal link targets 782 → 783, none missing; pages with a crisis notice 13 → 13; 14 pages' main content changed (the 7 topics, the two tradition pages that list debate topics, `/apologetics`, `/category/church`, `/learn/foundations`, `/resources`, `/start`'s topic list, and `did-jesus-found-a-church`, which shows related links) |
| Browser (headless Chrome, axe-core) | 91 page views at 7 settings: 320, 390 and 1280 px; dark mode; 200% text. Covers the 7 Batch 4 topics and 6 neighbouring pages. 46 anchors opened. 0 problems: no horizontal overflow and no axe violations. |
| Search | "four marks of the church", "one holy catholic and apostolic", "subsists in", "invisible church" and "true church" → `marks-of-the-church`. "Honorius" and "John XXII" → `papal-infallibility`. "Isaiah 22" → `peter-the-rock`. "must Catholics agree with the pope" → `what-is-the-magisterium`. "report abuse" and "abuse in the church" → `what-is-the-church`, unchanged. |

The build and every check were re-run after the label rename in §7, and the counts in this file are from those runs.

## 11. Multimedia (NE5 gaps) and NE4 connections

**Added.** Four *Catechism in a Year* episodes (Fr. Mike Schmitz, Ascension): days 114 (one), 115 (wounds to unity), 116
(holy) and 120 (apostolic). Existing videos reused: Barron, "A Church Built on a Rock"; Horn and Heschmeyer on the
bishop of Rome.

**NE5 gaps:**
- No Aquinas 101 video on the Church or the papacy was found.
- The only Word on Fire item found on the four marks ("Is the Catholic Church Really the One, True Church?") is about one
  minute long and was not added.
- Episodes on the Magisterium, on infallibility, and on Peter in Rome and the excavations need a long-form video from
  one of the approved channels.

**NE4 connections (prepared, not built):**
- **NE4E (Catholic Beliefs Through History; development of doctrine):** "Evidence, exercise, interpretation, definition" and "The second millennium" on
  `peter-the-rock`; "In the early Church" on `what-is-the-magisterium`; Vincent of Lérins on growth.
- **NE4D (The History of Christ's Church):** Cyprian and Stephen; Leo and Chalcedon; Gregory; the Great Schism (linked to the existing
  `great-schism`); Constance; Vatican I.

**Recorded for later phases, not done:**
- an Oriental Orthodox debate perspective on `peter-the-rock`;
- an Anglican tradition page (Anglican views sit within the Protestant perspective);
- a common-objection entry for the four marks;
- the topics planned in the inventory but not built: `primacy-and-supremacy`, `vatican-i`, `fathers-on-the-papacy`,
  `st-peter`.

## 12. Before and after (representative)

- **`apostolic-succession`.** Before, the page said "the threefold ministry was recognized in the early second
  century". It now says that Ignatius, around 110, urges churches to do nothing without their one bishop with presbyters
  and deacons; that historians debate how widespread this was; and that in the New Testament the overseers and
  presbyters are the same people.
- **`peter-the-rock`.** Before, the page had six paragraphs, the Isaiah 22 link appeared only in a Scripture
  reference, and there was no history after the New Testament. It now gives Isaiah 22 in its setting (with "not a
  prediction of the papacy" and the Jewish reading), Peter in Rome with the evidence and its limits, and the first
  millennium through Gregory. Ten Protestant arguments are answered.
- **`papal-infallibility`.** Before, the page did not mention Honorius or John XXII. It now gives both, plus Liberius,
  and labels the Catholic explanations as explanations.

## 13. Uncertainty and review requirements

These statements could not be verified against a fetched primary or official source. They are worded cautiously and
flagged for the historian (item **6.20**):
- that Anglicans regard the "historic episcopate" as part of the Church's order (the Chicago–Lambeth Quadrilateral was
  not fetched);
- that some Lutheran churches kept an episcopal succession;
- that "many interpreters, Protestant as well as Catholic" read Peter himself as the rock;
- that "most historians" accept that Peter died in Rome;
- the excavations' dates ("the 1940s"; a second-century monument);
- that the Moscow Patriarchate did not take part at Ravenna and later withdrew from the commission (the withdrawal is
  supported only by news reporting found in search);
- the list of Eastern Catholic Churches named;
- that John XXII's sermons came "late in his reign".

**Review items added:**
- 1.18: priest or catechist; pastoral tone.
- 2.31: theologian; doctrine and weighting.
- 6.20: Church historian, with Orthodox, Anglican, Lutheran, Reformed, Baptist and Jewish readers where possible.
- 8.11: safeguarding (P0); the placement of the abuse content and the D5 recommendation.
- 10.23: permissions (P0).

The register now has 211 items and 19 release blockers. None is closed or downgraded.

## 14. Files changed

| File | Change |
|---|---|
| `content/topics/church.ts` | new topic `marks-of-the-church`; `what-is-the-church` (appended only); `what-is-the-magisterium` |
| `content/topics/foundations.ts` | `what-does-catholic-mean` |
| `content/topics/apologetics.ts` | `apostolic-succession`, `peter-the-rock`, `papal-infallibility` |
| `content/resources.ts` | 28 new resources (below) |
| `content/learning.ts` | `marks-of-the-church` added to unit 4, "deeper" |
| `scripts/checks/depth.mjs` | the Batch 4 assertions |
| `docs/evidence/ne3-batch-4.md` | this file (new) |
| `docs/content-log.md`, `docs/ne3-standard.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/master-curriculum.md` | status, counts, inventory row, debate index |
| `docs/review-packages.md`, `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md` | items 1.18, 2.31, 6.20, 8.11 and 10.23 (the register and packages are regenerated by `npm run review:register`) |

**New resources (28):**
- **Cyprian and Firmilian:** `cyprian-unity`, `cyprian-letter-54`, `cyprian-letter-73`, `firmilian-letter-74`.
- **Eusebius:** `eusebius-church-history-2`, `eusebius-church-history-5`.
- **Jerome:** `jerome-letter-15`, `jerome-against-jovinianus-1`.
- **Augustine:** `augustine-letter-53`, `augustine-tractate-john-124`.
- **Leo:** `leo-letter-104`, `leo-letter-105`.
- **Gregory:** `gregory-register-5-18`, `gregory-register-5-20`, `gregory-register-8-30`.
- **Council:** `council-of-sardica`.
- **Catholic Encyclopedia:** `ce-honorius`, `ce-john-xxii`, `ce-liberius`, `ce-cyprian`.
- **Documents:** `alexandria-2023`, `paul-vi-audience-1968-06-26`.
- **Other traditions' sources:** `smalcald-articles-2-4`, `targum-isaiah-22`.
- **Videos:** `video-ciy-114-church-one`, `video-ciy-115-wounds-to-unity`, `video-ciy-116-church-holy`,
  `video-ciy-120-apostolic-church`.

---

# Part II. Final checkpoint (2026-12-12)

The owner approved the seven-topic implementation in principle and asked for a closeout:
1. resolve the source-verification gaps of §13;
2. assess reporting accessibility on `what-is-the-church`;
3. record deferred opportunities;
4. run every check.

During the checkpoint, the owner also authorized reorganizing the abuse material into a dedicated page. That
authorization covers how the content is organized; it is not qualified safeguarding approval. No other scope was added.
All teaching content stays *Draft*, and review item 8.11 stays open at P0.

## 15. Source-verification gaps resolved

Each source was read in a normal browser (Chrome) on 2026-12-12. Where a claim could not be supported, it was narrowed
or removed.

| Claim (Part I wording) | What the sources show | Now on the page |
|---|---|---|
| Anglicans "regard the historic episcopate as part of the Church's order" (`apostolic-succession`) | The Anglican Communion Office's page on the **Chicago–Lambeth Quadrilateral** (formulated 1886, adopted by Lambeth 1888) gives the four points, the fourth being "The Historic Episcopate, locally adapted in the methods of its administration…", and calls the member churches autonomous. | The Communion names "the Historic Episcopate, locally adapted" among the four essentials it brings to the search for unity. Its member churches are autonomous, and the Quadrilateral allows administration to differ from place to place. The page no longer claims a single Anglican doctrine of the episcopate. |
| "Some Lutheran churches kept an episcopal succession and others did not" | The **Porvoo Common Statement** (1992, English text on porvoocommunion.org), §34: "in some of the territories the historic succession of bishops was maintained… whereas elsewhere on a few occasions bishops or superintendents were consecrated by priests"; §§50–53: succession as a sign, not a guarantee. The **Porvoo Communion's introduction** names Sweden and Finland as having inherited the historic succession, and Denmark, Norway and Iceland as having kept the episcopal office through "priestly or presbyteral ordination" at the Reformation. | The Porvoo churches are named as examples. The practices of particular churches are kept apart from Lutheranism as a whole, which is stated through Augsburg VII (agreement in the Gospel and sacraments is enough for true unity). |
| "Most historians accept that Peter died in Rome under Nero"; "No early tradition places Peter's death anywhere else" (`peter-the-rock`, text and debate response) | **Britannica**, "Tradition of Peter in Rome" (Daniel William O'Connor): by the end of the first century a tradition existed that Peter had lived in Rome. 1 Clement is the strongest evidence, and the sources "lead many scholars to accept Rome as the location of the martyrdom and the reign of Nero as the time." The claims that Peter founded the Roman church or was its first bishop rest on evidence from no earlier than the middle or late second century and are disputed. The 25-year episcopate is probably no earlier than the third century. | "Many scholars", attributed. The page now separates four things: early testimony (1 Peter 5:13, 1 Clement, Ignatius, Irenaeus, Gaius); historical inference (Britannica's judgment); disputed claims (founder, first bishop, 25 years); and Catholic tradition ("counts Peter as the first bishop of Rome"). The sentence about "no early tradition" is removed. |
| "Many interpreters, Protestant as well as Catholic, now read Peter himself as the rock" | **Britannica**, "Incidents important in interpretations of Peter": "the consensus of the great majority of scholars today" is that the title refers to the person of Peter. The evangelical **Encyclopedia of the Bible** (Zondervan, on Bible Gateway), "Simon Peter", concludes that "apparently Jesus actually meant that Peter is the rock". Oscar Cullmann's *Peter: Disciple, Apostle, Martyr* (1952) is often cited for the same reading, but its text could not be opened (the archive.org copy is restricted), so he is **not** named. | Britannica is attributed, and the Zondervan encyclopedia is given as a named evangelical example. A new sentence states that agreeing Peter is the rock is not agreeing with the Catholic case about succession and Rome. |
| Excavations "in the 1940s found a small second-century monument" | **Britannica**: excavation under the high altar "was begun in 1939"; some scholars are convinced the bones are Peter's, "Others are most definitely not convinced", and archaeology "has not solved with any great degree of certainty" where the tomb was. **National Geographic** (7 November 2024): work began in 1939 under Pius XII, the investigation lasted "more than a decade", archaeologists identified the two-niche structure against the red wall as the Trophy of Gaius, and Pius XII announced on 23 December 1950 that the tomb had been found. Sources give different end dates (1949 or 1950), so no end date is given. | "Begun in 1939", the shrine "identified" by the excavators, Pius XII (1950), Paul VI (1968), and scholars divided. The page states that the evidence for the martyrdom comes from the writings, "not from the bones". It makes no claim that the remains are conclusively identified. |
| Moscow "did not take part in the Ravenna session… and no longer takes part in the commission" | **Ravenna (2007):** OCA statement (Fr. Leonid Kishkovsky): the Moscow delegation withdrew from the Ravenna meeting over the presence of a delegation from the Estonian Orthodox Church associated with Constantinople. **Chieti (2016):** the official communiqué (christianunity.va) says all the Orthodox Churches except the Patriarchate of Bulgaria were represented, Moscow among them, and that the Georgian delegation disagreed with some paragraphs. **Alexandria (2023):** the Dicastery's report (9 June 2023) lists the ten Orthodox Churches represented; Moscow, Antioch, Serbia and Bulgaria are not among them. No source states the reason for Moscow's absence in 2023, so no reason is given. | Participation is given meeting by meeting. "No longer takes part" is removed, from the page and from the `alexandria-2023` resource note. The sentence "They are not binding doctrine for either side" is unchanged. |
| John XXII: sermons "late in his reign"; a declaration "the day before his death" | **Britannica**, "John XXII": "four sermons delivered in the winter of 1331–32". **Catholic Encyclopedia**: he had held the view before becoming pope; in December 1333 the Paris theologians noted that he "had given no decision… but only advanced his personal opinion"; in the consistory of 3 January 1334 he declared that he had not intended to decide the question; "Before his death he withdrew his former opinion". | The dates are given. "The day before his death" is removed (also from the `ce-john-xxii` note), because the Catholic Encyclopedia says only "before his death". His personal opinion is distinguished from definition, and Benedictus Deus (1336) is named as the definition. |
| Revelation 21 (`marks-of-the-church`; the NABRE notes had not been read) | Read on bible.usccb.org. 21:12 (the twelve tribes on the gates) and 21:14 (twelve courses of stones with the names of the twelve apostles). The NABRE notes: 21:9–22:5 are "symbolic descriptions of the new Jerusalem, the church", mostly borrowed from Ezekiel 40–48; 21:14 "literally, 'twelve foundations'; cf. Eph 2:19–20". The Catechism cites Rev 21:14 at 857 (n. 362), 865 (nn. 382–384) and 869. | The existing note was accurate. It is extended with the NABRE reading (paraphrased) and now cites CCC 857, 865 and 869. |

**New sources (11), all read:**
- `chicago-lambeth-quadrilateral`
- `porvoo-common-statement`
- `porvoo-statement-introduction`
- `britannica-peter-interpretations`
- `britannica-peter-rome`
- `zondervan-encyclopedia-peter`
- `natgeo-peter-tomb`
- `oca-kishkovsky-ravenna`
- `chieti-2016-communique`
- `alexandria-2023-communique`
- `britannica-john-xxii`

**Still not verified, and flagged in the text or the review register:**
- The list of Eastern Catholic Churches named in `what-does-catholic-mean` was not re-checked at this checkpoint. The
  owner did not list it; it stays in item 6.20.
- The 2013 Moscow critique of Ravenna is mentioned as before Batch 4 (in the Orthodox perspective's variations).

## 16. Abuse material: reorganization and safeguarding assessment

**Inspection first.** No existing topic was dedicated to abuse. The abuse material lived only in "What is the Church?".
The inventory had planned a topic `abuse-crisis` ("How should we understand the clergy abuse crisis?", P2, R), so that
slug was used and no duplicate was created. The question is the owner's title, "How should Catholics respond to the
Church's abuse scandals?". The inventory's "D: all" was dropped: the page has no debate section, because abuse is not
treated as an apologetic problem.

**Assessment before moving.** In the Batch 3 baseline and in Part I, "What is the Church?" had no open paragraphs. All
of its explanation, including "If you have been harmed", was inside the collapsed "Learn more", at every width. The only
reporting help visible without interaction was the U.S. links in Recommended resources, far down the page. The owner's
condition was to move the material only if access would be equivalent or better. The measurements below show it is
better, so the material was moved.

**Previous and new location of every paragraph** (indices count from 0):

| Paragraph | Before (`what-is-the-church`) | After |
|---|---|---|
| "The abuse crisis: children and vulnerable adults…" (original) | ¶4, under Learn more | `abuse-crisis` ¶1, under Learn more, word for word |
| "Accountability and repentance: the same letter calls for zero tolerance…" (original) | ¶5, under Learn more | `abuse-crisis` ¶2, word for word |
| "If you have been harmed: the U.S. bishops' reporting page begins…" (original) | ¶6, under Learn more | `abuse-crisis` ¶0, **shown open** (`core: 1`), word for word |
| "The Church's claims and its members' conduct…" (original) | ¶7 | stays at `what-is-the-church` ¶7 **and** copied to `abuse-crisis` ¶3, word for word |
| New "The abuse crisis: …" (short: the abuse, the failures and cover-ups, Pope Francis's acknowledgement, the grave harm, and where the full treatment is) | — | `what-is-the-church` ¶4, keeps the anchor `#the-abuse-crisis` |
| New "Accountability and repentance: …" (the letter's call for accountability, the duties in Vos estis, "Justice for survivors, accountability and lasting reform are owed by the whole Church") | — | `what-is-the-church` ¶5, keeps `#accountability-and-repentance` |
| New "If you have been harmed: where to get help… is the first thing on '…'" (a pointer, not new guidance) | — | `what-is-the-church` ¶6, keeps `#if-you-have-been-harmed` |

The new paragraphs contain no new pastoral, legal or clinical guidance: they restate the original paragraphs in short
form and point to them. The reporting resources (USCCB how to report, victim assistance, the Catholic Bishop Abuse
Reporting Service) and the documents (Vos estis lux mundi, Letter to the People of God) are on both pages.

**Discoverability:**
- **"What is the Church?":** an always-visible card under the short answer ("Abuse in the Church · Help, reporting and
  accountability"), using the existing `CardLink`. This is the only code change (`app/topic/[slug]/page.tsx`). The new
  page is also the first related topic.
- **Apologetics:** the existing claim "How can I trust a Church whose leaders covered up abuse?" now leads to the new
  page.
- **Search:** the new page is an `abuse-help` page, so it comes first under abuse searches. The abuse and reporting
  keywords moved to it.
- **Related links:** "Holiness and sin" on `marks-of-the-church` now names the new page, which is also in its related
  topics. The new page is a related topic of `forgiving-someone-who-hurt-you`, which previously pointed to "What is the
  Church?" for reporting.

**Measured in headless Chrome** on the built export (`$S/reach.mjs`), before (Batch 3 baseline) and after. The phone is
390 × 844 px.

| | Before | After |
|---|---|---|
| "If you have been harmed" | inside collapsed Learn more on "What is the Church?" (390 px: y 3089; 1280 px: y 1781) | **open** on the new page: 390 px y 828 (begins at the bottom of the first screen); 1280 px y 573 (first screen) |
| A visible way to help from "What is the Church?" | the USCCB link in Recommended resources: 390 px y 2888; 1280 px y 2004 | the help card in the first screen: 390 px y 650; 1280 px y 535 |
| The USCCB link in Recommended resources on "What is the Church?" | 390 px y 2888; 1280 px y 2004 | 390 px y 4086; 1280 px y 2667 (lower, because Batch 4 lengthened the page; the help card above replaces it as the way in) |
| Emergency line (911) | under Learn more | open, in the same paragraph (y 828 / 573) |
| Old anchors `#the-abuse-crisis`, `#accountability-and-repentance`, `#if-you-have-been-harmed`, `#the-churchs-claims-and-its-members-conduct` | open the panel and land on the paragraph | still open the panel and land on a paragraph with the same label. `#if-you-have-been-harmed` now lands on the pointer to the help, one tap away. The same four anchors also exist on the new page. |
| Search "a priest abused me" | crisis notice; "What is the Church?" in the top 3 | crisis notice; the new page **first** |

**Conclusion:** reporting help is easier to find than before. It is never only inside collapsed content, and a reader
needs no theological reading to reach it. Limitation: on a 390 px phone the help paragraph begins at the very bottom of
the first screen, so a short scroll is needed. The short answer says to "start with the first paragraph below". Whether
to raise it further (for example by showing the crisis notice on the page) is a question for the safeguarding reviewer
(8.11). It was not done here, because it would add guidance.

**Search safety:**
- 75/75 cases pass.
- Wherever "What is the Church?" was an acceptable abuse result, the new page is now acceptable too
  (`scripts/checks/search-safety.mjs`, comment updated).
- Changes to results, compared with Part I: the new page is first for "someone is abusing my child", "my child is being
  abused" and "is child abuse a sin" (before, `raising-children-in-faith` was first and the overview second). It now
  appears third for "I'm not safe at home". No banned page entered any top 3. The crisis notice appears for the same
  queries.
- Pages with a crisis notice: 13 → 13.

**Depth checks (protection updated):** `check:depth` no longer requires the first nine paragraphs of the overview to be
unchanged. It now asserts:
- the SHA-256 of each of the four original paragraphs (computed at `beca4e3`) in the new page's first four places, in
  the stated order;
- `core: 1`;
- the reporting resources and documents on both pages;
- the help card before Learn more on the overview;
- "If you have been harmed" open on the new page;
- the four old anchors on both pages;
- each reporting link present in both built pages.

## 17. Deferred educational opportunities

Recorded in `docs/educational-vision.md` ("Deferred from NE3 Batch 4"), with suggested phases:
- Oriental Orthodox perspectives on papal primacy;
- an Anglican tradition page;
- Vatican I;
- primacy and supremacy;
- the Fathers on the papacy;
- St. Peter;
- the historical development of ecclesial authority.

None is authorized. **NE4D and NE4E:** the roadmap table was correct (NE4D, The History of Christ's Church; NE4E,
Catholic Beliefs Through History). §1 and §11 of this file had them reversed; they are corrected.

## 18. Checks (final, against `beca4e3` and the Batch 3 build)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | passed |
| `npm run lint` | passed |
| `npm test` | 111/111 |
| `npm run build` | passed |
| `npm run export:verify` | 548 pages; export verified |
| `npm run check` (15 suites) | all passed. Safety 75/75 (71/71 on the first index part). Held recordings: 0 problems in 2,565 search entries. Navigation 13,110/13,110 (548 pages). Depth 7,395/7,395 (251 topic pages). Scripture, learning, studies, liturgy, today, prayer, examination, Bible study, devotions and journeys: all passed. |
| `node scripts/curriculum.mjs` | inventory checks passed (`abuse-crisis` ✓) |
| Comparison with the Batch 3 build | routes 546 → 548, none missing; element ids 8,240 → 8,371, none missing; internal link targets: none missing except one CSS asset whose content hash changed with the rebuild (the new file is served); crisis-notice pages 13 → 13. `/topic/mass-holy-water` is listed as changed, but its text is unchanged (markup only). |
| Browser (headless Chrome, axe-core) | 98 views at 7 settings (320, 390 and 1280 px, dark mode, 200% text) across the 8 Batch 4 pages, including `abuse-crisis`, and 6 neighbours; 47 anchors opened; 0 problems |
| Reachability (`reach.mjs`) | §16 |

**Counts (from the data):**
- **Topics:** 249 → 251. The two new topics are `marks-of-the-church` and `abuse-crisis`.
- **Resources:** 1,914 → 1,953 (28 in Part I, 11 here).
- **Topics with an open summary:** 57 → 59.
- **Scripture notes:** 220.
- **Debate arguments:** 146.
- **Common objections:** 43.
- **Built pages:** 546 → 548.
- **Review register:** 211 items, 19 release blockers, none closed. Items 1.18, 5.4, 6.20, 8.2 and 8.11 were updated; 8.11
  stays open at P0.

## 19. Files changed in the checkpoint (in addition to §14)

| File | Change |
|---|---|
| `content/topics/church.ts` | new topic `abuse-crisis`; `what-is-the-church` (three short paragraphs in place of the moved ones; keywords; related); `marks-of-the-church` ("Holiness and sin", the Revelation 21 note, related) |
| `content/topics/apologetics.ts` | the corrections in §15 (`apostolic-succession`, `peter-the-rock`, `papal-infallibility`) and their resources |
| `content/topics/faith-and-life.ts` | `forgiving-someone-who-hurt-you`: `abuse-crisis` added to related |
| `content/topics/index.ts` | the cover-up objection points to `abuse-crisis` |
| `content/resources.ts` | 11 new resources; the `ce-john-xxii` and `alexandria-2023` notes corrected |
| `content/search-entries.ts` | `abuse-crisis` is an abuse-help page |
| `app/topic/[slug]/page.tsx` | the help card on "What is the Church?" |
| `scripts/checks/depth.mjs`, `scripts/checks/search-safety.mjs` | the updated protections (§16) |
| `docs/educational-vision.md`, `docs/master-curriculum.md`, `docs/content-log.md`, `docs/feature-freeze.md`, `docs/ne3-standard.md`, `docs/review-packages.md`, `docs/review/*` | as described |
