# NE3 Batch 7: The Blessed Virgin Mary, with the history and meaning of the Rosary (2026-12-13)

**Status:** implemented locally; awaiting the owner's personal review. Nothing is staged or committed. Every topic
changed here is *Draft*. Nothing in this batch is qualified, human or ecclesiastical review, and no review item or
release requirement is closed or downgraded. The checks described below are automated checks only. Source matching
(reading a passage and confirming that the app's sentence agrees with it) is not qualified review.

**Baseline.** The combined commit `9bc877b` ("feat: NE3 Batches 4-6 …") was confirmed before work began: it contains the
Batch 4, 5 and 6 content and evidence, and the working tree was clean and in step with `origin/main`. Its production
export (build exit 0), `content/` and `lib/` were copied before any Batch 7 change, and every comparison in §11 is
against that copy. Standard: `docs/ne3-standard.md`. Earlier evidence: `docs/evidence/ne3-batch-1.md` … `-6.md`.

**Scope (as approved):** the standard's §3 row for Batch 7 (`who-is-mary`, `mother-of-god`, `why-honor-mary`,
`praying-to-saints`; new topics on the Assumption and the Perpetual Virginity; *Mater Populi Fidelis* on Marian titles),
the carried-forward item on `why-honor-mary` (the Mediatrix title), and the owner's amendment "The History and Meaning
of the Holy Rosary". `immaculate-conception` was deepened because the brief's §5 covers all four dogmas.

## 1. Scope decisions

