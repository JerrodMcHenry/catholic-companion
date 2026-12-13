# NE3 Batch 3: The Eucharist and the Mass (2026-12-12)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed here remains *Draft*: nothing in this batch is qualified, human or ecclesiastical review, and no review item
or release requirement is closed or downgraded. The automated checks described below are automated checks only.

**Baseline:** `10c3cdb` (NE3 Batch 2 with its extension, approved and committed). Standard: `docs/ne3-standard.md`.
Audit: `docs/ne3-depth-audit.md` §3.5 and the Batch 3 row of the plan. Earlier evidence: `docs/evidence/ne3-batch-1.md`,
`docs/evidence/ne3-batch-2.md`.

**Scope (as approved):** the six Batch 3 topics only: `what-is-the-eucharist`, `mass-in-scripture`, `real-presence`,
`fathers-on-the-eucharist`, `what-happens-at-mass`, `why-go-to-mass-on-sunday`. No new page was created. No Mass
guide, OCIA, Today, Prayer, Rosary, Advanced Studies, Four Gospels or Bible Study material was removed, merged or moved.

**Extension:** the owner then authorized a narrowly scoped extension before Batch 3 is closed: three more topics and
one new tradition page. It is recorded in **Part II** below; Part I describes the six topics.

## 1. Scope decisions

- **Reuse, not duplication.** The step-by-step Mass guide (`/topic/mass-*`) is linked from `what-happens-at-mass`
  ("Every part, step by step"), not rebuilt. The redemption material of Batch 2 (`why-did-jesus-die`) is linked from the
  sacrifice paragraphs; it is not restated. `mass-as-sacrifice`, `eucharistic-adoration`, `mass-consecration` and
  `who-can-receive-communion` were not edited beyond being linked.
