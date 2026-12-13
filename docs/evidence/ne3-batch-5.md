# NE3 Batch 5: Sacred Scripture and Tradition (2026-12-13)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed or created here is *Draft*. Nothing in this batch is qualified, human or ecclesiastical review, and no review
item or release requirement is closed or downgraded. The checks described below are automated checks only. Source
matching (reading a passage and confirming that the app's sentence agrees with it) is not qualified review.

**Baseline:** NE3 Batch 4 with its final checkpoint, approved by the owner and not yet committed (working tree on top of
`beca4e3`). Its production export was copied before any Batch 5 change and is the comparison baseline in §10.
Standard: `docs/ne3-standard.md`. Earlier evidence: `docs/evidence/ne3-batch-1.md` … `-4.md`.

**Scope (as approved):**
- Six topics deepened: `what-is-sacred-tradition`, `sola-scriptura`, `what-is-the-bible`, `inspiration-of-scripture`,
  `how-to-read-the-bible`, `salvation-history`.
- One new topic, authorized in the brief: "Biblical inspiration and inerrancy" (`inerrancy`, "Can the Bible contain
  errors?"), the slug already planned in `docs/master-curriculum.md` (P2), now marked built.
- One small correction outside the list, on `catholic-bible-books` (§7), because the canon paragraphs of
  `what-is-the-bible` would otherwise contradict it.
- Reused and linked, not rewritten: `divine-revelation`, `what-is-the-magisterium`, `papal-infallibility`,
  `understanding-the-four-gospels`, `catholic-bible-books` (apart from §7), `faith-and-science`.
- No other page was created. No destination, route, anchor or protected feature was removed. The abuse-crisis page, the
  help card, the open help paragraph and the reporting links are unchanged (§10).

## 1. Scope decisions

- **Placement.** The canon history went into `what-is-the-bible` rather than a new page, since the brief allowed only
  one new page. It is the doctrinal foundation for NE4C ("How We Got the Bible"), which was not started.
- **Development of doctrine** went into `what-is-sacred-tradition`. The inventory topic `development-of-doctrine`
  (P2) was not created (§11).
- **Inerrancy split.** `inspiration-of-scripture` keeps its seven paragraphs and its anchors, including its short
  inerrancy paragraphs. The full treatment is on `inerrancy`, and the older page points there. Nothing was removed.
- **`salvation-history`** now has its first two paragraphs open (`core: 2`; 177 words, under the 250-word limit). It is not a pastoral or crisis
  page, and the depth check allows it.
- **The PBC 2014 study** is available on vatican.va only in Italian. It was read there and is paraphrased. The app says
  in its own words that the study is not an official declaration of the Magisterium (its preface), and it gives no
  details from the study's treatment of particular books.
- **Genre examples.** Tobit and Jonah are presented only through the NABRE introductions, which the U.S. bishops
  publish. The text says genre is a scholarly judgment Catholics may weigh, and that the Church has defined the sense of
  very few texts (DAS 47).
- **Judaism.** The pages state that the Old Covenant has never been revoked (CCC 121), quote CCC 839 and cite PBC 2001
  §22. Second Temple "tradition of the elders" is distinguished from apostolic Tradition and is not equated with it.
  Typology is labelled as adding to the original sense, not replacing it.
- **Scripture wording.** The established rule was kept: NABRE text and notes are paraphrased with attribution.
  Scripture is quoted only where the King James wording is identical or is named, or where a Church document quotes
  it. One NABRE quotation from the first draft ("scripture cannot be set aside") was replaced by the King James
  wording, which is named as such. Four others were paraphrased before the build.

## 2. Summary (before → after, counted from the data and the build)

| Measure | Batch 4 baseline | Batch 5 |
|---|---|---|
| Topics | 251 | 252 (`inerrancy`) |
| Built pages (`export:verify`) | 548 | 549 |
| Topic pages with teaching shown open | 59 | 61 (`inerrancy`, `salvation-history`) |
| Scripture-note anchors in the built topic pages | 224 | 281 |
| Scripture notes in the data (`teaching.scripture[].note`) | 220 | 275 |
| Resources | 1,953 | 1,978 (25 new) |
| Common objections | 43 | 45 |
| Debate topics | 40 | 40; `sola-scriptura` gains an Eastern Orthodox perspective |
| Element ids across the export | 8,371 | 8,491 (none missing) |
| Distinct external links | 2,416 | 2,441 (none missing) |
| Review register | 211 items, 19 blockers | 214 items, 19 blockers, none closed |

**Paragraphs added, per topic:**
- `inerrancy`: 13 (new)
- `inspiration-of-scripture`: 7 → 11
- `how-to-read-the-bible`: 5 → 12
- `what-is-the-bible`: 6 → 16
- `what-is-sacred-tradition`: 7 → 18
- `sola-scriptura`: 6 → 12
- `salvation-history`: 8 → 12

Every Scripture reference on the seven topics now has a note.

## 3. Per topic

### `inerrancy` (new)
Open:
- "What the Church teaches" (DV 11; CCC 105–107; labelled as the Church's doctrine);
- "Why the kind of writing matters" (DV 12; CCC 109–110; Psalm 19; the two mistakes).

Learn more:
- "The wording of Dei Verbum 11": the translations, the Latin, PBC 2014 §63.
- "How far it reaches": PD 20 and the PBC. The scope of inerrancy is stated to remain a theological discussion, and
  the PBC study is not the Magisterium.
- "Not dictation": Luke 1:1–4, 1 Cor 1:16, the dictation language of Trent and PD, PD's account of inspiration, DV's
  "true authors".
- "Science and nature": PD 18, DAS 37.
- "History and the Gospels": CCC 126; the order of the temptations; the Nazareth episode with the NABRE note; DAS 38.
- "Kinds of writing": the NABRE introductions to Tobit and Jonah; DAS 47.
- "Hard passages": VD 42.
- "Copies and translations": Augustine, Letter 82.3; PD 20.
- "In the early Church": 1 Clement 45.
- "Other Christians": BF&M 2000; Westminster 1.5; OCA.
- "For your life": DV 13.

Five Scripture notes. Related: inspiration, reading, the Bible, the Four Gospels, faith and science, revelation, sola
Scriptura.

### `inspiration-of-scripture`
The seven original paragraphs are kept. One clause is added to "Without error", pointing to the new topic. New
paragraphs:
- "In the Old Testament": the prophetic formula, 2 Sam 23:2, Jer 36:4, VD 40, CCC 121.
- "2 Timothy 3:16 in context": Israel's Scriptures; theopneustos; the NABRE alternative translation; DV 11; 2 Pet 3:16.
- "In the early Church": 1 Clement 45; Dei Filius 2.
- "Inerrancy, in more depth" (pointer).

Notes on all six references, two of them new (2 Sam 23, Jer 36).

### `how-to-read-the-bible`
New paragraphs:
- "The literal sense is not literalism": CCC 116; PBC 1993 and Luke 12:35.
- "One event, four senses": Exodus 14; CCC 117; 1 Cor 10:6; Rev 15:2–3; the couplet attributed by the PBC to
  Augustine of Denmark.
- "Responsible, not arbitrary": ST I q1 a10 ad 1; CCC 117, 128.
- "Scholarship and faith": DAS 15–16, 35–38; PBC 1993 "indispensable" and its limits; VD 34–35.
- "Few verses are defined": DAS 47.
- "Reading the Old Testament": CCC 129; PBC 2001 §22.
- "With the Church's prayer": the Liturgical Bible Study, the Prayer Companion's lectio divina, VD 87.

Notes on five references (1 Cor 10 and Neh 8 are new). Barron's video and the USCCB lectio guide are added to the
resources.

### `what-is-the-bible`
New paragraphs:
- "A library of many kinds"
- "The Old Testament in its own right": CCC 121, 129; DV 15.
- "Scripture in Israel's life": Deut 6, Neh 8, Ps 119, Luke 4:16–21, Luke 24:44.
- "In the liturgy and in prayer": DV 21; VD 86–87; CCC 131.
- Six canon paragraphs:
  - "What the canon is" (Dei Filius 2);
  - "How Israel's Scriptures were gathered" (Schiffman; Jamnia; DV 22);
  - "How the New Testament was recognized" (2 Pet 3:16; the Muratorian Fragment; Eusebius 3.25; Athanasius 39; the
    Peshitta; labelled as historical summary);
  - "Councils and popes" (Hippo, Carthage, Augustine, Innocent I, labelled regional; Florence; Trent);
  - "Not Nicaea";
  - "Canons today" (OCA; the Ethiopian church and 1 Enoch).

Notes on seven references (four new).

### `what-is-sacred-tradition`
The seven original paragraphs are kept. New paragraphs:
- "In the Old Testament"
- "Handing on, in the New Testament": 1 Cor 11:23, 15:3–5, Acts 2:42, 2 Tim 1:13–14, 2:2.
- "Jesus and the tradition of the elders": Mark 7, with qorban; Luke 1:2.
- "Not every old practice is apostolic":
  - CCC 83, Basil, CCC 1579–1580;
  - Irenaeus 2.22.5 and 5.33.3;
  - Eusebius 3.39 on Papias.
- "In the early Church": 1 Clement 42; Irenaeus 3.3.1, 1.10; Tertullian, Prescription 13, 19, 37.
- "Evidence Protestants cite": Cyril 4.17, Athanasius 1.3, Augustine DD 2.9 and Vincent 2.5, each with its context.
- "Scripture, Tradition and the Magisterium": DV 10; CCC 85, 91–93; DV 12, 23; links to the Magisterium and
  infallibility pages.
- "How doctrine develops": DV 8; Vincent 23; Dei Filius 4; Nicaea, Chalcedon, Lateran IV, Trent, Vatican I; labelled
  as teaching plus historical summary.
- "Development or invention": Newman, labelled as theology and not defined teaching.
- "Other traditions": OCA; the Oriental Orthodox.
- "For your life": John 16:13.

Notes on ten references (six new).

### `sola-scriptura`
The six original paragraphs are kept. New paragraphs:
- "What the Reformers meant": WCF 1.6, 1.7, 1.10; the Formula of Concord; Articles 6 and 20; Second London 1.1;
  BF&M.
- "Sola, not solo": Mathison.
- "Scripture's own claims": 2 Tim 3, John 10:35, Acts 17:11. The page says no single verse settles it.
- "Inspiration and authority": 1 Thess 2:13; John 16:13.
- "Who interprets": WCF 1.9; 2 Pet 3:16; Vincent 2.5; DV 10; WCF 31.3.
- "Tradition and the word": DV 10; CCC 81, 83; WCF 1.6.

Debate:
- the Protestant perspective's sources now include the Anglican, Baptist (1689) and BF&M texts;
- a new Eastern Orthodox perspective from the OCA, with one argument and a Catholic response.

Notes on nine references (four new).

**Circularity.** No paragraph argues "the Church is infallible because Scripture says so, and Scripture is known
because the Church says so". The Catholic case is presented as cumulative and historical, and each Protestant reply
is given.

### `salvation-history`
`core: 2`. New paragraphs:
- "Israel's worship remembers": Deut 26:5–9; Exod 12:14, 26–27; CCC 1093–1095, 1363.
- "The prophets and the wisdom books": Hosea 11, Isaiah 40, Proverbs 8.
- "Figures of Christ, sorted": explicit New Testament typology is set apart from later traditional readings
  (Tertullian on Isaac), with the original sense of Gen 22:14.
- "Not a story of replacement": CCC 121, 839; Rom 11:29; PBC 2001 §22.

Notes on all 13 references.

## 4. Biblical foundations

**Old Testament:**
- Deut 6:4–9, 20–25 (the Shema; teaching children);
- Deut 26:5–9 (creed);
- Exod 12 (memorial);
- Neh 8:1–12 (reading with interpretation);
- Ps 19, 78, 119;
- 2 Sam 23:1–7; Jer 36:1–8;
- Hosea 11; Isaiah 40; Proverbs 8:22–31.

Each is read first in its own setting; Christian readings are labelled.

**New Testament:**
- Luke 1:1–4; Luke 4:16–30; Luke 24;
- Acts 2:42; Acts 8; Acts 17:10–12;
- 1 Cor 10:1–11; 1 Cor 11:2, 23; 1 Cor 15:1–8;
- 2 Thess 2:15; 1 Thess 2:13;
- 2 Tim 1:13–14, 2:2, 3:14–17;
- 2 Pet 1:16–21, 3:15–16;
- John 10:31–39; John 16:13; John 20:30–31;
- Mark 7:1–13; Hebrews 1:1–2, 4:12, 8.

Where the NABRE notes qualify a common proof-text, the note says so:
- 2 Pet 1:20–21 in context answers false teachers;
- Acts 2:42–47 is an idealized summary;
- 2 Thess 2:15 belongs with 2:2;
- 2 Tim 3:16 has an alternative translation.

## 5. Historical evidence

Early testimony, including difficult evidence:
- 1 Clement 42, 45 (c. 96);
- Irenaeus 1.10, 2.22.5, 3.3.1, 3.4, 5.33.3 (c. 180);
- Papias through Eusebius 3.39;
- Tertullian, Prescription 13, 19, 37 and Against the Jews 10 (c. 200);
- Eusebius 3.25 (c. 325);
- Cyril of Jerusalem, Lectures 4.17 and 5.12;
- Athanasius, Against the Heathen 1.3 and Festal Letter 39 (367);
- Basil 27.66 (already cited);
- Augustine, On Christian Doctrine 2.8–2.9 and Letter 82.3 (405);
- Jerome, preface to Judith (reported in the NPNF introduction);
- Vincent 2.5, 2.6, 23 (c. 434).

The canon:
- Schiffman on the stages of the Jewish canon, with no council at Yavneh;
- Muratorian Fragment;
- Hippo 393; Carthage 397/419; Innocent I 405;
- Florence 1442; Trent 1546;
- Nicaea's 20 canons;
- the Peshitta's 22-book New Testament;
- the Ethiopian wider canon.

Justin Martyr and Origen were read (First Apology; De Principiis preface) but are not cited, because the paragraphs
did not need them. Ignatius is cited on the Batch 4 pages, not here.

## 6. Other Christians and Judaism

- **Protestant:**
  - Lutheran: Formula of Concord, Epitome, Rule and Norm.
  - Reformed: Westminster 1.4–1.10, 31.3.
  - Anglican: Articles 6 and 20.
  - Baptist: Second London 1689, 1.1; BF&M 2000, Art. I.
  - The Reformed distinction of sola and solo: Mathison.
- **Eastern Orthodox:** OCA (Hopko) on Holy Tradition and on the Bible, including the wider Old Testament.
- **Oriental Orthodox:** the first three councils; primacy not accepted (prose only). The Ethiopian wider canon.
- **Assyrian Church of the East:** not discussed in this batch and not merged with either Orthodox family (§11).
- **Judaism:**
  - CCC 121 and 839; PBC 2001 §22;
  - Schiffman, a Jewish historian, on the Jewish canon;
  - the Shema and Passover, described as Jewish practice continuing today.

## 7. Corrections made in this batch

- `catholic-bible-books`, two places. Before: "the Septuagint, which contained these books (Dei Verbum 22)". DV 22
  does not say that. After: the Church adopted the Septuagint (DV 22), which, per Schiffman, included several books
  written in the Hellenistic period, and scholars still discuss what first-century Jews and Christians counted as
  Scripture.
- `inspiration-of-scripture`: no factual error was found. The new paragraph's first draft said Dei Verbum cites
  2 Sam 23:2. The DV text was searched and does not cite it, so the claim was removed before the build.
- A first-draft Scripture note gave a NABRE note's wording on 1 Cor 10:11 that had not been read. It was replaced
  before the build.

## 8. Sources and verification

The texts were downloaded or read in Chrome and searched for each claim. The local copies are in the session
scratchpad, not in the repository.

| Source | Where read | Used for |
|---|---|---|
| Dei Verbum 7–25 | vatican.va | DV 8–13, 15, 21–23, 25 |
| Catechism 66–141, 839, 1579–1580 | vatican.va (ENG0015) | quoted paragraphs |
| Providentissimus Deus 18–21 | vatican.va | science; copyists; dictation; faith and morals |
| Divino Afflante Spiritu | vatican.va | 15–16, 23, 35–38, 47 |
| Verbum Domini | vatican.va | 19, 34–35, 40–43, 52, 86–87 |
| PBC 1993 | Catholic Culture (vatican.va and EWTN copies failed) | historical method; literalism; Luke 12:35; the couplet |
| PBC 2001 | vatican.va | §22 |
| PBC 2014 (Italian) | vatican.va | preface; §63 |
| Dei Filius | papalencyclicals.net | ch. 2 (canon), ch. 4 (Vincent) |
| Trent, Session 4 | Hanover College | dictation; equal reverence |
| Nicaea's canons | New Advent | no canon list |
| Carthage 419, canon 24 | New Advent | list; "received from our fathers" |
| Fathers (§5) | New Advent | each passage cited |
| Aquinas ST I q1 a10 | New Advent | literal sense |
| Newman, Essay chs. 1, 5 | newmanreader.org | quotation; the notes |
| Westminster | opc.org | 1.4–1.10, 31.3 |
| Formula of Concord | bookofconcord.org | Epitome, Rule and Norm |
| Thirty-Nine Articles | churchofengland.org (Chrome) | 6, 20 |
| Second London 1689 | the1689confession.com | 1.1 |
| BF&M 2000 | bfm.sbc.net (Chrome) | Art. I |
| Mathison | solamedia.org (Chrome) | sola and solo; Oberman |
| OCA (Hopko) | oca.org | Holy Tradition; the Bible |
| Schiffman | cojs.org | the Jewish canon; Yavneh; the Septuagint |
| Britannica: Muratorian, Peshitta, Ethiopian Church | Chrome | dates; shorter NT; 1 Enoch |
| Catholic Encyclopedia, "Canon of the Old Testament" | New Advent | Innocent I (405) |
| NABRE text and notes | bible.usccb.org (Chrome) | every note in §4; the Tobit and Jonah introductions |
| Barron video | YouTube listing | title, presenter, length (459 s), date (2011-04-11) |

**Not relied on:**
- the Catholic Encyclopedia's account of Jamnia, which is dated;
- Britannica's AI summaries;
- the Gelasian/Damasus attribution.

## 9. Permissions

NABRE text and notes are paraphrased with attribution. Scripture quotations are limited to:
- wording identical in the King James Version ("the other scriptures"; "the temple of his body"; "the song of
  Moses"; "the tradition of the elders");
- the named King James wording "the scripture cannot be broken";
- Luke 12:35 as quoted by the PBC.

Short quotations come from:
- Church documents (DV, CCC, PD, DAS, VD, PBC 1993, 2001; Dei Filius);
- the NPNF and ANF translations on New Advent; Aquinas;
- the Westminster Confession, the Formula of Concord, the Articles, the 1689 Confession and the BF&M;
- Mathison ("solo scriptura" only);
- Schiffman ("no evidence at all");
- Britannica ("late second century" is paraphrased).

The PBC 2014 study and the OCA are paraphrased. Review item 10.24 asks a copyright reviewer to confirm.

## 10. Checks (against the Batch 4 approved build)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | passed |
| `npm run lint` | passed |
| `npm test` | 111/111 |
| `npm run build` | exit 0 |
| `npm run export:verify` | 549 pages; export verified |
| `npm run check` | exit 0: 75/75 and 71/71 safety searches; 18/18 support-level; 18,796 studies; 4,392/4,392 Scripture links; 13,134 navigation (549 pages); 7,760/7,760 depth |
| `node scripts/curriculum.mjs --write` | inventory checks passed; `inerrancy` ✓ |
| `npm run review:register` | 214 items, 19 release blockers |
| Export comparison (baseline copy) | routes 548 → 549, none missing; ids 8,371 → 8,491, none missing; external links none missing; crisis-notice pages 13 → 13. One CSS chunk was renamed by the build. Main content changed on 13 pages: the seven topics, `/category/bible`, `/apologetics`, `/apologetics/eastern-orthodoxy` (the new perspective), `/resources`, `/start` (the Tradition card's Catechism list) and `/` ("All 45 objections"). |
| Browser (headless Chrome, axe-core) | 98 views at 7 settings (320, 320 at 200% text, 390 dark at 200%, 390, 1024 at 200%, 1280, 1280 dark) on the eight Batch 5 pages and six others; 0 axe violations; 66 Scripture-note and Learn-more anchors open in view. On `/apologetics`, the overflow check flags the horizontally scrolling section tabs at 320 and 390. The Batch 4 build gives the same result, so this is pre-existing behavior of a scroll strip, not a regression. |
| Abuse protections | "What is the Church?": the help card is in the first screen at 390 and 1280; every abuse anchor opens and lands in view. `check:depth` re-asserts the four original paragraphs byte for byte on `abuse-crisis`, the open "If you have been harmed" paragraph and the reporting links on both pages. |

**Check changes:**
- `check:depth` gains Batch 5 assertions:
  - notes on every reference; anchors kept; open paragraphs; the new topic's sections;
  - doctrine distinguished from the PBC study and from theological discussion;
  - no Jamnia or Nicaea myth; the Septuagint hedge;
  - the Jewish-tradition distinction; Newman as theology; the Magisterium not a source;
  - the confessions cited from their own sources; typology labelled.
- `check:scripture` accepts chapter `0`, the USCCB address of a book introduction.

## 11. Multimedia (NE5 gaps) and NE4 connections

- **Added:** Barron, "Bishop Barron on How to Read the Bible" (listing verified; content not reviewed). Already in use
  and reused: Pitre on inerrancy; Ascension and Cavins on Scripture and Tradition; Barron on development of doctrine;
  Schmitz on praying the Bible; the Bible in a Year.
- **Gaps** (recorded in `docs/educational-vision.md`):
  - inerrancy and difficult passages (Word on Fire, Ascension);
  - Aquinas 101 on the senses of Scripture;
  - Pitre or Hahn on the canon or the Septuagint;
  - a second development-of-doctrine video;
  - a fair Protestant lecture on sola Scriptura.
- **NE4C foundation:** `what-is-the-bible` (canon), `catholic-bible-books`, `inspiration-of-scripture`, `inerrancy`.
  Manuscripts, textual criticism and translations are left to NE4C.
- **Deferred:**
  - `development-of-doctrine` and `lectio-divina` as topics;
  - Oriental Orthodox and Assyrian perspectives on Scripture and Tradition.

## 12. Before and after (representative)

- **`catholic-bible-books`.** Before: "The apostolic Church used the Greek Old Testament, the Septuagint, which
  contained these books (Dei Verbum 22)." After: the Church took the Septuagint as her own (DV 22); it included several
  books written in the Hellenistic period, though scholars still discuss what first-century Jews and Christians counted
  as Scripture.
- **`inspiration-of-scripture`, "Without error".** Before: the question of history and science "is taken up below".
  After: also "in more depth, in 'Can the Bible contain errors?'".
- **`salvation-history`.** Before: everything was under Learn more. After: "Creation and the Fall" and "Covenants"
  are open, and the new "Not a story of replacement" states CCC 121 and 839.
- **`sola-scriptura`.** Before: the Protestant view came from Westminster and the Formula of Concord only, and the
  questions of interpretation and of sola versus solo were not addressed. After: four confessional families, in their
  own words, plus a Reformed author's distinction.

## 13. Uncertainty and review requirements

- Whether the inerrancy page states the doctrine neither too narrowly nor too broadly; the weight given to PBC 2014
  (item 2.32).
- The genre presentation of Tobit and Jonah, and the Gospel-order examples (2.32).
- The historical account of the canon and the patristic texts, and their fairness to Protestants and the Orthodox
  (6.21).
- The Jewish material: a Jewish reader should check for supersessionism (2.32, 6.21).
- Copyright of the remaining quotations (10.24, P0).

New review items: 2.32, 6.21, 10.24. None was closed.

## 14. Files changed in Batch 5

- **Content:**
  - `content/topics/bible.ts` (new `inerrancy`; `inspiration-of-scripture`, `how-to-read-the-bible`,
    `what-is-the-bible`, `catholic-bible-books`);
  - `content/topics/church.ts`, `content/topics/apologetics.ts`, `content/topics/foundations.ts`;
  - `content/topics/index.ts` (two common objections);
  - `content/resources.ts` (25 resources).
- **Checks:** `scripts/checks/depth.mjs`, `scripts/checks/scripture-links.mjs`.
- **Docs:**
  - `docs/master-curriculum.md`, `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`,
    `docs/ne3-standard.md`, `docs/review-packages.md`;
  - generated: `docs/review/register.csv`, `docs/review/register.md`,
    `docs/review/packages/04-theology.md`, `07-history-and-interreligious.md`, `09-copyright-and-permissions.md`;
  - this file.