- **Two new topics, as authorized.** Neither existed. They use the slugs and questions already planned in
  `docs/master-curriculum.md`: `perpetual-virginity` ("Was Mary always a virgin?") and `assumption` ("What is the
  Assumption?"), both in the Marian category, marked built (✓) in the inventory. No other page was created.
- **The Rosary history deepens an existing topic; the optional page was not created.** The amendment prefers deepening
  an existing educational topic. `the-rosary` ("How do I pray the Rosary?") is the educational Rosary topic and is not in
  the Marian snapshot, so seventeen labelled paragraphs were added after its existing seven, which are unchanged. Its
  presentation is unchanged too (no `core`, everything under Learn more, the how-to first). The praying experience,
  `/prayer/rosary`, is untouched except for one link, "The history and meaning of the Rosary", in its last section,
  "Understanding the Rosary", after Today's Rosary, the steps, the guided decades, the recordings and the mysteries.
- **The Marian snapshot governs the existing pages.** `check:saints` requires every earlier paragraph, summary,
  resource and Scripture reference on the Marian topics to stay word for word. Nothing was rewritten or condensed:
  paragraphs were added after the existing ones, Scripture references gained notes, and debate sections (not
  snapshotted) were corrected where needed. The snapshot file was not changed.
- **Advanced Studies documents reused.** *Mater Populi Fidelis*, *Redemptoris Mater*, the 2024 Norms, the 1994
  Assyrian and 1984 Syriac Orthodox declarations and Augustine's *On Nature and Grace* already exist as `st-*`
  resources; the topics cite those rather than duplicating them.
- **No new tradition pages.** The Assyrian Church of the East and the Oriental Orthodox Churches are treated in
  `mother-of-god`'s explanation; Lutheran, Reformed, Anglican and Baptist views sit inside the Protestant perspective,
  labelled by confession. Reformers' personal statements on Mary were left out (see §6).
- **No apparition profiles, no chronology.** Apparitions are treated only as private revelation (CCC 66–67; 2024
  Norms). The full chronology is reserved for NE4E (§12).

## 2. Summary (before → after, counted from the data and the build)

| | Before (`9bc877b`) | After |
|---|---|---|
| Topics | 252 | 254 |
| Built pages | 549 | 551 |
| Topics with the teaching shown open | 61 | 63 |
| Paragraph anchors | 1,622 | 1,685 |
| Scripture notes | 331 | 385 |
| Resources | 1,996 | 2,009 |
| Debate topics | 41 | 43 |
| Common objections | 45 | 46 |
| Review register | 219 items, 19 release blockers | 224 items, 19 release blockers, none closed |

Per topic (paragraphs / words in the explanation / Scripture references with notes):

| Topic | Before | After |
|---|---|---|
| `who-is-mary` | 7 / 902 / 0 of 4 | 16 / 2,160 / 9 of 9 |
| `why-honor-mary` | 6 / 509 / 0 of 5 | 11 / 1,118 / 6 of 6 |
| `mother-of-god` | 5 / 343 / 0 of 3 | 10 / 801 / 3 of 3 |
| `immaculate-conception` | 9 / 852 / 0 of 5 | 12 / 1,150 / 6 of 6 |
| `praying-to-saints` | 6 / 353 / 0 of 5 | 9 / 671 / 9 of 9 |
| `perpetual-virginity` (new) | — | 10 / 1,009 / 9 of 9 |
| `assumption` (new) | — | 10 / 913 / 6 of 6 |
| `the-rosary` | 7 / 522 / 0 of 3 | 24 / 2,164 / 6 of 6 |
| `hail-mary` | 5 / 232 / 0 of 2 | 6 / 316 / 0 of 2 (presentation unchanged) |

## 3. Per topic

### `who-is-mary` (core 3, unchanged)
Added: "A woman of Israel" (betrothal; the Law kept, Luke 2:21–24, 41, Leviticus 12:8; the Magnificat and Hannah; LG 55);
"What Scripture tells us, and what it does not" (every New Testament appearance; John never names her; her age and
parents' names not in Scripture; the Protoevangelium labelled not historical record; age estimates not facts); "A
disciple, not a passive instrument" (LG 56, 58; RM 14; Luke 11:27–28; Augustine, *Of Holy Virginity* 3); "Reading the
Old Testament with Mary in view" (the five kinds of reading kept apart; LG 55; PBC 2001, 21–22); "The woman and her
offspring" (Genesis 3:15, the Hebrew, the Vulgate *ipsa*; CCC 410–411; MPF 5–6); "A virgin shall conceive" (Isaiah
7:14, 'almah and parthenos, the Syro-Ephraimite setting, the Jewish reading); "Daughter of Zion" (Zephaniah 3,
Zechariah 9; LG 55; MPF 8; "not a replacement for it"); "The woman clothed with the sun" (Revelation 12 as God's people
and, in Catholic tradition, Mary; MPF 6; LG 53, 63); a pointer to the two new topics. Related: `perpetual-virginity`,
`assumption`, `the-rosary`.

### `why-honor-mary` (core 2, unchanged)
Added: "Worship and honor in plain words" (LG 67); "Titles and their limits" (LG 62; CCC 969; MPF 22, 24–25, 27, 37);
"Mediatrix of all graces" (MPF 53, 67–68); "The queen mother, and its limits" (1 Kings 15:13; 1 Kings 2:20–24; Ad
Caeli Reginam 39); "Apparitions and private revelation" (CCC 66–67; DDF Norms 2024, 12). Debate answer on titles
corrected (§8).

### `mother-of-god` (core 2, unchanged)
Added: Gregory of Nazianzus, Letter 101; Sub tuum praesidium and its disputed date; Nestorius and Cyril (CE "Nestorius";
CCC 466); the Assyrian Church of the East (1994 declaration, quoted); the Oriental Orthodox Churches (1984 Syriac
Orthodox declaration). The page no longer leaves the Assyrian Church to be read as "Nestorian"; the earlier paragraph
"Why it was defined", which speaks of "the Nestorian teaching" as the Catechism does, is unchanged (snapshot).

### `immaculate-conception` (core 3, unchanged)
Added: "Full of grace" (kecharitōmenē; MPF 38; RM 8–9; Ephesians 1:6; not a proof by itself); "Augustine on Mary and
sin" (*On Nature and Grace* 42, personal sins); "Settled step by step" (*Grave nimis*, 1483; Trent, Session 5; the
consultation before 1854). Luke 1:47 and Romans 3:23 were already answered in the debate section; Romans 3:21–26 is now
a referenced passage with a note. Aquinas and Scotus were already presented in context (Batch 0 era paragraph, kept).

