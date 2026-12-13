# NE3 Batch 6: Salvation and Grace (2026-12-13)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed here is *Draft*. Nothing in this batch is qualified, human or ecclesiastical review, and no review item or
release requirement is closed or downgraded. The checks described below are automated checks only. Source matching
(reading a passage and confirming that the app's sentence agrees with it) is not qualified review.

**Baseline.** The brief names "the committed combined Batch 4 and 5 baseline". There is no such commit: Git HEAD is still
`beca4e3` (Batch 3), and Batches 4 and 5, approved by the owner, are uncommitted in the working tree. The approved
Batch 5 working tree was therefore used as the baseline: its content and its production export were copied before any
Batch 6 change, and every comparison in §11 is against that copy. Standard: `docs/ne3-standard.md`. Earlier evidence:
`docs/evidence/ne3-batch-1.md` … `-5.md`.

**Scope (as approved):** the six topics of the standard's §3 table for Batch 6: `what-is-grace`, `what-is-sin`,
`original-sin`, `how-are-we-saved`, `salvation-of-non-christians`, `faith-and-works`. Standard note: the history of
*extra ecclesiam*. No new page. Reused and linked, not rewritten: `why-did-jesus-die` (the Batch 2 distinctions between
sacrifice, satisfaction, substitution and penal substitution), `what-is-the-church` and `marks-of-the-church` (Batch 4),
`salvation-history` (Batch 5), `baptism`, `confession`, `mortal-and-venial-sin`, `creation-and-evolution`.

## 1. Scope decisions

- **No new page.** Debate perspectives may cite only traditions that have a page, and the Protestant denominations
  (Lutheran, Reformed, Anglican, Methodist, Baptist) have none. Creating them would be new pages, so their positions sit
  inside the single "Protestantism" perspective, each quoted from its own confession and labelled by name.
- **`what-is-sin` keeps its presentation.** It is on the depth check's KEEP list (no open teaching, no Scripture notes)
  until the Confession and sin pages receive pastoral review (Batch 8). Following standard §2.6, it received three
  theological paragraphs only: sin in the light of God's love, David and Nathan, and grace greater than sin. Nothing
  about grave matter, mortal sin or Confession practice was added. Review item 1.19.
- **No Confession or Suffering material.** Confession detail stays in Batch 8 and suffering and evil in Batch 9. The
  pages point to "What is Confession?" and state only that suffering, poverty and illness are no measure of God's love.
- **Scrupulosity.** Topic text cannot link to non-topic pages, so the new assurance material names the existing guidance
  ("If examining your conscience makes you anxious" on the Examination of Conscience page) in words. No new
  mental-health guidance was written. Review item 7.15 asks whether a real link is needed.
- **Open teaching.** Only `how-are-we-saved` changed what is shown open: "The heart of the Gospel" is now first, and
  `core` went from 4 to 5. The open text is 248 words (the limit is 250); every paragraph open before stays open.
- **A debate section was added to `what-is-grace`** (Protestant and Eastern Orthodox perspectives), so that Reformed,
  Lutheran, Methodist and Orthodox views on election, freedom and deification could be stated in their own words. The
  Defend page and the two tradition pages list it; no other part of those pages changed.

## 2. Summary (before → after, counted from the data and the build)

| | Before (Batch 5) | After |
|---|---|---|
| Topics | 252 | 252 (no new page) |
| Built pages | 549 | 549 |
| Resources | 1,978 | 1,996 (+18) |
| Scripture notes | 275 | 331 (+56) |
| Topics with teaching shown open | 61 | 61 |
| Debate topics | 40 | 41 (`what-is-grace`) |
| Debate arguments | — | 153 |
| Common objections | 45 | 45 |
| Review register | 214 items, 19 release blockers | 219 items, 19 release blockers |
| Element ids in the export | 8,491 | 8,589 (none lost) |

| Topic | Paragraphs | Words | Scripture refs / notes | Open (`core`) | Perspectives (arguments) | Resources |
|---|---|---|---|---|---|---|
| `how-are-we-saved` | 8 → 21 | 735 → 2,158 | 9/0 → 20/20 | 4 → 5 | — | 7 → 12 |
| `what-is-grace` | 5 → 14 | 227 → 1,161 | 3/0 → 10/10 | 3 | 0 → 2 (4) | 3 → 10 |
| `faith-and-works` | 7 → 13 | 628 → 1,309 | 4/0 → 12/12 | 2 | 1 (3) → 1 (5) | 6 → 13 |
| `original-sin` | 11 → 15 | 731 → 1,215 | 5/0 → 7/7 | 4 | — | 6 → 10 |
| `salvation-of-non-christians` | 5 → 11 | 357 → 999 | 4/0 → 7/7 | 3 | 2 (3), unchanged | 3 → 4 |
| `what-is-sin` | 5 → 8 | 213 → 478 | 3/0 → 4/0 (KEEP) | none (KEEP) | — | 3 |

## 3. Per topic

### `how-are-we-saved`
- **New first paragraph, shown open:** "The heart of the Gospel": salvation begins with God's love (1 John 4:10) and is
  more than escaping punishment: forgiveness, reconciliation, adoption, a share in God's life, a new heart (CCC 1990, 1997).
- **New (Learn more):** "Why we need saving" (CCC 386–387, 405, 410); "Prepared in Israel" (Genesis 12 and 15, Exodus
  12–14 and 20:2, Exodus 34:6, Leviticus 16; Israel's faith is not a religion of earning; CCC 121); "Promises of a new
  heart" (Deuteronomy 30, Jeremiah 31, Ezekiel 36, Isaiah 53, Daniel 12); "How the New Testament reads them" (explicit New
  Testament use, traditional typology and Catholic theological reading kept apart); "What Christ did" (Incarnation, the
  whole life as offering, Kingdom, ransom, Resurrection, Ascension, intercession, the Spirit; CCC 460, 606, 654); "Many
  images, one mystery" (sacrifice, redemption, reconciliation, victory, justification, adoption, healing, participation;
  CCC 613–615; the Father and the Son never set against each other; pointer to "Why did Jesus die on the cross?");
  "Through the sacraments" (CCC 1127–1128, 1257, 1265; Ignatius); "Assurance and the traditions" (Westminster 18.2–3;
  Formula of Concord, Epitome III; Trent VI ch. 9 and 12); "Promises and warnings together" (Romans 8, Philippians 1:6,
  1 John 5:13, 1 Corinthians 10:12; no verdict on any individual); "Hope, presumption and despair" (CCC 2090–2092, 1821;
  scrupulosity pointer); "Eternal life" (John 17:3; CCC 1026–1027); "For your life" (1 John 4:19; Romans 5:3–5; John 9:2–3).
