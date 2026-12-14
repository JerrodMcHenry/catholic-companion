# NE4A Batch A4: Salvation History: The Divided Kingdom, Prophets, Exile and Restoration (2026-12-13)

Baseline: the committed `c49bf4f` (NE4A Batch A3, approved by the owner, including the A2 regression snapshot and
retaining Era 6 as one page). I confirmed it before starting: a clean tree, `main` level with `origin/main`, nothing
staged, and every A3 file in the commit. The A3 baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks. No review item was closed or downgraded.

## 1. Scope

**Built, as authorized:**
- Era 7, "The Divided Kingdom and the Prophets" (`/learn/salvation-history/the-divided-kingdom-and-the-prophets`:
  1 Kings 12–2 Kings 23, 2 Chronicles 10–35, Amos, Hosea, Isaiah 1–39, Micah, Jonah, Nahum, Habakkuk, Zephaniah);
- Era 8, "Exile and Restoration" (`/learn/salvation-history/exile-and-restoration`: 2 Kings 24–25, 2 Chronicles 36,
  Jeremiah, Lamentations, Ezekiel, Isaiah 40–66, Daniel, Psalm 137, Ezra, Nehemiah, Haggai, Zechariah, Malachi,
  Obadiah, Baruch, with Tobit);
- their integration into the overview, previous/next navigation, the covenant thread, search and bookmarks;
- educational connections through links into existing topics (§7);
- regression protection for the approved A3 eras (`docs/evidence/salvation-history-a3-snapshot.json`), beside the A1
  and A2 snapshots, which are unchanged;
- the check updates and these documents.

**Not built:**
- A5 and later batches; NE4B, NE4C, NE4D, NE4E, NE5 and NE6;
- no route beyond the two era pages; no navigation tab; no new reading mode; no change to Today or to any approved
  page's design; Era 6 is not split;
- no introductions to the prophetic books or to Tobit and Baruch (NE4B);
- the Hellenistic, Maccabean and Roman periods (Era 9): Antiochus IV is named only to date Daniel;
- no dependency, account, database or backend; no change to crisis detection.

The A1 architecture is reused unchanged: the two future-era entries became `PublishedEra` objects in
`content/salvation-history.ts`, and the overview, the era page, search, Saved and the Learn card pick them up through
`publishedEras`. No page or component file changed. Eras 1–6 are as approved: the check compares the live content with
the three snapshot files. Era 6 needed no edit; its "Next era" control became a link automatically. Era 8's "Next era"
(Era 9) is shown "in preparation" and is not linked.

**One change to an approved structure:** the covenant thread's stop "A new covenant promised" (Jeremiah 31:31–34) was
listed under Era 7 in the A1 plan. The brief places Jeremiah in Era 8, so the stop now reads `era: 8` and links
`exile-and-restoration#a-new-covenant`. Its title, passage and text are unchanged.

## 2. Era 7: The Divided Kingdom and the Prophets

