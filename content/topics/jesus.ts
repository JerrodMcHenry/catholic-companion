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
      "The Son of the Father: John's Gospel opens by saying that the Word was with God and was God, and that the Word became flesh (John 1:1, 14). Jesus revealed God as Father “in an unheard-of sense”: not only as Creator, but as the eternal Father of his only Son (CCC 240). He said that he and the Father are one (John 10:30) and that whoever has seen him has seen the Father (John 14:9). In 325 the Council of Nicaea confessed that the Son is “consubstantial” with the Father, that is, one God with him (CCC 242).",
      "What set him apart: Bishop Robert Barron points out that Jesus, like Abraham, Moses, and the prophets, is sent by God, yet he consistently speaks and acts as God himself. He forgives sins (Mark 2:5), sets his own word beside the Law given through Moses, contrasting what his hearers had been told with what he now tells them (Matthew 5:21–22), and says that his words will outlast heaven and earth (Mark 13:31). For Barron, the one who is sent is at the same time God [cite:barron-reflection-jesus-person-of-god].",
      "Where God chose to be found: Archbishop Fulton Sheen observed that if the world had been told of the birth of the King of Kings, it would have looked in palaces and great cities, not in a stable where the newborn was warmed by the breath of animals. His conclusion: “Divinity is always where you least expect to find It” [cite:sheen-moral-universe].",
      "Why he came: the Catechism gives four reasons the Word became flesh: to save us by reconciling us with God, so that we might know God's love, to be our model of holiness, and to make us “partakers of the divine nature” (CCC 457–460). He freely gave his life on the Cross for our sins and rose bodily on the third day (CCC 639–646). “By his death, Christ liberates us from sin; by his Resurrection, he opens for us the way to a new life” (CCC 654). See “Why did Jesus die on the cross?” and “Did Jesus really rise from the dead?”",
      "What it means for you: the Second Vatican Council, quoted in the Catechism, teaches that by his Incarnation the Son of God “has in a certain way united himself with each man” (CCC 521), and that in revealing the Father's love Christ “makes man fully manifest to himself” (CCC 1701). When Jesus asked his disciples who they thought he was, Peter answered that he was the Messiah (Mark 8:29). Everyone who meets Jesus is asked the same question.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "423", url: ccc("__P1D") },
        { paragraphs: "430–435", url: ccc("__P1E") },
        { paragraphs: "436–440", url: ccc("__P1F") },
        { paragraphs: "441–445", url: ccc("__P1G") },
        { paragraphs: "446–451", url: ccc("__P1H") },
        { paragraphs: "240–242", url: ccc("__P17") },
        { paragraphs: "456–460, 464–470", url: ccc("__P1J") },
        { paragraphs: "521", url: ccc("__P1L") },
        { paragraphs: "639–646, 654", url: ccc("__P1S") },
        { paragraphs: "1701", url: ccc("__P5G") },
      ],
      scripture: [
        { passage: "Mark 8:27–30", url: bible("mark/8") },
        { passage: "John 1:1–18", url: bible("john/1") },
        { passage: "John 10:30", url: bible("john/10") },
        { passage: "John 14:8–11", url: bible("john/14") },
        { passage: "Mark 2:1–12", url: bible("mark/2") },
      ],
    },
    resources: ["ncr-christology-101", "ca-god-became-man", "barron-reflection-jesus-person-of-god", "sheen-moral-universe", "video-schmitz-which-jesus", "video-barron-who-jesus-truly-is"],
    related: ["divinity-of-jesus", "incarnation", "why-did-jesus-die", "resurrection", "what-did-jesus-teach", "did-jesus-exist"],
  },
  {
    slug: "did-jesus-exist",
    core: 2,
    title: "The Historical Jesus",
    question: "Did Jesus really exist?",
    alsoKnownAs: ["Historical Jesus"],
    category: "beliefs",
    keywords: ["did Jesus exist", "historical Jesus", "Jesus myth", "evidence for Jesus", "Tacitus", "Josephus", "history", "mythicism", "mythicist", "Christ myth"],
    summary:
      "Yes: historians, including many who are not Christians, broadly accept that Jesus of Nazareth was a real Jewish teacher who was crucified under Pontius Pilate. Besides the New Testament, which includes letters written within a few decades of his death, ancient non-Christian writers such as the Roman historian Tacitus and the Jewish historian Josephus mention him.",
    explanation: [
      "The earliest Christian writings about Jesus are St. Paul's letters. Around the year 56, Paul passed on to the Corinthians a summary of the faith that he had himself received: that Christ died, was buried, rose, and appeared to many witnesses (1 Corinthians 15:3–8).",
      "Roman and Jewish writers also mention him. Describing Nero's persecution of Christians, the historian Tacitus writes that “Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus” (Annals 15.44). The Jewish historian Josephus refers to James as “the brother of Jesus, who was called Christ” (Antiquities 20.9.1).",
      "Historians debate many details of Jesus' life, and accepting that he existed is not the same as believing that he is the Son of God. But the claim that Jesus never existed has very little support among scholars. (This paragraph summarizes historical evidence, not Church teaching.)",
      "Christian faith rests on the witness of the apostles handed on in the Church, but it is faith in someone who truly lived in history, “under Pontius Pilate,” as the Creed says.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "423", url: ccc("__P1D") },
        { paragraphs: "639", url: ccc("__P1S") },
      ],
      scripture: [{ passage: "1 Corinthians 15:3–8", url: bible("1corinthians/15") }],
    },
    resources: ["ca-did-jesus-exist", "ca-four-reasons-jesus-existed", "ehrman-did-jesus-exist", "tacitus-annals-15", "video-akin-did-jesus-exist", "video-barron-historical-jesus"],
    related: ["who-is-jesus", "resurrection", "divinity-of-jesus", "was-jesus-crucified"],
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
              claim: "No Roman records from Jesus' own lifetime mention him.",
              response:
                "Ehrman notes that the Roman sources of the time “mention scarcely anyone from his time and place,” not even Pontius Pilate in some cases. Within a few years of Jesus' death, Paul knew his closest disciple Peter and his brother James (Galatians 1:18–19), and later Tacitus and Josephus mention him.",
              authority: "apologetic-argument",
            },
            {
              claim: "The story of Jesus was modeled on pagan gods who were born of virgins, died, and rose again.",
              response:
                "Ehrman judges that such alleged parallels “in most instances reside in the modern imagination.” He also points out that no Jews before Christianity expected a crucified messiah, so it is not the kind of figure someone inventing a savior would create.",
              authority: "apologetic-argument",
            },
            {
              claim: "The sources about Jesus are Christian and therefore biased.",
              response:
                "Ehrman answers that “historians can never dismiss sources simply because they are biased”; they sift biased sources for reliable information, as they do for any ancient figure.",
              authority: "apologetic-argument",
            },
          ],
          sources: ["carrier-historicity"],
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
    ],
    teaching: {
      catechism: [{ paragraphs: "456–469", url: ccc("__P1J") }],
      scripture: [
        { passage: "John 1:14", url: bible("john/1") },
        { passage: "Philippians 2:5–11", url: bible("philippians/2") },
        { passage: "John 3:16–17", url: bible("john/3") },
        { passage: "2 Peter 1:3–4", url: bible("2peter/1") },
      ],
    },
    resources: ["ca-god-became-man", "athanasius-on-the-incarnation", "video-schmitz-why-incarnation", "video-barron-incarnation"],
    related: ["who-is-jesus", "divinity-of-jesus", "why-did-jesus-die"],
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
      "Jesus said he came to give his life as a ransom for many (Mark 10:45). The earliest Christian creed, passed on by St. Paul says that Christ died for our sins in fulfillment of the Scriptures (1 Corinthians 15:3), recalling Isaiah's suffering Servant, by whose wounds we are healed (Isaiah 53:5).",
      "The cross reveals God's love: Christ died for us while we were still sinners (Romans 5:8). The Father gave his Son, and the Son freely offered himself in obedience and love, in place of our disobedience.",
      "Christ's sacrifice is unique: it completes and surpasses all other sacrifices (CCC 614). It is his love “to the end” that gives his death its power to save, and because he is a divine person, his offering embraces every human being (CCC 616).",
      "The Church teaches that responsibility for Jesus' death cannot be laid on the Jewish people as a whole. Rather, all sinners share responsibility for his sufferings, and Christians bear the gravest responsibility (CCC 597–598).",
      "An early witness: in the fourth century, St. Athanasius explained that the Word took a human body and, “because all were under penalty of the corruption of death He gave it over to death in the stead of all, and offered it to the Father — doing this, moreover, of His loving-kindness” (On the Incarnation 8).",
      "Was the Father punishing his Son? Some critics call the Cross cruel, and Christians explain the atonement in different ways. The Catholic Church teaches that the Father and the Son act in one love. God's plan is “one of benevolent love, prior to any merit on our part” (CCC 604), and “it is love ‘to the end’ that confers on Christ's sacrifice its value as redemption and reparation, as atonement and satisfaction” (CCC 616). Jesus “did not experience reprobation as if he himself had sinned” (CCC 603), and he laid down his life freely (John 10:17–18). John explains what love is: not that we loved God first, but that he loved us and sent his Son to be the atoning sacrifice for our sins (1 John 4:10).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "597–618", url: ccc("__P1O") },
      ],
      scripture: [
        { passage: "Mark 10:45", url: bible("mark/10") },
        { passage: "Isaiah 53:4–6", url: bible("isaiah/53") },
        { passage: "Romans 5:6–8", url: bible("romans/5") },
        { passage: "1 Corinthians 15:3", url: bible("1corinthians/15") },
        { passage: "John 10:11–18", url: bible("john/10") },
        { passage: "1 John 4:9–10", url: bible("1john/4") },
      ],
    },
    resources: ["video-why-jesus-had-to-die", "ca-why-jesus-died", "athanasius-on-the-incarnation", "sheen-seven-last-words", "video-barron-why-jesus-die-way"],
    related: ["incarnation", "resurrection", "who-is-jesus", "was-jesus-crucified", "how-are-we-saved"],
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
              claim: "Jesus was not crucified at all; it was only made to appear so.",
              response:
                "Catholics respect the Qur'an's concern to honor Jesus, but the crucifixion is attested by the earliest Christian writings, including Paul's letters, written within about twenty-five years (1 Corinthians 15:3), and by the Roman historian Tacitus, who records that “Christus … had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus” (Annals 15.44).",
              authority: "apologetic-argument",
            },
            {
              claim: "God would not abandon his prophet to such a death.",
              response:
                "Christians believe that Jesus was not overcome by death but went to it freely; he said that no one takes his life from him, but that he lays it down of his own accord (John 10:18). They see God's vindication of Jesus in the Resurrection, not in his escape from the cross (see “Did Jesus really rise from the dead?”).",
              authority: "doctrine",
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
    keywords: ["resurrection", "rose from the dead", "empty tomb", "Easter", "risen", "appearances", "evidence for the resurrection"],
    summary:
      "Catholics believe that on the third day after his death, Jesus truly rose from the dead in his own body, now glorified, and appeared to his disciples. The Resurrection is the crowning truth of the Christian faith; St. Paul wrote that if Christ had not been raised, faith would be in vain (1 Corinthians 15:14). It confirms Jesus' teaching and divinity and is the source of our own future resurrection.",
    explanation: [
      "The Church teaches that the Resurrection is a real event with manifestations that were historically verified, as the New Testament bears witness (CCC 639). It is also more than a return to ordinary life: Jesus passed into a new, glorified life (CCC 646).",
      "The New Testament gives two kinds of evidence: the empty tomb, found by the women who came to anoint his body, and the appearances of the risen Jesus to Peter, to the Twelve, and to many others (1 Corinthians 15:3–8; Luke 24).",
      "The disciples were not expecting it. The Gospels record their fear and doubt even when they saw him, so the Catechism notes that the Resurrection cannot be explained as something the apostles produced out of their own faith or credulity (CCC 644). Bishop Robert Barron adds that ancient people were not naive: they knew about visions, dreams, and ghosts. In Luke's account the disciples first think they are seeing a ghost, and Jesus answers by inviting them to look at his hands and feet and touch him, and by eating fish in front of them (Luke 24:36–43). The first witnesses were claiming a bodily resurrection, not a figure of speech for the continuing influence of his message [cite:barron-startlingly-good-news-resurrection].",
      "For Christians, Easter changes everything: it confirms that Jesus is who he said he was, opens the way to new life now, and is the promise that our bodies too will rise.",
    ],
    teaching: {
      catechism: [{ paragraphs: "638–655", url: ccc("__P1S") }],
      scripture: [
        { passage: "1 Corinthians 15:3–20", url: bible("1corinthians/15") },
        { passage: "Luke 24:1–12", url: bible("luke/24") },
        { passage: "John 20:24–29", url: bible("john/20") },
      ],
    },
    resources: ["ca-resurrection-reasonable", "video-barron-resurrection", "video-pitre-empty-tomb", "video-pitre-1-corinthians-15", "barron-startlingly-good-news-resurrection"],
    related: ["why-did-jesus-die", "did-jesus-exist", "who-is-jesus", "was-jesus-crucified"],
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
              claim: "Dead people do not rise; no historical evidence could be strong enough to prove a miracle.",
              response:
                "Catholics agree that resurrection is not a natural process and that historical study alone cannot prove a miracle. The Church distinguishes what historians can examine, such as the empty tomb and the disciples' encounters with the risen Christ, from the conclusion of faith that God raised him, which “transcends and surpasses history” (CCC 647). Whether the evidence is best explained by a resurrection depends partly on whether one believes God exists and can act.",
              authority: "apologetic-argument",
            },
            {
              claim: "The disciples had visions born of grief and hope.",
              response:
                "The Gospels show disciples who were not expecting a resurrection: they were “demoralized” and frightened, and dismissed the women's report as “an idle tale” (CCC 643). Paul lists appearances to individuals and groups, including more than five hundred at once, most of whom, he notes, were still alive when he wrote (1 Corinthians 15:6). Catholics argue that grief visions do not easily explain group appearances, the empty tomb, or the conversion of a persecutor like Paul.",
              authority: "apologetic-argument",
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
              claim: "God would not let his messenger die a shameful death; he rescued Jesus instead.",
              response:
                "Christians believe God's power was shown not in sparing Jesus from death but in raising him from it. Jesus foretold that he must suffer, be killed, and rise after three days (Mark 8:31), and he “freely accepted his Passion and death” out of love (CCC 609).",
              authority: "doctrine",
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
    ],
    summary:
      "Jesus proclaimed that the Kingdom of God had begun in him, and he called everyone to turn back to God and believe the good news. He taught that the whole law is summed up in loving God with all your heart and your neighbor as yourself, and in the Sermon on the Mount he showed what that love looks like: the Beatitudes, mercy, forgiveness, love even for enemies, humble prayer, and trust in the Father. His teaching cannot be separated from who he is: he did not only point the way; he invited people to follow him.",
    explanation: [
      "The Kingdom has begun: Jesus began his preaching in Galilee by announcing that the time was fulfilled and the Kingdom of God was at hand, and by calling people to repent and believe the good news (Mark 1:14–15). “To carry out the will of the Father Christ inaugurated the kingdom of heaven on earth” (CCC 541). This Kingdom “shone out before men in the word, in the works and in the presence of Christ” (CCC 567, quoting Lumen Gentium 5). Everyone is invited (CCC 543), and it belongs especially to the poor and lowly who receive it with humble hearts (CCC 544). It is present now as a seed, in the Church, “the seed and beginning of that kingdom” (CCC 541), and it will be fulfilled when Christ comes in glory.",
      "Turn back to God: “Jesus calls to conversion. This call is an essential part of the proclamation of the kingdom” (CCC 1427). It aims first not at outward works but at “the conversion of the heart, interior conversion” (CCC 1430). See “What is Confession?” and “How are we saved?”",
      "Love God, love your neighbor: asked which commandment is the greatest, Jesus answered: love the Lord your God with all your heart, soul, and mind, and love your neighbor as yourself; on these two hang the whole law and the prophets (Matthew 22:34–40). When a lawyer asked who his neighbor was, Jesus told of a Samaritan, an outsider, who cared for a wounded stranger that others passed by, and said, go and do the same (Luke 10:25–37). At the Last Supper he gave a new commandment: love one another as I have loved you; by this everyone will know you are my disciples (John 13:34–35). “The entire Law of the Gospel is contained in the ‘new commandment’ of Jesus, to love one another as he has loved us” (CCC 1970).",
      "The Beatitudes: the Sermon on the Mount (Matthew 5–7) opens with the Beatitudes (Matthew 5:3–12); the Catechism quotes the eight blessings as: “Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they shall be comforted. Blessed are the meek, for they shall inherit the earth. Blessed are those who hunger and thirst for righteousness, for they shall be satisfied. Blessed are the merciful, for they shall obtain mercy. Blessed are the pure in heart, for they shall see God. Blessed are the peacemakers, for they shall be called sons of God. Blessed are those who are persecuted for righteousness' sake, for theirs is the kingdom of heaven” (CCC 1716). “The Beatitudes are at the heart of Jesus' preaching” (CCC 1716); they “depict the countenance of Jesus Christ and portray his charity” (CCC 1717), and they answer the desire for happiness that God has placed in every heart (CCC 1718). St. John Paul II described them as a kind of self-portrait of Christ, and so as invitations to follow him and share his life (Veritatis Splendor 16). Pope Francis compared the Beatitudes to a Christian's identity card (Gaudete et Exsultate 63).",
      "The rest of the Sermon: Jesus said he came not to abolish the law and the prophets but to fulfill them (Matthew 5:17); his teaching “proceeds to reform the heart, the root of human acts” (CCC 1968). He told his hearers to love their enemies and pray for those who persecute them, so as to be children of the Father who sends sun and rain on good and bad alike (Matthew 5:43–48); he taught them the Our Father (Matthew 6:9–13); he warned against storing up treasure on earth instead of in heaven (Matthew 6:19–21); and he summed it up in the golden rule: treat others as you would have them treat you (Matthew 7:12). This is not a program we carry out alone: “The New Law is the grace of the Holy Spirit given to the faithful through faith in Christ” (CCC 1966). St. Augustine wrote that anyone who meditates on this sermon “will doubtless find there . . . the perfect way of the Christian life” (quoted in CCC 1966).",
      "Mercy, humility, and service: in the parables of the lost sheep, the lost coin, and the prodigal son, Jesus shows a God who goes looking for the lost and rejoices when they come home (Luke 15). He told his disciples that unless they became like little children they would not enter the Kingdom, and that the greatest is the one who humbles himself (Matthew 18:3–4). Greatness among his followers means serving, because he himself came not to be served but to serve and to give his life as a ransom for many (Mark 10:42–45). He looked with love at a rich man and invited him to give his wealth to the poor and follow him, then warned how hard it is for those attached to riches to enter the Kingdom (Mark 10:21–25; see “What does God want me to do with money and success?”).",
      "Parables and miracles: parables are “a characteristic feature of his teaching”: through them he invites people to the feast of the Kingdom, “but he also asks for a radical choice” (CCC 546). The Kingdom grows like a tiny mustard seed into a great tree (Matthew 13:31–32). His miracles “manifest that the kingdom is present in him” (CCC 547); they are “not intended to satisfy people's curiosity or desire for magic” (CCC 548). When he forgave a paralyzed man's sins and then healed him, he showed that he had authority to forgive sins, something only God can do (Mark 2:5–12). He “did not come to abolish all evils here below, but to free men from the gravest slavery, sin” (CCC 549).",
      "The cost and joy of discipleship: Jesus told anyone who wished to follow him to deny himself, take up his cross, and follow, because whoever loses his life for his sake will save it (Luke 9:23–24). He called himself the vine and his disciples the branches, saying that apart from him they can do nothing, and he called them his friends (John 15:5, 15). He invited the weary and burdened to come to him and find rest (Matthew 11:28–30).",
      "The apostles and the Church: Jesus chose twelve “to be with him and to participate in his mission” (CCC 551; Mark 3:13–15). When Peter confessed him as the Christ, the Son of the living God, Jesus called him the rock on which he would build his Church and gave him the keys of the Kingdom (Matthew 16:13–19; CCC 552–553). After his resurrection he sent the apostles to make disciples of all nations, baptizing them and teaching them all he had commanded, and promised to be with them always (Matthew 28:18–20). He prayed that all who would believe through their word might be one (John 17:20–21). See “Did Jesus found a Church?”",
      "Eternal life: Jesus said that eternal life is knowing the one true God and Jesus Christ whom he sent (John 17:3), and that he came so that people might have life in abundance (John 10:10). In his picture of the last judgment, the King identifies himself with the hungry, the thirsty, the stranger, the naked, the sick, and the imprisoned: whatever was done for the least of his brothers and sisters was done for him (Matthew 25:31–46). This is the root of the works of mercy (see “What are the virtues?”).",
      "More than a moral teacher: Jesus' teaching is inseparable from who he is. He spoke with his own authority, forgave sins, and called people to follow him personally. St. John Paul II wrote that Jesus himself becomes a living, personal Law who invites people to follow him, and through the Spirit gives them the grace to share his own life and love (Veritatis Splendor 15). His teaching leads to his cross and resurrection, by which he saves us; see “Who is Jesus?” and “Why did Jesus die on the cross?”",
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
      ],
      scripture: [
        { passage: "Mark 1:14–15", url: bible("mark/1") },
        { passage: "Matthew 5–7", url: bible("matthew/5") },
        { passage: "Matthew 22:34–40", url: bible("matthew/22") },
        { passage: "Luke 10:25–37", url: bible("luke/10") },
        { passage: "Luke 15", url: bible("luke/15") },
        { passage: "Mark 10:17–45", url: bible("mark/10") },
        { passage: "Luke 9:23–24", url: bible("luke/9") },
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
        { passage: "Matthew 16:13–19", url: bible("matthew/16") },
        { passage: "Matthew 28:16–20", url: bible("matthew/28") },
        { passage: "John 13:34–35", url: bible("john/13") },
        { passage: "John 15:1–17", url: bible("john/15") },
        { passage: "John 17", url: bible("john/17") },
      ],
      documents: ["veritatis-splendor", "gaudete-et-exsultate", "lumen-gentium"],
    },
    resources: ["video-ciy-233-beatitudes", "video-barron-key-to-happiness", "video-barron-kingdom-of-god", "augustine-sermon-on-the-mount"],
    related: ["who-is-jesus", "divinity-of-jesus", "why-did-jesus-die", "did-jesus-found-a-church", "virtues", "our-father"],
  },
];
