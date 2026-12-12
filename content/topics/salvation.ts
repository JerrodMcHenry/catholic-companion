// Learn › What Catholics Believe: salvation and eternal life.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const salvation: Topic[] = [
  {
    slug: "how-are-we-saved",
    core: 4,
    title: "Salvation",
    question: "How are we saved?",
    alsoKnownAs: ["Salvation", "Justification", "Being saved"],
    category: "beliefs",
    keywords: ["how are we saved", "salvation", "saved", "justification", "born again", "am I saved", "grace", "faith", "Baptism", "eternal life", "Catholic view of salvation", "saved by Jesus", "respond to God's love", "God's invitation"],
    summary:
      "Catholics believe we are saved by God's grace through Jesus Christ, who died and rose for us. No one can earn salvation; it is a free gift. We receive it through faith and Baptism, which make us God's children and give us a share in his own life. We are then called to live that life in love, to persevere in it with God's help, and to return to him through repentance if we fall.",
    explanation: [
      "God's initiative: “Our justification comes from the grace of God. Grace is favor, the free and undeserved help that God gives us” (CCC 1996). “No one can merit the initial grace of forgiveness and justification” (CCC 2010). Paul writes that we have been saved by grace through faith, and that this is not our own doing but God's gift (Ephesians 2:8).",
      "Through Christ: justification “has been merited for us by the Passion of Christ” and “is conferred in Baptism, the sacrament of faith” (CCC 1992). Believing in Christ is necessary for salvation (CCC 161), and Baptism is the door to new life (CCC 1213).",
      "More than a verdict: the Church teaches that justification “is not only the remission of sins, but also the sanctification and renewal of the interior man” (CCC 1989). God forgives us and also makes us new, pouring faith, hope, and charity into our hearts (CCC 1991).",
      "A response of love: God's free initiative calls for our free response (CCC 2002). Faith expresses itself through love (Galatians 5:6), and with grace we work out our salvation, knowing that it is God who works in us both the desire and the doing (Philippians 2:12–13). How faith and works relate is explained in “Are we saved by faith or by works?”",
      "Can salvation be lost? Catholics believe grave sin can destroy the life of grace, which is restored through repentance and the sacrament of Penance (CCC 1446, 1861). Scripture warns that believers can fall away: Paul disciplines himself so that, after preaching to others, he himself will not be disqualified (1 Corinthians 9:27), and Hebrews speaks of people who fall away after sharing in the Holy Spirit (Hebrews 6:4–6). Catholics therefore hope with confidence in God's mercy for the grace of final perseverance (CCC 2016).",
      "Where Protestants differ among themselves: Jimmy Akin notes that most Christians have held that salvation can be lost, and that “eternal security” today takes two forms: the Calvinist “perseverance of the saints,” in which God keeps true believers from falling away, and the “once saved, always saved” view held by some Baptists and evangelicals [cite:ca-eternal-security-akin]. The Westminster Confession teaches that those God has effectually called “can neither totally nor finally fall away from the state of grace” (17.1), and the Baptist Faith and Message that true believers “will never fall away from the state of grace” (Article V). Other Protestants agree with Catholics that grace can be lost: the Augsburg Confession rejects the view of those “who deny that those once justified can lose the Holy Ghost” (Article XII), and the Methodist Articles of Religion say that “we may depart from grace given” (Article XII).",
      "Reading the key passages: Jesus says that no one will snatch his sheep out of his hand (John 10:27–29). Akin points out that Jesus describes sheep who keep hearing his voice and following him, and that sheep can be lost not only to thieves but by straying, which the passage does not rule out [cite:ca-eternal-security-akin]. Jesus also warns that whoever does not abide in him is cast off like a dead branch, and he tells his disciples to abide in his love by keeping his commandments (John 15:6, 10). Hebrews warns those who have shared in the Holy Spirit (Hebrews 6:4–6), and those made holy by the blood of the covenant (Hebrews 10:26–29), against falling away. Reformed interpreters often read these warnings as the means God uses to keep believers, or as describing people who were never truly regenerate; Catholics read them as real warnings to real believers.",
      "Confidence without presumption: Scripture speaks of salvation as past, present, and future: we were saved in hope (Romans 8:24), are being saved (1 Corinthians 1:18), and will be saved (Romans 5:9–10). The Council of Trent taught that no one should promise himself perseverance “with an absolute certainty,” yet all should place “a most firm hope in God's help,” because God, who began the good work, will bring it to completion unless we fail his grace (Session 6, ch. 13). We “cannot therefore rely on our feelings or our works to conclude that we are justified and saved,” yet reflecting on God's blessings in our lives “offers us a guarantee that grace is at work in us” (CCC 2005). What the Church teaches, then, is not anxiety but hope: a firm trust in Christ, who saves us, joined to the humility that keeps us close to him.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "161", url: ccc("__PX") },
        { paragraphs: "1987–1993", url: ccc("__P6Y") },
        { paragraphs: "1996–2005", url: ccc("__P6Z") },
        { paragraphs: "2010", url: ccc("__P70") },
        { paragraphs: "2016", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "Ephesians 2:4–10", url: bible("ephesians/2") },
        { passage: "Romans 3:21–26", url: bible("romans/3") },
        { passage: "John 3:3–5, 16", url: bible("john/3") },
        { passage: "Philippians 2:12–13", url: bible("philippians/2") },
        { passage: "1 Corinthians 9:24–27", url: bible("1corinthians/9") },
        { passage: "Hebrews 6:4–6", url: bible("hebrews/6") },
        { passage: "John 10:27–30", url: bible("john/10") },
        { passage: "John 15:1–10", url: bible("john/15") },
        { passage: "Hebrews 10:26–39", url: bible("hebrews/10") },
      ],
      documents: ["trent-session-6", "joint-declaration-justification"],
    },
    resources: ["ca-grace", "ca-assurance-of-salvation", "ca-eternal-security-akin", "methodist-articles-of-religion", "video-schmitz-faith-vs-works", "video-akin-have-you-been-saved", "ca-broussard-once-saved"],
    related: ["what-is-grace", "faith-and-works", "baptism", "why-did-jesus-die", "salvation-of-non-christians", "original-sin"],
  },
  {
    slug: "what-is-grace",
    core: 3,
    title: "Grace",
    question: "What is grace?",
    alsoKnownAs: ["Sanctifying grace", "Actual grace", "State of grace"],
    category: "beliefs",
    keywords: ["grace", "what is grace", "sanctifying grace", "actual grace", "habitual grace", "state of grace", "charisms", "sacramental grace", "divine life", "free gift", "merit"],
    summary:
      "Grace is God's free and undeserved gift of himself: his favor and his help, by which he forgives us, makes us his children, and gives us a share in his own divine life. Sanctifying grace is that abiding life of God in the soul, received in Baptism; actual graces are God's particular helps at each moment to turn to him and do good.",
    explanation: [
      "God's own life: grace is “a participation in the life of God” that introduces us “into the intimacy of Trinitarian life” (CCC 1997). Peter writes that through God's promises we may come to share in the divine nature (2 Peter 1:4).",
      "Kinds of grace: sanctifying (or habitual) grace is “a stable and supernatural disposition that perfects the soul itself to enable it to live with God,” while actual graces are God's interventions at the beginning of conversion or along the way (CCC 2000). There are also sacramental graces proper to each sacrament and special graces, or charisms, given to build up the Church (CCC 2003).",
      "Always first: even our preparation to receive grace “is already a work of grace” (CCC 2001). We cooperate, but, as St. Augustine wrote, “we are only collaborating with God who works, for his mercy has gone before us” (On Nature and Grace 31, quoted in CCC 2001).",
      "The state of grace: someone “in the state of grace” has sanctifying grace, the friendship with God that mortal sin destroys and the sacraments restore (CCC 1861). See “What is the difference between mortal and venial sin?”",
      "Merit is grace too: the Church can speak of the merit of good works only because God “has freely chosen to associate man with the work of his grace,” so that “our merits are God's gifts” (CCC 2008–2009).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1996–2003", url: ccc("__P6Z") },
        { paragraphs: "2006–2011", url: ccc("__P70") },
      ],
      scripture: [
        { passage: "2 Peter 1:3–4", url: bible("2peter/1") },
        { passage: "2 Corinthians 5:17–18", url: bible("2corinthians/5") },
        { passage: "Romans 5:1–5", url: bible("romans/5") },
      ],
      documents: ["trent-session-6"],
    },
    resources: ["ca-grace", "video-ciy-262-grace", "video-ti-grace-justification"],
    related: ["how-are-we-saved", "faith-and-works", "what-is-a-sacrament", "mortal-and-venial-sin", "augustine-of-hippo", "original-sin"],
  },
  {
    slug: "faith-and-works",
    core: 2,
    title: "Faith and Works",
    question: "Are we saved by faith or by works?",
    alsoKnownAs: ["Sola fide", "Justification by faith", "James 2:24"],
    category: "beliefs",
    keywords: ["faith or works", "faith alone", "sola fide", "works salvation", "James 2", "justification by faith", "Ephesians 2:8", "Catholics earn salvation", "merit", "Joint Declaration", "Luther"],
    summary:
      "Catholics believe we are saved by God's grace, received through faith, and not by our own works: no one can earn justification. But true faith is not alone; it works through love. Good works done in grace are the fruit of salvation and, by God's generosity, have real value before him. In 1999 Catholics and Lutherans declared together that God accepts us by grace alone, through faith in what Christ has done to save us, and not because of anything we have earned (Joint Declaration 15).",
    explanation: [
      "Not by works: the Council of Trent taught that we are justified freely, because “none of those things which precede justification, whether faith or works, merit the grace itself of justification” (Session 6, ch. 8). Paul says a person is justified by faith apart from works of the Mosaic law (Romans 3:28) and that salvation does not come from our works, so that no one can boast (Ephesians 2:9).",
      "Faith working through love: the same Paul says what counts is faith expressing itself in love (Galatians 5:6), and James writes that a person is justified by works and not by faith alone (James 2:24). Catholics read these together: the faith that saves is a living faith that bears fruit.",
      "Paul and James: Jimmy Akin points out that the Council of Trent quotes James 2:24 not for how a person first comes to God but for how the justified grow in righteousness, “faith co-operating with good works” (Session 6, ch. 10), and that neither Trent's decree nor the Catechism's section on justification sums up Catholic teaching as “faith and works”; told without that explanation, the slogan suggests that Catholics think they must earn forgiveness, which the Church denies [cite:akin-faith-and-works]. Paul and James both appeal to Abraham (Romans 4:1–5; James 2:21–23): Paul to show that God's acceptance cannot be earned, James to show that genuine faith acts.",
      "What Trent condemned: its canon on faith alone rejects the view that “nothing else is required to co-operate” in obtaining justification, and that a person need not be “prepared and disposed by the movement of his own will” (Session 6, canon 9). That preparation is itself moved by God: Trent teaches that it begins from God's prevenient grace, “without any merits existing on their parts” (Session 6, ch. 5). Trent rejects “faith alone” in this sense, not every use of the phrase [cite:akin-faith-and-works]. It also rejects the view that a person “once justified can sin no more, nor lose grace” (canon 23). Catholics and Protestants have narrowed some disagreements since then, as the Joint Declaration shows, but differences remain over justification, merit, and assurance.",
      "Growth and merit: once justified, the faithful grow in grace through faith “co-operating with good works” (Trent, Session 6, ch. 10). Any merit belongs first to God's grace (CCC 2008–2011).",
      "Common ground: the Catholic Church and the Lutheran World Federation declared that they agree on basic truths of the doctrine of justification (Joint Declaration 40), confessing together that God accepts us by grace alone, through faith in Christ's saving work, and not because of any merit of ours (15). They also noted remaining differences of emphasis, such as how Lutherans speak of faith alone and Catholics of the renewal of the person (Joint Declaration 25–27). The Declaration was signed by Lutherans and Catholics in 1999. The World Methodist Council (2006) and the World Communion of Reformed Churches (2017) later formally associated themselves with it, and the Anglican Consultative Council welcomed and affirmed its substance (2016); other Protestant churches are not parties to it.",
      "An early witness: around 96, St. Clement of Rome wrote that Christians “are not justified by ourselves, nor by our own wisdom, or understanding, or godliness, or works which we have wrought in holiness of heart; but by that faith through which, from the beginning, Almighty God has justified all men” (1 Clement 32). In the next breath he asks whether we should therefore “become slothful in well-doing, and cease from the practice of love,” and answers: “God forbid,” urging Christians to “hasten with all energy and readiness of mind to perform every good work” (1 Clement 33). Catholics and Protestants both appeal to Clement; his letter shows the earliest Church holding together justification as God's gift and the call to good works done in love.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1987–1993", url: ccc("__P6Y") },
        { paragraphs: "2006–2011", url: ccc("__P70") },
      ],
      scripture: [
        { passage: "Romans 3:21–28", url: bible("romans/3") },
        { passage: "Ephesians 2:8–10", url: bible("ephesians/2") },
        { passage: "James 2:14–26", url: bible("james/2") },
        { passage: "Galatians 5:6", url: bible("galatians/5") },
      ],
      documents: ["joint-declaration-justification", "trent-session-6"],
    },
    resources: ["ca-grace", "ca-assurance-of-salvation", "akin-faith-and-works", "clement-1-corinthians", "video-barron-faith-alone", "video-ciy-261-justification"],
    related: ["how-are-we-saved", "what-is-grace", "catholic-and-protestant-differences", "sola-scriptura"],
    debate: {
      catholicPosition: {
        summary:
          "We are justified by God's grace, received through faith and Baptism, because of the merits of Christ; no one can merit the grace of justification. Justification both forgives sin and renews the person inwardly. Good works done in grace are the fruit of that grace and, by God's free promise, merit growth in grace and eternal life, yet even these merits are God's gifts (Council of Trent, Session 6; CCC 1987–2011).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants hold that sinners are justified by grace alone through faith alone (sola fide), for Christ's sake, not because of any works. The Augsburg Confession teaches that people “cannot be justified before God by their own strength, merits, or works, but are freely justified for Christ's sake, through faith” (Article IV). This does not mean good works are unnecessary: the same Confession teaches that “this faith is bound to bring forth good fruits” (Article VI), and the Westminster Confession says justifying faith “is no dead faith, but worketh by love” (11.2).",
          variations:
            "Protestant traditions explain the relation in different ways. The Westminster Confession describes justification as God “pardoning their sins” and “imputing the obedience and satisfaction of Christ unto them,” “not by infusing righteousness into them” (11.1). The Lutheran Formula of Concord holds that the regenerate are bound to do good works, but that works must be excluded “in the question concerning salvation as in the article of justification” (Epitome IV). The Baptist Faith and Message calls justification God's “gracious and full acquittal” of sinners who repent and believe, followed by sanctification (Article IV). The Joint Declaration of 1999 involves Lutherans and Catholics only.",
          arguments: [
            {
              claim: "Catholics teach that people earn salvation by their works.",
              response:
                "The Catholic Church teaches that “no one can merit the initial grace of forgiveness and justification” (CCC 2010) and that the merit of good works “is to be attributed in the first place to the grace of God” (CCC 2008). The Council of Trent taught that nothing that precedes justification, “whether faith or works,” merits it (Session 6, ch. 8).",
              authority: "doctrine",
            },
            {
              claim: "Justification is God's legal declaration that we are righteous for Christ's sake, not an inner renewal.",
              response:
                "Catholics hold that God's declaration is effective: justification “is not only the remission of sins, but also the sanctification and renewal of the interior man” (CCC 1989), and God “makes us inwardly just by the power of his mercy” (CCC 1992). The Lutheran explanation in the Joint Declaration also confesses that in Christ justification and renewal belong together (26), though the two traditions still differ in emphasis.",
              authority: "doctrine",
            },
            {
              claim: "If good works merit eternal life, believers cannot have assurance; they must trust their own performance.",
              response:
                "The Church teaches that “our merits are God's gifts” (CCC 2009) and that the faithful “rightly hope for the grace of final perseverance” from God's mercy (CCC 2016). In the Joint Declaration, Catholics explain that speaking of merit is meant to stress responsibility for one's actions, not to deny that good works are gifts, and still less to deny that justification always remains a gift of grace that no one earns (38). Catholics and Protestants still differ on what assurance of salvation a believer can have.",
              authority: "doctrine",
            },
          ],
          sources: ["augsburg-confession", "formula-of-concord-ep4", "westminster-confession", "baptist-faith-message"],
        },
      ],
    },
  },
  {
    slug: "what-happens-when-we-die",
    title: "Death and Judgment",
    question: "What happens when we die?",
    alsoKnownAs: ["Particular judgment", "Last things", "Death"],
    category: "beliefs",
    keywords: ["what happens when you die", "after death", "particular judgment", "judgment", "soul", "last things", "four last things", "resurrection of the body", "Last Judgment", "reincarnation", "near death", "afraid of dying", "fear of death", "scared of dying"],
    summary:
      "At death the soul is separated from the body and meets Christ in the particular judgment. Those who die in God's grace go to heaven, either immediately or after a final purification (purgatory); those who die in unrepented mortal sin, freely refusing God's love, are separated from him in hell. At the end of time Christ will return, the dead will rise, and the Last Judgment will take place.",
    explanation: [
      "Death: death “puts an end to human life as the time open to either accepting or rejecting the divine grace manifested in Christ” (CCC 1021). Hebrews teaches that human beings die once, and after that comes judgment (Hebrews 9:27).",
      "The particular judgment: “Each man receives his eternal retribution in his immortal soul at the very moment of his death, in a particular judgment that refers his life to Christ” (CCC 1022). St. John of the Cross said, “At the evening of life, we shall be judged on our love” (quoted in CCC 1022).",
      "Three possible destinies: heaven, “through a purification or immediately,” or everlasting separation from God (CCC 1022). See “What is heaven?”, “What is purgatory?”, and “Is hell real?”",
      "Christian hope: for those who die in Christ, death is a sharing in his death so that they can share his Resurrection (CCC 1006, 1010). Jesus promised the repentant thief that he would be with him in Paradise that very day (Luke 23:43).",
      "The end of time: our souls will be reunited with our bodies on the day of resurrection (CCC 1005), and Christ will come in glory to judge the living and the dead. Christians do not believe in reincarnation: we live one earthly life (Hebrews 9:27).",
      "The resurrection of the body: in death the body decays and the soul goes to meet God, “while awaiting its reunion with its glorified body” (CCC 997). We will rise with our own bodies, but transformed, as Christ's risen body was both truly his and no longer subject to death (CCC 999). Paul compares it to a seed that is sown perishable and raised imperishable (1 Corinthians 15:42–44).",
      "If you are afraid of dying: fear of death is human; Jesus himself was distressed in Gethsemane (Matthew 26:37–38). “Because of Christ, Christian death has a positive meaning” (CCC 1010), and Paul was convinced that neither death nor life can separate us from God's love in Christ (Romans 8:38–39). Bringing the fear to God in prayer, talking with a priest, and, when the time comes, receiving the sacraments for the sick and dying all help. See also “How do I cope with losing someone I love?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1005–1007, 1010", url: ccc("__P2I") },
        { paragraphs: "1021–1022", url: ccc("__P2L") },
        { paragraphs: "997–999", url: ccc("__P2H") },
      ],
      scripture: [
        { passage: "Hebrews 9:27–28", url: bible("hebrews/9") },
        { passage: "Luke 23:39–43", url: bible("luke/23") },
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
        { passage: "1 Corinthians 15:42–44", url: bible("1corinthians/15") },
      ],
      documents: ["spe-salvi"],
    },
    resources: ["ca-particular-final-judgment"],
    related: ["heaven", "purgatory", "hell", "resurrection", "catholic-funerals-and-grief", "coping-with-grief"],
  },
  {
    slug: "heaven",
    title: "Heaven",
    question: "What is heaven?",
    alsoKnownAs: ["Beatific vision", "Eternal life", "Paradise"],
    category: "beliefs",
    keywords: ["heaven", "what is heaven like", "beatific vision", "seeing God", "eternal life", "paradise", "will we know each other in heaven", "new heavens and new earth", "who goes to heaven"],
    summary:
      "Heaven is perfect, everlasting communion of life and love with God, the Holy Trinity, together with Mary, the angels, and all the saints. Those who die in God's grace and are fully purified see God “face to face.” It is the fulfillment of every human longing, a happiness beyond anything we can imagine.",
    explanation: [
      "Seeing God: those who die in God's grace and are perfectly purified “see him as he is,” face to face (CCC 1023; 1 John 3:2). The Church calls this “the beatific vision” (CCC 1028). Paul writes that now we see dimly, like a reflection in a mirror, but then we will see face to face (1 Corinthians 13:12).",
      "Communion: heaven is “this communion of life and love with the Trinity, with the Virgin Mary, the angels and all the blessed,” the “ultimate end and fulfillment of the deepest human longings” (CCC 1024).",
      "Being with Christ: to live in heaven is “to be with Christ”; the blessed do not lose their identity but find their true selves (CCC 1025). Christ “opened” heaven to us by his death and Resurrection (CCC 1026).",
      "Beyond words: Scripture speaks of heaven in images, life, light, peace, a wedding feast, the Father's house, the heavenly Jerusalem, because it is “beyond all understanding and description” (CCC 1027). Paul says that no eye has seen and no ear has heard what God has prepared for those who love him (1 Corinthians 2:9).",
      "Not idle: the blessed “continue joyfully to fulfill God's will” and reign with Christ (CCC 1029); at the end, God will make all things new (Revelation 21:1–5).",
      "Those we love: because heaven is communion with God and “all the blessed,” Christians hope to be with those they love who die in Christ. A Byzantine funeral prayer quoted in the Catechism speaks of “a communion and a reunion,” because “we will find one another again in the same place” (CCC 1690). This hope rests on God's mercy; apart from the saints it has canonized, the Church does not declare that a particular person is in heaven, and it keeps praying for those who have died (see “How do I cope with losing someone I love?”).",
      "An early witness: St. Augustine ended The City of God with this picture of eternal life: “There we shall rest and see, see and love, love and praise. This is what shall be in the end without end” (City of God 22.30).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1023–1029", url: ccc("__P2M") },
        { paragraphs: "1690", url: ccc("__P5C") },
      ],
      scripture: [
        { passage: "1 Corinthians 13:12", url: bible("1corinthians/13") },
        { passage: "1 John 3:2", url: bible("1john/3") },
        { passage: "1 Corinthians 2:9", url: bible("1corinthians/2") },
        { passage: "Revelation 21:1–5", url: bible("revelation/21") },
      ],
      documents: ["spe-salvi"],
    },
    resources: ["ca-heaven-akin", "augustine-city-of-god-22"],
    related: ["what-happens-when-we-die", "purgatory", "what-is-a-saint", "resurrection", "coping-with-grief"],
  },
  {
    slug: "hell",
    title: "Hell",
    question: "Is hell real?",
    alsoKnownAs: ["Eternal punishment", "Gehenna", "Damnation"],
    category: "beliefs",
    keywords: ["hell", "is hell real", "eternal punishment", "Gehenna", "damnation", "would a loving God send people to hell", "who goes to hell", "is anyone in hell", "fire", "annihilation"],
    summary:
      "Yes. The Catholic Church teaches that hell exists and is eternal. It is the state of definitive self-exclusion from communion with God, chosen by those who freely refuse his love to the end by dying in unrepented mortal sin. Its chief pain is separation from God, for whom we were made. God predestines no one to hell, and the Church prays for the salvation of all.",
    explanation: [
      "Jesus' warnings: Jesus speaks often of Gehenna and “the unquenchable fire” (CCC 1034) and of the judgment at which the wicked go away to eternal punishment and the righteous to eternal life (Matthew 25:46).",
      "Self-exclusion: “We cannot be united with God unless we freely choose to love him.” To die in mortal sin without repenting and accepting God's merciful love means remaining separated from him by our own free choice; this “state of definitive self-exclusion from communion with God and the blessed is called ‘hell’” (CCC 1033). Archbishop Fulton Sheen explained this in terms of love: love seeks to be returned, and Divine Love can forgive any injury or betrayal, but not a final refusal to love in return: the one thing love cannot forgive is the refusal to love [cite:sheen-moral-universe].",
      "What the Church affirms: the existence of hell and its eternity; “the chief punishment of hell is eternal separation from God” (CCC 1035).",
      "Not God's wish: “God predestines no one to go to hell”; it requires a willful turning away from God and persistence in it until the end (CCC 1037). Peter writes that the Lord does not want anyone to perish, but wants all to come to repentance (2 Peter 3:9).",
      "A call to conversion: the teaching on hell is above all “a call to the responsibility incumbent upon man to make use of his freedom” and “an urgent call to conversion” (CCC 1036). Jehovah's Witnesses understand hell differently; their view and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [{ paragraphs: "1033–1037", url: ccc("__P2O") }],
      scripture: [
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
        { passage: "Mark 9:43–48", url: bible("mark/9") },
        { passage: "2 Peter 3:9", url: bible("2peter/3") },
        { passage: "1 John 3:14–15", url: bible("1john/3") },
      ],
      documents: ["spe-salvi"],
    },
    resources: ["ncr-brugger-hell", "sheen-moral-universe"],
    related: ["what-happens-when-we-die", "mortal-and-venial-sin", "heaven", "problem-of-evil"],
    debate: {
      catholicPosition: {
        summary:
          "Hell is the state of definitive self-exclusion from communion with God, chosen by those who die in mortal sin without repenting and accepting God's merciful love. The Church affirms its existence and eternity; its chief punishment is eternal separation from God. God predestines no one to hell, wills all to be saved, and does not reveal anyone's final state: “we must entrust judgment of persons to the justice and mercy of God” (CCC 1033–1037, 1861).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "jehovahs-witnesses",
          position:
            "Jehovah's Witnesses teach that the Bible words translated “hell,” Sheol and Hades, refer to “the common grave of mankind,” where the dead are unconscious, and that death, not torment, is the penalty for sin. They hold that “the idea of eternal torment is repugnant to God,” that “God will annihilate, or permanently destroy, the wicked,” and that Gehenna means “eternal destruction.”",
          arguments: [
            {
              claim: "Sheol and Hades simply mean the grave, so the Bible's “hell” is not a place of punishment.",
              response:
                "Catholics agree that Sheol and Hades usually mean the abode of the dead, which the Creed calls “hell” when it says Christ descended there (CCC 633); that is different from the hell of the damned. Catholic teaching on eternal punishment rests on Jesus' warnings about Gehenna and its fire that is never put out (Mark 9:43) and on the final judgment, at which the wicked go away to eternal punishment and the righteous to eternal life (Matthew 25:46).",
              authority: "doctrine",
            },
            {
              claim: "A loving God would not punish anyone forever; the wages of sin is death (Romans 6:23).",
              response:
                "The Church teaches that God “predestines no one to go to hell” (CCC 1037) and that hell is the self-chosen state of those who refuse his love to the end (CCC 1033); its chief pain is separation from the God for whom we were made (CCC 1035). Mortal sin requires grave matter, “full knowledge and deliberate consent” (CCC 1857), and the Church never declares that any particular person is lost (CCC 1861). How eternal loss is reconciled with God's mercy remains a question theologians continue to reflect on.",
              authority: "doctrine",
            },
            {
              claim: "“Eternal destruction” means that the wicked simply cease to exist.",
              response:
                "Catholics read Jesus' parallel between eternal punishment and eternal life (Matthew 25:46) as describing two lasting destinies, and Paul's description of everlasting ruin as separation from the presence of the Lord (2 Thessalonians 1:9), not annihilation.",
              authority: "apologetic-argument",
            },
          ],
          sources: ["jw-hell"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Ephesians, Chapter 16 (c. 107)",
          note: "Warns that one who corrupts the faith “shall go away into everlasting fire.”",
          url: "https://www.newadvent.org/fathers/0104.htm",
        },
      ],
    },
  },
  {
    slug: "purgatory",
    title: "Purgatory",
    question: "What is purgatory?",
    alsoKnownAs: ["Final purification", "Praying for the dead", "Holy souls"],
    category: "beliefs",
    keywords: ["purgatory", "what is purgatory", "final purification", "praying for the dead", "holy souls", "is purgatory in the Bible", "2 Maccabees 12", "1 Corinthians 3:15", "Mass for the dead", "All Souls", "indulgences", "indulgences", "buy forgiveness", "selling indulgences"],
    summary:
      "Purgatory is the final purification of those who die in God's grace and friendship but are not yet perfectly purified. They are assured of heaven, and are made ready for the holiness needed to see God. It is not a second chance or a place of punishment like hell. The Church prays for those being purified, especially at Mass.",
    explanation: [
      "What the Church teaches: “All who die in God's grace and friendship, but still imperfectly purified, are indeed assured of their eternal salvation; but after death they undergo purification, so as to achieve the holiness necessary to enter the joy of heaven” (CCC 1030). This is “entirely different from the punishment of the damned” (CCC 1031). The Councils of Florence and Trent formulated the doctrine (CCC 1031; Trent, Session 25). It is not a second chance: only those who die in God's grace are purified.",
      "Why it exists: Archbishop Fulton Sheen summed it up by contrasting three states: heaven is love without suffering, hell is suffering without love, and purgatory is suffering with love. He grounded it in God's perfect purity, since no impurity can enter the heavenly city (Revelation 21:27), and called it a creation of God's mercy, which also lets the love of those left behind reach the dead through their prayers [cite:sheen-moral-universe]. Fr. Mike Schmitz explains its purpose: the goal of life is to love God for his own sake, loving the Giver more than his gifts, and if that purification of love is not finished in this life, it is completed before we see him: “Getting your heart ready to truly love is the purpose of this life…and Purgatory” [cite:schmitz-why-purgatory].",
      "Praying for the dead: the doctrine is tied to the ancient practice of praying for the dead, already found in Scripture: Judas Maccabeus offered a sacrifice of atonement for the dead so that they might be freed from their sin (2 Maccabees 12:46; CCC 1032). The Church offers prayer, the Eucharist, almsgiving, and penance for them (CCC 1032). Around 200, Tertullian wrote that Christians “make offerings for the dead as birthday honours” on the anniversaries of their deaths (De Corona 3), and around 350 Cyril of Jerusalem explained that the Church prays for the departed, “believing that it will be a very great benefit to the souls” (Mystagogical Lecture 5.9).",
      "Scripture: Catholics also point to Paul's words that on the day of judgment a person's work will be tested by fire, and that the person will come through, but as if through flames (1 Corinthians 3:15), and to the teaching that no impurity can enter the heavenly city (Revelation 21:27) and that holiness is needed to see the Lord (Hebrews 12:14). These texts point toward purification rather than prove it: Protestant interpreters usually read 1 Corinthians 3 as the testing of Christian workers' labor at the final judgment, and the Church cites it together with other texts and the practice of prayer for the dead (CCC 1031–1032).",
      "Doctrine and imagery: the doctrine itself is the reality of purification after death and the value of prayer for the dead. How it happens is not defined. The tradition speaks of a “cleansing fire” (CCC 1031); Pope Benedict XVI noted that some recent theologians understand that fire as Christ himself, whose loving gaze burns away all that is false and heals us (Spe Salvi 47). That is a theological opinion, not a defined teaching.",
      "Other Christians: many Protestants reject purgatory, and Orthodox Christians pray for the departed while not accepting the Western doctrine as it is formulated. Their views and the Catholic responses are set out below.",
      "Can Catholics buy forgiveness with indulgences? No. Sins are forgiven through repentance and, for grave sins, the sacrament of Confession. An indulgence applies only to sins “whose guilt has already been forgiven”: it remits the “temporal punishment” due to sin, which the Church understands not as “vengeance inflicted by God from without” but as the purification of an unhealthy attachment (CCC 1471–1472). Jimmy Akin compares temporal punishment to parents who forgive a child but still let some consequences stand, and who may lighten them when the child is truly sorry and works to make amends; through the power of the keys, the Church attaches such relief to prayers and good works that help us grow in holiness [cite:video-akin-indulgences]. The sale of indulgences was a real abuse in the late Middle Ages and helped spark the Reformation; the Council of Trent ordered that “all evil gains for the obtaining thereof … be wholly abolished” (Session 25). See “What was the Protestant Reformation?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "958", url: ccc("__P2B") },
        { paragraphs: "1030–1032", url: ccc("__P2N") },
        { paragraphs: "1471–1472", url: ccc("__P4G") },
      ],
      scripture: [
        { passage: "2 Maccabees 12:38–46", url: bible("2maccabees/12") },
        { passage: "1 Corinthians 3:10–15", url: bible("1corinthians/3") },
        { passage: "Revelation 21:27", url: bible("revelation/21") },
        { passage: "Matthew 12:32", url: bible("matthew/12") },
      ],
      documents: ["trent-session-25", "spe-salvi"],
    },
    resources: ["ca-purgatory", "ascension-purgatory", "westminster-confession", "tertullian-de-corona", "cyril-catechetical-lecture-23", "ca-primer-indulgences", "video-akin-indulgences", "schmitz-why-purgatory", "sheen-moral-universe", "video-ascension-what-is-purgatory", "video-bith-made-up-purgatory", "video-pitre-purgatory-bible", "video-akin-christ-paid-indulgences"],
    related: ["what-happens-when-we-die", "heaven", "mass-intercessions", "catholic-bible-books", "catholic-funerals-and-grief"],
    debate: {
      catholicPosition: {
        summary:
          "All who die in God's grace and friendship but still imperfectly purified are assured of their salvation, and after death they undergo purification to reach the holiness needed for heaven. This final purification of the elect is “entirely different from the punishment of the damned,” and the faithful help those being purified by their prayers, above all the Eucharist. The Church formulated this teaching at the Councils of Florence and Trent (CCC 1030–1032).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Most Protestants hold that Christ's sacrifice fully atones for the sins of believers, who go to be with the Lord at death, so there is no purification after death. The Westminster Confession teaches that besides heaven and hell, “for souls separated from their bodies, the Scripture acknowledgeth none” (32.1).",
          variations:
            "The Lutheran Smalcald Articles objected especially to the belief that the Mass frees souls from sins “in purgatory,” insisting that “only the Lamb of God shall and must do this” (Part II, Article II).",
          arguments: [
            {
              claim: "Purgatory denies that Christ's sacrifice is sufficient.",
              response:
                "Catholics believe Christ's sacrifice alone saves. Those being purified are already saved (CCC 1030); purification completes Christ's work in them rather than adding a payment to it. Paul speaks of a person whose work is tested on the day of judgment and who comes through, but as if through flames (1 Corinthians 3:15).",
              authority: "doctrine",
            },
            {
              claim: "Purgatory is not in Scripture, and 2 Maccabees is not even in the Protestant Bible.",
              response:
                "The prayer for the dead in 2 Maccabees 12:46 belongs to the Old Testament the Church received (see “Why do Catholic Bibles have more books?”). The Church also cites Christ's words about a sin that will not be forgiven in this age or in the age to come (Matthew 12:32; CCC 1031) and the Church's practice of praying for the dead from the beginning (CCC 1032).",
              authority: "apologetic-argument",
            },
          ],
          sources: ["westminster-confession", "smalcald-articles-ii"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Orthodox Christians pray for the departed constantly: at death, at the funeral, on the third, ninth, and fortieth days, and on anniversaries, convinced that the living and the departed are united in the communion of saints. But the Orthodox Churches have not accepted the Western doctrine of purgatory. The Orthodox Church in America explains that it “does not believe in purgatory as a ‘third’ or ‘alternate’ state to heaven and hell,” and that there is no concept of indulgences in Orthodox Christianity.",
          variations:
            "Orthodox explanations of the state of the departed vary. The Confession of Dositheus, adopted by the Synod of Jerusalem in 1672 to answer the Calvinist-leaning confession attributed to Patriarch Cyril Lucaris, taught that the souls of those who repented but did not bring forth fruits of repentance suffer for their sins after death and can be delivered through the prayers of priests, the almsgiving of their relatives, and above all the bloodless sacrifice of the Liturgy (Decree 18). It does not use the word purgatory. It is a seventeenth-century text written for a particular controversy, and Orthodox writers today, such as those cited above, do not all explain the state of the departed in its terms.",
          arguments: [
            {
              claim: "Purgatory turns the afterlife into a third place of punishment between heaven and hell.",
              response:
                "Catholics agree that there is no third final destiny. Purgatory is the final purification of those already saved, “entirely different from the punishment of the damned” (CCC 1031). The Church does not define how this purification takes place; Pope Benedict XVI noted that some theologians understand the purifying fire as Christ himself, whose gaze heals us through a transformation that is truly painful (Spe Salvi 47).",
              authority: "doctrine",
            },
            {
              claim: "Legal ideas of temporal punishment and indulgences are foreign to an Eastern understanding of salvation as healing.",
              response:
                "Catholic teaching also speaks of purification as healing. The Catechism says temporal punishment “must not be conceived of as a kind of vengeance inflicted by God from without, but as following from the very nature of sin” (CCC 1472), and Spe Salvi describes the encounter with Christ as a pain that is also blessed (47). Catholics and Orthodox share prayer for the departed; the open question is how to express what that prayer achieves.",
              authority: "doctrine",
            },
          ],
          sources: ["oca-qa-prayers-for-departed", "oca-qa-indulgences", "oca-breck-pray-for-departed", "confession-of-dositheus"],
        },
      ],
      fathers: [
        {
          name: "St. Augustine of Hippo",
          work: "Confessions, Book 9, Chapter 11 (c. 397)",
          note: "His dying mother, St. Monica, asks: “This only I ask, that you will remember me at the Lord's altar, wherever you be.”",
          url: "https://www.newadvent.org/fathers/110109.htm",
        },
      ],
    },
  },
  {
    slug: "salvation-of-non-christians",
    core: 3,
    title: "Salvation of Non-Christians",
    question: "Can non-Christians be saved?",
    alsoKnownAs: ["Extra Ecclesiam nulla salus", "Invincible ignorance", "No salvation outside the Church"],
    category: "beliefs",
    keywords: ["can non-Christians be saved", "outside the Church no salvation", "extra ecclesiam nulla salus", "invincible ignorance", "what about people who never heard of Jesus", "salvation of other religions", "Muslims saved", "atheists saved", "anonymous Christians", "mission"],
    summary:
      "The Church teaches that all salvation comes from Christ through his Church, and also that those who, through no fault of their own, do not know Christ or the Church, but sincerely seek God and try to do his will as their conscience shows them, may be saved by God's grace in ways known to him. This does not make all religions equal or mission unnecessary; the Church is still called to proclaim Christ to everyone.",
    explanation: [
      "All salvation comes through Christ: Peter proclaims that salvation is found in no one else (Acts 4:12). Reformulated positively, the ancient saying “outside the Church there is no salvation” means that “all salvation comes from Christ the Head through the Church which is his Body” (CCC 846). Those who know the Church is necessary and refuse to enter it cannot be saved (CCC 846).",
      "Those who do not know: the teaching “is not aimed at those who, through no fault of their own, do not know Christ and his Church.” Those who “seek God with a sincere heart, and, moved by grace, try in their actions to do his will as they know it through the dictates of their conscience — those too may achieve eternal salvation” (CCC 847; Lumen Gentium 16).",
      "Still by grace: such people are saved not by their own goodness or by their religion as such, but by Christ's grace working in ways known to God (CCC 848, 1260). Paul writes that God wants all people to be saved and to come to know the truth (1 Timothy 2:4).",
      "Mission remains: God can lead people to faith in ways known to himself, but “the Church still has the obligation and also the sacred right to evangelize all men” (CCC 848). The Church respects what is true and holy in other religions while proclaiming Christ, who called himself the way, the truth, and the life (John 14:6; Nostra Aetate 2).",
      "Other religions understand the goal of life differently, so “salvation” is not a shared term. Many Hindu traditions seek moksha, liberation from the cycle of birth and rebirth; Buddhism teaches the end of suffering through the Noble Eightfold Path, leading to awakening and nirvana; Sikhism seeks mukti, union with the one God by the Guru's grace. Each of these traditions is internally diverse, and each is introduced more fully in “Do all religions lead to God?” The Church holds that what is true and good in them may be a preparation for the Gospel (CCC 843), while salvation itself comes from Christ. Evangelical and Jewish views, and the Catholic responses, are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "846–848", url: ccc("__P29") },
        { paragraphs: "1257–1260", url: ccc("__P3M") },
      ],
      scripture: [
        { passage: "Acts 4:12", url: bible("acts/4") },
        { passage: "1 Timothy 2:3–6", url: bible("1timothy/2") },
        { passage: "John 14:6", url: bible("john/14") },
        { passage: "Romans 2:14–16", url: bible("romans/2") },
      ],
      documents: ["lumen-gentium", "dominus-iesus", "nostra-aetate"],
    },
    resources: ["ca-salvation-outside-church", "video-schmitz-heaven-only-catholics", "video-ciy-118-non-christians"],
    related: ["how-are-we-saved", "baptism", "what-is-the-church", "heaven"],
    debate: {
      catholicPosition: {
        summary:
          "All salvation comes from Christ the Head through the Church, his Body. Those who, through no fault of their own, do not know the Gospel or the Church, but seek God with a sincere heart and, moved by grace, try to do his will as their conscience shows it, may attain eternal salvation (Lumen Gentium 16; CCC 846–848). The Church does not pronounce on any individual's eternal destiny, and she remains bound to proclaim the Gospel to all.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "evangelical",
          position:
            "The Lausanne Covenant teaches that “there is only one Saviour and only one gospel.” It recognizes that “everyone has some knowledge of God through his general revelation in nature,” but denies that this can save, “for people suppress the truth by their unrighteousness,” and holds that “those who reject Christ repudiate the joy of salvation and condemn themselves to eternal separation from God.”",
          variations:
            "The same Covenant affirms that “God loves everyone, not wishing that any should perish but that all should repent,” and rejects “every kind of syncretism and dialogue which implies that Christ speaks equally through all religions and ideologies.”",
          arguments: [
            {
              claim: "General revelation in nature cannot save; only explicit faith in Christ can.",
              response:
                "Catholics agree that nature alone does not save and that there is salvation only through Christ (Acts 4:12; CCC 846). The Catholic teaching is not that people are saved by natural knowledge or by their own religion, but that Christ's grace can reach those who, through no fault of their own, have not received the Gospel, “in ways known to himself” (CCC 848; Lumen Gentium 16).",
              authority: "doctrine",
            },
            {
              claim: "If non-Christians can be saved, there is no reason for mission.",
              response:
                "The Church teaches that, although God can lead people to faith in ways known to himself, she “still has the obligation and also the sacred right to evangelize all men” (CCC 848). Those outside the Church who receive grace are still, “objectively speaking,” in “a gravely deficient situation” compared with those who have the fullness of the means of salvation (Dominus Iesus 22).",
              authority: "doctrine",
            },
          ],
          sources: ["lausanne-covenant"],
        },
        {
          tradition: "judaism",
          position:
            "Judaism does not require non-Jews to become Jewish in order to have a share in the world to come. Maimonides teaches that a non-Jew who accepts and carefully observes the seven commandments given to the descendants of Noah, because God commanded them in the Torah, “is considered one of ‘the pious among the gentiles’ and will merit a share in the world to come” (Mishneh Torah, Kings and Wars 8:11).",
          arguments: [
            {
              claim: "God's covenant with Israel remains, so Jews do not need Christ in order to be saved.",
              response:
                "The Church teaches that God's covenant with Israel “has never been revoked” (CCC 121) and that the Jewish faith is “a response to God's revelation in the Old Covenant” (CCC 839). She also confesses Christ as the Savior of all. A 2015 reflection of the Vatican's Commission for Religious Relations with the Jews, which states that it is not a magisterial document, says that Jews' share in God's salvation is beyond theological doubt, but that how this is possible without explicitly confessing Christ remains a divine mystery we cannot fathom.",
              authority: "theological-opinion",
            },
          ],
          sources: ["sefaria-mt-kings-8-11"],
        },
      ],
    },
  },
];
