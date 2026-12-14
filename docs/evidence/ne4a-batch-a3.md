# NE4A Batch A3: Salvation History: The Promised Land, Judges, David and the Kingdom (2026-12-13)

Baseline: the committed `3b16a2d` (NE4A Batch A2, approved by the owner, including the Foundations and OCIA links and
the regression snapshot protecting Eras 1–2). I confirmed it before starting: a clean tree, `main` level with
`origin/main`, and nothing staged. The A2 baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks. No review item was closed or downgraded.

## 1. Scope

**Built, as authorized:**
- Era 5, "The Promised Land and the Judges" (`/learn/salvation-history/the-promised-land-and-the-judges`: Joshua,
  Judges, Ruth);
- Era 6, "David and the Kingdom" (`/learn/salvation-history/david-and-the-kingdom`: 1 and 2 Samuel, 1 Kings 1–11,
  1 Chronicles 10–2 Chronicles 9, the Psalms);
- their integration into the overview, previous/next navigation, the covenant thread (the David stop now links
  `david-and-the-kingdom#the-promise-to-david`), search and bookmarks;
- educational connections through links into existing topics, the prayer pages and earlier eras (§7);
- regression protection for the approved A2 eras (`docs/evidence/salvation-history-a2-snapshot.json`), beside the A1
  snapshot, which is unchanged;
- the check updates and these documents.

**Not built:**
- A4 and later batches; NE4B, NE4C, NE4D, NE4E, NE5 and NE6;
- no route beyond the two era pages; no navigation tab; no change to Today or to any approved page's design;
- no introductions to the wisdom books (NE4B): Proverbs, Ecclesiastes, the Song of Songs, Wisdom and Sirach appear only
  through Solomon's story and the readings;
- no dependency, account, database or backend; no change to crisis detection.

The A1 architecture is reused unchanged: the two future-era entries became `PublishedEra` objects in
`content/salvation-history.ts`, and the overview, the era page, search, Saved and the Learn card pick them up through
`publishedEras`. No page or component file changed. Eras 1–2 are byte-for-byte as approved in A1, and eras 3–4
byte-for-byte as approved in A2: the check compares the live content with the two snapshot files. Era 4 needed no
edit; its "Next era" control became a link automatically. Era 6's "Next era" (Era 7) is shown "in preparation" and is
not linked.

## 2. Era 5: The Promised Land and the Judges

**Sections (stable ids):**
- `joshua-after-moses`;
- `rahab`;
- `crossing-the-jordan`;
- `jericho`, with the note "“Devoted to destruction”";
- `the-land-divided`, with the note "What history can say";
- `choose-this-day`;
- `the-cycle-of-the-judges`;
- `deborah` ("Deborah, Barak and Jael");
- `gideon`;
- `jephthah` ("Jephthah and his daughter");
- `samson`;
- `no-king-in-israel` ("When there was no king in Israel"), with the note "Reading the end of Judges";
- `naomi-and-ruth`;
- `gleaning`;
- `the-redeemer`, with the note "Reading Ruth";
- `the-land-in-the-light-of-christ`.

**Coverage:** Joshua as Moses' successor; Rahab's confession and her place in Hebrews, James and Matthew 1; the
crossing and the memorial stones; Jericho and Ai; Achan; the division of the land, Caleb and Achsah, the Levites'
inheritance, the daughters of Zelophehad receiving land (linked back to Era 4); the covenant at Shechem; the judges
cycle (sin, oppression, cry, deliverance); Othniel; Deborah as prophet and the only judge described as settling
disputes, Barak and Jael, and the Song of Deborah (its date disputed); Gideon, his refusal of kingship and the ephod;
Jephthah and his daughter; Samson; Judges 17–21 as a portrait of collapse framed by "no king in Israel"; Ruth as a
book in its own right: Naomi's loss, Ruth's loyalty, *hesed*, gleaning as law for the poor and the stranger, Boaz and
the *go'el*, Obed and Matthew 1:3–6.

