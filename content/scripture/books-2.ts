import type { BookText } from "./types";

export const books: BookText[] = [
  {
    slug: "1-samuel",
    glance: {
      author: "Unknown; traditionally Samuel, with Gad and Nathan; scholars see edited sources",
      date: "Events about 1050–1000 BC; final form during or after the exile (debated)",
      genre: "Narrative history with prophecy, songs and court stories",
    },
    short:
      "From Hannah's prayer to the death of Saul: Samuel, the last of the judges, anoints Israel's first kings, and the young David rises.",
    authorship: [
      "The book does not name its author. A tradition recorded in the Talmud (Bava Batra 14b–15a) holds that Samuel wrote it and that the prophets Gad and Nathan completed it, since the book itself reports Samuel's death (1 Samuel 25:1). Samuel is the central figure of the first half, but much of the story happens after he dies, so the tradition never claimed that he wrote every word.",
      "Most scholars today think 1 and 2 Samuel were put together from earlier sources: stories of the ark, of Saul, of David's rise and of his court, along with songs and lists. Many see the books as part of a larger work they call the Deuteronomistic History, a modern name for Joshua through 2 Kings read as one history shaped by the outlook of Deuteronomy. The idea was proposed by the German scholar Martin Noth in the 1940s and has been widely held and much revised since; some scholars doubt that these books were ever a single work. It is a scholarly hypothesis, not a teaching of the Church, which has not defined who wrote these books.",
      "1 and 2 Samuel were originally one book in Hebrew. The Greek translation divided it and grouped it with Kings as the four books of the Kingdoms; older Catholic Bibles that follow the Latin Vulgate call 1 and 2 Samuel the first and second books of Kings. Hebrew copies of Samuel among the Dead Sea Scrolls differ in places from the standard Hebrew text, sometimes agreeing with the Greek.",
    ],
    setting: [
      "The story is set roughly in the eleventh century BC, when the loosely joined tribes of Israel were under pressure from the Philistines on the coastal plain. It runs from the shrine at Shiloh, where the ark of the covenant was kept, through the reign of Saul, Israel's first king, to his death in battle on Mount Gilboa. Dates for this period are approximate, and evidence for Saul and the young David outside the Bible is limited.",
      "When the book reached its final form is debated. Some of its material may go back close to David's time; the edited whole is usually placed in the late monarchy or the Babylonian exile, in the seventh or sixth century BC, though some scholars date parts later.",
    ],
    purpose: [
      "The book answers a question that mattered deeply to Israel: how did a people who confessed God as their king come to have a human king, and what kind of king does God want? It holds two views in tension. The people's request for a king is presented as a rejection of God's own rule (1 Samuel 8:7), and yet God gives them a king and later chooses David.",
      "For readers who had lived through the fall of the monarchy and the exile, the story explained both the promise and the failure of kingship. It shows God raising up the lowly and bringing down the proud, and judging his chosen leaders by their obedience and their hearts rather than their stature; at Bethlehem God tells Samuel that he looks on the heart, not on outward appearance (1 Samuel 16:7).",
    ],
    genre: [
      "1 Samuel is narrative history told through vivid scenes, with few comments from the narrator. It moves in three stages: Samuel and the end of the judges (chapters 1–7), the kingship of Saul (8–15), and the rise of David alongside Saul's decline (16–31). Songs and prophetic words, such as Hannah's song in chapter 2, interpret the story as it goes.",
      "Its themes are the reversal of fortunes, the word of the LORD spoken through a prophet, obedience that matters more than sacrifice, and loyal friendship, above all between David and Saul's son Jonathan. The narrator rarely says who was right, and leaves readers to weigh the characters' choices.",
    ],
    story: [
      "1 Samuel stands at a turning point. The age of the judges ends with Samuel, who is prophet, priest and judge, and the age of the kings begins. Hannah, unable to have children, pours out her grief in prayer at Shiloh and gives birth to Samuel; the boy hears God calling him in the night and answers, “Speak, Lord, for thy servant heareth” (1 Samuel 3:10; 1 Kings 3:10 in the Douay-Rheims). Samuel anoints Saul and later David, and the pattern of prophets speaking God's word to kings begins here.",
      "The book contains hard chapters. Saul is commanded to destroy the Amalekites completely, under the practice called “the ban,” and is rejected for sparing their king and the best of the livestock (1 Samuel 15); later David lives as an outlaw and serves a Philistine king. The Church reads such commands as belonging to a revelation still on its way, which contains things “imperfect and provisional” (Dei Verbum 15; CCC 122), never as a warrant for violence. [The ban in the conquest stories](/learn/salvation-history/the-promised-land-and-the-judges#jericho) and [Saul](/learn/salvation-history/david-and-the-kingdom#saul) are treated more fully in Salvation History.",
    ],
    catholic: [
      "Christians hear Hannah's song echoed in Mary's Magnificat, where God likewise lifts up the lowly and fills the hungry (Luke 1:46–55). The Catechism counts Hannah among the holy women whose mission prepared for Mary's (CCC 489), and it presents the young Samuel, who learned from his mother how to stand before the LORD and from Eli how to listen to his word, as a model of prayer and of intercession for the people (CCC 2578).",
      "The anointing of Saul and David stands behind the title Messiah, “anointed one”: in Israel kings, priests and sometimes prophets were anointed for a mission from God, and Christians confess Jesus as the Christ, the Anointed One of David's line (CCC 436). St. Augustine read the replacement of Eli's priestly house by Samuel, and of Saul by David, as signs pointing to the new priesthood and kingdom of Christ (City of God, Book XVII). The call of Samuel and the anointing of David are read at Sunday Mass, and Samuel's answer in the night has become a classic prayer for anyone discerning a vocation.",
    ],
    keyPassages: [
      { ref: "1 Samuel 1:1–2:10", chapter: 1, why: "Hannah's prayer and song open the book with its great theme: God lifts up the lowly." },
      { ref: "1 Samuel 3:1–21", chapter: 3, why: "The boy Samuel learns to recognize God's voice in the night." },
      { ref: "1 Samuel 16:1–13", chapter: 16, why: "God chooses the youngest son of Jesse, looking at the heart." },
      { ref: "1 Samuel 17", chapter: 17, why: "David faces Goliath, trusting in God rather than in armor." },
    ],
    eras: [
      { era: 6, section: "hannah" },
      { era: 6, section: "give-us-a-king" },
      { era: 6, section: "david-anointed" },
    ],
    topics: ["salvation-history", "what-is-prayer", "who-is-mary", "discovering-your-vocation"],
    resources: [
      "yale-rlst145-lecture-13",
      "bibleodyssey-mckenzie-deuteronomistic-history",
      "bibleodyssey-fidler-hannah",
      "bibleodyssey-bodner-goliath",
      "augustine-city-of-god-17",
      "sefaria-bava-batra-14b",
    ],
  },
  {
    slug: "2-samuel",
    glance: {
      author: "Unknown; traditionally Gad and Nathan; part of a larger edited history",
      date: "Events about 1000–970 BC; final form during or after the exile (debated)",
      genre: "Court history with a royal covenant, songs and lists",
    },
    short:
      "David's reign: king in Jerusalem, the ark brought home, God's promise of a lasting house, and a family torn by sin and rebellion.",
    authorship: [
      "Originally the second half of a single book of Samuel, 2 Samuel names no author. Jewish tradition holds that the prophets Gad and Nathan, both of whom appear in its pages, completed the work Samuel had begun (Talmud, Bava Batra 15a). No one knows who gave the book its final shape.",
      "Many scholars see in chapters 9–20, together with 1 Kings 1–2, an older and finely told account of the struggle over who would succeed David, often called the Succession Narrative; others think these chapters are less unified than once supposed. Most place the whole within the Deuteronomistic History, the scholarly hypothesis that Joshua through Kings were edited together in the light of Deuteronomy (see 1 Samuel). These are views about how the book came to be. The Church receives it as inspired Scripture, written by true human authors under the inspiration of the Holy Spirit, whatever the answer to those questions (CCC 105–106).",
    ],
    setting: [
      "David's reign is usually dated to roughly 1000–970 BC. He is made king first over Judah at Hebron and then over all Israel, and he takes Jerusalem, a city not tied to any tribe, as his capital. An Aramaic inscription found at Tel Dan, from the ninth century BC, mentions the “house of David,” which most scholars take as early outside evidence of a dynasty named for him; how large and powerful his kingdom was is still debated by historians and archaeologists.",
      "Like 1 Samuel, the book probably reached its final form in the late monarchy or during the exile, in the seventh or sixth century BC, though parts of it may be much older.",
    ],
    purpose: [
      "2 Samuel tells how God's promise to David came about and how it was carried forward through human weakness. It presents David's house as God's chosen dynasty, and yet it hides none of David's sins. For Israel in later centuries, especially after the monarchy fell, Nathan's promise in chapter 7 became the root of the hope for a king of David's line, a hope still alive in Jewish prayer.",
      "The book also teaches by example. David's repentance when the prophet Nathan confronts him, and his grief over his rebellious son Absalom, show a king who stands under God's word, not above it.",
    ],
    genre: [
      "The book is narrative history, remarkable for its realism about power, family and grief. It falls roughly into David's rise to rule over all Israel (chapters 1–8), the troubles of his house (9–20), and a closing collection of stories, lists and poems (21–24), including a royal song of thanksgiving that also appears as Psalm 18.",
      "Its central themes are covenant and kingship, sin and its consequences, repentance, and the faithfulness of God that outlasts human failure. The narrator lets actions speak and seldom comments, which makes the story both subtle and demanding.",
    ],
    story: [
      "2 Samuel is the high point of Israel's monarchy. David brings the ark to Jerusalem with music and dancing and wants to build a house for God; through Nathan, God instead promises to build David a house, a dynasty: “thy throne shall be firm for ever” (2 Samuel 7:16; 2 Kings 7:16 in the Douay-Rheims). This covenant with David becomes, with the covenants with Abraham and at Sinai, one of the great pillars of Israel's hope. [God's promise to David](/learn/salvation-history/david-and-the-kingdom#the-promise-to-david) follows it through the rest of Scripture.",
      "Then the story darkens. David takes Bathsheba, the wife of his soldier Uriah, and arranges Uriah's death, until Nathan's parable of the poor man's lamb brings him to repentance. Violence follows within his own family, including the rape of David's daughter Tamar by her half-brother Amnon, and Absalom's rebellion. The text names these wrongs without excusing them; it does not blame the women who suffered them. These chapters are treated with care in [David, Bathsheba and Uriah](/learn/salvation-history/david-and-the-kingdom#david-and-bathsheba) and the sections that follow it.",
    ],
    catholic: [
      "The New Testament proclaims Jesus as the Son of David in whom the promise of 2 Samuel 7 is fulfilled: the angel tells Mary that God will give her son the throne of his father David (Luke 1:32–33), and the Catechism notes that many Jews, and some Gentiles who shared their hope, recognized in Jesus the promised Son of David (CCC 439). God's promise that David's heir would be to him a son (2 Samuel 7:14) is applied to Christ in Hebrews 1:5; Christians read it as finding there its fullest meaning.",
      "David is honored as a model of prayer, the king “after God's own heart” whose praise and repentance became a pattern for the people's prayer (CCC 2579). The Catechism draws on Nathan's confrontation with David in teaching about envy and about responsibility for one's acts (CCC 2538; CCC 1736). Psalm 51, which tradition links with David's repentance, is prayed every Friday morning in the Liturgy of the Hours, and Nathan's promise is read at Mass in Advent, as the Church prepares to celebrate the birth of David's Son.",
    ],
    keyPassages: [
      { ref: "2 Samuel 6", chapter: 6, why: "David brings the ark to Jerusalem with music and dancing." },
      { ref: "2 Samuel 7", chapter: 7, why: "Nathan's oracle: God's covenant promise of a lasting house for David." },
      { ref: "2 Samuel 11:1–12:25", chapter: 11, why: "David's great sin, Nathan's parable and David's repentance." },
      { ref: "2 Samuel 18", chapter: 18, why: "Absalom's death and the grief of a father who is also a king." },
    ],
    eras: [
      { era: 6, section: "king-in-jerusalem" },
      { era: 6, section: "the-promise-to-david" },
      { era: 6, section: "david-and-bathsheba" },
    ],
    topics: ["salvation-history", "who-is-jesus", "what-is-sin", "confession"],
    resources: [
      "yale-rlst145-lecture-13",
      "bibleodyssey-rollston-tel-dan",
      "bibleodyssey-moore-house-of-david",
      "bibleodyssey-lipka-bathsheba",
      "augustine-city-of-god-17",
    ],
  },
  {
    slug: "1-kings",
    glance: {
      author: "Unknown; traditionally Jeremiah; scholars see an edited history using earlier records",
      date: "Events about 970–850 BC; final form during the exile, after 561 BC",
      genre: "Royal history with stories of prophets",
    },
    short:
      "Solomon's wisdom and Temple, the split into the kingdoms of Israel and Judah, and the prophet Elijah's struggle for faithfulness to the LORD.",
    authorship: [
      "1 and 2 Kings were one book in Hebrew, later divided in the Greek and Latin Bibles, where they are the third and fourth books of the Kingdoms, or of Kings. The book names no author. A tradition in the Talmud ascribes Kings to the prophet Jeremiah (Bava Batra 15a), perhaps in part because the last chapter of 2 Kings closely matches the last chapter of Jeremiah.",
      "The book itself sends readers to other works, now lost, for more information: the book of the acts of Solomon and the chronicles of the kings of Israel and of Judah (1 Kings 11:41; 14:19, 29). Most scholars think the authors drew on such court records, on collections of stories about prophets and on Temple traditions. Many see Kings as the final part of the Deuteronomistic History, which judges each reign by the standard of Deuteronomy; some argue for a first edition in the time of King Josiah, in the late seventh century BC, completed during the exile, while others favor a single work written in exile or a longer process of growth. These are hypotheses still debated among scholars; the Church has not defined how the book was composed.",
    ],
    setting: [
      "1 Kings covers roughly 970 to 850 BC: the last days of David, the reign of Solomon, the division of the kingdom after his death in about 930 BC, and the first generations of the two kingdoms, Israel in the north and Judah in the south. Outside evidence touches this period. An Assyrian inscription names Ahab, king of Israel, among the kings who fought the Assyrians at Qarqar in 853 BC, and the Moabite Mesha Stela mentions Omri, Ahab's father, as a king of Israel.",
      "Because 2 Kings ends with the release of the exiled King Jehoiachin from prison in Babylon in about 561 BC, the completed work cannot be earlier than that. It is generally thought to have been finished during the exile.",
    ],
    purpose: [
      "Kings was completed for a people who had lost their land, their king and their Temple, and who were asking why. Its answer is that kings and people had been unfaithful to the covenant, above all by worshiping other gods, and that God had warned them through the prophets. It is a confession of national sin and a call to return to God, not a chronicle written to flatter kings.",
      "Yet it is not without hope. In Solomon's prayer at the dedication of the Temple, the king asks God to hear and forgive his people when they repent, even from a land of captivity (1 Kings 8:46–50), words that would have spoken directly to the exiles.",
    ],
    genre: [
      "1 Kings is history written to teach about God. It follows a pattern of reign summaries, giving each king's length of rule and a verdict on whether he did what was right in the eyes of the LORD, interwoven with long stories about prophets. Its first part (chapters 1–11) is the reign of Solomon; its second (12–22) tells of the divided kingdom and is dominated by Elijah.",
      "Its central themes are the Temple as the place where God sets his name, wisdom, the dangers of wealth, forced labor and idolatry, the power of the prophetic word, and the LORD's sovereignty over nature and the nations, shown in the contest with Baal on Mount Carmel.",
    ],
    story: [
      "1 Kings shows the kingdom at its height and its first great fall. Solomon asks God for an understanding heart, builds the Temple in Jerusalem and dedicates it with a great prayer. But he also lays heavy forced labor on the people and, the book says, turns in his old age to the gods of his many foreign wives; after his death the northern tribes break away. [Solomon's failures and a kingdom divided](/learn/salvation-history/david-and-the-kingdom#solomons-failures) tells this part of the story.",
      "In the northern kingdom, under King Ahab and Queen Jezebel, the prophet Elijah stands almost alone for the LORD. On Mount Carmel he challenges the people to stop wavering between the LORD and Baal; then, fleeing for his life, he meets God at Mount Horeb not in wind, earthquake or fire but in “a whistling of a gentle air” (1 Kings 19:12; 3 Kings 19:12 in the Douay-Rheims). The story also tells of the killing of the prophets of Baal after Carmel, which belongs to an age of harsh religious conflict and is not a model for believers today (CCC 122). In the episode of Naboth's vineyard, Elijah defends a poor man's inheritance against the king. See [Elijah](/learn/salvation-history/the-divided-kingdom-and-the-prophets#elijah).",
    ],
    catholic: [
      "The Catechism draws on 1 Kings in its teaching on prayer. Solomon's prayer at the dedication of the Temple rests on God's promise and covenant and asks forgiveness for the whole people (CCC 2580), and Elijah, the “father” of the prophets, teaches by his prayer on Carmel and his journey to Horeb (CCC 2582–2583). The Eastern liturgies repeat Elijah's plea for fire from heaven when they call down the Holy Spirit on the offerings, and the fire on Carmel is read as a figure of the Spirit who transforms what he touches (CCC 696; CCC 2583).",
      "Elijah appears with Moses at Jesus' Transfiguration, and Jesus recalls Elijah's care for the widow of Zarephath as a sign of God's mercy reaching beyond Israel (Luke 4:25–26). In Jewish tradition Elijah is awaited as the herald of redemption, and a cup is set for him at the Passover meal. Christians read Solomon's wisdom and Temple as pointing beyond themselves to Christ, who is greater than Solomon (Matthew 12:42) and who speaks of his own body as a temple (John 2:19–21). The Carmelite order honors Elijah as its spiritual father.",
    ],
    keyPassages: [
      { ref: "1 Kings 3:4–15", chapter: 3, why: "Solomon asks for an understanding heart rather than riches or long life." },
      { ref: "1 Kings 8:22–53", chapter: 8, why: "Solomon's prayer at the dedication of the Temple." },
      { ref: "1 Kings 18:20–40", chapter: 18, why: "Elijah's contest with the prophets of Baal on Mount Carmel." },
      { ref: "1 Kings 19:1–18", chapter: 19, why: "Elijah, worn out and afraid, meets God in the stillness at Horeb." },
    ],
    eras: [
      { era: 6, section: "solomon-becomes-king" },
      { era: 6, section: "the-temple" },
      { era: 7, section: "two-kingdoms" },
      { era: 7, section: "elijah" },
    ],
    topics: ["salvation-history", "what-is-prayer", "who-is-the-holy-spirit"],
    resources: [
      "yale-rlst145-lecture-14",
      "bibleodyssey-mckenzie-deuteronomistic-history",
      "bibleodyssey-malena-solomon",
      "bibleodyssey-pioske-first-temple",
      "bibleodyssey-nakhai-divided-monarchy",
      "st-yale-ot-15",
    ],
  },
  {
    slug: "2-kings",
    glance: {
      author: "Unknown; traditionally Jeremiah; scholars see an edited history using earlier records",
      date: "Events about 850–561 BC; final form during the exile",
      genre: "Royal history with stories of prophets",
    },
    short:
      "From Elisha to the Babylonian exile: the fall of Israel and then of Judah, with the reforms of Hezekiah and Josiah between them.",
    authorship: [
      "2 Kings is the second half of the single Hebrew book of Kings, and what is said of the authorship of 1 Kings applies here. It names no author; Jewish tradition credits Jeremiah, and 2 Kings 24:18–25:30 closely parallels Jeremiah 52. Its writers cite royal chronicles of Israel and Judah that have not survived.",
      "Most scholars read 2 Kings as the conclusion of the Deuteronomistic History. Josiah's reform in chapters 22–23, prompted by the finding of a book of the law that many identify with an early form of Deuteronomy, plays a large part in that theory: some think a first edition of the history ended in praise of Josiah and was later extended to explain the exile. Others disagree. It is a scholarly hypothesis, useful for understanding the book, but not a matter of faith.",
    ],
    setting: [
      "The book spans almost three centuries, from about 850 BC to the release of King Jehoiachin in Babylon in about 561 BC. Its turning points can be dated with fair confidence from Assyrian and Babylonian records: the fall of Samaria, capital of the northern kingdom, to Assyria in 722 BC; the campaign of the Assyrian king Sennacherib against Judah in 701 BC; Josiah's reform in about 622 BC; and the destruction of Jerusalem and its Temple by the Babylonians in 587 or 586 BC.",
      "Several events in 2 Kings are known from outside sources as well, including Assyrian accounts of Sennacherib's campaign and Babylonian records of the deportation of Jehoiachin. These sources confirm the broad outline, and sometimes tell the story from the other side.",
    ],
    purpose: [
      "Like 1 Kings, the book was completed for exiles trying to understand how both kingdoms fell. It sets the fall of Samaria and of Jerusalem in the light of the covenant: God had warned his people through his servants the prophets, and the catastrophe came because they would not listen (2 Kings 17:13–18). It is honest about national sin, including kings who sacrificed their own children, a practice the book condemns as an abomination.",
      "It ends quietly, with Jehoiachin, a king of David's line, released from prison and given a place at the Babylonian king's table. Many readers see in this a small sign that God's promise to David had not been forgotten, though the book does not say so outright.",
    ],
    genre: [
      "2 Kings continues the history of 1 Kings, with summaries of each reign and verdicts on each king, joined to a cycle of stories about the prophet Elisha (chapters 2–13). Its structure is simple: the two kingdoms until the fall of Samaria (1–17), then Judah alone until the exile (18–25).",
      "Its themes are the power of the prophetic word, God's care for the poor and for outsiders, the danger of idolatry, the possibility of reform, and judgment that comes after long patience. Some stories are hard to read: Elisha's curse on the boys who mock him (2 Kings 2:23–25) and Jehu's bloody purge of Ahab's house (chapters 9–10) belong to a violent age, and the Church does not offer them as models for conduct (Dei Verbum 15; CCC 122).",
    ],
    story: [
      "The book opens with Elijah taken up to heaven in a whirlwind and a double share of his spirit passing to Elisha, whose miracles feed the hungry, restore a dead child to life and heal Naaman, a foreign army commander, of a skin disease in the Jordan. Then the northern kingdom falls to Assyria. In Judah, Hezekiah trusts in God when Jerusalem is surrounded, and Josiah renews the covenant and purifies worship after the high priest reports, “I have found the book of the law in the house of the Lord” (2 Kings 22:8; 4 Kings 22:8 in the Douay-Rheims). See [Manasseh, Josiah and the rise of Babylon](/learn/salvation-history/the-divided-kingdom-and-the-prophets#josiahs-reform).",
      "Even so, Judah falls. Jerusalem is taken, the Temple burned and many of the people deported to Babylon. The exile becomes the great crisis of Israel's faith, and much of the Old Testament took its final shape in reflecting on it. [The fall of Jerusalem](/learn/salvation-history/exile-and-restoration#the-fall-of-jerusalem) continues the story.",
    ],
    catholic: [
      "Jesus himself recalls 2 Kings: Elisha's healing of Naaman shows God's mercy to a foreigner (Luke 4:27). Christian tradition has seen in Naaman's washing in the Jordan a figure of Baptism, and in Elisha's feeding of a hundred people with a few loaves, with some left over (2 Kings 4:42–44), a foreshadowing of Jesus' feeding of the crowds. Both stories are read at Mass, Naaman's in Lent and Elisha's loaves beside John's account of the multiplication of the loaves.",
      "The Catechism sees the exile not as the end of God's promises but as a purification of his people: it “already stands in the shadow of the Cross,” and the remnant that returns is a prefiguring of the Church (CCC 710). Elijah's being taken up gave rise to the hope that he would return before the day of the LORD (Malachi 3:23, numbered 4:5 in some Bibles), which the Gospels connect with John the Baptist (Matthew 17:10–13). Christians read these events as part of the one story that leads to Christ, while for Jews the books of Kings remain part of the Prophets, telling Israel's own history with its God.",
    ],
    keyPassages: [
      { ref: "2 Kings 2:1–15", chapter: 2, why: "Elijah is taken up, and his spirit passes to Elisha." },
      { ref: "2 Kings 5:1–19", chapter: 5, why: "Naaman, a foreign commander, is healed in the Jordan and comes to know the God of Israel." },
      { ref: "2 Kings 22:1–23:3", chapter: 22, why: "Josiah hears the book of the law and leads the people in renewing the covenant." },
      { ref: "2 Kings 25", chapter: 25, why: "The fall of Jerusalem, and the quiet ending in Babylon." },
    ],
    eras: [
      { era: 7, section: "elisha" },
      { era: 7, section: "the-fall-of-samaria" },
      { era: 7, section: "josiahs-reform" },
      { era: 8, section: "the-fall-of-jerusalem" },
    ],
    topics: ["salvation-history", "baptism", "what-is-the-eucharist"],
    resources: [
      "yale-rlst145-lecture-14",
      "st-yale-ot-15",
      "bibleodyssey-gass-mesha-stela",
      "bibleodyssey-price-hezekiah",
      "bibleodyssey-pearce-babylonian-accounts",
      "bibleodyssey-becking-exile",
    ],
  },
  {
    slug: "1-chronicles",
    glance: {
      author: "Unknown, called the Chronicler; Jewish tradition credits Ezra",
      date: "Probably about 400–250 BC (debated)",
      genre: "History retold, with genealogies, lists and prayers",
    },
    short:
      "Israel's story retold after the exile, from Adam's genealogy to the reign of David, centered on the ark, worship and the coming Temple.",
    authorship: [
      "The author is unknown and is called by scholars simply the Chronicler. A tradition in the Talmud says that Ezra wrote the genealogies of Chronicles (Bava Batra 15a). For a long time many scholars thought that Chronicles, Ezra and Nehemiah were one work by one author, since 2 Chronicles ends with the same decree of Cyrus with which Ezra begins. Many now think they are separate works with different outlooks, while others still see close links; the question remains open.",
      "The Chronicler clearly used earlier books of Scripture, above all Samuel and Kings, often copying them word for word, and also names other sources, such as the records of prophets and seers. 1 and 2 Chronicles were one book in Hebrew. The Greek title, Paralipomenon, meaning “things left out,” reflects an early view that it supplements Samuel and Kings; it is better understood as a fresh retelling of the whole story.",
    ],
    setting: [
      "Chronicles was written after the return from exile, in the Persian period or the early Greek period. Most scholars date it somewhere between about 400 and 250 BC; the list of David's descendants in 1 Chronicles 3 runs several generations beyond the exile, which points to a time well after 538 BC. The exact date is debated.",
      "Its first readers were the small community of Judah, a province of the Persian empire, gathered around the rebuilt Temple in Jerusalem but without a king of their own.",
    ],
    purpose: [
      "The Chronicler retells Israel's past to give this community a sense of who they are and a reason to hope. The genealogies link them to Adam, to the twelve tribes and to David; the account of David shows that the worship of the Temple, with its priests, Levites and singers, was established by God's chosen king. The message is that the people gathered for worship in Jerusalem are the true continuation of “all Israel.”",
      "The Chronicler also stresses that God answers those who seek him: those who seek the LORD find him, and those who forsake him are forsaken. It is a book of encouragement for a people learning to live by worship, the law and hope.",
    ],
    genre: [
      "1 Chronicles opens with nine chapters of genealogies, from Adam to the families of the returned exiles, and then tells the reign of David (chapters 10–29). It leaves out much of what Samuel tells, including David's sin with Bathsheba and the rebellions in his family, and adds a great deal about David's preparations for the Temple: the ark's journey, the ordering of the Levites and singers, and the gathering of materials.",
      "It is best read as a theological retelling of history rather than a new record of events. Like other ancient historians, the Chronicler selects, omits and shapes material in order to teach, and comparing his account with Samuel and Kings shows what he wished to stress. His central themes are David and his dynasty, the Temple and its worship, the unity of all Israel, and seeking the LORD.",
    ],
    story: [
      "In the Hebrew Bible, Chronicles usually comes last, closing the Writings with the decree of Cyrus that invites the exiles to go up to Jerusalem. In Christian Bibles it follows Kings among the historical books. Either way, it gathers the whole story from creation to the return and reads it through David and the Temple.",
      "The heart of 1 Chronicles is the bringing of the ark to Jerusalem with music and song, and the thanksgiving that David's singers offer there, woven from parts of several psalms: “Give ye glory to the Lord, for he is good: for his mercy endureth for ever” (1 Chronicles 16:34, Douay-Rheims). David is not permitted to build the Temple himself, but he prepares everything for Solomon, and the book ends with his prayer of praise before the whole assembly (1 Chronicles 29:10–19). See [The ark comes to Jerusalem](/learn/salvation-history/david-and-the-kingdom#the-ark-comes-to-jerusalem).",
    ],
    catholic: [
      "The Chronicler's love of worship speaks directly to the Church's life. The Catechism describes the Temple as the place where God's people were taught to pray, through pilgrimages, feasts and sacrifices (CCC 2581), and notes that the Church's liturgy has kept elements of Israel's worship as its own, including the reading of the Old Testament and the praying of the Psalms (CCC 1093). The Church's liturgy also sees in the priesthood of Aaron and the service of the Levites a prefiguring of the ordained ministry of the New Covenant (CCC 1541).",
      "David's prayer in 1 Chronicles 29:10–13 is sung as a canticle at Morning Prayer in the Liturgy of the Hours, and its praise of the greatness, power and glory that belong to God is echoed in the acclamation after the Lord's Prayer at Mass. God's promise to David is repeated in 1 Chronicles 17, and Christians read it, as in 2 Samuel, as fulfilled in Jesus, the Son of David.",
    ],
    keyPassages: [
      { ref: "1 Chronicles 16", chapter: 16, why: "The ark arrives in Jerusalem, and David's singers give thanks." },
      { ref: "1 Chronicles 17", chapter: 17, why: "The Chronicler's account of God's promise to David." },
      { ref: "1 Chronicles 29:10–19", chapter: 29, why: "David's prayer of praise, still sung as a canticle in the Church." },
    ],
    eras: [
      { era: 6, section: "the-ark-comes-to-jerusalem" },
      { era: 6, section: "the-promise-to-david" },
    ],
    topics: ["salvation-history", "what-is-prayer", "bishops-priests-deacons"],
    resources: ["yale-rlst145-lecture-22", "sefaria-bava-batra-14b"],
  },
  {
    slug: "2-chronicles",
    glance: {
      author: "Unknown, called the Chronicler; the same author as 1 Chronicles",
      date: "Probably about 400–250 BC (debated)",
      genre: "History of Judah's kings retold, centered on the Temple",
    },
    short:
      "Solomon's Temple and the kings of Judah, retold to show that God hears those who humble themselves and seek him, ending with Cyrus's call to return.",
    authorship: [
      "2 Chronicles is the second half of one Hebrew book, by the same unknown author, the Chronicler, as 1 Chronicles. It draws heavily on 1 and 2 Kings, often word for word, but also contains material found nowhere else, and it refers to writings of prophets such as Nathan, Ahijah and Iddo (2 Chronicles 9:29) that have not survived. Whether those sources were separate works is debated.",
      "Older scholarship often credited the Chronicler with Ezra and Nehemiah as well; many scholars now treat them as separate works (see 1 Chronicles). How far the material found only in Chronicles rests on older sources is also debated, and readers do well to notice where Chronicles and Kings tell the same events differently.",
    ],
    setting: [
      "The book tells the story from Solomon's accession, about 970 BC, to the destruction of Jerusalem in 587 or 586 BC, and closes with the edict of the Persian king Cyrus in 538 BC allowing the exiles to return. It was written in the Persian or early Greek period, probably between about 400 and 250 BC (debated), for the community of Judah gathered around the rebuilt Temple.",
    ],
    purpose: [
      "The Chronicler wants readers to see the Temple as the center of Israel's life and to learn from the kings of Judah how to be faithful. The northern kingdom appears mainly where it touches Judah, and the focus stays on David's line and on Jerusalem. Good kings such as Hezekiah and Josiah are remembered above all for restoring worship and celebrating the Passover.",
      "The book also teaches that each generation stands before God in its own right. Kings who seek God are helped; those who abandon him suffer, often within their own lifetimes. Even Manasseh, the worst of Judah's kings in 2 Kings, is shown humbling himself in captivity and being restored (2 Chronicles 33:10–13). God's answer to Solomon at the Temple's dedication sums up the message: if his people humble themselves, pray, seek his face and turn from their evil ways, he will hear, forgive and heal their land (2 Chronicles 7:14).",
    ],
    genre: [
      "Like 1 Chronicles, this is a theological retelling of history. Chapters 1–9 tell of Solomon, chiefly his building and dedication of the Temple; chapters 10–36 follow the kings of Judah to the exile and the decree of return. Prayers, speeches by prophets and Levites, and descriptions of great feasts carry much of the meaning.",
      "Its themes are the Temple and true worship, seeking the LORD, repentance and restoration, God's word through the prophets, and the hope that all Israel will be gathered again. The Chronicler's picture of reward and punishment within a lifetime is one strand of the biblical witness, which other books, such as Job, also question; in Scripture as a whole, suffering is not always punishment.",
    ],
    story: [
      "2 Chronicles carries the story of David's dynasty to its fall and opens a door to the future. When Solomon finishes his prayer at the dedication, fire comes down from heaven and the glory of the LORD fills the Temple (2 Chronicles 7:1–3). Later, Hezekiah invites even the people of the fallen northern kingdom to Jerusalem to keep the Passover, and Josiah keeps a great Passover after his reform. See [The Temple](/learn/salvation-history/david-and-the-kingdom#the-temple).",
      "The book ends not with the exile but with Cyrus's decree that the Temple be rebuilt and that God's people may go up to Jerusalem (2 Chronicles 36:22–23). In most Jewish Bibles these are the last words of the whole Scripture, so that the Hebrew Bible closes with an invitation to return. The story continues in [Cyrus and the return](/learn/salvation-history/exile-and-restoration#cyrus-and-the-return).",
    ],
    catholic: [
      "Solomon's prayer and God's answer stand behind the Church's understanding of the Temple as the house of prayer where God's people learned to pray (CCC 2580–2581). Christians read the glory of God filling the Temple in the light of the Word made flesh, who dwelt among us (John 1:14), and of the Church as a spiritual house built of living stones (1 Peter 2:5). The call to humble oneself and seek God's face (2 Chronicles 7:14) is often used in prayer for repentance and renewal.",
      "The closing chapter, with the fall of Jerusalem and Cyrus's decree, is read at Mass on the Fourth Sunday of Lent in Year B, beside the Gospel's words that God so loved the world that he gave his only Son (John 3:16). The Catechism describes the exile as a purification of God's people and the remnant that returns as a prefiguring of the Church (CCC 710).",
    ],
    keyPassages: [
      { ref: "2 Chronicles 6:12–7:3", chapter: 6, why: "Solomon's prayer of dedication, and the glory filling the Temple." },
      { ref: "2 Chronicles 30", chapter: 30, why: "Hezekiah's Passover, open even to the people of the north." },
      { ref: "2 Chronicles 33:1–20", chapter: 33, why: "Manasseh humbles himself in captivity and is restored." },
      { ref: "2 Chronicles 36:14–23", chapter: 36, why: "The fall of Jerusalem and Cyrus's call to rebuild." },
    ],
    eras: [
      { era: 6, section: "solomons-prayer" },
      { era: 7, section: "two-kingdoms" },
      { era: 8, section: "the-fall-of-jerusalem" },
      { era: 8, section: "cyrus-and-the-return" },
    ],
    topics: ["salvation-history", "what-is-prayer", "lent"],
    resources: ["yale-rlst145-lecture-22", "bibleodyssey-malena-solomon", "bibleodyssey-eskenazi-temple"],
  },
  {
    slug: "ezra",
    glance: {
      author: "Unknown editor using Ezra's own memoir; Jewish tradition credits Ezra",
      date: "Events 538 to about 458 BC (or later); written about 400–300 BC (debated)",
      genre: "Historical narrative with memoir and Aramaic documents",
    },
    short:
      "The return from Babylon, the rebuilding of the Temple, and Ezra the priest and scribe bringing God's law to the community in Jerusalem.",
    authorship: [
      "Ezra and Nehemiah were counted as one book in the Hebrew tradition and were later divided; older Catholic Bibles call them 1 and 2 Esdras. Jewish tradition holds that Ezra wrote his book (Talmud, Bava Batra 15a). The book does contain a first-person account by Ezra (Ezra 7:27–9:15), often called the Ezra memoir, set within a story told in the third person.",
      "Most scholars think an unknown editor assembled the book from several sources: lists of returning exiles, the Ezra memoir, and official letters and decrees, several of them given in Aramaic, the common language of the Persian empire (Ezra 4:8–6:18; 7:12–26). Whether those documents were copied from archives or retold in the book's own words is debated, as is whether the author of Chronicles had a hand in the book.",
    ],
    setting: [
      "The first half of the book (chapters 1–6) covers about 538 to 515 BC: Cyrus of Persia allows the exiles to return, the altar is rebuilt, the foundations of the Temple are laid amid joy and weeping, and after long delays and local opposition the Temple is completed. The second half (chapters 7–10) tells of Ezra's arrival in Jerusalem in the seventh year of King Artaxerxes.",
      "When that was is debated, because there were several Persian kings named Artaxerxes. If Ezra came under Artaxerxes I, the date is 458 BC, before Nehemiah; some scholars place him under Artaxerxes II, in 398 BC, after Nehemiah; others propose different solutions. The books as they stand bring Ezra and Nehemiah together in Jerusalem (Nehemiah 8:9; 12:26, 36). Ezra–Nehemiah was probably completed in the fourth century BC, though some scholars date it later.",
    ],
    purpose: [
      "The book was written for the community of returned exiles in Judah, a small province of the Persian empire, to show that their life was a true continuation of Israel. God is presented as working through foreign kings, stirring the heart of Cyrus, to keep his word through the prophets. The community is rebuilt around two things: the Temple and the law of Moses.",
      "The book also wrestles with questions of identity. Ezra, grieved that many men, including priests and Levites, had married women of the surrounding peoples, leads them to separate from their foreign wives and their children (Ezra 9–10). This is one of the hardest passages in the Old Testament. It reflects fear for the faith of a tiny community; it teaches nothing about race, and other books of Scripture, such as Ruth and Isaiah 56, welcome foreigners who join God's people. The Church does not read it as a warrant to abandon or exclude anyone. It is treated with care in [Ezra and Nehemiah](/learn/salvation-history/exile-and-restoration#ezra-and-nehemiah).",
    ],
    genre: [
      "Ezra is historical narrative woven from lists, letters, decrees, prayers and memoir. It has two main parts: the return and the rebuilding of the Temple (chapters 1–6), and Ezra's mission and the marriage crisis (7–10). Ezra's prayer of confession in chapter 9, in which he takes the people's sins upon himself as their own, is one of the great penitential prayers of the Bible.",
      "Its themes are God's faithfulness to his promises, the Temple and its worship, the law as the rule of the community's life, the scribe who studies, keeps and teaches the law, and repentance. It also shows, honestly, a people unsure of what faithfulness required of them in a new situation.",
    ],
    story: [
      "Ezra stands at the beginning of the Second Temple period, which lasted until the Romans destroyed the Temple in AD 70. The return and the rebuilding fulfill the prophets' promises, though modestly: when the foundations are laid, the younger people shout for joy while the old, who remembered the first Temple, weep aloud (Ezra 3:10–13). The ark is gone and there is no king, but the people again worship in Jerusalem. See [Cyrus and the return](/learn/salvation-history/exile-and-restoration#cyrus-and-the-return) and [Rebuilding the Temple](/learn/salvation-history/exile-and-restoration#the-second-temple).",
      "Ezra himself, priest and scribe, set his heart on studying the law of the LORD, keeping it and teaching it in Israel (Ezra 7:10). Jewish tradition honors him so highly that the Talmud says the Torah could have been given through him, had Moses not come first (Sanhedrin 21b). In this period the reading and study of Scripture became central to Jewish life, as it remains today.",
    ],
    catholic: [
      "The Catechism sees in the return from exile a sign of God's faithfulness: the small remnant of the poor that comes back is one of the clearest prefigurations of the Church (CCC 710).",
      "Ezra's devotion to God's word makes him a model for all who read and teach Scripture, and his confession in chapter 9, in which he speaks for the whole people, is a pattern of intercession and repentance. Passages from Ezra are read at weekday Mass in Ordinary Time. Christians read these books with gratitude to the Jewish people, who received and kept these Scriptures and still read them, for the Old Covenant has never been revoked (CCC 121).",
    ],
    keyPassages: [
      { ref: "Ezra 1:1–4", chapter: 1, why: "Cyrus's decree allowing the exiles to return and rebuild the Temple." },
      { ref: "Ezra 3:8–13", chapter: 3, why: "Joy and weeping together as the foundations of the Temple are laid." },
      { ref: "Ezra 7:1–10", chapter: 7, why: "Ezra the priest and scribe, devoted to studying, living and teaching the law." },
      { ref: "Ezra 9:5–15", chapter: 9, why: "Ezra's prayer of confession on behalf of the people." },
    ],
    eras: [
      { era: 8, section: "cyrus-and-the-return" },
      { era: 8, section: "the-second-temple" },
      { era: 8, section: "ezra-and-nehemiah" },
    ],
    topics: ["salvation-history", "what-is-the-bible"],
    resources: [
      "yale-rlst145-lecture-22",
      "bibleodyssey-silverman-persian-period",
      "bibleodyssey-southwood-intermarriage",
      "bibleodyssey-fried-cyrus",
      "bibleodyssey-eskenazi-temple",
      "sefaria-bava-kamma-82a",
    ],
  },
  {
    slug: "nehemiah",
    glance: {
      author: "Unknown editor using Nehemiah's own memoir",
      date: "Events about 445–430 BC; written about 400–300 BC (debated)",
      genre: "Memoir and history, with lists and prayers",
    },
    short:
      "A Jewish official at the Persian court rebuilds Jerusalem's walls, and the people gather to hear the law read and renew the covenant.",
    authorship: [
      "Nehemiah was originally the second half of the single book of Ezra–Nehemiah. Much of it is told in the first person by Nehemiah himself, in a memoir in which he often turns to God with short prayers, asking to be remembered for good (Nehemiah 5:19; 13:31).",
      "Most scholars agree that the Nehemiah memoir, found in much of chapters 1–7 and parts of 12–13, is an old and valuable source, perhaps written by Nehemiah as an account of his time as governor. An editor joined it with lists of names, the account of Ezra's public reading of the law (chapters 8–10) and other material. How and when the parts were brought together is debated.",
    ],
    setting: [
      "Nehemiah, a Jew serving as cupbearer to the Persian king Artaxerxes at Susa, comes to Jerusalem in the king's twentieth year. Most scholars identify the king as Artaxerxes I, which gives 445 BC; Nehemiah later returns to the court, in about 433 BC, and comes back for a second term (Nehemiah 13:6–7). These dates are among the firmer ones of the period. Papyri from the Jewish community at Elephantine in Egypt, from the late fifth century BC, mention a governor of Samaria named Sanballat, the name of Nehemiah's chief opponent.",
      "The order of Ezra and Nehemiah is debated (see Ezra): the books present them as working together, but some scholars think Ezra came after Nehemiah. The finished book was probably completed in the fourth century BC, though some date it later.",
    ],
    purpose: [
      "The book shows how God's people, small and surrounded by hostile neighbors, were restored as a community under God's law. The walls give Jerusalem safety and identity, but the real climax is the people's commitment to the covenant. Nehemiah is also a model of a faithful believer in public office: he prays before he acts, refuses to burden the people with the costs of his household, and confronts injustice.",
      "Chapter 5 tells how the poor were losing their fields, and even their children, to debt, and how Nehemiah made the nobles cancel the debts and give back what they had taken. Like Ezra, the book ends with measures against marriages with foreign women (Nehemiah 13:23–27), a hard passage that must be read in its setting and in the light of the rest of Scripture, as the note in [Ezra and Nehemiah](/learn/salvation-history/exile-and-restoration#ezra-and-nehemiah) explains.",
    ],
    genre: [
      "Nehemiah combines memoir, historical narrative, lists of names and a great prayer of confession. It falls into three parts: the rebuilding of the walls (chapters 1–7), the reading of the law and the renewal of the covenant (8–10), and the resettling of Jerusalem, the dedication of the walls and Nehemiah's later reforms (11–13).",
      "Its themes are prayer joined to action, perseverance under opposition, justice for the poor, the Sabbath, and God's word read and understood by the whole people. The long prayer of chapter 9 retells Israel's history, from creation to the return, as a story of God's faithfulness and the people's failures.",
    ],
    story: [
      "Nehemiah brings the story of the return from exile to its close. In the face of mockery and threats, Nehemiah tells his opponents, “The God of heaven he helpeth us” (Nehemiah 2:20, Douay-Rheims), and the people finish the walls in fifty-two days (Nehemiah 6:15).",
      "The high point comes in chapter 8. The people, men and women and all old enough to understand, gather in the square before the Water Gate. Ezra reads the law from a wooden platform from early morning until midday, and the Levites help the people understand it. The people weep, but they are told that the day is holy and that the joy of the LORD is their strength; they then keep the feast of Booths, confess their sins and pledge themselves to the covenant.",
    ],
    catholic: [
      "Nehemiah 8 is often seen as a picture of the Liturgy of the Word: the people gather, Scripture is read aloud from a raised place, its meaning is explained, and the assembly answers “Amen.” It is read at Mass on the Third Sunday in Ordinary Time in Year C, together with Jesus reading from Isaiah in the synagogue at Nazareth (Luke 4:14–21). See [The First Reading](/topic/mass-first-reading). The Second Vatican Council asked that easy access to Sacred Scripture be provided for all the Christian faithful (Dei Verbum 22).",
      "Nehemiah's defense of the poor in chapter 5 anticipates themes of [Catholic social teaching](/topic/what-is-catholic-social-teaching): economic life must serve people, and debt must not be used to strip families of their land and their freedom. His short, trusting prayers in the middle of his work are a model of praying always, and his story reminds the Church that rebuilding a community takes both prayer and practical labor.",
    ],
    keyPassages: [
      { ref: "Nehemiah 1:1–2:8", chapter: 1, why: "Nehemiah hears of Jerusalem's ruin, prays, and asks the king's leave to rebuild." },
      { ref: "Nehemiah 5:1–13", chapter: 5, why: "Nehemiah defends the poor against those who seized their land for debt." },
      { ref: "Nehemiah 8:1–12", chapter: 8, why: "Ezra reads the law to the gathered people, and they rejoice." },
      { ref: "Nehemiah 9:6–37", chapter: 9, why: "The people's prayer of confession, retelling their history." },
    ],
    eras: [
      { era: 8, section: "ezra-and-nehemiah" },
      { era: 9, section: "under-persian-rule" },
    ],
    topics: ["salvation-history", "mass-first-reading", "what-is-catholic-social-teaching"],
    resources: [
      "yale-rlst145-lecture-22",
      "bibleodyssey-silverman-persian-period",
      "bibleodyssey-southwood-intermarriage",
      "sefaria-bava-kamma-82a",
    ],
  },
  {
    slug: "tobit",
    glance: {
      author: "Unknown Jewish author; partly narrated by Tobit himself as a storytelling device",
      date: "Probably about 225–175 BC (debated); set in the 8th–7th centuries BC",
      genre: "Edifying narrative, with prayers and wisdom teaching",
    },
    short:
      "A devout exile in Nineveh, a grieving young woman in Media, and the angel Raphael: a story of prayer, almsgiving, marriage and God's hidden care.",
    authorship: [
      "Tobit is one of the deuterocanonical books: it belongs to the Catholic and Orthodox Old Testament but not to the Jewish Bible, and most Protestants place it among the Apocrypha. See [why Catholic Bibles have more books](/topic/catholic-bible-books).",
      "The author is unknown. The opening chapters are told in the first person by Tobit, an Israelite of the tribe of Naphtali, but this is the story's way of speaking, and no one knows who actually wrote the book. It was composed in a Semitic language, Aramaic or Hebrew; fragments of four Aramaic copies and one Hebrew copy were found among the Dead Sea Scrolls. The complete text survives in Greek, in a shorter and a longer form.",
    ],
    setting: [
      "The story is set among the Israelites deported from the northern kingdom to Assyria, in Nineveh and in Media, in the late eighth and seventh centuries BC. It was written much later. Most scholars date it to the third or early second century BC, before the persecution under Antiochus IV, of which it shows no sign. Whether it was written in the land of Israel or among Jews living abroad is uncertain.",
      "The book's history and geography do not always match what is known of the period from other sources; for example, it makes Sennacherib the son of Shalmaneser, whereas Assyrian records show he was the son of Sargon II. Details like these are one reason many readers see the book as a story told for teaching rather than a chronicle.",
    ],
    purpose: [
      "Tobit was written for Jews living as a minority among other nations, far from Jerusalem, to encourage them to stay faithful to God's law. It shows a family that keeps the food laws, gives alms, buries the dead at its own risk, prays in distress and marries within the community. It assures readers that God sees and cares for the faithful, even when they suffer and cannot see why.",
      "It also teaches through Tobit's counsel to his son in chapter 4: honor your mother, give alms according to what you have, and do not do to anyone what you yourself hate (Tobit 4:15), an early form of the Golden Rule. Tobit's blindness is not presented as a punishment; the book insists that the righteous can suffer, and that God's healing comes in his own time.",
    ],
    genre: [
      "The Church receives Tobit as inspired Scripture but has not defined what kind of story it is. Catholic teaching asks readers to look for what the sacred author intended by attending to the literary forms of his time, for truth is expressed differently in history, prophecy, poetry and other kinds of writing (CCC 110; Dei Verbum 12). Many Catholic scholars and Catholic study Bibles read it as an edifying narrative, a religious story told to instruct and encourage, rather than as straightforward history. Older Catholic writers often read it as history, and some still do. The Church does not require readers to take it as straightforward history, nor has it declared it unhistorical; what it teaches is that the book teaches without error the truth God wished to make known for our salvation (CCC 107).",
      "The story has a careful, balanced shape: two sufferers, Tobit in Nineveh and Sarah in Media, pray on the same day, and God sends Raphael to heal both. It includes prayers, a wisdom discourse and a hymn of praise (chapter 13). Its themes are prayer, almsgiving, faithful marriage, care for the dead, and God's providence working quietly through ordinary events and through his angels.",
    ],
    story: [
      "Tobit shows how faith was lived in the dispersion, when many Jews lived far from the land. Tobit, blind and poor, prays to die; on the same day Sarah, whose seven bridegrooms have died on their wedding nights at the hands of the demon Asmodeus, prays the same prayer. God hears both. Raphael, disguised as a kinsman, guides Tobit's son Tobias on his journey, frees Sarah, and brings the remedy for Tobit's eyes. Only at the end does he reveal that he is one of the angels who stand before the Lord (Tobit 12:15).",
      "The book closes by looking forward to the rebuilding of Jerusalem and to the nations turning to worship the God of Israel (Tobit 13–14), joining the story of one family to the hope of all Israel. See [Voices after the exile](/learn/salvation-history/exile-and-restoration#voices-after-the-exile).",
    ],
    catholic: [
      "The prayer of Tobias and Sarah on their wedding night, in which they bless God and ask to grow old together (Tobit 8:4–8), is among the readings the Church offers for the celebration of Marriage, and the Catechism names Tobit, with Ruth, as a moving witness to the fidelity and tenderness of spouses (CCC 1611). Raphael, whose name means “God heals,” is honored with Michael and Gabriel on September 29, and the book has long nourished Christian devotion to the angels, whose watchful care, the Church teaches, surrounds human life (CCC 336).",
      "Raphael's teaching that prayer is good when joined with fasting, almsgiving and righteousness (Tobit 12:8–9) is echoed in the Church's teaching on prayer, fasting and almsgiving as the three classic forms of penance (CCC 1434), and Tobit's care for the dead stands behind the corporal work of mercy of burying the dead (CCC 2300; CCC 2447). St. Ambrose wrote a treatise on Tobit, and the book is read at weekday Mass in Ordinary Time.",
    ],
    keyPassages: [
      { ref: "Tobit 3", chapter: 3, why: "Tobit and Sarah, far apart, pray on the same day, and both are heard." },
      { ref: "Tobit 4", chapter: 4, why: "Tobit's counsel to his son on almsgiving, honoring parents and the Golden Rule." },
      { ref: "Tobit 8:4–8", chapter: 8, why: "The wedding-night prayer of Tobias and Sarah." },
      { ref: "Tobit 12", chapter: 12, why: "Raphael reveals who he is and teaches the family to give thanks." },
    ],
    eras: [
      { era: 8, section: "voices-after-the-exile" },
      { era: 9, section: "books-of-this-age" },
    ],
    topics: ["catholic-bible-books", "angels", "marriage-sacrament", "inerrancy"],
    resources: ["nabre-intro-tobit", "video-akin-deuterocanon-canonized", "jerome-vulgate-prefaces"],
  },
  {
    slug: "judith",
    glance: {
      author: "Unknown Jewish author, probably of the land of Israel",
      date: "Probably about 150–100 BC (debated); set in an idealized past",
      genre: "Edifying narrative of deliverance",
    },
    short:
      "A devout widow of the town of Bethulia, armed with prayer and courage, saves her people from the army of Holofernes.",
    authorship: [
      "Judith is one of the deuterocanonical books: it belongs to the Catholic and Orthodox Old Testament but not to the Jewish Bible, and most Protestants place it among the Apocrypha. See [why Catholic Bibles have more books](/topic/catholic-bible-books).",
      "The author is unknown, probably a Jew of the land of Israel. The book was most likely written in Hebrew, but it survives in Greek, which is the basis of modern translations. St. Jerome made his Latin version from an Aramaic text, and it is shorter in places. No copy of Judith has been found among the Dead Sea Scrolls.",
    ],
    setting: [
      "The story is set in an idealized past. Its first verse calls Nebuchadnezzar king of the Assyrians, ruling in Nineveh, although he was king of Babylon and Nineveh had fallen before his reign, and the story speaks of the return from exile as already past (Judith 4:3; 5:19). Bethulia, Judith's town, is not known from any other source. The book draws together names and events from different centuries.",
      "Most scholars date it to the second or early first century BC, in the time of the Hasmonean rulers who followed the Maccabees; its picture of a small Jewish town resisting a great empire that demands worship of its king fits the memory of the Maccabean struggle. The date is debated.",
    ],
    purpose: [
      "Judith was written to strengthen trust in God as the protector of his people when they are weak and threatened. It contrasts the elders of Bethulia, who give God five days to rescue them before they surrender, with Judith, who rebukes them for putting God to the test and trusts him to act as he wills (Judith 8). The rescue comes through a widow, one of the least powerful members of her society, so that God's strength is shown in weakness.",
      "The story also models fidelity to the law: Judith prays, fasts and keeps the food laws even in the enemy camp.",
    ],
    genre: [
      "Judith is a carefully composed narrative in two halves: the advance of Holofernes' army against the nations and against Israel (chapters 1–7), and Judith's action and the victory (8–16), ending with her hymn of praise. Irony runs through it: the mighty general is overcome by the hand of a woman.",
      "As with Tobit, the Church receives Judith as inspired Scripture without defining its genre, and Catholic interpretation pays attention to the kind of writing a book is (CCC 110). Many Catholic scholars and study Bibles treat it as a story set in history, using names from different periods, told to exalt God as the deliverer of his people; others, especially in earlier centuries, have read it as history. The Church does not require readers to take it as straightforward history, and either way receives its teaching as the inspired word of God.",
    ],
    story: [
      "Judith belongs among the stories of faithful Jews facing foreign powers, beside Esther, Daniel and the books of Maccabees. When Holofernes' army besieges Bethulia and cuts off its water, Judith goes out with her maid into the enemy camp, wins the general's confidence, and, when he lies drunk, kills him with his own sword. The army flees, and Judith leads the people in a song of thanksgiving (Judith 16). See [Books of this age](/learn/salvation-history/the-second-temple-world#books-of-this-age).",
      "The book does not hide that Judith deceives and kills. It tells of a people's rescue from an invading army that threatened destruction, in the manner of earlier heroines such as Jael (Judges 4–5). Christian readers have praised her faith, prayer and courage rather than treating her methods as a pattern to imitate, and the Church reads such stories in the light of the whole of Scripture and of Christ (CCC 122).",
    ],
    catholic: [
      "The Catechism names Judith among the holy women who kept alive Israel's hope of salvation and whose mission prepared for Mary's (CCC 64; CCC 489). The blessing given to Judith as blessed above all women (Judith 13:18) is echoed in Elizabeth's greeting to Mary (Luke 1:42), and the people's praise of Judith as the glory of Jerusalem and the pride of Israel (Judith 15:9) is applied to Mary in the Church's liturgy.",
      "Christian writers from early times held up Judith as an example of prayer, fasting, chastity in widowhood and courage. St. Jerome reported that the Council of Nicaea counted the book among the Scriptures, though no surviving text of the council says so. Words from Judith 13 are used in some Masses of the Blessed Virgin Mary, and her hymn of thanksgiving (Judith 16) is sung as a canticle at Morning Prayer in the Liturgy of the Hours.",
    ],
    keyPassages: [
      { ref: "Judith 8", chapter: 8, why: "Judith rebukes the elders for testing God and resolves to act." },
      { ref: "Judith 9", chapter: 9, why: "Judith's prayer to the God of the lowly and helper of the oppressed." },
      { ref: "Judith 13", chapter: 13, why: "The deliverance of Bethulia and the blessing of Judith." },
      { ref: "Judith 16", chapter: 16, why: "Judith's hymn of thanksgiving." },
    ],
    eras: [{ era: 9, section: "books-of-this-age" }],
    topics: ["catholic-bible-books", "who-is-mary", "inerrancy"],
    resources: ["nabre-intro-judith", "jerome-vulgate-prefaces", "video-akin-deuterocanon-canonized"],
  },
  {
    slug: "esther",
    glance: {
      author: "Unknown; Jewish tradition credits the Men of the Great Assembly",
      date: "Hebrew about 400–200 BC (debated); Greek additions probably 2nd–1st century BC",
      genre: "Court story of deliverance, in Hebrew and Greek forms",
    },
    short:
      "A Jewish queen of Persia risks her life to save her people from destruction, in the story behind the feast of Purim.",
    authorship: [
      "Esther comes to us in two forms. The Hebrew book, part of the Jewish Bible, tells the story without once naming God. The Greek version, found in the Septuagint, includes six additional passages: Mordecai's dream and its interpretation, the texts of two royal decrees, the prayers of Mordecai and Esther, and a longer account of Esther's approach to the king. These Greek additions are deuterocanonical. Catholic and Orthodox Bibles include them as Scripture, while most Protestant Bibles follow the Hebrew and place the additions among the Apocrypha. The Church receives the sacred books “whole and entire, with all their parts” (CCC 105), and since the Council of Trent this has been understood to include the Greek portions of Esther. See [why Catholic Bibles have more books](/topic/catholic-bible-books).",
      "The authors of both forms are unknown. The book says that Mordecai recorded these events and sent letters establishing the feast (Esther 9:20), and the Talmud ascribes the writing of the book to the Men of the Great Assembly, the council of sages that Jewish tradition places in the early Second Temple period (Bava Batra 15a). The Greek form ends with a note saying it was translated in Jerusalem and brought to Egypt. Older Catholic Bibles that follow St. Jerome gather the Greek additions at the end, as chapters 10:4–16:24; modern Catholic Bibles place them in the story where they belong, marked with the letters A to F.",
    ],
    setting: [
      "The story is set at the Persian court in Susa under King Ahasuerus, usually identified with Xerxes I, who reigned from 486 to 465 BC. When the Hebrew book was written is debated; most scholars place it in the late Persian or early Greek period, roughly the fourth or third century BC. Esther is the only book of the Jewish Bible not found among the Dead Sea Scrolls; the reason is uncertain.",
      "The Greek additions were made later, probably in the second or first century BC; the exact date is uncertain.",
    ],
    purpose: [
      "The Hebrew book explains the origin of Purim, the joyful feast on which Jews still read the scroll of Esther every year, recalling their rescue from a plot to destroy them. It encourages Jews living as a minority among the nations: even where God seems hidden and power belongs to others, their survival is not left to chance. Mordecai's words to Esther express the book's quiet sense of providence: “who knoweth whether thou art not therefore come to the kingdom, that thou mightest be ready in such a time as this?” (Esther 4:14, Douay-Rheims).",
      "The Greek additions make that providence explicit. They name God often, show Mordecai and Esther praying in great distress, and present the rescue as God's answer to prayer. In her prayer Esther also insists that she has not shared in the pagan court's table or taken pride in its honors, so that the story speaks more directly of faithfulness to the covenant.",
    ],
    genre: [
      "Esther is a court story full of reversals, banquets and irony: the man who builds a gallows for Mordecai is hanged on it himself, and the day set for the Jews' destruction becomes a day of deliverance. The Hebrew book has ten chapters, and the Greek additions are woven through them. The Church has not defined the book's literary genre; many scholars read it as a story set at the Persian court and told to teach, while others defend more of its history. Its themes are providence, courage, solidarity with one's people, and the reversal of the fortunes of the proud and the lowly.",
      "One part is hard to read. In chapter 9 the Jews, permitted by a royal decree to defend themselves, kill many of those who attack them, and the numbers given are large. The passage belongs to a story of a threatened people's survival; it is not a pattern for revenge and must never be used to stir hostility between peoples. The Church reads such passages in the light of the whole of Scripture and of Christ (CCC 122).",
    ],
    story: [
      "Esther tells of Jews living under Persian rule after the exile, many of whom never returned to Judah. Esther, an orphan raised by her cousin Mordecai, becomes queen without revealing that she is Jewish. When the royal official Haman, enraged by Mordecai's refusal to bow to him, obtains a decree to destroy all the Jews of the empire, Esther risks her life by going to the king unsummoned, and her people are saved. See [Under Persian rule](/learn/salvation-history/the-second-temple-world#under-persian-rule).",
      "The book stands among the stories of God's care for his people in the dispersion, beside Daniel and Tobit, and it reminds readers how often the Jewish people have faced threats to their very existence. Christians read Esther remembering the immense suffering that hatred of Jews has caused, and the Church firmly rejects antisemitism (Nostra Aetate 4).",
    ],
    catholic: [
      "The Catechism names Esther, with Judith, among the holy women who kept alive Israel's hope and whose mission prepared for Mary's (CCC 64; CCC 489). Christian tradition has seen in Esther, who goes before the king to plead for her people, an image of Mary's intercession.",
      "Esther's prayer from the Greek text, in which, alone and in mortal danger, she begs the Lord to help her who has no helper but him, is read at Mass on Thursday of the First Week of Lent, beside Jesus' teaching to ask, seek and knock (Matthew 7:7–12). Through this prayer Esther has become, in Catholic life, a model of prayer in distress.",
    ],
    keyPassages: [
      { ref: "Esther 4", chapter: 4, why: "Mordecai urges Esther to act, and she resolves to go to the king." },
      { ref: "Esther C:12–30 (after 4:17)", chapter: 4, why: "Esther's prayer in the Greek text, a cry for help from one who has no helper but God." },
      { ref: "Esther 7", chapter: 7, why: "Esther reveals Haman's plot, and the tables are turned." },
      { ref: "Esther 9:20–32", chapter: 9, why: "The origin of the feast of Purim." },
    ],
    eras: [
      { era: 9, section: "under-persian-rule" },
      { era: 9, section: "books-of-this-age" },
    ],
    topics: ["catholic-bible-books", "what-is-prayer", "who-is-mary", "lent"],
    resources: ["jerome-vulgate-prefaces", "st-ce-canon-ot"],
  },
  {
    slug: "1-maccabees",
    glance: {
      author: "Unknown Jewish author of Judea, sympathetic to the Hasmonean family",
      date: "About 100 BC; covers 175–134 BC",
      genre: "Historical narrative in the style of Israel's earlier histories",
    },
    short:
      "The revolt of Mattathias and his sons against the persecution of Antiochus IV, the rededication of the Temple, and Judea's independence.",
    authorship: [
      "1 Maccabees is one of the deuterocanonical books: it belongs to the Catholic and Orthodox Old Testament but not to the Jewish Bible, and most Protestants place it among the Apocrypha. Orthodox Bibles also include a 3 Maccabees, which the Catholic Church does not count as Scripture. See [why Catholic Bibles have more books](/topic/catholic-bible-books).",
      "The author is unknown, probably a Jew of Judea writing in the time of the Hasmonean rulers, the descendants of Mattathias. He wrote in Hebrew, but only a Greek translation survives. He admired the family through whom, in his view, God saved Israel, and he quotes letters and official documents, some of which may come from archives; how far each is authentic is debated.",
    ],
    setting: [
      "The book covers about forty years, from the accession of the Seleucid king Antiochus IV in 175 BC to the death of Simon, the last of Mattathias's sons, in 134 BC. It begins with a brief mention of Alexander the Great, whose conquests brought Greek rule and culture to the Near East. In 167 BC Antiochus banned the practice of Judaism in Judea and set up a pagan altar in the Temple; in 164 BC Judas Maccabeus and his followers retook the Temple and rededicated it.",
      "The book was probably written about 100 BC, in the time of John Hyrcanus or soon after, since it closes by referring to the record of his deeds (1 Maccabees 16:23–24).",
    ],
    purpose: [
      "The author wrote to show that God had delivered Israel through Mattathias and his sons, and so to support their family's place as leaders and high priests. He tells the story in the manner of Israel's older histories, with Judas as a new deliverer like the judges of old. He also wanted readers to see how some Jews' eagerness to adopt Greek ways, at the cost of the covenant, had led to disaster (1 Maccabees 1:11–15).",
      "The book also tells the origin of the feast of Dedication, Hanukkah, kept for eight days from the twenty-fifth of the month of Kislev (1 Maccabees 4:52–59). Jews still celebrate this feast, and in John's Gospel Jesus is in the Temple at the feast of the Dedication (John 10:22).",
    ],
    genre: [
      "1 Maccabees is historical narrative, sober in tone and careful with dates, which it counts by the Seleucid era. After an opening account of the persecution and Mattathias's revolt (chapters 1–2), it follows the leadership of Judas (3–9), Jonathan (9–12) and Simon (13–16). Poems of lament and praise punctuate the story. The author seldom names God directly, often speaking of Heaven instead, yet the whole story is told as God's deliverance.",
      "Historians regard 1 Maccabees as a valuable, if partisan, source for the period, and compare it with 2 Maccabees, Josephus and other evidence. It does not hide the violence of the age. The revolt begins when Mattathias kills a fellow Jew who comes forward to offer a pagan sacrifice, together with the king's officer (1 Maccabees 2:23–26), and the book tells of many battles and reprisals. These are recounted as history; the Church does not offer them as a model for defending or spreading faith by force.",
    ],
    story: [
      "1 Maccabees tells of a decisive moment in the Second Temple period, when Israel's faith faced the threat of being dissolved into the dominant Greek culture. Many Jews chose to die rather than break the covenant (1 Maccabees 1:62–63), and the revolt preserved the Temple worship and the law. In the end the people make Simon their leader and high priest until a trustworthy prophet should arise (1 Maccabees 14:41), and Judea is independent for about eighty years.",
      "[Mattathias, Judas and the revolt](/learn/salvation-history/the-second-temple-world#the-maccabean-revolt) and [The rededication and Hanukkah](/learn/salvation-history/the-second-temple-world#the-rededication-and-hanukkah) tell the story in full. The Hasmonean kingdom and the divisions it produced shaped the world into which Jesus was born.",
    ],
    catholic: [
      "The Church receives 1 Maccabees as Scripture together with 2 Maccabees. Both were listed among the books to be read as Scripture by the councils of Hippo and Carthage in St. Augustine's time, and Augustine noted that the Church, though not the Jews, held the books of Maccabees as canonical (City of God, Book XVIII, 36). The book shows faithfulness to God's law under pressure, a witness Christians have long linked with the martyrs of every age (CCC 2473).",
      "1 Maccabees is read at weekday Mass in the thirty-third week in Ordinary Time in Year I, near the end of the Church's year, when the readings turn to faithfulness in times of trial. Christians read its account of the rededication beside the Gospel scene at the feast of Dedication, where Jesus speaks of himself as the one the Father consecrated and sent into the world (John 10:36). For Jews, Hanukkah remains a living celebration of God's faithfulness and of the freedom to worship him.",
    ],
    keyPassages: [
      { ref: "1 Maccabees 1:41–64", chapter: 1, why: "Antiochus's decrees, and the faithful who would not break the covenant." },
      { ref: "1 Maccabees 2:15–28", chapter: 2, why: "Mattathias refuses the king's command at Modein and begins the revolt." },
      { ref: "1 Maccabees 4:36–59", chapter: 4, why: "The rededication of the Temple and the first feast of Dedication." },
      { ref: "1 Maccabees 14:4–15", chapter: 14, why: "A poem in praise of the peace of Simon's rule." },
    ],
    eras: [
      { era: 9, section: "antiochus-and-the-persecution" },
      { era: 9, section: "the-maccabean-revolt" },
      { era: 9, section: "the-rededication-and-hanukkah" },
      { era: 9, section: "the-hasmonean-kings" },
    ],
    topics: ["catholic-bible-books", "martyrdom", "salvation-history"],
    resources: [
      "nabre-intro-1-maccabees",
      "bibleodyssey-seeman-maccabees",
      "bibleodyssey-seeman-hanukkah",
      "bibleodyssey-macdonald-high-priest",
      "wilson-coin-hyrcanus",
      "video-akin-deuterocanon-canonized",
    ],
  },
  {
    slug: "2-maccabees",
    glance: {
      author: "Unknown editor abridging a five-volume history by Jason of Cyrene",
      date: "Probably late 2nd or 1st century BC; covers about 180–161 BC",
      genre: "Abridged history in Greek, with letters and martyr stories",
    },
    short:
      "A Greek retelling of the Maccabean crisis that honors the martyrs and gives the Old Testament's clearest witness to resurrection and prayer for the dead.",
    authorship: [
      "2 Maccabees is one of the deuterocanonical books: it belongs to the Catholic and Orthodox Old Testament but not to the Jewish Bible, and most Protestants place it among the Apocrypha. See [why Catholic Bibles have more books](/topic/catholic-bible-books).",
      "The book says that it is a condensed version, by an unnamed editor, of a five-volume history by Jason of Cyrene, who is otherwise unknown (2 Maccabees 2:19–32). It was written in Greek, in a polished style. It opens with two letters from the Jews of Jerusalem to the Jews of Egypt, urging them to keep the feast of the Temple's purification; whether these letters belonged to the work from the start or were added later is debated. 2 Maccabees is an independent work, not a sequel to 1 Maccabees.",
    ],
    setting: [
      "The story runs from the reign of Seleucus IV, about 180 BC, when the royal official Heliodorus tries to seize the Temple treasury, to Judas Maccabeus's victory over the general Nicanor in about 161 BC. It covers the same persecution and revolt as 1 Maccabees 1–7, but only up to Judas, and the two books sometimes differ on the order of events.",
      "When it was written is debated. The first letter is dated to 124 BC, and the work as a whole is usually placed in the late second or the first century BC, among Greek-speaking Jews, whether in Egypt or in Judea.",
    ],
    purpose: [
      "The book was written to strengthen faith and to encourage Jews, especially those living outside Judea, to honor the Temple in Jerusalem and keep its feasts, including the feast of Dedication and the day of victory over Nicanor. Its central conviction is that God defends his Temple and his people, and that suffering under persecution is not a sign that God has abandoned them but a discipline meant for their good (2 Maccabees 6:12–17). It is more a work of encouragement than a chronicle, and it tells of heavenly apparitions coming to Israel's aid.",
    ],
    genre: [
      "2 Maccabees belongs to a style of Greek history writing meant to move its readers' emotions as well as inform them. After the opening letters and the editor's preface (chapters 1–2), it tells of the Temple threatened and defended (3–7), the victories and the rededication under Judas (8–10), and further struggles ending with Nicanor's defeat (11–15). The stories of the martyrs, the aged scribe Eleazar and the seven brothers with their mother (6–7), stand at its heart.",
      "Scholars debate how far the martyr stories preserve the details of actual events, and the Church reads them first of all as Scripture that teaches faithfulness and hope (CCC 110). The book's themes are God's providence, the holiness of the Temple, faithfulness to the law even to death, the resurrection of the body, and the bond between the living and the dead.",
    ],
    story: [
      "2 Maccabees marks an important step in Israel's faith. The second brother tells the king that the King of the universe will raise those who die for his laws to an everlasting renewal of life (2 Maccabees 7:9, quoted in CCC 992), and the mother urges her youngest son to look at heaven and earth and recognize that God did not make them out of things that already existed (2 Maccabees 7:28). With Daniel 12, these are among the clearest statements of the resurrection of the dead in the Old Testament, and the Catechism cites the mother's words as Scripture's witness to creation “out of nothing,” a truth “full of promise and hope” (CCC 297). See [The martyrs and the hope of resurrection](/learn/salvation-history/the-second-temple-world#the-martyrs-and-the-hope-of-resurrection).",
      "These chapters honor fidelity under persecution. They do not teach that anyone should seek suffering, and the cruelty done to the martyrs is presented as a grave wrong, not as something good in itself.",
    ],
    catholic: [
      "After a battle, Judas and his men find that their fallen companions had been wearing amulets taken from pagan idols, forbidden by the law. They pray that the sin may be wholly blotted out, and Judas sends money to Jerusalem for a sin offering. The author praises him for keeping the resurrection in mind, since it would have been pointless to pray for the dead if they were not to rise (2 Maccabees 12:43–46). The Catechism cites this passage in its teaching on the final purification of the dead, called purgatory: Judas, it says, “made atonement for the dead, that they might be delivered from their sin” (CCC 1032; see also CCC 958). The passage is among the readings the Church offers at Masses for the dead. More: [Purgatory](/topic/purgatory).",
      "Other Christians read the passage differently. Most Protestants do not accept 2 Maccabees as Scripture, and many add that the passage, whatever its standing, does not describe purgatory as Catholics understand it. The Orthodox Church, which counts the book as Scripture, also prays for the departed, while generally not using the Catholic language of purgatory. Catholic teaching rests the doctrine not on this passage alone but on the Church's whole tradition of prayer for the dead, formulated especially at the Councils of Florence and Trent (CCC 1030–1032).",
      "The martyrdom of the seven brothers is read at Mass on the Thirty-second Sunday in Ordinary Time in Year C, beside Jesus' teaching on the resurrection, and the Maccabean martyrs are commemorated in the Roman Martyrology on August 1, their traditional feast, though since 1969 not in the General Roman Calendar. St. Gregory of Nazianzus and St. Augustine preached on them as forerunners of the Christian martyrs. Catholics have also seen in the vision of the prophet Jeremiah praying for the people and the holy city (2 Maccabees 15:12–16) a witness to the intercession of the saints (CCC 2683).",
    ],
    keyPassages: [
      { ref: "2 Maccabees 6:18–31", chapter: 6, why: "The aged scribe Eleazar refuses even to pretend to break the law." },
      { ref: "2 Maccabees 7", chapter: 7, why: "The seven brothers and their mother, and their hope in the resurrection." },
      { ref: "2 Maccabees 12:38–46", chapter: 12, why: "Judas's prayer and offering for the dead." },
      { ref: "2 Maccabees 15:11–16", chapter: 15, why: "Judas's dream of the high priest Onias and the prophet Jeremiah praying for the people." },
    ],
    eras: [
      { era: 9, section: "two-books-of-maccabees" },
      { era: 9, section: "the-martyrs-and-the-hope-of-resurrection" },
      { era: 12, section: "israels-hope-of-resurrection" },
    ],
    topics: ["catholic-bible-books", "purgatory", "resurrection", "martyrdom", "creation"],
    resources: [
      "bibleodyssey-janowitz-martyrdom",
      "st-bible-2maccabees-7",
      "nabre-intro-1-maccabees",
      "ca-purgatory",
      "oca-breck-pray-for-departed",
      "video-akin-deuterocanon-canonized",
    ],
  },
];
