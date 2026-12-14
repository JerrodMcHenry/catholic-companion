import type { BeliefText, NewResource } from "./types";

export const beliefs: BeliefText[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "trinity-and-christ",
    title: "The Trinity and the Divinity of Christ",
    short:
      "How the first Christians' worship of Jesus and baptism in the threefold name grew into the creeds of Nicaea, Constantinople and Chalcedon.",
    question: "Did the first Christians believe that Jesus is God, or was the Trinity worked out centuries later?",
    intro: [
      "Christians confess one God in three persons, and Jesus Christ as true God and true man. It is sometimes said that these beliefs were invented in the fourth century, when bishops met under the emperor Constantine. The historical record suggests something more interesting. Prayer to Jesus as Lord and baptism in the name of the Father, the Son and the Holy Spirit go back to the apostolic generation. The technical vocabulary used to describe them, words such as “consubstantial,” “person” and “nature,” was worked out between about 200 and 451, often in bitter controversy.",
      "This page follows that story: what the New Testament shows, what the earliest writers outside it say, how the great councils answered the questions that arose, and where other Christians, Jews and Muslims read the evidence differently. The Catholic Church holds that the councils did not add a new faith but grasped the apostolic faith more fully and stated it more exactly; the Catechism says that revelation is complete but that its meaning is grasped “gradually” over the centuries (CCC 66; see also 94). Readers can weigh how well the evidence supports that claim.",
    ],
    scripture: {
      paragraphs: [
        "The New Testament never uses the word “Trinity” and offers no doctrinal definition. What it does is striking for its setting. Jewish believers, who confessed daily that the Lord is one, began to speak of Jesus and of the Spirit in language that belonged to God alone. Paul writes an expanded version of Israel's confession with Jesus inside it: “to us there is but one God, the Father, of whom are all things, and we in him; and one Lord Jesus Christ, by whom are all things, and we by him” (1 Corinthians 8:6, King James Version). Philippians 2:6–11, which many scholars think preserves a hymn older than the letter itself, says that Christ was in the form of God before he emptied himself, and closes by applying to him Isaiah's words about every knee bowing to the Lord (Isaiah 45:23).",
        "Colossians 1:15–20 calls the Son the image of the invisible God, through whom all things were made, and John's Gospel begins with the Word who was with God, was God, and became flesh (John 1:1, 14). Alongside such statements stand patterns of three: the command to baptize “in the name of the Father, and of the Son, and of the Holy Ghost” (Matthew 28:19, King James Version), Paul's blessing that joins the grace of Christ, the love of God and the communion of the Spirit (2 Corinthians 13:14 in the King James numbering), and his account of gifts given by the same Spirit, the same Lord and the same God (1 Corinthians 12:4–6). None of this is yet a doctrine of three persons in one substance. It does set Father, Son and Spirit side by side in worship and blessing.",
        "Worship is the most telling evidence. The first Christians called on Jesus' name, prayed to him (the Aramaic “Marana tha,” “Our Lord, come,” in 1 Corinthians 16:22), sang hymns about him and baptized in his name. Larry Hurtado (Lord Jesus Christ, 2003) argued that this devotion arose very early, among Jewish believers, and is already taken for granted in Paul's letters of the 50s; Richard Bauckham (Jesus and the God of Israel, 2008) argued that the New Testament writers include Jesus within the unique identity of Israel's God. Other scholars see a more gradual process. James D. G. Dunn (Did the First Christians Worship Jesus?, 2010) concluded that the first believers generally worshiped God through Jesus and were more reserved about worship directed to Jesus himself, and Bart Ehrman (How Jesus Became God, 2014) traces a movement from belief that God exalted Jesus at the resurrection to belief in his existence before his birth. That debate is real. What is not in dispute is that devotion to Jesus stood at the center of Christian worship well before the end of the first century. For the texts in detail, see [The Trinity in Scripture](/topic/trinity-in-scripture) and the lesson [Jesus in the New Testament: How High, How Early?](/learn/studies/god-trinity-christ/new-testament-christology).",
      ],
      passages: [
        { ref: "1 Corinthians 8:4–6", why: "Paul restates the confession that God is one and places Jesus within it as the one Lord through whom all things exist." },
        { ref: "Philippians 2:5–11", why: "Probably an early hymn: Christ in the form of God empties himself, and every knee bows to him as Lord." },
        { ref: "Colossians 1:15–20", why: "The Son as image of the invisible God and the one through whom and for whom creation exists." },
        { ref: "John 1:1–18", why: "The Word who was with God and was God becomes flesh." },
        { ref: "Matthew 28:19", why: "Baptism in the one name of the Father, the Son and the Holy Spirit." },
        { ref: "2 Corinthians 13:14", why: "A blessing joining Christ, God and the Spirit (13:13 in Catholic Bibles)." },
        { ref: "Revelation 5:11–14", why: "Heaven gives the same praise to the one on the throne and to the Lamb, in a book that forbids worshiping angels." },
      ],
    },
    earliest: [
      {
        date: "about 50–60",
        source: "Paul's undisputed letters",
        text: "The earliest Christian writings that survive already assume prayer to Jesus as Lord, a version of Israel's confession that includes him, and blessings in the name of Father, Son and Spirit. Paul does not argue for these things; he takes for granted that the churches he writes to share them.",
        kind: "apostolic",
      },
      {
        date: "late first or early second century (dating debated)",
        source: "The Didache 7",
        text: "This early church manual gives instructions for baptism in the name of the Father, the Son and the Holy Spirit, and allows water to be poured on the head three times when there is not enough water for immersion.",
        kind: "evidence",
        resource: "didache",
      },
      {
        date: "about 107–110",
        source: "Ignatius of Antioch, Letter to the Ephesians 7 and 18",
        text: "Writing to the churches while being taken to Rome for execution, the bishop of Antioch calls Jesus Christ “our God” and describes him as both of Mary and of God, first able to suffer and then beyond suffering. He has no technical vocabulary, but he holds Christ's divinity and his real humanity together.",
        kind: "evidence",
        resource: "ignatius-ephesians",
      },
      {
        date: "about 112",
        source: "Pliny the Younger, Letters 10.96",
        text: "A Roman governor in Bithynia, investigating Christians for the emperor Trajan, reported what former members told him: that they met before dawn on a fixed day to “sing responsively a hymn to Christ as to a god” (Pliny, Letters 10.96). It is an outsider's description, and valuable for that reason.",
        kind: "evidence",
        resource: "pliny-letters-10-96",
      },
      {
        date: "about 155–160",
        source: "Justin Martyr, First Apology 61; Dialogue with Trypho 56",
        text: "Justin describes baptism in the name of God the Father, of Jesus Christ and of the Holy Spirit. Arguing with a Jewish teacher, he holds that the divine figure who appeared to Abraham and Moses is distinct from the Father in number though not in will. Later theologians would find some of his language too ready to rank the Son below the Father.",
        kind: "evidence",
        resource: "justin-first-apology",
      },
      {
        date: "about 180",
        source: "Irenaeus of Lyons, Against Heresies 1.10",
        text: "Irenaeus sets out the rule of faith held, he says, by churches throughout the world: one God the Father almighty, one Christ Jesus the Son of God made flesh for our salvation, and the Holy Spirit who spoke through the prophets.",
        kind: "evidence",
        resource: "irenaeus-against-heresies-1-10",
      },
      {
        date: "about 213",
        source: "Tertullian, Against Praxeas 2–3",
        text: "Against Praxeas, who treated Father and Son as one and the same person, Tertullian speaks of the divine plan that “distributes the Unity into a Trinity” (Against Praxeas 2). He is the earliest known writer to use the Latin trinitas, and he uses persona and substantia in ways later Latin theology would build on.",
        kind: "development",
        resource: "tertullian-against-praxeas",
      },
    ],
    development: [
      {
        date: "about 190–268",
        title: "Adoptionism and modalism rejected",
        text: "Two simpler answers were tried and refused. One held that Jesus was a man adopted by God; Eusebius reports that Theodotus of Byzantium was excommunicated in Rome for this around 190, and a council at Antioch condemned Paul of Samosata on similar grounds in 268 (CCC 465). The other, modalism, held that Father, Son and Spirit are three modes or masks of one person. Noetus, Praxeas and Sabellius were opposed for this, because it could not make sense of the Son praying to the Father.",
        kind: "development",
      },
      {
        date: "about 220–250",
        title: "Origen",
        text: "Origen of Alexandria taught that the Son is begotten eternally, with no moment when he did not exist, and spoke of Father, Son and Spirit as three hypostases, or distinct realities. He also ranked the Son and Spirit below the Father in ways later judged inadequate. Both sides of the fourth-century dispute could claim parts of his legacy.",
        kind: "development",
      },
      {
        date: "about 318–325",
        title: "Arius and the Council of Nicaea",
        text: "Arius, a priest of Alexandria, taught that the Son was the first and highest creature. The Council of Nicaea answered in 325 that the Son is homoousios, of the same substance as the Father, a non-biblical word chosen because biblical phrases alone could be read in an Arian sense. See [The Council of Nicaea](/topic/council-of-nicaea).",
        kind: "development",
      },
      {
        date: "325–381",
        title: "Decades of dispute and the Cappadocians",
        text: "Nicaea did not end the argument. Emperors favored compromise creeds, and Athanasius of Alexandria was exiled five times for defending the council. Basil of Caesarea, Gregory of Nazianzus and Gregory of Nyssa helped resolve the confusion by distinguishing ousia, what God is and the three share, from hypostasis, what is three. In On the Holy Spirit (about 375), Basil reasoned from the Church's baptism and its doxologies that the Spirit shares the Father's and the Son's glory.",
        kind: "development",
      },
      {
        date: "381",
        title: "The Council of Constantinople",
        text: "The second ecumenical council confirmed Nicaea and confessed the Holy Spirit as Lord and giver of life, worshiped and glorified with the Father and the Son. The expanded creed associated with it is the one most Christians call the Nicene Creed and pray at the liturgy (CCC 242).",
        kind: "development",
      },
      {
        date: "431 and 451",
        title: "Ephesus and Chalcedon",
        text: "Once the Son was confessed as fully God, the question became how God and man are one in Christ. At Ephesus (431), against Nestorius, the Church affirmed that Mary is rightly called Theotokos, Mother of God, because her son is one person (see [Mother of God](/topic/mother-of-god)). At Chalcedon (451), drawing on Pope Leo's Tome, it confessed one person in two natures, without confusion or change, without division or separation (CCC 467). The Assyrian Church of the East did not accept Ephesus, and the Oriental Orthodox did not accept Chalcedon; common declarations with their leaders in 1984 and 1994 recognized that much of the division concerned words rather than faith.",
        kind: "development",
      },
      {
        date: "late fifth or sixth century",
        title: "The Athanasian Creed",
        text: "The Latin creed known by its first words, Quicunque vult, summarizes Western teaching on the Trinity and the Incarnation in balanced, repeated phrases. It is named after Athanasius but was not written by him; scholars generally place it in southern Gaul in the late fifth or sixth century, though its date and author are uncertain.",
        kind: "development",
      },
      {
        date: "589–1014",
        title: "The Filioque",
        text: "In the West, the creed came to say that the Spirit proceeds from the Father “and the Son” (filioque). The phrase was used at the Third Council of Toledo (589), spread through the Frankish churches, and was admitted into the Roman liturgy gradually between the eighth and eleventh centuries (CCC 247). Eastern Christians objected both to the theology, as they understood it, and to changing an ecumenical creed without a council. The Catechism presents the Eastern and Western formulas as complementary when rightly understood (CCC 248), and the issue remains under discussion between Catholics and Orthodox.",
        kind: "development",
      },
      {
        date: "1845",
        title: "Newman on development",
        text: "John Henry Newman's Essay on the Development of Christian Doctrine (1845) used the history traced on this page as a chief example of how an idea can grow in expression while remaining the same idea. The Catechism makes a similar point: understanding of the faith grows through contemplation, study and the teaching of the bishops (CCC 94).",
        kind: "development",
      },
    ],
    today: [
      "The Catholic Church teaches that there is one God in three persons, not three gods: each person is God whole and entire (CCC 253). The persons are really distinct, not three names for one person (CCC 254), and they are distinguished only by their relations of origin: the Father begets, the Son is begotten, and the Spirit proceeds (CCC 254–255). To express this the Church “had to develop her own terminology,” giving philosophical words such as substance and person a new meaning (CCC 251).",
      "About Christ, the Church holds the faith of Chalcedon: one and the same Son, perfect in divinity and perfect in humanity, truly God and truly man (CCC 467). These are defined dogmas, professed in the creed at every Sunday Mass. The theological explanations offered for them, such as Augustine's analogies from the human mind or Aquinas's account of relations, are valued teaching but are not themselves dogma.",
    ],
    notAtFirst: [
      "The apostles did not use the words “Trinity,” “consubstantial,” “hypostasis” or “two natures.” The earliest Christians had no worked-out account of how Father, Son and Spirit are one God, and some respected second- and third-century writers, including Justin, Tertullian and Origen, used language that later orthodoxy judged imprecise, especially in ranking the Son below the Father. The creed recited at Mass took its present form in 381, the Latin filioque was added later still, and the Athanasian Creed is several centuries after the apostles.",
      "What Catholics hold to be continuous is the faith beneath the vocabulary: prayer to Jesus as Lord, baptism into the name of Father, Son and Spirit, and the confession that the Son came from God and became flesh. The councils chose new words to protect that faith when older words proved open to readings that would have made Jesus either a creature or a mere mask of the Father. For the wider story of those centuries, see [The Fathers and the Great Councils](/learn/church-history/fathers-and-councils).",
    ],
    otherViews: [
      "The Eastern Orthodox, the Oriental Orthodox, the Assyrian Church of the East and most Protestants (Lutheran, Reformed, Anglican, Methodist, Baptist and most Pentecostal churches) share the faith of Nicaea and Constantinople, and most also accept Chalcedon. The main remaining difference with the Orthodox concerns the filioque. Several groups read the evidence differently. Jehovah's Witnesses hold that Jesus is God's Son and first creation, not Almighty God, and that the holy spirit is God's active force. Unitarians, whose movement grew from sixteenth-century anti-Trinitarian reformers, generally regard God as one person and Jesus as a human teacher. Oneness Pentecostals confess one God who reveals himself as Father, Son and Spirit, but reject three eternal persons and baptize in the name of Jesus. Latter-day Saints speak of the Godhead as three distinct beings united in purpose. For these questions in more depth, see [The Divinity of Jesus](/topic/divinity-of-jesus).",
      "Jewish tradition holds that God is one and cannot become a human being, so that worship of Jesus conflicts with the Shema; Jewish readers also do not see Jesus as the promised Messiah. Islam honors Jesus as the Messiah and a great prophet born of the Virgin Mary, but the Qur'an rejects calling God three (4:171) and denies that God begets or is begotten (112). Both objections come from a serious commitment to the oneness of God, which Christians share. Christians reply that the doctrine of the Trinity is itself a confession of one God, made by people who also prayed the Shema, in the light of what they believed God had done in Jesus and the Spirit.",
    ],
    topics: [
      "what-is-the-trinity",
      "trinity-in-scripture",
      "divinity-of-jesus",
      "council-of-nicaea",
      "incarnation",
      "who-is-the-holy-spirit",
      "mother-of-god",
      "catholic-and-orthodox-differences",
    ],
    studies: [
      "/learn/studies/god-trinity-christ/new-testament-christology",
      "/learn/studies/church-history-councils/nicaea-and-constantinople",
      "/learn/studies/church-history-councils/ephesus-and-chalcedon",
      "/learn/studies/church-history-councils/the-filioque",
    ],
    resources: [
      "video-barron-meaning-of-trinity",
      "bk-hurtado-lord-jesus",
      "bk-ayres-nicaea",
      "bk-emery-trinity",
      "video-akin-trinity-scripture",
      "st-usccb-filioque-2003",
      "bh-ce-athanasian-creed",
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "saints-and-purgatory",
    title: "The Communion of Saints and Purgatory",
    short:
      "From the martyrs' graves and early prayers for the dead to the medieval doctrine of purgatory, the abuse of indulgences and their reform.",
    question: "Did the early Church honor the saints and pray for the dead, and where did the doctrine of purgatory come from?",
    intro: [
      "Catholics believe that death does not break the Church apart. Those still on earth, those being purified after death and those already in glory form one communion in Christ (CCC 954, 962). Three practices follow from this: honoring the saints and asking their prayers, praying for the dead, and, in the Latin Church, the doctrine of purgatory and the practice of indulgences. Each has its own history. Honor paid to martyrs is attested by the middle of the second century. Prayer for the dead appears in Jewish practice before Christ and in Christian sources by about 200. The word “purgatory” and its formal definition are medieval.",
      "This page traces those strands separately, distinguishing what early sources show from what later councils defined. It also tells plainly how indulgences were abused in the late Middle Ages, and how the Church reformed them. For present teaching and prayer, see [Purgatory](/topic/purgatory) and [Praying to the Saints](/topic/praying-to-saints).",
    ],
    scripture: {
      paragraphs: [
        "After its long roll call of faithful men and women in chapter 11, the Letter to the Hebrews tells its readers that “we also are compassed about with so great a cloud of witnesses” (Hebrews 12:1, King James Version). Revelation pictures elders before the Lamb holding “golden vials full of odours, which are the prayers of saints” (Revelation 5:8, King James Version), and the souls of those slain for God's word crying out beneath the altar for justice on earth (Revelation 6:9–10). Jesus answers the Sadducees that God is the God of the living, for all live to him (Luke 20:38). Catholics read these texts as showing that the faithful departed are alive, aware and caught up in the Church's prayer. Protestant readers point out, fairly, that none of them shows a Christian asking a departed believer to pray.",
        "Prayer for the dead has a Jewish background. Second Maccabees, written in the second century before Christ, tells how Judas Maccabeus took up a collection and sent it to Jerusalem for a sin offering for fallen soldiers, praising this as an act that looked to the resurrection (2 Maccabees 12:38–46). The book is Scripture for Catholics and Orthodox but not for most Protestants. In 2 Timothy, Paul asks that the Lord grant Onesiphorus mercy “in that day” and later greets his household rather than him (2 Timothy 1:16–18; 4:19); many interpreters infer that Onesiphorus had died, which would make this a prayer for the dead, while others think he was simply away. Catholics also point to Paul's image of a person saved “as by fire” (1 Corinthians 3:15) as a hint of purification. None of these passages names purgatory, and the Church does not claim that they do.",
      ],
      passages: [
        { ref: "Hebrews 12:1", why: "Believers surrounded by a cloud of witnesses, the faithful who have gone before." },
        { ref: "Revelation 5:8", why: "The prayers of the saints offered before the Lamb." },
        { ref: "Revelation 6:9–10", why: "The souls of the martyrs, conscious and concerned with events on earth." },
        { ref: "Luke 20:37–38", why: "God is the God of the living, for all live to him." },
        { ref: "2 Maccabees 12:38–46", why: "Judas Maccabeus has a sin offering made for the dead (not in most Protestant Bibles)." },
        { ref: "2 Timothy 1:16–18", why: "Paul's prayer for Onesiphorus, possibly a prayer for one who had died; the reading is debated." },
        { ref: "1 Corinthians 3:12–15", why: "Each person's work tested by fire; the builder saved, but as through fire." },
      ],
    },
    earliest: [
      {
        date: "about 155 (some scholars date it a decade later)",
        source: "The Martyrdom of Polycarp 17–18",
        text: "After the aged bishop of Smyrna was burned, his church gathered his bones, “more precious than the most exquisite jewels, and more purified than gold” (Martyrdom of Polycarp 18), and planned to keep the anniversary of his death. The letter distinguishes the worship given to Christ from the love given to martyrs as his disciples, a distinction the Church still draws (CCC 957).",
        kind: "evidence",
        resource: "martyrdom-of-polycarp",
      },
      {
        date: "late second century (before 216)",
        source: "The inscription of Abercius",
        text: "The epitaph of Abercius, a bishop of Hieropolis in Phrygia, written in guarded symbolic language, describes his journey to Rome and asks every fellow believer who understands it to pray for him. Fragments of it are now in the Vatican Museums.",
        kind: "evidence",
        resource: "bh-ce-abercius",
      },
      {
        date: "about 203",
        source: "The Passion of Perpetua and Felicity (chapter 2 in the New Advent translation)",
        text: "Imprisoned at Carthage, the young mother Perpetua remembered her brother Dinocrates, who had died of illness at seven, and prayed earnestly for him. In a vision she saw him first suffering and then, after further prayer, refreshed. It is a personal vision, not a doctrine, but it shows a Christian of about 200 confident that prayer could help the dead.",
        kind: "evidence",
        resource: "passion-perpetua-felicity",
      },
      {
        date: "about 211–217",
        source: "Tertullian, De Corona 3 and On Monogamy 10",
        text: "Tertullian lists the yearly offering for the dead on the anniversary of death among customs handed down by tradition. Elsewhere he describes a faithful widow who prays for her husband's soul, asks refreshment for him and makes an offering on the anniversaries of his death.",
        kind: "evidence",
        resource: "tertullian-de-corona",
      },
      {
        date: "second half of the third century",
        source: "Graffiti at the shrine of Peter and Paul on the Appian Way, Rome",
        text: "Beneath the present church of San Sebastiano, pilgrims scratched hundreds of short invocations asking the apostles Peter and Paul to pray for them and for others by name. Christian epitaphs in the Roman catacombs from the same centuries often ask the departed to pray for the living, or ask the living to pray for the departed.",
        kind: "evidence",
      },
      {
        date: "about 350 (authorship debated)",
        source: "Mystagogic Catechesis 5.9, attributed to Cyril of Jerusalem",
        text: "Explaining the Eucharistic prayer to the newly baptized, the bishop says that the Church remembers the patriarchs, prophets, apostles and martyrs so that God may receive its petitions at their prayers, and then prays for all who have fallen asleep, believing this a great help to them.",
        kind: "evidence",
        resource: "cyril-catechetical-lecture-23",
      },
      {
        date: "about 397–400",
        source: "Augustine, Confessions 9.11–13",
        text: "Dying at Ostia in 387, Monica told her sons not to worry about where she was buried: “remember me at the Lord's altar, wherever you be” (Confessions 9.11). Augustine prays for her sins in the book and asks his readers to remember her and his father at the altar.",
        kind: "evidence",
        resource: "augustine-confessions-9",
      },
    ],
    development: [
      {
        date: "fourth century",
        title: "Shrines and relics",
        text: "Once persecution ended in 313, churches rose over martyrs' tombs, including Constantine's basilica over the grave venerated as Peter's. In 386 Ambrose of Milan placed newly found relics of the martyrs Gervasius and Protasius beneath his altar, an event Augustine recalls (Confessions 9.7). Not everyone approved: about 406 Jerome wrote a fierce defense of relics against the priest Vigilantius, who called their cult superstition. The Second Council of Nicaea (787) distinguished the honor given to saints and images from the worship due to God alone.",
        kind: "development",
      },
      {
        date: "about 400",
        title: "“The communion of saints” in the creed",
        text: "The phrase appears in forms of the Apostles' Creed from around 400, explained, for example, by Nicetas of Remesiana. It could mean fellowship with holy people, sharing in holy things, or both; the Catechism keeps both senses (CCC 948).",
        kind: "development",
      },
      {
        date: "593–594",
        title: "Gregory the Great on purification",
        text: "In his Dialogues, Pope Gregory I taught that some lesser faults can be cleansed after death, reasoning from Jesus' saying about sins not forgiven “in this age or in the age to come” (Matthew 12:32). The Catechism still cites him (CCC 1031).",
        kind: "development",
      },
      {
        date: "993 to 1634",
        title: "From local acclaim to papal canonization",
        text: "For centuries saints were recognized by local acclaim and the approval of a bishop. The first known papal canonization was that of Ulrich of Augsburg by Pope John XV in 993. Popes of the late twelfth and thirteenth centuries claimed canonization for Rome, and the claim entered Church law in the Decretals of Gregory IX (1234). Sixtus V entrusted causes to the new Congregation of Rites in 1588, and Urban VIII's decrees, completed in 1634, fixed the procedure. The present norms date from 1983; see [Canonization](/topic/canonization).",
        kind: "discipline",
      },
      {
        date: "about 1170–1274",
        title: "Purgatory named and defined",
        text: "The noun purgatorium, naming the state or place of purification, appears among Paris theologians in the later twelfth century. The historian Jacques Le Goff (The Birth of Purgatory, 1981) argued that this marked the real birth of purgatory as an idea; his critics reply that belief in purification after death and prayer for the dead were far older and that the new noun named an existing belief. At the Second Council of Lyon (1274), a profession of faith accepted for reunion with the Greeks stated that souls who die in charity before making full satisfaction are cleansed after death and helped by the Masses, prayers and alms of the living.",
        kind: "development",
      },
      {
        date: "1095–1517",
        title: "Indulgences and their abuse",
        text: "Indulgences grew from the early Church's practice of shortening public penances, sometimes at the request of martyrs awaiting death. Urban II offered a full remission of penance to crusaders in 1095; later popes taught that the Church draws on a treasury of the merits of Christ and the saints, and from 1476 indulgences were applied to the dead by way of prayer. Abuses followed: preachers promised too much, and indulgences became entangled with fundraising, as in the campaign for the rebuilding of St. Peter's that provoked Luther's Ninety-five Theses in 1517. See [The Protestant Reformation](/learn/church-history/protestant-reformation).",
        kind: "discipline",
      },
      {
        date: "1439 and 1563",
        title: "Florence and Trent",
        text: "The Council of Florence restated the teaching of Lyon with Greek participation in 1439, without defining the nature of the purifying pains. The Council of Trent, in its last session (1563), taught that purgatory exists and that the souls there are helped by the prayers of the faithful and above all by the Mass. It told bishops to keep subtle and uncertain questions out of popular preaching and to forbid whatever smacked of curiosity, superstition or base gain.",
        kind: "development",
      },
      {
        date: "1567 and 1967",
        title: "Reform of indulgences",
        text: "In 1567 Pope Pius V cancelled all grants of indulgences that involved fees or other financial transactions. In 1967 Paul VI's Indulgentiarum Doctrina admitted that the practice had at times been misused, including through the collection of “illicit profits,” abolished the old reckoning in days and years, and greatly reduced the number of indulgences, linking them more closely to prayer, penance and charity.",
        kind: "discipline",
      },
    ],
    today: [
      "The Church teaches that the faithful on earth, the dead being purified and the saints in heaven form one Church, and that the saints “do not cease to intercede” for us through Christ, the one mediator (CCC 956, 962). Honoring the saints and asking their prayers is commended, never required, and is distinct from the adoration given to God alone. Prayer for the dead, above all the offering of the Eucharist, has been the Church's practice “from the beginning” (CCC 1032).",
      "Purgatory is “this final purification of the elect, which is entirely different from the punishment of the damned” (CCC 1031). The defined doctrine is that such purification exists and that the dead are helped by our prayers; its duration, its location if any, and the nature of the “cleansing fire” are not defined. An indulgence is a remission of temporal punishment for sins already forgiven, and it can be applied to the dead (CCC 1471, 1479). For a theological treatment, see the lesson [Purgatory, Hell and Christian Hope](/learn/studies/creation-grace-salvation/purgatory-hell-and-hope).",
    ],
    notAtFirst: [
      "The earliest Christians honored martyrs at their graves and prayed for their dead, but they had no formal canonization, no word “purgatory,” no picture of it as a place with measured time, and no indulgences. Formal papal canonization dates from 993 and was reserved to Rome only in the following centuries. The word purgatorium appears in the late twelfth century, and the doctrine was defined at Lyon (1274), Florence (1439) and Trent (1563). Indulgences in their medieval form, with their reckoning in days and years and the theology of the treasury of merits, belong to the eleventh to sixteenth centuries. Even the feast of All Souls on November 2 began as a commemoration introduced in the monasteries of Cluny around the year 1000.",
      "What runs back to the earliest evidence is the conviction behind these developments: that the faithful departed are alive in Christ, that the martyrs and saints pray with and for the Church, and that the living can help the dead by prayer and the Eucharist.",
    ],
    otherViews: [
      "The Eastern Orthodox venerate the saints, their icons and relics, and pray for the dead at every liturgy and in special memorial services. They recognize saints by synodal decision rather than by a papal act. At Florence the Greek delegates objected to the idea of a material fire and to the Latin language of satisfaction, and most Orthodox theologians today speak of an intermediate state in which prayer helps the departed, without accepting the Latin doctrine of temporal punishment or indulgences.",
      "The Reformers rejected the invocation of saints as lacking scriptural warrant and as obscuring Christ's sole mediation (1 Timothy 2:5); the Augsburg Confession (1530) allowed the saints to be remembered as examples of faith but not invoked. Luther came to reject purgatory, and the Church of England's Thirty-nine Articles (1571) called the Roman doctrine of purgatory a vain invention. Many evangelicals hold that believers go directly to be with Christ (2 Corinthians 5:8; Philippians 1:23) and that his finished work leaves nothing to be purged. Some Anglicans and Lutherans nonetheless pray for the dead, and C. S. Lewis wrote in Letters to Malcolm (1964) that he believed in purgatory. Catholics reply that purification after death is itself the work of Christ's grace, not an addition to it.",
    ],
    topics: [
      "what-is-a-saint",
      "praying-to-saints",
      "canonization",
      "purgatory",
      "martyrdom",
      "polycarp-of-smyrna",
      "perpetua-and-felicity",
      "monica",
    ],
    studies: [
      "/learn/studies/church-mary-saints/the-communion-of-saints",
      "/learn/studies/church-mary-saints/saints-and-canonization",
      "/learn/studies/creation-grace-salvation/purgatory-hell-and-hope",
      "/learn/studies/church-history-councils/council-of-trent",
    ],
    resources: [
      "video-pitre-purgatory-bible",
      "video-akin-indulgences",
      "video-schmitz-canonization",
      "st-ce-purgatory",
      "st-ce-canonization",
      "bh-indulgentiarum-doctrina",
      "oca-qa-indulgences",
      "trent-session-25",
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "devotions-and-practices",
    title: "The Rosary, Adoration and Other Catholic Practices",
    short:
      "How the Rosary, adoration, novenas, fasting, sacramentals and other practices grew over the centuries, and how devotion differs from obligation and from superstition.",
    question: "Are Catholic devotions like the Rosary and adoration ancient, and do Catholics have to practice them?",
    intro: [
      "Catholic life is full of practices beyond the Mass and the sacraments: beads and candles, holy water, novenas, Friday abstinence, processions and pilgrimages. Some are very old; others are medieval or modern. People sometimes assume either that all of them go back to the apostles or that all of them are late inventions with no root in the Gospel. The evidence supports neither view.",
      "Three distinctions help. The liturgy, meaning the Mass, the sacraments and the Liturgy of the Hours, is the Church's public worship. A discipline is a Church law that binds Catholics but can change, such as the days of fasting. A devotion is freely chosen: the Church commends it but does not require it, and it should flow from the liturgy and lead back to it (CCC 1674–1675). Superstition, which treats the outward performance of a prayer or sign as if it worked by itself, is a distortion of devotion (CCC 2111). Each practice below is labeled accordingly.",
    ],
    scripture: {
      paragraphs: [
        "None of these practices is commanded in Scripture in its present form, but each draws on biblical patterns. Jesus fasted, and said his disciples would fast once the bridegroom was taken from them (Mark 2:20); the church at Antioch fasted and prayed before sending out Paul and Barnabas (Acts 13:2–3). Before Pentecost the apostles “all continued with one accord in prayer and supplication, with the women, and Mary the mother of Jesus” (Acts 1:14, King James Version). Jesus' family went up to Jerusalem every year for Passover (Luke 2:41), and God used material things as channels of healing, such as the hem of Jesus' cloak and cloths that had touched Paul (Mark 5:27–29; Acts 19:11–12).",
        "The most common objection to devotions such as the Rosary is Jesus' warning: “use not vain repetitions, as the heathen do: for they think that they shall be heard for their much speaking” (Matthew 6:7, King James Version). Catholics take the warning seriously and read it as aimed at empty words meant to wear God down. Repetition as such is not condemned: in Gethsemane Jesus prayed a third time, “saying the same words” (Matthew 26:44, King James Version); Psalm 136 repeats the same refrain in every verse; and the living creatures of Revelation praise God as holy day and night (Revelation 4:8). The Catechism says that a name repeated by an attentive heart is not “heaping up empty phrases” (CCC 2668).",
      ],
      passages: [
        { ref: "Acts 1:12–14", why: "The disciples, with Mary, persevere in prayer before Pentecost, the pattern later recalled by novenas." },
        { ref: "Mark 2:18–20", why: "Jesus says his disciples will fast when the bridegroom is taken away." },
        { ref: "Matthew 6:5–18", why: "Prayer, fasting and almsgiving done for God, not for show; the warning against vain repetition." },
        { ref: "Matthew 26:39–44", why: "Jesus prays the same words three times in Gethsemane." },
        { ref: "Luke 2:41–42", why: "The Holy Family's yearly pilgrimage to Jerusalem." },
        { ref: "Acts 19:11–12", why: "God works through cloths that had touched Paul, a biblical background to blessed objects." },
      ],
    },
    earliest: [
      {
        date: "late first or early second century (dating debated)",
        source: "The Didache 8",
        text: "This early manual tells Christians not to fast with the “hypocrites” on Monday and Thursday, but to “fast on the fourth day and the Preparation (Friday)” (Didache 8), and to pray the Lord's Prayer three times a day. Weekly fast days and fixed hours of prayer are among the oldest Christian disciplines.",
        kind: "evidence",
        resource: "didache",
      },
      {
        date: "about 155",
        source: "Justin Martyr, First Apology 67",
        text: "Describing Sunday worship, Justin says that deacons carry a portion of the Eucharist to those who are absent. Keeping the Eucharist for the sick and absent is the root from which later reservation, and much later adoration outside Mass, would grow.",
        kind: "evidence",
        resource: "justin-first-apology",
      },
      {
        date: "about 211",
        source: "Tertullian, De Corona 3",
        text: "Listing customs held by tradition rather than written command, Tertullian says that Christians mark themselves at every step of daily life: going in and out, dressing, bathing, eating, lighting lamps, “we trace upon the forehead the sign” (De Corona 3). This is the earliest clear description of the sign of the cross as a private practice.",
        kind: "evidence",
        resource: "tertullian-de-corona",
      },
      {
        date: "325",
        source: "Council of Nicaea, canon 5",
        text: "The council orders provincial synods to meet twice a year, one of them “before Lent,” the earliest conciliar mention of the forty-day season. Its length and observance still varied from region to region for some time.",
        kind: "evidence",
        resource: "nicaea-325",
      },
      {
        date: "about 381–384",
        source: "Egeria's travel diary",
        text: "A woman pilgrim from the far West, probably Gaul or Spain, describes the liturgy of Jerusalem in detail: the processions of Holy Week, the veneration of the wood of the cross on Good Friday, and a Lent kept over eight weeks. Her account is among the earliest descriptions of both pilgrimage and the shape of the Christian year.",
        kind: "evidence",
      },
    ],
    development: [
      {
        date: "second to sixth centuries",
        title: "The Christian year takes shape",
        text: "The weekly Sunday is apostolic; an annual Easter is attested by the second century, when churches disagreed about its date. Lent's forty days were general by the later fourth century; Christmas on December 25 is attested in Rome by 336; Advent took shape in Gaul and Spain in the fifth and sixth centuries before Rome adopted it.",
        kind: "development",
      },
      {
        date: "about 1050–1200",
        title: "The Hail Mary as a prayer",
        text: "The greetings of Gabriel and Elizabeth (Luke 1:28, 42) came into use as a private devotion in the West from about the eleventh century. Around 1196 Bishop Eudes de Sully of Paris told his clergy to make sure the people knew it, along with the Lord's Prayer and the Creed. Strings of beads for counting repeated prayers were common by the thirteenth century.",
        kind: "devotion",
      },
      {
        date: "about 1200–1264",
        title: "The elevation and Corpus Christi",
        text: "Eudes de Sully's statutes are also among the first to direct the priest to raise the Host after the words of consecration so the people could see it. Inspired by St. Juliana of Cornillon, the diocese of Liège began a feast of the Eucharist in 1246, and Pope Urban IV extended Corpus Christi to the whole Church in 1264 (bull Transiturus), though it spread widely only in the next century.",
        kind: "devotion",
      },
      {
        date: "about 1409–1475",
        title: "The Rosary's meditations and the Dominic tradition",
        text: "A Carthusian, Dominic of Prussia, is credited with attaching short meditations on the life of Christ to fifty Hail Marys. Around 1470–1475 the Dominican Alan de la Roche preached the Rosary widely, founded confraternities and spread the story that St. Dominic (died 1221) had received it from the Virgin Mary. Popes later repeated that tradition, but historians find no evidence for it in thirteenth-century sources, so it is best described as traditional rather than historically established.",
        kind: "devotion",
      },
      {
        date: "1568–1569",
        title: "Fixed forms under Pius V",
        text: "The second half of the Hail Mary, “Holy Mary, Mother of God, pray for us sinners,” had appeared in many variants in the fifteenth century; the form used today was fixed in the Roman Breviary of 1568. In 1569 Pius V's bull Consueverunt Romani Pontifices described the Rosary as 150 Hail Marys with fifteen Our Fathers and meditations, and commended it to the whole Church.",
        kind: "devotion",
      },
      {
        date: "1964–1966",
        title: "Penitential discipline simplified",
        text: "In 1964 Paul VI reduced the fast before Communion to one hour. His apostolic constitution Paenitemini (1966) restated the duty of penance, kept Ash Wednesday and Good Friday as days of fast and abstinence in the Latin Church, and allowed bishops' conferences to adapt Friday abstinence. These are changes of discipline, not of doctrine.",
        kind: "discipline",
      },
      {
        date: "2002",
        title: "The Luminous Mysteries",
        text: "In Rosarium Virginis Mariae, John Paul II proposed five new mysteries of the public life of Christ, from his baptism to the institution of the Eucharist, while stressing that the Rosary remains a free devotion.",
        kind: "devotion",
      },
    ],
    today: [
      "The Church teaches that popular devotions “extend the liturgical life of the Church, but do not replace it” (CCC 1675), and that bishops have a duty to support them and, where needed, to purify them (CCC 1676). Sacramentals, such as blessings, holy water and blessed objects, are sacred signs instituted by the Church; they do not give grace in the way sacraments do, but by the Church's prayer they prepare people to receive it (CCC 1667, 1670). The Catechism names the Rosary as a form of meditation on the mysteries of Christ (CCC 2708).",
      "Very little here is required. Latin Catholics are bound to Sunday and holy day Mass and to the days of fasting and abstinence (CCC 2042–2043); devotions such as the Rosary, novenas, scapulars and adoration outside Mass are commended but freely chosen. The line against superstition is drawn sharply: to treat a prayer or sign as effective by its mere outward performance, apart from faith and conversion, is superstition (CCC 2111).",
    ],
    notAtFirst: [
      "The earliest Church had weekly fast days, prayer at fixed hours, the sign of the cross, and the Eucharist carried to the sick. It did not have the Rosary, which grew from the medieval “psalter” of 150 repeated prayers into its sixteenth-century form, with the Luminous Mysteries added only in 2002. The second half of the Hail Mary was fixed in 1568. Adoration outside Mass grew from the reservation of the Eucharist for the sick into medieval devotion: the elevation around 1200, Corpus Christi in 1264, the Forty Hours in sixteenth-century Milan, and perpetual adoration later still. The fourteen Stations, scapulars, medals and most novenas are medieval or modern.",
      "Their age does not settle their value. Catholics hold that devotions are legitimate when they draw people to Christ, harmonize with the liturgy and Scripture, and are free of superstition, whatever century they come from.",
    ],
    otherViews: [
      "The Orthodox share fasting (often more strictly, with many fast days through the year), the sign of the cross, holy water, relics, pilgrimage and a rich liturgical year. Their repetitive prayer centers on the Jesus Prayer, counted on a prayer rope, and their Marian devotion on liturgical hymns such as the Akathist. They reserve the Eucharist for the sick but do not practice exposition or Benediction, which many Orthodox regard as foreign to the Eucharist's purpose of being received.",
      "Many Protestants object that devotions such as the Rosary lack biblical warrant, multiply repetitions, or draw attention to Mary and the saints that belongs to Christ; the Reformers also rejected Corpus Christi processions and adoration of the reserved sacrament. Others have recovered some of these practices: Lutherans and Anglicans keep the liturgical year, Lent and often the sign of the cross, and some Anglicans pray the Stations or the Rosary. Catholics respond that these devotions are meant to be centered on Christ, are never required, and must be judged by whether they lead people to the Gospel.",
    ],
    practices: [
      {
        name: "The Rosary",
        kind: "devotion",
        paragraphs: [
          "The Rosary grew from the medieval habit of praying 150 Our Fathers or Hail Marys in place of the 150 Psalms, adding meditations on the life of Christ in the fifteenth century. The traditional attribution to St. Dominic was spread by Alan de la Roche two centuries after Dominic's death and is not supported by earlier sources, though the Dominican order did more than anyone to promote the devotion. Pius V described the standard form in 1569; after the victory at Lepanto in 1571 a feast of the Rosary followed, and Leo XIII wrote a series of encyclicals on it from 1883.",
          "It remains a free devotion, praised by many popes, which John Paul II called a compendium of the Gospel. To pray it, see [the Rosary in the Prayer Companion](/prayer/rosary).",
        ],
      },
      {
        name: "The Hail Mary",
        kind: "devotion",
        paragraphs: [
          "The first half joins the words of Gabriel and Elizabeth from Luke's Gospel; the name of Jesus was added in the Middle Ages. The closing petition for sinners “now and at the hour of our death” circulated in many versions in the fifteenth century and was fixed in its present wording in 1568.",
        ],
      },
      {
        name: "Eucharistic adoration",
        kind: "devotion",
        paragraphs: [
          "That Christ is present in the Eucharist and to be adored is Catholic doctrine; adoring him outside Mass is a devotion. Reservation began so the sick could receive Communion, and as faith in the Real Presence was emphasized, the Church came to value silent prayer before the tabernacle (CCC 1379). The elevation (around 1200), Corpus Christi (1264), the monstrance (thirteenth century), the Forty Hours (Milan in the 1530s, organized in Rome by Clement VIII in 1592) and perpetual adoration by religious communities and, more recently, parishes each mark a stage. See [Eucharistic Adoration](/topic/eucharistic-adoration).",
        ],
      },
      {
        name: "Novenas",
        kind: "devotion",
        paragraphs: [
          "A novena is prayer kept for nine days, usually for a particular intention or before a feast. Christians have linked it to the days the disciples spent in prayer between the Ascension and Pentecost (Acts 1–2), and the ancient world also knew nine-day periods of mourning. Novenas before Christmas and in honor of saints spread in the early modern period; Leo XIII asked the whole Church to keep a novena before Pentecost in 1897, and the twentieth century added widely loved ones such as the Divine Mercy novena. See [Novenas and Devotions](/novenas-and-devotions).",
        ],
      },
      {
        name: "Fasting and abstinence",
        kind: "discipline",
        paragraphs: [
          "The duty of penance comes from Scripture; the particular days and rules are discipline and have changed many times, from the Didache's Wednesday and Friday, through the strict Lenten fasts of the Middle Ages, to Paenitemini in 1966. Current rules for the United States are set out in [Fasting and Abstinence](/topic/fasting-and-abstinence). Eastern Catholic Churches follow their own, often stricter, traditions.",
        ],
      },
      {
        name: "Sacramentals: holy water, the sign of the cross, scapulars and medals",
        kind: "devotion",
        paragraphs: [
          "The sign of the cross is attested around 211 (Tertullian, De Corona 3), and blessing water and oil for the sick appears in fourth-century prayer books. The Brown Scapular is a small form of the Carmelite habit; the story of its being given to St. Simon Stock in 1251 is traditional, though the earliest accounts are much later. Medals such as the Miraculous Medal, from the visions reported by St. Catherine Labouré in 1830, are recent. All are sacramentals: signs used with faith and prayer, never charms (CCC 1667–1679; see [Sacramentals](/topic/sacramentals)).",
        ],
      },
      {
        name: "The Stations of the Cross",
        kind: "devotion",
        paragraphs: [
          "Pilgrims to Jerusalem walked the route of Christ's Passion, and after 1342 the Franciscans, as guardians of the holy places, guided them. Christians who could not travel reproduced the route in Europe from the fifteenth century, with differing numbers of stations. In 1731 Clement XII allowed stations in all churches, and fourteen became the standard set. To pray them, see [the Stations of the Cross](/prayer/stations-of-the-cross).",
        ],
      },
      {
        name: "The liturgical year",
        kind: "development",
        paragraphs: [
          "Sunday, the weekly feast of the Resurrection, goes back to the apostles; the yearly cycle of Easter, Lent, Christmas, Advent and the feasts of saints developed over the following centuries. It is part of the liturgy, not a private devotion, and the Church sees in it the whole mystery of Christ unfolded through the year (CCC 1163, 1171).",
        ],
      },
      {
        name: "Pilgrimages",
        kind: "devotion",
        paragraphs: [
          "Christians traveled to the holy places by the fourth century, as Egeria's diary shows, and later to the tombs of the apostles in Rome, to Santiago de Compostela, and in modern times to shrines such as Guadalupe and Lourdes. The Catechism lists pilgrimages among the forms of popular piety (CCC 1674) and as a sign of penance (CCC 1438). Medieval pilgrimage was sometimes tied to indulgences and their abuses; the Church today presents it as prayer on the move, as in the Jubilee of 2025, “Pilgrims of Hope.”",
        ],
      },
    ],
    topics: [
      "the-rosary",
      "hail-mary",
      "eucharistic-adoration",
      "sacramentals",
      "fasting-and-abstinence",
      "sign-of-the-cross",
      "liturgical-year",
      "lent",
    ],
    studies: [
      "/learn/studies/sacraments-liturgy-spirituality/liturgical-year-and-hours",
      "/learn/studies/sacraments-liturgy-spirituality/development-of-the-liturgy",
      "/learn/studies/sacraments-liturgy-spirituality/what-liturgy-is",
    ],
    resources: [
      "directory-popular-piety",
      "rosarium-virginis-mariae",
      "ce-rosary",
      "ca-mcafee-rosary-history",
      "video-akin-rosary-vain-repetition",
      "paenitemini",
      "bh-ce-way-of-the-cross",
      "video-barron-how-to-pray-rosary",
    ],
  },
];

export const newResources: NewResource[] = [
  {
    id: "bh-ce-abercius",
    type: "article",
    title: "Inscription of Abercius",
    source: "Catholic Encyclopedia (New Advent)",
    url: "https://www.newadvent.org/cathen/01040a.htm",
    note: "Text and discussion of the late second-century epitaph of Abercius of Hieropolis, which asks fellow believers to pray for him; dated before 216 by comparison with the dated epitaph of Alexander.",
  },
  {
    id: "bh-ce-athanasian-creed",
    type: "article",
    title: "The Athanasian Creed",
    source: "Catholic Encyclopedia (New Advent)",
    url: "https://www.newadvent.org/cathen/02033b.htm",
    note: "History of the Quicunque vult, its attribution to Athanasius and the debate over its date and origin.",
  },
  {
    id: "bh-ce-way-of-the-cross",
    type: "article",
    title: "Way of the Cross",
    source: "Catholic Encyclopedia (New Advent)",
    url: "https://www.newadvent.org/cathen/15569a.htm",
    note: "History of the Stations of the Cross: Jerusalem pilgrimage, the Franciscan custody (1342), varying numbers of stations, and Clement XII's 1731 permission for all churches.",
  },
  {
    id: "bh-indulgentiarum-doctrina",
    type: "document",
    title: "Indulgentiarum Doctrina (Apostolic Constitution on the Revision of Sacred Indulgences)",
    source: "Pope Paul VI (vatican.va)",
    year: 1967,
    url: "https://www.vatican.va/content/paul-vi/en/apost_constitutions/documents/hf_p-vi_apc_01011967_indulgentiarum-doctrina.html",
    note: "Paul VI's 1967 reform of indulgences: acknowledges past misuse, including “illicit profits,” and abolishes the reckoning in days and years.",
  },
];
