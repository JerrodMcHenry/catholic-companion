// Learn › Church History: the early Church, the councils, divisions, and the Fathers.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const historyTopics: Topic[] = [
  {
    slug: "church-history-overview",
    title: "Church History: An Overview",
    question: "What are the big chapters of Church history?",
    alsoKnownAs: ["History of the Church", "Church history timeline"],
    category: "history",
    keywords: ["Church history", "history of Christianity", "Catholic history", "timeline", "early Church", "ecumenical councils", "Middle Ages", "Great Schism", "Reformation", "Council of Trent", "Vatican II"],
    summary:
      "Church history can be read in broad chapters: the apostolic Church and the age of persecution; the age of the great councils after Christianity became legal in the fourth century; the medieval Church, including the separation of East and West; the Reformation and the Catholic reform of the sixteenth century; and the modern era, marked by worldwide mission and the Second Vatican Council. Catholics believe the Church is both divine and human, so its history includes saints and sinners alike.",
    explanation: [
      "The apostolic Church and persecution (first to early fourth centuries): Christian communities spread around the Mediterranean, led by bishops, presbyters, and deacons, and sometimes suffered persecution. See “What was the early Church like?”",
      "The councils (fourth to eighth centuries): after Christianity was legalized, councils such as Nicaea (325) and Constantinople (381) defined the Church's faith in the Trinity and in Christ. The Catholic and Orthodox Churches both recognize seven ecumenical councils from this period (Britannica). See “What happened at the Council of Nicaea?”",
      "The medieval Church (about 500 to 1500): monasteries, universities, and missions shaped Europe, while East and West grew apart; the excommunications of 1054 became a watershed, and the separation deepened after 1204. See “Why did Catholics and Orthodox split?”",
      "Reformation and reform (sixteenth century): Martin Luther's protest in 1517 began movements that formed the Protestant traditions, and the Council of Trent (1545–1563) answered with doctrinal definitions and reform. See “What was the Protestant Reformation?”",
      "The modern era: worldwide mission, the First Vatican Council (1869–1870), and the Second Vatican Council (1962–1965), which committed the Church to ecumenism and dialogue.",
      "Holy and in need of purification: the Church acknowledges that serious divisions arose “for which, often enough, men of both sides were to blame” (CCC 817). Catholics read this history in faith, believing that Christ remains with his Church, while historians study the same events with their own methods; the two kinds of judgment should not be confused.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "77–78", url: ccc("__PK") },
        { paragraphs: "817–819, 838", url: ccc("__P29") },
        { paragraphs: "884", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "Matthew 16:18", url: bible("matthew/16") },
        { passage: "Matthew 28:18–20", url: bible("matthew/28") },
        { passage: "Acts 2:42–47", url: bible("acts/2") },
      ],
      documents: ["lumen-gentium", "unitatis-redintegratio"],
    },
    resources: ["britannica-reformation", "video-cc-history-5-moments", "video-bith-church-history", "video-cc-vatican-ii"],
    related: ["early-church", "council-of-nicaea", "great-schism", "protestant-reformation"],
  },
  {
    slug: "early-church",
    title: "The Early Church",
    question: "What was the early Church like?",
    alsoKnownAs: ["Apostolic age", "Early Christianity"],
    category: "history",
    keywords: ["early Church", "early Christians", "apostolic age", "first Christians", "Clement of Rome", "Ignatius of Antioch", "Justin Martyr", "persecution", "bishops", "apostolic succession", "Great Apostasy", "Constantine founded the Church", "pagan origins", "paganism in Catholicism"],
    summary:
      "The first Christians gathered on Sunday to hear the Scriptures and celebrate the Eucharist, were led by bishops with presbyters (priests) and deacons, and handed on the apostles' teaching while the New Testament was being written and collected. They spread quickly across the Roman Empire despite periods of persecution. Catholics see deep continuity between this Church and the Catholic Church today; others read the same evidence differently.",
    explanation: [
      "What the sources show: writings from the late first and second centuries describe Christian worship and leadership in some detail. Historians debate how quickly and uniformly church structures developed in different cities.",
      "Worship: around 155, St. Justin Martyr wrote that “on the day called Sunday” Christians gathered, read “the memoirs of the apostles or the writings of the prophets,” heard the president's exhortation, prayed, and offered bread and wine with “prayers and thanksgivings” (First Apology 67; CCC 1345).",
      "Leaders: about the year 96, Clement of Rome wrote that the apostles appointed “bishops and deacons” and gave instructions that “when these should fall asleep, other approved men should succeed them in their ministry” (1 Clement 42, 44). Around 110, Ignatius of Antioch urged the faithful to “follow the bishop” and wrote, “wherever Jesus Christ is, there is the Catholic Church” (Smyrnaeans 8).",
      "Apostolic succession: around 180, St. Irenaeus argued that Christians could “reckon up those who were by the apostles instituted bishops in the Churches” and listed the bishops of Rome from the apostles to his own day (Against Heresies 3.3). The Church teaches that the apostles “left bishops as their successors” (CCC 77).",
      "Scripture and Tradition: the first generation of Christians “did not yet have a written New Testament” (CCC 83); the Church later discerned the canon of Scripture by the apostolic Tradition (CCC 120). Early Christians already worshiped Jesus as God: Ignatius calls him “Jesus Christ, our God” (Ephesians, greeting).",
      "Persecution and growth: Christians faced intermittent persecution, from Nero's in Rome (Tacitus, Annals 15.44) to the empire-wide persecutions of the third and early fourth centuries; the Church treasures the acts of the martyrs as “archives of truth written in letters of blood” (CCC 2474).",
      "Continuity and interpretation: that bishops, Sunday Eucharist, and appeals to apostolic succession appear early is historical evidence; that this makes the Catholic Church the same Church as the apostles' is a theological conclusion that other Christians dispute. Latter-day Saints and Jehovah's Witnesses hold that the early Church fell into apostasy; their views are set out below.",
      "Did Constantine found the Catholic Church, or did it borrow from paganism? Christian communities with bishops, Sunday Eucharist, and the name “Catholic Church” are documented two centuries before Constantine (Ignatius, Smyrnaeans 8, about 110; Justin, First Apology 67, about 155), and Christians had already suffered persecution under Nero (Tacitus, Annals 15.44). In 313 Constantine and Licinius granted “the Christians and all others” liberty “to follow that mode of religion which to each of them appeared best” (the Edict of Milan, as recorded by Lactantius, On the Deaths of the Persecutors 48): they legalized Christianity rather than founding it. The Church has taken up elements of human culture into its worship; the liturgy “presupposes, integrates and sanctifies elements from creation and human culture” (CCC 1149). Using a culture's forms is different from adopting its beliefs, and historians debate the origins of particular customs.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "77–78", url: ccc("__PK") },
        { paragraphs: "83", url: ccc("__PL") },
        { paragraphs: "120", url: ccc("__PR") },
        { paragraphs: "861–862", url: ccc("__P29") },
        { paragraphs: "1149", url: ccc("__P38") },
        { paragraphs: "1345", url: ccc("__P40") },
        { paragraphs: "2474", url: ccc("__P8J") },
      ],
      scripture: [
        { passage: "Acts 2:42–47", url: bible("acts/2") },
        { passage: "Acts 20:28–30", url: bible("acts/20") },
        { passage: "1 Timothy 3:1–13", url: bible("1timothy/3") },
        { passage: "Titus 1:5–9", url: bible("titus/1") },
      ],
      documents: ["dei-verbum"],
    },
    resources: ["clement-1-corinthians", "ignatius-smyrnaeans", "justin-first-apology", "irenaeus-against-heresies-3-3", "tacitus-annals-15", "lactantius-deaths-of-persecutors", "ca-is-catholicism-pagan", "video-horn-heschmeyer-bishop-of-rome", "ca-akin-constantine", "vid-the-earliest-moments-of-the-church"],
    related: ["who-are-the-church-fathers", "apostolic-succession", "did-jesus-found-a-church", "what-is-sacred-tradition", "stephen-first-martyr", "polycarp-of-smyrna", "perpetua-and-felicity"],
    debate: {
      catholicPosition: {
        summary:
          "The Catholic Church teaches that Christ founded his Church on the apostles and promised to remain with it, so that it has never been lost; the bishops, as successors of the apostles, have handed on the apostolic faith in a continuous line (CCC 77, 861–862).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "latter-day-saints",
          position:
            "The Church of Jesus Christ of Latter-day Saints teaches that a Great Apostasy followed the death of the apostles: “men corrupted the principles of the gospel and made unauthorized changes in Church organization and priesthood ordinances,” and “the Lord withdrew the authority of the priesthood from the earth” until it was restored through Joseph Smith, beginning in 1820. Latter-day Saints call this “‘restored,’ not ‘reformed,’ Christianity.”",
          variations:
            "Latter-day Saints and Jehovah's Witnesses both speak of an apostasy, but they describe it differently and point to different restorations: Latter-day Saints to the restoration of priesthood authority through Joseph Smith, Jehovah's Witnesses to the work of the Bible Students and their successors. Their views should not be treated as one.",
          arguments: [
            {
              id: "authority-lost",
              claim: "Priesthood authority was lost when the apostles died.",
              response:
                "Writers who knew the apostolic generation describe the opposite: Clement of Rome (about 96) says the apostles provided that “other approved men should succeed them in their ministry” (1 Clement 44), and Irenaeus (about 180) lists the bishops of Rome in succession from the apostles (Against Heresies 3.3). Catholics also point to Christ's promise that the gates of the netherworld would not prevail against his Church (Matthew 16:18).",
              authority: "apologetic-argument",
              reply: { objection: "The early Christians may have kept a line of bishops, but they lost the true priesthood and ordinances, which needed to be restored by new revelation.", response: "That claim cannot be tested from early Christian sources, which show no awareness of a lost authority: they describe the apostles appointing successors, and the churches handing on Baptism and the Eucharist. Catholics hold that Christ's promises that the Church would endure and that he would be with it always (Matthew 16:18; 28:20) exclude a total apostasy. The claim of restoration rests on the revelation given to Joseph Smith, which Catholics do not accept." },
              standing: "The Latter-day Saint teaching of a Great Apostasy, in which “the Lord withdrew the authority of the priesthood from the earth” [cite:lds-apostasy], is a theological claim based on modern revelation. The historical sources of the first centuries show development and controversy but also continuity of ministry, sacraments and Scripture; they do not record a loss of authority.",
            },
            {
              id: "teaching-corrupted",
              claim: "Early Christian teaching about God was corrupted by Greek philosophy, which shaped the later creeds.",
              response:
                "The Church grants that it “had to develop her own terminology with the help of certain notions of philosophical origin” (CCC 251), but holds that these terms safeguarded what Scripture already taught. Belief in Christ's divinity is attested before the great councils: around 110, Ignatius of Antioch called Christ “Jesus Christ, our God” (Ephesians, greeting).",
              authority: "apologetic-argument",
              standing: "Historians agree that early Christians used philosophical vocabulary to express their faith; they disagree about how much it shaped the content. Catholics hold that the creeds clarified what the New Testament already teaches, and point to Christ's divinity being confessed before the councils. The Latter-day Saint view that the creeds corrupted the original teaching depends on modern revelation for its alternative account.",
            },
          ],
          sources: ["lds-apostasy", "lds-mormons-christian"],
        },
        {
          tradition: "jehovahs-witnesses",
          position:
            "Jehovah's Witnesses' publications teach that “soon after the death of the apostles, apostate teachers from within the congregation began to take control of it,” so that “true Christianity was eclipsed by a counterfeit called Christendom,” a development they see foretold in Jesus' parable of the wheat and the weeds. They hold that Jesus' true congregation has been restored in the present “conclusion of a system of things.”",
          arguments: [
            {
              id: "foretold-apostasy",
              claim: "Jesus foretold the apostasy in the parable of the wheat and the weeds (Matthew 13:24–30, 36–43).",
              response:
                "In the parable the master lets the wheat and the weeds grow side by side until the harvest (Matthew 13:30): the good seed is not destroyed but remains in the field throughout. Catholics read it as describing a Church that always contains sinners, not one that disappears for centuries.",
              authority: "apologetic-argument",
              standing: "Jesus' parable of the wheat and the weeds speaks of evil growing alongside good within the world until the harvest; it does not say that the Church as a whole would fall away. Catholics read it together with his promise that he would be with his disciples always (Matthew 28:20).",
            },
            {
              id: "clergy-took-control",
              claim: "A clergy class arose and took control of the congregation.",
              response:
                "Bishops, presbyters, and deacons appear in the New Testament (1 Timothy 3; Titus 1:5) and in writings from within a few decades of the apostles (1 Clement 42, 44; Ignatius, Smyrnaeans 8). Catholics see this ministry as continuous with the apostles rather than a later takeover.",
              authority: "apologetic-argument",
              standing: "The New Testament already shows appointed leaders, overseers, elders and deacons (Acts 14:23; Philippians 1:1; 1 Timothy 3; Titus 1:5), and by about 110 Ignatius of Antioch describes a bishop, presbyters and deacons in each church. Historians debate how quickly a single bishop led each city, but an ordained ministry is present from the first generation.",
            },
          ],
          sources: ["jw-one-true-faith", "jw-true-christianity-prevails"],
        },
      ],
      fathers: [
        {
          name: "St. Clement of Rome",
          work: "Letter to the Corinthians 42, 44 (about 96)",
          note: "The apostles appointed bishops and deacons and provided for successors.",
          url: "https://www.newadvent.org/fathers/1010.htm",
        },
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Smyrnaeans 8 (about 110)",
          note: "“Wherever Jesus Christ is, there is the Catholic Church.”",
          url: "https://www.newadvent.org/fathers/0109.htm",
        },
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies 3.3 (about 180)",
          note: "The succession of bishops from the apostles as a test of true teaching.",
          url: "https://www.newadvent.org/fathers/0103303.htm",
        },
      ],
    },
  },
  {
    slug: "council-of-nicaea",
    core: 2,
    title: "The Council of Nicaea",
    question: "What happened at the Council of Nicaea?",
    alsoKnownAs: ["Arianism", "First Council of Nicaea", "Nicene Creed of 325"],
    category: "history",
    keywords: ["Council of Nicaea", "Nicaea", "325", "Arius", "Arianism", "homoousios", "consubstantial", "Nicene Creed", "Constantine", "Constantinople 381", "did Nicaea decide the Bible", "ecumenical council"],
    summary:
      "The Council of Nicaea, held in 325 and called by the emperor Constantine, was the first ecumenical council. It met to settle the controversy over Arius, a priest of Alexandria who taught that the Son of God was a created being. The council professed that the Son is “consubstantial” (of the same substance) with the Father, true God from true God. It did not invent belief in Christ's divinity, and it did not decide which books belong in the Bible.",
    explanation: [
      "The controversy: Arius taught that the Son was a creature; the council condemned the sayings that “there once was when he was not” and that “before he was begotten he was not” (Council of Nicaea, profession of faith). The emperor Constantine summoned the bishops and took part in their debates (Eusebius, Life of Constantine 3.6, 3.13); he was baptized only near the end of his life (Life of Constantine 4.62), in 337.",
      "Consubstantial: the council's creed calls the Son “begotten not made, consubstantial with the Father,” where “consubstantial” translates the Greek homoousion (Council of Nicaea, profession of faith). “Consubstantial” means sharing the same divine substance, so that the Son is “one only God with him” (CCC 242). The word is not found in Scripture, and not every bishop welcomed it: the fifth-century historian Socrates records that five bishops refused it, objecting to the term (two later accepted it), and that Eusebius of Caesarea hesitated before accepting the creed (Ecclesiastical History 1.8).",
      "Not an invention: Christians were worshiping Jesus as God long before 325, though they had not yet agreed on precise terms for his relation to the Father; around 110, Ignatius of Antioch called him “Jesus Christ our God” (Letter to the Romans, greeting). The council's creed probably built on an earlier local creed, likely one used at baptism (Tanner, Decrees of the Ecumenical Councils). Its surviving texts, the creed, canons on church discipline, and a synodal letter (on Arius, Meletius, and the date of Easter), do not deal with the canon of Scripture.",
      "325 and 381: the creed of 325 ends simply, “And in the holy Spirit,” followed by condemnations of Arius' teaching. The creed prayed at Mass today is the Niceno-Constantinopolitan Creed, associated with the Council of Constantinople (381), which kept “consubstantial” and confessed the Holy Spirit as “the Lord and giver of life, who proceeds from the Father” (CCC 242, 245). Scholars debate how this longer creed originated, since ancient witnesses first mention it at the Council of Chalcedon in 451 (Tanner).",
      "After Nicaea: Arian views persisted for decades in parts of the Church and the empire (Britannica).",
      "Ecumenical councils: an ecumenical council is a gathering of the world's bishops whose decisions bind the whole Church; Catholics teach that the college of bishops exercises its authority “in a solemn manner in an ecumenical council,” which is always confirmed or recognized by Peter's successor (CCC 884). The Orthodox Churches also accept Nicaea as the first of the ecumenical councils.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "242, 245, 251–253", url: ccc("__P17") },
        { paragraphs: "465", url: ccc("__P1J") },
        { paragraphs: "884", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "John 1:1–18", url: bible("john/1") },
        { passage: "John 20:28", url: bible("john/20") },
        { passage: "Colossians 1:15–20", url: bible("colossians/1") },
        { passage: "Philippians 2:5–11", url: bible("philippians/2") },
      ],
      documents: ["nicaea-325", "constantinople-381"],
    },
    resources: ["britannica-nicaea", "athanasius-on-the-incarnation", "eusebius-life-of-constantine-3", "socrates-ecclesiastical-history-1", "video-ewtn-nicene-creed-1700", "video-bith-nicene-creed", "vid-arianism-then-and-now"],
    related: ["divinity-of-jesus", "what-is-the-trinity", "what-is-the-creed", "trinity-in-scripture", "who-is-the-holy-spirit"],
  },
  {
    slug: "great-schism",
    title: "The Great Schism",
    question: "Why did Catholics and Orthodox split?",
    alsoKnownAs: ["East–West Schism", "Schism of 1054"],
    category: "history",
    keywords: ["Great Schism", "East-West Schism", "1054", "Catholic Orthodox split", "filioque", "papal primacy", "Michael Cerularius", "Cardinal Humbert", "Fourth Crusade 1204", "1965 excommunications lifted", "Orthodox Church"],
    summary:
      "Catholics and Orthodox separated gradually, over centuries, not in a single day. Differences of language, culture, and politics, disputes over the authority of the pope, and the addition of the filioque (“and the Son”) to the Creed in the West all played a part. The mutual excommunications of 1054 became a symbol of the break, which deepened after crusaders sacked Constantinople in 1204. In 1965 the excommunications were lifted, but full communion has not yet been restored.",
    explanation: [
      "A slow estrangement: Britannica describes the relation between the Byzantine and Roman churches as “one of growing estrangement from the 5th to the 11th century.” The Orthodox Church in America points to the Greek and Latin languages, different theological styles, the loss of the empire's political unity, and rivalry between the Byzantine and Holy Roman empires.",
      "Authority: in the Orthodox view, the “biggest single reason” for the schism was papal claims to jurisdiction over all the Churches (OCA). The Catholic Church teaches that the pope has “full, supreme, and universal power over the whole Church” (CCC 882). This remains the central question in dialogue.",
      "The filioque: the Creed of 381 says the Holy Spirit “proceeds from the Father.” The Latin Church gradually added “and the Son” (filioque) between the eighth and eleventh centuries (CCC 247). The Orthodox object both to the doctrine as usually understood and to the addition made without an ecumenical council. The Catholic Church holds that the Eastern and Western formulations, rightly understood, are complementary (CCC 248).",
      "1054: after tensions over Latin and Greek practices, Cardinal Humbert, a papal legate, placed a bull of excommunication against Patriarch Michael Cerularius on the altar of Hagia Sophia on July 16, 1054; the patriarch and his synod excommunicated the legates in turn (OCA; 1965 Joint Declaration). Pope Leo IX had died before the bull was issued. Relations between some Eastern Churches and Rome continued for a time.",
      "1204 and after: the sack of Constantinople by the Fourth Crusade in 1204 greatly increased mutual hostility (OCA).",
      "1965: Pope Paul VI and Ecumenical Patriarch Athenagoras I regretted the offensive words, unfounded accusations, and blameworthy actions on both sides that marked those events, and consigned the excommunications to oblivion (Joint Declaration, 1965). They also acknowledged that this gesture alone could not end the differences, old and new. The Catholic Church teaches that its communion with the Orthodox is so profound “that it lacks little to attain the fullness” (CCC 838).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "247–248", url: ccc("__P17") },
        { paragraphs: "817, 838", url: ccc("__P29") },
        { paragraphs: "882", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "John 17:20–23", url: bible("john/17") },
        { passage: "Matthew 16:18–19", url: bible("matthew/16") },
        { passage: "John 15:26", url: bible("john/15") },
      ],
      documents: ["common-declaration-1965", "ut-unum-sint", "unitatis-redintegratio"],
    },
    resources: ["britannica-east-west-schism", "oca-great-schism", "ca-horn-dozier-orthodoxy"],
    related: ["catholic-and-orthodox-differences", "papal-infallibility", "peter-the-rock", "church-history-overview"],
    debate: {
      catholicPosition: {
        summary:
          "The Catholic Church teaches that the pope, as successor of Peter, has a primacy of jurisdiction over the whole Church (CCC 882), and that the Western confession of the filioque is legitimate and complementary to the Eastern formula (CCC 247–248). It regards the Orthodox Churches as true Churches with which it shares an almost complete communion (CCC 838) and seeks full unity through dialogue.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Church in America writes that, “from the Eastern Orthodox perspective,” the biggest single reason for the Great Schism was “the reassertion of Papal claims to have jurisdictional authority over all the Churches.” The early councils acknowledged the pope as “first among equals” but “in no way envision the Bishop of Rome's ‘primacy of honor’ as a ‘supremacy of jurisdiction.’” The Orthodox also reject the unilateral addition of the filioque to the Creed, which the 1848 Encyclical of the Eastern Patriarchs lists among Roman Catholic errors.",
          variations:
            "Orthodox Churches and theologians differ in tone and in their engagement with Catholic dialogue; the OCA itself notes that some Orthodox are “less than charitable” toward other confessions.",
          arguments: [
            {
              id: "primacy-from-councils",
              claim: "The early councils gave the bishop of Rome a primacy of honor, not jurisdiction over other Churches.",
              response:
                "Catholics hold that the pope's primacy is part of Peter's ministry and includes universal jurisdiction (CCC 882). At the same time, St. John Paul II acknowledged the request to find a way of exercising the primacy that gives up nothing essential to its mission yet is open to a new situation (Ut Unum Sint 95), so how the primacy is exercised remains a subject of dialogue.",
              authority: "doctrine",
              reply: { objection: "The canons of Nicaea and Chalcedon describe Rome's position in terms of custom and of its status as the old imperial capital, not divine institution.", response: "Catholics agree that the canons speak in those terms, and that the Roman primacy was exercised differently in the first millennium. They point also to early evidence that Rome's authority was linked to Peter and Paul, such as Irenaeus (Against Heresies 3.3) and the acclamations at Chalcedon, and to appeals to Rome from the East. The Catholic–Orthodox Joint International Commission's Chieti document (2016) studied primacy and synodality in the first millennium together, without settling how far Rome's prerogatives extended." },
              standing: "Catholics and Orthodox agree that Rome held the first place among the Churches in the first millennium. They disagree about whether that primacy included jurisdiction over the whole Church by divine right. Joint commissions continue to study the question.",
            },
            {
              id: "filioque",
              claim: "The West added the filioque to the Creed without the agreement of an ecumenical council.",
              response:
                "The Catechism acknowledges that the filioque “does not appear in the Creed confessed in 381” and was gradually admitted into the Latin liturgy (CCC 247). It teaches that the Western formula is legitimate and that, rightly understood, it complements the Eastern confession that the Spirit comes from the Father through the Son (CCC 248).",
              authority: "doctrine",
              reply: { objection: "Even if the theology can be reconciled, the addition to a creed of an ecumenical council by one part of the Church was uncanonical.", response: "Catholics acknowledge that the addition was made in the West without the consent of the East, and that the creed was later sung with it in Rome without an ecumenical council. The Pontifical Council for Promoting Christian Unity has explained that the Latin phrase does not deny that the Father is the sole source of the Trinity, and Catholic Eastern Churches recite the Creed without the addition. The question of how the addition was made is distinct from whether its meaning is true." },
              standing: "The dispute has two parts: whether the doctrine of the Spirit's procession through or from the Son is compatible with Orthodox faith, on which theologians have found substantial convergence, and whether the West had the right to add the phrase, on which disagreement remains.",
            },
          ],
          sources: ["oca-great-schism", "oca-qa-pope-unity", "encyclical-eastern-patriarchs"],
        },
      ],
    },
  },
  {
    slug: "protestant-reformation",
    title: "The Protestant Reformation",
    question: "What was the Protestant Reformation?",
    alsoKnownAs: ["Reformation", "Martin Luther"],
    category: "history",
    keywords: ["Protestant Reformation", "Reformation", "Martin Luther", "95 Theses", "1517", "indulgences", "Zwingli", "John Calvin", "Anabaptists", "Henry VIII", "Council of Trent", "Counter-Reformation", "Catholic Reformation"],
    summary:
      "The Protestant Reformation was the religious upheaval in the sixteenth-century Western Church that began with Martin Luther's protest against the sale of indulgences in 1517 and led to the Lutheran, Reformed, Anabaptist, and Anglican traditions. Its central disputes concerned justification, the authority of Scripture and the Church, and the sacraments. The Catholic Church responded with the Council of Trent and a wide movement of reform. The reformers did not all agree with one another.",
    explanation: [
      "Background: the late medieval Church was entangled in politics, and abuses such as the sale of indulgences undermined its spiritual authority, though historians caution against overstating them; for most people the Church still offered spiritual comfort (Britannica). Calls for reform, from Francis of Assisi to Jan Hus and Erasmus, came before 1517.",
      "Luther and indulgences: in 1517 Luther, a pastor and professor at the University of Wittenberg, published his Ninety-five Theses. The first states that Christ “willed the entire life of believers to be one of repentance”; others attacked preachers who claimed that “as soon as the money clinks into the money chest, the soul flies out of purgatory.” He was excommunicated in 1521 (Britannica). An indulgence, in Catholic teaching, is a remission of temporal punishment for sins already forgiven (CCC 1471); the Council of Trent kept indulgences but ordered that “all evil gains for the obtaining thereof … be wholly abolished” (Session 25).",
      "Justification and authority: Luther's movement taught that people are “freely justified for Christ's sake, through faith” (Augsburg Confession, art. 4) and that Scripture alone is the final authority. Trent taught that justification involves inner renewal by grace (Session 6; CCC 1989). In 1999 Lutherans and Catholics declared a consensus on basic truths of justification (Joint Declaration), while other differences remain.",
      "Many traditions, not one: Zwingli in Zurich agreed with Luther on justification but differed on the Lord's Supper; Calvin in Geneva shaped the Reformed tradition (later expressed in confessions such as Westminster); Anabaptists such as the Swiss Brethren rejected infant baptism (Schleitheim Confession, 1527); and in England Henry VIII repudiated papal authority in 1534, beginning the Anglican tradition (Britannica).",
      "Catholic reform: the Council of Trent (1545–1563) defined Catholic teaching on Scripture and Tradition, justification, and the sacraments, and reformed clerical life and training. New orders and saints, such as the Jesuits, Teresa of Ávila, and Charles Borromeo, carried the reform forward.",
      "Lasting divisions, shared blame: the Church teaches that in these separations “often enough, men of both sides were to blame,” and that those born into Protestant communities today cannot be charged with the sin of separation and are “accepted as brothers in the Lord” (CCC 817–818). See “How are Catholics and Protestants different?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "817–819", url: ccc("__P29") },
        { paragraphs: "1471", url: ccc("__P4G") },
        { paragraphs: "1989–1992", url: ccc("__P6Y") },
      ],
      scripture: [
        { passage: "Romans 3:21–28", url: bible("romans/3") },
        { passage: "James 2:14–26", url: bible("james/2") },
        { passage: "Ephesians 4:1–6", url: bible("ephesians/4") },
      ],
      documents: ["trent-session-6", "trent-session-25", "joint-declaration-justification", "unitatis-redintegratio"],
    },
    resources: ["britannica-reformation", "luther-95-theses", "augsburg-confession", "schleitheim-confession", "westminster-confession", "video-barron-council-of-trent", "ca-horn-luther-myths"],
    related: ["catholic-and-protestant-differences", "sola-scriptura", "faith-and-works", "church-history-overview", "thomas-more-and-john-fisher"],
  },
  {
    slug: "who-are-the-church-fathers",
    title: "The Church Fathers",
    question: "Who are the Church Fathers?",
    alsoKnownAs: ["Patristics", "Fathers of the Church"],
    category: "history",
    keywords: ["Church Fathers", "Fathers of the Church", "patristics", "Apostolic Fathers", "Doctors of the Church", "Augustine", "Athanasius", "Ignatius of Antioch", "Irenaeus", "unanimous consent of the Fathers", "early Christian writers"],
    summary:
      "The Church Fathers are holy and orthodox Christian writers of the early centuries, such as Ignatius of Antioch, Irenaeus, Athanasius, Augustine, and John Chrysostom, whose teaching the Church recognizes as a witness to the apostolic faith. Catholics value them as “timely witnesses” to Tradition, but no single Father is infallible, and they did not agree on every question. Some are also honored as Doctors of the Church.",
    explanation: [
      "Witnesses to Tradition: “The sayings of the holy Fathers are a witness to the life-giving presence of this Tradition” (CCC 78, quoting Dei Verbum 8). The Catechism names the Fathers among its principal sources (CCC 11) and calls them “always timely witnesses” to Tradition (CCC 688).",
      "Who counts: the Fathers came to be understood as “those Catholic teachers who have persevered in her communion, and whose teaching has been recognized as orthodox” (Catholic Encyclopedia, “Fathers of the Church”). The patristic period runs from the late first century into the eighth, when John Damascene and Bede wrote; both are counted among the Fathers (Catholic Encyclopedia).",
      "Apostolic Fathers: the earliest writers, close to the apostles' own generation, such as Clement of Rome, who according to Irenaeus “had seen the blessed apostles” (Against Heresies 3.3), and Ignatius of Antioch. Other early Christian writers, such as Tertullian and Origen, are valued witnesses, though the Church did not accept all of their teaching.",
      "Doctors of the Church: a separate title given by the Church to saints for “eminent learning, a high degree of sanctity, and proclamation by the Church” (Catholic Encyclopedia, “Doctors of the Church”). Some are Fathers, such as Augustine; others, such as Thomas Aquinas and Teresa of Ávila, lived much later.",
      "Authority: the authority of a single Father “is not infallible or peremptory,” though his opinions “should not be treated lightly” (Catholic Encyclopedia, quoting Franzelin). What carries special weight is their common witness: the Council of Trent forbade interpreting Scripture “contrary to the unanimous consent of the Fathers” (Session 4).",
      "Read them yourself: many of their works are freely available in English; see “What did the early Christians believe about the Eucharist?” for an example.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "8", url: ccc("__P3") },
        { paragraphs: "11", url: ccc("__P4") },
        { paragraphs: "78", url: ccc("__PK") },
        { paragraphs: "688", url: ccc("__P1Z") },
      ],
      scripture: [
        { passage: "1 Corinthians 4:15", url: bible("1corinthians/4") },
        { passage: "2 Timothy 2:2", url: bible("2timothy/2") },
        { passage: "2 Thessalonians 2:15", url: bible("2thessalonians/2") },
      ],
      documents: ["dei-verbum", "trent-session-4"],
    },
    resources: ["ce-fathers-of-the-church", "ce-doctors-of-the-church", "didache", "video-ca-who-church-fathers", "video-barron-church-fathers-101", "vid-more-church-fathers-you-should-know-part", "vid-chrysostom-jerome-augustine-and-gregory-the-great"],
    related: ["fathers-on-the-eucharist", "early-church", "what-is-sacred-tradition", "church-history-overview", "polycarp-of-smyrna", "augustine-of-hippo", "doctors-of-the-church"],
  },
  {
    slug: "fathers-on-the-eucharist",
    core: 6,
    title: "The Fathers on the Eucharist",
    question: "What did the early Christians believe about the Eucharist?",
    alsoKnownAs: ["Early Church and the Eucharist", "Patristic Eucharistic teaching"],
    category: "history",
    keywords: ["early Christians Eucharist", "Church Fathers Eucharist", "Ignatius Eucharist", "Justin Martyr Eucharist", "Irenaeus Eucharist", "Cyril of Jerusalem", "Augustine Eucharist", "Real Presence early Church", "transubstantiation history", "body and blood of Christ", "Didache", "Didache Eucharist", "Tertullian figure of my body", "Ambrose Eucharist", "Cyprian Eucharist", "did the early church believe in the real presence", "early Christian worship"],
    summary:
      "The earliest Christian writers speak of the Eucharist as the flesh and blood of Christ, not ordinary bread and wine. Ignatius of Antioch, Justin Martyr, Irenaeus, and Cyril of Jerusalem say so plainly, and Augustine combines strong realism with an insistence that the mystery be understood spiritually. They did not use the later term “transubstantiation,” which the Church adopted in the Middle Ages to express the same faith more precisely.",
    explanation: [
      "What the evidence shows: from the late first century Christians call the Eucharist a thanksgiving and an offering, and soon after, the flesh and blood of Christ. They also use figurative language, but not the later technical terms. (This page summarizes historical evidence.)",
      "Ignatius of Antioch (about 110): some heretics “abstain from the Eucharist and from prayer, because they confess not the Eucharist to be the flesh of our Saviour Jesus Christ, which suffered for our sins” (Smyrnaeans 7).",
      "Justin Martyr (about 155): “not as common bread and common drink do we receive these”; the food blessed by the prayer of his word “is the flesh and blood of that Jesus who was made flesh” (First Apology 66).",
      "Irenaeus (about 180): the bread, “when it receives the invocation of God, is no longer common bread, but the Eucharist, consisting of two realities, earthly and heavenly” (Against Heresies 4.18.5).",
      "Cyril of Jerusalem (fourth century), teaching the newly baptized: “the seeming bread is not bread, though sensible to taste, but the Body of Christ” (Catechetical Lecture 22.9).",
      "Augustine (early fifth century): Christ “gave that very flesh to us to eat for our salvation; and no one eats that flesh, unless he has first worshipped.” In the same passage he adds, “Understand spiritually what I have said,” and “although it is needful that this be visibly celebrated, yet it must be spiritually understood” (Exposition on Psalm 99). Catholics and Protestants have both appealed to Augustine, so his words are best read whole.",
      "Belief and later terms: the Fathers express belief in Christ's real presence without the later technical vocabulary. The Council of Trent called the change of the bread and wine “transubstantiation” and declared that it had “always been the conviction of the Church of God” (CCC 1376). See “What is the Real Presence of Jesus in the Eucharist?” and “Is the Mass a sacrifice?”",
      "The Didache (late first or early second century): this short manual of church life gives prayers of thanksgiving over the cup and the broken bread, allows only the baptized to share them, and thanks God for “spiritual food and drink and life eternal” (chapters 9–10). Those prayers do not mention Christ's body or blood, and scholars debate whether they describe the Eucharist itself or a community meal connected with it. Chapter 14 tells Christians to gather on the Lord's day, break bread and give thanks, first confessing their sins “that your sacrifice may be pure,” and applies Malachi's pure sacrifice “in every place and time” to it.",
      "More from Ignatius: Ignatius, bishop of Antioch, wrote seven letters while being taken to Rome to be martyred. He urged Christians to “have but one Eucharist,” for there is one flesh of the Lord and one cup, one altar and one bishop (Philadelphians 4); called the one bread “the medicine of immortality” (Letter to the Ephesians, chapter 20); and longed for “the bread of God,” which he calls the flesh of Christ, and for his blood, “which is incorruptible love” (Letter to the Romans, chapter 7). He could also use the same words as images: he urged the Trallians to renew themselves in faith, “that is the flesh of the Lord, and in love, that is the blood of Jesus Christ” (Trallians 8). Realistic and figurative language sit side by side in one writer.",
      "Justin's account of Christian worship: writing to the emperor Antoninus Pius to defend Christians, Justin describes the baptized being brought to the assembly, prayers and the kiss of peace, then bread and a cup of wine mixed with water brought to the one presiding, who gives thanks “at considerable length,” the people answering Amen (First Apology 65). He says only the baptized who believe and live as Christ taught may receive (66). On Sunday the writings of the apostles or prophets are read, the president preaches, all pray, the Eucharist is offered and shared, a portion is sent to the absent, and a collection supports orphans, widows, the sick, prisoners and strangers (67).",
      "Justin on sacrifice: in his Dialogue with Trypho, Justin calls the offering of fine flour in the Law “a type of the bread of the Eucharist” and reads Malachi's pure offering among the nations as the bread and cup of the Eucharist (Dialogue 41). Later he writes that “prayers and giving of thanks” are the only perfect sacrifices (Dialogue 117). Some read this as spiritualizing sacrifice; in context he says Christians offer these in “the remembrance effected by their solid and liquid food,” the Eucharist.",
      "Irenaeus and the resurrection: Irenaeus, bishop of Lyons, wrote against Gnostic teachers who despised the material world. He says Christ taught “the new oblation of the new covenant,” the pure sacrifice Malachi foretold (Against Heresies 4.17.5). Against those who denied the resurrection of the body, he argues that if the flesh is not saved, then neither is the cup the communion of Christ's blood nor the bread the communion of his body (5.2.2). His argument assumes that his readers already believed the Eucharist to be Christ's body and blood.",
      "Tertullian (early third century): in Carthage, Tertullian wrote that Jesus made the bread his body by saying, “This is my body, that is, the figure of my body” (Against Marcion 4.40). His point, against Marcion, was that Christ had a real body: “A figure, however, there could not have been, unless there were first a veritable body.” Protestant and Catholic readers draw different conclusions from his wording. Elsewhere he describes receiving the Eucharist before daybreak and says that Christians “feel pained should any wine or bread, even though our own, be cast upon the ground” (The Chaplet 3).",
      "Cyprian of Carthage (mid-third century): Cyprian saw in Melchizedek's bread and wine a prefiguring of “the sacrament of the sacrifice of the Lord,” and taught that the priest who “imitates that which Christ did” offers “a true and full sacrifice in the Church to God the Father” (Epistle 62.4, 14).",
      "Cyril's catechesis: in Jerusalem around the middle of the fourth century, Cyril taught the newly baptized that since Christ said of the bread “This is My Body,” no one should doubt (Catechetical Lecture 22.1). He also says that “in the figure of Bread is given to you His Body” (22.3), describes the Church asking God “to send forth His Holy Spirit upon the gifts” to make them Christ's body and blood (23.7), calls the Eucharist “the bloodless service” (23.8), and teaches communicants to make the left hand “a throne for the right, as for that which is to receive a King” (23.21).",
      "Ambrose of Milan (late fourth century): teaching the newly baptized, Ambrose contrasts the manna, which spoiled if kept, with the living bread from heaven that “furnishes the substance of eternal life” (On the Mysteries 8.47–48). To those who said they saw only bread, he answered that “the power of blessing is greater than that of nature, because by blessing nature itself is changed” (9.50), and that the Lord Jesus himself proclaims: “This is My Body” (9.54). The Catechism quotes him on the consecration (CCC 1375).",
      "John Chrysostom (late fourth century): preaching in Antioch, Chrysostom told his people that Christ “gives Himself to you not to see only, but also to touch and eat and receive within you,” and that, since “His word cannot deceive, but our senses are easily beguiled,” they should believe his words, This is my body (Homilies on Matthew 82) [cite:chrysostom-matthew-82]. On 1 Corinthians 10 he said that what is in the cup “is that which flowed from His side, and of that do we partake” [cite:chrysostom-1-corinthians-24]; on chapter 11 he explained Paul's rebuke of the divisions that shamed the poor at the common meal [cite:chrysostom-1-corinthians-27]. He also calls the Eucharist a remembrance of Christ's death that “is one and not many” (Homilies on Hebrews 17): realistic language and the language of memorial stand together in his preaching.",
      "Augustine on signs: Augustine gave a rule that a command which seems to enjoin a crime is figurative, and applied it to the command to eat Christ's flesh: “it is therefore a figure” (On Christian Doctrine 3.16.24). Yet he also wrote that “in a certain manner the sacrament of Christ's body is Christ's body” (Letter 98.9), preached that “to believe in Him is to eat the living bread” (Tractates on John 26.1), and exclaimed, “O mystery of piety! O sign of unity! O bond of charity!” (26.13). He also called the Church's daily sacrifice the sign of Christ's own sacrifice, in which the Church learns to offer herself (City of God 10.20).",
      "Augustine in context: Protestant writers often quote Augustine's “Believe, and you have eaten already.” He says it while commenting on Jesus' words that the work of God is to believe (John 6:29), in a sermon contrasting faith with works: “To what purpose do you make ready teeth and stomach? Believe, and you have eaten already” (Tractates on John 25.12) [cite:augustine-tractate-25-john]. On John 6:63, he says the flesh profits nothing only in the way the departing disciples understood it, “as when cut to pieces in a carcass, or sold in the shambles; not as when it is quickened by the Spirit,” and adds, “Let the Spirit be added to the flesh” (27.5) [cite:augustine-tractate-27-john]. He preached to the newly baptized that, since they are the body of Christ, “it is your sacrament that is placed on the table of the Lord” (quoted in CCC 1396). The Protestant historian Philip Schaff concluded that Augustine held a symbolic theory of the Supper that included a real spiritual participation in Christ by faith, standing “nearest to the Calvinistic or Orthodox Reformed doctrine” [cite:schaff-hcc3-eucharist]. Catholic readers point to his realistic statements quoted above. Augustine's emphasis on sign, faith and the Church as Christ's body is real, and so is his realism; he did not face the later questions that divide his readers.",
      "Weighing the evidence: the Anglican scholar J. N. D. Kelly wrote that early “Eucharistic teaching, it should be understood at the outset, was in general unquestioningly realist,” as quoted by Joe Heschmeyer, who adds that no early Christian writer is known to have protested against this realism as an error, as one would expect if the Church had held a merely symbolic view [cite:heschmeyer-protestants-right-eucharist]. Schaff, by contrast, distinguished two streams among the Fathers, a realistic one and a symbolic or spiritual one, and placed Tertullian and Augustine in the second [cite:schaff-hcc3-eucharist]. Both observations rest on real evidence. What the sources establish is that the earliest Christians called the Eucharist Christ's body and blood, received it with reverence and offered it as a sacrifice; what they disputed, if anything, was not whether Christ is given in it but how to speak of the sign. An argument from silence is not proof, but no early writer is known to have taught that the Eucharist was only a reminder.",
      "An Orthodox voice: in the eighth century St. John of Damascus, honoured by Orthodox and Catholics, wrote that the bread and wine “are not merely figures of the body and blood of Christ (God forbid!) but the deified body of the Lord itself,” and that writers who called them antitypes, such as Basil, spoke of the gifts before the consecration (Exact Exposition of the Orthodox Faith IV.13) [cite:damascene-orthodox-faith-4-13]. Orthodox theologians read the Fathers as witnesses to a real change whose manner remains a mystery, a reading that agrees with Catholics on the presence and differs, in places, on how far to define it.",
      "Sign and reality: several of these writers call the bread and wine a figure, an antitype or a sign. Some Protestant readers take this as evidence for a symbolic view in the early Church; Catholic and Orthodox readers note that the same writers also call the Eucharist Christ's body and blood without qualification, and receive it with great reverence. For the Fathers, a sacramental sign was not the opposite of a real presence: the sign makes present what it signifies. Their language was not uniform, and it should not be read as if it used the terms of medieval theology.",
      "Sacrifice in the early Church: from the Didache and Justin onward, Christian writers apply Malachi's pure offering to the Eucharist (Didache 14; Justin, Dialogue 41; Irenaeus, Against Heresies 4.17.5). Cyprian speaks of a true sacrifice, Cyril of a bloodless one, and Augustine of the daily sacrifice of the Church. None of them speaks of Christ dying again: the offering they describe is the memorial of his one sacrifice. See “Is the Mass a sacrifice?”",
      "Into the Middle Ages: the vocabulary of substance and transubstantiation came later, out of the controversies of the ninth to eleventh centuries and the work of the medieval councils and theologians; that history is told in “What is the Real Presence of Jesus in the Eucharist?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1345", url: ccc("__P40") },
        { paragraphs: "1374–1376", url: ccc("__P41") },
        { paragraphs: "1413", url: ccc("__P44") },
      ],
      scripture: [
        {
          passage: "John 6:51–58",
          url: bible("john/6"),
          note: "Jesus' words about eating his flesh and drinking his blood. The Fathers read them in different registers: Ignatius and Justin realistically, Augustine both realistically and as a call to believe. Their commentaries are among the earliest evidence for how the passage was understood.",
        },
        {
          passage: "1 Corinthians 10:16–17",
          url: bible("1corinthians/10"),
          note: "Paul's words on the cup and bread as a participation in Christ's blood and body, and on one loaf making one body. Irenaeus builds on this passage, and Augustine's “sign of unity” draws out its second half.",
        },
        {
          passage: "1 Corinthians 11:23–29",
          url: bible("1corinthians/11"),
          note: "Paul hands on the account of the Last Supper that he received. The Fathers quote it constantly, as Justin does when he cites the apostles' memoirs for the words over the bread and cup.",
        },
        {
          passage: "Malachi 1:10–11",
          url: bible("malachi/1"),
          note: "In context the prophet shames careless priests in Jerusalem by contrast with offerings made to God among the nations. The Didache, Justin and Irenaeus apply its pure offering to the Eucharist; this is early Christian interpretation, which the Council of Trent later endorsed, not the passage's original sense.",
        },
        {
          passage: "Genesis 14:18–20",
          url: bible("genesis/14"),
          note: "Melchizedek, king of Salem and priest of God Most High, brings out bread and wine and blesses Abram. Cyprian and Ambrose saw his offering as a figure of the Eucharist, a traditional Christian typology; Hebrews compares Christ's priesthood to his but does not mention the bread and wine.",
        },
      ],
      documents: ["ecclesia-de-eucharistia", "trent-session-22"],
    },
    resources: ["chrysostom-matthew-82", "chrysostom-1-corinthians-24", "chrysostom-1-corinthians-27", "augustine-tractate-25-john", "augustine-tractate-27-john", "schaff-hcc3-eucharist", "heschmeyer-protestants-right-eucharist", "damascene-orthodox-faith-4-13", "ignatius-smyrnaeans", "justin-first-apology", "irenaeus-against-heresies-4-18", "cyril-catechetical-lecture-22", "augustine-psalm-99", "ca-early-church-sacrifice", "video-ascension-early-eucharist", "didache", "ignatius-philadelphians", "ignatius-trallians", "ignatius-ephesians", "ignatius-romans", "justin-dialogue-trypho-41", "justin-dialogue-trypho-117", "irenaeus-against-heresies-4-17", "irenaeus-against-heresies-5-2", "tertullian-against-marcion-4", "tertullian-de-corona", "cyprian-letter-62", "cyril-catechetical-lecture-23", "ambrose-on-the-mysteries", "st-augustine-doctrina-3", "augustine-letter-98", "augustine-tractate-26-john", "augustine-city-of-god-10"],
    related: ["real-presence", "what-is-the-eucharist", "mass-as-sacrifice", "what-happens-at-mass", "mass-in-scripture", "who-are-the-church-fathers", "early-church", "why-go-to-mass-on-sunday"],
  },
];