**Invention:** no motive, dialogue or detail is invented. Where the text is silent (the narrator passes no verdict on
Jephthah; why Ruth was written) the page says so.

**People (16):** Joshua, Rahab, Achan, Caleb and Achsah, Othniel, Deborah, Barak, Jael, Gideon, Jephthah, Jephthah's
daughter, Samson, the Levite's concubine (unnamed in Scripture, and remembered), Naomi, Ruth, Boaz.

**Readings (10):** Joshua 1:1–9, 2, 3–4, 24:1–28; Judges 2:6–23, 4–5, 6:11–24 and 8:22–23; Ruth 1–4; Psalm 78:52–72
(marked "a later psalm"); Hebrews 11:30–40 (marked "a New Testament reading").

## 3. Era 6: David and the Kingdom

**Sections (stable ids):**
- `hannah`;
- `the-call-of-samuel`;
- `give-us-a-king`;
- `saul`;
- `david-anointed`;
- `david-and-goliath`;
- `david-and-jonathan`;
- `king-in-jerusalem` ("King in Hebron and Jerusalem"), with the note "What history can say";
- `the-ark-comes-to-jerusalem`;
- `the-promise-to-david`, with the note "A covenant with David";
- `davids-wars`;
- `david-and-bathsheba` ("David, Bathsheba and Uriah"), with the note "Reading this story with care";
- `nathan` ("Nathan and David's repentance");
- `absalom` ("Absalom and a divided house");
- `solomon-becomes-king`, with the note "The king's mother";
- `solomons-wisdom`, with the note "Solomon and the wisdom books";
- `the-temple`, with the note "What history can say about the Temple";
- `solomons-prayer`;
- `the-psalms`, with the note "David and the Psalter";
- `solomons-failures` ("Solomon's failures and a kingdom divided");
- `the-kingdom-in-the-light-of-christ`.

**Coverage:** Hannah's prayer and song; Samuel's call; Israel's demand for a king and Samuel's warning; Saul's rise,
disobedience and decline, told without making him a villain; David anointed; Goliath, with the Elhanan tradition
(2 Samuel 21:19; 1 Chronicles 20:5) left visible; Jonathan, Michal and Abigail; Saul spared as "the LORD's anointed";
the lament over Saul and Jonathan; Hebron and Jerusalem; the ark, Uzzah and David dancing; 2 Samuel 7; David's wars,
including the killing of Moabite prisoners, told plainly; Bathsheba and Uriah; Nathan, Psalm 51 and the child's death;
Amnon, Tamar and Absalom; Solomon's accession and its violence; Solomon's wisdom and the judgment between two women over a child; the Temple and its
dedication; Solomon's prayer, including the foreigner; the Psalms; Solomon's wives, labor levies and idolatry, and
the division of the kingdom (left for Era 7).

**Not romanticized:** the monarchy is shown as God's concession and gift at once (1 Samuel 8); David's greatness and
his crimes are both told; Solomon's wealth comes with levies of labor and his failures.

**People (18):** Hannah, Eli, Samuel, Saul, Jonathan, Michal, Abigail, David, Goliath, Bathsheba, Uriah the Hittite,
Nathan, Tamar, Absalom, Joab, Solomon, Hiram of Tyre, Jeroboam.

**Readings (16):** 1 Samuel 1:1–2:10, 3, 8, 16:1–13; 2 Samuel 7, 11:1–12:25; Psalm 51; 1 Kings 3:3–28, 8:22–61;
Psalm 89:1–37; Psalm 23; Proverbs 1:1–7, Ecclesiastes 1:1–11, Wisdom 9 and Sirach 47:1–22 (each marked as a later
book); Luke 1:26–33 (marked "a New Testament reading").

## 4. The distinctions, carried in prose

- **Setting and composition** are kept apart in all four "What history can say" notes. The era texts give no dates
  (both `when` lines say so); BC dates appear only inside the boxed notes, as the check enforces. Joshua–Kings are
  presented as the Deuteronomistic History (Noth, Cross, Römer, via McKenzie and Hayes), shaped late in the monarchy
  and in the exile, and the Chronicler's retelling as later still.