- **Kept word for word:** every earlier paragraph, including "Can salvation be lost?", "Where Protestants differ among
  themselves", "Reading the key passages" and "Confidence without presumption".

### `what-is-grace`
- **New:** "Grace in Scripture" (John 1:14–16, Titus 3:4–7, 1 Corinthians 15:9–10, John 15); "Not a thing or a
  currency" (CCC 2003); "Cooperation, not competition" (CCC 2002, 1847; Philippians 2:12–13); "Sharing in God's life"
  (2 Peter 1:4; Irenaeus 5 preface; Athanasius 54.3; Aquinas I-II q110 a3; CCC 460, 654: by grace, not by nature);
  "Augustine and Pelagius" (Catholic Encyclopedia; CCC 406); "Orange and the beginning of faith" (Catholic Encyclopedia,
  "Semipelagianism"; CCC 406, 1037); "Freedom and predestination" (Romans 8:28–30; CCC 600, 1037; Trent VI canon 17 and
  ch. 12); "Two schools, one faith" (the Dominican and Jesuit explanations, Aquinas I q23 a3, the 1607 decree; labelled as
  schools, not doctrine); "Other Christians".
- **New debate section:** Catholic position (doctrine); a Protestant perspective quoting Westminster 3.1, 3.3, 3.5, 3.7,
  3.8, the Formula of Concord, Epitome XI, and the Methodist Article VIII, with three answered claims; an Eastern Orthodox
  perspective quoting the OCA ("Man", "Redemption"), with one answered claim.

