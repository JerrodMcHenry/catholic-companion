# NE4A Batch A5: Salvation History: The Second Temple World and Jesus Christ (2026-12-13)

Baseline: the committed `584e015` (NE4A Batch A4, approved by the owner, including moving the Jeremiah covenant-thread
stop to Era 8, the A3 regression snapshot and keeping Eras 7 and 8 at their current length). I confirmed it before
starting: a clean tree, `main` level with `origin/main`, nothing staged, and every A4 file in the commit. The A4
baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks. No review item was closed or downgraded.

## 1. Scope

**Built, as authorized:**
- Era 9, "The Second Temple World" (`/learn/salvation-history/the-second-temple-world`: 1 and 2 Maccabees, Daniel 7–12,
  Sirach, Wisdom, Judith, Esther, with Josephus, the Dead Sea Scrolls, inscriptions and coins);
- Era 10, "Jesus Christ and the New Covenant" (`/learn/salvation-history/jesus-christ-and-the-new-covenant`: the four
  Gospels, Acts 1, 1 Corinthians 11 and 15, with Josephus and Tacitus);
- their integration into the overview, previous/next navigation, the covenant thread, search and bookmarks;
- educational connections through links into existing topics and back into Eras 1–9 (§7);
- regression protection for the approved A4 eras (`docs/evidence/salvation-history-a4-snapshot.json`), beside the A1,
  A2 and A3 snapshots, which are unchanged;
- the check updates and these documents.

**Not built:**
- A6 and later batches; NE4B, NE4C, NE4D, NE4E, NE5 and NE6;
- no route beyond the two era pages; no navigation tab; no reading mode; no redesign; no change to any approved page's
  design;
- no introductions to the books of Maccabees, Sirach, Wisdom, Judith, Esther or the Gospels (NE4B); no history of the
  canon or of the Scrolls as manuscripts (NE4C); no biography or saint pages;
- Pentecost and the apostolic Church (Era 11): Era 10 ends with the apostles waiting in prayer;
- no dependency, account, database or backend; no change to crisis detection.

The A1 architecture is reused unchanged: the two future-era entries became `PublishedEra` objects in
`content/salvation-history.ts`, and the overview, the era page, search, Saved and the Learn card pick them up through
`publishedEras`. No page or component file changed. Eras 1–8 are as approved: the check compares the live content with
the four snapshot files. Era 8's "Next era" control became a link automatically; Era 10's "Next era" (Era 11) is shown
"in preparation" and is not linked.

**Covenant thread:** the stop "The New Covenant in Christ" (Luke 22:20; 1 Corinthians 11:25) now has
`section: "the-last-supper"` and links Era 10's Last Supper section. Its title, passage and text are unchanged.

**One sequencing note:** the approved plan's batch table put Era 9 alone in A5 and Eras 10–11 in A6. The owner's A5
brief brought Era 10 into this batch; the plan's status paragraph records this, and its table is kept as written.

## 2. Era 9: The Second Temple World

