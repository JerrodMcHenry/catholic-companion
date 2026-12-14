# NE4A Batch A6: Salvation History: Pentecost and the Apostolic Church, and the Fulfillment of God's Plan (2026-12-13)

Baseline: the committed `be6f58e` (NE4A Batch A5, approved by the owner, including Eras 9 and 10, the A4 regression
snapshot, the covenant-thread integration and keeping both eras at their current length). I confirmed it before
starting: a clean tree, `main` level with `origin/main`, nothing staged, and every A5 file in the commit. The A5
baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks. No review item was closed or downgraded.

**What this batch completes, and what it does not.** With Eras 11 and 12 all twelve eras are written. That completes
the *content development* of NE4A. It is not the NE4A presentation evaluation (Batch A7, not begun; findings for it are
in §10), and it is not qualified review (none has taken place).

## 1. Scope

**Built, as authorized:**
- Era 11, "Pentecost and the Apostolic Church" (`/learn/salvation-history/pentecost-and-the-apostolic-church`: Acts,
  the letters of Paul, Hebrews and the Catholic letters, with inscriptions and Roman and Jewish writers);
- Era 12, "The Fulfillment of God's Plan" (`/learn/salvation-history/the-fulfillment-of-gods-plan`: the prophets, the
  Gospels, Paul, 2 Peter and Revelation, with the Church's teaching on the last things);
- their integration into the overview, previous/next navigation, search and bookmarks; links into every earlier era;
- the removal of the "in preparation" state now that no future era remains (§8);
- educational connections through links into existing topics, lessons and site pages (§7);
- regression protection for the approved A5 eras (`docs/evidence/salvation-history-a5-snapshot.json`), beside the
  A1–A4 snapshots, which are unchanged;
- the check updates and these documents.

**Not built:**
- Batch A7 (the presentation evaluation); NE4B, NE4C, NE4D, NE4E, NE5 and NE6;
- no route beyond the two era pages; no navigation tab; no reading mode; no redesign of any era; no change to the
  design of any approved page;
- no introductions to Acts, the letters or Revelation (NE4B); no history of the canon (NE4C); no history of the Church
  after the apostles (NE4D); no biography or saint pages; no new topic;
- the items the original plan placed in A7 beside Era 12 (other threads on the overview, the Home Learn-card link,
  back-links from topics): the owner's A6 brief brought Era 12 forward and redefined A7, and these are not built;
- no dependency, account, database or backend; no change to crisis detection.

**Code changes (minimal):**
- `app/learn/salvation-history/page.tsx`: the sentence above the era list now reads "All twelve eras are written…" when
  every era is published (the old sentence is kept for the case that is no longer true).
- `app/learn/salvation-history/[era]/page.tsx`: when an era has neither a next era nor an upcoming one (only Era 12),
  the right-hand card is "Overview ›, All twelve eras", a link back to the overview. Before this, Era 12 would have had
  an empty right-hand cell. This is the only page-component change.
- `content/salvation-history.ts`: the two future entries became `PublishedEra` objects; the header comment and the
  `FutureEra` comment record that none remains. The `FutureEra` type and its handling stay, so the overview, the page
  and the checks stay general.

**Covenant thread:** unchanged (six stops, the last linked to Era 10's Last Supper). Era 12's "The whole story, in
twelve eras" makes the covenant connections in prose; a seventh stop (Revelation 21:3) is recorded as an owner decision
in `docs/educational-vision.md`.

## 2. Era 11: Pentecost and the Apostolic Church

**Sections (stable ids):** `waiting-in-jerusalem`, `pentecost` ("Pentecost and the Feast of Weeks"),
`peters-preaching`, `the-first-community` ("What the first community was, and was not"), `witness-and-opposition`,
`the-seven-and-stephen` ("Reading Stephen's death"), `philip-and-the-ethiopian`, `the-call-of-saul` ("A conversion and
a call"), `peter-and-cornelius`, `antioch` ("Two men named James, and the name Christian"), `pauls-journeys` ("What
history can say about Paul's world"), `the-meeting-in-jerusalem` (titled "The Council of Jerusalem"; "Acts 15 and
Galatians 2"), `co-workers` ("Phoebe, Junia and the words for ministry"), `the-letters` ("Who wrote the letters"),
`peter-among-the-apostles` ("What Acts shows about Peter, and how Christians read it"), `the-road-to-rome` ("How the
story of Peter and Paul ends"), `jews-and-the-first-christians`, `how-this-era-connects`.

18 sections, 11 boxed notes, 27 people, 22 readings (20 New Testament readings, marked), 49 resources, 12 topic links
under "Go deeper", 5 lessons, 29 King James Version quotations (each matched against the KJV text by script).

**Scope as the brief asked:** the story is told, not every episode. Included: the waiting with Mary, Matthias,
Pentecost, Peter's sermon and Joel, the first baptisms, Acts 2:42 and the sharing of goods, Ananias and Sapphira, the
Temple healing and the council, Gamaliel, the Seven, Stephen, Philip, the Ethiopian official, Saul's call and Ananias of
Damascus, Tabitha, Cornelius, Antioch and Barnabas, Herod Agrippa I and James, Peter's release, the sending of Barnabas
and Saul, the journeys (Cyprus, Galatia, Philippi and Lydia, Thessalonica, Athens, Corinth and Gallio, Ephesus,
Miletus), the Council of Jerusalem, the co-workers (Barnabas, Mark, Silas, Timothy, Titus, Prisca and Aquila, Apollos,
Phoebe, Junia and Andronicus, Euodia and Syntyche), the letters and their themes, Peter's role, the arrest, Caesarea,
the voyage, Malta and Rome, the end of Acts. Left out: most speeches in full, Simon Magus, Elymas, Eutychus, the riot
details at Jerusalem, Paul's defenses in full. Nothing after the end of Acts is narrated; later traditions appear only
in a note.

**Similar names kept apart:** Philip of the Seven and the apostle Philip; James son of Zebedee and James "the brother
of the Lord"; Ananias of Acts 5 and Ananias of Damascus; John son of Zebedee and John Mark; Herod Agrippa I and Agrippa
II; Mary the mother of Jesus and Mary the mother of John Mark.

## 3. Era 12: The Fulfillment of God's Plan

**Sections (stable ids):** `what-god-intended`, `a-story-of-faithfulness`, `christ-at-the-center`,
`the-time-of-the-church`, `israels-hope-of-resurrection`, `the-first-fruits`, `creation-set-free`,
`the-book-of-revelation` ("Who wrote Revelation, and when"), `the-lamb-and-the-throne` ("Reading the symbols"),
`the-new-jerusalem`, `christ-will-come-again` (titled "The second coming of Christ"), `death-and-judgment`,
`heaven-purification-and-hell` ("Teaching, images and speculation"), `hope-without-fear`, `the-whole-story`,
`where-to-go-from-here`.

16 sections, 3 boxed notes, 7 people (figures and groups), 16 readings (12 New Testament readings, marked), 21
resources, 12 topic links under "Go deeper", 5 lessons, 26 King James Version quotations.

The era has no dates: its "When" line says so and quotes Acts 1:7. Its tone is hope: the last things are given as the
completion of God's purpose in creation, with fear addressed directly (§9). The last two sections tie the twelve eras
together (§7) and close the course with existing next steps.

## 4. The distinctions, carried in prose

- **Explicit Scripture, later Jewish tradition, later Christian reading:** Pentecost (Joel in Acts; the Sinai link from
  the Talmud; the Sinai and Babel readings of Christian interpreters); "The whole story, in twelve eras" sorts the
  links into "Made explicitly in the New Testament" and "Made by later Christian reading".
- **What the texts show, the Catholic reading, other Christians' readings:** Peter (note in `peter-among-the-apostles`);
  the first community and the Church's continuity (note in `the-first-community`); the Council of Jerusalem and later
  councils (note in `the-meeting-in-jerusalem`).
- **Acts and the letters:** Paul's call (Acts 9, 22, 26; Galatians 1); the Jerusalem meeting (Acts 15; Galatians 2);
  the quarrel at Antioch (Galatians only); citizenship (Acts only).
- **Tradition and scholarship on authorship:** the letters (note in `the-letters`); Revelation (note in
  `the-book-of-revelation`); authorship and inspiration as different questions (Dei Verbum 11, 19–20).
- **Teaching, image and the unknown:** the note in `heaven-purification-and-hell` (CCC 988–1060, 673, 1000, 1027,
  1035, 1048, 1861).

## 5. Historical evidence

Only in the boxed notes, with approximate dates:
- **Gallio:** the Delphi inscription of Claudius naming Lucius Junius Gallio, proconsul of Achaia, usually dated about
  AD 52; Gallio's term and Paul's hearing about AD 51–52 (Elledge; Benedict XVI called it the one firm date in Paul's
  life). Paul's other dates are reckoned from it and approximate.
- **Erastus:** the Corinth inscription and Romans 16:23; identification uncertain (Elledge; Horrell).
- **Cities:** Corinth refounded as a Roman colony about a century before Paul; Philippi a colony; Thessalonica capital
  of Macedonia; Ephesus and the temple of Artemis (Horrell, Oakes, Lester, Porter).
- **Rulers and deaths:** Herod Agrippa I, AD 41–44; James the brother of the Lord killed about AD 62 (Josephus,
  Antiquities 20.200); Nero's persecution after the fire of AD 64 (Tacitus, Annals 15.44); the traditions of Peter's and
  Paul's deaths (1 Clement 5; Eusebius, Church History 2.25), the exact dates unknown.
- **Revelation:** Irenaeus dates it to the end of Domitian's reign, the 90s AD (Against Heresies 5.30.3); some date it
  near Nero; Patmos exile plausible, not certain (Boxall).
- **What evidence can and cannot show:** "Inscriptions like these show the real places and officials among whom Acts
  sets its story. They do not by themselves establish what Paul said or did there."

## 6. Sources and verification (opened and read, 2026-12-13)

**Scripture:** every King James Version quotation was checked word for word by script against a Project Gutenberg KJV
text (57 quotations checked in the two eras, 31 and 26, 0 mismatches; Era 12's count includes its "When" line). I extended
the lookup tool to the books the A5 tool lacked (Joel, Leviticus, Galatians, Ephesians, Philippians, Colossians,
Thessalonians, Timothy, Titus, Philemon, James, 2 Peter, the letters of John, Jude). New Testament passages are
otherwise paraphrased with chapter and verse.

**Catechism (read directly from the local vatican.va copy):** 668–682, 731–732, 767–769, 849, 858–862, 988–1060
(read in full, as the brief required), 1076, 1287–1288, 1342, 1861, 2624, with 293–294, 541, 552–553, 597, 880–882,
1137–1139, 2091–2092 cited from their known content in earlier batches. Every Catechism number cited supports its
sentence.

**Church documents:** Lumen Gentium 5, 22, 48; Dei Verbum 11, 19–20; Nostra Aetate 4; Gaudium et Spes 39 (through CCC
1049–1050); Spe Salvi 43 and 47 (opened and read on vatican.va: "the question of justice … the strongest argument" for
eternal life; the fire "is Christ himself"; "grace allows us all to hope"). The Pontifical Biblical Commission's 2001
document is described in general terms (reading polemic in its setting), not quoted.

**Benedict XVI's catecheses (vatican.va, opened and read):** John the Seer of Patmos (23 August 2006: the author's name
and the ancient debate; consolation for persecuted churches; the slain Lamb; the woman as Mary and the Church); women
at the service of the Gospel (14 February 2007: Phoebe, Prisca); Priscilla and Aquila (7 February 2007); Barnabas,
Silas and Apollos (31 January 2007); Timothy and Titus (13 December 2006); the life of Paul (27 August 2008: the
Gallio inscription as "one absolutely certain date"; the Council of the Apostles); Paul's conversion (3 September 2008:
"one can and must speak of a conversion"); Paul and the Parousia (12 November 2008: 1 Thessalonians probably written in
52; Christians "free of fear").

**Fathers (New Advent, opened and read):** Chrysostom, Homily 31 on Romans (Junia: "counted worthy of the appellation
of apostle"); Irenaeus, Against Heresies 5.30.3 (Domitian; declines to name the Antichrist); Augustine, City of God
20.7–9 (the thousand years as the time of the Church). 1 Clement 5 and Eusebius 2.25 are cited through the resources
already listed.

**Jewish sources (Sefaria, opened in Chrome; scripted requests are refused):** Shabbat 86b (the Ten Commandments given
on the sixth or seventh of Sivan); Pesachim 68b (Shavuot "the day on which the Torah was given"). Both are described,
not quoted.

**Bible Odyssey (Society of Biblical Literature; 67 articles fetched, 34 used as resources):** F. Scott Spencer
(Pentecost); Laura Quick (festivals: the Sinai link "in later Jewish tradition"); C. D. Elledge (Gallio and Erastus);
David G. Horrell (Corinth); Sarah F. Porter (Ephesus); Peter Oakes (Philippi); Olivia Stewart Lester (Thessalonica);
Lynn H. Cohick (Priscilla and Aquila); Susan E. Hylen (Phoebe); Yii-Jan Lin (Junia); Jonathon Lookadoo (Barnabas); Julia
Lambert Fogg (Antioch); John Painter (James and Paul); Todd Penner (Paul and Acts; citizenship); Cavan W. Concannon
(authorship); Runar M. Thorsteinsson (letters); Paula Fredriksen (Paul and Judaism; "Christian"); Davina C. Lopez (the
New Perspective); A. Andrew Das (Romans 9–11); Joel B. Green (1 Peter); Jeremy F. Hultin (2 Peter); Christopher T.
Holmes (Hebrews); William Brosend (James); Jacqueline Hidalgo (apocalypse); Ian Boxall (Patmos); David Frankfurter
(the seven cities); David A. deSilva (the beast); Nicola Denzey Lewis (Rome; 666 and Nero); Lorenzo DiTommaso
(apocalyptic thought after Revelation); Jamie Davies (antichrist); Lynn R. Huber (the millennium); James F. McGrath
(which John). Some articles take positions the page does not adopt (Acts as "not a historical account"; Paul and
eternal punishment; the brothers of Jesus); those framings were not used, and the Catholic positions are linked
instead (`perpetual-virginity`, `hell`).

**Yale (Open Yale Courses, transcript read):** Dale B. Martin, RLST 152 Lecture 10 on Acts (added; secular, labelled);
Lectures 14, 16 and 21 reused. Lecture 23 (Revelation) was read and not used: its tone includes political asides.

**Where a source did not support a draft sentence, the sentence changed:** Titus "carries his letters to Corinth"
became "is sent to Corinth" (2 Corinthians 7–8 do not say he carried letters); "refounded … by Julius Caesar" became
"about a century before Paul" (Horrell gives the date, not the founder); "the name Christian was at first used by
outsiders" was removed (Fredriksen does not say so); 1 Clement 5 is paraphrased as "went to the place of glory", not
"were put to death"; Benedict XVI's words on the women of the early Church are given as "their witness cannot be
forgotten".

**Not opened in this batch:** the USCCB chapter pages for the new reading links (the link form is checked
structurally by `check:scripture-links`, not for live availability), and the NABRE introductions to Acts, the letters
and Revelation (not needed: nothing cites them).

## 7. Reuse and teaching connections

- **Topics:** 54 anchored links in the text (28 in Era 11, 26 in Era 12) and 24 under "Go deeper", to existing anchors
  only; no topic changed. Pentecost, the Holy Spirit, Confirmation, Baptism, the early Church, apostolic succession,
  Peter, bishops, priests and deacons, Tradition, faith and works, grace, the Mass in Scripture, Stephen, martyrdom,
  the marks of the Church, death and judgment, heaven, purgatory, hell, resurrection, the Ascension, Advent, Mary,
  Satan and demons, the problem of evil, anxiety, God's love, funerals and grief, why God created us, original sin.
- **Lessons:** Era 11: the-spirit-in-the-church, peter-and-the-early-church, paul-life-and-mission, paul-and-justification,
  church-and-jewish-people. Era 12: death-judgment-and-heaven, purgatory-hell-and-hope, resurrection-and-new-creation,
  typology, christian-and-jewish-readings.
- **The twelve eras connected (§18 of the brief):** Era 12 links every earlier era at a stable section anchor (34
  links): creation, the image of God, the fall and Noah (Era 1); the call and the covenant (2); the Passover (3);
  the covenant sealed, mercy and renewal, the Tabernacle (4); the cycle of the judges and the land (5); the promise to
  David (6); what a prophet is and the prophets in the light of Christ (7); the new covenant (8); hopes for a Messiah
  and the martyrs (9); the Last Supper and the Resurrection (10); Pentecost, Peter's preaching and the road to Rome
  (11). Era 11 links Eras 1, 2, 4, 6, 8, 9 and 12.
- **Next steps (§19 of the brief):** Era 12's last section links, without pressure, the Liturgical Bible Study
  (`/bible-study`), Catholic Foundations (`/learn/foundations`), Who is Jesus?, What is the Church?, What happens at
  Mass?, prayer (`/prayer`), Advanced Catholic Studies (`/learn/studies`) and Journey to Catholicism & OCIA (`/start`,
  `/start#ocia`). No future NE4B–E page is linked; none exists.

## 8. Search, bookmarks and navigation

- **Search:** one entry per era, generated from the era data like the others, `avoid-in-crisis`. Three section titles
  were worded with the terms readers search for ("Pentecost and Shavuot", "The Council of Jerusalem", "The second coming
  of Christ"); their ids did not change. Checked in the top 5: Shavuot, Lydia, Phoebe, Junia, Gallio, Cornelius,
  Barnabas, Priscilla and Aquila, Matthias, "Paul journeys", Patmos, "second coming", "last judgment"; in the top 10
  (book titles that many resources share): "Acts of the Apostles", "Council of Jerusalem", "Ethiopian eunuch",
  Pentecost, "Book of Revelation", "end times". Doctrine stays with its topic: for Pentecost, Stephen, hell and "last
  judgment" the topic ranks above the era. Weak, recorded for A7: "Antioch" (18th), "seven churches" (13th), "heaven"
  (23rd), "new Jerusalem", purgatory and "resurrection of the dead" (the era not in the top results).
- **Crisis:** no Salvation History page is offered for "I want to kill myself", "I want to die", "my husband hits me",
  "suicide", "I am afraid of hell and want to die" or "end it all" (checked). Crisis detection is unchanged.
- **Bookmarks:** both eras can be saved; Saved lists them (browser check, §10).
- **Navigation:** Era 10's "Next era" is now a link; Era 11 links back and forward; Era 12 links back to Era 11 and on
  to the overview. The overview lists twelve available eras and no "In preparation" card; the covenant thread shows no
  "(in preparation)" stop. Both routes highlight Learn (`check:navigation`).

## 9. Safeguards and difficult passages

- **Content notes** on both eras. Era 11: persecution, imprisonment, Stephen's stoning, James's killing, sudden deaths,
  the shipwreck, passages misused against Jews; no collective blame; suffering not good in itself; nothing asks anyone
  to seek persecution, stay in abuse or refuse help. Era 12: death, judgment, hell, the end of the world, Revelation's
  imagery, "without graphic detail and without predictions"; no one's final destiny judged; "Fear, grief or anxiety
  about these things is not a sign of failure in faith, and help is available".
- **Stephen:** the existing profile is linked, not changed; the note "Reading Stephen's death" honors his faithfulness
  and forgiveness, "not for his suffering", and says forgiving "does not mean staying where we are harmed".
- **Collective blame:** the opposition in Acts "cannot be laid on the Jewish people as a whole"; Peter's hard words are
  spoken "from within Israel"; Acts' sharp language framed as "arguments within a people, told from one side"; Nostra
  Aetate 4 and CCC 597.
- **No replacement:** Shavuot remains a living feast; Paul did not stop being a Jew; Romans 11:29; "There was no single
  moment when Christians and Jews parted"; the new Jerusalem's twelve tribes and twelve apostles, "not one in place of
  the other"; the covenant never revoked (CCC 121).
- **Apocalyptic anxiety:** no dates, no timetable, "not a coded timetable of the future"; no identification of any
  person, nation, institution or event; failed predictions named; Irenaeus's refusal to name the Antichrist; the word
  "antichrist" placed in John's letters; millenarianism (CCC 676); 1 Thessalonians 4 given "to comfort the grieving,
  not to supply a map of events". The words "rapture" and "the antichrist is" do not occur (checked).
- **Fear of hell and scrupulosity:** hell taught from CCC 1033–1037 with "God predestines no one", the Church's prayer
  that none be lost (CCC 1058), and the judgment of persons entrusted to God (CCC 1861); "Hope without fear" names
  scrupulosity, says fear "is not a sign of weak faith", and links the existing pastoral topics. No fear-based appeal:
  a check rejects a list of threatening phrasings.
- **No pastoral advice** beyond pointing to a confessor, a doctor or a counselor in general terms; no "you should".

**Checked by script (new assertion statements, several run in loops):** Era 11 (11) and Era 12 (8) safeguards; no
politics and no end-times wording for both; New Testament readings marked; plus the dating, language, replacement,
no-proof and King James loops extended to eras 11–12; the A5 snapshot; no future era; the final-era navigation; the
overview wording; the search, ranking and crisis tests.

## 10. Verification (against the baseline `be6f58e`)

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: saints, learning, studies | 1100; 800; 18802 (unchanged) |
| Within it: liturgy | 33919 (unchanged) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 (unchanged) |
| Within it: Scripture links, navigation | 4938 (4926 + the new reading links); 13523 (564 pages; the two routes highlight Learn) |
| Within it: depth | 8973 (8896 + the anchored topic links on the two new pages) |
| Within it: **salvation-history** | **2610/2610** (2012 at A5) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 564 pages; export verified (18,146 internal links) |
| `npm run review:register` | 285 items, 19 release blockers (277 at A5; none closed) |

**A5 snapshot:** generated from eras 9–10 imported from `git show be6f58e:content/salvation-history.ts` and compared
with the live content: identical.

**Export compared with the A5 baseline:**
- Routes 562 → 564, none missing; element ids 9,277 → 9,379, none missing; internal link targets 938 → 1,015, none
  missing; distinct external links 2,703 → 2,758, none missing.
- Crisis-notice pages 13 → 13. Save controls 3,726 → 3,796.
- Main content changed on five pages: `/learn` and `/explore` (two more era titles); the overview (twelve eras
  available, the new sentence, no "in preparation"); Era 10 (only "Next era ›" is now a link); `/resources`.

**Browser (headless Chrome, production export; profiles and screenshots in the session scratch directory, outside the
repository):**
- 147 views at 7 settings (320 and 390 wide, desktop, dark mode, 200% text) of all twelve eras, the overview and the
  other pages of the earlier passes. No horizontal overflow; axe-core 0 violations in 147 runs; 240 section anchors
  opened, all in view. Bookmarks: thirteen pages (the overview and all twelve eras) saved and listed on Saved.
- Full-page screenshots of both new eras at 390 and 1280 px, and of the overview at 390 px: the overview reads "All
  twelve eras are written" and shows twelve linked cards; Era 12's navigation shows "‹ Previous era" (Era 11) and
  "Overview ›" (checked in the built HTML as well).
- `git status` after the runs shows only the intended files; no browser profile or temporary file is in the project.

**Presentation findings for A7 (§24 of the brief; measured at 390 px, chips = sections in the chips menu):**

- **Heights of all twelve eras:** see the inventory in §14. Eras 1–10 measure exactly as at A5 (their content is
  unchanged, checked by the snapshots). **Era 11 is now the longest page, 64,603 px (about 8% longer than Era 10);
  Era 12 is 38,912 px**, shorter than Eras 6–11.
- **Section counts:** 7 to 21 per era; 192 in all. Eras 6, 10 and 4 have the most (21, 19, 19); Era 11 has 18.
- **Chips:** every chip reaches its section (240 anchors in view). The chips row holds 7 to 21 entries (corrected; see
  the correction note after §14); above about 15
  it wraps into several lines on a phone, which pushes the opening text down. A7 could weigh a collapsible "On this
  page" list for long eras.
- **Unusually long sections:** in Era 11, "Paul's journeys" (four paragraphs and a three-paragraph note), "The letters
  of the New Testament" (four paragraphs and a three-paragraph note) and "Paul's co-workers" (four paragraphs and a
  note); in Era 12, "The whole story, in twelve eras" (four dense paragraphs of links). Earlier candidates stand: "Books
  of this age" and Alexandria (Era 9); "Parables and mighty works" and "Four Gospels, one Jesus" (Era 10); Elisha and
  Jonah (Era 7); "Voices after the exile" (Era 8).
- **Essential narrative and supplementary detail:** the boxed notes already hold most supplementary detail (78 notes;
  16 in Era 9, 11 in Era 11). Candidates to separate further: the people lists (27 entries in Eras 10 and 11), the
  readings lists (up to 23), "How the story continues" and "Go deeper". A7 could test showing the narrative first with
  notes, people and readings collapsed, or a shorter "essential path" through each era; neither was built.
- **Search:** the weak broad queries in §8.

These are findings, not changes: no era was shortened, split or redesigned, and no reading mode was built.

## 11. Permissions

- **Scripture:** quoted only from the King James Version, named. Joel, the letters and Revelation are otherwise
  paraphrased.
- **Church documents:** short quotations from vatican.va (the Catechism, Spe Salvi briefly), otherwise paraphrased.
- **Bible Odyssey, the Yale transcript, Benedict XVI's catecheses:** paraphrased and attributed, not quoted.
- **Fathers (New Advent):** one short phrase of Chrysostom quoted in a resource note; otherwise paraphrased.
- **Sefaria:** described, not quoted. **Charts, maps and timelines:** none reproduced.

## 12. Limitations and review requirements

**Review rows added (all "Not started"):** 1.28 (pastoral: persecution, Stephen, death, judgment, hell, Revelation,
scrupulosity); 2.42 (doctrinal weighting: Pentecost, Peter, the councils, the last things); 6.31 (Jewish readers:
Shavuot, Paul, Acts, the parting of the ways; P0); 7.23 (content notes); 8.19 (antisemitism, apocalyptic anxiety, fear
of hell; P0); 10.34 (permissions); 11.51 (a New Testament scholar, a historian of the Roman world and a theologian of
eschatology); 12.18 (accessibility and length of all twelve eras).

**Points for qualified reviewers in particular:**
- the Pentecost note, especially "It is not clear how widely [the Sinai link] was known in the first century";
- the Peter note's summary of Orthodox and Protestant views, and the Council note's comparison with later councils;
- the Phoebe and Junia note, which deliberately does not argue the question of ordained ministry;
- "Teaching, images and speculation", the purgatory paragraph's use of Spe Salvi 47 (a view Benedict XVI reports from
  some theologians, not a definition), and the wording on hell;
- the statements resting on general knowledge rather than a source read for this batch: Claudius's expulsion of Jews as
  the reason Priscilla and Aquila left Rome (in Acts 18:2 and Cohick), the Amidah blessing and Maimonides' thirteenth
  principle, the Gaudium et Spes paraphrase (through the Catechism), Herod Agrippa I's dates;
- whether Era 12's "Hope without fear" is pastorally sufficient for scrupulous readers;
- the length of Eras 11–12 and of the whole course (§10).

## 13. Multimedia (NE5 gaps)

No new video was added. The eras reuse Dale B. Martin's Yale lectures (Paul as missionary and as Jewish theologian;
Hebrews) and add his lecture on Acts. **Still wanted from the priority publishers:** a Catholic introduction to Acts and
to Paul (Dr. Brant Pitre, Jeff Cavins or Dr. Scott Hahn); Bishop Barron or Fr. Mike Schmitz on Pentecost; Dr. Scott
Hahn on Revelation as liturgy and hope; an Aquinas 101 treatment of the last things and the resurrection of the body; a
Catholic talk on fear of hell and scrupulosity; a Jewish teacher on Shavuot and on Paul; a historian's lecture on
Corinth, Ephesus and the Gallio inscription. No sensitive recordings were added.

## 14. Cumulative inventory: all twelve eras

| Era | Title | Batch (commit) | Sections | Boxed notes | People | Readings | Length at 390 px (chips) |
|---|---|---|---|---|---|---|---|
| 1 | In the Beginning | A1 (`5e860ff`) | 7 | 2 | 7 | 6 | 20,288 (7) |
| 2 | Abraham and the Patriarchs | A1 (`5e860ff`) | 14 | 1 | 16 | 7 | 27,073 (14) |
| 3 | Passover and the Exodus | A2 (`3b16a2d`) | 14 | 3 | 10 | 9 | 32,298 (14) |
| 4 | Sinai: Covenant, Law and Worship | A2 (`3b16a2d`) | 19 | 3 | 12 | 10 | 43,067 (19) |
| 5 | The Promised Land and the Judges | A3 (`c49bf4f`) | 16 | 4 | 16 | 10 | 39,762 (16) |
| 6 | David and the Kingdom | A3 (`c49bf4f`) | 21 | 7 | 18 | 16 | 49,810 (21) |
| 7 | The Divided Kingdom and the Prophets | A4 (`584e015`) | 17 | 10 | 22 | 19 | 50,859 (17) |
| 8 | Exile and Restoration | A4 (`584e015`) | 14 | 10 | 20 | 23 | 50,552 (14) |
| 9 | The Second Temple World | A5 (`be6f58e`) | 17 | 16 | 21 | 18 | 57,331 (17) |
| 10 | Jesus Christ and the New Covenant | A5 (`be6f58e`) | 19 | 8 | 27 | 23 | 59,531 (19) |
| 11 | Pentecost and the Apostolic Church | A6 (not committed) | 18 | 11 | 27 | 22 | **64,603 (18)** |
| 12 | The Fulfillment of God's Plan | A6 (not committed) | 16 | 3 | 7 | 16 | **38,912 (16)** |

**Totals:** 12 eras, 192 sections, 78 boxed notes, 203 people entries, 179 readings, 564 built pages in the export.
Every era is *Draft*; no era has had qualified review.

**Correction (2026-12-13, NE4A A7 Step 1, owner decision D9).** The chip counts first given in §10 and in this table
were each one too high (8 to 22, Era 11 "19", Era 12 "17"). The measuring script counted every element with the
rounded class inside the page's main area (`main a.rounded-full`), which matched the chips and also the
"‹ Salvation History" back link at the top of the page, which has the same rounded style. (The A7 assessment
attributed the extra count to the Save button; checking the A6 export shows it was the back link. The Save control is a
button and was not matched.) Recounted from the content data (one chip per section, `era.sections.length`) and from the built
pages (the links of the "In this era" list), the counts equal the section counts: 7 to 21, Era 11 18, Era 12 16. Only
the measurement is corrected; no educational content changed, and the heights and every other figure stand. The same
counting error appears in the A3–A5 evidence reports and in review row 12.17; they are recorded in
`docs/evidence/ne4a-batch-a7-step-1.md` and left unchanged pending the owner's decision. (Corrected in the A7 Step 1 closeout, 2026-12-13,
with the owner's approval; each report now carries its own correction note.) Since A7 Step 1 the chips
are replaced by a numbered contents list.

## 15. Files changed

- `content/salvation-history.ts`: eras 11 and 12 published; the header and `FutureEra` comments.
- `content/resources.ts`: the "NE4A Batch A6" block (47 resources; 2,209 in all).
- `app/learn/salvation-history/page.tsx`: the overview sentence when all twelve eras are written.
- `app/learn/salvation-history/[era]/page.tsx`: the final era's "Overview ›" card.
- `scripts/checks/salvation-history.mjs`: A6 checks (§9–10).
- `scripts/checks/navigation.mjs`: the two routes.
- `docs/evidence/ne4a-batch-a6.md` (new) and `docs/evidence/salvation-history-a5-snapshot.json` (new: the approved A5
  eras, confirmed identical to the committed `be6f58e` text).
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md`.
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md`.
