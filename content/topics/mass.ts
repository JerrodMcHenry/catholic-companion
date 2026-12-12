// Learn › The Mass.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const mass: Topic[] = [
  {
    slug: "what-happens-at-mass",
    core: 1,
    title: "The Mass",
    question: "What happens during Mass?",
    alsoKnownAs: ["Parts of the Mass", "Structure of the Mass", "Order of Mass"],
    category: "mass",
    keywords: [
      "Mass",
      "church service",
      "Sunday service",
      "worship",
      "liturgy",
      "readings",
      "homily",
      "sermon",
      "parts of the Mass",
      "order of Mass",
      "what to expect",
      "first time at Mass",
    ],
    summary:
      "The Mass is the Church’s central act of worship. Catholics gather to hear God’s word and to celebrate the Eucharist, as Jesus commanded at the Last Supper. It has two main parts: the Liturgy of the Word, with readings from the Bible and a homily, and the Liturgy of the Eucharist, in which bread and wine are offered and become the Body and Blood of Christ, and the faithful receive Communion. Short opening and closing rites frame these two parts.",
    explanation: [
      "The basic shape of the Mass is very old. Around the year 155, St. Justin Martyr described Christians gathering on Sunday to hear the writings of the apostles and prophets, pray together, and share the Eucharist (First Apology 65–67), an outline the Church still follows today.",
      "The Introductory Rites gather the people: an entrance procession, the Sign of the Cross, a greeting, a moment to acknowledge our sins and ask for God’s mercy, the Gloria on most Sundays, and an opening prayer.",
      "In the Liturgy of the Word on Sundays, there is a first reading, usually from the Old Testament; a psalm; a second reading from the New Testament; and a reading from one of the Gospels. The priest or deacon then preaches a homily, and the people profess their faith in the Creed and pray for the needs of the Church and the world.",
      "In the Liturgy of the Eucharist, bread and wine are brought to the altar. In the Eucharistic Prayer, the heart of the Mass, the priest gives thanks to God and repeats the words of Jesus at the Last Supper. After the Lord’s Prayer and the sign of peace, Catholics who are prepared receive Communion. The Mass ends with a blessing and a sending forth into the world.",
      "Anyone is welcome to attend Mass. Holy Communion is received by Catholics who are prepared to receive it; visitors are welcome to remain in the pew in prayer.",
    ],
    guides: ["guide-mass-responses-grd"],
    teaching: {
      catechism: [
        { paragraphs: "1324", url: ccc("__P3X") },
        { paragraphs: "1345–1355", url: ccc("__P40") },
      ],
      scripture: [
        { passage: "Luke 24:13–35", url: bible("luke/24") },
        { passage: "Acts 2:42", url: bible("acts/2") },
        { passage: "1 Corinthians 11:23–26", url: bible("1corinthians/11") },
      ],
      documents: ["sacrosanctum-concilium", "girm"],
    },
    resources: ["video-cc-the-mass", "usccb-order-of-mass", "video-mass-explained-arlington", "wof-what-is-happening-at-mass", "video-mass-pitre", "ec-walk-through-the-mass"],
    related: ["first-time-at-mass", "mass-postures", "mass-responses", "mass-in-scripture", "real-presence", "how-to-receive-communion", "mass-as-sacrifice", "why-go-to-mass-on-sunday"],
  },
  {
    slug: "first-time-at-mass",
    title: "Your First Mass",
    question: "I'm going to Mass for the first time. What should I know?",
    alsoKnownAs: ["Visitor's guide to Mass"],
    category: "mass",
    keywords: ["first Mass", "first time at Mass", "visiting a Catholic church", "what to expect at Mass", "guest", "newcomer", "how long is Mass", "Sunday Mass"],
    summary:
      "Everyone is welcome at Mass. Arrive a few minutes early, sit wherever you like, and follow the people around you when they stand, sit, or kneel. You don't have to say or do anything you're not comfortable with. The one thing reserved for Catholics is Holy Communion: visitors stay in the pew and pray during Communion, which Catholics who are not receiving also do.",
    explanation: [
      "The Mass has two main parts: the Liturgy of the Word, with readings from the Bible and a homily, and the Liturgy of the Eucharist, the offering of bread and wine and Holy Communion. A short opening and a blessing at the end frame them. A missal or printed worship aid in the pew usually has the songs, the readings, and the people's responses.",
      "The congregation stands, sits, and kneels together as a sign of unity. If you can't kneel or stand, simply sit; the Church's instructions allow for health and other good reasons (GIRM 43).",
      "Join the singing and responses you know, make the Sign of the Cross if you wish, or simply listen and pray. Nothing more is expected of you than quiet respect.",
      "At Communion, Catholics who are prepared go forward. The U.S. bishops ask other Christians and those of other faiths not to receive, out of respect for what Communion means, and invite everyone to pray for unity. In some parishes, people who are not receiving come forward with arms crossed for a blessing; this is a local custom, so follow what others do.",
      "You are welcome before you decide anything: you do not need to be Catholic, or to have made up your mind, to attend Mass, and many people come for months while they ask questions. Nor do you need to learn every part of the Mass first; follow the people around you and the worship aid. Many Catholics bless themselves with holy water at the door and genuflect toward the tabernacle before entering a pew; these are signs of reverence, not requirements for visitors (see “What do bows, genuflections, and signs of the cross mean?”). If you want to learn more afterward, speak with a priest or the parish office, or see “What is OCIA?”",
    ],
    guides: ["guide-mass-responses-grd"],
    teaching: {
      catechism: [{ paragraphs: "1345–1355", url: ccc("__P40") }],
      scripture: [{ passage: "Luke 24:13–35", url: bible("luke/24") }],
      documents: ["usccb-communion-guidelines", "girm"],
    },
    resources: ["wof-what-is-happening-at-mass", "video-risen-christ-first-mass", "video-mass-explained-arlington"],
    related: ["what-happens-at-mass", "mass-postures", "non-catholics-at-mass", "mass-etiquette"],
  },
  {
    slug: "why-go-to-mass-on-sunday",
    core: 1,
    title: "Sunday Mass",
    question: "Why do Catholics go to Mass every Sunday?",
    alsoKnownAs: ["Sunday obligation", "Lord's Day"],
    category: "mass",
    keywords: ["Sunday obligation", "do I have to go to Mass", "Saturday evening Mass", "vigil Mass", "missing Mass", "holy days of obligation", "Sabbath", "Third Commandment", "Sunday rest"],
    summary:
      "Sunday is the day Jesus rose from the dead, so from the beginning Christians have gathered on that day to celebrate the Eucharist. The Church asks Catholics to take part in Mass every Sunday and on holy days of obligation, and a Mass on the evening before also counts. More than a rule, Sunday Mass is the weekly heart of Christian life: a meeting with the risen Lord and with his people.",
    explanation: [
      "Jesus rose “on the first day of the week,” and Christians call it the Lord's Day. It recalls the first day of creation and the “eighth day” of the new creation begun by the Resurrection. Already in the New Testament, Christians gathered on the first day of the week, Sunday, to break bread (Acts 20:7).",
      "The Church's law says that on Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass, and that a Mass celebrated anywhere in a Catholic rite, on the day itself or on the evening before, fulfills the obligation (canons 1247–1248).",
      "The obligation does not bind someone with a serious reason, such as illness or caring for infants, or someone dispensed by their pastor. The Catechism teaches that those who deliberately fail in this obligation commit a grave sin, because the Sunday Eucharist is “the foundation and confirmation of all Christian practice” (CCC 2181).",
      "Grave matter is not the same as mortal sin. Missing Mass without a serious reason is grave matter. It is a mortal sin only when it is also done with full knowledge and deliberate consent (CCC 1857–1859). Ignorance, fear, pressure, and other factors can lessen or even remove a person's culpability (CCC 1735, 1860), so a person's guilt is not always what the act alone would suggest. The Catechism adds that while we can judge that an act is gravely wrong, we must entrust the judgment of persons to God's justice and mercy (CCC 1861). Anyone unsure about their own situation can talk with a priest, especially in Confession.",
      "Sunday is also a day of rest: Catholics are asked to set aside work and activities that get in the way of worship, joy, works of mercy, and rest. Pope John Paul II's letter Dies Domini explores the meaning of Sunday in depth.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1166–1167", url: ccc("__P39") },
        { paragraphs: "1735", url: ccc("__P5N") },
        { paragraphs: "1857–1861", url: ccc("__P6C") },
        { paragraphs: "2174–2188", url: ccc("__P7O") },
      ],
      scripture: [
        { passage: "Acts 20:7", url: bible("acts/20") },
        { passage: "Revelation 1:10", url: bible("revelation/1") },
        { passage: "Luke 24:1–8", url: bible("luke/24") },
      ],
      documents: ["dies-domini", "canon-law-sunday"],
    },
    resources: ["wof-come-back-to-mass", "video-schmitz-sunday-obligation"],
    related: ["what-happens-at-mass", "resurrection", "mortal-and-venial-sin", "real-presence", "mass-as-sacrifice"],
  },
  {
    slug: "mass-in-scripture",
    core: 2,
    title: "The Mass in the Bible",
    question: "Where is the Mass in the Bible?",
    alsoKnownAs: ["Biblical roots of the Mass", "Breaking of the bread"],
    category: "mass",
    keywords: ["Mass in the Bible", "is the Mass biblical", "Last Supper", "Passover", "breaking of bread", "Emmaus", "Malachi 1:11", "Melchizedek", "Lamb of God", "Revelation", "heavenly liturgy"],
    summary:
      "Catholics see the Mass throughout Scripture. Jesus instituted the Eucharist at the Last Supper, during the Passover, and commanded his apostles to do the same in his memory. The first Christians gathered for “the breaking of the bread,” St. Paul handed on the account of the Lord's Supper, and the Book of Revelation shows heaven worshiping the Lamb. The Mass is also biblical in its words: its readings, psalms, and many of its prayers come from Scripture.",
    explanation: [
      "Old Testament roots: the bread and wine brought out by the priest-king Melchizedek (Genesis 14:18); the Passover lamb and meal, which Israel was to keep forever as a memorial of its deliverance (Exodus 12:14); and the manna in the desert. The Catechism reads these as signs that prepare for the Eucharist.",
      "The Last Supper: at the Passover meal, Jesus took bread and the cup, called them his Body and his Blood of the covenant, and told the apostles to do this in his memory (Matthew 26:26–28; Mark 14:22–24; Luke 22:19–20; 1 Corinthians 11:23–26). By celebrating the Last Supper during the Passover, the Catechism teaches, Jesus gave the Jewish Passover its definitive meaning.",
      "The shape of the Mass: on the road to Emmaus, the risen Jesus first explained the Scriptures and then was recognized in the breaking of the bread (Luke 24:13–35): Word, then Eucharist, the same two parts as the Mass today. The first Christians devoted themselves to the apostles' teaching and to the breaking of the bread (Acts 2:42).",
      "Heaven's worship: the Book of Revelation shows the angels and saints worshiping “the Lamb” who was slain (Revelation 5). The Church teaches that in the liturgy on earth we share in a foretaste of that heavenly liturgy.",
      "Many Protestant Christians read these passages differently, especially about sacrifice and Christ's presence in the Eucharist. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1090", url: ccc("__P2W") },
        { paragraphs: "1333–1344", url: ccc("__P3Z") },
      ],
      scripture: [
        { passage: "Genesis 14:18–20", url: bible("genesis/14") },
        { passage: "Exodus 12:1–14", url: bible("exodus/12") },
        { passage: "Luke 22:14–20", url: bible("luke/22") },
        { passage: "1 Corinthians 11:23–26", url: bible("1corinthians/11") },
        { passage: "Luke 24:13–35", url: bible("luke/24") },
        { passage: "Acts 2:42", url: bible("acts/2") },
        { passage: "Revelation 5:6–14", url: bible("revelation/5") },
      ],
      documents: ["sacrosanctum-concilium"],
    },
    resources: ["video-mass-pitre", "stpaul-fourth-cup", "ewtn-eucharist-in-scripture", "book-lambs-supper", "video-hahn-mass-in-scripture", "video-bith-mass-from-scripture"],
    related: ["mass-as-sacrifice", "real-presence", "what-happens-at-mass", "why-did-jesus-die"],
    debate: {
      catholicPosition: {
        summary:
          "The Mass is rooted in Scripture. Jesus instituted the Eucharist at the Last Supper and commanded, “Do this in memory of me”; the apostolic Church devoted itself to the breaking of the bread; and in the liturgy on earth the Church shares in a foretaste of the heavenly worship that Revelation describes (CCC 1090).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants agree that Christ instituted the Lord's Supper and that the Church must celebrate it as he commanded. Many hold that the New Testament describes a meal of remembrance and communion rather than the Mass as Catholics understand it. The Westminster Confession, for example, teaches that in the Supper Christ is not offered up to his Father; there is “only a commemoration” of his one offering on the cross (29.2).",
          variations:
            "Practice and belief differ. The Augsburg Confession says Lutheran churches were falsely accused of abolishing the Mass, “for the Mass is retained among us, and celebrated with the highest reverence” (Article XXIV), while rejecting its sacrificial understanding. Baptists describe the Lord's Supper as “a symbolic act of obedience” in which the church memorializes Christ's death (Baptist Faith and Message, VII).",
          arguments: [
            {
              claim: "The New Testament never calls the Lord's Supper a sacrifice or its table an altar.",
              response:
                "Catholics point to Paul, who compares the Lord's table with Israel's sacrifices and pagan altars, warning that one cannot share both the table of the Lord and the table of demons (1 Corinthians 10:21), and to Hebrews, which says Christians have an altar from which those who serve the old tabernacle have no right to eat (Hebrews 13:10). Malachi foretold a pure offering among the nations (Malachi 1:11), a verse the Didache applies to the Sunday Eucharist. See “Is the Mass a sacrifice?”",
              authority: "apologetic-argument",
            },
            {
              claim: "The Book of Revelation describes heaven, not Christian worship on earth.",
              response:
                "Catholics agree that Revelation shows the worship of heaven. The Church teaches that “in the earthly liturgy we share in a foretaste of that heavenly liturgy” (CCC 1090), so the Mass joins the worship Revelation describes rather than copying it.",
              authority: "doctrine",
            },
            {
              claim: "The Mass is a later development; the first Christians simply shared a meal.",
              response:
                "The earliest descriptions outside the New Testament already show the shape of the Mass. Around 155, Justin Martyr describes Christians gathering on Sunday to hear the writings of the apostles and prophets, followed by instruction, prayers, and the offering and thanksgiving over bread and wine (First Apology 67). The Didache speaks of the Sunday breaking of bread as a “sacrifice” (Didache 14).",
              authority: "apologetic-argument",
            },
          ],
          sources: ["westminster-confession", "augsburg-confession", "baptist-faith-message"],
        },
      ],
      fathers: [
        {
          name: "The Didache",
          work: "Chapter 14 (late first or early second century)",
          note: "Christians gather every Lord's day to break bread and give thanks, confessing their sins “that your sacrifice may be pure.”",
          url: "https://www.newadvent.org/fathers/0714.htm",
        },
        {
          name: "St. Justin Martyr",
          work: "First Apology, Chapter 67 (c. 155)",
          note: "Describes Sunday worship: readings from the apostles and prophets, instruction, prayers, and the Eucharist.",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
      ],
    },
  },
  {
    slug: "mass-etiquette",
    title: "Mass Etiquette",
    question: "What should I wear and how should I act at Mass?",
    alsoKnownAs: ["Church etiquette"],
    category: "mass",
    keywords: ["what to wear to Mass", "church dress code", "Mass etiquette", "phones in church", "children at Mass", "arriving late", "leaving early", "silence in church", "reverence"],
    summary:
      "There is no official dress code: wear something clean, modest, and respectful, as you would for an important occasion. Arrive a few minutes early, silence your phone, and keep conversation quiet, since others may be praying. Catholics also keep a short fast before Communion. The Church asks that our gestures and clothing show respect and joy, because we come to meet Christ.",
    explanation: [
      "The Catechism says simply that our “bodily demeanor (gestures, clothing)” should convey “the respect, solemnity, and joy” of meeting Christ in Communion. Customs differ by place and culture, and no one should stay away from Mass for lack of special clothes.",
      "The Church encourages silence in the church even before Mass begins, so that everyone can prepare (GIRM 45).",
      "Catholics who will receive Communion fast for at least one hour beforehand from food and drink, except water and medicine. The elderly, the sick, and those who care for them are exempt (canon 919).",
      "Children are welcome. Many parents sit where they can step out briefly if a child needs a break. If you arrive late or must leave early, do so quietly. These are customs and courtesies, not Church law.",
    ],
    resources: ["video-bith-before-mass"],
    teaching: {
      catechism: [{ paragraphs: "1385–1390", url: ccc("__P42") }],
      documents: ["girm", "canon-law-eucharist"],
    },
    related: ["mass-arriving", "mass-quiet-prayer", "first-time-at-mass", "mass-postures"],
  },
  {
    slug: "mass-postures",
    title: "Standing, Sitting, and Kneeling",
    question: "When do I stand, sit, and kneel at Mass?",
    alsoKnownAs: ["Postures at Mass"],
    category: "mass",
    keywords: ["stand sit kneel", "when to kneel", "postures", "kneeling at Mass", "why do Catholics kneel", "kneeler", "standing for the Gospel"],
    summary:
      "In the United States, Catholics generally stand to pray and to hear the Gospel, sit to listen to the other readings and the homily, and kneel during the Eucharistic Prayer. Everyone takes the same posture as a sign that the assembly prays as one body. If you can't kneel or stand, simply sit, and when in doubt, follow the people around you.",
    explanation: [
      "Stand from the entrance procession until the end of the opening prayer. Sit for the first reading, the psalm, and the second reading. Stand for the Alleluia and the Gospel, then sit for the homily.",
      "Stand for the Creed and the Prayer of the Faithful. Sit while the gifts are prepared. Stand again from the priest's invitation to pray before the prayer over the offerings through the Holy, Holy, Holy.",
      "Kneel after the Holy, Holy, Holy until after the Amen that ends the Eucharistic Prayer. Those who cannot kneel make a profound bow when the priest genuflects after the consecration.",
      "Stand for the Lord's Prayer and the sign of peace. In the United States, the faithful kneel after the Lamb of God unless the diocesan bishop decides otherwise. After Communion, kneel or sit for the time of silence, then stand for the prayer after Communion and the end of Mass.",
      "These postures come from the General Instruction of the Roman Missal with its U.S. adaptations (GIRM 43). The same instruction explains that a common posture is “a sign of the unity” of the members of the Christian community gathered for the liturgy (GIRM 42).",
    ],
    guides: ["guide-usccb-postures"],
    teaching: {
      documents: ["girm", "usccb-praying-body-mind-voice"],
    },
    resources: ["aleteia-stand-sit-kneel", "ewtn-postures", "video-houma-stand-sit-kneel", "video-catholictv-sit-stand-kneel"],
    related: ["mass-gestures", "first-time-at-mass", "what-happens-at-mass"],
  },
  {
    slug: "mass-gestures",
    title: "Gestures at Mass",
    question: "What do bows, genuflections, and signs of the cross mean?",
    alsoKnownAs: ["Profound bow", "Gestures of reverence"],
    category: "mass",
    keywords: ["genuflect", "genuflection", "bow", "bowing", "sign of the cross", "holy water", "kneeling on one knee", "gestures at Mass"],
    summary:
      "Catholics pray with their bodies as well as their words. A genuflection, bending the right knee to the floor, is a sign of adoration reserved for Christ in the Blessed Sacrament. A bow shows reverence and honor. The Sign of the Cross professes faith in the Trinity and in Christ's saving death. Some gestures are asked of everyone by the Church's liturgical instructions; others are long-standing customs.",
    explanation: [
      "Genuflection: the Church's instructions call it a sign of adoration, reserved for the Blessed Sacrament (and for the Cross on Good Friday). The priest genuflects after showing the Host and the chalice at the consecration and before Communion, and everyone who passes before the Blessed Sacrament genuflects unless moving in procession (GIRM 274). That is why Catholics genuflect toward the tabernacle before entering their pew; people who cannot kneel bow instead.",
      "Bows: a bow signifies reverence and honor (GIRM 275). Everyone makes a profound bow during the Creed at the words about the Son of God becoming man; on Christmas and the Annunciation, everyone genuflects instead (GIRM 137). In the United States, communicants bow their heads before receiving Communion (GIRM 160).",
      "The Sign of the Cross begins and ends the Mass, as it begins the Christian's day and prayers. As the Gospel is announced, the deacon or priest traces a small cross on the book and on his forehead, lips, and breast, and everyone else does the same (GIRM 134).",
      "Striking the breast: during the I confess, the Missal directs everyone to strike their breast at the words admitting fault. Some people also strike their breast before Communion at “Lord, I am not worthy”; the Missal does not call for it there, so it is a personal custom.",
      "Holy water at the door recalls Baptism; blessing yourself with it is a devotional custom rather than part of the Mass.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1378", url: ccc("__P41") },
        { paragraphs: "2157", url: ccc("__P7K") },
      ],
      documents: ["girm", "usccb-praying-body-mind-voice"],
    },
    resources: ["ncr-catholic-calisthenics", "catholicculture-gestures-of-worship", "video-sentinel-genuflect-bow"],
    related: ["mass-postures", "mass-genuflection", "mass-penitential-act", "mass-gospel"],
  },
  {
    slug: "mass-responses",
    title: "The People's Responses",
    question: "What does the congregation say at Mass?",
    alsoKnownAs: ["People's parts", "Responses", "Acclamations"],
    category: "mass",
    keywords: ["responses at Mass", "what do I say at Mass", "and with your spirit", "Amen", "Alleluia", "Lord have mercy", "Holy Holy Holy", "Lamb of God", "missalette", "worship aid", "acclamations"],
    summary:
      "The Mass is a dialogue: the priest prays and the people answer, sing, and pray together. The congregation's parts include short replies to greetings, the Amen, the Lord, have mercy, the Gloria, the Creed, the Holy, Holy, Holy, the Lord's Prayer, and the Lamb of God. The exact words are in the missal or worship aid in the pew, and you don't need to know them to take part.",
    explanation: [
      "Short dialogues: when the priest greets the people, they return the greeting; after the readings, they give thanks to God and praise Christ; and before the Eucharistic Prayer, a three-part exchange invites everyone to lift up their hearts and give thanks.",
      "Amen: in Hebrew, amen comes from the same root as “believe.” It is the people's “yes” after the prayers, after the Eucharistic Prayer (the Great Amen), and when receiving Communion.",
      "Prayers said or sung by all: the prayer of confession on many Sundays, the Lord, have mercy (Kyrie), the Gloria, the Creed, the Holy, Holy, Holy (Sanctus), an acclamation after the consecration, the Lord's Prayer, and the Lamb of God.",
      "Why it matters: the Second Vatican Council asked that all the faithful be led to take part in the liturgy fully, consciously, and actively (Sacrosanctum Concilium 14).",
      "Where to find the words: the official English texts come from the Roman Missal, Third Edition. Parishes print them in missals and worship aids, and the bishops of England and Wales publish a free leaflet of the people's texts in the same translation (linked below). Catholic Companion quotes short responses on each part's page and links to the official texts for longer prayers such as the Gloria and the Creed, because the translation is copyrighted.",
    ],
    guides: ["guide-mass-responses-grd", "guide-ordinario-misa-fwsb"],
    teaching: {
      catechism: [{ paragraphs: "1062–1064", url: ccc("__P2S") }],
      documents: ["sacrosanctum-concilium", "usccb-parts-of-the-mass", "girm"],
    },
    resources: ["liturgy-office-order-of-mass", "usccb-order-of-mass", "video-setonhall-with-your-spirit"],
    related: ["what-happens-at-mass", "mass-greeting", "mass-creed", "mass-postures"],
  },
  {
    slug: "non-catholics-at-mass",
    title: "Non-Catholics at Mass",
    question: "Can non-Catholics attend Mass?",
    alsoKnownAs: ["Visitors at Mass", "Can I go to Mass if I'm not Catholic?"],
    category: "mass",
    keywords: ["OCIA at Mass", "catechumen", "candidate", "can non-Catholics go to Mass", "Protestant at Catholic Mass", "not Catholic", "visitor", "arms crossed blessing", "wedding Mass", "funeral Mass"],
    summary:
      "Yes: everyone is welcome to attend Mass, to pray, sing, and listen, whatever their faith. What non-Catholics are asked not to do is receive Holy Communion, because for Catholics receiving Communion is a sign of full unity in faith with the Church. The U.S. bishops welcome other Christians as brothers and sisters and ask everyone who does not receive to pray for unity.",
    explanation: [
      "The U.S. bishops' guidelines explain that because the Eucharist is a sign of the oneness of faith, life, and worship, members of churches not yet fully united with the Catholic Church are ordinarily not admitted to Communion. The rules for Orthodox and other Christians, and the reasons behind them, are explained in “Who can receive Communion?” The Church prays urgently for the day when all Christians can share one table.",
      "People preparing to become Catholic through OCIA wait to receive Communion until they are received into the Church, usually at the Easter Vigil, when Christian initiation reaches its culmination in the Eucharist. Catechumens (those preparing for Baptism) are often dismissed with a catechist after the homily to reflect on the readings, a practice the U.S. bishops call praiseworthy (National Statutes for the Christian Initiation of Adults, Norm 10).",
      "Not receiving is normal: Catholics who are not prepared also stay in the pew. In some parishes people who are not receiving come forward with arms crossed for a blessing; this is a local custom rather than part of the liturgy, so follow the practice of the parish. The same norms apply at weddings and funerals.",
    ],
    resources: ["video-risen-christ-first-mass", "video-schmitz-non-catholics-communion"],
    teaching: {
      catechism: [
        { paragraphs: "1233", url: ccc("__P3J") },
        { paragraphs: "1398–1401", url: ccc("__P42") },
      ],
      scripture: [{ passage: "1 Corinthians 10:16–17", url: bible("1corinthians/10") }],
      documents: ["usccb-communion-guidelines", "canon-law-sacraments", "unitatis-redintegratio", "usccb-nscia"],
    },
    related: ["first-time-at-mass", "who-can-receive-communion", "how-to-receive-communion", "how-to-become-catholic", "are-catholics-christians"],
  },
  {
    slug: "how-to-receive-communion",
    title: "Receiving Communion",
    question: "How do I receive Communion?",
    alsoKnownAs: ["Holy Communion", "Communion in the hand", "Communion on the tongue", "Communion under both kinds"],
    category: "mass",
    keywords: ["how to receive communion", "communion in the hand", "communion on the tongue", "the Body of Christ Amen", "chalice", "Precious Blood", "bow before communion", "first communion", "Eucharistic fast", "worthy reception"],
    summary:
      "Catholics who are prepared walk forward in procession and bow their heads before the Sacrament. The minister shows the Host and says “The Body of Christ,” and the communicant answers “Amen.” You may receive the Host on the tongue or in the hand, and where the chalice is offered, you may also receive the Precious Blood. The Church asks that those receiving have fasted for an hour and not be conscious of grave sin.",
    explanation: [
      "The fast: abstain from food and drink, except water and medicine, for at least one hour before Communion. The elderly, the sick, and those who care for them may receive even if they have eaten within the hour (canon 919).",
      "Grave sin: anyone conscious of grave sin is not to receive without first going to Confession (canon 916; CCC 1385). Canon 916 allows one exception, and all of its conditions must be met: there is a grave reason to receive, there is no opportunity to go to Confession beforehand, and the person makes an act of perfect contrition, which includes the resolution to confess as soon as possible. Venial sins do not keep anyone from Communion; the Eucharist itself wipes them away (CCC 1394).",
      "Who may receive, and why the Church sets these conditions, is explained in “Who can receive Communion?”",
      "How often: once a day, and a second time on the same day only at another Mass in which you take part (canon 917). Someone in danger of death is urged to receive again as Viaticum even if they already received that day (canon 921).",
      "In the line: in the United States, Communion is normally received standing, and those who kneel are not to be refused. Bow your head before receiving (GIRM 160). The minister says “The Body of Christ”; you answer “Amen” and receive on the tongue or, if you choose, in the hand, and you consume the Host right away (GIRM 161).",
      "To receive in the hand, many parishes teach placing one open hand on the other to make a “throne” for the Host, then taking it with your lower hand. To receive on the tongue, open your mouth and extend your tongue. Watch the videos below if you'd like to see both.",
      "The chalice: where it is offered, the minister says “The Blood of Christ” and you answer “Amen” (GIRM 286). Christ is wholly present under either form, so receiving the Host alone is a complete Communion (CCC 1390).",
      "Afterward, return to your place for a time of prayer and thanksgiving.",
    ],
    teaching: {
      catechism: [{ paragraphs: "1384–1390, 1394", url: ccc("__P42") }],
      scripture: [{ passage: "1 Corinthians 11:27–29", url: bible("1corinthians/11") }],
      documents: ["usccb-happy-are-those", "canon-law-eucharist", "girm"],
    },
    resources: ["video-springfield-receiving-communion", "video-veym-receive-communion"],
    related: ["who-can-receive-communion", "real-presence", "mass-gestures", "first-time-at-mass"],
  },
  // F3D Checkpoint 4 (2026-12-01): the church building, for the OCIA subject "Church tour and sacred spaces".
  // Sources checked on 2026-12-01: CCC 1159–1162, 1179–1186, 2132 (vatican.va); GIRM 274–275, 288–318 (USCCB);
  // canons 858, 938, 940, 964, 1188 (vatican.va). Awaiting liturgical review (docs/review-packages.md, 4.x).
  {
    slug: "inside-a-catholic-church",
    title: "Inside a Catholic Church",
    question: "What's inside a Catholic church, and what does it mean?",
    alsoKnownAs: ["Sacred spaces", "Church building", "Church tour"],
    category: "mass",
    keywords: ["church building", "inside a Catholic church", "church tour", "sacred space", "sanctuary", "nave", "altar", "ambo", "lectern", "tabernacle", "sanctuary lamp", "red candle", "crucifix", "baptismal font", "holy water font", "confessional", "statues", "images", "genuflect", "bow", "what is the red light in church"],
    summary:
      "A Catholic church is built for the Mass. At its heart is the sanctuary, with the altar, where the sacrifice of Christ is made present, and the ambo, where God's word is proclaimed. The tabernacle, with a lamp burning beside it, holds the Eucharist; the font recalls Baptism; the confessional is a place of forgiveness. Images of Christ, Mary and the saints remind us that we worship with the whole Church.",
    explanation: [
      "Why churches matter: a church is more than a meeting place. It signifies the Church living in that place, “the dwelling of God with men” (CCC 1180). Crossing its threshold is a sign of passing from a world wounded by sin to the new life to which God calls everyone (CCC 1186).",
      "The nave and the sanctuary: the nave is where the people gather, arranged so they can follow and take part in the celebration (General Instruction of the Roman Missal 311). The sanctuary, usually raised or set apart, is where the altar stands, the word of God is proclaimed, and the priest, deacon and other ministers serve (General Instruction 295).",
      "The altar: the center of the church. On it the sacrifice of the Cross is made present under sacramental signs, and it is also the table of the Lord to which God's people are invited (CCC 1182; General Instruction 296). A fixed altar is desired as a sign of Christ, the living stone (General Instruction 298; 1 Peter 2:4). The ministers make a deep bow to the altar (General Instruction 275).",
      "The crucifix: a cross with the figure of Christ crucified stands on or near the altar, clearly visible, to call to mind the Lord's saving Passion (General Instruction 308).",
      "The ambo and the chair: the ambo is the place from which the readings are proclaimed, a sign of the dignity of God's word (CCC 1184; General Instruction 309). The priest's chair expresses his task of presiding and leading prayer (General Instruction 310).",
      "The tabernacle and its lamp: the Eucharist is reserved in one fixed, locked tabernacle, in a prominent, worthy place suitable for prayer (canon 938; General Instruction 314). It may be in the sanctuary or in a chapel, as the diocesan bishop judges (General Instruction 315). A lamp burns continually beside it to show and honor Christ's presence (canon 940; General Instruction 316), and its placement should foster adoration of the Lord in the Blessed Sacrament (CCC 1183).",
      "The font and holy water: every parish church has a baptismal font (canon 858), and a church has holy water so that those who enter recall their baptismal promises (CCC 1185). Catholics dip their fingers in it and make the Sign of the Cross.",
      "The confessional: because the baptized still need forgiveness, a church needs a place to receive penitents (CCC 1185). Church law asks that confessionals with a fixed grate always be available in an open place, so anyone who wishes can confess without being seen; the bishops set further norms (canon 964). Many churches also offer a room where you may confess face to face if you prefer.",
      "Images and statues: images of the Lord, Mary and the saints are displayed for veneration and should lead the faithful to the mysteries celebrated there, in moderate number and good order so as not to distract from the celebration (General Instruction 318; canon 1188). The honor given to an image passes to the person it portrays; Catholics do not worship images (CCC 2132).",
      "Reverence: a genuflection, bending the right knee to the ground, signifies adoration and is made toward the Blessed Sacrament; a bow shows honor, as to the altar (General Instruction 274–275). Quiet before and after Mass helps everyone pray. If you cannot genuflect, a reverent bow is common; ask your parish.",
      "What is required and what varies: Church law requires some things, such as one tabernacle with a lamp before it, a font in every parish church, and confessionals with a grate. Architectural styles, where the tabernacle stands, and many furnishings vary with tradition and the bishop's judgment.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1179–1186", url: ccc("__P3A") },
        { paragraphs: "1159–1162", url: ccc("__P38") },
        { paragraphs: "2132", url: ccc("__P7F") },
      ],
      scripture: [{ passage: "1 Peter 2:4–5", url: bible("1peter/2") }, { passage: "Revelation 21:1–4", url: bible("revelation/21") }],
      documents: ["girm", "canon-law-eucharist"],
    },
    resources: ["video-veym-entering-church", "video-marian-holy-water", "video-schmitz-genuflect"],
    related: ["mass-holy-water", "mass-genuflection", "mass-reverence-to-the-altar", "eucharistic-adoration", "statues-and-images", "sacramentals", "what-happens-at-mass"],
  },
  // F3D Checkpoint 4: how the Mass changes with the seasons, for the OCIA subject "Seasonal changes in the liturgy"
  // (our reading of the parish curriculum; not confirmed by the parish). Sources checked on 2026-12-01: CCC 1163–1173;
  // GIRM 53, 62–64, 305, 313, 346 (USCCB). Awaiting liturgical review.
  {
    slug: "how-the-mass-changes-through-the-year",
    title: "The Mass Through the Year",
    question: "How does the Mass change through the year?",
    alsoKnownAs: ["Liturgical colors", "Seasonal changes in the liturgy"],
    category: "mass",
    keywords: ["liturgical colors", "vestment colors", "why is the priest wearing purple", "violet", "rose vestments", "Gaudete", "Laetare", "green vestments", "white vestments", "red vestments", "Gloria in Lent", "no Alleluia in Lent", "Advent Mass", "Lent Mass", "Easter Sequence", "seasons of the Mass", "changes in the liturgy"],
    summary:
      "The Mass is the same sacrifice every day, but its prayers, readings, colors and music change with the seasons of the Church's year, so that over a year the Church celebrates the whole mystery of Christ. Violet marks Advent and Lent, white Christmas and Easter, red Pentecost and the Passion, and green Ordinary Time. The Gloria is left out in Advent and Lent, and the Alleluia in Lent.",
    explanation: [
      "Why the Mass changes: in the liturgical year the Church unfolds the one mystery of Christ, from his coming to his Resurrection and return, with the Easter Triduum at its heart (CCC 1168, 1171). The changes help us enter into each part of that mystery.",
      "Colors: violet in Advent and Lent; white in Christmas Time and Easter Time and on feasts of the Lord, of Mary, of the angels and of saints who were not martyrs; red on Palm Sunday, Good Friday, Pentecost and the feasts of apostles and martyrs; green in Ordinary Time. Where it is the custom, rose may be worn on the Third Sunday of Advent and the Fourth Sunday of Lent; in the United States, white or black may also be used at funerals, and gold or silver on more solemn days (General Instruction of the Roman Missal 346).",
      "The Gloria: sung or said on Sundays outside Advent and Lent, and on solemnities and feasts (General Instruction 53). Its silence in Advent and Lent, and its return at Christmas and Easter, mark the seasons.",
      "The Alleluia: sung before the Gospel in every season except Lent, when another acclamation takes its place (General Instruction 62). On Easter Sunday and Pentecost a hymn called the Sequence is sung before it (General Instruction 64).",
      "Advent: violet, no Gloria, and flowers and instruments used with moderation, so as not to anticipate the full joy of Christmas (General Instruction 305, 313).",
      "Christmas Time: white, and the Gloria returns as the Church celebrates the birth of Christ and his manifestation to the world.",
      "Lent: violet, no Gloria or Alleluia, and no flowers on the altar; instruments are played only to support singing. The Fourth Sunday of Lent, solemnities and feasts are exceptions (General Instruction 305, 313). Fasting and abstinence also belong to this season.",
      "The Paschal Triduum: the evening Mass of the Lord's Supper on Holy Thursday, the Celebration of the Lord's Passion on Good Friday, when no Mass is celebrated, and the Easter Vigil form one celebration; see the Holy Week page.",
      "Easter Time and Ordinary Time: Easter Time, in white and full of Alleluias, lasts until Pentecost, in red. In Ordinary Time, in green, the Sunday readings follow the life and teaching of Christ through one Gospel each year, in a three-year cycle.",
      "Rules and customs: the colors and the rules for the Gloria and Alleluia come from the General Instruction. Customs such as the Advent wreath, the music chosen and how a church is decorated vary from parish to parish.",
    ],
    teaching: {
      catechism: [{ paragraphs: "1163–1173", url: ccc("__P39") }],
      scripture: [{ passage: "Luke 4:18–19", url: bible("luke/4") }],
      documents: ["girm", "paschale-solemnitatis"],
    },
    resources: ["video-cc-liturgical-year", "video-marian-liturgical-calendar"],
    related: ["liturgical-year", "advent", "christmas", "lent", "holy-week", "easter-vigil", "pentecost", "fasting-and-abstinence", "what-happens-at-mass"],
  },
];
