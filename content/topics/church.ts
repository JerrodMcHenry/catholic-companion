// Learn › The Church: the Church, Sacred Tradition, and Church authority.
// "Is the Bible the only authority?" lives in apologetics.ts because it carries a debate section.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const church: Topic[] = [
  {
    slug: "what-is-the-church",
    title: "The Church",
    question: "What is the Church?",
    alsoKnownAs: ["Body of Christ", "People of God", "Ecclesia"],
    category: "church",
    keywords: ["Church", "what is the church", "Body of Christ", "People of God", "ecclesia", "Catholic Church", "community of believers", "Church scandals", "corruption in the Church", "sinful Church", "personal relationship with Jesus", "do I need a church", "Jesus yes church no"],
    summary:
      "The word “church” means an assembly of people called together; for Christians it is the people God gathers in Christ throughout the world. The Church is at once the liturgical assembly, the local community, and the worldwide family of believers. Catholics believe the Church is the People of God and the Body of Christ, with Christ as its head.",
    explanation: [
      "The Greek word ekklesia, a “convocation,” was used in the Greek Old Testament for Israel gathered before God. The first Christians took it for themselves, seeing the Church as the heir of that assembly.",
      "God chose to save people not merely as individuals but by making them into a people. He prepared that people in Israel and gathered it anew in Christ.",
      "St. Paul calls the Church the Body of Christ, telling believers that together they are Christ's body (1 Corinthians 12:27). Christ is its head, and the Church is united to him and draws its life from him, above all in the Eucharist.",
      "Catholics believe Christ founded the Church on the apostles, with Peter at their head, and that it continues in the bishops in communion with the pope. The related questions explain this further.",
      "The abuse crisis: children and vulnerable adults were sexually abused by Catholic clergy, religious and others serving the Church, and some Church leaders failed to act or covered up crimes. Pope Francis acknowledged, with shame and repentance on behalf of the whole Church, that the Church did not act in time (Letter to the People of God, 1). The harm to survivors and their families is grave and lasting. The crisis, the Church's failures and its response are set out on their own page, “How should Catholics respond to the Church's abuse scandals?”",
      "Accountability and repentance: the same letter calls for holding accountable everyone who commits or covers up these crimes, and Church law now sets out duties to report abuse and its cover-up (Vos estis lux mundi). Justice for survivors, accountability and lasting reform are owed by the whole Church; they are explained, with the Church's law, on that page.",
      "If you have been harmed: where to get help and how to report abuse, including emergency contacts, is the first thing on “How should Catholics respond to the Church's abuse scandals?” The U.S. reporting links are also under Recommended resources below.",
      "The Church's claims and its members' conduct: the Church does not claim that its members or ministers are sinless: “All members of the Church, including her ministers, must acknowledge that they are sinners,” and the Church is “at once holy and always in need of purification” (CCC 827). Catholics believe that what Christ gives the Church, the Gospel and the sacraments, remains his gift even when those who serve it fail. That belief is no excuse for abuse or for protecting abusers. Jesus' own warning is severe: it would be better for someone to be thrown into the sea with a heavy millstone around his neck than to lead one of these little ones who believe in him into sin (Matthew 18:6).",
      "A personal relationship and the Church: faith is deeply personal; each of us must respond to Christ. But it is never private. “No one can have God as Father who does not have the Church as Mother” (CCC 181, quoting St. Cyprian). The apostles proclaimed Christ so that their hearers might share their fellowship, a fellowship with the Father and with his Son Jesus Christ (1 John 1:3), and the first believers gave themselves to the apostles' teaching, to life in common, to the breaking of the bread, and to the prayers (Acts 2:42). Catholics believe the Church is where Christ gives himself personally, above all in the sacraments.",
      "The assembly at Sinai: Moses recalls the day Israel stood before the Lord at Horeb, when God told him to gather the people to hear his words, so that they would learn to revere him and teach their children (Deuteronomy 4:10). The Hebrew verb for gathering the people shares its root with qahal, the assembly of Israel; the Greek Old Testament calls that day “the day of the assembly (ekklesia).” It is the word the first Christians chose for the Church (CCC 751).",
      "Moses shares his authority: Israel's leadership was never Moses alone. On his father-in-law's advice he appointed capable men over thousands, hundreds, fifties and tens to judge ordinary cases, bringing only the hard ones to him (Exodus 18:13–26). God took some of the spirit that was on Moses and gave it to seventy elders (Numbers 11:16–25), and before Moses died God told him to lay his hand on Joshua and give him part of his authority, so that the community would not be like sheep without a shepherd (Numbers 27:15–23). The NABRE notes on 1 Timothy 4:14 point back to Moses and Joshua as the background of the Church's laying on of hands. Catholics see here a pattern, not a proof: God guides his people through authority that is shared and handed on.",
      "Priests, kings and the Twelve: Israel had a priesthood for its worship and, from David onward, a royal house to which God promised a lasting dynasty (2 Samuel 7:8–16); the NABRE notes call this promise the basis of Jewish hope for an anointed son of David. Jesus chose twelve apostles, a number that the NABRE notes, with most interpreters, connect with the twelve tribes: a sign that he was gathering and renewing Israel (Matthew 10:1–4; 19:28; CCC 765). For Catholics the Church is the People of God gathered anew in Christ, not a people that replaces Israel: Paul insists that God's gifts and call are irrevocable (Romans 11:29; CCC 839).",
      "The Church and the Kingdom: Jesus proclaimed the Kingdom of God, and the Church and the Kingdom are not simply the same thing. The Church is “the Reign of Christ already present in mystery” (CCC 763), the seed and beginning of the Kingdom, which will be complete only when Christ comes again (CCC 764, 865). The NABRE note on Matthew 16:19 likewise speaks of an intimate connection between the Church and the Kingdom that is not an identification.",
      "What Jesus gave his community: he chose the Twelve with Peter at their head (CCC 765); promised Peter the keys and the power to bind and loose (Matthew 16:18–19); gave binding and loosing to the disciples gathered as the Church (Matthew 18:15–20); sent the eleven to make disciples of all nations (Matthew 28:16–20); breathed the Holy Spirit on them and gave them authority to forgive sins (John 20:19–23); and prayed that all who would believe through their word might be one (John 17:20–21). At Pentecost the Holy Spirit came upon the disciples, and the Church was openly displayed and began its mission to the nations (Acts 1–2; CCC 767).",
      "Body, people, temple and bride: the New Testament uses several images, none of them enough on its own. The Church is the Body of Christ, with many members and gifts (1 Corinthians 12); the People of God, to whom Israel's titles are now applied (1 Peter 2:9–10); a temple of living stones built on the foundation of the apostles and prophets, with Christ as the cornerstone (Ephesians 2:19–22; 1 Peter 2:4–5); and the bride whom Christ loves and makes holy (Ephesians 5:25–27; CCC 789, 796). Paul also calls the Church of the living God the pillar and ground of the truth (1 Timothy 3:15).",
      "Visible and spiritual: Catholics believe the Church is both a visible community, with its teaching, sacraments and ordained ministers, and a spiritual communion of grace. The Second Vatican Council says these are not two realities but “one complex reality which coalesces from a divine and a human element,” and compares it, by analogy, with the mystery of the incarnate Word (Lumen Gentium 8; CCC 771, 779).",
      "Is the true Church invisible: many Protestants hold that the true Church is the invisible company of all the elect, known only to God, while visible churches are more or less pure (Westminster Confession 25.1–4). Catholics agree that only God sees hearts, and that a person can belong to the Church “in body” but not “in heart” (CCC 837). But in the New Testament the Church is something a dispute can be brought to (Matthew 18:17), that has appointed leaders (Acts 14:23; 20:28), and that gathers in one place for the Lord's Supper (1 Corinthians 11:18–20). A purely invisible Church could do none of these things. The fuller discussion is in “Why is the Church called one, holy, catholic and apostolic?”.",
      "Why the Catholic Church: Catholics believe that the one Church of Christ “subsists in the Catholic Church, which is governed by the successor of Peter and by the Bishops in communion with him” (Lumen Gentium 8): the Church Christ founded continues, with all the elements he gave it, in that communion. The reasons are set out in “Did Jesus found a Church?”, “Did Jesus make Peter the leader of the apostles?” and “Why become Catholic?”. The same Council teaches that many elements of sanctification and truth are found outside the Church's visible structure, that baptized Christians of other communities are brothers and sisters in the Lord (CCC 818–819), and that belonging to the Church does not save anyone who does not persevere in charity (CCC 837). Who can be saved, and how, is discussed in “Can non-Christians be saved?”.",
      "Living in the Church: for most people the Church is a parish, the place of Baptism, the Sunday Eucharist, Confession, prayer with others, and service to the poor. Anyone exploring the faith can begin by visiting a parish and asking about OCIA: see “How do I find a parish?” and “What is OCIA?”.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "751–752, 761–767", url: ccc("__P27") },
        { paragraphs: "771, 779, 781–797", url: ccc("__P28") },
        { paragraphs: "818–819, 827, 837–839", url: ccc("__P29") },
        { paragraphs: "181", url: ccc("__P12") },
      ],
      scripture: [
        { passage: "Matthew 16:18", url: bible("matthew/16") },
        { passage: "1 Corinthians 12:12–27", url: bible("1corinthians/12") },
        { passage: "Ephesians 1:22–23", url: bible("ephesians/1") },
        { passage: "Matthew 18:1–7", url: bible("matthew/18") },
        { passage: "1 John 1:1–4", url: bible("1john/1") },
        { passage: "Acts 2:42–47", url: bible("acts/2") },
        { passage: "Deuteronomy 4:9–14", url: bible("deuteronomy/4") },
        { passage: "Exodus 18:13–26", url: bible("exodus/18") },
        { passage: "Numbers 11:16–25", url: bible("numbers/11") },
        { passage: "Numbers 27:15–23", url: bible("numbers/27") },
        { passage: "2 Samuel 7:8–16", url: bible("2samuel/7") },
        { passage: "Matthew 10:1–4", url: bible("matthew/10") },
        { passage: "Matthew 18:15–20", url: bible("matthew/18") },
        { passage: "John 17:20–23", url: bible("john/17") },
        { passage: "John 20:19–23", url: bible("john/20") },
        { passage: "Acts 1:1–2:41", url: bible("acts/2") },
        { passage: "Ephesians 2:19–22", url: bible("ephesians/2") },
        { passage: "1 Peter 2:4–10", url: bible("1peter/2") },
        { passage: "1 Timothy 3:14–16", url: bible("1timothy/3") },
      ],
      documents: ["lumen-gentium", "vos-estis-lux-mundi", "letter-to-the-people-of-god", "unitatis-redintegratio"],
    },
    resources: ["usccb-how-to-report-abuse", "usccb-victim-assistance", "catholic-bishop-abuse-reporting", "catholicculture-church-not-christ", "loyola-jesus-head-of-the-church", "video-schmitz-straight-to-jesus", "video-ciy-107-origin-church", "video-ciy-114-church-one", "westminster-confession"],
    related: ["abuse-crisis", "did-jesus-found-a-church", "what-is-the-pope", "bishops-priests-deacons", "what-is-sacred-tradition", "what-does-catholic-mean", "apostolic-succession", "what-is-the-magisterium", "marks-of-the-church", "why-become-catholic", "finding-a-parish"],
  },
  {
    slug: "what-is-sacred-tradition",
    core: 2,
    title: "Sacred Tradition",
    question: "What is Sacred Tradition?",
    alsoKnownAs: ["Apostolic Tradition", "Tradition and traditions"],
    category: "bible",
    keywords: ["Tradition", "Sacred Tradition", "oral tradition", "apostolic tradition", "traditions of men", "Scripture and Tradition", "handing on the faith", "deposit of faith", "rule of faith", "development of doctrine", "doctrinal development", "Newman", "Vincent of Lérins", "Mark 7", "tradition of the elders", "Magisterium and Scripture", "Holy Tradition", "Papias", "are Catholic doctrines invented", "2 Thessalonians 2:15", "1 Corinthians 11:2", "John 21:25", "oral tradition later written down", "private revelation", "ecclesiastical traditions", "liturgical discipline", "theological opinion", "innovation", "how to tell Tradition from innovation", "everywhere, always, by all", "Eastern Patriarchs"],
    summary:
      "Sacred Tradition is the living handing on of the Gospel that comes from the apostles, through the Church, by the power of the Holy Spirit. The apostles passed on what they received from Christ both by preaching and example and in writing, in the Scriptures. Catholics believe Scripture and Tradition flow from the same divine source and together form one deposit of God's word, entrusted to the Church.",
    explanation: [
      "Christ commanded the apostles to preach the Gospel. They handed it on in two ways: by word of mouth, example, and the institutions they established, and in writing (CCC 75–76). To keep the Gospel whole and alive, they left bishops as their successors (CCC 77).",
      "This living transmission is called Tradition. The first Christians did not yet have a written New Testament, and the New Testament itself shows the process (CCC 83). St. Paul praises the Corinthians for keeping the traditions he passed on to them (1 Corinthians 11:2), tells the Thessalonians to keep hold of the traditions he taught them, whether by word or by letter (2 Thessalonians 2:15), and tells Timothy to pass on what he heard from Paul to trustworthy people who can teach others (2 Timothy 2:2). John's Gospel itself says that Jesus did much that is not written in it (John 20:30; 21:25).",
      "One source, two ways of handing it on: Scripture and Tradition, “flowing out from the same divine well-spring, come together in some fashion to form one thing” (CCC 80). So the Church “does not derive her certainty about all revealed truths from the holy Scriptures alone” (CCC 82). Tradition does not add a second gospel; it hands on the same word of God that Scripture puts in writing (CCC 81).",
      "Early witnesses: around 180, St. Irenaeus asked what Christians would do if the apostles had left no writings, and answered that they would follow the tradition the apostles handed down to those to whom they entrusted the churches (Against Heresies 3.4.1). Around 375, St. Basil the Great wrote that some of the Church's beliefs and practices come from written teaching and others from the unwritten tradition of the apostles, giving as examples signing with the cross and facing east to pray, and that both “have the same force” (On the Holy Spirit 27.66).",
      "Apostolic Tradition is different from the many theological, liturgical, and devotional traditions that grow up in local churches. Those customs can be kept, changed, or set aside under the Church's guidance; the Tradition that comes from the apostles cannot (CCC 83).",
      "The Church's teaching office does not stand above Scripture and Tradition. It “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10).",
      "Where other Christians differ: Protestants agree that the apostles taught by word of mouth, and that Paul's “traditions” were authoritative. Many hold that whatever the apostles taught that is needed for salvation was later written down, so that Scripture is now the only infallible rule, by which Church traditions are tested. Catholics answer that the New Testament never says its own writings replace the apostolic tradition, and that the Church needed that tradition to recognize which books belong in the New Testament. Orthodox Christians, like Catholics, receive Scripture within Holy Tradition. See “Is the Bible the only authority?”",
      "In the Old Testament: handing on God's word was already the way of Israel. Deuteronomy tells parents to keep God's words on their hearts and teach them to their children, and, when a child asks what the commandments mean, to tell the story of the exodus (Deuteronomy 6:6–7, 20–25). Psalm 78 recounts what the ancestors told, so that the next generation would know the LORD's deeds and set their hope in him (Psalm 78:3–7), and Israel's Scriptures were read and explained to the assembled people (Nehemiah 8:8). Christians see a pattern here, not an identity: Judaism has its own understanding of teaching handed down alongside the written Torah (the Gospels speak of “the tradition of the elders,” Mark 7:5), and it is not the same thing as the apostolic Tradition, which hands on the Gospel of Christ (CCC 83).",
      "Handing on, in the New Testament: Paul uses the language of tradition. He handed on to the Corinthians what he had received about the Lord's Supper (1 Corinthians 11:23) and about Christ's death, burial, resurrection and appearances (1 Corinthians 15:3–5); the NABRE notes say the latter is drawn from older creedal formulas Paul could take for granted. The first believers devoted themselves to the apostles' teaching, to fellowship, to the breaking of the bread and to the prayers (Acts 2:42). Timothy is to hold as his norm the sound words he heard from Paul and to guard the trust committed to him with the help of the Holy Spirit (2 Timothy 1:13–14), and to entrust what he heard to faithful people who will teach others (2 Timothy 2:2). These passages show apostolic teaching passed on by word and practice as well as by letter. By themselves they do not settle which later teachings are apostolic; that is the question the rest of this page takes up.",
      "Jesus and the tradition of the elders: in Mark 7, Pharisees and scribes ask why Jesus' disciples eat without the ritual hand-washing required by the tradition of the elders. Jesus answers with Isaiah and gives an example: a vow, qorban, by which a son could dedicate his goods to God and so withhold support from his parents, letting a human rule void God's command to honour father and mother (Mark 7:1–13). Protestants rightly draw from this that no tradition may override God's word. Catholics agree, and draw the line in the same place: apostolic Tradition hands on the word of God itself, while human customs, including the Church's own, are judged by that word and may be changed (CCC 83; Dei Verbum 10). Jesus condemns traditions that nullify God's command, not handing on as such: Luke says the Gospel itself was first handed down by eyewitnesses (Luke 1:2).",
      "Not every old practice is apostolic: the Catholic distinction cuts both ways. The Catechism separates apostolic Tradition from the many theological, disciplinary, liturgical and devotional traditions of local churches (CCC 83). Basil counted praying toward the east among the unwritten customs from the apostles, yet Catholics do not treat it as revealed doctrine. Disciplines can change: the Latin Church normally ordains celibate men as priests, while the Eastern Churches have long ordained married men (CCC 1579–1580). And some early claims to oral tradition proved mistaken. Irenaeus cited elders who had known John for the claim that Jesus taught past the age of forty (Against Heresies 2.22.5) [cite:irenaeus-against-heresies-2-22], and repeated a saying about vines with ten thousand branches handed on through the elders and Papias (5.33.3) [cite:irenaeus-against-heresies-5-33]; Eusebius later judged that Papias had misunderstood the apostolic accounts, taking literally what was meant figuratively (Church History 3.39) [cite:eusebius-church-history-3]. The test the early Church applied was not private report but the public teaching held by the churches together.",
      "Five things that are not apostolic Tradition: Catholics distinguish Tradition, the word of God handed on from the apostles, from five other things. Human traditions that set aside God's command, which Jesus condemned (Mark 7:8–13). Ecclesiastical traditions: the theological, disciplinary and devotional customs of particular churches, which can be kept, changed or dropped (CCC 83). Liturgical disciplines, such as rules for fasting or the details of a rite, which the Church can change. Private revelations, even approved ones, which “do not belong, however, to the deposit of faith” and are not meant to improve or complete Christ's definitive revelation (CCC 67). And theological opinions, however ancient or learned: Vincent of Lérins said that whatever a teacher holds against all the rest, even a bishop or a martyr, is to be regarded as “a private fancy of his own” (Commonitorium 28). A belief is not part of Tradition merely because it is old, widespread or loved.",
      "Continuing Tradition, or teaching later written down? The strongest Protestant reading of 2 Thessalonians 2:15 is that the oral traditions Paul mentions were the same Gospel he also wrote, and that everything in them needed for salvation now stands in the New Testament. The letter itself lends some support: Paul reminds the Thessalonians that he told them these things in person and that they know what is restraining the lawless one (2 Thessalonians 2:5–6), a reference interpreters have debated ever since. If oral apostolic teaching could be lost, Protestants argue, unwritten tradition is no safe rule. Catholics answer that Tradition is not a store of separate facts, like the identity of that restrainer, but the apostolic faith as the Church lives, prays and teaches it: the rule of faith, the sacraments, the creed, the canon and the way of reading Scripture. Paul tells Timothy to guard that deposit and hand it on (2 Timothy 1:13–14; 2:2), and John says Jesus did far more than could ever be written (John 21:25). These verses do not prove what Tradition contains. They show that the apostles expected the faith to be handed on by teaching as well as by writing, and never said that the first way would end.",
      "Telling Tradition from innovation: the early Church developed tests. Irenaeus appealed to the public teaching of the apostolic churches, open for anyone to see (Against Heresies 3.3.1). Vincent of Lérins proposed holding the faith believed “everywhere, always, by all” (Commonitorium 2); when a novelty spreads, he advised preferring the decrees of an ancient general council, and then the agreement of the Fathers who remained in the communion of the one Catholic Church (Commonitorium 3). Catholic teaching adds the liturgy, the sense of the faith of the whole people of God (CCC 91–93), and finally the judgment of the Magisterium, which teaches “only what has been handed on” (Dei Verbum 10). The traditions apply such tests differently. Protestants hold that Scripture is the only sure test. Orthodox Christians stress the reception of the whole Church: the 1848 Encyclical of the Eastern Patriarchs calls “the very body of the Church, even the people themselves” the protector of religion (§17) [cite:encyclical-eastern-patriarchs]. Vincent's rule has its own limits: taken strictly, few doctrines were explicitly confessed everywhere and always, so Catholics apply it together with his account of growth (Commonitorium 23).",
      "In the early Church: around 96, Clement of Rome wrote that the apostles received the gospel from Jesus Christ, as Christ came from God, and that as they preached they appointed bishops and deacons in the churches (1 Clement 42) [cite:clement-1-corinthians]. Around 180, Irenaeus pointed to “the tradition of the apostles manifested throughout the whole world,” which anyone could see in every church (Against Heresies 3.3.1) [cite:irenaeus-against-heresies-3-3], and summarized the faith the Church received from the apostles, believed and handed down alike in Germany, Spain, Gaul and the East (1.10.1–2) [cite:irenaeus-against-heresies-1-10]. Around 200, Tertullian set out the rule of faith and argued that the Scriptures belong to those who hold the rule handed down from the apostles (Prescription Against Heretics 13, 19, 37) [cite:tertullian-prescription]. These writers do not set Tradition against Scripture: they appeal to both, with the rule of faith as the key for reading Scripture.",
      "Evidence Protestants cite: some Fathers speak of Scripture in ways that seem to favour Scripture alone, and they should be heard. Cyril of Jerusalem told those preparing for Baptism not to believe even him unless he gave proof from the divine Scriptures (Catechetical Lecture 4.17) [cite:cyril-catechetical-lecture-4]. Athanasius wrote that the inspired Scriptures are “sufficient to declare the truth” (Against the Heathen 1.3) [cite:athanasius-against-heathen]. Augustine said that all matters of faith and of life are found among the things plainly set down in Scripture (On Christian Doctrine 2.9) [cite:augustine-christian-doctrine-2], and Vincent of Lérins called the canon complete and more than sufficient (Commonitorium 2.5) [cite:vincent-commonitorium]. These are real statements of Scripture's supreme authority. Yet the same writers also rely on the Church's creed and teachers: Cyril hands on the Creed, to be learned by heart, as the most important points gathered from all the Scriptures (Lecture 5.12) [cite:cyril-catechetical-lecture-5]; Athanasius commends the works of the Church's teachers in the same sentence; and Vincent says that because heretics read Scripture in as many ways as there are interpreters, it must be read with the Church's understanding. Reading them as either modern Protestants or modern Catholics imposes later categories on them.",
      "Scripture, Tradition and the Magisterium: Tradition and Scripture “form one sacred deposit of the word of God, committed to the Church.” The task of authentically interpreting it belongs to the living teaching office, which “is not above the word of God, but serves it, teaching only what has been handed on” (Dei Verbum 10). The Magisterium is not a source of new revelation: everything it proposes as revealed it draws from that one deposit. It is exercised by the bishops in communion with the bishop of Rome (CCC 85), most solemnly in ecumenical councils and papal definitions, with the conditions and limits set out in “Who teaches with authority in the Church?” and “What is papal infallibility?”. Theologians and biblical scholars prepare the Church's judgment by their study (Dei Verbum 12, 23), and the whole people of God, through the supernatural sense of the faith, shares in understanding and handing on revealed truth (CCC 91–93). The Council concludes that Tradition, Scripture and the Magisterium are so linked “that one cannot stand without the others” (Dei Verbum 10).",
      "How doctrine develops: revelation is complete in Christ, but the Church's understanding of it grows (Dei Verbum 8; CCC 66, 94). Around 434, St. Vincent of Lérins distinguished true progress from alteration: doctrine should grow as a body grows from childhood to maturity, remaining the same person, “in the same doctrine, in the same sense, and in the same meaning” (Commonitorium 23). The First Vatican Council made his words its own (Dei Filius 4). Controversy often prompted clarification: the Council of Nicaea's “consubstantial” (325) answered Arius; the Council of Chalcedon (451) confessed one Christ in two natures; the Fourth Lateran Council (1215) and Trent used “transubstantiation” for the Eucharistic change the Church already believed; and the First Vatican Council (1870) defined papal infallibility. These cases are traced in “What is the Trinity?”, “Who is Jesus?”, “What is the Real Presence of Jesus in the Eucharist?” and “What is papal infallibility?”. (This paragraph combines Church teaching with historical summary.)",
      "Development or invention: critics argue that later definitions add to the faith. St. John Henry Newman's Essay on the Development of Christian Doctrine (1845) answered that a living idea unfolds over time, and proposed tests for telling healthy development from corruption: it keeps the same type, principles and organization, its beginnings anticipate its later phases, its later forms protect its earlier ones, and it shows a power of assimilation and lasting vigour. “Here below,” he wrote, “to live is to change, and to be perfect is to have changed often” [cite:newman-essay-development]. Newman's tests are an influential theological account, not defined Church teaching. The Church's own claim is narrower: a definition makes explicit what was received and creates no new revelation (CCC 66, 88). Nor is every historical practice or opinion a development; the Church distinguishes doctrine from theological opinion and from changeable discipline. Whether a particular definition is faithful development is exactly what Orthodox and Protestant Christians sometimes dispute.",
      "Other traditions: the Orthodox Church in America describes Holy Tradition as the ongoing life of God's people, in which the Bible holds first place, followed by the liturgy, the decisions of councils, the Fathers, the lives of the saints, the canons and the icons, all organically linked [cite:oca-holy-tradition]. Orthodox Christians therefore agree with Catholics that Scripture lives within Tradition, but they do not accept the Catholic understanding of the papal teaching office. The Oriental Orthodox Churches, which recognize the first three ecumenical councils, also do not accept the primacy and jurisdiction the Catholic Church attributes to the bishop of Rome. Protestant confessions differ again, and many value the creeds and the early Church while holding Scripture as the only infallible rule; see “Is the Bible the only authority?”.",
      "For your life: Tradition is not a museum. The faith reaches each Christian through people, parents, catechists, the liturgy and the saints, and receiving it is itself an act of trust in Christ, who promised that the Spirit of truth would guide his disciples (John 16:13).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "66–67", url: ccc("__PH") },
        { paragraphs: "75–79", url: ccc("__PK") },
        { paragraphs: "80–83", url: ccc("__PL") },
        { paragraphs: "84–95", url: ccc("__PM") },
      ],
      scripture: [
        { passage: "2 Thessalonians 2:15", url: bible("2thessalonians/2"), note: "Paul tells the Thessalonians to hold fast to the traditions they were taught, by an oral statement or by letter. The NABRE notes link the verse with the oral message and letter mentioned in 2:2, which concerned confusion about the Lord's coming. It shows apostolic teaching given both orally and in writing; Dei Verbum 8 cites it. The verse itself does not list what the oral teaching contained." },
        { passage: "1 Corinthians 11:2", url: bible("1corinthians/11"), note: "Paul praises the Corinthians for holding to the traditions he handed on, then corrects their conduct at the Lord's Supper by repeating what he received from the Lord and handed on. The NABRE note calls 11:23–25 the earliest written account of the institution of the Eucharist. “Handing on” is the vocabulary of tradition." },
        { passage: "2 Timothy 2:2", url: bible("2timothy/2"), note: "What Timothy heard from Paul he is to entrust to faithful people able to teach others: four generations of transmission in one verse. The NABRE note stresses the concern to safeguard the faith and pass it on through trustworthy people. Catholics see here the link between Tradition and the Church's ministers (Dei Verbum 7–8)." },
        { passage: "John 20:30–31", url: bible("john/20"), note: "Jesus did many signs not written in this book; these were written so that readers may believe. The Gospel does not claim to record everything; Catholics cite it, with John 21:25, as a reminder that the apostolic witness was larger than any one writing." },
        { passage: "Deuteronomy 6:4–9, 20–25", url: bible("deuteronomy/6"), note: "The Shema and the command to teach God's words to one's children; when a child asks what the commandments mean, the parent tells the story of the exodus. Israel's own practice of handing on faith in the home, read first in its own setting." },
        { passage: "Psalm 78:1–8", url: bible("psalms/78"), note: "A recital of Israel's history; the NABRE notes describe its introduction as inviting Israel to learn the lessons in its traditions. What the ancestors recounted is passed to the next generation. Israel's practice of remembering, not a statement about Christian Tradition." },
        { passage: "1 Corinthians 15:1–8", url: bible("1corinthians/15"), note: "Paul reminds the Corinthians of the gospel he handed on, which he had himself received: Christ died for our sins, was buried, was raised and appeared. The NABRE notes explain that the wording comes from older creedal formulas, the common ground of all Christian preaching. An explicit example of tradition before and alongside the written New Testament." },
        { passage: "Acts 2:42–47", url: bible("acts/2"), note: "The first of Luke's summaries of the Jerusalem community, which the NABRE notes call somewhat idealized: devotion to the apostles' teaching, fellowship, the breaking of the bread and the prayers. Dei Verbum 10 cites verse 42 for the whole people holding fast to the deposit of faith." },
        { passage: "2 Timothy 1:13–14", url: bible("2timothy/1"), note: "Timothy is to take as his norm the sound words he heard from Paul and to guard the trust committed to him, with the help of the Holy Spirit. The NABRE note discusses the difficult Greek term for this trust (also in 1:12). The Church's phrase “deposit of faith” comes from this language (CCC 84)." },
        { passage: "Mark 7:1–13", url: bible("mark/7"), note: "A dispute over ritual hand-washing and the tradition of the elders, which the NABRE notes describe as unwritten rules held binding by the scribes and Pharisees; Jesus condemns the use of a qorban vow to evade the duty to support one's parents. The passage rejects human tradition that voids God's command; Catholics agree, and distinguish such traditions from apostolic Tradition (CCC 83)." },
        { passage: "2 Thessalonians 2:1–6", url: bible("2thessalonians/2"), note: "Paul reminds the Thessalonians that he told them about the day of the Lord in person, and that they know what is restraining the lawless one. Oral teaching they shared that later readers cannot recover with certainty; Protestants and Catholics draw different lessons from it." },
        { passage: "John 21:24–25", url: bible("john/21"), note: "The Gospel ends by saying that Jesus did many other things, too many for the world to contain the books that could be written. The Gospel does not claim to record everything." },
      ],
      documents: ["dei-verbum", "vatican-i-dei-filius"],
    },
    resources: ["ca-scripture-and-tradition", "irenaeus-against-heresies-3-4", "basil-on-the-holy-spirit", "video-ascension-scripture-and-tradition", "video-ciy-scripture-tradition-cavins", "video-barron-development-of-doctrine", "newman-essay-development", "vincent-commonitorium", "clement-1-corinthians", "irenaeus-against-heresies-3-3", "irenaeus-against-heresies-1-10", "irenaeus-against-heresies-2-22", "irenaeus-against-heresies-5-33", "eusebius-church-history-3", "tertullian-prescription", "cyril-catechetical-lecture-4", "cyril-catechetical-lecture-5", "athanasius-against-heathen", "augustine-christian-doctrine-2", "oca-holy-tradition", "vid-day-10-the-apostolic-tradition", "vid-saint-paul-and-tradition", "encyclical-eastern-patriarchs", "westminster-confession", "formula-of-concord", "anglican-articles-of-religion"],
    related: ["sola-scriptura", "what-is-the-bible", "divine-revelation", "what-is-the-magisterium", "papal-infallibility", "what-is-dogma", "inspiration-of-scripture", "catholic-bible-books"],
    debate: {
      catholicPosition: {
        summary:
          "Sacred Tradition is the living transmission of the word of God, entrusted by Christ and the Holy Spirit to the apostles and handed on by their successors. With Sacred Scripture it forms one sacred deposit of the word of God, and the Church receives both with the same loyalty and reverence. It is distinct from the theological, disciplinary, liturgical and devotional traditions of particular churches, which can change.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "The apostles taught orally as well as in writing, and their teaching was authoritative. But what they taught that is necessary for salvation is preserved in Scripture, which is now the only infallible rule, and later church traditions, however venerable, are to be tested by it. The Westminster Confession forbids adding “traditions of men” to Scripture (1.6), while Lutheran and Anglican confessions receive the ancient creeds as faithful witnesses.",
          variations:
            "Lutherans and Anglicans have generally kept much of the Church's historic liturgy and customs, retaining what Scripture does not forbid; Reformed churches have traditionally admitted into worship only what Scripture warrants. Evangelical churches vary widely.",
          arguments: [
            {
              id: "oral-later-written",
              claim: "The oral traditions Paul mentions (2 Thessalonians 2:15) were the same Gospel he preached and later wrote. Everything necessary from them is now in Scripture.",
              response:
                "Catholics agree that apostolic Tradition is not a second Gospel and that it hands on the same word Scripture contains (CCC 81). But the New Testament never says that everything necessary was written down, and some things all Christians rely on, the list of New Testament books above all, reached later generations through the Church's handing on, not through any inspired text. The Thessalonians' case also shows that Paul's spoken teaching included matters his letters only allude to (2 Thessalonians 2:5–6). Catholic Tradition is not a set of secret doctrines but the apostolic faith as the Church has confessed, prayed and lived it, open to examination in the Fathers, the liturgy and the councils.",
              authority: "apologetic-argument",
              reply: { objection: "If some oral teaching, like the identity of the restrainer, was lost, then oral tradition failed to preserve it. Why trust it for anything else?", response: "Catholics do not claim that every detail the apostles spoke was preserved; Tradition is not a record of every apostolic remark. They claim that the faith itself, the deposit Timothy was told to guard (2 Timothy 1:14), was preserved by the Church under the Spirit's guidance, as the canon itself was. Protestants who trust the Church's transmission of the canon already accept that some apostolic knowledge reached later Christians through the Church rather than through Scripture." },
              standing: "Both sides agree that apostolic teaching was oral before it was written, and that the written New Testament preserves its essentials. They disagree on whether anything binding reaches us outside Scripture. The canon is the strongest Catholic example; Protestants answer that the canon is a recognition of Scripture, not an added doctrine.",
              verses: ["2 Thessalonians 2:15", "2 Thessalonians 2:5–6", "2 Timothy 1:13–14"],
              ask: ["Oral tradition was written down", "2 Thessalonians 2:15", "Paul's traditions are in the Bible"],
            },
            {
              id: "unverifiable-tradition",
              claim: "Claimed oral traditions cannot be checked. Even in the second century, supposed traditions from the apostles turned out to be wrong.",
              response:
                "Catholics agree that private claims to oral tradition are unreliable, and this page gives examples from Irenaeus and Papias. That is why the early Church did not rely on private reports but on the public, common teaching of the apostolic churches (Irenaeus, Against Heresies 3.3.1), and why Catholics test Tradition by its agreement with Scripture, the creeds, the liturgy and the consensus of the Fathers. What cannot be traced in that public life of the Church is not proposed as apostolic Tradition.",
              authority: "apologetic-argument",
              standing: "The objection rightly rules out secret or private traditions, which the Catholic Church also rejects. Whether the public tests are enough to identify apostolic teaching beyond Scripture is the point still in dispute.",
              verses: ["2 Timothy 2:2"],
              ask: ["Oral tradition is unreliable", "Tradition is like a game of telephone", "How can we verify tradition"],
            },
          ],
          sources: ["westminster-confession", "formula-of-concord", "anglican-articles-of-religion"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Holy Tradition is the one life of the Church in the Holy Spirit, with Scripture at its heart, expressed in the liturgy, the councils, the Fathers and the saints, and kept by the whole body of the faithful. Orthodox Christians reject Scripture alone, but hold that doctrines defined in the West after the separation, and the papal teaching office, go beyond the common Tradition.",
          variations:
            "Orthodox theologians differ in how they speak of doctrinal development; many prefer to say that the Church expresses the unchanging faith in new words when heresy requires it.",
          arguments: [
            {
              id: "whole-body-guards",
              claim: "The guardian of Tradition is the whole body of the Church, not a teaching office: as the Eastern Patriarchs wrote, the protector of religion is the people themselves.",
              response:
                "Catholics agree that the whole people of God holds and hands on the faith: through the supernatural sense of the faith, the people “unfailingly adheres to this faith” (CCC 93). But in the great crises the faithful were divided, and they looked to their bishops gathered in council to settle what the faith was, as the Orthodox Church also does. Catholics hold that the bishops' teaching office serves the faith the whole Church holds; the disagreement with the Orthodox concerns above all the role of the bishop of Rome within that office.",
              authority: "apologetic-argument",
              standing: "Catholic teaching also holds that the whole people of God, by its supernatural sense of the faith, cannot err in matters of belief (Lumen Gentium 12). The disagreement is whether this sense of the faith needs a teaching office that can, in some cases, judge definitively, and whether the bishop of Rome has a particular role in it.",
            },
          ],
          sources: ["oca-holy-tradition", "encyclical-eastern-patriarchs"],
        },
      ],
    },
  },
  {
    slug: "what-is-the-pope",
    core: 4,
    title: "The Pope",
    question: "What is the pope?",
    alsoKnownAs: ["Papacy", "Bishop of Rome", "Successor of Peter", "Vicar of Christ"],
    category: "church",
    keywords: ["pope", "papacy", "Bishop of Rome", "Vatican", "Holy Father", "Peter", "Vicar of Christ", "papal authority", "pope and bishops", "universal jurisdiction", "primacy of the pope"],
    summary:
      "The pope is the Bishop of Rome and the successor of St. Peter, whom Jesus made the “rock” of his Church. He is the visible source and foundation of unity for the bishops and for all the faithful. The Church teaches that he has full, supreme, and universal authority to shepherd the whole Church, which he exercises together with the bishops in communion with him.",
    explanation: [
      "Jesus gave Simon the name Peter, meaning “rock,” and said that on this rock he would build his Church (Matthew 16:18). He gave Peter the keys of the kingdom, asked him to strengthen his brothers (Luke 22:32), and after the Resurrection commissioned him to feed his sheep (John 21:17).",
      "Catholics believe Peter's role continues in his successors as Bishop of Rome. Just as Peter and the other apostles formed one college, the pope and the bishops form one college today (CCC 880). The pope is “the perpetual and visible source and foundation of the unity” of the bishops and of all the faithful (CCC 882).",
      "When the pope, as supreme pastor and teacher of all the faithful, proclaims by a definitive act a doctrine of faith or morals, the Church teaches that he does so infallibly (CCC 891). Infallibility concerns this kind of definitive teaching; it does not mean the pope is sinless or that everything he says is infallible.",
      "How Scripture and the early Church support the papacy, and how Orthodox and Protestant Christians see it, are covered in “Did Jesus make Peter the leader of the apostles?” and “What is papal infallibility?”",
      "The pope and the bishops: the First Vatican Council defined that the pope has full, supreme, ordinary and immediate jurisdiction over the whole Church, and in the same text said that this power “by no means detracts from that ordinary and immediate power of episcopal jurisdiction” by which each bishop governs his own flock (Pastor Aeternus, ch. 3). The Second Vatican Council adds that bishops “are not to be regarded as vicars of the Roman Pontiffs” (Lumen Gentium 27), and that the college of bishops, together with the pope as its head and never without him, also holds supreme and full power over the Church (Lumen Gentium 22).",
      "What changes and what does not: the Church distinguishes the Petrine office, which it holds Christ instituted, from the many ways it has been exercised. Laws for the whole Church, pastoral structures and the size of the Roman Curia are, in the words of the Congregation for the Doctrine of the Faith, “more or less contingent” ways of serving unity (The Primacy of the Successor of Peter 10). St. John Paul II asked other Christians to help him find a way of exercising the primacy that gives up nothing essential to its mission yet is open to a new situation (Ut Unum Sint 95).",
    ],
    teaching: {
      catechism: [{ paragraphs: "880–882, 891", url: ccc("__P2A") }],
      scripture: [
        { passage: "Matthew 16:13–19", url: bible("matthew/16") },
        { passage: "Luke 22:31–32", url: bible("luke/22") },
        { passage: "John 21:15–17", url: bible("john/21") },
      ],
      documents: ["lumen-gentium", "vatican-i-pastor-aeternus", "st-cdf-primacy-1998", "ut-unum-sint"],
    },
    resources: ["ca-what-catholics-believe-about-the-pope", "video-hahn-pope-in-bible", "video-barron-church-built-on-rock", "vid-why-do-catholics-have-a-pope-origins", "vid-day-123-the-pope"],
    related: ["peter-the-rock", "papal-infallibility", "what-is-the-church", "bishops-priests-deacons"],
  },
  {
    slug: "bishops-priests-deacons",
    core: 4,
    title: "Bishops, Priests, and Deacons",
    question: "What do bishops, priests, and deacons do?",
    alsoKnownAs: ["Holy Orders", "Ordination", "Priesthood", "Clergy", "Hierarchy"],
    category: "church",
    keywords: ["bishop", "priest", "deacon", "clergy", "ordination", "Holy Orders", "diocese", "presbyter", "ordained ministry", "call no man father", "why call priests Father", "Matthew 23:9", "Holy Orders", "sacrament of Holy Orders", "ordination", "ordained", "priesthood", "ministerial priesthood", "priesthood of all believers", "women priests", "Melchizedek", "seminary", "vocation to the priesthood"],
    summary:
      "Bishops, priests, and deacons are the three degrees of the Sacrament of Holy Orders. Bishops are successors of the apostles, each shepherding a local Church, or diocese, in communion with the pope. Priests are their co-workers, who preach, celebrate the sacraments, and lead parishes. Deacons are ordained for service: they assist at the liturgy and distribute Communion, proclaim the Gospel and preach, bless marriages, preside at funerals, and serve in works of charity.",
    explanation: [
      "The New Testament already shows the apostles appointing leaders: seven men chosen to serve in Jerusalem (Acts 6:1–6), presbyters appointed in every church (Acts 14:23; Titus 1:5), and instructions for bishops and deacons (1 Timothy 3).",
      "Early in the second century, St. Ignatius of Antioch told the churches he addressed to follow the bishop, the presbytery, and the deacons, an early witness to this threefold ministry.",
      "Bishops receive the fullness of the sacrament. Priests share in their ministry, above all in celebrating the Eucharist. Deacons are ordained “not unto the priesthood, but unto the ministry” (CCC 1569).",
      "In the Latin Church, ordained ministers other than permanent deacons are normally chosen from among men who live a celibate life. Since the Second Vatican Council, the Latin Church has restored the permanent diaconate, which married men may receive; the Eastern Churches had always kept it.",
      "Why call priests “Father”? Jesus told his disciples not to call anyone on earth their father, because they have one Father, who is in heaven (Matthew 23:9). He said it while warning religious leaders against seeking honor, and in the same passage he says not to be called “Rabbi” or teacher (Matthew 23:8). Yet the New Testament uses “father” for spiritual leaders: St. Paul tells the Corinthians that he became their father in Christ Jesus through the Gospel (1 Corinthians 4:15), and St. John addresses some of his readers as fathers (1 John 2:13). Some Christians take Jesus' words literally and avoid the title out of reverence. Catholics read them as a warning against pride rather than a ban on the word: a Catholic Answers tract points out that the same passage appears to forbid the title “teacher,” which Paul uses freely (Ephesians 4:11), and argues that Jesus was warning people not to credit anyone with a fatherhood, or a kind or degree of fatherhood, that they do not really have [cite:ca-call-no-man-father]; calling a priest “Father” is a custom that expresses spiritual fatherhood. In one of his parables, Jesus has the rich man address Abraham as his father (Luke 16:24).",
      "The sacrament of Holy Orders: Holy Orders is “the sacrament through which the mission entrusted by Christ to his apostles continues to be exercised in the Church until the end of time” (CCC 1536). It has three degrees: bishop, priest (presbyter), and deacon.",
      "Old Testament priesthood: all Israel was called a priestly kingdom (Exodus 19:6), yet God set apart the tribe of Levi and the sons of Aaron to offer sacrifice on the people's behalf (CCC 1539). Christians have long seen a figure of Christ in Melchizedek, priest of God Most High, who brought out bread and wine (Genesis 14:18), and in the psalm addressed to the Messiah, which calls him a priest forever after the order of Melchizedek (Psalm 110:4; Hebrews 5:5–6; CCC 1544).",
      "One priest, Christ: the Letter to the Hebrews teaches that Christ offered himself once and for all (Hebrews 7:27). The Church agrees: “Only Christ is the true priest, the others being only his ministers” (CCC 1545). The ministerial priesthood does not add to Christ's priesthood or repeat his sacrifice; it makes his one priesthood present, as the Mass makes his one sacrifice present (CCC 1545).",
      "Instituted by Christ: Jesus chose the Twelve and sent them just as the Father had sent him (John 20:21). At the Last Supper he told them to do this in his memory (Luke 22:19), and the Church teaches that he thereby “constituted them priests of the New Testament” (CCC 1337).",
      "Laying on of hands: the apostles handed on ministry by prayer and the imposition of hands (Acts 6:6; 13:3). Paul reminds Timothy to rekindle the gift of God he received when Paul laid hands on him (2 Timothy 1:6; see 1 Timothy 4:14). The essential rite is still the bishop's laying on of hands with a prayer asking God to pour out the Holy Spirit for the ministry being conferred (CCC 1573).",
      "Early witnesses: writing around 96, St. Clement of Rome said the apostles “appointed the first fruits [of their labours]... to be bishops and deacons,” and arranged that when these died, “other approved men should succeed them in their ministry” (1 Clement 42, 44). Around 110, St. Ignatius of Antioch wrote, “See that you all follow the bishop, even as Jesus Christ does the Father, and the presbytery as you would the apostles” (Smyrnaeans 8), and of bishop, presbyters, and deacons, “Apart from these, there is no Church” (Trallians 3).",
      "A permanent character: like Baptism and Confirmation, ordination “confers an indelible spiritual character and cannot be repeated or conferred temporarily” (CCC 1582). The ordained minister acts in persona Christi Capitis, in the person of Christ the Head, above all in celebrating the sacraments (CCC 1548). His ministry does not depend on his personal holiness, though he is called to holiness.",
      "Who may be ordained: “Only a baptized man (vir) validly receives sacred ordination” (CCC 1577), because the Church holds itself bound by Christ's choice of men as apostles. Pope John Paul II declared that the Church has no authority at all to ordain women as priests, and that all the Church's faithful are to hold this judgment definitively (Ordinatio Sacerdotalis 4; the full text is linked below). In the same letter he noted that Mary received neither the apostles' mission nor the ministerial priesthood, which shows that this practice is not a judgment that women have lesser dignity (Ordinatio Sacerdotalis 3). No one has a right to be ordained; the Church calls candidates (CCC 1578).",
      "The priesthood of all believers: many Protestants cite 1 Peter 2:9, which calls all believers a chosen people and a royal priesthood, to argue that there is no separate ordained priesthood. Catholics agree that all the baptized share in Christ's priesthood. But Peter is quoting Exodus 19:6, and Israel was both a priestly people and served by ordained priests. The Church teaches that the common priesthood and the ministerial priesthood “differ essentially” and that the ministerial priesthood “is at the service of the common priesthood” (CCC 1547).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "874–879, 886", url: ccc("__P2A") },
        { paragraphs: "1554–1571", url: ccc("__P4U") },
        { paragraphs: "1577–1579", url: ccc("__P4X") },
        { paragraphs: "1336–1337", url: ccc("__P3Z") },
        { paragraphs: "1536", url: ccc("__P4R") },
        { paragraphs: "1539–1548", url: ccc("__P4T") },
        { paragraphs: "1573", url: ccc("__P4V") },
        { paragraphs: "1581–1584", url: ccc("__P4Y") },
      ],
      scripture: [
        { passage: "Acts 6:1–6", url: bible("acts/6") },
        { passage: "Acts 14:23", url: bible("acts/14") },
        { passage: "1 Timothy 3:1–13", url: bible("1timothy/3") },
        { passage: "Titus 1:5–9", url: bible("titus/1") },
        { passage: "Exodus 19:3–6", url: bible("exodus/19") },
        { passage: "Genesis 14:18–20", url: bible("genesis/14") },
        { passage: "Psalm 110:4", url: bible("psalms/110") },
        { passage: "Hebrews 5:1–10", url: bible("hebrews/5") },
        { passage: "Luke 22:14–20", url: bible("luke/22") },
        { passage: "2 Timothy 1:6", url: bible("2timothy/1") },
        { passage: "1 Peter 2:4–10", url: bible("1peter/2") },
      ],
      documents: ["lumen-gentium", "ordinatio-sacerdotalis"],
    },
    resources: ["video-cc-holy-orders", "ca-bishop-priest-deacon", "ca-call-no-man-father", "clement-1-corinthians", "ignatius-smyrnaeans", "ca-biblical-blueprint-priesthood", "video-pitre-priesthood-biblical", "video-schmitz-call-priests-father", "video-pitre-call-no-man-father", "video-bith-sacrament-orders"],
    related: ["apostolic-succession", "what-is-the-pope", "what-is-the-church", "what-is-sacred-tradition", "discovering-your-vocation", "stephen-first-martyr"],
  },
  {
    slug: "what-is-the-magisterium",
    core: 3,
    title: "The Magisterium",
    question: "Who teaches with authority in the Church?",
    alsoKnownAs: ["Magisterium", "Teaching office of the Church", "Ordinary and extraordinary Magisterium"],
    category: "church",
    keywords: ["Magisterium", "teaching authority", "who decides what Catholics believe", "pope and bishops", "teaching office", "religious assent", "ordinary magisterium", "extraordinary magisterium", "ecumenical council", "can the Church change teaching", "interpretation of Scripture", "prudential judgment", "must Catholics agree with the pope", "definitive teaching", "Vincent of Lerins", "levels of Church teaching", "levels of authority", "non-definitive teaching", "discipline", "Mysterium Ecclesiae", "Donum Veritatis", "Dei Verbum 10", "one deposit of faith", "circular reasoning", "private judgment", "interpreter of the interpreter", "councils can err", "Ariminum", "Robber Synod", "bad popes", "Church corruption", "Augustine authority of the Catholic Church"],
    summary:
      "The Magisterium is the Church's living teaching office: the pope and the bishops in communion with him, who have the task of authentically interpreting God's word, handed on in Scripture and Tradition. It is not above the word of God but serves it, teaching only what has been handed on. Catholics believe Christ gave this office so that the faith would be preserved without error.",
    explanation: [
      "Who: Christ entrusted the task of authentically interpreting the word of God to the bishops in communion with the successor of Peter, the bishop of Rome (CCC 85). Bishops are “authentic teachers” of the apostolic faith, and priests are their co-workers in preaching the Gospel (CCC 888).",
      "A servant of the word: “this Magisterium is not superior to the Word of God, but is its servant. It teaches only what has been handed on to it” (CCC 86, quoting Dei Verbum 10). It listens to the word, guards it, and explains it faithfully.",
      "Why: its mission is to keep God's people in the truth that sets them free and to guarantee “the objective possibility of professing the true faith without error” (CCC 890). Jesus told the disciples he sent that whoever listens to them listens to him (Luke 10:16; CCC 87).",
      "Different levels: the Magisterium teaches infallibly when the pope defines a doctrine ex cathedra, when an ecumenical council defines it with the pope, or when the bishops throughout the world agree that a doctrine is to be held definitively (CCC 891; see “What is papal infallibility?”). Much of its teaching is ordinary and not defined; Catholics give it “religious assent,” a real but distinct response from the assent of faith (CCC 892). How to tell these levels apart is explained in “What is a dogma?”",
      "Scripture, Tradition, Magisterium: the three are so connected that “one of them cannot stand without the others” (CCC 95; see “Is the Bible the only authority?”).",
      "Extraordinary and ordinary: the extraordinary, or solemn, Magisterium is exercised when a pope defines a doctrine ex cathedra or an ecumenical council defines it with him. The ordinary Magisterium is the everyday teaching of the pope and the bishops. It too is infallible when the bishops, dispersed through the world but in communion with one another and with the successor of Peter, agree in teaching a doctrine of faith or morals as one to be held definitively (Lumen Gentium 25; CCC 891).",
      "Three kinds of response: the Profession of Faith required of those taking certain offices, explained by the Congregation for the Doctrine of the Faith in 1998, distinguishes three levels. What the Church proposes as divinely revealed is believed “by divine and catholic faith.” What it sets forth definitively on faith and morals, in close connection with revelation, is “firmly accepted and held.” Other authentic teaching, not proposed by a definitive act, calls for “religious submission of will and intellect” (Profession of Faith, with the Doctrinal Commentary, 5–11).",
      "Prudential judgment: not everything a pope or bishop says is a teaching of faith or morals. Practical decisions, policies, appointments, and opinions on political, economic or scientific questions call for respect, but are not doctrine. The Congregation for the Doctrine of the Faith has acknowledged that in prudential matters “some Magisterial documents might not be free from all deficiencies,” while insisting that the Magisterium is not habitually mistaken and does enjoy divine assistance (Donum Veritatis 24). That document also sets out how a theologian who has serious difficulties with a non-definitive teaching should raise them: within the Church, without public campaigns (Donum Veritatis 24–31).",
      "Limits: the Magisterium receives no new public revelation. It is “not above the word of God, but serves it, teaching only what has been handed on” (Dei Verbum 10). The pope too is bound: in the words of the Congregation for the Doctrine of the Faith, he is “subject to the Word of God, to the Catholic faith” and “does not make arbitrary decisions” (The Primacy of the Successor of Peter in the Mystery of the Church, 7). Individual bishops are teachers of the faith for their dioceses, owed religious assent in their authentic teaching, but they are not individually infallible (Lumen Gentium 25).",
      "In the early Church: Acts 15 shows the apostles and presbyters meeting at Jerusalem to settle whether Gentile believers must be circumcised. Peter spoke from his experience of the Gentiles receiving the Spirit, James proposed the decision, and the letter they sent presented it as what seemed good to the Holy Spirit and to them (Acts 15:6–29). Around 180, Irenaeus answered false teachers by appealing to the teaching kept in the churches the apostles founded (Against Heresies 3.3). Around 434, Vincent of Lérins proposed holding “that faith which has been believed everywhere, always, by all,” and compared true development of doctrine to the growth of a body that stays the same person (Commonitorium 2, 23).",
      "One deposit, one word: Dei Verbum does not treat Scripture and Tradition as two separate collections of truths. It says that “Sacred tradition and Sacred Scripture form one sacred deposit of the word of God, committed to the Church” (10), and that together they are like a mirror in which the pilgrim Church on earth looks at God (7). The Church's certainty about revealed truth does not come from Scripture alone, so both “are to be accepted and venerated with the same sense of loyalty and reverence” (9). The apostolic Tradition “develops in the Church with the help of the Holy Spirit,” through the contemplation and study of believers, through their understanding of spiritual realities, and through the preaching of those who have received through episcopal succession “the sure gift of truth” (8).",
      "From revelation to discipline: the Church's own classification of the assent owed to its teaching has three categories, set out in the Profession of Faith with its 1998 Doctrinal Commentary and in Donum Veritatis 23. What the Church proposes as divinely revealed is believed with divine and catholic faith; what it proposes definitively, though not as revealed, is to be “firmly accepted and held”; and its authentic teaching not proposed definitively calls for “religious submission of will and intellect” (Commentary 5–11). The Commentary's examples include the articles of the Creed and the Christological dogmas for the first category, and the legitimacy of a papal election and the canonization of saints for the second (11). As a study aid, this page sets those three within a wider list of seven kinds of statement. The list is Catholic Companion's own teaching framework, not an official classification by the Magisterium: (1) revelation itself, what God has made known in Christ, complete with the apostles; (2) dogma, the first category of assent; (3) definitive teaching, the second; (4) authoritative non-definitive teaching, the third; (5) theological opinion, held on questions the Church has not settled and weighing as much as its arguments; (6) prudential judgment, applying teaching to particular circumstances, where the Church admits that some documents “might not be free from all deficiencies” (Donum Veritatis 24); and (7) discipline, Church laws and practices such as fasting rules and the form of the rites, which the Church can change. Revelation is what all teaching serves, not a further level of assent, and the last three are different kinds of statement, not lower degrees of the same assent. Much confusion comes from treating one of these as another.",
      "Neither infallible in everything nor sinless: the Church's claim is precise. Individual bishops “do not enjoy the prerogative of infallibility,” though together, in communion with one another and with Peter's successor, they teach infallibly when they agree that a matter of faith or morals is to be held definitively (Lumen Gentium 25). Infallibility “extends as far as the deposit of Revelation extends” (Lumen Gentium 25), most teaching is not proposed definitively, and no office guarantees its holder's holiness: all the Church's members, “including her ministers, must acknowledge that they are sinners” (CCC 827). Even true dogmatic formulas bear the marks of history. In 1973 the Congregation for the Doctrine of the Faith taught that their meaning “depends partly upon the expressive power of the language used at a certain point in time,” and that a dogmatic truth is sometimes “first expressed incompletely (but not falsely)” and later more fully, while rejecting the view that formulas offer only changeable approximations of truth, which it called “dogmatic relativism” (Mysterium Ecclesiae 5).",
      "Councils in the early Church: around 369, Athanasius defended the Council of Nicaea against later rival councils, writing that “the word of the Lord which came through the ecumenical Synod at Nicæa, abides forever,” while refusing to accept the council of Ariminum against it (Letter to the Bishops of Africa 2–3) [cite:athanasius-ad-afros]. Around 397, Augustine listed what kept him in the Catholic Church: the consent of peoples and nations, its authority, “the succession of priests … beginning from the very seat of the Apostle Peter,” and the name Catholic. He added, “I should not believe the gospel except as moved by the authority of the Catholic Church” (Against the Fundamental Epistle of Manichaeus 4–5) [cite:augustine-against-manichaeus]. Vincent of Lérins advised Christians facing a new error to prefer the decrees of an ancient general council to the rashness of a few (Commonitorium 3). Readers differ on what these texts show. Protestants often read Augustine as describing how the Church's witness led him to faith, not as placing the Church above Scripture, and note that Athanasius defended Nicaea from Scripture at length. Orthodox Christians read these Fathers as witnesses to the authority of councils received by the whole Church. Catholics read them as evidence that the early Church treated certain judgments of the Church as binding. None of these writers asked the questions of the sixteenth century, and no tradition should force its categories on them.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "85–87, 92–93, 95", url: ccc("__PM") },
        { paragraphs: "153–156", url: ccc("__PX") },
        { paragraphs: "827", url: ccc("__P29") },
        { paragraphs: "888–896", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "Luke 10:16", url: bible("luke/10"), note: "Jesus tells the seventy-two disciples he sends ahead of him that whoever listens to them listens to him, and whoever rejects them rejects him and the one who sent him. In context it concerns their mission of preaching; the Catechism applies it to the apostles' successors, who teach in Christ's name (CCC 87, 862)." },
        { passage: "Matthew 28:18–20", url: bible("matthew/28"), note: "The risen Jesus sends the eleven to make disciples of all nations, teaching them to observe all he commanded, and promises to be with them always. The NABRE notes observe that the Twelve receive their commission to teach only here, after the Resurrection. Catholics see the teaching office as rooted in this command." },
        { passage: "John 16:12–13", url: bible("john/16"), note: "At the Last Supper Jesus tells the disciples that the Spirit of truth will guide them into all truth. The promise is made to the apostles; Catholics believe the Spirit's guidance continues in the Church, so that it hands on and understands the apostolic faith more deeply without adding new revelation (Dei Verbum 8, 10)." },
        { passage: "Acts 15:1–29", url: bible("acts/15"), note: "The apostles and presbyters gather in Jerusalem to decide whether Gentile believers must be circumcised. The NABRE notes explain that Luke may have joined two occasions, the meeting and a later decree proposed by James. Catholics see in it a model of the Church deciding questions of faith together, guided by the Spirit." },
        { passage: "Matthew 16:13–19", url: bible("matthew/16"), note: "Jesus promises to build his Church on Peter and that the gates of the netherworld will not prevail against it. Catholics read the promise of the Church's endurance as including its faith; Protestants read it of the Church's survival." },
        { passage: "1 Timothy 3:14–15", url: bible("1timothy/3"), note: "The Church of the living God is called the pillar and foundation of the truth." },
        { passage: "Galatians 2:11–14", url: bible("galatians/2"), note: "Paul opposes Peter at Antioch for withdrawing from table fellowship with Gentile believers: a leader's failure in conduct, corrected by another apostle." },
      ],
      documents: ["dei-verbum", "lumen-gentium", "professio-fidei", "st-donum-veritatis", "st-cdf-primacy-1998", "st-mysterium-ecclesiae"],
    },
    resources: ["ca-infallible-teachings", "ca-dogma", "ca-who-decides-what-catholics-believe", "ca-know-gods-truth-without-church", "vincent-commonitorium", "irenaeus-against-heresies-3-3", "bk-sullivan-magisterium", "athanasius-ad-afros", "augustine-against-manichaeus", "ca-fernandez-private-judgment", "westminster-confession", "anglican-articles-of-religion", "encyclical-eastern-patriarchs", "oca-holy-tradition", "st-npnf-chalcedon"],
    related: ["what-is-dogma", "papal-infallibility", "sola-scriptura", "what-is-sacred-tradition", "apostolic-succession", "what-is-the-church", "bishops-priests-deacons", "marks-of-the-church", "did-jesus-found-a-church", "abuse-crisis"],
    debate: {
      catholicPosition: {
        summary:
          "Christ entrusted the authentic interpretation of the word of God, written and handed on, to the living teaching office of the Church, the bishops in communion with the successor of Peter. That office is not above the word of God but serves it. It teaches infallibly only when it definitively proposes a doctrine of faith or morals; much of its teaching is authoritative without being definitive, and its members can sin and misjudge.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Church leaders and councils have real but fallible authority, always subject to Scripture. The Westminster Confession says that all synods and councils since the apostles “may err; and many have erred,” so they are to be used as a help, not made the rule of faith (31.3); the Anglican Articles say that general councils “may err, and sometimes have erred” (Article 21).",
          variations:
            "Lutherans and Anglicans give the ancient creeds and councils a strong though subordinate authority; Reformed churches govern themselves through elders and assemblies whose power they call ministerial and declarative; many free churches recognize no authority above the local congregation.",
          arguments: [
            {
              id: "circularity",
              claim: "The Catholic argument is circular: Catholics prove the Church's authority from Scripture, and then say we can know what Scripture is only because the Church tells us.",
              response:
                "The objection is fair against a careless form of the argument, and Catholic apologists answer it with a distinction. First the Gospels and Acts are read simply as historical sources, reliable enough to show what Jesus did and taught, without assuming that they are inspired. On that basis one can argue that he founded a community with authority to teach (see “Did Jesus found a Church?”). Only then is the Church's testimony accepted that these books are inspired Scripture. The argument moves in a spiral rather than a circle: from history, to the Church, to the inspiration of Scripture.",
              authority: "apologetic-argument",
              reply: { objection: "The historical step is itself a fallible human judgment, so the Catholic's certainty rests in the end on private reasoning about history, just like the Protestant's.", response: "Catholics grant that the judgment of credibility is human and fallible. The Church teaches that faith is reasonable and supported by signs, yet is a gift of grace, by which we believe on the authority of God who reveals (CCC 153–156). What faith receives is not the conclusion of an argument but God's word. Protestants say much the same about receiving Scripture, so here the two positions are closer than polemics suggest." },
              standing: "Both sides use historical reasoning to reach the point where faith takes over, and both can be accused of circularity if the steps are not kept apart. The spiral answer avoids a strict logical circle, but it rests on historical judgments that thoughtful people weigh differently.",
              ask: ["The Catholic argument is circular", "Circular reasoning about the Church and the Bible", "Church proves Bible proves Church"],
            },
            {
              id: "fallible-choose-infallible",
              claim: "Every Catholic chose the Church by a fallible judgment. Catholics stand on the same fallible ground as Protestants; they have only moved the uncertainty to an earlier step.",
              response:
                "Catholics accept the premise: no one becomes Catholic by an infallible act of their own. The difference lies in what follows. Recognizing a reliable guide is a different act from judging every question oneself: a patient uses fallible judgment to choose a doctor, but having chosen well need not settle each diagnosis personally. Kevin Fernandez (Catholic Answers, 2026) draws a related distinction: under sola scriptura each believer keeps the right to test councils and confessions against Scripture, while Catholics do not claim that right over the Church's dogmatic definitions.",
              authority: "apologetic-argument",
              reply: { objection: "Protestants do the same: they fallibly identify Scripture as God's word and then submit to it. The doctor analogy fits Scripture as well as the Church.", response: "That is true, and it shows that both sides submit to an authority they first recognize fallibly. The question then becomes which authority Christ actually gave: a book alone, or a book together with a living Church able to interpret it. The fallibility of the first step does not decide that; the evidence for each answer does." },
              standing: "This objection shows that Catholics cannot claim an infallible starting point, and careful Catholic apologists do not. It does not show that the two positions are equivalent, since they differ on what is submitted to after the first step.",
              ask: ["Fallible people choose an infallible Church", "Private judgment", "Catholics use private judgment too"],
            },
            {
              id: "interpreter-of-interpreter",
              claim: "Church documents need interpreting just as Scripture does, and Catholics disagree about what councils and popes meant. An infallible interpreter would need an infallible interpreter of its own.",
              response:
                "Catholics agree that Church documents must be interpreted and that Catholics sometimes disagree about them, for example about how to read some texts of the Second Vatican Council. But the regress does not run on without end. A living teaching office can be asked again: it can clarify, answer questions and correct misreadings of its own earlier teaching, as the Congregation for the Doctrine of the Faith did in Mysterium Ecclesiae (1973) and in its Doctrinal Commentary on the Profession of Faith (1998). A text cannot answer back in that way. And the matters taught definitively are relatively few; most disagreements among Catholics concern questions the Church has left open.",
              authority: "apologetic-argument",
              reply: { objection: "Clarifications need interpreting too, and Catholics still disagree after them.", response: "That is so: no authority removes the need for reading in good faith. The Catholic claim is not that interpretation stops, but that the Church can settle a disputed question of faith definitively when it must, and that such a settlement, once made, is not reopened, as Nicaea's was not." },
              standing: "Interpretation never ends for anyone. The Catholic advantage claimed here is modest: a living office that can speak again. Protestants answer that the Holy Spirit speaking in Scripture fills that role, and that disagreements among Catholics show the advantage is smaller than claimed.",
              ask: ["Who interprets the interpreter", "Interpreter of the interpreter", "Catholics disagree too"],
            },
            {
              id: "leaders-failures",
              claim: "Popes and bishops have lived scandalously, used force, and covered up abuse. A Church led by such men cannot have divine authority.",
              response:
                "The failures are real, and some are grave. The Church says that all its members, “including her ministers, must acknowledge that they are sinners” (CCC 827), and in the abuse crisis Pope Francis admitted that the Church did not act in time (see “How should Catholics respond to the Church's abuse scandals?”). But the Catholic claim was never that leaders would be holy or wise. It is that Christ keeps the Church's definitive teaching on faith and morals from error, and keeps his sacraments effective despite unworthy ministers. The Gospels show the same pattern from the start: Jesus chose Judas among the Twelve, Peter denied him, and Paul later opposed Peter to his face at Antioch (Galatians 2:11–14).",
              authority: "apologetic-argument",
              reply: { objection: "If God did not keep leaders from such evils, why think he keeps them from doctrinal error?", response: "Because the promises are different. Christ did not promise that his ministers would be sinless; he did promise that the gates of hell would not prevail against his Church and that the Spirit would guide the apostles to all truth (Matthew 16:18; John 16:13). Catholics believe God protects what he promised to protect. Protestants who believe God preserved Scripture through sinful copyists and fallible church leaders already accept a similar pattern." },
              standing: "Scandal is a serious reason to examine the Church's claims honestly, and it calls for repentance and reform, not defensiveness. It does not by itself refute a claim that concerns definitive teaching rather than conduct. The force of the Catholic answer depends on whether the Church's definitive teaching has in fact stayed consistent.",
              verses: ["Galatians 2:11–14"],
              ask: ["Corrupt popes", "Bad popes", "Church corruption", "Scandals disprove the Church"],
            },
          ],
          sources: ["westminster-confession", "anglican-articles-of-religion"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Church teaches with authority through its bishops, above all gathered in ecumenical councils, whose decisions are received by the whole Church. It does not accept a universal teaching office of the bishop of Rome. The Eastern Patriarchs wrote in 1848 that neither patriarchs nor councils could introduce novelties, because “the protector of religion is the very body of the Church, even the people themselves” (Encyclical, §17).",
          variations:
            "Orthodox theologians describe the reception of councils in different ways; all agree that the seven ecumenical councils of the first millennium hold a unique authority.",
          arguments: [
            {
              id: "conciliar-model",
              claim: "The early Church was governed by councils of bishops whose decisions were received by the whole Church. The Orthodox model, without a single universal teacher, fits that history better than the Catholic one.",
              response:
                "Catholics agree that the early Church settled its great disputes in councils of bishops, and that the faith of the whole people matters (CCC 92–93). But reception alone could not decide at the time, because councils that looked alike met opposite verdicts: Athanasius upheld Nicaea and rejected Ariminum (Letter to the Bishops of Africa 2–3), and the council held at Ephesus in 449 was set aside two years later at Chalcedon. Catholics argue that communion with the see of Peter served as a reference point in such crises; that historical claim is examined in the pages on Peter and the papacy.",
              authority: "apologetic-argument",
              reply: { objection: "Chalcedon, not Rome, overturned Ephesus in 449, and the East never treated Rome's judgment as decisive by itself.", response: "Catholics grant that the early councils acted as councils, not as papal instruments, and that Eastern bishops did not understand Rome's role as Catholics later defined it. At Chalcedon, after Leo's letter was read, the bishops acclaimed that Peter had spoken through Leo and that Leo and Cyril taught the same thing, and the council's Definition received the letter as agreeing with the confession of Peter. Orthodox Christians answer that the bishops accepted it only after some had asked for explanations and found that it agreed with Cyril, not on Rome's authority alone. How much weight Rome carried in the first millennium is the central question between the two Churches, taken up in “Did Jesus make Peter the leader of the apostles?” and “What is papal infallibility?”." },
              standing: "Both Churches claim the councils of the first millennium. The Orthodox model fits the conciliar character of the early Church well; the Catholic model claims to explain better how true councils were told from false ones. The papal question is where they part.",
              ask: ["Orthodox Church is more like the early Church", "Councils not popes", "Conciliar authority"],
            },
          ],
          sources: ["encyclical-eastern-patriarchs", "oca-holy-tradition"],
        },
      ],
    },
  },
  {
    // NE3 Batch 4 (owner-authorized reorganization): the abuse material formerly in "What is the Church?". The first four
    // paragraphs are the original paragraphs, word for word; "If you have been harmed" comes first and is shown open.
    slug: "abuse-crisis",
    core: 1,
    title: "The Church's abuse scandals",
    question: "How should Catholics respond to the Church's abuse scandals?",
    alsoKnownAs: ["Clergy abuse crisis", "Abuse in the Church"],
    category: "church",
    keywords: ["abuse scandals", "Church abuse scandals", "clergy abuse", "clergy sexual abuse", "abuse crisis", "sexual abuse", "priest abuse", "report abuse", "how to report abuse", "report abuse by a priest", "victim assistance coordinator", "survivors", "victims", "cover-up", "accountability", "safeguarding", "Vos estis lux mundi", "child abuse", "report child abuse", "someone abused my child", "someone is abusing my child", "my child is being abused", "my child was abused", "Church scandals", "sinful Church"],
    summary:
      "Children and vulnerable adults were sexually abused by people serving the Catholic Church, and some Church leaders failed to act or covered up crimes. If you have been harmed, or someone is in danger, start with the first paragraph below: it says where to get help and how to report abuse. The rest of the page sets out what happened, the accountability the Church owes, and why the Church's holiness never excuses wrongdoing.",
    explanation: [
      "If you have been harmed: the U.S. bishops' reporting page begins, “If you suffered abuse, it was not your fault.” If someone is in immediate danger or a minor is being abused now, contact emergency services (911 in the United States). In the United States you can report abuse to law enforcement and to your diocese's victim assistance coordinator, who can help you make a complaint, meet with the bishop or his representative, and find support; abuse by a bishop, or a bishop's mishandling of abuse allegations, can be reported to the Catholic Bishop Abuse Reporting Service (reportbishopabuse.org, 1-800-276-1562). Elsewhere, contact the police and your diocese: Church law requires dioceses, individually or together, to provide offices or systems where the public can easily submit reports (Vos estis lux mundi, 2023 version, art. 2). The U.S. links are under Recommended resources below.",
      "The abuse crisis: children and vulnerable adults were sexually abused by Catholic clergy, religious, and others serving the Church, and their suffering was for a long time ignored, hushed up, or silenced, as Pope Francis wrote. Some Church leaders failed to act, and some covered up crimes. The harm to survivors and their families is grave and lasting. In 2018 the pope acknowledged, with shame and repentance on behalf of the whole Church, that the Church was not where it should have been, did not act in time, and failed to grasp how gravely so many lives had been harmed; the little ones were not cared for, but abandoned (Letter to the People of God, 1). He named clericalism, an abuse of authority, as one of the conditions that allowed these evils to continue.",
      "Accountability and repentance: the same letter calls for zero tolerance and for holding accountable everyone who commits or covers up these crimes, and it admits that the Church was slow to apply these measures and penalties. Since 2019, Church law has required clergy and religious to report abuse (except what a priest learns in the internal forum, such as Confession), including any attempt by bishops, heads of religious orders, or other Church leaders to “interfere with or avoid” investigations; in 2023 the trial norms of 2019 were replaced by a revised, lasting text (Vos estis lux mundi, 2023 version, arts. 1, 3). The same law requires care for those harmed and leaves civil reporting laws in force (arts. 5, 20). Reforms do not undo harm, and questions about whether they are fully carried out deserve to be taken seriously, not dismissed.",
      "The Church's claims and its members' conduct: the Church does not claim that its members or ministers are sinless: “All members of the Church, including her ministers, must acknowledge that they are sinners,” and the Church is “at once holy and always in need of purification” (CCC 827). Catholics believe that what Christ gives the Church, the Gospel and the sacraments, remains his gift even when those who serve it fail. That belief is no excuse for abuse or for protecting abusers. Jesus' own warning is severe: it would be better for someone to be thrown into the sea with a heavy millstone around his neck than to lead one of these little ones who believe in him into sin (Matthew 18:6).",
    ],
    teaching: {
      catechism: [{ paragraphs: "827", url: ccc("__P29") }],
      scripture: [{ passage: "Matthew 18:1–6", url: bible("matthew/18") }],
      documents: ["vos-estis-lux-mundi", "letter-to-the-people-of-god"],
    },
    resources: ["usccb-how-to-report-abuse", "usccb-victim-assistance", "catholic-bishop-abuse-reporting"],
    related: ["what-is-the-church", "marks-of-the-church", "raising-children-in-faith", "bishops-priests-deacons"],
  },
  {
    slug: "marks-of-the-church",
    core: 3,
    title: "The Four Marks of the Church",
    question: "Why is the Church called one, holy, catholic and apostolic?",
    alsoKnownAs: ["Marks of the Church", "Notes of the Church", "One, holy, catholic and apostolic", "Properties of the Church"],
    category: "church",
    keywords: ["four marks of the Church", "marks of the Church", "one holy catholic and apostolic", "one holy catholic apostolic church", "Nicene Creed Church", "is the Church one", "why is the Church holy", "holy Church of sinners", "apostolic Church", "true Church", "subsists in", "Christian unity", "divided Christians", "invisible church", "visible church"],
    summary:
      "In the Creed, Christians profess “one, holy, catholic and apostolic Church.” Catholics call these the four marks of the Church. They are first gifts of Christ, who makes the Church one, holy, catholic and apostolic, and then a calling the Church must live out ever more fully (CCC 811). The Church is one in faith, worship and ministry; holy because Christ makes it holy, even though its members sin; catholic because it is whole and sent to everyone; and apostolic because it is built on the apostles and continues their mission.",
    explanation: [
      "Words from the Creed: the phrase comes from the Nicene Creed in the form associated with the Council of Constantinople (381), which Catholics, Orthodox and many Protestants still profess. The Catechism calls the four marks “inseparably linked with each other” and says the Church “does not possess them of herself”: Christ, through the Holy Spirit, makes the Church one, holy, catholic and apostolic, and calls it to realize each of them (CCC 811).",
      "Gift and calling: only faith can recognize that the Church has these marks from God, though their signs in history also speak to reason (CCC 812). They are not a claim that Catholics are better than others. Christians' sins and divisions obscure the marks, and the Church must keep growing into them.",
      "In brief: the Church is one because its source is the Trinity, its founder is Christ, and its soul is the Holy Spirit, and it is bound together by one faith, one worship and one apostolic ministry (CCC 813–815). It is holy because Christ gave himself up to make it holy, though it embraces sinners (CCC 823, 827). It is catholic because Christ is present in it with the fullness of the means of salvation and sends it to all people (CCC 830–831). It is apostolic because it is built on the apostles, keeps their teaching and is guided by their successors (CCC 857).",
      "Roots in Israel: God promised Abraham a people through whom all the families of the earth would be blessed (Genesis 12:1–3), and at Sinai made Israel a kingdom of priests and a holy nation (Exodus 19:5–6). Israel was one people of twelve tribes, called to holiness and meant to be a sign to the nations; the prophets looked for the day when its divided kingdoms would be one again and the nations would come to learn God's ways (Ezekiel 37:15–28; Isaiah 2:2–4). These texts speak first of Israel, and the Church does not teach that Israel has been discarded: Paul insists that God's gifts and call are irrevocable (Romans 11:29; CCC 839). The New Testament applies Israel's titles to the Church (1 Peter 2:9–10), which Catholics read as Israel's calling extended to the nations in Christ.",
      "One: the Church's unity comes from God, not from human agreement (CCC 813). Jesus prayed that those who would believe through the apostles' word might be one as he and the Father are one, so that the world might believe (John 17:20–21), and Paul lists one body, one Spirit, one hope, one Lord, one faith, one baptism, and one God and Father of all (Ephesians 4:4–6). The Catechism names visible bonds of that unity: one faith received from the apostles, common worship and sacraments, and apostolic succession, all held together by charity (CCC 815). Unity is not uniformity: the one Church holds many peoples, cultures, gifts and particular Churches with their own traditions (CCC 814).",
      "Division without denial: Christians are visibly divided, and the Catechism admits that for the great separations “men of both sides were to blame” (CCC 817). It also teaches that people born into separated communities cannot be charged with the sin of separation; that all who are justified by faith in Baptism are incorporated into Christ and rightly called Christians; and that many elements of sanctification and truth are found outside the Catholic Church's visible boundaries, including the written word of God, the life of grace, and faith, hope and charity (CCC 818–819). The Church's teaching on unity does not deny that other Christians believe in Christ and are his. Catholics are asked to pray and work for unity, beginning with their own conversion (CCC 820–822; see “Are Catholics Christians?”).",
      "Subsists in: the Second Vatican Council taught that the one Church of Christ “subsists in the Catholic Church, which is governed by the successor of Peter and by the Bishops in communion with him,” although many elements of sanctification and truth are found outside its visible structure (Lumen Gentium 8). In 2007 the Congregation for the Doctrine of the Faith explained that the phrase indicates “the full identity of the Church of Christ with the Catholic Church” and changes no doctrine; it was chosen to acknowledge the elements outside, because of which the Church of Christ is “present and operative” in other Churches and communities (Responses, questions 2–3). It added that, because Christians are divided, the fullness of the Church's universality is not fully realized in history (question 4). Theologians and other Christians still debate the phrase; this is the Church's own interpretation.",
      "Holy: the Church is holy because Christ loved it as his bride and gave himself up for it to make it holy, joined it to himself as his body, and gave it the Holy Spirit (CCC 823; Ephesians 5:25–27). Its holiness is “real though imperfect” (CCC 825). It shows in the saints, in the sacraments through which Christ acts, and in the hidden charity of ordinary believers; in Mary the Church is already all-holy (CCC 829, 867).",
      "Holiness and sin: the Church's holiness does not mean that Catholics, clergy or popes are good by default. “All members of the Church, including her ministers, must acknowledge that they are sinners,” and the Church is “at once holy and always in need of purification” (CCC 827). The sexual abuse of children and vulnerable adults by clergy and others serving the Church, and its cover-up by some leaders, betrayed that holiness gravely and harmed real people; “How should Catholics respond to the Church's abuse scandals?” addresses it directly and begins with how to report abuse and find help. The Church's holiness is a gift that judges its members; it never excuses them.",
      "Catholic: the word means “universal,” in the sense of “according to the totality” or “in keeping with the whole” (CCC 830). The Church is catholic because Christ is present in it with the fullness of the means of salvation, so that it was already catholic on the day of Pentecost, and because it is sent to the whole human race (CCC 830–831; Matthew 28:19). Around 110, Ignatius of Antioch became the first known writer to speak of “the Catholic Church” (Smyrnaeans 8). Around 350, Cyril of Jerusalem explained that the Church is called catholic because it spreads through the whole world, teaches the whole faith, brings every kind of person to God, and heals every kind of sin (Catechetical Lecture 18.23).",
      "Apostolic: the Church is apostolic in three ways: it is built on the foundation of the apostles, whom Christ chose and sent (Ephesians 2:20; Revelation 21:14); it keeps and hands on their teaching; and it is still taught, sanctified and guided by them through their successors, the bishops in union with the successor of Peter (CCC 857). It is also apostolic because it is sent: every member shares in its mission (CCC 863). Apostolic succession is explained in “What is apostolic succession?”.",
      "Why the four belong together: none of the marks stands alone. One way to see this: unity without holiness would be a mere organization; holiness without catholicity could shrink into a sect of the pure; catholicity without apostolicity could drift from what Christ gave; and apostolicity without unity would claim the past without communion in the present. The Catechism draws them together in the Kingdom of God: the Church is one, holy, catholic and apostolic most deeply because God's Reign already exists in it and will be fulfilled at the end of time (CCC 865).",
      "The marks as signs: after the Reformation, Catholic apologists often used the marks as visible signs by which the true Church could be recognized. The First Vatican Council called the Church itself, with its holiness, catholic unity and stability, “a great and perpetual motive of credibility” (quoted in CCC 812). Catholics still offer that argument, but the Catechism puts faith first: the marks come from Christ, and Christians' failures can hide them (CCC 811–812).",
      "How other Christians read the Creed: Eastern Orthodox Christians profess the same words and hold that the one Church is fully present in the Orthodox Church; the Orthodox Church in America teaches that the Church is indivisible, so that people can be in it or out of it but cannot divide it, and that “catholic” describes fullness, with nothing lacking, present in each local church with its bishop, doctrine and sacraments [cite:st-oca-church]. Many Protestants distinguish the Church as all the elect, known to God, from visible churches: the Westminster Confession calls the catholic or universal Church “invisible” and says particular churches are more or less pure (25.1–4). The Augsburg Confession describes the Church as the assembly of saints where the Gospel is rightly taught and the sacraments rightly administered (Article VII), and the Anglican Thirty-Nine Articles define the visible Church in similar terms (Article XIX). Their views and the Catholic responses are set out below.",
      "Living the marks: the marks are also a pattern for ordinary Christian life. Baptism makes a person a member of the one Body; the Eucharist is the sacrament of unity; in Confession the Church's sinners are restored to holiness; and prayer for Christian unity, works of charity and sharing the faith are how ordinary believers live the Church's catholic and apostolic mission (CCC 821, 863). For most people, the whole Church is met in a parish: see “How do I find a parish?”.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "811–870", url: ccc("__P29") },
        { paragraphs: "761–766", url: ccc("__P27") },
        { paragraphs: "781–782", url: ccc("__P28") },
      ],
      scripture: [
        { passage: "John 17:20–23", url: bible("john/17"), note: "At the Last Supper Jesus prays not only for his disciples but for all who will believe through their word, that they may be one as he and the Father are one, so that the world may believe. The NABRE notes call it a prayer for present and future disciples. Catholics read it as the root of the duty to seek unity among divided Christians (CCC 820)." },
        { passage: "Ephesians 4:1–16", url: bible("ephesians/4"), note: "A plea for unity: one body, one Spirit, one hope, one Lord, one faith, one baptism, one God and Father. The NABRE notes stress that this unity is more than shared belief: the risen Christ gives ministers so that the whole people is equipped for service and grows up into him, the head." },
        { passage: "Ephesians 5:25–27", url: bible("ephesians/5"), note: "Part of teaching on marriage: Christ loved the Church and gave himself up for her, to make her holy and present her to himself without blemish. The Catechism draws from it that the Church's holiness is Christ's gift, not its members' achievement (CCC 796, 823)." },
        { passage: "Matthew 28:16–20", url: bible("matthew/28"), note: "The risen Jesus, claiming all authority in heaven and on earth, sends the eleven to make disciples of all nations, baptizing and teaching, and promises to be with them to the end of the age. The NABRE notes call the mission universal and baptism the way into the Church; Catholics see here the root of catholicity." },
        { passage: "Ephesians 2:19–22", url: bible("ephesians/2"), note: "Gentiles and Jews together become one household of God, built on the foundation of the apostles and prophets with Christ as the capstone, growing into a temple in which God dwells by the Spirit. The NABRE notes add that the Greek word can also mean cornerstone or keystone." },
        { passage: "Revelation 21:9–14", url: bible("revelation/21"), note: "In John's vision of the new Jerusalem, the gates bear the names of the twelve tribes and the wall's twelve foundations the names of the twelve apostles of the Lamb. The NABRE notes read the vision as a symbolic description of the Church, drawing on Ezekiel 40–48 and echoing Ephesians 2:20. The Catechism uses it for the Church's apostolic foundation (CCC 857, 865, 869)." },
        { passage: "1 Peter 2:4–10", url: bible("1peter/2"), note: "Christ is the living cornerstone, and believers are living stones built into a spiritual house. The titles God gave Israel at Sinai, a chosen race, a royal priesthood, a holy nation, are applied to Christian believers; the NABRE notes say Israel's prerogatives are here applied more fully to the Christian people." },
      ],
      documents: ["lumen-gentium", "unitatis-redintegratio", "st-cdf-responses-2007"],
    },
    resources: ["video-ciy-114-church-one", "video-ciy-115-wounds-to-unity", "video-ciy-116-church-holy", "video-ciy-117-church-catholic", "video-ciy-120-apostolic-church", "ignatius-smyrnaeans", "st-cyril-jerusalem-18", "st-oca-church", "westminster-confession", "st-augsburg-7", "st-thirty-nine-articles"],
    related: ["what-is-the-church", "what-does-catholic-mean", "apostolic-succession", "are-catholics-christians", "catholic-and-orthodox-differences", "catholic-and-protestant-differences", "why-become-catholic", "salvation-of-non-christians", "abuse-crisis"],
    debate: {
      catholicPosition: {
        summary:
          "The one Church of Christ, professed in the Creed as one, holy, catholic and apostolic, subsists in the Catholic Church, governed by the successor of Peter and the bishops in communion with him, while many elements of sanctification and truth exist outside its visible structure (Lumen Gentium 8; CCC 816, 819, 870).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Many Protestants hold that the one, holy, catholic Church of the Creed is the whole company of true believers, known fully only to God, present wherever the Gospel is rightly preached and the sacraments rightly administered, rather than one visible institution. The Westminster Confession calls the catholic or universal Church “invisible,” consisting of “the whole number of the elect,” and says “the purest churches under heaven are subject both to mixture and error” (25.1, 25.5).",
          variations:
            "Protestants differ. Lutherans define the Church by Word and sacraments and say that for its true unity “it is enough to agree concerning the doctrine of the Gospel and the administration of the Sacraments” (Augsburg Confession VII). The Anglican Thirty-Nine Articles describe the visible Church as a congregation of faithful people where the Word is preached and the sacraments duly ministered, and add that the churches of Jerusalem, Alexandria, Antioch and Rome have all erred (Article XIX). The Baptist Faith and Message describes the church first as an autonomous local congregation of baptized believers, and also as the Body of Christ that includes all the redeemed of all ages (Article VI).",
          arguments: [
            {
              id: "invisible-church-marks",
              claim: "The true Church is invisible: the company of all real believers, not a visible organization.",
              response:
                "Catholics agree that the Church has a spiritual, invisible dimension and that only God sees hearts: someone can belong to the Church “in body” but not “in heart” (CCC 837). But the Church is not two realities; it is one complex reality, at once a visible society and a spiritual communion (Lumen Gentium 8; CCC 771, 779). In the New Testament the Church is something a dispute can be brought to (Matthew 18:17), that has appointed leaders (Acts 14:23; 20:28) and that gathers for the Lord's Supper (1 Corinthians 11:18–20).",
              authority: "doctrine",
              standing: "Many Reformation confessions distinguish an invisible Church of the elect from the visible Church, while also teaching that the visible Church has marks, such as the true preaching of the Word and right administration of the sacraments. Catholics hold that the one Church is both visible and spiritual, a single reality (Lumen Gentium 8). The disagreement concerns whether Christ's Church is identifiable as a visible communion.",
            },
            {
              id: "unity-in-the-gospel",
              claim: "Christian unity means agreement in the Gospel, not communion with one bishop.",
              response:
                "Catholics agree that unity requires one faith and the sacraments; the Catechism names them first among the visible bonds of unity. It adds a third bond, apostolic succession through Holy Orders (CCC 815), and holds that Christ gave the Church a visible principle of unity in Peter and his successors (CCC 882). Catholic teaching also recognizes a real, though imperfect, communion with all the baptized (CCC 838).",
              authority: "apologetic-argument",
              standing: "Catholics agree that unity in the Gospel is essential. The disagreement is whether visible unity in faith, sacraments and governance, including communion with Peter's successor, belongs to the unity Christ willed (John 17:21; CCC 815).",
            },
            {
              id: "sinners-and-scandals",
              claim: "A Church with so many sinners and scandals cannot be called holy.",
              response:
                "Catholics agree that the sins of members and ministers, including the grave crimes of abuse and their cover-up, are real and must be named and repaired, not explained away. The Church's holiness is Christ's gift and the life of the Spirit, not a claim about its members' conduct; the Church is “at once holy and always in need of purification” (CCC 827). The same holds for every Christian community: holiness is received from God, not achieved.",
              authority: "doctrine",
              standing: "Protestants and Catholics agree that the Church on earth contains sinners. Catholics hold that the Church is holy because of Christ and the Spirit, not because of its members' conduct, while acknowledging that its members, including its leaders, have sinned gravely (CCC 827).",
            },
          ],
          sources: ["westminster-confession", "st-augsburg-7", "st-thirty-nine-articles", "baptist-faith-message"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Orthodox Christians profess the same Creed and believe that the one, holy, catholic and apostolic Church is fully present in the Orthodox Church. According to the Orthodox Church in America, the Church's unity comes from God alone, not from any human or juridical authority; the Church cannot be divided, though people can leave it; and “catholic” means full and complete, with nothing lacking, so that each local church gathered around its bishop with apostolic doctrine and sacraments is the catholic Church. From the Orthodox side, the papacy is one of the obstacles that keep others from that unity.",
          arguments: [
            {
              id: "catholicity-in-each-church",
              claim: "Catholicity is the fullness of the Church in each local Church around its bishop, not communion with Rome.",
              response:
                "Catholics share much of this. The Catechism's first meaning of “catholic” is fullness, and it teaches that the Church of Christ is truly present in each particular Church gathered around its bishop (CCC 830, 832–833). The Catholic Church recognizes the Orthodox Churches as true particular Churches with apostolic succession, the priesthood and the Eucharist. The difference is that Catholics hold communion with the bishop of Rome to be one of the internal principles of each particular Church, so that a Church without it lacks something (CDF, Responses 2007, question 4).",
              authority: "doctrine",
              standing: "Catholic teaching agrees that the Church is fully present in each local Church gathered around its bishop and the Eucharist (Lumen Gentium 26), a point of real convergence with Orthodox eucharistic ecclesiology. The difference concerns whether communion with the bishop of Rome belongs to the fullness of each local Church.",
            },
          ],
          sources: ["st-oca-church"],
        },
      ],
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Smyrnaeans, Chapter 8 (about 110)",
          note: "Urging unity with the bishop and a Eucharist he authorizes, Ignatius writes that “wherever Jesus Christ is, there is the Catholic Church.” It is the earliest known use of the phrase.",
          url: "https://www.newadvent.org/fathers/0109.htm",
        },
        {
          name: "St. Cyprian of Carthage",
          work: "The Unity of the Church, Chapter 5 (about 251)",
          note: "“The episcopate is one, each part of which is held by each one for the whole,” and the Church is one as the sun's many rays are one light.",
          url: "https://www.newadvent.org/fathers/050701.htm",
        },
        {
          name: "St. Cyril of Jerusalem",
          work: "Catechetical Lecture 18, Chapter 23 (about 350)",
          note: "Explains that the Church is called catholic because it extends over the whole world, teaches the whole of the faith, brings every kind of person to God, and heals every kind of sin.",
          url: "https://www.newadvent.org/fathers/310118.htm",
        },
      ],
    },
  },
  {
    slug: "catholic-and-protestant-differences",
    title: "Catholics and Protestants",
    question: "How are Catholics and Protestants different?",
    alsoKnownAs: ["Catholic vs. Protestant", "Differences between Catholics and Protestants", "Reformation"],
    category: "church",
    keywords: ["Catholic vs Protestant", "difference between Catholic and Protestant", "difference between Catholics and Protestants", "Protestant", "Reformation", "Martin Luther", "what do Catholics and Protestants agree on", "justification", "faith alone", "Bible alone", "Joint Declaration", "ecumenism", "Christian unity"],
    summary:
      "Catholics and Protestants share a great deal: faith in the Trinity, in Jesus Christ as true God and true man who died and rose for us, in the authority of Scripture, and in Baptism. The main differences concern authority (Scripture alone, or Scripture and Tradition with the Church's teaching office), how salvation is received, the number and meaning of the sacraments, the papacy, and the role of Mary and the saints. Protestants also differ widely among themselves.",
    explanation: [
      "Agreement first: baptized Protestants are Christians, brothers and sisters in a real, though imperfect, communion with the Catholic Church (CCC 818, 838). Many elements of sanctification and truth, “the written Word of God; the life of grace; faith, hope, and charity,” are found in their communities (CCC 819).",
      "Justification: in 1999 the Catholic Church and the Lutheran World Federation affirmed together that “by grace alone, in faith in Christ's saving work and not because of any merit on our part, we are accepted by God” and declared that they agree on basic truths of the doctrine of justification (Joint Declaration 15, 40). Differences in explanation remain, as do questions about the Church, ministry, and sacraments (Joint Declaration 43). Other Protestant traditions are not party to that declaration.",
      "Authority: Catholics receive God's word through Scripture and Tradition, interpreted by the Church's teaching office; most Protestants hold Scripture as the only infallible rule. See “Is the Bible the only authority?” and “Who teaches with authority in the Church?”",
      "Sacraments and worship: Catholics celebrate seven sacraments and believe the Mass makes present Christ's sacrifice and that he is truly present in the Eucharist; most Protestants recognize two sacraments or ordinances and understand the Lord's Supper in varying ways. See “What are the seven sacraments?”, “Is the Mass a sacrifice?”, and “Why confess to a priest?”",
      "Church and saints: Catholics accept the pope as Peter's successor and ask the prayers of Mary and the saints; Protestants generally reject the papacy and address prayer to God alone. See “Did Jesus make Peter the leader of the apostles?” and “Why not just pray directly to God?”",
      "Many traditions: Lutheran, Reformed, Anglican, Methodist, Baptist, Pentecostal, and non-denominational churches differ on Baptism, the Eucharist, Church structure, and more, so no single description fits all Protestants. The Catholic Church is committed to dialogue and prayer for the unity Christ asked for when he prayed that all his disciples might be one (John 17:21; Unitatis Redintegratio).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "817–819, 838", url: ccc("__P29") },
        { paragraphs: "1271", url: ccc("__P3N") },
      ],
      scripture: [
        { passage: "John 17:20–23", url: bible("john/17") },
        { passage: "Ephesians 4:1–6", url: bible("ephesians/4") },
      ],
      documents: ["unitatis-redintegratio", "joint-declaration-justification", "ut-unum-sint"],
    },
    resources: ["ca-are-catholics-christian", "westminster-confession", "video-schmitz-all-churches-same", "video-schmitz-why-be-catholic"],
    related: ["are-catholics-christians", "sola-scriptura", "already-baptized", "catholic-and-orthodox-differences", "did-jesus-found-a-church", "why-become-catholic"],
  },
  {
    slug: "catholic-and-orthodox-differences",
    title: "Catholics and Orthodox",
    question: "How are Catholics and Orthodox different?",
    alsoKnownAs: ["Catholic vs. Orthodox", "Differences between Catholics and Orthodox", "Great Schism"],
    category: "church",
    keywords: ["Catholic vs Orthodox", "difference between Catholic and Orthodox", "Eastern Orthodox", "Orthodox Church", "Great Schism", "1054", "filioque", "papal primacy", "Patriarch", "Ecumenical Patriarch", "Eastern Catholic", "can Orthodox receive communion", "reunion"],
    summary:
      "Catholics and Orthodox Christians share nearly everything: the apostolic faith, the creeds and the early councils, apostolic succession, all seven sacraments, and devotion to Mary and the saints. The Catholic Church says their communion “lacks little” to be complete. The main differences concern the role of the bishop of Rome, the filioque (“and the Son”) in the Creed, and certain later doctrinal definitions. Their separation is usually dated to 1054.",
    explanation: [
      "So much in common: the Orthodox Churches “possess true sacraments, above all - by apostolic succession - the priesthood and the Eucharist” (CCC 1399), and the communion between Catholics and Orthodox “is so profound that it lacks little to attain the fullness that would permit a common celebration of the Lord's Eucharist” (CCC 838). Catholic ministers may give the sacraments to Orthodox Christians who ask on their own and are properly disposed (canon 844 §3).",
      "The papacy: both sides agree that in the first millennium Rome held first place among the churches; they disagree on how to interpret the bishop of Rome's prerogatives then, and on how universal primacy should be understood and exercised today (Ravenna Document 41, 43, 45). See “Did Jesus make Peter the leader of the apostles?” and “What is papal infallibility?”",
      "The filioque: the Western Church added that the Spirit proceeds from the Father “and the Son” (filioque) to the Creed of 381, which remains a point of disagreement. The Catechism presents the Eastern and Western formulations as complementary when rightly understood: the East confesses that the Spirit comes from the Father through the Son (CCC 247–248).",
      "Other questions: how the Western councils' later teaching on the papacy should be understood is, in the joint commission's words, a crucial question for the dialogue (Ravenna Document 45), and the two traditions also discuss other teachings defined in the West after the separation. Some differences are matters of discipline rather than doctrine: in the East, married men may be ordained priests, while bishops are chosen from among celibates (CCC 1580). The Eastern Catholic Churches share these Eastern traditions while in full communion with Rome (Orientalium Ecclesiarum).",
      "Why some choose the Catholic Church: Jimmy Akin, who weighed Orthodoxy while leaving evangelicalism, found that many differences were more a matter of words than substance; Orthodox Christians, for example, pray for the departed and acknowledge purification after death without using the word “purgatory.” A major concern for him was teaching authority: if Christ's Church is visible, it needs a functioning way to settle new controversies, and he judged that the Orthodox, lacking a universally recognized head, have had no practical way to call an ecumenical council for many centuries. He found decisive that many Orthodox acknowledge that Jesus gave Peter a form of primacy and that the bishop of Rome is in a special sense Peter's successor [cite:ca-why-not-orthodox-akin]. Orthodox Christians answer that the Church, “gathered together in Council under the inspiration of the Holy Spirit,” is guided in making correct decisions (Orthodox Church in America), not one bishop; see “What is papal infallibility?”",
      "Toward reconciliation: in 1965 Pope Paul VI and Ecumenical Patriarch Athenagoras I regretted the mutual excommunications of 1054 and resolved that they should be consigned to oblivion, and the two Churches continue official theological dialogue.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "247–248", url: ccc("__P17") },
        { paragraphs: "838", url: ccc("__P29") },
        { paragraphs: "1399", url: ccc("__P42") },
        { paragraphs: "1580", url: ccc("__P4X") },
      ],
      scripture: [
        { passage: "John 17:20–23", url: bible("john/17") },
        { passage: "John 15:26", url: bible("john/15") },
      ],
      documents: ["unitatis-redintegratio", "orientalium-ecclesiarum", "common-declaration-1965", "ravenna-document", "ut-unum-sint", "canon-law-sacraments"],
    },
    resources: ["ca-what-catholics-believe-about-the-pope", "ca-why-not-orthodox-akin", "oca-qa-infallibility", "ca-horn-dozier-orthodoxy"],
    related: ["catholic-and-protestant-differences", "peter-the-rock", "papal-infallibility", "who-can-receive-communion", "what-is-the-trinity"],
  },
  {
    slug: "catholics-and-muslims",
    title: "Catholics and Muslims",
    question: "What do Catholics and Muslims share, and where do they differ?",
    alsoKnownAs: ["Christianity and Islam", "Catholic vs. Muslim"],
    category: "church",
    keywords: ["Catholics and Muslims", "Christianity and Islam", "Islam", "Muslim", "do Muslims and Christians worship the same God", "Abraham", "Nostra Aetate", "Jesus in Islam", "Mary in Islam", "difference between Christianity and Islam"],
    summary:
      "Catholics and Muslims both worship the one God, Creator of heaven and earth, who has spoken to humanity. Both look to Abraham, honor Jesus and his virgin mother Mary, await the day of judgment, and value prayer, almsgiving, and fasting. They differ above all about who Jesus is: Christians believe he is the Son of God made man, who died and rose again, while Islam honors him as a prophet. They also differ about Muhammad and the Qur'an.",
    explanation: [
      "Catholic teaching: the Second Vatican Council said that the Church regards Muslims with esteem: they worship the one God, living and self-subsistent, merciful and all-powerful, Creator of heaven and earth, who has spoken to humanity (Nostra Aetate 3). With Christians, Muslims “adore the one, merciful God, mankind's judge on the last day” (CCC 841).",
      "What is shared: Muslims link their faith to Abraham; they do not accept that Jesus is God, but they revere him as a prophet and honor his virgin mother, Mary (Nostra Aetate 3). They await the day of judgment, and they value the moral life and worship God above all through prayer, almsgiving, and fasting (Nostra Aetate 3).",
      "Where they differ: Christians confess one God in three persons and Jesus as the eternal Son made man; Islam rejects both (see “Is the Trinity in the Bible?” and “Is Jesus truly God?”). Most Muslims hold that Jesus was not crucified (see “Was Jesus really crucified?”). Christians believe that God's revelation is complete in Christ; Muslims believe the Qur'an is God's final revelation (see “How do Catholics view Muhammad and the Qur'an?”).",
      "Many voices: Islam includes Sunni and Shia Muslims and many schools of law and thought, so not every Muslim explains these beliefs in the same way.",
      "Living together: noting that there have been many quarrels and hostilities between Christians and Muslims over the centuries, the Council urged everyone to leave the past behind, to work sincerely for mutual understanding, and to promote together social justice, moral welfare, peace, and freedom (Nostra Aetate 3).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "841", url: ccc("__P29") },
      ],
      scripture: [
        { passage: "Genesis 12:1–3", url: bible("genesis/12") },
        { passage: "John 1:1–14", url: bible("john/1") },
      ],
      documents: ["nostra-aetate", "lumen-gentium"],
    },
    resources: ["quran-112", "quran-4-171", "ca-broussard-muslims-same-god"],
    related: ["muhammad-and-the-quran", "divinity-of-jesus", "trinity-in-scripture", "was-jesus-crucified", "salvation-of-non-christians"],
  },
  {
    slug: "do-all-religions-lead-to-god",
    title: "Do All Religions Lead to God?",
    question: "Do all religions lead to God?",
    alsoKnownAs: ["Religious pluralism", "Are all religions the same?", "Other religions: Hinduism, Buddhism, Sikhism"],
    category: "church",
    keywords: ["do all religions lead to God", "are all religions the same", "religious pluralism", "many paths to God", "relativism", "Hinduism", "Buddhism", "Sikhism", "other religions", "Dominus Iesus", "Nostra Aetate", "interfaith"],
    summary:
      "The Catholic Church respects what is true and holy in other religions and teaches that God's grace can reach people outside the visible Church. But it does not teach that all religions are equally true or equally ways of salvation. Catholics believe that Jesus Christ is the one Savior and the fullness of God's revelation. The world's religions also differ deeply from one another in what they say about God, the human person, and the goal of life.",
    explanation: [
      "Respect: the Church rejects nothing that is true and holy in these religions and regards their teachings and ways of life with sincere respect, since they often reflect a ray of the Truth that enlightens everyone. Yet she proclaims, and must always proclaim, Christ, who is “the way and the truth and the life” (Nostra Aetate 2; John 14:6).",
      "Not equal ways: it would be contrary to the faith to regard the Church as one way of salvation alongside others formed by the other religions (Dominus Iesus 21). The equality that dialogue presupposes is the equal personal dignity of those taking part, not an equality of their teachings (Dominus Iesus 22). Whatever is good and true in other religions is “a preparation for the Gospel” (CCC 843).",
      "Hinduism is “a diverse family of philosophies and traditions” with no single founder or sole authoritative scripture (Hindu American Foundation). Many Hindu schools speak of Brahman, the Ultimate Reality, and seek moksha, liberation from the cycle of birth and rebirth, through paths of devotion, knowledge, action, and meditation. Schools differ deeply, for example on whether the self and the Divine are ultimately one (Advaita) or distinct (Dvaita). Many Hindus regard religious pluralism as essential, acknowledging “more than one path (religion) or way of relating to Truth (God).”",
      "Buddhism traces its teaching to the Buddha's Four Noble Truths: life is marked by suffering, or “stress” (dukkha); it arises from craving; it ceases when craving is relinquished; and the way to that cessation is the Noble Eightfold Path, leading to awakening and nirvana, the “Unbinding” (Dhammacakkappavattana Sutta). Its goal is not communion with a creator God: the Theravada teacher Nyanaponika Thera writes that a creator god “is incompatible with the Buddha's teachings.” Buddhism has several major branches, including Theravada, Zen, Pure Land, and Vajrayana, with very different practices (Lion's Roar).",
      "Sikhism, founded by Guru Nanak in fifteenth-century Punjab, is “strictly monotheistic” and distinct from both Hinduism and Islam (SikhNet). Sikhs practice meditation on God's name, honest work, and sharing with others, and honor the scripture Guru Granth Sahib as the Guru. Liberation (mukti) is union with God, reached by devotion and “the grace of the Guru”: in the words of the Sikh Gurdwara committee, “Man does not become God, only the spark merges in the fire” (SGPC).",
      "These goals, moksha, nirvana, and mukti, are not the same as one another, nor the same as Christian salvation, which is communion with the triune God through Christ. The Islamic view and the Catholic responses are set out below; see also “Can non-Christians be saved?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "842–848", url: ccc("__P29") },
      ],
      scripture: [
        { passage: "John 14:6", url: bible("john/14") },
        { passage: "Acts 17:22–31", url: bible("acts/17") },
        { passage: "1 Timothy 2:3–6", url: bible("1timothy/2") },
      ],
      documents: ["nostra-aetate", "dominus-iesus"],
    },
    resources: ["haf-hinduism-basics", "ati-dhammacakka", "ati-god-idea", "lionsroar-branches", "sikhnet-what-is-sikhism", "sgpc-main-principles", "video-schmitz-christianity-different", "video-ciy-118-non-christians"],
    related: ["salvation-of-non-christians", "catholics-and-muslims", "who-is-jesus", "what-is-the-church"],
    debate: {
      catholicPosition: {
        summary:
          "All salvation comes from Christ, the one mediator, through his Church. The Church respects what is true and holy in other religions and recognizes that God's grace can work in them, but it would be contrary to the faith to regard the Church as one way of salvation alongside others, or other religions as complementary to Christ's revelation (Nostra Aetate 2; Dominus Iesus 6, 21; CCC 843, 846).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "islam",
          position:
            "Islam teaches that Islam is the true religion before God: “Whoever seeks a way other than Islam, it will never be accepted from them” (Qur'an 3:85). The Sunni scholar Salman Younas, writing for SeekersGuidance, states that in the consensus of Islamic scholarship “the concept of the universal validity of religions is a heterodox belief.”",
          variations:
            "Muslims read Qur'an 2:62, which promises reward to “the believers, Jews, Christians, and Sabians” who believe in God and the Last Day and do good, in different ways. SeekersGuidance (Sunni) reads it of those who lived before Muhammad's mission or who later accepted Islam. The Shia commentator Allamah Tabatabai, in his commentary al-Mizan, reads it as teaching that religious names gain nothing by themselves: “The only criterion, the only standard, of honour and happiness is the real belief in Allah and the Day of Resurrection, accompanied by good deeds.” Each reading is one interpreter's, not that of all Sunni or all Shia Muslims.",
          arguments: [
            {
              id: "sincerity-is-enough",
              claim: "What counts is real faith in God and good deeds, not religious labels (a reading of Qur'an 2:62).",
              response:
                "Catholics agree that God's grace can reach those who, through no fault of their own, do not know the Gospel but seek God sincerely and try to do his will (Lumen Gentium 16; CCC 847). But they are saved by Christ's grace, not because their religion is an equal path: all salvation “comes from Christ the Head through the Church which is his Body” (CCC 846).",
              authority: "doctrine",
              standing: "Muslim interpreters themselves read Qur'an 2:62 in different ways, some as applying only before the coming of Islam. Catholics hold that salvation is possible for those who, without fault, do not know Christ, but always through Christ's grace; they do not hold that all religions are equal paths (Dominus Iesus 21–22).",
            },
            {
              id: "same-god",
              claim: "Muslims and Christians worship the same one God, so the differences between the religions do not really matter.",
              response:
                "Catholics affirm that Muslims “adore the one, merciful God” together with Christians (CCC 841). But the two faiths differ about who God has revealed himself to be: Christians believe in one God in three persons and in Jesus as the Son of God made man, which Islam denies. Respect for Muslims does not require treating those differences as unimportant (Dominus Iesus 22).",
              authority: "doctrine",
              standing: "Catholic teaching affirms that Muslims and Christians worship the one God, the Creator, while differing deeply about how God has revealed himself. Both statements are needed: shared worship of the one God, and real disagreement about Jesus Christ.",
            },
          ],
          sources: ["quran-3-85", "quran-2-62", "seekers-quran-2-62", "almizan-2-62"],
        },
      ],
    },
  },
];
