// Learn › The Bible.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const bibleTopics: Topic[] = [
  {
    slug: "what-is-the-bible",
    core: 2,
    title: "The Bible",
    question: "What is the Bible?",
    alsoKnownAs: ["Sacred Scripture", "Holy Bible", "Word of God", "Old and New Testaments"],
    category: "bible",
    keywords: ["Bible", "Scripture", "Old Testament", "New Testament", "how many books are in the Bible", "73 books", "Gospels", "canon", "word of God", "what is in the Bible"],
    summary:
      "The Bible is the collection of sacred books that the Church recognizes as the inspired word of God, written by human authors under the inspiration of the Holy Spirit. The Catholic Bible has 73 books: 46 in the Old Testament, which prepares for Christ, and 27 in the New Testament, which tells of his life and the early Church. Its center is Jesus Christ, and the four Gospels hold first place.",
    explanation: [
      "God's word in human words: in Scripture God speaks to us in human language, much as the eternal Word took on human flesh (CCC 101). Through all its words, the Church says, God speaks “only one single Word,” his Son (CCC 102).",
      "Two Testaments: the Old Testament is “an indispensable part of Sacred Scripture,” and its books “retain a permanent value” (CCC 121). It prepares for Christ, and the New Testament fulfills it; “the New Testament lies hidden in the Old and the Old Testament is unveiled in the New” (CCC 129, 140). The Church has always rejected the idea that the New Testament makes the Old void (CCC 123).",
      "The Gospels: Matthew, Mark, Luke, and John are “the heart of all the Scriptures” because they are the principal source for the life and teaching of Jesus (CCC 125). The Church affirms their historicity: they faithfully hand on what Jesus really did and taught (CCC 126).",
      "Who decided the books? The Church discerned the list of sacred books, called the canon, through the apostolic Tradition (CCC 120). Why Catholic Bibles have seven more Old Testament books than most Protestant Bibles is explained in “Why do Catholic Bibles have more books?”",
      "Scripture and Tradition: Catholics do not treat Christianity as a “religion of the book.” It is the religion of the Word of God, “not a written and mute word, but incarnate and living” (CCC 108). The Church reads Scripture together with Sacred Tradition, and holds the two together as the supreme rule of faith (Dei Verbum 21).",
      "For everyone: the Church wants Scripture to be open wide to the faithful (CCC 131) and quotes St. Jerome: “Ignorance of the Scriptures is ignorance of Christ” (CCC 133; Dei Verbum 25).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "101–104", url: ccc("__PO") },
        { paragraphs: "105–108", url: ccc("__PP") },
        { paragraphs: "120–130", url: ccc("__PR") },
        { paragraphs: "131–133", url: ccc("__PS") },
        { paragraphs: "134–141", url: ccc("__PT") },
      ],
      scripture: [
        { passage: "2 Timothy 3:14–17", url: bible("2timothy/3") },
        { passage: "Hebrews 1:1–2", url: bible("hebrews/1") },
        { passage: "John 20:30–31", url: bible("john/20") },
      ],
      documents: ["dei-verbum", "verbum-domini"],
    },
    resources: ["ca-how-to-read-the-bible", "video-bible-in-10-minutes", "ascension-bible-in-a-year"],
    related: ["catholic-bible-books", "inspiration-of-scripture", "how-to-read-the-bible", "where-to-start-reading-the-bible", "what-is-sacred-tradition", "salvation-history", "understanding-the-four-gospels"],
  },
  {
    slug: "catholic-bible-books",
    core: 1,
    title: "The Books of the Catholic Bible",
    question: "Why do Catholic Bibles have more books?",
    alsoKnownAs: ["Deuterocanon", "Deuterocanonical books", "Apocrypha", "Biblical canon"],
    category: "bible",
    keywords: ["deuterocanonical", "apocrypha", "why is the Catholic Bible bigger", "73 books", "66 books", "Tobit", "Judith", "Maccabees", "Wisdom", "Sirach", "Baruch", "canon of Scripture", "Septuagint", "Council of Trent", "Luther removed books"],
    summary:
      "Catholic Bibles have 46 Old Testament books; most Protestant Bibles have 39. The difference is seven books, Tobit, Judith, 1 and 2 Maccabees, Wisdom, Sirach, and Baruch, plus parts of Esther and Daniel, which Catholics call deuterocanonical (“second canon”) and Protestants usually call the Apocrypha. The Catholic Church received these books as Scripture from early Christian use and solemnly defined the full list at the Council of Trent in 1546. The New Testament is the same in both.",
    explanation: [
      "What Catholics believe: “It was by the apostolic Tradition that the Church discerned which writings are to be included in the list of the sacred books” (CCC 120). The Church accepts as inspired 46 Old Testament books and 27 New Testament books (CCC 138). The Council of Trent listed them, including Tobit, Judith, Wisdom, Sirach, Baruch, and two books of Maccabees, and taught that God is the author of both Testaments (Session 4, 1546). The canon is therefore a matter of defined Catholic teaching.",
      "Early witnesses: the African Council of Carthage of 419 listed Tobit, Judith, and two books of Maccabees among the books to be read in church as Scripture (canon 24), recording what it had “received from our fathers.” The Church also adopted the ancient Greek translation of the Old Testament, the Septuagint, which contained these books (Dei Verbum 22).",
      "Why “deuterocanonical”: the name reflects that some early writers questioned these books and that their place in the canon was settled after the others. It does not mean they are less inspired.",
      "The early doubts, honestly told: in 367 St. Athanasius listed the Old Testament without most of these books (though he counted Baruch with Jeremiah) and placed Wisdom, Sirach, Judith, Tobit, and even Esther, which Protestants accept, among books “appointed by the Fathers to be read” by those newly joining the Church (Festal Letter 39). St. Jerome, who learned Hebrew from Jewish teachers, wrote in his preface to Kings that Wisdom, Sirach, Judith, and Tobit “are not in the canon.” Jimmy Akin notes that Jerome's view is less settled than it first appears: he translated Judith because, he wrote, the Council of Nicaea had counted it among the Scriptures (no surviving record of Nicaea confirms this), though in the same preface he noted that the Jews did not use it to settle disputed questions, and when criticized over the Greek portions of Daniel he defended reading Daniel in the version the churches used, asking, “What sin have I committed in following the judgment of the churches?”, and said that in his preface he had reported what Jewish critics said against those portions, not his own view (Against Rufinus 2.33). Akin's conclusion is that no single Father, however learned, settles the canon, and that on this question Jerome was in the minority [cite:akin-jerome-deuterocanonicals]. Augustine and the African councils, by contrast, included these books. Today the Church teaches, as the Council of Trent defined, that all 46 Old Testament books are inspired Scripture (CCC 138).",
      "Where Protestants differ: the Reformers adopted the shorter Old Testament of the Hebrew Bible, and Protestant traditions differ in how they regard these books. Catholics and Protestants agree on the New Testament. Their views and the Catholic responses are set out below.",
      "Why it matters: these books contain passages that bear on Catholic teaching and prayer, such as Judas Maccabeus' prayer for the dead (2 Maccabees 12:43–46; CCC 1032), and they are read at Mass. Scholars on both sides continue to discuss the history, including the role of the Septuagint and how the Jewish canon took shape.",
      "Before Trent: a century earlier, the Council of Florence’s bull of union with the Copts (4 February 1442) already listed the same books, including Tobit, Judith, Wisdom, Ecclesiasticus (Sirach), Baruch, and two books of Maccabees. Trent did not add them; it defined a list the Church already used.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "120", url: ccc("__PR") },
        { paragraphs: "138", url: ccc("__PT") },
        { paragraphs: "1032", url: ccc("__P2N") },
      ],
      scripture: [
        { passage: "2 Maccabees 12:38–46", url: bible("2maccabees/12") },
        { passage: "Wisdom 2:12–20", url: bible("wisdom/2") },
        { passage: "Tobit 12:6–15", url: bible("tobit/12") },
      ],
      documents: ["dei-verbum", "trent-session-4", "council-of-carthage-419", "florence-decree-copts"],
    },
    resources: ["ca-council-that-wasnt", "akin-jerome-deuterocanonicals", "athanasius-festal-letter-39", "jerome-vulgate-prefaces", "jerome-against-rufinus-2", "westminster-confession", "video-akin-deuterocanon-canonized"],
    related: ["what-is-the-bible", "sola-scriptura", "what-is-sacred-tradition", "which-bible-translation", "inspiration-of-scripture"],
    debate: {
      catholicPosition: {
        summary:
          "The Old Testament has 46 books, including Tobit, Judith, 1 and 2 Maccabees, Wisdom, Sirach, and Baruch. The Church discerned the canon of Scripture through apostolic Tradition (CCC 120) and defined the full list at the Council of Trent in 1546.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants hold that the Old Testament canon is the shorter Old Testament of the Hebrew Bible, which does not include the deuterocanonical books. The Westminster Confession teaches that “the books commonly called Apocrypha, not being of divine inspiration, are no part of the canon of the Scripture, and therefore are of no authority in the church of God” (1.3).",
          variations:
            "Protestant traditions differ in how they regard and use these books. Catholics and Protestants agree on the 27 books of the New Testament.",
          arguments: [
            {
              claim: "The Church added these books to the Bible at the Council of Trent.",
              response:
                "Trent defined the list but did not create it. Centuries earlier, the African Council of Carthage of 419 listed Tobit, Judith, and two books of Maccabees among the Scriptures, as it had “received from our fathers,” and St. Augustine's list of canonical books includes them (On Christian Doctrine 2.8). The apostolic Church used the Greek Old Testament, the Septuagint, which contained these books (Dei Verbum 22).",
              authority: "apologetic-argument",
            },
            {
              claim: "Some early Christian writers did not accept these books as fully canonical.",
              response:
                "That is true, and it is why they are called “deuterocanonical”: their place in the canon was settled after the others. The Catholic Church holds that the question was resolved by the Church's received use and teaching, and finally defined at Trent; “deuterocanonical” does not mean less inspired.",
              authority: "apologetic-argument",
            },
            {
              claim: "These books contain teachings, such as prayer for the dead, that support Catholic doctrine, which is why Catholics keep them.",
              response:
                "The Church received these books long before the controversies of the Reformation, and her teaching on prayer for the dead rests on Tradition and the Church's practice as well as on 2 Maccabees (CCC 1032). Scholars on both sides continue to discuss the history of the canon, including the role of the Septuagint and how the Jewish canon took shape.",
              authority: "apologetic-argument",
            },
          ],
          sources: ["westminster-confession"],
        },
      ],
      fathers: [
        {
          name: "St. Augustine of Hippo",
          work: "On Christian Doctrine, Book 2, Chapter 8 (c. 397)",
          note: "Lists the canonical books, including Tobit, Judith, the two books of Maccabees, Wisdom, and Ecclesiasticus (Sirach).",
          url: "https://www.newadvent.org/fathers/12022.htm",
        },
      ],
    },
  },
  {
    slug: "inspiration-of-scripture",
    core: 3,
    title: "The Inspiration of Scripture",
    question: "How is the Bible the word of God?",
    alsoKnownAs: ["Inspiration", "Biblical inspiration", "God as author of Scripture"],
    category: "bible",
    keywords: ["inspiration", "inspired by God", "God-breathed", "who wrote the Bible", "human authors", "did God dictate the Bible", "2 Timothy 3:16", "without error", "inerrancy", "word of God in human words", "errors in the Bible", "contradictions in the Bible", "Dei Verbum 11"],
    summary:
      "Catholics believe God is the author of Sacred Scripture because he inspired its human authors. God did not simply dictate: he chose people who used their own abilities, styles, and knowledge, and acted in and through them so that, as true authors, they wrote what he wanted written. For this reason the Bible teaches, firmly and without error, the truth God wanted put into it for the sake of our salvation.",
    explanation: [
      "God and human authors together: the Second Vatican Council taught that the books of both Testaments, “whole and entire, with all their parts,” are sacred because they were written under the inspiration of the Holy Spirit and “have God as their author” (CCC 105, quoting Dei Verbum 11). God chose human writers who used their own abilities, so that, “as true authors”, they wrote everything God wanted written, and nothing more (CCC 106).",
      "Not dictation: inspiration does not erase the writers' personalities. Luke researched his Gospel carefully (Luke 1:1–4); Paul wrote letters to real churches with real problems. Their human styles and literary forms are part of how God speaks (CCC 109–110).",
      "In Scripture itself: Paul writes that all Scripture is inspired by God and useful for teaching, for correcting error, for setting things right, and for training in righteousness (2 Timothy 3:16). Peter explains that prophecy came as people, carried along by the Holy Spirit, spoke from God (2 Peter 1:21).",
      "Without error: since what the inspired authors assert is asserted by the Holy Spirit, the books of Scripture teach “firmly, faithfully, and without error” the truth that God wanted them to contain “for the sake of our salvation” (CCC 107, quoting Dei Verbum 11). How to understand this, especially in passages that raise questions of history or science, is taken up below, and depends on reading each text according to its literary form (CCC 110).",
      "Living and active: because it is God's word, Scripture is not only a record of the past. Hebrews calls the word of God living and active (Hebrews 4:12), and in it the Father in heaven comes lovingly to meet his children and speaks with them (Dei Verbum 21).",
      "How far does inerrancy extend? Dei Verbum 11 teaches that Scripture teaches “firmly, faithfully, and without error” the truth God wished it to contain “for the sake of our salvation” (CCC 107). Interpreters disagree about that last phrase. Some read it as limiting inerrancy to matters of faith and morals; others read it as describing the saving purpose of all Scripture, so that whatever the sacred authors truly assert is without error. Earlier teaching rejected restricting inspiration to faith and morals: Pope Leo XIII taught that it is entirely wrong, and not permitted, either to limit inspiration to certain parts of Scripture or to admit that the sacred writer erred (Providentissimus Deus 20). What the Church plainly teaches is that the books are inspired “whole and entire, with all their parts” and that what the authors assert is asserted by the Holy Spirit (CCC 105, 107).",
      "Apparent errors and contradictions: much depends on the kind of writing. Truth is expressed in different ways in history, prophecy, poetry, and other forms of writing (Dei Verbum 12; CCC 110). Poetry, parables, round numbers, ancient ways of describing nature, and Gospel accounts that tell the same events differently are not errors in what the author meant to assert. Catholics are free to study genuine difficulties honestly, reading each text according to its literary form and within the whole of Scripture and Tradition (CCC 109–113).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "101–104", url: ccc("__PO") },
        { paragraphs: "105–108", url: ccc("__PP") },
        { paragraphs: "109–110, 111–113", url: ccc("__PQ") },
        { paragraphs: "135–136", url: ccc("__PT") },
      ],
      scripture: [
        { passage: "2 Timothy 3:14–17", url: bible("2timothy/3") },
        { passage: "2 Peter 1:19–21", url: bible("2peter/1") },
        { passage: "Luke 1:1–4", url: bible("luke/1") },
        { passage: "Hebrews 4:12", url: bible("hebrews/4") },
      ],
      documents: ["dei-verbum", "verbum-domini", "providentissimus-deus"],
    },
    resources: ["ca-how-to-read-the-bible", "video-pitre-biblical-inerrancy", "video-ciy-14-eternal-word"],
    related: ["what-is-the-bible", "how-to-read-the-bible", "divine-revelation", "what-is-sacred-tradition", "catholic-bible-books", "sola-scriptura", "understanding-the-four-gospels"],
  },
  {
    slug: "how-to-read-the-bible",
    core: 2,
    title: "Reading the Bible as a Catholic",
    question: "How should Catholics read the Bible?",
    alsoKnownAs: ["Senses of Scripture", "Biblical interpretation", "Exegesis", "Literal and spiritual sense"],
    category: "bible",
    keywords: ["how to read the Bible", "interpret the Bible", "four senses of Scripture", "literal sense", "spiritual sense", "allegorical", "moral sense", "anagogical", "literary genre", "context", "typology", "do Catholics take the Bible literally", "private interpretation"],
    summary:
      "Catholics read the Bible as both a human and a divine book. First, ask what the human author meant, paying attention to the time, culture, and kind of writing, whether history, poetry, prophecy, or letter. Then read it in the light of the Holy Spirit who inspired it: as one story centered on Christ, within the living Tradition of the Church, and in harmony with the whole faith. And read it prayerfully, to meet God.",
    explanation: [
      "The human author's meaning: to understand Scripture, the reader must attend to what the human authors truly wanted to affirm, taking account of their time and culture and the literary genres they used, “for truth is differently presented and expressed in the various types of historical writing, in prophetical and poetical texts” (CCC 109–110; Dei Verbum 12).",
      "Three guides from the Church: read with attention to “the content and unity of the whole Scripture,” whose center is Christ; within “the living Tradition of the whole Church”; and according to the “analogy of faith,” the coherence of the truths of faith with one another (CCC 111–114).",
      "The senses of Scripture: an ancient tradition distinguishes the literal sense, the meaning of the words found by sound interpretation, on which all other senses are based, and the spiritual sense. The spiritual sense has three aspects: allegorical (how events point to Christ: the crossing of the Red Sea as a sign of Baptism), moral (how we should act), and anagogical (how things point to our eternal destiny) (CCC 115–118). This is the Church's teaching on interpretation, not a code that unlocks hidden meanings.",
      "Not alone: when Philip asked the Ethiopian official whether he understood what he was reading, the man replied that he could not unless someone guided him (Acts 8:30–31). Catholics read personally and freely, but within the Church, whose teaching office serves the word of God (CCC 119). Footnotes in a Catholic edition, a good commentary, and the readings at Mass all help.",
      "Pray it: the Church especially recommends lectio divina, a slow, prayerful reading that moves from reading to meditation, prayer, and contemplation (Verbum Domini 86–87). The goal is not only to learn about God but to meet him: on the road to Emmaus, Jesus explained to his disciples everything the Scriptures said about him (Luke 24:27).",
    ],
    teaching: {
      catechism: [{ paragraphs: "109–119", url: ccc("__PQ") }],
      scripture: [
        { passage: "Acts 8:26–35", url: bible("acts/8") },
        { passage: "Luke 24:13–35", url: bible("luke/24") },
        { passage: "2 Peter 3:15–16", url: bible("2peter/3") },
      ],
      documents: ["dei-verbum", "verbum-domini"],
    },
    resources: ["ca-how-to-read-the-bible", "ascension-bible-in-a-year", "video-schmitz-pray-bible"],
    related: ["what-is-the-bible", "inspiration-of-scripture", "where-to-start-reading-the-bible", "sola-scriptura", "salvation-history", "understanding-the-four-gospels"],
  },
  {
    slug: "which-bible-translation",
    title: "Choosing a Bible Translation",
    question: "Which Bible translation should Catholics use?",
    alsoKnownAs: ["NABRE", "RSV-2CE", "Catholic Bible translations", "Catholic edition"],
    category: "bible",
    keywords: ["Bible translation", "best Catholic Bible", "NABRE", "New American Bible", "RSV", "RSV-2CE", "RSV-CE", "NRSV", "New Jerusalem Bible", "Douay-Rheims", "imprimatur", "study Bible", "can Catholics use a Protestant Bible", "King James"],
    summary:
      "Choose a complete Catholic edition: one that includes all 73 books and has been approved by the Church, often noted by an imprimatur. In the United States the New American Bible, Revised Edition (NABRE) is the U.S. bishops' translation and the one on their website; the Revised Standard Version, Catholic Edition (RSV-CE or RSV-2CE) is a widely used, more literal alternative. The best translation is the one you will actually read.",
    explanation: [
      "Approval: Church law requires that editions of Scripture, and translations into modern languages, be approved by the Apostolic See or a bishops' conference and provided with suitable notes (canon 825). The Council asked for suitable, accurate translations, especially from the original languages, and allowed for translations made together with other Christians (Dei Verbum 22).",
      "Complete: a Catholic edition includes the deuterocanonical books. Many Bibles sold in general bookstores do not.",
      "Different styles: some translations are more literal (closer to the wording of the original), others more readable. A Catholic study guide describes the NABRE as a “formal equivalent” translation with extensive notes, and the RSV-2CE as a literal, traditional-sounding revision often preferred for study; the New Jerusalem Bible is another approved option. Each has critics and admirers.",
      "Study Bibles: notes and introductions matter as much as the translation, so look at the notes before buying. Catholic study Bibles exist for several translations.",
      "Other Christians' Bibles: Protestant translations can be helpful for comparison and many are excellent, but most lack the deuterocanonical books and have not been approved for Catholic use with their notes.",
      "Online: the U.S. bishops publish the NABRE free at bible.usccb.org, which this app links to for every Scripture reference.",
    ],
    teaching: {
      catechism: [{ paragraphs: "131–133", url: ccc("__PS") }],
      scripture: [{ passage: "Nehemiah 8:1–8", url: bible("nehemiah/8") }],
      documents: ["dei-verbum", "canon-law-teaching"],
    },
    resources: ["ca-study-bible", "usccb-daily-readings", "video-akin-which-translation", "video-horn-best-translation"],
    related: ["catholic-bible-books", "where-to-start-reading-the-bible", "what-is-the-bible"],
  },
  {
    slug: "where-to-start-reading-the-bible",
    title: "Where to Start Reading the Bible",
    question: "Where should a beginner start reading the Bible?",
    alsoKnownAs: ["Bible reading plan", "Reading the Bible for the first time", "Bible in a year"],
    category: "bible",
    keywords: ["where to start reading the Bible", "beginner Bible", "Bible reading plan", "read the Bible in a year", "start with a Gospel", "Gospel of Mark", "Gospel of Luke", "Psalms", "Acts", "daily readings", "lectio divina"],
    summary:
      "Start with Jesus: read one of the Gospels, Mark for a short, fast-paced account or Luke for a fuller one, then the Acts of the Apostles. Add a psalm a day for prayer. Many Catholics also follow the daily Mass readings or a guided plan such as The Bible in a Year. Read a little each day, with a Catholic edition, and begin with a short prayer.",
    explanation: [
      "Why start with the Gospels: the Church calls them “the heart of all the Scriptures” because they tell the life and teaching of Jesus (CCC 125). The rest of the Bible makes the most sense in relation to him (CCC 112, 129). These suggestions are practical advice, not Church rules.",
      "A simple path: a Gospel; then Acts, the story of the early Church; then Genesis and Exodus for the beginning of God's story with his people; the Psalms for prayer; and short letters such as Philippians or James. Leave books like Leviticus and Revelation until you have more background and a good guide.",
      "Daily readings: every day the Church assigns readings for Mass, published by the U.S. bishops. Reading them is a simple way to read along with the whole Church.",
      "A guided plan: The Bible in a Year podcast with Fr. Mike Schmitz reads through the whole Bible in 365 episodes, following a timeline of salvation history developed by Jeff Cavins, with commentary and prayer.",
      "How to read: begin with a short prayer to the Holy Spirit, read a manageable passage slowly, notice what strikes you, and talk to God about it. The Church encourages this prayerful reading, called lectio divina (Verbum Domini 86–87). The psalmist calls God's word a lamp that lights his steps and his path (Psalm 119:105).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "112", url: ccc("__PQ") },
        { paragraphs: "125, 129", url: ccc("__PR") },
        { paragraphs: "131–133", url: ccc("__PS") },
      ],
      scripture: [
        { passage: "Psalm 119:105", url: bible("psalms/119") },
        { passage: "John 20:30–31", url: bible("john/20") },
        { passage: "Acts 17:11", url: bible("acts/17") },
      ],
      documents: ["dei-verbum", "verbum-domini"],
    },
    resources: ["ascension-bible-in-a-year", "usccb-daily-readings", "ca-study-bible", "video-schmitz-start-bible"],
    related: ["how-to-read-the-bible", "which-bible-translation", "what-is-the-bible", "mass-first-reading", "understanding-the-four-gospels"],
  },
  {
    // NE3 Batch 2 extension: the only new teaching page of Batch 2. Sources: docs/evidence/ne3-batch-2.md.
    slug: "understanding-the-four-gospels",
    core: 2,
    title: "Understanding the Four Gospels",
    question: "What are the four Gospels?",
    alsoKnownAs: ["The Gospels", "Matthew, Mark, Luke and John", "The fourfold Gospel", "The Synoptic Gospels"],
    category: "bible",
    keywords: [
      "Gospels", "four Gospels", "what is a Gospel", "what does Gospel mean", "good news", "Matthew Mark Luke and John", "who wrote the Gospels",
      "when were the Gospels written", "why are there four Gospels", "why four Gospels", "Gospel of Matthew", "Gospel of Mark", "Gospel of Luke", "Gospel of John",
      "evangelists", "Synoptic Gospels", "Synoptic problem", "Q source", "two-source hypothesis", "Markan priority", "why do the Gospels differ",
      "Gospel contradictions", "are the Gospels reliable", "can we trust the Gospels", "are the Gospels history", "Gospel of Thomas", "lost gospels",
      "noncanonical gospels", "Papias", "Irenaeus four Gospels", "beloved disciple", "which Gospel should I read first", "Gospel manuscripts",
    ],
    summary:
      "The four Gospels, according to Matthew, Mark, Luke and John, tell the life, teaching, death and resurrection of Jesus. The Church calls them the heart of all the Scriptures. They grew from what Jesus did and taught, through the apostles' preaching, into four written accounts, each with its own voice. The Church holds that they are of apostolic origin and faithfully hand on the truth about Jesus; who wrote each one, and when, are questions scholars still discuss.",
    explanation: [
      "Good news: the word “gospel” translates the Greek euangelion, “good news.” Jesus began his ministry by proclaiming the good news of God (Mark 1:14–15), and the apostles proclaimed the good news about him: that he died for our sins, was buried and was raised (1 Corinthians 15:1–5). Only later did the word also name books. Mark opens with “The beginning of the gospel of Jesus Christ” (Mark 1:1), and around 155 St. Justin Martyr spoke of the apostles' memoirs, “which are called Gospels” (First Apology 66). So there is one Gospel of Jesus Christ in four written accounts; the ancient titles say “according to” Matthew, Mark, Luke and John.",
      "The heart of the Scriptures: “The Gospels are the heart of all the Scriptures” (CCC 125), because they are “the principal witness for the life and teaching of the incarnate Word, our savior” (Dei Verbum 18). The whole Bible points to Christ, and the Gospels show him most directly (CCC 124). That is why “the fourfold Gospel holds a unique place in the Church” (CCC 127): at Mass the people stand for the Gospel, and it is read by a deacon or priest.",
      "From Jesus to the written Gospels: the Church distinguishes “three stages in the formation of the Gospels” (CCC 126). First, the life and teaching of Jesus. Second, the oral tradition: after the Resurrection the apostles preached what he had said and done, “with that clearer understanding which they enjoyed” after Easter and the coming of the Spirit (Dei Verbum 19). Third, the written Gospels: the evangelists selected from what had been handed on, summarized some of it, explained it for the needs of their churches and kept the form of preaching, “always in such fashion that they told us the honest truth about Jesus” (Dei Verbum 19). Luke describes this process himself: many had already written, drawing on those who were eyewitnesses from the beginning, and he investigated everything carefully so that his reader might know the certainty of what he had been taught (Luke 1:1–4).",
      "What the Church teaches and what scholars debate: the Church “has always and everywhere held and continues to hold that the four Gospels are of apostolic origin” (Dei Verbum 18): they hand on what the apostles preached, written down by apostles and by others close to them. It also “unhesitatingly asserts” their “historical character” (Dei Verbum 19). These are teachings of faith. Many other questions are left to careful study: which individual gave each Gospel its final form, when and where each was written, which sources were used and in what order the Gospels appeared. Catholic scholars disagree on these questions, and the notes of the New American Bible, the U.S. bishops' translation, report the majority views of modern scholarship while the older tradition is still defended by others. Neither the traditional answers nor the modern ones are articles of faith.",
      "Matthew: from the second century the Gospel has been attributed to the apostle Matthew, the tax collector (Matthew 9:9; 10:3). Papias, writing around 135 and quoted by Eusebius, reported that Matthew wrote “the oracles in the Hebrew language” (Church History 3.39.16); Irenaeus, around 180, said that Matthew issued a written Gospel among the Hebrews in their own dialect (Against Heresies 3.1.1). The New American Bible's introduction reports that most scholars now judge that the Greek Gospel used Mark and was written by an unknown author after 70, probably at least a decade later, perhaps at Antioch in Syria, for a church that had begun as strongly Jewish Christian and had become largely Gentile; others defend a closer link with the apostle and an earlier date. Matthew opens with a genealogy from Abraham, shows again and again that Jesus fulfills the Scriptures, presents him as the Messiah and Son of David, gathers his teaching into long discourses beginning with the Sermon on the Mount, usually speaks of the “kingdom of heaven,” and is the only Gospel to use the word “church” (Matthew 16:18; 18:17). It ends with the promise that Jesus will be with his disciples always (Matthew 28:20).",
      "Mark: the Gospel itself is anonymous apart from its ancient heading. Tradition identifies its author as John Mark, whose mother's house in Jerusalem was a gathering place for the first Christians (Acts 12:12) and who is later found with Peter (1 Peter 5:13). Papias reported that Mark, “having become the interpreter of Peter, wrote down accurately, though not in order,” what he remembered of the Lord's words and deeds (Church History 3.39.15), and Irenaeus says the same. The New American Bible's introduction accepts that the link with Peter is ancient but cautions against exaggerating Peter's influence, since the evangelist also gathered other oral and written sources; other scholars give more weight to the Petrine testimony. It dates Mark shortly before or shortly after 70. Mark is the shortest Gospel, fast-moving and vivid. It shows Jesus' authority and his human emotions, the disciples' repeated failure to understand him, and the road to the cross that every disciple must walk (Mark 8:34–9:1). Mark explains Jewish customs for readers unfamiliar with them (Mark 7:3–4). Most scholars think Matthew and Luke both used Mark; see the Synoptic Gospels below.",
      "Luke: Luke wrote two volumes, the Gospel and the Acts of the Apostles, both addressed to a certain Theophilus (Luke 1:3; Acts 1:1), to show how God's promises to Israel were fulfilled in Jesus and extended to all nations. Early Christian tradition from the late second century identifies the author as Luke, the companion of Paul (Colossians 4:14; Philemon 24; 2 Timothy 4:11); Irenaeus says Luke recorded the Gospel Paul preached. The prologue shows that he was not himself one of the first disciples but relied on eyewitnesses (Luke 1:2). The New American Bible's introduction says he used Mark, a collection of sayings shared with Matthew, and traditions of his own; that most scholars date the Gospel after 70, many to 80–90; and that he seems to have written for a largely Gentile audience outside Palestine. Some scholars date Luke and Acts to the early 60s, because Acts ends with Paul living in Rome for two years, without telling of his trial or death (Acts 28:30–31). No Gospel speaks more of God's mercy (Luke 15), of the Holy Spirit, of prayer, of the poor and the dangers of wealth, or of the women who followed Jesus. The Gospel begins and ends in the Temple in Jerusalem (Luke 1:9; 24:53).",
      "John: the fourth Gospel names its witness only as “the disciple whom Jesus loved,” who leaned close to Jesus at the Last Supper (John 13:23; 21:20), and says that this disciple is the one who bears witness to these things and wrote them down (John 21:24). Irenaeus identifies him as John, the Lord's disciple, who published the Gospel at Ephesus (Against Heresies 3.1.1). The New American Bible's introduction says that the accuracy of much of its detail strongly suggests that its tradition rests on an eyewitness, but that most modern scholars doubt that this was John the son of Zebedee, and that the Gospel probably reached its final form between 90 and 100 after a history of editing; its note on John 21:24 adds that this need not mean he wrote with his own hand. Others defend the traditional identification. John opens with the eternal Word made flesh (John 1:1–18), recounts “signs” that reveal Jesus' glory, records long discourses and the “I am” sayings, and was written so that readers might believe that Jesus is the Messiah, the Son of God, and have life in his name (John 20:31). Its harsh language about “the Jews,” which the New American Bible's notes link to conflict between synagogue and church in the evangelist's day, is not a judgment on the Jewish people: the Church teaches that Jews as a whole, then or now, cannot be blamed for Jesus' death (CCC 597).",
      "The Synoptic Gospels: Matthew, Mark and Luke are called “synoptic,” from a Greek word meaning “seen together,” because they can be set side by side: they share many of the same stories, often in the same order and sometimes in nearly the same words. John goes its own way. Explaining the agreements and the differences among the first three is called the Synoptic problem.",
      "Explaining the similarities: the most widely held explanation, the two-source hypothesis, holds that Mark was written first, and that Matthew and Luke each used Mark and also a collection of Jesus' sayings that has not survived, called “Q” (from Quelle, German for “source”); each also had material of its own. The New American Bible's notes follow this view, and Encyclopaedia Britannica calls it the generally accepted solution. Other scholars, such as Mark Goodacre, think Luke used Matthew as well as Mark, which would make Q unnecessary; they point out that no copy of Q has ever been found and no ancient writer mentions it. Others hold that Matthew came first, as most early Christian writers assumed, and some hold that Mark used both Matthew and Luke. None of these hypotheses is Church teaching. The Church's teaching concerns the Gospels' apostolic origin and their truth, not which evangelist used which.",
      "Why John is different: John does not follow the same order or tell most of the same stories. In John, Jesus goes up to Jerusalem for several feasts, and three Passovers are mentioned, so that his ministry lasts at least two years (John 2:13; 6:4; 13:1); he clears the Temple at the beginning of his ministry rather than in the last week (John 2:13–22; compare Mark 11:15–17); and he dies on the day before Passover (John 18:28; 19:14). Early Christians already noticed these differences. Eusebius reports the view that John wrote last and recorded what Jesus did before John the Baptist was imprisoned (Church History 3.24), and Clement of Alexandria, around 200, said that John, seeing that the outward facts had been set down by the others, “composed a spiritual Gospel” (Church History 6.14.7).",
      "Why the accounts differ: four witnesses telling the same story will not tell it identically. The evangelists selected, arranged and explained what they handed on (Dei Verbum 19), and they did not always arrange events in chronological order or report sayings word for word. St. Augustine, who wrote a whole book on these questions around 400, argued that each evangelist set things down as he remembered them, and that where the words vary there is “no real departure from the sense” (Harmony of the Gospels 2.12). It helps to distinguish differences that are easily explained, differences for which there are several plausible explanations, and a few that remain unresolved. Honest reading does not need forced harmonizations; see “How is the Bible the word of God?” on apparent errors.",
      "Some examples: Matthew traces Jesus' genealogy from Abraham, while Luke traces it back to Adam and to God, and their lists differ after David (Matthew 1:1–17; Luke 3:23–38). Proposed explanations include one line of legal descent and another of natural descent; none is certain, and the New American Bible's notes stress what each genealogy is meant to show. Matthew's form of the Our Father is longer than Luke's (Matthew 6:9–13; Luke 11:2–4); the New American Bible's notes say that each follows the liturgical usage of its church, and that Luke's is probably closer to Jesus' own words. Whether the Temple was cleared once or twice, and how John's dating of the Passover relates to the Last Supper in the other Gospels, are questions with several proposed answers and no agreed solution.",
      "The Resurrection accounts: the Gospels agree that women disciples, among them Mary Magdalene, found the tomb empty early on the first day of the week, that they were told Jesus had been raised, and that he then appeared to his disciples. They differ in details: Matthew speaks of one angel, Luke of two men in dazzling garments (Matthew 28:2–5; Luke 24:4); the women named are not the same (Matthew 28:1; Luke 24:10); Matthew places an appearance in Galilee, Luke places the appearances in and near Jerusalem (Matthew 28:16–17; Luke 24:33–36). Luke's Gospel tells the Ascension as if on Easter evening, while Acts speaks of forty days (Luke 24:50–53; Acts 1:3); the New American Bible's notes suggest that Luke presents one mystery in two ways. Some differences have plausible explanations, such as each evangelist naming the witnesses he knew; others are simply unresolved. Christians have often argued that accounts which agree on the central facts but differ in details look less like a coordinated invention than identical accounts would. See “Did Jesus really rise from the dead?”",
      "Trusting the Gospels: the Church teaches that the Gospels are inspired by God (CCC 105–107) and that they hand on what Jesus “really did and taught” (Dei Verbum 19). Historians, whether believers or not, can also examine them as ancient sources. They can compare the Gospels with one another and with other writers, test what they say about places, rulers and customs (Luke 3:1–2), and weigh how close they stand to eyewitnesses: Luke appeals to eyewitness tradition (Luke 1:2), the fourth Gospel to the testimony of the beloved disciple (John 21:24), and Paul passes on an even earlier list of witnesses (1 Corinthians 15:3–8). Non-Christian writers such as Josephus and Tacitus confirm the basic outline of Jesus' life and death; see “Did Jesus really exist?”",
      "Evidence, judgment and faith: it helps to keep four things apart. Evidence is what the sources say and how they were transmitted. Scholarly judgment weighs that evidence, and honest scholars reach different conclusions about authorship, dates and particular episodes. Philosophical assumptions, especially about whether miracles can happen, shape how anyone reads the Gospels' accounts of miracles and the Resurrection. Faith receives the Gospels as the Church's inspired witness to Christ. History can show that the Gospels are serious, early sources rooted in the memory of Jesus' first followers; it cannot by itself prove that he is the Son of God.",
      "Manuscripts: the original writings do not survive; like all ancient books, the Gospels were copied by hand, and the copies differ in small ways. Composition dates and manuscript dates are different questions: the Gospels were written in the first century, while the oldest surviving copies are later. Codex Sinaiticus, written in the fourth century, preserves a complete New Testament; Encyclopaedia Britannica calls it the earliest known manuscript of the Christian Bible. Catholic Bibles note the most significant differences among manuscripts in their footnotes, such as the longer ending of Mark (Mark 16:9–20), which the Church receives as part of canonical Scripture.",
      "Why these four: the four Gospels were received by the churches long before any council listed the books of the Bible. Papias, around 135, already knew written Gospels by Mark and Matthew; his own five books are lost and survive only in quotations by later writers such as Eusebius (Church History 3.39). Around 155 St. Justin Martyr described Christians reading “the memoirs of the apostles or the writings of the prophets” at their Sunday gatherings (First Apology 67). Around 180 St. Irenaeus argued that “it is not possible that the Gospels can be either more or fewer in number than they are” (Against Heresies 3.11.8). His reasons, such as the four winds, are symbolic, but they show that the four were already received together in the churches he knew, and he linked each to the apostles' preaching. An early list of New Testament books, the Muratorian Fragment, names Luke as the third Gospel and John as the fourth. The Council of Nicaea in 325 did not choose the Gospels; see “What happened at the Council of Nicaea?” The full story of how the canon was recognized belongs to a later study of how we got the Bible.",
      "Gospels outside the Bible: other writings called gospels circulated in the early centuries. The best known, the Gospel of Thomas, rediscovered in 1945 in a Coptic translation near Nag Hammadi in Egypt, is a collection of 114 sayings attributed to Jesus, with no account of his death and resurrection. Encyclopaedia Britannica dates it to the middle of the second century and notes that scholars are divided over whether some of its sayings preserve early tradition. Writings like this were not received as part of Scripture because they were not recognized as coming from the apostolic preaching, were not read in the churches' worship and, in many cases, taught ideas at odds with the faith handed down. Some, such as the Protoevangelium of James, were valued for their stories without being counted as Scripture.",
      "Where to begin: there is no required order. Many people begin with Mark, the shortest Gospel, or Luke, the fullest story, and then read Acts; see “Where should a beginner start reading the Bible?” Read a whole Gospel through, a section at a time, with the notes of a Catholic edition. Read slowly, asking what the passage shows about God and about human life, and talk to God about what you read; see “How should Catholics read the Bible?” The Sunday readings at Mass follow a three-year cycle that reads mainly from Matthew, Mark and Luke in turn, with John at special seasons, so reading the coming Sunday's Gospel is another good way in. Liturgical Bible Study in this app, a parish Bible study and the OCIA all offer ways to read the Gospels with others.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "124–127", url: ccc("__PR") },
        { paragraphs: "105–108", url: ccc("__PP") },
        { paragraphs: "109–110", url: ccc("__PQ") },
        { paragraphs: "597", url: ccc("__P1O") },
      ],
      scripture: [
        {
          passage: "Luke 1:1–4",
          url: bible("luke/1"),
          note: "Luke's preface describes how the Gospels came to be: earlier accounts, eyewitnesses and ministers of the word, careful investigation, and an orderly account written so that Theophilus might know the certainty of what he had been taught.",
        },
        {
          passage: "Mark 1:1",
          url: bible("mark/1"),
          note: "Mark's first words name his whole book the beginning of the good news of Jesus Christ. The New American Bible's notes explain the “gospel” as the good news of salvation in Jesus, crucified and risen, confessed as Messiah and Son of God.",
        },
        {
          passage: "John 20:30–31",
          url: bible("john/20"),
          note: "John says he has written only some of Jesus' signs, chosen so that readers may believe that Jesus is the Messiah, the Son of God, and have life in his name. Every Gospel selects for a purpose.",
        },
        {
          passage: "John 21:24–25",
          url: bible("john/21"),
          note: "The Gospel's closing words identify the beloved disciple as its witness and add that “we know” his testimony is true. The New American Bible's notes suggest that his writing need not mean by his own hand, and that “we” is the community that preserved his witness.",
        },
        {
          passage: "Matthew 1:1–17",
          url: bible("matthew/1"),
          note: "Matthew's genealogy begins with Abraham and David and is arranged in three sets of fourteen generations. The New American Bible's notes call it probably traditional material that Matthew edited, presenting Jesus as the climax of Israel's history.",
        },
        {
          passage: "Luke 3:23–38",
          url: bible("luke/3"),
          note: "Luke's genealogy runs backward from Jesus to Adam and to God. The New American Bible's notes say that where Matthew stresses Jesus' bond with Israel, Luke stresses his link with all humanity and his divine sonship.",
        },
        {
          passage: "John 2:13–22",
          url: bible("john/2"),
          note: "John places the clearing of the Temple at the start of Jesus' ministry, at the first of three Passovers he mentions; the other Gospels place it in the last week (Mark 11:15–17). Interpreters debate whether it happened once or twice.",
        },
        {
          passage: "Luke 11:1–4",
          url: bible("luke/11"),
          note: "Luke's shorter Our Father. The New American Bible's notes on Matthew 6:9–13 say that both forms reflect the prayer life of the evangelists' churches and that Luke's is probably closer to Jesus' original words.",
        },
        { passage: "Matthew 6:9–13", url: bible("matthew/6") },
        { passage: "Matthew 28:1–10", url: bible("matthew/28") },
        { passage: "Luke 24:1–12", url: bible("luke/24") },
        { passage: "Acts 1:1–3", url: bible("acts/1") },
        { passage: "1 Corinthians 15:1–8", url: bible("1corinthians/15") },
      ],
      documents: ["dei-verbum"],
    },
    resources: [
      "irenaeus-against-heresies-3-1", "irenaeus-against-heresies-3-11", "eusebius-church-history-3", "eusebius-church-history-6", "justin-first-apology",
      "augustine-harmony-of-the-gospels", "muratorian-fragment", "britannica-synoptic-problem", "goodacre-case-against-q", "britannica-gospel-of-thomas",
      "britannica-codex-sinaiticus", "video-barron-historical-jesus", "video-schmitz-start-bible", "ascension-bible-in-a-year", "ca-study-bible",
    ],
    related: [
      "what-is-the-bible", "where-to-start-reading-the-bible", "how-to-read-the-bible", "inspiration-of-scripture", "did-jesus-exist", "who-is-jesus",
      "resurrection", "what-did-jesus-teach", "divine-revelation", "council-of-nicaea",
    ],
  },
];
