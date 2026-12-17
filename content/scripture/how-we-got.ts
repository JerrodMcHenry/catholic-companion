// NE4C: "How We Got the Bible", the story of the Bible from spoken word to printed page. Original prose; facts
// that a qualified reviewer should check are listed in docs/review-packages.md.

export const howWeGot: {
  title: string;
  short: string;
  intro: string[];
  sections: { id: string; title: string; paragraphs: string[] }[];
  topics: string[];
  resources: string[];
} = {
  "title": "How We Got the Bible",
  "short": "From spoken word to printed page: inspiration, the canon, the manuscripts, the translations, and why Catholic, Protestant and Orthodox Bibles differ.",
  "intro": [
    "The Bible did not fall from heaven as a finished volume. It grew over more than a thousand years: words spoken and remembered, written on scrolls, gathered into collections, copied by hand, translated into new languages, and recognized by God's people as his word. Catholics believe the Holy Spirit was at work in every stage of that story, and that the human work involved was real work, done by real people.",
    "This page follows the story from the first spoken words to the printed and digital Bibles of today. It separates what the Church teaches from what historians have found and from what scholars still debate, and it describes fairly how Jews, Protestants and Orthodox Christians receive the Scriptures."
  ],
  "sections": [
    {
      "id": "god-speaks-in-human-words",
      "title": "God speaks in human words",
      "paragraphs": [
        "The Catholic Church holds that God is the author of Sacred Scripture, and that he chose human beings who wrote as true authors, using their own abilities, so that they wrote what he wanted and nothing more (CCC 105–106; Dei Verbum 11). Because of this, the Church teaches that the books teach without error the truth God willed to be set down for our salvation (CCC 107). What these claims mean, and what they do not mean, is explained in [The Inspiration of Scripture](/topic/inspiration-of-scripture) and [Can the Bible contain errors?](/topic/inerrancy).",
        "For the story told on this page, one consequence matters most. If God really worked through human authors, then the ordinary history of the Bible, its languages, scribes, editors and copies, is no embarrassment to faith. The Council compares God's speaking in human words to the Word becoming flesh (Dei Verbum 13; CCC 101).",
        "Much of that history is uncertain. For many books we do not know who held the pen, when, or how many hands shaped the text. The Church asks readers to seek what the human authors meant, in their own time and in the kinds of writing they used (CCC 109–110; Dei Verbum 12), and leaves most questions of authorship and dating to scholarly study."
      ]
    },
    {
      "id": "oral-tradition",
      "title": "From spoken word to written text",
      "paragraphs": [
        "In ancient Israel few people could read or write, and memory carried much of a people's life. Stories of the ancestors, laws, songs and proverbs were told and sung long before many were written down. The prophets were first of all speakers; their oracles were later written down by the prophets themselves, by scribes such as Baruch, or by disciples who kept their words alive. How long particular traditions circulated orally is debated, and for most passages no one can say.",
        "The New Testament began the same way. Jesus wrote no book. The apostles handed on what they had received by their preaching, their example and the practices they established, and the apostles and their associates also put the message of salvation into writing (CCC 76; Dei Verbum 7). Paul could tell the Thessalonians to “hold the traditions, which you have learned, whether by word or by our epistle” (2 Thessalonians 2:15; 2 Thessalonians 2:14 in the Douay-Rheims). The Church teaches that this apostolic preaching continues in her living Tradition (CCC 81; Dei Verbum 8); see [Sacred Tradition](/topic/what-is-sacred-tradition).",
        "The Catechism names three stages in the formation of the Gospels (CCC 126, following Dei Verbum 19): the life and teaching of Jesus, which the Gospels faithfully hand on; the apostles' preaching after the Ascension, with the fuller understanding given by the resurrection and the Spirit; and the writing of the Gospels, in which the evangelists selected, summarized and explained what had been handed on, orally or in writing, with the churches' needs in view, while telling “the honest truth about Jesus” (Dei Verbum 19).",
        "Luke describes this process in his own prologue: others had already compiled accounts based on what had been delivered by those “who from the beginning were eyewitnesses and ministers of the word” (Luke 1:2, Douay-Rheims), and he had investigated everything before writing his own. The Council also teaches that the four Gospels are of apostolic origin (Dei Verbum 18). How the Gospels relate to one another is taken up in [Understanding the Four Gospels](/topic/understanding-the-four-gospels) and in [Four Gospels, one Jesus](/learn/salvation-history/jesus-christ-and-the-new-covenant#four-gospels-one-jesus)."
      ]
    },
    {
      "id": "composition-and-editing",
      "title": "Composed, collected and edited",
      "paragraphs": [
        "Many biblical books show signs of growth over time. Proverbs gathers several collections, one said to have been copied by the scribes of King Hezekiah, “the men of Ezechias” (Proverbs 25:1, Douay-Rheims), and the Psalms come from different periods and are arranged in five books. Isaiah contains prophecies addressed to eighth-century Jerusalem and others that speak to exiles in Babylon two centuries later; many scholars think disciples in Isaiah's tradition added to the collection, while others give the prophet a larger role. Ancient scribes did not only copy: they arranged, updated and sometimes supplemented the texts they received.",
        "Jewish and Christian tradition long attributed the Torah, the first five books, to Moses. Since the nineteenth century many scholars have argued that it was woven together from earlier sources and reached its final form after the exile, though these theories have been revised many times and there is no consensus on the details. For the Gospels, most scholars think Mark was written first and that Matthew and Luke drew on Mark and other material; some propose other solutions. The Church has not defined these questions. Pius XII encouraged Catholic scholars to use the tools of history and literary study (Divino Afflante Spiritu 35–38), and the Pontifical Biblical Commission calls the historical-critical method indispensable, though not sufficient by itself.",
        "Paul's letters show how one kind of New Testament book was written. Paul usually dictated: Tertius, who wrote Romans down, adds his own greeting (Romans 16:22), and Paul sometimes closed in his own large handwriting (Galatians 6:11). Letters were read aloud to the church and passed on to others (Colossians 4:16). Many scholars think some letters bearing Paul's name come from his disciples; others hold that Paul wrote them all. The Church receives all of them as inspired Scripture either way.",
        "The Bible was written in three languages. Most of the Old Testament is in Hebrew. A few parts are in Aramaic, the common language of the Persian Empire: much of Daniel (2:4–7:28), parts of Ezra (4:8–6:18; 7:12–26) and one verse of Jeremiah (10:11). Wisdom and 2 Maccabees were written in Greek, and Sirach was written in Hebrew and translated into Greek by the author's grandson. The New Testament was written in Greek, the shared language of the eastern Mediterranean, though Jesus usually spoke Aramaic, and the Gospels keep a few of his Aramaic words.",
        "The books were written on papyrus, made from a Nile reed, or on prepared animal skin, and longer works were kept as scrolls. Early Christians adopted the codex, the ancestor of the modern book, far more readily than their neighbors; most of the oldest Christian copies of Scripture are codices, which in time allowed many books to be bound in one volume."
      ]
    },
    {
      "id": "the-septuagint",
      "title": "The Septuagint: the Scriptures in Greek",
      "paragraphs": [
        "After Alexander the Great, many Jews lived in Greek-speaking cities, above all Alexandria in Egypt, and needed the Scriptures in the language they spoke. Beginning with the Torah, probably in the third century BC, the books were translated into Greek by different translators over a long period. The collection came to be called the Septuagint, from the Latin for “seventy.” Its origin and its importance for the Jewish world are told in [The Scriptures in Greek](/learn/salvation-history/the-second-temple-world#the-scriptures-in-greek) and [The Jews of Alexandria](/learn/salvation-history/the-second-temple-world#the-jews-of-alexandria).",
        "The number seventy recalls the Letter of Aristeas, a Jewish work in Greek that credits the translation of the law to seventy-two elders sent from Jerusalem to Ptolemy II. Most historians judge it a legend, composed long after the events; its historical kernel is that the Torah was translated in Egypt. Even so, the story shows that Greek-speaking Jews, and the Christians after them, treated the translation as Scripture, not merely as an aid to the Hebrew.",
        "The Septuagint became the Bible of the early Church. Most converts outside Judea read no Hebrew, and New Testament writers often quote the Old Testament in a Greek wording close to the Septuagint, sometimes where it differs from the Hebrew text known today. Because Greek collections also contained books not found in the Hebrew Bible, the Septuagint is part of the story of why Catholic and Orthodox Old Testaments are longer. In the second century some Jewish communities turned to newer Greek translations, such as Aquila's, that followed the Hebrew more literally.",
        "At the end of the fourth century St. Jerome decided that a Latin Old Testament should be translated from the Hebrew, the “Hebrew truth” as he called it, rather than from the Greek. St. Augustine worried that a new version would unsettle the faithful and divide the Latin churches from the Greek. Both had a point: the Dead Sea Scrolls show that some Septuagint readings rest on Hebrew texts older than, or different from, the standard Hebrew text, so neither can simply be called the original everywhere. The Church today asks for translations from the original languages while honoring the Septuagint, which the Eastern Churches still use (Dei Verbum 22)."
      ]
    },
    {
      "id": "recognizing-the-canon",
      "title": "Recognizing the canon",
      "paragraphs": [
        "“Canon” comes from a Greek word for a measuring rod. In Catholic teaching the Church did not make any book inspired; guided by the apostolic Tradition, she discerned which books were inspired (CCC 120). The outline of the history, from Athanasius (367), Hippo (393), Carthage (397, 419) and Pope Innocent I (405) to Florence (1442) and Trent (1546), is told in [The Bible](/topic/what-is-the-bible), and the deuterocanonical books in [Why do Catholic Bibles have more books?](/topic/catholic-bible-books). What follows adds background.",
        "On the Jewish side, the Law, the Prophets and the Writings were recognized step by step. Josephus, writing in the 90s AD, speaks of a fixed number of sacred books (twenty-two, by his count), while rabbinic writings record continuing debate about books such as the Song of Songs and Ecclesiastes. A nineteenth-century theory held that rabbis at Yavneh (Jamnia) closed the canon around AD 90; most historians now doubt that any such ruling was made there. Jewish tradition receives the twenty-four books of the Tanakh, which contain the same text as the thirty-nine books of the Protestant Old Testament, counted differently.",
        "The New Testament books were also recognized gradually, without a single founding decision. Second-century pressures sharpened the question: Marcion, a teacher in Rome around 140, rejected the Old Testament and accepted only an edited Luke and ten letters of Paul, and other groups circulated new gospels. Around 180 St. Irenaeus insisted that there are four Gospels, no more and no fewer. Historians usually name three tests the churches applied: a book's link to the apostles, its long use in public worship, and its agreement with the rule of faith, the apostolic teaching the churches already held. Some books, such as Hebrews, James, 2 Peter, Jude and Revelation, took longer to be accepted everywhere.",
        "The Muratorian Fragment, an early Latin list of New Testament books, survives in an eighth-century manuscript found in Milan and published by Ludovico Antonio Muratori in 1740. Most scholars date the list to the late second century, since it calls the Shepherd of Hermas recent; a minority, following Albert Sundberg (1973) and Geoffrey Hahneman (1992), argue for the fourth. By the late fourth century, in any case, the Greek East and the Latin West had arrived at the same twenty-seven books, though some regional churches, such as the Syriac-speaking churches, took longer."
      ]
    },
    {
      "id": "church-fathers",
      "title": "The Fathers and the Scriptures",
      "paragraphs": [
        "The Fathers of the Church were above all readers of Scripture. Most of their surviving works are sermons and commentaries on the Bible, and their many quotations also witness to what the manuscripts of their time said.",
        "Origen of Alexandria (about 185–254) was the first great Christian textual scholar. At Caesarea he compiled the Hexapla, which set out the Old Testament in six parallel columns: the Hebrew, the Hebrew in Greek letters, and four Greek translations, including the Septuagint, marked where it differed from the Hebrew. Only fragments survive, but Jerome and others used it. Origen also distinguished the literal sense of a passage from deeper spiritual senses. Some of his speculative ideas were later rejected, but his work shaped all who came after him.",
        "St. Jerome (about 347–420) is the patron of Bible scholars. Around 382 Pope Damasus asked him to revise the Latin Gospels against the Greek, and later, living in Bethlehem, he translated most of the Old Testament from the Hebrew, consulting Jewish teachers. His work, together with older Latin translations, became the core of the Latin Bible later called the Vulgate. His prefaces to the books record his views on which books were canonical, discussed in [Why do Catholic Bibles have more books?](/topic/catholic-bible-books).",
        "St. Augustine of Hippo (354–430) wrote On Christian Doctrine, a handbook for reading and preaching Scripture, begun in the 390s and finished late in his life. It teaches that all of Scripture aims at love of God and neighbor, so a reading that does not build up that love has not yet understood the text. It also advises on unclear passages, the original languages and figurative language, and lists the books of the canon.",
        "From the Fathers the Church inherited the distinction between the literal sense of Scripture, on which all others rest, and the spiritual sense, with its allegorical, moral and anagogical aspects (CCC 115–118). Some Fathers, especially in Alexandria, favored spiritual readings; others, especially in Antioch, stressed the plain historical meaning. The Church kept both, and interpreters' work remains subject to her judgment (CCC 119). See [Reading the Bible as a Catholic](/topic/how-to-read-the-bible)."
      ]
    },
    {
      "id": "manuscripts-and-preservation",
      "title": "Manuscripts and the preservation of the text",
      "paragraphs": [
        "No original manuscript of any biblical book survives; we have copies of copies, made by hand until printing. The standard Hebrew text is the Masoretic Text, named after the Masoretes, Jewish scholars of about the seventh to tenth centuries who added vowel signs, accents and notes to protect the text they received. The Aleppo Codex, written in the tenth century and long regarded as the most authoritative copy, lost about two-fifths of its pages, including most of the Torah, around the time of the 1947 riots in Aleppo; what remains is in Jerusalem. The Leningrad Codex, copied in Cairo in about 1008, is the oldest complete Hebrew Bible and the basis of today's main scholarly editions.",
        "Beginning in 1947, Bedouin shepherds and then archaeologists found scrolls in caves near Qumran by the Dead Sea. Among the hundreds of manuscripts were copies or fragments of almost every book of the Hebrew Bible, a thousand years older than the medieval codices. The Great Isaiah Scroll, preserving all sixty-six chapters of Isaiah and usually dated to the late second or early first century BC, agrees closely with the medieval Hebrew text, with many small differences of spelling and wording. Other scrolls show that more than one form of some books circulated in the time of Jesus, including Hebrew forms close to the Septuagint. On the people who may have kept the scrolls, see [The Dead Sea Scrolls](/learn/salvation-history/the-second-temple-world#the-dead-sea-scrolls).",
        "For the New Testament the evidence is unusually rich for an ancient text: several thousand Greek manuscripts, from scraps to complete Bibles, most of them medieval (exact totals depend on how fragments and lectionaries are counted), besides early translations and the Fathers' quotations. The oldest are papyri from Egypt. The best known, P52 in the John Rylands Library in Manchester, holds a few verses of John 18; it is often dated to the first half or middle of the second century, but the date rests on handwriting alone, and some scholars argue it could be later. The great codices come from the fourth and fifth centuries: Sinaiticus, found at St. Catherine's Monastery in Sinai and now divided among four libraries, with the oldest complete New Testament; Vaticanus, in the Vatican Library since at least the fifteenth century; and Alexandrinus, now in the British Library.",
        "No two hand copies are exactly alike. Textual criticism compares manuscripts, translations and quotations to recover the earliest text as nearly as possible and to explain how differences arose, a task Pius XII praised (Divino Afflante Spiritu 17–19). Most variants are minor: spelling, word order, a skipped word, a scribe harmonizing one Gospel with another. A few involve longer passages. Mark 16:9–20 is missing from Sinaiticus and Vaticanus, and the woman caught in adultery (John 7:53–8:11) is absent from the oldest Greek manuscripts. Most scholars think neither was part of the Gospel as first written, though both are ancient.",
        "The Catholic Church receives both passages as canonical Scripture. They stand in the Latin Bible whose books Trent received “entire with all their parts” (Session 4), and both are read at Mass: Mark 16:15–20 on the Ascension in Year B, John 8:1–11 on the Fifth Sunday of Lent in Year C. Catholic writers still discuss whether Trent meant to settle these passages, and the Church has not defined who wrote them. Overall, textual criticism is reassuring: the text has come down with remarkable care, and no teaching of the faith rests on a doubtful reading alone, though some variants do change how a particular verse reads.",
        "How scholars weigh competing readings: textual critics ask two kinds of question. External evidence concerns the witnesses: how early they are, how widely they are spread across regions and translations, and how reliable a manuscript or family of manuscripts has proved elsewhere; the Alexandrian witnesses, such as Vaticanus and Sinaiticus, are often given special weight. Internal evidence concerns scribes and authors: copyists tended to smooth difficulties, harmonize one Gospel with another, add clarifications and skip lines whose endings looked alike, so the reading that best explains how the others arose is usually preferred, and an author's known style is also weighed. The results are judgments of probability, marked as such in critical editions, which sometimes change between editions. Reconstructing the earliest text is one question; whether the events it narrates happened is another; and whether God inspired it is a third, answered by faith (Dei Verbum 11). The Church's confidence in Scripture does not rest on any reading being mechanically certain.",
        "Three witnesses in heaven: a sentence once printed in 1 John 5:7–8 names the Father, the Word and the Holy Spirit as three witnesses in heaven. It is absent from the ancient Greek manuscripts and from the earlier and better Latin ones, and appears first in a ninth-century manuscript; the Church's own Nova Vulgata omits it, as do modern Catholic translations. This is one of the few variants that touch a doctrine, and the doctrine, the Trinity, was confessed long before the sentence existed. See [Can the Bible contain errors?](/topic/inerrancy)."
      ]
    },
    {
      "id": "translations",
      "title": "Translations, from the ancient world to today",
      "paragraphs": [
        "Christians translated the Scriptures from the start. Old Latin versions circulated in the West by the late second century, until Jerome's work gradually replaced them. The Syriac-speaking churches produced the Peshitta, the Egyptian churches translated into Coptic, and as the faith spread so did the Bible: into Gothic, Armenian, Georgian and Ge'ez, and in the ninth century into Old Church Slavonic through Sts. Cyril and Methodius. These versions are also witnesses to the early text.",
        "A popular story says the medieval Church kept the Bible from ordinary people. The reality is more complicated. Latin remained the language of liturgy and learning, and most people, who could not read, met Scripture in readings, preaching, plays and church art. Vernacular Scripture existed: St. Bede was translating John's Gospel into English on his deathbed in 735, and later centuries produced Scripture in French, German, Italian, Czech and other languages. Restrictions were real but local and tied to controversies: the Council of Toulouse (1229), facing the Cathars, forbade lay people in its region to own the books of the Bible except the Psalter and prayer books, and after the Wycliffite translation the Constitutions of Oxford (1409) forbade new English translations without a bishop's approval. The bishops meant to stop what they judged heretical versions; the rules also kept many people from Scripture in their own tongue.",
        "Printing changed everything. The Gutenberg Bible, a Latin Bible printed at Mainz in about 1455, was the first major European book printed with movable type. A German Bible followed in 1466, and over a dozen German editions appeared before Luther's. William Tyndale's English New Testament (1526), translated from the Greek, was banned in England, and Tyndale was executed for heresy in 1536; much of his wording passed into the King James Version. English Catholics in exile produced the Douay-Rheims Bible from the Vulgate (New Testament, Rheims, 1582; Old Testament, Douai, 1609–1610), and Bishop Richard Challoner's revision (1749–1752) served English-speaking Catholics for some two hundred years.",
        "Pius XII's Divino Afflante Spiritu (1943) opened the modern era. It taught that the original text has more authority than any translation, explained that Trent called the Vulgate “authentic” for public use in the Latin Church, not as better than the originals, and encouraged approved translations from the original languages (16, 21–22). Vatican II asked for such translations, even with other Christians (Dei Verbum 22). English-speaking Catholics now have the Revised Standard Version, Catholic Edition (1965–1966), the Jerusalem Bible (1966) and its successors, and the New American Bible (1970), revised as the NABRE (2011), among others. In the United States the Lectionary is based on the New American Bible. For advice, see [Choosing a Bible Translation](/topic/which-bible-translation)."
      ]
    },
    {
      "id": "the-reformation",
      "title": "The Reformation and the Bible",
      "paragraphs": [
        "The Protestant Reformation of the sixteenth century made the Bible a battleground. The Reformers taught that Scripture alone is the final rule of faith, a principle known as sola scriptura, which the Catholic Church does not accept, since it holds that Scripture and Tradition together, interpreted by the Church's teaching office, hand on the word of God. The question is discussed fairly in [Sola Scriptura](/topic/sola-scriptura) and the wider history in [The Protestant Reformation](/topic/protestant-reformation).",
        "Martin Luther's German translation (New Testament 1522, complete Bible 1534) was a landmark of the German language, and two of its features shaped later Protestant Bibles. He placed Hebrews, James, Jude and Revelation at the end of the New Testament, noting that they had been doubted in the ancient Church; he called James “an epistle of straw” beside Paul's letters and was severe about Revelation in his first preface. He did not remove these books. In the Old Testament he followed the Hebrew canon and gathered the deuterocanonical books between the Testaments under the heading Apocrypha, as books not equal to Holy Scripture yet useful and good to read.",
        "The King James Version of 1611 likewise printed the Apocrypha in a separate section between the Testaments; the Church of England's Thirty-Nine Articles say these books are read for example of life and instruction, but not to establish doctrine. Later printings often left them out, and after the British and Foreign Bible Society decided in 1826 to stop circulating them, most English-language Protestant Bibles omitted them.",
        "The Council of Trent answered in its fourth session, on April 8, 1546. It listed the books of the canon, deuterocanonical books included, and condemned anyone who would not accept them as sacred and canonical “entire with all their parts”; taught that the Gospel comes to us both in the written books and in the unwritten traditions received from the apostles; declared the Vulgate authentic for public use; forbade interpreting Scripture against the Church's sense; and asked for a corrected Vulgate, which appeared in 1592. These decrees remain the basis of the Catholic canon (CCC 120, 138)."
      ]
    },
    {
      "id": "three-canons-today",
      "title": "Three canons today",
      "paragraphs": [
        "Christians differ chiefly on the Old Testament. The Catholic Bible has seventy-three books: forty-six in the Old Testament and twenty-seven in the New (CCC 120, 138). Most Protestant Bibles have sixty-six: the thirty-nine books of the Hebrew Bible and the same twenty-seven. The books in dispute are Tobit, Judith, 1 and 2 Maccabees, Wisdom, Sirach and Baruch, with the Greek parts of Esther and Daniel. Some Protestants, such as Anglicans and Lutherans, still read some of these books in worship without using them to establish doctrine.",
        "The Eastern Orthodox Old Testament is wider still, because it follows the Septuagint. Besides the books in the Catholic canon, Orthodox Bibles usually include 1 Esdras, 3 Maccabees, the Prayer of Manasseh and Psalm 151, and some Greek editions print 4 Maccabees as an appendix. Orthodox tradition often calls the books outside the Hebrew canon anagignoskomena, “books to be read,” and the Orthodox Churches have not all settled their exact status in the same way; Greek and Slavonic Bibles, for example, differ over some of the Esdras books.",
        "The Ethiopian Orthodox Tewahedo Church, one of the Oriental Orthodox Churches, has the largest canon in Christianity, usually counted as eighty-one books, though the counting varies. It includes 1 Enoch and Jubilees, which survive complete only in Ge'ez, and three books called Meqabyan, which differ from the books of Maccabees; its broader New Testament also includes several books of church order. Jude quotes a prophecy found in 1 Enoch (Jude 14–15). The Eritrean Orthodox Church shares this tradition.",
        "These differences are real, and they rest on different judgments about history and about authority. They should not hide how much all Christians share: the books of the Hebrew Bible, all four Gospels, the letters of the apostles and Revelation, received as the word of God. Catholics hold their canon as defined teaching; they can also describe their brothers' and sisters' Bibles accurately and with respect. See also [Catholics and Protestants](/topic/catholic-and-protestant-differences) and [Catholics and Orthodox](/topic/catholic-and-orthodox-differences)."
      ]
    },
    {
      "id": "how-to-read-it-today",
      "title": "Reading the Bible today",
      "paragraphs": [
        "The Church that recognized these books asks the faithful to read them often (CCC 131–133), and gives three guides for reading them in the Spirit in which they were written: attend to the content and unity of the whole of Scripture, read within the living Tradition of the whole Church, and keep in view the harmony of the truths of faith (CCC 111–114; Dei Verbum 12). Knowing the history is no substitute for prayer, but it helps a reader receive the Bible as it is: God's word, given through many human hands and handed on with great care.",
        "To go further, see [Reading the Bible as a Catholic](/topic/how-to-read-the-bible) and [Where to Start Reading the Bible](/topic/where-to-start-reading-the-bible). [The Books of the Bible](/learn/scripture) introduces each of the seventy-three books, and [Salvation History](/learn/salvation-history) tells the story the books narrate, from creation to the coming of the kingdom."
      ]
    }
  ],
  "topics": [
    "what-is-the-bible",
    "catholic-bible-books",
    "inspiration-of-scripture",
    "inerrancy",
    "which-bible-translation",
    "how-to-read-the-bible",
    "what-is-sacred-tradition",
    "sola-scriptura",
    "understanding-the-four-gospels",
    "protestant-reformation"
  ],
  "resources": [
    "dei-verbum",
    "st-ccc-canon",
    "st-ccc-senses",
    "st-divino-afflante",
    "video-pitre-canon",
    "video-ciy-17-canon",
    "video-pitre-jamnia-myth",
    "stpaul-where-did-we-get-the-bible",
    "athanasius-festal-letter-39",
    "eusebius-church-history-3",
    "verbum-domini",
    "pbc-interpretation-1993",
    "trent-session-4",
    "council-of-carthage-419",
    "florence-decree-copts",
    "muratorian-fragment",
    "ca-council-that-wasnt",
    "schiffman-canonization",
    "bibleodyssey-smith-septuagint",
    "bibleodyssey-thomas-septuagint-translation",
    "britannica-codex-sinaiticus",
    "britannica-peshitta",
    "britannica-ethiopian-church",
    "oca-bible",
    "st-b16-origen-1",
    "st-b16-jerome",
    "jerome-vulgate-prefaces",
    "augustine-christian-doctrine-2",
    "st-augustine-doctrina-3",
    "anglican-articles-of-religion",
    "st-yale-nt-2",
    "st-yale-ot-4",
    "video-akin-deuterocanon-canonized",
    "ca-study-bible",
    "leon-levy-dss-library",
    "vatlib-codex-vaticanus",
    "bibleodyssey-wasserman-alexandrian-text",
    "ca-akin-adulteress-gospel",
    "ca-akin-longer-ending-mark",
    "ca-johannine-gloss",
    "nova-vulgata-1-john",
    "iaa-dss-contents"
  ]
};