### `faith-and-works`
- **New:** "The Protestant reading, stated fairly" (placed before the Catholic analysis; Formula of Concord, Epitome
  III; Thirty-Nine Articles XI); "Works of the law" (explicitly declines the "ceremonial works only" argument);
  "Reading James in context"; "Reading Ephesians 2 whole" (Chrysostom, Homily 4); "Merit rightly understood" (CCC
  2006–2011, the Missal preface the Catechism quotes, Augustine on Psalm 103 [102], Trent VI ch. 16, Thérèse); "Judgment
  and works" (Romans 2:6; Matthew 25:31–46, with the NABRE's note on the debate over "the least").
- **Protestant perspective extended:** Anglican Articles XI–XIII and Methodist Articles IX–X quoted in the variations;
  two new answered claims (works before justification; works as fruits).

### `original-sin`
- **New:** "Made good first" (Genesis 1:26–31; CCC 27, 405); "Reading Genesis 3" (NABRE notes; CCC 398, 410–411);
  "Doctrine and interpretation" (CCC 390, 402–405; Humani Generis 37 quoted exactly, not extended; pointer to the
  evolution topic); "How Christians differ" (CCC 406; Augsburg II; Westminster 6.4; Formula of Concord, Epitome I; OCA
  "Sin"; Trent V on concupiscence).
- **Notes:** the Psalm 51 note records the NABRE's explanation that verse 7 is hyperbole and does not make conception
  sinful.

