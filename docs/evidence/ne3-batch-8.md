# NE3 Batch 8: Confession and Reconciliation (2026-12-13)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed here is *Draft*. Nothing in this batch is qualified, human, pastoral, clinical, canonical or ecclesiastical
review, and no review item or release requirement is closed or downgraded. The checks below are automated checks only.
Source matching (reading a passage and confirming that the app's sentence agrees with it) is not qualified review.

**Baseline.** The Batch 7 commit `1c78465` was confirmed before work began: HEAD, a clean tree, `main` level with
`origin/main`, nothing staged. Its `content/` and `lib/` were copied first, and its production export was rebuilt from a
read-only `git archive` of `1c78465` in the scratch area (the working tree's earlier export had been overwritten by the
first Batch 8 build). Every comparison in §11 is against that export. Standard: `docs/ne3-standard.md`; audit:
`docs/ne3-depth-audit.md` §3.10; earlier evidence: `docs/evidence/ne3-batch-1.md` … `-7.md`.

**Scope (as approved):** the standard's §3 row for Batch 8 (`confession`, `why-confess-to-a-priest`,
`mortal-and-venial-sin`; "pastoral review first"). No new page.

## 1. Scope decisions, and the pastoral restriction

- **What "pastoral review first" means here.** The standard (§2.6) and the audit (§3.10, §8.4) say that these pages are
  deepened "only with pastoral review", "into theology and hope, never into lists of grave matter or warnings", that
  any change enters a pastoral review item, and that the model pages stay as they are. The brief authorizes
  "source-verified biblical, historical and doctrinal educational development" and nothing more. So:
  - the three topics **stay on the KEEP list**: no teaching shown open (`core`) and no Scripture notes, as for
    `what-is-sin` in Batch 6. Everything new sits in Learn more. Showing teaching open and adding notes is deferred to
    after pastoral review (§12);
  - **nothing was removed or reworded.** Every earlier summary, paragraph (in order), Scripture passage, Catechism
    reference, document, resource and related topic is kept, and a new snapshot check enforces it
    (`docs/evidence/confession-snapshot.json`);
  - **the model pages are unchanged in every field**: `how-to-go-to-confession` and `returning-after-mortal-sin`
    (enforced by the snapshot). So are the Examination of Conscience, its scrupulosity guidance, the temptation page's
    counsel, and every crisis and abuse safeguard;
  - **no new practical or individual guidance**: nothing on forgotten sins, frequency, validity, grave matter, the state
    of grace or Communion beyond sentences already on the pages; no lists, no numbers, no reassurance loops, no
    fear-based warnings. A check refuses typical grave-matter or repeat-confession phrasing in the new text.
- **The one ordering change.** "God's mercy comes first" is placed before the existing first paragraph of "What is
  Confession?", so that Learn more begins with mercy (brief §1). The existing paragraphs follow unchanged. This is
  flagged for pastoral review (item 1.21).