- **What Scripture narrates, what archaeology shows, what historians infer, what is disputed and what doctrine
  requires** are the labelled paragraphs of Era 5's history note, ending with the Biblical Commission (2014 §70): the
  historical books are not modern historiography, and faith does not depend on any one reconstruction.
- **The Davidic covenant:** 2 Samuel 7 does not use the word "covenant"; 2 Samuel 23:5, Psalm 89 and Psalm 132 do.
  Psalm 132 adds a condition for David's sons, and both voices are given. The
  relation to the covenants with Noah, Abraham and Sinai is set out, and the note says that covenant schemes are
  teaching aids, "not Church doctrine". The overview's covenant thread links this section.
- **Explicit New Testament readings, typology and later tradition** are separated in "The kingdom in the light of
  Christ": Matthew 1, Luke 1:26–33 and 2, Acts 2, Romans 1:3–4, Hebrews 1, Revelation 5 and 22 are the explicit New
  Testament; Jewish hopes "took many forms" (a king of David's line, as in the Psalms of Solomon, other figures, or God
  himself acting; Jesus accepted the title Messiah "with some reserve", CCC 439), so no single expectation is projected onto all of Israel; Mary's queenship in the light of the queen
  mother is labelled "later typology, not something the New Testament states", with the limits of the comparison, and
  Isaiah 22 is reserved for a later era. Each connection is explained before its topic link (§7).
- **Attribution and authorship:** 73 of the 150 psalms are headed "of David"; the heading may mean by, for or
  belonging to; Jewish and Christian tradition ascribed the Psalter to David (Bava Batra 14b; Augustine, *City of God*
  17.14), and the Church's prayer of the Psalms "does not depend on any one view of who wrote each psalm". Solomon's
  link with Proverbs, Ecclesiastes, the Song of Songs and Wisdom is described as tradition, not authorship; "The
  Church has not defined who wrote these books".

## 5. Historical evidence

**Era 5:**
- **Merneptah:** Israel is a people in Canaan by the late thirteenth century BC (the existing
  `bibleodyssey-kaltner-egypt` resource reused).
- **Jericho:** Garstang's walls were redated by Kathleen Kenyon to the Early Bronze Age; later work dates the
  destruction of the last fortified city to around 1550 BC, long before any time proposed for Joshua (Nigro, Steiner).
  Ai was a ruin centuries earlier (Hayes).
- **Hazor** was burned in the thirteenth century BC; who burned it is disputed (Ben-Tor and Zuckerman, via
  Killebrew).
- **The hill-country villages** of the thirteenth to eleventh centuries BC: culturally close to Canaanite, pig bones
  largely absent (Hayes).
- **The models:** conquest, peaceful infiltration, internal revolt, and gradual emergence from within Canaan, each
  described and none endorsed. "None of these is settled."
- **Both directions refused:** the evidence "does not show that the conquest happened as the first half of Joshua
  tells it", and the book itself (Joshua 13:1; Judges 1) already describes an unfinished conquest.

**Era 6:**
- **Tel Dan:** an Aramaic inscription of the ninth century BC that most scholars read as "house of David" (Rollston,
  with the minority view noted). It is evidence for a dynasty bearing David's name, and "is not evidence for the
  particular events of his life".
- **Jerusalem:** the stepped stone structure's date and purpose are debated, and claims to have found David's palace
  are doubted by many (Darby); a large city is clear only from the eighth century BC.
- **The size debate:** a small chiefdom or a state; the lower chronology (Finkelstein) against the conventional one;
  monumental gates at Gezer, Megiddo and Hazor assigned by some to Solomon and by others to later kings. "Remains
  disputed."
- **The Temple:** no trace of Solomon's Temple has been found; the Temple Mount has not been excavated; Iron Age temples
  at 'Ain Dara and Tell Tayinat resemble the biblical plan (Pioske). Such parallels "do not verify the biblical
  account in its details".