### `perpetual-virginity` (new, core 2)
What the Church teaches (CCC 496–507, 510); why it matters (CCC 503, 506–507); not a judgment on marriage (CCC 2362);
the brothers and sisters (Mark 6:3; Matthew 13:55–56; Mark 3:31–35; John 7:5; Acts 1:14; Galatians 1:19; adelphos;
Genesis 13:8, 14:14, 29:15; Matthew 27:56; CCC 500); the three ancient explanations (Helvidian, Epiphanian,
Hieronymian; none defined); "until" and "firstborn" (Matthew 1:25 and 2 Samuel 6:23 in the King James wording; Matthew
28:20; Luke 2:7; Exodus 13:2); John 19 as inference; "Honest about the evidence" (no linguistic argument settles it;
the NABRE note on Mark 6:3 paraphrased); early witnesses including Tertullian's contrary view; Constantinople II; the
Lateran Synod of 649 (as cited in CCC 496); other Christians. Debate: Protestant perspective, four arguments; Fathers:
Origen, Jerome.

### `assumption` (new, core 2)
What was defined (MD 44; CCC 966); why it matters (CCC 966; 1 Corinthians 15:20–23; LG 68); whether Mary died (left
open; MD 14, 17); what Scripture says and does not say (MD 26, 38–39; Revelation 11:19–12 read at Mass); the early
record (Epiphanius via Shoemaker; the Transitus narratives; CE "nothing certain is known"); legends and the faith (MD 12,
16–17); the feast in East and West (CE: Palestine before 500, Maurice, Sergius I); tombs and relics (not proof); defined
after consultation (MD 11–12); other Christians. Debate: Protestant (three arguments) and Eastern Orthodox (two).

### `praying-to-saints` (core 2, unchanged)
Added: "Asking each other to pray" (1 Timothy 2:1–5; James 5:16; CCC 954–956); "A cloud of witnesses" (Hebrews 12:1,
22–24, not overstated; Zechariah 1:12; Revelation 6:9–10; MPF 40); "What the Church does not claim" (no omniscience;
how the saints know is not defined; speculation is theology, not doctrine; Hebrews 4:16).

### `the-rosary` and `hail-mary` (the amendment)
See §5 for the history. Structure and meaning: "Rooted in Scripture", "Why each part is there" (RVM 29–35), "Centered
on Christ" (MC 46–47; RVM 1). Objections: "A later development", "Not instead of Jesus", with the existing paragraphs on
Matthew 6:7 and on the Rosary's being recommended, not required. "No guarantees" (no promises of protection or
outcome; Rosary "promises" are private revelation or legend). `hail-mary`: "A prayer that grew".

## 4. Biblical foundations