- **Where the history lives.** As with the Rosary, the history and doctrine sit in the educational topic ("What is
  Confession?", from `#history-at-a-glance`), not on the practical guide, which keeps its short steps. The practical
  guide already lists "What is Confession?" among its related topics; a direct link from its text would change a model
  page, so it is deferred (§12).
- **`mortal-and-venial-sin`** received one historical paragraph that reassures rather than warns (Augustine on daily
  sins; Trent on venial sins that may be omitted without fault; CCC 1458's recommendation).
- **No new tradition pages.** Lutheran, Anglican, Reformed and Baptist positions sit in the Protestant perspective,
  labelled by confession; an Eastern Orthodox perspective was added (the tradition page exists).

## 2. Summary (before → after, counted from the data and the build)

| | Before (`1c78465`) | After |
|---|---|---|
| Topics / built pages | 254 / 551 | 254 / 551 |
| Paragraph anchors | 1,685 | 1,726 |
| Scripture notes | 385 | 385 (none on pastoral pages) |
| Resources | 2,009 | 2,026 |
| Common objections | 46 | 47 |
| Debate topics | 43 | 43 (`why-confess-to-a-priest` gains an Orthodox perspective) |
| Review register | 224 items, 19 release blockers | 231 items, 19 release blockers, none closed |

| Topic (paragraphs / words / Scripture references) | Before | After |
|---|---|---|
| `confession` | 8 / 607 / 6 | 36 / 3,280 / 20 |
| `why-confess-to-a-priest` | 8 / 438 / 6 | 20 / 1,509 / 13 |
| `mortal-and-venial-sin` | 6 / 300 / 3 | 7 / 395 / 3 |
| `how-to-go-to-confession` (model) | 6 / 517 / 3 | unchanged |
| `returning-after-mortal-sin` (model) | 6 / 282 / 3 | unchanged |

## 3. Per topic

### `confession` (no `core`; everything in Learn more)
- **First:** "God's mercy comes first" (CCC 1428, 1432; Mark 2:17; Luke 15:20; "No one has to become perfect before coming
  back").
- **Kept unchanged:** the eight earlier paragraphs (why it exists, institution, parts, effects, how often, the seal, the
  same sin, growing in virtue, with the scrupulosity pointer).
- **Added:** sin and reconciliation (CCC 1421, 1440, 1468–1469); mercy in the Gospels (CCC 1443; Luke 15; Luke 19:1–10;
  John 8:1–11 with its textual history); through Christ's death and resurrection (2 Corinthians 5:18–19; CCC 1449; Trent
  14.1); six Old Testament paragraphs (§4); contrition; confession; absolution; "Penance does not buy forgiveness";
  grace and healing; the history (§5); "The seal explained" and "The seal and abuse" (§8).
- **References:** Catechism 1428, 1430–1432, 1461–1467, 1471–1473, 1480–1484 added; 14 Scripture passages added (no
  notes); documents Trent 14, Lateran IV, the Penitentiary note, the penal canons, Misericordia Dei, Notitiae 2015;
  resources (the Fathers, the Catholic Encyclopedia, Sefaria); related `what-is-sin`, `how-are-we-saved`,
  `why-did-jesus-die`, `abuse-crisis`.

### `why-confess-to-a-priest` (no `core`)
- **Kept unchanged:** the eight earlier paragraphs and the whole earlier debate section's text.
- **Added:** "Ask God directly, always"; Mark 2 read closely (Matthew 9:8 marked as interpretation); Luke 7:36–50; "John
  20 in context" (the breath, Genesis 2:7, Ezekiel 37:9; what the passage states vs. the Church's reading with Trent 14
  canon 3; "No single verse sets out every feature"); binding and loosing (Matthew 16:19, 18:15–18; the NABRE note
  paraphrased); "James and John" (James 5:16 is not by itself a proof); "Ambassadors for Christ" (no forgiving power of
  his own; 1 Timothy 2:5); "Why say sins aloud"; "Is it explicit in Scripture"; "Did it exist before the Middle Ages";
  two paragraphs on other Christians.
- **Debate:** the Protestant variations now include Augsburg XXV, the Prayer Book and Calvin; three arguments added
  (invented at Lateran IV; penance adds works; James 5:16); an Eastern Orthodox perspective from the OCA, with one
  argument (legal vs. healing); Tertullian and Ambrose added to the Fathers.

### `mortal-and-venial-sin` (no `core`)
- One paragraph added: "How the distinction developed". Trent 14 added to documents; Augustine's Enchiridion to
  resources; `what-is-sin` to related.

## 4. Biblical foundations

Each passage is read in its own context first, and readings are labelled:
- **Old Testament, original sense:** Leviticus 5:5–6 (confession and offering), Numbers 5:6–7 (confession and
  restitution plus a fifth), Leviticus 16 (the Day of Atonement; confession over the goat), 2 Samuel 12 (David and
  Nathan; the King James wording is quoted and named), Psalms 32 and 51, Proverbs 28:13, Isaiah 1:16–18, Ezekiel 18,
  Daniel 9:4–19, Exodus 34:6 (King James wording).
- **Explicit New Testament interpretation:** Hebrews 9 on the Day of Atonement, said to concern Christ's sacrifice and
  not confession.
- **Catholic theological interpretation, labelled as such:** "From Israel to the Church" (continuity and difference;
  Trent 14.1: penance became a sacrament only with Christ); Matthew 9:8; John 20 (what is stated vs. the Church's
  reading); binding and loosing.
- **Jewish interpretation from its own sources:** Mishnah Yoma 8:9; Maimonides, Laws of Repentance 1:1 (paraphrased).
  "The Church does not read these passages as showing that Israel lacked God's mercy, or that its repentance was empty."
- **John 8:1–11:** "missing from the earliest manuscripts of John and scholars debate its origin", verified in the
  Catholic Encyclopedia ("Gospel of St. John": wanting in B, A, C and Sinaiticus); received as Scripture and read on
  the Fifth Sunday of Lent, Year C (verified in the app's own Lectionary data).
- No verse is presented as proving the whole sacrament; James 5:16 and 1 John 1:9 are explicitly not used as proofs of
  confession to a priest (the audit's item on James 5:16).

## 5. The history of Confession

Kept apart, as standard §2.4 asks: doctrine (Trent's canons; the Catechism), historical evidence (marked "summarize
historical evidence, not Church teaching"), and scholarly disagreement.

- New Testament: Acts 19:18; James 5:16; 1 Corinthians 5 and 2 Corinthians 2:5–11; Matthew 18 ("It does not describe a
  rite of private confession to a priest").
- Didache 4 and 14 (quoted; "it does not say how, or to whom").
- Hermas, Commandment 4.3 (one repentance after Baptism, against teachers who allowed none).
- Tertullian, On Repentance 9–10 (exomologesis; quoted), and On Modesty (Montanist rigorism). The CE's attribution of
  the "edict" to Pope Callistus is not used, because it is disputed.
- Cyprian, On the Lapsed 28–29; the Decian persecution (250–251); the Novatians.
- Ambrose, On Repentance 1.2.6–7 and 2.10.95 (quoted from the New Advent text).
- Augustine, Sermon to the Catechumens 16 and Enchiridion 71.
- Public penance was not public confession: CCC 1447; Leo the Great's Letter 168, **quoted through the Catholic
  Encyclopedia** (the New Advent letter index has no Letter 168); flagged.
- The Irish missionaries and penitentials (CCC 1447); absolution immediately after confession (CE "Penance").
- Lateran IV canon 21 (Papal Encyclicals text: yearly confession and Easter Communion; the confessor's secrecy); Trent
  14.5 on Lateran ("did not ... ordain that the faithful should confess", but that they do so yearly); Calvin,
  Institutes 3.4.7, conceding the practice "very ancient".
- Trent, Session 14 (1551): chapters 1, 3–6, 8 and canons 3–4 (Waterworth translation); its remark that secret
  confession was "in use from the beginning" is set beside the CE's record of the scholarly debate, with the sentence
  "The doctrine Trent taught does not depend on settling that historical question" (flagged, item 2.35).
- Sacrosanctum Concilium 72; the Rite of Penance promulgated 2 December 1973 (Notitiae 2015/2, vatican.va); its three
  forms (CCC 1480–1484); the 1983 Code; RP (1984); Misericordia Dei (2002).
- Deliberately **not** claimed: that all early Christians confessed privately; that private confession was invented in
  1215; a uniform sequence everywhere (the text says it "was not the same everywhere at once").
- **Omitted, unverified:** the Third Council of Toledo (589) on repeated penance (no text found); the Orthodox
  exhortation before confession (one unofficial source only); claims about the confessional box.

## 6. Other Christian perspectives (from their own sources)

- **Eastern Orthodox:** OCA, *The Orthodox Faith*, "Penance" (quoted: three elements; confession now usually before the
  pastor "who stands in behalf of all"; "the formal prayer of absolution"; "only God can forgive sins"; when it is
  necessary). A debate perspective was added.
- **Oriental Orthodox and Assyrian:** no source was verified; not described (§12).
- **Lutheran:** Augsburg XI and XXV ("the voice of God"); the Small Catechism ("as from God Himself"); the Apology,
  Article XIII.4 (absolution "the Sacrament of Repentance").
- **Anglican:** the 1662 Communion exhortation ("open his grief ... receive the benefit of absolution"); Article 25.
- **Reformed:** Calvin, Institutes 3.4.7 and 3.4.12; the Heidelberg Catechism Q. 83 (paraphrased); Westminster 15.6
  (already on the page).
- **Baptist:** the Second London Confession 15.3–4 (repentance; no claim about private confession). The Baptist Faith
  and Message site still blocks automated access and is not cited.
- The page says outright: "Not all Protestants reject confession to another person."

## 7. Objections addressed

Why not confess directly to God; can a priest forgive sins; one mediator; why aloud; is it explicit in Scripture; did it
exist before the Middle Ages; invented at Lateran IV; does penance add works to Christ's; James 5:16; is God reluctant to
forgive; must I be perfect first; does the seal silence victims; is Western penance only legal and not healing.

## 8. The sacramental seal and safeguarding

- Canon 983 (quoted), 984, 1386 (the 2021 numbering; CCC 1467 still cites the former 1388 §1), CCC 1467, Lateran IV
  c. 21, and the Apostolic Penitentiary's 2019 note (read on vatican.va: "not admitting any exception"; a confessor
  should instruct a penitent who is a victim "regarding his rights" and how to report "in a civil and/or ecclesiastical
  forum").
- Stated: the seal binds the confessor and others who learn what was confessed, exists to protect the penitent, and
  covers sacramental confession only; nothing in it forbids anyone who has been harmed from speaking or reporting;
  reporting is not done through Confession; a pointer to the abuse page, which is also linked under related topics.
- Not stated: anything about civil reporting laws or any jurisdiction (a check enforces this).
- The abuse page, its help card, reporting guidance and search behaviour are unchanged (checks pass; search for "I was
  abused by a priest" still leads to `abuse-crisis`). Review item 8.12 (P0).

## 9. Sources and verification (each opened and read on 2026-12-13)

- **vatican.va:** Catechism 1420–1498 (from the cached Vatican pages), 1735, 1810; Reconciliatio et Paenitentia (31
  quoted); Code of Canon Law 959–997 and 1364–1399; Apostolic Penitentiary note (2019); Misericordia Dei; Notitiae
  2015/2.
- **Papal Encyclicals Online:** Lateran IV (canon 21), Trent Session 14 (Waterworth). **New Advent:** Didache, Hermas,
  Tertullian (On Repentance; On Modesty), Cyprian (On the Lapsed), Ambrose (On Repentance 1–2), Augustine (Enchiridion;
  On the Creed), Catholic Encyclopedia ("Penance", "Seal of Confession", "Gospel of St. John").
- **Other traditions:** BookOfConcord.org (Augsburg XI, XXV; Apology XI, XIII; Small Catechism); the 1662 Book of
  Common Prayer (online text); CCEL (Calvin); CRCNA (Heidelberg); the 1689 Confession site; OCA.
- **Jewish sources:** Sefaria (Mishnah Yoma 8:9; Mishneh Torah, Repentance 1:1), through its public API; paraphrased.
- **Not opened or not used:** OCA "Confession" URL (404; the "Penance" page was used); Britannica (blocks automated
  access); the 1979 Episcopal Prayer Book; the Leo letter in its own text; Toledo III.
- No NABRE text was opened in a browser in this batch; the binding-and-loosing note was verified in Batch 4 and is
  paraphrased.

## 10. Permissions

Scripture quoted only from the King James Version where named (2 Samuel 12:13, Exodus 34:6, Matthew 9:8, John 20:22) or
as the Catechism quotes it; the NABRE note on binding and loosing paraphrased; Sefaria's translations (Mishnah, Touger's
Maimonides) and the 2011 Heidelberg translation paraphrased, not quoted. Short quotations from vatican.va, public-domain
translations (New Advent, Waterworth, BookOfConcord.org, CCEL, the 1662 Prayer Book) and the OCA. No text of the Rite of
Penance is reproduced beyond the absolution formula the Catechism already quotes. Review item 10.27.

## 11. Checks (against the committed baseline `1c78465`)

- `npx tsc --noEmit` 0; `npm run lint` clean; `npm test` 111/111; `npm run build` exit 0; `npm run export:verify`
  verified; `npm run check` exit 0: saints 1,100/1,100 (Marian snapshot), learning 798/798, studies 18,802/18,802,
  liturgy 33,916/33,916, today 9,041/9,041, prayer 753/753, Examination of Conscience 125/125, Bible study 6,429/6,429,
  devotions 489/489, journeys 3,137/3,137, Scripture links 4,705/4,705, navigation 13,182/13,182 (551 pages), depth
  8,636/8,636, search safety 75/75 and 71/71, privacy 7/7, held recordings 0 problems. Curriculum inventory checks pass.
- **Check change (documented):** `check:depth` gains the Batch 8 block: the Confession snapshot (model pages identical;
  earlier text kept in order on the other three; KEEP status), the new anchors, and wording checks (mercy first; textual
  history; the limits of the evidence; no replacement theology; penance not a price; the seal and abuse; no legal
  claims; no independent priestly power; no grave-matter lists or repeat-confession instructions in the new text). No
  other check was changed.
- **One search regression found and fixed during the batch:** the keyword "Council of Trent" on `confession` pushed the
  Advanced Studies lesson out of the top five for that query (`check:studies`); the keyword was replaced.
- **Export comparison** (rebuilt `1c78465` export → Batch 8): routes 551 → 551, none missing; element ids 8,730 → 8,772,
  none missing; internal link targets 788 → 788 (the two "missing" entries are the build-hashed CSS and font file names,
  which change on every build); distinct external links 2,479 → 2,505; crisis notices on 13 pages, unchanged. Changed
  main content: the three topics, `/apologetics`, `/apologetics/eastern-orthodoxy`, `/resources`, `/` ("All 47
  objections").
- **Browser** (headless Chrome, axe-core): the five Confession pages plus `/examination-of-conscience`, `/apologetics`,
  `/apologetics/protestantism`, `/apologetics/eastern-orthodoxy`, `/topic/abuse-crisis`, `/topic/the-rosary`,
  `/prayer/rosary`, `/learn/foundations` and `/topic/coping-with-grief`, at 320, 390, 1024 and 1280 pixels, light and
  dark, and at 200% text: 98 views, **0 axe violations**, 11 anchors opened and in view (including
  `/topic/confession#history-at-a-glance` and `#the-seal-and-abuse`). The only overflow is the `/apologetics` tab strip,
  identical in the baseline.
- **Search spot-checks:** "history of confession", "public penance", "seal of confession", "Psalm 51", "David and
  Nathan" → `confession`; "why confess to a priest", "can a priest forgive sins", "was confession invented", "Orthodox
  confession", "Lutheran confession" → `why-confess-to-a-priest`; "how to go to confession" → the practical guide first.
  Unchanged from the baseline: "scrupulosity" → `/examination-of-conscience`; "I keep confessing the same sins over and
  over", "is my sin too big" → `confession`; "contrition" → the Act of Contrition; "I was abused by a priest" →
  `abuse-crisis`.
- **Preserved:** the seven destinations (Home · Today · Learn · Defend · Pray · Live · Warfare); Today, Prayer and the
  Rosary, the Rosary history, the Marian topics, OCIA, Mass guides, Foundations, Advanced Studies, Liturgical Bible Study,
  the practical Confession guides, the Examination of Conscience, scrupulosity safeguards, abuse-reporting help, crisis
  notices and search safety (covered by the checks above).

## 12. Scrupulosity navigation (Batch 6 limitation), deferred work and NE5 gaps

- **Assessment.** "What is Confession?", "How do I go to Confession?" and "Mortal and Venial Sin" already show the
  Examination of Conscience card (`examinationTopics.linkFrom`). "How are we saved?" (where Batch 6 put the text pointer)
  and "Why confess to a priest?" do not. **Smallest improvement, proposed and not made:** add those two slugs to
  `examinationTopics.linkFrom` (one line of data; the existing card appears), optionally pointing the card to
  `#peace` ("If examining your conscience makes you anxious") on pages that mention scrupulosity. Review item 7.16.
- Deferred work and multimedia gaps: `docs/educational-vision.md`, "Deferred from NE3 Batch 8". No new video; no
  sensitive pastoral recording.
- **NE4 connections prepared, not built:** NE4E (an interactive history of penance from §5's dated sources); NE4A
  (Leviticus 16 and Hebrews 9). Batch 9, NE4, NE5 and NE6 were not started.

## 13. Before and after (representative)

- **`confession`, the first paragraph in Learn more.** Before: "Why it exists: new life in Christ, given in Baptism, can
  be weakened and even lost by sin…". After: "God's mercy comes first: the sacrament begins with God, not with our
  effort… No one has to become perfect before coming back; the sacrament exists for sinners." The earlier paragraph
  follows unchanged.
- **History.** Before: one sentence ("the form of the sacrament has changed over the centuries, but its basic structure
  has not", on `why-confess-to-a-priest`). After: twelve dated paragraphs, from the New Testament to 1973, including
  "Public penance was not public confession" and "The council did not invent confession."
- **John 20.** Before: "To forgive or retain, the apostles had to know which sins were being confessed" (kept). After,
  added: "That is what the passage states… No single verse sets out every feature of the sacrament as it is celebrated
  today."
- **Protestants.** Before: "many Protestants hold that Christians should confess directly to God, while Lutherans retain
  private absolution" (kept). After, added: Lutheran, Anglican, Reformed and Baptist texts, ending "Not all Protestants
  reject confession to another person."

## 14. Limitations and review requirements

- Pastoral (1.21), theology (2.35), liturgy and canon law (4.18), history and interreligious (6.24), scrupulosity
  navigation (7.16), safeguarding (8.12, P0), copyright (10.27). The existing pastoral items on these pages remain open.
- Specific uncertainties: Leo's Letter 168 quoted through the CE; the line drawn between Trent's doctrine and its
  historical remark; "the duty falls on the confessor and on anyone who comes to know what was confessed… it exists to
  protect the penitent"; the general description of Orthodox and Baptist practice; the length of "What is Confession?"
  (36 paragraphs, all in Learn more and anchored).

## 15. Files changed in Batch 8

Content: `content/topics/sacraments.ts`, `content/topics/index.ts`, `content/resources.ts`. Checks:
`scripts/checks/depth.mjs`. New: `docs/evidence/confession-snapshot.json`, this file. Docs: `docs/content-log.md`,
`docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/master-curriculum.md`, `docs/ne3-standard.md`,
`docs/review-packages.md`, and the generated `docs/review/register.csv`, `docs/review/register.md` and files in
`docs/review/packages/`.