Not adopted: any date for an individual event; any claim that archaeology proves or disproves Joshua, David or the
Temple (checked by the no-proof wording, now extended to Joshua, Jericho, the conquest, David, Solomon, the Temple, the
monarchy and the kingdom); named claims about Khirbet Qeiyafa or a specific palace excavation.

## 6. Sources and verification (opened and read, 2026-12-13)

**Scripture.** Every King James quotation was checked word for word against the Project Gutenberg KJV text: Joshua
1:9, 2:11, 4:6, 8:35, 13:1, 18:7, 21:45, 24:15, 24:29; Judges 2:16, 5:24, 6:12, 8:23, 11:39, 17:6, 21:25; Ruth 1:1,
1:16, 2:12, 4:17; 1 Samuel 2:8, 2:10, 3:10, 8:5, 8:7, 15:22, 16:7, 17:26, 17:47, 24:6; 2 Samuel 1:19, 6:14, 7:14,
7:16, 7:18, 8:6, 8:15, 11:4, 11:27, 12:7, 12:13, 18:33, 23:1, 23:5; 1 Kings 2:19, 3:9, 8:11, 8:27, 11:4, 11:41; Psalm
23:1, 51:10, 89:3, 122:1, 132:11–12; Proverbs 1:1, 1:7; Ecclesiastes 1:1; Hosea 9:9; Micah 5:2; Matthew 1:1, 1:6; Luke
1:32–33; John 18:36; Romans 1:3; Hebrews 1:5, 4:8; Revelation 5:5, 22:16. The Book of Wisdom and Sirach are
paraphrased. No NABRE wording is reproduced. All 26 reading links were opened on bible.usccb.org (each returned its
chapter; Joshua and Judges are new to the site).

**Catechism.** Paragraph text read for CCC 64, 121, 122, 436, 437, 439, 489, 541, 543, 559, 586, 668, 709, 2102, 2235,
2313, 2314, 2356, 2449, 2538, 2578–2581, 2585–2589 and 2597. Every quotation was matched to the paragraph text.

**Church documents:** the Pontifical Biblical Commission, *The
Inspiration and Truth of Sacred Scripture* (2014): §70 (the historical books), §127 (the law of extermination, read in
the Italian; paraphrased, our translation) and §128 (the imprecatory psalms); its preface says it is not a magisterial
document, and the era does not present it as one. *The Interpretation of the Bible in the Church* (1993) is reused.

