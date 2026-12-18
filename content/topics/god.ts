// Learn › What Catholics Believe: God and the Holy Trinity.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const god: Topic[] = [
  {
    slug: "who-is-god",
    core: 3,
    title: "God",
    question: "Who is God?",
    alsoKnownAs: ["The one God", "Divine nature"],
    category: "beliefs",
    keywords: ["God", "one God", "monotheism", "Creator", "I AM", "YHWH", "God is love", "what is God like"],
    summary:
      "Catholics believe there is only one God, the Creator of everything that exists. God revealed his name to Moses as “I am who I am,” showing that he alone simply is, without beginning or end. He is truth and faithfulness itself, and, as St. John wrote, “God is love.” Christians believe this one God is Father, Son, and Holy Spirit.",
    // NE3 Batch 1 (2026-12-12): deepened to the NE3 standard. Sources and wording checks: docs/evidence/ne3-batch-1.md.
    explanation: [
      "What the Church teaches: belief in one God is the foundation of the Creed. It is rooted in God's revelation to Israel, summed up in the prayer that begins “Hear, O Israel” (Deuteronomy 6:4). The Church professes that God is one, the Creator of all things, and that this one God is Father, Son and Holy Spirit (CCC 200–202). This is a dogma of faith.",
      "The name God gave: at the burning bush, God sends Moses to free Israel from slavery and reveals his name, “I AM WHO AM” (Exodus 3:14, Douay-Rheims). The name is both a gift and a reminder that God is infinitely beyond what we can understand (CCC 206). Yet he reveals it while acting to save, so it tells Israel not only that God is, but that he is faithful and near. God is always faithful and true; his word can be trusted (CCC 214–215).",
      "Why there can be only one God: reason points the same way as revelation. St. Thomas Aquinas argues that God is not one being among many but infinitely perfect. If there were two such beings, something would have to distinguish them; whatever one had and the other lacked would mean that the other was not infinitely perfect after all (Summa Theologiae I, q. 11, a. 3). That is philosophical reasoning. The Church's faith that God is one rests on his revelation, and the two agree.",
      "Abraham: in the Bible, God is first known not as the conclusion of an argument but as the one who calls, promises and keeps his word. Genesis tells how God called Abraham to leave his homeland, promising that through him every family on earth would be blessed (Genesis 12:1–3), and then bound himself to Abraham by covenant (Genesis 15; 17). Abraham's response, trust and obedience, is the Bible's first great picture of faith (CCC 59–60, 145–146).",
      "Moses and the covenant: after the Exodus, God makes Israel his people at Mount Sinai and describes himself to Moses as compassionate and generous, patient with his people, and overflowing with faithful love (Exodus 34:6). The Catechism reads these words as God revealing himself as rich in mercy, truth and faithfulness (CCC 210–214). Israel's faith in one God is covenant faith: loyalty to the God who rescued it.",
      "The Shema in its setting: the Hebrew of Deuteronomy 6:4 is short and can be read in more than one way: that the LORD alone is Israel's God, or that the LORD is one. In its setting it calls Israel to undivided loyalty and to love the LORD with the whole heart, soul and strength (Deuteronomy 6:5). The later chapters of Isaiah, which speak to Israel in exile in Babylon (Isaiah 48:20), say the further point outright: there is no God besides the LORD (Isaiah 45:5). Scholars debate how and when Israel's worship of the LORD alone became this explicit denial that any other god exists. Catholics see in that history God teaching his people step by step (CCC 53).",
      "What God is like: because God is not a thing within the world, we speak of him by analogy, starting from creatures, and every likeness falls short. The Fourth Lateran Council taught that “between Creator and creature no similitude can be expressed without implying an even greater dissimilitude” (CCC 43). So the tradition names God's attributes partly by saying what he is not. God is simple: he has no parts, so his wisdom, goodness and being are not three things in him but one. God is eternal: not a very long time, but life without beginning, end or succession. God is unchanging, not because he is inert, but because he lacks nothing and so cannot become more than he is (Aquinas, Summa Theologiae I, qq. 3, 9–10). He is “the fullness of Being and of every perfection, without origin and without end” (CCC 213).",
      "Creator of all, freely and out of love: God did not need the world. He created it freely, out of love and goodness and according to his wisdom, not from any material that already existed (CCC 293–296). Of all visible creatures only human beings are made “to the image of God” (Genesis 1:27, Douay-Rheims), so each person “is not just something, but someone” (CCC 357). The dignity of every human life rests here.",
      "God is love: St. John does not reach these words by speculation but by looking at what God has done: the Father sent his only Son into the world to bring us life (1 John 4:9), and so “God is love” (1 John 4:8, 16). The Catechism sees here the deepest truth about God: “God himself is an eternal exchange of love, Father, Son and Holy Spirit, and he has destined us to share in that exchange” (CCC 221). See “What is the Trinity?”.",
      "For your life: the Catechism draws out what believing in one God means: knowing his greatness and majesty, living in thanksgiving, recognizing the unity and true dignity of every person, using created things well, and trusting God in every circumstance, even adversity (CCC 222–227). It closes with St. Teresa of Ávila's prayer: “God alone is enough.”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "199–227", url: ccc("__P16") },
        { paragraphs: "42–43", url: ccc("__PC") },
        { paragraphs: "59–60", url: ccc("__PG") },
        { paragraphs: "293–296", url: ccc("__P19") },
        { paragraphs: "356–357", url: ccc("__P1B") },
      ],
      scripture: [
        {
          passage: "Genesis 1:1–2:4",
          url: bible("genesis/1"),
          note: "Historical and literary context: Genesis opens with one God who creates everything by his word, in order and without struggle. The sun and moon appear only as lights that God makes and sets in the sky (Genesis 1:14–18); the Book of Wisdom later criticizes those who took such lights for gods (Wisdom 13:2). Explicit teaching: human beings, male and female, are made in God's image (Genesis 1:27).",
        },
        {
          passage: "Genesis 12:1–3",
          url: bible("genesis/12"),
          note: "God's call of Abraham begins the story of the covenant people. God is known here through a call and a promise, and the promise already reaches beyond Israel to every family on earth.",
        },
        {
          passage: "Exodus 3:13–15",
          url: bible("exodus/3"),
          note: "At the burning bush God gives Moses his name, “I am who I am,” as he sends him to free Israel. Explicit teaching: the God of the patriarchs is the one who now acts to save. Catholic reflection has long found here a pointer to God as the one who simply is (CCC 213).",
        },
        {
          passage: "Exodus 34:6–7",
          url: bible("exodus/34"),
          note: "God's own description of himself, given to Moses after Israel's sin with the golden calf: compassionate, generous, patient and faithful. Later books of the Old Testament repeat it often.",
        },
        {
          passage: "Deuteronomy 6:4–5",
          url: bible("deuteronomy/6"),
          note: "The Shema, still prayed daily by Jews. In context it is a call to covenant loyalty and wholehearted love of the one God of Israel. Jesus calls it the first commandment (Mark 12:29–30).",
        },
        {
          passage: "Isaiah 45:5–7",
          url: bible("isaiah/45"),
          note: "Addressed to Israel in exile. Explicit teaching: there is no other God; the LORD alone made light and darkness. The clearest Old Testament statement that the gods of the nations are not gods at all.",
        },
        {
          passage: "1 John 4:7–16",
          url: bible("1john/4"),
          note: "John calls Christians to love one another because “God is love”, and he grounds that claim in what God did in sending his Son. Explicit teaching, which the Church reads in the light of the Trinity (CCC 221).",
        },
      ],
    },
    resources: ["ca-one-true-god", "video-schmitz-why-god-loves-you", "video-barron-who-is-god", "aquinas-summa-i-q11"],
    related: ["what-is-the-trinity", "who-is-jesus", "problem-of-evil", "does-god-exist", "divine-revelation"],
  },
  {
    slug: "what-is-the-trinity",
    core: 4,
    title: "The Holy Trinity",
    question: "What is the Trinity?",
    alsoKnownAs: ["Holy Trinity", "Triune God", "Blessed Trinity"],
    category: "beliefs",
    keywords: ["Trinity", "three persons", "one God", "Father Son and Holy Spirit", "three in one", "consubstantial", "Godhead"],
    summary:
      "The Trinity is the central mystery of the Christian faith: there is one God in three persons, the Father, the Son, and the Holy Spirit. Christians do not believe in three gods. Each person is fully God, and the three are really distinct from one another in their relationships: the Son is begotten of the Father, and the Holy Spirit proceeds.",
    // NE3 Batch 1 (2026-12-12): deepened to the NE3 standard. Sources and wording checks: docs/evidence/ne3-batch-1.md.
    explanation: [
      "What the Church teaches: Christians are baptized in the name of the Father, the Son, and the Holy Spirit (Matthew 28:19). The Catechism calls the Trinity “the central mystery of Christian faith and life,” the source of all the other mysteries of faith (CCC 234). That God is one in three persons is a dogma of faith.",
      "One nature, three persons: the Church uses two different words for two different questions. “Nature” (also called substance or essence) answers what God is; “person” answers who. There is one divine nature, and the Father, the Son and the Holy Spirit are three persons (CCC 252). The persons do not divide the one divinity among themselves: each of them is God whole and entire (CCC 253). The Father is not a third of God.",
      "What makes them distinct: they are really distinct, not as three separate beings, but in their relations to one another (CCC 254–255). The Father begets, the Son is begotten, the Holy Spirit proceeds. “Father” and “Son” are names of relation, as a father is a father only of his child. In everything else the three are one.",
      "The Trinity is a mystery in the strict sense: we could never discover it by reason alone. God revealed it by sending his Son and the Holy Spirit (CCC 237). It is not a contradiction, because God is not one and three in the same respect: he is one in nature and three in persons.",
      "God is love: Scripture says that “God is love” (1 John 4:8). Christians have long reflected that love in its fullest form needs one who loves, one who is loved, and the love between them; St. Augustine wrote, “there are three things: he that loves, and that which is loved, and love” (On the Trinity 8.10.14). So God's love does not depend on his creating a world to love: the Father loved the Son before the world was made (John 17:24), and the tradition sees the Holy Spirit as the love between them. This is a reflection on what God has revealed, not a proof that reason could reach on its own. The Catechism says it simply: “God himself is an eternal exchange of love, Father, Son and Holy Spirit” (CCC 221).",
      "Not three gods: “We do not confess three Gods, but one God in three persons” (CCC 253). Three human beings share a human nature but are three beings, each with a separate existence, mind and will. The divine persons are not like that: they have one being, one knowledge, one will and one activity, and “the whole divine economy is the common work of the three divine persons” (CCC 258). In the fourth century St. Gregory of Nyssa answered exactly this objection: every action of God is one, “communicated from the Father through the Son to the Spirit” (On “Not Three Gods”).",
      "Not three roles: some early Christians, wishing to protect God's oneness, taught that Father, Son and Spirit are only three names or modes of one person, like one actor wearing three masks. The Church rejected this view, often called modalism or Sabellianism. Early in the third century Tertullian said that its teacher Praxeas “put to flight the Paraclete, and he crucified the Father” (Against Praxeas 1). The Gospels show the three at the same moment and in relation to one another: at Jesus' baptism the Son is baptized, the Spirit descends and the Father speaks (Luke 3:21–22); the Son prays to the Father and promises that the Father will send the Spirit as a second Advocate (John 14:16).",
      "Not parts, and not a lesser God: comparisons help only so far. A three-leafed clover or an egg suggests three parts making up one whole, but each divine person is the whole God. Water, ice and steam suggest one thing in three successive states, which is modalism again. Nor are the Son and the Spirit lesser gods: the Council of Nicaea (325) confessed the Son “consubstantial” with the Father (CCC 242), and the Council of Constantinople (381) confessed the Spirit worshiped and glorified with the Father and the Son (CCC 245). Even St. Augustine, whose images of the Trinity drawn from the human mind became classic, ended his great work asking that anything in it “of my own” be pardoned (On the Trinity 15.28.51).",
      "How the teaching developed: the first Christians were baptized in the name of the Father, the Son and the Holy Spirit and worshiped Jesus as Lord long before there were technical terms for this faith. Early in the fourth century Arius, a priest of Alexandria, taught that the Son was a creature: “we say that the Son has a beginning, but that God is without beginning,” he wrote (letter to Eusebius of Nicomedia, in Theodoret, Ecclesiastical History 1.4). The Council of Nicaea answered in 325 that the Son is “consubstantial” with the Father. When others then denied that the Holy Spirit is God, the Council of Constantinople in 381 confessed him “the Lord and giver of life” (CCC 245). St. Basil distinguished ousia, the one divine being, from hypostasis, a distinct person (Letter 236.6), and the Latin West spoke of one substantia and three personae. The Church “had to develop her own terminology” (CCC 251). Catholics hold that the words were new but the faith they protect was the apostles' own; the evidence is set out in “Is the Trinity in the Bible?” and “What happened at the Council of Nicaea?”.",
      "Why the word person: St. Augustine admitted that no word is adequate here; the Church says “three persons,” he wrote, “not that it might be [completely] spoken, but that it might not be left [wholly] unspoken” (On the Trinity 5.9.10). A divine person is not a separate individual in the modern sense, with a mind of its own. St. Thomas Aquinas explains that in God a person is a relation that subsists, a relation that is itself fully God (Summa Theologiae I, q. 29, a. 4).",
      "One work, three persons: everything God does in the world, the three persons do together, yet each in his own way (CCC 258–259). The Father sends; the Son is sent and becomes man; the Spirit is sent into our hearts. Paul puts it in one breath: when the time had fully come, God sent his Son, born of a woman, and then sent the Spirit of his Son into our hearts, so that we call God “Abba,” Father (Galatians 4:4, 6). The Trinity is not a puzzle far away from us; it is how God has saved us.",
      "For your life: Christians are baptized into the name of the Trinity and become God's adopted children (Galatians 4:5–7). Through Christ, and in the one Spirit, we can come before the Father (Ephesians 2:18), which is why Christian prayer, and above all the Mass, is offered to the Father, through the Son, in the Holy Spirit. Jesus promised that he and the Father would come and live in those who love him (John 14:23), and the goal of all God's work is our entry “into the perfect unity of the Blessed Trinity” (CCC 260). The Catechism closes its teaching on the Trinity with the prayer of St. Elizabeth of the Trinity: “O my God, Trinity whom I adore, help me forget myself entirely” (CCC 260).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "232–260", url: ccc("__P17") },
        { paragraphs: "221", url: ccc("__P16") },
      ],
      scripture: [
        {
          passage: "Matthew 28:19",
          url: bible("matthew/28"),
          note: "The risen Jesus sends the apostles to baptize in the name of the Father, the Son and the Holy Spirit. The NABRE's own scholarly notes single it out as probably the plainest statement of Trinitarian belief in the New Testament. The Church reads the single “name” as a sign of the one God (CCC 233).",
        },
        {
          passage: "2 Corinthians 13:13",
          url: bible("2corinthians/13"),
          note: "Paul closes his letter by naming the Lord Jesus Christ, God (the Father), and the holy Spirit side by side as the source of every gift. It is a blessing, not a definition, yet it already joins the three in one prayer, as the Church still does in greeting the people at Mass (CCC 249).",
        },
        {
          passage: "Luke 3:21–22",
          url: bible("luke/3"),
          note: "Jesus' baptism: the Son prays, the Spirit descends, the Father speaks. Explicit narrative, which Christians have long read as a revelation of the three persons together (CCC 535–536).",
        },
        {
          passage: "Galatians 4:4–7",
          url: bible("galatians/4"),
          note: "Paul's summary of salvation: the Father sends the Son to make us his children, and sends the Spirit of his Son so that we can call him “Abba.” Each person acts, and the result is our adoption.",
        },
        {
          passage: "Ephesians 2:18",
          url: bible("ephesians/2"),
          note: "Through Christ, Jew and Gentile alike can come before the Father in the one Spirit: the pattern of all Christian prayer.",
        },
        {
          passage: "John 14:16–26",
          url: bible("john/14"),
          note: "At the Last Supper Jesus speaks of the Father, of himself, and of a second Advocate whom the Father will send in his name. He promises that he and the Father will come and live in those who love him.",
        },
      ],
      documents: ["nicaea-325", "constantinople-381"],
    },
    resources: ["ca-explaining-the-trinity", "ca-early-church-trinity", "video-ciy-36-trinity", "video-barron-trinity-sermon", "basil-letter-236", "theodoret-ecclesiastical-history-1"],
    related: ["who-is-god", "who-is-the-holy-spirit", "divinity-of-jesus", "trinity-in-scripture", "council-of-nicaea"],
  },
  {
    slug: "trinity-in-scripture",
    core: 4,
    title: "The Trinity in Scripture",
    question: "Is the Trinity in the Bible?",
    alsoKnownAs: ["Biblical basis of the Trinity"],
    category: "beliefs",
    keywords: ["Trinity in the Bible", "is the Trinity biblical", "word Trinity not in the Bible", "Father Son and Holy Spirit", "Matthew 28:19", "2 Corinthians 13:13", "John 1:1", "one God three persons", "Godhead", "Shema", "Trinity before Nicaea", "early Church Trinity", "Theophilus"],
    summary:
      "The word “Trinity” does not appear in the Bible, but Catholics believe the truth it names is revealed there. Scripture teaches that there is only one God, and it also presents the Father, the Son, and the Holy Spirit as each truly God and as distinct from one another. The Church later developed precise terms, such as “person” and “substance,” to express faithfully what Scripture reveals.",
    explanation: [
      "One God: Israel's great confession is the Shema, which proclaims that the Lord is Israel's God and that the Lord alone is God (Deuteronomy 6:4), and Jesus repeats it as the first commandment (Mark 12:29). Christians do not believe in three gods.",
      "The Son: John's Gospel opens by saying that the Word existed in the beginning, was with God, and was God (John 1:1). After the Resurrection, Thomas confesses Jesus as his Lord and his God (John 20:28). See “Is Jesus truly God?”",
      "The Holy Spirit: Peter tells Ananias that in lying to the Holy Spirit he has lied not to people but to God (Acts 5:3–4). Jesus promises to send the Spirit as another Advocate who will teach the disciples (John 14:16, 26). See “Who is the Holy Spirit?”",
      "Father, Son, and Spirit together: Jesus sends the apostles to baptize in the name (singular in the Greek) of the Father, the Son, and the Holy Spirit (Matthew 28:19). The Catechism reads the single name as a sign of the one God: Christians are baptized “not in their names,” for there is only one God (CCC 233). The grammar alone does not prove it, but the verse sets the Son and the Spirit beside the Father in Baptism. Paul blesses the Corinthians with the grace of the Lord Jesus Christ, the love of God, and the fellowship of the Holy Spirit (2 Corinthians 13:13), words the Church still uses at Mass (CCC 249).",
      "Revealed in Christ: the Catechism says God left “traces of his Trinitarian being” in creation and the Old Testament, but his inmost being as Trinity was “inaccessible to reason alone or even to Israel's faith” before the Incarnation and the sending of the Spirit (CCC 237).",
      "God's Word: the Old Testament does not teach that God is three persons, but it speaks of God's Word, his Wisdom and his Spirit in ways the New Testament takes up. God creates by speaking (Genesis 1:3), and a psalm says that God's word and breath brought the heavens and everything in them into being (Psalm 33:6). God's word goes out and accomplishes his will, as rain makes the earth fruitful (Isaiah 55:10–11). In these texts the word is God's own powerful speech, not a second person beside him. John's Gospel takes up this language, beginning “In the beginning was the Word” as Genesis begins “In the beginning,” and then says what no Old Testament writer had said: “the Word was God,” and the Word became flesh (John 1:1, 14).",
      "God's Wisdom: Proverbs pictures Wisdom as a woman who was with God before creation, at his side as he made the world (Proverbs 8:22–31). The Book of Wisdom calls her a brightness shining from eternal light and the image of God's goodness (Wisdom 7:26), and Sirach has Wisdom pitch her tent in Israel (Sirach 24:8), then identifies her with the Law of Moses (Sirach 24:23). In their own setting these are poems that personify God's wisdom; they do not describe a second divine person. The New Testament applies the same language to Christ: Hebrews calls him the radiance of God's glory (Hebrews 1:3), and John says the Word came to live among us, using a Greek verb that literally means to pitch a tent (John 1:14). In the fourth century the Arians read Proverbs 8:22 in its Greek form, which Athanasius quotes as “The Lord has created me a beginning of His ways,” as proof that the Son is a creature; St. Athanasius answered that such texts speak of the Son as he became man, not of his divine being (Against the Arians 2.1, 2.11).",
      "God's Spirit: in the Old Testament the spirit (ruah, breath or wind) of God is his life-giving power and presence. It moves over the waters at creation (Genesis 1:2), gives life to every creature (Psalm 104:30), rests on prophets and kings (1 Samuel 16:13; Isaiah 11:2), and is promised for the future, when God will pour out his spirit on all people (Joel 3:1). Isaiah even speaks of Israel causing grief to God's holy spirit (Isaiah 63:10). These texts do not yet present the Spirit as a distinct person. The New Testament, which quotes Joel at Pentecost (Acts 2:17), reveals him as one: see “Who is the Holy Spirit?”.",
      "How Christians later read these passages: some Old Testament texts have long been read by Christians as hints of the Trinity, among them God's “Let us make” at the creation of human beings (Genesis 1:26) and the three visitors Abraham welcomes when the LORD appears to him (Genesis 18:1–3). Around 180, St. Irenaeus read “Let Us make man” as the Father speaking to his “hands,” the Son and the Spirit (Against Heresies 4.20.1). These are later Christian readings, not the original sense of the texts. Jewish interpreters have explained the plural in other ways; Rashi, for example, explains that God consulted his heavenly household, the angels, before creating human beings (Rashi on Genesis 1:26), and the Catechism itself speaks only of “traces” of the Trinity in the Old Testament (CCC 237). St. Gregory of Nazianzus described the pattern in 380: “The Old Testament proclaimed the Father openly, and the Son more obscurely. The New manifested the Son, and suggested the Deity of the Spirit” (Oration 31.26).",
      "The Shema and Jesus: Paul, a Jew who prayed the Shema, restates it with Christ inside it: for Christians there is one God, the Father, the source and goal of everything, and one Lord, Jesus Christ, through whom everything, ourselves included, came to be (1 Corinthians 8:6). In the Greek Bible Paul's readers used, the Shema calls God “one Lord” (kyrios heis, Deuteronomy 6:4). Paul gives the title “one Lord” to Jesus and gives him a part in creation, while insisting that only one God exists (1 Corinthians 8:4). The NABRE's note observes that the verse rephrases Israel's confession of one God and is the oldest passage in the New Testament to give Jesus a role in creation. It is not yet the language of Nicaea, but it is the faith Nicaea set out to protect.",
      "Words for the mystery: to articulate this faith, the Church “had to develop her own terminology” with terms such as “substance,” “person,” and “relation” (CCC 251), especially at the Councils of Nicaea (325) and Constantinople (381). Jews, Muslims, Jehovah's Witnesses, and Latter-day Saints read these passages differently; their views are set out below. This page does not rely on the longer wording of 1 John 5:7–8 that some older translations contain; modern Catholic translations such as the NABRE mention only three witnesses on earth: the Spirit, the water, and the blood.",
      "Before Nicaea: the faith defined at Nicaea in 325 was confessed long before it. The Didache, an early Christian manual often dated to the late first century, tells Christians to “baptize into the name of the Father, and of the Son, and of the Holy Spirit” (Didache 7). Around 180, St. Theophilus of Antioch gives the earliest surviving use of the Greek word trias (“triad”), naming God, his Word, and his Wisdom; the standard English translation renders it “the Trinity, of God, and His Word, and His wisdom” (To Autolycus 2.15). The word may already have been in use before him. Theophilus's terms are not yet the later technical vocabulary. The Latin trinitas appears soon after in Tertullian, who early in the third century defended “the mystery of the dispensation... which distributes the Unity into a Trinity, placing in their order the three Persons — the Father, the Son, and the Holy Ghost” (Against Praxeas 2). The precise formulation, one God in three distinct persons sharing one divine nature, was worked out at the Councils of Nicaea (325) and Constantinople (381) (CCC 245–256). Early writers did not always speak with that later precision, but faith in Father, Son, and Spirit as the one God did not begin at Nicaea.",
      "Second-century witnesses: around 110, St. Ignatius of Antioch, on his way to martyrdom in Rome, urged Christians to stand firm “in the Son, and in the Father, and in the Spirit” (Letter to the Magnesians 13), and called Christ “God existing in flesh” (Letter to the Ephesians 7). Around 155, St. Justin Martyr told the emperor that Christians worship the Father, the Son and “the prophetic Spirit” (First Apology 6). Around 180, St. Irenaeus summed up the faith the Church had received from the apostles: “in one God, the Father Almighty,” “in one Christ Jesus, the Son of God, who became incarnate for our salvation,” and “in the Holy Spirit” (Against Heresies 1.10.1). Their language was not yet precise. Justin could say that Christians hold the Son “in the second place, and the prophetic Spirit in the third” (First Apology 13). Scholars debate whether he meant only an order (the Father as source) or a lower rank; after Arius, later writers took care to say that the order is one of origin, not of degrees of divinity. (This paragraph summarizes historical evidence, not Church teaching.)",
    ],
    teaching: {
      catechism: [
        { paragraphs: "232–237, 245, 249–256", url: ccc("__P17") },
      ],
      scripture: [
        {
          passage: "Deuteronomy 6:4",
          url: bible("deuteronomy/6"),
          note: "The Shema: Israel's confession that the LORD alone is its God. Christians pray it too; it is the reason the doctrine of the Trinity is never a belief in three gods.",
        },
        { passage: "Matthew 28:16–20", url: bible("matthew/28") },
        {
          passage: "John 1:1–14",
          url: bible("john/1"),
          note: "John's prologue echoes the first words of Genesis and the Old Testament poems about Wisdom (the NABRE note says so), then goes beyond them: the Word was with God, was God, and became flesh. Explicit teaching on the Son's divinity.",
        },
        { passage: "John 14:16–26", url: bible("john/14") },
        { passage: "Acts 5:1–4", url: bible("acts/5") },
        { passage: "2 Corinthians 13:13", url: bible("2corinthians/13") },
        {
          passage: "Psalm 33:6",
          url: bible("psalms/33"),
          note: "In its setting, a hymn praising God the Creator, who made the heavens by his word and his breath. The Catechism reads the word and the breath as traces of the Word and the Spirit (CCC 703); that is a Christian reading in the light of Christ, not the psalm's original sense.",
        },
        {
          passage: "Proverbs 8:22–31",
          url: bible("proverbs/8"),
          note: "Wisdom, pictured as a woman, speaks of being with God before creation. Originally a poetic personification of God's wisdom. The New Testament applies Wisdom language to Christ; in the fourth century this passage was at the center of the Arian controversy.",
        },
        {
          passage: "Wisdom 7:24–27",
          url: bible("wisdom/7"),
          note: "Wisdom as a brightness shining from God's eternal light and the image of his goodness. Hebrews 1:3 describes the Son in very similar words.",
        },
        {
          passage: "Sirach 24:1–23",
          url: bible("sirach/24"),
          note: "Wisdom pitches her tent in Israel, and Sirach identifies her with the Law of Moses (verse 23). John 1:14 uses the same image: the Word came to live among us, literally to pitch his tent.",
        },
        {
          passage: "Genesis 1:26–27",
          url: bible("genesis/1"),
          note: "God says, Let us make human beings in our image. Many Fathers read the plural as a hint of the Trinity; Jewish interpreters read it differently, for example as God taking counsel with his heavenly household, the angels (Rashi). The text itself does not settle the question; the Christian reading is interpretation, not the original sense.",
        },
        {
          passage: "Joel 3:1–2",
          url: bible("joel/3"),
          note: "A prophetic promise that God will pour out his spirit on all people. Peter quotes it at Pentecost (Acts 2:17), when the risen Jesus, having received the promised Spirit from the Father, pours him out on the disciples (Acts 2:33).",
        },
        {
          passage: "1 Corinthians 8:4–6",
          url: bible("1corinthians/8"),
          note: "Paul's restatement of the Shema around Christ: one God, the Father, and one Lord, Jesus Christ, through whom everything came to be. Explicit teaching that Jesus shares in the work of creation, within Jewish monotheism.",
        },
      ],
      documents: [],
    },
    resources: ["ca-explaining-the-trinity", "ca-early-church-trinity", "didache", "theophilus-to-autolycus-2", "tertullian-against-praxeas", "video-barron-meaning-of-trinity", "video-akin-trinity-scripture", "video-cal-trinity-objections", "ignatius-magnesians", "irenaeus-against-heresies-1-10", "irenaeus-against-heresies-4-20", "athanasius-against-arians-2", "vid-the-holy-trinity-explained"],
    related: ["what-is-the-trinity", "divinity-of-jesus", "who-is-the-holy-spirit", "who-is-god"],
    debate: {
      catholicPosition: {
        summary:
          "The Catholic Church professes one God in three really distinct persons, Father, Son, and Holy Spirit, each of whom is God whole and entire; the persons are distinguished by their relations of origin, not by dividing the one divine nature (CCC 253–255). This is a dogma of faith, revealed in Scripture and defined in terms developed at the councils of Nicaea and Constantinople.",
        authority: "dogma",
      },
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Magnesians 13 (about 110)",
          note: "Christians are to stand firm “in the Son, and in the Father, and in the Spirit.”",
          url: "https://www.newadvent.org/fathers/0105.htm",
        },
        {
          name: "St. Justin Martyr",
          work: "First Apology 6 and 13 (about 155)",
          note: "Christians worship the Father, the Son and the prophetic Spirit; chapter 13 shows how early language was not yet precise.",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies 1.10.1 and 4.20.1 (about 180)",
          note: "The apostolic faith in Father, Son and Spirit; the Son and the Spirit as God's “hands” in creation.",
          url: "https://www.newadvent.org/fathers/0103110.htm",
        },
        {
          name: "St. Gregory of Nazianzus",
          work: "Oration 31.26 (380)",
          note: "Why the Trinity was revealed gradually: the Father openly in the Old Testament, the Son in the New, and the Spirit now dwelling among us.",
          url: "https://www.newadvent.org/fathers/310231.htm",
        },
      ],
      perspectives: [
        {
          tradition: "jehovahs-witnesses",
          position:
            "Jehovah's Witnesses teach that God, Jehovah, is not a Trinity. Jesus “was created by Jehovah God before everything else,” which is why he is called “the firstborn of all creation,” and the holy spirit is “God's power in action, his active force,” not a person. They translate John 1:1 as “the Word was a god.”",
          arguments: [
            {
              id: "firstborn-of-creation",
              claim: "Scripture calls Jesus the firstborn of all creation (Colossians 1:15), so he is a creature.",
              response:
                "The next verse says that all things in heaven and on earth were created in him (Colossians 1:16), placing the Son on the Creator's side. Catholics read “firstborn” as a title of preeminence, as when God calls Israel his firstborn son (Exodus 4:22).",
              authority: "apologetic-argument",
              standing: "Firstborn can mean the one born first or the one who holds the rank and inheritance of the first (Psalm 89:27; compare Exodus 4:22). Jehovah's Witnesses read Colossians 1:15 in the first sense; Catholics and other Christians read it in the second, noting that the next verse says that in him all things were created. The surrounding text, not the word alone, decides the meaning.",
              verses: ["Colossians 1:15"],
            },
            {
              id: "john-1-1-a-god",
              claim: "John 1:1 should read “the Word was a god.”",
              response:
                "Most translations render the final clause of John 1:1 as saying that the Word was God, and the Gospel ends with Thomas confessing Jesus as his Lord and his God (John 20:28). A second, lesser god would also conflict with Scripture's insistence that there is only one God (Deuteronomy 6:4).",
              authority: "apologetic-argument",
              reply: { objection: "In Greek, the word for God in the last clause of John 1:1 has no article, so it should be translated as “a god,” as Jehovah's Witnesses' New World Translation does.", response: "In Greek a predicate noun placed before the verb often lacks the article without becoming indefinite, and John uses the word for God without the article elsewhere of the one God (for example John 1:6, 18). Most Greek scholars, of many traditions, read the clause as saying what the Word is: he has the nature of God, while remaining distinct from the Father. A Jewish monotheist like John would hardly speak of a second, lesser god." },
              standing: "The grammatical question is real, and scholars discuss how best to render the clause in English. Nearly all translations, Catholic, Orthodox and Protestant, render it “the Word was God.” The decisive question is how the whole Gospel presents Jesus, including Thomas's confession “My Lord and my God” (John 20:28).",
              verses: ["John 1:1"],
              ask: ["John 1:1 a god", "The Word was a god", "New World Translation John 1:1"],
            },
          ],
          sources: ["jw-trinity", "jw-who-is-jesus", "jw-holy-spirit", "jw-john-1-1"],
        },
        {
          tradition: "islam",
          position:
            "The Qur'an affirms God's absolute oneness: “He is Allah—One ˹and Indivisible˺ … He has never had offspring, nor was He born” (Qur'an 112). It addresses Christians directly: “do not say, ‘Trinity.’ Stop!—for your own good. Allah is only One God. Glory be to Him! He is far above having a son!” (Qur'an 4:171).",
          arguments: [
            {
              id: "son-not-god",
              claim: "Calling Jesus the Son of God, or speaking of three, compromises God's oneness.",
              response:
                "Christians agree that God is one and do not confess three gods (CCC 253). “Son” does not mean that God had offspring in a physical sense; it names an eternal relation within the one God (CCC 254–255).",
              authority: "apologetic-argument",
              standing: "Islam and Christianity both affirm that God is one and reject belief in a god who has a consort or physical offspring (Qur'an 112). They differ on whether the one God has revealed himself as Father, Son and Holy Spirit; Christians believe this from the life and teaching of Jesus, and Muslims believe the Qur'an rejects it.",
            },
          ],
          sources: ["quran-112", "quran-4-171", "quran-5-116"],
        },
        {
          tradition: "judaism",
          position:
            "Judaism's central confession is the Shema: “Hear O' Israel, the Lord is our God, the Lord is One.” Maimonides teaches that “this God is one. He is not two or more, but one, unified in a manner which [surpasses] any unity that is found in the world” (Mishneh Torah, Foundations of the Torah 1:7). Jews do not accept Jesus as divine.",
          arguments: [
            {
              id: "shema-one-god",
              claim: "The Shema teaches that God is one, which excludes any plurality in God.",
              response:
                "Christians pray the same Shema; Jesus himself called it the first commandment (Mark 12:29). Catholic teaching holds that God's oneness is not numerical sameness of persons but the unity of one divine nature, which the Trinity does not divide (CCC 253–254). Catholics also acknowledge that this understanding of God was revealed fully only in Christ and was “inaccessible to … Israel's faith” before the Incarnation (CCC 237).",
              authority: "apologetic-argument",
              reply: { objection: "Saying that three persons are one God is still a plurality the Shema does not allow; the Hebrew Bible never speaks of God in this way.", response: "Catholics agree that the Hebrew Bible does not teach the Trinity explicitly and that the doctrine was revealed in Christ (CCC 237). They see preparations for it, such as God's Word, Wisdom and Spirit acting with divine power (Psalm 33:6; Proverbs 8:22–31), while acknowledging that Jewish readers interpret these as attributes of the one God rather than distinct persons. The Christian claim rests finally on faith in Jesus, not on the Hebrew Bible alone." },
              standing: "Jews and Christians both confess the Shema. Whether the one God can be three persons is decided not by the Shema itself but by whether God has revealed himself in Jesus and the Spirit, which Christians believe and Jews do not.",
              verses: ["Deuteronomy 6:4"],
            },
          ],
          sources: ["mjl-shema", "sefaria-mt-foundations-1-7"],
        },
        {
          tradition: "latter-day-saints",
          position:
            "The Church of Jesus Christ of Latter-day Saints teaches that God the Father, Jesus Christ, and the Holy Ghost make up the Godhead and are “three separate beings”: “The Father and the Son have tangible bodies of flesh and bones, and the Holy Ghost is a personage of spirit.” They are “one in purpose and doctrine.” Latter-day Saints hold that the true doctrine of the Godhead was lost in the apostasy and restored through Joseph Smith.",
          variations:
            "Latter-day Saints and Jehovah's Witnesses both reject the Trinity, but for different reasons: Witnesses hold that only the Father is God, while Latter-day Saints hold that Father, Son, and Holy Ghost are three distinct divine beings.",
          arguments: [
            {
              id: "three-separate-beings",
              claim: "The Father, Son, and Holy Ghost are separate beings, united in purpose.",
              response:
                "Catholic teaching agrees that the three are really distinct, but holds that they are one God, not three: each is “that supreme reality, viz., the divine substance, essence or nature” (CCC 253). Scripture insists there is only one God (Deuteronomy 6:4; Isaiah 45:5). In 2001 the Congregation for the Doctrine of the Faith judged the difference so great that it does not recognize Latter-day Saint baptism as valid.",
              authority: "doctrine",
              reply: { objection: "The First Vision showed the Father and the Son as two personages, and Jesus prayed to the Father; they cannot be one being.", response: "Catholics agree that the Father and the Son are really distinct; Jesus prays to the Father, and the Father is not the Son. The question is whether they are two gods or one God in distinct persons. The New Testament, written by Jews who held that there is only one God, applies to Jesus the titles and worship of the one God of Israel (John 1:1; John 20:28; Philippians 2:6–11), which Catholics take to show that he is the one God, not a second being." },
              standing: "The Church of Jesus Christ of Latter-day Saints teaches that the members of the Godhead are “three separate beings,” “one in purpose and doctrine,” and that the Father and the Son have bodies of flesh and bones [cite:lds-godhead]. This differs from the creeds at the level of what God is, which is why the Catholic Church does not regard Latter-day Saint baptism as valid. The disagreement rests on competing sources of revelation, not only on the interpretation of the Bible.",
              ask: ["Three separate beings", "Godhead three separate beings"],
            },
            {
              id: "father-has-a-body",
              claim: "God the Father has a glorified physical body (Doctrine and Covenants 130:22).",
              response:
                "Catholics believe that God is spirit (John 4:24), indeed “pure spirit” (CCC 370), and that only the Son took a human body, at the Incarnation (CCC 461–463).",
              authority: "doctrine",
              standing: "The difference here comes from distinct sources of revelation: Latter-day Saints rely on Doctrine and Covenants 130:22, while Catholics hold that God is pure spirit, as the Bible and the whole Christian tradition teach. Bible passages about God's hand or face are read by Catholics, Orthodox and Protestants alike as figures of speech.",
              verses: ["John 4:24"],
            },
          ],
          sources: ["lds-godhead", "lds-articles-of-faith", "lds-dc-130"],
        },
      ],
    },
  },
  {
    slug: "who-is-the-holy-spirit",
    core: 4,
    title: "The Holy Spirit",
    question: "Who is the Holy Spirit?",
    alsoKnownAs: ["Paraclete", "Advocate", "Holy Ghost", "Spirit of truth"],
    category: "beliefs",
    keywords: ["Holy Spirit", "Holy Ghost", "Paraclete", "Advocate", "Pentecost", "third person", "Spirit of God"],
    summary:
      "The Holy Spirit is the third person of the Holy Trinity: truly God, worshiped and glorified together with the Father and the Son. Jesus promised to send the Spirit as an Advocate who would remain with his disciples, and the Spirit came upon them at Pentecost. The Spirit awakens faith, makes Christ present in the Church, and makes us children of God.",
    // NE3 Batch 1 (2026-12-12): deepened to the NE3 standard. Sources and wording checks: docs/evidence/ne3-batch-1.md.
    explanation: [
      "The name: “Spirit” translates the Hebrew word ruah, meaning breath or wind. Jesus also called the Spirit the Paraclete, literally “he who is called to one's side” (CCC 692), and the Spirit of truth (John 14:16–17).",
      "The Spirit is a person, not an impersonal force: the Church professes that “with the Father and the Son he is worshipped and glorified” (Nicene Creed; CCC 685). The Spirit whom the Father has sent into our hearts, the Spirit of his Son, “is truly God” (CCC 689). This is a dogma of faith.",
      "Pentecost: at Pentecost the apostles were all filled with the Holy Spirit (Acts 2:4) and began to proclaim the Gospel. The Spirit continues to act through Scripture, the sacraments, prayer, and the gifts he gives.",
      "The Spirit and faith: the Spirit is the one who first awakens faith in us (CCC 683). Through him we can call God “Abba,” Father (Romans 8:15). “No one can say ‘Jesus is Lord’ except by the Holy Spirit” (CCC 683, quoting 1 Corinthians 12:3).",
      "In the Old Testament: the spirit of God is first his life-giving breath and power. It moves over the waters at creation (Genesis 1:2) and renews the face of the earth (Psalm 104:30). It comes upon leaders and prophets: Samuel anoints David, and the spirit of the LORD comes upon him with power (1 Samuel 16:13); Isaiah foresees a king from Jesse's line on whom the spirit of the LORD will rest (Isaiah 11:2), and a messenger anointed by the spirit to bring good news to those who suffer (Isaiah 61:1). The prophets promise more: God will put his own spirit within his people and give them a new heart (Ezekiel 36:26–27), and pour out his spirit on all people (Joel 3:1). In their own setting these texts speak of God's power and presence, not yet of a distinct divine person; the Catechism calls this the time of the promises, when the joint mission of the Word and the Spirit “remains hidden, but it is at work” (CCC 702).",
      "Fulfilled in Jesus: in the synagogue at Nazareth Jesus reads Isaiah's words, “The Spirit of the Lord is upon me,” and says they are fulfilled in him (Luke 4:18–21). At Pentecost Peter quotes Joel (Acts 2:17) and explains that the risen Jesus, having received the promised Spirit from the Father, has poured him out (Acts 2:33). Christians read the Old Testament promises in this light.",
      "A person, in the New Testament: Jesus calls the Spirit a second Advocate (John 14:16), one like himself, who will teach and remind the disciples (John 14:26) and testify to Jesus (John 15:26). In Acts the Spirit speaks (Acts 13:2); Paul says that the Spirit intercedes for us (Romans 8:26) and can be grieved (Ephesians 4:30). These are the acts of someone, not something. The Spirit is also distinct from the Father, from whom he proceeds, and from the Son, who sends him (John 15:26).",
      "Truly God, in the New Testament: lying to the Holy Spirit is lying to God (Acts 5:3–4). Paul calls the Christian's body the Holy Spirit's temple (1 Corinthians 6:19), and a temple belongs to God alone. Jesus sends his disciples to baptize in the one name of the Father, the Son and the Holy Spirit (Matthew 28:19), and Paul joins the three in one blessing (2 Corinthians 13:13).",
      "The Council of Constantinople (381): after Nicaea, some Christians accepted that the Son is God but held that the Spirit was a creature; they were called Pneumatomachi, “fighters against the Spirit.” St. Basil defended the Church's ancient way of giving glory to the Father “with the Son together with the Holy Ghost” (On the Holy Spirit 1.3). St. Gregory of Nazianzus asked: “Is the Spirit God? Most certainly. Well then, is He Consubstantial? Yes, if He is God” (Oration 31.10). The Council of Constantinople in 381 condemned “the Semi-Arians or Pneumatomachi” (canon 1) and confessed the Spirit as the holy one, the Lord and giver of life, proceeding from the Father and worshiped and glorified together with the Father and the Son (CCC 245). The creed does not call the Spirit “God” or “consubstantial” in so many words; it confesses his divinity by giving him the divine title “Lord” and the worship owed to God alone. (This paragraph summarizes historical evidence, not Church teaching.)",
      "From the Father, and the Son: three questions meet here. The history: the creed of 381 says that the Spirit proceeds “from the Father,” echoing John 15:26 (CCC 247). The words “and the Son” (filioque) first appear in a creed at the regional Council of Toledo in 589 and spread in the West; around 810 Pope Leo III accepted the teaching but would not add the words to the creed, and they were first sung in the creed at a papal Mass in 1014. The addition: Eastern Christians object that the creed of an ecumenical council was changed without the agreement of the whole Church. The theology: Orthodox Christians hold that the Father is the eternal source of the Spirit, as he is of the Son, and the Orthodox Church in America's catechism calls the filioque an addition to doctrine that Orthodoxy cannot accept (The Orthodox Faith: Holy Spirit). The Catholic Church teaches that the Eastern “from the Father through the Son” and the Western “from the Father and the Son” are a legitimate complementarity that does not affect the identity of faith (CCC 248). In 2003 the North American Orthodox-Catholic Theological Consultation, whose agreed statement The Filioque: A Church-Dividing Issue? is the source of the history above, recommended that each side stop calling the other's tradition on this point heretical, and noted that the Spirit's divinity is common dogma while the manner of his origin still awaits full ecumenical resolution. Its statement is a recommendation to the Churches, not a binding decision of either. The Advanced Catholic Studies lesson on the filioque, under Go deeper, gathers these sources. See also “Why did Catholics and Orthodox split?”.",
      "For your life: everyone who lets God's Spirit lead them is a child of God, Paul says (Romans 8:14). The Spirit is given in Baptism and Confirmation, makes the Christian a temple of God, prays within us when we do not know what to ask for (Romans 8:26), and gives his gifts and fruits; see “What are the gifts of the Holy Spirit?”.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "683–686", url: ccc("__P1Y") },
        { paragraphs: "687–688", url: ccc("__P1Z") },
        { paragraphs: "689–690", url: ccc("__P20") },
        { paragraphs: "691–693", url: ccc("__P21") },
        { paragraphs: "702–716", url: ccc("__P22") },
        { paragraphs: "243–248", url: ccc("__P17") },
      ],
      scripture: [
        {
          passage: "John 14:15–26",
          url: bible("john/14"),
          note: "At the Last Supper Jesus promises a second Advocate, the Spirit of truth, who will remain with the disciples, teach them and remind them of his words. The Spirit is spoken of as someone who acts, like Jesus himself.",
        },
        {
          passage: "John 15:26",
          url: bible("john/15"),
          note: "Jesus says the Spirit comes from the Father, and that he himself will send him. The creed's words about the Spirit proceeding from the Father come from this verse, which is at the center of later discussion of the filioque (CCC 246–248).",
        },
        {
          passage: "Acts 2:1–4",
          url: bible("acts/2"),
          note: "Pentecost, fifty days after Passover: the Spirit comes on the disciples, and Peter explains it with the prophet Joel (Acts 2:17–21). Explicit narrative of the Spirit's sending.",
        },
        {
          passage: "Romans 8:14–16",
          url: bible("romans/8"),
          note: "Paul's teaching on adoption: the Spirit makes us God's children and bears witness that we are. The Spirit's work is personal and intimate, not an impersonal force.",
        },
        { passage: "Acts 5:3–4", url: bible("acts/5") },
        {
          passage: "Genesis 1:1–2",
          url: bible("genesis/1"),
          note: "Over the waters at creation moves the ruah of God, which can be translated “wind” (as in the NABRE) or “spirit.” In context it is God's power at work in creation. Christians later read it as a trace of the Holy Spirit (CCC 703), a reading in the light of Christ.",
        },
        {
          passage: "Ezekiel 36:26–27",
          url: bible("ezekiel/36"),
          note: "Spoken to Israel in exile: God promises a new heart and his own spirit within his people. The Catechism counts it among the prophecies that directly concern the sending of the Spirit (CCC 715).",
        },
        {
          passage: "Joel 3:1–2",
          url: bible("joel/3"),
          note: "The promise that God will pour out his spirit on all people: sons and daughters, old and young, even servants. Quoted by Peter at Pentecost (Acts 2:17).",
        },
        {
          passage: "Isaiah 61:1–2",
          url: bible("isaiah/61"),
          note: "A prophet anointed by the spirit of the LORD to bring good news to those who suffer. Jesus reads it in Nazareth and declares it fulfilled (Luke 4:16–21): explicit New Testament use of an Old Testament text.",
        },
      ],
      documents: ["dominum-et-vivificantem", "constantinople-381"],
    },
    resources: ["ca-who-is-the-holy-spirit", "ca-divinity-of-the-holy-spirit", "video-schmitz-holy-spirit-does", "video-ciy-97-holy-spirit", "basil-on-the-holy-spirit"],
    related: ["what-is-the-trinity", "who-is-jesus", "what-is-the-church", "gifts-of-the-holy-spirit", "trinity-in-scripture", "great-schism"],
    debate: {
      catholicPosition: {
        summary:
          "The Holy Spirit is the third person of the Holy Trinity, truly God, consubstantial with the Father and the Son: “with the Father and the Son he is worshipped and glorified” (CCC 685, 689). The Spirit is a person who acts, not an impersonal power.",
        authority: "dogma",
      },
      fathers: [
        {
          name: "St. Basil the Great",
          work: "On the Holy Spirit 1.3 (about 375)",
          note: "Defends giving glory to the Father “with the Son together with the Holy Ghost,” the honor owed to God alone.",
          url: "https://www.newadvent.org/fathers/3203.htm",
        },
        {
          name: "St. Gregory of Nazianzus",
          work: "Oration 31.10 and 31.26 (380)",
          note: "“Is the Spirit God? Most certainly”; and why the Spirit's divinity was made fully clear only after Christ.",
          url: "https://www.newadvent.org/fathers/310231.htm",
        },
      ],
      perspectives: [
        {
          tradition: "jehovahs-witnesses",
          position:
            "Jehovah's Witnesses teach that “the holy spirit is God's power in action, his active force,” and that it is not a person. They note that the Bible refers to God's spirit as his “hands,” “fingers,” or “breath” and compares it to water, which they take to show its impersonal nature.",
          arguments: [
            {
              id: "spirit-is-a-force",
              claim: "The Bible calls the spirit God's hand, finger, or breath, so it is a force God uses, not a person.",
              response:
                "Scripture also describes the Spirit acting as only a person can: the Spirit teaches and reminds the disciples (John 14:26), speaks (Acts 13:2), can be lied to (Acts 5:3), and can be grieved (Ephesians 4:30). Figurative images do not make the Spirit impersonal, any more than calling God a rock makes him a stone.",
              authority: "apologetic-argument",
              standing: "Scripture uses images of breath, wind and power for the Spirit, as Jehovah's Witnesses note. Catholics point to texts in which the Spirit speaks, teaches, can be grieved and is named alongside the Father and the Son (John 14:26; Acts 13:2; Ephesians 4:30; Matthew 28:19), and hold that these describe a person, not an impersonal force.",
            },
            {
              id: "1-john-5-7-added",
              claim: "The words about “the Father, the Word, and the Holy Ghost” in 1 John 5:7 (King James Version) were added later, so the Trinity has no real biblical support.",
              response:
                "Catholics agree that those words are a later addition; the NABRE does not include them, and the Church does not rely on them. It points instead to passages such as Matthew 28:19, which joins Father, Son, and Spirit in one name, and Acts 5:3–4, where lying to the Holy Spirit is described as lying not to people but to God.",
              authority: "apologetic-argument",
              standing: "Catholics agree that the words known as the Johannine Comma are not part of the original Greek text of 1 John 5:7, and modern Catholic translations omit them. The doctrine of the Trinity does not depend on them.",
            },
          ],
          sources: ["jw-holy-spirit"],
        },
      ],
    },
  },
  // F3D Checkpoint 4 (2026-12-01): the gifts and fruits of the Holy Spirit and charisms. Sources checked on
  // 2026-12-01: CCC 799–801, 1830–1832, 1936–1937, 2003; Lumen Gentium 12 (vatican.va). Awaiting theological review.
  {
    slug: "gifts-of-the-holy-spirit",
    title: "Gifts of the Holy Spirit and Charisms",
    question: "What are the gifts of the Holy Spirit?",
    alsoKnownAs: ["Seven gifts of the Holy Spirit", "Fruits of the Holy Spirit", "Charisms", "Spiritual gifts"],
    category: "beliefs",
    keywords: ["gifts of the Holy Spirit", "seven gifts", "wisdom understanding counsel fortitude knowledge piety fear of the Lord", "fruits of the Holy Spirit", "charisms", "spiritual gifts", "what is my spiritual gift", "talents", "1 Corinthians 12", "Galatians 5"],
    summary:
      "The Holy Spirit gives Christians seven gifts, wisdom, understanding, counsel, fortitude, knowledge, piety and fear of the Lord, which make us ready to follow his promptings, and his fruits, such as love, joy and peace, grow in our lives. He also gives charisms, particular graces for building up the Church and serving others, which are always to be used in love and tested by the Church's discernment.",
    explanation: [
      "The seven gifts: permanent dispositions that make us docile to the promptings of the Holy Spirit (CCC 1830). They are wisdom, understanding, counsel, fortitude, knowledge, piety and fear of the Lord; they belong in their fullness to Christ and complete the virtues of those who receive them (CCC 1831; Isaiah 11:1–2). Confirmation strengthens them; see “What is Confirmation?”.",
      "The fruits: perfections the Spirit forms in us as the first fruits of eternal glory. The Church's tradition lists twelve: charity, joy, peace, patience, kindness, goodness, generosity, gentleness, faithfulness, modesty, self-control and chastity (CCC 1832; Galatians 5:22–23).",
      "Charisms: special graces, extraordinary or simple and humble, given for the good of the Church, of other people and of the world (CCC 799, 2003; 1 Corinthians 12:4–11). Paul names gifts such as teaching, serving, encouraging, generosity and mercy (Romans 12:6–8). They are received with gratitude and used in charity, “the true measure of all charisms” (CCC 800).",
      "Talents and vocation: natural abilities are also God's gifts, given unequally so that we share them with one another (CCC 1936–1937). A charism is a grace of the Spirit for others, not simply a talent, though God often works through our talents. Your vocation, the way of life God calls you to, is a further question; see “How do I discover what God is calling me to do?”.",
      "Discernment and humility: no charism is exempt from being referred to the Church's pastors, whose task is not to quench the Spirit but to test everything and hold fast to what is good (CCC 801; Lumen Gentium 12). Love matters more than any gift (1 Corinthians 13). Unusual feelings or experiences are not, by themselves, a sign of a special gift; if experiences trouble you, talk with a priest, and with a doctor where your health may be involved.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1830–1832", url: ccc("__P67") },
        { paragraphs: "799–801", url: ccc("__P28") },
        { paragraphs: "2003", url: ccc("__P6Z") },
        { paragraphs: "1936–1937", url: ccc("__P6P") },
      ],
      scripture: [
        { passage: "Isaiah 11:1–3", url: bible("isaiah/11") },
        { passage: "Galatians 5:22–23", url: bible("galatians/5") },
        { passage: "1 Corinthians 12:4–11", url: bible("1corinthians/12") },
        { passage: "Romans 12:6–8", url: bible("romans/12") },
        { passage: "1 Corinthians 13", url: bible("1corinthians/13") },
      ],
      documents: ["lumen-gentium"],
    },
    resources: ["video-ascension-confirmation-effects", "video-schmitz-holy-spirit-does"],
    related: ["who-is-the-holy-spirit", "confirmation", "virtues", "serving-in-your-parish", "discovering-your-vocation", "pentecost"],
  },
];
