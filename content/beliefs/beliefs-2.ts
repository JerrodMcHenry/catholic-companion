import type { BeliefText, NewResource } from "./types";

export const beliefs: BeliefText[] = [
  {
    slug: "scripture-and-tradition",
    title: "Scripture and Sacred Tradition",
    short:
      "How Christians from the apostles to Vatican II have understood the written Word and the living handing on of the faith, and where they still differ.",
    question: "Did the first Christians rely on the Bible alone, or on Scripture and Tradition together?",
    intro: [
      "Every Christian receives the faith from someone. The question this page traces is how that handing on works: whether the Bible is the only sure rule by which everything else is judged, or whether the apostles' teaching also lives on in the Church's worship, creeds and teaching, as Catholics and Orthodox hold. The answer has a long history, and each stage left evidence that can still be read.",
      "This page follows that history in order. For what Tradition means in Catholic teaching, see [Sacred Tradition](/topic/what-is-sacred-tradition); for the arguments over Scripture alone, see [Sola Scriptura](/topic/sola-scriptura); and for how the books of the Bible were gathered, copied and translated, see [How We Got the Bible](/learn/scripture/how-we-got-the-bible). Here the focus is on what each generation actually said and did.",
    ],
    scripture: {
      paragraphs: [
        "The New Testament was written inside a community that already believed. Paul's letters, the oldest Christian writings we have (roughly the 50s and early 60s), keep using the vocabulary of receiving and handing on that Jewish teachers used for passing on teaching. He reminds the Corinthians of the gospel he passed to them, which he had himself received: \"For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures\" (1 Corinthians 15:3, King James Version). Most scholars think the verses that follow preserve an early creedal summary older than the letter itself.",
        "Paul also tells the Thessalonians to \"hold the traditions which ye have been taught, whether by word, or our epistle\" (2 Thessalonians 2:15, King James Version), and the Pastoral Letters picture a chain of teachers: what Timothy heard from Paul he is to commit to faithful people who will teach others (2 Timothy 2:2). Readers differ on what these passages prove. Catholics and Orthodox see in them an apostolic teaching larger than any single letter, entrusted to a living community. Many Protestants agree that the apostles taught orally but hold that what God intended the whole Church to keep was later written down. Both readings start from the same fact: before there was a New Testament, there was a Church listening to the apostles.",
      ],
      passages: [
        { ref: "1 Corinthians 11:2", why: "Paul praises the Corinthians for keeping the teachings (\"ordinances\" in the King James Version) as he delivered them, using the language of handing on." },
        { ref: "1 Corinthians 15:3–8", why: "Paul passes on a summary of the gospel that he himself received, an example of tradition already at work inside Scripture." },
        { ref: "2 Thessalonians 2:15", why: "Apostolic teaching came \"by word\" as well as by letter; the classic text for both sides of the debate." },
        { ref: "2 Timothy 2:2", why: "Teaching is entrusted to reliable people who will pass it on in turn: several generations of transmission in one verse." },
        { ref: "2 Timothy 3:14–17", why: "Scripture is inspired and equips the believer; Protestants read it as teaching Scripture's sufficiency, Catholics as teaching its inspiration and usefulness." },
        { ref: "Acts 2:42", why: "The first community held to the apostles' teaching, the fellowship, the breaking of bread and the prayers, the elements later Christians called Tradition." },
      ],
    },
    earliest: [
      {
        date: "about AD 50–65",
        source: "Paul's letters",
        text: "The earliest Christian documents already speak of a received teaching (1 Corinthians 11:2, 11:23 and 15:3) that the apostle passes on by preaching, visits and letters. Whether every part of that oral teaching was later written down is not something the letters themselves settle.",
        kind: "apostolic",
      },
      {
        date: "about 180",
        source: "Irenaeus of Lyons, Against Heresies 1.10 and 3.3–3.4",
        text: "Facing Gnostic teachers who claimed secret traditions and read Scripture in their own way, Irenaeus summarized the public \"rule of truth\" held by churches from Gaul to the East, and argued that the true tradition could be checked in churches founded by the apostles, listing the bishops of Rome as an example. He used Tradition to defend the Scriptures' true sense, not to add to them.",
        kind: "evidence",
        resource: "irenaeus-against-heresies-1-10",
      },
      {
        date: "about 200",
        source: "Tertullian, The Prescription Against Heretics",
        text: "Tertullian set out a short rule of faith, much like a creed, and argued that heretics had no right to argue from the Scriptures at all, because the Scriptures belong to the churches that received them from the apostles. The work shows the rule of faith functioning as the key for reading Scripture, roughly a century before the creed of Nicaea.",
        kind: "evidence",
        resource: "tertullian-prescription",
      },
      {
        date: "about 375",
        source: "Basil the Great, On the Holy Spirit 27 (section 66)",
        text: "Defending a form of praise to the Holy Spirit, Basil wrote: \"Of the beliefs and practices whether generally accepted or publicly enjoined which are preserved in the Church some we possess derived from written teaching; others we have received delivered to us in a mystery by the tradition of the apostles\" (Basil, On the Holy Spirit 27). His examples are mostly liturgical: the sign of the cross, praying toward the east, the words of the Eucharistic prayer, the baptismal renunciations.",
        kind: "evidence",
        resource: "basil-on-the-holy-spirit",
      },
      {
        date: "about 393–419",
        source: "African councils and the recognition of the canon",
        text: "Regional councils at Hippo and Carthage listed the books read in church as Scripture, and bishops elsewhere issued similar lists. Christians held that the Church did not make these books inspired but recognized them by their apostolic origin and long use in worship, a process told in [How We Got the Bible](/learn/scripture/how-we-got-the-bible).",
        kind: "evidence",
        resource: "council-of-carthage-419",
      },
      {
        date: "434",
        source: "Vincent of Lérins, Commonitorium 2",
        text: "Vincent granted that the canon of Scripture is complete and sufficient in itself, then asked why Church tradition is still needed. His answer: because heretics read the same Scriptures in conflicting ways. To find the true sense, he proposed holding \"that faith which has been believed everywhere, always, by all\" (Vincent of Lérins, Commonitorium 2). He also allowed for real growth in understanding, as long as it was growth of the same faith.",
        kind: "evidence",
        resource: "vincent-commonitorium",
      },
    ],
    development: [
      {
        date: "about 1100–1450",
        title: "Medieval theologians and the sufficiency of Scripture",
        text: "Medieval teachers called theology the study of the sacred page and generally held that Scripture, read with the Fathers and the creeds, contained the whole faith. In the 14th and 15th centuries some writers, such as William of Ockham and Jean Gerson, discussed truths held by the Church that are not explicit in Scripture, and the authority of popes and councils became bitterly contested during the Great Western Schism. Historians such as Heiko Oberman have described two medieval strands, one seeing Tradition as Scripture rightly interpreted and one allowing an oral source alongside it; this is a scholar's framework, not a settled consensus.",
        kind: "development",
      },
      {
        date: "1517–1530s",
        title: "The Reformers' appeal to Scripture alone",
        text: "Martin Luther, asked at the Diet of Worms in 1521 to recant, said he could not unless convinced by Scripture or clear reason, since popes and councils had erred. Sola scriptura, Scripture alone, became a Reformation principle: Scripture is the only infallible rule by which all Church teaching must be tested. The magisterial Reformers still honored the ancient creeds and the early Fathers as faithful, though subordinate, interpreters.",
        kind: "evidence",
      },
      {
        date: "April 8, 1546",
        title: "Trent, Session 4",
        text: "The Council of Trent taught that the gospel's saving truth and moral discipline are contained \"in the written books, and the unwritten traditions\" that came from Christ and the apostles, and that the Church receives both with equal reverence. The same session listed the canon, named the Latin Vulgate the authentic text for public use, and forbade interpreting Scripture against the Church's sense or the unanimous consent of the Fathers.",
        kind: "development",
      },
      {
        date: "1565–1593",
        title: "Controversy after Trent",
        text: "The Lutheran theologian Martin Chemnitz answered Trent in his Examination of the Council of Trent (1565–1573), distinguishing several meanings of tradition and accepting some of them, such as the rule of faith and the witness of the Fathers, while rejecting any tradition that adds doctrine not grounded in Scripture. On the Catholic side, Robert Bellarmine's Controversies (1586–1593) defended the necessity of unwritten traditions. Both men knew the Fathers well, and their works set the terms of the debate for centuries.",
        kind: "evidence",
      },
      {
        date: "1845",
        title: "Newman and the development of doctrine",
        text: "John Henry Newman, then on the point of becoming Catholic, wrote his Essay on the Development of Christian Doctrine. He argued that a living idea unfolds over time, and proposed tests for telling faithful development from corruption. Newman made it possible to admit honestly that later teaching is more explicit than the early sources, while holding that it is the same faith (see CCC 66 and 94).",
        kind: "development",
      },
      {
        date: "1870",
        title: "The First Vatican Council",
        text: "Vatican I's constitution Dei Filius repeated Trent's teaching on Scripture and the unwritten traditions, and added that the books of Scripture are sacred and canonical not because the Church approved them afterward but because they were written under the inspiration of the Holy Spirit.",
        kind: "development",
      },
      {
        date: "1950s–1960s",
        title: "The partly–partly debate",
        text: "An early draft of Trent's decree had said revealed truth is contained partly in the books and partly in unwritten traditions; the final text says only \"and.\" The German theologian Josef Rupert Geiselmann argued that the change left open the view that all saving truth is somehow in Scripture, with Tradition as its authoritative interpretation. Others, such as the Jesuit Heinrich Lennerz, replied that the change was stylistic and that Trent assumed some truths come only through Tradition. Historians still debate the council fathers' intentions; the Church has not defined the question.",
        kind: "development",
      },
      {
        date: "1962–1965",
        title: "Vatican II, Dei Verbum 7–10",
        text: "A preparatory draft titled On the Sources of Revelation was sharply criticized in the Council's first session and withdrawn in November 1962. The final constitution, Dei Verbum (1965), avoided the language of two sources. It taught that Scripture and Tradition flow from the same divine wellspring and form one sacred deposit of the word of God entrusted to the Church, and that the teaching office is not above the word of God but serves it. It left the partly–partly question open.",
        kind: "development",
      },
    ],
    today: [
      "The Catechism teaches that God's revelation is handed on in two distinct modes, Scripture and Tradition, which \"come together in some fashion to form one thing\" (CCC 80). For that reason the Church \"does not derive her certainty about all revealed truths from the holy Scriptures alone\" (CCC 82). Apostolic Tradition is distinguished from the many local theological, disciplinary, liturgical and devotional traditions, which can change (CCC 83).",
      "Interpreting this one deposit belongs to the bishops in communion with the pope (CCC 85), but the Magisterium \"is not superior to the Word of God, but is its servant\" and teaches only what has been handed on (CCC 86). Scripture, Tradition and the Magisterium are so joined that none stands without the others (CCC 95). Revelation is complete in Christ, yet the Church's grasp of it grows over the centuries (CCC 66, 94). The canon itself was discerned \"by the apostolic Tradition\" (CCC 120). For the teaching office, see [The Magisterium](/topic/what-is-the-magisterium).",
    ],
    notAtFirst: [
      "The earliest Christians did not use the phrase \"Scripture and Tradition\" as a formula, and they had no fixed New Testament: the canon took several centuries to settle, and some books were disputed for a long time. No early Father gives a list of doctrines received orally but absent from Scripture; Basil's unwritten traditions are mostly practices of worship. The same Fathers who appealed to the apostolic tradition also praised the sufficiency of Scripture in strong terms, so that both Catholics and Protestants can quote them; what the Fathers did not do was set Scripture and the Church's tradition against each other. The precise relation of Scripture and Tradition was defined only in response to the Reformation, at Trent in 1546, and refined at Vatican II in 1965.",
      "The idea of doctrinal development in its modern form is also late. The Fathers spoke of guarding the deposit and of growth in understanding, as Vincent did, but the systematic account of how doctrine develops comes from Newman in 1845 and later theology. Catholics believe this is faithful growth of what the apostles taught, not addition, and they distinguish that apostolic core from customs that can and do change.",
    ],
    otherViews: [
      "Classical Protestants hold that Scripture is the only infallible rule of faith, but most do not reject tradition outright. Lutheran, Reformed and Anglican confessions keep the ancient creeds and read Scripture with the Fathers, as a real but subordinate authority. Reformed writers such as Keith Mathison distinguish this sola scriptura from what they call \"solo\" or nuda scriptura, the idea that each individual's reading is the only authority, which they reject. Many evangelical and free-church Christians place less weight on creeds and church history, though there is renewed interest in the early Church among them.",
      "Eastern Orthodox Christians speak of Holy Tradition as the whole life of the Church in the Holy Spirit, within which Scripture holds first place, together with the creeds and councils, the Fathers, the liturgy, the saints and the icons. They generally resist both the Protestant separation of Scripture from the Church and what some see as a Western tendency to treat Tradition as a second source of propositions. Catholics share much of this view, especially since Dei Verbum, but differ with the Orthodox over the role of the bishop of Rome in interpreting the Tradition.",
    ],
    topics: ["what-is-sacred-tradition", "sola-scriptura", "what-is-the-magisterium", "divine-revelation", "catholic-bible-books", "john-henry-newman", "what-is-dogma"],
    studies: [
      "/learn/studies/revelation-tradition-magisterium/scripture-and-tradition",
      "/learn/studies/revelation-tradition-magisterium/development-of-doctrine",
      "/learn/studies/sacred-scripture/the-canon",
      "/learn/studies/reading-the-masters/newman-development-essay",
    ],
    resources: ["dei-verbum", "trent-session-4", "vincent-commonitorium", "newman-essay-development", "video-barron-development-of-doctrine", "video-ciy-scripture-tradition-cavins", "mathison-solo-scriptura", "oca-holy-tradition"],
  },
  {
    slug: "salvation-and-grace",
    title: "Salvation, Grace, Faith and Works",
    short:
      "From Paul and James through Augustine, the Reformation and Trent to the Joint Declaration of 1999: how Christians have understood grace, faith, works and merit.",
    question: "Have Catholics always taught that salvation is God's free gift, and what do they mean by works and merit?",
    intro: [
      "Few questions have divided Western Christians as deeply as how a sinner is made right with God. Catholic teaching is that salvation is entirely God's gift: \"Our justification comes from the grace of God\" (CCC 1996), and no one can earn the first grace of forgiveness (CCC 2010). Yet Catholics also speak of cooperation, good works and even merit, and the history explains both why that language arose and why it alarmed the Reformers.",
      "This page traces the story from the New Testament to today. For the teaching itself, see [Salvation](/topic/how-are-we-saved), [Grace](/topic/what-is-grace) and [Faith and Works](/topic/faith-and-works). Here the focus is on how the Church came to its present way of speaking, including the abuses and disputes along the way.",
    ],
    scripture: {
      paragraphs: [
        "Jesus announced the kingdom as a gift to the poor and to sinners, told the parable of the Pharisee and the tax collector, and said that apart from him his disciples can do nothing (John 15:5); he also taught that people will be judged by how they treated the least of his brothers and sisters (Matthew 25:31–46). Paul insists that righteousness comes through faith in Christ and not through works of the Law: \"For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast\" (Ephesians 2:8–9, King James Version). The next verse adds that we are created \"unto good works\" (Ephesians 2:10).",
        "James, addressing faith that never acts, writes: \"Ye see then how that by works a man is justified, and not by faith only\" (James 2:24, King James Version). Most interpreters, Catholic and Protestant, hold that Paul and James are answering different problems: Paul rejects the idea that works of the Mosaic Law, such as circumcision, are what make Gentiles part of God's people, while James rejects a faith that is only words. Paul himself speaks of \"faith which worketh by love\" (Galatians 5:6, King James Version). How to fit these texts together is exactly what later centuries argued about.",
      ],
      passages: [
        { ref: "Romans 3:21–28", why: "Righteousness through faith in Christ, apart from works of the Law; Luther's central text." },
        { ref: "Ephesians 2:8–10", why: "Salvation by grace through faith as God's gift, for the good works God prepared." },
        { ref: "James 2:14–26", why: "Faith without works is dead; justified by works and not by faith only." },
        { ref: "Philippians 2:12–13", why: "Work out your salvation, for God works in you to will and to do: the classic text for grace and cooperation." },
        { ref: "John 15:1–8", why: "The vine and the branches: fruit comes only from abiding in Christ." },
        { ref: "2 Peter 1:4", why: "Believers become partakers of the divine nature, the root of the Eastern teaching on theosis." },
      ],
    },
    earliest: [
      {
        date: "about 96",
        source: "Clement of Rome, Letter to the Corinthians 32–33",
        text: "Clement wrote that believers \"are not justified by ourselves, nor by our own wisdom, or understanding, or godliness, or works\" but by faith (Clement, 1 Clement 32). In the very next chapter he urges them not to give up good works and love. Both emphases sit side by side without any sense of contradiction.",
        kind: "evidence",
        resource: "clement-1-corinthians",
      },
      {
        date: "about 107",
        source: "Ignatius of Antioch, Letter to the Ephesians 14",
        text: "Ignatius described faith as the beginning and love as the end of the Christian life, the two joined together being God's. Like most second-century writers he speaks of salvation as union with Christ and life in his body rather than in the technical vocabulary of later debates.",
        kind: "evidence",
        resource: "ignatius-ephesians",
      },
      {
        date: "about 180",
        source: "Irenaeus of Lyons, Against Heresies 4.37",
        text: "Against Gnostic teachers who divided humanity into those saved by nature and those lost by nature, Irenaeus stressed that God made human beings free and calls them to respond. Early writers before Augustine generally emphasized free will in this way, partly to answer fatalism, without a developed theory of how grace and freedom relate.",
        kind: "evidence",
      },
      {
        date: "about 318–337 (date debated)",
        source: "Athanasius, On the Incarnation 54",
        text: "Athanasius summed up the purpose of the Incarnation in the saying that the Word became man so that we might be made God. This idea of deification, sharing by grace in God's life (2 Peter 1:4), became central in the Greek East and is quoted by the Catechism (CCC 460).",
        kind: "evidence",
        resource: "athanasius-on-the-incarnation",
      },
      {
        date: "412",
        source: "Augustine, On the Spirit and the Letter",
        text: "Answering the teaching associated with the British monk Pelagius, who held that human beings can choose to obey God's commands with the help of the Law and Christ's example, Augustine argued from Paul that grace is not only teaching but the Holy Spirit pouring love into the heart, without which no one can truly fulfil the Law.",
        kind: "evidence",
        resource: "st-augustine-spirit-letter",
      },
    ],
    development: [
      {
        date: "418",
        title: "The Council of Carthage",
        text: "African bishops condemned Pelagian positions: that Adam would have died even without sin, and that grace merely makes it easier to do what we could do anyway. Pope Zosimus confirmed the condemnation the same year.",
        kind: "development",
      },
      {
        date: "529",
        title: "The Second Council of Orange",
        text: "Some monks in southern Gaul, later labelled \"semi-Pelagians\" (the term is a modern one), held that the first movement of faith could come from human will, with grace then helping. Orange taught that even the beginning of faith is God's gift, and in the same text condemned with anathema the idea that anyone is predestined to evil. Pope Boniface II confirmed it in 531.",
        kind: "development",
      },
      {
        date: "about 1265–1273",
        title: "Thomas Aquinas on grace and merit",
        text: "In the Summa Theologiae (I-II, questions 109–114) Aquinas taught that no one can prepare for grace without grace, that justification is God's work in us, and that merit exists only because God freely ordained a reward for what his grace produces. Strictly, no one can merit the first grace. Later medieval schools disagreed among themselves; some late nominalists taught that God gives grace to those who \"do what is in them,\" a view that troubled Luther.",
        kind: "development",
      },
      {
        date: "1517",
        title: "Indulgence preaching and Luther's protest",
        text: "Indulgences, the remission of temporal punishment for sins already forgiven, had become entangled with money. The indulgence for the rebuilding of St. Peter's in Rome, preached in Germany by the Dominican Johann Tetzel under an arrangement that also helped Archbishop Albrecht of Brandenburg repay a debt, provoked Luther's Ninety-five Theses. The popular slogans and the trade in spiritual favors were real abuses, as later Catholic reformers admitted.",
        kind: "evidence",
      },
      {
        date: "1520s–1530",
        title: "Justification by faith alone",
        text: "Luther came to understand the righteousness of God in Romans as a gift received by faith, not an achievement. For him and for the Augsburg Confession (1530, article 4), sinners are justified freely for Christ's sake through faith, Christ's righteousness being counted to them; good works follow as fruits but contribute nothing to justification. Luther described the believer as at once righteous and a sinner. When Erasmus defended free will (1524), Luther answered with On the Bondage of the Will (1525), arguing that the fallen will cannot turn to God by its own power.",
        kind: "evidence",
      },
      {
        date: "January 13, 1547",
        title: "Trent, Session 6, on justification",
        text: "Trent taught that we are justified freely because nothing before justification, \"whether faith or works,\" merits the grace of justification (chapter 8), and condemned the claim that anyone can be justified by their own works without grace (canon 1). It also taught that justification is not only forgiveness but inner renewal, that the justified cooperate freely and can grow in grace, and that their good works, done in grace, truly merit eternal life, while remaining God's gifts. Its canons rejected justifying faith understood as confidence alone, and justification by imputation alone.",
        kind: "development",
      },
      {
        date: "1562",
        title: "Trent abolishes the indulgence collectors",
        text: "In Session 21 the council abolished the office of the \"questors of alms,\" professional collectors who had preached indulgences, citing their \"wicked abuses\" and the scandal they caused, and ordered bishops to publish indulgences without fee.",
        kind: "discipline",
      },
      {
        date: "1597–1713",
        title: "Later Catholic disputes: de auxiliis and Jansenism",
        text: "Dominicans following Domingo Báñez and Jesuits following Luis de Molina argued fiercely over how God's efficacious grace relates to human freedom. After a papal commission (the Congregatio de auxiliis, 1597–1607), Pope Paul V allowed both schools and forbade them to call each other heretics. In the 17th century, Jansenism, named for Cornelius Jansen's Augustinus (1640), pressed a severe reading of Augustine; five propositions were condemned in 1653, and Pasquier Quesnel's views in 1713.",
        kind: "development",
      },
      {
        date: "October 31, 1999",
        title: "The Joint Declaration on the Doctrine of Justification",
        text: "The Lutheran World Federation and the Catholic Church declared a shared understanding: sinners are accepted by God by grace alone, through faith in what Christ has done, not on account of their own merit, and the Holy Spirit who is given to them renews their hearts and moves them to good works. They stated that the 16th-century condemnations do not apply to the other side's teaching as presented in the declaration. The declaration names questions still open, and differences remain over the sacraments, the Church and authority. Methodist, Reformed and Anglican bodies later associated themselves with it.",
        kind: "development",
      },
    ],
    today: [
      "The Church teaches that justification is the work of God's grace, conferred in Baptism, the sacrament of faith; it both forgives sins and renews the inner person (CCC 1989, 1992). Grace is \"the free and undeserved help that God gives us\" (CCC 1996). God's call to eternal life \"depends entirely on God's gratuitous initiative\" (CCC 1998). Justification also \"establishes cooperation between God's grace and man's freedom\": the person moved by grace can refuse it, yet cannot move toward God without it (CCC 1993).",
      "Merit is often misunderstood. The Catechism states that before God \"there is no strict right to any merit\" on our part, because we have received everything from him (CCC 2007). Merit exists only because God freely chose to associate us with the work of his grace, so that it is attributed \"in the first place to the grace of God\" (CCC 2008). No one can merit the initial grace of forgiveness; those already moved by the Spirit and charity can merit growth in grace and eternal life (CCC 2010). Quoting Augustine, the Catechism says that our merits are God's gifts (CCC 2009), and that the saints knew their merits were \"pure grace\" (CCC 2011).",
      "Two other points are often misunderstood. Following Trent, the Church holds that grace cannot be perceived by feeling, so no one can rely on feelings or works to conclude that they are saved; instead, believers look at the fruits of grace and live in \"trustful poverty\" before God (CCC 2005). And indulgences remain part of Catholic teaching, as a remission of temporal punishment for sins already forgiven (CCC 1471), but in 1967 Paul VI reformed the practice in Indulgentiarum Doctrina, dropping the old reckoning in days and years; no indulgence can be bought, and none forgives sin.",
    ],
    notAtFirst: [
      "The earliest Christians did not use the technical language of later debates: \"sanctifying grace,\" \"condign merit,\" \"imputed righteousness\" and \"justification by faith alone\" all belong to medieval or Reformation theology. The Fathers before Augustine spoke of faith, love, repentance and freedom without a worked-out theory of grace; Augustine's anti-Pelagian writings (411–430) and the councils of Carthage (418) and Orange (529) gave the Western Church its first precise statements.",
      "The developed doctrine of indulgences, and the practice of attaching them to donations, are medieval; the Church later abolished the abuses tied to money. Trent's decree on justification (1547) was the first conciliar treatment of the subject as a whole, written in response to the Reformers.",
    ],
    otherViews: [
      "Lutheran and Reformed Christians hold that sinners are justified by grace alone through faith alone, on account of Christ alone, with Christ's righteousness counted to the believer; sanctification, real growth in holiness, follows but is distinguished from justification. They worry that Catholic talk of merit obscures the free gift of grace and robs believers of assurance. Methodists and many evangelicals share the emphasis on faith but stress holiness of life; Anabaptist traditions stress discipleship. Since 1999, many have recognized that the Catholic Church also teaches salvation by grace, while continuing to differ on how justification and renewal relate.",
      "Eastern Orthodox Christians never went through the Reformation controversy and generally do not frame salvation mainly in terms of justification. They speak of theosis, deification: through Christ and the sacraments, in the Holy Spirit, human beings come to share in the life of God, with human freedom cooperating with grace (synergy). Many Orthodox writers find both the Catholic language of merit and the Protestant language of forensic justification foreign to their tradition, though they share with Catholics the conviction that faith must become love in action.",
    ],
    topics: ["how-are-we-saved", "what-is-grace", "faith-and-works", "original-sin", "protestant-reformation", "augustine-of-hippo", "thomas-aquinas", "catholic-and-protestant-differences"],
    studies: [
      "/learn/studies/creation-grace-salvation/augustine-and-pelagius",
      "/learn/studies/creation-grace-salvation/justification-doctrine",
      "/learn/studies/creation-grace-salvation/predestination-grace-freedom",
      "/learn/studies/sacred-scripture/paul-and-justification",
    ],
    resources: ["trent-session-6", "joint-declaration-justification", "st-orange-529", "aquinas-summa-i-ii-q114", "augsburg-confession", "akin-faith-and-works", "video-schmitz-faith-vs-works", "video-ciy-262-grace"],
  },
  {
    slug: "sacraments",
    title: "Baptism, Confession, the Priesthood and the Sacraments",
    short:
      "How Baptism, Penance, Holy Orders, Confirmation, Anointing and Marriage are rooted in the New Testament, and how their forms and the count of seven developed.",
    question: "Did the early Church have the seven sacraments, and have they always been celebrated the way they are today?",
    intro: [
      "Catholics believe that Christ gave his Church visible signs through which he acts, and that there are seven (CCC 1113, 1210). The historical sources show both deep continuity and real change: Christians have baptized since the first preaching, but the form of confession, the age of Confirmation, the name and use of anointing and the law of marriage have all changed, and the list of exactly seven was settled only in the 12th century. The Catechism itself says the Church \"has discerned over the centuries\" which rites are sacraments in the strict sense (CCC 1117).",
      "This page traces that history. The Eucharist has its own page, [The Eucharist and the Mass](/apologetics/beliefs-through-history/eucharist-and-mass). For what a sacrament is, see [The Seven Sacraments](/topic/seven-sacraments).",
    ],
    scripture: {
      paragraphs: [
        "The risen Jesus sends the apostles to make disciples, \"baptizing them in the name of the Father, and of the Son, and of the Holy Ghost\" (Matthew 28:19, King James Version). At Pentecost Peter calls his hearers to repent and be baptized for the forgiveness of sins, adding that the promise is \"unto you, and to your children\" (Acts 2:38–39, King James Version), and Paul describes baptism as burial with Christ into death and rising to new life (Romans 6:3–4). Acts also records whole households being baptized and the laying on of hands for the gift of the Spirit (Acts 8:14–17; 16:15, 33).",
        "On forgiveness, the risen Christ tells the disciples: \"Whose soever sins ye remit, they are remitted unto them; and whose soever sins ye retain, they are retained\" (John 20:23, King James Version). James tells the sick to call the elders of the church to pray over them and anoint them with oil, and urges believers to confess their sins to one another (James 5:14–16). The New Testament names apostles, elders (presbyteroi) and overseers (episkopoi), and deacons, and calls marriage a great \"mystery\" in relation to Christ and the Church (Ephesians 5:32). What these texts do not give is a developed rite for each sacrament or a list of seven.",
      ],
      passages: [
        { ref: "Matthew 28:18–20", why: "The command to baptize in the name of the Father, Son and Holy Spirit." },
        { ref: "Acts 2:37–41", why: "Baptism for forgiveness and the gift of the Spirit, with the promise extended to children." },
        { ref: "Romans 6:3–4", why: "Baptism as dying and rising with Christ." },
        { ref: "John 20:21–23", why: "The risen Lord gives the disciples authority to forgive and retain sins." },
        { ref: "James 5:14–16", why: "The elders anoint the sick; confession of sins and prayer for one another." },
        { ref: "Titus 1:5–7", why: "Paul's delegate appoints elders in each town; \"elder\" and \"overseer\" appear to describe the same office here." },
      ],
    },
    earliest: [
      {
        date: "late 1st or early 2nd century (date debated)",
        source: "The Didache 7 and 15",
        text: "This early church manual directs baptism \"into the name of the Father, and of the Son, and of the Holy Spirit\" in running water, or, if necessary, by pouring water three times on the head, after fasting (Didache 7). It tells communities to appoint bishops and deacons, and to confess their sins before prayer and the Eucharist.",
        kind: "evidence",
        resource: "didache",
      },
      {
        date: "about 96",
        source: "Clement of Rome, Letter to the Corinthians 40–44",
        text: "Writing from Rome, Clement argued that the apostles appointed overseers and deacons and provided for successors, and that the Corinthians were wrong to remove presbyters who had served blamelessly. He compared Christian order to the ordered worship of the Temple, though he does not call Christian ministers priests.",
        kind: "evidence",
        resource: "clement-1-corinthians",
      },
      {
        date: "about 107",
        source: "Ignatius of Antioch, Letters to the Smyrnaeans and Magnesians",
        text: "Ignatius describes each church as gathered around a single bishop, with presbyters and deacons, and says that the Eucharist and baptism should not be celebrated apart from the bishop or one he authorizes. Whether every church, including Rome, already had a single presiding bishop at this date is debated.",
        kind: "evidence",
        resource: "ignatius-smyrnaeans",
      },
      {
        date: "about 140",
        source: "The Shepherd of Hermas, Mandate 4.3",
        text: "Hermas reports teachers who said the only repentance is the one made at baptism; the angel who instructs him agrees that this is the ideal, yet allows one further repentance for those who fall, but only one. The idea that grave sin after baptism could be forgiven only once shaped penitential practice for centuries.",
        kind: "evidence",
        resource: "hermas-shepherd-mandates",
      },
      {
        date: "about 200",
        source: "Tertullian, On Baptism 17–18 and On Repentance",
        text: "Tertullian says the right to baptize belongs first to \"the chief priest (who is the bishop)\" (Tertullian, On Baptism 17), an early use of priestly language for a Christian minister. He also advises delaying baptism, \"principally, however, in the case of little children\" (On Baptism 18), which shows that children were being baptized and that the practice could be questioned. In On Repentance he describes the public, once-only penance for grave sin.",
        kind: "evidence",
        resource: "tertullian-on-baptism",
      },
      {
        date: "early 3rd century (authorship and date debated)",
        source: "The Apostolic Tradition attributed to Hippolytus",
        text: "This church order, whose text may combine material from different times and places, directs that children be baptized first, with parents or relatives answering for those who cannot speak. It includes an ordination prayer that speaks of the bishop's high-priestly ministry, and a post-baptismal anointing and laying on of hands by the bishop.",
        kind: "evidence",
      },
      {
        date: "251",
        source: "Cyprian of Carthage, On the Lapsed",
        text: "After the persecution under Decius, many Christians had sacrificed to the gods or bought certificates saying they had. Cyprian insisted they could be reconciled, but only after real penance under the bishop, against both a lax party and the rigorists who followed Novatian and refused reconciliation altogether.",
        kind: "evidence",
        resource: "cyprian-on-the-lapsed",
      },
      {
        date: "about 253",
        source: "Cyprian, Letter 58, to Fidus",
        text: "Fidus, an African bishop, asked whether infants should be baptized before the eighth day, by analogy with circumcision. Cyprian replied that a council of bishops had unanimously judged that God's grace should be refused to no one, newborns included.",
        kind: "evidence",
        resource: "cyprian-letter-fidus",
      },
    ],
    development: [
      {
        date: "256–about 411",
        title: "Who can validly baptize: Cyprian, Stephen and Augustine",
        text: "Cyprian and a council of African bishops held that those baptized by schismatics must be baptized again; Pope Stephen I insisted they should not. The Roman position prevailed, and Augustine, in his writings against the Donatists (about 400), explained why: Christ himself is the one who baptizes, so the sacrament does not depend on the minister's holiness. This became the later teaching that sacraments act ex opere operato, by Christ's work (CCC 1128).",
        kind: "development",
      },
      {
        date: "416",
        title: "Pope Innocent I to Decentius",
        text: "Innocent's letter to the bishop of Gubbio reserved the post-baptismal signing of the forehead with chrism to bishops, which in the West gradually separated Confirmation from Baptism, and discussed the anointing of the sick from James 5 with oil blessed by the bishop.",
        kind: "evidence",
      },
      {
        date: "6th–9th centuries",
        title: "Irish penitentials and repeatable private penance",
        text: "Irish and British monks developed handbooks (penitentials) assigning penances for particular sins, to be confessed privately to a priest and repeatable as often as needed. Missionaries such as Columbanus (died 615) brought the practice to the Continent. Some councils resisted it at first, but over the following centuries it became the ordinary form of the sacrament (CCC 1447).",
        kind: "development",
      },
      {
        date: "1139",
        title: "The Second Lateran Council and clerical celibacy",
        text: "After centuries of local laws and the reform movement of the 11th century, Lateran II declared that men in major orders in the Latin Church could not validly marry. Celibacy is a discipline of the Latin Church; the Eastern Churches, Catholic and Orthodox, ordain married men as deacons and priests, while choosing bishops from among celibates (CCC 1579–1580).",
        kind: "discipline",
      },
      {
        date: "about 1150–1274",
        title: "Peter Lombard and the number seven",
        text: "Earlier writers used \"sacrament\" broadly and gave different lists. Peter Lombard's Sentences, the standard theology textbook of the Middle Ages, named seven, and his list spread through the schools. It appears in the profession of faith of the Byzantine emperor Michael VIII presented at the Second Council of Lyon (1274).",
        kind: "development",
      },
      {
        date: "1215",
        title: "The Fourth Lateran Council",
        text: "Canon 21 required every Catholic who had reached the age of discretion to confess all their sins at least once a year to their own priest and to receive Communion at least at Easter, and imposed severe penalties on a priest who revealed a confession. Canon 51 forbade clandestine marriages and required banns to be announced.",
        kind: "discipline",
      },
      {
        date: "1439",
        title: "The Council of Florence",
        text: "In its decree for the Armenians, Florence set out the seven sacraments with their matter, form and minister, the first full conciliar statement of the list (CCC 1113 cites Lyon, Florence and Trent).",
        kind: "development",
      },
      {
        date: "1547–1563",
        title: "The Council of Trent",
        text: "Answering the Reformers, Trent condemned the claim that the sacraments are \"more, or less, than seven\" (Session 7, 1547). It taught that confession of all mortal sins to a priest is necessary by divine law (Session 14, 1551), that Holy Orders is a sacrament (Session 23, 1563), and, in the decree Tametsi (Session 24, 1563), that Catholics must marry before their parish priest and two or three witnesses for validity.",
        kind: "development",
      },
      {
        date: "1971–1973",
        title: "The revised rites after Vatican II",
        text: "The Second Vatican Council asked that \"extreme unction\" be called the Anointing of the Sick and given to the seriously ill, not only the dying (Sacrosanctum Concilium 73). Paul VI issued the revised rite of Confirmation (1971), the new rite of Anointing (1972) and the Rite of Penance (1973), with individual confession, a communal celebration with individual confession, and general absolution reserved to grave necessity.",
        kind: "discipline",
      },
      {
        date: "1994",
        title: "Ordinatio Sacerdotalis",
        text: "John Paul II declared that the Church has no authority whatsoever to confer priestly ordination on women and that this judgment is to be definitively held by all the faithful. The Catechism grounds this in Christ's choice of men as the Twelve and the apostles' practice (CCC 1577).",
        kind: "development",
      },
    ],
    practices: [
      {
        name: "Baptism and infant baptism",
        kind: "apostolic",
        paragraphs: [
          "Baptism in water in the name of the Trinity is attested from the beginning, and early writers such as Justin Martyr (about 155) called it regeneration and illumination. Immersion was common, but the Didache already permits pouring. By about 200, baptism was normally preceded by a long period of instruction, the catechumenate, and celebrated at Easter.",
          "Infant baptism is explicitly attested from about 200 onward: Tertullian argues against it, the Apostolic Tradition prescribes it, Origen (about 240s, in works surviving in Latin translation) calls it a tradition from the apostles, and Cyprian's council defends baptizing newborns. Whether infants were baptized in the apostolic households of Acts cannot be proved either way; in the mid-20th century Joachim Jeremias argued that they were, and Kurt Aland that the general practice came later. The Catechism calls the practice \"an immemorial tradition\" with explicit testimony \"from the second century on\" and says it is \"quite possible\" that it goes back to the apostles (CCC 1252). See [Infant Baptism](/topic/infant-baptism).",
        ],
      },
      {
        name: "Confession",
        kind: "development",
        paragraphs: [
          "That the Church has authority from Christ to forgive and retain sins is the constant claim; the form has changed more than any other sacrament. In the early centuries, those guilty of grave public sins such as idolatry, murder and adultery entered an order of penitents, did penance often for years, and were reconciled by the bishop, in many places only once in a lifetime (CCC 1447). Lesser sins were forgiven through prayer, almsgiving, fasting and the Eucharist. In 459 Pope Leo I wrote that secret confession to a priest was enough and that sins should not be read out publicly.",
          "Private, repeatable confession of both grave and lesser sins to a priest spread from Irish monastic practice from the 6th and 7th centuries, became the norm in the West over the following centuries, and was made an annual duty by Lateran IV in 1215. The enclosed confessional box spread only after the Council of Trent. Catholics believe that beneath these changes the same structure remains: the penitent's contrition, confession and satisfaction, and God's forgiveness through the Church (CCC 1448). See [Confession](/topic/confession).",
        ],
      },
      {
        name: "Holy Orders and the priesthood",
        kind: "development",
        paragraphs: [
          "The New Testament never calls an individual Christian minister a priest (hiereus): it applies the word to Christ (Hebrews) and to the whole people of God (1 Peter 2:9). It uses \"elder\" and \"overseer\" interchangeably in some passages (Acts 20:17, 28; Titus 1:5–7). By about 107 Ignatius attests the threefold ministry of bishop, presbyters and deacons, and from about 200 writers such as Tertullian, the Apostolic Tradition and Cyprian call the bishop, and later the presbyter, a priest, linked to the Eucharist offered as sacrifice. Catholics see this as the Church naming what the apostolic ministry already was; many Protestants see it as a later shift.",
          "The Church teaches that only a baptized man validly receives ordination, because Christ chose men as the Twelve and the apostles did the same, and that the Church \"recognizes herself to be bound by this choice\" (CCC 1577; Ordinatio Sacerdotalis, 1994). Priestly celibacy, by contrast, is a discipline: married priests serve in the Eastern Catholic Churches, and some married former Protestant ministers have been ordained in the Latin Church. For the three degrees of orders, see [Bishops, Priests, and Deacons](/topic/bishops-priests-deacons).",
        ],
      },
      {
        name: "Confirmation, Anointing and Marriage",
        kind: "development",
        paragraphs: [
          "In the early Church the anointing and laying on of hands followed immediately on baptism, which Cyprian could call a double sacrament (CCC 1290). In the East the priest still chrismates at baptism with oil blessed by the bishop; in the West, reserving the act to bishops separated it from baptism, and the age of Confirmation has varied ever since. Anointing the sick with blessed oil is attested from ancient times; over centuries it came to be given mainly to the dying as \"extreme unction\" (CCC 1512), until the 1972 reform restored it to the seriously ill.",
          "Christians at first married according to local custom, with the Church's blessing commonly sought but not required for validity in the West. Augustine (about 401) described three goods of marriage, including its sacramental bond. Medieval canonists debated whether consent or consummation made a marriage, councils fought clandestine unions (Lateran IV), and Trent's Tametsi (1563) required a set form, which the Church still requires of Catholics (CCC 1631).",
        ],
      },
    ],
    today: [
      "The Church teaches that Christ instituted seven sacraments, Baptism, Confirmation (or Chrismation), the Eucharist, Penance, the Anointing of the Sick, Holy Orders and Matrimony, which touch every stage of Christian life (CCC 1210). They act by the power of Christ, not by the holiness of the minister, though their fruit depends on the disposition of the one who receives them (CCC 1128). Baptism is \"the basis of the whole Christian life\" (CCC 1213); God has bound salvation to Baptism, \"but he himself is not bound by his sacraments\" (CCC 1257).",
      "Bishops and priests forgive sins in Christ's name (CCC 1461), and Catholics who have reached the age of discretion must confess serious sins at least once a year (CCC 1457). The Church distinguishes what it holds to be of divine institution, such as the sacraments themselves and the reservation of ordination to men, from disciplines that can change, such as the age of Confirmation, the frequency of confession beyond the annual minimum, and celibacy for Latin priests.",
    ],
    notAtFirst: [
      "The earliest Church did not have a defined list of seven sacraments: the word \"sacrament\" (Latin sacramentum, Greek mysterion) was used broadly for many holy signs, and the number seven was fixed only in the 12th century and defined by councils from 1274 to 1547. Private, repeatable confession of all grave sins to a priest was not the early form of penance: it developed over centuries from a public penance often allowed only once, through Irish monastic practice, and became a yearly obligation in 1215. Confirmation as a separate rite celebrated years after baptism is a Western development.",
      "Priestly vocabulary for Christian ministers appears from about 200, not in the New Testament itself; the single bishop in every city is attested by Ignatius but may not have been universal at once. Mandatory celibacy for Latin priests is a medieval law, not a doctrine; the canonical form of marriage dates from 1563; and the present rites of Confirmation, Anointing and Penance date from 1971–1973.",
    ],
    otherViews: [
      "The Eastern Orthodox speak of the holy mysteries. They commonly list the same seven, a list that became standard in the East from the 13th century in contact with the West, but many Orthodox theologians stress that the number was never fixed by an ecumenical council and that other rites, such as monastic tonsure and the blessing of waters, also share in the mystery. They chrismate and give Communion to infants at baptism, practice confession often before an icon of Christ, and allow married priests. Catholics recognize Orthodox sacraments as valid.",
      "Most Protestants recognize two sacraments that Christ clearly commanded in the Gospels, Baptism and the Lord's Supper. Luther at first also counted penance, and Lutherans keep private absolution; the Anglican Thirty-nine Articles name two sacraments of the Gospel and call the other five rites \"commonly called Sacraments.\" Reformed Christians speak of signs and seals of God's promise. Baptists, Anabaptists and many evangelicals and Pentecostals prefer the word \"ordinances,\" baptize only believers who profess faith, and do not understand ordination as a sacrament.",
    ],
    topics: ["seven-sacraments", "baptism", "infant-baptism", "confession", "bishops-priests-deacons", "confirmation", "anointing-of-the-sick", "marriage-sacrament"],
    studies: [
      "/learn/studies/sacraments-liturgy-spirituality/signs-of-grace",
      "/learn/studies/sacraments-liturgy-spirituality/christian-initiation",
      "/learn/studies/sacraments-liturgy-spirituality/penance-and-anointing",
      "/learn/studies/sacraments-liturgy-spirituality/orders-and-matrimony",
    ],
    resources: ["didache", "cyprian-on-the-lapsed", "st-trent-7", "ordinatio-sacerdotalis", "sacram-unctionem-infirmorum", "video-pitre-priesthood-biblical", "video-schmitz-infant-baptism", "lateran-iv-canons"],
  },
];

export const newResources: NewResource[] = [];
