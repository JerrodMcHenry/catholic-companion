// Learn › What Catholics Believe: Jesus Christ.
// "Is Jesus truly God?" lives in apologetics.ts because it carries a debate section.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const jesus: Topic[] = [
  {
    slug: "who-is-jesus",
    core: 3,
    title: "Jesus Christ",
    question: "Who is Jesus?",
    alsoKnownAs: ["Jesus Christ", "Christology"],
    category: "beliefs",
    keywords: ["Jesus", "Christ", "Messiah", "Son of God", "Lord", "Savior", "Jesus of Nazareth", "why believe in Jesus"],
    summary:
      "Catholics believe that Jesus of Nazareth, a Jew born in Bethlehem and crucified under Pontius Pilate, is the eternal Son of God made man, truly God and truly man. His name means “God saves.” He is the Christ, the Messiah anointed by God; the Son of God; and the Lord. By his life, death, and resurrection he reconciles us to God.",
    explanation: [
      "Jesus was a real man of history: born of the Virgin Mary in the time of King Herod and the emperor Caesar Augustus, a carpenter by trade, who died on a cross in Jerusalem. Christians believe this same man is the eternal Son of God.",
      "His names tell us who he is. “Jesus” means “God saves” (CCC 430). “Christ” comes from the Greek translation of the Hebrew “Messiah,” meaning “anointed” (CCC 436). “Son of God” in his case means God's unique, eternal Son (CCC 442–445). And “Lord,” the title the Greek Old Testament used for God's own name, is given to Jesus in the New Testament to recognize his divinity (CCC 446).",
      "True God and true man: Jesus is not part God and part man, nor a blend of the two. “He became truly man while remaining truly God” (CCC 464). He is one person, the eternal Son, with a complete human nature: he “worked with human hands,” “thought with a human mind,” and “with a human heart he loved” (CCC 470). He grew up, felt hunger, and wept at the grave of a friend (Luke 2:52; Matthew 4:2; John 11:35), and he is God.",
      "God's promise from the beginning: Christians read the Old Testament as the story of a promise. After the first sin, God tells the serpent that there will be enmity between it and the woman, and between its offspring and hers (Genesis 3:15). Read in its own setting, her offspring are all her descendants, in a long struggle with evil. The Church, following St. Irenaeus, has also heard in it the first announcement of a redeemer and calls it the Protoevangelium, the “first gospel” (CCC 410–411) [cite:irenaeus-against-heresies-5-21]. God later promises Abraham that all the families of the earth will find blessing in him (Genesis 12:3), and promises David that his house and his throne will stand forever (2 Samuel 7:12–16).",
      "What Israel hoped for: in its first setting the promise to David concerned his son Solomon and the kings after him. The royal psalms celebrate the anointed king, whom God declares his son on the day he is enthroned (Psalm 2:7), and Isaiah speaks of a child of David's line whose reign of justice and peace will have no end (Isaiah 9:5–6). After the kingdom fell, these promises fed the hope of a future king, the Messiah, “the anointed one.” Daniel sees one like a son of man coming with the clouds to receive an everlasting kingdom from God (Daniel 7:13–14). In Jewish tradition this hope continues: Maimonides describes the Messiah as a king of David's line who will restore his kingdom, rebuild the Temple and gather Israel's exiles, and he did not regard Jesus as that Messiah [cite:chabad-mt-kings-11].",
      "How Jesus fulfilled the hope: Jesus accepted the title of Messiah, “though with some reserve because it was understood by some of his contemporaries in too human a sense, as essentially political” (CCC 439). When Peter confessed him as the Messiah, Jesus began at once to teach that the Son of Man must suffer, be rejected and killed, and rise after three days (Mark 8:29–31). At his trial, asked by the high priest whether he was the Messiah, he said that he was, and spoke of the Son of Man seated at God's right hand and coming with the clouds (Mark 14:61–62), words that join Psalm 110:1 to Daniel 7:13. The Church sees him fulfilling Israel's hope “in his threefold office of priest, prophet and king” (CCC 436): a king who reigns by giving his life.",
      "Reading the Old Testament fairly: not every passage Christians apply to Jesus was a prediction in its first setting. Some the New Testament explicitly calls fulfilled in him; some the Church reads as types, real persons and events that foreshadow him, such as the Passover lamb; and some, like Daniel's son of man, scholars interpret in different ways. Jews, who share these Scriptures, read them within their own tradition and do not see them fulfilled in Jesus. Christians read them in the light of his death and Resurrection, as the risen Jesus himself taught his disciples to do when he interpreted what Moses and all the prophets had said about him (Luke 24:25–27).",
      "The Son of the Father: John's Gospel opens by saying that the Word was with God and was God, and that the Word became flesh (John 1:1, 14). Jesus revealed God as Father “in an unheard-of sense”: not only as Creator, but as the eternal Father of his only Son (CCC 240). He said that he and the Father are one (John 10:30) and that whoever has seen him has seen the Father (John 14:9). In 325 the Council of Nicaea confessed that the Son is “consubstantial” with the Father, that is, one God with him (CCC 242).",
      "What set him apart: Bishop Robert Barron points out that Jesus, like Abraham, Moses, and the prophets, is sent by God, yet he consistently speaks and acts as God himself. He forgives sins (Mark 2:5), sets his own word beside the Law given through Moses, contrasting what his hearers had been told with what he now tells them (Matthew 5:21–22), and says that his words will outlast heaven and earth (Mark 13:31). For Barron, the one who is sent is at the same time God [cite:barron-reflection-jesus-person-of-god].",
      "Kingdom and signs: Jesus proclaimed that the Kingdom of God was arriving in his own words and works (CCC 541). When John the Baptist sent from prison to ask whether he was the one who was to come, Jesus pointed to what was happening: the blind saw, the lame walked, the dead were raised and the poor heard good news, the very signs by which Isaiah had pictured the time of salvation (Matthew 11:2–6). His miracles “attest that the Father has sent him” and invite belief in him (CCC 548), yet “he did not come to abolish all evils here below” (CCC 549). See “What did Jesus teach?”",
      "Where God chose to be found: Archbishop Fulton Sheen observed that if the world had been told of the birth of the King of Kings, it would have looked in palaces and great cities, not in a stable where the newborn was warmed by the breath of animals. His conclusion: “Divinity is always where you least expect to find It” [cite:sheen-moral-universe].",
      "Why he came: the Catechism gives four reasons the Word became flesh: to save us by reconciling us with God, so that we might know God's love, to be our model of holiness, and to make us “partakers of the divine nature” (CCC 457–460). He freely gave his life on the Cross for our sins and rose bodily on the third day (CCC 639–646). “By his death, Christ liberates us from sin; by his Resurrection, he opens for us the way to a new life” (CCC 654). See “Why did Jesus die on the cross?” and “Did Jesus really rise from the dead?”",
      "Jesus today: Christians do not remember Jesus only as a figure of the past. Risen from the dead, he ascended to the Father: the Ascension “marks the definitive entrance of Jesus' humanity into God's heavenly domain,” and there he “intercedes constantly for us” (CCC 665, 667). He promised to be with his disciples always (Matthew 28:20), and Catholics meet him in prayer, in the Scriptures, in the community of the Church and above all in the sacraments. See “What is the Ascension of the Lord?”",
      "What it means for you: the Second Vatican Council, quoted in the Catechism, teaches that by his Incarnation the Son of God “has in a certain way united himself with each man” (CCC 521), and that in revealing the Father's love Christ “makes man fully manifest to himself” (CCC 1701). When Jesus asked his disciples who they thought he was, Peter answered that he was the Messiah (Mark 8:29). Everyone who meets Jesus is asked the same question.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "423", url: ccc("__P1D") },
        { paragraphs: "430–435", url: ccc("__P1E") },
        { paragraphs: "436–440", url: ccc("__P1F") },
        { paragraphs: "441–445", url: ccc("__P1G") },
        { paragraphs: "446–451", url: ccc("__P1H") },
        { paragraphs: "410–411", url: ccc("__P1C") },
        { paragraphs: "240–242", url: ccc("__P17") },
        { paragraphs: "456–460, 464–470", url: ccc("__P1J") },
        { paragraphs: "521, 541, 547–549", url: ccc("__P1L") },
        { paragraphs: "639–646, 654", url: ccc("__P1S") },
        { paragraphs: "665–667", url: ccc("__P1U") },
        { paragraphs: "1701", url: ccc("__P5G") },
      ],
      scripture: [
        { passage: "Mark 8:27–30", url: bible("mark/8") },
        { passage: "John 1:1–18", url: bible("john/1") },
        { passage: "John 10:30", url: bible("john/10") },
        {
          passage: "Genesis 3:15",
          url: bible("genesis/3"),
          note: "Historical and literary context: spoken to the serpent after the first sin, it promises lasting hostility between the serpent and the woman's offspring, that is, her descendants as a whole. Catholic interpretation: from St. Irenaeus on, the Church has also read it as the first promise of a redeemer who would defeat evil, the Protoevangelium (CCC 410).",
        },
        {
          passage: "2 Samuel 7:12–16",
          url: bible("2samuel/7"),
          note: "Through the prophet Nathan, God promises David a son to succeed him and a house and throne that will stand forever. In its first setting the son is Solomon and the kings after him. Catholic interpretation: the promise is fulfilled in Jesus, recognized as the messianic Son of David (CCC 439).",
        },
        {
          passage: "Psalm 2",
          url: bible("psalms/2"),
          note: "A royal psalm. In the adoption language of the time, God declares the newly crowned king of Israel his son and his representative on earth. Explicit New Testament use: it is applied to Christ (Acts 13:33; Hebrews 1:5), and the Church prays it as a messianic psalm.",
        },
        {
          passage: "Isaiah 9:5–6",
          url: bible("isaiah/9"),
          note: "A royal oracle about a child of David's line whose reign of justice and peace will last forever; scholars suggest it may first have celebrated a coronation in Isaiah's own day. Christians, reading it in the light of Christ, have long sung its titles of him, especially at Christmas.",
        },
        {
          passage: "Daniel 7:13–14",
          url: bible("daniel/7"),
          note: "In Daniel's vision, beastly empires give way to God's kingdom, represented by one like a son of man. Scholars disagree whether the figure stands for God's faithful people (compare Daniel 7:27), an angel, or a messiah. In the Gospels, Son of Man becomes the title Jesus uses of himself.",
        },
        {
          passage: "Mark 14:61–62",
          url: bible("mark/14"),
          note: "At his trial Jesus answers the high priest's question about being the Messiah and speaks of the Son of Man seated at God's right hand and coming with the clouds, joining Psalm 110:1 and Daniel 7:13 in one claim.",
        },
        {
          passage: "Matthew 11:2–6",
          url: bible("matthew/11"),
          note: "Jesus answers John the Baptist's question with his works, described in words drawn from Isaiah's pictures of the time of salvation (Isaiah 35:5–6; 61:1). The healings are signs of who he is, not displays of power for their own sake.",
        },
        { passage: "John 14:8–11", url: bible("john/14") },
        { passage: "Mark 2:1–12", url: bible("mark/2") },
        { passage: "Luke 24:25–27", url: bible("luke/24") },
      ],
    },
    resources: ["ncr-christology-101", "ca-god-became-man", "barron-reflection-jesus-person-of-god", "sheen-moral-universe", "video-schmitz-which-jesus", "video-barron-who-jesus-truly-is", "video-pitre-did-jesus-claim-god", "podcast-akin-trial-son-of-man", "irenaeus-against-heresies-5-21", "chabad-mt-kings-11"],
    related: ["divinity-of-jesus", "incarnation", "why-did-jesus-die", "resurrection", "what-did-jesus-teach", "did-jesus-exist", "salvation-history", "ascension", "understanding-the-four-gospels"],
  },
  {
    slug: "did-jesus-exist",
    core: 2,
    title: "The Historical Jesus",
    question: "Did Jesus really exist?",
    alsoKnownAs: ["Historical Jesus"],
    category: "beliefs",
    keywords: ["did Jesus exist", "historical Jesus", "Jesus myth", "evidence for Jesus", "Tacitus", "Josephus", "history", "mythicism", "mythicist", "Christ myth", "Richard Carrier", "historical method", "criterion of embarrassment", "brother of the Lord", "Paul and the historical Jesus"],
    summary:
      "Yes: historians, including many who are not Christians, broadly accept that Jesus of Nazareth was a real Jewish teacher who was crucified under Pontius Pilate. Besides the New Testament, which includes letters written within a few decades of his death, ancient non-Christian writers such as the Roman historian Tacitus and the Jewish historian Josephus mention him.",
    explanation: [
      "The earliest Christian writings about Jesus are St. Paul's letters. Around the year 56, Paul passed on to the Corinthians a summary of the faith that he had himself received: that Christ died, was buried, rose, and appeared to many witnesses (1 Corinthians 15:3–8). The notes in the New American Bible observe that its wording is drawn from older creedal formulas, which takes it back even closer to Jesus' death.",
      "Roman and Jewish writers also mention him. Describing Nero's persecution of Christians, the historian Tacitus writes that “Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus” (Annals 15.44). The Jewish historian Josephus refers to James as “the brother of Jesus, who was called Christ” (Antiquities 20.9.1), and in a longer passage records that Pilate condemned Jesus to the cross (Antiquities 18.3.3).",
      "Jesus' world: Jesus lived as a Jew in the land of Israel under Roman rule. Luke dates the beginning of John the Baptist's preaching by the rulers of the day: the fifteenth year of the emperor Tiberius, when Pontius Pilate governed Judea, Herod ruled Galilee, and Annas and Caiaphas held the high priesthood (Luke 3:1–2). Jewish life centred on the one God, the Torah and the Temple in Jerusalem, and Jewish groups disagreed even on basic questions: the Sadducees, for instance, denied the resurrection of the dead (Mark 12:18). Crucifixion was a Roman punishment, which is why Jesus died by sentence of the Roman governor.",
      "The Gospels as testimony: the Gospels are ancient testimony, written by believers to bring others to faith and drawing on what had been handed down from those who knew Jesus. Luke says that he investigated everything carefully and wrote an orderly account of what eyewitnesses and ministers of the word had handed on (Luke 1:1–4). John says plainly that he wrote so that readers would believe that Jesus is the Messiah, the Son of God, and have life in his name (John 20:30–31). The Church distinguishes three stages in their formation: “the life and teaching of Jesus,” “the oral tradition” of the apostles' preaching, and “the written Gospels” (CCC 126). The introductions in the New American Bible date Mark traditionally just before the year 70 (many modern scholars prefer just after), Luke most probably to the 80s, and John probably to the 90s; the exact dates are debated.",
      "Josephus's longer passage: Josephus describes Jesus as a wise man and a doer of wonderful works, whom Pilate condemned to the cross at the suggestion of leading men among the Jews, and whose followers did not forsake him (Antiquities 18.3.3, in William Whiston's translation) [cite:josephus-antiquities]. But the same passage also says “He was [the] Christ” and that he appeared alive again on the third day, words that read like a Christian confession of faith. Lawrence Mykytiuk reports that the overwhelming majority of scholars therefore hold that Josephus wrote a genuine passage about Jesus that was later expanded, probably by Christian copyists; a minority regard it as wholly authentic or wholly added [cite:mykytiuk-did-jesus-exist]. Few scholars doubt the short reference to James. Josephus also tells how Herod put John the Baptist to death (Antiquities 18.5.2).",
      "Other early witnesses: about the year 112, the Roman governor Pliny the Younger reported to the emperor Trajan that Christians met before dawn on a fixed day and sang a hymn “to Christ as to a god” (Letters 10.96) [cite:pliny-letters-10-96]. Pliny tells us about Christian worship rather than about Jesus' life, but he shows that within a lifetime of his death, Jesus was worshipped by his followers far from Judea.",
      "How historians weigh ancient evidence: historians of the ancient world rarely have the documents they would like. Most people of Jesus' time left no trace at all, and even prominent figures are often known from a few sources written decades or centuries later. Historians therefore ask how early a source is, whether it is independent of others, whether its author was in a position to know, and whether a report is something its author would have been unlikely to invent. A report found in several independent sources (multiple attestation) or one that embarrassed the people who passed it on, such as the crucifixion of the man they proclaimed Messiah, carries more weight. These criteria are useful but not mechanical, and scholars disagree about how much they can show. The result is a range of judgments: some conclusions are accepted by Christian and non-Christian historians alike, such as that Jesus existed and was crucified under Pilate (Bart Ehrman's assessment, quoted below, is one non-Christian example); others, such as which sayings go back to Jesus himself, remain disputed. (This paragraph summarizes historical method, not Church teaching.)",
      "The strongest case against: the mythicist Richard Carrier argues, in a peer-reviewed book, that there is at best a one in three chance that Jesus existed, and that Christianity more probably began with a heavenly being known through visions and Scripture, later placed in history [cite:carrier-ohj-thread]. His strongest points are real features of the evidence: Paul's letters say little about Jesus' earthly life, and they often speak of Jesus as exalted and known by revelation. Historians who have answered mythicism, believers or not, reply that Paul also refers to Jesus as born of a woman and under the Law (Galatians 4:4), as having a brother, James, whom Paul met (Galatians 1:19), and as handed over, crucified and buried (1 Corinthians 11:23; 15:3–4). Bart Ehrman, who is not a Christian, notes that Paul “actually knew, first hand, Jesus' closest disciple Peter and his own brother James” [cite:ehrman-did-jesus-exist]. And a crucified Messiah was not a figure anyone in that culture would have invented. Mythicism remains a small minority position among historians, as Ehrman's assessment, quoted below, indicates, but its arguments deserve an answer rather than ridicule. (This paragraph summarizes historical arguments, not Church teaching.)",
      "Historians debate many details of Jesus' life, and accepting that he existed is not the same as believing that he is the Son of God. But the claim that Jesus never existed has very little support among scholars. (This paragraph summarizes historical evidence, not Church teaching.)",
      "Christian faith rests on the witness of the apostles handed on in the Church, but it is faith in someone who truly lived in history, “under Pontius Pilate,” as the Creed says.",
      "What history can and cannot show: taken together, these sources allow historians, believers or not, to say with confidence that Jesus was a Jewish teacher with a following, that he was executed by crucifixion under Pontius Pilate, and that his followers continued after his death, proclaiming him risen and worshipping him. Historians debate much else, such as which sayings go back to Jesus himself. Historical method cannot decide whether he worked miracles, rose from the dead or is the Son of God; those are questions where history leaves off and faith begins. (This paragraph summarizes historical arguments, not Church teaching.)",
    ],
    teaching: {
      catechism: [
        { paragraphs: "126", url: ccc("__PR") },
        { paragraphs: "423", url: ccc("__P1D") },
        { paragraphs: "639", url: ccc("__P1S") },
      ],
      scripture: [
        {
          passage: "1 Corinthians 15:3–8",
          url: bible("1corinthians/15"),
          note: "Paul hands on what he had himself received. The New American Bible's notes observe that its wording comes from older creedal formulas, which takes it back to the first years of the Church. It names Peter, the Twelve, more than five hundred others, James and Paul himself as witnesses of the risen Jesus.",
        },
        {
          passage: "Galatians 1:18–19",
          url: bible("galatians/1"),
          note: "About three years after his conversion, Paul stayed with Peter in Jerusalem for fifteen days and also met James, “the brother of the Lord.” Paul's information about Jesus came from people who had known him personally.",
        },
        {
          passage: "Luke 1:1–4",
          url: bible("luke/1"),
          note: "Luke's preface follows the custom of ancient historians: others had already written accounts; he relied on what eyewitnesses and ministers of the word had handed down; and he investigated carefully so that his reader could be sure of what he had been taught.",
        },
        {
          passage: "Luke 3:1–2",
          url: bible("luke/3"),
          note: "Luke anchors the story in public history, naming the emperor, the Roman governor, the local rulers and the high priests in the year John the Baptist began to preach.",
        },
        {
          passage: "John 20:30–31",
          url: bible("john/20"),
          note: "John says openly that his Gospel is selective and written with a purpose: so that readers may believe that Jesus is the Messiah and Son of God, and have life in his name. The Gospels are testimony that aims at faith.",
        },
      ],
    },
    resources: ["ca-did-jesus-exist", "ca-four-reasons-jesus-existed", "ehrman-did-jesus-exist", "tacitus-annals-15", "josephus-antiquities", "mykytiuk-did-jesus-exist", "pliny-letters-10-96", "ca-horn-new-evidence-jesus", "video-akin-did-jesus-exist", "video-barron-historical-jesus", "carrier-ohj-thread"],
    related: ["who-is-jesus", "resurrection", "divinity-of-jesus", "was-jesus-crucified", "understanding-the-four-gospels"],
    debate: {
      catholicPosition: {
        summary:
          "Jesus of Nazareth is a real historical person who taught in Galilee and Judea and was crucified under Pontius Pilate; the Creed's words “under Pontius Pilate” anchor the faith in history. The Church holds that the Gospels “faithfully hand on what Jesus, the Son of God, while he lived among men, really did and taught” (CCC 126, quoting Dei Verbum 19). History can show that Jesus lived; recognizing him as the Son of God is an act of faith.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "Most historians, believers or not, accept that Jesus existed, but a small number of writers known as mythicists argue that he did not. Richard Carrier proposes that Christianity may have begun as “an apocalyptic cult inspired by visions of a heavenly being” that later “historicized its celestial savior,” noting that the earliest Christian letters speak of Jesus chiefly as a heavenly figure known by revelation.",
          variations:
            "Many non-Christian scholars reject mythicism. The New Testament scholar Bart Ehrman writes that “virtually every sane historian on the planet” has concluded that Jesus existed and that “Jesus certainly existed.” Rejecting mythicism does not mean accepting Christian beliefs about Jesus.",
          arguments: [
            {
              id: "no-roman-records",
              claim: "No Roman records from Jesus' own lifetime mention him.",
              response:
                "Ehrman notes that the Roman sources of the time “mention scarcely anyone from his time and place,” not even Pontius Pilate in some cases. Within a few years of Jesus' death, Paul knew his closest disciple Peter and his brother James (Galatians 1:18–19), and later Tacitus and Josephus mention him.",
              authority: "apologetic-argument",
              standing: "It is true that no surviving record from Jesus' lifetime mentions him; that is also true of most people of his time and place. Historians judge his existence from sources written within decades, which is early by the standards of ancient history.",
              ask: ["No contemporary records of Jesus", "No Roman records mention Jesus"],
            },
            {
              id: "copied-from-pagan-myths",
              claim: "The story of Jesus was modeled on pagan gods who were born of virgins, died, and rose again.",
              response:
                "Ehrman judges that such alleged parallels “in most instances reside in the modern imagination.” He also points out that no Jews before Christianity expected a crucified messiah, so it is not the kind of figure someone inventing a savior would create.",
              authority: "apologetic-argument",
              standing: "Some ancient religions did tell of gods who died and returned to life; scholars disagree about how many, and about how alike they are to the Christian claim. A comparison is treated under “Did Jesus really rise from the dead?” Ehrman, who is not a Christian, judges that most alleged parallels exist only in the modern imagination (above).",
              ask: ["Jesus is a copy of pagan gods", "Jesus is a myth"],
            },
            {
              id: "sources-are-biased",
              claim: "The sources about Jesus are Christian and therefore biased.",
              response:
                "Ehrman answers that “historians can never dismiss sources simply because they are biased”; they sift biased sources for reliable information, as they do for any ancient figure.",
              authority: "apologetic-argument",
              reply: { objection: "Believers wrote the Gospels to persuade, so their reports cannot be trusted.", response: "Writing with a purpose does not make a report false, though it means a historian reads it critically. The Gospels say openly that they aim at faith (John 20:31). Historians test them as they test any ancient source: by their date, their relation to earlier traditions, their agreement with what is known of first-century Judaism and Roman rule, and the presence of details the writers would not have invented, such as Peter's denial or the crucifixion itself." },
              standing: "All ancient sources have points of view. Historians across belief agree that the Gospels contain both historical information and theological interpretation; they disagree about how much of each.",
              ask: ["The Gospels are biased", "Christian sources can't be trusted"],
            },
            {
              id: "heavenly-jesus",
              claim: "Paul, the earliest Christian writer, speaks of Jesus as a heavenly being known by revelation, not as a recent human teacher.",
              response:
                "Paul does emphasize the risen Lord, and he says his gospel came by revelation (Galatians 1:12). But he also speaks of Jesus as born of a woman under the Law (Galatians 4:4), descended from David according to the flesh (Romans 1:3), betrayed or handed over on the night he instituted the Lord's Supper (1 Corinthians 11:23), crucified and buried (1 Corinthians 15:3–4), and as having a brother, James, whom Paul met in Jerusalem along with Peter (Galatians 1:18–19). His letters are written to people who already know the story, so they assume more than they narrate.",
              authority: "apologetic-argument",
              reply: { objection: "“Brother of the Lord” could mean a member of the Christian brotherhood, not a blood relative.", response: "Paul calls all believers brothers, but here he uses the phrase to single out one man from the apostles he met (Galatians 1:19), and Josephus independently calls James “the brother of Jesus, who was called Christ” (Antiquities 20.9.1). Catholics, who hold that Mary remained a virgin, understand “brother” here as a close relative, as the word could mean; either way it names a real family tie, not a title for every Christian." },
              standing: "This is the mythicists' strongest argument. Most historians who address it, including skeptics such as Bart Ehrman, conclude that Paul's letters presuppose a recent, human Jesus; a small number of scholars argue otherwise.",
              verses: ["Galatians 1:19", "Galatians 4:4"],
              ask: ["Paul never mentions a historical Jesus", "Jesus was a celestial being"],
            },
          ],
          sources: ["carrier-historicity", "carrier-ohj-thread"],
        },
      ],
    },
  },
  {
    slug: "incarnation",
    core: 2,
    title: "The Incarnation",
    question: "Why did God become man?",
    alsoKnownAs: ["Incarnation", "The Word made flesh"],
    category: "beliefs",
    keywords: ["Incarnation", "God became man", "Word became flesh", "Christmas", "true God and true man", "why did Jesus come"],
    summary:
      "Catholics believe the eternal Son of God became a man, Jesus Christ, without ceasing to be God. The Church calls this the Incarnation, from John's words “the Word became flesh.” The Catechism gives four reasons: to save us by reconciling us with God, to show us God's love, to be our model of holiness, and to make us sharers in the divine nature.",
    explanation: [
      "The Son of God emptied himself and took the form of a servant (Philippians 2:7). He came, as the Nicene Creed says, “for us men and for our salvation.”",
      "He came to save us: our fallen nature needed to be healed and raised up. And he came so that we might know God's love: God loved the world so much that he gave his only Son (John 3:16).",
      "He came to be our model, showing what a fully human life looks like when it is lived in love for the Father and for others. And he came so that we might come to share in God's own nature (2 Peter 1:4). St. Athanasius put it boldly: the Son of God became man so that we might become God, that is, share by grace in God's own life (On the Incarnation 54; CCC 460).",
      "Jesus is not part God and part man, nor a mixture of the two. He is truly God and truly man, a truth the Church defended against early heresies (CCC 464–469).",
      "The eternal Word: John's Gospel begins before creation. The Word was with God and was God, all things came to be through him, and the Word became flesh and lived among us (John 1:1–3, 14). The Son did not begin to exist at Bethlehem: he is eternally God, one with the Father and the Holy Spirit, and at a moment in history he took to himself a human nature. Paul puts it simply: “when the time had fully come, God sent forth his Son, born of a woman” (Galatians 4:4, quoted in CCC 422). See “What is the Trinity?”",
      "Person and nature: two ordinary words help. A nature is what something is; a person is who someone is. Catholics believe that in Jesus there is one person, the eternal Son of God, with two natures: the divine nature he shares with the Father from all eternity, and a complete human nature he received from Mary. So “Christ's humanity has no other subject than the divine person of the Son of God” (CCC 466): when Jesus weeps, teaches or dies, it is the Son of God who does so in his humanity. St. Cyril of Alexandria said that the Word united flesh to himself “hypostatically,” that is, in his own person, and theologians call this the hypostatic union.",
      "Truly human, not in appearance only: the first errors about Jesus denied not so much his divinity as his true humanity; some claimed that he only seemed to have a body and to suffer, a view called Docetism (CCC 465). The First Letter of John answers that every spirit that acknowledges Jesus Christ come in the flesh belongs to God (1 John 4:2). Around the year 107, St. Ignatius of Antioch insisted that Christ was truly born and truly suffered, “not, as certain unbelievers maintain, that He only seemed to suffer” [cite:ignatius-smyrnaeans]. Jesus had a human body and soul, a human mind and a human will; he was tested in every way as we are, yet without sin (Hebrews 4:15; CCC 470–475).",
      "Arius and Apollinarius: in the fourth century Arius, a priest of Alexandria, taught that the Son was a creature, and the Council of Nicaea (325) answered that the Son is “consubstantial” with the Father (see “What happened at the Council of Nicaea?”). Apollinarius of Laodicea, wanting to defend Christ's divinity, taught that in Christ the divine Word had replaced the human soul or spirit (CCC 471). St. Gregory of Nazianzus replied that a Saviour without a human mind could not save our minds: “that which He has not assumed He has not healed” [cite:gregory-nazianzen-letter-101].",
      "Nestorius, Eutyches and Chalcedon: in the fifth century the teaching associated with Nestorius, bishop of Constantinople, regarded Christ as a human person joined to the divine Son. Against it, St. Cyril of Alexandria and the Council of Ephesus (431) confessed that the Word united to himself the flesh in his own person, so that Mary is truly the Mother of God (CCC 466; see “Why is Mary called the Mother of God?”) [cite:council-of-ephesus]. Then the monk Eutyches and the Monophysites went to the other extreme, holding that Christ's human nature ceased to exist as such once the Son assumed it (CCC 467). Pope St. Leo the Great answered that one and the same Christ is truly Son of God and truly son of man, each nature doing what is proper to it “with the co-operation of the other.” The Council of Chalcedon (451) confessed Christ “in two natures which undergo no confusion, no change, no division, no separation” [cite:chalcedon-definition].",
      "Two wills: the Third Council of Constantinople (681) added that Christ has two wills, divine and human, and that his human will does not oppose the divine but is, in the council's words, “subject to his divine and all powerful will” (CCC 475). In Gethsemane Jesus prayed that the cup might pass from him, yet not as he willed but as the Father willed (Mark 14:36).",
      "Faith and the words that guard it: the apostles did not use technical terms such as “nature,” “person” or “consubstantial.” They proclaimed Jesus as Lord, worshipped him, and confessed him as the Word made flesh. The councils chose these terms later, to say exactly what that apostolic faith means and to rule out readings that distorted it. The terms are later; the faith they protect is the faith of the apostles, now more fully understood.",
      "The Churches today: not every Church received every council. The Assyrian Church of the East did not receive Ephesus; the Oriental Orthodox Churches, among them the Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara Churches, did not accept Chalcedon's formula, though they confess Christ's full divinity and full humanity and reject the label “Monophysite” for their own faith; the Eastern Orthodox Churches accept both. Modern dialogue has clarified much. In 1973 Pope Paul VI and Pope Shenouda III of the Coptic Orthodox Church confessed together that Christ is perfect God and perfect man, his divinity united with his humanity “without mingling, without commixtion, without confusion, without alteration, without division, without separation,” while acknowledging differences since 451. In 1994 Pope John Paul II and Patriarch Mar Dinkha IV declared one faith in Christ, recognizing both the Assyrian title for Mary, “the Mother of Christ our God and Saviour,” and the Catholic “Mother of God,” and judged the old divisions to be “due in large part to misunderstandings.”",
      "God with us: the Incarnation means that God is not distant. He knows human life from the inside: birth, work, friendship, temptation, grief and death. St. Irenaeus wrote that the Son “became what we are, that He might bring us to be even what He is Himself” [cite:irenaeus-against-heresies-5-preface]. Every human life has dignity because God the Son shared it, and Christians can pray with confidence to one who has a human heart.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "456–478", url: ccc("__P1J") },
        { paragraphs: "422–423", url: ccc("__P1D") },
      ],
      scripture: [
        {
          passage: "John 1:14",
          url: bible("john/1"),
          note: "The high point of the prologue of John's Gospel, which begins before creation with the Word who was with God and was God (John 1:1–3). Now that same Word becomes flesh and lives among us: not a visitor in disguise, but truly human.",
        },
        {
          passage: "Philippians 2:5–11",
          url: bible("philippians/2"),
          note: "Perhaps an early Christian hymn that Paul quotes, showing how Christians spoke of Christ within a few decades. The New American Bible's notes give two readings of verse 6: Christ's existence as God before he took the form of a slave, or a contrast with Adam, who grasped at equality with God. Both readings stress humble self-giving.",
        },
        { passage: "John 3:16–17", url: bible("john/3") },
        { passage: "Galatians 4:4", url: bible("galatians/4") },
        {
          passage: "Hebrews 2:14–18",
          url: bible("hebrews/2"),
          note: "The Son shared our flesh and blood completely, so that by his death he might break the power of the one who holds the power of death, free those enslaved all their lives by the fear of death, and become a merciful and faithful high priest.",
        },
        { passage: "Hebrews 4:15", url: bible("hebrews/4") },
        {
          passage: "1 John 4:2–3",
          url: bible("1john/4"),
          note: "Written when some teachers denied that Jesus had truly come in the flesh. The test of true faith is to acknowledge Jesus Christ come in the flesh: his real humanity is part of the Gospel.",
        },
        { passage: "Mark 14:32–36", url: bible("mark/14") },
        { passage: "2 Peter 1:3–4", url: bible("2peter/1") },
      ],
    },
    resources: ["ca-god-became-man", "athanasius-on-the-incarnation", "ignatius-smyrnaeans", "gregory-nazianzen-letter-101", "council-of-ephesus", "chalcedon-definition", "irenaeus-against-heresies-5-preface", "video-schmitz-why-incarnation", "video-barron-incarnation"],
    related: ["who-is-jesus", "divinity-of-jesus", "why-did-jesus-die", "what-is-the-trinity", "council-of-nicaea", "mother-of-god"],
  },
  {
    slug: "why-did-jesus-die",
    core: 3,
    title: "The Cross",
    question: "Why did Jesus die on the cross?",
    alsoKnownAs: ["Atonement", "Redemption", "Paschal Mystery"],
    category: "beliefs",
    keywords: ["why did Jesus die", "crucifixion", "cross", "atonement", "sacrifice", "salvation", "died for our sins", "Good Friday", "redemption", "atonement", "penal substitution", "why couldn't God just forgive"],
    summary:
      "Catholics believe Jesus freely gave his life on the cross out of love, to save us from sin and reconcile us with God. His death was not an accident but part of God's plan, foretold in the Scriptures. As the Lamb of God, Jesus offered the one perfect sacrifice that takes away the sin of the world and opens the way to new life.",
    explanation: [
      "Jesus said he came to give his life as a ransom for many (Mark 10:45). St. Paul passed on what he had himself received, in words older than his letter: that Christ died for our sins in fulfillment of the Scriptures (1 Corinthians 15:3). The first Christians saw in his death Isaiah's suffering Servant, by whose wounds we are healed (Isaiah 53:5).",
      "The cross reveals God's love: Christ died for us while we were still sinners (Romans 5:8). The Father gave his Son, and the Son freely offered himself in obedience and love, in place of our disobedience.",
      "Christ's sacrifice is unique: it completes and surpasses all other sacrifices (CCC 614). It is his love “to the end” that gives his death its power to save, and because he is a divine person, his offering embraces every human being (CCC 616).",
      "Passover and the Lamb: at the first Passover each household of Israel sacrificed a year-old lamb without blemish and marked its doorposts with the blood, and God passed over the houses so marked; Israel was to keep the day as a memorial forever (Exodus 12). Jesus died at Passover. John's Gospel places his sentencing at noon on the day of preparation, the hour, the New American Bible notes, when the priests began to slaughter the Passover lambs in the Temple, and it sees in him the lamb none of whose bones were broken (John 19:14, 36; Exodus 12:46). John the Baptist had called him the Lamb of God (John 1:29), and Paul calls Christ our Passover lamb, sacrificed for us (1 Corinthians 5:7).",
      "The blood of the covenant: at Mount Sinai Moses sealed God's covenant with Israel by splashing sacrificial blood on the altar and on the people, calling it the blood of the covenant (Exodus 24:6–8). At the Last Supper, on the night before he died, Jesus took the cup and spoke of his own blood of the covenant, to be shed for many (Mark 14:24). The Catechism sees his death as both the Passover sacrifice “that accomplishes the definitive redemption of men” and “the sacrifice of the New Covenant, which restores man to communion with God” (CCC 613). See “What is the Real Presence of Jesus in the Eucharist?”",
      "Sacrifice and the Day of Atonement: in Israel's worship, blood stood for life, and God gave it to his people on the altar to make atonement (Leviticus 17:11). Once a year, on the Day of Atonement, the high priest carried sacrificial blood into the inner sanctuary to purge it of the people's sins and impurities, and a second goat was sent into the wilderness bearing their sins away (Leviticus 16). The Hebrew word for atonement here means the removal of sin and impurity. The Letter to the Hebrews reads these rites as a pattern fulfilled in Christ, the high priest who entered God's presence once for all with his own blood (Hebrews 9:11–14). In Israel they were real worship, not only predictions; Christians read them as types, signs that pointed beyond themselves.",
      "Priest and offering: Genesis tells of Melchizedek, king of Salem and priest of God Most High, who brought out bread and wine and blessed Abraham (Genesis 14:18–20), and a royal psalm calls the king a priest forever in the manner of Melchizedek (Psalm 110:4). The Letter to the Hebrews sees in him a figure of Christ, a priest who offered not animals but himself, once for all (Hebrews 7:1–3, 27). And when God tested Abraham by asking him to offer his only son Isaac, Abraham told the boy that God would provide the sheep for the offering; God stopped his hand, and a ram was offered in Isaac's place (Genesis 22:1–14). Jewish tradition calls this the Binding of Isaac; Christians have long seen in it a foreshadowing of the Father who gives his only Son (John 3:16).",
      "The Suffering Servant in context: Isaiah 52:13–53:12 is the last of four poems about the servant of the Lord. The servant is despised and afflicted; the onlookers come to see that he suffered for their sins and that his wounds healed them; he goes silently, like a lamb led to the slaughter; his life is made an offering for sin; and in the end God exalts him (Isaiah 53). In Isaiah the servant is identified with Israel (Isaiah 49:3) and yet distinguished from it. Jewish interpreters such as Rashi read the servant as Israel, the righteous among the people, suffering among the nations [cite:rashi-isaiah-53]. The first Christians found in the poem the key to Jesus' death, and the Church teaches that “Jesus' redemptive death fulfils Isaiah's prophecy of the suffering Servant” (CCC 601).",
      "Psalm 22: on the cross Jesus cried out the opening words of Psalm 22 in Aramaic, asking God why he had forsaken him (Mark 15:34). The psalm is the lament of a man surrounded by enemies, but it turns to praise and ends with all the ends of the earth turning to the Lord (Psalm 22:28). By praying it, Jesus made his own the cry of everyone who feels abandoned, and gave himself into the hands of the God whom the psalm finally praises. In the second century St. Justin Martyr read the psalm as foretelling the crucifixion (Dialogue with Trypho 97–98) [cite:justin-dialogue-trypho-100].",
      "A crucified Messiah: the Law said that anyone hanged on a tree is under God's curse (Deuteronomy 21:22–23), and crucifixion was the most shameful of Roman deaths. In Justin's Dialogue, the Jewish teacher Trypho grants that the Scriptures announce a Christ who must suffer, but doubts that he could be so shamefully crucified, “for whosoever is crucified is said in the law to be accursed” (Dialogue 89–90). Paul faced the same objection and turned it around: Christ ransomed us from the curse of the Law by becoming a curse for us (Galatians 3:13). See “Was Jesus really crucified?”",
      "One mystery, many pictures: Scripture and the Church describe what the Cross achieves in several ways, and no single picture says everything. Christ pays a ransom that sets captives free (Mark 10:45); offers the perfect sacrifice (Hebrews 9:14); reconciles the world to God (2 Corinthians 5:18–19); breaks the power of sin, death and the devil (Hebrews 2:14–15); “made satisfaction for our sins to the Father” (CCC 615); and “merited justification for us” (CCC 617). St. Thomas Aquinas gathers these together: Christ's Passion saves by way of merit, satisfaction, sacrifice and redemption (Summa Theologiae III, q. 48). He adds that the Passion was not necessary on God's part, as though God could not have saved us otherwise, but that it was the most fitting way, first of all because by it “man knows thereby how much God loves him, and is thereby stirred to love Him in return” (III, q. 46, a. 1, 3).",
      "Anselm and satisfaction: in Why God Became Man, St. Anselm of Canterbury defined sin as failing to render to God his due, the honor owed him, and argued that only God could make satisfaction for it, yet only a human being ought to; so the one who makes it must be both God and man (Book I, ch. 11; Book II, ch. 6). He insists that Christ laid down his life freely (Book II, ch. 18) [cite:anselm-cur-deus-homo]. Satisfaction here does not mean that God needs suffering to be appeased. Aquinas explains it as offering the one offended something he loves more than he hates the offence: Christ, suffering out of love and obedience, gave God more than all human sin had taken away (Summa Theologiae III, q. 48, a. 2).",
      "The Church teaches that responsibility for Jesus' death cannot be laid on the Jewish people as a whole. Rather, all sinners share responsibility for his sufferings, and Christians bear the gravest responsibility (CCC 597–598).",
      "An early witness: in the fourth century, St. Athanasius explained that the Word took a human body and, “because all were under penalty of the corruption of death He gave it over to death in the stead of all, and offered it to the Father — doing this, moreover, of His loving-kindness” (On the Incarnation 8).",
      "Was the Father punishing his Son? Some critics call the Cross cruel, and Christians explain the atonement in different ways. The Catholic Church teaches that the Father and the Son act in one love. God's plan is “one of benevolent love, prior to any merit on our part” (CCC 604), and “it is love ‘to the end’ that confers on Christ's sacrifice its value as redemption and reparation, as atonement and satisfaction” (CCC 616). Jesus “did not experience reprobation as if he himself had sinned” (CCC 603), and he laid down his life freely (John 10:17–18). John explains what love is: not that we loved God first, but that he loved us and sent his Son to be the atoning sacrifice for our sins (1 John 4:10).",
      "The Cross in your life: the Cross is first of all good news: God's love goes to the very end, and there is no sin he will not forgive to those who turn back to him. It also shows the way of discipleship. Jesus calls his followers to take up their cross and follow him (Luke 9:23), and in Gethsemane he showed what that means: a human will freely entrusting itself to the Father, praying that the Father's will be done rather than his own (Mark 14:36; CCC 612). Catholics come close to his sacrifice above all at Mass, and in every act of repentance, forgiveness and self-giving love.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "597–618", url: ccc("__P1O") },
      ],
      scripture: [
        { passage: "Mark 10:45", url: bible("mark/10") },
        {
          passage: "Isaiah 53:4–6",
          url: bible("isaiah/53"),
          note: "Historical and literary context: part of the last servant poem (Isaiah 52:13–53:12), where the servant is identified with Israel and yet distinguished from it. Jewish interpretation, as in Rashi, sees Israel or its righteous. Catholic teaching: Jesus' death fulfils the prophecy of the suffering Servant (CCC 601).",
        },
        { passage: "Romans 5:6–8", url: bible("romans/5") },
        {
          passage: "Exodus 12:1–14",
          url: bible("exodus/12"),
          note: "The first Passover: an unblemished lamb is sacrificed, its blood marks the houses that God passes over, and the night is to be remembered forever. Typology: the New Testament presents Jesus, who died at Passover, as the true Passover lamb (John 1:29; 19:36; 1 Corinthians 5:7).",
        },
        {
          passage: "Exodus 24:3–8",
          url: bible("exodus/24"),
          note: "The covenant at Sinai is sealed with sacrificial blood, sprinkled on the altar and on the people, who promise to do all that the Lord has said. Jesus' words over the cup at the Last Supper echo the blood of the covenant (Mark 14:24).",
        },
        {
          passage: "Leviticus 16",
          url: bible("leviticus/16"),
          note: "The rite of the Day of Atonement (Yom Kippur): the high priest enters the inner sanctuary to purge it of the people's sins, and a goat bears their sins into the wilderness. Explicit New Testament use: Hebrews 9 reads the rite as a pattern fulfilled in Christ's self-offering.",
        },
        {
          passage: "Genesis 22:1–14",
          url: bible("genesis/22"),
          note: "Abraham's greatest test, which Jewish tradition calls the Akedah, the Binding of Isaac. God stops the sacrifice and a ram is offered in Isaac's place. Typology: Christians have seen in the beloved only son, and in the God who provides, a foreshadowing of the Father who gives his Son.",
        },
        {
          passage: "Psalm 22",
          url: bible("psalms/22"),
          note: "A lament that moves from abandonment and mockery to praise, ending with all nations turning to the Lord. Jesus prays its opening words on the cross (Mark 15:34), and the Gospels allude to other verses in their account of the Passion.",
        },
        {
          passage: "Mark 14:22–25",
          url: bible("mark/14"),
          note: "At the Last Supper, during the Passover season, Jesus gives the bread as his body and the cup as his blood of the covenant, shed for many: he interprets his coming death as a covenant sacrifice before it happens.",
        },
        {
          passage: "Hebrews 9:11–14",
          url: bible("hebrews/9"),
          note: "Hebrews compares Christ to the high priest on the Day of Atonement: he enters, once for all, not an earthly sanctuary but God's presence, with his own blood, and so obtains eternal redemption and cleanses consciences.",
        },
        {
          passage: "2 Corinthians 5:17–21",
          url: bible("2corinthians/5"),
          note: "God is the one who reconciles the world to himself in Christ. The final verse is a paradox of exchange: the sinless one is made to be sin for our sake, so that we might become God's righteousness in him.",
        },
        { passage: "Galatians 3:13", url: bible("galatians/3") },
        { passage: "1 Corinthians 15:3", url: bible("1corinthians/15") },
        { passage: "John 10:11–18", url: bible("john/10") },
        { passage: "1 John 4:9–10", url: bible("1john/4") },
      ],
    },
    resources: ["video-why-jesus-had-to-die", "ca-why-jesus-died", "athanasius-on-the-incarnation", "sheen-seven-last-words", "video-barron-why-jesus-die-way", "video-pitre-passover-last-supper", "anselm-cur-deus-homo", "aquinas-summa-iii-q47", "rashi-isaiah-53", "justin-dialogue-trypho-100"],
    related: ["incarnation", "resurrection", "who-is-jesus", "was-jesus-crucified", "how-are-we-saved", "salvation-history", "real-presence"],
    debate: {
      catholicPosition: {
        summary:
          "Jesus freely gave his life out of love. His death is the one perfect sacrifice of the New Covenant, by which he redeemed us, “made satisfaction for our sins to the Father,” merited justification for us and reconciled us with God (CCC 613–617). The Father and the Son act in one love: God's plan is “one of benevolent love, prior to any merit on our part” (CCC 604), and Jesus “did not experience reprobation as if he himself had sinned” (CCC 603). The Church uses several complementary images for redemption and does not reduce it to any single theory.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Many Protestants, especially in the Reformed and evangelical traditions, teach that Christ, in the place of sinners, bore the punishment their sins deserved and so satisfied God's justice, a view often called penal substitution. The Reformed Westminster Confession says that Christ “endured most grievous torments immediately in his soul, and most painful sufferings in his body,” and that “by his perfect obedience, and sacrifice of himself … hath fully satisfied the justice of his Father” (8.4–8.5).",
          arguments: [
            {
              id: "punishment-brings-peace",
              claim: "Scripture says the punishment that brings us peace fell on the Servant (Isaiah 53:5) and that Christ became a curse for us (Galatians 3:13): he bore the penalty of our sin in our place.",
              response:
                "Catholics accept these texts and also speak of substitution and satisfaction: by his obedience unto death Jesus “accomplished the substitution of the suffering Servant” and “made satisfaction for our sins to the Father” (CCC 615). The difference lies in the explanation. The Church stresses that the Son offers the Father a gift of love and obedience greater than all sin, rather than receiving the Father's wrath as though he were guilty: he “did not experience reprobation as if he himself had sinned” (CCC 603), and it is love that gives his sacrifice its value (CCC 616).",
              authority: "doctrine",
              standing: "Catholics and Protestants both read Isaiah 53 of Christ's suffering for sinners. They differ on whether it means that God punished Christ in our place (penal substitution) or that Christ offered satisfaction out of love; Catholic teaching emphasizes the latter without denying that he bore the consequences of our sin (CCC 615–616).",
            },
            {
              id: "justice-requires-penalty",
              claim: "God's justice requires that the penalty for sin be paid; otherwise God could not justly forgive.",
              response:
                "St. Thomas Aquinas held that the Passion was not necessary on God's part, as if God could not otherwise forgive, but was the most fitting way, because it shows how much God loves us and moves us to love him in return (Summa Theologiae III, q. 46, a. 1, 3). The Father handed his Son over not in anger but “by the infusion of charity, He inspired Him with the will to suffer for us” (III, q. 47, a. 3).",
              authority: "theological-opinion",
              standing: "Catholic theology, following Aquinas, holds that God could have forgiven without satisfaction, and that the Cross was the most fitting way, revealing both justice and mercy (Summa Theologiae III, q. 46). Many Protestant theologians hold that justice required a penalty. The difference is real but within a shared faith in Christ's atoning death.",
            },
          ],
          sources: ["westminster-confession"],
        },
        {
          tradition: "judaism",
          position:
            "Jewish tradition does not see the death of Jesus as an atonement for the world. Rashi, the great medieval commentator, reads Isaiah's suffering servant as Israel, the righteous among the people, who suffer among the nations; he notes that the prophet often speaks of all Israel as one man.",
          arguments: [
            {
              id: "isaiah-53-is-israel",
              claim: "The servant of Isaiah 53 is Israel, not the Messiah.",
              response:
                "Isaiah does call the servant Israel (Isaiah 49:3), yet distinguishes him from the people, who confess that he suffered for their sins; the New American Bible's notes describe the servant as both identified with Israel and distinguished from it. Christians see in Jesus the faithful Israelite who fulfils Israel's calling. Catholics respect the Jewish reading, which is ancient and grounded in the text, and do not claim that the passage compels the Christian one.",
              authority: "apologetic-argument",
              standing: "In its original setting the servant is closely tied to Israel, and Jewish interpretation, especially since the Middle Ages, has commonly read him as the people of Israel or a righteous remnant. The New Testament reads the passage of Jesus (Acts 8:32–35). The Pontifical Biblical Commission has said that the Jewish reading of the Bible is “a possible one” (The Jewish People and Their Sacred Scriptures 22); Christians hold that Christ fulfils the text without claiming it compels that reading.",
              verses: ["Isaiah 53:4–5"],
              ask: ["Isaiah 53 is about Israel", "The suffering servant is Israel"],
            },
          ],
          sources: ["rashi-isaiah-53"],
        },
      ],
      fathers: [
        {
          name: "St. Justin Martyr",
          work: "First Apology, Chapters 50–51 (c. 155)",
          note: "Quotes Isaiah 53 at length as a prophecy of Christ's Passion: “He bore the sins of many, and He was delivered up for their transgressions.”",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book V, Chapter 21 (c. 180)",
          note: "Reads Genesis 3:15 of Christ, the offspring of the woman, who defeats the enemy who had led us captive in Adam: “He has therefore, in His work of recapitulation, summed up all things.”",
          url: "https://www.newadvent.org/fathers/0103521.htm",
        },
      ],
    },
  },
  {
    slug: "was-jesus-crucified",
    core: 2,
    title: "The Crucifixion",
    question: "Was Jesus really crucified?",
    alsoKnownAs: ["Crucifixion of Jesus", "Death of Jesus"],
    category: "beliefs",
    keywords: ["crucifixion", "was Jesus crucified", "did Jesus die on the cross", "Pontius Pilate", "Tacitus", "Quran 4:157", "swoon theory", "substitution", "Good Friday", "historical Jesus"],
    summary:
      "Yes. That Jesus was crucified under Pontius Pilate is one of the best-attested facts about him: it is reported by all four Gospels and by St. Paul, and by the Roman historian Tacitus. Christians believe more than the historical fact: that in his death Jesus freely gave his life for the salvation of the world. Muslims, following the Qur'an, generally hold that Jesus was not crucified.",
    explanation: [
      "The earliest witness: around the year 56, St. Paul handed on what he had received: that Christ died for our sins according to the Scriptures, was buried, and was raised on the third day (1 Corinthians 15:3–4). All four Gospels narrate the crucifixion under Pontius Pilate (Mark 15; John 19).",
      "A Roman witness: describing Nero's persecution of Christians, the historian Tacitus writes that “Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus” (Annals 15.44).",
      "Not something followers would invent: Paul admits that the message of a crucified Messiah was a scandal to Jews and folly to Gentiles (1 Corinthians 1:23). The New Testament scholar Bart Ehrman notes that before Christianity “there were no Jews at all, of any kind whatsoever, who thought that there would be a future crucified messiah.” (This paragraph summarizes historical arguments, not Church teaching.)",
      "What faith adds: history can establish that Jesus was crucified; faith understands why. Jesus' death was “not the result of chance” but part of God's plan (CCC 599), and Jesus “freely accepted his Passion and death” out of love for the Father and for us (CCC 609). See “Why did Jesus die on the cross?”",
      "No collective blame: the Church teaches that responsibility for Jesus' death cannot be laid on the Jews of his time as a whole, nor on Jews today (CCC 597; Nostra Aetate 4).",
      "Muslims honor Jesus as a prophet but, following the Qur'an, generally hold that he was not crucified. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "571–573", url: ccc("__P1M") },
        { paragraphs: "595–609", url: ccc("__P1O") },
      ],
      scripture: [
        { passage: "Mark 15:15–39", url: bible("mark/15") },
        { passage: "John 19:16–37", url: bible("john/19") },
        { passage: "1 Corinthians 15:3–8", url: bible("1corinthians/15") },
        { passage: "1 Corinthians 1:18–25", url: bible("1corinthians/1") },
      ],
      documents: ["nostra-aetate"],
    },
    resources: ["ehrman-did-jesus-exist", "tacitus-annals-15", "ca-horn-new-evidence-jesus"],
    related: ["why-did-jesus-die", "resurrection", "did-jesus-exist", "divinity-of-jesus"],
    debate: {
      catholicPosition: {
        summary:
          "Jesus truly suffered, died on the cross under Pontius Pilate, and was buried. Christians believe that his death was not a defeat but the free gift of his life for the salvation of the world, “accomplished ‘once for all’ by the redemptive death of his Son” (CCC 571, 609).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "islam",
          position:
            "The Qur'an says of Jesus: “they neither killed nor crucified him—it was only made to appear so,” and “Allah raised him up to Himself” (4:157–158). Muslims generally hold that Jesus did not die on the cross and was taken up to God.",
          variations:
            "Muslim interpreters understand “it was only made to appear so” in different ways. A view reported by al-Tabari and Ibn Kathir, which SeekersGuidance calls the strongest position, is that God “cast the likeness of Isa upon another,” who was crucified in his place, while Jesus was raised. Wahiduddin Khan's commentary stresses that God protected his messenger against the plots of his enemies without describing how. The Ahmadiyya Muslim Community teaches that Jesus was put on the cross but did not die there, and rejects the substitution theory.",
          arguments: [
            {
              id: "only-made-to-appear",
              claim: "Jesus was not crucified at all; it was only made to appear so.",
              response:
                "Catholics respect the Qur'an's concern to honor Jesus, but the crucifixion is attested by the earliest Christian writings, including Paul's letters, written within about twenty-five years (1 Corinthians 15:3), and by the Roman historian Tacitus, who records that “Christus … had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus” (Annals 15.44).",
              authority: "apologetic-argument",
              reply: { objection: "The Qur'an is God's word, so its statement settles the question whatever historians say (Qur'an 4:157).", response: "For a Muslim that is a matter of faith, and Christians respect it as such. But it is a theological claim about an event of which the historical evidence points the other way: the crucifixion is attested by Christian, Jewish and Roman sources within about a century, and it was an embarrassing fact that early Christians had no reason to invent. Historians of every background regard Jesus' death by crucifixion as one of the most secure facts about him." },
              standing: "Mainstream Islamic interpretation holds that Jesus was not crucified but raised to God, though Muslim interpreters differ on how it was made to appear that he died; the Ahmadiyya movement holds that he survived the cross. Historical scholarship, including non-Christian scholarship, treats the crucifixion under Pontius Pilate as historically certain. The disagreement is between historical evidence and a revelation claim.",
            },
            {
              id: "god-would-not-abandon-a-prophet",
              claim: "God would not abandon his prophet to such a death.",
              response:
                "Christians believe that Jesus was not overcome by death but went to it freely; he said that no one takes his life from him, but that he lays it down of his own accord (John 10:18). They see God's vindication of Jesus in the Resurrection, not in his escape from the cross (see “Did Jesus really rise from the dead?”).",
              authority: "doctrine",
              standing: "Muslims and Christians agree that God does not abandon the righteous. They differ on what vindication means: rescue from death, or the Resurrection after it. Christians see the cross as the place where God's love and power are revealed (1 Corinthians 1:23–25).",
            },
          ],
          sources: ["quran-4-157", "seekers-4-157", "ibn-kathir-4-157", "alislam-death-of-jesus"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Trallians, Chapter 9 (c. 107)",
          note: "Jesus “was truly persecuted under Pontius Pilate; He was truly crucified, and [truly] died.”",
          url: "https://www.newadvent.org/fathers/0106.htm",
        },
      ],
    },
  },
  {
    slug: "resurrection",
    core: 2,
    title: "The Resurrection",
    question: "Did Jesus really rise from the dead?",
    alsoKnownAs: ["Resurrection", "Easter"],
    category: "beliefs",
    keywords: ["resurrection", "rose from the dead", "empty tomb", "Easter", "risen", "appearances", "evidence for the resurrection", "minimal facts", "hallucination theory", "swoon theory", "stolen body", "wrong tomb", "cognitive dissonance", "dying and rising gods", "did the apostles die for their faith", "martyrdom of the apostles", "conversion of Paul", "James the brother of the Lord", "1 Corinthians 15", "can history prove a miracle"],
    summary:
      "Catholics believe that on the third day after his death, Jesus truly rose from the dead in his own body, now glorified, and appeared to his disciples. The Resurrection is the crowning truth of the Christian faith; St. Paul wrote that if Christ had not been raised, faith would be in vain (1 Corinthians 15:14). It confirms Jesus' teaching and divinity and is the source of our own future resurrection.",
    explanation: [
      "The Church teaches that the Resurrection is a real event with manifestations that were historically verified, as the New Testament bears witness (CCC 639). It is also more than a return to ordinary life: Jesus passed into a new, glorified life (CCC 646).",
      "The New Testament gives two kinds of evidence: the empty tomb, found by the women who came to anoint his body, and the appearances of the risen Jesus to Peter, to the Twelve, and to many others (1 Corinthians 15:3–8; Luke 24).",
      "Israel's hope of resurrection: belief that God would raise the dead emerged late in the Old Testament. Daniel foresees that many who sleep in the dust will awake, some to everlasting life and some to disgrace (Daniel 12:2), and in 2 Maccabees a martyred brother declares his confidence that God, the King of the universe, will raise to everlasting life those who die for his laws (2 Maccabees 7:9). In Jesus' time not every Jew shared this hope; the Sadducees denied it (Mark 12:18). Those who held it expected the righteous to rise together at the end of the age. What the disciples proclaimed was new: one man raised in the middle of history, ahead of everyone else, as “the first fruits of those who have fallen asleep” (1 Corinthians 15:20, quoted in CCC 655).",
      "What the sources say: the list of witnesses in 1 Corinthians 15:3–8 is the earliest; Paul says he received it, and its wording appears older than his letter. He had stayed with Peter in Jerusalem about three years after his conversion and had met James (Galatians 1:18–19). The Gospels, written later, tell how women disciples went to anoint the body early on the first day of the week and found the tomb empty (Mark 16:1–8). Because women's testimony was often given less weight in the ancient world, Christians have argued that no one inventing the story would have made women its first witnesses. Matthew reports that opponents answered the proclamation by saying the disciples had stolen the body (Matthew 28:11–15), a claim that itself assumes the tomb was empty.",
      "The disciples were not expecting it. The Gospels record their fear and doubt even when they saw him, so the Catechism notes that the Resurrection cannot be explained as something the apostles produced out of their own faith or credulity (CCC 644). Bishop Robert Barron adds that ancient people were not naive: they knew about visions, dreams, and ghosts. In Luke's account the disciples first think they are seeing a ghost, and Jesus answers by inviting them to look at his hands and feet and touch him, and by eating fish in front of them (Luke 24:36–43). The first witnesses were claiming a bodily resurrection, not a figure of speech for the continuing influence of his message [cite:barron-startlingly-good-news-resurrection].",
      "Weighing the explanations: it helps to keep four things apart. Historical testimony is what the sources report. Historical arguments ask what best explains it: Christians argue that theft does not fit disciples who were ready to suffer for their message, that survival does not fit a Roman crucifixion (see “Was Jesus really crucified?”), and that grief visions do not easily explain the empty tomb, the group appearances, or the conversion of a persecutor such as Paul. Skeptics reply that the tomb stories are later than Paul's letters, that shared experiences and legends can arise quickly, and that a natural explanation, however unusual, is always more likely than a miracle. Philosophical questions, above all whether God exists and can act, shape how anyone weighs this evidence. The claim of faith, that God raised Jesus, goes beyond what history alone can settle: even the empty tomb, the Catechism says, “in itself … is not a direct proof of Resurrection” (CCC 640).",
      "Three kinds of claim: in what follows it helps to keep apart three kinds of claim. Some are widely accepted by historians who study the question, including many who are not Christians: that Jesus died by crucifixion; that soon afterwards his followers had experiences they took to be appearances of him alive, and sincerely believed it (Trent Horn notes that critical scholars such as Gerd Lüdemann and Paula Fredriksen do not doubt their sincerity [cite:ca-horn-die-for-a-lie]); that they proclaimed his resurrection within a short time; that Paul, a persecutor, became a follower after what he took to be an appearance; and that 1 Corinthians, written in the mid-50s, hands on a tradition Paul had received earlier. How much earlier is a scholarly estimate, discussed below. Others are accepted by many historians but disputed by others: that Jesus was buried in a known tomb, that the tomb was found empty, and that the appearances were experienced as bodily and by groups. And one is a claim of faith: that God raised Jesus from the dead. The Resurrection itself is not a conclusion that historians as a group accept, and no one should present it as one. (This paragraph summarizes historical arguments, not Church teaching.)",
      "The evidence, strand by strand: his death: crucifixion was designed to kill, and Jesus' execution is attested by Paul, the Gospels and Tacitus (see “Was Jesus really crucified?”). His burial: all four Gospels name Joseph of Arimathea as the man who buried him (Mark 15:42–46), and Jewish law required the bodies of the executed to be buried before nightfall (Deuteronomy 21:22–23); some scholars doubt that Jesus received a tomb burial, since the Romans often left the crucified unburied, while others argue that naming a member of the council that condemned him is unlikely to be an invention. The empty tomb: discussed above, accepted by many historians and doubted by others. The appearances: Paul's list includes individuals and groups, and Paul claims to have seen Jesus himself (1 Corinthians 9:1; 15:8). The early proclamation: two dates need to be kept apart. The letter itself was written in the mid-50s, about twenty-five years after Jesus' death; that date is not seriously disputed. The tradition Paul quotes is older, since he says he had “received” it and handed it on when he founded the church in Corinth (1 Corinthians 15:1–3). When he received it is an estimate: many scholars think it was in the 30s, at his conversion or on his visit to Peter in Jerusalem about three years later (Galatians 1:18), and Bart Ehrman, who is not a Christian, writes that Paul “acquired his information within a couple of years of Jesus' life” [cite:ehrman-did-jesus-exist]. Such estimates depend on the date of Paul's conversion, and scholars also differ on whether the whole list of witnesses (verses 3–8) belonged to the original formula or was partly added by Paul. Paul: a persecutor of the Church who became its leading missionary, by his own account because the risen Jesus appeared to him (Galatians 1:13–16). James: the brother of the Lord, whom the Gospels present as not believing during Jesus' ministry (John 7:5; Mark 3:21), is named among the witnesses (1 Corinthians 15:7), led the church in Jerusalem (Galatians 2:9) and, according to Josephus, was later stoned there on a charge of breaking the law (Antiquities 20.200) [cite:josephus-ant-20-200]. The disciples' transformation: men who had fled at the arrest publicly proclaimed the risen Jesus in the city where he had been executed, at real risk. The Jewish setting: N. T. Wright argues that in Jewish thought resurrection always meant a new bodily life, not survival of the soul, and that it was expected for all the righteous together at the end of the age, not for one man in the middle of history; this makes the Christian claim surprising as an invention [cite:wright-resurrection-historical-problem].",
      "The case taken together: no single strand proves the Resurrection. The cumulative argument asks which explanation best accounts for all of them together: the death, the early and widespread conviction that Jesus had appeared, the surprising form of that conviction in its Jewish setting, the conversions of a persecutor and a skeptical brother, and, for those who accept it, the empty tomb. It is an argument to the best explanation, not a demonstration. Its conclusion is that the Resurrection is the explanation that fits the evidence best, provided one does not rule out from the start that God exists and can act. That is why it belongs together with the arguments of “Does God exist?”: someone who has good reason to think God exists will weigh it differently from someone certain that he does not.",
      "Alternative explanations, one by one: each deserves to be stated at its strongest. Hallucinations or visions arising from grief are real and common after a death, and they can explain why individuals believed they had seen Jesus. Trent Horn replies that bereavement studies report no comparable group experiences and that such experiences typically continue for years, whereas the appearances stopped within weeks [cite:ca-horn-disciples-hallucinated]; visions also leave the empty tomb and Paul's conversion unexplained. Legendary growth can explain later details, and the Gospels do differ; it struggles with the earliness of the 1 Corinthians 15 tradition. Theft of the body explains the empty tomb but not the appearances, or why the thieves would suffer for what they knew to be false. Survival of the crucifixion (the swoon theory) is rarely defended in current scholarship, because Roman executioners were thorough and a half-dead man would not have inspired faith in a conquest of death. A mistaken tomb explains an empty grave but not the appearances, and the authorities could have pointed to the right one. Cognitive dissonance, drawing on Leon Festinger's study of a modern group whose prophecy failed, proposes that disappointed followers intensified their belief; it explains persistence of belief after failure but not why the belief took the unexpected form of resurrection, or the conversion of outsiders. Visionary experiences in other religions show that sincere people can report extraordinary things, which is a fair caution; the Christian claim rests on the particular evidence in this case, not on sincerity alone. Many skeptics combine several of these explanations, which widens their scope but makes the combined account more complex. Each of these explanations rests on the assumption that a miracle is always less likely than any natural alternative, which is a philosophical judgment rather than a historical finding.",
      "Miracles and history: David Hume argued that testimony can never establish a miracle, because the uniform experience behind the laws of nature always outweighs it. Philosophers have debated his argument ever since; many critics, including some who are not believers, argue that it proves too much, since it would also forbid believing reports of genuinely unprecedented natural events, and some defend refined versions of it [cite:st-sep-miracles]. Many historians hold that their method, which relies on what usually happens, cannot conclude that a miracle occurred, even if one did. Catholics can accept the limits of historical method without accepting that history and reality are the same thing. Historians can establish the facts that need explaining and test natural explanations; whether God raised Jesus is a further judgment, in which philosophy and faith have their part.",
      "The deaths of the apostles: three different claims are often run together: that an apostle was executed; that he was executed because he was a Christian; and that he chose death rather than deny that he had seen the risen Jesus. The evidence differs for each, and for each person. James, the son of Zebedee: Acts reports that King Herod, setting out to harm members of the Church, had him killed by the sword (Acts 12:1–2). That is a report of execution as part of a persecution of Christians, from a single source written some decades later; it says nothing of a trial or of an offer to recant. James, the brother of the Lord: Josephus, a non-Christian, reports that the high priest Ananus brought “the brother of Jesus, who was called Christ, whose name was James, and some others” before the Sanhedrin and, accusing them as “breakers of the law,” had them stoned, to the displeasure of some citizens strict about the law (Antiquities 20.200–201) [cite:josephus-ant-20-200]. That his execution happened is well attested; Josephus does not say that the charge concerned belief in Jesus. The second-century writer Hegesippus, quoted by Eusebius, says James was pressed to “persuade the multitude not to be led astray concerning Jesus” (Church History 2.23); his account of what followed is later and contains legendary features. Peter: the letter of the Roman church known as 1 Clement, about the year 96, says that Peter “suffered martyrdom” after many labours (1 Clement 5) [cite:clement-1-corinthians], and John's Gospel presents a saying of Jesus as indicating the kind of death by which Peter would glorify God (John 21:18–19). These are early references to a martyr's death, set by later tradition in Rome under Nero, whose persecution of Christians there Tacitus describes (Annals 15.44); the manner and circumstances come from later writers. Paul: his own letters describe repeated imprisonment, beatings and danger of death for his preaching (2 Corinthians 11:23–27), and 1 Clement says that he “suffered martyrdom under the prefects”; the details of his death in Rome come from later tradition. In short: an execution is well attested for both Jameses, and an early Christian source describes Peter and Paul as martyrs; that each died specifically for his faith is clearest for Peter and Paul, plausible for James the son of Zebedee, and probable but not stated by Josephus for James the brother of the Lord; and no early source records any of them being offered his life in exchange for denying the Resurrection. Horn, citing Sean McDowell's study, judges the evidence for these four much stronger than for the other apostles, whose deaths are known from accounts written centuries later [cite:ca-horn-die-for-a-lie][cite:ca-nash-twelve-apostles], and he stresses that martyrdom proves sincerity, not truth. The argument's real point is narrower: the earliest witnesses, Paul above all, persisted in their testimony at serious and documented cost, which makes deliberate fraud very unlikely, while leaving open whether they were mistaken.",
      "From historical evidence to faith: historical study can show that the apostles' testimony is credible and that natural explanations face real difficulties. It cannot make anyone believe, and it is not meant to. The Church teaches that such signs, including “the miracles of Christ and the saints, prophecies, the Church's growth and holiness,” are motives of credibility, which show that the assent of faith is “by no means a blind impulse of the mind” (CCC 156), while faith itself “is a gift of God, a supernatural virtue infused by him” (CCC 153). The Catechism holds that “the hypothesis that the Resurrection was produced by the apostles' faith (or credulity) will not hold up” (CCC 644). If Jesus was raised, the Resurrection “constitutes the confirmation of all Christ's works and teachings” (CCC 651): it vindicates his claims about himself, and it is why Christians confess him as Lord. It does not by itself establish every Catholic doctrine; those are received through the Scriptures and the Church's teaching, whose credibility the Resurrection supports.",
      "Not a return to ordinary life: Lazarus, raised by Jesus, came back to an earthly life that would end in death again. The risen Jesus passed into a new life “beyond time and space” (CCC 646): his real body now has “the new properties of a glorious body” (CCC 645). That is why his disciples did not always recognize him at once, and yet he could invite them to look at his hands and feet and touch him (Luke 24:39).",
      "The Ascension: after appearing to his disciples over forty days, Jesus was lifted up and a cloud took him from their sight, and they were told he would return in the same way (Acts 1:3, 9–11). The Ascension is not an absence: his humanity has entered God's glory, and his being seated at the Father's right hand “signifies the inauguration of the Messiah's kingdom” (CCC 664). He “intercedes constantly for us” (CCC 667). See “What is the Ascension of the Lord?”",
      "For Christians, Easter changes everything: it confirms that Jesus is who he said he was, opens the way to new life now, and is the promise that our bodies too will rise.",
      "Living in the light of Easter: faith in the risen Christ is not only a conclusion about the past. Christians believe that he is alive and can be known now, in prayer, in the Scriptures and in the sacraments; that sin and death do not have the last word; and that those who belong to him will rise with him. Paul wrote that if Christ has not been raised, faith is empty (1 Corinthians 15:14). Because he has been raised, hope is real, and Christians can face suffering and death with confidence in God.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "153", url: ccc("__PW") },
        { paragraphs: "156", url: ccc("__PX") },
        { paragraphs: "638–655", url: ccc("__P1S") },
        { paragraphs: "659–664", url: ccc("__P1T") },
        { paragraphs: "665–667", url: ccc("__P1U") },
      ],
      scripture: [
        {
          passage: "1 Corinthians 15:3–20",
          url: bible("1corinthians/15"),
          note: "The earliest written testimony to the Resurrection, about twenty-five years after Jesus' death. Paul passes on a formula he had received, lists the witnesses, and insists that without the Resurrection Christian preaching and faith would be empty. Christ is the first fruits of those who have died.",
        },
        {
          passage: "Daniel 12:1–3",
          url: bible("daniel/12"),
          note: "One of the clearest Old Testament statements of resurrection: many who sleep in the dust will awake, some to everlasting life. The New American Bible's notes observe that Daniel does not yet describe the universal resurrection taught later.",
        },
        { passage: "2 Maccabees 7:9", url: bible("2maccabees/7") },
        {
          passage: "Mark 16:1–8",
          url: bible("mark/16"),
          note: "The women find the tomb empty and hear that Jesus has been raised. The Longer Ending that follows (16:9–20) was composed by the second century, according to the New American Bible's notes, and the Council of Trent defined it as part of canonical Scripture.",
        },
        {
          passage: "Matthew 28:11–15",
          url: bible("matthew/28"),
          note: "Matthew reports the story circulated by opponents that the disciples stole the body while the guards slept. Whatever its origin, the story concedes that the tomb was empty and argues about why.",
        },
        { passage: "Luke 24:1–12", url: bible("luke/24") },
        { passage: "Luke 24:36–43", url: bible("luke/24") },
        { passage: "John 20:24–29", url: bible("john/20") },
        {
          passage: "Acts 1:1–11",
          url: bible("acts/1"),
          note: "Luke's account of the forty days of appearances and of the Ascension, with the promise that Jesus will return in the same way he was seen going into heaven.",
        },
        {
          passage: "Galatians 1:13–19",
          url: bible("galatians/1"),
          note: "Paul's own account: he persecuted the Church, God revealed his Son to him, and three years later he spent fifteen days with Peter in Jerusalem and met James, the brother of the Lord. It is the likeliest occasion on which he received the tradition he hands on in 1 Corinthians 15.",
        },
        { passage: "1 Corinthians 9:1", url: bible("1corinthians/9") },
        { passage: "Mark 15:42–47", url: bible("mark/15") },
        { passage: "Deuteronomy 21:22–23", url: bible("deuteronomy/21") },
        { passage: "John 7:5", url: bible("john/7") },
        { passage: "Mark 3:21", url: bible("mark/3") },
        { passage: "Acts 12:1–2", url: bible("acts/12") },
        { passage: "John 21:18–19", url: bible("john/21") },
        { passage: "2 Corinthians 11:23–27", url: bible("2corinthians/11") },
      ],
    },
    resources: ["ca-resurrection-reasonable", "video-barron-resurrection", "video-pitre-empty-tomb", "video-pitre-1-corinthians-15", "barron-startlingly-good-news-resurrection", "ca-horn-disciples-hallucinated", "ca-horn-die-for-a-lie", "ca-nash-twelve-apostles", "wright-resurrection-historical-problem", "ehrman-did-jesus-exist", "clement-1-corinthians", "josephus-ant-20-200", "st-sep-miracles", "bmcr-mettinger-dying-rising"],
    related: ["why-did-jesus-die", "did-jesus-exist", "who-is-jesus", "was-jesus-crucified", "ascension"],
    debate: {
      catholicPosition: {
        summary:
          "Jesus truly rose from the dead in his own body, now glorified. The Church holds that the Resurrection is a real event with manifestations that were historically verified, the empty tomb and the appearances, and at the same time a mystery of faith that “transcends and surpasses history”: no one saw it happen or can say how it came about (CCC 639, 647).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "Skeptics hold that a resurrection from the dead cannot be established historically, because a miracle will always be the least likely explanation of the evidence. The philosopher David Hume argued that “a miracle is a violation of the laws of nature,” and that “no testimony is sufficient to establish a miracle, unless the testimony be of such a kind, that its falsehood would be more miraculous, than the fact, which it endeavours to establish” (Enquiry, Section X).",
          arguments: [
            {
              id: "dead-do-not-rise",
              claim: "Dead people do not rise; no historical evidence could be strong enough to prove a miracle.",
              response:
                "Catholics agree that resurrection is not a natural process and that historical study alone cannot prove a miracle. The Church distinguishes what historians can examine, such as the empty tomb and the disciples' encounters with the risen Christ, from the conclusion of faith that God raised him, which “transcends and surpasses history” (CCC 647). Whether the evidence is best explained by a resurrection depends partly on whether one believes God exists and can act.",
              authority: "apologetic-argument",
              standing: "Historians across belief agree on several facts: Jesus died by crucifixion, his followers soon proclaimed that he had appeared to them, and the movement spread from Jerusalem. Whether a resurrection is the best explanation depends on whether one allows that God exists and can act; history can weigh the evidence but cannot by itself compel faith (CCC 647).",
              reply: { objection: "If history cannot prove the Resurrection, then belief in it does not rest on evidence at all, only on faith.", response: "Catholics hold that faith and evidence are not rivals. The Church teaches that the Resurrection was a real event with historically attested signs, the empty tomb and the appearances, and also that it surpasses history as a mystery of faith (CCC 639, 647). Historical evidence can show that the apostles' claim is credible and that natural explanations struggle with the facts; faith then trusts the witnesses, and God who speaks through them. Most knowledge of the past works this way: by trusting credible testimony, not by repeating the event." },
              ask: ["Resurrection is impossible","Miracles are impossible"],
            },
            {
              id: "grief-visions",
              claim: "The disciples had visions born of grief and hope.",
              response:
                "The Gospels show disciples who were not expecting a resurrection: they were “demoralized” and frightened, and dismissed the women's report as “an idle tale” (CCC 643). Paul lists appearances to individuals and groups, including more than five hundred at once, most of whom, he notes, were still alive when he wrote (1 Corinthians 15:6). Catholics argue that grief visions do not easily explain group appearances, the empty tomb, or the conversion of a persecutor like Paul.",
              authority: "apologetic-argument",
              reply: { objection: "Group experiences can be explained by expectation and social influence, and the five hundred are mentioned only by Paul, with no names we can check.", response: "Catholics grant that Paul's list cannot be checked name by name. But he gives it about twenty-five years after the events, says most of the witnesses are still alive, and hands it on as tradition he himself received (1 Corinthians 15:3–8). Visions of a dead loved one were familiar in the ancient world and were never taken to mean that the person had risen bodily. That the disciples spoke of resurrection, together with the empty tomb and the conversion of Paul and of James, the brother of the Lord, whose kin had not believed in Jesus during his ministry (John 7:5; 1 Corinthians 15:7), fits poorly with grief alone." },
              standing: "That the first disciples sincerely believed they had seen Jesus alive is accepted by most historians, including skeptical ones. What caused those experiences is where explanations divide. The Christian explanation is a resurrection; others propose visions or hallucinations. Each must account for the same evidence, and the choice between them depends partly on prior beliefs about God and miracles.",
              verses: ["1 Corinthians 15:6"],
              ask: ["The disciples hallucinated","Jesus' followers saw visions"],
            },
            {
              id: "empty-tomb-legend",
              claim: "The empty tomb is a later legend; the earliest source, Paul, never mentions it.",
              response:
                "Paul does not describe the tomb, but the formula he hands on says that Christ died, “was buried,” and was raised (1 Corinthians 15:3–4), which implies that the body was no longer in the grave. Matthew records that the first opponents did not point to a body but claimed the disciples had stolen it (Matthew 28:11–15). The Church itself grants that the empty tomb “in itself … is not a direct proof” (CCC 640): it is a sign that, with the appearances, invites faith.",
              authority: "apologetic-argument",
              reply: { objection: "Mark, the earliest Gospel, ends with the women telling no one (Mark 16:8). That looks like a story explaining why no one had heard of the empty tomb before.", response: "Mark 16:8 says the women said nothing to anyone because they were afraid, which can be read as their reaction at the tomb rather than lasting silence; the same Gospel has the young man send them to tell the disciples (16:7). Catholics also note that a legend made up later would hardly choose women as its first witnesses, whose testimony carried less weight in that culture, and that the earliest Jewish answer, according to Matthew, assumed the tomb was empty and blamed the disciples (Matthew 28:13)." },
              standing: "Many historians accept the empty tomb as probable, and some do not. The Church itself says it is not a direct proof (CCC 640). The empty tomb matters as part of a cumulative case, together with the appearances and the rise of the Easter faith, not as a proof on its own.",
              verses: ["Mark 16:8","1 Corinthians 15:3–4"],
              ask: ["The empty tomb is a legend", "Paul never mentions the empty tomb"],
            },
            {
              id: "stolen-body",
              claim: "The disciples, or someone else, stole the body, and the tomb was empty for an ordinary reason.",
              response:
                "Theft is the oldest alternative explanation: Matthew reports that it was the first answer given to the Christian claim (Matthew 28:11–15). It explains an empty tomb, but not the appearances, which are the center of the earliest testimony (1 Corinthians 15:5–8). If the disciples took the body, they knowingly proclaimed a falsehood at great cost to themselves; if someone else did, the disciples would have been left with an empty tomb but no reason to speak of appearances.",
              authority: "apologetic-argument",
              standing: "The theft hypothesis is rarely defended in current scholarship, because it does not explain the conviction that Jesus had appeared. Its value is as a reminder that an empty tomb by itself has more than one possible explanation, as the Church itself says (CCC 640).",
              ask: ["The disciples stole the body", "Someone stole Jesus' body"],
            },
            {
              id: "swoon",
              claim: "Jesus did not die on the cross. He was taken down alive, recovered, and was seen afterwards.",
              response:
                "Roman crucifixion was designed to kill and its executioners were experienced. John reports that a soldier pierced Jesus' side to make sure he was dead (John 19:33–34), and Mark that Pilate checked with the centurion before releasing the body (Mark 15:44–45). A man who had survived scourging and crucifixion would have needed long care; he could hardly have persuaded his followers that he had conquered death.",
              authority: "apologetic-argument",
              standing: "The survival theory is rarely defended in current scholarship; Jesus' death by crucifixion is attested by Paul, all four Gospels and Tacitus. A form of it is held by the Ahmadiyya Muslim community; see “Was Jesus really crucified?”",
              ask: ["Jesus didn't really die", "Swoon theory"],
            },
            {
              id: "wrong-tomb",
              claim: "The women went to the wrong tomb, found it empty, and the belief grew from there.",
              response:
                "Mark notes that the women saw where Jesus was laid (Mark 15:47). A mistaken tomb could explain an empty grave, but not the appearances, and the authorities, who wanted the movement stopped, could have shown the right tomb.",
              authority: "apologetic-argument",
              standing: "The mistaken-tomb theory is rarely defended today. Like the theft theory, it addresses only the empty tomb.",
              ask: ["The women went to the wrong tomb"],
            },
            {
              id: "cognitive-dissonance",
              claim: "Disappointed followers, unable to accept that their hopes had failed, reinterpreted Jesus' death and convinced themselves he had risen.",
              response:
                "The hypothesis draws on Leon Festinger's study of a modern group that intensified its beliefs after a failed prophecy, and it rightly notes that disappointment can strengthen conviction. It explains why a movement might persist, but not why its belief took the unexpected form of a bodily resurrection of one man before the end of the age, something no Jewish group expected. Nor does it explain the conversion of Paul, a persecutor with no disappointed hope to rescue, or of James.",
              authority: "apologetic-argument",
              standing: "Cognitive-dissonance explanations are proposed by some skeptics and have been criticized by others. They address the disciples' persistence better than the content of their claim or the conversions of outsiders.",
              ask: ["Cognitive dissonance explains the Resurrection", "The disciples couldn't accept his death"],
            },
            {
              id: "dying-rising-gods",
              claim: "Christians borrowed the Resurrection from pagan myths of gods who died and rose again.",
              response:
                "Some ancient Near Eastern religions did speak of gods who died and returned, and the scholar Tryggve Mettinger has argued, against scholars who doubted the whole category, that some such beliefs existed before Christianity [cite:bmcr-mettinger-dying-rising]. But those were gods of the seasonal cycle, in myths set outside history, and Mettinger himself does not argue that they influenced the Christian claim. The first Christians were Jews who proclaimed a man recently executed under a named Roman governor and raised in the body, a belief drawn from the Jewish hope of resurrection (Daniel 12:2).",
              authority: "apologetic-argument",
              standing: "Scholars disagree about how far the category of dying and rising gods holds together. Mettinger, who argues that such beliefs existed, does not argue that they shaped the Christian claim, and the borrowing theory is rarely defended in current New Testament scholarship.",
              ask: ["The Resurrection was borrowed from pagan myths", "Dying and rising gods"],
            },
            {
              id: "sincerity-not-truth",
              claim: "The apostles may have died for their beliefs, but people die for false beliefs all the time. Sincerity does not make something true.",
              response:
                "That is correct, and Catholic apologists such as Trent Horn say the same: martyrdom shows sincerity, not truth [cite:ca-horn-die-for-a-lie]. The argument is narrower. Unlike later believers, the first witnesses claimed to have seen Jesus themselves, so they were in a position to know whether their claim was a lie. Their willingness to suffer makes deliberate fraud very unlikely; whether they were mistaken is the further question the other evidence addresses. It also matters what is documented. The executions of James the son of Zebedee (Acts 12:2) and of James the brother of the Lord (Josephus) are reported, and 1 Clement describes Peter and Paul as martyrs, but no early source records any of them refusing to deny the Resurrection in order to live, and most other apostles' deaths are known only from later tradition. Paul's own letters are the clearest evidence of a witness persisting in his testimony at great personal cost (2 Corinthians 11:23–27).",
              authority: "apologetic-argument",
              standing: "Critical scholars such as Gerd Lüdemann and Paula Fredriksen, as Horn notes, do not doubt that the first Christians sincerely believed what they proclaimed. That every apostle died as a martyr is not historically established, and even for the best-attested deaths the sources do not show the apostles choosing death over denying the Resurrection.",
              ask: ["The apostles didn't all die for their faith", "Dying for a belief doesn't make it true", "Did the apostles die for a lie"],
            },
            {
              id: "accounts-differ",
              claim: "The Gospel Resurrection accounts contradict each other about who went to the tomb, what they saw, and where Jesus appeared.",
              response:
                "The accounts differ in the number and names of the women, the number of angels, and whether the appearances they record are in Jerusalem or Galilee. Ancient writers selected and arranged material, and independent witnesses commonly differ in details while agreeing on the core. All four agree that women disciples found the tomb empty early on the first day of the week, and that Jesus then appeared to his disciples. The Church holds that the evangelists, while selecting and arranging, told the honest truth about Jesus (Dei Verbum 19). The differences are discussed in more detail under “Understanding the Four Gospels.”",
              authority: "apologetic-argument",
              reply: { objection: "If the witnesses cannot agree on details, why trust them on the main point?", response: "Historians do not treat disagreement on details as a sign that nothing happened; they treat agreement in the core and independence in the details as signs of separate testimony. Accounts that matched word for word would suggest copying. The question is whether the core claim is better explained by an event or by invention, and that is what the other evidence addresses." },
              standing: "Scholars agree that the accounts differ; they disagree about whether the differences can be harmonized and how much they matter. The shared core is widely recognized.",
              ask: ["The Resurrection accounts contradict each other", "Gospel contradictions about the Resurrection"],
            },
          ],
          sources: ["hume-of-miracles"],
        },
        {
          tradition: "islam",
          position:
            "Islam teaches that Jesus was not killed or crucified but that “Allah raised him up to Himself” (Qur'an 4:158). Muslims therefore do not believe in his death and resurrection as Christians do; many hold that Jesus was raised alive to God. The interpretations of these verses are set out under “Was Jesus really crucified?”",
          arguments: [
            {
              id: "messenger-would-not-die",
              claim: "God would not let his messenger die a shameful death; he rescued Jesus instead.",
              response:
                "Christians believe God's power was shown not in sparing Jesus from death but in raising him from it. Jesus foretold that he must suffer, be killed, and rise after three days (Mark 8:31), and he “freely accepted his Passion and death” out of love (CCC 609).",
              authority: "doctrine",
              standing: "The objection is theological rather than historical. Christians answer from the Old Testament pattern of the righteous sufferer vindicated by God (Psalm 22; Isaiah 53) and from the evidence for the Resurrection itself.",
            },
          ],
          sources: ["quran-4-157", "seekers-4-157"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Smyrnaeans, Chapter 3 (c. 107)",
          note: "“I know that after His resurrection also He was still possessed of flesh.”",
          url: "https://www.newadvent.org/fathers/0109.htm",
        },
      ],
    },
  },
  {
    slug: "what-did-jesus-teach",
    core: 2,
    title: "The Teaching of Jesus",
    question: "What did Jesus teach?",
    alsoKnownAs: ["The Kingdom of God", "The Sermon on the Mount", "The Beatitudes"],
    category: "beliefs",
    keywords: [
      "what did Jesus teach", "teachings of Jesus", "Jesus' message", "kingdom of God", "kingdom of heaven", "Sermon on the Mount",
      "Beatitudes", "what are the Beatitudes", "blessed are the poor in spirit", "love your enemies", "greatest commandment",
      "love your neighbor", "new commandment", "golden rule", "parables", "parables of Jesus", "miracles of Jesus", "why did Jesus do miracles",
      "Good Samaritan", "prodigal son", "repent and believe", "discipleship", "follow Jesus", "take up your cross", "Jesus and the poor",
      "Jesus and the Law", "did Jesus abolish the Law", "fulfill the law", "Jesus and Judaism", "Old Testament roots of Jesus' teaching", "Shema",
      "forgiveness", "seventy-seven times", "washing of the feet", "Jesus and money", "rich man and Lazarus", "Jesus on prayer", "do not worry",
    ],
    summary:
      "Jesus proclaimed that the Kingdom of God had begun in him, and he called everyone to turn back to God and believe the good news. He taught that the whole law is summed up in loving God with all your heart and your neighbor as yourself, and in the Sermon on the Mount he showed what that love looks like: the Beatitudes, mercy, forgiveness, love even for enemies, humble prayer, and trust in the Father. His teaching cannot be separated from who he is: he did not only point the way; he invited people to follow him.",
    explanation: [
      "The Kingdom has begun: Jesus began his preaching in Galilee by announcing that the time was fulfilled and the Kingdom of God was at hand, and by calling people to repent and believe the good news (Mark 1:14–15). “To carry out the will of the Father Christ inaugurated the kingdom of heaven on earth” (CCC 541). This Kingdom “shone out before men in the word, in the works and in the presence of Christ” (CCC 567, quoting Lumen Gentium 5). Everyone is invited (CCC 543), and it belongs especially to the poor and lowly who receive it with humble hearts (CCC 544). It is present now as a seed, in the Church, “the seed and beginning of that kingdom” (CCC 541), and it will be fulfilled when Christ comes in glory.",
      "Turn back to God: “Jesus calls to conversion. This call is an essential part of the proclamation of the kingdom” (CCC 1427). It aims first not at outward works but at “the conversion of the heart, interior conversion” (CCC 1430). See “What is Confession?” and “How are we saved?”",
      "Rooted in Israel's Scriptures: Jesus taught as a faithful Jew. He went to the synagogue on the Sabbath, as was his custom, and read from the prophet Isaiah (Luke 4:16–21); he went up to Jerusalem for the feasts (John 2:13; 7:10) and prayed the Psalms, even on the cross (Mark 15:34, quoting Psalm 22). Much of what he taught has deep roots in Israel's Scriptures. His two great commandments come from the Law itself: the Shema, which Jews still pray every day (Deuteronomy 6:4–5), and the command to love your neighbor as yourself (Leviticus 19:18). The same chapter of Leviticus tells farmers to leave part of the harvest for the poor and the stranger, and to love the foreigner living among them as themselves (Leviticus 19:9–10, 33–34). The prophets taught that God desires faithful love more than sacrifice (Hosea 6:6, which Jesus quotes in Matthew 9:13 and 12:7) and asks his people to act justly, love kindness and walk humbly with him (Micah 6:8). The Psalms praise a God who is full of compassion and slow to anger, who does not treat us as our sins deserve (Psalm 103:8–13). The Church teaches that the Old Testament “retains its own intrinsic value as Revelation” (CCC 129).",
      "Love God, love your neighbor: asked which commandment is the greatest, Jesus answered: love the Lord your God with all your heart, soul, and mind, and love your neighbor as yourself; on these two hang the whole law and the prophets (Matthew 22:34–40). In Mark's account the scribe who asked agrees with him, and Jesus tells him he is not far from the Kingdom of God (Mark 12:28–34): here Jesus and the teachers of Israel stand on common ground. When a lawyer asked who his neighbor was, Jesus told of a Samaritan, an outsider, who cared for a wounded stranger that others passed by, and said, go and do the same (Luke 10:25–37). At the Last Supper he gave a new commandment: love one another as I have loved you; by this everyone will know you are my disciples (John 13:34–35). “The entire Law of the Gospel is contained in the ‘new commandment’ of Jesus, to love one another as he has loved us” (CCC 1970).",
      "The Beatitudes: the Sermon on the Mount (Matthew 5–7) opens with the Beatitudes (Matthew 5:3–12); the Catechism quotes the eight blessings as: “Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they shall be comforted. Blessed are the meek, for they shall inherit the earth. Blessed are those who hunger and thirst for righteousness, for they shall be satisfied. Blessed are the merciful, for they shall obtain mercy. Blessed are the pure in heart, for they shall see God. Blessed are the peacemakers, for they shall be called sons of God. Blessed are those who are persecuted for righteousness' sake, for theirs is the kingdom of heaven” (CCC 1716). “The Beatitudes are at the heart of Jesus' preaching” (CCC 1716); they “depict the countenance of Jesus Christ and portray his charity” (CCC 1717), and they answer the desire for happiness that God has placed in every heart (CCC 1718). St. John Paul II described them as a kind of self-portrait of Christ, and so as invitations to follow him and share his life (Veritatis Splendor 16). Pope Francis compared the Beatitudes to a Christian's identity card (Gaudete et Exsultate 63).",
      "The rest of the Sermon: Jesus said he came not to abolish the law and the prophets but to fulfill them (Matthew 5:17); his teaching “proceeds to reform the heart, the root of human acts” (CCC 1968). He told his hearers to love their enemies and pray for those who persecute them, so as to be children of the Father who sends sun and rain on good and bad alike (Matthew 5:43–48); he taught them the Our Father (Matthew 6:9–13); he warned against storing up treasure on earth instead of in heaven (Matthew 6:19–21); and he summed it up in the golden rule: treat others as you would have them treat you (Matthew 7:12). This is not a program we carry out alone: “The New Law is the grace of the Holy Spirit given to the faithful through faith in Christ” (CCC 1966). St. Augustine wrote that anyone who meditates on this sermon “will doubtless find there . . . the perfect way of the Christian life” (quoted in CCC 1966).",
      "Fulfilling the Law: Jesus said, “I have come not to abolish but to fulfil” (Matthew 5:17, as quoted in CCC 577). He did not set aside the Law that God had given Israel as a gift; he brought it to its goal. Six times in the Sermon he recalls what was said of old and then gives his own teaching on his own authority (Matthew 5:21–48). The Catechism teaches that he “did not abolish the Law but fulfilled it by giving its ultimate interpretation in a divine way” (CCC 581), and that its perfect fulfilment “could be the work of none but the divine legislator” (CCC 580). His disputes with some teachers of his day over the Sabbath, purity and fasting were arguments within Judaism, whose teachers often debated how the Law should be kept; they were not a contest between a religion of law and a religion of love. Israel's Scriptures already speak of God's mercy, grace and covenant love, and Jewish tradition has always received the Law as a gift of that love. What is new, Christians believe, is the one who is speaking: he gives the Law its final meaning and, through the Holy Spirit, the grace to live it (CCC 1966).",
      "Love of enemies and forgiveness: the command to love enemies and pray for persecutors (Matthew 5:43–48) also builds on the Law. The New American Bible's notes point out that no Old Testament commandment demands hatred of an enemy, and the Law already required returning an enemy's stray animal and helping with his overloaded donkey (Exodus 23:4–5). What Jesus adds is a love without limits, modelled on the Father's own. When Peter asked whether forgiving seven times was enough, Jesus answered seventy-seven times, and told of a servant forgiven a huge debt who would not forgive a small one (Matthew 18:21–35). In the Our Father we ask to be forgiven as we forgive others (Matthew 6:12). “The Lord asks us to love as he does, even our enemies” (CCC 1825), and Christians do not do this by their own strength: the heart that offers itself to the Holy Spirit “turns injury into compassion” (CCC 2843). For forgiveness in situations of real hurt, see “How do I forgive someone who hurt me?”",
      "Prayer and trust: Jesus prayed often: at his baptism, and through a whole night before choosing the Twelve (Luke 3:21; 6:12); and he taught his disciples to pray. He warned against praying to be seen and told them to pray to their Father in secret (Matthew 6:5–6). He gave them the Our Father (Matthew 6:9–13; Luke 11:1–4); the New American Bible's notes observe that calling on God as Father in heaven is found in many Jewish prayers of the following centuries. He told them not to worry about food and clothing, since the Father who feeds the birds knows what they need, but to seek first the Kingdom of God (Matthew 6:25–34). “Prayer is the raising of one's mind and heart to God or the requesting of good things from God” (CCC 2559). See “What is prayer?”, “What does the Our Father mean?” and, for times of fear, “How can I trust God when I'm anxious or afraid?”",
      "Mercy, humility, and service: in the parables of the lost sheep, the lost coin, and the prodigal son, Jesus shows a God who goes looking for the lost and rejoices when they come home (Luke 15). He told his disciples that unless they became like little children they would not enter the Kingdom, and that the greatest is the one who humbles himself (Matthew 18:3–4). Greatness among his followers means serving, because he himself came not to be served but to serve and to give his life as a ransom for many (Mark 10:42–45). On the night before he died, knowing that his hour had come and loving his own to the end, he washed his disciples' feet, the work of a servant, and told them that he, their teacher and master, had given them an example to follow (John 13:1–17). He looked with love at a rich man and invited him to give his wealth to the poor and follow him, then warned how hard it is for those attached to riches to enter the Kingdom (Mark 10:21–25; see “What does God want me to do with money and success?”).",
      "Wealth, generosity and the poor: in the synagogue at Nazareth, Jesus read Isaiah's promise of good news to the poor and liberty for captives, and said that it was fulfilled that day (Luke 4:16–21). He warned that life does not consist in possessions and told of a rich man who stored up his harvest but was not rich in what matters to God (Luke 12:15–21); where your treasure is, there your heart will be (Luke 12:34). In the parable of the rich man and Lazarus, a rich man feasts every day while a poor man lies hungry at his gate (Luke 16:19–31). Here too Jesus stands within Israel's tradition: the Law commanded Israel to open its hand freely to the poor and needy (Deuteronomy 15:7–11). The Church teaches that the poor are “the object of a preferential love on the part of the Church” (CCC 2448), and that detachment from riches is required to enter the Kingdom (CCC 2544). It reads this teaching as a call to detachment and generosity, so that wealth serves God and neighbor.",
      "Parables and miracles: parables are “a characteristic feature of his teaching”: through them he invites people to the feast of the Kingdom, “but he also asks for a radical choice” (CCC 546). The Kingdom grows like a tiny mustard seed into a great tree (Matthew 13:31–32). His miracles “manifest that the kingdom is present in him” (CCC 547); they are “not intended to satisfy people's curiosity or desire for magic” (CCC 548). When he forgave a paralyzed man's sins and then healed him, he showed that he had authority to forgive sins, something only God can do (Mark 2:5–12). He “did not come to abolish all evils here below, but to free men from the gravest slavery, sin” (CCC 549).",
      "The cost and joy of discipleship: Jesus told anyone who wished to follow him to deny himself, take up his cross, and follow, because whoever loses his life for his sake will save it; what good is it to gain the whole world and lose oneself (Luke 9:23–26)? He called himself the vine and his disciples the branches, saying that apart from him they can do nothing, and he called them his friends (John 15:5, 15). He invited the weary and burdened to come to him and find rest (Matthew 11:28–30).",
      "The apostles and the Church: Jesus chose twelve “to be with him and to participate in his mission” (CCC 551; Mark 3:13–15). When Peter confessed him as the Christ, the Son of the living God, Jesus called him the rock on which he would build his Church and gave him the keys of the Kingdom (Matthew 16:13–19; CCC 552–553). After his resurrection he sent the apostles to make disciples of all nations, baptizing them and teaching them all he had commanded, and promised to be with them always (Matthew 28:18–20). He prayed that all who would believe through their word might be one (John 17:20–21). See “Did Jesus found a Church?”",
      "Eternal life: praying to the Father on the night before he died, Jesus said that eternal life is to know the only true God and Jesus Christ whom he sent (John 17:1–3): not only endless time but a relationship with God that begins now. He said that he came so that people might have life in abundance (John 10:10). In his picture of the last judgment, the King identifies himself with the hungry, the thirsty, the stranger, the naked, the sick, and the imprisoned: whatever was done for the least of his brothers and sisters was done for him (Matthew 25:31–46). This is the root of the works of mercy (see “What are the virtues?”).",
      "More than a moral teacher: Jesus' teaching is inseparable from who he is. He spoke with his own authority, forgave sins, and called people to follow him personally. St. John Paul II wrote that Jesus himself becomes a living, personal Law who invites people to follow him, and through the Spirit gives them the grace to share his own life and love (Veritatis Splendor 15). His teaching leads to his cross and resurrection, by which he saves us; see “Who is Jesus?” and “Why did Jesus die on the cross?” That is why his teaching is good news and not only a demanding ideal: what he asks, he also gives the grace to do (CCC 1966), and Christians receive that grace in prayer, in the sacraments and in the life of the Church. Faith Through Every Season of Life, under Live, takes up how his teaching meets ordinary life, from forgiveness to money and work.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "541–556, 567", url: ccc("__P1L") },
        { paragraphs: "1427", url: ccc("__P49") },
        { paragraphs: "1716–1717", url: ccc("__P5I") },
        { paragraphs: "1718–1719", url: ccc("__P5J") },
        { paragraphs: "1720–1724", url: ccc("__P5K") },
        { paragraphs: "1965–1974", url: ccc("__P6W") },
        { paragraphs: "2055", url: ccc("__P78") },
        { paragraphs: "129", url: ccc("__PR") },
        { paragraphs: "577–582", url: ccc("__P1N") },
        { paragraphs: "1825", url: ccc("__P66") },
        { paragraphs: "2443–2449", url: ccc("__P8F") },
        { paragraphs: "2544–2547", url: ccc("__P8W") },
        { paragraphs: "2559–2560", url: ccc("__P8Z") },
        { paragraphs: "2843–2845", url: ccc("__PAB") },
      ],
      scripture: [
        {
          passage: "Mark 1:14–15",
          url: bible("mark/1"),
          note: "Jesus' first words in Mark sum up his whole message: the appointed time has come, God's reign is at hand, so turn back and believe the good news. Everything else he taught unfolds this announcement.",
        },
        {
          passage: "Matthew 5–7",
          url: bible("matthew/5"),
          note: "The Sermon on the Mount, the first of the long discourses in which Matthew gathers Jesus' teaching. The New American Bible's notes observe that the form “Blessed are” is common in the psalms and wisdom books, and that the poor of the Old Testament were those who, lacking possessions, put their trust in God.",
        },
        {
          passage: "Matthew 22:34–40",
          url: bible("matthew/22"),
          note: "Asked for the greatest commandment, Jesus joins two texts from the Law: the Shema, Israel's confession of the one God (Deuteronomy 6:4–5), and the command to love one's neighbor (Leviticus 19:18). In Mark's account the questioner agrees with him, and Jesus says he is not far from the Kingdom (Mark 12:28–34).",
        },
        {
          passage: "Matthew 5:17–20",
          url: bible("matthew/5"),
          note: "Jesus has come to fulfill the Law and the prophets, not to abolish them. The New American Bible's notes read this fulfillment in light of his death and resurrection, the turning of the ages; Christians have long discussed how the Law's commands apply to them. The Church teaches that he gave the Law its ultimate interpretation (CCC 581).",
        },
        {
          passage: "Luke 10:25–37",
          url: bible("luke/10"),
          note: "A scholar of the Law asks how to inherit eternal life and answers with the two great commandments, and Jesus agrees. The parable then turns the question “who is my neighbor?” into “who acted as a neighbor?” The one who shows mercy is a Samaritan, from a people many Jews of the time regarded with hostility.",
        },
        {
          passage: "Luke 15",
          url: bible("luke/15"),
          note: "Three parables of the lost: a sheep, a coin and a son. They answer complaints that Jesus welcomed sinners and ate with them (verses 1–2). The New American Bible's notes say Luke adds the last two from his own tradition to show Jesus' concern for the lost and God's love for the repentant sinner.",
        },
        {
          passage: "Luke 9:23–26",
          url: bible("luke/9"),
          note: "Following Jesus means denying oneself and taking up the cross daily. Whoever loses his life for Jesus' sake will save it, and gaining the whole world is worthless if one loses oneself. Discipleship is costly, but it is the way to life.",
        },
        {
          passage: "John 13:1–17",
          url: bible("john/13"),
          note: "Before Passover, knowing that his hour had come and loving his own to the end, Jesus washes his disciples' feet. Their teacher and master gives them an example: they are to serve one another as he has served them. The scene reveals his whole life and death as service.",
        },
        {
          passage: "Matthew 25:31–46",
          url: bible("matthew/25"),
          note: "The final judgment, found only in Matthew. The New American Bible's notes observe that it is not really a parable and that the criterion of judgment is mercy shown to the least of Jesus' brothers; interpreters debate whether these are all who suffer or Jesus' disciples in particular.",
        },
        {
          passage: "John 17:1–3",
          url: bible("john/17"),
          note: "At the start of his prayer on the night before he died, Jesus defines eternal life as knowing the only true God and the one he sent. Eternal life is not only life after death but a relationship with God that begins now.",
        },
        {
          passage: "Luke 4:16–21",
          url: bible("luke/4"),
          note: "At Nazareth, in the synagogue on the Sabbath as was his custom, Jesus reads Isaiah's promise of good news to the poor, liberty to captives and sight to the blind, and declares it fulfilled today. Luke places the scene at the start of the ministry as a summary of Jesus' mission.",
        },
        {
          passage: "Leviticus 19:9–18",
          url: bible("leviticus/19"),
          note: "Part of the Law's call to holiness. Alongside rules for worship, it commands leaving gleanings for the poor and the foreigner, honesty, fair treatment of workers, care for the deaf and the blind, and love of neighbor without revenge or grudges. Jesus' second great commandment comes from verse 18.",
        },
        {
          passage: "Hosea 6:6",
          url: bible("hosea/6"),
          note: "Through the prophet, God says he desires faithful love and knowledge of himself more than sacrifices. In Hosea this rebukes worship without loyalty to the covenant; it does not reject worship. Jesus quotes the verse twice in Matthew (9:13; 12:7).",
        },
        {
          passage: "Micah 6:8",
          url: bible("micah/6"),
          note: "Asked what offering will please God, the prophet answers that God has already shown what is good: justice, kindness and a humble walk with God. It is one of the clearest summaries of the Law and the prophets, centuries before Jesus.",
        },
        {
          passage: "Psalm 103:8–13",
          url: bible("psalms/103"),
          note: "A hymn to God's mercy: he does not deal with us as our sins deserve, removes our sins as far as the east is from the west, and has compassion like a father for his children. Israel knew God as merciful long before the Gospels; Jesus' parables of mercy build on this faith.",
        },
        { passage: "Deuteronomy 6:4–5", url: bible("deuteronomy/6") },
        { passage: "Exodus 23:4–5", url: bible("exodus/23") },
        { passage: "Deuteronomy 15:7–11", url: bible("deuteronomy/15") },
        { passage: "Mark 12:28–34", url: bible("mark/12") },
        { passage: "Mark 10:17–45", url: bible("mark/10") },
        { passage: "Matthew 18:21–35", url: bible("matthew/18") },
        { passage: "Matthew 6:25–34", url: bible("matthew/6") },
        { passage: "Luke 12:13–34", url: bible("luke/12") },
        { passage: "Luke 16:19–31", url: bible("luke/16") },
        { passage: "Matthew 16:13–19", url: bible("matthew/16") },
        { passage: "Matthew 28:16–20", url: bible("matthew/28") },
        { passage: "John 13:34–35", url: bible("john/13") },
        { passage: "John 15:1–17", url: bible("john/15") },
      ],
      documents: ["veritatis-splendor", "gaudete-et-exsultate", "lumen-gentium"],
    },
    resources: ["video-ciy-233-beatitudes", "video-barron-key-to-happiness", "video-barron-kingdom-of-god", "augustine-sermon-on-the-mount"],
    related: ["who-is-jesus", "divinity-of-jesus", "why-did-jesus-die", "did-jesus-found-a-church", "virtues", "our-father", "what-is-prayer", "forgiving-someone-who-hurt-you", "money-success-and-generosity", "understanding-the-four-gospels"],
  },
];