**Fathers (New Advent, public domain):** Clement of Rome, *1 Corinthians* 12 (Rahab's scarlet cord); Augustine, *City
of God* 17.4 (Hannah's song), 17.8 (the promises to David) and 17.14 (David and the Psalms).

**Scholarship:**
- Christine Hayes, Yale RLST 145, lectures 12–14 (transcripts read), and the existing `st-yale-ot-21`;
- Bible Odyssey articles (Society of Biblical Literature), each read in full: Deuteronomistic History (Steven L.
  McKenzie); Destruction of the Canaanites (Charlie Trimm); Jericho (Lorenzo Nigro); Kathleen Kenyon and Jericho
  (Margreet L. Steiner); Hazor (Ann E. Killebrew); Rahab (Julia M. O'Brien); Deborah (Jennifer L. Koosed); How Old Is
  the Song of Deborah? (Serge Frolov); The Levite's Concubine (Rhiannon Graybill); Ruth (Tod Linafelt); Hannah (Ruth
  Fidler); Goliath (Keith Bodner); Was David's Encounter with Bathsheba an Affair or Rape? (Hilary Lipka); The Tel Dan
  Inscription (Christopher Rollston); Judah and the House of David (Megan Bishop Moore); The Archaeology of Jerusalem
  (Erin Darby); First Temple (Dan Pioske); Biblical Royal Mothers (Elna K. Solvang); Solomon (Sarah Malena).

  Graybill's article describes Judges 19 directly; it is listed under Era 5's resources, and the era itself gives no
  graphic detail.

**Jewish sources (Sefaria; the William Davidson Edition, CC-BY-NC, and the Sefaria Midrash Rabbah, 2022, CC-BY):**
Bava Batra 14b–15a (the tradition of the books' authors); Yevamot 47b (receiving a convert, from Ruth 1); Ruth Rabbah
2:14 (written to teach the reward of kindness); Leviticus Rabbah 37:4 (Jephthah's vow could have been annulled);
Berakhot 31a (learning to pray from Hannah and Solomon), 30a (praying toward Jerusalem) and 4b (Psalm 145 three times a
day); Soferim 14:18 (Ruth read at Shavuot); Maimonides, *Mishneh Torah*, Kings and Wars 11:1 (the existing Chabad
resource). All are described, not quoted.

**Not used:** named claims about specific excavations beyond the Bible Odyssey articles; Josephus; any NABRE note.

## 7. Reuse and teaching connections

**Links into existing pages (each explained in the sentence before it; no topic text changed):**
- Era 5: `inerrancy#hard-passages` (inline and in Go deeper), `how-to-read-the-bible#reading-the-old-testament`,
  `what-is-the-bible#the-old-testament-in-its-own-right`, `who-is-mary#reading-the-old-testament-with-mary-in-view`,
  `salvation-history#not-a-story-of-replacement`; Era 4's `#the-daughters-of-zelophehad` and `#the-covenant-sealed`.
- Era 6: `what-is-sin#david-and-nathan`, `confession#david-and-nathan`, `why-honor-mary#the-queen-mother-and-its-limits`,
  `who-is-jesus#what-israel-hoped-for`, `ascension#psalm-110-in-its-setting`, `why-did-jesus-die#psalm-22`,
  `what-is-the-church#the-church-and-the-kingdom` and `#priests-kings-and-the-twelve`,
  `what-did-jesus-teach#the-kingdom-has-begun`, `mass-in-scripture#the-bread-of-the-presence` and
  `#thanksgiving-sacrifice`, `mass-responsorial-psalm`, `problem-of-evil#the-prayer-of-lament`,
  `salvation-history#the-prophets-and-the-wisdom-books`; the prayer pages `/prayer/scripture#psalms` and
  `/prayer/liturgy-of-the-hours`; Era 5's `#jericho`; Era 4's `#the-tabernacle` and `#sinai-in-the-light-of-christ`; the
  overview's `#covenants`.

The check now validates `/prayer/…` links against the prayer collections and their section ids. The 12-word duplicate
check passes: no era paragraph repeats a topic's wording. Depth rises by 23 (8771 → 8794), one per anchored topic link
on the two new pages; the Marian, Confession and suffering snapshots inside the depth suite are unchanged.

**Lessons:** `church-and-jewish-people` on both eras.

**Resources reused:** `pbc-inspiration-truth-2014`, `pbc-interpretation-1993`, `clement-1-corinthians`,
`bibleodyssey-kaltner-egypt`, `chabad-mt-kings-11`, `st-yale-ot-21`, `ascension-bible-in-a-year`,
`bk-bergsma-pitre-ot`, `video-schmitz-liturgy-of-hours`, `video-pitre-queen-mother`, `video-barron-kingdom-of-god`.

**Resources added (30; 2,094 in all):** `yale-rlst145-lecture-12`, `-13` and `-14` (general resources, as in A1–A2);
19 Bible Odyssey articles; `augustine-city-of-god-17`; seven Sefaria texts.

**Educational connections:** Foundations and OCIA already link the overview (A2); no further entry points were added.

## 8. Search, bookmarks and navigation

**Search:** two new entries (title, books and people, section titles, description), both `avoid-in-crisis`, built by
the existing code. Measured ranks:
- Era 5: "Judges", "Gideon", "Samson", "Naomi", "Boaz", "promised land" 1; "Rahab", "Jephthah" 2; "Jericho",
  "Deborah" 3; "Ruth" 5; "Joshua" 9 (behind Yale lecture 12 and other Joshua material);
- Era 6: "King David", "Absalom" 1; "Saul", "Goliath", "Jonathan", "Bathsheba", "Nathan" 2; "David", "Solomon",
  "Davidic covenant" 3; "Hannah", "Temple" 5; "Psalms" 16.

The topics and prayer pages that explain the doctrine and practice stay first: "confession" opens
`/topic/confession` and "psalms" opens `/prayer/scripture` (both now tested). Era 6's description names "the Davidic
covenant" so that the common term finds it. The search code is unchanged.

**Crisis exclusion:** the four crisis queries (and "I was raped", "my husband hits me") return no Salvation History
page in their first 30 results; the 75 safety searches and 18 support-level checks pass unchanged.

**Bookmarks:** `page:salvation-history-the-promised-land-and-the-judges` and `page:salvation-history-david-and-the-kingdom`
come from `publishedEras`. In the browser all seven pages were saved and listed on Saved.

**Previous/next:** Era 4 → 5 → 6 are links. Era 6's next is Era 7, shown "in preparation" and unlinked. No source
file or built page links a future era (checked).

**Navigation:** both routes highlight Learn (`check:navigation`).

## 9. Safeguards and difficult passages

**Content notes** open both eras: Era 5 names war, the destruction of cities, commands to destroy whole peoples,
Jephthah's vow, the rape and death of a woman, the war and abductions that follow; Era 6 names war and the killing of
prisoners, Uzzah, David's taking of Bathsheba and the death of Uriah, the death of a child, the rape of Tamar, revenge
and rebellion, and the violence that secured Solomon's throne. Each says the passages are told without graphic detail
and are no model for harming anyone.

**Herem ("Devoted to destruction")**, in labelled paragraphs: what the text says; ancient war writing (ancient kings' sweeping claims of
total victory over enemies who reappear later, and Joshua's own statement that much land remained, Joshua 13:1, with
Judges 1), offered as context, with "How far this explains the
commands themselves is disputed"; how the Church reads them (PBC 2014 §127, paraphrased: using these texts as a program of nationalist
politics to justify violence against other peoples "must be condemned without reservation"); what the Church teaches
today: the extermination of a people "must be condemned as a mortal sin" (CCC 2313), and every act of war directed to
the indiscriminate destruction of whole cities is condemned (CCC 2314); these texts "give no person, people or state warrant for violence against anyone today"; what remains hard
("none of them takes away the difficulty"), linking `inerrancy#hard-passages`. No explanation justifies the violence.

**Jephthah:** the text "does not present the vow or its fulfillment as right"; Leviticus Rabbah 37:4 holds that the vow
could have been annulled; the Law forbids offering a child (Deuteronomy 12:31; Leviticus 18:21); a vow is a promise of
"a possible and better good" (CCC 2102), which a vow to kill can never be. The daughters of Israel's yearly lament for
her (Judges 11:40) is given its place.

**Judges 19–21:** told in summary without graphic detail; "nothing in these chapters is presented as right"; "The
woman's suffering is not her fault"; rape is named as a grave wrong (CCC 2356). The note "Reading the end of Judges"
explains the framing refrain and Hosea's later memory of "the days of Gibeah".

**Bathsheba:** "every decision in the story is David's"; "nothing in the text supports blaming her"; "Scripture places
the responsibility on David"; the note separates the text from modern readings (affair or rape: Lipka) without settling
the modern debate, and sets David's abuse of power beside CCC 2235 and 2538.

**Repentance and accountability:** Nathan's parable and Psalm 51; David is forgiven and the consequences continue; the
page "does not suggest that forgiveness cancels a person's responsibility", and those harmed do not "owe anything to
the one who harmed them". Tamar's suffering "is not her fault".

**Ruth:** gleaning, the threshing floor and the *go'el* are explained in their setting; the page is "not a pattern for
anyone's marriage or finances". No relationship or financial advice.

**The land:** "This history … does not address modern political questions": no contemporary geopolitical or
territorial claim, no modern political commentary (checked: no Gaza, West Bank, Zionism, Palestine or "State of
Israel").

**Language checks** cover all six eras: no "you should", no pastoral, clinical, medical or legal guidance, no claim that
Jewish worship is obsolete. No crisis safeguard was changed.

## 10. Verification (against the baseline `3b16a2d`)

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: safety, support levels, privacy, held recordings | 75/75 and 71/71; 18/18; 7/7; 72 held recordings, 0 problems |
| Within it: saints, learning, studies | 1100; 800; 18802 (all unchanged) |
| Within it: liturgy | 33919 (unchanged; A3 adds no file under `app/` or `components/`) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 (unchanged) |
| Within it: Scripture links, navigation | 4827 (4794 + the new reading links); 13367 (558 pages; the two routes highlight Learn) |
| Within it: depth | 8794 (8771 + 23 anchored topic links on the two new pages); Marian, Confession and suffering snapshots unchanged |
| Within it: **salvation-history** | **1013/1013** (637 at A2) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 558 pages; 17,512 internal links and 2,764 anchors checked |
| `npm run review:register` | 261 items, 19 release blockers |

**New checks in `check:salvation-history`:**
- eras 3–4 identical to the approved A2 snapshot (the A1 snapshot check unchanged);
- eras 1–6 published, in order, and only those;
- `/prayer/…` links validated against the prayer collections and sections;
- 17 content safeguards for eras 5–6 (herem and the Church's teaching; no warrant today; Jephthah; the end of Judges;
  the women of Joshua and Judges; Ruth; the settlement evidence and composition; no modern politics; Bathsheba; repentance
  and accountability; Tel Dan and the size debate; the Temple; the Psalms' attribution; the covenant wording; the queen
  mother typology and Isaiah 22 reserved; the wisdom books not presented as authorship; Jewish hopes and living
  practice);
- no politics and no "obsolete" in eras 5–6; later and New Testament readings marked;
- the dating, language and King James label checks extended to eras 5–6; the no-proof wording extended;
- new search tests: 19 queries in the top 5, 4 more in the top 15, and "confession" and "psalms" still opening their
  topic and prayer page.

**Export compared with the A2 baseline:**
- Routes 556 → 558, none missing; element ids 8,954 → 9,059, none missing.
- Crisis-notice pages 13 → 13. Save controls 3,573 → 3,615.
- Main content changed on five pages: `/learn` and `/explore` (two more era links); the overview ("6 of 12", two eras
  available, the David stop linked); Era 4 (only "Next era ›" is now a link); `/resources`.
- 47 new external links: the 30 resources and the new chapter links. The two missing internal targets are a renamed CSS
  chunk and font file (build hashes).

**Browser (headless Chrome, production export):**
- 105 views at 7 settings (320 and 390 wide, desktop, dark mode, 200% text) of all six eras, the overview and the other
  pages of the A2 pass.
- No horizontal overflow; axe-core found 0 violations.
- All 115 era section and page anchors land in view.
- Bookmarks: seven pages saved and listed on Saved.
- Full-page screenshots of both new eras at 390 and 1280 were reviewed by eye: notes with bold labels, chips, people
  list and previous/next render as in A1–A2.

**Mobile length (390 px):** Era 1 20,288 px (7 chips); Era 2 27,073 (14); Era 3 32,298 (14); Era 4 43,067 (19);
**Era 5 39,762 (16); Era 6 49,810 (21)**. Era 6 is the longest page so far, about 15% longer than Era 4. The chips menu
reaches every section, and every section anchor lands in view; I judged that splitting the era would change the
approved structure, so it was not split. The owner may want to weigh it (review row 12.15).

**Correction (2026-12-13, NE4A A7 Step 1 closeout; a measurement correction, not an implementation change).** The chip
counts in the "Mobile length" paragraph above were each one too high; as first recorded they read Era 1 8, Era 2 15, Era 3 15, Era 4 20, Era 5 17, Era 6 22. The
measuring script counted every link with the rounded style in the page's main area (`main a.rounded-full`). That
matched the chips and also the "‹ Salvation History" back link at the top of each era page, which has the same style.
It did not match the Save button (an earlier note attributed the error to the Save button; that was wrong). Rechecked
in the exports saved from the historical builds: on every era page the selector matched exactly one chip per section
plus that one back link, and nothing else. The corrected counts equal the section counts, as given above. The heights
and every other figure stand. No educational content or page changed with this correction, and the pages as built at
`c49bf4f` are unaffected.

## 11. Permissions

- **Scripture:** quoted only from the King James Version, named, or as quoted by Church documents. Wisdom and Sirach
  are paraphrased.
- **Church documents:** short quotations from vatican.va; PBC 2014 §127 paraphrased from the Italian.
- **New Advent:** Fathers' texts in the public domain.
- **Yale lecture transcripts (CC BY-NC-SA) and Bible Odyssey:** paraphrased and attributed, not quoted.
- **Sefaria:** described, not quoted.
- **Charts, maps and timelines:** none reproduced.

## 12. Limitations and review requirements

**Review rows added (all "Not started"):** 1.25 (herem, Jephthah, Judges 19–21, Bathsheba, Tamar, war); 2.39
(doctrinal weighting: the Davidic covenant, the queen mother typology, the Temple and the Eucharist, the Psalms in the
Church's prayer); 6.28 (Jewish readers; the land; Ruth, the Psalms and the Temple in living Judaism; non-replacement);
7.20 (content notes); 8.16 (sexual violence, abuse of power, children, accountability); 10.31 (permissions); 11.48 (a
biblical scholar, an archaeologist of Iron Age Israel, and a scholar of Second Temple and rabbinic Judaism); 12.15
(accessibility and the length of the long pages).

**Points for qualified reviewers in particular:**
- the herem note: whether the "ancient war writing" paragraph is weighted rightly, and whether CCC 2313–2314 are
  applied fairly to texts of the ancient past;
- the PBC 2014 §127 paraphrase (our translation from the Italian);
- the Bathsheba note's handling of the affair-or-rape debate;
- "73 of the 150 psalms" (the Hebrew headings; the Greek and Latin differ);
- the queen-mother typology and its limits;
- Jephthah's daughter: the page follows the plain reading (Judges 11:39) and does not discuss the minority view, held
  by some medieval Jewish and Christian interpreters, that she was dedicated to lifelong virginity rather than killed;
- the length of Era 6 (21 sections).

**Not done:** the divided kingdom, Elijah and the prophets (A4); the 73-book introductions (NE4B); any video beyond the
verified registry.

## 13. Multimedia (NE5 gaps)

No new video was added. The eras reuse verified registry items: Fr. Mike Schmitz on the Liturgy of the Hours; Brant
Pitre on the queen mother; Bishop Barron on the kingdom of God; the Ascension Bible in a Year and Bergsma and Pitre's
introduction; the Yale lectures.

**Still wanted from the priority publishers:** a Catholic introduction to Joshua and Judges and the hard texts (Cavins
or Hahn); a Catholic talk on Ruth; Pitre or Hahn on the Davidic covenant; Barron on David; an Aquinas 101 treatment of
just war that distinguishes it from herem; a Catholic introduction to praying the Psalms; a Jewish teacher on Ruth and
Shavuot; an archaeologist's lecture on Iron Age Jerusalem. No sensitive recordings were added.

## 14. Files changed

- `content/salvation-history.ts`: eras 5 and 6 published; the covenant thread's David section; the header notes.
- `content/resources.ts`: the "NE4A Batch A3" block (30 resources).
- `scripts/checks/salvation-history.mjs`: A3 checks (§10).
- `scripts/checks/navigation.mjs`: the two routes.
- `docs/evidence/ne4a-batch-a3.md` (new) and `docs/evidence/salvation-history-a2-snapshot.json` (new: the approved A2
  eras, from `3b16a2d`).
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md`.
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md`.