Readings are labelled by kind, as the brief's §4 asks:
- **Explicit fulfilment stated by the New Testament:** Isaiah 7:14 in Matthew 1:22–23.
- **Literary echoes the evangelist seems to intend:** the Visitation and 2 Samuel 6 (existing paragraph; "Luke never
  calls Mary the ark" added to the note); the Magnificat and Hannah's song.
- **Early typology:** the new Eve (Justin, Irenaeus; existing paragraphs).
- **Later interpretation:** the Vulgate's *ipsa*; titles from the Psalms and the Song of Songs; Psalm 132:8 and Psalm 45
  applied to the Assumption, which Pius XII himself calls "rather free" (MD 26).
- **Disputed:** Revelation 12 (people of God and Mary); the queen mother (limits: 1 Kings 15:13, 2:20–24); "brothers",
  "until" and "firstborn".
- **The Jewish reading** of Isaiah 7:14 is stated, with the Hebrew and its setting, and the PBC (2001, 21–22) is cited
  for its legitimacy. No sentence presents the Church as replacing Israel.
- Every Scripture reference on the eight Batch 7 topics has a note (54 notes), checked by `check:depth`.

## 5. Historical evidence

**The Rosary (amendment).** Kept apart as historical fact, devotional tradition, private revelation and disputed claim:
- *Fact (CE "Rosary", Thurston and Shipman, 1912):* prayer counters (Palladius on Paul the hermit); the "paternoster"
  beads and the Paris guilds of 1268; 50 or 150 Hail Marys before Dominic; meditations introduced in the fifteenth
  century (attributed to Dominic of Prussia), with methods still varied at its end.
- *Fact (CE "Hail Mary", Thurston, 1910):* the prayer's growth to the Roman Breviary of 1568.
- *Papal acts:* Consueverunt Romani Pontifices, 1569 (EWTN translation: 150 Hail Marys "according to the number of the
  Davidic Psalter"; Dominic's role "as is piously believed"); Lepanto, the commemoration, Gregory XIII's renaming and
  Clement XI's extension (Leo XIII, Supremi Apostolatus Officio, 1883); October (SAO; RVM 2); MC 42–55 (1974); RVM
  (2002).
- *Tradition and its limits:* the Dominic tradition; the silence of the earliest Lives; Alan de la Roche (CE "Alanus de
  Rupe", McNicholas, 1907: his accounts of Dominic's visions "are not to be regarded as historical"; "often called
  Blessed" is used because no formal beatification was found); Leo X's reserved wording. The defenders' view is cited
  (Shaun McAfee, Catholic Answers, 2025, who acknowledges the documentary gap). Paul VI: the Dominicans are "by tradition
  the guardians and promoters" (MC 43).
- *Private revelation:* Lourdes and Fatima (CCC 67).
- The Rosary is never presented as fully formed in the thirteenth century; "History at a glance" says it "was not given
  all at once" (RVM 1; CCC 2678).
- Lepanto is presented without hostility toward any people.

**Marian history.** Sub tuum praesidium: P. Rylands III 470; Roberts placed it no earlier than the fourth century, Lobel
argued for the third, and Förster, de Bruyn and Mihálykó argued for the sixth century or later (Roger Pearse's 2023
review of the scholarship); the page says only that the date is disputed and that the papyrus cannot be relied on as
pre-Ephesus evidence. Nestorius (CE, Chapman, 1911: consecrated April 428; sermons against Theotokos late 428 or early
429). Epiphanius via Shoemaker (already on `who-is-mary`). *Grave nimis* (Denzinger, Deferrari 735). Trent V (Papal
Encyclicals Online). The Assumption feast (CE, Holweck, 1907).

**Evidence that does not fit later formulations** (brief §10): Tertullian on Mary's virginity in childbirth and after
(*De carne Christi* 23; *De Monogamia* 8), shown on `perpetual-virginity`; Epiphanius's uncertainty; the late Transitus
narratives. Read but not used on a page: Chrysostom, Homily 44 on Matthew ("superfluous vanity" at Mark 3) and Basil,
Letter 260 (Simeon's sword as doubt). They belong to the NE4E chronology (§12). One line in Ephrem's Nativity hymns
hostile to the Jewish people was read and deliberately not quoted.

## 6. Other Christians

- **Eastern Orthodox:** Ever-Virgin and the Dormition (OCA, "Dormition of … the Theotokos"); a debate perspective on
  `assumption`; the existing perspective on `immaculate-conception` kept.
- **Oriental Orthodox:** Theotokos (CCC 2678 names the Armenian, Coptic and Syriac traditions); the 1984 Catholic–
  Syriac Orthodox declaration ("differences in terminology and culture"). No Oriental Orthodox Marian text was read.
- **Assyrian Church of the East:** the 1994 Common Christological Declaration, quoted; "Nestorian" not applied.
- **Lutheran:** Formula of Concord SD VIII ("remained a virgin"; "truly the mother of God"); Smalcald Articles Part I,
  Article IV ("pure, holy [and always] Virgin Mary", the bracketed words as printed in the Book of Concord's English
  text); Smalcald II.2 on invocation (existing).
- **Reformed, Baptist, evangelical:** described as commonly holding that Mary had later children and rejecting the
  Assumption; Westminster Confession 1.6 for the Scripture principle. The Baptist Faith and Message could not be opened
  (Cloudflare) and is not cited.
- **Anglican and Lutheran calendars:** a feast of St. Mary on 15 August without a bodily assumption, stated generally.
- **Reformers' personal statements:** omitted. Calvin's commentary on Matthew 1:25 could not be located in the CCEL
  edition, and the Luther and Zwingli quotations that circulate could not be verified to an edition in this batch.

## 7. Objections and hard questions now addressed

Is perpetual virginity biblical; the brothers and sisters; Matthew 1:25; Luke 2:7; John 19; is it anti-marriage; is the
Assumption biblical; why so late; apocryphal origins; did Mary die; relics; does the Immaculate Conception rest on one
Greek word; Romans 3:23 and Luke 1:47 (existing); Co-redemptrix and Mediatrix; are apparitions required; can saints
hear prayers; is Jesus reluctant; Hebrews 12; is the Rosary biblical; why repeat; Matthew 6:7 (existing); does it
worship Mary; why not pray to Jesus directly; did the apostles pray it; why practise a later development; is it
required (existing); St. Dominic; the Rosary "promises".

## 8. Corrections made in this batch

1. **`why-honor-mary`, debate answer on Mary's titles.** Before: "The Church uses these titles but teaches that Mary's
   role “in no way obscures or diminishes this unique mediation of Christ…”" (it could be read as saying the Church
   uses all three titles, Advocate, Mediatrix and Queen of Heaven, without qualification). After: "The Church uses some
   of these titles, always in a sense that takes nothing from Christ…", adding LG 62 and MPF 22, 24–25 (Co-redemptrix
   always inappropriate; Mediatrix only in a subordinate sense, with special prudence). Source: MPF, read on vatican.va.
   This closes the Batch 0 carry-forward in `docs/ne3-standard.md` §3 as *content work*, not as review.
2. **Apologetics:** "Mary had other children." now points to `perpetual-virginity` (it pointed to `who-is-mary`, whose
   paragraph remains).
3. **Today:** 15 August (the Assumption) now points to `assumption` instead of `who-is-mary`.

No prayer text was changed. No prayer was rewritten under MPF: the note concerns titles in teaching, and the Marian
prayer collections, the Rosary texts and the Marian saint profiles are unchanged (§11). The permissions inventory and the
Marian snapshot were not changed.

## 9. Sources and verification (each opened and read on 2026-12-13 unless noted)

- **vatican.va:** Mater Populi Fidelis (DDF, approved by Leo XIV 7 October 2025, dated 4 November 2025); Lumen Gentium
  52–69; Munificentissimus Deus 10–44; Redemptoris Mater 8–20, 38–46; Marialis Cultus 42–55; Rosarium Virginis Mariae
  1–38; Supremi Apostolatus Officio; DDF Norms 2024 (presentation and §§11–17); Directory on Popular Piety 183–207; the
  1994 Assyrian and 1984 Syriac Orthodox declarations; PBC 2001, 21–22; the Catechism (484–511, 963–975, 66–67, 94, 410–
  411, 466, 891, 954–957, 2362, 2668, 2673–2679, 2683, 2708).
- **Papal Encyclicals Online:** Ineffabilis Deus; Ephesus (Cyril); Trent, Session 5. **EWTN:** Consueverunt Romani
  Pontifices. **Denzinger** (patristica.net, Deferrari numbering): Lateran 649 can. 3 (256); Grave nimis (735).
- **New Advent:** Ignatius, Justin, Irenaeus (3.22, 5.19), Tertullian (*De carne Christi*, *De Monogamia*), Origen
  (*Commentary on Matthew* 10.17), Gregory Nazianzen (Ep. 101), Jerome (*Against Helvidius*), Augustine (*Nature and
  Grace*, *Holy Virginity*), Chrysostom (Hom. 44 on Matthew), Basil (Ep. 260), Ephrem (Nativity hymns), John of
  Damascus; Aquinas III q. 27–28; Catholic Encyclopedia: Rosary, Hail Mary, Alanus de Rupe, Assumption, Immaculate
  Conception, Nestorius.
- **Book of Concord:** Formula of Concord SD VIII; Smalcald Articles I and II.2. **OCA:** Dormition. **Roger Pearse**
  (2023) on P. Rylands III 470. **Catholic Answers:** McAfee (2025).
- **NABRE notes** (bible.usccb.org, read in Chrome, paraphrased only): Genesis 3:15; Exodus 25; 2 Samuel 6; 1 Kings 2,
  15; 1 Samuel 2; Isaiah 7:14; Zephaniah 3; Matthew 1:25, 6:7, 12:46–50; Mark 3, 6:3; Luke 1–2, 11:27–28; John 2:4,
  7:3, 19:25–27; Galatians 1:19; Romans 3; 1 Timothy 2:5; Hebrews 12; Revelation 12.
- **Not opened:** op.org and bfm.sbc.net (Cloudflare); the OCA "Virgin Mary" page (not found); the 1973 Paul VI–Shenouda
  declaration URL (404). None is cited.
- New resources: 13 (listed in `content/resources.ts`, "NE3 Batch 7"); none duplicates an Advanced Studies title and URL.

## 10. Permissions

NABRE wording and notes paraphrased with attribution ("the U.S. bishops' translation"); no NABRE sentence is quoted.
Scripture is quoted only from the King James Version where named ("had no child unto the day of her death", 2 Samuel
6:23) or as quoted in a Church document; other verses are paraphrased. Short quotations from vatican.va, the Catechism,
Papal Encyclicals Online, EWTN, Denzinger, New Advent (Fathers in public-domain translations; Catholic Encyclopedia),
the Book of Concord and the OCA. Review item 10.26.

## 11. Checks (against the committed baseline `9bc877b`)

- `npx tsc --noEmit` 0; `npm run lint` clean; `npm test` 111/111; `npm run build` exit 0; `npm run export:verify`
  verified; `npm run check` exit 0: saints 1,100/1,100 (the Marian snapshot holds), learning 798/798, studies
  18,802/18,802, liturgy 33,916/33,916, today 9,041/9,041, prayer 753/753, examination 125/125, Bible study
  6,429/6,429, devotions 489/489, journeys 3,137/3,137, Scripture links 4,628/4,628, navigation 13,182/13,182 (551
  pages), depth 8,484/8,484, search safety 71/71 and privacy 7/7, held recordings 0 problems. Curriculum inventory
  checks passed.
- **Check changes (documented):** `check:depth` gains the Batch 7 assertions (notes on every reference; kept anchors;
  core values; the two topics; the labels; MPF wording; no topic but `why-honor-mary` names Co-redemptrix; the Assyrian
  wording; Sub tuum's date; Rosary history kept apart from tradition; no guarantees). `check:prayer` now accepts a link
  from a prayer page to an existing topic (optionally with an anchor), and checks that the Rosary history link sits in
  "Understanding the Rosary", after the prayers and mysteries. Its existing checks (section order, steps, visible
  prayers, guided decades, recordings) are unchanged and pass.
- **Export comparison** (`9bc877b` export → Batch 7): routes 549 → 551, none missing; element ids 8,589 → 8,730, none
  missing; internal link targets 785 → 788, none missing; distinct external links 2,452 → 2,479. Crisis notices on 13
  pages, unchanged. Changed main content: the seven Marian and Rosary topics, `/prayer/rosary` (the one link), the
  Marian category, `/apologetics` and its Protestant and Orthodox pages, `/learn/foundations`, the two Advanced Studies
  lessons, `/resources`, `/start` (OCIA lists) and `/` ("All 46 objections").
- **Browser** (headless Chrome, axe-core): the nine topics plus `/prayer/rosary`, `/prayer/marian`, the Marian category,
  `/apologetics`, `/apologetics/protestantism`, `/apologetics/eastern-orthodoxy`, `/learn/foundations`,
  `/topic/abuse-crisis` and `/topic/coping-with-grief`, at 320, 390, 1024 and 1280 pixels, light and dark, and at 200%
  text: 126 views, **0 axe violations**, 73 anchors opened and in view (including `/topic/the-rosary#history-at-a-glance`,
  which opens Learn more). The only overflow is the `/apologetics` tab strip at 320 and 390 pixels; the same run on the
  baseline export gives the identical result, so it predates this batch (Batch 6's evidence recorded it only at 200%
  text; this run also finds it at 100%).
- **Search spot-checks:** "was Mary always a virgin", "brothers of Jesus", "perpetual virginity" → `perpetual-virginity`;
  "Assumption", "Dormition", "did Mary die" → `assumption`; "Theotokos", "Nestorius" → `mother-of-god`; "Mediatrix" →
  `why-honor-mary`; "Co-redemptrix" → the Advanced Studies lesson, then `why-honor-mary`; "history of the Rosary", "St
  Dominic Rosary", "Lepanto" → `the-rosary`; "how to pray the Rosary" → `/prayer/rosary`. "did Mary have other
  children" lists `who-is-mary` first and `perpetual-virginity` second. "apparitions" lists `divine-revelation` and the
  private-revelation lesson, not `why-honor-mary`.
- **Preserved:** the seven destinations (Home · Today · Learn · Defend · Pray · Live · Warfare); Today, Prayer and the
  Rosary (today's mysteries, guided prayer, recordings, prayer texts, navigation), the Marian prayer collection, the
  Marian saint profiles, the calendar, OCIA, the Mass guides, Foundations, Advanced Studies, Liturgical Bible Study, the
  Four Gospels, Inerrancy, Four Marks and the salvation topics; the abuse page, reporting guidance, crisis notices,
  scrupulosity safeguards and search safety (covered by the checks above).

## 12. Multimedia (NE5 gaps), NE4 connections and deferred work

No new video. Existing verified items stay attached. Gaps and deferred opportunities are recorded in
`docs/educational-vision.md` ("Deferred from NE3 Batch 7"). NE4 connections prepared, not built: NE4E (a Marian
chronology using §5's dated sources, including Chrysostom and Basil); NE4A–D (Isaiah 7:14 and Revelation 12 for
biblical studies; Ephesus and the Assyrian declaration for Christology and the councils; MPF for doctrine and
development). NE5, NE6, Batch 8 and Batch 9 were not started.

## 13. Before and after (representative)

- **`why-honor-mary`, debate answer.** Before: "The Church uses these titles but teaches…". After: "The Church uses
  some of these titles, always in a sense that takes nothing from Christ… In 2025 the Holy See judged the title
  “Co-redemptrix” always inappropriate, and asked for special prudence with “Mediatrix,” which may be used only in a
  subordinate sense (Mater Populi Fidelis 22, 24–25)."
- **`mother-of-god`.** Before: nothing on the Churches that did not receive Ephesus. After: the Assyrian Church's own
  form of prayer, "the Mother of Christ our God and Saviour", and both Churches' recognition of "the legitimacy and
  rightness of these expressions of the same faith".
- **`the-rosary`.** Before: seven paragraphs on how to pray it, with one sentence of history ("It grew up in medieval
  Western piety"). After: "History at a glance: the Rosary was not given all at once…", followed by its history from
  prayer counters to 2002, the St. Dominic question ("Catholics are free to weigh the historical question"), why each
  part is there, and "No guarantees".
- **`who-is-mary`.** New: "Mary remains a daughter of Israel, not a replacement for it."
- **`perpetual-virginity`.** New: "no argument from language settles the question."

## 14. Uncertainty and review requirements

- Doctrinal weighting, the MPF correction and the treatment of the brothers: item 2.34.
- Historical accuracy and fairness to each tradition, the Dominic question, Lepanto, the early Assumption record and
  the Jewish reading: item 6.23.
- Pastoral tone of devotion, apparitions and "No guarantees": item 1.20.
- Feasts, the Lectionary reading and the Rosary's parts; the placement of the link: item 4.17.
- Quotations and paraphrases: item 10.26.
- Specific uncertainties: "often called Blessed" for Alan de la Roche; the statement that the Assumption is generally
  regarded as the only solemn papal definition since Vatican I; the generalizations about Orthodox objections, Eastern
  views of the brothers and Anglican and Lutheran calendars; "Christotokos" (well attested, but not in the CE article
  read); the Smalcald brackets.

## 15. Files changed in Batch 7

Content: `content/topics/mary-and-saints.ts`, `content/topics/prayer.ts`, `content/topics/index.ts`,
`content/resources.ts`, `content/prayers.ts`, `content/saints.ts`, `content/learning.ts`, `content/ocia.ts`,
`content/today.ts`, `content/curriculum/church-mary-saints.ts`. Checks: `scripts/checks/depth.mjs`,
`scripts/checks/prayer.mjs`. Docs: `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`,
`docs/master-curriculum.md`, `docs/ne3-standard.md`, `docs/review-packages.md`, the generated `docs/review/register.csv`,
`docs/review/register.md` and five files in `docs/review/packages/`, and this file.