- **The hub.** `what-is-the-eucharist` gathers the whole subject in short form and links each strand to the page that
  explains it (the audit's "the hub does not link to the Fathers page" is fixed).
- **Pastoral limits.** No new guidance was written on mortal sin, scrupulosity, the conditions for receiving Communion
  or the Sunday obligation. The existing obligation, serious-reason and grave-matter paragraphs on
  `why-go-to-mass-on-sunday` are unchanged word for word (now asserted by `check:depth`). New pastoral context beside
  them is review item 1.16.
- **Universal, Roman, local.** `what-happens-at-mass` has a new "Rites and customs" paragraph separating what the
  Church teaches everywhere, what the Roman Rite prescribes (GIRM) and what is local custom.
- **Oriental Orthodoxy.** A debate perspective needs a tradition page, and there is no Oriental Orthodox one, so the
  view is in the explanation of `real-presence` ("Other Christians"), cited to a Coptic source. A tradition page would be
  a new page: it is listed below for approval, not built.
- **Integration (small, additive):** one new apologetics claim on `/apologetics` and the homepage ("The first Christians
  did not believe the Eucharist was Christ's body and blood." → `fathers-on-the-eucharist`; 42 → 43 claims; the homepage reads "All 43 objections"); the
  Advanced Studies lessons "The Eucharist as Sacrifice and Communion" and "How the Liturgy Developed" now list
  `mass-in-scripture` and/or `fathers-on-the-eucharist` under related topics. OCIA and the learning paths already linked
  all six topics; they are unchanged.

**Candidates outside the approved scope (not built; approval requested):**
1. Deepen `mass-as-sacrifice` (the full Hebrews argument and Trent Session 22 would sit best there).
2. Deepen `eucharistic-adoration` and `mass-consecration` (Aquinas q. 76, the elevation, the history of adoration).
3. `who-can-receive-communion`: any change needs pastoral and canonical review first (review packages 1 and 5).
4. A tradition page for Oriental Orthodoxy, so that its Eucharistic view can stand as its own debate perspective.

## 2. Summary (before → after)

| Topic | Paragraphs | Words | Open words (limit 250) | Scripture refs (with notes) | CCC entries | Documents | Resources |
|---|---|---|---|---|---|---|---|
| `what-is-the-eucharist` | 5 → 14 | 215 → 1,061 | 117 → 244 | 3 (0) → 5 (5) | 4 → 7 | 3 → 4 | 5 → 9 |
| `mass-in-scripture` | 5 → 17 | 233 → 1,576 | 112 → 133 | 7 (0) → 19 (19) | 2 → 3 | 1 → 3 | 6 → 15 |
| `real-presence` | 8 → 21 | 617 → 2,174 | 222 → 239 | 5 (0) → 6 (6) | 3 → 4 | 2 → 5 | 9 → 16 |
| `fathers-on-the-eucharist` | 6 → 20 | 269 → 1,507 | all open (269) → 249 | 3 (0) → 5 (5) | 3 → 3 | 2 → 2 | 7 → 25 |
| `what-happens-at-mass` | 5 → 12 | 240 → 791 | 46 → 153 | 3 (0) → 3 (3) | 2 → 5 | 2 → 4 | 6 → 6 |
| `why-go-to-mass-on-sunday` | 5 → 10 | 306 → 688 | 55 → 159 | 3 (0) → 7 (7) | 4 → 5 | 2 → 2 | 2 → 5 |

- **Scripture notes:** 45 new (114 → 159 in the app).
- **Resources:** 27 new (1,861 → 1,888); five existing Advanced Studies sources reused rather than duplicated
  (`st-summa-iii-q75`, `st-summa-iii-q76`, `st-trent-13`, `st-augustine-doctrina-3`, `st-thirty-nine-articles`).
- **Debate:** `real-presence` gains an Eastern Orthodox perspective, an expanded Protestant perspective and a Cyril
  entry among the Fathers; `mass-in-scripture` has a corrected Hebrews 13:10 response and Reformed variations.
- **Labels and anchors:** every label that existed at `10c3cdb` is kept (the build has 8,069 → 8,178 element ids, none
  missing). Two `real-presence` paragraphs that had no label before now have one ("What changes", "Why Catholics believe
  it"); the earlier fourth open paragraph, now "Reverence", is under "Learn more".

## 3. Per topic

### `what-is-the-eucharist` (the hub)
The five existing labels are kept. "Christ is truly present" now says the presence is dogma (Trent; CCC 1374–1376);
"A sacrifice" adds that the sacrifice of Christ and of the Eucharist are one, only the manner of offering differing (CCC
1367). New: One gift, many aspects (CCC 1358, 1382; Aquinas, ST III q. 73 a. 4); Source and summit (Lumen Gentium 11;
CCC 1324; Ecclesia de Eucharistia 1, 11); God's love first (John 13:1; CCC 1359–1360); Food for the journey (q. 79
a. 1; CCC 1392, 1394); One body (CCC 1396; Augustine, Tractate 26.13; *City of God* X.6; Ignatius, Philadelphians 4);
Committed to the poor (CCC 1397, with Chrysostom; 1 Corinthians 11:20–22; Justin, First Apology 67; Ecclesia de
Eucharistia 20); Eternal life (John 6:54; Ignatius, Ephesians 20; Irenaeus, *Against Heresies* IV.18.5; CCC 1402–1405);
How the Church teaches it (links to each deeper page); For your life.

### `mass-in-scripture`
"Old Testament roots" extended (CCC 1333–1335); Acts 2:42 explained with the NABRE note (paraphrased). New: How to read
these passages; Melchizedek and a priest for ever; The Passover (Mishnah Pesachim 10:5, cited); The Last Supper and the
Passover (John's chronology; "none is settled"; CCC 1340); The manna; The blood of the covenant; Thanksgiving
sacrifice (the todah; Leviticus 7; Psalm 116; Leviticus Rabbah 9:7, presented as a later rabbinic saying); The bread of
the Presence (Leviticus 24:5–9; Menachot 29a); The Day of Atonement (Leviticus 16; Hebrews 9); Malachi's pure offering
(Rashi's reading given beside the Christian one); Hebrews: once for all; Paul in Corinth. 19 Scripture references,
all with notes.

### `real-presence`
Open text: Christ present in many ways (SC 7; Mysterium Fidei 35), "What changes" (the Batch 0 Lateran IV correction
kept), "Why Catholics believe it". New: Substance and appearances (with "In plain words"); Not a physical change (ST III
q. 75 a. 1; q. 76 aa. 5–6); Why the appearances remain (Ambrose, *On the Mysteries* 9; Ecclesia de Eucharistia 15);
Whole and entire (Trent 13 ch. 3; Trent 21 ch. 3; CCC 1377, 1390); Doctrine and explanation (Mysterium Fidei 11, 24, 46);
Believing and eating; Not one word alone; Who walked away, and why; At the Last Supper and in Paul (CCC 1385); Medieval
debates; Thomas Aquinas (q. 75 a. 4); The Reformation and Trent (Session 13 ch. 1, 4, 5, canons 1–2); Other Christians.

### `fathers-on-the-eucharist`
`core: 6` (previously every paragraph was open). The open section is a short overview ("What the evidence shows") and
Ignatius, Justin, Irenaeus, Cyril and Augustine. **Moved, not removed:** "Belief and later terms" is now the first
"Learn more" paragraph, to keep the open text within 250 words; its anchor is unchanged. New: the Didache (dated late
first or early second century); More from Ignatius (including Trallians 8, a figurative use); Justin's account of
Christian worship (First Apology 65–67); Justin on sacrifice (Dialogue 41, 117); Irenaeus and the resurrection (IV.17.5,
V.2.2); Tertullian ("the figure of my body", engaged in context); Cyprian (Letter 62); Cyril's catechesis; Ambrose;
Augustine on signs; Sign and reality; Sacrifice in the early Church; Into the Middle Ages.

### `what-happens-at-mass`
The Justin paragraph now mentions the collection for the needy. New open paragraph: "Why Catholics go to Mass". New
under "Learn more": One act of worship (SC 56; GIRM 28; Dei Verbum 21); A sacrifice and a meal (GIRM 78–79; CCC
1352–1354, 1382); Communion and the Church; Sent out (GIRM 90, paraphrased; Sacramentum Caritatis 51); Every part, step
by step (links into the Mass guide); Rites and customs.

### `why-go-to-mass-on-sunday` (pastoral page)
New open paragraph: The Sabbath and the Lord's Day (Genesis 2; Deuteronomy 5; CCC 2175; Ignatius, Magnesians 9). New
under "Learn more": Early witnesses (Didache 14; Justin, First Apology 67); We cannot live without it (Dies Domini 46);
Gathered together (Hebrews 10:25; CCC 2178); How the precept developed (Dies Domini 47; the Council of Elvira). The
obligation, serious-reason, grave-matter and rest paragraphs are unchanged.

## 4. Biblical context (how the Old Testament is handled)

Each passage is first described in its own setting, and the page then says which kind of link is being made:
- **Explicit New Testament use:** Psalm 110:4 (Hebrews 5–7), Exodus 24:8 (Mark 14:24; Hebrews 9:20), the Passover
  (1 Corinthians 5:7), the manna (John 6:31–58; 1 Corinthians 10:3–4), Jeremiah 31 (Luke 22:20; Hebrews 8).
- **Catholic interpretation and typology:** Melchizedek's bread and wine (CCC 1333 and the Roman Canon), the todah, the
  bread of the Presence, Malachi 1:11 (read by the Didache, Justin and Irenaeus; Trent, Session 22 ch. 1).
- **Early Christian readings:** cited to the Fathers who made them.
- **Jewish readings:** Mishnah Pesachim 10:5, Leviticus Rabbah 9:7, Menachot 29a and Rashi on Malachi 1:11, cited and
  paraphrased respectfully, with the caution that the rabbinic texts are later than the New Testament. The page notes
  that Jewish families keep Passover today.
- **Disputed conclusions:** whether the Last Supper was a Passover meal (the Synoptics and John differ; "none is
  settled"); whether Hebrews 13:10 refers to the Eucharist (the NABRE note reads it of Christ's sacrifice, and the page
  now says so); the todah hypothesis (presented as one scholarly reading).
- **No prediction claims:** "None of them is presented here as a direct prediction of the Mass" (asserted by
  `check:depth`).
- **John 6:** believing and eating are presented as connected, not opposed (NABRE note on 6:35–59, paraphrased); the
  Greek verb used from verse 54 (originally "munch" or "gnaw") is mentioned, but the page says a single word does not settle the question and grounds the reading in
  the whole discourse, the reaction of the hearers (6:52, 60–66) and the Last Supper and Paul; the objection from 6:63 is answered in the debate section.

## 5. Historical evidence

- **Fathers:** each is dated, placed in context, quoted briefly from public-domain translations, and given a "why it
  matters" and a limit. The figurative texts (Tertullian, *Against Marcion* IV.40; Augustine, *On Christian Doctrine*
  III.16 and Letter 98) are engaged, with the explanation that for the Fathers sign and reality were not opposed; later
  terms (substance, transubstantiation) are not read into them ("Belief and later terms").
- **Middle Ages:** Paschasius Radbertus and Ratramnus (ninth century), Berengar of Tours (eleventh; Britannica), the
  Fourth Lateran Council (1215; the Batch 0 correction kept: it is not described as the first use of the term), Aquinas
  (ST III qq. 73–79).
- **Reformation and Trent:** Luther, Zwingli and Calvin summarised from their own confessions; Trent, Sessions 13
  (1551), 21 (1562) and 22 (1562). The Marburg Colloquy is not mentioned (the sources that could be read did not support the
  detail).
- **Later teaching:** Mysterium Fidei (1965), Sacrosanctum Concilium, Ecclesia de Eucharistia (2003), Sacramentum
  Caritatis (2007), Dies Domini (1998).
- **Prepared for NE4D and NE4E (not built):** the dated sequence Didache → Ignatius → Justin → Irenaeus → Tertullian →
  Cyprian → Cyril → Ambrose → Augustine → Paschasius/Ratramnus → Berengar → Lateran IV → Aquinas → Reformation → Trent →
  Vatican II and after is now in one place ("Into the Middle Ages" and the `real-presence` history paragraphs), ready to
  be referenced by a chronological history (NE4D) and by "Catholic Beliefs Through History" (NE4E).

## 6. Other Christians and Judaism

- **Eastern Orthodox:** a new debate perspective in their own words (OCA, *The Orthodox Faith*; the Confession of
  Dositheus, decree 17, summarised), with two arguments: the caution about rationalising the mystery, and the epiclesis
  (with the Catholic response: CCC 1353; Cyril, Catechetical Lecture 23.7). The Synod of Jerusalem (1672) is described as
  using the Greek term *metousiōsis*; the Latin text of decree 17 was read, the Greek was not.
- **Oriental Orthodox:** in the text, from a Coptic source, as believing the real change of the gifts.
- **Lutheran:** the Formula of Concord VII ("sacramental union"; the presence "not in a gross, carnal, Capernaitic"
  way). The label "consubstantiation" is explained as one that Lutherans themselves do not use (asserted by
  `check:depth`).
- **Reformed:** Calvin, *Institutes* IV.17 (a real, spiritual feeding); the Heidelberg Catechism Q76 and Q80 (with the
  Christian Reformed Church's 2006 decision to bracket the Q80 condemnation).
- **Anglican:** the Thirty-Nine Articles XXVIII ("only after an heavenly and spiritual manner").
- **Baptist and memorialist:** the ordinance as a symbolic act of obedience and remembrance (Baptist Faith and Message
  VII), stated without caricature.
- **"Not all Protestants regard the Eucharist as merely symbolic"** is said in so many words (asserted).
- **Judaism:** see §4. Nothing implies that Jewish practice is obsolete or deficient.

## 7. Corrections made in this batch

- The Hebrews 13:10 response on `mass-in-scripture` claimed the verse for the Eucharist without qualification; it now
  notes that others, including the NABRE's notes, read it as Christ's sacrifice.
- `real-presence` "John 6 in context": "words his hearers took literally and which led many disciples to leave" was
  tightened: the hearers understood him literally (6:52), and many disciples left soon after (6:66); the NABRE note
  connects the departure to the whole discourse, so the page no longer implies a single cause.
- `what-happens-at-mass`: "the spotless Victim" was in quotation marks although the site cites the USCCB GIRM, whose
  wording could not be re-read; the phrase is now paraphrased.
- `what-is-the-eucharist`: "creation, redemption and sanctification" is cited to CCC 1360 (it is not in 1359).
- In draft (never published): "everlasting covenant" is attributed to the King James wording of Leviticus 24:8, not the
  NABRE; Malachi's "from the rising of the sun" paraphrased; Exodus 24 "sprinkled"; the Lateran IV resource note no
  longer says the council "first used" the term (Batch 0 correction); "Ephesians 20" and "Romans 7" (Ignatius) were
  read by the Scripture link checker as Paul's letters and are now written "Letter to the Ephesians, chapter 20".

## 8. Sources and verification

Every quotation added in the six topics was extracted from the diff and compared with a source text read in this
batch (a vatican.va page, New Advent, Hanover, Fordham, Sefaria, bookofconcord.org, CCEL, the OCA, the Coptic page, the
Church of England, or the USCCB Bible read in a normal browser because its text is rendered in the page).

- **Catechism:** 1322–1419, 1090, 1324, 1333, 1360, 1363, 1385, 1394, 2168–2188 (vatican.va pages listed in §2's ids).
- **Vatican documents:** Sacrosanctum Concilium 7, 47, 56; Lumen Gentium 11 ("fount and apex" in the vatican.va
  English); Dei Verbum 21; Mysterium Fidei 11, 24, 35, 39, 46; Ecclesia de Eucharistia 1, 11, 15, 20; Sacramentum
  Caritatis 51; Dies Domini 46–47.
- **GIRM:** 28, 78–79, 90. The vatican.va English of 78 says "center and summit"; the site cites the USCCB GIRM
  ("center and high point", the Batch 0 correction), so no change was made. The USCCB GIRM chapter 2 page refused
  automated reading (403); 79 and 90 are paraphrased, not quoted.
- **Councils:** Lateran IV, canon 1 (Fordham); Trent, Sessions 13, 21, 22 (Hanover, Waterworth).
- **Aquinas:** ST III q. 73 aa. 1, 4; q. 75 aa. 1, 4; q. 76 aa. 1, 5–6; q. 77; q. 79 a. 1 (New Advent).
- **Fathers (New Advent):** Didache 9, 14; Ignatius, Ephesians 20, Smyrnaeans 7, Philadelphians 4, Trallians 8,
  Magnesians 9; Justin, First Apology 65–67, Dialogue 41, 117; Irenaeus IV.17.5, IV.18.5, V.2.2; Tertullian, *Against
  Marcion* IV.40, *The Chaplet* 3; Cyprian, Letter 62; Cyril, Mystagogic Catecheses 4–5; Ambrose, *On the Mysteries* 9;
  Augustine, *On Christian Doctrine* III, Letter 98, Tractate 26, *City of God* X.
- **NABRE text and notes (USCCB, read in the browser):** Genesis 14; Exodus 12, 16, 24, 25; Leviticus 7, 16, 24;
  Deuteronomy 5; Psalms 110, 116; Jeremiah 31; Malachi 1; Mark 14; Luke 22, 24; John 6, 13, 18, 19; Acts 2, 20;
  1 Corinthians 10, 11; Hebrews 7, 9, 10, 13; Revelation 1.
- **Other traditions:** OCA (Hopko), copticchurch.net, Formula of Concord (Epitome and Solid Declaration VII), Calvin
  (CCEL), Heidelberg Catechism, Thirty-Nine Articles (Church of England), Westminster Confession 29, Baptist Faith and
  Message VII, Dositheus (Latin text only; summarised, not quoted).
- **Jewish sources (Sefaria):** Mishnah Pesachim 10:5; Leviticus Rabbah 9:7; Menachot 29a; Rashi on Malachi 1:11.
- **Secondary:** Britannica (Berengar); Brant Pitre (existing resource).

**Gaps (nothing attributed to these):** ARCIC's 1971 Windsor statement (404), Baptism, Eucharist and Ministry (403),
the United Methodist "This Holy Mystery", the LCMS on "consubstantiation" (blocked), Britannica on Marburg, Paschasius
and transubstantiation (not reachable), Augustine's Sermons 227 and 272 (not on New Advent), Aquinas q. 75 a. 5 (page
cut off), the translator of Pliny (not used), the USCCB GIRM chapter 2 (403).

## 9. Permissions

Under the paraphrase policy (review item 10.4): NABRE text and notes are paraphrased with attribution. What remains in
quotation marks is single words; phrases worded identically in the King James Version (John 13:1, Psalm 110:4,
Leviticus 24:8, Psalm 116:13, 17, 1 Corinthians 5:7) or the Douay-Rheims (1 Corinthians 10:3–4); Scripture as quoted by
the Catechism or Vatican documents; short quotations from public-domain translations (New Advent, Hanover, Fordham);
short quotations from the Catechism and vatican.va documents; and brief quotations from the OCA, the Coptic page, the
Book of Concord, the Heidelberg Catechism, Calvin, the Thirty-Nine Articles and the Baptist Faith and Message. Sefaria,
Britannica and Pitre are paraphrased. New review item 10.21 (P0) asks the permissions reviewer to confirm.

## 10. Checks (against the committed baseline `10c3cdb`)

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npx tsc --noEmit` | clean |
| `npm test` | 111/111 |
| `npm run build` | success, 548 static pages generated |
| `npm run export:verify` | "Export verified." |
| `npm run check` (all suites) | exit 0: search safety 18/18, 75/75, 71/71, 7/7; held 0 problems; saints 1,098/1,098; learning 790/790; studies 18,796/18,796; calendar 33,916/33,916; Daily Companion 9,041/9,041; Prayer 751/751; Examination 125/125; Bible Study 6,429/6,429; devotions 489/489; journeys 3,137/3,137; Scripture links 4,166/4,166; navigation 13,039/13,039; depth 6,858/6,858 |
| Build comparison with `10c3cdb` | routes 545 → 545, none missing; element ids 8,069 → 8,178, none missing; internal link targets 781 → 781 (the two "missing" are hashed build assets that are renamed on every build); external links 2,314 → 2,343, none removed; Save controls 3,153 → 3,202; pages with a crisis notice 13 → 13 |
| Pages whose main content changed | the six topics; `/`, `/apologetics` (the new claim); `/apologetics/eastern-orthodoxy` (the new perspective is listed); `/resources`; `/start` (the OCIA subjects show the topics' new Catechism references); two Advanced Studies lessons (related topics) |
| Browser (headless Chrome, production export) | 70 page views at 7 settings: no horizontal overflow; axe-core 70 runs, 0 problems; 51 "Learn more" anchors opened; note anchors land below the header. Pages: the six topics plus `mass-as-sacrifice`, `who-can-receive-communion`, `coping-with-grief` (crisis notice) and `understanding-the-four-gospels` |
| Search | "Is the Eucharist just a symbol?", "transubstantiation", "consubstantiation", "Orthodox Eucharist" → `real-presence` first; "early Christians Eucharist" → `fathers-on-the-eucharist`; "Melchizedek" → `bishops-priests-deacons`, then `mass-in-scripture`; "todah", "showbread", "Day of Atonement", "Passover Last Supper" → `mass-in-scripture`; "Sabbath", "why Sunday and not Saturday" → `why-go-to-mass-on-sunday`; "is the Mass a sacrifice" → `mass-as-sacrifice`; "what happens at Mass" → `what-happens-at-mass`. Two regressions found and fixed during the batch: a new search phrase on the Fathers page outranked `real-presence`, and a new "Council of Trent" phrase pushed an Advanced Studies lesson out of its top five; both phrases were removed |

**New `check:depth` assertions (Batch 3):** notes on all six topics; existing anchors kept; the label lists of
`real-presence`, `mass-in-scripture` and the Fathers page; the phrases on the microscope, "A single word does not
settle…", "not the doctrine itself", "Not all Protestants…", "consubstantiation", the Eastern Orthodox perspective, "None
of them is presented here as a direct prediction of the Mass.", "Jewish families today keep Passover", "none is
settled", Hebrews 13:10, the Didache prayers ("scholars debate whether they describe the Eucharist itself"), Tertullian's "figure of my body", Augustine's "it is therefore a
figure", "Rites and customs", the Sabbath paragraph, the unchanged grave-matter paragraph, and the hub linking to the
Fathers page.

## 11. Multimedia (NE5 gaps; nothing added)

Existing recordings are reused: Catholic Central, Barron, Pitre, Hahn, Akin, Bishop Barron's "Really, Truly Present",
Godsplaining, Schmitz. Gaps for NE5: no recording on the Fathers' Eucharistic texts beyond one short video; nothing on
the Orthodox, Lutheran or Reformed views in their own voices; nothing on Melchizedek, the todah or Malachi 1:11; no
illustration of substance and appearances for beginners; no visual timeline from the Didache to Trent.

## 12. Before and after (representative)

**`fathers-on-the-eucharist`, first paragraph.** Before: the page opened directly with a quotation from Ignatius
(Smyrnaeans 7). After: "What the evidence shows: from the late first century Christians call the Eucharist a
thanksgiving and an offering, and soon after, the flesh and blood of Christ. They also use figurative language, but not
the later technical terms." (The Ignatius paragraph follows unchanged.)

**`mass-in-scripture`, "Old Testament roots".** Before: one sentence listing Melchizedek, the Passover and the manna as
signs. After: the same paragraph with the Catechism's reading (CCC 1333–1335), followed by eleven paragraphs that read
each passage in its own setting before saying how Christians read it, with Jewish readings and disputed points marked.

**`real-presence`, "John 6 in context".** Before: "words his hearers took literally and which led many disciples to
leave him". After: the hearers understood him literally (6:52), and soon afterwards many disciples left (6:66), with
three new paragraphs on believing and eating, the Greek vocabulary, and the departure.

**`why-go-to-mass-on-sunday`.** Before: the Lord's Day paragraph, then the obligation. After: the same, plus the
Sabbath and its fulfilment, early witnesses and Dies Domini; the obligation paragraphs are unchanged.

## 13. Uncertainty and review requirements

- **Uncertain or debated, and marked as such in the text:** the date of the Didache; whether the Last Supper was a
  Passover meal; the todah hypothesis; Hebrews 13:10; the dating of the rabbinic sources relative to the New
  Testament; whether the Didache prayers (chapters 9–10) describe the Eucharist itself or a related meal.
- **Needs a qualified reader:** the weighting of each Eucharistic claim (theologian, 2.29); the Fathers in context and
  the other traditions (historian and readers from each tradition, 6.18); the Mass paragraphs and the GIRM paraphrases
  (liturgist, 4.15); the Sunday page and the spiritual paragraphs (priest, 1.16); the quotations (permissions, 10.21,
  P0).
- **Register:** 195 → 200 items; 19 release blockers, none closed or downgraded.

## 14. Files changed

| File | Change |
|---|---|
| `content/topics/sacraments.ts` | `what-is-the-eucharist`, `real-presence` |
| `content/topics/mass.ts` | `mass-in-scripture`, `what-happens-at-mass`, `why-go-to-mass-on-sunday` |
| `content/topics/history.ts` | `fathers-on-the-eucharist` |
| `content/resources.ts` | 27 new resources |
| `content/topics/index.ts` | one apologetics claim |
| `content/curriculum/sacraments-liturgy-spirituality.ts` | related topics on two lessons |
| `scripts/checks/depth.mjs` | Batch 3 assertions |
| `docs/evidence/ne3-batch-3.md` | this file (new) |
| `docs/ne3-standard.md`, `docs/educational-vision.md`, `docs/content-log.md`, `docs/feature-freeze.md` | status and counts |
| `docs/review-packages.md`; `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*` (regenerated) | items 1.16, 2.29, 4.15, 6.18, 10.21 |

---

# Part II. The Batch 3 extension (2026-12-12)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed here remains *Draft*; the new tradition page is unreviewed. No review item or release requirement is closed or
downgraded. The checks below are automated checks only, not qualified, human or ecclesiastical review.

## 15. Scope

**Deepened:** `mass-as-sacrifice`, `eucharistic-adoration`, `mass-consecration`. **New tradition page:**
`/apologetics/oriental-orthodoxy`, made by giving the existing `oriental-orthodoxy` entry in `content/traditions.ts` an
overview, differences, sources, Catholic resources and related topics; the page uses the existing route
`app/apologetics/[tradition]` and no new component, destination or system. **Preserved:** `who-can-receive-communion`
(unchanged); the six Part I topics (one paraphrase on `what-happens-at-mass` corrected, §19); every existing label,
anchor, Mass-guide instruction and response. **Also touched:** a perspective on `real-presence` (the Oriental Orthodox
view, which links the new page), one clause in `incarnation` ("The Churches today"), the GIRM 79 quotation on
`mass-intercessions` (§19), and the §6.2 inventory mark in `docs/master-curriculum.md`.

Nine teaching topics are revised across Batch 3 (six in Part I, three here), with one new tradition page.

## 16. Summary (before → after)

| Topic | Paragraphs | Words | Open (core) | Scripture (with notes) | CCC entries | Documents | Resources | Fathers | Perspectives |
|---|---|---|---|---|---|---|---|---|---|
| `mass-as-sacrifice` | 9 → 21 | 717 → 2,191 | 164 (2) → 247 (3) | 6 (0) → 12 (12) | 5 → 8 | 3 → 4 | 8 → 17 | 1 → 4 | 1 (3 arguments) → 1 (6 arguments) |
| `eucharistic-adoration` | 6 → 16 | 499 → 1,419 | 71 (1) → 171 (2) | 4 (0) → 6 (6) | 2 → 3 | 2 → 8 | 4 → 11 | 0 → 2 | 0 → 1 (3 arguments) |
| `mass-consecration` | 5 → 15 | 262 → 1,296 | 127 (2) → 127 (2) | 4 (0) → 5 (5) | 2 → 4 | 3 → 4 | 4 → 12 | — | — |

"Open" is the text shown before "Learn more" (limit 250 words). The essential answer stays open on each page: on
`mass-as-sacrifice` the third open paragraph ("One victim, one priest") was already the Trent statement; on
`eucharistic-adoration` the new second open paragraph, "Christ, not bread", answers the idolatry question and says
adoration is not an obligation.

## 17. Per topic

### `mass-as-sacrifice`

New paragraphs: "What sacrifice meant" (Leviticus 1–7, 17:11; 1 Samuel 15:22; Hosea 6:6; Psalm 51:18–19; the NABRE
note on Hebrews 10:8, paraphrased), "Passover and covenant" (Exodus 12, 24; links to `mass-in-scripture` instead of
repeating it), "Not one word alone" (anamnēsis is not treated as proof: "Catholic teaching does not stand or fall with
the meaning of one word"), "The Last Supper and the new covenant" (Jeremiah 31; CCC 610–611, 1337), "Hebrews in its own
setting" (Hebrews 7–10 explained for its first readers before any Catholic reading; the NABRE note on *ephapax*/*hapax*
paraphrased), "Christ's priesthood continues" (Hebrews 7:25, 9:24; the NABRE note on 7:25; Aquinas III q. 22 a. 5),
"How Catholics read Hebrews" (Catholic and Protestant readings side by side; Chrysostom, Homily 17 on Hebrews),
"Priests and the one High Priest" (CCC 1545–1548; LG 10), "Thanksgiving, worship and communion" (CCC 1359–1361, 1382;
1 Corinthians 10:18), "Other early writers" (1 Clement 40–44 stated cautiously; Justin; Irenaeus; Cyprian, Letter 62.14;
Cyril; Augustine, City of God X.20; "they do not use the later terms of Trent"), "The Council of Trent" (Session 22,
ch. 1–2, canons 3–4; "propitiatory" explained as applying the Cross, not winning a new forgiveness apart from it),
"For your life" (CCC 1368). Changed: "Early witness" (Malachi "spoke of", no longer "foretold"); "The Church's
offering" (SC 48; Romans 12:1; Hebrews 13:15 added); "A witness from the Reformation" (Luther's own objection added).
The six objections asked for are answered in the debate: once for all; only a memorial; insufficient; repeats the
crucifixion; why priests; a medieval invention.

### `eucharistic-adoration`

New: "Christ, not bread" (open; Trent, latria; not an obligation, SacCar 67), "Kinds of teaching" (defined doctrine,
Church law, liturgical rites and optional devotions kept apart), "Why the Eucharist is reserved" (Justin, First Apology
67; Viaticum first, EM 49, HCWEOM 5; CCC 1377), "The tabernacle" (CCC 1183; canons 937, 938, 940; SacCar 69), "The
monstrance", "Exposition and Benediction" (canons 941, 943; HCWEOM 89; EM 61), "Adoration and the Mass" (EM 3; EdE 25;
SacCar 66), "How Eucharistic devotion developed" ("The apostolic Church had no monstrances, exposition or Benediction";
the elevation around 1200; Juliana and Liège, 1247; Transiturus, 1264; exposition from the fourteenth century; Forty
Hours in Milan; Benediction in the sixteenth and seventeenth centuries; Trent, 1551), "Other Christians" (Orthodox
reservation and the Presanctified Liturgy, OCA), "For your life" (EdE 25; "The Church promises no particular feelings
or results"). A debate section is new: the Catholic position (dogma) and a Protestant perspective in its own sources
(Calvin, Institutes 4.17.36 heading; Heidelberg Q&A 80 with the Christian Reformed Church's 2006 bracket note; Article
XXVIII, paraphrased), answering three objections (idolatry; "take and eat, not look"; a medieval invention). No claim
was made that the Orthodox never practise exposition: no official Orthodox source was found for it.

### `mass-consecration`

The four existing paragraphs and the Protestant paragraph are unchanged; "What the people do" keeps every instruction
(kneel, look, bell, incense, the priest's genuflections). New: "The Eucharistic Prayer as a whole" (GIRM 78, "center
and high point"), "Its parts" (GIRM 79 a–h, paraphrased, linking the existing Mass-guide pages for the epiclesis, the
prayers after the consecration and the Great Amen), "Christ's words and actions" (the four accounts; Aquinas III q. 78
a. 1), "Word and Spirit" (CCC 1353, 1375 with Chrysostom; the epicleses of Eucharistic Prayers II–IV and the Roman
Canon, described, not quoted), "East and West" (CCC 1353; OCA; John of Damascus; Florence, 1439; "This page does not
try to settle the moment of the change in every tradition"), "Addai and Mari" (the 2001 Guidelines), "Memorial and
offering" (Mediator Dei 70 labelled "a theological explanation, not a definition"), "The priest and the people" (GIRM
78; CCC 1548), "Not a magic formula" (CCC 1128), "How the elevation began" (Catholic Encyclopedia; GIRM 150). No text of
the Missal is reproduced.

## 18. The Oriental Orthodoxy page

Nine overview paragraphs: who the six Churches are (Armenian Apostolic, Coptic Orthodox, Ethiopian Orthodox Tewahedo,
Eritrean Orthodox Tewahedo, Syriac Orthodox, Malankara Orthodox Syrian) and the three councils they accept; apostolic
traditions (each stated as the Church's own tradition; Armenia 301 and Ezana about 330 from armenianchurch.org and
CNEWA); Chalcedon and the separation (Cyril's formula; the Armenian synod of 506; language, culture and politics);
miaphysite Christology ("They reject the label “Monophysite” as inaccurate", with a Coptic diocese's own words; CCC 467
placed in context); what they are not (the Eastern Orthodox, the Assyrian Church of the East, the Eastern Catholic
Churches); sacramental life, liturgical languages, authority, and Eucharistic belief (Coptic source); jurisdictional
complexity (two Armenian catholicosates and two patriarchates; the Malankara and Jacobite churches and the 2017 judgment;
the Eritrean patriarchate); Catholic teaching and the common declarations (UR 15; CCC 838, 1399; 1973, 1984, 1990,
1996, 2017; the 21 Coptic martyrs, 2023); what remains unresolved ("have not restored full communion"; the Eucharist
"cannot yet be concelebrated"; the joint commission's 2009, 2015 and 2022 documents; the Coptic suspension of March 2024
and resumption of May 2026). Five differences; six sources from the Churches themselves; thirteen Catholic resources;
seven related topics. No guidance on receiving sacraments or intercommunion is given. Personal names are limited to
historical figures and to Pope Tawadros II (named in the 2017 declaration).

**Discoverability (checked in the build):** the Apologetics index lists the page; `real-presence` links it from its new
Oriental Orthodox perspective; search returns it first for "Oriental Orthodox", "Coptic", "Coptic Orthodox", "Armenian
Church", "Ethiopian Orthodox", "miaphysite", "monophysite" and "Chalcedon". **Limitation:** Advanced Studies lessons
can link only to topics, not to tradition pages, so the lesson "Churches of the East" cannot link the page without an
architectural change (not made; recorded as a candidate NE6 improvement in `docs/educational-vision.md`). `incarnation` mentions the Churches in its text but has no debate
section through which to link the page.

## 19. Final source-verification checkpoint

- **Synod of Jerusalem (1672), decree 17.** Checked against the Greek printed in Schaff, *Creeds of Christendom* II
  (CCEL), which reproduces Kimmel. The decree uses the verb μετουσιοῦσθαι among the verbs of change (Latin
  *transsubstantietur*) and the noun μετουσίωσις, saying the word does not explain the manner. The site's sentence on
  `real-presence` is accurate. Kimmel's edition itself was not consulted directly.
- **GIRM 78, 79 and 90.** The USCCB English (the edition the site cites) was read in the browser on 2026-12-12; the
  vatican.va English (© 2002, with the U.S. decree of 2003) was read for comparison. Differences: 78 "center and high
  point" (USCCB) / "center and summit" (vatican.va); 79f "unblemished sacrificial Victim… offer their very selves" /
  "spotless Victim… offer themselves"; 90 "go back to doing good works" / "go out to do good works". Corrections: the
  paraphrase on `what-happens-at-mass` now says "the unblemished victim"; the quotation of 79 on `mass-intercessions`
  now uses the USCCB wording (an existing Mass-guide page: only the quoted words changed, nothing else); a check now
  prevents the old wording from returning. The "Sent out" paraphrase of GIRM 90 ("sends each person out to do good
  works, praising and blessing God") is faithful to both editions. The England and Wales edition could not be read (no
  PDF text tool available).

## 20. Sources and gaps

All 24 new resources were opened and the quoted words checked against them (listed in `content/resources.ts` under
"NE3 Batch 3 extension"). Not available or not used: Britannica (403); scooch.org (certificate error); the England and
Wales GIRM PDF; the U.S. edition of the rite for worship outside Mass in force since Advent 2024 (numbering unchecked;
the 1974 ICEL text is cited); an official Orthodox statement that exposition is not practised (claim omitted); Formula
of Concord SD VII.126 (not quoted); Chrysostom's homily on Judas (quoted only via CCC 1375); Britannica on the
Oriental Orthodox; CNEWA's pages were last modified in 2021, so office-holders were checked against the Churches' own
sites or not named.

## 21. Biblical and historical handling; other Christians

Every Scripture reference on the three topics now has a note that gives its own setting first (23 notes). Malachi 1:11
is no longer described as a prediction. Hebrews is explained for its first readers before Catholic and Protestant
readings are compared, and its "once for all" is affirmed, not explained away. Single words (anamnēsis, *metousiōsis*,
latria) are never presented as proof. Historical claims are dated; developments (elevation, monstrance, exposition,
Forty Hours, Benediction) are presented as developments. Protestant views are given in their own confessions; the
Christian Reformed Church's 2006 qualification of Heidelberg Q&A 80 is reported; the Orthodox epiclesis and reservation
are described from OCA sources; the Oriental Orthodox are described in their own words.

## 22. Checks (against the committed baseline `10c3cdb`)

| Check | Result |
|---|---|
| `npm run lint`; `npx tsc --noEmit` | clean |
| `npm test` | 111/111 |
| `npm run build`; `npm run export:verify` | success; "Export verified." |
| `npm run check` | exit 0: navigation 13,062/13,062 (546 built pages); depth 7,024/7,024; Scripture links 4,213/4,213; studies 18,796/18,796; learning 790/790; saints, calendar, Daily Companion, Prayer, Examination, Bible Study, devotions, journeys and held recordings all passing; search safety passing |
| `node scripts/curriculum.mjs` | one problem, already present at `10c3cdb`: `understanding-the-four-gospels` is not in the inventory (Batch 2; not changed here) |
| Build comparison with `10c3cdb` | routes 545 → 546 (the new page), none missing; element ids 8,069 → 8,240, none missing; external links 2,314 → 2,368, none removed; Save controls 3,153 → 3,253; crisis notices 13 → 13; the two "missing" internal targets are hashed build assets renamed on every build |
| Browser (headless Chrome, export) | 77 page views at 7 settings (320–1280 px, dark, 200% text): no horizontal overflow; axe-core 77 runs, 0 problems; 33 anchors opened. Pages: the three topics, `real-presence`, `/apologetics/oriental-orthodoxy`, `who-can-receive-communion`, `what-happens-at-mass`, `mass-intercessions`, `incarnation`, `/apologetics/eastern-orthodoxy`, `coping-with-grief` |
| Search | "is adoration idolatry", "Benediction", "monstrance", "worshipping bread" → `eucharistic-adoration`; "Hebrews once for all", "is the Mass a sacrifice" → `mass-as-sacrifice`; "consecration", "Addai and Mari" → `mass-consecration`; "epiclesis" → `mass-epiclesis`, then `mass-consecration`; Oriental Orthodox queries as in §18 |

**New `check:depth` assertions:** notes on every Scripture reference of the three topics; the earlier anchors kept;
the new label lists; "does not stand or fall with the meaning of one word", "Christ is not crucified again", the
propitiation sentence; six objections; "Catholics do not worship bread", "not an obligation", no apostolic exposition,
no promised results; doctrine, law, liturgy and devotion distinguished; no claim about the moment of change; Addai and
Mari; "Not a magic formula" and the people's instructions; the Oriental Orthodoxy page exists, names six Churches,
rejects "Monophysite", does not claim full communion and is distinguished from Eastern Orthodoxy; the GIRM 79 edition.

## 23. Multimedia (NE5 gaps) and NE4 connections

No recording was added; existing ones are reused (Barron, Pitre, Broussard, Hahn's article, Fessio, Brisbane and
Bith on the Eucharistic Prayer, Johnson and Ames on adoration). Gaps: Barron, Schmitz or Aquinas 101 on Hebrews and
the sacrifice of the Mass; a recording on Benediction and exposition explained for newcomers; anything on the epiclesis
in East and West; anything by or about the Oriental Orthodox Churches in their own voices. NE4 connections (not built):
a salvation-history thread from the Passover and Sinai through Hebrews to the Mass; the lesson "Churches of the East"
linking the tradition page (needs lessons to link traditions; recorded as a candidate NE6 improvement).

## 24. Uncertainty and review requirements

- **Debated, and marked as such:** whether anamnēsis implies offering; what 1 Clement 40–44 refers to; the relation of
  the epiclesis to the words of institution; the timing of the change in Eastern theology; Mediator Dei 70 as
  explanation.
- **Needs a qualified reader:** theology of all three topics (2.30); liturgy and the GIRM and HCWEOM editions (4.16);
  canon law on reservation and exposition (5.7); the spiritual paragraphs on adoration (1.17); the Oriental Orthodoxy
  page, with readers from those Churches (6.19); quotations (10.22, P0).
- **Owner decision (recorded at the final checkpoint, Part III):** the GIRM 79 quotation on the Mass-guide page
  `mass-intercessions` is kept in the USCCB wording. Review items 4.16 and 10.22 stay open.
- **Register:** 200 → 206 items; 19 release blockers, none closed or downgraded.

## 25. Files changed (extension)

| File | Change |
|---|---|
| `content/topics/sacraments.ts` | `mass-as-sacrifice`, `eucharistic-adoration`; the Oriental Orthodox perspective on `real-presence` |
| `content/topics/mass-parts.ts` | `mass-consecration`; GIRM 79 wording on `mass-intercessions` |
| `content/topics/mass.ts` | GIRM 79 paraphrase on `what-happens-at-mass` |
| `content/topics/jesus.ts` | one clause in `incarnation` |
| `content/traditions.ts` | the Oriental Orthodoxy page |
| `content/resources.ts` | 24 new resources |
| `scripts/checks/depth.mjs` | extension assertions |
| `docs/master-curriculum.md` | §6.2 mark and note |
| `docs/evidence/ne3-batch-3.md` | Part II |
| `docs/content-log.md`, `docs/ne3-standard.md`, `docs/educational-vision.md`, `docs/feature-freeze.md` | status and counts |
| `docs/review-packages.md`; `docs/review/*` (regenerated) | items 1.17, 2.30, 4.16, 5.7, 6.19, 10.22 |

---

# Part III. Final checkpoint (2026-12-12)

**Status:** the owner approved Batch 3 and its extension subject to this narrow checkpoint. No educational content was
expanded and no feature was added. Nothing is staged or committed. All qualified-review and release requirements stay
open: no item in the register was closed or downgraded (206 items, 19 release blockers).

## 26. GIRM 79 on `mass-intercessions`

Kept in the USCCB wording, which matches the edition the site cites. The copyright and permissions requirement (10.22,
P0) and the liturgical requirement (4.16) are unchanged and open.

## 27. Inventory (`docs/master-curriculum.md`)

- **The Four Gospels page.** The inventory already had a planned row, `four-gospels` ("Why are there four Gospels, and
  how are they different?", P2), for the subject the NE3 Batch 2 extension built as `understanding-the-four-gospels`
  ("What are the four Gospels?"). The row now carries the built slug and question, with ✓ and a note recording the
  planned slug, rather than a second row for the same subject. `node scripts/curriculum.mjs --write` then regenerated
  the counts: Sacred Scripture built 6 → 7; total built 248 → 249, matching the 249 topics in the app.
- **Checked against the application.** A comparison of every topic's debate perspectives with the inventory's "D"
  notes found four rows behind the app: `real-presence` (Eastern and Oriental Orthodox perspectives, NE3 Batch 3),
  `eucharistic-adoration` (Protestantism, Batch 3 extension), and `why-did-jesus-die` (Protestantism and Judaism, NE3
  Batch 2). Their notes, and the §7.3 debate index (maintained by hand; the script refreshes only its ✓ marks), now
  match: Protestantism 44 → 46, Eastern Orthodoxy 11 → 12, Oriental Orthodoxy 1 → 2, Judaism 7 → 8. The two other
  differences (`salvation-of-non-christians`, `do-all-religions-lead-to-god`) are covered by their "all" notes. Because
  `why-did-jesus-die` is P1, required debate sections are now 38 of 38 complete (was 37 of 37); none is partial.
- **Oriental Orthodoxy.** Marked built (✓) in §6.2, with the note in §11.1; required tradition pages remain 9 of 9 (it is
  P2, not a launch requirement). `docs/feature-freeze.md` now records tradition pages 10 → 11 of 21 entries. Its §2
  baseline describes the 21 tradition *entries* as "religious-tradition pages"; that wording is left as recorded and the
  difference is explained in the change table.
- **Result:** `node scripts/curriculum.mjs`: "Inventory checks passed." (exit 0; previously one problem).

## 28. Apologetics objection count

The count in Part I was wrong. Counting with `grep -c '{ claim:'` also matched the type declaration
`{ claim: string; slug: string }`, adding one. Counting entries only (`^ *{ claim: "`):

| Commit | Objections | Homepage label |
|---|---|---|
| `af0ed7d` (Batch 1) | 41 | (not rebuilt here) |
| `10c3cdb` (Batch 2) | 42 | "All 42 objections" (build of `10c3cdb`) |
| working tree (Batch 3) | 43 | "All 43 objections" (current build) |

The homepage computes the number from the data (`app/page.tsx`, `objectionCount`), so it was always right. Corrected:
Part I §1 of this file and the Batch 3 entry in `docs/content-log.md` now read 42 → 43; `docs/feature-freeze.md` records
common objections 41 → 43. The Batch 2 evidence ("41 → 42") was already correct. The inventory does not state an
objection count.

## 29. Advanced Studies and tradition pages

Recorded as a candidate NE6 improvement in `docs/educational-vision.md` ("Candidate NE6 improvements"). The architecture
is unchanged.

## 30. The Coptic dialogue (dates, parties, scope)

- **Resumption, 22 May 2026:** confirmed by the primary source, the Coptic Orthodox Church's "Statement of the Holy Synod
  Meeting" dated 22 May 2026 (copticorthodox.church), point five: the Holy Synod decided to resume theological dialogue
  with the Catholic Church, following assurances given in the telephone conversation between Pope Tawadros II and Pope
  Leo XIV on 15 May 2026. Consistent reports: The Catholic Herald; Catholic Culture (CWN).
- **Suspension, March 2024:** the Holy Synod's decision of 7 March 2024 is confirmed by dated news reports (Catholic World
  Report / CNA, 12 March 2024; also Aleteia and The Tablet). The Coptic statement itself was not located on the Church's
  site; this is recorded as a gap.
- **Correction of scope:** the page said the Coptic Church suspended "its part in the theological dialogue", placed after
  the joint commission, which could be read as the multilateral commission. It now says the Holy Synod suspended, and then
  resumed, *its theological dialogue with the Catholic Church*; that both decisions were the Coptic Church's own; and
  that they concerned dialogue, not full communion. No claim is made about the other Oriental Orthodox Churches or about
  the commission's next meeting. Two resources added: `coptic-synod-2026-05-22`, `cwr-coptic-suspension-2024`
  (resources 1,912 → 1,914).

## 31. Checks (final)

| Check | Result |
|---|---|
| `npm run lint`; `npx tsc --noEmit` | clean |
| `npm test` | 111/111 |
| `npm run build`; `npm run export:verify` | success; "Export verified." |
| `npm run check` | exit 0: navigation 13,062/13,062 (546 built pages); depth 7,024/7,024; Scripture links 4,213/4,213; studies 18,796/18,796; learning 790/790; saints 1,098/1,098; calendar 33,916/33,916; Daily Companion 9,041/9,041; Prayer 751/751; Examination 125/125; Bible Study 6,429/6,429; devotions 489/489; journeys 3,137/3,137; held recordings 0 problems |
| `node scripts/curriculum.mjs` | "Inventory checks passed." 249 topics; 168/168 P1; 38/38 debate sections; 9/9 required tradition pages |
| Build comparison with `10c3cdb` | routes 545 → 546, none missing; element ids 8,069 → 8,240, none missing; the two "missing" internal targets are hashed build assets |
| Homepage | "All 43 objections" |
| Browser (headless Chrome) | 77 page views at 7 settings, axe-core 77 runs, 33 anchors: 0 problems |

## 32. Files changed at this checkpoint

`docs/master-curriculum.md` (inventory row, notes, debate index, regenerated counts); `docs/feature-freeze.md`;
`docs/content-log.md`; `docs/educational-vision.md` (candidate NE6 improvement); `docs/evidence/ne3-batch-3.md`;
`content/traditions.ts` (one sentence; two resources listed); `content/resources.ts` (two resources).