**Sections (stable ids):** `two-kingdoms` (with "Which Israel?"), `the-house-of-omri` (with "What history can say"),
`what-is-a-prophet` (with "Prophets and their books"), `elijah`, `naboths-vineyard`, `elisha`, `amos`, `hosea` (with
"Reading the marriage image with care"), `the-fall-of-samaria` (with "What history can say about Assyria and
Samaria"), `isaiah` (with "One book, many voices"), `immanuel` (with "Four ways of reading Isaiah 7:14"), `micah`,
`hezekiah-and-sennacherib` (with "What history can say about Sennacherib's campaign"), `shebna-and-eliakim` (with "What
Isaiah 22 shows, and what it does not"), `jonah`, `josiahs-reform` (with "Reading Nahum alongside Jonah"),
`the-prophets-in-the-light-of-christ`.

17 sections, 10 boxed notes, 22 people, 19 readings (one New Testament reading, marked), 25 resources, 8 topic links
under "Go deeper", 41 King James Version citations.

**How the brief's points are met:**
- **The division (§3):** Rehoboam at Shechem, Jeroboam's calves at Bethel and Dan, the two capitals. "Which Israel?"
  separates the northern kingdom from the wider name and from any modern state; the page says "the northern kingdom"
  wherever it matters.
- **What a prophet is (§4):** vocation, kings and court prophets (Micaiah), covenant, idolatry, justice, judgment,
  restoration and intercession (CCC 64, 2581, 2584). "Foretelling is not the heart of their task." "Prophets and their
  books" keeps the historical prophet apart from the book and its editors (CCC 105–106).
- **Worship and ethics (§4):** Amos 5:24, Hosea 6:6, Isaiah 1:17 and Micah 6:8. The page says Amos "does not oppose
  worship as such" and cites CCC 2100.
- **Figures (§6):** Elijah, Elisha, Amos, Hosea, Isaiah and Micah are given their setting, audience, message and
  uncertainties, with no invented dialogue or motive.
- **Isaiah (§7):** chapters 6, 1–5, 2:4, 7, 9 and 11 belong to Era 7; chapters 40–66 are placed in Era 8. "One book,
  many voices" gives the composition question (Williamson; the NABRE introduction; Sirach 48:24–25 for the older view)
  and says the Church "has not defined how the book of Isaiah was composed".
- **Isaiah 7:14:** read in four ways: its first setting (about 735–732 BC; ‘almah), Jewish interpretation (Rashi:
  the prophet's wife; "not a refusal to see"), the New Testament (the Septuagint's parthenos and Matthew 1:22–23) and
  Christian faith (CCC 497; PBC 2001 §21–22). It links `who-is-mary#a-virgin-shall-conceive` without repeating it.
- **Isaiah 22 (§8):** Shebna, Eliakim, the steward "over the house", the key, and 2 Kings 18:18. The note says the
  oracle "is not a prediction of Peter or of the papacy" and "does not by itself prove the Catholic teaching on Peter".
  Matthew 16:19 and CCC 553 follow; Revelation 3:7 is answered as the NE3 topic does. It links the NE3 anchors
  (`peter-the-rock#isaiah-22-in-its-setting`, `#from-isaiah-to-matthew`, `#what-is-explicit-and-what-is-inferred`,
  `apostolic-succession#apostles-and-successors`) and does not repeat their apologetics.
- **Assyria and Judah:** the fall of Samaria, Hezekiah, Sennacherib, Manasseh, Josiah and Huldah, Zephaniah, Nahum and
  Habakkuk, and the rise of Babylon.

## 3. Era 8: Exile and Restoration

**Sections (stable ids):** `judahs-last-kings` (with "What history can say"), `jeremiah`, `the-fall-of-jerusalem`,
`lamentations` (with "The end of Psalm 137"), `faith-in-exile` (with "What history can say about the exiles"),
`ezekiel` (with "Reading Ezekiel with care"), `a-new-covenant` (with "New does not mean replacement"),
`comfort-my-people` (with "Four ways of reading Isaiah 53"), `daniel` (with "Setting and composition of Daniel"),
`cyrus-and-the-return` (with "What history can say about Cyrus"), `the-second-temple` (with "Dates of the Second
Temple"), `ezra-and-nehemiah` (with "Reading Ezra and Nehemiah with care"), `voices-after-the-exile`,
`exile-and-return-in-the-light-of-christ`.

14 sections, 10 boxed notes, 20 people, 23 readings (one New Testament reading, marked), 26 resources, 9 topic links
under "Go deeper", 44 King James Version citations.

**How the brief's points are met:**
- **Judah's last years (§9):** Jehoiakim, Jehoiachin and the deportation of 597, Zedekiah, the siege, the burning of the
  Temple, Gedaliah, and Jehoiachin's release.
- **Jeremiah (§11):** his call, the Temple sermon, his trial, suffering and "confessions", the letter to the exiles
  (Jeremiah 29:7), the field at Anathoth, and Baruch.
- **The new covenant:** Jeremiah 31:31–34 is quoted in full as addressed "with the house of Israel, and with the house
  of Judah"; Jewish readers' view that it is still future is given (Klein). It is then connected to the Last Supper,
  2 Corinthians 3:6 and Hebrews 8:8–12 (Harrington), CCC 64 and 1965. "New does not mean replacement" cites Hebrews
  8:13 in context, CCC 121, CCC 839 (Romans 11:29), Nostra Aetate 4 and Jeremiah 31:35–37. The Eucharist and grace
  teaching is linked (`mass-as-sacrifice#the-last-supper-and-the-new-covenant`, `how-are-we-saved#promises-of-a-new-heart`),
  not repeated.
- **Ezekiel (§12):** the glory leaving and returning (Ezekiel 1; 8–11; 43), personal responsibility (Ezekiel 18, with
  the explicit line that it "is not a teaching that every suffering is caused by the sufferer's own sins"; John 9:1–3),
  the shepherd (34), the new heart (36), the dry bones (37, "an image of the people's restoration from exile, not a
  prophecy of the bodily resurrection of individuals"; Sanhedrin 92b), and the Temple and river (40–48). The Baptism
  and Spirit connections (CCC 715; `baptism#water-and-the-spirit`) are marked as "a reading in the light of Christ".
- **Isaiah 40–55 and 56–66:** comfort, the new exodus, Cyrus as the LORD's anointed, God's servant as "a light to the
  Gentiles", the servant poems, Isaiah 56:7 and 61:1. "Four ways of reading Isaiah 53" gives the setting, Rashi's
  reading ("Catholics are asked to respect it"), the New Testament (Luke 22:37; Acts 8:32–35; 1 Peter 2:22–25) and
  Christian faith (CCC 601, 713; PBC 2001 §21–22). It links `why-did-jesus-die#the-suffering-servant-in-context`.
- **Daniel (§13):** the court stories (chapters 1, 3 and 6), the Prayer of Azariah and the song of the three young men
  (Daniel 3:24–90), Susanna (13) and Bel (14); Daniel 7 and 12 link `ascension#daniel-7-in-its-setting` and
  `resurrection#israels-hope-of-resurrection`. The note separates the setting from the composition (under Antiochus IV,
  167–164 BC), explains apocalyptic writing, says that "the Church does not use Daniel to calculate the date of the end
  of the world", and records Bava Batra 15a. The Maccabean crisis is left to Era 9.
- **Jewish life (§14):** "Faith far from Jerusalem" covers prayer toward Jerusalem, the Sabbath, circumcision,
  repentance, Torah and the gathering of the Scriptures. It cites Ezekiel 11:16 and Megillah 29a, and says Judaism is
  "a living faith in its own right, not an incomplete Christianity" (CCC 839). The note says the synagogue's origins
  are unclear and "This page does not claim that the synagogue began in the exile" (Spigel).
- **The return (§9–10):** Cyrus's decree in Chronicles and Ezra, Sheshbazzar, Zerubbabel (Jehoiachin's grandson,
  1 Chronicles 3:17–19), Joshua, Haggai and Zechariah, the completion under Darius, Ezra's reading of the law, and
  Nehemiah's walls and debt reform. "The return was not a single event"; many exiles stayed. Ezra and Nehemiah are
  kept distinct from the rebuilding of the Temple, "some generations after".
- **Readings (§15):** Kings, Chronicles, Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel, Amos, Hosea, Micah, Jonah,
  Habakkuk, Zephaniah, Haggai, Zechariah, Malachi, Ezra, Nehemiah, the Psalms, Baruch and Tobit are among the readings
  of the two eras. Nahum and Obadiah are discussed in the text, not given as readings. Tobit's setting (after 722/721)
  is distinguished from its composition (probably the second century before Christ). No book is forced to an exact
  date.

## 4. The distinctions, carried in prose

Each era keeps apart what Scripture narrates, what the Church teaches, what history can show and what scholars debate:
- **Dating:** dates only inside the boxed notes. The check rejects BC dates, "about 700" and "century BC" elsewhere.
- **Setting and composition:** Kings ("theological history", shaped in Judah), Isaiah, Jonah, Daniel, Tobit and Ezra–
  Nehemiah. In every case the page says the Church requires no single theory.
- **The light of Christ:** each era closes with a section in the five steps the brief asks for (setting → explicit New
  Testament → later reading → why it matters → links). The New Testament citations named there are the explicit ones;
  echoes (Elisha's feedings, the river of Ezekiel 47) are labelled "echoes and comparisons, not things the New
  Testament states".
- **Jewish readings** are given in their own right in every note that has them (Rashi on Isaiah 7:14 and 53; the
  Targum on Isaiah 22; Mishnah Eduyot 8:7 on Elijah; Megillah 29a and 31a; Taanit 4:6; Sanhedrin 92b; Bava Kamma 82a;
  Bava Batra 15a). The PBC 2001 §21–22 ("the Jewish reading … is a possible one") is cited for Isaiah 7, Isaiah 53 and
  the closing section of Era 8.

## 5. Historical evidence

| Evidence | What the page says it shows | What the page says it does not show |
|---|---|---|
| Mesha Stela (9th century BC; Louvre) | Omri's kingdom ruled Moab for a time; Mesha is the king of 2 Kings 3:4; "house of David" is a debated reading | Elijah and the stories of the era; its account of the revolt differs from 2 Kings 3; it is royal propaganda for Kemosh |
| Shalmaneser III (853 BC) and the Black Obelisk (about 841 BC) | Ahab in a coalition; Jehu's tribute; the earliest known picture of an Israelite king | Kings does not mention the tribute; Assyrian scenes are not neutral |
| Samaria excavations, ostraca and Kuntillet Ajrud | A royal compound, ivories, deliveries to the capital; "Yahweh of Samaria and his asherah" | — |
| Assyrian records of Samaria's fall (722 or 720 BC) | The capture and deportation | Shalmaneser V and Sargon II both claim it; the biblical and Assyrian explanations answer different questions |
| Sennacherib's annals and the Lachish reliefs (701 BC) | Judah devastated, tribute paid, Jerusalem not taken, Hezekiah "like a caged bird" | Why Jerusalem survived; the destruction of the army (2 Kings 19:35) "cannot be checked by historical evidence" |
| The Siloam tunnel and inscription; jar handles; a seal impression | Associated with Hezekiah's reign by most scholars | A minority dates the tunnel later (Rollston) |
| Babylonian Chronicle (597 BC) | Jerusalem taken in Nebuchadnezzar's seventh year; agrees with 2 Kings 24 in outline | No Babylonian account of 587/586 survives |
| Ration lists from Babylon | Jehoiachin and five sons as royal dependents (2 Kings 25:27–30) | — |
| Āl-Yāhūdu tablets (from 572 BC) | Judeans settled together on reclaimed farmland, not as slaves | — |
| Destruction of Jerusalem (587 or 586 BC) | Destruction across Jerusalem (Darby); the two dates explained | The biblical deportation numbers differ (2 Kings 24:14; Jeremiah 52:28–30); the "empty land" is not accurate |
| Fall of Babylon (539 BC); Cyrus Cylinder | Cyrus presented himself as restorer of temples and displaced peoples | It "does not name Jerusalem, Judah or the God of Israel, and it does not verify the decree in Ezra 1"; it is propaganda for a Babylonian audience |
| Second Temple (520; 516 or 515 BC) | Haggai's dates; completion in Darius's sixth year (Ezra 6:15) | — |
| Ezra and Nehemiah | Nehemiah about 445 BC | The order is disputed: Ezra in 458 BC under Artaxerxes I or 398 BC under Artaxerxes II |

No claim of independent verification is made for any narrative. The no-proof check now also rejects "proves/confirms/
verifies" followed by Kings, Elijah, Hezekiah, Isaiah, the exile, Daniel, Cyrus, Ezra or the return.

## 6. Sources and verification (opened and read, 2026-12-13)

- **Scripture:** every one of the 82 King James quotations in the two eras was matched against the King James text by
  script (79 automatically; Habakkuk 2:4, Ezekiel 1:28 and Isaiah 45:1, whose citations span chapters, by hand). Numbering
  differences are given (Daniel 6:10/6:11; Malachi 4:5/3:23). All 42 reading links were opened on bible.usccb.org in
  Chrome (all returned the chapter). One error was found and corrected during this check: "God with us" had been placed
  inside an Isaiah 7:14 quotation, but it is Matthew's gloss (Matthew 1:23); it is now outside the quotation marks.
- **Catechism:** 64, 105–106, 110, 121, 497, 553, 601, 710, 712–715, 836, 839–840, 1352, 1430, 1611, 1831, 1965, 2100,
  2106, 2443, 2449, 2581–2584, read in the text; every short quotation matched.
- **Church documents:** Nostra Aetate 4; PBC, *The Jewish People and their Sacred Scriptures in the Christian Bible*
  (2001) §21–22, 62, 64; PBC, *The Inspiration and Truth of Sacred Scripture* (2014) §128–130 (Italian, paraphrased).
- **NABRE introductions (USCCB, read in Chrome, paraphrased only):** Isaiah, Daniel, Tobit, Jonah, Baruch, Lamentations,
  Amos, Hosea, Micah, Zephaniah, Nahum, Habakkuk, Ezekiel, Jeremiah, Haggai, Malachi, Obadiah, Ezra.
- **Bible Odyssey (Society of Biblical Literature):** Nakhai (the divided monarchy), Tappy (Samaria), Gass (Mesha
  Stela), Zaia (Assyria), Ballentine (Judah), Price (Hezekiah), Rollston (Siloam), Williamson (how many Isaiahs),
  Macwilliam (marriage metaphors), Houston (social justice), Pearce (Babylonian accounts), Becking (exile), Eskenazi
  (the Temple), Spigel (synagogues), Klein and Harrington (the new covenant), Fried (Cyrus), Silverman (the Persian
  period), Southwood (intermarriage); Darby and McKenzie reused. Found through the site's article sitemap, with its
  crawl delay respected.
- **Yale RLST 145 (Christine Hayes):** lectures 15–20, 22 and 23 (transcripts). Two of her statements were not
  followed: she calls Zerubbabel a grandson of "Jehoiakim" (the page follows 1 Chronicles 3:17–19, Jeconiah); and her
  summary of the Cyrus Cylinder is not taken as naming Judah.
- **Livius:** the Babylonian Chronicle (ABC 5) and the Cyrus Cylinder translation (lines 30–32 list Mesopotamian and
  Iranian cities only). Its Black Obelisk, Sennacherib and Mesha pages returned 404 and were not used.
- **Sefaria (Chrome, same-origin API):** Megillah 29a and 31a, Mishnah Taanit 4:6, Mishnah Eduyot 8:7, Sanhedrin 92b,
  Bava Kamma 82a, Bava Batra 15a, Rashi on Isaiah 7:14 and 53, the Targum on Isaiah 22.
- **Not reached:** the British Museum and the Louvre pages showed bot checks ("Performing security verification"; "I am
  not a robot"). They were not bypassed; the tabs were closed and Bible Odyssey and Livius were used instead.

**Errors in my own drafts caught before the content was spliced in:** a PBC 2014 paragraph number I had not verified
(replaced by CCC 110); attributions not supported by the source read ("caged bird" credited to Pearce; the destruction
evidence credited to Eskenazi and Becking alone; a claim that the Black Obelisk figure might be an envoy; details of the
Āl-Yāhūdu tablets and the ration lists beyond the source); a sentence on "a people's ancestors' deeds" presented as
Church teaching without a source (removed); and "Lamentations in the Office of Holy Week" (now "for centuries … the
night Office", which is historical).

## 7. Reuse and teaching connections

17 anchored topic links in the text and 17 under "Go deeper" (depth check 8794 → 8828):
- Era 7: `confession#the-prophets-call`, `confirmation#the-spirit-promised-in-the-old-testament`,
  `who-is-mary#a-virgin-shall-conceive`, `peter-the-rock#isaiah-22-in-its-setting`, `#from-isaiah-to-matthew`,
  `#what-is-explicit-and-what-is-inferred`, `apostolic-succession#apostles-and-successors`,
  `what-is-catholic-social-teaching#rooted-in-the-gospel`, `salvation-history#the-prophets-and-a-new-covenant`,
  `how-to-read-the-bible#reading-the-old-testament`.
- Era 8: `confession#mercy-in-israel-then-and-now`, `baptism#water-and-the-spirit`,
  `mass-as-sacrifice#the-last-supper-and-the-new-covenant`, `how-are-we-saved#promises-of-a-new-heart`,
  `salvation-history#not-a-story-of-replacement`, `why-did-jesus-die#the-suffering-servant-in-context`,
  `ascension#daniel-7-in-its-setting`, `resurrection#israels-hope-of-resurrection`,
  `problem-of-evil#israels-suffering-and-hope`, `mass-in-scripture#malachis-pure-offering`,
  `catholic-bible-books#what-catholics-believe`.

No topic page changed. The 12-word duplicate check caught four near-copies of topic wording in my draft (a PBC title
repeated, the Targum's description, Ezekiel 36's "sprinkle clean water"); they were rewritten or linked. The
Catholic connections of §17 (Messiah, Son of David, Son of Man, Incarnation, sacrifice, Kingdom, New Covenant,
Eucharist, Baptism, Holy Spirit, repentance, mercy, resurrection, hope, Catholic social teaching, Petrine authority)
are each made in the five steps, through these links.

## 8. Search, bookmarks and navigation

- Two search entries, `avoid-in-crisis`; checked against the crisis queries.
- New search tests: 22 queries find the eras in the top 5 (Elijah, Elisha, Amos, Hosea, Micah, Naboth, Jezebel, Ahab,
  Hezekiah, Josiah, divided kingdom, Samaria, Jonah, Immanuel, exile, Babylonian exile, Lamentations, Cyrus, Ezra,
  Zerubbabel, dry bones, Second Temple); 7 in the top 15 (Jeremiah, Ezekiel, Nehemiah, new covenant, suffering servant,
  Malachi, Tobit); and "Isaiah 22", "keys of the kingdom", "Eucharist", "resurrection" and "Holy Spirit" still open
  their topic first.
- "Isaiah" and "Daniel" alone find topic pages and resources before the eras (doctrine stays with its topic); "Babylon"
  finds Era 7 fifth and Era 8 lower, so it is not tested.
- **A regression caught and avoided:** a draft resource (Yale lecture 24, "Esther, Ruth, and Jonah") pushed Era 5 out of
  the top 5 for "Ruth", an A3 test. It was not cited in the text and was removed rather than weakening the test.
- Saved: both eras; previous/next: Era 6 → 7 → 8, with Era 9 shown "in preparation", unlinked.

## 9. Safeguards and difficult passages

- **Content notes** on both eras. Each says that telling is not approving, and Era 8's says "nothing here explains
  anyone's suffering, then or now, as a punishment for their own sins".
- **Violence:** Carmel (CCC 2106; "it is not a model"), Jehu (judged by Hosea 1:4), Zedekiah's sons, and Nahum
  ("Not a warrant for hatred"; read alongside Jonah).
- **Sexualized metaphors and violence against women:** Hosea ("not a pattern for marriage"; CCC 1611; Macwilliam) and
  Ezekiel 16 and 23 ("they give no permission to shame, control or harm a wife or anyone else"; Ezekiel 16:60–63).
- **Suffering and sin:** Ezekiel 18 framed explicitly; the exile is read by Scripture as judgment on the covenant, not
  on each sufferer; Jeremiah "suffers with the rest".
- **Jewish suffering:** no hint that it is punishment for rejecting Christianity (CCC 121, 839; Nostra Aetate 4;
  `problem-of-evil#israels-suffering-and-hope` linked).
- **Foreign peoples:** Psalm 137:8–9 framed with PBC 2014 §128–130 and Matthew 5:44; the Ezra–Nehemiah marriages
  ("not a teaching about race or ethnicity"; Ruth, Isaiah 56, Jonah, 1 Corinthians 7:12–14, CCC 836).
- **No modern geopolitics** ("This history does not address any modern state, border or political question"; the
  no-politics check). **No end-times calculations** (Mark 13:32; a new check). **No pastoral, clinical or legal
  guidance.**

**Checked by script (35 new assertions or loops):** 10 for Era 7, 11 for Era 8, the covenant thread, no politics and no
end-times wording for both, New Testament readings marked, plus the dating, language, replacement, no-proof and King
James loops extended to eras 7–8.

## 10. Verification (against the baseline `c49bf4f`)

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: saints, learning, studies | 1100; 800; 18802 (unchanged) |
| Within it: liturgy | 33919 (unchanged; A4 adds no file under `app/` or `components/`) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 (unchanged) |
| Within it: Scripture links, navigation | 4881 (4827 + the new reading links); 13419 (560 pages; the two routes highlight Learn) |
| Within it: depth | 8828 (8794 + 34 anchored topic links on the two new pages); Marian, Confession and suffering snapshots unchanged |
| Within it: **salvation-history** | **1448/1448** (1013 at A3) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 560 pages; export verified |
| `npm run review:register` | 269 items, 19 release blockers |

**New checks in `check:salvation-history`:** eras 5–6 identical to the approved A3 snapshot (the A1 and A2 snapshot
checks unchanged); eras 1–8 published, in order, and only those; the book map extended to the 20 new books; the
safeguards in §9; the search tests in §8.

**Export compared with the A3 baseline:**
- Routes 558 → 560, none missing; element ids 9,059 → 9,161, none missing; internal link targets 870 → 891, none
  missing.
- Crisis-notice pages 13 → 13. Save controls 3,615 → 3,666.
- Main content changed on five pages: `/learn` and `/explore` (two more era titles); the overview (eight eras
  available, the new-covenant stop linked); Era 6 (only "Next era ›" is now a link); `/resources`.
- 51 new external links: the 31 resources and the new chapter links.

**Browser (headless Chrome, production export):**
- 119 views at 7 settings (320 and 390 wide, desktop, dark mode, 200% text) of all eight eras, the overview and the
  other pages of the A3 pass. No horizontal overflow; axe-core found 0 violations after one fix: two Era 7 notes were
  both titled "What history can say", which axe reported as duplicate landmark names (`landmark-unique`); the second is
  now "What history can say about Assyria and Samaria".
- All 154 era section and page anchors land in view. Bookmarks: nine pages saved and listed on Saved.
- Full-page screenshots of both new eras at 390 and 1280 px.

**Process note:** my first browser run omitted the temporary Chrome profile setting, so headless Chrome created its
profile in an untracked `undefined/` folder inside the project. A build then failed on a socket file in it. I deleted
the folder (it held only that Chrome profile, created minutes earlier and never tracked), set the profile to the
scratch directory, and repeated the build, checks and browser run. Nothing tracked was affected.

**Mobile length (390 px):** Era 1 20,288 px (7 chips); Era 2 27,073 (14); Era 3 32,298 (14); Era 4 43,067 (19);
Era 5 39,762 (16); Era 6 49,810 (21); **Era 7 50,798 (17); Era 8 50,525 (14)**. Both new eras are about 2% longer than
Era 6, the length the brief flagged. I avoided repetition by linking 17 topic sections instead of restating them,
and kept apologetics, the virginal conception, the suffering servant, Daniel 7 and the resurrection in their topics. The
length comes from the scope (two centuries, six major figures, Isaiah's composition, the exile and the return). Each
era has fewer chips than Era 6, and every chip lands. I did not split or redesign the pages, as instructed. If the owner
wants shorter pages, the clearest candidates are Elisha and Jonah (Era 7) and "Voices after the exile" (Era 8). Review
row 12.16 asks the question.

**Correction (2026-12-13, NE4A A7 Step 1 closeout; a measurement correction, not an implementation change).** The chip
counts in the "Mobile length" paragraph above were each one too high; as first recorded they read Era 1 8, Era 2 15, Era 3 15, Era 4 20, Era 5 17, Era 6 22, Era 7 18, Era 8 15. The
measuring script counted every link with the rounded style in the page's main area (`main a.rounded-full`). That
matched the chips and also the "‹ Salvation History" back link at the top of each era page, which has the same style.
It did not match the Save button (an earlier note attributed the error to the Save button; that was wrong). Rechecked
in the exports saved from the historical builds: on every era page the selector matched exactly one chip per section
plus that one back link, and nothing else. The corrected counts equal the section counts, as given above. The heights
and every other figure stand. No educational content or page changed with this correction, and the pages as built at
`584e015` are unaffected.

## 11. Permissions

- **Scripture:** quoted only from the King James Version, named, or as quoted by Church documents. Baruch, Tobit and
  the Greek parts of Daniel are paraphrased (not in the KJV used).
- **Church documents:** short quotations from vatican.va; PBC 2014 §128–130 paraphrased from the Italian (our
  translation); PBC 2001 short quotations.
- **Yale transcripts (CC BY-NC-SA), Bible Odyssey and the NABRE introductions:** paraphrased and attributed, not quoted.
- **Livius:** one four-word phrase from the Babylonian Chronicle translation ("the city of Judah"); Sennacherib's "caged bird"
  as cited by Bible Odyssey.
- **Sefaria:** described, not quoted, except "little sanctuary" (Ezekiel 11:16 in the KJV).
- **Charts, maps and timelines:** none reproduced.

## 12. Limitations and review requirements

**Review rows added (all "Not started"):** 1.26 (pastoral: judgment, war, deportation, suffering and sin, Psalm 137,
the Ezra marriages); 2.40 (doctrinal weighting: Isaiah 7 and 53, Isaiah 22 and Peter, the new covenant, typology and
the explicit New Testament); 6.29 (Jewish readers: Isaiah 7 and 53, the new covenant, exile and synagogue, the Ninth of
Av); 7.21 (content notes); 8.17 (sexualized metaphors and violence against women, suffering and sin, foreign
peoples); 10.32 (permissions); 11.49 (a biblical scholar, an Assyriologist or historian of the ancient Near East, and a
scholar of Second Temple and rabbinic Judaism); 12.16 (accessibility and length).

**Points for qualified reviewers in particular:**
- the Isaiah 22 note and whether its weighting matches the NE3 topic;
- the statement that the Church "has not defined how the book of Isaiah was composed" and the Daniel dating;
- the Hebrews 8:13 paraphrase ("growing old") and the non-replacement note;
- the PBC 2014 §128–130 paraphrase (our translation);
- the Ezra–Nehemiah dates (458/445/398 BC), which come from the regnal years, not from a single cited source;
- the Lamentations liturgical statement ("for centuries … the night Office of the last days of Holy Week");
- the length of Eras 6–8.

## 13. Multimedia (NE5 gaps)

No new video was added beyond reusing Dr. Brant Pitre on the keys (`video-pitre-papacy-keys`) and the Bergsma and Pitre
introduction. **Still wanted from the priority publishers:** a Catholic introduction to the prophets (Cavins or Hahn);
Bishop Barron on Elijah or on the prophets and justice; Dr. Pitre on the new covenant and the Last Supper in Jeremiah;
an Aquinas 101 treatment of prophecy; Fr. Mike Schmitz on Lamentations or the exile (Bible in a Year); a Catholic
lecture on Daniel and apocalyptic literature; a Jewish teacher on the Ninth of Av and on Ezra's Torah reading; an
Assyriologist's lecture on Sennacherib and Lachish. No sensitive recordings were added.

## 14. Files changed

- `content/salvation-history.ts`: eras 7 and 8 published; the covenant thread's Jeremiah stop moved to Era 8 and
  linked; the header notes.
- `content/resources.ts`: the "NE4A Batch A4" block (31 resources; 2,125 in all).
- `scripts/checks/salvation-history.mjs`: A4 checks (§10).
- `scripts/checks/navigation.mjs`: the two routes.
- `docs/evidence/ne4a-batch-a4.md` (new) and `docs/evidence/salvation-history-a3-snapshot.json` (new: the approved A3
  eras, generated from the content and confirmed identical to the committed `c49bf4f` file).
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md`.
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md`.