**Sections (stable ids):** `under-persian-rule` (with "What history can say about the Persian period"),
`alexander-and-the-greek-kingdoms` ("Dates of the Greek period"), `the-jews-of-alexandria` ("Alexandria in history"),
`the-scriptures-in-greek` ("What history can say about the Septuagint"), `antiochus-and-the-persecution` ("What
history can say about the persecution"), `the-maccabean-revolt` ("The family of Mattathias"),
`the-rededication-and-hanukkah` ("Dates and sources for Hanukkah"), `two-books-of-maccabees` ("When the books were
written"), `the-martyrs-and-the-hope-of-resurrection` ("Reading the martyr stories with care"), `the-hasmonean-kings`
("Dates of the Hasmonean period"), `rome-and-herod` ("What history can say about Rome and Herod"), `books-of-this-age`
("When these books were written"), `jewish-life-and-worship` ("What history can say about Jewish practice"),
`pharisees-sadducees-and-essenes` ("What history can say about the Jewish groups"), `the-dead-sea-scrolls` ("What
history can say about the Scrolls"), `hopes-for-a-messiah` ("What history can say about messianic hopes"),
`the-second-temple-world-in-the-light-of-christ`.

17 sections, 16 boxed notes, 21 people, 18 readings (two New Testament readings, marked), 32 resources, 8 topic links
under "Go deeper", 10 King James Version quotations.

**How the brief's points are met:**
- **Judaism in its own right (§2–3):** the intro says the page tells "the story of Judaism in its own right, as the
  faith of a living people, and not only as background to the Gospels"; Persian rule, the high priest, the diaspora.
- **The Greek period (§3):** Alexander, the Ptolemies and Seleucids, Hellenism and the question it raised for Jews,
  Daniel 11 read as the wars of "the king of the south" and "the king of the north".
- **The Septuagint (§6):** the Torah translated in Egypt, the other books gradually; the Letter of Aristeas presented as
  a story told to defend the translation, with Philo's enlargement; "not made all at once or by one group"; Sirach's
  grandson; books written in Greek; "no single fixed list"; the canon left "to a later part of this course" with links
  to `catholic-bible-books#what-catholics-believe` and `what-is-the-bible#how-israels-scriptures-were-gathered`; the
  New Testament's Greek quotations (Isaiah 7:14, linked to Era 7's Immanuel section).
- **Antiochus IV, the revolt and Hanukkah (§3, §5):** Jason and Menelaus, the decree, Daniel 11:31; Mattathias, the
  Sabbath decision, Judas; the rededication from 1 Maccabees 4 and 2 Maccabees 10; John 10:22; Josephus's "Lights";
  Shabbat 21b's oil story, which "is not in 1 or 2 Maccabees", with both traditions "read side by side"; Hanukkah
  "remains a living Jewish festival".
- **1 and 2 Maccabees (§5):** "not a first and second volume of one story", but "two independent works"; languages, scope,
  aims (2 Maccabees as an abridgment of Jason of Cyrene, 2 Maccabees 2:19–32).
- **Martyrdom, resurrection and prayer for the dead (§5):** Eleazar and the mother and seven sons "told here without its
  details", "not a call to seek suffering"; 2 Maccabees 7:9 quoted from CCC 992, 7:22–28 paraphrased with CCC 297,
  Daniel 12:2; 2 Maccabees 12:38–46 "In its own setting" first, then the Church's reading (CCC 958, 1032), linked to
  `purgatory#praying-for-the-dead`.
- **The Hasmoneans, Rome and Herod (§3–4):** Jonathan and Simon (1 Maccabees 14:41 paraphrased), the dynasty and the
  objections to it, Gerizim, the brothers' appeal to Rome; Pompey in the Holy of Holies; Herod's rise, building and
  cruelty; the Temple (John 2:20); Archelaus, Antipas, Philip, the prefects and the high priests.
- **The deuterocanonical books (§7):** Sirach, Wisdom, Tobit, Judith (historical fiction, per the NABRE introduction),
  Esther's Greek additions, Baruch and the Greek parts of Daniel; "when a story is set and when it was written"; no full
  introductions (NE4B).
- **Jewish life (§8):** Temple, sacrifice, priests and Levites, the half-shekel, the three pilgrimage feasts and the
  Dedication, Sabbath, Torah, prayer, synagogues, purity; "Jewish practice was not uniform"; "it cannot simply be
  assumed that later rabbinic customs were kept in the same way"; Judaism "was not a religion of mere outward rules"
  (CCC 839, 1096).
- **Groups (§9):** Pharisees, Sadducees and Essenes as movements, not denominations; scribes (an occupation), chief
  priests and the council, Herodians, Samaritans (a related community); "arguments within Judaism"; Mark 12:34; CCC 575
  and 579; "not a fair name for a hypocrite"; "not a religion of empty legalism"; Judas the Galilean and the fourth
  philosophy; "the Zealots as an organized party belong to the war against Rome that broke out in AD 66".
- **The Dead Sea Scrolls (§9):** the community, two Messiahs, the Teacher of Righteousness; the Essene link "widely
  accepted but not certain"; Jesus and John not members; the manuscripts left to a later part of the course.
- **Messianic hopes (§10):** Davidic, priestly, prophetic, Elijah, the son of man, restoration, judgment, resurrection,
  the reign of God; "Others had no particular expectation of a Messiah at all"; CCC 439; Christian fulfillment as "a
  confession of faith, made in the light of Easter"; CCC 840; linked to `who-is-jesus#what-israel-hoped-for`.

## 3. Era 10: Jesus Christ and the New Covenant

**Sections (stable ids):** `the-world-of-jesus` (with "What history can say about Galilee and Nazareth"),
`the-annunciation`, `the-birth-of-jesus` ("What history can say about the birth of Jesus"),
`the-presentation-and-the-hidden-years`, `john-the-baptist` ("John the Baptist in Josephus"), `the-kingdom-of-god`,
`the-sermon-on-the-mount`, `parables-and-mighty-works`, `the-friend-of-sinners`,
`the-twelve-and-the-women-who-followed-him`, `the-transfiguration`, `the-road-to-jerusalem` ("One cleansing of the
Temple or two?"), `the-last-supper` ("Was the Last Supper a Passover meal?"), `the-agony-and-the-trial` ("Reading the
trial with care"), `the-crucifixion` ("What history can say about the Crucifixion"), `the-resurrection` ("The
Resurrection, history and faith"), `the-ascension`, `four-gospels-one-jesus`, `israels-story-fulfilled-in-christ`.

19 sections, 8 boxed notes, 27 people, 23 readings (21 New Testament readings, each marked), 28 resources, 12 topic links
under "Go deeper", 25 King James Version quotations.

**How the brief's points are met:**
- **Narrative (§11):** from the Annunciation to the Ascension and the waiting for the Spirit, told as the Gospels tell
  it. Christology, Mariology, the Eucharist and the Resurrection are linked, not re-explained (42 anchored topic links
  in the text).
- **Historical setting (§12):** Jesus a Jew of Galilee; Nazareth (Strange); Antipas, the prefect and the high priest;
  the evidence of Jewish Galilee (Levine), with "they are not evidence for the particular events of his life"; the
  birth date ("The year of Jesus' birth is not known"; Herod's death; Quirinius and Josephus, unsettled); the
  Crucifixion date ("no date is certain"); Josephus and Tacitus via `did-jesus-exist` and `was-jesus-crucified`.
- **The Gospels (§13):** "Four Gospels, one Jesus" with Dei Verbum 19 and links to `understanding-the-four-gospels`.
  Differences are named where they matter: the infancy narratives ("This page does not merge them into one
  account"), the Temple action, the Last Supper's dating, the trial, and the Resurrection accounts ("are not merged
  here into one account").
- **Teaching (§14):** the kingdom, repentance, the Sermon on the Mount, parables, mercy to sinners, prayer and
  discipleship, linked to `what-did-jesus-teach`; Jesus' teaching "rooted in Israel's Scriptures"; disputes with
  Pharisees as "arguments within Judaism"; no pastoral advice.
- **Disciples (§15):** the call, the Twelve and the tribes of Israel, the women followers (Luke 8:1–3), Peter's
  confession and failures; explicit Gospel statements kept apart from the Catholic reading (CCC 551–553), linked to
  `peter-the-rock` and `apostolic-succession`; "The Gospels never call her a prostitute"; Pentecost reserved.
- **The Last Supper (§16):** the Passover setting; the words over bread and cup (Luke 22:19–20 KJV, with a note that
  "testament" translates covenant); Exodus 24:8, Jeremiah 31:31–34, Isaiah 53; CCC 610–611; John's foot-washing; the
  note on the dating (CCC 1340; `mass-in-scripture#the-last-supper-and-the-passover`; Benedict XVI's 2007 homily as a
  hypothesis "not accepted by everyone"); "Not a later Seder"; "The Mass does not repeat that sacrifice" (CCC
  1366–1367).
- **The Passion (§17):** Gethsemane, the arrest, Caiaphas, Peter's denial, Pilate, Barabbas, the scourging stated in
  one clause; "The Church teaches plainly that the Jewish people may not be blamed for the death of Jesus"; Nostra
  Aetate 4 quoted from CCC 597; CCC 598; the note on Matthew 27:25 and "the Jews" in John (CCC 575, 597); Pilate as
  the one who sentenced (Carter); "without dwelling on his suffering"; the Cross "does not mean that suffering is good in
  itself".
- **The Resurrection (§18):** the women and the empty tomb, Mary Magdalene, Emmaus, Thomas, Galilee, 1 Corinthians
  15:3–8; "not a return to ordinary life"; the note sets history (CCC 639–640, 643–644) beside faith (CCC 647: an event
  that "transcends" history) and the women's witness (CCC 641).
- **Figures (§19):** Zechariah, Elizabeth, Mary, Joseph, the shepherds and magi, Herod, Simeon, Anna, John, Antipas,
  Peter, Andrew, James and John, Matthew, Mary Magdalene, Joanna and Susanna, Martha, Mary and Lazarus, Zacchaeus,
  Judas, Caiaphas, Pilate, Barabbas, Simon of Cyrene, Joseph of Arimathea and Nicodemus, Thomas, Matthias. No invented
  dialogue or motive; magi legends labelled as later tradition (Landau).
- **Connections to Eras 1–9 (§20):** "Israel's story fulfilled in Christ", in eight paragraphs (creation and Adam;
  Abraham and Isaac; Passover and Exodus; Sinai, covenant and law; priesthood, sacrifice and Temple; David's line; the
  prophets, the servant and the Son of Man; the hope of resurrection). Each gives the setting, the explicit New
  Testament, the later reading, why it matters, and a link back to the era. It opens with the covenant "which has never
  been revoked (CCC 121; Nostra Aetate 4)"; the Isaac reading is labelled "typology, not something the New Testament
  states"; the Jewish reading of the prophets is respected (PBC 2001 §22).

## 4. The distinctions, carried in prose

- **Dating:** dates only inside the boxed notes. The check rejects BC dates, "about 700" and "century BC" elsewhere.
- **Scripture, history, inference and doctrine:** each "What history can say" note names its source and its limits;
  faith and history are set apart in the notes on the virginal conception (CCC 497–498) and the Resurrection.
- **Setting and composition:** Daniel, 1–2 Maccabees, Sirach, Wisdom, Judith, Esther and the Gospels.
- **The light of Christ:** both eras end with the five steps of earlier eras; Era 10's closing section does so for each
  thread.
- **Jewish sources in their own right:** Josephus (Antiquities 12.7.7, 15.11.1, 17.13.5, 18.1.1, 18.1.6, 18.5.2), the
  Talmud (Shabbat 21b), the Mishnah (Avot 1:1–12; Pesachim 10), Maimonides (Kings 11), and Jewish scholars (Levine,
  Schiffman, Reinhartz).

## 5. Historical evidence

| Evidence | What the page says it shows | What the page says it does not show, or what is uncertain |
|---|---|---|
| Alexander (334, 323 BC) and Alexandria (founded after 331 BC) | The Greek conquest and its culture; a great Jewish community | — |
| Letter of Aristeas; the Septuagint (Torah mid-third century BC) | The Torah was translated in Egypt for Jews living there | The letter is "a story told to defend the translation's authority", written a century or more later; no single fixed list of books |
| Antiochus IV (175–164 BC), the decree (167 BC), the rededication (164 BC) | The persecution and the revolt as 1–2 Maccabees and Daniel tell them | All sources are from the resisters' side; the king's motives are debated |
| 1 Maccabees (about 100 BC) and 2 Maccabees (first century BC or a little earlier) | Two independent accounts | They do not always agree on the order of events |
| Shabbat 21b | The rabbinic story of the oil | Not in 1 or 2 Maccabees; compiled centuries later |
| Hasmonean rule (152 BC; John Hyrcanus 135–104 BC; Gerizim about 110 BC), coins | The dynasty and its opponents | Beyond 1 Maccabees, mainly Josephus, about two centuries later |
| Pompey (63 BC); Herod (named 40 BC, took Jerusalem 37 BC, died 4 BC); the Temple (about 20/19 BC) | Roman control; Herod's reign and building, visible at the Temple Mount, Masada, Herodium, Caesarea | The remains "do not settle questions about the events of his reign"; the killing of the children of Bethlehem is reported only by Matthew, and historians differ |
| Josephus | Indispensable for the period | "not neutral": he wrote for Roman readers to defend his people (Mason) |
| Synagogue remains (Gamla, Masada, Herodium); the Theodotos inscription | Synagogues existed in the first century | Their origins are unclear; the Capernaum synagogue visible today is centuries later |
| Ritual baths, stone vessels, few pig bones in Galilee | A population keeping the purity and food laws | Not evidence for particular events of Jesus' life |
| Qumran (about 100 BC–AD 68) and the Scrolls | A religious community, several related groups | The Essene identification is "widely accepted but not certain"; alternative views noted |
| Nazareth excavations | A small Jewish village of perhaps a few hundred | Not mentioned in any text before the Gospels |
| Herod's death and Quirinius's census (AD 6, Josephus) | The birth before 4 BC, "perhaps between 7 and 4 BC" | Luke 2:2 and Josephus not reconciled; "none is settled" |
| Pilate (AD 26–36/37): Philo, Josephus, coins, the Caesarea inscription (1961) | The governor who sentenced Jesus | Some scholars think the Gospels portray him as weaker than he was |
| Tacitus; Josephus | The Crucifixion under Pilate | The year: AD 30 or 33 are most often proposed; "no date is certain" |
| The Jerusalem heel bone with a nail (Jehohanan) | Physical evidence of Roman crucifixion | — |
| 1 Corinthians 15 (about AD 56, CCC 639); the Gospels | What the first witnesses proclaimed | The empty tomb "is not by itself a direct proof" (CCC 640); the Resurrection "transcends" history (CCC 647) |

No claim of independent verification is made for any narrative. The no-proof check now also rejects "proves/confirms/
verifies" followed by the Maccabees, Hanukkah, Herod, the Septuagint, Jesus, the Gospels, the Incarnation, the virginal
conception, the Resurrection or the empty tomb.

## 6. Sources and verification (opened and read, 2026-12-13)

- **Scripture:** all 35 King James quotations in the two eras were matched against the King James text by script (0
  mismatches). The KJV used has no deuterocanon, so Maccabees, Sirach, Wisdom, Judith and Esther's Greek additions are
  paraphrased; 2 Maccabees 7:9 and 12:46 are quoted only as the Catechism quotes them (CCC 992, 1032). All 41 reading
  chapters of the two eras were opened on bible.usccb.org in Chrome by same-origin request (17 while drafting, the other
  24 at the final check); all returned the chapter.
- **Catechism:** 121, 297, 423, 439, 497–498, 512–560 (as a section), 525, 528, 531, 538–540, 551–556, 575, 579,
  597–598, 610–611, 639–647, 839–840, 958, 992, 1032, 1096, 1340, 1366–1367, 1965–1968, 2106, 2473, read in the text;
  every short quotation matched (CCC 597's quotation of Nostra Aetate 4 is
  quoted only up to "his Passion").
- **Church documents:** Dei Verbum 19 (read in the text); Nostra Aetate 4 (as quoted in CCC 597); Dignitatis Humanae 2
  (cited, not quoted); PBC 2001 §22; Benedict XVI, homily at the Mass of the Lord's Supper, 5 April 2007 (vatican.va;
  paraphrased).
- **NABRE introductions (USCCB, read in Chrome, paraphrased only):** 1 Maccabees, Sirach, Wisdom, Judith; Esther read
  for the Greek additions. The 2 Maccabees introduction page loaded without the introduction text, so it was not used;
  the page dates 2 Maccabees from Janowitz.
- **Bible Odyssey (Society of Biblical Literature), found through the site's article sitemap with its crawl delay
  respected:** Seeman (Maccabees; Hanukkah), Janowitz (martyrdom), Smith and Thomas (the Septuagint), Eastman
  (Alexandria), Jensen (Herod), Schiffman (the Second Temple), Mason (Josephus), MacDonald (the high priest), Garroway
  (Pharisees), Satlow (Sadducees), Zangenberg (Samaritans), Magness (Qumran), Jassen (the Scrolls community), Charlesworth
  (John and Qumran), Levine (the Jewish context of Jesus), Bonesho (Sabbath), Rogers (the revolts), Strange (Nazareth),
  Landau (the magi), Reinhartz (Caiaphas), Carter (Pilate), Powell (the Crucifixion and the Jews), Cook (crucifixion),
  Silverman and Spigel reused; Eberhart (the Last Supper), Freyne (the Twelve) and Swenson (Mary Magdalene) are listed
  under "Go deeper" but not cited in the text. Some articles
  read were not cited (for example Wassen on purity).
- **Yale RLST 152 (Dale B. Martin):** lectures 3 and 4 (new resources) and 5 and 13 (already in the library, reused),
  for the Hellenistic and Roman background and the historical study of Jesus.
- **Josephus (Whiston, Project Gutenberg):** Antiquities 12.7.7 (Lights), 15.11.1 (Herod's eighteenth year), 17.13.5 and
  18.1.1 (Quirinius), 18.1.6 (the fourth philosophy), 18.5.2 (John).
- **Sefaria (Chrome, same-origin API):** Shabbat 21b (William Davidson Edition); Mishnah Avot 1:1–12 (Mishnah Yomit).

**Errors in my own drafts caught before the content was spliced in:** a quotation of 1 Maccabees 14:41 in modern
wording (now a paraphrase); "Wisdom as the radiance of God's glory" (Hebrews' phrase; now a paraphrase of Wisdom
7:25–26); a claim that priests built the Temple's holy parts (not found in the Josephus text checked; removed); the
Theodotos inscription described beyond what the cited source says (narrowed); a statement that Samaritans "were not a
Jewish group" (Zangenberg calls them one of the communities of postexilic Judaism; rewritten); CCC 2473 and Dignitatis
Humanae 2 cited for more than they say (narrowed); Acts 1:13's list of the apostles said to end with Judas (it does not);
"the Biblical Commission says" without a paragraph number (§22 added); the Kaddish lead without a source read (replaced);
"Sirach quoted by the rabbis" without a source read (replaced by Avot 1). The check then caught the word "rejected" in
a paraphrase of Mark 8:31, "New American Bible" named in the text (the house style cites "introduction to …, below"),
and two paragraphs sharing 12-word runs with topic text (Matthew 5:17 in `what-did-jesus-teach`; Acts 1 in
`ascension`); all were rewritten.

## 7. Reuse and teaching connections

48 anchored topic links in the text and 20 under "Go deeper" (depth check 8828 → 8896), and 11 links back into earlier
eras:
- Era 9: `catholic-bible-books#what-catholics-believe`, `#where-protestants-differ`,
  `what-is-the-bible#how-israels-scriptures-were-gathered`, `resurrection#israels-hope-of-resurrection`,
  `purgatory#praying-for-the-dead`, `who-is-jesus#what-israel-hoped-for`, `did-jesus-exist#jesus-world`,
  `salvation-history#not-a-story-of-replacement`; and Era 7's `#immanuel`.
- Era 10: `did-jesus-exist` (`#jesus-world`, `#what-history-can-and-cannot-show`, `#other-early-witnesses`,
  `#josephuss-longer-passage`), `incarnation#god-with-us`, `who-is-mary#in-the-gospels`,
  `joseph-husband-of-mary#what-the-gospels-say`, `#what-is-not-known`, `perpetual-virginity#the-brothers-and-sisters-of-jesus`,
  `understanding-the-four-gospels` (`#why-the-accounts-differ`, `#some-examples`, `#the-resurrection-accounts`,
  `#the-synoptic-gospels`, `#why-john-is-different`), `what-did-jesus-teach` (`#the-kingdom-has-begun`,
  `#turn-back-to-god`, `#rooted-in-israels-scriptures`, `#the-beatitudes`, `#fulfilling-the-law`,
  `#love-of-enemies-and-forgiveness`, `#parables-and-miracles`, `#mercy-humility-and-service`),
  `who-is-jesus#kingdom-and-signs`, `peter-the-rock` (`#the-key-passages`, `#peter-among-the-apostles`),
  `apostolic-succession#in-the-new-testament`, `mass-in-scripture#the-last-supper-and-the-passover`,
  `mass-as-sacrifice` (`#the-last-supper-and-the-new-covenant`, `#made-present-not-repeated`),
  `real-presence#at-the-last-supper-and-in-paul`, `was-jesus-crucified` (`#no-collective-blame`, `#a-roman-witness`),
  `why-did-jesus-die` (`#christs-sacrifice-is-unique`, `#a-crucified-messiah`, `#the-blood-of-the-covenant`),
  `problem-of-evil#jesus-and-those-who-suffer`, `resurrection` (`#what-the-sources-say`, `#weighing-the-explanations`,
  `#not-a-return-to-ordinary-life`), `ascension` (`#what-happened`, `#its-meaning`, `#preparing-for-pentecost`); and
  Eras 1–9 from "Israel's story fulfilled in Christ".

No topic page changed. Lessons: `church-and-jewish-people` (both eras), `eucharistic-sacrifice` and
`new-law-of-the-gospel` (Era 10).

## 8. Search, bookmarks and navigation

- Two search entries, `avoid-in-crisis`; checked against the crisis queries.
- New search tests: 18 queries find an era in the top 5 (Hanukkah, Judas Maccabeus, Pharisees, Sadducees, Essenes, Dead
  Sea Scrolls, Herod the Great (both eras), Hasmoneans, Alexander the Great, Second Temple; Annunciation, Pontius Pilate,
  Mary Magdalene, Zacchaeus, Caiaphas, Transfiguration, Sermon on the Mount); 10 in the top 15 (Maccabees, Messiah,
  Judith, Sirach, Last Supper, Crucifixion, John the Baptist, birth of Jesus, new covenant, magi); and 8 more queries
  still open their topic first (Ascension, Last Supper, Crucifixion, Pilate, purgatory, Septuagint, Messiah, Beatitudes).
- All A1–A4 search tests still pass, including "Ruth" (the A4 regression), "Temple" (Era 6 in the top 15; Era 9 now
  ranks first) and "Second Temple" (Era 8 in the top 5).
- Not tested, because topics and resources rank first by design: "Septuagint" (era not in results), "Gethsemane",
  "Beatitudes", "empty tomb", "Holy Innocents", "Samaritans", "Josephus" and "Nativity".
- Saved: both eras; previous/next: Era 8 → 9 → 10, with Era 11 shown "in preparation", unlinked. The Foundations unit
  3 and OCIA Sacred Scripture links to the overview are unchanged and checked.

## 9. Safeguards and difficult passages

- **Content notes** on both eras: telling is not approving; martyr stories are "not a call to seek suffering or death";
  Era 10's note says "the Jewish people, then or now, may not be blamed for the death of Jesus" and "suffering is not
  good in itself: nothing here asks anyone to seek suffering, to put up with abuse or to refuse help".
- **Religious violence:** Mattathias and the wars "are history, not instructions"; "no person or group warrant for
  violence in the name of religion today" (Dignitatis Humanae 2; CCC 2106).
- **Persecution and martyrdom:** no torture detail; "No imitation of harm" note (CCC 2473); persecution called "a grave
  wrong".
- **Antisemitism and collective blame:** the trial section and its note (Nostra Aetate 4 in CCC 597; CCC 598; CCC 575;
  Powell; Carter; Reinhartz); Pharisees not hypocrites; Judaism not legalism; "the Jews" in John framed.
- **Crucifixion and suffering:** "without dwelling on his suffering"; the Cross does not make suffering good or call
  anyone to endure abuse (`problem-of-evil#jesus-and-those-who-suffer`).
- **Children:** the killing of the children of Bethlehem told "without detail"; "not a sign that their deaths were
  deserved or willed as good".
- **Slavery:** crucifixion as a punishment "for slaves and rebels" named without approval.
- **No modern geopolitics; no end-times calculations; no pastoral, clinical or legal guidance.** Crisis detection was not
  changed; both pages are `avoid-in-crisis`.

**Checked by script (26 new assertion statements, several run in loops):** Era 9, Era 10, the covenant thread, no politics and no
end-times wording for both, New Testament readings marked, plus the dating, language, replacement, no-proof and King
James loops extended to eras 9–10.

## 10. Verification (against the baseline `584e015`)

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: saints, learning, studies | 1100; 800; 18802 (unchanged) |
| Within it: liturgy | 33919 (unchanged) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 (unchanged) |
| Within it: Scripture links, navigation | 4926 (4881 + the new reading links); 13471 (562 pages; the two routes highlight Learn) |
| Within it: depth | 8896 (8828 + 68 anchored topic links on the two new pages) |
| Within it: **salvation-history** | **2012/2012** (1448 at A4) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 562 pages; export verified |
| `npm run review:register` | 277 items, 19 release blockers |

**New checks in `check:salvation-history`:** eras 7–8 identical to the approved A4 snapshot (the A1–A3 snapshot checks
unchanged); eras 1–10 published, in order, and only those; the book map extended (1–2 Maccabees, Judith, Esther,
Matthew, Mark, John, Acts); the safeguards in §9; the search tests in §8.

**A4 snapshot:** generated from the live content and compared with eras 7–8 imported from `git show
584e015:content/salvation-history.ts`: identical.

**Export compared with the A4 baseline:**
- Routes 560 → 562, none missing; element ids 9,161 → 9,277, none missing; internal link targets 891 → 938, none
  missing.
- Crisis-notice pages 13 → 13. Save controls 3,666 → 3,726.
- Main content changed on five pages: `/learn` and `/explore` (two more era titles); the overview (ten eras available,
  the last covenant stop linked); Era 8 (only "Next era ›" is now a link); `/resources`.
- 48 new external links: the 37 resources and the new chapter links.

**Browser (headless Chrome, production export; profile and screenshots in the session scratch directory, outside the
repository):**
- 133 views at 7 settings (320 and 390 wide, desktop, dark mode, 200% text) of all ten eras, the overview and the other
  pages of the earlier passes. No horizontal overflow; axe-core 0 violations; 198 anchors opened, all in view. Bookmarks:
  eleven pages saved and listed on Saved.
- Full-page screenshots of both new eras at 390 and 1280 px.
- `git status` after the runs shows only the intended files; no browser profile or temporary file is in the project.

**Mobile length (390 px):** Era 1 20,288 px (7 chips); Era 2 27,073 (14); Era 3 32,298 (14); Era 4 43,067 (19);
Era 5 39,762 (16); Era 6 49,810 (21); Era 7 50,859 (17); Era 8 50,552 (14); **Era 9 57,331 (17); Era 10 59,531 (19)**.
Eras 7–8 measure a few dozen pixels more than at A4 (50,798 and 50,525). Their content is identical (the snapshot
check), so the difference is in rendering, not in the text.

**Correction (2026-12-13, NE4A A7 Step 1 closeout; a measurement correction, not an implementation change).** The chip
counts in the "Mobile length" paragraph above were each one too high; as first recorded they read Era 1 8, Era 2 15, Era 3 15, Era 4 20, Era 5 17, Era 6 22, Era 7 18, Era 8 15, Era 9 18, Era 10 20. The
measuring script counted every link with the rounded style in the page's main area (`main a.rounded-full`). That
matched the chips and also the "‹ Salvation History" back link at the top of each era page, which has the same style.
It did not match the Save button (an earlier note attributed the error to the Save button; that was wrong). Rechecked
in the exports saved from the historical builds: on every era page the selector matched exactly one chip per section
plus that one back link, and nothing else. The corrected counts equal the section counts, as given above. The heights
and every other figure stand. No educational content or page changed with this correction, and the pages as built at
`be6f58e` are unaffected.

Eras 9 and 10 are the longest pages so far, about 15% and 20% longer than Eras 7–8. Following the brief, I did not
optimize for word count or cut meaningful coverage. I linked 48 topic sections instead of restating them, and kept
supplementary detail (dates, sources, debates) in the boxed notes. The length comes from the scope: four centuries and
the Jewish groups in Era 9, and the whole Gospel story in Era 10. Every chip reaches its section. The pages are not split
or redesigned. If the owner wants them shorter, the clearest candidates are "Books of this age" and the Alexandria
section (Era 9), and "Parables and mighty works" and "Four Gospels, one Jesus" (Era 10). Review row 12.17 asks the
question.

## 11. Permissions

- **Scripture:** quoted only from the King James Version, named, or as quoted by Church documents (CCC 992, 1032). The
  deuterocanonical books are paraphrased.
- **Church documents:** short quotations from vatican.va (CCC, Dei Verbum not quoted); Benedict XVI's homily
  paraphrased.
- **Yale transcripts (CC BY-NC-SA), Bible Odyssey, the NABRE introductions and Whiston's Josephus:** paraphrased and
  attributed, not quoted. Josephus's "Lights" is a single word.
- **Sefaria:** described, not quoted.
- **Charts, maps and timelines:** none reproduced.

## 12. Limitations and review requirements

**Review rows added (all "Not started"):** 1.27 (pastoral: persecution, martyrdom, the Passion, suffering); 2.41
(doctrinal weighting: the Eucharist, the Passion, the Resurrection, Peter, 2 Maccabees, the canon); 6.30 (Jewish
readers: Second Temple Judaism, Hanukkah, the Pharisees, the messianic hopes, the Passion; P0); 7.22 (content notes);
8.18 (antisemitism, religious violence, martyrdom and suffering; P0); 10.33 (permissions); 11.50 (a scholar of Second
Temple Judaism, a New Testament scholar and a historian of the Hellenistic and Roman periods); 12.17 (accessibility and
length).

**Points for qualified reviewers in particular:**
- the account of the trial and its note, and the wording on collective blame;
- the Last Supper dating note and its use of Benedict XVI's 2007 homily (a hypothesis he presented, not a magisterial
  teaching);
- the birth-date note (7–4 BC; Quirinius) and the Crucifixion date (AD 30 or 33), which reflect common scholarly views
  rather than one cited source;
- the Hasmonean coin statement and the statement that the Roman calendar long remembered the Maccabean martyrs, which
  rest on general knowledge rather than a source read for this batch;
- the "apostle to the apostles" and the Church calendar's honoring of Mary Magdalene, stated without a cited document;
- the Samaritans' description and the Zealot dating;
- the length of Eras 9–10.

## 13. Multimedia (NE5 gaps)

No new video was added. The eras reuse Bishop Barron (the historical Jesus, the kingdom of God, the Resurrection), Dr.
Brant Pitre (the Passover and the Last Supper; purgatory in the Bible), Jimmy Akin (the deuterocanon) and the video on
the Beatitudes, with Dale B. Martin's Yale lectures. **Still wanted from the priority publishers:** a Catholic
introduction to the Maccabees and the deuterocanonical books (Jeff Cavins or Dr. Scott Hahn); a Catholic lecture on the
Septuagint; Dr. Pitre on the Jewish roots of the Gospels and on the Last Supper chronology; Fr. Mike Schmitz on the
Gospels (Bible in a Year); an Aquinas 101 treatment of the Incarnation and the Resurrection as history; a Jewish teacher
on Hanukkah and on the Pharisees; a historian's lecture on Herod's Temple and the Dead Sea Scrolls. No sensitive
recordings were added.

## 14. Files changed

- `content/salvation-history.ts`: eras 9 and 10 published; the covenant thread's last stop linked to Era 10; the header
  notes.
- `content/resources.ts`: the "NE4A Batch A5" block (37 resources; 2,162 in all).
- `scripts/checks/salvation-history.mjs`: A5 checks (§10).
- `scripts/checks/navigation.mjs`: the two routes.
- `docs/evidence/ne4a-batch-a5.md` (new) and `docs/evidence/salvation-history-a4-snapshot.json` (new: the approved A4
  eras, generated from the content and confirmed identical to the committed `584e015` file).
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md`.
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md`.
