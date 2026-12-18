import type { StudiesSubject } from "../studies";

// Subject 14: Ecumenism, Eastern Orthodoxy and World Religions (batch E6). Represents other Christians and other
// religions by their own sources, and identifies the status of every dialogue text: agreed statements of joint
// commissions are not binding teaching of any Church. Cross-links Subject 7's "The Filioque Controversy", Subject 9's
// "The Theology of the Spirit's Procession", Subject 11's "Primacy in Dialogue" and Subject 12's "Prayer and
// Deification in the Christian East" and "The Eastern Catholic Liturgical Traditions" rather than repeating them.
export const ecumenismOrthodoxyReligions: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How the Catholic Church understands its relationship with other Christians and with other religions, and what those communities themselves believe. The subject covers the Catholic principles of ecumenism and how to read dialogue documents; the Orthodox, Oriental Orthodox and Assyrian Churches and the Eastern Catholic Churches; the Protestant traditions; Judaism and Islam; and the theology and practice of interreligious dialogue.",
  prerequisites:
    "Subject 11's lessons on the Church and the papacy. Subject 7's lessons on the councils and the East–West schism give the history.",
  modules: [
    {
      id: "ecumenism",
      title: "Ecumenism: Unitatis Redintegratio and Ut Unum Sint",
      level: "intermediate",
      description: "The Catholic principles of ecumenism, and how to tell an agreed statement from Church teaching.",
      lessons: [
        {
          slug: "catholic-principles-of-ecumenism",
          title: "The Catholic Principles of Ecumenism",
          level: "intermediate",
          intro:
            "The Second Vatican Council's Decree on Ecumenism, Unitatis Redintegratio (1964), committed the Catholic Church to the search for Christian unity. It acknowledged that divisions arose 'often enough' with fault on both sides (3), taught that those baptized in other communities are incorporated into Christ and rightly called Christians (3), and that many elements of sanctification and truth exist outside the visible structure of the Catholic Church. It called prayer and conversion of heart the soul of the ecumenical movement ('spiritual ecumenism', 8), and asked that doctrine be presented in its entirety and clearly, while recalling a 'hierarchy of truths' (11). John Paul II's Ut Unum Sint (1995) called ecumenism an organic part of the Church's life, listed the questions still needing study, such as Scripture and Tradition, the Eucharist, ordination, the Magisterium and Mary (79), and invited other Christians to help find a way of exercising the papal primacy that would serve unity (95).",
          why: "These two documents are the charter for all Catholic ecumenical work, and they are often misread both as indifference to truth and as a call for absorption.",
          outcomes: [
            "What the Council taught about other Christians and their communities",
            "Spiritual ecumenism and the 'hierarchy of truths'",
            "The agenda of Ut Unum Sint and its invitation on the papacy",
            "How the 1993 Directory turns principles into norms",
          ],
          terms: [
            { term: "Subsistit in", meaning: "The Church of Christ “subsists in” the Catholic Church, though many elements of sanctification and truth are found outside its visible structure (Lumen Gentium 8)." },
            { term: "Hierarchy of truths", meaning: "Catholic doctrines vary in their relation to the foundation of the faith (Unitatis Redintegratio 11). It does not mean some doctrines may be denied." },
          ],
          teaching:
            "Council teaching: the Church of Christ subsists in the Catholic Church; other Christians are truly, though imperfectly, in communion with it (Lumen Gentium 8 and 15; Unitatis Redintegratio 3; Catechism 817–819). The CDF's Dominus Iesus (2000) restated that the Church of Christ continues to exist fully only in the Catholic Church. Norms for shared worship and the sacraments are canon law and the Directory (1993), applied by bishops. The goal is visible unity in faith, sacraments and governance, not a federation.",
          resources: [
            { id: "st-ccc-marks", role: "start", section: "Paragraphs 817–822", reviewed: "sections" },
            { id: "unitatis-redintegratio", role: "core", section: "Paragraphs 3, 4, 8 and 11", reviewed: "sections" },
            { id: "ut-unum-sint", role: "primary", section: "Paragraphs 13, 20, 79 and 95", reviewed: "sections" },
            { id: "lumen-gentium", role: "primary", section: "Paragraphs 8 and 15", reviewed: "sections" },
            { id: "st-directory-ecumenism", role: "further", section: "Paragraphs 4–6 (purpose and authority)", reviewed: "sections" },
            { id: "dominus-iesus", role: "further", section: "Paragraph 16", reviewed: "sections" },
          ],
          related: ["are-catholics-christians", "catholic-and-protestant-differences"],
        },
        {
          slug: "reading-dialogue-documents",
          title: "How to Read an Ecumenical Agreement",
          level: "intermediate",
          intro:
            "Since the Council, the Catholic Church has held formal theological dialogues with almost every major Christian body. They produce agreed statements: the Catholic–Orthodox commission's Ravenna (2007) and Chieti (2016) documents; the Lutheran–Catholic commission's From Conflict to Communion (2013); the Joint Declaration on the Doctrine of Justification (1999). These texts have very different weights. Most are the work of a commission of theologians and are published as study documents for the Churches to receive or not. A few, such as the Joint Declaration, were formally affirmed by the Holy See and the Lutheran World Federation. Common declarations signed by a pope and another Church's leader are acts of those leaders, but they too are usually not definitions of doctrine.",
          why: "Readers often quote dialogue texts as if they were Church teaching, or dismiss them as worthless. Both errors come from not asking who wrote a text and who received it.",
          outcomes: [
            "The kinds of dialogue text: agreed statement, study document, joint declaration, common declaration",
            "How to find a document's author, status and reception",
            "Why a joint commission's statement is not binding teaching of either Church",
          ],
          teaching:
            "Only the Church's teaching office can teach with authority for Catholics. Agreed statements of joint commissions are not magisterial teaching; they bind neither Church until and unless they are officially received, and many explicitly say so. The Joint Declaration (1999) was signed by the Pontifical Council and the Lutheran World Federation with an official Catholic response and annex; even so, it records a 'consensus in basic truths' alongside remaining differences. The Bishop of Rome (2024) is a study document of the Dicastery for Promoting Christian Unity summarizing dialogue responses, not a teaching document.",
          resources: [
            { id: "st-chieti-2016", role: "start", section: "Paragraphs 1 and 4 (terms)", reviewed: "sections" },
            { id: "ravenna-document", role: "core" },
            { id: "st-jddj", role: "primary", why: "Read the preamble and section 5 for what the signatories claimed and did not claim." },
            { id: "st-lwf-conflict-communion", role: "primary" },
            { id: "st-bishop-of-rome-2024", role: "further", section: "Introduction: the status of the text", reviewed: "sections" },
            { id: "common-declaration-1965", role: "further", reviewed: "sections" },
          ],
          related: ["what-is-the-magisterium", "what-is-dogma"],
        },
      ],
    },
    {
      id: "christian-east",
      title: "The Christian East: Orthodox, Oriental and Eastern Catholic Churches",
      level: "advanced",
      description: "The Churches of the East, the Eastern Catholic Churches, Palamas and theosis, and the Catholic–Orthodox dialogue on primacy and synodality.",
      lessons: [
        {
          slug: "churches-of-the-east",
          title: "The Orthodox, Oriental Orthodox and Assyrian Churches",
          level: "intermediate",
          intro:
            "Three families of Eastern Churches are not in full communion with Rome. The Assyrian Church of the East did not receive the Council of Ephesus (431). The Oriental Orthodox Churches, the Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara Churches, did not receive Chalcedon (451). The Eastern Orthodox Churches, such as those of Constantinople, Antioch, Russia, Greece, Romania and Serbia, separated from Rome gradually, a break conventionally dated to 1054 and sealed by the crusades. In recent decades, Popes have signed Christological declarations with the Coptic Pope Shenouda III (1973), the Syriac Patriarch Zakka I (1984) and the Assyrian Patriarch Mar Dinkha IV (1994) stating that they share the same faith in Christ despite different formulas. In 2001 the Holy See recognized the validity of the ancient Assyrian Anaphora of Addai and Mari, which has no explicit words of institution, and allowed Assyrian and Chaldean faithful to receive Communion in each other's Churches when necessary.",
          why: "These Churches hold most of the faith Catholics hold, including the apostolic succession and the sacraments, and their separations are the oldest in Christianity.",
          outcomes: [
            "The three families of Eastern Churches and how each separated",
            "What the Christological declarations of 1973, 1984 and 1994 agreed",
            "The significance of the Addai and Mari decision",
          ],
          teaching:
            "Council teaching: the Eastern Churches have true sacraments, above all the priesthood and the Eucharist, and some sharing in the sacraments is possible in suitable circumstances (Unitatis Redintegratio 15; Catechism 838). The Christological declarations are common declarations, not new dogmas, and they say that earlier divisions often arose from differences of terminology and culture. The Addai and Mari guidelines are a decision of the Holy See, approved by the CDF; the provisions on Communion are pastoral and limited.",
          resources: [
            { id: "st-cnewa-eastern-churches", role: "start" },
            { id: "unitatis-redintegratio", role: "core", section: "Paragraphs 14–15", reviewed: "sections" },
            { id: "st-copts-1973", role: "primary", reviewed: "sections" },
            { id: "st-syrians-1984", role: "primary" },
            { id: "st-ccd-assyrian-1994", role: "primary", section: "“Mother of God” and “Mother of Christ”", reviewed: "sections" },
            { id: "st-addai-mari-2001", role: "primary", section: "Section 3 (the anaphora) and the pastoral provisions", reviewed: "sections" },
            { id: "oca-orthodox-faith", role: "further", why: "The Orthodox Church in America's own summary of the Orthodox faith." },
            { id: "bk-ware-orthodox-church", role: "book" },
          ],
          related: ["catholic-and-orthodox-differences", "great-schism"],
        },
        {
          slug: "eastern-catholic-churches-ecclesial",
          title: "The Eastern Catholic Churches: Communion and Ecumenism",
          level: "advanced",
          intro:
            "The Eastern Catholic Churches, such as the Ukrainian Greek Catholic, Maronite, Melkite, Syro-Malabar, Chaldean and Ruthenian Churches, are self-governing (sui iuris) Churches in full communion with the Bishop of Rome, with their own liturgies, law and spiritual traditions. Some never broke communion; most came into union in the sixteenth to nineteenth centuries. The Council's decree Orientalium Ecclesiarum (1964) affirmed that they are of equal dignity with the Latin Church and gave them a special duty of promoting unity with the Orthodox (24). Their existence is also a sensitive point in the dialogue: the Orthodox have objected to 'uniatism', the method of bringing groups of Eastern Christians into union with Rome apart from their Churches. In the Balamand document (1993), the joint commission said that this method of union belongs to the past and cannot be followed today, while affirming the right of the Eastern Catholic Churches to exist and serve their faithful.",
          why: "The Eastern Catholic Churches show that Catholic unity does not require Latin uniformity, and they are both a bridge and a point of tension with Orthodoxy. Their liturgies are studied in Subject 12.",
          outcomes: [
            "What a Church sui iuris is, and the main Eastern Catholic Churches",
            "Orientalium Ecclesiarum on equal dignity and the ecumenical vocation of these Churches",
            "The issue of 'uniatism' and the status of the Balamand document",
          ],
          teaching:
            "Council teaching: the particular Churches of East and West are of equal dignity, and the Eastern Churches have the right and duty to govern themselves by their own disciplines (Orientalium Ecclesiarum 3 and 5). Their law is the Code of Canons of the Eastern Churches (1990). The Balamand document is an agreed statement of the joint commission, not binding teaching, and its reception has been mixed on both sides.",
          resources: [
            { id: "orientalium-ecclesiarum", role: "start", section: "Paragraphs 24 and 30", reviewed: "sections" },
            { id: "st-cnewa-eastern-churches", role: "core" },
            { id: "st-balamand-1993", role: "primary", section: "Paragraphs 3 and 12", reviewed: "sections" },
            { id: "orientale-lumen", role: "further", section: "Paragraph 6", reviewed: "sections" },
          ],
          related: ["catholic-and-orthodox-differences", "what-does-catholic-mean"],
        },
        {
          slug: "palamas-and-theosis",
          title: "Theosis and Gregory Palamas: Essence and Energies",
          level: "advanced",
          intro:
            "The Christian East has always spoken of salvation as theosis, deification: by grace human beings come to share in the divine nature (2 Peter 1:4). Athanasius wrote that the Son of God became man so that we might become God, words the Catechism quotes (460). In the fourteenth century the monk and later Archbishop of Thessalonica Gregory Palamas (1296–1357) defended the hesychast monks of Mount Athos, who claimed to see the uncreated light of Christ's Transfiguration in prayer. Against the Calabrian monk Barlaam, he distinguished God's essence, which remains utterly beyond creatures, from his uncreated energies, by which God is truly present and shared. Councils in Constantinople in 1341 and 1351 endorsed his teaching, and the Orthodox Church venerates him as a saint. Western theologians have often argued that the distinction compromises divine simplicity; others see substantial convergence with Aquinas on grace and deification.",
          why: "The essence–energies distinction is the central theological difference between modern Orthodox and Catholic accounts of God and grace, apart from the papacy and the filioque.",
          outcomes: [
            "What theosis means, and its basis in Scripture and the Fathers",
            "The hesychast controversy and Palamas's distinction of essence and energies",
            "The main Catholic objections and responses, including the argument for convergence with Aquinas",
          ],
          terms: [
            { term: "Theosis", meaning: "Deification: sharing by grace in the life of God (2 Peter 1:4; Catechism 460)." },
            { term: "Energies", meaning: "In Palamite theology, God's uncreated activities, distinct from but inseparable from the divine essence." },
            { term: "Hesychasm", meaning: "From the Greek for stillness: the Eastern monastic tradition of inner prayer, including the Jesus Prayer." },
          ],
          teaching:
            "Catholic teaching affirms deification by grace (Catechism 460, 1988) and divine simplicity (Fourth Lateran Council; First Vatican Council). The Catholic Church has never condemned Palamas. Whether his distinction is compatible with simplicity is a theological question, debated by Catholic and Orthodox scholars; it is not a settled matter of doctrine on the Catholic side. The 1910 Catholic Encyclopedia article on hesychasm is markedly polemical and reflects its period; read it with the St Andrews article. Prayer and deification in the East are introduced in Subject 12.",
          resources: [
            { id: "st-ccc-word-made-flesh", role: "start", section: "Paragraph 460", reviewed: "sections" },
            { id: "st-saet-divine-energies", role: "core", section: "Section 4.3 (Palamas) and the Catholic responses", reviewed: "sections" },
            { id: "st-bible-2peter-1", role: "primary", section: "Verses 3–4: sharing in the divine nature", reviewed: "sections" },
            { id: "orientale-lumen", role: "primary", section: "Paragraph 6", reviewed: "sections" },
            { id: "st-ce-hesychasm", role: "further", section: "Palamas and Barlaam", reviewed: "sections" },
            { id: "st-summa-i-q3", role: "further", section: "Article 7 (simplicity)" },
            { id: "bk-lossky-mystical-theology", role: "book" },
            { id: "bk-williams-ground-union", role: "book" },
          ],
          related: ["what-is-grace", "catholic-and-orthodox-differences"],
        },
        {
          slug: "catholic-orthodox-dialogue",
          title: "Catholics and Orthodox: Primacy, Synodality and the Filioque",
          level: "advanced",
          intro:
            "In 1965 Paul VI and Patriarch Athenagoras lifted the excommunications of 1054. The Joint International Commission for Theological Dialogue, founded in 1979, has since produced documents on the Church and the sacraments (Munich, Bari, Valamo), on uniatism (Balamand) and on authority. At Ravenna (2007) it agreed that primacy and conciliarity exist at the local, regional and universal levels and are interdependent; the Moscow Patriarchate, absent at Ravenna, issued its own position in 2013 that the universal primacy of the Bishop of Rome was one of honor. At Chieti (2016) the commission described synodality and primacy in the first millennium. The other great question, the filioque, was clarified by the Pontifical Council for Promoting Christian Unity in 1995, which explained the Latin doctrine in terms of the Greek tradition.",
          why: "The papacy is the main obstacle to unity with the Orthodox. Knowing exactly what each side holds, and what the dialogue has and has not agreed, is the basis for honest discussion.",
          outcomes: [
            "The history of the official dialogue since 1965",
            "What Ravenna and Chieti agreed, and the Moscow Patriarchate's response",
            "Where the filioque question stands",
          ],
          teaching:
            "Defined Catholic teaching: the Bishop of Rome has a primacy of jurisdiction and, in defined conditions, teaches infallibly (First Vatican Council, Pastor Aeternus). The Orthodox do not accept these definitions. How the primacy is to be exercised is open to discussion (Ut Unum Sint 95). The dialogue documents are agreed statements, not binding teaching; the Moscow statement is the position of one Orthodox Church. The filioque is treated in Subject 7's 'The Filioque Controversy' and Subject 9's 'The Theology of the Spirit's Procession', and the papacy in Subject 11's 'Primacy in Dialogue'.",
          resources: [
            { id: "common-declaration-1965", role: "start", reviewed: "sections" },
            { id: "ravenna-document", role: "core" },
            { id: "st-chieti-2016", role: "core" },
            { id: "mospat-primacy-2013", role: "primary", why: "The Moscow Patriarchate's position, in its own words." },
            { id: "st-pcpcu-filioque-1995", role: "primary" },
            { id: "st-bishop-of-rome-2024", role: "further" },
            { id: "first-without-equals", role: "further", why: "An Orthodox response to papal primacy." },
            { id: "oca-qa-pope-unity", role: "further", why: "An Orthodox priest answers a question about the Pope and Christian unity." },
            { id: "ut-unum-sint", role: "further", section: "Paragraph 95", reviewed: "sections" },
          ],
          related: ["what-is-the-pope", "papal-infallibility", "peter-the-rock"],
        },
      ],
    },
    {
      id: "protestant-traditions",
      title: "Protestant Traditions",
      level: "intermediate",
      description: "The main Protestant families in their own confessions, and the Catholic–Protestant dialogues.",
      lessons: [
        {
          slug: "classical-protestant-traditions",
          title: "Lutheran, Reformed, Anglican and Anabaptist Traditions",
          level: "intermediate",
          intro:
            "The sixteenth-century Reformation produced several families of Churches, each with its own confession. The Lutheran Augsburg Confession (1530) centred on justification by faith. The Reformed tradition of Zwingli and Calvin is summed up in confessions such as Westminster (1646), with a strong emphasis on God's sovereignty and on Scripture as the sole infallible rule. The Church of England's Thirty-Nine Articles (finalized 1571) mixed Reformed teaching on justification (Article XI) with retained bishops and liturgy. The Anabaptists' Schleitheim Confession (1527) rejected infant baptism, oaths and the sword. Methodism, from John Wesley's eighteenth-century revival, adapted the Anglican articles and stressed holiness.",
          why: "Catholics often treat 'Protestantism' as one thing. Its traditions differ deeply among themselves, and each must be understood from its own confessions.",
          outcomes: [
            "The main Protestant families and their founding confessions",
            "Where they agree with Catholic teaching and where they differ",
            "How each understands Scripture, justification, the sacraments and the Church",
          ],
          teaching:
            "Council teaching: Protestant communities retain many elements of the Church, especially Scripture and Baptism, and are used by the Holy Spirit as means of salvation (Unitatis Redintegratio 3); the Council called them 'ecclesial communities' because, in its judgment, they have not preserved the full reality of the Eucharistic mystery (Unitatis Redintegratio 22). The confessions represent the official historic positions of these Churches; individual Churches and members today hold them with varying strictness.",
          resources: [
            { id: "unitatis-redintegratio", role: "start", section: "Paragraph 19", reviewed: "sections" },
            { id: "augsburg-confession", role: "core", why: "The Lutheran confession in its own words." },
            { id: "westminster-confession", role: "primary", why: "The classic Reformed confession." },
            { id: "st-thirty-nine-articles", role: "primary", section: "Article XI (justification)", reviewed: "sections" },
            { id: "schleitheim-confession", role: "primary" },
            { id: "methodist-articles-of-religion", role: "further" },
            { id: "luther-95-theses", role: "further" },
          ],
          related: ["protestant-reformation", "catholic-and-protestant-differences"],
        },
        {
          slug: "evangelical-and-pentecostal",
          title: "Evangelical and Pentecostal Christianity",
          level: "intermediate",
          intro:
            "Evangelicals are a movement across many denominations, defined by an emphasis on the Bible's authority, personal conversion, the cross and active evangelism. The Lausanne Covenant (1974) is a widely accepted global statement of evangelical belief. Baptists, one of the largest evangelical families, practise believers' baptism and congregational independence; the Southern Baptist Convention's Baptist Faith and Message is one confession. Pentecostalism, which began in the early twentieth century, emphasizes baptism in the Holy Spirit and spiritual gifts such as speaking in tongues and healing, and is now among the fastest-growing forms of Christianity, especially in the global South. The Catholic Charismatic Renewal, from 1967, shares some of these emphases within the Catholic Church.",
          why: "Evangelical and Pentecostal Christians are the Protestants most Catholics in many countries meet, and their questions about Scripture, conversion and assurance are the most common in apologetics.",
          outcomes: [
            "What makes a Christian 'evangelical', in evangelicals' own words",
            "The distinctives of Baptist and Pentecostal Christianity",
            "Common ground and differences with Catholic teaching",
          ],
          teaching:
            "Catholic teaching shares with evangelicals faith in the inspiration of Scripture, the Trinity, Christ's divinity and the need for conversion, and differs on Scripture alone, the sacraments, the Church's authority and the role of Mary and the saints. The Catholic Church has dialogued with evangelicals and Pentecostals since the 1970s; these dialogue reports are not binding teaching. Pentecostal statements of faith differ by denomination, so read a Church's own statement before generalizing: the Assemblies of God and the Church of God (Cleveland) agree on the baptism in the Holy Spirit with tongues as its initial evidence but differ on sanctification, and Oneness Pentecostal churches do not accept the doctrine of the Trinity. The Pentecostal tradition page summarizes both statements.",
          resources: [
            { id: "nae-what-is-an-evangelical", role: "start" },
            { id: "lausanne-covenant", role: "core", section: "Sections 2 and 4", reviewed: "sections" },
            { id: "baptist-faith-message", role: "primary" },
            { id: "st-ag-fundamental-truths", role: "primary", section: "Articles 1 and 5–10 (Scripture, salvation, ordinances, the baptism in the Holy Spirit, tongues, sanctification, the Church)", why: "A classical Pentecostal statement in its own words.", reviewed: "sections" },
            { id: "st-cog-declaration-faith", role: "primary", why: "A Holiness Pentecostal statement, showing how Pentecostal churches differ on sanctification.", reviewed: "sections" },
            { id: "st-ccc-faith", role: "further", why: "The Catholic account of faith, for comparison." },
          ],
          related: ["sola-scriptura", "how-are-we-saved"],
        },
        {
          slug: "catholic-protestant-dialogue",
          title: "Catholic–Protestant Dialogue: Justification and Beyond",
          level: "advanced",
          intro:
            "The Catholic–Lutheran dialogue began in 1967. In 1999 the Holy See and the Lutheran World Federation signed the Joint Declaration on the Doctrine of Justification at Augsburg, stating a consensus in basic truths of justification and that the mutual condemnations of the sixteenth century, as described in the Declaration, do not apply to the teaching it sets out. The World Methodist Council, the Anglican Communion and the World Communion of Reformed Churches later associated themselves with it. For the five-hundredth anniversary of the Reformation, the Lutheran–Catholic commission's From Conflict to Communion (2013) told the history together, and in 2016 Pope Francis took part in a joint commemoration in Lund. Ut Unum Sint lists the questions still dividing Catholics and Protestants: Scripture and Tradition, the Eucharist, ordination, the Magisterium and Mary.",
          why: "The Joint Declaration is the most significant ecumenical agreement since the Reformation, and it is often both overstated and dismissed.",
          outcomes: [
            "What the Joint Declaration did and did not claim",
            "The continuing questions listed in Ut Unum Sint 79",
            "Protestant criticisms of the agreement, and Catholic ones",
          ],
          teaching:
            "The Joint Declaration is an agreement officially signed by the Catholic Church and the Lutheran World Federation, but it is not a dogmatic definition. It states that remaining differences are no longer Church-dividing on the points it covers; it does not resolve the questions of the Church, ministry or the sacraments. Some Lutheran theologians rejected it, and the Catholic Church's official response asked for further clarification. Trent's decree on justification remains defined Catholic teaching; the Declaration interprets the condemnations, it does not revoke the decree. Justification itself is studied in Subject 10.",
          resources: [
            { id: "ut-unum-sint", role: "start", section: "Paragraph 79", reviewed: "sections" },
            { id: "st-jddj", role: "core" },
            { id: "st-lwf-conflict-communion", role: "primary" },
            { id: "apology-augsburg-confession", role: "further", why: "Melanchthon's defence of the Lutheran view of justification (1531)." },
            { id: "ca-horn-luther-myths", role: "further", why: "A Catholic apologist corrects common Catholic myths about Luther." },
          ],
          related: ["faith-and-works", "catholic-and-protestant-differences"],
        },
      ],
    },
    {
      id: "judaism-islam",
      title: "Judaism and Islam",
      level: "intermediate",
      description: "The Church and the Jewish people after the Shoah, and Catholic–Muslim relations, with each religion presented in its own sources.",
      lessons: [
        {
          slug: "church-and-jewish-people",
          title: "The Church and the Jewish People",
          level: "intermediate",
          intro:
            "Nostra Aetate 4 (1965) marked a turning point. Recalling the Church's roots in Israel and Paul's teaching that the gifts and the call of God are irrevocable (Romans 11:29), the Council taught that the Jews are not to be presented as rejected or accursed, that Christ's passion cannot be charged against all Jews then living or Jews today, and that the Church deplores antisemitism at any time and by anyone. Later documents developed this teaching: the Commission for Religious Relations with the Jews' We Remember (1998), a reflection on the Shoah and the failure of many Christians; the Pontifical Biblical Commission's study of the Jewish Scriptures in the Christian Bible (2001); and The Gifts and the Calling of God Are Irrevocable (2015), which says the Church does not conduct institutional mission work directed at Jews. In 2000 a group of Jewish scholars issued Dabru Emet, a Jewish statement on Christians and Christianity.",
          why: "The relationship with Judaism is unique among Catholic relations with other religions, because Christianity grew from it and the Church's history includes a long record of contempt and persecution.",
          outcomes: [
            "What Nostra Aetate 4 taught and why it was a turning point",
            "The Church's reflection on the Shoah in We Remember",
            "The present Catholic understanding of the covenant with Israel, in Gifts and Calling",
            "Judaism in its own terms: its principal movements and principles of faith",
          ],
          contentNote: "This lesson and its sources discuss the Holocaust (the Shoah) and the history of Christian anti-Judaism and persecution of Jews.",
          teaching:
            "Council teaching: the Jewish people remain most dear to God, since God does not repent of his gifts or his call (Nostra Aetate 4; Lumen Gentium 16; Catechism 839). Gifts and Calling (2015) is a reflection of the Commission, explicitly not a magisterial document, though it develops Council teaching: Christians confess Christ as the one mediator of salvation, and it does not follow that the Jews are excluded from salvation (36). How these two truths fit together is, the document says, an unfathomable mystery. Dabru Emet is a statement of its Jewish signatories, not of any Jewish body.",
          resources: [
            { id: "nostra-aetate", role: "start", section: "Paragraph 4", reviewed: "sections" },
            { id: "st-ccc-marks", role: "core", section: "Paragraph 839", reviewed: "sections" },
            { id: "st-bible-romans-11", role: "core", section: "Verses 25–32", reviewed: "sections" },
            { id: "st-we-remember-1998", role: "primary", reviewed: "sections" },
            { id: "gifts-and-calling", role: "primary", section: "Paragraphs 36 and 40", reviewed: "sections" },
            { id: "st-pbc-jewish-people", role: "further" },
            { id: "chabad-thirteen-principles", role: "further", why: "Maimonides' principles of Jewish faith, from an Orthodox Jewish source." },
            { id: "mjl-orthodox-judaism", role: "further", why: "The movements of modern Judaism, from a Jewish source." },
            { id: "mjl-reform-judaism", role: "further" },
            { id: "mjl-conservative-judaism", role: "further" },
            { id: "mjl-jews-and-jesus", role: "further", why: "How Jews understand Jesus, in their own words." },
          ],
          related: ["salvation-of-non-christians", "salvation-history"],
        },
        {
          slug: "islam-and-catholic-muslim-relations",
          title: "Islam and Catholic–Muslim Relations",
          level: "intermediate",
          intro:
            "Nostra Aetate 3 says the Church regards Muslims with esteem: they adore the one God, creator of heaven and earth, who has spoken to humanity; they honor Jesus as a prophet and his virgin mother Mary, and await the day of judgment. It asks Christians and Muslims to forget the past and work together for justice and peace. Islam teaches the absolute oneness of God (tawhid), the prophethood of Muhammad as the seal of the prophets, and the Qur'an as God's word; it denies that Jesus is God's Son and, in most interpretations, that he was crucified (Qur'an 4:157). In 2007, after Benedict XVI's Regensburg lecture, 138 Muslim scholars wrote to Christian leaders in A Common Word, proposing love of God and neighbor as common ground. In 2019 Pope Francis and the Grand Imam of Al-Azhar, Ahmad Al-Tayyeb, signed the Document on Human Fraternity in Abu Dhabi.",
          why: "Islam is the world's second-largest religion, and Catholic–Muslim relations shape peace and religious freedom in many countries.",
          outcomes: [
            "What the Council and the Catechism teach about Muslims",
            "The central beliefs of Islam, from Muslim sources, and where they differ from Christian faith",
            "A Common Word and the Document on Human Fraternity: what they say and their status",
          ],
          teaching:
            "Council teaching: Muslims, professing to hold the faith of Abraham, adore with Christians the one, merciful God (Lumen Gentium 16; Catechism 841). The Church does not thereby accept the Qur'an as revelation or Muhammad as a prophet. The Document on Human Fraternity is a joint declaration of two religious leaders, not a magisterial definition; its sentence that the diversity of religions is 'willed by God' prompted questions, and Pope Francis explained at a general audience on 3 April 2019 that God permits the diversity of religions (the scholastics' “permissive will”). A Common Word is a letter of its Muslim signatories.",
          resources: [
            { id: "nostra-aetate", role: "start", section: "Paragraph 3", reviewed: "sections" },
            { id: "st-ccc-marks", role: "core", section: "Paragraph 841", reviewed: "sections" },
            { id: "quran-112", role: "primary", why: "The Qur'an's short chapter on God's oneness." },
            { id: "quran-4-157", role: "primary" },
            { id: "quran-4-171", role: "primary" },
            { id: "seekers-4-157", role: "further", why: "A Muslim scholar's explanation of Qur'an 4:157." },
            { id: "st-a-common-word", role: "further", section: "Love of God; love of the neighbour", reviewed: "sections" },
            { id: "st-human-fraternity-2019", role: "further", reviewed: "sections" },
            { id: "st-francis-audience-2019-04-03", role: "further", why: "Pope Francis explains the document's sentence on the diversity of religions.", reviewed: "sections" },
            { id: "yaqeen-inimitable-quran", role: "further", why: "A Muslim account of why the Qur'an is held to be inimitable." },
          ],
          related: ["catholics-and-muslims", "muhammad-and-the-quran"],
        },
      ],
    },
    {
      id: "religions-and-dialogue",
      title: "Other Religions and Interreligious Dialogue",
      level: "intermediate",
      description: "Nostra Aetate, the religions of Asia, and the theology of dialogue and of the salvation of non-Christians.",
      lessons: [
        {
          slug: "interreligious-dialogue",
          title: "Nostra Aetate and the Theology of the Religions",
          level: "intermediate",
          intro:
            "Nostra Aetate (1965) begins from what humanity shares: all peoples ask the same questions about life, evil, death and what lies beyond. It speaks of Hinduism's contemplation of the divine mystery, of Buddhism's recognition of the inadequacy of this changing world, and says the Church rejects nothing that is true and holy in these religions, which often reflect a ray of that truth which enlightens all (2), while it proclaims Christ, the way, the truth and the life. Dialogue and Proclamation (1991) distinguished four forms of dialogue: of life, of action, of theological exchange and of religious experience (42), and held that dialogue and proclamation are both part of the Church's mission and not interchangeable (77). Theologians have since debated how other religions relate to salvation, using the categories of exclusivism, inclusivism and pluralism. For the sixtieth anniversary, three dicasteries published A Journey of Hope (2026), which traces the development of dialogue under successive popes and restates that dialogue accompanies and enriches the explicit proclamation of Christ but does not replace it.",
          why: "In a religiously plural world, Catholics need to know both what the Church affirms in other religions and why it still proclaims Christ as the one Savior.",
          outcomes: [
            "Nostra Aetate's account of Hinduism, Buddhism and other religions",
            "The four forms of dialogue, and dialogue's relation to proclamation",
            "The debate about the religions and salvation, and the CDF's interventions",
            "Hinduism and Buddhism described by their own adherents",
          ],
          teaching:
            "Church teaching: Christ is the one universal mediator of salvation; those who without fault do not know the Gospel but seek God sincerely and try to do his will can attain salvation by grace (Lumen Gentium 16; Catechism 843, 846–848; Dominus Iesus 22). The CDF has rejected the view that other religions are complementary ways of salvation equal to the Church (Dominus Iesus; notification on Jacques Dupuis, 2001). The International Theological Commission's study (1997) is theological reflection, not magisterial teaching; it considers that religions may, as such, exercise a certain salvific function, despite their ambiguity (84). A Journey of Hope (2026) is a note of three dicasteries approved by Pope Leo XIV. The SEP entry presents the philosophical pluralist position, for example John Hick's, on its own terms.",
          resources: [
            { id: "nostra-aetate", role: "start", section: "Paragraphs 1, 2 and 5", reviewed: "sections" },
            { id: "st-ccc-marks", role: "core", section: "Paragraphs 843 and 846–848", reviewed: "sections" },
            { id: "st-dialogue-and-proclamation", role: "primary", section: "Paragraphs 42 and 77", reviewed: "sections" },
            { id: "st-ddf-journey-of-hope-2026", role: "primary", section: "Section II: Dialogue and Proclamation in the post-conciliar development", reviewed: "sections" },
            { id: "dominus-iesus", role: "primary", section: "Paragraph 22", reviewed: "sections" },
            { id: "st-cdf-dupuis", role: "primary", section: "Paragraph 1", reviewed: "sections" },
            { id: "st-itc-world-religions", role: "further", section: "Paragraphs 10 and 84", reviewed: "sections" },
            { id: "haf-hinduism-basics", role: "further", why: "Hinduism described by the Hindu American Foundation." },
            { id: "lionsroar-branches", role: "further", why: "The branches of Buddhism, from a Buddhist magazine." },
            { id: "ati-god-idea", role: "further", why: "A Theravada Buddhist monk on Buddhism and the idea of God." },
          ],
          related: ["do-all-religions-lead-to-god", "salvation-of-non-christians"],
        },
      ],
    },
  ],
};