### `salvation-of-non-christians`
- **New (the history of *extra ecclesiam*):** "Where the saying comes from" (Cyprian, Epistle 72.21, in its context);
  "Strong medieval statements" (Lateran IV canon 1; Unam Sanctam; Florence's decree for the Copts), quoted and not
  hidden; "Invincible ignorance" (Pius IX, Quanto Conficiamur Moerore 7–8, both sides); "The Second Vatican Council" (LG
  14–16, including "He is not saved, however, who … does not persevere in charity" and the note citing the 1949 letter);
  "Other Christians" (UR 3); "Holding both truths" (DI 20–22: real possibility of salvation and necessity of the Church;
  not all condemned; not all equal; no verdict on any individual).
- **Kept:** the open paragraphs and the evangelical and Jewish perspectives.

### `what-is-sin`
- Three paragraphs added (see §1). No `core`, no notes; 2 Samuel 12:1–13 added as a reference without a note.

## 4. Biblical foundations

Every newly cited passage was read with its NABRE notes on bible.usccb.org in a browser (58 chapters gathered in one
session). The notes are paraphrased and attributed; the verse text is paraphrased.

- **Genesis 1:26–31** (image and likeness express human worth); **Genesis 3** (wordplay "naked"/"cunning"; consequences
  touching person and relationship; 3:15 as protoevangelium, Irenaeus 5.21.1); **Genesis 12:1–3, 15:1–6** (faith "fully
  expressive" of Abraham's relationship with God; Paul's use).
- **Exodus 12–14, 20:2, 34:6** (deliverance before the law; the creed of God's mercy); **Leviticus 16** (*kipper* as
  removal of sin; Hebrews' use of the day); **Deuteronomy 30** (the circumcised heart; "in your heart" as appropriated;
  Paul's use in Romans 10).
- **2 Samuel 12; Psalm 51** (hyperbole in verse 7; sacrifice without dispositions not acceptable).
- **Isaiah 53** (speakers unnamed, perhaps Israel; vicarious suffering "without parallel"; *’asham*); **Jeremiah
  31:31–34** (the new covenant; its New Testament use); **Ezekiel 36:24–28** (restoration as God's initiative,
  independent of repentance); **Ezekiel 37; Daniel 12:1–3** (resurrection hope; Daniel not yet universal).
- **Romans 2–9** (judgment by works; expiation, not propitiation; boasting excluded; 4:3 on James; 5:12 "inasmuch as";
  7 as diatribe; 8:28–30 not arbitrary; 9:14–18 not theory about the non-elect); **Galatians 2–5** (the Galatian
  crisis; faith "energized by love"); **Ephesians 2:1–10**; **Philippians 1:6, 2:12–13** ("fear and trembling" as awe);
  **Titus 3:3–7**; **James 2:14–26** (different viewpoints; possible correction of a misreading of Paul); **Matthew
  25:31–46** (not a parable; scholars divided on "the least"); **John 1, 3, 10, 14, 15**; **1 Corinthians 9, 10, 15**;
  **2 Corinthians 5** (several categories; the exchange in 5:21); **Hebrews 6, 10** (apostasy); **1 John 5:13**;
  **2 Peter 1:3–4** (Hellenistic terms); **1 Timothy 2:1–7**; **Acts 4:12, 10:34–35**; **Colossians 2:13–15**; **Mark
  10:45**; **1 Peter 3:18–22**.
- **Layers kept apart** ("How the New Testament reads them"): explicit New Testament interpretation (Romans 4,
  Galatians 3, Hebrews 8–9, Acts 8, 1 Peter 2); traditional typology (Genesis 3:15; the sea and Baptism, begun in
  1 Corinthians 10); Catholic theological reading.

## 5. Historical evidence

| Claim | Source read | Notes |
|---|---|---|
| Cyprian: "there is no salvation out of the Church" | Epistle 72.21, New Advent (ANF numbering) | Context: the baptism of heretics, about 256 |
| Lateran IV (1215) | Fordham Sourcebook, canon 1 | Quoted exactly |
| Unam Sanctam (1302) | Papal Encyclicals Online | Described as a bull on spiritual and temporal authority; the political background was not verified and is not stated |
| Florence, decree for the Copts (1442) | Papal Encyclicals Online (ecum17) | Paraphrased |
| Pius IX, Quanto Conficiamur Moerore 7–8 (1863) | Papal Encyclicals Online | Both sections reported, including the rejection of "living in error" and "stubbornly separated" |
| 1949 Holy Office letter | LG 16, note 19 (Denz. 3869–72), vatican.va | The letter itself could not be opened (EWTN addresses now lead elsewhere; Britannica returned an error page). Only the citation is stated; Leonard Feeney is not named |
| LG 14–16; UR 3; DI 20–22 | vatican.va | Quoted exactly |
| Pelagius | Catholic Encyclopedia (1911) | Lay monk, austere, "vir sanctus" in Augustine; condemned in 418 (Carthage; Zosimus) |
| Orange (529), Caesarius, Boniface II (530), the term Semipelagianism (1590–1600) | Catholic Encyclopedia, "Semipelagianism" (1912); CCC 406, 1037 | The Encyclopedia calls Orange ecumenical; the app calls it a regional synod approved by the pope |
| De Auxiliis, 1607 | Catholic Encyclopedia (1908) | Premotion (Dominicans) and *scientia media* (Jesuits); both views allowed, mutual censure forbidden |
| Athanasius, On the Incarnation 54.3; Irenaeus 3.18.7 and 5 preface; Ignatius, Ephesians 20; Chrysostom, Homily 4 on Ephesians; Augustine, Exposition on Psalm 103 (6) and On Grace and Free Will 15 | New Advent | Quoted exactly; the Psalm numbering (103 in New Advent, 102 in the Vulgate and the Catechism's note) is stated |
| Aquinas I-II q110 a3; q114 a1, a5; I q23 a3 | New Advent | q23 labelled as the view of a school |
| Trent V (concupiscence), VI ch. 1, 5, 7–9, 12–13, 16 and canons 6, 7, 17, 23 | Hanover Historical Texts; Papal Encyclicals Online | Quoted exactly |
| Humani Generis 37 | vatican.va | Quoted exactly; its judgment is reported, not extended |

## 6. Other Christians

Each tradition is quoted from its own texts, read for this batch: Westminster Confession 3.1–3.8, 6.1–6.6, 13, 17.1,
18.1–3 (OPC); Augsburg Confession II; Formula of Concord, Epitome I, III, XI (BookOfConcord.org); Thirty-Nine Articles
XI–XIII, XVI, XVII (Church of England); Methodist Articles of Religion VIII–X (UMC, read in a browser); Second London
Confession 17.1 (read; close to Westminster 17.1; not quoted); the Orthodox Church in America's catechism ("Man", "Sin",
"Redemption"). The Joint Declaration is described only from paragraphs verified in earlier batches (15, 25–27, 38, 40),
with its signatories (1999) and later associations (World Methodist Council 2006; World Communion of Reformed Churches
2017; Anglican Consultative Council 2016) as already recorded. Protestants are not said to deny sanctification;
Augsburg VI, Westminster 11.2 and Anglican Article XII on good works are quoted. Theosis is presented as becoming by grace what God is by
nature, never as becoming God by nature. The Oriental Orthodox and the Assyrian Church of the East are not discussed
(no source read); recorded as a gap.

## 7. Objections and hard questions now addressed

Catholics earn salvation (faith-and-works; merit); Paul only rejected ceremonial works (declined explicitly); James
contradicts Paul; Ephesians 2:8–9 without 2:10; merit as bookkeeping; predestination to hell; Calvinist election;
"once saved, always saved" and assurance; the Father punishing the Son (pointer to Batch 2); original sin as the guilt
of babies; total depravity; Genesis and evolution; "outside the Church no salvation" and its hard medieval texts; are
Protestants saved; are all religions equal; does Catholic membership guarantee salvation. The 45 common objections are
unchanged.

## 8. Corrections made in this batch

No factual error in the earlier text of these topics was found. Wording caught and corrected during drafting, before
anything was published:
- The Catholic Encyclopedia calls Orange "ecumenical"; the app and the resource note call it a regional synod.
- "Middle knowledge" in quotation marks was changed to the source's own term, "mediate knowledge" (*scientia media*).
- Lateran IV is cited as canon 1, the label of the source read (not "constitution 1").
- A Romans 2 note first attributed a citation of that passage to CCC 1776–1777; those paragraphs cite Gaudium et Spes
  16, so the note now says only what CCC 1776 says.
- Claims drafted from memory and not verified were removed: the political background of Unam Sanctam, the name of
  Leonard Feeney, a statement about Jewish readings of Isaiah 53, a date for Chrysostom's homilies, and a statement
  that no theory of the atonement is dogma.
- Four new resources shared a URL and title with Advanced Studies resources (the Batch 5 pitfall); they now have
  distinct titles.
- Two paragraph labels would not have produced anchors ("Assurance: where …", "Ephesians 2:8–10 …"); they were renamed.

## 9. Sources and verification

- **Catechism:** every paragraph cited was read in the Vatican's English text (local index of all 2,840 paragraphs):
  1, 27, 121, 161, 376, 386–412, 460, 599–618, 654, 836–848, 982, 1026–1027, 1037, 1127–1129, 1215, 1257–1265, 1776,
  1821, 1846–1848, 1987–2016, 2090–2092, 2515, and the Missal preface opening the section on merit.
- **Church documents:** Trent V–VI; LG; UR; DI; Humani Generis; Quanto Conficiamur Moerore; Unam Sanctam; Lateran IV;
  Florence (as above).
- **Fathers, Aquinas, Catholic Encyclopedia, Protestant and Orthodox texts:** §5–§6.
- **NABRE:** notes for 58 chapters, read in a browser and paraphrased.
- **Not opened (gaps):** the canons of Orange (no working copy found), the 1949 letter, the Joint Declaration's text
  (the LWF PDF has no extractable text, here or in the browser; the vatican.va HTML is 404).
- **Resources (18 new):** each URL was opened and its title read (New Advent, Papal Encyclicals Online,
  BookOfConcord.org, OCA). No video was added.

## 10. Permissions

NABRE wording and notes are paraphrased with attribution. Scripture is quoted only where the King James wording is
named or the same ("not of works, lest any man should boast", Ephesians 2:9; "faith which worketh by love", Galatians
5:6; "Thou art the man", 2 Samuel 12:7; "by the grace of God I am what I am", 1 Corinthians 15:10; "Abba, Father") or
as quoted in the Catechism. Other quotations are short and attributed: vatican.va, the Catechism, Hanover Historical
Texts, Papal Encyclicals Online, Fordham, New Advent, the OPC, BookOfConcord.org, the Church of England, the UMC and the
OCA. Review item 10.25.

## 11. Checks (against the approved Batch 5 working tree)

| Check | Batch 5 | Batch 6 |
|---|---|---|
| `npx tsc --noEmit` | pass | pass |
| `npm run lint` | pass | pass |
| `npm test` | 111/111 | 111/111 |
| `npm run build` | 0 | 0 |
| `npm run export:verify` | 549 pages | 549 pages; 16,941 internal links |
| `npm run check` | 0 | 0 |
| — safety searches | 75/75, 71/71 | 75/75, 71/71 |
| — support levels, privacy | 18/18, 7/7 | 18/18, 7/7 |
| — studies | 18,796 | 18,796 |
| — Scripture links | 4,392 | 4,498 |
| — navigation | 13,134 | 13,134 |
| — educational depth | 7,760 | 8,078 (Batch 6 assertions added) |
| — saints, learning, calendar, Today, Prayer, Examination, Bible Study, devotions, journeys | pass | pass, unchanged counts |
| Curriculum inventory (`scripts/curriculum.mjs --write`) | pass | pass; `docs/master-curriculum.md` regenerated with no change |
| `npm run review:register` | 214 items, 19 blockers | 219 items, 19 blockers |

- **Export comparison** (`compare.mjs`, Batch 5 export → Batch 6 export): routes 549 → 549, none missing; element ids
  8,491 → 8,589, none missing; internal link targets 785 → 785, none missing; external links 2,441 → 2,452 distinct;
  crisis notices on 13 pages, unchanged. Pages whose main content changed: the six topics, `/apologetics`,
  `/apologetics/protestantism`, `/apologetics/eastern-orthodoxy` (the new debate section is listed) and `/resources`.
- **Browser** (headless Chrome, axe-core): the six topics plus `/topic/abuse-crisis`, `/topic/what-is-the-church`,
  `/apologetics`, `/apologetics/protestantism`, `/apologetics/eastern-orthodoxy`, `/examination-of-conscience` and
  `/topic/coping-with-grief`, at 320, 390, 1024 and 1280 pixels, light and dark, and at 200% text: 91 views, **0 axe
  violations**, 62 anchors opened and in view. The only overflow is the `/apologetics` tab strip at 320 and 390 pixels
  with 200% text, present before this batch.
- **Abuse-page reach:** identical to Batch 5 (help card on the first screen; reporting link visible).
- **Search spot-checks:** "predestination" and "theosis" → `what-is-grace`; "outside the church no salvation" and "are
  Protestants saved" → `salvation-of-non-christians`; "once saved always saved" and "am I saved" → `how-are-we-saved`;
  "total depravity" and "Pelagius" → `original-sin`; "faith alone" → `faith-and-works`; "what is sin" → `what-is-sin`.
- **Preserved:** the seven destinations (Home · Today · Learn · Defend · Pray · Live · Warfare); Today, Prayer and
  Rosary, OCIA, Mass guides, Foundations, Advanced Studies, Liturgical Bible Study, Four Gospels, Inerrancy, Four Marks;
  the abuse page, the help card, the reporting guidance, crisis notices, scrupulosity safeguards and search safety
  (all covered by the checks above).

## 12. Multimedia (NE5 gaps) and deferred work

No new video. Existing verified items were attached: Aquinas 101, "Grace: Causes, Justification, and Merit", to
`how-are-we-saved` and `faith-and-works`; Catechism in a Year, Day 261, to `how-are-we-saved`. Gaps and deferred
opportunities are recorded in `docs/educational-vision.md` ("Deferred from NE3 Batch 6"): denominational tradition
pages; the Joint Declaration on assurance; the 1949 letter and the Orange canons in their own words; Confession (Batch
8); suffering (Batch 9); a link to the scrupulosity guidance; Oriental Orthodox and Assyrian sources; and videos wanted
from the priority publishers.

## 13. Before and after (representative)

- **`how-are-we-saved`, first open paragraph.** Before: "God's initiative: “Our justification comes from the grace of
  God…”". After: "The heart of the Gospel: salvation begins with God's love, not ours (1 John 4:10). It is more than
  escaping punishment: forgiveness, reconciliation, adoption, a share in God's life, and a new heart (CCC 1990, 1997)."
  followed by the earlier paragraph, unchanged.
- **`what-is-grace`.** Before: five short paragraphs (227 words), no Scripture notes, nothing on Pelagius,
  predestination or theosis. After: fourteen paragraphs, ten annotated references, and a debate section quoting
  Westminster, the Formula of Concord, the Methodist Articles and the OCA.
- **`faith-and-works`.** Before: the Catholic case first, the Protestant view only in the debate section. After: "The
  Protestant reading, stated fairly" comes before the Catholic analysis, and "Works of the law" begins: "Catholics do
  not answer by claiming that Paul rejected only circumcision and food laws."
- **`salvation-of-non-christians`.** Before: the axiom explained positively, with no history. After: Cyprian, Lateran
  IV, Unam Sanctam, Florence and Pius IX are quoted, and the page says: "These are among the strongest formulations in
  the Church's history, and an honest account does not hide them."
- **`original-sin`.** New: "Made good first: the Bible's story does not begin with sin."

## 14. Uncertainty and review requirements

- Weighting of doctrine against theological schools (predestination, merit, theosis): item 2.33.
- Historical accuracy and fairness to each tradition, especially the medieval texts and their later reading: item 6.22.
- Pastoral tone of the assurance and hope material, and of the sin page (standard §2.6): item 1.19.
- The scrupulosity pointer: item 7.15.
- Quotations and paraphrases: item 10.25.
- Not verified, so not written: anything from the Joint Declaration beyond paragraphs 15, 25–27, 38 and 40; the
  content of the 1949 letter; the text of the Orange canons; Oriental Orthodox positions.

## 15. Files changed in Batch 6

- `content/resources.ts` (18 resources in the "NE3 Batch 6" block)
- `content/topics/salvation.ts` (`how-are-we-saved`, `what-is-grace`, `faith-and-works`, `salvation-of-non-christians`)
- `content/topics/creation.ts` (`original-sin`)
- `content/topics/morality.ts` (`what-is-sin`)
- `scripts/checks/depth.mjs` (Batch 6 block)
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne3-standard.md`,
  `docs/review-packages.md`, `docs/review/register.csv`, `docs/review/register.md`,
  `docs/review/packages/01-clinical-and-safeguarding.md`, `03-priest-pastoral.md`, `04-theology.md`,
  `07-history-and-interreligious.md`, `09-copyright-and-permissions.md` (regenerated)
- `docs/evidence/ne3-batch-6.md` (new)
- `docs/master-curriculum.md` was regenerated with no change.
