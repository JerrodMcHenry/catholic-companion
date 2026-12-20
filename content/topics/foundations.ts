// Learn › What Catholics Believe: Foundations of Catholicism.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const foundations: Topic[] = [
  {
    slug: "what-do-catholics-believe",
    title: "Catholic Beliefs",
    question: "What do Catholics believe, in a nutshell?",
    alsoKnownAs: ["Deposit of faith"],
    category: "beliefs",
    keywords: ["Catholic beliefs", "Catholic faith", "Catholicism", "basics", "overview", "teachings", "four pillars", "what is Catholicism", "why consider Catholicism", "why become Catholic"],
    summary:
      "Catholics believe in one God, who is Father, Son, and Holy Spirit, and in Jesus Christ, God's Son, who became man, died for our sins, and rose from the dead. They believe Christ founded the Church to hand on his teaching and his life, especially through the sacraments. The Catechism gathers the whole faith into four parts: what Catholics believe (the Creed), how they celebrate it (the sacraments), how they live it (the Commandments), and how they pray (the Lord's Prayer).",
    explanation: [
      "Catholic faith is first a response to God, who has made himself known and invites everyone into friendship with him. Its content is summed up in the Creed, the short statement of belief that Christians have professed since the early centuries.",
      "The story in brief: God, who needs nothing, created us “in a plan of sheer goodness” to share his own life (CCC 1). Our first parents turned away from him, and sin and death entered the world (CCC 397–400). God did not abandon us: he made covenants with Noah, Abraham, and Moses, formed Israel as his people, and through the prophets promised a Savior (CCC 54–64). In Jesus Christ, the Son of God became man, died for our sins, and rose from the dead. Through faith, conversion, and Baptism we receive his grace and begin a new life of faith, hope, and charity, loving God with all our heart and our neighbor as ourselves (CCC 1813, 2055). Christ nourishes that life in the Church through the sacraments and prayer, and calls us to grow in holiness until we share the life of heaven, “the ultimate end and fulfillment of the deepest human longings” (CCC 1024).",
      "At the center is Jesus Christ. Catholics believe he is truly God and truly man, that his death and resurrection save us from sin and death, and that he sends the Holy Spirit to make us children of God.",
      "Catholics believe that God's revelation reaches us through Sacred Scripture and Sacred Tradition, entrusted to the Church, and that the Church's teaching office serves that revelation faithfully.",
      "Faith is not only something to know but a life to live: through the sacraments, a moral life shaped by love of God and neighbor, and prayer. These are the four “pillars” on which the Catechism is built.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "13–17", url: ccc("__P5") },
        { paragraphs: "26", url: ccc("__P8") },
        { paragraphs: "185–197", url: ccc("__P14") },
      ],
      scripture: [
        { passage: "John 3:16", url: bible("john/3") },
        { passage: "1 Corinthians 15:3–4", url: bible("1corinthians/15") },
        { passage: "Matthew 28:19–20", url: bible("matthew/28") },
      ],
      documents: ["catechism-vatican", "compendium-ccc"],
    },
    resources: ["ca-what-catholics-believe", "video-bith-catholicism-10-min", "video-ciy-3-what-we-believe"],
    related: ["what-is-the-creed", "who-is-jesus", "what-is-the-church", "how-to-become-catholic"],
  },
  {
    slug: "what-does-catholic-mean",
    core: 4,
    title: "The Word “Catholic”",
    question: "What does “Catholic” mean?",
    alsoKnownAs: ["Catholicity", "Universal Church"],
    category: "beliefs",
    keywords: ["meaning of catholic", "universal", "Roman Catholic", "why called Catholic", "Catholic Church name", "Ignatius of Antioch"],
    summary:
      "“Catholic” means “universal,” in the sense of “according to the whole.” The Church calls itself catholic for two reasons: Christ is present in it with the fullness of the means of salvation, and it is sent to all people in every place and age. The name is ancient: early in the second century, St. Ignatius of Antioch already wrote of “the Catholic Church.”",
    explanation: [
      "The Church is catholic, first, because it is whole: Christ gives it the complete profession of faith, the full sacramental life, and ordained ministry handed down from the apostles.",
      "It is catholic, second, because it is for everyone. Christ sent the apostles to make disciples of all nations, so the Church is meant to embrace people of every culture, language, and time.",
      "St. Ignatius of Antioch, writing on his way to martyrdom, said that “wherever Jesus Christ is, there is the Catholic Church” (Letter to the Smyrnaeans 8). It is one of the earliest known uses of the phrase.",
      "In English, “Roman Catholic” is a common name, but the Church usually calls itself simply the Catholic Church, as in the title of the Catechism of the Catholic Church.",
      "Ignatius in context: Ignatius was urging the Christians of Smyrna to stay united with their bishop and to hold only a Eucharist celebrated by the bishop or someone he authorizes: “Wherever the bishop shall appear, there let the multitude of the people also be; even as, wherever Jesus Christ is, there is the Catholic Church” (Smyrnaeans 8). Scholars discuss whether he meant the whole Church in contrast to one local church, or the true and complete Church in contrast to breakaway groups; either way, he was not using the name of a denomination.",
      "Whole and universal: the Catechism keeps both senses. The Church is catholic because Christ is present in it with the fullness of the means of salvation, so that it was already catholic on the day of Pentecost, and because it is sent to the whole human race (CCC 830–831). Each diocese is a particular Church in which the one Catholic Church is truly present, and it is fully catholic through its communion with the others and with the Church of Rome, “which presides in charity” (CCC 832–834, quoting Ignatius).",
      "Cyril of Jerusalem: in his instructions for those preparing for Baptism, around 350, St. Cyril explained that the Church is called catholic because it extends over the whole world, teaches the whole of the faith, brings every kind of person to godliness, and treats and heals every kind of sin (Catechetical Lecture 18.23).",
      "Vincent of Lérins: around 434, Vincent wrote that what is “truly and in the strictest sense Catholic” is the faith held “everywhere, always, by all,” and proposed universality, antiquity and consent as tests of true doctrine (Commonitorium 2).",
      "Other Christians and the word: many Christians who are not Roman Catholic also confess the catholic Church. The Apostles' Creed, used by many Protestant churches, professes belief in “the holy catholic Church,” and the Orthodox Church in America teaches that “catholic” means full and complete, with nothing lacking [cite:st-oca-church]. When the Catholic Church uses the word as its name, it is claiming that the fullness of the Church subsists in its communion, not denying that others confess the same article of the Creed (CCC 816–819; see “Why is the Church called one, holy, catholic and apostolic?”).",
      "More than Roman: the Catholic Church is a communion of particular Churches with their own rites and traditions. Besides the Latin Church, the Eastern Catholic Churches, such as the Ukrainian, Maronite, Melkite, Syro-Malabar and Chaldean Churches, keep their own liturgies, spirituality and law while in full communion with the bishop of Rome (CCC 835; Orientalium Ecclesiarum 2–3).",
    ],
    teaching: {
      catechism: [{ paragraphs: "816–819, 830–835", url: ccc("__P29") }],
      scripture: [
        { passage: "Matthew 28:19–20", url: bible("matthew/28"), note: "The risen Jesus sends the eleven to make disciples of all nations and promises to be with them always. The NABRE notes say the mission is universal and probably includes Israel as well as the Gentiles. It is the root of the Church's catholicity in its second sense: sent to everyone (CCC 831, 849)." },
        { passage: "Ephesians 1:22–23", url: bible("ephesians/1"), note: "God has made Christ head over all things for the Church, which is his body, the fullness of the one who fills all things. The Catechism draws on this for the first sense of catholic: Christ's fullness present in the Church (CCC 830)." },
        { passage: "Acts 1:8", url: bible("acts/1"), note: "Before the Ascension Jesus promises the apostles the power of the Spirit and sends them as witnesses in Jerusalem, Judea, Samaria and to the ends of the earth. The rest of Acts follows that widening path, from Jerusalem to Rome." },
      ],
    },
    resources: ["ca-catholic-akin", "video-ciy-117-church-catholic", "ignatius-smyrnaeans", "st-cyril-jerusalem-18", "vincent-commonitorium", "st-oca-church", "st-cnewa-eastern-churches"],
    related: ["are-catholics-christians", "what-is-the-church", "what-do-catholics-believe", "did-jesus-found-a-church", "apostolic-succession", "marks-of-the-church"],
  },
  {
    slug: "are-catholics-christians",
    title: "Catholics and Christianity",
    question: "Are Catholics Christians?",
    category: "beliefs",
    keywords: ["are Catholics Christian", "Catholic vs Christian", "Catholic or Christian", "Christianity", "Protestant", "born again"],
    summary:
      "Yes: a Christian is someone who believes in Jesus Christ and is baptized into him, and Catholics are baptized believers who profess faith in Christ in the words of the ancient Creeds. The Catholic Church traces its history back to the apostles. Every Catholic is a Christian, though not every Christian is Catholic.",
    explanation: [
      "The name goes back to the first generation of believers: the disciples were first called Christians at Antioch (Acts 11:26). What makes someone a Christian is faith in Christ and Baptism, which the Catechism calls “the basis of the whole Christian life.”",
      "Catholics profess the Nicene Creed, which the Catechism notes is common to the great Churches of East and West: one God in three persons, and Jesus Christ, true God and true man, who died and rose for our salvation.",
      "The Catholic Church also recognizes other baptized believers as Christians. The Catechism teaches that those who believe in Christ and are properly baptized “have a right to be called Christians” and are brothers and sisters to Catholics, even though they are not in full communion with the Catholic Church.",
      "When someone asks whether Catholics are Christians, the real disagreement is usually about particular beliefs, such as the Church, the sacraments, or salvation. Common objections and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1213", url: ccc("__P3G") },
        { paragraphs: "1271", url: ccc("__P3N") },
        { paragraphs: "818, 838", url: ccc("__P29") },
      ],
      scripture: [{ passage: "Acts 11:19–26", url: bible("acts/11") }],
      documents: ["unitatis-redintegratio"],
    },
    resources: ["ca-are-catholics-christian", "video-schmitz-why-be-catholic"],
    related: ["catholic-and-protestant-differences", "what-does-catholic-mean", "what-is-the-creed", "sola-scriptura"],
    debate: {
      catholicPosition: {
        summary:
          "Catholics are Christians: they are baptized into Christ and profess the faith of the ancient Creeds, in the Church that traces its history to the apostles. The Catholic Church also recognizes all who believe in Christ and are properly baptized as Christians, brothers and sisters in the Lord, in real though imperfect communion with her.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestant confessions share the faith of the ancient Creeds with Catholics, and many Protestants regard Catholics as fellow Christians. Their disagreement is over whether Catholic teaching on matters such as justification, the Mass, and the papacy is faithful to the Gospel. The Lutheran reformers, presenting the Augsburg Confession in 1530, held that their teaching did not vary “from the Scriptures, or from the Church Catholic, or from the Church of Rome as known from its writers,” and that the dispute concerned “certain abuses.”",
          variations:
            "Protestant judgments differ. The Westminster Confession teaches that the visible church “consists of all those throughout the world that profess the true religion” (25.2), yet warns that some churches “have so degenerated, as to become no churches of Christ” (25.5) and denies that the pope can “in any sense” be head of the Church (25.6). Evangelical statements of faith stress personal faith in Christ and the new birth (NAE Statement of Faith).",
          arguments: [
            {
              id: "works-and-sacraments-added",
              claim: "Catholics add works, sacraments, and the Church to Christ, so they do not trust in Christ alone for salvation.",
              response:
                "Catholics believe salvation is God's free gift in Christ: “no one can merit the initial grace of forgiveness and justification” (CCC 2010). Catholics and Lutherans confessed together that God accepts us by grace alone, through faith in Christ's saving work, and not because of any merit of ours (Joint Declaration 15). The sacraments are Christ's own actions, not human achievements. See “How are we saved?” and “Are we saved by faith or by works?”",
              authority: "doctrine",
              standing: "Catholics hold that salvation is entirely God's gift in Christ and that sacraments and good works are means and fruits of that grace, not additions to it (CCC 1987–2011). The Joint Declaration on the Doctrine of Justification (1999) recorded substantial agreement between Catholics and Lutherans on this point, while differences remain.",
            },
            {
              id: "honor-belongs-to-god",
              claim: "Catholics give to Mary and the saints honor that belongs to God alone.",
              response:
                "The Church teaches that devotion to Mary “differs essentially from the adoration” given to God (CCC 971), and that veneration of images is “not the adoration due to God alone” (CCC 2132). Catholics worship God alone. See “Do Catholics worship Mary?”",
              authority: "doctrine",
              standing: "Catholic teaching distinguishes the worship due to God alone from the honor shown to Mary and the saints (CCC 971, 2132). Whether that distinction holds in practice is a fair question; the doctrine itself forbids giving divine honor to any creature.",
            },
            {
              id: "rituals-not-relationship",
              claim: "Being Catholic is about rituals and membership, not a personal relationship with Jesus.",
              response:
                "Catholics agree that faith must be personal. The Catechism defines faith as “a personal adherence of the whole man to God who reveals himself” (CCC 176) and says the faithful are to live “in a vital and personal relationship with the living and true God” (CCC 2558). Catholics would add that a sacramental, liturgical life is one of the ways that relationship is lived.",
              authority: "doctrine",
              standing: "Catholics agree that a merely external religion is not enough: the Catechism calls prayer “a vital and personal relationship with the living and true God” (CCC 2558). They see the sacraments and the Church as ways that relationship is lived, not substitutes for it.",
            },
          ],
          sources: ["augsburg-confession", "westminster-confession", "nae-statement-of-faith"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Smyrnaeans, Chapter 8 (c. 107)",
          note: "The earliest surviving use of “the Catholic Church”: “wherever Jesus Christ is, there is the Catholic Church.”",
          url: "https://www.newadvent.org/fathers/0109.htm",
        },
      ],
    },
  },
  {
    slug: "what-is-the-creed",
    title: "The Creed",
    question: "What is the Creed?",
    alsoKnownAs: ["Nicene Creed", "Apostles' Creed", "Profession of faith", "Symbol of faith"],
    category: "beliefs",
    keywords: ["creed", "Credo", "I believe", "statement of faith", "Nicene", "Apostles Creed", "Council of Nicaea", "Constantinople"],
    summary:
      "A creed is a short summary of the Christian faith; the word comes from the Latin credo, “I believe.” Catholics use two main creeds: the Apostles' Creed, the ancient baptismal creed of the Church of Rome, and the Nicene Creed, which comes from the first two ecumenical councils, in 325 and 381, and is professed at Sunday Mass.",
    explanation: [
      "From the beginning, the Church gathered the essentials of the faith into brief formulas, especially for people preparing for Baptism. These summaries are called professions of faith, creeds, or “symbols” of faith: a symbol was a token used to recognize a friend, and the Creed is a sign of recognition and communion among believers.",
      "The Apostles' Creed takes its name from being a faithful summary of the apostles' faith. The Nicene Creed grew out of the councils of Nicaea (325) and Constantinople (381), which defended faith in the divinity of the Son and of the Holy Spirit, and it remains common to the great Churches of East and West.",
      "Both creeds follow the three persons of the Trinity: the Father and creation, the Son and our redemption, and the Holy Spirit, the source of our sanctification. To pray the Creed with faith is to enter into communion with God and with the whole Church that professes it.",
    ],
    teaching: {
      catechism: [{ paragraphs: "185–197", url: ccc("__P14") }],
      scripture: [
        { passage: "1 Corinthians 15:3–5", url: bible("1corinthians/15") },
        { passage: "Matthew 28:19", url: bible("matthew/28") },
      ],
    },
    resources: ["ca-nicene-creed", "ca-which-creed-first", "video-bith-nicene-creed", "video-ciy-27-gift-of-creed", "vid-the-evangelical-power-of-the-nicene-creed"],
    related: ["what-do-catholics-believe", "what-is-the-trinity", "divinity-of-jesus", "mass-creed"],
  },
  {
    slug: "what-is-faith",
    core: 2,
    title: "Faith",
    question: "What is faith?",
    alsoKnownAs: ["Theological virtue of faith"],
    category: "beliefs",
    keywords: ["faith", "believe", "belief", "trust in God", "faith and reason", "doubt", "gift of faith", "doubt", "doubts about faith", "I have doubts", "losing my faith", "struggling to believe", "what is truth", "how can we know the truth", "faith and feelings"],
    summary:
      "For Catholics, faith is our response to God who reveals himself: trusting him personally and accepting as true what he has revealed. It is a gift of God's grace and also a free, fully human act. Faith is not opposed to reason; the same God gives both, so truth cannot contradict truth.",
    explanation: [
      "Faith has two sides that belong together: personal commitment to God, and assent to the truth he has revealed. We believe not because revealed truths are proved by our own reasoning, but because of the authority of God, who “can neither deceive nor be deceived” (CCC 156).",
      "Faith is a gift: no one can believe without the help of the Holy Spirit, who moves the heart and opens the mind. Yet believing is also a free human act. Trusting God is no more contrary to our dignity than trusting the word of someone we love.",
      "Faith seeks understanding. Believers want to know better the One they trust, and the Church teaches that genuine scientific research can never truly conflict with faith, because the same God made the world and revealed himself.",
      "Faith can grow or be lost. The Catechism encourages nourishing it with the word of God, with prayer, with love for others, and within the faith of the Church.",
      "Questions and doubts: not every question is a crisis of faith. Intellectual questions and difficulty understanding a teaching are normal; in St. John Henry Newman's words, “Ten thousand difficulties do not make one doubt” (CCC 157). The Catechism distinguishes involuntary doubt, “hesitation in believing, difficulty in overcoming objections connected with the faith, or also anxiety aroused by its obscurity,” from voluntary doubt, which disregards or refuses to hold as true what God has revealed (CCC 2088). Feeling uncertain is not the same as rejecting the faith. Fr. Mike Schmitz puts the difference simply: doubt is a decision, while a difficulty is a dilemma. (By “doubt” he means the deliberate, voluntary kind the Catechism describes.) Faith, he writes, is not the absence of struggle, and for someone wrestling to give their whole self to Christ, “it is not failure, it is engaging the call” [cite:schmitz-struggling-to-believe].",
      "Faith is not a feeling: faith rests on God who reveals himself, not on how certain we feel at a given moment (CCC 157). Scripture is honest about this. A father cried out to Jesus that he believed, and asked Jesus to help his unbelief (Mark 9:24), and even when the apostles saw the risen Lord, Matthew says they worshiped him, though some doubted (Matthew 28:17). Bring your questions to someone who can help, such as a priest or OCIA leader, read good books, and keep praying and going to Mass while you look for answers (CCC 162).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "142–143", url: ccc("__PU") },
        { paragraphs: "150", url: ccc("__PW") },
        { paragraphs: "153–165", url: ccc("__PX") },
        { paragraphs: "2088", url: ccc("__P7C") },
      ],
      scripture: [
        { passage: "Hebrews 11:1–6", url: bible("hebrews/11") },
        { passage: "John 20:24–29", url: bible("john/20") },
        { passage: "Mark 9:14–29", url: bible("mark/9") },
        { passage: "Matthew 28:16–20", url: bible("matthew/28") },
      ],
      documents: ["lumen-fidei", "dei-verbum"],
    },
    resources: ["video-aquinas101-faith-reason", "wof-i-believe", "schmitz-struggling-to-believe", "video-schmitz-question-faith", "video-barron-faith-is-isnt"],
    related: ["divine-revelation", "what-do-catholics-believe", "what-is-the-creed", "what-is-truth", "does-god-exist"],
  },
  {
    slug: "salvation-history",
    core: 2,
    title: "Salvation History and the Covenants",
    question: "What is the story of the Bible?",
    alsoKnownAs: ["Salvation history", "God's covenants", "The story of salvation"],
    category: "bible",
    keywords: ["salvation history", "covenant", "covenants", "story of the Bible", "Old Testament and New Testament", "big picture of the Bible", "Noah", "Abraham", "Moses", "David", "new covenant", "typology", "Old Testament fulfilled", "Pentecost", "new creation"],
    summary:
      "The Bible tells one story. God creates the world out of love; humanity turns away; and God patiently sets out to rescue us. Through covenants with Noah, Abraham, Moses and Israel, and David, and through the prophets' promise of a new covenant, God prepares for Jesus Christ. In Jesus' death and resurrection the new covenant is sealed, the Holy Spirit gathers the Church, and the story ends in a new creation where God dwells with his people forever.",
    explanation: [
      "Creation and the Fall: God made all things, and when he looked at everything he had made, he saw that it was very good (Genesis 1:31). He made human beings in his image to share his life (CCC 1). Our first parents' sin broke that friendship, but God at once promised that the serpent's power would be crushed by the woman's offspring (Genesis 3:15), a promise the Church calls the “first gospel” (CCC 410). See Original Sin.",
      "Covenants: a covenant is a sacred bond in which God binds himself to his people and calls them to faithfulness. After the flood God made with Noah an everlasting covenant with every living creature (Genesis 9:16; CCC 71). He called Abraham and promised that through him all the families of the earth would be blessed (Genesis 12:3; CCC 59). After freeing Israel from slavery, he made them his own people at Sinai and gave the Law through Moses (Exodus 19:5–6; CCC 62). To David he promised that his house, his kingdom, and his throne would endure forever (2 Samuel 7:16).",
      "The prophets and a new covenant: Israel repeatedly broke the covenant, and the prophets called the people back while promising something greater (CCC 64). Jeremiah announced that days were coming when the Lord would make a new covenant with Israel and Judah, writing his law on their hearts (Jeremiah 31:31, 33). Isaiah spoke of a servant who would bear the people's sins (Isaiah 53) and of a salvation that would reach to the ends of the earth (Isaiah 49:6).",
      "Jesus Christ: the New Testament opens by presenting Jesus as the son of David and the son of Abraham (Matthew 1:1). At the Last Supper he called the cup the new covenant in his blood, poured out for his disciples (Luke 22:20), and the Letter to the Hebrews explicitly identifies this covenant with Jeremiah's promise (Hebrews 8:8–13). In Christ, God has said everything: he is “the Father's one, perfect and unsurpassable Word” (CCC 65).",
      "Death, resurrection, Pentecost, and the Church: in Jesus' death and resurrection God defeats sin and death. At Pentecost the Holy Spirit was poured out, as Peter said Joel had foretold (Acts 2:16–21), and the Church was sent to bring the new covenant to all nations (Matthew 28:19). The sacraments make Christ's saving work present today, and the liturgy rereads the great events of salvation history, above all at the Easter Vigil (CCC 1093–1095).",
      "The end of the story: the Bible ends where it began, with creation, now made new: God makes his home among his people and makes all things new (Revelation 21:3, 5). The Church speaks of God's plan reaching its fulfillment when “God [will] be everything to everyone” (CCC 130; 1 Corinthians 15:28).",
      "How the Testaments fit together: some connections are stated outright in the New Testament. Paul calls Adam a type, a foreshadowing, of the one who was to come (Romans 5:14), and Peter says the flood prefigured baptism (1 Peter 3:20–21). Others are readings developed by the Fathers and the liturgy: around 96, Clement of Rome saw in the scarlet cord Rahab hung from her window a sign “that redemption should flow through the blood of the Lord” (1 Clement 12; Joshua 2:18). Readings like that are interpretations, not statements of the original text. The Church reads the Old Testament “in the light of Christ crucified and risen,” while insisting that it “retains its own intrinsic value as Revelation” (CCC 129). Against those who rejected the Old Testament, St. Irenaeus insisted around 180 that the Lord “did not teach that he who brought forth the old was one, and he that brought forth the new, another; but that they were one and the same” (Against Heresies 4.9.1). As an old saying puts it, “the New Testament lies hidden in the Old and the Old Testament is unveiled in the New” (CCC 129).",
      "Israel's worship remembers: the story was not only written down; it was prayed. When Israel offered its first fruits, the worshipper recited a short creed that begins with a wandering Aramean ancestor and tells of Egypt, slavery, deliverance and the gift of the land (Deuteronomy 26:5–9). The Passover was to be a memorial kept by every generation, and when children ask what the rite means, the parents are to tell of the LORD who passed over Israel's houses (Exodus 12:14, 26–27). Jews still keep Passover in this way. The Church's own liturgy also remembers God's saving deeds and makes them present (CCC 1093–1095, 1363).",
      "The prophets and the wisdom books: the story is told in more than narrative. Hosea portrays God as a parent who called Israel out of Egypt, taught Ephraim to walk and lifted the people to his cheek (Hosea 11:1–4), a love that persists through Israel's infidelity. The prophets of the exile announced comfort and a new exodus (Isaiah 40:1–11). The wisdom books reflect on God's order in creation and in daily life; in Proverbs, Wisdom speaks as one present with God at the creation of the world, delighting before him day after day (Proverbs 8:22–31), a passage the New Testament and the Fathers later read in the light of Christ, the Word through whom all things were made (John 1:1–3). In their own setting these books speak of God's faithful love and wisdom; Christians read them as also preparing for Christ (CCC 64, 122).",
      "Figures of Christ, sorted: it helps to distinguish what the New Testament says outright from what later readers saw. Explicit in the New Testament: Paul calls Christ our Passover lamb, sacrificed for us (1 Corinthians 5:7); Jesus calls himself the true bread from heaven, recalling the manna (John 6:31–35); Paul reads the exodus as examples for Christians (1 Corinthians 10:1–6); Hebrews compares Christ with Melchizedek (Hebrews 7); Jesus compares his coming death and resurrection with Jonah's three days (Matthew 12:39–40); and John explains that Jesus spoke of “the temple of his body” (John 2:19–21, Douay-Rheims). Traditional readings developed later: around 200, Tertullian saw Isaac carrying the wood for the sacrifice as a figure of Christ carrying his cross (An Answer to the Jews 10) [cite:tertullian-against-the-jews]. In Genesis itself the story ends with Abraham naming the place for the LORD who provides (Genesis 22:14). Christian typology adds to the original sense; it does not replace it (CCC 129).",
      "Not a story of replacement: reading the Old Testament as a preparation for Christ does not mean God has discarded the Jewish people. The Catechism calls the Old Testament books divinely inspired, with a permanent value, “for the Old Covenant has never been revoked” (CCC 121). It says that the Jewish faith, unlike other non-Christian religions, “is already a response to God's revelation in the Old Covenant,” and with Paul that “the gifts and the call of God are irrevocable” (CCC 839; Romans 11:29). The Pontifical Biblical Commission adds that Christians can and ought to admit that the Jewish reading of the Bible is a possible one (The Jewish People and their Sacred Scriptures in the Christian Bible, 2001, 22) [cite:pbc-jewish-people-2001]. Christians believe the story reaches its center in Jesus; they do not need to deny what it continues to mean for Israel.",
      "Where salvation fits: Catholics understand salvation as being brought into God's covenant family. Through faith and Baptism we become children of God and members of Christ's body, share the life of the Holy Spirit, and are called to live the new covenant's law of love until we reach the new creation (CCC 1972, 1987). See How are we saved?",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1", url: ccc("__P2") },
        { paragraphs: "54–64", url: ccc("__PG") },
        { paragraphs: "65–67", url: ccc("__PH") },
        { paragraphs: "70–73", url: ccc("__PI") },
        { paragraphs: "121–123, 128–130", url: ccc("__PR") },
        { paragraphs: "410", url: ccc("__P1C") },
        { paragraphs: "839–840", url: ccc("__P29") },
        { paragraphs: "1093–1095", url: ccc("__P2X") },
      ],
      scripture: [
        { passage: "Genesis 1:26–31", url: bible("genesis/1"), note: "God creates human beings in his image, male and female, blesses them and sees that all he has made is very good. The starting point of the whole story: creation is good, and humanity is made for communion with God (CCC 1)." },
        { passage: "Genesis 9:8–17", url: bible("genesis/9"), note: "After the flood God makes a covenant with Noah, his descendants and every living creature, with the rainbow as its sign. The first explicitly named covenant in the Bible, embracing all humanity (CCC 71)." },
        { passage: "Genesis 12:1–3", url: bible("genesis/12"), note: "God calls Abram to leave his land and promises to make him a great nation, through whom all the families of the earth will find blessing. The promise to Abraham frames the rest of the story; Paul reads it as fulfilled in Christ (Galatians 3:8)." },
        { passage: "Exodus 19:3–8", url: bible("exodus/19"), note: "At Sinai God recalls how he bore Israel on eagles' wings and offers a covenant: Israel will be his treasured possession, a kingdom of priests and a holy nation. The people answer that they will do all the LORD has said." },
        { passage: "2 Samuel 7:8–16", url: bible("2samuel/7"), note: "Through the prophet Nathan God promises David a house, a dynasty, and a kingdom that will endure forever. The root of Israel's hope for a Messiah of David's line, which the New Testament applies to Jesus (Luke 1:32–33)." },
        { passage: "Jeremiah 31:31–34", url: bible("jeremiah/31"), note: "God promises a new covenant with Israel and Judah, with the law written on their hearts. Hebrews 8 quotes it at length as fulfilled in Christ; in Jeremiah it is first a promise to Israel itself." },
        { passage: "Deuteronomy 26:5–9", url: bible("deuteronomy/26"), note: "A short creed recited when offering first fruits: a wandering Aramean ancestor, slavery in Egypt, deliverance, and the gift of the land. Israel's faith confessed as a story of what God has done." },
        { passage: "Exodus 12:14, 24–27", url: bible("exodus/12"), note: "The Passover is to be a day of remembrance for every generation, and children's questions about the rite are answered with the story of deliverance. The pattern of liturgical memory that Christians recognize in the Eucharist (CCC 1363), and that Jews still keep." },
        { passage: "Proverbs 8:22–31", url: bible("proverbs/8"), note: "Wisdom, personified, speaks of being with the LORD before and during creation, delighting in the human race. In its own setting a poem about God's wisdom; the New Testament and the Fathers read it in the light of Christ (compare John 1:1–3; Colossians 1:15–17)." },
        { passage: "Luke 22:14–20", url: bible("luke/22"), note: "At the Passover meal Jesus gives the bread as his body and calls the cup the new covenant in his blood. The covenant theme of the whole Bible is taken up at the Last Supper (CCC 1339–1340)." },
        { passage: "Hebrews 8:6–13", url: bible("hebrews/8"), note: "Hebrews quotes Jeremiah 31 at length and calls Christ the mediator of a better covenant. Its statement that the first covenant has grown old comes within an argument about priesthood and sacrifice; the Church reads it together with Paul's teaching that God's gifts and call to Israel are irrevocable (CCC 121, 839)." },
        { passage: "Acts 2:1–21", url: bible("acts/2"), note: "At Pentecost the Spirit is poured out and Peter explains it with the prophecy of Joel. The New Testament reads the Church's beginning as the fulfilment of Israel's prophets (CCC 731–732)." },
        { passage: "Revelation 21:1–5", url: bible("revelation/21"), note: "A vision of a new heaven and a new earth, where God dwells with his people and makes all things new. The story that began with creation ends with creation renewed; Revelation's imagery is symbolic, not a timetable (CCC 1042–1047)." },
      ],
      documents: ["dei-verbum"],
    },
    resources: ["irenaeus-against-heresies-4-9", "clement-1-corinthians", "video-bible-in-10-minutes", "video-barron-story-of-salvation", "tertullian-against-the-jews", "pbc-jewish-people-2001"],
    related: ["divine-revelation", "original-sin", "who-is-jesus", "how-are-we-saved", "what-is-the-bible", "how-to-read-the-bible"],
  },
  {
    slug: "divine-revelation",
    core: 2,
    title: "Divine Revelation",
    question: "How has God revealed himself?",
    alsoKnownAs: ["Divine revelation", "Public revelation", "Private revelation"],
    category: "beliefs",
    keywords: ["revelation", "how do we know God", "word of God", "Scripture and Tradition", "private revelation", "apparitions", "visions"],
    summary:
      "Catholics believe we can know that God exists through reason and the world he made, but that God has also chosen to reveal himself and his plan, step by step, through words and deeds in the history of Israel and fully in Jesus Christ. Christ is God's complete Word, so no new public revelation is expected before his return. Revelation is handed on through Sacred Scripture and Sacred Tradition.",
    // NE3 Batch 1 (2026-12-12): deepened to the NE3 standard. Sources and wording checks: docs/evidence/ne3-batch-1.md.
    explanation: [
      "Two ways of knowing God: by natural reason, people can come to know God with certainty from the things he has made (First Vatican Council, Dei Filius 2; CCC 36). But God's inner life and his plan to save us are beyond what we could discover on our own, so he revealed them (CCC 50). Revelation also teaches truths that reason could reach in principle, so that everyone can know them readily, with firm certainty and with no mixture of error (CCC 38).",
      "God revealed himself gradually: to our first parents, in his covenant with Noah, through Abraham and the people of Israel, and through the prophets. He taught by “deeds and words having an inner unity” (Dei Verbum 2): what he did, such as freeing Israel from Egypt, explained by what he said through Moses and the prophets. In Jesus Christ that revelation reaches its fullness: God, who once spoke through the prophets in many partial ways, has now spoken to us through his Son (Hebrews 1:1–2).",
      "Why God reveals himself: revelation is not first a body of information but an invitation. The Second Vatican Council says that through it the invisible God, out of the abundance of his love, speaks to human beings as friends and lives among them, to invite them into fellowship with himself (Dei Verbum 2). Revelation is God giving himself, not only facts about himself (CCC 51–53).",
      "The covenants: the Old Testament tells this history as a series of covenants, each deepening the one before (CCC 54–64): with Noah and every living creature (Genesis 9:8–17); with Abraham and his descendants (Genesis 15; 17); with Israel at Sinai, where God gives the Law (Exodus 19–24); with David and his house (2 Samuel 7); and, through the prophets, the promise of a new covenant written on the heart (Jeremiah 31:31–34). In their own setting these are real commitments between God and his people. Christians read them as stages that lead to Christ, who at the Last Supper calls the cup of his blood the new covenant (Luke 22:20). The whole story is told in “What is salvation history?”.",
      "Christ, the fullness of revelation: Jesus does not only bring a message about God; he is God's Word made flesh (John 1:14). No one has ever seen God, John says, but the only Son, who is God and is closest to the Father, has made him known (John 1:18). St. John of the Cross, quoted by the Catechism, says that in giving us his Son, his only Word, God spoke everything to us at once (CCC 65). So the Church teaches that “we now await no further new public revelation” before Christ comes in glory (Dei Verbum 4; CCC 66).",
      "Complete, but not fully explicit: revelation is complete, but it has not been made completely explicit; the Church keeps growing in its understanding over the centuries (CCC 66). The Council put it this way: “there is a growth in the understanding of the realities and the words which have been handed down” (Dei Verbum 8). That growth is understanding of what was given, not new revelation; how it happens is taken up in “What is Sacred Tradition?”.",
      "The response of faith: God's self-gift asks for a personal answer. To God who reveals, we owe “the obedience of faith” (Dei Verbum 5, drawing on Romans 16:26), by which a person freely commits his whole self to God (Dei Verbum 5; CCC 143). Faith is a free response, never forced (CCC 160).",
      "Private revelations: so-called private revelations, including those the Church has recognized, can help people live the faith more fully in a particular time. But they do not belong to the deposit of faith, and they do not improve on or complete Christ's revelation.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "50", url: ccc("__PE") },
        { paragraphs: "51–53", url: ccc("__PF") },
        { paragraphs: "54–64", url: ccc("__PG") },
        { paragraphs: "65–67", url: ccc("__PH") },
        { paragraphs: "36–38", url: ccc("__PB") },
      ],
      scripture: [
        {
          passage: "Hebrews 1:1–2",
          url: bible("hebrews/1"),
          note: "The opening of Hebrews contrasts God's partial and varied speaking through the prophets with his speaking “in these last days” through the Son. Explicit teaching that Christ is God's final word, the basis of CCC 65.",
        },
        {
          passage: "John 1:18",
          url: bible("john/1"),
          note: "The last verse of John's prologue: no one has seen God, but the only Son, himself called “God” here, who is closest to the Father, has made him known. The NABRE note explains that it follows the earliest manuscripts here.",
        },
        {
          passage: "Genesis 9:8–17",
          url: bible("genesis/9"),
          note: "God's covenant with Noah and with every living creature, sealed with the rainbow: the first covenant in Scripture, and it embraces all humanity, not only Israel (CCC 56–58).",
        },
        {
          passage: "Exodus 19:3–8",
          url: bible("exodus/19"),
          note: "At Sinai God offers Israel a covenant: if they obey, they will be his own special people, a kingdom of priests. The people promise to do all that the LORD has said. Revelation calls for a response.",
        },
        {
          passage: "Jeremiah 31:31–34",
          url: bible("jeremiah/31"),
          note: "Spoken to a people facing exile, the promise of a new covenant written on the heart. Hebrews 8:8–12 quotes it as fulfilled in Christ, an explicit New Testament reading.",
        },
      ],
      documents: ["dei-verbum", "vatican-i-dei-filius"],
    },
    resources: ["ca-revelation-public-private", "video-spi-divine-revelation", "video-ciy-9-fullness-revelation", "video-ciy-11-sources-revelation"],
    related: ["what-is-sacred-tradition", "inspiration-of-scripture", "what-is-faith", "sola-scriptura", "what-is-truth", "francisco-and-jacinta-marto", "salvation-history"],
  },
  {
    slug: "what-is-the-catechism",
    title: "The Catechism",
    question: "What is the Catechism?",
    alsoKnownAs: ["Catechism of the Catholic Church", "CCC", "Compendium"],
    category: "beliefs",
    keywords: ["catechism", "CCC", "Catholic teaching book", "Compendium", "summary of Catholic teaching", "where to find Church teaching"],
    summary:
      "The Catechism of the Catholic Church is the official summary of Catholic belief and practice, published by Pope John Paul II in 1992. It presents the faith in four parts: the Creed, the sacraments, the moral life, and prayer. It draws on Scripture, the Church Fathers, the liturgy, and the Church's teaching, and it is freely available from the Vatican.",
    explanation: [
      "Pope John Paul II approved the Catechism in the apostolic constitution Fidei Depositum (1992), calling it “a sure norm for teaching the faith.” It is written first for bishops and teachers, but anyone can read it.",
      "Its paragraphs are numbered, so Catholics cite it by number, for example “CCC 1324.” Catholic Companion links every Catechism reference to the official Vatican text.",
      "The Catechism contains teaching of different weights, from defined dogma to explanation and application. A citation alone does not show how binding a statement is (see “What is a dogma?”).",
      "For a shorter version, the Compendium of the Catechism (2005) presents the same teaching as questions and answers.",
    ],
    resources: ["video-ti-bible-and-catechism", "video-ciy-2-how-catechism-works"],
    teaching: {
      catechism: [
        { paragraphs: "11–12", url: ccc("__P4") },
        { paragraphs: "13–17", url: ccc("__P5") },
      ],
      documents: ["catechism-vatican", "fidei-depositum", "compendium-ccc"],
    },
    related: ["what-is-dogma", "what-do-catholics-believe"],
  },
  {
    slug: "what-is-dogma",
    title: "Dogma and Doctrine",
    question: "What is a dogma, and how is it different from opinion?",
    alsoKnownAs: ["Dogma", "Doctrine", "Infallible teaching", "Hierarchy of truths", "Ordinary and universal Magisterium"],
    category: "beliefs",
    keywords: ["dogma", "doctrine", "infallible", "infallibility", "levels of teaching", "theological opinion", "what must Catholics believe", "binding teaching", "ex cathedra", "Church changed doctrine", "development of doctrine", "doctrine changes", "development or corruption", "doctrinal corruption", "Newman's notes", "seven notes of development", "Vincent of Lérins", "public revelation", "can the Church contradict itself", "Immaculate Conception 1854", "Assumption 1950", "late doctrines", "Mysterium Ecclesiae"],
    summary:
      "A dogma is a truth that the Church teaches infallibly as revealed by God, which Catholics believe with faith. The Church teaches some truths infallibly by a solemn definition, such as a council's decree, and others through the ordinary and universal teaching of the bishops in communion with the pope. Other teachings are authoritative without being infallible, and many questions remain open to legitimate theological opinion.",
    explanation: [
      "The Church distinguishes levels of teaching. Truths taught as divinely revealed are believed with faith. Truths the Church proposes definitively, because they are closely connected with revelation, are to be firmly accepted and held. Authentic teaching that is not proposed definitively calls for “religious submission of will and intellect” (Profession of Faith, 1989).",
      "Infallible teaching is not limited to solemn definitions. The Second Vatican Council taught that the bishops, even while dispersed throughout the world, teach infallibly when, in communion with one another and with the pope, they agree that a matter of faith or morals is to be held definitively (Lumen Gentium 25).",
      "Solemn definitions include the Immaculate Conception, proclaimed by Pope Pius IX in 1854, and the Assumption of Mary, defined by Pope Pius XII in 1950.",
      "Not every question is settled, and faithful theologians may disagree where the Church has not decided. The Church also speaks of a “hierarchy of truths,” because some truths are closer than others to the heart of the faith. In its apologetics sections, Catholic Companion labels each claim so readers can tell Church teaching from opinion and argument.",
      "Hasn't the Church changed its doctrines? The Church teaches that revelation is complete but “has not been made completely explicit,” so that understanding of it grows over the centuries (CCC 66, 94). In the fifth century St. Vincent of Lérins described true progress as growth “in the same doctrine, in the same sense, and in the same meaning,” like a child growing into an adult (Commonitorium 23), and the First Vatican Council taught that the meaning of a dogma once declared must never be abandoned on the pretext of understanding it more deeply (Dei Filius, ch. 4). St. John Henry Newman, writing as he was becoming Catholic, argued that as circumstances change, a living idea “changes with them in order to remain the same,” and proposed tests for telling genuine development from corruption: among them, that it keeps the same type and principles, that its beginnings anticipate its later forms, and that its later forms protect rather than overturn what came before (Essay on the Development of Christian Doctrine, chapters 1 and 5). Disciplines, such as the rules for fasting, can change. Critics point to particular teachings they regard as reversals; those claims are best examined case by case.",
      "Public revelation and later definitions: the Church teaches that “no new public revelation is to be expected before the glorious manifestation of our Lord Jesus Christ” (CCC 66). A later definition, such as Nicaea's in 325 or the Assumption in 1950, claims to state more precisely what was already received, not to add to it. Vincent of Lérins put the rule this way: the ancient doctrines may receive “proof, illustration, definiteness,” but must keep “their completeness, their integrity, their characteristic properties” (Commonitorium 23) [cite:vincent-commonitorium].",
      "Newman's seven notes: in chapter 5 of his Essay, Newman proposed seven marks that distinguish a genuine development from a corruption: preservation of type, continuity of principles, power of assimilation, logical sequence, anticipation of its future, conservative action upon its past, and chronic vigour. “There is no corruption,” he wrote, “if it retains one and the same type, the same principles, the same organization” [cite:newman-essay-development]. The notes are tests to be weighed together, not a formula, and Newman offered them as a historian's argument, not as a definition of the Church.",
      "Three examples: on the Trinity, the New Testament speaks of Father, Son and Spirit and worships Jesus as Lord; the Council of Nicaea (325) answered Arius by confessing the Son consubstantial with the Father, a word not found in Scripture, and the Council of Constantinople (381) confessed the Holy Spirit, with the Father and the Son, worshipped and glorified. On Christ, the Councils of Ephesus (431) and Chalcedon (451) defined that he is one person in two natures, against views that divided him or merged his natures. On the canon, centuries of broad agreement, with some books disputed, led to lists at local councils around 400 and to the Council of Trent's definition in 1546 (see “What is the Bible?”). Catholics, Orthodox and most Protestants accept the first two sets of definitions as faithful to Scripture, which shows that all three traditions accept some later definitions. They differ over which later definitions are faithful.",
      "Can the Church contradict itself? The Catholic claim is that definitive teaching cannot be reversed, not that nothing ever changes: teaching never proposed definitively can be refined or corrected, and disciplines and prudential judgments can change (Donum Veritatis 24). Weighing an apparent contradiction means keeping four things apart: the doctrinal principle, the historical circumstances, the prudential judgments that applied the principle, and the interpretations that remain disputed. Three cases critics often raise show why, and this summary settles none of them. Lending at interest: Benedict XIV's Vix Pervenit (1745) located the sin of usury in demanding gain by reason of the loan itself, beyond what was lent, while allowing that other titles not intrinsic to the loan could justify asking more, and that money could be invested through contracts of other kinds (I, III) [cite:vix-pervenit]. Catholic writers commonly argue that the principle stands while economic circumstances changed what lending usually involves; critics answer that Church practice changed more than that account admits. Religious freedom: the Second Vatican Council taught a right to immunity from coercion in civil society and said that this “leaves untouched traditional Catholic doctrine on the moral duty of men and societies toward the true religion” (Dignitatis Humanae 1). How its teaching relates to nineteenth-century papal condemnations of certain claims to religious liberty, whether as development, as a change in prudential judgment about changed societies, or as reversal, is still debated. The death penalty: in 2018 the Catechism was revised to call the death penalty inadmissible (2267), and the Congregation for the Doctrine of the Faith presented the revision as “an authentic development of doctrine that is not in contradiction with the prior teachings of the Magisterium,” explaining earlier teaching by a different social context (Letter to the Bishops, 2018, 8). Whether that explanation succeeds is disputed. In each case the same questions apply: was the earlier teaching definitive; does the later teaching answer the same question in the same sense; have the circumstances changed; is the matter doctrine or prudential judgment; and was the earlier formula incomplete rather than false (Mysterium Ecclesiae 5)? Some cases look clearer on these questions than others, and none is closed merely because such a framework exists. Nor does the fact that doctrine develops show that any particular doctrine is a true development: each has to be examined on its own evidence.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "66", url: ccc("__PH") },
        { paragraphs: "88–90, 94", url: ccc("__PM") },
        { paragraphs: "888–892", url: ccc("__P2A") },
      ],
      documents: ["lumen-gentium", "professio-fidei", "vatican-i-dei-filius", "st-mysterium-ecclesiae", "st-donum-veritatis", "st-dignitatis-humanae", "st-cdf-2267-letter-2018"],
    },
    resources: ["ca-dogma", "ca-infallible-teachings", "vincent-commonitorium", "newman-essay-development", "video-ciy-12-receiving-dogmas", "video-barron-development-of-doctrine", "westminster-confession", "anglican-articles-of-religion", "encyclical-eastern-patriarchs", "oca-holy-tradition", "vix-pervenit", "aquinas-summa-iii-27", "oca-dormition-faith", "maximovitch-immaculate-conception"],
    related: ["what-is-the-magisterium", "what-is-the-catechism", "papal-infallibility", "what-is-sacred-tradition", "what-is-the-trinity", "what-is-the-bible"],
    debate: {
      catholicPosition: {
        summary:
          "Revelation is complete in Christ, but the Church's understanding of it grows. A dogma states with authority what was already contained in revelation; its meaning, once declared, is never to be abandoned, though it may be expressed more fully. Not all teaching is dogma: the Church asks divine and catholic faith for what it proposes as revealed, firm acceptance for what it teaches definitively, and religious submission of will and intellect for its other authentic teaching, and it distinguishes all of these from theological opinion and changeable discipline.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "The Church can and should state the faith in creeds and confessions, but every such statement is subordinate to Scripture and may be corrected by it. Many Protestants accept the early councils' definitions on the Trinity and on Christ because they agree with Scripture, but reject later definitions, such as the Marian dogmas and papal infallibility, as additions to the faith.",
          variations:
            "Protestant theologians differ on whether development is the right category at all; some speak instead of the Church's growing understanding of Scripture, always open to correction.",
          arguments: [
            {
              id: "development-justifies-anything",
              claim: "Development of doctrine is a blank cheque: any later innovation can be called a development.",
              response:
                "If development meant any change at all, the objection would be decisive. But Catholic teaching limits it. The meaning of a dogma once declared must never be abandoned (Dei Filius 4); growth must be “in the same doctrine, in the same sense, and in the same meaning” (Vincent of Lérins, Commonitorium 23); and Newman's notes give tests that a proposed development can fail. A development that contradicted an earlier definition, or had no root in Scripture or the early Church, would count against the Church's claim, not for it.",
              authority: "apologetic-argument",
              reply: { objection: "The tests are applied by the same Church whose doctrines are in question, so in practice every Catholic definition passes.", response: "There is truth in this: the final judgment belongs to the Magisterium, and those outside the Church will not share its confidence. But the tests are public, and anyone can examine whether a doctrine meets them. Newman worked out his notes as a historian while still an Anglican, and Catholic theologians have argued openly about whether particular teachings were true developments." },
              standing: "Development is a real constraint in principle, but its tests require judgment, and Catholics, Orthodox and Protestants apply them to different conclusions. The idea explains how doctrine can grow without changing; it does not by itself prove that any given doctrine grew rightly.",
              ask: ["Development of doctrine is an excuse", "Development justifies anything", "Catholic doctrines were invented later"],
            },
            {
              id: "why-so-late",
              claim: "If a doctrine was revealed through the apostles, why was it defined only centuries later, like the Immaculate Conception in 1854 or the Assumption in 1950?",
              response:
                "Definitions usually come when a question is disputed or when the Church judges it time to settle what has long been believed and prayed; they mark the end of a process, not its beginning. The divinity of the Holy Spirit was believed before 381 but confessed in the creed then, and the canon was used for centuries before Trent defined it. The date of a definition is not the date of a belief.",
              authority: "apologetic-argument",
              reply: { objection: "For these Marian doctrines the explicit evidence comes centuries after the apostles, and great theologians, Thomas Aquinas among them, did not hold the Immaculate Conception.", response: "Catholics grant that the explicit evidence is later and that the Immaculate Conception was debated in the Middle Ages. In the Summa Theologiae, Thomas Aquinas taught that Mary was sanctified in her mother's womb after her conception, having contracted original sin, and so did not hold what was defined in 1854 (III, q. 27, a. 2). They argue that these doctrines unfold what the Church believed about Mary's holiness and her union with Christ, and that a definition can settle a question that was genuinely open. Here Catholics rely more on the Church's judgment than on early explicit testimony, and they should say so plainly." },
              standing: "The lateness of a definition is not itself evidence against a doctrine, since the creeds' definitions were also later than the apostles. But for some doctrines the early explicit evidence is thin, and the Catholic case depends on development and on the Church's authority to define. The Orthodox Church celebrates Mary's Dormition, which the Orthodox Church in America describes as her being taken into the heavenly kingdom after a true death, but it does not receive the 1950 definition as a papal dogma; and Orthodox Christians generally do not hold the Immaculate Conception, as St. John Maximovitch wrote in The Orthodox Veneration of the Mother of God.",
              ask: ["Why were doctrines defined so late", "Immaculate Conception 1854", "Late doctrines"],
            },
            {
              id: "church-contradicted-itself",
              claim: "The Catholic Church has reversed its own teaching, which shows that it is not protected from error.",
              response:
                "Catholics claim that no definitive teaching has been reversed. Non-definitive teaching can change, and so can discipline and prudential judgment; Donum Veritatis grants that some Magisterial documents “might not be free from all deficiencies” (24). The fair way to examine an alleged contradiction is case by case, asking whether the earlier teaching was definitive, whether the two teachings answer the same question in the same sense, and whether circumstances have changed.",
              authority: "apologetic-argument",
              reply: { objection: "Calling a reversed teaching non-definitive after the fact makes the claim unfalsifiable.", response: "The concern is legitimate. The answer is that the criteria for definitive teaching are stated in advance, a solemn definition or the bishops' universal agreement that a matter is to be held definitively (Lumen Gentium 25), and they can be applied to the historical record. Where it is unclear whether a teaching met them, honest Catholic scholars say so." },
              standing: "Critics and Catholic theologians disagree about whether any change has touched definitive teaching. The cases most often raised involve ordinary teaching, discipline or changed circumstances, and each needs its own examination; a general answer cannot settle them all.",
              ask: ["The Church changed its teaching", "The Catholic Church contradicts itself", "Has the Church reversed doctrine"],
            },
          ],
          sources: ["westminster-confession", "anglican-articles-of-religion"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Church holds that the faith of the apostles is kept unchanged, and that the councils expressed it in new words only to guard it against heresy. Orthodox Christians accept the dogmatic definitions of the seven ecumenical councils, but generally regard later Catholic definitions, such as the Immaculate Conception and papal infallibility, as innovations.",
          variations:
            "Some Orthodox theologians accept a language of development for the councils' growing precision; others avoid the term, preferring to speak of the one unchanging faith newly expressed.",
          arguments: [
            {
              id: "unchanged-faith",
              claim: "True faith does not develop: the Church guards the deposit unchanged, and the language of development opens the door to novelty.",
              response:
                "Catholics agree that the deposit of faith does not change and that a dogma's meaning, once declared, is never abandoned (Dei Filius 4). But the councils both traditions accept already show the faith expressed in new words, such as consubstantial and Mother of God, to answer new questions. Catholics call that development; Orthodox Christians often call it the same faith newly expressed. The real disagreement is whether the later Western definitions belong to that same process.",
              authority: "apologetic-argument",
              standing: "Catholics and Orthodox both hold that the faith delivered once for all does not change. They differ on whether later Western definitions, such as the Immaculate Conception or papal infallibility, unfold that faith or add to it. The Orthodox also recognize growth in the Church's expression of faith through the councils; the question is which developments are authentic and who can judge them.",
            },
          ],
          sources: ["encyclical-eastern-patriarchs", "oca-holy-tradition"],
        },
      ],
    },
  },
];
