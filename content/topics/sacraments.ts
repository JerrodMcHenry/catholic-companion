// Learn › The Sacraments.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const sacraments: Topic[] = [
  {
    slug: "what-is-a-sacrament",
    title: "What Is a Sacrament?",
    question: "What is a sacrament?",
    alsoKnownAs: ["Sacraments", "Ex opere operato", "Sacramental grace"],
    category: "sacraments",
    keywords: ["sacrament meaning", "definition of a sacrament", "outward sign of inward grace", "efficacious sign", "grace", "instituted by Christ", "matter and form", "sacramental character", "do sacraments work automatically"],
    summary:
      "A sacrament is a sacred sign, given by Christ to his Church, that actually brings about what it signifies. Water, oil, bread and wine, words, and the laying on of hands are visible signs; through them Christ himself acts by the Holy Spirit to give a share in God's own life, which the Church calls grace. The Catechism defines the sacraments as “efficacious signs of grace, instituted by Christ and entrusted to the Church, by which divine life is dispensed to us.”",
    explanation: [
      "Signs that do what they show: an ordinary sign only points to something, as a road sign points to a city. A sacrament also accomplishes what it points to: the washing of Baptism truly cleanses from sin, and the Eucharist truly nourishes. They bear fruit in those who receive them with the right dispositions (CCC 1131).",
      "Christ is the one who acts: the Church teaches that the sacraments work ex opere operato, “by the very fact of the action's being performed,” because it is Christ who baptizes and Christ who acts in them. So a sacrament celebrated as the Church intends does not depend on the personal holiness of the minister. It is not magic, though: how much a person benefits depends on the faith and openness with which they receive it (CCC 1127–1128).",
      "Rooted in Christ's life: Jesus healed by touch, words, and even mud and water. The Church sees the sacraments as the continuation of those saving actions; St. Leo the Great said that “what was visible in our Savior has passed over into his mysteries” (CCC 1115).",
      "Signs of faith: the sacraments presuppose faith, and by their words and actions they also nourish, strengthen, and express it (CCC 1123). The Church has discerned over the centuries that seven liturgical celebrations are sacraments in the strict sense (CCC 1117).",
      "Three sacraments, Baptism, Confirmation, and Holy Orders, also mark a person permanently with a spiritual “seal,” so they are never repeated (CCC 1121). Sacramentals, such as holy water and blessings, are different: they are signs instituted by the Church that prepare us to receive grace (CCC 1670).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1114–1116", url: ccc("__P30") },
        { paragraphs: "1117–1121", url: ccc("__P31") },
        { paragraphs: "1122–1126", url: ccc("__P32") },
        { paragraphs: "1127–1129", url: ccc("__P33") },
        { paragraphs: "1131–1134", url: ccc("__P35") },
        { paragraphs: "1667–1670", url: ccc("__P58") },
      ],
      scripture: [
        { passage: "Matthew 28:19–20", url: bible("matthew/28") },
        { passage: "Luke 24:47", url: bible("luke/24") },
      ],
      documents: ["catechism-vatican", "sacrosanctum-concilium"],
    },
    resources: ["ca-seven-sacraments", "video-ai-seven-sacraments", "video-ti-sacramental-causality"],
    related: ["seven-sacraments", "baptism", "what-is-the-eucharist", "mass-holy-water", "sacramentals"],
  },
  {
    slug: "seven-sacraments",
    title: "The Seven Sacraments",
    question: "What are the seven sacraments?",
    alsoKnownAs: ["Sacraments of initiation", "Sacraments of healing", "Sacraments at the service of communion"],
    category: "sacraments",
    keywords: ["seven sacraments", "list of sacraments", "Baptism", "Confirmation", "Eucharist", "Confession", "Penance", "Reconciliation", "Anointing of the Sick", "Holy Orders", "Matrimony", "Marriage", "how many sacraments", "why seven"],
    summary:
      "The Catholic Church celebrates seven sacraments: Baptism, Confirmation, the Eucharist, Penance (Confession), the Anointing of the Sick, Holy Orders, and Matrimony. They touch every stage of Christian life, the way birth, growth, nourishment, healing, and a life's calling mark natural life. The Catechism groups them as sacraments of initiation, of healing, and of service to communion.",
    explanation: [
      "Initiation: Baptism, Confirmation, and the Eucharist lay the foundations of every Christian life. In the words the Catechism quotes from Pope Paul VI, the faithful “are born anew by Baptism, strengthened by the sacrament of Confirmation, and receive in the Eucharist the food of eternal life” (CCC 1212).",
      "Healing: Penance and the Anointing of the Sick continue Christ's work as “physician of our souls and bodies” among his own members, who can still be weakened by sin, illness, and suffering (CCC 1420–1421).",
      "Service of communion: Holy Orders and Matrimony are directed to the salvation of others. Through them people serve the Church and build up the People of God (CCC 1534).",
      "One whole: the sacraments form an organic whole, and the Eucharist holds a unique place as the “Sacrament of sacraments”: all the others are ordered to it as to their end (CCC 1211).",
      "Why seven? The Church teaches that all seven were instituted by Christ, and councils from the Second Council of Lyons (1274) to Trent (1547) name the same seven (CCC 1113–1114). Most Protestant churches recognize two, Baptism and the Lord's Supper, and some, such as Baptist churches, call them ordinances rather than sacraments.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1113", url: ccc("__P2Z") },
        { paragraphs: "1210–1211", url: ccc("__P3E") },
        { paragraphs: "1212", url: ccc("__P3F") },
        { paragraphs: "1420–1421", url: ccc("__P45") },
        { paragraphs: "1533–1535", url: ccc("__P4Q") },
      ],
      documents: ["catechism-vatican", "compendium-ccc"],
    },
    resources: ["loyola-seven-sacraments", "ca-seven-sacraments", "video-ai-seven-sacraments", "video-ciy-151-seven-sacraments"],
    related: ["what-is-a-sacrament", "baptism", "confirmation", "what-is-the-eucharist", "confession", "anointing-of-the-sick", "bishops-priests-deacons", "marriage-sacrament"],
  },
  {
    slug: "baptism",
    title: "Baptism",
    question: "What is Baptism?",
    alsoKnownAs: ["Christening", "Sacrament of Baptism", "Baptism of desire"],
    category: "sacraments",
    keywords: ["baptism", "christening", "baptized", "born again", "born of water and Spirit", "original sin", "baptismal font", "immersion", "pouring water", "can anyone baptize", "emergency baptism", "is baptism necessary", "baptism of blood", "is baptism just a symbol", "baptism saves", "1 Peter 3:21", "baptism preparation", "arrange a baptism", "godparent requirements", "godparents", "baptism class", "baptize my baby"],
    summary:
      "Baptism is the first sacrament and the door to all the others. With water and the words “I baptize you in the name of the Father, and of the Son, and of the Holy Spirit,” a person is freed from sin, reborn as a child of God, made a member of Christ and his Church, and given a share in the Holy Spirit. It marks a Christian permanently, so it is received only once.",
    explanation: [
      "The rite: the essential sign is immersion in water, or water poured three times over the head, with the invocation of the Trinity (CCC 1239–1240). The word “baptize” comes from the Greek for “plunge”: going down into the water and rising signifies dying and rising with Christ (CCC 1214; Romans 6:3–4). The very early Christian manual called the Didache already allows pouring when there is not enough water for immersion.",
      "What it does: Baptism forgives original sin and all personal sins; it makes the baptized a “new creature,” an adopted child of God, a member of the Church, and a sharer in Christ's priesthood (CCC 1263–1268). Some effects of sin, such as illness, death, and the inclination to sin, remain as a lifelong struggle (CCC 1264).",
      "Scripture: Jesus told Nicodemus that entry into God's kingdom requires being born again of water and the Spirit (John 3:5), and he sent the apostles to baptize all nations (Matthew 28:19). On Pentecost, Peter urged the crowd to repent and to be baptized, each of them, in the name of Jesus Christ so that their sins would be forgiven (Acts 2:38).",
      "Water and the Spirit: Karlo Broussard argues that Jesus' words to Nicodemus echo Ezekiel 36, where God promises to sprinkle clean water on his people and give them a new heart and his own Spirit, which is why Jesus expects a teacher of Israel to understand him (John 3:10; Ezekiel 36:25–27) [cite:video-broussard-baptism-saves]. Many Protestant interpreters, though not all, read “water” in John 3:5 differently, for example as natural birth or as an image for the Spirit's cleansing. The Church reads it as Baptism (CCC 1215, 1257), as Christians did early on: around 155, Justin Martyr cited Jesus' words about being born again when describing Baptism (First Apology 61).",
      "Who baptizes: ordinarily a bishop, priest, or deacon. In an emergency anyone, even someone not baptized, can baptize by pouring water and saying the Trinitarian words with the intention of doing what the Church does (CCC 1256, 1284).",
      "Is it necessary? The Church teaches that Baptism is necessary for salvation for those who have heard the Gospel and could ask for it, and it knows no other sure means. But “God has bound salvation to the sacrament of Baptism, but he himself is not bound by his sacraments”: those who die for the faith, catechumens who die before Baptism, and others who sincerely seek God without knowing the Church can be saved (CCC 1257–1260). Children who die without Baptism are entrusted to God's mercy, with hope (CCC 1261).",
      "Other Christians: Baptism with water in the name of the Trinity is recognized by the Catholic Church wherever it is validly given, and it unites all the baptized in a real, though imperfect, communion (CCC 1271).",
      "Only a symbol? Scripture speaks of Baptism as doing something: Peter writes that baptism now saves us, not by washing dirt from the body but as an appeal to God for a clean conscience, through the resurrection of Jesus Christ (1 Peter 3:21), and Ananias tells Paul to be baptized and have his sins washed away, calling on the Lord's name (Acts 22:16). Some Protestants read 1 Peter 3:21 as saying that the believer’s “appeal” of faith, not the water, is what saves. Catholics answer that Peter attributes the saving to Baptism received in faith, and that its power comes from Christ’s resurrection, not from water as such (CCC 1257, 1263).",
      "Arranging a child's Baptism: contact your parish, ideally during pregnancy or soon after the birth. Church law asks parents to have infants baptized within the first few weeks, and to approach the pastor soon after the birth, or even before it, to request the sacrament and be prepared for it (canon 867 §1). Parents and godparents are to be instructed in the meaning of Baptism and its obligations (canon 851), so parishes usually ask them to attend a preparation session. A child in danger of death is to be baptized without delay (canon 867 §2).",
      "Godparents: a child may have one godparent or two, one man and one woman (canon 873). A godparent must normally be at least sixteen, a Catholic who has been confirmed and has received the Eucharist and who leads a life of faith, and not the child's mother or father (canon 874 §1). A baptized Christian of another church may take part only as a Christian witness, together with a Catholic godparent (canon 874 §2). Godparents should be firm believers, ready to help the child live as a Christian (CCC 1255).",
      "Adults: an unbaptized adult prepares through the catechumenate, the Order of Christian Initiation of Adults (OCIA), and is normally baptized, confirmed, and receives first Communion at the Easter Vigil (canon 851; CCC 1232–1233). Start by contacting a parish; see What is OCIA?",
      "Church law and parish practice: the points above come from the Church's universal law. Class schedules, forms, dates, and paperwork, such as a letter showing that a godparent is a practicing Catholic, are set by each parish and diocese, so ask your parish what it needs.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1213", url: ccc("__P3G") },
        { paragraphs: "1214–1216", url: ccc("__P3H") },
        { paragraphs: "1232–1233, 1239–1240", url: ccc("__P3J") },
        { paragraphs: "1256", url: ccc("__P3L") },
        { paragraphs: "1257–1261", url: ccc("__P3M") },
        { paragraphs: "1262–1274", url: ccc("__P3N") },
        { paragraphs: "1275–1284", url: ccc("__P3O") },
      ],
      scripture: [
        { passage: "John 3:5", url: bible("john/3") },
        { passage: "Matthew 28:19", url: bible("matthew/28") },
        { passage: "Acts 2:38", url: bible("acts/2") },
        { passage: "Romans 6:3–4", url: bible("romans/6") },
        { passage: "1 Peter 3:18–22", url: bible("1peter/3") },
        { passage: "Acts 22:16", url: bible("acts/22") },
      ],
      documents: ["canon-law-sacraments"],
    },
    resources: ["video-cc-baptism", "didache", "ca-baptism-symbol-broussard", "video-broussard-baptism-saves", "justin-first-apology", "video-broussard-immersion", "vid-what-does-baptism-do"],
    related: ["infant-baptism", "confirmation", "seven-sacraments", "mass-holy-water", "how-to-become-catholic", "what-is-ocia"],
  },
  {
    slug: "infant-baptism",
    title: "Infant Baptism",
    question: "Why do Catholics baptize babies?",
    alsoKnownAs: ["Paedobaptism", "Baptizing children", "Believer's baptism"],
    category: "sacraments",
    keywords: ["infant baptism", "baptize babies", "child baptism", "can a baby have faith", "household baptism", "believer's baptism", "Baptist", "age of accountability", "godparents", "why not wait"],
    summary:
      "Catholics baptize babies because Baptism is a free gift of God's grace that does not depend on anything the person has done, and because children, too, need the new life it gives. Infants are baptized in the faith of the Church, with parents and godparents promising to raise them in that faith. The Church has done this since at least the second century, and probably from the apostles' time.",
    explanation: [
      "A gift, not an achievement: the Catechism says the “sheer gratuitousness of the grace of salvation is particularly manifest in infant Baptism.” Parents who give their children food and care before the children can ask for it also give them the life of grace (CCC 1250–1251).",
      "Whose faith? Baptism is always a sacrament of faith. A baby cannot yet make a personal act of faith, so the child is baptized in the faith of the Church, which the parents and godparents profess and promise to hand on (CCC 1253, 1282). Faith must then grow after Baptism, for children and adults alike (CCC 1254–1255).",
      "Scripture: the New Testament mostly describes converts, adults who heard the apostles' preaching. But it also records whole households being baptized: Lydia together with her household (Acts 16:15), and the jailer at Philippi, who was baptized at once along with everyone in his family (Acts 16:33). Peter told the crowd at Pentecost that God's promise belongs to them and to their children (Acts 2:39). Whether those households included infants is not stated; the Catechism says it is “quite possible” (CCC 1252).",
      "History: there is explicit testimony to infant Baptism from the second century on (CCC 1252). The Church's 1980 instruction on infant Baptism notes that Origen and St. Augustine called it a tradition received from the apostles, and that the third-century Apostolic Tradition instructs, “First baptize the children.” Some early writers, notably Tertullian, advised waiting (Pastoralis Actio 4–5).",
      "Other Christians: many Protestant churches also baptize infants, while Baptists and many evangelical and Pentecostal churches baptize only believers. Catholics share with them the conviction that faith and Baptism belong together; their views and the Catholic responses are set out below.",
      "An early council: in the 250s, St. Cyprian and a council of sixty-six bishops answered a bishop who thought newborns should wait until the eighth day: “we all rather judge that the mercy and grace of God is not to be refused to any one born of man” (Letter to Fidus, Epistle 58).",
      "Arranging a Baptism: for the practical steps, including contacting the parish, preparation, and choosing godparents, see What is Baptism?",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1250–1255", url: ccc("__P3K") },
        { paragraphs: "1282", url: ccc("__P3O") },
      ],
      scripture: [
        { passage: "Acts 2:38–39", url: bible("acts/2") },
        { passage: "Acts 16:15, 33", url: bible("acts/16") },
        { passage: "Mark 10:13–16", url: bible("mark/10") },
        { passage: "Colossians 2:11–12", url: bible("colossians/2") },
      ],
      documents: ["pastoralis-actio", "canon-law-sacraments"],
    },
    resources: ["ca-early-infant-baptism", "cyprian-letter-fidus", "video-schmitz-infant-baptism", "video-staples-infant-baptism", "vid-is-infant-baptism-biblical-circumcision-and-the"],
    related: ["baptism", "confirmation", "catechumen-or-candidate", "are-catholics-christians", "raising-children-in-faith"],
    debate: {
      catholicPosition: {
        summary:
          "The Church baptizes infants because Baptism is a free gift of God's grace that children need too. They are baptized in the faith of the Church, which their parents and godparents profess and promise to hand on, and that faith must then grow. The practice is attested from at least the second century (CCC 1250–1255).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Baptists and many evangelical and Pentecostal Christians hold that baptism should follow a personal profession of faith. The Baptist Faith and Message (2000) defines baptism as “the immersion of a believer in water,” an act of obedience symbolizing the believer's faith in a crucified, buried, and risen Savior. Since an infant cannot yet believe, they baptize only those old enough to profess faith.",
          variations:
            "Protestants are divided on this question. Lutheran, Reformed, Anglican, and Methodist churches baptize infants. The Augsburg Confession teaches “that children are to be baptized” (Article IX), and the Westminster Confession that “the infants of one, or both, believing parents, are to be baptized” (28.4).",
          arguments: [
            {
              claim: "In the New Testament, people believed first and then were baptized.",
              response:
                "Catholics agree that adults come to Baptism through faith, and the New Testament mostly describes converts. It also records whole households being baptized (Acts 16:15, 33), and Peter says God's promise is for his hearers and for their children (Acts 2:39). Whether those households included infants is not stated; the Catechism calls it “quite possible” (CCC 1252).",
              authority: "apologetic-argument",
            },
            {
              claim: "Baptism is a symbol of a believer's own faith, so it cannot mean anything for someone who cannot yet believe.",
              response:
                "Catholics hold that Baptism is first God's action, not ours: Paul says God saved us through the washing of new birth and the renewal the Holy Spirit gives (Titus 3:5). “The sheer gratuitousness of the grace of salvation is particularly manifest in infant Baptism” (CCC 1250). The child is baptized in the faith of the Church (CCC 1253).",
              authority: "doctrine",
            },
            {
              claim: "Infant baptism produces people who are baptized but never come to personal faith.",
              response:
                "Catholics share this concern. The Church teaches that faith must grow after Baptism and that parents and godparents take on the duty of helping it grow (CCC 1254–1255). The remedy the Church proposes is formation in faith, not withholding the gift.",
              authority: "pastoral-reflection",
            },
          ],
          sources: ["baptist-faith-message", "augsburg-confession", "westminster-confession"],
        },
      ],
    },
  },
  {
    slug: "confirmation",
    title: "Confirmation",
    question: "What is Confirmation?",
    alsoKnownAs: ["Chrismation", "Sacrament of Confirmation", "Be sealed with the Gift of the Holy Spirit"],
    category: "sacraments",
    keywords: ["confirmation", "confirmed", "chrism", "anointing", "laying on of hands", "confirmation name", "sponsor", "gifts of the Holy Spirit", "age of confirmation", "bishop", "Pentecost", "seal of the Spirit", "is Confirmation biblical", "gifts of the Holy Spirit", "seven gifts", "chrism", "chrismation", "Confirmation sponsor", "Confirmation name", "Isaiah 11"],
    summary:
      "Confirmation completes the grace of Baptism. Through the laying on of hands and the anointing with sacred oil called chrism, the baptized receive the Holy Spirit in a special way, as the apostles did at Pentecost, and are strengthened to live and share their faith as witnesses to Christ. Like Baptism, it marks a person permanently and is received only once.",
    explanation: [
      "The rite: in the Latin Church, the bishop anoints the forehead with chrism while laying on his hand and saying, “Be sealed with the Gift of the Holy Spirit” (CCC 1300). The anointing recalls the name “Christian,” which means “anointed,” like Christ himself (CCC 1289).",
      "Scripture: when Samaria accepted the Gospel, the apostles sent Peter and John, who prayed for the new believers, laid their hands on them, and the believers received the Holy Spirit (Acts 8:14–17). The Church sees in this laying on of hands the origin of the sacrament (CCC 1288).",
      "What it does: Confirmation roots us more deeply as children of God, unites us more firmly to Christ, increases the gifts of the Holy Spirit, binds us more closely to the Church, and gives special strength to spread and defend the faith (CCC 1303). Christian initiation is incomplete without Confirmation and the Eucharist (CCC 1306).",
      "When: in the Eastern Churches, including Eastern Catholic Churches, the priest confirms (“chrismates”) immediately after Baptism, even for infants, with chrism consecrated by the bishop. In the Latin Church, Confirmation is ordinarily given by the bishop at about the age of discretion, unless the bishops' conference sets another age (CCC 1290, 1312–1313, 1318; canon 891). Ages and the order of the sacraments therefore vary from diocese to diocese. Adults becoming Catholic are usually confirmed by the priest who receives them, at the same celebration (CCC 1312).",
      "Preparing: a candidate who has reached the age of reason should profess the faith, be in the state of grace, want to receive the sacrament, and be ready to be Christ's disciple and witness (CCC 1319). It is not a graduation: grace given in Baptism “does not need ‘ratification’ to become effective,” and spiritual maturity is not a matter of age (CCC 1308).",
      "The Spirit promised in the Old Testament: the prophets announced that the Spirit of the Lord would rest on the Messiah, a Spirit bringing wisdom and understanding, counsel and strength, knowledge and the fear of the Lord (Isaiah 11:2). Christian tradition draws from this passage the seven gifts of the Holy Spirit: wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord (CCC 1831). The Spirit given to the Messiah was to be shared with the whole messianic people, as Joel foretold and Peter proclaimed at Pentecost (CCC 1286–1287; Acts 2:16–18).",
      "Is Confirmation biblical? Besides the Samaritans in Acts 8, Paul baptized disciples at Ephesus, and when he laid his hands on them the Holy Spirit came upon them (Acts 19:6). In both cases the laying on of hands follows Baptism and is distinct from it. The Letter to the Hebrews counts teaching about baptisms and the laying on of hands among the foundations of Christian instruction (Hebrews 6:1–2). The Church recognizes this imposition of hands as the origin of Confirmation (CCC 1288). Many Protestants read these passages as unique to the apostolic age; Catholics note that Hebrews treats the laying on of hands as part of ordinary, basic instruction.",
      "Anointing: “very early,” anointing with perfumed oil called chrism was added to the laying on of hands (CCC 1289). The name “Christian” means “anointed one,” after Christ, whom God anointed with the Holy Spirit and with power (Acts 10:38). Around 200, Tertullian described the newly baptized being “anointed with a blessed unction,” after which “the hand is laid on us, invoking and inviting the Holy Spirit” (On Baptism 7–8). Around 350, St. Cyril of Jerusalem taught that the consecrated chrism “is no more simple ointment... but it is Christ's gift of grace” (Mystagogical Lecture 3.3).",
      "East and West: in the early centuries Confirmation was usually celebrated together with Baptism (CCC 1290). The Eastern Churches kept this unity: the priest chrismates immediately after Baptism, with chrism consecrated by the bishop. In the West, the wish to reserve the completion of Baptism to the bishop led to Confirmation being celebrated later (CCC 1290–1292). Both practices are legitimate: the Eastern practice emphasizes the unity of Christian initiation, the Western the newly confirmed person's bond with the bishop and the apostolic Church (CCC 1292).",
      "Preparation in practice: preparation should lead to “a more intimate union with Christ and a more lively familiarity with the Holy Spirit” (CCC 1309). Candidates should be in the state of grace, so going to Confession beforehand is recommended (CCC 1310). A sponsor helps the candidate, ideally one of the baptismal godparents (CCC 1311). Adults usually receive Confirmation at the Easter Vigil with Baptism or reception into full communion; for young people, the age and program are set by the diocese and parish, so ask your parish.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1285", url: ccc("__P3P") },
        { paragraphs: "1286–1292", url: ccc("__P3Q") },
        { paragraphs: "1300", url: ccc("__P3R") },
        { paragraphs: "1302–1305", url: ccc("__P3S") },
        { paragraphs: "1306–1311", url: ccc("__P3T") },
        { paragraphs: "1312–1314", url: ccc("__P3U") },
        { paragraphs: "1315–1321", url: ccc("__P3V") },
        { paragraphs: "1831", url: ccc("__P67") },
      ],
      scripture: [
        { passage: "Acts 8:14–17", url: bible("acts/8") },
        { passage: "Acts 2:1–4", url: bible("acts/2") },
        { passage: "Isaiah 11:1–3", url: bible("isaiah/11") },
        { passage: "Acts 19:1–7", url: bible("acts/19") },
        { passage: "Hebrews 6:1–2", url: bible("hebrews/6") },
      ],
      documents: ["canon-law-eucharist"],
    },
    resources: ["video-cc-confirmation", "loyola-seven-sacraments", "ca-confirmation-tract", "tertullian-on-baptism", "cyril-mystagogic-3", "video-ascension-confirmation-effects"],
    related: ["who-is-the-holy-spirit", "baptism", "seven-sacraments", "how-to-become-catholic", "gifts-of-the-holy-spirit"],
  },
  {
    slug: "what-is-the-eucharist",
    core: 4,
    title: "The Eucharist",
    question: "What is the Eucharist?",
    alsoKnownAs: ["Holy Communion", "Blessed Sacrament", "Lord's Supper", "Breaking of the bread"],
    category: "sacraments",
    keywords: ["Eucharist", "what does Eucharist mean", "thanksgiving", "Holy Communion", "Blessed Sacrament", "Lord's Supper", "breaking of bread", "source and summit", "sacrament of sacraments", "Last Supper", "Holy Sacrifice", "why is the Eucharist important", "Eucharist and the poor", "Eucharist and unity", "medicine of immortality", "viaticum", "effects of Communion"],
    summary:
      "The Eucharist is the sacrament of Christ's Body and Blood, which Jesus instituted at the Last Supper. Celebrated at every Mass, it is at once a memorial of his death and Resurrection, the sacramental offering of his one sacrifice, and a sacred meal in which Catholics receive Christ himself. The Church calls it “the source and summit of the Christian life,” because it contains Christ, the whole good of the Church.",
    explanation: [
      "The names: “Eucharist” comes from the Greek word for thanksgiving. It is also called the Lord's Supper, the Breaking of Bread, the Holy Sacrifice, Holy Communion, the Most Blessed Sacrament, and Holy Mass, and each name brings out an aspect of it (CCC 1328–1332).",
      "Christ is truly present: Catholics believe that by the consecration the bread and wine become the Body and Blood of Christ, so that he is present whole and entire under their appearances. This is a dogma of faith, taught by the Council of Trent (CCC 1374–1376). Catholics base it on Jesus' words in John 6 and at the Last Supper, and on the faith of the Church from the beginning. This is explained in “What is the Real Presence?” and “What happens at the consecration?”",
      "A sacrifice: the Eucharist makes present the one sacrifice Christ offered on the cross, without repeating it. Christ does not die again: the cross and the Mass are one sacrifice, and “only the manner of offering is different” (CCC 1367). This is explained in “Is the Mass a sacrifice?”",
      "A meal of communion: Jesus said that whoever eats his flesh and drinks his blood abides in him, and he in that person (John 6:56). Communion deepens our union with Christ, separates us from sin, and unites us more closely to the Church (CCC 1391–1396). St. Paul wrote that because there is one loaf, all who share it, though many, become one body (1 Corinthians 10:17).",
      "It completes Christian initiation: those baptized and confirmed take part in the Lord's own sacrifice with the whole community (CCC 1322). All the other sacraments are ordered to it (CCC 1324).",
      "One gift, many aspects: thanksgiving, memorial, sacrifice, presence and communion are not separate things but aspects of one gift. The Catechism describes the Eucharist as thanksgiving and praise to the Father, the sacrificial memorial of Christ and his Body, and the presence of Christ by the power of his word and of his Spirit (CCC 1358). It calls the Mass “at the same time, and inseparably, the sacrificial memorial” and the sacred banquet of communion (CCC 1382). Thomas Aquinas noted that the sacrament looks to the past as a sacrifice, to the present as communion, the unity of the Church, and to the future as viaticum, food for the way to heaven (Summa Theologiae III, q. 73, a. 4).",
      "Source and summit: the Second Vatican Council called the Eucharistic sacrifice the fount and apex of the whole Christian life (Lumen Gentium 11), words the Catechism gives as “the source and summit of the Christian life” (CCC 1324). St. John Paul II began his encyclical on the Eucharist with the words “The Church draws her life from the Eucharist,” and called it not one gift among many but “the gift par excellence” (Ecclesia de Eucharistia 1, 11).",
      "God's love first: the Eucharist begins with what God has done, not with what we do. John introduces the Last Supper by saying that Jesus, “having loved his own who were in the world, he loved them unto the end” (John 13:1, Douay-Rheims). The Eucharist is first of all thanksgiving to the Father for creation, redemption and sanctification (CCC 1360), and it is Christ himself, the high priest of the new covenant, who offers it through the ministry of priests (CCC 1410).",
      "Food for the journey: Thomas Aquinas wrote that this sacrament does for the spiritual life “all that material food does for the bodily life” (Summa Theologiae III, q. 79, a. 1; compare CCC 1392). As food restores lost strength, Communion strengthens charity, which tends to weaken in daily life (CCC 1394).",
      "One body: Communion with Christ is never only private. The Catechism teaches that “the Eucharist makes the Church” (CCC 1396), and St. Augustine called it a “sign of unity” and a “bond of charity” (Tractates on John 26.13; compare CCC 1398). He taught that the whole redeemed community is offered to God, and that this is the sacrifice of Christians, “we, being many, are one body in Christ,” which the Church celebrates in the sacrament of the altar (City of God 10.6). Ignatius of Antioch urged Christians to “have but one Eucharist” (Philadelphians 4). On the divisions among Christians at the Lord's table, see “Who can receive Communion?”",
      "Committed to the poor: the Catechism teaches that the Eucharist commits us to the poor, quoting St. John Chrysostom: “You have tasted the Blood of the Lord, yet you do not recognize your brother” (CCC 1397). Paul rebuked the Corinthians because at their gatherings some went hungry while others had plenty, shaming those who had nothing (1 Corinthians 11:20–22). Justin Martyr describes a collection at the Sunday Eucharist for orphans, widows, the sick, prisoners and strangers (First Apology 67). And where the other Gospels tell of the institution of the Eucharist, John tells of the washing of the feet, which St. John Paul II saw as presenting Jesus as “the teacher of communion and of service” (John 13:1–17; Ecclesia de Eucharistia 20).",
      "Eternal life: Jesus promised that whoever eats his flesh and drinks his blood has eternal life and will be raised on the last day (John 6:54). Ignatius of Antioch called the one bread “the medicine of immortality, and the antidote to prevent us from dying” (Letter to the Ephesians, chapter 20), and Irenaeus argued that our bodies, nourished by the Eucharist, “are no longer corruptible” but share the hope of the resurrection (Against Heresies 4.18.5). The Church calls the Eucharist a pledge of the glory to come (CCC 1402–1405).",
      "How the Church teaches it: the Real Presence and the sacrifice of the Mass were solemnly defined at the Council of Trent (Sessions 13 and 22), and the Catechism gathers the Church's teaching in paragraphs 1322–1419. How Christians of the first centuries spoke of the Eucharist is set out in “What did the early Christians believe about the Eucharist?”, and its roots in Israel's Scriptures in “Where is the Mass in the Bible?”",
      "For your life: the Eucharist is not reserved for experts. Catholics are invited to take part in Sunday Mass, to receive Communion when they are prepared, and to pray before the Blessed Sacrament; anyone is welcome at Mass and at Eucharistic adoration. See “What happens during Mass?”, “Why do Catholics go to Mass every Sunday?”, “How do I receive Communion?” and “What is Eucharistic Adoration?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1322–1323", url: ccc("__P3W") },
        { paragraphs: "1324–1327", url: ccc("__P3X") },
        { paragraphs: "1328–1332", url: ccc("__P3Y") },
        { paragraphs: "1358–1360, 1366–1367, 1374–1376", url: ccc("__P41") },
        { paragraphs: "1382, 1391–1398", url: ccc("__P42") },
        { paragraphs: "1402–1405", url: ccc("__P43") },
        { paragraphs: "1406–1419", url: ccc("__P44") },
      ],
      scripture: [
        {
          passage: "Luke 22:14–20",
          url: bible("luke/22"),
          note: "Luke presents the Last Supper as a Passover meal. Jesus gives the bread as his body given for his disciples and the cup as the new covenant in his blood, and tells them to do this in memory of him. This is explicit New Testament teaching: Jesus instituted the Eucharist in the setting of Passover.",
        },
        {
          passage: "John 6:51–58",
          url: bible("john/6"),
          note: "Near Passover, after feeding the crowd, Jesus says that the bread he will give is his flesh for the life of the world, and that whoever eats his flesh and drinks his blood has eternal life. Catholics read these verses as his promise of the Eucharist; some Protestant interpreters read them as a figure for believing in him.",
        },
        {
          passage: "1 Corinthians 10:16–17",
          url: bible("1corinthians/10"),
          note: "Paul calls the cup and the bread a participation in Christ's blood and body, and draws the consequence: one loaf, one body. He writes to warn against sharing in pagan sacrifices, so the passage joins the Eucharist, communion with Christ and the unity of the Church.",
        },
        {
          passage: "1 Corinthians 11:17–34",
          url: bible("1corinthians/11"),
          note: "The earliest written account of the Last Supper comes inside a rebuke: at the Corinthians' gatherings the poor went hungry while others ate and drank. Paul hands on what he received from the Lord and insists that the Supper be celebrated in a way that matches its meaning.",
        },
        {
          passage: "John 13:1–17",
          url: bible("john/13"),
          note: "John tells of the Last Supper without the words over the bread and cup; instead Jesus washes his disciples' feet and tells them to do the same. Catholic teaching reads the two together: the Eucharist and humble service come from the same love.",
        },
      ],
      documents: ["sacrosanctum-concilium", "ecclesia-de-eucharistia", "sacramentum-caritatis", "usccb-real-presence"],
    },
    resources: ["video-cc-eucharist-101", "ca-christ-in-the-eucharist", "video-barron-real-presence", "video-pitre-passover-last-supper", "video-pitre-john-6", "aquinas-summa-iii-q73", "augustine-tractate-26-john", "augustine-city-of-god-10", "ignatius-ephesians"],
    related: ["real-presence", "mass-as-sacrifice", "who-can-receive-communion", "what-happens-at-mass", "mass-communion", "thanking-god-for-blessings", "fathers-on-the-eucharist", "eucharistic-adoration", "mass-in-scripture", "why-go-to-mass-on-sunday", "how-to-receive-communion"],
  },
  {
    slug: "real-presence",
    core: 3,
    title: "The Real Presence",
    question: "What is the Real Presence of Jesus in the Eucharist?",
    alsoKnownAs: ["Transubstantiation", "Eucharistic presence"],
    category: "sacraments",
    keywords: [
      "Eucharist",
      "Communion",
      "Holy Communion",
      "host",
      "bread and wine",
      "body and blood",
      "transubstantiation",
      "Real Presence",
      "is it a symbol",
      "Blessed Sacrament",
      "adoration",
      "tabernacle",
      "Lord’s Supper",
      "John 6",
      "substance and accidents",
      "substance and appearances",
      "body blood soul and divinity",
      "concomitance",
      "consubstantiation",
      "sacramental union",
      "Orthodox Eucharist",
      "Berengar",
            "can science test the Eucharist",
      "why does it still look like bread",
    ],
    summary:
      "Catholics believe that in the Eucharist the bread and wine truly become the Body and Blood of Jesus Christ, not merely a symbol of him. Although they still look and taste like bread and wine, Christ himself is present, whole and entire: body, blood, soul, and divinity. This is why the Church calls the Eucharist “the source and summit of the Christian life.”",
    explanation: [
      "Jesus is present to his Church in many ways: in Scripture, in prayer, in the poor, and in all the sacraments (Sacrosanctum Concilium 7; Mysterium Fidei 35). But the Church teaches that he is present “most especially” in the Eucharist (CCC 1373). This presence is called “real” not because the others are unreal, but because it is presence in the fullest sense: Christ is “truly, really, and substantially” present (CCC 1374; Mysterium Fidei 39).",
      "What changes: the Church calls this change transubstantiation, a name the Council of Trent confirmed as fitting and proper (CCC 1376); the word was already in use at the Fourth Lateran Council in 1215. At the consecration, the whole substance of the bread and wine becomes the substance of Christ’s Body and Blood, while the appearances of bread and wine remain. Christ stays present as long as those appearances remain, and he is wholly present in every part.",
      "Why Catholics believe it: Catholics root this belief in the words of Jesus, who called himself the living bread come down from heaven and said that the bread he would give is his own flesh, given for the life of the world (John 6:51), and in his words at the Last Supper, when he called the bread his body given for his disciples (1 Corinthians 11:24). St. Paul warns that anyone who eats without recognizing the body of the Lord brings judgment on himself (1 Corinthians 11:29).",
      "Reverence: because Christ is present, Catholics genuflect toward the tabernacle, where the Eucharist is kept, spend time in prayer before it in adoration, and prepare carefully before receiving Communion.",
      "Substance and appearances: to explain the change, the Church uses an ordinary distinction. A thing's substance is what it is; its appearances (in older language, its accidents) are what can be seen, touched, tasted, weighed or measured. Normally the two go together. Catholics believe that at the consecration what the bread and wine are is changed into Christ's Body and Blood, while everything that can be perceived or measured stays as it was (CCC 1374, 1376). In plain words: what the bread and wine are is changed; how they look, feel and taste is not. Christ's many other ways of being present, in his word, in the Church at prayer, in the priest at Mass and in the poor, are real too (Sacrosanctum Concilium 7; Mysterium Fidei 35–39; Matthew 25:40).",
      "Not a physical change: transubstantiation is not a change that a microscope or a laboratory test could detect, and the Church does not claim that it is. A consecrated Host keeps every physical property of bread. Thomas Aquinas wrote that Christ's presence here “cannot be detected by sense, nor understanding, but by faith alone,” which rests on Christ's word (Summa Theologiae III, q. 75, a. 1; compare CCC 1381). Nor is Christ present as in a place: he is in the sacrament “not as in a place, but after the manner of substance,” and he is not moved about when the Host is moved (Summa Theologiae III, q. 76, a. 5–6). His presence is real, but it is sacramental, unlike any other kind of presence.",
      "Why the appearances remain: Christ gave himself under the signs of food and drink, and those signs remain, so that the sacrament still shows what it gives: nourishment, a shared meal, one bread for one body (1 Corinthians 10:17). When newly baptized Christians objected that they still saw bread, St. Ambrose replied that “the power of blessing is greater than that of nature, because by blessing nature itself is changed” (On the Mysteries 9.50). St. John Paul II called the Eucharist a mystery that “surpasses our understanding and can only be received in faith” (Ecclesia de Eucharistia 15).",
      "Whole and entire: the risen Christ is alive and cannot be divided, so he is wholly present under the appearance of bread, wholly present under the appearance of wine, and wholly present in every part of each; breaking the Host does not divide him (CCC 1377). The Council of Trent explained that the bread becomes his body “by the force of the words,” while his blood, soul and divinity are present with it by “natural connexion and concomitancy” (Session 13, ch. 3; compare Summa Theologiae III, q. 76, a. 1). So whoever receives under one kind alone receives Christ whole and entire (CCC 1390; Trent, Session 21, ch. 3), though Communion under both kinds is a fuller sign (CCC 1390).",
      "Doctrine and explanation: the Church distinguishes what it teaches from the philosophy used to explain it. Trent defined the change of the whole substance and called the word transubstantiation fitting and proper; theologians commonly note that it did not thereby make any one philosophical system an article of faith. St. Paul VI wrote that the Church's formulas express concepts not tied to one culture, “or to a certain level of scientific progress, or to one or another theological school” (Mysterium Fidei 24). He also taught that the consecrated bread and wine take on a new meaning and purpose, but only because their substance is changed; explanations that speak only of a new meaning or purpose (“transignification” or “transfinalization”) are not enough (Mysterium Fidei 11, 46).",
      "The blood of the covenant: at Sinai, Moses sealed God's covenant with sacrificial blood, sprinkling the people and calling it the blood of the covenant the Lord had made with them (Exodus 24:8). At the Last Supper, Jesus echoes those words over the cup, calling it his blood of the covenant, poured out for many (Mark 14:24).",
      "The Jewish roots: Brant Pitre points out that the Passover was not complete when the lamb was killed; the people had to eat it (Exodus 12:8), and Paul calls Christ the Passover lamb who has been sacrificed (1 Corinthians 5:7). Pitre also notes the Jewish hope that the Messiah would bring back the manna, and argues that, to Jewish Christians, if the old manna was miraculous bread from heaven, the bread Jesus promises in its place cannot be a mere symbol, or the old would be greater than the new (John 6:49–51) [cite:pitre-jewish-roots-mass].",
      "John 6 in context: many Protestant interpreters read the Bread of Life discourse as a call to believe, noting that Jesus first says that whoever comes to him will never hunger and whoever believes in him will never thirst (John 6:35). Catholics read the second half (John 6:51–58) as moving from believing in him to eating his flesh and drinking his blood, words his hearers understood literally (John 6:52); soon afterwards many disciples left him (John 6:66). Paul calls the cup a sharing in Christ's blood and the bread a sharing in his body (1 Corinthians 10:16).",
      "Believing and eating: John 6 holds both together. Jesus says that the work God asks is to believe in the one he sent (John 6:29) and that whoever believes has eternal life (John 6:47); then he says that whoever eats his flesh and drinks his blood has eternal life and will be raised on the last day (John 6:54), the same promise he made to those who believe (John 6:40). Catholics do not set these against each other: faith comes first, and in the Eucharist believers receive the one in whom they believe. The New American Bible's notes suggest that up to verse 50 the bread of life stands for God's revelation in Jesus, and that from verse 51 the Eucharist becomes the main theme.",
      "Not one word alone: some writers point out that from verse 54 John uses a Greek verb for eating that originally meant to munch or gnaw. The New American Bible's notes grant that this may be part of John's emphasis on the reality of Jesus' flesh and blood, but add that the verb later became the ordinary Greek word for eating. A single word does not settle the question either way. The Catholic reading rests on the passage as a whole, on the Last Supper and Paul, and on how the early Church understood them.",
      "Who walked away, and why: many disciples found Jesus' teaching hard and left him (John 6:60, 66). Catholics often read this as a reaction to his words about his flesh and blood; the New American Bible's notes suggest that these verses look back more to the first part of the discourse and to his claim to have come down from heaven. Either way, Catholics point out, Jesus did not call them back by explaining that he spoke only of a symbol. He asked the Twelve whether they too would leave, and Peter answered that Jesus has the words of eternal life (John 6:67–68).",
      "At the Last Supper and in Paul: Matthew, Mark, Luke and Paul all report that Jesus said over the bread that it was his body, and over the cup that it was his blood of the covenant (Matthew 26:26–28; Mark 14:22–24; Luke 22:19–20; 1 Corinthians 11:23–25). Paul's account is the earliest written. He calls the cup a participation in Christ's blood and the bread a participation in his body (1 Corinthians 10:16), and warns that whoever eats and drinks unworthily will have to answer for the body and blood of the Lord (1 Corinthians 11:27). The New American Bible's notes read “discerning the body” as grasping the meaning of Jesus' death and the unity it demands; Catholic teaching also sees in it reverence for the Lord's body in the sacrament (CCC 1385).",
      "The belief and the word: the conviction that the Eucharist is Christ's body and blood is attested from the early second century (see “What did the early Christians believe about the Eucharist?”). The technical term came later. The Fourth Lateran Council (1215) already used it, teaching that the bread is transubstantiated into the body by divine power, and the Council of Trent (1551) declared the change “suitably and properly called Transubstantiation” (Session 13, ch. 4; compare CCC 1376). The word names what changes, the substance, while the appearances of bread and wine remain (CCC 1374, 1376). Trent defined this solemnly, condemning anyone who denies the conversion of the whole substance of the bread and wine (Session 13, canon 2).",
      "Medieval debates: (This paragraph summarizes historical evidence, not Church teaching.) In the ninth century, at the abbey of Corbie, Paschasius Radbertus taught that after the consecration the bread and wine are the real body and blood of Christ, while Ratramnus, a monk of the same abbey, wrote of them in a symbolic sense. In the eleventh century Berengar of Tours took up Ratramnus's view, arguing that the other was contrary to Scripture, the Fathers and reason. He was condemned at several councils between 1050 and 1080, and at Rome in 1059 was made to sign a statement that Britannica describes as extreme [cite:britannica-berengar]. These controversies pressed the Church to say carefully what changes and what does not, rejecting both a merely symbolic reading and a crudely physical one, and led to the language of the Fourth Lateran Council in 1215.",
      "Thomas Aquinas: in the thirteenth century Aquinas gave the explanation the Church has most often used. The whole substance of the bread is changed into the whole substance of Christ's body, a change that “can be called ‘transubstantiation’” (Summa Theologiae III, q. 75, a. 4). The appearances remain without their former substance (q. 77, a. 1), and Christ is present after the manner of substance, not as in a place (q. 76, a. 5). Aquinas's account is a theological explanation of the doctrine, not the doctrine itself.",
      "The Reformation and Trent: the Reformers rejected transubstantiation and the sacrifice of the Mass but disagreed among themselves about Christ's presence, as the positions below show. The Council of Trent replied in 1551 that Christ is “truly, really, and substantially contained” in the sacrament, and condemned the view that he is present “only therein as in a sign, or in figure, or virtue” (Session 13, ch. 1 and canon 1). It taught that the whole substance of the bread and wine is converted, a change fittingly called transubstantiation (ch. 4 and canon 2), and that Christ present in the sacrament is to be given “the worship of latria, which is due to the true God” (ch. 5).",
      "Other Christians: nearly all Christians agree that Christ commanded the Eucharist and that it unites believers to him; they differ on how he is present. The Orthodox Churches, like the Catholic Church, believe that the bread and wine truly become his Body and Blood. So do the Oriental Orthodox Churches, among them the Coptic, Syriac, Armenian, Ethiopian and Malankara Churches; a Coptic bishop, Mettaous, writes that in the Eucharist the believer “eats the Holy Body and Precious Blood of Jesus Christ” [cite:coptic-eucharist-mettaous]. Lutherans confess his true bodily presence but reject transubstantiation. Reformed Christians teach a real but spiritual feeding on Christ by faith; Anglicans hold a range of views; Baptists and other memorialist traditions see the Supper as a symbolic act of remembrance. Not all Protestants, then, regard the Eucharist as merely symbolic. Each position is set out below in its own words.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1324", url: ccc("__P3X") },
        { paragraphs: "1373–1381", url: ccc("__P41") },
        { paragraphs: "1385, 1390", url: ccc("__P42") },
        { paragraphs: "1413", url: ccc("__P44") },
      ],
      scripture: [
        {
          passage: "John 6:22–71",
          url: bible("john/6"),
          note: "The Bread of Life discourse, set near Passover after the feeding of the crowd. Jesus first calls for faith in him as the bread from heaven, then speaks of eating his flesh and drinking his blood. Catholics read the whole as his promise of the Eucharist; many Protestants read it as a call to believe. The New American Bible's notes see the Eucharist coming to the fore from verse 51.",
        },
        {
          passage: "Luke 22:14–20",
          url: bible("luke/22"),
          note: "At a Passover meal Jesus calls the bread his body given for his disciples and the cup the new covenant in his blood, and tells them to do this in memory of him. That he instituted the Eucharist is explicit in the New Testament; how his words are to be understood is where Christians differ.",
        },
        {
          passage: "1 Corinthians 11:23–29",
          url: bible("1corinthians/11"),
          note: "Paul's account, the earliest in writing, handed on as received from the Lord. Eating and drinking unworthily makes one answerable for the Lord's body and blood. The New American Bible's notes read discerning the body as grasping the meaning of Jesus' death and the unity it demands; Catholic teaching also sees in it reverence for the Lord's body in the sacrament (CCC 1385).",
        },
        {
          passage: "Exodus 24:3–8",
          url: bible("exodus/24"),
          note: "At Sinai Moses seals the covenant with sacrificial blood, calling it the blood of the covenant, and the elders then eat and drink in God's presence. Jesus' words over the cup echo this scene, an explicit connection that presents his blood as sealing a new covenant.",
        },
        {
          passage: "Mark 14:22–24",
          url: bible("mark/14"),
          note: "Mark's account of the Supper. The New American Bible's notes explain that, within a Passover meal, Jesus' words express the offering of himself in anticipation of his death, and that the blood of the covenant alludes to Exodus 24.",
        },
        {
          passage: "1 Corinthians 10:16–17",
          url: bible("1corinthians/10"),
          note: "Paul calls the blessed cup a participation in Christ's blood and the broken bread a participation in his body. Catholics read this as real sharing in Christ, not only remembering him. Paul's point in context is that such communion rules out taking part in pagan sacrifices.",
        },
      ],
      documents: ["usccb-real-presence", "ecclesia-de-eucharistia", "mysterium-fidei", "st-trent-13", "lateran-iv-canons"],
    },
    resources: ["video-cc-real-presence", "video-bith-real-presence", "ca-christ-in-the-eucharist", "video-barron-real-presence", "pitre-jewish-roots-mass", "video-barron-really-truly-present", "video-akin-john-6-63", "video-godsplaining-eucharist-doctrine", "video-pitre-john-6", "st-summa-iii-q75", "st-summa-iii-q76", "aquinas-summa-iii-q77", "trent-session-21", "ambrose-on-the-mysteries", "britannica-berengar", "coptic-eucharist-mettaous"],
    related: ["what-is-the-eucharist", "mass-as-sacrifice", "mass-consecration", "what-happens-at-mass", "how-to-become-catholic", "fathers-on-the-eucharist", "eucharistic-adoration", "mass-in-scripture", "who-can-receive-communion"],
    debate: {
      catholicPosition: {
        summary:
          "In the Eucharist, Jesus Christ is truly, really, and substantially present, body and blood, soul and divinity, under the appearances of bread and wine. The Council of Trent taught that the whole substance of the bread and wine is changed into his Body and Blood, a change the Church “has fittingly and properly called transubstantiation” (CCC 1376).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants agree that Christ instituted the Lord's Supper and commanded his Church to celebrate it, and many speak of receiving Christ in it. Most reject transubstantiation, and they explain Christ's presence in different ways: from a true bodily presence to a spiritual presence received by faith to a memorial of his death.",
          variations:
            "The differences are large. Lutherans teach that “the Body and Blood of Christ are truly present” in the Supper (Augsburg Confession X) and that the bread and wine “are the true body and blood of Christ,” while rejecting transubstantiation (Smalcald Articles III.6). The Formula of Concord explains this “on account of the sacramental union,” a presence “not in a gross, carnal, Capernaitic, but in a supernatural, incomprehensible way” (Epitome VII; Solid Declaration VII.64); the Lutheran confessions do not use the word “consubstantiation,” which others have often applied to them. The Reformed teach that believers receive Christ “really, but spiritually,” by faith, and that his body is not “corporally or carnally” in the bread and wine (Westminster 29.7). The Heidelberg Catechism says that to eat Christ's body means to accept his death with a believing heart, and adds, “But it means more”: through the Holy Spirit believers are united more and more to his body (Q&A 76). John Calvin confessed of this mystery, “I rather feel than understand it” (Institutes 4.17.32). Anglicans differ widely among themselves; the Thirty-Nine Articles, a historic Anglican standard, reject transubstantiation and say that Christ's body is eaten “only after an heavenly and spiritual manner” (Article XXVIII). Baptists describe the Supper as “a symbolic act of obedience” in which the church memorializes Christ's death and anticipates his return (Baptist Faith and Message, VII).",
          arguments: [
            {
              claim: "Jesus spoke figuratively, as when he said “I am the gate” or “I am the vine.” “This is my body” means “This represents my body.”",
              response:
                "Catholics point to how Jesus answered those who took him literally in John 6. He did not soften his words but repeated them, saying that unless they ate the flesh of the Son of Man and drank his blood they would have no life in them (John 6:53), and many disciples turned back and stopped following him (John 6:66). Paul warns that whoever eats the bread unworthily will be held guilty of sinning against the body and blood of the Lord (1 Corinthians 11:27).",
              authority: "apologetic-argument",
            },
            {
              claim: "Jesus himself said that the flesh profits nothing (John 6:63), so he meant spiritual eating.",
              response:
                "In the same verse Jesus says that it is the Spirit who gives life and that his words are spirit and life. Catholics read this as contrasting a merely natural, unbelieving understanding with faith, not as denying his earlier words; he speaks of “the flesh,” not “my flesh.” The Church receives the Eucharist as a mystery accepted in faith (CCC 1381).",
              authority: "apologetic-argument",
            },
            {
              claim: "Transubstantiation depends on medieval philosophy that the Bible does not teach.",
              response:
                "The Church distinguishes the reality from the term. Belief that the Eucharist is Christ's body is witnessed long before the medieval period, for example by Ignatius of Antioch and Justin Martyr (see below). The Council of Trent taught that the change of substance is real and that transubstantiation is a fitting and proper name for it (CCC 1376).",
              authority: "doctrine",
            },
            {
              claim: "Augustine read John 6 figuratively, so the early Church did not believe in a real presence.",
              response:
                "Augustine did call the command to eat Christ's flesh a figure (On Christian Doctrine 3.16.24), and he insisted that the sacrament be “spiritually understood” (Exposition on Psalm 99, 8). But he also wrote that “in a certain manner the sacrament of Christ's body is Christ's body” (Letter 98.9), and that no one eats that flesh without first adoring it (Exposition on Psalm 99, 8). For the Fathers a sacramental sign was not the opposite of a real presence. See “What did the early Christians believe about the Eucharist?”",
              authority: "apologetic-argument",
            },
          ],
          sources: ["augsburg-confession", "smalcald-articles", "formula-of-concord-ep7", "formula-of-concord-sd7", "westminster-confession", "heidelberg-catechism", "calvin-institutes-4-17", "st-thirty-nine-articles", "baptist-faith-message"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Churches believe that the consecrated gifts are the true Body and Blood of Christ. In the catechism of the Orthodox Church in America, the Eucharist is “strictly understood as being the real presence of Christ, His true Body and Blood mystically present in the bread and wine,” offered to the Father and consecrated by the Holy Spirit. It is always given in both forms, and to all members of the Church, including baptized infants. The same source warns that explanations of how the change happens “often became too rationalistic,” and teaches that in Orthodoxy “what is real is not opposed to what is symbolical or mystical.”",
          variations:
            "Orthodox teaching has used different language at different times. The Synod of Jerusalem of 1672 (the Confession of Dositheus) used the Greek word for transubstantiation, metousiōsis, while declaring the manner of the change wholly incomprehensible except to God (Decree 17). The Orthodox Church in America's catechism, by contrast, does not use the term and speaks of the change of the gifts as a mystery.",
          arguments: [
            {
              claim: "Western theology made the mystery too rationalistic by explaining it with philosophical terms.",
              response:
                "Catholics agree that the Eucharist is a mystery received in faith that “surpasses our understanding” (Ecclesia de Eucharistia 15; CCC 1381). The Church uses “transubstantiation” to name what changes, not to explain how, and St. Paul VI taught that its formulas are not bound to any one theological school (Mysterium Fidei 24). Catholics and Orthodox share the faith that the gifts truly become Christ's Body and Blood.",
              authority: "doctrine",
            },
            {
              claim: "The gifts are changed by the invocation of the Holy Spirit (the epiclesis), not only by the words of institution.",
              response:
                "The Catholic liturgy also prays for the Holy Spirit to come on the gifts. The Catechism describes both the epiclesis, in which the Church asks the Father to send the Holy Spirit so that the bread and wine may become the body and blood of Jesus Christ, and the institution narrative, in which the power of Christ's words and of the Holy Spirit makes his body and blood sacramentally present (CCC 1353). In the fourth century Cyril of Jerusalem already described the Church asking God to send his Holy Spirit on the gifts (Catechetical Lecture 23.7).",
              authority: "doctrine",
            },
          ],
          sources: ["oca-holy-eucharist", "confession-of-dositheus"],
        },
        {
          tradition: "oriental-orthodoxy",
          position:
            "The Oriental Orthodox Churches (Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara) believe that the consecrated bread and wine are the true Body and Blood of Christ. A Coptic bishop's account of the sacrament says that the communicant believes in “the transubstantiation of the Bread to the Body of Christ” and that Communion is Christ's actual Body and Blood.",
          variations:
            "Each Church has its own liturgical tradition and language, and, as in the Byzantine East, the prayer for the Holy Spirit over the gifts has a central place. The Catholic Church recognizes that these Churches have a true priesthood and Eucharist (Unitatis Redintegratio 15), but full communion has not been restored, and the 1984 common declaration with the Syriac Orthodox Church says the Eucharist “cannot yet be concelebrated” by them.",
          arguments: [
            {
              claim: "The Churches that rejected Chalcedon hold a different faith in Christ, so their Eucharist means something different.",
              response:
                "Modern common declarations, beginning with Pope Paul VI and Pope Shenouda III in 1973, confess together that Christ is “perfect God with respect to His divinity, perfect man with respect to His humanity.” The Catholic Church does not regard these Churches as denying Christ's humanity, and it shares with them faith in his true presence in the Eucharist; the differences that remain concern communion and authority (see the Oriental Orthodoxy page).",
              authority: "doctrine",
            },
          ],
          sources: ["coptic-eucharist-mettaous", "suscopts-coptic-church"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Smyrnaeans, Chapter 7 (c. 107)",
          note: "Warns against those who “confess not the Eucharist to be the flesh of our Saviour Jesus Christ.”",
          url: "https://www.newadvent.org/fathers/0109.htm",
        },
        {
          name: "St. Justin Martyr",
          work: "First Apology, Chapter 66 (c. 155)",
          note: "“Not as common bread and common drink do we receive these,” but as the flesh and blood of the incarnate Jesus.",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
        {
          name: "St. Cyril of Jerusalem",
          work: "Catechetical Lecture 22 (Mystagogic 4), section 9 (fourth century)",
          note: "Tells the newly baptized that “the seeming bread is not bread, though sensible to taste, but the Body of Christ.”",
          url: "https://www.newadvent.org/fathers/310122.htm",
        },
      ],
    },
  },
  {
    slug: "mass-as-sacrifice",
    core: 3,
    title: "The Mass as Sacrifice",
    question: "Is the Mass a sacrifice?",
    alsoKnownAs: ["Sacrifice of the Mass", "Eucharistic sacrifice", "Holy Sacrifice of the Mass", "Re-presentation of Calvary"],
    category: "sacraments",
    keywords: ["is the Mass a sacrifice", "sacrifice of the Mass", "re-sacrifice", "re-crucify", "crucified again", "is Jesus sacrificed again", "once for all", "Hebrews 10", "Calvary", "unbloody sacrifice", "propitiatory", "memorial", "anamnesis", "Malachi 1:11", "Council of Trent", "Protestant objection", "Hebrews 7", "high priest", "why do Catholics have priests", "only a memorial", "was Christ's sacrifice enough", "Melchizedek priesthood", "sacrifice of praise"],
    summary:
      "Yes: Catholics believe the Mass is a true sacrifice, but not a new or additional one. Christ offered himself once for all on the cross, and that sacrifice can never be repeated. At Mass the same sacrifice is made sacramentally present, so that the Church can offer it and receive its fruits. In the Church's words, the sacrifice of the cross and the sacrifice of the Eucharist are “one single sacrifice”; only the manner of offering is different.",
    explanation: [
      "Once for all: the Letter to the Hebrews insists that Christ's offering is complete. Unlike the priests of the old covenant, who offered sacrifices daily, Christ offered himself a single time, once and for all (Hebrews 7:27), and by that one offering he has made perfect forever those who are being made holy (Hebrews 10:14). The Catholic Church teaches this too: Christ's sacrifice “is unique; it completes and surpasses all other sacrifices” (CCC 614).",
      "Made present, not repeated: Christ is not crucified again, does not suffer again, and does not die again at Mass. The Catechism explains that the Eucharist is a sacrifice “because it re-presents (makes present) the sacrifice of the cross, because it is its memorial and because it applies its fruit” (CCC 1366). St. John Paul II put it plainly: the Mass makes the sacrifice of the Cross present; it neither adds to that sacrifice nor multiplies it. What is repeated is the celebration of the memorial (Ecclesia de Eucharistia 12).",
      "One victim, one priest: the Council of Trent taught that “the victim is one and the same, the same now offering by the ministry of priests, who then offered Himself on the cross, the manner alone of offering being different.” On the cross Christ offered himself in a bloody manner; in the Mass the same Christ is offered in an unbloody manner (CCC 1367, quoting Trent). The priest acts in the person of Christ; Christ himself is the one who offers (CCC 1410).",
      "What sacrifice meant: in Israel a sacrifice was a gift handed over to God. Leviticus describes burnt offerings, given wholly to God; grain offerings; peace offerings, part of which the worshippers ate in a meal before God; and offerings for sin and guilt (Leviticus 1–7). Sacrifices gave thanks, sealed covenants, asked forgiveness and restored communion, and blood, which stood for life, was given for atonement on the altar (Leviticus 17:11). The prophets insisted that God wanted obedience, mercy and a humble heart, not offerings without them (1 Samuel 15:22; Hosea 6:6; Psalm 51:18–19). The New American Bible's note on Hebrews 10:8 explains that Hebrews, quoting Psalm 40, has these main kinds of offering in mind.",
      "Passover and covenant: two sacrifices stand behind the Last Supper. At the Passover a lamb was slain and eaten by each household, and the meal was to be kept as a memorial in every generation (Exodus 12:1–14). At Sinai the covenant was sealed with the blood of sacrifices, and the elders then ate and drank in God's presence (Exodus 24:3–11). Each is read in its own setting in “Where is the Mass in the Bible?”",
      "A memorial that makes present: in the Bible, a memorial is more than remembering. When Israel celebrated the Passover, the events of the Exodus became present to each generation. In the same way, when the Church does what Jesus commanded at the Last Supper, celebrating it in his memory (Luke 22:19), his Passover becomes present (CCC 1362–1364). The words of institution are themselves sacrificial: Jesus speaks of his Body given for his disciples and his Blood poured out for them (Luke 22:19–20; CCC 1365).",
      "Not one word alone: Jesus told the apostles to do this in remembrance of him (Luke 22:19; 1 Corinthians 11:24–25). Some writers argue that the biblical idea of a memorial, in Greek anamnēsis, already implies an offering; others answer that it means remembering and no more. Catholic teaching does not stand or fall with the meaning of one word. It rests on the whole witness of the New Testament: Jesus speaks of his body given and his blood poured out, calls the cup the blood of the covenant (Mark 14:24), and Paul sets the Lord's table beside the altars of Israel and of the pagans (1 Corinthians 10:16–21). It rests too on the way the Church has understood the Eucharist from the earliest centuries (CCC 1362–1366).",
      "The Last Supper and the new covenant: at the Supper Jesus spoke of the new covenant in his blood (Luke 22:20; 1 Corinthians 11:25), the covenant God had promised through Jeremiah (Jeremiah 31:31–34). The Catechism says that in giving the bread and the cup he made the Supper the memorial of his voluntary offering to the Father (CCC 610–611). In Catholic teaching the Supper, the Cross and the Mass are not three sacrifices: the Supper looks forward to the one sacrifice, the Cross accomplishes it, and the Mass makes it present (CCC 1337, 1364–1366).",
      "Hebrews in its own setting: the Letter to the Hebrews was written to Christians who needed encouragement to hold fast to their faith (Hebrews 10:23, 35–36). Its central argument runs through chapters 7–10. Jesus is a priest of a new kind, like Melchizedek rather than the descendants of Levi, confirmed in his priesthood by God's oath (Psalm 110:4; Hebrews 7:11–22). Because he lives for ever, his priesthood does not pass to successors (7:23–25). Unlike the high priest, who on the Day of Atonement offered first for his own sins and then for the people's (Leviticus 16), Jesus was without sin and offered himself, once for all (7:26–27). The old sacrifices were repeated because they could not take away sin; by one offering Christ has made perfect for ever those who are being sanctified, and where sins are forgiven there is no longer any offering for sin (10:1–18). The New American Bible's notes observe that the Greek words for “once for all” occur eleven times in the letter.",
      "Christ's priesthood continues: Hebrews does not stop at the Cross. The risen Christ has entered heaven itself to appear before God on our behalf, and he lives for ever to make intercession for those who approach God through him (Hebrews 7:25; 9:24). The New American Bible's note on 7:25 describes this intercession not as something added after his sacrifice but as that sacrifice's lasting presence in heaven. Thomas Aquinas made a similar point: Christ's passion and death are not repeated, “yet the virtue of that Victim endures for ever” (Summa Theologiae III, q. 22, a. 5) [cite:aquinas-summa-iii-q22].",
      "How Catholics read Hebrews: Hebrews does not speak of the Eucharist directly (on Hebrews 13:10, see “Where is the Mass in the Bible?”). Catholics accept its central claim: there is one priest and one sacrifice, and nothing can be added to it (CCC 1544–1545). They hold that the Mass is not a further offering but the same sacrifice made present by the same Christ, who now lives to intercede, so that its fruit reaches people in every time and place (CCC 1364–1367). Many Protestant interpreters read Hebrews as ruling out any continuing sacrificial action in Christian worship. The disagreement is less about what Hebrews says than about whether the Eucharist can make Christ's one sacrifice present. Preaching on these chapters around the year 400, St. John Chrysostom asked whether Christians do not offer every day, and answered: “We offer indeed, but making a remembrance of His death,” a remembrance that “is one and not many” [cite:chrysostom-hebrews-17].",
      "The Church's offering: because the Church is Christ's Body, she is united with her Head's offering. The faithful offer their praise, sufferings, prayer, and work with Christ (CCC 1368), and the sacrifice is offered for the living and the dead (CCC 1371). This is why the Mass can be offered for an intention. The Second Vatican Council asks the faithful to offer the Immaculate Victim “not only through the hands of the priest, but also with him,” and so to learn to offer themselves (Sacrosanctum Concilium 48). The New Testament already calls Christians to offer their bodies as a living sacrifice (Romans 12:1) and to offer God a sacrifice of praise (Hebrews 13:15).",
      "Priests and the one High Priest: Catholic priests do not have a priesthood of their own beside Christ's. The Catechism quotes St. Thomas Aquinas: “Only Christ is the true priest, the others being only his ministers” (CCC 1545). Through Holy Orders the priest acts in the person of Christ the Head (CCC 1548), while all the baptized share in Christ's priesthood in another way (CCC 1546–1547). The Second Vatican Council says that the two forms of sharing differ “in essence and not only in degree,” and that the ordained priest, acting in the person of Christ, makes present the Eucharistic sacrifice (Lumen Gentium 10). See “What do bishops, priests, and deacons do?”",
      "Thanksgiving, worship and communion: the word Eucharist means thanksgiving, and the Mass is the Church's great act of praise as well as her sacrifice (CCC 1359–1361). Sacrifice and meal belong together. In Israel the worshippers ate the peace offering, and Paul says that those who eat the sacrifices share in the altar (1 Corinthians 10:18). The Mass is “at the same time, and inseparably,” the sacrificial memorial and the sacred banquet of communion (CCC 1382). See “What is the Eucharist?”",
      "Early witness: the prophet Malachi spoke of a pure offering brought to God's name among the nations, in every place (Malachi 1:11). The Didache, a very early Christian manual, applies that verse to the Sunday Eucharist, telling Christians to confess their sins “that your sacrifice may be pure” (Didache 14).",
      "Other early writers: around the year 96 the First Letter of Clement compares the ordered ministry of the Church with the appointed times and places of the Temple's sacrifices, without saying exactly what Christian offering it has in mind (chapters 40–44). Justin Martyr and Irenaeus read Malachi's pure offering as the Church's Eucharist (see “What did the early Christians believe about the Eucharist?”). In the mid-third century St. Cyprian wrote that the priest who imitates what Christ did “offers a true and full sacrifice in the Church to God the Father” (Letter 62.14) [cite:cyprian-letter-62]. In the fourth century St. Cyril of Jerusalem called the Eucharist “the spiritual sacrifice, the bloodless service,” offered for the living and the dead [cite:cyril-catechetical-lecture-23], and St. Augustine wrote that Christ is “both the Priest who offers and the Sacrifice offered,” of which the Church's daily sacrifice is a sign (City of God X.20) [cite:augustine-city-of-god-10]. These writers also speak of praise and of the Christian life as spiritual sacrifice, and they do not use the later terms of Trent; but they plainly call the Eucharist a sacrifice.",
      "The Council of Trent: answering the Reformers in 1562, Trent taught that Christ left the Church a visible sacrifice by which his bloody sacrifice on the cross “might be represented,” its memory remain to the end of the world, and its saving power be applied to the forgiveness of the sins we commit daily (Session 22, ch. 1). Because the victim is the same, the Mass is truly propitiatory: its fruits are received through the unbloody offering, which therefore takes nothing from the Cross (ch. 2). Trent condemned the views that the Mass is only a sacrifice of praise and thanksgiving or “a bare commemoration of the sacrifice consummated on the cross,” and that it detracts from Christ's sacrifice (canons 3–4). “Propitiatory” here does not mean that the Mass wins a new forgiveness apart from the Cross; it applies the forgiveness the Cross won (CCC 1366).",
      "What made Calvary a sacrifice? Scott Hahn notes that to a first-century observer the crucifixion would have looked like a Roman execution, carried out outside the city, with no altar and no priest. At the Last Supper Jesus gave his body and called the cup the blood of the covenant, echoing Moses at Sinai (Exodus 24:8); for Hahn, this self-offering in the upper room shows that his death was not merely an execution but a sacrifice. He also notes that Paul compares the Lord's Supper with the sacrifices of the Temple and of pagan altars, each of which brings about a communion (1 Corinthians 10:16–21) [cite:hahn-eucharist-new-testament]. At the Supper Jesus gave “the supreme expression of his free offering of himself” and, “while still free,” made it the memorial of his voluntary offering to the Father (CCC 610). That offering is the same one he carried out by his death on the Cross for our salvation. The Mass makes that one sacrifice present, without repeating it (CCC 1366–1367).",
      "Where Christians differ: Protestant traditions reject the sacrifice of the Mass, but not all for the same reasons, and they understand Christ's presence in the Eucharist in different ways. Their views, with sources, and the Catholic responses are set out below.",
      "A witness from the Reformation: in 1520 Martin Luther, who rejected the idea, admitted that “there is today no more generally accepted and firmly believed opinion in the Church than this — that the mass is a good work and a sacrifice” (The Babylonian Captivity of the Church). This shows what was believed in his day; the evidence for earlier centuries comes from sources such as the Didache and the Fathers. Luther's own objection was that the Mass is a promise and gift that we receive, while a sacrifice is something we offer.",
      "For your life: at Mass Catholics do not watch a past event from a distance, and they do not add to what Christ did. They are brought to his one offering, give thanks for it, and are invited to offer their own lives with it (CCC 1368).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "610–611, 613–614", url: ccc("__P1O") },
        { paragraphs: "1128", url: ccc("__P33") },
        { paragraphs: "1330", url: ccc("__P3Y") },
        { paragraphs: "1337", url: ccc("__P3Z") },
        { paragraphs: "1362–1372", url: ccc("__P41") },
        { paragraphs: "1382", url: ccc("__P42") },
        { paragraphs: "1410, 1414", url: ccc("__P44") },
        { paragraphs: "1544–1548", url: ccc("__P4T") },
      ],
      scripture: [
        {
          passage: "Hebrews 7:23–27",
          url: bible("hebrews/7"),
          note: "The levitical priests were many because death ended their service; Christ remains for ever and offered himself once for all. The New American Bible's notes link the high priest's offering for his own sins to the Day of Atonement (Leviticus 16).",
        },
        {
          passage: "Hebrews 9:24–28",
          url: bible("hebrews/9"),
          note: "Christ has entered heaven itself and appears before God for us. The New American Bible's note compares his self-offering to death, which comes once to each person: it cannot be repeated.",
        },
        {
          passage: "Hebrews 10:10–14",
          url: bible("hebrews/10"),
          note: "One offering, once for all, perfects for ever those being sanctified. The New American Bible's note links this to Jeremiah's new covenant, which leaves no need for other offerings for sin. Catholics read the Mass as that one offering made present, not another.",
        },
        {
          passage: "Luke 22:19–20",
          url: bible("luke/22"),
          note: "Jesus gives his body, given for the disciples, and calls the cup the new covenant in his blood, telling them to do this in memory of him. The words echo Exodus 24 and Jeremiah 31.",
        },
        {
          passage: "1 Corinthians 10:16–21",
          url: bible("1corinthians/10"),
          note: "Paul compares the Lord's table with Israel's altar and with pagan sacrifices: each meal brings communion with what is offered. He does not call the Eucharist a sacrifice in so many words, but his comparison is sacrificial.",
        },
        {
          passage: "Malachi 1:11",
          url: bible("malachi/1"),
          note: "In its setting Malachi rebukes the priests of the Second Temple for blemished offerings and says God's name is honoured among the nations. The Didache, Justin and Irenaeus applied the verse to the Eucharist; that is Christian interpretation, not a prediction stated in the text.",
        },
        {
          passage: "Exodus 24:3–11",
          url: bible("exodus/24"),
          note: "Moses seals the covenant with sacrificial blood, sprinkling the altar and the people, and the elders eat and drink in God's presence. Jesus' words over the cup echo this blood of the covenant (Mark 14:24).",
        },
        {
          passage: "Leviticus 7:11–15",
          url: bible("leviticus/7"),
          note: "The peace offering, including the offering of thanksgiving, was partly eaten by the worshippers on the day it was offered: the sacrifice ended in a shared meal.",
        },
        {
          passage: "Psalm 110:1–4",
          url: bible("psalms/110"),
          note: "A royal psalm in which God's oath makes the king “a priest for ever according to the order of Melchisedech” (Psalm 110:4; Psalm 109:4 in the Douay-Rheims). Hebrews applies it to Christ's eternal priesthood.",
        },
        {
          passage: "Jeremiah 31:31–34",
          url: bible("jeremiah/31"),
          note: "God promises a new covenant written on the heart, with sins forgiven and remembered no more. Hebrews 8 quotes the passage in full, and Jesus speaks of the new covenant in his blood.",
        },
        {
          passage: "Romans 12:1–2",
          url: bible("romans/12"),
          note: "Paul urges Christians to offer their bodies as a living sacrifice, their spiritual worship: the whole of life becomes an offering to God. The Church's offering at Mass includes this self-offering (CCC 1368).",
        },
        {
          passage: "Hebrews 13:15–16",
          url: bible("hebrews/13"),
          note: "Through Christ believers offer God a sacrifice of praise, and doing good and sharing are sacrifices too. The New American Bible's note reads the “altar” of verse 10 as Christ's sacrifice rather than the Eucharist.",
        },
      ],
      documents: ["ecclesia-de-eucharistia", "trent-session-22", "sacrosanctum-concilium", "lumen-gentium"],
    },
    resources: ["stpaul-re-presentation-of-calvary", "ca-early-church-sacrifice", "didache", "luther-babylonian-captivity", "hahn-eucharist-new-testament", "video-barron-sacrifice-covenant-banquet", "video-broussard-re-crucify", "video-pitre-passover-last-supper", "video-pitre-priesthood-biblical", "aquinas-summa-iii-q22", "st-summa-iii-q83", "chrysostom-hebrews-17", "cyprian-letter-62", "cyril-catechetical-lecture-23", "augustine-city-of-god-10", "irenaeus-against-heresies-4-17", "calvin-institutes-4-18", "vid-how-the-cross-of-jesus-is-present"],
    related: ["what-is-the-eucharist", "why-did-jesus-die", "mass-eucharistic-prayer", "real-presence", "mass-in-scripture", "mass-prayer-over-the-offerings", "mass-consecration", "fathers-on-the-eucharist", "bishops-priests-deacons", "what-happens-at-mass"],
    debate: {
      catholicPosition: {
        summary:
          "The Mass is a true sacrifice, but not a new or repeated one. It makes sacramentally present the one sacrifice Christ offered on the cross: “the victim is one and the same,” and only the manner of offering is different (Council of Trent; CCC 1367).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestant confessions reject the sacrifice of the Mass because they hold that Christ's one offering on the cross, made once and for all (Hebrews 10:10), cannot be offered again and needs no addition. The Westminster Confession teaches that in the Lord's Supper “Christ is not offered up to his Father; nor any real sacrifice made at all,” but there is “only a commemoration of that one offering” and “a spiritual oblation of all possible praise unto God” (29.2).",
          variations:
            "Their reasons differ. Lutherans kept the Mass and confess that Christ's Body and Blood are truly present (Augsburg Confession X, XXIV), but they objected to the belief that the Mass takes away sins by the outward act, which they held contrary to Christ's offering once for all and to justification by faith (Article XXIV). Luther argued that a sacrament is something we receive, while a sacrifice is something we offer (The Babylonian Captivity). Calvin wrote that the Lord “has given us a table at which we may feast, not an altar on which a victim may be offered” (Institutes 4.18.12). The Reformed hold a spiritual rather than bodily presence (Westminster 29.7), and Baptists a memorial of Christ's death (Baptist Faith and Message, VII).",
          arguments: [
            {
              claim: "Hebrews says Christ offered himself “once for all.” A sacrifice offered at every Mass contradicts that.",
              response:
                "Catholics agree that Christ's sacrifice is unique and complete (CCC 614, 1545). The Mass does not repeat or add to it: it makes the sacrifice of the Cross present, without adding to it or multiplying it (Ecclesia de Eucharistia 12). The Eucharist is a sacrifice “because it re-presents (makes present) the sacrifice of the cross” (CCC 1366). Hebrews itself presents the risen Christ as a priest who lives for ever to intercede (Hebrews 7:25); and St. John Chrysostom, commenting on Hebrews, said that the Church's offering is a remembrance that “is one and not many.”",
              authority: "doctrine",
            },
            {
              claim: "Jesus said “do this in remembrance of me.” The Lord's Supper is a memorial, not a sacrifice.",
              response:
                "Catholics agree that the Eucharist is a memorial. In the Bible a memorial is “not merely the recollection of past events but the proclamation of the mighty works wrought by God for men,” which become present to those who celebrate them (CCC 1363–1364). The case does not rest on that one word but on the whole account of the Supper and on Paul's comparison with sacrificial meals (1 Corinthians 10:16–21). The Council of Trent rejected the view that the Mass is “a bare commemoration of the sacrifice consummated on the cross” (Session 22, canon 3).",
              authority: "dogma",
            },
            {
              claim: "If the Mass is offered for sins, Christ's sacrifice on the cross was not enough, and the Mass takes glory from it.",
              response:
                "The Mass presupposes that the Cross was enough: it adds nothing to it but applies its fruit (CCC 1366). The Council of Trent taught that the fruits of the bloody sacrifice are received through the unbloody one, which is so far from detracting from the Cross that it is the means of receiving it (Session 22, ch. 2). Its benefits are received by those who take part with faith and the right dispositions; the Church does not teach that it works mechanically (CCC 1128).",
              authority: "dogma",
            },
            {
              claim: "At every Mass Catholics believe Christ is killed again.",
              response:
                "No. Christ, risen from the dead, dies no more (Romans 6:9). He is not crucified again, does not suffer again and does not die again; the one sacrifice is offered “in an unbloody manner” (CCC 1367), and the Mass “does not add to that sacrifice nor does it multiply it” (Ecclesia de Eucharistia 12).",
              authority: "doctrine",
            },
            {
              claim: "Jesus is our one High Priest (Hebrews 7:24–25), so Christians need no other priests.",
              response:
                "The Church agrees that Christ is the one priest: “Only Christ is the true priest, the others being only his ministers” (CCC 1545). Ordained priests do not add a priesthood of their own; they act in the person of Christ, who is the one who offers (CCC 1410, 1548). The Church also teaches that “the whole community of believers is, as such, priestly” (CCC 1546), and that the ministerial priesthood and the common priesthood of the faithful each participate “in its own proper way, in the one priesthood of Christ” (CCC 1547).",
              authority: "doctrine",
            },
            {
              claim: "The idea of the Mass as a sacrifice is a medieval invention.",
              response:
                "The earliest sources call the Eucharist a sacrifice: the Didache (14), Justin Martyr (Dialogue with Trypho 41), Irenaeus (Against Heresies IV.17.5), Cyprian (Letter 62.14) and Cyril of Jerusalem (Mystagogic Catechesis 5.8). They do not use the later vocabulary of Trent, and they also speak of praise and of the Christian life as sacrifice; but the sacrificial understanding is early, and by 1520 even Luther acknowledged it as the general belief of the Church.",
              authority: "apologetic-argument",
            },
          ],
          sources: ["westminster-confession", "augsburg-confession", "baptist-faith-message", "calvin-institutes-4-18", "luther-babylonian-captivity"],
        },
      ],
      fathers: [
        {
          name: "The Didache",
          work: "Chapter 14 (late first or early second century)",
          note: "Calls the Sunday Eucharist a “sacrifice” and applies Malachi's “pure sacrifice” to it.",
          url: "https://www.newadvent.org/fathers/0714.htm",
        },
        {
          name: "St. Cyprian of Carthage",
          work: "Letter 62 (63), chapter 14 (mid-third century)",
          note: "The priest who imitates what Christ did “offers a true and full sacrifice in the Church to God the Father.”",
          url: "https://www.newadvent.org/fathers/050662.htm",
        },
        {
          name: "St. John Chrysostom",
          work: "Homilies on Hebrews, Homily 17 (about 400)",
          note: "“We offer indeed, but making a remembrance of His death”: the sacrifice is one, not many.",
          url: "https://www.newadvent.org/fathers/240217.htm",
        },
        {
          name: "St. Augustine",
          work: "The City of God, Book X, chapter 20 (early fifth century)",
          note: "Christ is “both the Priest who offers and the Sacrifice offered”; the Church's daily sacrifice is its sign.",
          url: "https://www.newadvent.org/fathers/120110.htm",
        },
      ],
    },
  },
  {
    slug: "eucharistic-adoration",
    core: 2,
    title: "Eucharistic Adoration",
    question: "What is Eucharistic Adoration?",
    alsoKnownAs: ["Adoration", "Benediction", "Holy hour", "Exposition of the Blessed Sacrament"],
    category: "sacraments",
    keywords: ["adoration", "Eucharistic adoration", "adoration chapel", "holy hour", "Benediction", "monstrance", "exposition", "Blessed Sacrament", "tabernacle", "perpetual adoration", "Corpus Christi", "can non-Catholics go to adoration", "what to do at adoration", "is adoration idolatry", "worshipping bread", "Forty Hours", "sanctuary lamp", "reservation of the Blessed Sacrament", "do Catholics have to go to adoration"],
    summary:
      "Eucharistic Adoration is prayer before Jesus truly present in the Blessed Sacrament, either reserved in the tabernacle or displayed on the altar in a vessel called a monstrance. Because Catholics believe the consecrated Host is Christ himself, they worship him there as they would worship him in person. Anyone may come and pray quietly, including people who are not Catholic.",
    explanation: [
      "Why Catholics adore the Eucharist: Catholics believe that in the Eucharist Jesus Christ is truly present (see The Real Presence). If that is true, worship is the fitting response: “Because Christ himself is present in the sacrament of the altar, he is to be honored with the worship of adoration” (CCC 1418). St. Augustine taught that no one should eat that flesh without first adoring it (cited in Sacramentum Caritatis 66).",
      "Christ, not bread: Catholics do not worship bread. They worship Christ, because they believe that after the consecration what looks like bread is no longer bread but Christ himself, present under its appearances (CCC 1374, 1376). If it were only bread, adoring it would be idolatry; the practice stands or falls with the Real Presence. The Council of Trent taught that the sacrament is owed “the worship of latria, which is due to the true God” (Session 13, ch. 5). Taking part in adoration is not an obligation for Catholics: it is a devotion the Church recommends (Sacramentum Caritatis 67).",
      "In Scripture: those who met the risen Jesus fell down and worshiped him (Matthew 28:9), and Thomas confessed him as his Lord and his God (John 20:28). In Gethsemane Jesus asked his disciples why they could not stay awake with him even for an hour (Matthew 26:40), a scene often recalled in the custom of a “holy hour.” Adoration of the Eucharist rests on Jesus' promise that the bread he would give is his own flesh, given so that the world may live (John 6:51), and on his words at the Last Supper.",
      "How it developed: the Eucharist was first reserved so that it could be brought to the sick and to those absent from Mass; as faith in the Real Presence deepened, the Church came to value silent adoration before the tabernacle (CCC 1379). The Church “has always offered and still offers to the sacrament of the Eucharist the cult of adoration, not only during Mass, but also outside of it,” including exposition and processions (CCC 1378). Adoration does not replace the Mass; it flows from it, extending and deepening what happens in the liturgy itself (Sacramentum Caritatis 66). In 1264 Pope Urban IV extended the feast of Corpus Christi to the whole Church (bull Transiturus).",
      "What to expect: you can pray before the tabernacle whenever a church is open. During exposition, a consecrated Host is placed in a monstrance on the altar, usually with candles. Some parishes close exposition with Benediction, in which hymns are sung and the priest or deacon blesses the kneeling people with the Blessed Sacrament, making the sign of the cross with the monstrance. Catholics usually kneel or genuflect; if you are not Catholic or cannot kneel, sitting quietly or a respectful bow is fine. Most of the time is spent in silence.",
      "How to pray: there is no required method. You can sit in silence, speak to Jesus in your own words, read a Gospel passage such as John 6, pray the Rosary or other prayers, or bring your worries and thanks. Pope John Paul II wrote of the joy of spending time with Jesus, resting close to him like the Beloved Disciple at the Last Supper (John 13:25) and sensing the infinite love in his heart (Ecclesia de Eucharistia 25). The Catechism adds: “Jesus awaits us in this sacrament of love” (CCC 1380).",
      "If you are not Catholic: you are welcome. Nothing is required except respect and quiet, and many people exploring Catholicism find adoration a natural place to begin praying. Receiving Communion is different; see Who can receive Communion?",
      "Kinds of teaching: it helps to keep four levels apart. That Christ is truly present and is to be adored is defined Catholic doctrine (Council of Trent, Session 13, ch. 5 and canon 6; CCC 1378). That the Eucharist is reserved in churches, in a tabernacle, belongs to the Church's law and liturgy (canons 934–940). Exposition, Benediction and processions are liturgical rites with their own norms. Holy hours, visits and perpetual adoration are devotional customs that the Church encourages but does not require.",
      "Why the Eucharist is reserved: from the earliest times the Eucharist was taken to those who could not be present; Justin Martyr, around 155, says that a portion is sent by the deacons to those who are absent (First Apology 67) [cite:justin-first-apology]. The Church still gives as the first reason for reserving the Eucharist Viaticum, Communion for the dying; giving Communion outside Mass and adoration are secondary reasons (Eucharisticum Mysterium 49; Holy Communion and Worship of the Eucharist outside Mass 5). Christ's presence does not end when Mass ends: it lasts as long as the appearances of bread remain (CCC 1377).",
      "The tabernacle: the Eucharist is reserved in a tabernacle, which the Church asks to be placed in a worthy and prominent part of the church, suitable for prayer (CCC 1183; canon 938). A lamp burns before it continually to show and honour Christ's presence (canon 940), and churches where the Eucharist is reserved are to be open for at least some hours each day so that people can pray there (canon 937). Pope Benedict XVI asked that the tabernacle be readily visible to everyone who enters, while leaving the final judgment on its placement to the diocesan bishop (Sacramentum Caritatis 69).",
      "The monstrance: for exposition the Host is placed in a monstrance (from the Latin for “to show”), a vessel with a clear window at its centre. Monstrances in the strict sense were first made in the thirteenth century [cite:ce-monstrance].",
      "Exposition and Benediction: exposition places the Host on the altar, in a monstrance or a smaller vessel, for a time of prayer (canon 941). Benediction is the blessing with the Blessed Sacrament at the end of exposition, given by a priest or deacon (canon 943). The rite asks that the blessing be preceded by readings, songs, prayers and time for silent prayer, and does not allow exposition held only to give Benediction (Holy Communion and Worship of the Eucharist outside Mass 89). Mass is not celebrated in the same area of the church while the Blessed Sacrament is exposed (canon 941; Eucharisticum Mysterium 61).",
      "Adoration and the Mass: adoration depends on the Mass. The Mass is “the origin and consummation” of the worship given to the Eucharist outside Mass (Eucharisticum Mysterium 3), and Christ's presence in the tabernacle comes from the sacrifice and is directed toward Communion (Ecclesia de Eucharistia 25). Pope Benedict XVI called adoration “the natural consequence of the eucharistic celebration” and wrote that it “prolongs and intensifies” what happens in the liturgy (Sacramentum Caritatis 66). Adoration never replaces Sunday Mass.",
      "How Eucharistic devotion developed: the forms seen today grew gradually. The apostolic Church had no monstrances, exposition or Benediction; what Catholics see as continuous is faith in Christ's presence and the reverence it calls for. In the early centuries the Eucharist was reserved above all for the sick and the absent. In the centuries after the eleventh-century debates about the Real Presence, devotion to Christ in the sacrament grew. Around 1200 the bishop of Paris directed that the Host be raised after the consecration so that all could see it [cite:ce-elevation]. St. Juliana of Liège promoted a feast of the Eucharist, first kept in the diocese of Liège in 1247, and in 1264 Pope Urban IV extended Corpus Christi to the whole Church [cite:ce-corpus-christi]. Exposition in monstrances is found from the fourteenth century [cite:ce-exposition], the Forty Hours devotion began in Milan in the 1520s and 1530s [cite:ce-forty-hours], and the service of Benediction took its present shape in the sixteenth and seventeenth centuries [cite:ce-benediction]. The Council of Trent (1551) defended this worship and the Corpus Christi processions against the Reformers' criticism (Session 13, ch. 5).",
      "Other Christians: the Orthodox Churches reserve the consecrated gifts for the sick and for the Liturgy of the Presanctified Gifts, in which gifts consecrated at an earlier Liturgy are received [cite:oca-presanctified]. Many Protestant traditions reject the adoration of the sacrament; their reasons, and the Catholic responses, are set out below.",
      "For your life: many Catholics find in adoration a place of quiet with Christ, to thank him, to bring him their needs, or simply to stay with him. St. John Paul II spoke of a need “to spend time in spiritual converse, in silent adoration, in heartfelt love before Christ present in the Most Holy Sacrament” (Ecclesia de Eucharistia 25). The Church promises no particular feelings or results: adoration is a way of being with Christ, whatever one feels.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1183", url: ccc("__P3A") },
        { paragraphs: "1374–1381", url: ccc("__P41") },
        { paragraphs: "1418", url: ccc("__P44") },
      ],
      scripture: [
        {
          passage: "Matthew 26:36–41",
          url: bible("matthew/26"),
          note: "In Gethsemane Jesus asks Peter, James and John to keep watch with him, and finding them asleep asks whether they could not watch with him for one hour. The “holy hour” recalls this scene; the passage itself is not about the Eucharist.",
        },
        {
          passage: "John 6:51–58",
          url: bible("john/6"),
          note: "Jesus promises his flesh as food for the life of the world. Catholics read the passage as a foundation of belief in the Real Presence, from which adoration follows; see the Real Presence page for how believing and eating relate.",
        },
        {
          passage: "Matthew 28:8–10",
          url: bible("matthew/28"),
          note: "The women meet the risen Jesus, take hold of his feet and worship him. Worship of Jesus himself, not of a thing, is what Catholics intend in adoration.",
        },
        {
          passage: "John 20:24–29",
          url: bible("john/20"),
          note: "Thomas confesses the risen Jesus as “My Lord and my God” (John 20:28, Douay-Rheims), and Jesus blesses those who believe without seeing. Catholics apply this to faith in his hidden presence.",
        },
        {
          passage: "John 9:35–38",
          url: bible("john/9"),
          note: "The man born blind, once he learns who Jesus is, believes and worships him.",
        },
        {
          passage: "Revelation 5:11–14",
          url: bible("revelation/5"),
          note: "In John's vision every creature worships the Lamb who was slain. The Church understands her worship, at Mass and in adoration, as a sharing in this heavenly praise.",
        },
      ],
      documents: ["ecclesia-de-eucharistia", "sacramentum-caritatis", "mysterium-fidei", "eucharisticum-mysterium", "hcweom-introduction", "canon-law-eucharist", "redemptionis-sacramentum", "st-trent-13"],
    },
    resources: ["ce-benediction", "ce-corpus-christi", "video-johnson-adoration", "video-ames-holy-hour", "ce-monstrance", "ce-elevation", "ce-exposition", "ce-forty-hours", "justin-first-apology", "oca-presanctified", "calvin-institutes-4-17", "vid-what-is-eucharistic-adoration", "vid-what-really-happens-in-eucharistic-adoration"],
    related: ["real-presence", "what-is-the-eucharist", "how-to-pray", "mass-genuflection", "who-can-receive-communion", "carlo-acutis", "inside-a-catholic-church", "mass-consecration", "mass-as-sacrifice", "what-happens-at-mass"],
    debate: {
      catholicPosition: {
        summary:
          "Because Christ is truly present in the Eucharist, he is to be adored there with the worship due to God, both during Mass and outside it (Council of Trent, Session 13, ch. 5 and canon 6; CCC 1378). Particular forms of adoration are recommended, not required.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Many Protestant traditions reject the adoration of the consecrated bread. Calvin headed a section of his Institutes “This adoration is mere idolatry” (4.17.36), and the Heidelberg Catechism (1563) called the Mass “a condemnable idolatry” (Q&A 80). The Church of England's Article XXVIII says that the sacrament was not by Christ's ordinance reserved, carried about, lifted up or worshipped.",
          variations:
            "Lutherans confess that Christ's body and blood are truly present in the Supper (Formula of Concord VII). The Reformed churches hold that Christ is received spiritually by faith. In 2006 the Christian Reformed Church placed the last paragraphs of Q&A 80 in brackets, saying that they do not accurately reflect the official teaching and practice of today's Catholic Church.",
          arguments: [
            {
              claim: "Adoring the Host is idolatry: it is worship given to a created thing.",
              response:
                "Catholics do not adore bread. They adore Christ, whom they believe to be truly present under the appearances of bread (CCC 1374, 1378), giving him “the worship of latria, which is due to the true God” (Council of Trent, Session 13, ch. 5). The question is therefore whether Christ is truly present; if he is, worship is due to him. St. Augustine already wrote that “no one eats that flesh, unless he has first worshipped” (Exposition on Psalm 99).",
              authority: "dogma",
            },
            {
              claim: "Jesus said “take and eat,” not “look and adore.” The Eucharist is meant to be received.",
              response:
                "The Church agrees that the Eucharist is given to be received, and teaches that adoration outside Mass comes from the celebration and leads back to Communion (Eucharisticum Mysterium 3, 50; Ecclesia de Eucharistia 25). Pope Benedict XVI answered the objection that the bread was given to be eaten and not looked at by calling it “a false dichotomy”: receiving Christ and adoring him belong together (Sacramentum Caritatis 66).",
              authority: "doctrine",
            },
            {
              claim: "Exposition and Benediction are medieval inventions unknown to the early Church.",
              response:
                "The forms are indeed later: monstrances, exposition and Benediction developed from the thirteenth century onward, and the Church does not claim otherwise. What is early is the belief that the consecrated bread is Christ's body and the care for it outside the celebration: Justin Martyr describes the Eucharist being carried to the absent (First Apology 67). The later forms express that faith; they are recommended, not required.",
              authority: "apologetic-argument",
            },
          ],
          sources: ["calvin-institutes-4-17", "heidelberg-catechism", "st-thirty-nine-articles"],
        },
      ],
      fathers: [
        {
          name: "St. Justin Martyr",
          work: "First Apology, chapter 67 (about 155)",
          note: "After the Sunday Eucharist “to those who are absent a portion is sent by the deacons.”",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
        {
          name: "St. Augustine",
          work: "Exposition on Psalm 99 (98), section 8 (early fifth century)",
          note: "“No one eats that flesh, unless he has first worshipped.”",
          url: "https://www.newadvent.org/fathers/1801099.htm",
        },
      ],
    },
  },
  {
    slug: "who-can-receive-communion",
    core: 1,
    title: "Who Can Receive Communion",
    question: "Who can receive Communion?",
    alsoKnownAs: ["Can non-Catholics receive Communion?", "Communion guidelines", "Intercommunion", "Worthy reception"],
    category: "sacraments",
    keywords: ["who can receive communion", "can I receive communion", "can Protestants receive communion", "can Orthodox receive communion", "state of grace", "mortal sin and communion", "first communion", "divorced and remarried communion", "closed communion", "open communion", "canon 844", "canon 916", "unity"],
    summary:
      "Catholics who are in the state of grace, meaning not conscious of unconfessed grave sin, and who have kept the one-hour fast may receive Communion at Mass. Because receiving Communion expresses full unity of faith and life with the Church, other Christians and people of other faiths ordinarily do not receive. Orthodox and other Eastern Christians may receive if they ask and are properly disposed, and in grave necessity other Christians who share the Catholic faith in the Eucharist may be admitted.",
    explanation: [
      "Why there are conditions: Communion is not only a personal encounter with Christ; it also “makes the Church.” Those who receive are united to Christ and to all the faithful in one body (CCC 1396). St. Paul warned that anyone who eats and drinks without recognizing the body of the Lord brings judgment on himself (1 Corinthians 11:29). Saying “Amen” to “The Body of Christ” is a profession of faith in Christ's presence and of communion with the Church.",
      "Catholics: any baptized person not prohibited by law can and must be admitted (canon 912). Anyone who desires to receive must be in the state of grace; someone aware of having sinned mortally must first receive absolution in Confession (CCC 1415; canon 916, which allows one narrow exception explained in “How do I receive Communion?”). Children receive after preparation and first Confession (canons 913–914). Those under certain penalties, or obstinately persevering in manifest grave sin, are not to be admitted (canon 915). Catholics divorced and civilly remarried without an annulment are not separated from the Church, but the Catechism says they cannot receive Communion (CCC 1665).",
      "Orthodox and other Eastern Christians: their Churches have true sacraments, above all the priesthood and the Eucharist, so Catholic ministers may give them Communion if they ask on their own and are properly disposed (canon 844 §3; CCC 1399). The U.S. bishops ask them to respect the discipline of their own Churches.",
      "Other Christians: the communities that came from the Reformation, the Catechism says, “have not preserved the proper reality of the Eucharistic mystery in its fullness, especially because of the absence of the sacrament of Holy Orders,” so intercommunion with them is not possible (CCC 1400). In danger of death or another grave necessity judged by the bishop, a baptized Christian who cannot reach their own minister, asks on their own, shares the Catholic faith in the sacrament, and is properly disposed may receive (canon 844 §4; CCC 1401).",
      "People who are not baptized: Communion presupposes Baptism (canon 912), so they do not receive, but they are warmly welcome at Mass and invited to pray.",
      "Other Christian churches draw the boundaries of the Lord's table in different ways. The Catholic practice is not a judgment on anyone's sincerity; it reflects the belief that sharing Communion should express a unity in faith that does not yet fully exist, and the Church prays for the day when all Christians can share one table (CCC 1398). Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1384–1401", url: ccc("__P42") },
        { paragraphs: "1415", url: ccc("__P44") },
        { paragraphs: "1665", url: ccc("__P57") },
      ],
      scripture: [
        { passage: "1 Corinthians 10:16–17", url: bible("1corinthians/10") },
        { passage: "1 Corinthians 11:27–29", url: bible("1corinthians/11") },
      ],
      documents: ["usccb-communion-guidelines", "canon-law-eucharist", "canon-law-sacraments", "unitatis-redintegratio"],
    },
    resources: ["ec-disposed-to-receive", "video-schmitz-non-catholics-communion"],
    related: ["how-to-receive-communion", "non-catholics-at-mass", "mortal-and-venial-sin", "confession", "what-is-the-eucharist", "real-presence"],
    debate: {
      catholicPosition: {
        summary:
          "Receiving Communion expresses both faith in Christ's presence and full communion with the Church. Catholics in the state of grace may receive. Other Christians ordinarily do not, except that Orthodox and other Eastern Christians may receive if they ask and are properly disposed, and in grave necessity other baptized Christians who share the Catholic faith in the sacrament may be admitted (CCC 1398–1401; canon 844).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants agree that the Lord's Supper is for believers who receive it worthily (1 Corinthians 11:27–29), but they draw its boundaries differently. Many churches welcome baptized believers from other denominations to the table; others admit only their own members or those examined in the faith.",
          variations:
            "The Augsburg Confession says that in Lutheran churches “none are admitted except they be first examined” (Article XXIV). The Westminster Confession holds that “all ignorant and ungodly persons” are “unworthy of the Lord's table” (29.8). The Baptist Faith and Message makes baptism, which it defines as the immersion of a believer, “prerequisite to the privileges of church membership and to the Lord's Supper” (VII).",
          arguments: [
            {
              claim: "The table belongs to Christ, not to the Church; turning fellow believers away divides the Body of Christ.",
              response:
                "Catholics feel the pain of division too: “The more painful the experience of the divisions in the Church which break the common participation in the table of the Lord, the more urgent are our prayers” for unity (CCC 1398). They believe Communion is a sign of unity already complete in faith, sacraments, and ministry, so sharing it before that unity exists would signify something not yet true (CCC 1400). It is not a judgment on anyone's faith or sincerity.",
              authority: "doctrine",
            },
            {
              claim: "If Catholics accept Protestants as Christians, they should share Communion with them.",
              response:
                "The Church teaches that baptized believers in Christ are in “a certain, although imperfect, communion” with the Catholic Church (CCC 838). Eucharistic communion expresses full communion. Because communities that came from the Reformation lack the sacrament of Holy Orders, the Church judges that they “have not preserved the proper reality of the Eucharistic mystery in its fullness,” so intercommunion is not possible (CCC 1400), apart from the cases of grave necessity in canon 844 §4.",
              authority: "doctrine",
            },
          ],
          sources: ["augsburg-confession", "westminster-confession", "baptist-faith-message"],
        },
      ],
      fathers: [
        {
          name: "St. Justin Martyr",
          work: "First Apology, Chapter 66 (c. 155)",
          note: "Only those who believe what the Church teaches, have been baptized, and live as Christ commanded may receive the Eucharist.",
          url: "https://www.newadvent.org/fathers/0126.htm",
        },
      ],
    },
  },
  {
    slug: "confession",
    title: "Confession",
    question: "What is Confession?",
    alsoKnownAs: ["Sacrament of Penance", "Sacrament of Reconciliation", "Penance and Reconciliation"],
    category: "sacraments",
    keywords: ["confession", "reconciliation", "penance", "forgiveness of sins", "absolution", "going to confession", "history of confession", "public penance", "private confession", "penitentials", "Lateran IV confession", "Trent on confession", "Rite of Penance", "contrition", "attrition", "satisfaction", "seal of confession", "Day of Atonement", "Psalm 51", "David and Nathan", "Zacchaeus", "Cyprian lapsed", "exomologesis", "how often confession", "once a year", "confessional", "sacrament of healing", "prodigal son", "mercy", "struggling with sin", "habitual sin", "keep committing the same sin", "temptation", "occasion of sin", "same sin over and over", "scrupulosity", "addiction", "can God forgive me", "God's mercy", "forgiveness of sins", "is my sin too big"],
    summary:
      "Confession is the sacrament in which Christ forgives sins committed after Baptism and reconciles the sinner with God and with the Church. The penitent is sorry for their sins, tells them to a priest, and accepts a penance; the priest, acting in Christ's name, gives absolution. It goes by several names: the sacrament of Penance, of Reconciliation, of conversion, and of forgiveness.",
    explanation: [
      "God's mercy comes first: the sacrament begins with God, not with our effort. Conversion, the Catechism says, “is first of all a work of the grace of God who makes our hearts return to him” (CCC 1432), and it is the response of a heart moved by “the merciful love of God who loved us first” (CCC 1428). Jesus said he came to call not the righteous but sinners (Mark 2:17), and in his parable the father sees his son far off and runs to meet him (Luke 15:20). No one has to become perfect before coming back; the sacrament exists for sinners.",
      "Why it exists: new life in Christ, given in Baptism, can be weakened and even lost by sin. Christ, “physician of our souls and bodies,” gave his Church this sacrament of healing so that his work of forgiveness continues among his own members (CCC 1420–1421, 1446).",
      "Its institution: on Easter evening the risen Jesus breathed on the apostles, gave them the Holy Spirit, and told them that the sins they forgave would be forgiven and the sins they retained would be retained (John 20:22–23; CCC 1485). Why the Church understands this as confession to a priest is explained in “Why confess to a priest?”",
      "Its parts: the penitent's acts of contrition, confession, and satisfaction, and God's action through the priest's absolution. These two elements, the Church says, are “equally essential” (CCC 1448). The step-by-step practice is in “How do I go to Confession?”",
      "What it does: it restores us to God's grace and friendship, reconciles us with the Church, takes away the eternal punishment of mortal sin, and brings peace of conscience and strength for the Christian struggle (CCC 1468–1470, 1496).",
      "How often: Catholics must confess any serious sins at least once a year (CCC 1457; canon 989), and anyone conscious of mortal sin should go before receiving Communion. Confessing everyday faults is not strictly required but is strongly recommended, because it helps us grow (CCC 1458).",
      "The seal: a priest may never reveal, for any reason, what is told to him in confession (CCC 1467; canon 983).",
      "When you keep falling into the same sin: the struggle does not mean you are not a real Christian. Baptism takes away sin but not the inclination to sin, which “remains in the baptized” for the struggle of Christian life (CCC 1426). Proverbs says that the righteous may fall seven times and still get up again (Proverbs 24:16), and Jesus told Peter to forgive not seven times but seventy-seven times (Matthew 18:22): God's mercy is not exhausted by repeated failure. Keep going to Confession. Fr. Mike Schmitz tells someone who keeps confessing the same sins not to stay away from Confession just because they are not yet perfect, and suggests naming sins plainly, as things you are guilty of, rather than describing what you are working on [cite:schmitz-unbreakable-habit]. He is clear that sins confessed less precisely are still forgiven; naming them plainly simply helps us change. The Church recommends confessing even everyday faults, because it helps us “form our conscience, fight against evil tendencies, let ourselves be healed by Christ and progress in the life of the Spirit” (CCC 1458).",
      "Growing in virtue: virtues grow “by deliberate acts and by a perseverance ever-renewed in repeated efforts” and are purified and raised by grace (CCC 1810). St. Francis de Sales warned against being “angry because they have been angry”; what we need instead is “a quiet, steady, firm displeasure at our own faults,” and he suggests speaking to oneself gently after a fall: “Poor heart! so soon fallen again into the snare! Well now, rise up again bravely” (Introduction to the Devout Life, Part III, ch. 9). In practice: pray daily, avoid situations you know lead you into sin, replace bad habits with good ones, and ask for help. Paul assures believers that God is faithful and will not allow them to be tested beyond what they can bear (1 Corinthians 10:13). Responsibility can be lessened by habit, fear, and other factors (CCC 1735), so general guidance like this is not a judgment about your guilt; your confessor can help with your own situation. If worry about sin becomes constant and distressing (scrupulosity), tell your confessor and follow his guidance.",
      "Sin and reconciliation: sin is “before all else an offense against God, a rupture of communion with him,” and it also damages communion with the Church; so conversion brings both God's forgiveness and reconciliation with the Church (CCC 1440). The Catechism calls the sacrament's effect a “spiritual resurrection” and says it reconciles the penitent with himself, with others, with the Church and with all creation (CCC 1468–1469). It is a sacrament of healing: Christ, who forgave and healed the paralysed man, willed that his Church continue his work of healing (CCC 1421).",
      "Mercy in the Gospels: Jesus ate with sinners, and by receiving them at his table he brought them back into the people of God (CCC 1443). The three parables of Luke 15, the lost sheep, the lost coin and the lost son, each end in rejoicing. When Zacchaeus, a tax collector, welcomed Jesus, he promised to give to the poor and to repay anyone he had cheated fourfold, and Jesus said that salvation had come to his house (Luke 19:1–10): forgiveness and making amends belong together. The account of the woman caught in adultery ends with Jesus refusing to condemn her and telling her to sin no more (John 8:1–11). It is missing from the earliest manuscripts of John and scholars debate its origin, but the Church receives it as Scripture and proclaims it at Mass (Fifth Sunday of Lent, Year C).",
      "Through Christ's death and resurrection: forgiveness is not a reward we earn. God reconciled us to himself through Christ and entrusted to the apostles the ministry of reconciliation (2 Corinthians 5:18–19). The formula of absolution says the same: the Father of mercies has reconciled the world to himself through the death and resurrection of his Son and sent the Holy Spirit for the forgiveness of sins (CCC 1449). The Council of Trent called the sacrament the way the benefit of Christ's death is applied to those who have fallen after Baptism (Session 14, chapter 1).",
      "Confessing sin in the Law: Leviticus asks someone who has become guilty to confess the sin and bring an offering, and the priest makes atonement for him (Leviticus 5:5–6). Numbers adds that a person who has wronged another must confess and repay in full, with a fifth added (Numbers 5:6–7). Confession, sacrifice and restitution belong together. Maimonides would later take these verses as the basis of the spoken confession that is part of Jewish repentance (Mishneh Torah, Laws of Repentance 1:1).",
      "The Day of Atonement: once a year the high priest made atonement for the sanctuary, the priests and the whole people, and confessed the people's sins over the goat sent into the wilderness (Leviticus 16:21, 30). The Letter to the Hebrews reads this day in the light of Christ, the high priest who entered the sanctuary once for all with his own blood (Hebrews 9:11–14, 24–28). That is an explicit New Testament reading, and it concerns Christ's sacrifice, not confession to a priest.",
      "David and Nathan: when the prophet Nathan confronted King David with his adultery and the killing of Uriah, David answered, “I have sinned against the Lord,” and Nathan said, “The Lord also hath taken away thy sin” (2 Samuel 12:13; 2 Kings 12:13 in the Douay-Rheims), though the consequences of David's sin remained. Psalm 51, which its heading links with this moment, asks God for a clean heart and says that God does not despise a broken and contrite heart. Psalm 32 tells the other side: while the psalmist kept silent he wasted away; when he acknowledged his sin, God forgave it (Psalm 32:3–5). Proverbs says that whoever hides his sins will not prosper, but whoever confesses and forsakes them will obtain mercy (Proverbs 28:13).",
      "The prophets' call: Isaiah's invitation, though your sins be as scarlet they shall be white as snow, comes with a call to stop doing evil, seek justice and defend the oppressed (Isaiah 1:16–18). Ezekiel teaches that God takes no pleasure in the death of the wicked but wants them to turn and live, and calls for a new heart and a new spirit (Ezekiel 18:21–23, 30–32). Daniel's prayer confesses the sins of the whole people and rests its plea not on their righteousness but on God's great mercy (Daniel 9:4–19).",
      "Mercy in Israel, then and now: none of this shows a God reluctant to forgive. Israel's Scriptures proclaim the LORD “merciful and gracious, patient and of much compassion, and true” (Exodus 34:6, Douay-Rheims). Jewish tradition still lives this: the Mishnah teaches that the Day of Atonement atones for sins against God, but sins against a neighbor are not atoned until the neighbor is reconciled (Mishnah Yoma 8:9). The Church does not read these passages as showing that Israel lacked God's mercy, or that its repentance was empty.",
      "From Israel to the Church: Catholics see real continuity, in confession, a priestly ministry, sacrifice and making amends, and real difference. Israel's rites are not the sacrament of Penance, and the New Testament never calls them its pattern; Trent taught that repentance was always necessary but became a sacrament only with Christ (Session 14, chapter 1). The link between them is a theological reading, not a claim that the two are the same. Jesus' call, like the prophets' before him, aims first at the heart, not at outward works (CCC 1430).",
      "Contrition: among the penitent's acts contrition comes first: “sorrow of the soul and detestation for the sin committed, together with the resolution not to sin again” (CCC 1451; Trent, Session 14, chapter 4). Contrition that arises from love of God is called perfect; contrition born of seeing sin's ugliness or fearing its consequences is called imperfect, or attrition. Trent called attrition “a gift of God, and an impulse of the Holy Ghost,” which disposes a person to receive grace in the sacrament (CCC 1452–1453). This is the Church's doctrine about the sacrament; it is not a test of feelings, and the practical guidance in “How do I go to Confession?” is unchanged.",
      "Confession: saying our sins aloud is how we look squarely at them, take responsibility, and open ourselves again to God and to the Church, so that a new future becomes possible (CCC 1455). Trent explained the need from the image of a physician, who cannot heal a wound he is not shown (Session 14, chapter 5; CCC 1456). What the Church asks in practice is set out in “How do I go to Confession?”",
      "Absolution: the priest's words of absolution are the sacrament's form (Trent, Session 14, chapter 3). The Church calls absolution a kind of judgment, but John Paul II stressed that it takes place before “a tribunal of mercy rather than of strict and rigorous justice,” and that the sacrament is also a healing “of a medicinal character” (Reconciliatio et Paenitentia 31). The priest acts as the Good Shepherd, the Good Samaritan and the father of the prodigal son: “the sign and the instrument of God's merciful love for the sinner” (CCC 1465).",
      "Penance does not buy forgiveness: absolution takes away sin, but it does not undo all the harm sin has caused, so the penitent does something to make amends; this is called satisfaction, or the penance (CCC 1459). It is not a price. Trent taught that our satisfaction is never “so our own, as not to be through Jesus Christ” (Session 14, chapter 8), and the Catechism adds that the penances “help configure us to Christ, who alone expiated our sins once for all” (CCC 1460). Forgiveness is given in absolution; healing, restitution and growth in holiness continue afterwards.",
      "Grace and healing: reconciliation with God is “usually followed by peace and serenity of conscience with strong spiritual consolation” (CCC 1468). Absolution remits the eternal punishment of grave sin. The Church also speaks of temporal punishment, which it explains not as “a kind of vengeance inflicted by God from without” but as the purification still needed after forgiveness (CCC 1472–1473).",
      "History at a glance: the Church holds that the power to forgive sins comes from Christ, but the way the sacrament is celebrated “has varied considerably” over the centuries (CCC 1447). The early public penance for a few grave sins, the spread of private and repeatable confession from the seventh century, the yearly precept of 1215, the teaching of Trent in 1551 and the reformed rite of 1973 are stages in the life of one sacrament, and the development was not the same everywhere at once. (This and the following paragraphs summarize historical evidence, not Church teaching; where historians disagree, that is said.)",
      "The apostolic Church: the New Testament shows believers confessing their deeds (Acts 19:18), the call to confess sins to one another and pray for one another (James 5:16), Paul excluding a member for a grave public sin and later urging the community to forgive and comfort the one who had caused grief (1 Corinthians 5:1–5; 2 Corinthians 2:5–11), and the community binding and loosing (Matthew 18:15–18). It does not describe a rite of private confession to a priest. Catholics read these passages together with John 20 and with the Church's later practice.",
      "The Didache: this early Christian manual, from the late first or early second century, says, “In the church you shall acknowledge your transgressions,” and asks the community to confess their transgressions before breaking bread on the Lord's day (Didache 4, 14). It shows confession within the community; it does not say how, or to whom.",
      "One repentance after Baptism: the Shepherd of Hermas, written in Rome in the second century, answered teachers who allowed no forgiveness after Baptism: a baptized person who sins may repent, but only once (Commandment 4.3). Tertullian, while still a Catholic, described this second repentance, exomologesis, as a public and humbling discipline, and asked those who shrank from it, “Is it better to be damned in secret than absolved in public?” (On Repentance 9–10). Later, as a Montanist, he denied that the Church could forgive adultery at all (On Modesty). The Church did not follow him.",
      "Cyprian and the lapsed: in the persecution under Decius (250–251) many Christians sacrificed to the gods or obtained certificates saying they had. Cyprian of Carthage insisted that they be received back through penance, not simply on the strength of letters from the martyrs, and praised those who confessed even sinful thoughts “to God's priests” (On the Lapsed 28–29). The Novatians refused reconciliation to those who had fallen; the Church rejected that rigorism and held that it could forgive every sin.",
      "Ambrose and Augustine: against the Novatians, Ambrose argued that the Church obeys Christ by both binding and loosing, since “the Lord willed that the power of binding and of loosing should be alike” (On Repentance 1.2.7). He also wrote that, as there is one baptism, there is “but one course of penance, so far as the outward practice goes,” while daily faults call for daily repentance (2.10.95). Augustine taught that sins are forgiven in the Church in three ways: by Baptism, by prayer, and by “the greater humility of penance” (Sermon to the Catechumens on the Creed 16), and that the daily prayer of the Our Father makes satisfaction for the small sins of every day (Enchiridion 71).",
      "Public penance was not public confession: the order of penitents concerned only certain grave sins, such as idolatry, murder and adultery, and one was rarely admitted to it, in some regions only once in a lifetime (CCC 1447). Doing penance in public did not mean announcing one's sins to the congregation. Pope Leo the Great (440–461) forbade the practice of reading out written lists of the faithful's sins, saying that it is enough for the guilt of conscience to be made known to priests alone in secret confession (Letter 168, as quoted in the Catholic Encyclopedia).",
      "Monks, missionaries and penitentials: in the seventh century Irish missionaries, “inspired by the Eastern monastic tradition,” brought to continental Europe a private form of penance that did not require public and prolonged penance before reconciliation; it could be repeated, and it opened the way to regular confession (CCC 1447). Their handbooks, called penitentials, assigned penances to particular sins. Those penances belong to a past discipline. Over the following centuries it became customary for absolution to follow immediately after confession, with the penance done afterwards (Catholic Encyclopedia, “Penance”).",
      "The Fourth Lateran Council (1215): its canon 21 required all the faithful who had reached the age of discernment to confess their sins faithfully to their own priest at least once a year, and to receive Communion at least at Easter. It also bound the priest, like a skilled doctor, never to betray the sinner “by word or sign or in any other way.” The council did not invent confession. As Trent later said, it made an existing practice a yearly duty for everyone (Session 14, chapter 5). Calvin, who rejected compulsory confession, agreed that its use was “very ancient” but argued that no law required it before Innocent III, the pope of Lateran IV (Institutes 3.4.7).",
      "The Council of Trent (1551): answering the Reformers, Session 14 taught that Penance is a sacrament instituted by Christ and distinct from Baptism; that contrition, confession and satisfaction are the penitent's acts and absolution its form; that the confession of grave sins is required by divine law; and that the priest's absolution is not merely an announcement but a judicial act. Trent also said that secret confession to a priest had been in use from the beginning. Historians describe the early centuries more variously, and Catholic scholars have long debated how private confession related to the ancient public penance (Catholic Encyclopedia, “Penance”). The doctrine Trent taught does not depend on settling that historical question.",
      "Today: the Second Vatican Council asked for the rite to be revised so that it would express the nature and effect of the sacrament more clearly (Sacrosanctum Concilium 72). The Rite of Penance, promulgated on 2 December 1973, has three forms: individual confession and absolution; a communal celebration with individual confession and absolution; and, only in grave necessity, general confession and absolution (CCC 1480–1484). The 1983 Code of Canon Law, John Paul II's Reconciliatio et Paenitentia (1984) and Misericordia Dei (2002) set out its discipline. Eastern Catholic Churches celebrate the sacrament in their own traditions.",
      "The seal explained: the sacramental seal is “inviolable”; a confessor may not betray a penitent “in words or in any manner and for any reason” (canon 983), and may not use what he learned in confession to the penitent's detriment even if nothing would be revealed (canon 984). A confessor who directly violates the seal incurs excommunication (canon 1386). The duty falls on the confessor and on anyone who comes to know what was confessed (canon 983 §2); it exists to protect the penitent. It applies to sacramental confession, not to ordinary conversations, counselling or other contact with clergy. The Apostolic Penitentiary's 2019 note explains why the Church holds that it admits no exception.",
      "The seal and abuse: nothing in the seal forbids anyone who has been harmed from speaking about what happened to them, or from reporting it. The same 2019 note says that when a penitent has been the victim of someone else's wrongdoing, the confessor should tell them of their rights and of how to report it to the civil or Church authorities. Reporting abuse is not done through Confession; help and reporting guidance are in “How should Catholics respond to the Church's abuse scandals?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1420–1421", url: ccc("__P45") },
        { paragraphs: "1422", url: ccc("__P46") },
        { paragraphs: "1423–1424", url: ccc("__P47") },
        { paragraphs: "1440–1449", url: ccc("__P4C") },
        { paragraphs: "1468–1470", url: ccc("__P4F") },
        { paragraphs: "1485–1498", url: ccc("__P4I") },
        { paragraphs: "1426", url: ccc("__P48") },
        { paragraphs: "1458", url: ccc("__P4D") },
        { paragraphs: "1810", url: ccc("__P65") },
        { paragraphs: "1735", url: ccc("__P5N") },
        { paragraphs: "1428", url: ccc("__P49") },
        { paragraphs: "1430–1432", url: ccc("__P4A") },
        { paragraphs: "1461–1467", url: ccc("__P4E") },
        { paragraphs: "1471–1473", url: ccc("__P4G") },
        { paragraphs: "1480–1484", url: ccc("__P4H") },
      ],
      scripture: [
        { passage: "John 20:19–23", url: bible("john/20") },
        { passage: "Luke 15:11–32", url: bible("luke/15") },
        { passage: "2 Corinthians 5:17–20", url: bible("2corinthians/5") },
        { passage: "Proverbs 24:16", url: bible("proverbs/24") },
        { passage: "Matthew 18:21–22", url: bible("matthew/18") },
        { passage: "1 Corinthians 10:13", url: bible("1corinthians/10") },
        { passage: "Leviticus 5:1–13", url: bible("leviticus/5") },
        { passage: "Leviticus 16", url: bible("leviticus/16") },
        { passage: "Numbers 5:5–10", url: bible("numbers/5") },
        { passage: "2 Samuel 12:1–14", url: bible("2samuel/12") },
        { passage: "Psalm 32", url: bible("psalms/32") },
        { passage: "Psalm 51", url: bible("psalms/51") },
        { passage: "Proverbs 28:13", url: bible("proverbs/28") },
        { passage: "Isaiah 1:10–20", url: bible("isaiah/1") },
        { passage: "Ezekiel 18:21–32", url: bible("ezekiel/18") },
        { passage: "Daniel 9:3–19", url: bible("daniel/9") },
        { passage: "Luke 19:1–10", url: bible("luke/19") },
        { passage: "John 8:1–11", url: bible("john/8") },
        { passage: "Acts 19:18", url: bible("acts/19") },
        { passage: "2 Corinthians 2:5–11", url: bible("2corinthians/2") },
      ],
      documents: ["canon-law-penance", "reconciliatio-et-paenitentia", "st-trent-14", "st-lateran-iv", "apostolic-penitentiary-seal", "canon-law-penal-sacraments", "misericordia-dei", "notitiae-rite-of-penance-2015"],
    },
    resources: ["video-cc-reconciliation", "video-ascension-need-confession", "ascension-how-to-go-to-confession", "schmitz-unbreakable-habit", "desales-introduction-devout-life", "ce-penance", "didache", "hermas-shepherd-mandates", "tertullian-on-repentance", "tertullian-on-modesty", "cyprian-on-the-lapsed", "ambrose-on-repentance", "augustine-creed-catechumens", "augustine-enchiridion", "sefaria-mishnah-yoma-8-9", "sefaria-mt-repentance-1", "vid-the-sacrament-of-reconciliation"],
    related: ["how-to-go-to-confession", "why-confess-to-a-priest", "mortal-and-venial-sin", "returning-to-the-church", "anointing-of-the-sick", "temptation", "does-god-still-love-me", "what-is-sin", "how-are-we-saved", "why-did-jesus-die", "abuse-crisis"],
  },
  {
    slug: "why-confess-to-a-priest",
    title: "Why Confess to a Priest?",
    question: "Why do Catholics confess their sins to a priest?",
    alsoKnownAs: ["Why not confess directly to God?", "Auricular confession", "Power of the keys"],
    category: "sacraments",
    keywords: ["why confess to a priest", "confess directly to God", "can a priest forgive sins", "is confession in the Bible", "was confession invented", "Lateran IV invented confession", "Receive the Holy Spirit", "John 20 breathed", "Mark 2 paralytic", "Orthodox confession", "Lutheran confession", "Anglican confession", "private absolution", "only God can forgive sins", "John 20:23", "binding and loosing", "keys of the kingdom", "James 5:16", "seal of confession", "can a priest tell", "one mediator", "Protestant view of confession"],
    summary:
      "Catholics agree that only God forgives sins. They confess to a priest because Christ chose to share that forgiving power with his apostles, saying, “Whose sins you forgive are forgiven them,” and the apostles handed this ministry on to bishops and priests. Through the priest, Christ himself forgives, and the sinner also hears, out loud and with certainty, that they are forgiven and reconciled with the Church.",
    explanation: [
      "Only God forgives sins: the Catechism says so plainly (CCC 1441). When Jesus forgave the paralytic, his critics objected that only God can forgive sins (Mark 2:7), and Jesus healed the man to show that the Son of Man has authority on earth to forgive sins (Mark 2:10). The crowds then praised God for giving such authority to human beings (Matthew 9:8).",
      "Christ shared the power: on Easter evening Jesus breathed on the apostles, gave them the Holy Spirit, and told them that the sins they forgave would be forgiven and the sins they retained would be retained (John 20:22–23). To forgive or retain, the apostles had to know which sins were being confessed. Jesus also gave Peter, and then all the apostles, the power to bind and to loose (Matthew 16:19; 18:18; CCC 1444–1445). St. Paul calls this the ministry of reconciliation (2 Corinthians 5:18).",
      "Christ's sacrifice still at work: Tim Staples points out that John writes of the blood of Jesus continuing to cleanse those who walk in the light, and that if we confess our sins God is faithful to forgive us (1 John 1:7–9), and that Paul says God entrusted to them the ministry of reconciliation (2 Corinthians 5:18). For Staples, the priest's ministry depends entirely on Christ's once-for-all sacrifice and on Christ, the one mediator, who chose to forgive through those he sent [cite:video-staples-why-confess].",
      "Handed on: bishops, as successors of the apostles, and priests, as their co-workers, exercise this ministry by virtue of Holy Orders (CCC 1461–1462). The priest is “not the master of God's forgiveness, but its servant” (CCC 1466).",
      "Sin is never only private: sin wounds the Church as well as offending God, so forgiveness includes reconciliation with the Church, which the priest represents (CCC 1440, 1443–1445). The early Christians confessed their sins in the assembly (James 5:16; Didache 4); the form of the sacrament has changed over the centuries, but its basic structure has not (CCC 1447–1448).",
      "Can't I confess directly to God? Yes, and Catholics should, every day. Perfect contrition, sorrow out of love for God, already obtains forgiveness even of mortal sins when it includes the resolution to go to Confession as soon as possible (CCC 1452). The sacrament does not compete with private prayer; it is the ordinary way Christ gives for grave sins (CCC 1484; canon 960).",
      "The seal: everything said in confession is protected by the sacramental seal, which “admits of no exceptions” (CCC 1467; canon 983).",
      "Where Christians differ: many Protestants hold that Christians should confess directly to God, while Lutherans retain private absolution. Their views and the Catholic responses are set out below.",
      "Ask God directly, always: Catholics are taught to ask God's forgiveness every day, in the Our Father and in the penitential act at the beginning of Mass, and Augustine counted prayer among the ways sins are forgiven in the Church (Sermon to the Catechumens on the Creed 16). The sacrament does not replace that prayer. It is the ordinary way Christ gave for reconciling the baptized who have sinned gravely, and a help to everyone who uses it (CCC 1458, 1484).",
      "Reading Mark 2 closely: when Jesus told a paralysed man that his sins were forgiven, the scribes asked who can forgive sins but God alone (Mark 2:7). Jesus did not deny it; he healed the man to show that the Son of Man has authority on earth to forgive sins (2:10). Matthew adds that the crowds glorified God, “that gave such power to men” (Matthew 9:8, Douay-Rheims). Catholics read that remark as a hint that the authority would be shared; that is an interpretation, not what the verse states.",
      "The woman who loved much: at a Pharisee's table a woman known as a sinner wept at Jesus' feet. Jesus said that her many sins were forgiven because she had loved much, told her that her faith had saved her, and sent her away in peace (Luke 7:36–50). Repentance and faith meet forgiveness, and Jesus spoke that forgiveness to her aloud.",
      "John 20 in context: on the evening of the resurrection Jesus sent the disciples as the Father had sent him, breathed on them and said, “Receive ye the Holy Ghost” (John 20:21–22, Douay-Rheims). The breath recalls God breathing life into Adam (Genesis 2:7) and Ezekiel's vision of the breath that brings the dead to life (Ezekiel 37:9): the risen Christ gives the Spirit for a new creation, and the first gift he names is the power to forgive or retain sins. That is what the passage states. That this power is exercised when the baptized confess to bishops and priests, the successors of the apostles, is the Church's reading of the passage together with Tradition, taught by the Council of Trent (Session 14, canon 3). No single verse sets out every feature of the sacrament as it is celebrated today.",
      "Binding and loosing: Jesus promised Peter the keys and the power to bind and loose (Matthew 16:19), and then gave the power to bind and loose to the disciples (18:18), in a passage about a member who sins, private correction and the community's judgment (18:15–17). The U.S. bishops' translation explains binding and loosing from rabbinic usage, as authoritative teaching and the imposing or lifting of a ban. Catholics read it as including the power to exclude from communion and to restore to it (CCC 1444–1445).",
      "James and John: James tells the sick to call the elders of the Church, who pray over them and anoint them, and promises that any sins they have committed will be forgiven; then he tells believers to confess their sins to one another and pray for one another (James 5:14–16). The second sentence is addressed to all believers, so it does not by itself prove confession to a priest; the Church reads the first in connection with the Anointing of the Sick (Trent, Session 14). The First Letter of John promises that if we confess our sins, God is faithful and just and will forgive us (1 John 1:9), without saying to whom we confess.",
      "Ambassadors for Christ: Paul calls himself and his fellow workers ambassadors for Christ, through whom God makes his appeal: be reconciled to God (2 Corinthians 5:18–20). God reconciles; the minister speaks for Christ. The Church says the same of the priest: he is “not the master of God's forgiveness, but its servant” (CCC 1466), and he has no forgiving power of his own. Catholics affirm that Christ is the one mediator (1 Timothy 2:5); the priest serves Christ's mediation and does not add another.",
      "Why say sins aloud: telling our sins to another person makes us look squarely at them and take responsibility for them, and it opens a new future (CCC 1455). It also lets us hear, in words addressed to us personally, that we are forgiven. In the sacrament, the Catechism says, Christ “personally addresses every sinner: ‘My son, your sins are forgiven’” (CCC 1484).",
      "Is it explicit in Scripture: Scripture states that Christ gave the power to forgive and retain sins and entrusted the ministry of reconciliation to the apostles. It does not describe the rite of private confession. The Catholic case joins Scripture, the practice of the early Church and the teaching of the Church, as with other doctrines (see “What is Sacred Tradition?”).",
      "Did it exist before the Middle Ages: yes, in different forms. The early Church had public penance for grave sins and confession within the community; private, repeatable confession spread from the seventh century. Confession was not invented at the Fourth Lateran Council in 1215, which made yearly confession a duty for everyone. The fuller history, with its sources and the questions historians still debate, is in “What is Confession?”",
      "Other Christians: the Eastern Orthodox Churches hold penance to be a sacrament with three elements, sorrow, an open confession of sins, now usually made before the pastor, and the prayer of absolution (Orthodox Church in America). Their prayers and customs differ from the Latin Church's; the Orthodox Church in America speaks of “the formal prayer of absolution.” Lutherans keep private confession and absolution: the Small Catechism teaches that we receive absolution from the confessor “as from God Himself,” and Melanchthon's Apology counts absolution, “the Sacrament of Repentance,” among the sacraments (Apology 13.4).",
      "Other Christians, continued: the Anglican Book of Common Prayer (1662) invites anyone who cannot quiet his own conscience to come to a minister, “open his grief,” and “receive the benefit of absolution,” while the Thirty-Nine Articles do not count Penance among the sacraments of the Gospel (Article 25). Calvin commended voluntary private confession to one's pastor (Institutes 3.4.12) but rejected compulsory confession, and the Heidelberg Catechism names the keys of the kingdom as the preaching of the gospel and church discipline (Question 83). Baptists and many evangelicals stress confession to God and repentance as a lifelong grace, including repentance of particular sins (Second London Confession 15.3–4); the Reformed Westminster Confession adds confession to those we have wronged (15.6). Not all Protestants reject confession to another person.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1440–1449", url: ccc("__P4C") },
        { paragraphs: "1452", url: ccc("__P4D") },
        { paragraphs: "1461–1467", url: ccc("__P4E") },
        { paragraphs: "1484", url: ccc("__P4H") },
      ],
      scripture: [
        { passage: "John 20:21–23", url: bible("john/20") },
        { passage: "Matthew 9:1–8", url: bible("matthew/9") },
        { passage: "Matthew 16:19", url: bible("matthew/16") },
        { passage: "Matthew 18:18", url: bible("matthew/18") },
        { passage: "2 Corinthians 5:18–20", url: bible("2corinthians/5") },
        { passage: "James 5:16", url: bible("james/5") },
        { passage: "Mark 2:1–12", url: bible("mark/2") },
        { passage: "Luke 7:36–50", url: bible("luke/7") },
        { passage: "Matthew 18:15–20", url: bible("matthew/18") },
        { passage: "James 5:14–15", url: bible("james/5") },
        { passage: "1 John 1:5–10", url: bible("1john/1") },
        { passage: "Genesis 2:7", url: bible("genesis/2") },
        { passage: "1 Timothy 2:5", url: bible("1timothy/2") },
      ],
      documents: ["canon-law-penance", "reconciliatio-et-paenitentia", "apostolic-penitentiary-seal", "st-trent-14"],
    },
    resources: ["ascension-why-confess-to-a-priest", "video-staples-why-confess", "ambrose-on-repentance", "cyprian-on-the-lapsed", "ce-penance", "oca-penance", "luther-small-catechism-confession", "apology-augsburg-confession", "bcp-1662-communion", "calvin-institutes-3-4", "heidelberg-catechism", "second-london-confession-15", "vid-confession-did-jesus-really-institute-it"],
    related: ["confession", "how-to-go-to-confession", "bishops-priests-deacons", "sola-scriptura", "apostolic-succession", "peter-the-rock", "what-is-sacred-tradition", "anointing-of-the-sick"],
    debate: {
      catholicPosition: {
        summary:
          "Only God forgives sins. Christ shared that power with his apostles (John 20:22–23), and their successors, bishops and priests, exercise it in the sacrament of Penance. Through the priest's absolution Christ himself forgives the sinner and reconciles him with the Church. Grave sins are ordinarily forgiven through this sacrament (CCC 1441–1445, 1461–1462, 1484).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Most Protestants hold that Christians should confess their sins directly to God, trusting Christ as the one mediator (1 Timothy 2:5) and God's promise to forgive and cleanse those who confess (1 John 1:9). The Westminster Confession teaches that “every man is bound to make private confession of his sins to God,” and to confess to those he has wronged or scandalized (15.6).",
          variations:
            "Practice varies. Lutherans teach that “Private Absolution ought to be retained in the churches, although in confession an enumeration of all sins is not necessary” (Augsburg Confession, Article XI), and that absolution should be prized “as being the voice of God” (Article XXV). The Anglican Book of Common Prayer offers private confession and absolution to those who cannot quiet their conscience. Calvin commended voluntary confession to one's pastor while rejecting any obligation (Institutes 3.4.12). Baptists and many evangelicals stress confession to God and lifelong repentance of particular sins (Second London Confession 15.4).",
          arguments: [
            {
              claim: "Only God can forgive sins.",
              response:
                "Catholics agree (CCC 1441). Yet Jesus showed that the Son of Man has authority on earth to forgive sins (Mark 2:10), the crowds praised God for giving such authority to human beings (Matthew 9:8), and on Easter evening he told the apostles that the sins they forgave would be forgiven (John 20:23). The priest forgives not by his own power but in Christ's name.",
              authority: "doctrine",
            },
            {
              claim: "Christ is the one mediator between God and us; a priest puts a man in between.",
              response:
                "Catholics affirm 1 Timothy 2:5. The priest is not a second mediator but Christ's minister: he is “not the master of God's forgiveness, but its servant” (CCC 1466). Paul writes that God has reconciled us to himself through Christ and entrusted to us the ministry of reconciliation (2 Corinthians 5:18). Catholics also confess to God directly every day; perfect contrition already obtains forgiveness when it includes the resolution to go to Confession (CCC 1452).",
              authority: "doctrine",
            },
            {
              claim: "John 20:23 was given to the apostles, not to priests who came later.",
              response:
                "The Church teaches that bishops, as successors of the apostles, and priests, as their co-workers, exercise this ministry by virtue of Holy Orders (CCC 1461–1462). Early Christians confessed their sins in the assembly (Didache 4), and in the third century St. Cyprian praises those who “confess this very thing to God's priests” even when their sins were only of thought (On the Lapsed 28).",
              authority: "apologetic-argument",
            },
            {
              claim: "Confession to a priest was invented in the Middle Ages, at the Fourth Lateran Council (1215).",
              response:
                "The Fourth Lateran Council made yearly confession a duty for everyone; it did not invent confession (Council of Trent, Session 14, chapter 5). The Didache (Didache 4), Tertullian (On Repentance 9–10) and Cyprian (On the Lapsed 28) witness to confession and penance centuries earlier, and private, repeatable confession was spreading from the seventh century (CCC 1447). The early forms differed from today's, and historians debate how they related; Calvin himself granted that the use of confession was “very ancient” (Institutes 3.4.7).",
              authority: "apologetic-argument",
            },
            {
              claim: "Penance adds human works to Christ's finished work.",
              response:
                "The Church teaches that forgiveness is given in absolution, not bought by the penance. Trent said our satisfaction is never “so our own, as not to be through Jesus Christ,” and the Catechism says penances help configure us to Christ, “who alone expiated our sins once for all” (Session 14, chapter 8; CCC 1460). The penance helps repair harm and heal what sin has wounded (CCC 1459).",
              authority: "doctrine",
            },
            {
              claim: "James 5:16 tells Christians to confess to one another, not to a priest.",
              response:
                "Catholics agree that James 5:16 is addressed to all believers, and it is not by itself a proof of confession to a priest. The Catholic case rests on Christ's gift to the apostles in John 20:22–23 and on the Church's practice and teaching, with James as one witness among others that confession of sins belonged to Christian life from the beginning (CCC 1444–1448).",
              authority: "apologetic-argument",
            },
          ],
          sources: ["westminster-confession", "augsburg-confession", "luther-small-catechism-confession", "calvin-institutes-3-4", "bcp-1662-communion"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Churches hold penance to be a sacrament of reconciliation with God in the Church. The Orthodox Church in America describes three elements: sincere sorrow, an open and heartfelt confession of sins, which was once made publicly but “in recent times” is usually made “only in the presence of the pastor of the Church who stands in behalf of all,” and “the formal prayer of absolution through which the forgiveness of God through Christ is sacramentally bestowed.” It teaches that “only God can forgive sins” and that he does so “through Christ in the Church.”",
          variations:
            "Orthodox prayers and customs for confession differ from the Latin Church's. The Orthodox Church in America teaches that not every sin requires formal sacramental penance, but that it is necessary before Communion after grave sins or a long separation from the Eucharist, and that Christians are expected to use it periodically for guidance from their pastor.",
          arguments: [
            {
              claim: "Western theology turned repentance into a legal transaction, while the sacrament is a healing.",
              response:
                "Catholic teaching calls Penance a sacrament of healing (CCC 1421). John Paul II wrote that its judgment takes place before “a tribunal of mercy rather than of strict and rigorous justice” and that the sacrament also has “a healing of a medicinal character” (Reconciliatio et Paenitentia 31). Trent used the same image of the physician (Session 14, chapter 5). Catholics and Orthodox share the faith that Christ forgives sins through his Church.",
              authority: "doctrine",
            },
          ],
          sources: ["oca-penance"],
        },
      ],
      fathers: [
        {
          name: "The Didache",
          work: "Chapter 4 (late first or early second century)",
          note: "“In the church you shall acknowledge your transgressions.”",
          url: "https://www.newadvent.org/fathers/0714.htm",
        },
        {
          name: "St. Cyprian of Carthage",
          work: "On the Lapsed, Section 28 (251)",
          note: "Praises those who confess even sins of thought “to God's priests” and seek the remedy.",
          url: "https://www.newadvent.org/fathers/050703.htm",
        },
        {
          name: "Tertullian",
          work: "On Repentance, Chapter 10 (about 200–206)",
          note: "To those who shrink from public penance: “Is it better to be damned in secret than absolved in public?”",
          url: "https://www.newadvent.org/fathers/0320.htm",
        },
        {
          name: "St. Ambrose of Milan",
          work: "On Repentance, Book 1, Chapter 2",
          note: "Against the Novatians: “the Lord willed that the power of binding and of loosing should be alike.”",
          url: "https://www.newadvent.org/fathers/34061.htm",
        },
      ],
    },
  },
  {
    slug: "how-to-go-to-confession",
    title: "How to Go to Confession",
    question: "How do I go to Confession?",
    alsoKnownAs: ["Examination of conscience", "Act of Contrition", "Steps of Confession"],
    category: "sacraments",
    keywords: ["how to go to confession", "what to say in confession", "bless me Father", "examination of conscience", "act of contrition", "penance", "absolution", "first confession in years", "nervous about confession", "face to face or behind the screen", "forgot a sin"],
    summary:
      "Prepare by asking the Holy Spirit's help and examining your conscience. In the confessional, the priest greets you; you make the Sign of the Cross, say how long it has been since your last confession, and tell him your sins, especially any serious ones. He may offer advice and gives you a penance. You express sorrow, often with an Act of Contrition, and the priest gives absolution. Afterward, do your penance.",
    explanation: [
      "Before: pray, then examine your conscience in the light of God's word, for example the Ten Commandments, the Beatitudes, and the moral teaching of the apostles (CCC 1454). The U.S. bishops publish examinations for children, young adults, single people, and married people. Examine your conscience calmly, not anxiously; if it leaves you fearful or stuck, or you think you may struggle with scrupulosity, tell the priest, who can suggest a simpler approach (see “What is Confession?”).",
      "Sorrow: true contrition is sorrow for sin with the resolution not to sin again. It is best when it comes from love of God, but sorrow from fear of sin's consequences is also a gift that disposes you to be forgiven in the sacrament (CCC 1451–1453). Contrition is “sorrow of the soul and detestation for the sin committed, together with the resolution not to sin again” (CCC 1451); feelings of sorrow are good, but they are not the same thing. Fr. Mike Schmitz distinguishes regret, a feeling, from repentance, a decision to turn back to God; he says that feeling bad is not even a necessary step, and that what matters most in Confession is the intention to turn toward God and away from sin [cite:schmitz-do-we-need-confession].",
      "Telling your sins: confess all mortal sins you are aware of after a careful examination, with their kind and how many times (canon 988; CCC 1456). Confessing venial sins is recommended (canon 988 §2). If you honestly forget a sin, it is forgiven with the rest; mention it next time if it was serious. Knowingly holding back a mortal sin is different: those who do so, the Church says, “place nothing before the divine goodness for remission” (CCC 1456). If that has happened, tell the priest next time, including that you held it back before, and he will help you put it right. You may usually choose to kneel behind a screen or sit face to face.",
      "The order of the rite: the priest's greeting, perhaps a short reading from Scripture, your confession, the priest's counsel and penance, your prayer of sorrow, and absolution, followed by thanksgiving (CCC 1480). In absolution the priest says, in part, “I absolve you from your sins in the name of the Father, and of the Son, and of the Holy Spirit” (CCC 1449).",
      "The penance: usually prayers or an act of charity. It helps repair the harm sin has done and unites you with Christ, who alone expiated our sins (CCC 1459–1460). If you have harmed someone, you should also do what you can to make it right.",
      "Nervous? Priests hear confessions every week and are bound by an absolute seal of secrecy (CCC 1467). If it has been a long time or you don't remember what to say, simply tell the priest, and he will help you. The father of the prodigal son saw him coming from far away and ran to meet him (Luke 15:20). Fr. Mike Schmitz writes that going to Confession shows that you have not given up on Jesus, and that, as a priest, he rarely, if ever, remembers the sins he hears [cite:schmitz-inside-the-confessional].",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1449", url: ccc("__P4C") },
        { paragraphs: "1450–1460", url: ccc("__P4D") },
        { paragraphs: "1467", url: ccc("__P4E") },
        { paragraphs: "1480–1484", url: ccc("__P4H") },
      ],
      scripture: [
        { passage: "Luke 15:11–32", url: bible("luke/15") },
        { passage: "Psalm 51", url: bible("psalms/51") },
        { passage: "Exodus 20:1–17", url: bible("exodus/20") },
      ],
      documents: ["usccb-examinations-of-conscience", "canon-law-penance"],
    },
    resources: ["ascension-how-to-go-to-confession", "video-ascension-need-confession", "schmitz-do-we-need-confession", "schmitz-inside-the-confessional", "video-ascension-how-to-go-to-confession"],
    related: ["confession", "mortal-and-venial-sin", "why-confess-to-a-priest", "how-to-receive-communion"],
  },
  {
    slug: "mortal-and-venial-sin",
    title: "Mortal and Venial Sin",
    question: "What is the difference between mortal and venial sin?",
    alsoKnownAs: ["Mortal sin", "Venial sin", "Grave sin"],
    category: "sacraments",
    keywords: ["mortal sin", "venial sin", "grave sin", "serious sin", "grave matter", "full knowledge", "deliberate consent", "three conditions", "is this a mortal sin", "state of grace", "1 John 5:16", "are all sins equal", "sin that leads to death"],
    summary:
      "A mortal sin is a deliberate choice of something seriously wrong that destroys the life of charity, and so the state of grace, in the soul. For a sin to be mortal, three conditions must all be met: grave matter, full knowledge, and deliberate consent. A venial sin is a less serious sin, or a serious one committed without full knowledge or consent; it wounds our friendship with God but does not break it.",
    explanation: [
      "In Scripture: the First Letter of John distinguishes sins, teaching that every wrongdoing is sin, yet not every sin is deadly (1 John 5:17). The Church sees here the distinction between mortal and venial sin, which is also confirmed by ordinary experience (CCC 1854).",
      "Mortal sin: “Mortal sin is sin whose object is grave matter and which is also committed with full knowledge and deliberate consent” (CCC 1857). Grave matter is specified by the Ten Commandments (CCC 1858). Full knowledge means knowing that the act is seriously wrong; deliberate consent means freely choosing it (CCC 1859).",
      "What lessens guilt: unintentional ignorance can lessen or even remove a person's guilt, as can strong feelings, outside pressure, or psychological disorders (CCC 1860). The Church can say that an act is gravely wrong, but “we must entrust judgment of persons to the justice and mercy of God” (CCC 1861).",
      "Why it matters: mortal sin turns a person away from God and, unless repented, excludes them from Christ's kingdom (CCC 1861). It is forgiven in Confession, or by perfect contrition joined to the intention to confess as soon as possible (CCC 1452, 1856). Anyone aware of mortal sin should not receive Communion before confessing (CCC 1415).",
      "Venial sin: it weakens charity and can dispose us, little by little, to more serious sin, but it does not break our covenant with God (CCC 1862–1863). It is forgiven by sorrow that comes from love of God (CCC 1452) and wiped away by the charity the Eucharist strengthens in us (CCC 1394); confessing it is recommended (CCC 1458).",
      "Not a scorecard: the point of the distinction is not to measure how little we can get away with but to know how sin harms us, and to turn back to God, whose mercy has no limits (CCC 1864).",
      "How the distinction developed: the early Church set apart a few grave sins that called for the Church's public penance from the small sins of every day (CCC 1447). Augustine taught that the daily prayer of the Our Father makes satisfaction for those daily sins (Enchiridion 71). The Council of Trent taught that venial sins may rightly and profitably be confessed, but may also be left out of confession without fault and expiated by many other remedies (Session 14, chapter 5); the Church still strongly recommends confessing them, because it helps us grow (CCC 1458).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1394", url: ccc("__P42") },
        { paragraphs: "1452, 1458", url: ccc("__P4D") },
        { paragraphs: "1849–1851", url: ccc("__P6A") },
        { paragraphs: "1854–1864", url: ccc("__P6C") },
        { paragraphs: "1874–1876", url: ccc("__P6E") },
      ],
      scripture: [
        { passage: "1 John 5:16–17", url: bible("1john/5") },
        { passage: "Galatians 5:19–21", url: bible("galatians/5") },
        { passage: "Matthew 19:16–19", url: bible("matthew/19") },
      ],
      documents: ["reconciliatio-et-paenitentia", "st-trent-14"],
    },
    resources: ["video-ascension-mortal-venial", "ca-do-venial-sins-matter", "augustine-enchiridion"],
    related: ["confession", "how-to-go-to-confession", "returning-after-mortal-sin", "who-can-receive-communion", "temptation", "what-is-sin"],
  },
  {
    slug: "anointing-of-the-sick",
    title: "Anointing of the Sick",
    question: "What is the Anointing of the Sick?",
    alsoKnownAs: ["Last rites", "Extreme Unction", "Sacrament of the sick", "Viaticum"],
    category: "sacraments",
    keywords: ["anointing", "last rites", "extreme unction", "sick", "seriously ill", "dying", "hospital", "hospice", "nursing home", "priest for the sick", "call a priest", "before surgery", "elderly", "old age", "oil of the sick", "James 5", "viaticum", "sacraments for the dying", "caregiver"],
    summary:
      "The Anointing of the Sick is the sacrament Christ gives to strengthen Catholics who are seriously ill or weakened by old age. A priest lays hands on the sick person, prays over them, and anoints their forehead and hands with blessed oil. It brings the Holy Spirit's strength, peace, and courage, forgives sins, and sometimes restores bodily health if that is God's will. It is not only for the dying: you do not need to wait until death is near to ask for it.",
    explanation: [
      "In Scripture: when Jesus sent out the Twelve, they anointed many sick people with oil and healed them (Mark 6:13). The Letter of James gives the instruction the Church still follows: anyone who is sick should call for the presbyters of the Church, who are to pray over the sick person and anoint him with oil in the Lord's name; the prayer offered in faith will save the sick person, the Lord will raise him up, and any sins he has committed will be forgiven (James 5:14–15). The Council of Trent taught that the sacrament is “alluded to” in Mark and “promulgated by James” (CCC 1511).",
      "Old Testament background: Israel brought sickness before God in lament and prayer (Psalm 38; Isaiah 38), and God revealed himself as the Lord who heals his people (Exodus 15:26). The prophets looked ahead to a time when God would forgive his people and heal every illness (CCC 1502). Jesus healed the sick and forgave sins, and he identified himself with them, counting care for the sick as care for him (Matthew 25:36; CCC 1503).",
      "In the early Church: the anointing of the sick with blessed oil is attested from ancient times in the liturgies of both East and West (CCC 1512). Pope Paul VI singled out the letter of Pope Innocent I to Bishop Decentius of Gubbio (416) and the ancient Roman prayer for blessing the oil of the sick, which begins by asking the Lord to send the Holy Spirit, the Paraclete (Sacram unctionem infirmorum, 1972). Over the centuries the sacrament came to be given mostly to the dying and was called “Extreme Unction,” but the Church never stopped praying for the sick person's recovery (CCC 1512).",
      "Who may receive it: a Catholic who has reached the use of reason and who is beginning to be in danger because of illness or old age (canon 1004). It is fitting before a serious operation, and for elderly people whose frailty is increasing (CCC 1514–1515). If it is doubtful whether the person has reached the use of reason, is seriously ill, or has already died, the priest is to give the sacrament (canon 1005). It is given to those who would have asked for it when they were able, even if they can no longer speak (canon 1006).",
      "More than once: yes. Someone who recovers can receive it again in a later serious illness, and it can be repeated if the same illness becomes more serious (CCC 1515; canon 1004).",
      "What happens: only a priest or bishop can give it (CCC 1516). It can be celebrated at home, in a hospital, or in church, for one person or for several together, and fittingly within Mass (CCC 1517). The priest lays his hands on the sick person in silence, prays over them, and anoints the forehead and hands with oil blessed by the bishop, saying: “Through this holy anointing may the Lord in his love and mercy help you with the grace of the Holy Spirit. May the Lord who frees you from sin save you and raise you up” (CCC 1513, 1519).",
      "Anointing, Confession, and Viaticum: “last rites” is a common name for the sacraments the Church offers at the end of life: Penance, the Anointing of the Sick, and the Eucharist given as Viaticum to someone about to leave this life (CCC 1524–1525). They are distinct. Confession is the ordinary way serious sins are forgiven; the Anointing also forgives sins when the sick person was not able to go to Confession (CCC 1532). Viaticum, from the Latin for provisions for a journey, should be the last sacrament of the earthly journey (CCC 1517). When possible, the sick person goes to Confession first and receives Communion afterward (CCC 1517).",
      "Common misunderstandings: being anointed does not mean a person is about to die, and asking for it is not giving up hope; the Church asks for healing of soul, and of body if that is God's will (CCC 1520). Families sometimes wait until the sick person can no longer take part. It is better to call while they are conscious and can also go to Confession and receive Communion.",
      "For families and caregivers: call the parish office and ask for a priest to anoint the sick person, giving their name, where they are, and how serious the situation is. Ask the parish how to reach a priest in an emergency. Hospitals, hospices, and nursing homes often have a chaplain who can help. The Church asks the whole community to surround the sick with prayer and attention (CCC 1516), so you can pray with them, read Scripture, and, if possible, be present when the priest comes.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1499", url: ccc("__P4J") },
        { paragraphs: "1502–1513", url: ccc("__P4K") },
        { paragraphs: "1514–1516", url: ccc("__P4L") },
        { paragraphs: "1517–1519", url: ccc("__P4M") },
        { paragraphs: "1520–1523", url: ccc("__P4N") },
        { paragraphs: "1524–1525", url: ccc("__P4O") },
        { paragraphs: "1526–1532", url: ccc("__P4P") },
      ],
      scripture: [
        { passage: "Mark 6:7–13", url: bible("mark/6") },
        { passage: "James 5:13–16", url: bible("james/5") },
        { passage: "Exodus 15:26", url: bible("exodus/15") },
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
      ],
      documents: ["sacram-unctionem-infirmorum", "canon-law-orders-marriage"],
    },
    resources: ["video-cc-anointing", "usccb-anointing-of-the-sick", "ca-anointing-of-the-sick", "video-ciy-207-anointing", "video-ti-anointing"],
    related: ["seven-sacraments", "confession", "what-is-the-eucharist", "catholic-funerals-and-grief", "what-happens-when-we-die", "chiara-badano"],
  },
  {
    slug: "marriage-sacrament",
    title: "The Sacrament of Marriage",
    question: "What makes marriage a sacrament?",
    alsoKnownAs: ["Matrimony", "Sacrament of Matrimony", "Holy Matrimony"],
    category: "sacraments",
    keywords: ["marriage", "matrimony", "Catholic wedding", "sacramental marriage", "vows", "consent", "indissoluble", "covenant", "Cana", "two become one flesh", "who marries the couple", "can marriage be dissolved", "marrying in the Church", "divorce", "why can't Catholics divorce", "indissolubility"],
    summary:
      "God created marriage from the beginning as a lifelong covenant between a man and a woman, ordered to their good and to the gift of children. When both spouses are baptized, Christ raises their marriage to a sacrament: their union becomes a living sign of his own faithful love for the Church, and it gives them the grace to love each other as he loves. In the Latin Church, the spouses themselves confer the sacrament on each other by their consent.",
    explanation: [
      "From creation: Genesis teaches that a man leaves his father and mother and holds fast to his wife, and the two become one flesh (Genesis 2:24). The Church teaches that “God himself is the author of marriage” (CCC 1603).",
      "Raised by Christ: Jesus worked his first sign at a wedding at Cana (John 2:1–11), and he taught that marriage is permanent: no human being may separate what God has joined (Matthew 19:6; CCC 1613–1614). St. Paul compares the love of husband and wife to Christ's love for the Church and calls this a great mystery that points to Christ and the Church (Ephesians 5:32; CCC 1616).",
      "A sacrament between the baptized: the marriage covenant “between baptized persons has been raised by Christ the Lord to the dignity of a sacrament” (CCC 1601; canon 1055). For the baptized, a valid marriage is by that very fact a sacrament (canon 1055 §2).",
      "Who confers it: in the Latin Church the spouses are the ministers of the sacrament, giving it to each other by their free consent before the Church; the priest or deacon receives their consent in the Church's name, with two witnesses (CCC 1623, 1626; canon 1108). In the Eastern Churches, the priest or bishop is the minister and crowns the couple (CCC 1623).",
      "Its marks: unity, indissolubility, and openness to children are essential to marriage (CCC 1644–1652, 1664; canon 1056). A marriage between baptized persons that has been consummated can be dissolved by no human power (CCC 1640; canon 1141).",
      "Love's own language: Archbishop Fulton Sheen observed that love itself speaks in terms of permanence: lovers think of one person only, and of forever. He also noted that it is consent, not love, that actually makes a marriage: love makes a couple want to marry, but it is their vow that binds them [cite:sheen-moral-universe]. The Church teaches the same: the spouses' exchange of consent is what “makes the marriage” (CCC 1626). This does not make love unimportant. Feelings come and go, but consent is a free, lasting gift of self; married love, which involves the whole person, feelings and will alike (CCC 1643), is what that promise commits to and what the sacrament's grace is given to perfect (CCC 1641).",
      "Its grace: the sacrament strengthens the spouses to love each other faithfully, to grow in holiness together, and to welcome and raise their children (CCC 1641–1642, 1661).",
      "Why can't the Church allow divorce and remarriage? Jesus himself taught that a man who divorces his wife and marries another commits adultery against her (Mark 10:11), and he said Moses had permitted divorce because of the people's hardness of heart (Matthew 19:8). The Church therefore holds that a valid, consummated marriage between baptized persons “can never be dissolved,” and that “the Church does not have the power to contravene this disposition of divine wisdom” (CCC 1640). When a marriage was never valid, a Church tribunal can declare its nullity; see What if I've been married before?",
      "An early witness: around 110, St. Ignatius of Antioch wrote that “it becomes both men and women who marry, to form their union with the approval of the bishop, that their marriage may be according to God” (Letter to Polycarp 5).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1601", url: ccc("__P50") },
        { paragraphs: "1603–1605, 1613–1617", url: ccc("__P51") },
        { paragraphs: "1623", url: ccc("__P52") },
        { paragraphs: "1626", url: ccc("__P53") },
        { paragraphs: "1638–1642", url: ccc("__P54") },
        { paragraphs: "1643–1652", url: ccc("__P55") },
        { paragraphs: "1660–1666", url: ccc("__P57") },
      ],
      scripture: [
        { passage: "Genesis 2:18–24", url: bible("genesis/2") },
        { passage: "Matthew 19:3–9", url: bible("matthew/19") },
        { passage: "John 2:1–11", url: bible("john/2") },
        { passage: "Ephesians 5:21–33", url: bible("ephesians/5") },
        { passage: "Mark 10:2–12", url: bible("mark/10") },
      ],
      documents: ["canon-law-orders-marriage", "gaudium-et-spes", "familiaris-consortio"],
    },
    resources: ["video-cc-marriage", "fym-marriage-as-sacrament", "ignatius-to-polycarp", "sheen-moral-universe", "video-ascension-marriage-covenant"],
    related: ["seven-sacraments", "what-is-a-sacrament", "married-before-ocia", "raising-children-in-faith", "discovering-your-vocation"],
  },
];
