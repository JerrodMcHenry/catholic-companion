import type { Topic } from "../types";
import { bible, ccc } from "./refs";

// Debate topics. These are ordinary topics with a `debate` section, kept in their own
// file only because they are long. Every tradition page that lists one links here;
// the content itself exists once.

export const apologeticsTopics: Topic[] = [
  {
    slug: "sola-scriptura",
    core: 2,
    title: "Sola Scriptura",
    question: "Is the Bible the only authority?",
    alsoKnownAs: ["Sola Scriptura", "Scripture alone", "Bible alone"],
    category: "objections",
    keywords: [
      "Bible only",
      "only the Bible",
      "Bible authority",
      "authority of Scripture",
      "Sacred Tradition",
      "tradition",
      "Magisterium",
      "authority",
      "Reformation",
      "Protestant",
      "canon of Scripture",
      "2 Timothy 3:16",
      "traditions of men",
      "canon of Scripture", "who decided the Bible", "table of contents",
      "solo scriptura", "perspicuity", "clarity of Scripture", "Westminster Confession", "Thirty-Nine Articles", "Formula of Concord", "Baptist confession", "Bereans", "John 10:35", "Scripture interprets Scripture", "who interprets the Bible", "sole infallible rule", "material sufficiency", "formal sufficiency", "sufficiency of Scripture", "ministerial authority", "it is written", "Matthew 4", "John 20:31", "1 Corinthians 4:6", "beyond what is written", "Revelation 22:18", "adding to the Bible", "Gavin Ortlund", "Ariminum", "Protestant disagreement",
    ],
    summary:
      "Many Protestants hold that Scripture alone is the final, infallible authority for Christian faith. Catholics also receive the Bible as the inspired word of God, but believe God’s revelation is handed on in two ways, through Sacred Scripture and Sacred Tradition, and that the Church’s teaching office serves both by interpreting them faithfully.",
    explanation: [
      "Common ground: Catholics agree that Scripture is inspired by God and without error in what it teaches for our salvation. The disagreement is whether Scripture is the only infallible rule of faith, or whether God also hands on his revelation through Sacred Tradition, interpreted by the Church’s teaching office (CCC 80–83).",
      "The canon question: the Bible has no inspired table of contents. For a time Christians disagreed about some books: around 325, Eusebius listed James, Jude, 2 Peter, and 2 and 3 John among the “disputed writings, which are nevertheless recognized by many” (Church History 3.25). The Church teaches that “it was by the apostolic Tradition that the Church discerned which writings are to be included in the list of the sacred books” (CCC 120). Many Protestants answer that the Church recognized the canon rather than creating it, or that the books authenticate themselves; Catholics reply that recognizing which books are Scripture still depends on a trustworthy witness outside Scripture itself. They do not claim that the Bible gets its authority from the Church: its books “have God as their author” (Dei Verbum 11, quoted in CCC 105); the question is how we know which books those are.",
      "Faith before the New Testament was complete: the first Christians lived by the apostles’ preaching before the New Testament was finished or collected (CCC 83). Around 180, Irenaeus noted that whole peoples believed in Christ “without paper or ink, … carefully preserving the ancient tradition” (Against Heresies 3.4.2).",
      "The Church’s role: Paul calls the Church of the living God the pillar and bulwark of the truth (1 Timothy 3:15), and he tells the Thessalonians to hold on to the traditions they received from the apostles, whether by spoken word or by letter (2 Thessalonians 2:15). The Church teaches that its teaching office “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10).",
      "Reading 2 Timothy 3 in context: this is the passage most often cited for Scripture alone. Joe Heschmeyer points out that Paul calls Scripture useful (“profitable,” in older translations) for teaching and correction, which is not the same as calling it the only thing needed, and that the Scriptures Timothy had known since childhood were the Old Testament (2 Timothy 3:15–17). If the passage meant that those Scriptures were sufficient by themselves, it would prove too much, since Paul was at that moment writing new Scripture [cite:heschmeyer-seven-verses-sola-scriptura].",
      "The Bereans: Luke praises the Jews of Beroea for receiving Paul's message eagerly and searching the Scriptures every day to see whether it was true (Acts 17:11). Protestants see here a model of testing all teaching by Scripture. Heschmeyer agrees that it is good to check whether a teaching has biblical support, but notes that what the Bereans then accepted, that Jesus of Nazareth is the Messiah and has risen, was new apostolic preaching that their Scriptures could support but did not contain. His distinction: a teaching that contradicts Scripture must be rejected, but a teaching that is simply not written in it is not thereby false [cite:heschmeyer-seven-verses-sola-scriptura].",
      "What the Reformers meant: classical Protestantism does not reject all tradition. The Westminster Confession (1646) holds that the whole counsel of God needed for salvation is either set down in Scripture or deduced from it “by good and necessary consequence,” and that nothing is to be added by new revelations or human traditions; it also acknowledges that the Spirit's inward illumination is needed, and that some matters of worship and church government are ordered by “Christian prudence” (1.6) [cite:westminster-confession]. What is necessary for salvation, it says, is set out clearly enough that the learned and unlearned alike can grasp it by ordinary means (1.7: the clarity, or perspicuity, of Scripture), and the supreme judge of controversies is the Holy Spirit speaking in Scripture (1.10). Lutherans confess the prophetic and apostolic Scriptures as “the sole rule and standard” for judging all teaching, while receiving the ancient creeds as witnesses to it (Formula of Concord, Epitome, Rule and Norm) [cite:formula-of-concord]. The Anglican Articles say that Scripture contains all things necessary to salvation, and also give the Church authority in controversies of faith, provided it ordains nothing contrary to Scripture (Articles 6 and 20) [cite:anglican-articles-of-religion]. Baptists confess Scripture as “the only sufficient, certain, and infallible rule” of saving knowledge, faith and obedience (Second London Confession, 1689, 1.1) [cite:second-london-confession], and the Baptist Faith and Message (2000) calls it “the supreme standard” by which creeds and opinions are tried [cite:baptist-faith-message].",
      "Sola, not solo: some Reformed writers insist that the Reformers' principle differs from treating each believer's private reading as the only authority. Keith Mathison calls that individualist view “solo scriptura” and argues that the Reformation doctrine read Scripture in and by the Church, within the ancient rule of faith, giving the Church and the creeds a real though subordinate authority [cite:mathison-solo-scriptura]. A fair Catholic response engages this classical doctrine, not a caricature of it.",
      "The Protestant case at its strongest: put fairly, it runs like this. Scripture is the only source Christians now have that is certainly God-breathed (2 Timothy 3:16). The apostles' oral teaching was authoritative, but after their deaths no one can show that a claimed unwritten tradition really comes from them, and the early Church itself shows claimed traditions going wrong (see “What is Sacred Tradition?”). Councils have contradicted one another: in 359 a council at Ariminum accepted a creed that Athanasius refused to set against Nicaea (Letter to the Bishops of Africa 3) [cite:athanasius-ad-afros]. Jesus himself measured the traditions of his day by God's word (Mark 7:8–13). So the Church has real authority to teach, but it remains under the one authority that cannot err. A 2025 Christianity Today review of Gavin Ortlund's What It Means to Be Protestant summarizes his view that sola Scriptura teaches that Scripture is the only infallible authority, not that it is the only authority [cite:ct-sutanto-ortlund-review].",
      "Four distinctions: the debate becomes clearer once four questions are separated. Source or rule: is Scripture the only place God's revelation is found, or the only infallible rule by which everything else is judged? Classical Protestants hold the second; the Lutheran confessions call the Scriptures the sole rule and standard and receive other writings “as witnesses” (Formula of Concord, Epitome, Rule and Norm). Ministerial or infallible: Reformed churches say that “all church power is only ministerial and declarative” (Orthodox Presbyterian Form of Government III.3) [cite:opc-form-of-government]; the Catholic Church also calls its teaching office the servant of the word (Dei Verbum 10), but holds that its definitive teaching is protected from error. Sufficiency: does Scripture contain everything needed for salvation (material sufficiency), and can it be understood rightly without an authoritative interpreter (formal sufficiency)? Dei Verbum does not settle the first question in those terms; it says that “it is not from Sacred Scripture alone that the Church draws her certainty about everything which has been revealed” (9). Clarity: the Protestant confessions claim clarity for what is necessary to salvation, not for every passage (Westminster Confession 1.7). Many arguments on both sides fail because they run these questions together.",
      "Councils in the Protestant confessions: the Anglican Articles hold that general councils “may err, and sometimes have erred, even in things pertaining unto God” (Article 21), and that the Church of Rome has erred in matters of faith (Article 19). The Westminster Confession says that all synods and councils since the apostles “may err; and many have erred,” and so are to be used as a help in faith and practice, not as its rule (31.3). Lutherans receive the ancient creeds as faithful witnesses to Scripture. Mathison argues that much modern evangelicalism has drifted from this classical position toward what he calls solo scriptura, in which the creeds and the Church carry little weight at all [cite:mathison-solo-scriptura].",
      "“It is written”: tempted in the desert, Jesus answers the devil three times from Deuteronomy (Matthew 4:1–11). Protestants see Scripture here as the word that settles every challenge. Catholics agree that Jesus treats Scripture as decisive, and note that the devil quotes Scripture too, from a psalm (Matthew 4:6): the scene shows that Scripture can be misused, so that the question is whether it is rightly read. The passage does not address the Church's authority either way.",
      "Written that you may believe: John says his Gospel was written so “that you may believe that Jesus is the Christ, the Son of God: and that believing, you may have life in his name” (John 20:31, Douay-Rheims). Protestants cite it for Scripture's sufficiency to bring a reader to saving faith. Catholics agree that Scripture can do this. They note that the verse before says Jesus did many other signs not written in the book (John 20:30), and that the Gospel's last verse says the world could not contain all the books that might be written (John 21:25). The verse states the purpose of one Gospel; it does not claim to be the only rule of faith.",
      "Not beyond what is written: Paul tells the Corinthians that he has applied these things to himself and Apollos, so that they may learn not to go beyond what is written and not be puffed up in favour of one teacher against another (1 Corinthians 4:6). Some Protestants read this as a rule that nothing outside Scripture may bind. The NABRE notes call it a difficult passage, point out that two words of the English are supplied to make sense of the Greek, and suggest that it probably means the Corinthians should avoid vain speculation and be content with Paul's preaching of the cross, the fulfilment of the Old Testament promises. In context it concerns factions and pride. If it meant that nothing unwritten may bind, it would also rule out the traditions Paul praises the same Corinthians for keeping (1 Corinthians 11:2).",
      "Adding to the book: Revelation closes with a warning against adding to or taking away from the words of the prophecy of this book (Revelation 22:18–19). It is sometimes cited against adding Tradition to Scripture. Its words concern the book of Revelation itself, echoing Moses' warning not to add to or subtract from the commandments (Deuteronomy 4:2), and the New Testament had not yet been gathered into one volume when it was written. Catholics accept the warning as it stands: the Church adds nothing to revelation and receives no new public revelation (Lumen Gentium 25).",
      "Beyond “it isn't in the Bible”: the Catholic case does not rest only on the observation that Scripture nowhere teaches Scripture alone. Four positive arguments carry more weight. First, the canon, discussed above. Second, the apostolic Church settled disputes by a living authority that bound other churches (Acts 15:28; 16:4), and the New Testament never says that this way of resolving controversy would end. Third, the great doctrinal crises were argued with Scripture on both sides: Arius and his opponents both quoted the Bible, and the Council of Nicaea used a word not found in Scripture, consubstantial, to state Scripture's meaning. Athanasius then defended its decision as the word of the Lord which came through the ecumenical synod and “abides forever” (Letter to the Bishops of Africa 2). Fourth, the Fathers who praise Scripture's sufficiency also read it within the Church's rule of faith (see “What is Sacred Tradition?”). Protestants answer each in turn: the canon was recognized, not conferred; Acts 15 had apostles present; Christians accept Nicaea because it is faithful to Scripture, as Athanasius argued at length; and Athanasius's own rejection of Ariminum shows that councils must be tested.",
      "Disagreement on both sides: Catholics often point out that Christians who hold Scripture alone disagree about Baptism, the Eucharist, church government and much else, and argue that this shows the need for a living authority. The point has force, but it must be made carefully. Catholics disagree among themselves too, about matters the Church has not settled and sometimes about how to read what it has. Protestants answer that they largely agree on the essentials confessed in the ancient creeds. The Catholic claim, rightly stated, is narrower: that the Church has a way of settling a disputed question of faith definitively, which a Church that holds itself fallible does not claim to have.",
      "Scripture's own claims: does Scripture teach its own exclusive sufficiency? Protestants point to 2 Timothy 3:16–17, where Scripture equips the man of God for every good work; to Jesus' words that “the scripture cannot be broken” (John 10:35, Douay-Rheims); and to the Bereans (Acts 17:11). Catholics agree that these texts teach Scripture's inspiration, authority and usefulness. They answer that none of them says Scripture is the only infallible rule: in John 10 Jesus argues from Psalm 82 that Scripture's word stands, which affirms its authority without excluding other authority, and the principle “Scripture alone” is not itself stated in Scripture. Protestants reply that Scripture alone is God-breathed, and that no other authority now has that status. On both sides this is a cumulative argument, not something one verse settles.",
      "Inspiration and authority: does inspiration make Scripture the only infallible authority? Inspiration shows that Scripture is God's word without error; it does not by itself show that God has given no other sure means of handing on his word. Catholics point to the apostles' preaching, which the Thessalonians received as the word of God and not a merely human word, before any letter was written (1 Thessalonians 2:13), and to Christ's promise that the Spirit would guide his disciples (John 16:13). Protestants answer that the apostles' oral teaching was not a separate body of doctrine and that, after the apostles, only Scripture is certainly inspired. Both sides appeal to the early Church; see “What is Sacred Tradition?”, which also sets out the patristic texts each side cites.",
      "Who interprets: the Westminster Confession holds that the infallible rule of interpretation is Scripture itself, the clearer passages explaining the less clear (1.9). Catholics agree that Scripture must be read as a whole (CCC 112), but note that 2 Peter warns that some things in Paul's letters are hard to understand and can be twisted (2 Peter 3:16), and that the early controversies turned on rival readings of the same Scriptures. Around 434, Vincent of Lérins listed Novatian, Sabellius, Arius and others and concluded that Scripture must be read with the Church's understanding, because it seemed capable of as many interpretations as there were interpreters (Commonitorium 2.5) [cite:vincent-commonitorium]. The Catholic answer is the Church's teaching office in service of the word (Dei Verbum 10). Protestants answer that every human authority, councils included, may err (Westminster Confession 31.3), so Scripture must remain the final judge.",
      "Tradition and the word: does the Catholic Church place tradition above God's word? Catholics answer no: the Magisterium “is not above the word of God, but serves it” (Dei Verbum 10), and Sacred Tradition is not a second message but the same word of God handed on (CCC 81). Human traditions, including Church customs, can be reformed (CCC 83). Protestants respond that particular Catholic doctrines go beyond what Scripture can show, and that the confessions forbid adding to Scripture “traditions of men” (Westminster Confession 1.6). Catholics reply that what the Church proposes as revealed is drawn from the one deposit and agrees with Scripture. The disagreement is real, and each side owes the other a fair statement of its view.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "80–83", url: ccc("__PL") },
        { paragraphs: "84–95", url: ccc("__PM") },
        { paragraphs: "120", url: ccc("__PR") },
      ],
      scripture: [
        { passage: "2 Thessalonians 2:15", url: bible("2thessalonians/2"), note: "Paul tells the Thessalonians to hold fast to the traditions they were taught, by an oral statement or by letter; the NABRE notes tie it to the confusion over a supposed message and letter in 2:2. Catholics cite it for apostolic teaching given orally as well as in writing (Dei Verbum 8); Protestants answer that the content of that oral teaching is now found in Scripture." },
        { passage: "2 Timothy 2:2", url: bible("2timothy/2"), note: "Timothy is to entrust what he heard from Paul to faithful people who will teach others. The NABRE note stresses safeguarding the faith and passing it on through trustworthy people. Catholics read it as a picture of transmission through the Church's ministers; it does not by itself say what is transmitted beyond Scripture." },
        { passage: "2 Timothy 3:14–17", url: bible("2timothy/3"), note: "Amid false teaching, Timothy is to remain with what he learned and with the sacred writings, Israel's Scriptures, known since childhood. The NABRE note calls 3:16 the classic text on inspiration. Protestants read 3:17 as teaching Scripture's sufficiency; Catholics read it as teaching Scripture's usefulness, noting that the same letter tells Timothy to hand on what he heard (2:2)." },
        { passage: "John 16:12–13", url: bible("john/16"), note: "At the Last Supper Jesus promises that the Spirit of truth will guide the disciples to all truth. Spoken first to the apostles; Catholics also read it of the Spirit's continuing guidance of the Church (CCC 91), while Protestants stress the Spirit's work through Scripture." },
        { passage: "1 Timothy 3:14–15", url: bible("1timothy/3"), note: "Paul writes so that Timothy will know how to behave in God's household, the church of the living God, the pillar and foundation of the truth. Catholics cite it for the Church's role in upholding revealed truth; Protestants answer that the Church upholds the truth by proclaiming Scripture." },
        { passage: "John 10:31–39", url: bible("john/10"), note: "Accused of blasphemy, Jesus cites Psalm 82, where, the NABRE note explains, judges are called “gods.” His argument assumes that Scripture's word cannot be annulled. Protestants cite it for Scripture's binding authority, which Catholics also affirm; the passage does not address other authorities." },
        { passage: "Acts 17:10–12", url: bible("acts/17"), note: "In the synagogue at Beroea, Jews received Paul's message eagerly and examined the Scriptures daily to see whether it was so, and many believed. Protestants see a model of testing teaching by Scripture; Catholics agree, and note that what they accepted was new apostolic preaching about Jesus." },
        { passage: "Mark 7:1–13", url: bible("mark/7"), note: "Jesus rejects the use of a qorban vow, part of the tradition of the elders, to evade the commandment to honour one's parents. Both Protestants and Catholics hold that no human tradition may void God's command; they differ over whether apostolic Tradition is a human tradition in this sense (CCC 83)." },
        { passage: "1 Thessalonians 2:13", url: bible("1thessalonians/2"), note: "Paul thanks God that the Thessalonians received his preaching not as a human word but as the word of God at work in them. Apostolic preaching was God's word before Paul's letters were written; Catholics cite it for oral apostolic tradition." },
        { passage: "Matthew 4:1–11", url: bible("matthew/4"), note: "Jesus answers each temptation with a word from Deuteronomy; the devil also quotes Scripture. It shows Scripture's authority for Jesus, and that Scripture can be twisted; it does not address other authorities." },
        { passage: "John 20:30–31", url: bible("john/20"), note: "John's Gospel was written so that readers may believe that Jesus is the Messiah and have life in his name; the verse before says Jesus did many signs not written in it." },
        { passage: "John 21:24–25", url: bible("john/21"), note: "The Gospel ends by saying that Jesus did many other things, too many for the world to contain the books that could be written." },
        { passage: "1 Corinthians 4:6–7", url: bible("1corinthians/4"), note: "Paul applies his teaching to himself and Apollos so that the Corinthians learn not to go beyond what is written and stop taking sides. The NABRE note calls the phrase difficult and suggests a warning against vain speculation; Protestants and Catholics read it differently." },
        { passage: "1 Corinthians 11:2", url: bible("1corinthians/11"), note: "Paul praises the Corinthians for holding to the traditions he handed on to them." },
        { passage: "Revelation 22:18–19", url: bible("revelation/22"), note: "A warning against adding to or taking away from the words of this book of prophecy, echoing Deuteronomy 4:2. It concerns the book of Revelation itself." },
        { passage: "Deuteronomy 4:1–2", url: bible("deuteronomy/4"), note: "Moses warns Israel not to add to or subtract from the commandments he gives them." },
        { passage: "Acts 15:22–29", url: bible("acts/15"), note: "The Jerusalem letter to the Gentile believers, presenting the decision as what seemed good to the Holy Spirit and to the apostles and presbyters." },
      ],
      documents: ["dei-verbum"],
    },
    resources: ["ca-scripture-and-tradition", "heschmeyer-seven-verses-sola-scriptura", "eusebius-church-history-3", "irenaeus-against-heresies-3-4", "mathison-solo-scriptura", "anglican-articles-of-religion", "second-london-confession", "baptist-faith-message", "westminster-confession", "formula-of-concord", "vincent-commonitorium", "oca-holy-tradition", "oca-bible", "cyril-catechetical-lecture-4", "athanasius-against-heathen", "athanasius-ad-afros", "opc-form-of-government", "ct-sutanto-ortlund-review"],
    related: ["catholic-bible-books", "what-is-sacred-tradition", "how-to-read-the-bible", "what-is-the-bible", "inerrancy", "what-is-the-magisterium", "papal-infallibility"],
    debate: {
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Scripture is the only infallible rule of faith. Creeds, councils, and church traditions can be valuable guides, but they are fallible and must always be tested by the Bible. The Westminster Confession, for example, teaches that everything necessary for salvation is either set down in Scripture or can be deduced from it, and that the Holy Spirit speaking in Scripture is the supreme judge of all controversies.",
          variations:
            "Protestant churches apply this principle in different ways. The Lutheran Formula of Concord, for example, holds Scripture as the only rule and norm of teaching while receiving the ancient creeds as faithful witnesses to it. Churches and theologians differ in how much weight they give to the creeds and the early Church.",
          arguments: [
            {
              id: "scripture-equips",
              claim:
                "Scripture is inspired by God and equips believers for every good work (2 Timothy 3:16–17). If it fully equips us, nothing else is needed.",
              response:
                "Catholics fully agree that Scripture is inspired and profitable. But the passage says Scripture equips us; it does not say Scripture is the only authority. In the same letter, Paul tells Timothy to pass on what he heard from Paul to trustworthy people who can teach others (2 Timothy 2:2). And when Paul wrote, the New Testament had not yet been gathered into one collection.",
              authority: "apologetic-argument",
              reply: { objection: "The traditions Paul mentions (2 Thessalonians 2:15) were the apostles' own teaching, and everything necessary from it was later written down. Unwritten traditions claimed today cannot be checked against the apostles.", response: "Catholics agree that Tradition hands on the apostles' teaching, not new revelation (CCC 81, 86). But that everything necessary was written down is not itself taught in Scripture, and some things every Christian relies on come to us through the Church's handing on: the list of the New Testament books above all. Catholic Tradition is not a store of secret doctrines. It is the faith as the Church has prayed, confessed and lived it, and it can be traced in the Fathers, the liturgy and the councils." },
              standing: "All sides agree that Scripture is inspired and that it equips the Christian; 2 Timothy 3:16–17 does not say that Scripture alone is the rule. The real disagreement concerns where final authority to interpret lies. Many Protestants, Lutherans and Anglicans especially, receive the creeds and councils as faithful but subordinate to Scripture. Catholics hold that Christ gave the Church a teaching office guarded from error, a claim that rests in the end on accepting the Church's authority.",
              verses: ["2 Timothy 3:16–17"],
              ask: ["The Bible is the only authority","Sola Scriptura","Bible alone","All Scripture is inspired"],
            },
            {
              id: "traditions-of-men",
              claim:
                "Jesus condemned people who set aside God's commandment in order to keep merely human tradition (Mark 7:8). Tradition can override God’s word.",
              response:
                "Jesus was criticizing particular human customs that contradicted God’s commandments, not everything handed down. Paul tells the Thessalonians to stand firm and keep the traditions they were taught, whether by word of mouth or by letter (2 Thessalonians 2:15). The Church distinguishes the Tradition that comes from the apostles from changeable human customs.",
              authority: "apologetic-argument",
              reply: { objection: "Even if Paul praises some traditions, Catholic additions such as Marian dogmas and indulgences are exactly the kind of human tradition Jesus condemned.", response: "Jesus condemned traditions that set aside God's commandment, such as using a vow to avoid supporting one's parents (Mark 7:9–13). Whether a Catholic teaching does that has to be shown teaching by teaching; it cannot be assumed from the word “tradition.” The Church itself distinguishes apostolic Tradition from the customs and devotions that grew up in particular places, which can be changed or corrected (CCC 83)." },
              verses: ["Mark 7:8","Matthew 15:3","Colossians 2:8"],
              ask: ["Traditions of men","Man-made traditions"],
            },
            {
              id: "councils-err",
              claim:
                "Church leaders and councils have made mistakes. Only Scripture is guaranteed to be without error, so it must judge everything else.",
              response:
                "Catholics agree that individual leaders can sin and err, and that Scripture is without error. The Church teaches that its teaching office “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10), relying on Christ’s promise that the Spirit would guide his disciples to all truth (John 16:13). Catholics also point out that the Bible contains no inspired list of its own books: the Church recognized the canon through apostolic Tradition.",
              authority: "apologetic-argument",
              reply: { objection: "The Catholic argument proves too much. If an infallible Church is needed to know the canon, an infallible Church is needed to know that the Church is infallible, and so on without end.", response: "Catholics do not claim that one must first prove the Church infallible by an infallible act. They argue from history and Scripture that Christ founded a Church with authority to teach, and then trust his promise that the Spirit would guide it into all truth. That is a judgment of credibility followed by faith, as with any trust in a witness; Protestants who trust that their canon is right without an infallible list reason in a similar way." },
              standing: "Catholics and Protestants agree that leaders can err and that Scripture cannot. Catholics argue that a Church that could err in defining the faith could not settle the canon or the creeds either. Protestants answer that the canon was recognized, not created, by the Church, and that God can preserve truth without an infallible office. Both arguments have force, and here the disagreement about authority comes into the open.",
            },
            {
              id: "it-is-written",
              claim: "When Satan tempted him, Jesus answered with Scripture alone: “It is written.” Christians should settle every question the same way.",
              response:
                "Catholics agree that Jesus treats Scripture as decisive, and that Christians should know and use it as he did. But in the same scene the devil also quotes Scripture (Matthew 4:6), so the passage shows that Scripture can be misused, not that its right reading needs no guide. Jesus was answering temptation, not setting out how disputes about doctrine are to be settled in his Church; for that, the New Testament shows the apostles and presbyters meeting in council (Acts 15).",
              authority: "apologetic-argument",
              standing: "Everyone agrees that the passage shows Scripture's authority. It neither affirms nor denies other authorities, so it cannot settle the dispute by itself.",
              verses: ["Matthew 4:4", "Matthew 4:6"],
              ask: ["It is written", "Jesus used Scripture alone", "Jesus answered Satan with Scripture"],
            },
            {
              id: "beyond-what-is-written",
              claim: "Paul told the Corinthians not to go beyond what is written (1 Corinthians 4:6). Anything beyond Scripture is forbidden.",
              response:
                "The phrase is hard to interpret: the NABRE notes call it a difficult passage, and suggest that it warns against vain speculation in favour of Paul's preaching of the cross. Its context is the Corinthians' boasting about rival teachers, and “what is written” most likely refers to the Old Testament texts Paul has been citing. Read as a ban on all unwritten teaching, it would contradict Paul's praise of the same Corinthians for holding to the traditions he handed on (1 Corinthians 11:2) and his instructions given in person (1 Corinthians 11:34).",
              authority: "apologetic-argument",
              standing: "Scholars across traditions agree the phrase is obscure. It is a weak foundation for either side's view of authority, and careful Protestant writers seldom rest the doctrine on it.",
              verses: ["1 Corinthians 4:6"],
              ask: ["Do not go beyond what is written", "1 Corinthians 4:6", "Beyond what is written"],
            },
            {
              id: "nothing-added",
              claim: "Revelation warns against adding anything to the words of the book (Revelation 22:18–19). Catholic traditions add to the Bible.",
              response:
                "The warning concerns “this book,” the prophecy of Revelation, as Moses' similar warning concerned his commandments (Deuteronomy 4:2); it was not written about a finished New Testament, which had not yet been collected. Catholics accept that nothing may be added to God's revelation: the Church receives no new public revelation (Lumen Gentium 25) and Tradition is not a supplement to Scripture but the same word handed on (Dei Verbum 10).",
              authority: "apologetic-argument",
              standing: "Both sides accept the warning. The disagreement is whether Catholic doctrines that are not explicit in Scripture are additions or faithful unfoldings of what was received, which has to be argued doctrine by doctrine.",
              verses: ["Revelation 22:18–19", "Deuteronomy 4:2"],
              ask: ["Adding to the Bible", "Revelation 22:18", "Do not add to the words of this book"],
            },
            {
              id: "written-that-you-may-believe",
              claim: "John says his Gospel was written so that we may believe and have life (John 20:31). Scripture is therefore sufficient by itself.",
              response:
                "Catholics agree that Scripture can bring a reader to saving faith in Christ. But the verse states the purpose of one Gospel, not the scope of the rule of faith, and the same Gospel says that Jesus did much that is not written (John 20:30; 21:25). If the verse made one Gospel sufficient for every question, the rest of the New Testament would be unnecessary, which no Christian holds.",
              authority: "apologetic-argument",
              standing: "The verse teaches the saving power of the written Gospel, which all Christians affirm. It does not address the question of a sole rule of faith.",
              verses: ["John 20:31", "John 21:25"],
              ask: ["John 20:31", "Written that you may believe", "The Bible is sufficient"],
            },
          ],
          sources: ["westminster-confession", "formula-of-concord", "anglican-articles-of-religion", "second-london-confession", "baptist-faith-message"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Orthodox Christians receive Holy Scripture within Holy Tradition, the ongoing life of the Church guided by the Holy Spirit. The Orthodox Church in America describes the Bible as holding first place among the elements of Tradition, followed by the liturgy, the dogmatic decisions of councils, the Fathers, the lives of the saints, the canons and the icons, all organically linked. Orthodox Christians therefore reject Scripture alone; they also reject the Catholic understanding of the papal teaching office.",
          variations:
            "Orthodox writers stress that Tradition is a single living whole rather than a second source beside Scripture. The Orthodox Church counts among the books of the Old Testament those that others call apocryphal.",
          arguments: [
            {
              id: "tradition-without-a-pope",
              claim:
                "Tradition is the life of the whole Church in the Spirit, expressed above all in its councils and worship; it does not depend on a single visible teaching authority, and later Western definitions went beyond the common Tradition.",
              response:
                "Catholics agree that Tradition is the Church's living memory in the Spirit (CCC 113) and value the Orthodox witness to the councils, the Fathers and the liturgy, much of which they share. They hold that Christ also gave Peter and his successors a role in the whole Church's unity of faith, and that the later definitions develop what was received. This is where the two traditions differ; see “What is papal infallibility?”.",
              authority: "apologetic-argument",
              standing: "Catholics and Orthodox share the conviction that Scripture is read within the living Tradition of the Church, guarded by bishops in apostolic succession. The difference is the role of the bishop of Rome in that Tradition, not the role of Tradition itself.",
            },
          ],
          sources: ["oca-holy-tradition", "oca-bible"],
        },
      ],
      catholicPosition: {
        summary:
          "Sacred Scripture and Sacred Tradition flow from the same divine source and together form one sacred deposit of the word of God, entrusted to the Church. The task of authentically interpreting that word belongs to the Church’s living teaching office (the Magisterium), which is not above the word of God but serves it. Scripture, Tradition, and the Magisterium work together, and none can stand without the others.",
        authority: "doctrine",
      },
      fathers: [
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book 3, Chapter 3 (c. 180)",
          note: "Answers false teachers by pointing to the tradition of the apostles, preserved in the churches through the succession of bishops.",
          url: "https://www.newadvent.org/fathers/0103303.htm",
        },
        {
          name: "St. Basil the Great",
          work: "On the Holy Spirit, Chapter 27 (c. 375)",
          note: "Says the Church holds some beliefs and practices from written teaching and others from the unwritten tradition of the apostles, and that both have the same force.",
          url: "https://www.newadvent.org/fathers/3203.htm",
        },
      ],
    },
  },
  {
    slug: "divinity-of-jesus",
    core: 2,
    title: "The Divinity of Jesus",
    question: "Is Jesus truly God?",
    alsoKnownAs: ["Divinity of Christ", "Deity of Christ", "Incarnation"],
    category: "objections",
    keywords: [
      "Jesus is God",
      "is Jesus God",
      "Son of God",
      "Trinity",
      "prophet",
      "messenger",
      "Muslim",
      "Qur’an",
      "Koran",
      "Jehovah",
      "John 1:1",
      "a god",
      "firstborn of creation",
      "Michael the archangel",
      "Nicaea",
      "Arius",
      "Jesus never claimed to be God", "Son of Man", "Daniel 7", "Marana tha",
      "did Jesus say I am God", "Jesus prayed to the Father", "Father is greater than I", "Lord of the Sabbath", "I AM", "before Abraham was",
      "worship of Jesus", "Titus 2:13", "Hebrews 1:8", "Jesus calms the storm", "was Jesus' divinity invented at Nicaea", "eternal Word",
      "liar lunatic or Lord", "trilemma", "C. S. Lewis", "early Christology", "1 Corinthians 8:6", "Philippians 2", "forgive sins", "Son of Man meaning", "Ezekiel son of man",
    ],
    summary:
      "Christians have confessed from the beginning that Jesus Christ is the eternal Son of God who became man: truly God and truly human. Muslims honor Jesus as a great prophet and the Messiah, but believe he is not God. Jehovah’s Witnesses believe Jesus is God’s Son and first creation, exalted above all others, but not Almighty God. The Catholic Church, together with the Orthodox and most Protestants, professes that the Son is one in being with the Father.",
    explanation: [
      "A cumulative case: no single verse settles the question. The evidence works together: Jesus’ own words, the New Testament’s use of Old Testament passages about the LORD, and the worship of Jesus by the earliest Christians. It helps to distinguish explicit statements that call Jesus God (John 1:1; 20:28), words and deeds that imply divine authority and need interpretation, and the pattern that appears when they are taken together.",
      "Jesus’ claim at his trial: when the high priest asked, “Are you the Messiah, the son of the Blessed One?” Jesus answered that he was, and added that they would see the Son of Man seated at the right hand of the Power and coming with the clouds of heaven (Mark 14:61–62). He was drawing on Daniel's vision of a figure like a son of man who comes with the clouds of heaven and is given a kingdom and dominion that will never end (Daniel 7:13–14). The high priest called this blasphemy (Mark 14:63–64). Catholic and many other interpreters read it as a claim to share God’s own authority; skeptics such as Bart Ehrman read the scene differently.",
      "The eternal Word: the New Testament speaks of the Son as existing before creation. John's Gospel opens: “In the beginning was the Word, and the Word was with God, and the Word was God”; all things came to be through him, and the Word became flesh (John 1:1–3, 14). Hebrews says that God, who once spoke through the prophets, has now spoken through a Son, through whom he made the universe and who sustains all things by his word (Hebrews 1:1–3). Colossians, probably quoting an early Christian hymn, says that all things in heaven and on earth were created in him, through him and for him (Colossians 1:15–17). Passages like these place the Son on the side of the Creator, not of creation. How one person can be both God and man is explained under “Why did God become man?”; how the Son is distinct from the Father and yet one God, under “What is the Trinity?”",
      "The Son and the Father: Jesus spoke of God as his Father in a way that set him apart. Criticized for healing on the Sabbath, he answered that his Father was at work until now, and so was he; John comments that his opponents understood him to be making himself equal to God (John 5:17–18). The New American Bible's notes explain that some Jewish teachers held that God's providence continues on the Sabbath; Jesus claims the same right to work, and goes on to claim the divine prerogatives of giving life and judging. He said that all should honor the Son as they honor the Father (John 5:23), that he and the Father are one (John 10:30–33), and that whoever has seen him has seen the Father (John 14:9).",
      "Lord of the Sabbath: the Sabbath was God's own gift to Israel, rooted in his rest after creation (Genesis 2:2–3; Exodus 20:8–11). In Mark, Jesus says that the Sabbath was made for human beings, not human beings for the Sabbath, and that the Son of Man is lord even of the Sabbath (Mark 2:27–28); the New American Bible's notes treat the last saying as Mark's comment for his Christian readers, so interpreters differ over whether it records Jesus' own words. He also forgave sins on his own authority, prompting the objection that only God can do that (Mark 2:7). The Catechism comments: “Only the divine identity of Jesus' person can justify so absolute a claim” (CCC 590).",
      "Not only in John: some skeptics argue that Jesus claims divinity only in John's Gospel. Karlo Broussard answers from Mark, usually considered the earliest Gospel. When Jesus forgives a paralyzed man's sins, the scribes object that only God can forgive sins, and Jesus heals the man to show that the Son of Man has that authority (Mark 2:5–12). When he walks on the sea, he means to “pass by” the disciples, language Scripture uses when God passes by Moses and Elijah (Mark 6:48; Exodus 33:19–22; 1 Kings 19:11), and he says “ego eimi,” which can mean simply “It is I” but in this setting of power over wind and sea echoes the divine name (Mark 6:50) [cite:ca-divinity-mark-broussard]. These are readings of the text; scholars who doubt Jesus' divine claims interpret the scenes differently.",
      "Power over wind and sea: Psalm 107, read in its own setting, thanks God for rescuing people in many kinds of danger; sailors caught in a storm cry to the LORD, who hushes the storm and brings them to the harbor they longed for (Psalm 107:23–30). In Mark, Jesus rebukes the wind and calms the sea with a word, and his terrified disciples ask who this is whom even wind and sea obey (Mark 4:35–41). Mark leaves the question for the reader. A reader who knows the psalm hears its answer, but this is an allusion the text invites, not an explicit statement.",
      "Old Testament passages about the LORD applied to Jesus: each of these passages first had its own meaning for Israel. In Isaiah, speaking to his people in exile and contrasting himself with the idols of the nations, God declares that he is the first and the last and that there is no God besides him (Isaiah 44:6), and in Revelation the risen Jesus calls himself the first and the last (Revelation 1:17). Joel promises deliverance to everyone who calls on the name of the LORD (Joel 3:5; 2:32 in some Bibles), and Paul applies this to confessing that Jesus is Lord (Romans 10:9–13). In Isaiah, God swears that every knee will bow before him (Isaiah 45:23), and Paul writes that every knee will bow at the name of Jesus (Philippians 2:10–11). After quoting Isaiah's vision of the Lord's glory, John explains that Isaiah said this because he had seen Jesus' glory and was speaking of him (John 12:41). These applications are made by the New Testament writers themselves.",
      "Titles: some titles say less on their own than readers assume. In the Old Testament, “son of God” is used of angels, of Israel and of its kings, and expresses a close but adoptive relationship (CCC 441); the New Testament gives it a unique sense when it speaks of the Son who shares the Father's life (CCC 442–445). “Lord” had been used in the Greek translation of the Old Testament for God's own name, so confessing Jesus as Lord carried that weight (CCC 446–451). The New Testament also calls Jesus “God” outright (John 1:1; 20:28). Two other verses are often cited, but their wording is debated: in Titus 2:13 the Greek can be translated either as “the great God and our Saviour Jesus Christ” (as in the King James Version) or so as to call Jesus himself our great God and savior; and Hebrews 1:8 applies to the Son a psalm addressed to Israel's king (Psalm 45), which the New American Bible's notes call the court style of the psalm's day. Verses like these support the case only together with others.",
      "The earliest worship: in Revelation, every creature in heaven and on earth gives blessing, honor and glory to the one seated on the throne and to the Lamb together (Revelation 5:11–14), in a book that twice forbids worshiping an angel (Revelation 19:10; 22:8–9); in Matthew the disciples worship the risen Jesus (Matthew 28:17). Paul preserves an Aramaic prayer in a Greek letter, “Marana tha,” “Our Lord, come!” (1 Corinthians 16:22); scholars commonly see it as a phrase from the earliest Christian worship, addressed to Jesus. Around 110, Ignatius of Antioch called Christ “Jesus Christ, our God” (Letter to the Ephesians, greeting). An outsider confirms the practice: around 112, the Roman governor Pliny the Younger reported to the emperor Trajan that Christians met before dawn to “sing responsively a hymn to Christ as to a god” (Letters 10.96).",
      "In so many words: it is true that in the Gospels Jesus never says the sentence “I am God.” In his setting, such words could only have been heard as a claim to be the one he called Father, from whom he always distinguished himself. Instead the Gospels show him claiming what belongs to God: forgiving sins (Mark 2:5–10), lordship over the Sabbath, the right to be honored as the Father is honored, the saying “before Abraham was made, I AM” (John 8:58, Douay-Rheims), and his answer at his trial. The New American Bible's introduction to John acknowledges that John's long discourses are shaped by the evangelist's theological reflection, which is why the case does not rest on John alone. The Church holds that the evangelists, while explaining what Jesus said, handed on the honest truth about him (Dei Verbum 19).",
      "He prayed to the Father: some argue that if Jesus prayed to God, he cannot be God. Christians agree that the Son is not the Father: Jesus' prayer shows a real relationship between distinct persons, which is why the Church confesses the Trinity rather than one person under three names. And because the eternal Son truly became man, he prayed, obeyed and suffered as a man. St. Athanasius wrote that sayings such as “Let the cup pass” were human sayings, and that “it was not the Word, considered as the Word, who wept and was troubled, but it was proper to the flesh” (Discourses Against the Arians 3.29). When a man called him good teacher, Jesus replied that no one is good but God alone (Mark 10:18). The New American Bible's notes read this as Jesus directing the title to God, the source of all goodness; others read it as an invitation to consider who Jesus is. On its own the saying settles nothing either way.",
      "Follow-up questions: Jesus also said the Father is greater than he (John 14:28) and that the Son does not know the day or hour (Mark 13:32). The Church reads such passages in light of Christ’s two natures. As man, he had true human knowledge that could grow (CCC 472) and a human will that obeyed the Father (CCC 475). St. Augustine explained “the Father is greater than I” as spoken of “the form of a servant, to whom in the form of God the Son is equal” (On the Trinity 1.8.15). Of the day and the hour, the Catechism says that “what he admitted to not knowing in this area, he elsewhere declared himself not sent to reveal” (CCC 474). The New American Bible's note on John 14:28 explains the Father's being greater by the fact that the Father sends and gives. The responses to Muslim and Jehovah’s Witness readings are under “Common objections and Catholic responses” below.",
      "The Son of Man in its Jewish setting: “Son of Man” was Jesus' favorite way of speaking of himself, and in the Gospels almost no one else uses it. In Hebrew and Aramaic, “son of man” can simply mean a human being, and God addresses the prophet Ezekiel by that name (Ezekiel 2:1). Daniel's vision gives it a second sense: one like a son of man comes with the clouds of heaven, which in Scripture usually accompany God himself, and receives an everlasting kingdom from the Ancient of Days (Daniel 7:13–14). The phrase could therefore sound modest or exalted, and Jesus seems to have used it in both ways: of his ministry and suffering (Mark 10:45), and of his future coming in glory (Mark 14:62). Scholars debate which uses go back to Jesus himself and whether Daniel's figure was understood in his time as an individual or as a symbol of God's people. The claim at his trial is the clearest: he applies Daniel's vision to himself and adds that he will sit at the right hand of the Power.",
      "The earliest Christian understanding: the earliest Christian writings, Paul's letters from the 50s, already speak of Jesus in ways reserved for God. Paul reworks Israel's confession that the Lord is one (Deuteronomy 6:4) so that it includes Jesus: one God, the Father, from whom all things are, and one Lord, Jesus Christ, through whom all things are (1 Corinthians 8:6). In Philippians, which many scholars think quotes an earlier hymn, Christ Jesus is in the form of God, empties himself, and receives the name above every name, so that every knee bows to him, words Isaiah used of God alone (Philippians 2:6–11; Isaiah 45:23). Christians prayed to him in Aramaic (“Marana tha”) and worshipped him (above). Paul's letters show that Jesus was honored in an exalted way within about twenty years of his death, and scholars of every view take that evidence seriously; they debate what it meant: whether the first Christians already counted him within the identity of Israel's one God, as many argue, or saw him as a lesser exalted figure, a view other scholars defend. The later councils did not invent the belief; they defined it against interpretations that would have reduced it.",
      "Liar, lunatic or Lord: a well-known argument, made popular by C. S. Lewis, holds that a man who claimed what Jesus claimed cannot be merely a good moral teacher: he was deceiving others, deceived about himself, or telling the truth. Its strength is that it takes Jesus' claims seriously and shows that the polite middle position, a wise teacher and nothing more, does not fit them. Its limits should be admitted. It assumes that the Gospels report Jesus' claims accurately, so a skeptic can answer that the claims were added by his followers; that question is answered by the historical evidence above, not by the argument itself. And it can overlook other options, such as a sincere teacher who was mistaken without being insane. Used well, the argument is a second step: once the evidence for what Jesus claimed has been weighed, it asks what follows from those claims, and points to the Resurrection as God's answer to the question they raise.",
      "Before and after Nicaea: belief in Jesus' divinity did not begin at the Council of Nicaea. The evidence above, from Paul's letters, the Gospels, Ignatius and Pliny, is more than two centuries older. What Nicaea faced in 325 was a dispute about how to understand that faith: Arius, a priest of Alexandria, taught that the Son was the first and greatest of God's creatures. The council answered that the Son is “consubstantial” with the Father, one God with him (CCC 242). Other early controversies, about whether Christ was truly human and how his divinity and humanity are united, are described under “Why did God become man?” Nicaea did not decide which books belong in the Bible either; see “What happened at the Council of Nicaea?” On what history can and cannot show about Jesus, see “Did Jesus really exist?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "200", url: ccc("__P16") },
        { paragraphs: "242, 253", url: ccc("__P17") },
        { paragraphs: "464–469, 472–475", url: ccc("__P1J") },
        { paragraphs: "441–445", url: ccc("__P1G") },
        { paragraphs: "446–451", url: ccc("__P1H") },
        { paragraphs: "589–590", url: ccc("__P1N") },
      ],
      scripture: [
        {
          passage: "John 1:1–18",
          url: bible("john/1"),
          note: "John's prologue: in the beginning the Word was with God and was God, all things came to be through him, and the Word became flesh. The New American Bible's introduction compares it to an overture that announces the Gospel's main themes, proclaiming Jesus as the preexistent and incarnate Word who reveals the Father.",
        },
        {
          passage: "John 8:58",
          url: bible("john/8"),
          note: "Jesus says that before Abraham came to be, I AM, and his hearers pick up stones (John 8:59). The New American Bible's notes observe that the verb used for Abraham's coming to be is the one used of creation in the prologue, while the verb for “am” is the one reserved for the Word.",
        },
        { passage: "John 20:28", url: bible("john/20") },
        { passage: "Philippians 2:5–11", url: bible("philippians/2") },
        {
          passage: "Colossians 1:15–20",
          url: bible("colossians/1"),
          note: "Probably an early Christian hymn, according to the New American Bible's notes, presenting Christ as mediator of creation and of redemption and echoing Old Testament passages on Wisdom (Proverbs 8:22–31). The firstborn of creation is set in parallel with the firstborn from the dead (verse 18): first in rank, the one in whom all things were created.",
        },
        {
          passage: "Daniel 7:13–14",
          url: bible("daniel/7"),
          note: "In Daniel's vision, beasts stand for the empires that oppressed God's people; then one like a son of man comes with the clouds of heaven and receives an everlasting kingdom. The New American Bible's notes report that scholars disagree whether the figure is a symbol of God's holy people (Daniel 7:18, 27) or an individual. Jesus applies the image to himself.",
        },
        { passage: "Mark 14:60–64", url: bible("mark/14") },
        {
          passage: "John 5:17–23",
          url: bible("john/5"),
          note: "Criticized for healing on the Sabbath, Jesus answers that his Father is at work until now, and so is he. The New American Bible's notes explain that some Jewish teachers held that God's providence continues on the Sabbath; Jesus claims the same authority to work and, in what follows, the divine prerogatives of giving life and judging.",
        },
        {
          passage: "Mark 2:23–28",
          url: bible("mark/2"),
          note: "Jesus defends his disciples' picking grain on the Sabbath by recalling David's eating of the holy bread (1 Samuel 21), and says that the Son of Man is lord even of the Sabbath. The New American Bible's notes treat that last saying as Mark's comment on the theological meaning of the incident.",
        },
        {
          passage: "Mark 4:35–41",
          url: bible("mark/4"),
          note: "Jesus rebukes the wind and calms the sea by a word, as he silences demons (Mark 1:25), and the disciples ask who this is whom even wind and sea obey. Mark leaves the question for the reader; in the Old Testament it is the LORD who stills the storm (Psalm 107:29).",
        },
        {
          passage: "Psalm 107:23–32",
          url: bible("psalms/107"),
          note: "In its own setting the psalm thanks God for rescuing people from many dangers. Sailors caught in a storm cry to the LORD, who hushes the storm and brings them to the harbor they longed for. It is a hymn of thanksgiving, not a prophecy, but it shapes how readers hear the calming of the storm.",
        },
        {
          passage: "Isaiah 44:6",
          url: bible("isaiah/44"),
          note: "Spoken to Israel in exile, this oracle contrasts the LORD, Israel's King and Redeemer, with the idols of the nations: he alone is the first and the last, and there is no God besides him. Revelation gives the title “the first and the last” to the risen Jesus (Revelation 1:17).",
        },
        {
          passage: "Hebrews 1:1–8",
          url: bible("hebrews/1"),
          note: "God, who spoke through the prophets, has spoken through a Son, through whom he made the universe and who is the radiance of his glory. Verse 8 applies to the Son a psalm addressed to Israel's king, calling him God; the New American Bible's notes say the psalmist used the court style of his day and Hebrews applies it because of the Son's preexistence.",
        },
        {
          passage: "Titus 2:13",
          url: bible("titus/2"),
          note: "Christians await the appearing of the glory of the great God and of our savior Jesus Christ. The New American Bible's notes give another possible translation, in which Jesus Christ himself is called our great God and savior. The Greek allows either reading, so the verse supports the case only alongside others.",
        },
        {
          passage: "Revelation 5:11–14",
          url: bible("revelation/5"),
          note: "Countless angels and every creature give blessing, honor and glory to the one seated on the throne and to the Lamb together, and the elders fall down and worship. In a book that twice forbids worshiping an angel (Revelation 19:10; 22:8–9), the Lamb shares the worship given to God.",
        },
        {
          passage: "John 14:28",
          url: bible("john/14"),
          note: "Jesus says that the Father is greater than he. The New American Bible's notes explain this by the Father's sending and giving: the Son comes from the Father. The Church reads such sayings in light of Christ's humanity and of the Son's eternal origin from the Father (CCC 472–475).",
        },
        {
          passage: "Mark 10:17–18",
          url: bible("mark/10"),
          note: "When a man calls him good teacher, Jesus asks why, since no one is good but God alone. The New American Bible's notes read this as Jesus directing the title to God, the source of all goodness; others read it as an invitation to think about who Jesus is. On its own it settles nothing either way.",
        },
        { passage: "John 10:30–33", url: bible("john/10") },
        { passage: "John 14:9", url: bible("john/14") },
        { passage: "Mark 2:1–12", url: bible("mark/2") },
        { passage: "Psalm 89:28", url: bible("psalms/89") },
        { passage: "Matthew 28:16–17", url: bible("matthew/28") },
        { passage: "Revelation 1:17–18", url: bible("revelation/1") },
        { passage: "Romans 10:9–13", url: bible("romans/10") },
        { passage: "John 12:37–41", url: bible("john/12") },
        { passage: "1 Corinthians 16:22", url: bible("1corinthians/16") },
        {
          passage: "1 Corinthians 8:4–6",
          url: bible("1corinthians/8"),
          note: "Writing in the 50s, Paul affirms that there is no God but one, and then speaks of one God, the Father, and one Lord, Jesus Christ, through whom all things are. Many scholars see here Israel's confession that the Lord is one (Deuteronomy 6:4) restated to include Jesus.",
        },
        { passage: "Deuteronomy 6:4", url: bible("deuteronomy/6") },
        { passage: "Isaiah 45:22–23", url: bible("isaiah/45") },
        { passage: "Ezekiel 2:1", url: bible("ezekiel/2") },
        { passage: "Mark 10:45", url: bible("mark/10") },
      ],
      documents: ["dominus-iesus"],
    },
    resources: ["ca-jesus-is-god", "ca-god-of-the-jws", "ca-divinity-mark-broussard", "video-pitre-did-jesus-claim-god", "podcast-akin-trial-son-of-man", "pliny-letters-10-96", "augustine-on-the-trinity-1", "athanasius-against-arians-3", "vid-jesus-christ-true-god-and-true-man"],
    related: ["sola-scriptura", "real-presence", "who-is-jesus", "incarnation", "what-is-the-trinity", "did-jesus-exist", "council-of-nicaea", "understanding-the-four-gospels"],
    debate: {
      perspectives: [
        {
          tradition: "islam",
          position:
            "Islam teaches that God is absolutely one and has no partner or offspring. The Qur’an honors Jesus (ʿĪsā) as the Messiah, a messenger of God, born of the Virgin Mary, who worked miracles by God’s permission. But it denies that he is divine or the Son of God, and it calls on Christians not to speak of God as “three.”",
          variations:
            "Muslims read these passages within different traditions of interpretation. This summary follows the Qur’an’s own statements rather than any one school.",
          arguments: [
            {
              id: "never-said-i-am-god",
              claim: "Jesus never said, “I am God; worship me.”",
              response: "The Gospels do not put those words in Jesus' mouth. They show him claiming what belongs to God alone: he forgives sins, which onlookers say only God can do (Mark 2:5–7); he calls himself Lord of the Sabbath (Mark 2:28); he says that before Abraham came to be, I AM, and his hearers take up stones (John 8:58–59); he says that he and the Father are one, and they accuse him of making himself God (John 10:30–33). He accepts Thomas's confession of him as his Lord and his God (John 20:28), and the worship of his disciples (Matthew 14:33; 28:9, 17). At his trial he claims to be the Son of Man who will come on the clouds of heaven, and he is condemned for blasphemy (Mark 14:61–64).",
              authority: "apologetic-argument",
              reply: { objection: "Most of these sayings come from John, the latest Gospel. In Mark, the earliest, Jesus even asks a man why he calls him good, since no one is good but God alone (Mark 10:18).", response: "Several of the claims come from Mark itself: the forgiveness of sins, the Lord of the Sabbath and the trial. In Mark 10 Jesus does not deny his goodness but challenges the man to consider what he is saying, and then calls him to leave everything and follow him (Mark 10:21), putting himself where the commandments stood. Catholics read the Gospels together, and John as drawing out what the first three already show." },
              standing: "The Gospels do not record Jesus saying the words in the objection; the Catholic case rests on what he claimed and did, and on the worship his first followers gave him. Scholars debate how much of John's Gospel reports Jesus' own words. Muslims hold that the Gospels were altered and accept the Qur'an's account of Jesus, so the disagreement is finally about which sources and which revelation to trust.",
              verses: ["John 8:58", "John 10:30", "John 20:28", "Mark 14:62", "Mark 10:18"],
              ask: ["Jesus never claimed to be God","Where did Jesus say he is God","Jesus never said I am God"],
            },
            {
              id: "god-has-no-son",
              claim:
                "God is one. Saying that God has a son, or that God is three, compromises his absolute oneness.",
              response:
                "Catholics also confess that there is only one God. The Trinity is not three gods, but one God in three persons, each of whom is God whole and entire. The Church professes that the Son is eternally begotten of the Father, not made: “Son” names an eternal relationship within the one God, not a physical birth or a partner beside God. The Qur’an asks, “How could He have a son when He does not have a companion?” (Qur’an 6:101, Sahih International); Christians also reject the idea of a son born of a divine consort.",
              authority: "doctrine",
              reply: { objection: "Even an eternal Son is a second being beside God, which is what the Qur'an forbids (Qur'an 4:171; 112).", response: "Christians agree that there is no second being beside God. The Son is not another god but the same one God, distinct from the Father only by relation; Christian faith confesses one divine nature, not two or three (CCC 253–255). Whether the Qur'an's criticisms address this doctrine or a misunderstanding of it is itself discussed by Muslim and Christian scholars." },
              standing: "The disagreement is not about whether God is one, which both affirm, but about whether the one God has revealed himself as Father, Son and Spirit, and whether Jesus is that Son made man. Christians base this on the New Testament and the life of Jesus; Muslims on the Qur'an's teaching that Jesus is a messenger and servant of God.",
              ask: ["God has no son","Trinity is three gods"],
            },
            {
              id: "original-message",
              claim:
                "Jesus’ original message was that of a prophet. Belief in his divinity was a later development, made official centuries later at the Council of Nicaea.",
              response:
                "Belief in Jesus’ divinity appears in the earliest Christian writings. Paul's letters, written within a few decades of Jesus' death, describe Christ as existing in the very form of God before he emptied himself (Philippians 2:6). Around the year 110, St. Ignatius of Antioch called Jesus “our God.” The Council of Nicaea in 325 defended this existing faith against a new teaching; it did not invent it.",
              authority: "apologetic-argument",
              reply: { objection: "Paul is not Jesus. Paul's letters show what Paul believed, not what Jesus taught; the Christ of Paul is Paul's own creation.", response: "Paul's letters include material he received from others: the creed of 1 Corinthians 15:3–5, and, many scholars think, the hymn of Philippians 2:6–11. He also preserves an Aramaic cry, Marana tha, usually read as a prayer asking the risen Jesus, the Lord, to come (1 Corinthians 16:22): words that must come from the Aramaic-speaking first Christians. The Gospels, including Mark, the earliest, have Jesus forgive sins, which onlookers say only God can do (Mark 2:5–7), and claim before the high priest to be the Son of Man who will come on the clouds (Mark 14:61–64)." },
              standing: "Many historians hold that devotion to Jesus as divine appears very early, within the first Christian generation, though they debate how it arose and whether Jesus himself claimed divinity. Muslims accept the Qur'an, written down some six centuries later, as God's word, and its account of Jesus as true. At its root the disagreement is about which revelation to trust, not only about the historical evidence.",
              ask: ["Jesus was only a prophet","Paul invented Christianity"],
            },
          ],
          sources: ["quran-4-171", "quran-5-116", "quran-112"],
        },
        {
          tradition: "jehovahs-witnesses",
          position:
            "Jehovah’s Witnesses teach that Jehovah alone is Almighty God. Jesus is God’s Son, created by Jehovah before everything else, who then worked with his Father in creating all other things. They identify him with the archangel Michael before and after his life on earth. They honor him as Savior and King, but hold that he is not equal to the Father, and regard the Trinity as unbiblical.",
          variations:
            "This summary follows the movement’s official publications on jw.org. Individual Witnesses may explain their beliefs in their own ways.",
          arguments: [
            {
              id: "john-1-1",
              claim:
                "John 1:1 should read “the Word was a god,” as in the New World Translation, because the Greek has no definite article before the final word for God.",
              response:
                "The missing article does not show that the Word is a lesser god. In Greek a noun placed before the verb without the article often describes what something is, so the clause can be rendered “what God was, the Word was”: fully divine, while the Word is distinct from the Father, with whom he was in the beginning. The next verses say that all things came to be through the Word and nothing came to be without him (John 1:3), which leaves no room for the Word to be a creature. The same Gospel ends with Thomas confessing the risen Jesus as his Lord and his God (John 20:28).",
              authority: "apologetic-argument",
              reply: { objection: "Scripture can call beings other than God “gods”: Jesus himself quotes Psalm 82, “you are gods” (John 10:34–35). So “a god” in John 1:1 need not mean the one God.", response: "In John 10 Jesus argues from the lesser to the greater: if Scripture can call human judges gods, he is not blaspheming in calling himself the Son of God. John 1 is speaking of something else, the one through whom all things were made, without whom nothing came to be (John 1:3), which places the Word on the side of the Creator. Isaiah has God say that no god was formed before him or after him (Isaiah 43:10), which leaves no room for a second, created god who creates everything else." },
              standing: "Greek grammar alone does not decide the verse: a noun without the article can describe a quality (“the Word was divine in nature”) or be indefinite (“a god”). Most grammarians and translators, Protestant and Catholic, read it as describing what the Word is: fully God, while distinct from the Father. The decisive evidence is the context of John's Gospel as a whole, from 1:3 to Thomas's confession in 20:28. Jehovah's Witnesses read that same context differently, so the disagreement is about the whole Gospel, not one word.",
              verses: ["John 1:1"],
              ask: ["The Word was a god","New World Translation John 1:1"],
            },
            {
              id: "firstborn-colossians",
              claim:
                "Colossians 1:15 calls Jesus the firstborn of all creation, so he must be the first created being.",
              response:
                "In the Bible, “firstborn” can mean first in rank and heir, not only first in time. God says he will make King David his firstborn, the highest of the kings of the earth (Psalm 89:28). The very next verse in Colossians says that all things in heaven and on earth were created in Christ (Colossians 1:16), which Catholics read as placing him outside creation, not within it.",
              authority: "apologetic-argument",
              standing: "See the same point under the Trinity: the word firstborn can denote rank, and the passage goes on to say that all things were created in and through the Son, which Catholics take to place him on the Creator's side of the line between God and creation.",
              verses: ["Colossians 1:15"],
            },
            {
              id: "father-is-greater",
              claim:
                "Jesus said that the Father is greater than he is (John 14:28). He cannot be equal to God.",
              response:
                "Catholics believe the eternal Son truly became man. As man, he prayed to the Father, obeyed him, and could say the Father was greater. This does not cancel the many passages where Jesus speaks and acts as only God can, such as forgiving sins (Mark 2:5–7) and declaring that before Abraham was, he is, using God's own name, I AM (John 8:58).",
              authority: "apologetic-argument",
              standing: "Christians and their critics both have texts to explain: on one side the Son's obedience to the Father, on the other his divine acts and titles. The Church's teaching that the Son is equal to the Father in divinity yet truly became man holds both sets of texts together. Those who deny the Trinity hold that the texts of subordination are decisive. Neither side can settle the question with one verse.",
              verses: ["John 14:28"],
            },
          ],
          sources: ["jw-who-is-jesus", "jw-john-1-1", "jw-michael"],
        },
      ],
      catholicPosition: {
        summary:
          "Jesus Christ is one divine person, the eternal Son of God, who became truly man without ceasing to be truly God. He is not part God and part man, but fully both. The Church solemnly defined this faith at the Councils of Nicaea (325) and Chalcedon (451).",
        authority: "dogma",
      },
      fathers: [
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Ephesians (c. 110)",
          note: "Writing on his way to martyrdom, calls Jesus Christ “our God” and describes him as God existing in flesh.",
          url: "https://www.newadvent.org/fathers/0104.htm",
        },
      ],
    },
  },
  {
    slug: "problem-of-evil",
    title: "The Problem of Evil",
    question: "Why does God allow suffering?",
    alsoKnownAs: ["Problem of evil", "Theodicy"],
    support: "crisis",
    category: "objections",
    keywords: [
      "suffering",
      "evil",
      "pain",
      "why bad things happen",
      "bad things happen to good people",
      "God allows evil",
      "natural disasters",
      "free will",
      "atheist",
      "agnostic",
      "Job",
      "God is silent",
      "suffering", "why does God allow suffering", "why does God allow evil", "innocent suffering", "is God punishing me", "why is God punishing me", "why me", "going through a hard time", "I feel hopeless", "I want to die", "suicidal", "thoughts of suicide", "self-harm",
    ],
    summary:
      "If God is all-good and all-powerful, why is there so much suffering? Many atheists see this as strong evidence against God, and many agnostics find it a serious reason for doubt. The Church does not offer a quick answer. It teaches that God is never the cause of moral evil, that he permits evil out of respect for human freedom and can bring good even from it, and that the deepest answer is Christ’s own suffering, death, and resurrection.",
    explanation: [
      "Two kinds of question: the problem of evil can be raised as a philosophical argument, or cried out in the middle of suffering. Most of this page addresses the first; if you are suffering now, the last paragraph is for you. The Church does not pretend the question is easy: “no quick answer will suffice. Only Christian faith as a whole constitutes the answer to this question” (CCC 309).",
      "The argument in two forms: the logical form claims that an all-good, all-powerful God and the existence of evil are contradictory. The evidential form grants that God might have reasons to permit some evil, but argues that the amount and kind of suffering we see, especially of children and of animals, make God's existence unlikely. Christian thinkers answer the logical form by noting that there would be a contradiction only if God could have no good reason for permitting evil. The evidential form is weightier and remains seriously debated; the responses below do not claim to settle every case.",
      "The strongest case: the philosopher J. L. Mackie argued in 1955 that three claims, that God is all-powerful, that God is wholly good, and that evil exists, cannot all be true, because a good being removes evil as far as it can and an all-powerful being can remove all of it. William Rowe argued in 1979 from a single case: a fawn trapped in a forest fire, horribly burned, lying in agony for days before it dies, unseen by anyone. It seems, he argued, that an all-powerful, all-knowing being could have prevented such suffering without losing any greater good, so it is likely that no such being exists. Rowe did not claim to prove that the fawn's suffering is pointless, only that it appears to be. These are serious arguments, made by serious thinkers, and doubting God because of suffering is not a moral failing. (This paragraph and the next summarize philosophical arguments, not Church teaching.)",
      "Defense and theodicy: philosophers distinguish a defense, which only shows that God and evil are not contradictory by offering a possible reason, from a theodicy, which claims to state God's actual reasons. Alvin Plantinga's free-will defense argued that even an all-powerful God cannot guarantee that free creatures will always freely choose the good; Mackie himself later granted that it shows God and evil can coexist without contradiction. Many philosophers, believers and nonbelievers, now regard the logical form as answered, while the evidential form remains debated. Some believers reply that we are in no position to judge that an evil serves no purpose God can see (often called skeptical theism); others, like John Hick, have proposed theodicies of growth, drawing on Irenaeus, but Hick's version set aside the traditional account of the Fall. None of these is Church doctrine, and none has persuaded everyone.",
      "Moral evil and freedom: much suffering comes from human choices. God made angels and human beings free, able to love and therefore able to refuse. “God is in no way, directly or indirectly, the cause of moral evil. He permits it, however, because he respects the freedom of his creatures and, mysteriously, knows how to derive good from it” (CCC 311). Permitting is not causing: God does not will the sin, but he does not override the freedom that makes love possible. Fr. Mike Schmitz adds that God's knowing in advance what someone will do does not make God the cause of it, since knowing is not causing, and that in making us free and in his image, God made us capable of great good and great evil alike: “The very thing that makes a Mother Teresa possible is what makes a Joseph Stalin possible” [cite:schmitz-why-god-allows-evil].",
      "What evil is: St. Augustine, who once followed the Manichaeans' belief in two rival powers of good and evil, came to see that evil is not a thing God made but the lack of a good that ought to be there: “evil has no positive nature; but the loss of good has received the name evil” (City of God 11.9). Disease and wounds, he wrote, are “nothing but the absence of health” (Enchiridion 11). St. Thomas Aquinas made the point precise: not every absence of good is evil, since a person is not evil for lacking a lion's strength, but the lack of a good that belongs to a thing is; blindness is an evil in an animal, not in a stone (Summa Theologiae I, q. 48, aa. 3, 5). This does not make evil unreal or suffering small. Blindness is real, and so is pain. It says what kind of reality evil has: it is a wound in something good, not a rival power equal to God.",
      "A good creation: Scripture opens with God seeing that what he made was good, and at the end of the sixth day “very good” (Genesis 1:31), with human beings made in his image (Genesis 1:27), each “not just something, but someone” (CCC 357). The Church teaches that God “is infinitely good and all his works are good” (CCC 385). Even the devil was “created naturally good by God” and became evil by his own doing; he is a creature, not a second god, and his power is “not infinite” (CCC 391, 395). God creates a good world and permits evil within it; he does not create evil. Genesis 3 tells how trust in God was broken, and the Church teaches that death and much of the disorder we suffer entered the world through that first sin (CCC 400, 1008).",
      "Natural suffering: disease, disaster, and death are harder to explain. The Catechism teaches that God freely willed a world “in a state of journeying” toward its perfection, which includes “both constructive and destructive forces of nature” (CCC 310), and it links suffering and death to the disorder that entered with the first sin (CCC 400, 1521). It does not claim that each illness or disaster has a reason we can name, and Jesus rejected the idea that suffering always points to the sufferer's own sin (John 9:1–3; Luke 13:1–5).",
      "What free will does not explain: the free-will answer speaks to the evil people do. It does not by itself explain cancer, earthquakes or the suffering of animals, and it does not explain why a particular person suffers what they do. Not all suffering comes from anyone's choices, and nothing here suggests that people bring illness or disaster on themselves. The Catechism links physical evil to a creation still “in a state of journeying” toward its perfection (CCC 310); philosophers continue to argue about how far that answers the evidential problem.",
      "Providence: St. Augustine wrote that God, “being Himself supremely good, would never permit the existence of anything evil among His works, if He were not so omnipotent and good that He can bring good even out of evil” (Enchiridion 11), and St. Thomas Aquinas cited these words in answering this very objection to God's existence (Summa Theologiae I, q. 2, a. 3). Scripture shows the pattern in Joseph's words to the brothers who sold him: they intended evil, but God intended it for good (Genesis 50:20). Yet “the ways of his providence are often unknown to us” (CCC 314): Christians do not claim to see the reason for each evil.",
      "Providence works through creatures: God does not abandon what he has made; at every moment he “upholds and sustains them in being, enables them to act and brings them to their final end” (CCC 301). He gives creatures “the dignity of acting on their own” and works in and through them as the first cause (CCC 306, 308). So providence does not mean that God arranges each tragedy to teach someone a lesson, and permitting evil is not approving it. Providence never excuses wrongdoing or makes it right to stand by: Christians are to resist evil, protect the vulnerable and relieve suffering wherever they can.",
      "All things for good: in Romans 8:28 Paul writes that all things work together for good for those who love God in a chapter about a creation that groans, believers who groan, and a Spirit who prays with sighs too deep for words (Romans 8:18–27). What follows lists distress, persecution, famine and the sword, and ends with the promise that nothing can separate us from God's love in Christ (8:35–39). It is a promise of God's faithfulness, not a claim that every hardship has a benefit we will see in this life. The Church says we will fully know the ways of providence “only in eternal life” (CCC 324).",
      "The Book of Job: Job's friends insist that his suffering must be punishment for sin; God rejects their answer (Job 42:7). God answers Job not with an explanation but with a vision of creation's vastness, asking where Job was when God laid the foundations of the earth (Job 38:4). Pope John Paul II wrote that Job shows that the meaning of suffering cannot be explained entirely by the moral order, as if it were only a matter of justice and punishment (Salvifici Doloris 11). Bishop Robert Barron argues that the biblical authors never treated suffering as proof against a loving God: Noah, Abraham, Moses, David, Jeremiah, and Israel itself are all loved by God and all suffer, and God hands over his own Son to the Cross. Scripture offers partial explanations, sometimes discipline for sin (though Job shows that this is not the whole story), sometimes purification, sometimes goods that can be reached only in this way, but it also admits that we usually cannot see how a particular suffering fits God's purposes, and its people bring their laments and complaints to God himself. He adds that none of this is meant to make light of real suffering [cite:barron-should-suffering-shake-our-faith].",
      "Job's friends: the book tells its readers what Job never learns: that he is blameless and that his trials arise from a challenge in the heavenly court (Job 1–2). His friends do not know this either. Eliphaz asks, “who ever perished being innocent?” (Job 4:7, Douay-Rheims); Bildad suggests that Job's children died for their sins (8:4); Zophar says God exacts less than Job's guilt deserves (11:6). In the end God tells them, “you have not spoken the thing that is right before me, as my servant Job hath” (Job 42:7, Douay-Rheims). John Paul II wrote that Job “challenges the truth of the principle that identifies suffering with punishment for sin” (Salvifici Doloris 11). Explanations that blame the sufferer are the ones the Bible itself rejects.",
      "The prayer of lament: Israel's prayer book gives sufferers words to speak to God, not about him. Psalm 13 asks how long God will hide his face; Psalm 22 begins with the cry Jesus prayed on the cross; Psalm 42 longs for God as a thirsty deer longs for running water; Psalm 88 ends without any resolution: “Friend and neighbour thou hast put far from me: and my acquaintance, because of misery” (Psalm 88:18; Psalm 87:19 in the Douay-Rheims). Lamentations mourns the fall of Jerusalem and still says that God's “commiserations have not failed. … They are new every morning” (Lamentations 3:22–23, Douay-Rheims). Ecclesiastes admits that the same fate comes to the just and the wicked, and that there is “time and chance in all” (Ecclesiastes 9:11, Douay-Rheims). Scripture keeps these voices; it does not tidy them away.",
      "Israel's suffering and hope: the prophets read the exile as judgment on covenant unfaithfulness, yet they also promised restoration: Ezekiel saw a valley of dry bones and heard that God would open the graves of his people and bring them home (Ezekiel 37:11–14). Isaiah's poem of the servant who suffers for others (Isaiah 52:13–53:12) is read by many Jewish interpreters, such as Rashi, as speaking of Israel itself, and by the New Testament of Jesus (see “Why did Jesus die?”). Daniel 12:2 and the mother and her seven sons in 2 Maccabees 7 voice the hope of resurrection for those who die faithful. The Church does not read Jewish suffering, then or since, as punishment for not accepting Jesus, and “decries hatred, persecutions, displays of anti-Semitism, directed against Jews at any time and by anyone” (Nostra Aetate 4).",
      "God's answer in Christ: Christianity does not offer a God who watches suffering from a distance. In Jesus, God enters it: he wept, was betrayed, tortured, and crucified, and from the cross he prayed the opening of Psalm 22, asking why God had forsaken him (Mark 15:34). The Catechism explains that Jesus, always united to the Father in love and never rejected as if he himself had sinned, took on our state of estrangement through sin, so that he could pray these words in our name (CCC 603). Meditating on this cry, Archbishop Fulton Sheen wrote that here God asked a “why” of God, and that no one can now say God does not know what an abandoned heart suffers, because Christ himself was abandoned [cite:sheen-seven-last-words]. From the greatest moral evil ever committed, the rejection and murder of God's Son, caused by the sins of all, God brought the greatest good, our redemption; yet evil never becomes good (CCC 312). His resurrection is the promise that evil will not have the last word: God will wipe away every tear (Revelation 21:4). Suffering joined to Christ can share in his saving work (Colossians 1:24; CCC 1521).",
      "Jesus and those who suffer: Jesus touched lepers, healed the sick and raised the dead, though the Catechism notes that “he did not heal all the sick”; his healings were signs of a deeper healing still to come (CCC 1505). He called those who mourn blessed (Matthew 5:4) and said that whatever is done for the hungry, the sick and the imprisoned is done to him (Matthew 25:31–46). When people asked whether those killed by Pilate or by the falling tower of Siloam were worse sinners, he said no (Luke 13:1–5). At the tomb of Lazarus he wept, before he raised him (John 11:35). In Gethsemane he asked that the cup pass from him, and gave himself to the Father's will (Mark 14:32–36); Hebrews says he prayed “with a strong cry and tears” and “was heard for his reverence” (Hebrews 5:7, Douay-Rheims), and that we have a high priest who can sympathize with our weaknesses (Hebrews 4:15). Faith in him does not remove suffering in this life. It means no one suffers where God has not been.",
      "Suffering joined to Christ, rightly understood: Christ's cross is “the unique sacrifice” that saves; nothing is missing from it (CCC 618). Yet he invites his disciples to share in it, and Paul rejoices that he can “fill up those things that are wanting of the sufferings of Christ, in my flesh, for his body, which is the church” (Colossians 1:24, Douay-Rheims). John Paul II explained that redemption “was completely achieved by Christ's suffering,” and yet remains open to the love of those who unite their sufferings to his (Salvifici Doloris 24). Suffering is not good in itself, and the Church does not ask anyone to seek it, to refuse treatment, to stay in danger or to put up with abuse. How a person brings their own suffering to Christ is a matter for prayer and wise guidance, not for a general rule.",
      "Answering suffering with love: the Church's answer to suffering is also action. John Paul II closed his letter on suffering with the Good Samaritan, writing that Christ “has taught man to do good by his suffering and to do good to those who suffer” (Salvifici Doloris 30). The works of mercy, feeding the hungry, visiting the sick and the imprisoned, consoling and comforting (CCC 2447), care for the sick, solidarity with the poor (CCC 2448), the protection of the vulnerable and the work for justice all belong to the Christian response. Prayer goes together with the care of doctors, counselors and others; it never replaces it.",
      "Hope and the limits of knowledge: Paul judges that the sufferings of this present time are not worth comparing with the glory that will be revealed in us (Romans 8:18). The Church teaches that God would not permit an evil without bringing a good from it, “by ways that we shall fully know only in eternal life” (CCC 324). Skeptics reply that appealing to mystery evades the question. Christians answer that finite minds should expect not to see all the purposes of an infinite God (God says through Isaiah that his ways and thoughts are far above ours, Isaiah 55:8–9), and that the Cross shows God's love even where his reasons are hidden.",
      "The hope of resurrection: Christ has been raised, “the firstfruits” of those who have died (1 Corinthians 15:20), and Paul tells Christians that they grieve, but not as those who have no hope (1 Thessalonians 4:13). Creation itself will be set free from its bondage (Romans 8:19–21), and God will dwell with his people and wipe away every tear; death will be no more (Revelation 21:3–4). The Church teaches that the universe itself will be renewed (CCC 1042, 1047). Hope does not mean that grief shows weak faith: Jesus wept at his friend's grave. Nor does the Church claim to know the eternal destiny of any particular person.",
      "Divine hiddenness: a related argument, developed by the philosopher J. L. Schellenberg, starts not from pain but from silence. In its later form it runs: if God exists, he loves every person perfectly; perfect love is always open to a conscious, two-way relationship; no one can begin such a relationship without believing that the other exists; so if God existed, no one capable of that relationship who is not resisting God would fail to believe in him; yet there seem to be such people; so God does not exist [cite:sep-divine-hiddenness]. Replies take several forms. Some argue that God may have reasons, consistent with love, for not making himself overwhelming: that faith be a free response rather than something compelled (CCC 160), that people grow by seeking, or that knowledge of God without love could harden rather than heal. Others question whether a relationship with God must begin with explicit belief: the Church teaches that those who, through no fault of their own, do not know Christ or his Church but seek God with a sincere heart can be saved (Lumen Gentium 16; CCC 847), so God can be at work in a person who does not yet recognize him. Scripture itself knows the experience: Isaiah calls the Lord a God who hides himself (Isaiah 45:15). Each reply has limits, and they should be stated. Belief that God exists does not force anyone to love him (Scripture notes that even demons believe, James 2:19), so the free-response reply must still explain why clearer evidence would harm freedom. The implicit-relationship reply shows that God does not abandon sincere seekers, but not why explicit knowledge of him is withheld. And Catholics cannot simply deny that nonresistant nonbelief exists: the Church teaches that ignorance of Christ and his Church can be without fault (Lumen Gentium 16), and it does not judge the hearts of those who do not believe. Philosophers continue to debate whether the argument succeeds. It is one of the strongest modern arguments for atheism, the Catholic replies reduce its force without removing it, and honest doubt is not a moral failing.",
      "Witnesses across the centuries: St. Irenaeus (second century) thought that God made human beings to grow, as children grow, toward the perfection they could not receive all at once (Against Heresies 4.38). St. Athanasius wrote that through Christ's cross death has been defeated and is no longer to be feared as before (On the Incarnation 27). Augustine gave the West its account of evil as privation and of God bringing good from evil. Pope St. Gregory the Great's lectures on Job, the Moralia, shaped how the medieval Church read suffering. Aquinas taught that providence permits some defects lest much good be lost (Summa Theologiae I, q. 22, a. 2). John Paul II's Salvifici Doloris (1984) drew this together around Christ. These are theological explanations, not definitions; the doctrine itself is that God is good, is not the cause of moral evil, and brings good from evil (CCC 311–312, 324).",
      "Other voices: Jewish thought has wrestled with suffering from Job to the present. Maimonides, for example, distinguished evils that come from our bodily nature, evils people inflict on one another, and evils people bring on themselves, and argued that most evils fall in the last two kinds (Guide for the Perplexed 3.12). Orthodox Christians stress that creation is good and that there is no teaching that matter is evil (Orthodox Church in America). Reformed Christians hold a strong view of providence that extends even to sin, while insisting that its sinfulness comes “only from the creature, and not from God” (Westminster Confession 5.4). Many atheists and agnostics find the argument from evil decisive or unanswered; the Church treats their question as a real one.",
      "If you are suffering now: arguments are not what most people need in grief or pain. Scripture gives words for lament and protest (Psalms 13 and 22). Suffering is not, in itself, a sign of personal sin; Jesus said so of the man born blind (John 9:1–3). Pray as you can, stay close to people who care for you, receive the sacraments, and talk with a priest, and with a doctor or counselor when pain weighs heavily; see also the Anointing of the Sick and Death, Funerals, and Grief. Pope John Paul II admitted that suffering always remains a mystery, and that our explanations of it are never fully adequate (Salvifici Doloris 13). If your pain brings thoughts of suicide or self-harm, please reach out now: in the United States, call or text 988 (the 988 Suicide & Crisis Lifeline); elsewhere, contact your local crisis line or emergency number. You are not alone, and asking for help is not a failure of faith.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "309–314, 324", url: ccc("__P19") },
        { paragraphs: "357", url: ccc("__P1B") },
        { paragraphs: "385, 400, 412", url: ccc("__P1C") },
        { paragraphs: "618", url: ccc("__P1O") },
        { paragraphs: "1008", url: ccc("__P2I") },
        { paragraphs: "1042, 1047", url: ccc("__P2Q") },
        { paragraphs: "1505", url: ccc("__P4K") },
        { paragraphs: "1521", url: ccc("__P4N") },
        { paragraphs: "2447–2448", url: ccc("__P8F") },
      ],
      scripture: [
        { passage: "Genesis 50:20", url: bible("genesis/50") },
        { passage: "Job 38–42", url: bible("job/38") },
        { passage: "Romans 8:18–39", url: bible("romans/8") },
        { passage: "Genesis 50:15–21", url: bible("genesis/50") },
        { passage: "Job 38:1–7", url: bible("job/38") },
        { passage: "John 9:1–3", url: bible("john/9") },
        { passage: "Romans 8:18–28", url: bible("romans/8") },
        { passage: "Revelation 21:1–5", url: bible("revelation/21") },
        { passage: "Job 1–2; 4:7; 42:7", url: bible("job/1") },
        { passage: "Psalm 88", url: bible("psalms/88") },
        { passage: "Lamentations 3:19–33", url: bible("lamentations/3") },
        { passage: "Ecclesiastes 9:11–12", url: bible("ecclesiastes/9") },
        { passage: "Isaiah 52:13–53:12", url: bible("isaiah/52") },
        { passage: "Ezekiel 37:1–14", url: bible("ezekiel/37") },
        { passage: "Daniel 12:1–3", url: bible("daniel/12") },
        { passage: "2 Maccabees 7", url: bible("2maccabees/7") },
        { passage: "Luke 13:1–5", url: bible("luke/13") },
        { passage: "John 11:1–44", url: bible("john/11") },
        { passage: "Hebrews 4:14–16; 5:7–9", url: bible("hebrews/4") },
        { passage: "Colossians 1:24", url: bible("colossians/1") },
        { passage: "1 Corinthians 15:20–28", url: bible("1corinthians/15") },
        { passage: "1 Thessalonians 4:13–18", url: bible("1thessalonians/4") },
      ],
      documents: ["salvifici-doloris", "nostra-aetate"],
    },
    resources: ["ca-problem-of-evil", "augustine-enchiridion", "aquinas-summa-i-q2", "ca-horn-horrible-suffering", "barron-should-suffering-shake-our-faith", "sheen-seven-last-words", "schmitz-why-god-allows-evil", "st-augustine-city-of-god-11", "aquinas-summa-i-q48", "st-summa-i-q22", "irenaeus-against-heresies-4-38", "athanasius-on-the-incarnation", "ce-gregory-the-great", "ce-evil", "st-iep-evil-logical", "iep-evil-evidential", "sefaria-rashi-isaiah-53", "maimonides-guide-3-12", "westminster-confession", "oca-creation", "sep-divine-hiddenness"],
    related: ["divinity-of-jesus", "satan-and-demons", "coping-with-grief", "unanswered-prayer", "creation", "divine-providence", "original-sin", "why-did-jesus-die", "resurrection", "heaven", "anointing-of-the-sick", "what-is-catholic-social-teaching", "does-god-exist"],
    debate: {
      perspectives: [
        {
          tradition: "atheism",
          position:
            "The argument from evil holds that the evil and suffering in the world give good reason not to believe in God. One version, the logical problem, claims that an all-powerful, all-knowing, perfectly good God could not coexist with evil at all. Another, the evidential problem, argues more modestly that the amount and kind of suffering in the world, such as the suffering of children and animals, makes the existence of such a God unlikely.",
          variations:
            "Atheists weigh this argument differently, and not every atheist bases their view on it.",
          arguments: [
            {
              id: "logical-problem",
              claim:
                "A perfectly good God would prevent all evil, and an all-powerful God could. Evil exists, so such a God does not exist.",
              response:
                "There is no contradiction if God has a good reason to permit evil. One such reason is the gift of real freedom, which makes love possible but also makes it possible to do wrong. The Church teaches that God permits moral evil because he respects the freedom of his creatures, and that he can bring good even out of evil. The Christian philosopher Alvin Plantinga’s “free will defense” is a well-known version of this reply.",
              authority: "apologetic-argument",
              standing: "Many philosophers, including many atheists, accept that the logical problem of evil, the claim that God and evil are strictly incompatible, is answered by the free will defense. The harder question is the evidential one: whether the amount and kind of evil make God unlikely. That debate continues; see the objections that follow.",
              ask: ["Epicurus problem of evil"],
            },
            {
              id: "pointless-suffering",
              claim:
                "Even if some suffering serves a purpose, much seems pointless: a natural disaster that kills thousands, or an animal dying slowly where no one ever sees it.",
              response:
                "Catholics argue that our inability to see a reason does not show there is none; a finite mind should expect not to grasp all the purposes of an infinite God. The Church also teaches that God created a world “in a state of journeying” toward its final perfection, in which physical evil exists alongside physical good until creation is complete.",
              authority: "apologetic-argument",
              reply: { objection: "Appealing to reasons we cannot see could excuse anything. If no amount of suffering could ever count as evidence against God, the belief cannot be tested.", response: "Catholics grant that this response, sometimes called skeptical theism, must not become a way of dismissing suffering, and that it does not show what God's reasons are. They hold that belief in God does not rest on explaining every evil, but on other grounds: the arguments of reason, the life, death and resurrection of Jesus, and the witness of the Church. Given those grounds, the existence of evil whose purpose we cannot see is a real difficulty, not a refutation." },
              standing: "The evidential problem of evil is one of the strongest arguments against belief in God, and philosophers continue to debate it. Christian replies limit its force; none removes it entirely. The Christian answer is finally the Cross and resurrection: God's response to suffering is to enter it and overcome it, not to explain it away (CCC 309).",
              ask: ["Natural disasters prove there is no God"],
            },
            {
              id: "natural-evil",
              claim:
                "Free will may explain the evil people do, but not earthquakes, disease or the suffering of animals over millions of years.",
              response:
                "This is a fair point, and Catholics should grant it: the free-will defense answers moral evil, not natural evil. The Church places natural evil within a creation still journeying toward its perfection, where constructive and destructive forces exist together, and links death and disorder to the first sin; some philosophers add that a stable world of natural laws is needed for free action to matter at all. None of these claims to explain why a particular person or creature suffers, and Christians rest their hope on the Cross and resurrection rather than on a finished explanation.",
              authority: "apologetic-argument",
              reply: { objection: "Then the suffering of animals over millions of years, before any human sin, is left unexplained. “A creation journeying toward perfection” only gives the problem a name.", response: "Catholics grant that no explanation removes its weight. Some Catholic thinkers argue that a world of living things that grow, compete and die is the price of a world that develops by its own causes, with an integrity of its own, rather than one God constantly overrides; others argue that we are in no position to judge whether a better world of that kind was possible. The Church's own claim is more modest: that God permits evil only because he can bring good from it, in ways we may come to see fully only at the end (CCC 310–312, 324). It is a reason for trust, not a full explanation." },
              standing: "Natural evil is widely regarded as the harder form of the problem, and Catholic philosophers differ on how best to answer it. Theists argue that suffering cannot be shown to make God improbable without knowing what goods it might serve; critics reply that its amount and distribution still count heavily against a good God. Neither side regards the question as closed.",
              ask: ["Animal suffering"],
            },
          ],
          sources: ["sep-problem-of-evil"],
        },
        {
          tradition: "agnosticism",
          position:
            "Many agnostics do not claim that suffering disproves God. Instead they find that it makes belief in a loving God hard to accept, or that it leaves the question of God’s existence unresolved.",
          variations:
            "For some people this is mainly an intellectual question; for others it comes from personal experience of grief or loss.",
          arguments: [
            {
              id: "divine-hiddenness",
              claim:
                "If God exists and cares, why is he so silent and hidden when people suffer?",
              response:
                "The Church does not deny how dark suffering can be, and the Bible itself gives voice to this cry, in Job and the Psalms. Christians believe God answered not with an explanation but by entering suffering himself: in Jesus, God suffered and died, and rose to defeat evil. Faith does not remove every question, but it gives the hope that suffering will not have the last word.",
              authority: "pastoral-reflection",
              reply: { objection: "A loving parent does not stay hidden from a child who sincerely seeks. That some honest seekers never come to believe is evidence that there is no such God.", response: "Catholics take this argument seriously. They reply that God makes himself known in many ways that are not compelling proofs, through creation, conscience, the person of Jesus and the lives of his followers, because faith is meant to be a free response, not something forced (CCC 160). The Church also teaches that those who seek God with a sincere heart, without knowing him explicitly, can be saved (Lumen Gentium 16; CCC 847), so an honest seeker is not abandoned by God even when belief does not come." },
              standing: "The argument from divine hiddenness, developed by the philosopher J. L. Schellenberg, is one of the most discussed modern arguments for atheism, and theist philosophers have offered many replies. Whether sincere nonbelief exists in the way the argument requires, and whether God might have reasons for not making his existence obvious, remain disputed. Catholic replies limit the argument's force without removing it; the Church does not claim that every unbeliever resists God.",
              ask: ["Divine hiddenness", "Why is God hidden", "Why doesn't God show himself", "Nonresistant nonbelief", "If God exists why doesn't he make it obvious"],
            },
          ],
          sources: ["sep-atheism-agnosticism"],
        },
      ],
      catholicPosition: {
        summary:
          "God is in no way, directly or indirectly, the cause of moral evil. He permits it because he respects the freedom of his creatures, and he mysteriously knows how to bring good from it. No quick answer will suffice: the Christian faith as a whole, culminating in Christ’s death and resurrection, is the answer to the question of evil.",
        authority: "doctrine",
      },
      fathers: [
        {
          name: "St. Augustine of Hippo",
          work: "Enchiridion (Handbook on Faith, Hope and Love), Chapter 11 (c. 420)",
          note: "Argues that God, being supremely good, would not allow any evil in his works unless he were so powerful and good that he can bring good even out of evil.",
          url: "https://www.newadvent.org/fathers/1302.htm",
        },
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book IV, Chapter 38 (c. 180)",
          note: "Teaches that God could have made man perfect from the first, but man, like an infant, could not yet receive it, and had to grow toward it.",
          url: "https://www.newadvent.org/fathers/0103438.htm",
        },
        {
          name: "St. Athanasius of Alexandria",
          work: "On the Incarnation, Chapter 27 (c. 318–335)",
          note: "Argues that since the Saviour rose, death has been defeated by the Cross and is no longer to be feared as it was before.",
          url: "https://www.newadvent.org/fathers/2802.htm",
        },
      ],
    },
  },
  {
    slug: "did-jesus-found-a-church",
    core: 3,
    title: "Did Jesus Found a Church?",
    question: "Did Jesus found a Church?",
    alsoKnownAs: ["Founding of the Church", "Ecclesiology", "Visible Church"],
    category: "church",
    keywords: ["did Jesus start a church", "founded a church", "one true church", "visible church", "invisible church", "Matthew 16:18", "upon this rock I will build my church", "Twelve apostles", "church or just believers", "do I need a church", "why did Jesus establish a Church", "why do I need a church", "why a Church", "Church authority", "authority of the Church", "binding and loosing", "keys of the kingdom", "Matthew 18:18", "Matthew 28:20", "John 20:21", "Luke 10:16", "Acts 15", "Council of Jerusalem", "Ephesians 4:11", "pillar and foundation of the truth", "ministerial and declarative", "did authority end with the apostles", "organized religion"],
    summary:
      "Catholics believe Jesus did found a Church: he gathered disciples, chose the Twelve with Peter at their head, gave them authority and sacraments, and promised, “upon this rock I will build my church.” That Church is both a spiritual communion and a visible community with a structure meant to last until he returns. Many Protestants agree that Christ founded the Church but understand it chiefly as the whole body of true believers rather than one visible institution.",
    explanation: [
      "What the Gospels show: Jesus proclaimed the Kingdom and gathered a “little flock” around him (CCC 763–764). He chose twelve apostles, gave them a share in his authority, and placed Peter at their head; “the Lord Jesus endowed his community with a structure that will remain until the Kingdom is fully achieved” (CCC 765). He speaks of building his own Church (Matthew 16:18) and gives it authority to settle disputes (Matthew 18:17).",
      "Born from the cross: the Church is born above all from Christ's self-giving, anticipated at the Last Supper and fulfilled on the cross (CCC 766). After Pentecost the apostles preached, baptized, and gathered believers into communities devoted to their teaching and the breaking of the bread (Acts 2:41–42).",
      "Visible and spiritual: Catholics believe the Church is at once a visible society with leaders and sacraments and the mystical Body of Christ; the two are one reality (CCC 771). St. Paul calls it the Church of the living God, the pillar and bulwark of the truth (1 Timothy 3:15).",
      "Where is that Church today? The Catholic Church teaches that the one Church of Christ “subsists in” the Catholic Church, governed by the successor of Peter and the bishops in communion with him, while “many elements of sanctification and of truth” are found outside its visible structure (CCC 816, 819). Other baptized Christians are brothers and sisters in a real, though imperfect, communion (CCC 838).",
      "Reading the passages one at a time: the Catholic case rests on several texts, and each should first be read for what it shows by itself, before asking what they show together. This page asks whether Christ gave his Church authority at all; Peter's particular role is taken up in “Did Jesus make Peter the leader of the apostles?”.",
      "Binding and loosing: Jesus tells Peter, “whatsoever thou shalt bind upon earth, it shall be bound also in heaven” (Matthew 16:19, Douay-Rheims). Later he gives the same power of binding and loosing to the disciples, in a passage about correcting a member who sins and who, if he will not listen even to the Church, is to be treated as an outsider (Matthew 18:15–18). What these passages show: Jesus entrusts authority to persons, within a community he calls his Church, and promises that heaven will ratify what they decide. What they do not show by themselves: whether that authority passes to anyone after the apostles.",
      "Sent as he was sent: on Easter evening the risen Jesus says, “As the Father hath sent me, I also send you,” breathes on the disciples, and gives them the Holy Spirit and the power to forgive and retain sins (John 20:21–23, Douay-Rheims). Earlier, sending out the seventy-two, he told them that whoever listens to them listens to him (Luke 10:16). What they show: the mission is Christ's own, carried by those he sends, so that receiving them is receiving him. What they do not show by themselves: the shape of a continuing office.",
      "To the end of the world: the risen Jesus commands the eleven to teach all nations, “teaching them to observe all things whatsoever I have commanded you,” and promises, “behold I am with you all days, even to the consummation of the world” (Matthew 28:19–20, Douay-Rheims). The commission is given to the eleven but outlasts them, since the promise runs to the end of the age. Catholics see here a teaching mission meant to continue in those who succeed the apostles (CCC 860). Protestants agree that the commission continues, but hold that it passes to the whole Church preaching the Gospel, not to an office with binding authority.",
      "A council that bound: when a dispute arose at Antioch over whether Gentile believers must be circumcised, the church there sent Paul and Barnabas to the apostles and presbyters in Jerusalem. After debate, Peter's testimony and James's proposal, they sent a letter declaring, “it hath seemed good to the Holy Ghost and to us to lay no further burden upon you than these necessary things” (Acts 15:28, Douay-Rheims), and Paul and Silas delivered the decisions to the churches to observe (Acts 16:4). What it shows: the Church's leaders, gathered together, settled a disputed question for churches beyond their own city and claimed the Spirit's guidance in doing so. What it leaves open: apostles were present. Protestants answer that later councils, lacking apostles, have no such guarantee; the Westminster Confession grants councils a real but fallible authority (31.3). Catholics reply that Acts presents the Church deciding together as its way of resolving controversy, and nowhere says that way would end.",
      "Pillar and ground of the truth: Paul writes so that Timothy will know how to behave in the household of God, the Church of the living God, the pillar and foundation of the truth (1 Timothy 3:15). What it shows: the Church upholds and supports the truth, a stronger claim than that it merely contains believers. What it does not settle: how the Church does so, whether by faithfully proclaiming Scripture, as Protestants answer, or also by a teaching office kept from error, as Catholics hold.",
      "Gifts for the unity of faith: Christ gave some as apostles, others as prophets, evangelists, pastors and teachers, to equip the holy ones for the work of ministry and build up his body, until all attain unity of faith and knowledge of the Son of God, so that believers are no longer infants tossed about by every wind of teaching (Ephesians 4:11–16). What it shows: ministries are Christ's gifts, given to keep the Church in one faith and guard it against error, and they last until the body reaches maturity. What it does not show: which of these ministries are permanent offices, or how they are handed on.",
      "The cumulative case: no single passage proves that Christ founded a Church with lasting authority to teach. Taken together they show a community Christ calls his own, built on chosen leaders; authority given to persons and ratified in heaven; a mission meant to last to the end of the age; a council binding churches in other cities; and ministries given to preserve the unity of faith. Add the early evidence that the apostles provided for successors (1 Clement 42, 44) [cite:clement-1-corinthians], and the Catholic conclusion is that Christ gave his Church a visible and enduring teaching authority. Protestants accept many of these premises but conclude that the authority now rests in Scripture, proclaimed by a Church that can err. The disagreement lies less in the texts themselves than in what is needed to keep the Church in the truth once the apostles had died.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "763–766, 771", url: ccc("__P27") },
        { paragraphs: "816, 819, 838, 860", url: ccc("__P29") },
      ],
      scripture: [
        { passage: "Matthew 16:13–19", url: bible("matthew/16"), note: "After Peter confesses Jesus as the Messiah, Jesus promises to build his Church on Peter, says the gates of the netherworld will not prevail against it, and gives Peter the keys and the power to bind and loose. Peter's own role is treated in “Did Jesus make Peter the leader of the apostles?”." },
        { passage: "Matthew 18:15–18", url: bible("matthew/18"), note: "Jesus sets out how to correct a member who sins, ending with the Church, and gives the disciples the power to bind and loose. The setting is discipline within the community." },
        { passage: "Acts 2:37–47", url: bible("acts/2") },
        { passage: "1 Timothy 3:14–15", url: bible("1timothy/3") },
        { passage: "Ephesians 2:19–22", url: bible("ephesians/2") },
        { passage: "Matthew 28:16–20", url: bible("matthew/28"), note: "The risen Jesus sends the eleven to make disciples of all nations, teaching them to observe all he commanded, and promises to be with them to the end of the age. The commission is given to the eleven; its promise reaches beyond their lifetime." },
        { passage: "Luke 10:16", url: bible("luke/10"), note: "Sending out the seventy-two, Jesus says that whoever listens to them listens to him. In context it concerns their mission of preaching; the Catechism applies it to the apostles' successors (CCC 862)." },
        { passage: "John 20:19–23", url: bible("john/20"), note: "On Easter evening the risen Jesus sends the disciples as the Father sent him, breathes the Holy Spirit on them and gives them power to forgive and retain sins." },
        { passage: "John 16:12–13", url: bible("john/16"), note: "At the Last Supper Jesus promises that the Spirit of truth will guide the disciples to all truth. Spoken to the apostles; Catholics also read it of the Spirit's guidance of the Church." },
        { passage: "Acts 6:1–6", url: bible("acts/6"), note: "The Twelve have the community choose seven men, then pray and lay hands on them for the daily distribution: an early example of appointed ministry." },
        { passage: "Acts 14:21–23", url: bible("acts/14"), note: "Paul and Barnabas appoint presbyters in each church, with prayer and fasting." },
        { passage: "Acts 15:1–29", url: bible("acts/15"), note: "The apostles and presbyters meet in Jerusalem on whether Gentile believers must be circumcised and send their decision to the churches as what seemed good to the Holy Spirit and to them." },
        { passage: "Acts 16:1–5", url: bible("acts/16"), note: "Paul and Silas deliver the Jerusalem decisions to the churches to observe, and the churches grow stronger in faith." },
        { passage: "Ephesians 4:11–16", url: bible("ephesians/4"), note: "Christ gives apostles, prophets, evangelists, pastors and teachers to build up his body until all reach unity of faith, so that believers are not carried about by every wind of teaching. The passage names ministries; it does not describe how they are handed on." },
        { passage: "1 Timothy 1:3–7", url: bible("1timothy/1"), note: "Timothy is left at Ephesus to instruct certain people not to teach false doctrine: an apostolic delegate exercising authority over teaching." },
        { passage: "Titus 1:5–11", url: bible("titus/1"), note: "Titus is to appoint presbyters in every town, men able to exhort with sound doctrine and refute opponents." },
        { passage: "2 Timothy 2:1–2", url: bible("2timothy/2"), note: "What Timothy heard from Paul he is to entrust to faithful people who will be able to teach others." },
      ],
      documents: ["lumen-gentium", "unitatis-redintegratio", "dei-verbum"],
    },
    resources: ["ca-what-catholics-believe-about-the-pope", "catholicculture-church-not-christ", "video-schmitz-why-be-catholic", "clement-1-corinthians", "opc-form-of-government", "westminster-confession", "augsburg-confession", "encyclical-eastern-patriarchs", "oca-holy-tradition"],
    related: ["what-is-the-church", "peter-the-rock", "apostolic-succession", "catholic-and-protestant-differences", "why-become-catholic"],
    debate: {
      catholicPosition: {
        summary:
          "Christ founded his Church on the apostles with Peter at their head and gave it a visible, lasting structure, sacraments, and teaching authority. The one Church of Christ subsists in the Catholic Church, though elements of sanctification and truth exist outside its visible bounds.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Christ founded the Church, but its essence is the communion of all true believers united to him by faith. The Westminster Confession distinguishes the universal Church, “which is invisible,” made up of all the elect, from the visible Church of all who profess the true religion (25.1–2). The Augsburg Confession defines the Church as “the congregation of saints, in which the Gospel is rightly taught and the Sacraments are rightly administered” (Article VII). On this view no single institution can claim to be the one Church.",
          variations:
            "Protestants differ considerably on church structure: some churches are led by bishops, others by elders, others by their congregations. The Westminster Confession and the Augsburg Confession, for example, define the Church differently from each other (Westminster 25.1–2; Augsburg VII), and both differ from Catholic teaching.",
          arguments: [
            {
              id: "invisible-church",
              claim: "The true Church is the invisible company of all who believe; outward institutions mix believers and unbelievers and cannot be identified with the Body of Christ.",
              response:
                "Catholics agree that membership in a church does not guarantee holiness and that God alone knows hearts. But the New Testament Church is visible: it has leaders, baptizes, excludes and readmits members (Matthew 18:17; 1 Corinthians 5), and holds a council to settle a dispute (Acts 15). Catholics hold that the visible society and the spiritual communion are “one complex reality” (CCC 771).",
              authority: "apologetic-argument",
              reply: { objection: "Visible discipline proves that local congregations are visible, not that one worldwide institution is the Church of Christ.", response: "Catholics agree that the New Testament speaks of local churches. It also speaks of one Church: the body that Christ loves (Ephesians 5:25), for which he prays that it may be one so that the world may believe (John 17:21), which settles a dispute binding on churches in other cities (Acts 15:22–29; 16:4). The early Christians called this communion of churches “catholic” (Ignatius, Smyrnaeans 8, about 110)." },
              standing: "Both sides agree that the Church is both a spiritual communion and something visible. They differ on whether Christ's Church subsists in one visible communion, the Catholic Church (Lumen Gentium 8), while elements of sanctification and truth are found outside it. That is a judgment of faith that history and Scripture support but do not compel.",
            },
            {
              id: "word-and-sacraments",
              claim: "What makes a church faithful is the pure preaching of the Gospel and right administration of the sacraments, not continuity of institution.",
              response:
                "Catholics agree that the Gospel and the sacraments are essential. They add that Christ also gave the apostles a lasting office, which they handed on (2 Timothy 2:2; CCC 861–862), and that early Christians pointed to succession from the apostles as a sign of the true Church (Irenaeus, Against Heresies 3.3).",
              authority: "apologetic-argument",
              standing: "The Augsburg Confession's definition of the Church by the pure Gospel and right sacraments is shared, in various forms, by Lutheran and Reformed Christians. Catholics agree that these are necessary signs of the Church and ask who decides what the pure Gospel and right administration are; that question of authority is the real point of difference.",
            },
            {
              id: "authority-ended-with-apostles",
              claim: "Whatever authority Christ gave belonged to the apostles alone. Since their deaths, their authority is found only in their writings.",
              response:
                "Catholics agree that the apostles were unique: they were the chosen witnesses of the Resurrection, and that part of their office could not be handed on (CCC 860). But the commission to teach all nations comes with a promise that runs “even to the consummation of the world” (Matthew 28:20, Douay-Rheims), which the eleven could not fulfil in person. The apostles appointed others to continue the work and told them to do the same (2 Timothy 2:2; Titus 1:5), and around 96 the church at Rome wrote that the apostles had provided that “other approved men should succeed them in their ministry” (1 Clement 44).",
              authority: "apologetic-argument",
              reply: { objection: "Successors carry on the apostles' ministry of preaching and pastoral care. That does not mean they inherit the apostles' authority to bind consciences; that authority now speaks only in Scripture.", response: "This is the heart of the disagreement. Catholics answer that the New Testament distinguishes what could not be handed on, being an eyewitness of the risen Lord and writing inspired Scripture, from the authority to teach, govern and correct, which Timothy and Titus are shown exercising over others (1 Timothy 1:3; Titus 1:5–11). Neither Scripture nor the earliest Fathers say that the authority to settle disputes would cease. Protestants respond that Timothy and Titus taught under apostolic direction, and that their authority was always derived from the apostolic word." },
              standing: "All sides agree that the apostles were unique and that the Church's ministry continues. The question is whether binding teaching authority continued with that ministry: Catholics and Orthodox answer that it did, through the bishops, while most Protestants hold that it is now exercised through Scripture alone. The early evidence of appointed successors supports continuity of office more clearly than it settles how far that office's authority extends.",
              verses: ["Matthew 28:18–20", "2 Timothy 2:2", "Titus 1:5"],
              ask: ["Did authority end with the apostles", "Apostolic authority today", "Church authority ended with the apostles"],
            },
            {
              id: "no-institution",
              claim: "Jesus preached the Kingdom of God and gathered followers. He did not set out to found an institution with offices and rules.",
              response:
                "Catholics agree that Jesus came above all to proclaim the Kingdom and to gather a people around himself, and that the Church exists for communion with God, not for its own sake (CCC 763–766). But the Gospels also show him shaping that community: he chose the Twelve, named Peter, gave authority to bind and loose, set out a way of correcting members (Matthew 18:15–17), commanded Baptism and the Eucharist, and sent the apostles with his own mission (John 20:21). Within a few years the community had recognized leaders, appointed ministers and held a council (Acts 6:1–6; 14:23; 15:6). A community whose sacraments need ministers and whose mission must be handed on needs some lasting structure.",
              authority: "apologetic-argument",
              reply: { objection: "Those structures arose naturally as the community grew. That leadership developed does not show that Jesus intended any particular form of it.", response: "Catholics distinguish what Christ instituted from what developed. He instituted the apostolic ministry, the sacraments and the mission; titles and details of organization took shape over time, as the history of the words bishop and presbyter shows (see “What is apostolic succession?”). The Catholic claim is not that every structure goes back to Jesus, but that the apostolic office does, and that the Spirit guided its development." },
              standing: "Historians debate how far Jesus envisaged a community that would outlast his own generation, and the answer depends partly on how one weighs passages such as Matthew 16 and 18, whose origin some scholars question. Catholics, Orthodox and Protestants all confess that Christ founded the Church; they disagree on how much of its structure he gave it.",
              verses: ["Matthew 18:15–17", "John 20:21–23", "Acts 14:23"],
              ask: ["Jesus didn't found a church", "Did Jesus intend an institution", "Organized religion", "Institutional church"],
            },
            {
              id: "declarative-authority",
              claim: "Church authority is real, but only ministerial and declarative: the Church may declare what Scripture teaches, but it cannot bind consciences beyond Scripture.",
              response:
                "This is the classical Reformed view. The Orthodox Presbyterian Church's Form of Government states that “all church power is only ministerial and declarative,” because the Scriptures are the only infallible rule of faith and practice (chapter III, section 3). Catholics agree with more of this than is often noticed: the Magisterium “is not above the word of God, but serves it, teaching only what has been handed on” (Dei Verbum 10), and it receives no new public revelation (Lumen Gentium 25). So the difference is not whether the Church's authority is ministerial; both say it is. It is whether, when the whole Church definitively declares what God has revealed, Christ's promises keep that declaration from error.",
              authority: "apologetic-argument",
              reply: { objection: "If a declaration binds only when it agrees with Scripture, then Scripture is the real authority, and each Christian must still check the declaration against it.", response: "Catholics agree that a true declaration always agrees with revelation. The question is who decides when sincere Christians disagree about what Scripture means. In Acts 15 the dispute was not left for each church to weigh for itself: a decision was sent to the churches to observe (Acts 15:28; 16:4). Catholics hold that the Church still has that capacity; Protestants hold that it ended with the apostles, or that any later decision remains open to correction by Scripture." },
              standing: "Reformed and Catholic Christians agree that the Church's authority serves God's word and adds nothing to revelation. They disagree on whether any human declaration of that word can be guaranteed free from error. Both views are coherent; the choice rests on how one reads Christ's promises to the Church.",
              verses: ["Acts 15:28", "Matthew 18:18"],
              ask: ["Ministerial and declarative", "Church authority is only ministerial", "Church cannot bind the conscience"],
            },
            {
              id: "authority-not-infallibility",
              claim: "Even if Christ gave the Church authority, authority does not imply infallibility. Parents and governments have real authority and still make mistakes.",
              response:
                "Catholics should grant the logical point: authority alone does not prove infallibility, and an argument that runs straight from one to the other is weak. The Catholic claim rests instead on particular promises: that the gates of hell will not prevail against the Church (Matthew 16:18), that Christ will be with those he sends to teach until the end of the age (Matthew 28:20), that the Spirit will guide them to all truth (John 16:13), and that the Church is the pillar and foundation of the truth (1 Timothy 3:15). Catholics read these together as a promise that the Church will not be led into error when it definitively teaches what God has revealed. The claim is also limited: this infallibility “extends as far as the deposit of Revelation extends” (Lumen Gentium 25), individual bishops do not have it, and most Church teaching is not proposed infallibly.",
              authority: "apologetic-argument",
              reply: { objection: "Those promises guarantee that the Church will survive and that the Gospel will never be wholly lost, not that any council or teaching office will be free from error.", response: "That is the main Protestant reading, and it is a serious one. Catholics answer that a Church that could bind the whole people of God to a false account of the faith would hardly be the pillar and foundation of the truth, and that the early Church received the great councils as authoritative, not merely as useful (see “Who teaches with authority in the Church?”). Protestants reply that the Church can remain the pillar of the truth while particular councils err, as the Westminster Confession and the Anglican Articles hold." },
              standing: "Authority and infallibility are distinct, and Catholics need both the promises and the cumulative evidence to move from one to the other. Protestants read the same promises as guaranteeing the Church's survival, not the inerrancy of its definitions. This is one of the central points at issue between the traditions.",
              verses: ["Matthew 16:18", "John 16:13", "1 Timothy 3:15"],
              ask: ["Authority does not mean infallibility", "Is the Church infallible", "Can the Church make mistakes"],
            },
          ],
          sources: ["westminster-confession", "augsburg-confession", "opc-form-of-government"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Christ founded one visible Church, built on the apostles and continued in the bishops who succeeded them, each local Church gathered around its bishop at the Eucharist. The Orthodox Church believes that it is that Church, and that its faith is guarded by the whole body of believers rather than by one office: the Eastern Patriarchs wrote in 1848 that “the protector of religion is the very body of the Church, even the people themselves” (Encyclical, §17).",
          variations:
            "Orthodox theologians emphasize councils, the Eucharist and the communion of local Churches rather than juridical structures, and they describe the authority of councils and patriarchs in somewhat different ways.",
          arguments: [
            {
              id: "church-without-universal-head",
              claim: "Christ founded a visible Church with bishops, but its unity is a communion of local Churches in the Holy Spirit, not a structure under one universal head.",
              response:
                "Catholics and Orthodox agree that Christ founded a visible Church with apostolic succession and sacraments, and the Catholic Church recognizes the Orthodox Churches as true particular Churches (CCC 838). The disagreement concerns the role of Peter and his successors in that communion, which is taken up in “Did Jesus make Peter the leader of the apostles?” and “What is papal infallibility?”.",
              authority: "apologetic-argument",
              standing: "Catholics recognize the Orthodox Churches as true particular Churches with apostolic succession and valid sacraments (Unitatis Redintegratio 15). The disagreement is whether the communion of local Churches requires a universal ministry of unity given to Peter's successor.",
            },
          ],
          sources: ["encyclical-eastern-patriarchs", "oca-holy-tradition"],
        },
      ],
    },
  },
  {
    slug: "peter-the-rock",
    core: 2,
    title: "Peter the Rock",
    question: "Did Jesus make Peter the leader of the apostles?",
    alsoKnownAs: ["Petrine primacy", "Matthew 16:18", "Papacy in Scripture", "The pope in the Bible", "Keys of the kingdom", "Papal primacy"],
    category: "church",
    keywords: ["Peter the rock", "you are Peter", "upon this rock", "keys of the kingdom", "Isaiah 22", "feed my sheep", "Petros petra", "first pope", "primacy of Peter", "is the pope in the Bible", "Cephas", "strengthen your brothers", "Peter in Rome", "was Peter in Rome", "tomb of St. Peter", "Shebna", "Eliakim", "Cyprian and Stephen", "universal bishop", "primacy of honor", "Babylon 1 Peter 5:13", "Dionysius of Corinth", "Pope Victor Easter controversy", "Sardica", "Apiarius", "Formula of Hormisdas", "Apostolic Canon 34", "universal jurisdiction", "Petrine succession", "first among equals", "Ravenna document"],
    summary:
      "Catholics believe Jesus made Peter the visible head of the apostles and the rock on which he built his Church, giving him the keys of the kingdom and the charge to strengthen his brothers and feed Christ's sheep. They believe this office continues in Peter's successors, the bishops of Rome. Protestants generally read the “rock” as Peter's confession of faith or Christ himself and see no continuing office; the Orthodox honor Peter's primacy but understand Rome's role differently.",
    explanation: [
      "The key passages: Jesus renames Simon “Peter” (rock) and says that on this rock he will build his Church (Matthew 16:18). He gives him the keys of the kingdom of heaven and the power to bind and loose (Matthew 16:19). At the Last Supper he prays that Peter's faith may not fail and tells him, once he has turned back, to strengthen his brothers (Luke 22:32). After the Resurrection he asks Peter three times whether he loves him, and three times commissions him to feed his sheep (John 21:15–17).",
      "The keys: Catholics read the keys in light of Isaiah 22, where the king's steward is given the key of the house of David and authority over the household (Isaiah 22:20–22). The Catechism says the keys designate “authority to govern the house of God, which is the Church” (CCC 553), and notes that Peter is the only one to whom Jesus specifically entrusted them. Jimmy Akin adds that Isaiah 22:15–25 is a succession passage: the steward Shebna is removed and Eliakim takes his place, so the office outlasts any one holder, as it did for as long as David's line had kings. He cites the evangelical scholar F. F. Bruce, who wrote that “in the new community that Jesus was about to build, Peter would be, so to speak, chief steward” [cite:akin-continuing-papacy].",
      "What is explicit and what is inferred: that Jesus renamed Simon, promised to build his Church on the rock, and gave Peter the keys is in the text. Reading the keys against Isaiah 22 is an interpretation of the Old Testament background, since Matthew does not quote Isaiah. That the office continues in the bishops of Rome is a further conclusion that Catholics draw from Scripture and early Church history together. Protestants note that Revelation 3:7 applies the “key of David” to Christ himself; Catholics answer that the king owns the keys and can entrust them to his steward without giving up his own authority [cite:ca-keys-of-david].",
      "Three different claims: it helps to keep three questions apart. Peter's prominence (named first, speaking for the Twelve, leading in the first chapters of Acts) is accepted by nearly every reader of the New Testament. His distinctive commission, a role Christ gave to him personally and not in the same way to the others (the name Rock, the keys, the charge to strengthen his brothers and to feed the sheep), is argued from the texts and accepted in some form well beyond the Catholic Church: many Orthodox writers grant Peter a primacy among the apostles, and many scholars of different traditions take the rock to be Peter himself. A continuing Petrine office held by the bishops of Rome is a further conclusion, drawn from the purpose of that commission, the Church's continuing life and the evidence of the early centuries. Each step needs its own support. No single verse establishes the modern Catholic understanding of the papacy, and the Church does not claim that one does.",
      "Matthew 16 in its setting: the scene takes place in the region of Caesarea Philippi, in the far north of Galilee (Matthew 16:13). Jesus asks who people say he is; Simon answers that he is the Christ, the Son of the living God, and Jesus calls him blessed because the Father, not flesh and blood, revealed this to him. Jesus then answers Simon's confession with a declaration about Simon: he is Rock, on this rock the Church will be built, the powers of death will not overcome it, and he will be given the keys of the kingdom of heaven with power to bind and loose. The “you” of verses 18–19 is singular, and the promises are in the future tense, looking beyond the moment. In Jewish usage, binding and loosing could mean forbidding and permitting, or imposing and lifting a ban. The passage is a promise to Peter about the Church; it does not mention Rome, successors or a bishop.",
      "Peter, his confession, or Christ: Christians have read the rock in three main ways: Peter himself; the faith Peter confessed; and Christ, whom Peter confessed. The readings are not always rivals. Augustine read the rock as Christ, yet held that the Church received the keys in Peter's person (Tractates on John 124.5), and the Catechism links the rock both with Peter and with the faith he confessed (CCC 424, 552). The Catholic case does not need every Father to have read the verse one way. It needs the text to give Peter himself a real role, which the play on his name, the singular address and the gift of the keys support, and which many modern scholars of different traditions accept.",
      "A Protestant scholar's reading: many Protestant scholars now take the rock to be Peter. Craig Keener, in the IVP New Testament Commentary on Matthew, notes that Protestants following Augustine and Luther have sometimes held the rock to be Christ alone, but argues that by Jesus' day petros and petra were interchangeable, that the Aramaic nickname Jesus probably used simply means rock, and that Jesus joins Peter and the rock with “and,” not “but.” He concludes that Peter is the foundation rock as the one who confesses Jesus as the Christ, in the way the apostles and prophets are a foundation in Ephesians 2:20, and that others who share his proclamation share his authority in building the Church (Matthew 18:18 with 16:19) [cite:keener-ivp-matthew-16]. On what the rock means, this is common ground with Catholics; on whether Peter's role was singular and continuing, it is a real disagreement.",
      "The Aramaic background and its limits: Matthew's Gospel has come down in Greek, and no Aramaic form of this saying survives, so reconstructing Jesus' exact words is an inference. What is not an inference is that the New Testament itself calls Peter by the Aramaic name Kēphas, “rock” (John 1:42; 1 Corinthians 1:12; Galatians 2:9), which shows what the name meant among the first disciples. Some Protestant writers stress that Greek could distinguish petros, a stone, from petra, a mass of rock; others answer that a man's name needed the masculine form. The word study can show that Peter is linked with the rock. It cannot decide by itself what his role involved or whether it continued.",
      "Peter among the apostles: Peter is named first in every list of the apostles, and Matthew says explicitly that the first was Simon, called Peter (Matthew 10:2). He speaks for the Twelve (Matthew 16:16; John 6:68), preaches first at Pentecost (Acts 2), and is sent to the first Gentile household and orders them baptized (Acts 10). At the council in Jerusalem he speaks decisively for receiving Gentiles without circumcision (Acts 15:7–11), and James then proposes the council's decision (Acts 15:13–21). Christ “made Simon alone… the ‘rock’ of his Church,” and the office of binding and loosing was also given to the college of apostles united to its head (CCC 881).",
      "Successors: Catholics believe this office, like the apostles' office of shepherding, is permanent and continues in the bishop of Rome, “the perpetual and visible source and foundation of the unity both of the bishops and of the whole company of the faithful” (CCC 882). The First Vatican Council defined this primacy as a dogma in 1870 (Pastor Aeternus).",
      "Why Catholics think the role continues: the argument has several steps, and each can be examined. First, Christ founded the Church to last until the end of the age, and promised to be with it (Matthew 28:20). Second, the apostles handed on their pastoral ministry: Clement of Rome writes that they appointed bishops and deacons and provided that, when these died, other approved men should succeed them (1 Clement 42, 44). Third, some things about the apostles could not be handed on: they were the chosen witnesses of the Resurrection and the foundation stones of the Church, while their office also has a permanent part, continued by the bishops (CCC 860–862). The question is on which side Peter's particular responsibilities fall. Catholics argue that strengthening the brothers and feeding the whole flock serve the Church's unity, a need that lasts as long as the Church does, so they belong with what continues. The conclusion holds only if each step holds, and the Catholic Church also appeals to the early recognition of Rome described below and to its own Tradition (CCC 881–882). Scripture does not name a future bishop of Rome; the case does not depend on its doing so.",
      "The Orthodox view: Orthodox Christians honor Peter and agree that Rome held first place among the churches in the first millennium, but understand that primacy differently; their view and the Catholic responses are set out below. St. John Paul II invited other Christians into a patient dialogue, as brothers and sisters, on how the primacy is exercised (Ut Unum Sint 95–96).",
      "Isaiah 22 in its setting: Isaiah 22:15–25 is an oracle against Shebna, master of the palace under King Hezekiah in the late eighth century BC, who was carving himself a grand tomb. God says Shebna will be thrown out of office, and that Eliakim son of Hilkiah will be clothed with his robe and sash, given his authority, called a father to Jerusalem and Judah, and given the key of the house of David, so that what he opens no one will shut and what he shuts no one will open. Later Isaiah shows Eliakim as master of the palace and Shebna as scribe (Isaiah 36:3). The NABRE notes add that a tomb inscription found at Silwan, near Jerusalem, is probably Shebna's, and that the closing verses announce that Eliakim too would fail (22:24–25). The oracle concerns a royal official of its own time; it is not a prediction of the papacy.",
      "Jewish readings: the ancient Aramaic paraphrase of the prophets, the Targum, reads the key as authority over the sanctuary and the government of the house of David, and the medieval commentator Rashi follows it [cite:targum-isaiah-22]. Jewish tradition reads the passage within the history of Hezekiah's court.",
      "From Isaiah to Matthew: the NABRE notes judge that the image of the keys in Matthew 16:19 probably comes from Isaiah 22, where the steward receives the key of the house of David. That is a reading of the background, widely shared by scholars. Catholics then add an interpretation: Jesus, the Son of David, gives the keys of the kingdom to a chief steward, an office that, like the steward's, outlasts its holder. Seeing Eliakim as a figure of Peter is typology, a further step that faith takes and the text of Isaiah does not state.",
      "What Isaiah 22 can and cannot show: the oracle describes an office, master of the palace, that passes from one holder to another, with the key as its sign. If Matthew 16:19 alludes to it, the keys signify delegated authority within a kingdom, not a private honour, and that supports the Catholic reading that Peter received a steward's role. It does not by itself prove that Peter's role would pass to successors, still less to the bishops of Rome: Isaiah speaks of David's household in Hezekiah's day, and the allusion concerns the kind of authority given. Catholics therefore use Isaiah 22 as a typological and supporting argument, strongest when combined with the Church's lasting need for the service the keys represent. Treated as a proof of the papacy, it claims more than the text can carry.",
      "Matthew 18 and the other apostles: in Matthew 18:18 Jesus gives the disciples, in the plural, the power to bind and loose, in instructions about correcting a member who sins. Catholics agree that the apostles shared real authority: the Second Vatican Council teaches that “the power of binding and loosing, which was given to Peter, was granted also to the college of apostles, joined with their head” (Lumen Gentium 22). What Matthew 18 does not repeat is the name Rock or the keys. Catholics read the two passages together, as authority shared by all with a particular role given to one; many Protestants read Matthew 18 as showing that Peter received nothing the others lacked.",
      "Strengthening and feeding: in Luke 22:31–32 Jesus says that Satan has demanded to sift them all (the “you” is plural), but that he has prayed for Simon (singular) that his faith may not fail, and charges him, once he has turned back, to strengthen his brothers. In John 21:15–17 the risen Jesus gives Peter, in front of the others, a threefold charge to feed and tend his sheep. Neither text uses the language of office or succession. Catholics see in them a pastoral responsibility for the other disciples entrusted to Peter personally; others read them as Peter's restoration after his denials, which the Catholic reading also accepts. The question is whether restoration is all they contain.",
      "Galatians 1–2: Paul's letter is the earliest direct evidence about Peter. Three years after his conversion Paul went up to Jerusalem to visit Cephas and stayed with him fifteen days, seeing no other apostle except James, the Lord's brother (Galatians 1:18–19). Later he says that the gospel to the circumcised had been entrusted to Peter as that to the uncircumcised had been to him, and names James, Cephas and John as the reputed pillars (2:7–9). At Antioch he opposed Cephas to his face for withdrawing from table fellowship with Gentile believers (2:11–14). The letter shows Peter's prominence, the independence of Paul's own apostolic commission, and Peter's capacity to act wrongly. Catholics read the rebuke as the correction of conduct, which a pope can deserve; critics read Paul's independence as hard to reconcile with any supreme Petrine authority.",
      "Rock in Aramaic and Greek: Jesus probably spoke Aramaic, in which Peter's name, Kepha, and the word for rock are the same; John and Paul keep the Aramaic name as Cephas (John 1:42; Galatians 2:9). The NABRE notes judge that the Greek petros and petra probably mean the same here, the masculine form being used because it is a man's name. Britannica's article on Peter reports that the great majority of scholars today take the name to refer to Peter himself, rather than to Christ or to Peter's faith [cite:britannica-peter-interpretations]; the evangelical Encyclopedia of the Bible (Zondervan), for example, concludes that Jesus apparently meant that Peter is the rock [cite:zondervan-encyclopedia-peter]. Agreeing on that point is not agreeing with the Catholic case as a whole: whether Peter's role passed to successors, and to the bishop of Rome in particular, are further questions that the word study cannot answer. The wording alone does not settle the question of the papacy either way.",
      "Peter's failures: the Gospels do not hide Peter's weakness. Right after the promise, Jesus rebukes him as Satan for resisting the way of the cross (Matthew 16:21–23); he sinks when he doubts (Matthew 14:28–31); he denies Jesus three times (Mark 14:66–72). Jesus prays that his faith will not fail and tells him, once he has turned back, to strengthen his brothers (Luke 22:31–32); after the Resurrection he three times asks Peter's love and entrusts his sheep to him (John 21:15–17), which the NABRE notes read as Peter's rehabilitation. Peter's role rests on Christ's choice and prayer, not on Peter's merit.",
      "Peter in Acts: Peter leads the choice of Matthias (Acts 1:15–26), preaches at Pentecost (Acts 2), speaks for the apostles before the council in Jerusalem (Acts 4–5), and opens the mission to the Gentiles with Cornelius (Acts 10–11); the NABRE notes link Luke 22:32 with this prominence of Peter in the first half of Acts. After Peter leaves Jerusalem (Acts 12:17), James leads the church there (Acts 15:13; 21:18; Galatians 2:9), and Paul's mission takes over the story.",
      "Peter in Rome: the New Testament does not narrate Peter's journey to Rome or his death. 1 Peter is sent from “Babylon” (1 Peter 5:13), which the NABRE notes identify as a code name for Rome, as in Revelation, and John 21:18–19 alludes to the death by which Peter would glorify God. Around 96, 1 Clement, written from Rome, recalls Peter's many labours and martyrdom alongside Paul's (1 Clement 5). Around 110, Ignatius tells the Romans that he does not command them as Peter and Paul did (Romans 4). Around 180, Irenaeus says the church of Rome was founded by Peter and Paul (Against Heresies 3.3). Around 200, a Roman Christian named Gaius pointed to the “trophies” of the apostles at the Vatican and on the Ostian Way (quoted in Eusebius, Church History 2.25). This is early testimony rather than proof. Britannica's historical survey judges that by the end of the first century there was a tradition that Peter had lived in Rome, and that these sources lead many scholars to accept Rome as the place of his martyrdom and Nero's reign as the time [cite:britannica-peter-rome]. The same survey notes that the claims that Peter founded the Roman church or served as its first bishop rest on evidence from the middle or late second century and are disputed, and that the tradition of a twenty-five-year episcopate is probably no earlier than the third century. Catholic tradition counts Peter as the first bishop of Rome; historians weigh that tradition separately from the earlier testimony to his presence and death there.",
      "Five kinds of evidence: it helps to separate Peter's presence in Rome, his death there, his link with the leadership of the Roman church, later traditions about his episcopate, and archaeology. For presence and death the testimony is early and consistent, though not detailed. 1 Clement 5 (about 96), written from Rome, places Peter's martyrdom alongside Paul's. Ignatius (about 110) assumes that Peter and Paul had given commands to the Romans (Romans 4). Dionysius, bishop of Corinth (about 170), wrote to the Romans that Peter and Paul had both planted and taught at Corinth and in Italy and “suffered martyrdom at the same time” (quoted in Eusebius, Church History 2.25). Tertullian (about 200) calls Rome the church “where Peter endures a passion like his Lord's” (Prescription 36), and writes that under Nero Peter was “made fast to the cross” (Scorpiace 15). For leadership, the explicit statements come from the later second century. Irenaeus says the apostles Peter and Paul founded the Roman church and “committed into the hands of Linus the office of the episcopate” (Against Heresies 3.3.3), so that in his list Linus, not Peter, is the first bishop; Hegesippus, who visited Rome under Anicetus, speaks of a succession there (Eusebius, Church History 4.22). The tradition of a twenty-five-year Roman episcopate is later still. The excavations show an early shrine at the place Gaius described; they cannot identify Peter's bones with certainty.",
      "Babylon in 1 Peter: the letter sends greetings from the church “in Babylon” (1 Peter 5:13). The usual reading, followed by the NABRE notes and the Catholic Encyclopedia, takes Babylon as a name for Rome, as in Revelation 17–18; the Catholic Encyclopedia weighs and rejects the alternatives that have been proposed: Babylon on the Euphrates, Seleucia on the Tigris, a town called Babylon in Egypt, and Jerusalem [cite:ce-peter]. The identification is probable rather than certain, and many scholars think the letter was written after Peter's death by a circle linked with him in Rome. Either way, it shows that its first readers associated Peter with Rome; it says nothing about his office there.",
      "The limits of the episcopal lists: Irenaeus's list of Roman bishops, from Linus to Eleutherus, was compiled around 180 to show that apostolic teaching had been handed down in public, against the secret traditions of the Gnostics (Against Heresies 3.3). The earliest documents from Rome do not name a single bishop: 1 Clement is sent by “the church of God which sojourns at Rome,” and speaks of bishops and deacons in the plural (1 Clement 1, 42); Ignatius, who urges obedience to the bishop in his other letters, mentions none in his letter to the Romans. Historians debate when one bishop first presided over the Roman church, and how far the earliest names on the lists were remembered rather than recorded. Catholics answer that what the lists attest is the continuity of teaching and ministry in the Roman church, which does not depend on the exact form its leadership took in the first decades. This is a place where the evidence is thinner than popular apologetics sometimes suggests, and the Catholic case should say so.",
      "The excavations: excavations beneath St. Peter's Basilica, begun in 1939 under Pope Pius XII, uncovered a Roman cemetery and, directly under the high altar, a small shrine with two niches against a red-stuccoed wall, which the excavators identified with the “trophy” Gaius mentioned [cite:natgeo-peter-tomb]. In 1950 Pius XII announced that Peter's tomb had been found; in 1968 Pope Paul VI said that bones found there had been identified in a way he judged convincing, while acknowledging that research would continue [cite:paul-vi-audience-1968-06-26]. Scholars remain divided: some are convinced the bones are Peter's and others are not, and archaeology has not settled with certainty where his grave lay [cite:britannica-peter-rome]. The evidence for Peter's martyrdom in Rome comes from the early writings above, not from the bones.",
      "A cumulative case: Catholics do not rest the papacy on one verse. They point to the name Rock and the keys (Matthew 16), the charge to strengthen the brothers and feed the sheep (Luke 22; John 21), Peter's leadership in Acts, his place first in every list, his death in Rome, and the early sense that the Roman church held a special place among the churches. Each piece can be disputed; Catholics hold that together, read within Tradition, they show a Petrine office meant to last. Ecumenical dialogue has put the limit honestly: the Anglican–Roman Catholic International Commission judged that “a primacy of the bishop of Rome is not contrary to the New Testament and is part of God's purpose regarding the Church's unity and catholicity, while admitting that the New Testament texts offer no sufficient basis for this” (ARCIC 1981, quoted in The Bishop of Rome 35) [cite:st-bishop-of-rome-2024]. No passage names a future bishop of Rome, and the case does not rest on one: it moves from Peter's distinctive commission, to a continuing Petrine ministry, to its location in the Roman church, to that church's universal primacy, and each step has its own evidence and its own critics. Others weigh the same evidence differently, as the objections below show.",
      "Rome in the first centuries: around 96 the church of Rome wrote to settle a dispute in Corinth, where presbyters had been removed, and asked to be obeyed as speaking through the Holy Spirit (1 Clement 1, 44, 59, 63); the letter does not name its author or mention a bishop. Around 190 Pope Victor tried to cut off the churches of Asia over the date of Easter, and other bishops, Irenaeus among them, rebuked him (Eusebius, Church History 5.24). Around 256 Cyprian of Carthage resisted Pope Stephen over baptism by heretics (see below). The Western Council of Sardica (343) allowed a condemned bishop to appeal to the bishop of Rome, who could order a new hearing (canons 3–5). These episodes show both a recognized Roman role and real resistance to it.",
      "Clement at Corinth (about 96): what happened is that the Corinthian church removed some of its presbyters, and the Roman church wrote at length urging their restoration; it names no author, and tradition attributes it to Clement. Around 170 the Corinthians still read it in their liturgy, as Dionysius of Corinth told the Romans: “we have read your epistle… as also the former epistle, which was written to us through Clement” (Eusebius, Church History 4.23). Catholics see a church acting with a sense of responsibility for another church's order, and expecting to be heeded. Protestant and Orthodox readers see a sister church's brotherly admonition, without any claim of jurisdiction, and note that the letter speaks for a church, not for a bishop. Whether the letter shows authority or fraternal concern is disputed; that it shows Rome intervening beyond its own community is not.",
      "Ignatius and Irenaeus on Rome: Ignatius greets the Roman church as the one that “presides in the place of the region of the Romans” and that “presides over love” (Romans, greeting). The joint Catholic–Orthodox commission takes this phrase as the description of Rome's first place among the Churches (Ravenna 41); what “presiding” meant, whether over the churches or within its own region, is debated. Irenaeus writes that “it is a matter of necessity that every Church should agree with this Church, on account of its preeminent authority” (Against Heresies 3.3.2). The Greek original is lost, and scholars debate both the meaning of the Latin phrase and its reason: Catholics read a doctrinal standard tied to Rome's apostolic foundation, others a reference to Rome as the place where apostolic tradition was preserved by believers who came there from everywhere.",
      "Victor and the Easter controversy (about 190): the churches of Asia kept Easter on the fourteenth day of the month, the others on Sunday. Eusebius reports that Victor, “who presided over the church at Rome, immediately attempted to cut off from the common unity the parishes of all Asia,” but that “this did not please all the bishops,” some of whom wrote “sharply rebuking Victor”; Irenaeus urged him not to cut off whole churches that followed an ancient custom (Church History 5.24). Catholics note that Victor assumed an authority reaching to Asia and that his critics objected to its use rather than denying it. Orthodox and Protestant readers see a Roman bishop's attempt resisted and corrected by other bishops. The record does not say whether the excommunication took lasting effect.",
      "Nicaea's sixth canon (325): the canon reads, “Let the ancient customs in Egypt, Libya and Pentapolis prevail, that the Bishop of Alexandria have jurisdiction in all these, since the like is customary for the Bishop of Rome also,” and adds that Antioch and the other provinces keep their privileges. Both sides agree that the canon concerns regional authority and rests on custom. Orthodox readers see Rome treated as one great regional see among others, with no mention of universal jurisdiction. Catholics answer that the canon was not addressing universal primacy at all, so it neither affirms nor denies it.",
      "Sardica and appeals (343): the Western bishops at Sardica, after the Eastern bishops had withdrawn to hold a rival synod at Philippopolis, decreed that a condemned bishop might have his case reopened: “let us honour the memory of Peter the Apostle, and let those who gave judgment write to Julius, the bishop of Rome,” who could order a new hearing (canons 3–5). Catholics see the earliest canonical recognition of Rome's appellate role, grounded in Peter. Orthodox readers note that Sardica was a Western council, not an ecumenical one, and that the canon grants Rome a right to order a rehearing by neighbouring bishops, not to judge every case itself. Both points are accurate; the dispute is over what they imply.",
      "Apiarius and the African Church (418 to the 420s): Apiarius, a presbyter of Sicca in Africa deposed by his bishop, appealed to Pope Zosimus, who ordered him restored and defended Rome's right to hear such appeals by citing canons he believed were from Nicaea; they were in fact the canons of Sardica. The African bishops in 418 forbade clergy below the rank of bishop to carry appeals “beyond seas,” and in 419, with Augustine among those who signed the acts, accepted the cited canons only until they could be checked; the copies of the Nicene canons sent by Cyril of Alexandria and Atticus of Constantinople did not contain them [cite:ce-apiarius]. When Apiarius was condemned again and again restored by Pope Celestine, the African council, after Apiarius had confessed his crimes, asked Celestine not to admit appeals from Africa readily or receive those they had excommunicated. The Nicene decrees, they wrote, had ordained “that all matters should be terminated in the places where they arise,” unless it be imagined that God “can inspire a single individual with justice, and refuse it to an innumerable multitude of bishops assembled in council”; and they found no council of the Fathers that allowed Rome to send legates to them (the African Code, letter to Celestine).",
      "Reading the Apiarius case: critics of papal claims, Protestant and Orthodox, have long treated it as the African Church, the Church of Augustine, refusing Roman jurisdiction over its discipline; the Catholic Encyclopedia itself calls it “the classical example in anti-Roman controversial works” [cite:ce-apiarius]. A note in the standard English edition of the canons (Nicene and Post-Nicene Fathers) adds that Popes Zosimus, Innocent and Leo all quoted canons as Nicene that were not. Catholics answer that the dispute concerned appeals by lower clergy and the manner of Rome's intervention, that the Africans were reacting to a tactless legate and a decision made on false information, and that their letter asks for restraint rather than denying Rome's primacy. What the evidence establishes is that a major Western Church rejected Rome's claim to hear its clergy's appeals and to send legates, and that Rome had relied on canons it wrongly believed were Nicene. Whether the Africans denied Roman jurisdiction as such, or only its use in their province, is disputed.",
      "Canons on Constantinople's rank (381 and 451): the First Council of Constantinople ruled that “because it is new Rome, the bishop of Constantinople is to enjoy the privileges of honour after the bishop of Rome” (canon 3). Chalcedon's canon 28 says that the Fathers “rightly granted privileges to the throne of old Rome, because it was the royal city,” and gives New Rome equal privileges, ranking next after it. Pope Leo refused to accept the canon, writing that the privileges of the churches fixed by the Nicene Synod “cannot be overthrown by any unscrupulous act, nor disturbed by any innovation” (Letter 104). Orthodox readers take the canons as evidence that the order of sees rested on the cities' standing and on conciliar decision. Catholics answer that Rome itself grounded its primacy in Peter, not in the imperial city, and that Leo's refusal kept the canon from being received in the West.",
      "Rome's later recognition of Constantinople's rank: Rome did not accept those canons in the form in which they grounded Constantinople's rank on the city's standing. Later councils held in communion with Rome did recognize the order itself. The council of 869–870, which the West counts as the eighth ecumenical council and the Orthodox do not, named “the most holy pope of old Rome” first and the patriarch of Constantinople second (canon 21). The Fourth Lateran Council (1215), eleven years after the crusaders' sack of Constantinople, decreed that “after the Roman church, which through the Lord's disposition has a primacy of ordinary power over all other churches,” Constantinople should have the first place among the patriarchal sees, and required the patriarchs to receive the pallium from the pope and swear him fidelity and obedience (canon 5). The Council of Florence (1439) placed the patriarch of Constantinople “second after the most holy Roman pontiff.” Recognizing an order of precedence is not granting jurisdiction, and Rome never accepted the imperial standing of a city as the basis of its own primacy, which it grounded in Peter. Orthodox readers note that Rome eventually accepted the ranking it had resisted, and that Lateran IV ranked a patriarch it also placed under Rome's authority. The history shows Rome distinguishing ecclesiastical precedence, which canons and custom could arrange, from a primacy it held to be of divine origin.",
      "The Formula of Hormisdas (519): to end the Acacian schism between Rome and Constantinople, Pope Hormisdas required Eastern bishops to sign a profession of faith. It begins “Prima salus est, regulam rectae fidei custodire,” the first condition of salvation is to keep the rule of right faith, and states that in the Apostolic See the Catholic religion has always been kept unblemished. In 519 the patriarch John of Constantinople accepted it, and most Eastern bishops signed [cite:ce-hormisdas]; the First Vatican Council later quoted it (Pastor Aeternus, ch. 4). Catholics see Eastern bishops professing Rome's unfailing faith. Others reply that the signatures were the price of reunion under imperial policy, and that the formula's claim sits uneasily with the later condemnation of Pope Honorius. How far the signatures expressed a shared view of Rome's authority is disputed.",
      "Weighing the first millennium: the record contains evidence that fits the Catholic reading (Rome intervening at Corinth and in Asia, receiving appeals, having its letters acclaimed at Chalcedon and at the Third Council of Constantinople, where the bishops declared that Peter had spoken through Pope Agatho, and grounding its authority in Peter) and evidence that fits the Orthodox reading less easily for Catholics (Cyprian's resistance, the rebuke of Victor, Nicaea's appeal to regional custom, the canons ranking sees by the cities' status, councils that examined papal letters, and the condemnation of a pope). There was no uninterrupted consensus on universal papal jurisdiction, and Catholic teaching does not need to claim one. It claims that the Petrine office existed from the beginning and that its exercise and understanding developed.",
      "Cyprian and Stephen: Cyprian wrote that Christ built the Church on Peter to show its unity (The Unity of the Church 4). That chapter survives in two forms. One gives all the apostles equal power while setting forth unity “as beginning from one”; the other speaks of a primacy given to Peter and of the chair of Peter, and the Catholic Encyclopedia reports that both forms were generally held to be Cyprian's own [cite:ce-cyprian]. Yet when Pope Stephen ruled that converts baptized by heretics should not be baptized again, Cyprian and the African bishops refused; Cyprian wrote of Stephen's “error,” and Firmilian of Caesarea mocked him for boasting of the succession from Peter (Letters 73, 74). The quarrel ended without resolution when Stephen died in 257, and the Church later accepted Stephen's position, which Augustine defended. Catholics read the episode as showing both Rome's claim and its contested reception; Orthodox and Protestant readers see in it evidence that the early Church did not accept universal papal jurisdiction.",
      "Leo and Chalcedon: Pope Leo the Great (440–461) taught that Peter's work continues in his successors (Sermon 3). At the Council of Chalcedon (451) the bishops acclaimed his letter on Christ: “Peter has spoken thus through Leo,” adding that Leo and Cyril taught the same. The same council's canon 28 gave Constantinople privileges next after Rome on the ground that it was the imperial city; Leo's legates protested, and Leo refused to accept the canon, insisting on the privileges set at Nicaea (Letters 104, 105). Catholics see Petrine authority recognized; Orthodox see a letter received because a council judged it orthodox, and note that the East kept canon 28.",
      "Gregory and the universal bishop: Pope Gregory the Great (590–604) rebuked the patriarch of Constantinople for calling himself “universal” bishop, and refused the title when it was offered to him: “my honour is the honour of the universal Church” (Register 5.18, 5.20, 8.30). He also wrote that the care of the whole Church was committed to Peter. Orthodox writers cite Gregory against later papal claims; the First Vatican Council quoted his words on honour to show that papal primacy strengthens the bishops rather than replacing them (Pastor Aeternus, ch. 3).",
      "The second millennium: from the eleventh century, the papacy's authority in the West grew greatly, while East and West drifted apart and finally divided; Gregory VII's Dictatus Papae (1075) shows how far some claims went. During the Great Western Schism, the Council of Constance (1414–1418) held that a general council has authority over the pope, a view later popes and councils rejected. The First Vatican Council (1870) defined the pope's primacy of jurisdiction and his infallibility; the joint Catholic–Orthodox commission notes that its teaching on the bishops was never completed because the council was interrupted by war (Alexandria 3.5). The Second Vatican Council placed that teaching within the college of bishops, which with its head shares supreme authority over the Church (Lumen Gentium 22).",
      "Evidence, exercise, interpretation, definition: historians distinguish what the sources show, how primacy was actually exercised, how it was interpreted, and what was finally defined. These are not the same, and primacy was not exercised in the same way in every century. Catholic teaching does not claim that the early bishops of Rome acted like modern popes, or that the Fathers used the terms of the First Vatican Council. It claims that the Petrine office existed from the beginning, and that its understanding and exercise developed.",
      "Origin and exercise: Catholic teaching distinguishes the origin of the Petrine office, which it holds comes from Christ, from the forms in which it has been exercised. The Congregation for the Doctrine of the Faith wrote in 1998 that “the immutable nature of the primacy of Peter's Successor has historically been expressed in different forms of exercise,” whose concrete contents depend in every age on the needs of the Church (The Primacy of the Successor of Peter 12), and it called issuing laws for the whole Church, setting up pastoral structures and approving religious institutes “more or less contingent” ways of carrying out this service (10). The 2024 study document reports that the dialogues have emphasized “the distinction between the theological essence and the historical contingency of primacy” (The Bishop of Rome 166). So the Papal States, the shape of the Roman Curia and medieval claims over kings are not what Catholics hold Christ willed, and Catholics may judge that some expansions of papal administration were mistakes.",
      "From the first millennium to 1870: the First Vatican Council presented its definitions as faithful to “the tradition received from the beginning of the christian faith” (Pastor Aeternus, ch. 4). Critics argue that the first millennium knew a primacy without universal jurisdiction, so 1870 added something new. Catholics apply the tests of development set out in “What is a dogma?”: whether the later teaching preserves the type of the earlier, follows from it, and was anticipated by early signs. The early signs are Rome's interventions, the appeals to it and the acclamation of its letters; the evidence against is the resistance of Cyprian, the rebuke of Victor, canon 28 and the Eastern reading of the councils. The joint commission called the question of how the teaching of the First and Second Vatican Councils on universal primacy should be understood “in the light of the ecclesial practice of the first millennium” a crucial one (Ravenna 45). It is not settled by either side's summary.",
      "Terms that matter: Christians who discuss primacy distinguish a primacy of honor, a place of first rank; a primacy of authority, a real role in maintaining unity and settling disputes; universal jurisdiction, ordinary and immediate power over every Church, as defined by the First Vatican Council; and conciliarity or synodality, the bishops' shared responsibility, exercised in councils. Catholic and Orthodox theologians in official dialogue agree that primacy and synodality depend on each other, and that Rome held the first place in the first millennium; they disagree about the bishop of Rome's prerogatives (Ravenna 41, 43; Chieti 15–16).",
      "The Orthodox case at its strongest: the Church is fully present in each local Church gathered around its bishop at the Eucharist, and all bishops share one sacramental order. Primacy is real at every level, but always within synodality. The Apostolic Canons, which the Moscow Patriarchate's 2013 statement cites, put it this way: “The bishops of every nation must acknowledge him who is first among them and account him as their head, and do nothing of consequence without his consent… But neither let him (who is the first) do anything without the consent of all” (canon 34). The order of the great sees rested on canons and custom: Nicaea's sixth canon appeals to custom; Constantinople and Chalcedon ranked sees by the standing of the cities. Councils, summoned by emperors, examined papal letters before receiving them, and one anathematized a pope. On this reading Rome's first place was real, but it was a primacy within communion, not jurisdiction over other Churches, and universal jurisdiction is a Western development of the second millennium. Orthodox Churches do not all describe primacy alike, as the Moscow and Constantinople statements show, and in dialogue the Orthodox have agreed that for them primacy is not merely honorific (Alexandria 5.1).",
      "An Orthodox bishop's account: Bishop Irenei of Richmond and Western Europe, writing as secretary for inter-Orthodox relations of the Russian Orthodox Church Outside of Russia, argues that every bishop shares equally in the one primacy of Christ, made present in the liturgy; that primacy beyond the diocese is an administrative arrangement resting on the agreement of the local Churches, and so can be changed by their consensus, as when the first place passed from Rome to Constantinople; and that at the council in Jerusalem the gathering was presided over by James, not Peter [cite:steenberg-primacy-identity]. He wrote against the Constantinopolitan view of the patriarch as “first without equals,” which shows that for some Orthodox the case against Roman jurisdiction is also a case against any comparable primacy within Orthodoxy. Catholics answer that a primacy which exists only by consensus cannot serve unity when the Churches disagree, which is when it is most needed; the Orthodox reply that the Holy Spirit, not one see, keeps the Church one.",
      "The Catholic response: Catholics accept much of this, including the interdependence of primacy and synodality and the fact that Rome's prerogatives were exercised differently in the first millennium. St. John Paul II recalled that for a whole millennium, when disagreements arose, “the Roman See acted by common consent as moderator” (Ut Unum Sint 95, quoting the Second Vatican Council). Catholics argue that the record also shows more than honour: Rome intervened in other regions, received appeals, had its doctrinal letters acclaimed by councils, and grounded its role in Peter rather than in the city's status, as Leo insisted against canon 28. They note that Apostolic Canon 34 describes a primacy with real authority at the regional level, and ask why a corresponding primacy at the universal level should be impossible; the joint commission agreed that “the fact of primacy at the universal level is accepted by both East and West,” while differing on how it is exercised and on its scriptural and theological foundations (Ravenna 43). Jimmy Akin, explaining why he did not become Orthodox, argues that once Peter is granted a real primacy among the apostles, it is hard to keep it a merely ceremonial one [cite:ca-why-not-orthodox-akin]. The decisive disagreement remains whether universal jurisdiction, as defined in 1870, is the legitimate development of the first millennium's primacy or something new.",
      "Why the same evidence is read differently: Catholics read the first millennium in the light of Peter's commission and of later definitions, and look for the seeds of what developed; the Orthodox read it in the light of the canons and conciliar practice, and look for the limits that were later passed. Each tradition's ecclesiology shapes what counts as normal and what counts as exceptional in the record. The 2024 study document of the Dicastery for Promoting Christian Unity reports that many dialogues recognize that the first millennium “should not be idealized nor simply re-created” (The Bishop of Rome 171) [cite:st-bishop-of-rome-2024].",
      "Dialogue documents: the Ravenna (2007), Chieti (2016) and Alexandria (2023) documents were agreed by the Joint International Commission for Theological Dialogue between the Catholic Church and the Orthodox Church. They are not binding doctrine for either side. Participation differed from meeting to meeting. At Ravenna (2007) the Moscow Patriarchate's delegation withdrew from the meeting over the presence of a delegation from the Estonian Orthodox Church associated with Constantinople [cite:oca-kishkovsky-ravenna], and Moscow later published its own critique of the document's section on universal primacy (2013). At Chieti (2016) every Orthodox Church except the Patriarchate of Bulgaria was represented, Moscow included, and the delegation of the Georgian Patriarchate recorded its disagreement with some paragraphs [cite:chieti-2016-communique]. At Alexandria (2023) ten Orthodox Churches were represented; the Patriarchates of Moscow, Antioch, Serbia and Bulgaria were not among them [cite:alexandria-2023-communique]. Alexandria concluded that for Roman Catholics synodality is not merely consultative, and for Orthodox primacy is not merely honorific (5.1). In 2024 the Dicastery for Promoting Christian Unity published a study document, The Bishop of Rome, summarizing these and other dialogues on the papacy.",
      "Other ancient Churches: the Oriental Orthodox Churches, the Coptic, Ethiopian, Eritrean, Syriac, Armenian and Malankara Churches, separated from both Rome and Constantinople after Chalcedon, and the Assyrian Church of the East separated earlier still. They are distinct from the Eastern Orthodox and from each other, and none accepts papal jurisdiction; the head of the Coptic Church himself bears the title Pope of Alexandria. Their views of primacy are described on their own pages, beginning with Oriental Orthodoxy.",
      "The Orthodox view continued: the dialogue's Chieti document records that in the West the bishop of Rome's primacy came to be understood, especially from the fourth century, with reference to Peter, and that this understanding was not adopted in the East, which read the Scriptures and the Fathers differently (Chieti 16).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "552–553", url: ccc("__P1L") },
        { paragraphs: "765", url: ccc("__P27") },
        { paragraphs: "880–887", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "Matthew 16:13–19", url: bible("matthew/16"), note: "Peter confesses Jesus as Messiah and Son of the living God; Jesus calls this a revelation from the Father, names him Rock, and promises to build his Church on that rock and give him the keys. The NABRE notes say Peter is made the rock, and that the promise of the keys is to Peter alone." },
        { passage: "Isaiah 22:15–25", url: bible("isaiah/22"), note: "An oracle in Hezekiah's reign: Shebna is removed as master of the palace, and Eliakim receives his robe, authority and the key of the house of David. The NABRE notes call the key a symbol of authority and add that Eliakim too later failed. Its use for Peter is Catholic interpretation of Matthew's background, not the oracle's own meaning." },
        { passage: "Luke 22:31–32", url: bible("luke/22"), note: "Satan has demanded to sift all the disciples (the Greek “you” is plural), but Jesus prays for Simon that his faith may not fail, and tells him, once he has turned back, to strengthen his brothers. The NABRE notes link this to Peter's leading role in the first half of Acts." },
        { passage: "John 21:15–17", url: bible("john/21"), note: "Three times the risen Jesus asks Peter whether he loves him and three times tells him to feed or tend his sheep. The NABRE notes read it as Peter's rehabilitation after his threefold denial and mention that the First Vatican Council cited it for Peter's role as shepherd of the whole flock." },
        { passage: "Acts 15:1–21", url: bible("acts/15"), note: "At the Jerusalem meeting Peter argues from the conversion of Cornelius that Gentiles need not be circumcised, and James, the leader of the Jerusalem church, proposes the decree. The NABRE notes suggest Luke may have combined two occasions. Catholics and others weigh Peter's and James's roles differently." },
        { passage: "Revelation 3:7", url: bible("revelation/3"), note: "The risen Christ speaks as the one who holds the key of David, who opens and no one shuts. It applies Isaiah 22:22 to Christ himself; Catholics answer that the king's keys can be entrusted to a steward without the king losing them." },
        { passage: "John 1:42", url: bible("john/1"), note: "When Andrew brings his brother to Jesus, Jesus says Simon will be called Cephas, which is translated Peter. It shows the Aramaic name behind the Greek, the same word as rock." },
        { passage: "Matthew 10:1–4", url: bible("matthew/10"), note: "Matthew lists the Twelve, naming Simon, called Peter, as first. The NABRE notes say the number recalls the twelve tribes of Israel, and that this is the only place Matthew calls them apostles, those who are sent." },
        { passage: "Galatians 2:1–14", url: bible("galatians/2"), note: "Paul describes his meeting with James, Cephas and John, the reputed pillars, and later rebuking Cephas at Antioch for withdrawing from table fellowship with Gentile believers. The NABRE notes describe this as Peter's inconsistency toward the gospel, not a dispute about doctrine." },
        { passage: "1 Peter 5:12–14", url: bible("1peter/5"), note: "The letter sends greetings from the chosen one at Babylon and from Mark. The NABRE notes explain that Babylon is a code name for Rome, as in Revelation, and that Mark was traditionally a disciple of Peter at Rome." },
        { passage: "Matthew 18:15–20", url: bible("matthew/18"), note: "Instructions for correcting a member who sins, ending with binding and loosing given to the disciples. The NABRE notes report that many scholars read this as extending to all what was given to Peter, while the different context suggests excommunication is meant here." },
      ],
      documents: ["lumen-gentium", "vatican-i-pastor-aeternus", "ut-unum-sint", "ravenna-document", "st-chieti-2016", "alexandria-2023", "st-cdf-primacy-1998", "st-bishop-of-rome-2024"],
    },
    resources: ["ca-peter-and-the-papacy", "ca-what-catholics-believe-about-the-pope", "akin-continuing-papacy", "ca-keys-of-david", "ignatius-romans", "video-pitre-papacy-keys", "video-ray-peter-rock-keys-chair", "video-barron-church-built-on-rock", "video-horn-heschmeyer-bishop-of-rome", "targum-isaiah-22", "paul-vi-audience-1968-06-26", "ce-cyprian", "clement-1-corinthians", "eusebius-church-history-2", "eusebius-church-history-5", "council-of-sardica", "cyprian-unity", "cyprian-letter-73", "firmilian-letter-74", "st-leo-sermon-3", "st-npnf-chalcedon", "leo-letter-104", "leo-letter-105", "gregory-register-5-18", "gregory-register-5-20", "gregory-register-8-30", "jerome-against-jovinianus-1", "jerome-letter-15", "augustine-letter-53", "augustine-tractate-john-124", "st-dictatus-papae", "bk-brown-peter-nt", "britannica-peter-interpretations", "zondervan-encyclopedia-peter", "britannica-peter-rome", "natgeo-peter-tomb", "oca-kishkovsky-ravenna", "chieti-2016-communique", "alexandria-2023-communique", "ce-peter", "ce-hormisdas", "tertullian-scorpiace", "eusebius-church-history-4", "st-npnf-nicaea", "st-npnf-constantinople", "apostolic-canons", "ca-why-not-orthodox-akin", "st-b16-peter-rock", "horn-papal-myths-peter", "heschmeyer-peter-rome", "keener-ivp-matthew-16", "steenberg-primacy-identity", "ce-apiarius", "african-code", "constantinople-iv-decrees", "lateran-iv-decrees", "florence-decrees"],
    related: ["what-is-the-pope", "papal-infallibility", "apostolic-succession", "catholic-and-orthodox-differences", "great-schism", "marks-of-the-church"],
    debate: {
      catholicPosition: {
        summary:
          "Jesus made Peter the rock and visible head of the apostles, giving him the keys of the kingdom. This primacy is a permanent office in the Church, continued in the bishop of Rome as Peter's successor, as defined by the First Vatican Council.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Christ alone is the head and foundation of the Church. Many Protestants read the “rock” of Matthew 16:18 as Peter's confession that Jesus is the Christ, or as Christ himself, and note that Paul calls Christ the only foundation (1 Corinthians 3:11). Even those who accept that Peter was a leader among the apostles deny that his role passed to the bishops of Rome. The Westminster Confession states: “There is no other head of the church but the Lord Jesus Christ. Nor can the pope of Rome, in any sense, be head thereof” (25.6).",
          variations:
            "Protestants agree in rejecting the papacy's claim to universal jurisdiction, but they differ on how to read Matthew 16 and on whether any ministry of unity is desirable. The Anglican Thirty-Nine Articles say that the Church of Rome has erred in matters of faith and that the bishop of Rome has no jurisdiction in England (Articles XIX, XXXVII); the Lutheran Smalcald Articles reject the pope's claim to be head of all Christendom by divine right (Part II, Article IV). Dialogue continues: the Lutheran–Catholic Joint Declaration lists ecclesial authority and ministry among questions still needing clarification (43), and St. John Paul II invited other Christians into dialogue on how the papal primacy is exercised (Ut Unum Sint 95–96).",
          arguments: [
            {
              id: "petros-and-petra",
              claim: "In Greek, Peter is “Petros” and rock is “petra”: different words, so Jesus built the Church on Peter's faith, not on Peter.",
              response:
                "Catholics reply that “Petros” is the masculine form of the word, used because it is a man's name, and that Jesus spoke Aramaic, in which Peter's name, Cephas (John 1:42), and “rock” are the same word. The Catechism also connects the rock with the faith Peter confessed: “Because of the faith he confessed Peter will remain the unshakeable rock of the Church” (CCC 552).",
              authority: "apologetic-argument",
              reply: { objection: "The Aramaic is a guess, since Matthew was written in Greek. And many Fathers read the rock as Peter's faith, or as Christ himself.", response: "The Aramaic is not only a guess: the New Testament itself calls Peter Kēphas, the Aramaic word for rock (John 1:42; Galatians 2:9). It is true that the Fathers read the rock in several ways, including Peter, his faith and Christ, and Catholics do not have to deny those readings; the Catechism itself links the rock with Peter's faith (CCC 552, 424). The Greek wordplay, Petros and petra, makes most sense if the rock is linked to Peter himself. Accepting that reading does not by itself settle the further question of successors, which is where much of the remaining disagreement lies." },
              standing: "Many scholars of different traditions now accept that the rock refers to Peter, or to Peter as the one who confesses the faith. Where they still disagree is whether Peter's role was meant to continue in successors, and whether it belongs to the bishop of Rome. Those are historical and theological questions, not ones the grammar of Matthew 16:18 can settle.",
              verses: ["Matthew 16:18"],
              ask: ["Peter is not the rock","Upon this rock","Petros petra"],
            },
            {
              id: "prominent-not-pope",
              claim: "Peter was the most prominent apostle, but prominence is not a papacy: he was a leader among the Twelve, not a pope.",
              response:
                "Catholics agree that prominence alone would not establish a papacy. The argument rests first on a distinctive commission, given to Peter personally: the name Rock and the keys (Matthew 16:18–19), the charge to strengthen his brothers (Luke 22:32) and to feed Christ's sheep (John 21:15–17). It rests then on the claim that this commission served a lasting need of the Church and so continued. Catholic teaching does not claim that Peter acted like a modern pope; it holds that the office originated with him and that its exercise developed (The Primacy of the Successor of Peter 12).",
              authority: "apologetic-argument",
              reply: { objection: "These commissions are Peter's foundational role and his restoration after the denials. Nothing in them makes an office.", response: "Catholics agree that the texts speak of Peter and contain no language of succession. They argue that the keys, against the background of Isaiah 22, signify an office of stewardship, and that strengthening the brothers and feeding the flock serve the Church's unity, a need that did not end with Peter. These are arguments from the purpose of the commission, not explicit statements, and Catholics also rely on the early Church's recognition of Rome to confirm them." },
              standing: "Peter's prominence is common ground. Whether his commission was an office, and whether it continued, is the real dispute, and the texts alone do not settle it for either side.",
              ask: ["Peter was a leader not a pope", "Peter was not the first pope"],
            },
            {
              id: "isaiah-22-no-succession",
              claim: "Isaiah 22 is about Eliakim in Hezekiah's court. Matthew never quotes it, and it says nothing about succession in the Church.",
              response:
                "Catholics agree that the oracle concerns its own time and is not a prophecy of the papacy, and that Matthew does not quote it. The argument is narrower: the keys of Matthew 16:19 probably allude to Isaiah 22:22, a judgment widely shared by scholars, and that allusion shows the kind of authority meant, a steward's office within a royal household that passes from one holder to another. That supports reading the keys as an office; it does not by itself prove succession, and Catholics use it as a supporting, typological argument.",
              authority: "apologetic-argument",
              reply: { objection: "Revelation 3:7 applies Isaiah's key of David to Christ himself, so the allusion points to Christ, not to Peter.", response: "In Revelation the risen Christ holds the key of David as the king. In Matthew he gives the keys of the kingdom of heaven to Peter. The two fit the same picture: in Isaiah the king's authority stays with the king, while the steward exercises it in his name. Catholics see no conflict between Christ holding the keys and entrusting them to a steward." },
              standing: "Many interpreters accept a likely allusion to Isaiah 22 in Matthew 16:19. Whether it implies a continuing office, and still more a Roman one, is disputed; at most it is one strand of a cumulative case.",
              verses: ["Isaiah 22:22"],
              ask: ["Isaiah 22 does not prove the papacy", "Eliakim and Peter"],
            },
            {
              id: "personal-commission",
              claim: "Whatever Peter received was personal to him, like his role as an eyewitness of the Resurrection. Scripture never speaks of a successor to Peter, and the apostles' unique role was not handed on.",
              response:
                "This is the strongest form of the objection. Catholics agree that some things were unique to Peter and the apostles: they were the chosen witnesses of the Resurrection and the Church's foundation, which cannot be handed on (CCC 860). The question is whether strengthening the brothers and shepherding the flock belong with that unique foundation or with the pastoral office the apostles did hand on, as 1 Clement 42 and 44 describe. Catholics argue the latter, because these tasks serve the Church's unity, which must be kept for as long as the Church lasts. Scripture does not name a successor to Peter, and the Catholic case does not claim it does; it is cumulative.",
              authority: "apologetic-argument",
              reply: { objection: "Then the argument rests on inference and later history, not on revelation. The joint Catholic–Orthodox commission itself records that Rome's primacy came to be understood with reference to Peter in the West especially from the fourth century (Chieti 16).", response: "Catholics grant that the theology of Petrine succession was worked out over time, as other doctrines were. But Rome's link with Peter is attested much earlier (1 Clement 5; Ignatius, Romans 4; Dionysius of Corinth; Irenaeus), and in the third century Pope Stephen already appealed to his succession from Peter, to Firmilian's scorn (Letter 74). Catholics hold that Tradition, not Scripture alone, carries the Church's understanding of what Christ instituted; critics who reject that premise will not find the inference compelling." },
              standing: "No text states that Peter's commission was to pass to successors, and none states that it was not. The answer depends on how one reads the purpose of the commission and on how much weight is given to the early Church's understanding of it, which is where Catholics, Orthodox and Protestants differ most.",
              ask: ["Peter's authority was personal", "Peter's role was not transferable", "The apostles had no successors"],
            },
            {
              id: "rome-not-jurisdiction",
              claim: "Even if Peter died in Rome, that proves nothing about universal jurisdiction. Paul died there too, and Peter had worked in Jerusalem and Antioch first.",
              response:
                "Catholics agree that Peter's presence and death in Rome do not by themselves establish any papal claim. They establish that the Roman church could claim Peter, with Paul, as one of its apostolic founders, as Irenaeus says. The argument for Rome's primacy depends on further claims: that Peter's role continued, and that it came to be recognized as belonging to the church where he finished his ministry. Rome's association with both apostles was part of its standing in the early Church, and Catholic tradition honours them together.",
              authority: "apologetic-argument",
              standing: "The historical case for Peter's death in Rome is strong; the step from that fact to universal jurisdiction is theological and depends on the rest of the cumulative argument.",
              ask: ["Peter in Rome does not prove the papacy"],
            },
            {
              id: "christ-the-only-foundation",
              claim: "Christ is the only foundation (1 Corinthians 3:11); calling Peter the rock takes Christ's place.",
              response:
                "Scripture uses foundation imagery in more than one way: the Church is also built on the foundation of the apostles and prophets, with Christ Jesus himself as the cornerstone (Ephesians 2:20). Catholics see Peter's role as a ministry entirely dependent on Christ, who remains the “living Stone” (CCC 552).",
              authority: "apologetic-argument",
              verses: ["1 Corinthians 3:11"],
              reply: { objection: "Ephesians 2:20 calls the apostles together the foundation, not Peter alone, so it supports a shared apostolic foundation rather than a Petrine one.", response: "Catholics agree that the whole apostolic college is the Church's foundation and that Christ is its cornerstone. The point of the verse is that Scripture can call human beings foundations without taking Christ's place; whether one of them had a distinctive role is argued from Matthew 16, Luke 22 and John 21, not from this verse." },
              standing: "All Christians agree that Christ is the one foundation in the primary sense. The dispute is not whether Peter replaces Christ, which no one claims, but whether Christ gave Peter a dependent role of his own.",
            },
            {
              id: "no-successors",
              claim: "Nothing in Scripture says Peter's role would be passed on, or that it belongs to the bishop of Rome.",
              response:
                "Catholics point to the succession of the royal steward in Isaiah 22, to Christ's promise that the Church would last, and to early writers such as Irenaeus, who traced the succession of the bishops of Rome, and Cyprian, who saw in Peter the origin of the Church's unity (Against Heresies 3.3; The Unity of the Church 4). The historical argument is debated, as the Ravenna Document acknowledges.",
              authority: "apologetic-argument",
              reply: { objection: "Isaiah 22 is only an analogy, and Irenaeus's lists show a succession of teachers, not of rulers. Cyprian also insisted that all bishops share one episcopate.", response: "Catholics agree that Isaiah 22 is an analogy that the keys recall, not a proof. The argument is cumulative: Christ gives Peter a role for the Church's foundation; the Church was meant to last; and the church of Rome soon held a recognized standing, writing to correct Corinth in about 96 (1 Clement) and being greeted by Ignatius as presiding in love (Romans, greeting). Cyprian did teach that all bishops share one episcopate, yet he also saw in the chair of Peter the origin of unity (The Unity of the Church 4), and he disputed with Rome. The evidence points to a primacy whose form developed." },
              standing: "The early sources show Rome's special standing, its link with Peter and Paul, and appeals to its judgment, and they also show resistance to it. They do not settle whether that standing was a primacy of jurisdiction over the whole Church. The Catholic–Orthodox commission recorded that this was understood in different ways even in the first millennium (Ravenna 41), and it remains the central disagreement.",
              ask: ["Peter had no successors","Where does the Bible say the pope succeeds Peter"],
            },
            {
              id: "one-among-equals",
              claim: "Peter was only one apostle among equals; James, Cephas and John were all called pillars (Galatians 2:9).",
              response:
                "Catholics agree that all the apostles shared one apostolic office, and that bishops are not delegates of the pope (CCC 880, 895). The question is whether one among them was also given a distinct role of strengthening and shepherding the others; Catholics see it in Luke 22:32, John 21:15–17 and Peter's place first in every list. St. Jerome held both together: the Church is founded on all the apostles, yet one is chosen as head “so that when a head has been appointed, there may be no occasion for schism” (Against Jovinianus 1.26).",
              authority: "apologetic-argument",
              reply: { objection: "Galatians 2:9 lists James first among the pillars, which hardly suggests that Peter was above the others.", response: "In Galatians 2:9 James is named first, and in the context of Jerusalem he led that church. Catholics answer that local leadership in Jerusalem and Peter's role among the Twelve are different questions, and that Paul in the same letter went up to Jerusalem to visit Cephas specifically (Galatians 1:18). The order of names varies; Peter is first in every list of the Twelve, and, as Trent Horn notes, Judas is always last, which suggests that the lists of the Twelve are not in random order." },
              standing: "All agree that the apostles shared one office and that Peter was prominent among them. Whether that prominence included a distinct authority over the others is the point in dispute, and the New Testament texts can be read either way.",
            },
            {
              id: "binding-given-to-all",
              claim: "In Matthew 18:18 Jesus gives the power to bind and loose to all the disciples, so Matthew 16 gives Peter nothing special.",
              response:
                "Catholic teaching agrees that binding and loosing was also given to the college of apostles united with its head (CCC 881; Lumen Gentium 22). The keys, however, are promised to Peter alone. The NABRE notes report both readings: many scholars think Matthew 18:18 extends to all what was given to Peter, while the different context suggests that 18:18 concerns excommunication; either way, they note, the promise of the keys is to Peter alone.",
              authority: "apologetic-argument",
              verses: ["Matthew 18:18"],
              reply: { objection: "If the others received binding and loosing too, the keys add nothing; they are simply another image for the same authority.", response: "The keys and binding and loosing are linked in Matthew 16:19, but the keys, in the background of Isaiah 22, signify the steward's office over the household, which Matthew 18 does not mention. Catholics read Matthew 16 as giving Peter the authority the others share together with a particular stewardship. That the keys add something is an interpretation, though one that many scholars share." },
              standing: "That the apostles together received binding and loosing is common ground. Whether the keys mark a distinct role for Peter or are another image for the shared authority is still debated.",
            },
            {
              id: "paul-rebuked-peter",
              claim: "Paul rebuked Peter publicly at Antioch (Galatians 2:11–14), which shows Peter had no authority over the other apostles.",
              response:
                "The incident concerned Peter's conduct, withdrawing from table fellowship with Gentile believers under pressure, not a teaching; Paul accuses him of acting against the truth of the gospel he himself held. Catholics agree that a pope can act wrongly and be rightly corrected. The same letter says Paul went to Jerusalem to visit Cephas and stayed with him fifteen days (Galatians 1:18).",
              authority: "apologetic-argument",
              verses: ["Galatians 2:11"],
              reply: { objection: "If Peter could be publicly wrong on a matter touching the truth of the gospel, he was not a guarantor of the faith.", response: "Paul says Peter's conduct was not in step with the truth of the gospel, while assuming that Peter knew that truth; Peter had himself defended the Gentiles' freedom (Acts 10–11; 15:7–11). Catholic teaching never claimed that Peter or his successors cannot act wrongly, or that they may not be corrected; it limits infallibility to solemn definitions. The episode shows a fallible leader corrected by a fellow apostle, which Catholics accept. Trent Horn adds that Paul himself made a prudential accommodation to the same Jewish-Christian sensitivities when he had Timothy circumcised (Acts 16:1–3), and that such an accommodation did not cancel Paul's authority either." },
              standing: "All agree that Paul rightly corrected Peter's conduct at Antioch. It counts against a Petrine primacy only if that primacy is taken to mean that Peter could not err in conduct, which Catholic teaching does not claim.",
            },
            {
              id: "james-presided",
              claim: "James, not Peter, presided at the council of Jerusalem and gave the decision (Acts 15:13–21).",
              response:
                "Acts presents Peter speaking first on the principle, from his experience with Cornelius, after which the assembly fell silent; James, the leader of the Jerusalem church, then proposed the practical decree (Acts 15:7–21). Catholics see a council acting together, in which Peter's word on the question of faith was decisive and the local leader's role was respected. The narrative is brief, and the NABRE notes suggest it may combine two occasions, so both readings are interpretations.",
              authority: "apologetic-argument",
              verses: ["Acts 15:13–21"],
              reply: { objection: "James says “my judgment is” and the decree follows his words, so he decided, not Peter.", response: "James's proposal is adopted, and as leader of the Jerusalem church he plainly had authority there. Catholics answer that the decree is issued in the name of the apostles and elders with the whole church (Acts 15:22–23), that James built on Peter's speech, and that the council acts as a body. The text supports a collegial decision in which both men had leading roles; it does not settle which of them had the higher office." },
              standing: "Acts shows Peter speaking decisively on the principle and James proposing the decree. Each side reads one role as more significant; the brief narrative does not settle it.",
            },
            {
              id: "never-called-pope",
              claim: "Scripture never calls Peter “pope” or bishop of Rome.",
              response:
                "That is true. “Pope,” meaning father, became a title of the bishops of Rome later, and was also used of other bishops; the patriarch of the Coptic Church is still called Pope of Alexandria. Catholics do not claim the title is biblical; they claim the office is: what Christ gave Peter, continued in his successors. Other words used to state Christian belief, such as “Trinity,” are also later than Scripture.",
              authority: "apologetic-argument",
              standing: "The point about the title is true and is conceded. The real question is whether Peter's role is an office that continues, which the absence of the title neither proves nor disproves.",
            },
            {
              id: "peter-in-rome",
              claim: "It is uncertain that Peter was ever in Rome.",
              response:
                "The New Testament does not narrate it, but 1 Peter is sent from “Babylon,” a code name for Rome (1 Peter 5:13), and 1 Clement (about 96), Ignatius (about 110), Irenaeus (about 180) and Gaius (about 200) all connect Peter with Rome (1 Clement 5; Ignatius, Romans 4; Against Heresies 3.3; Eusebius, Church History 2.25). On the strength of these sources many scholars accept that Peter was martyred in Rome under Nero; whether he founded the Roman church or served as its first bishop is disputed, and archaeology has not settled where he was buried.",
              authority: "apologetic-argument",
              reply: { objection: "Early writers wanted an apostolic founder for their church, so Roman claims about Peter may be legend.", response: "The witnesses come from different places: Clement writes from Rome, Ignatius from Antioch, Dionysius from Corinth, Irenaeus from Gaul, Tertullian from Africa, and no rival tradition places Peter's death elsewhere. Joe Heschmeyer presses the point: the testimony comes from seemingly independent churches, at Antioch, Corinth and Rome, within living memory of the apostles, and no ancient source offers a rival account of where Peter died. That favours a real memory of his presence and death in Rome. Claims about his founding the church or holding its episcopate are later and less secure, as the paragraphs above explain." },
              standing: "Many historians accept that Peter died in Rome under Nero. His role in leading the Roman church and the identification of his grave remain uncertain, and his presence there does not by itself establish any later papal claim.",
            },
            {
              id: "later-titles",
              claim: "Even if Peter led the apostles, later papal claims to universal power grew out of medieval politics, not the Gospel.",
              response:
                "Catholics agree that papal authority was at times exercised in worldly and excessive ways, and that much in medieval claims was never defined as doctrine. What was defined in 1870 is the pope's primacy and infallibility; the Second Vatican Council set it within the college of bishops (Lumen Gentium 22), and the Congregation for the Doctrine of the Faith stresses that the pope is subject to the word of God and “does not make arbitrary decisions” (The Primacy of the Successor of Peter 7). Whether the defined doctrine is a legitimate development is the real question, and it remains under dialogue.",
              authority: "apologetic-argument",
              standing: "Catholics and their critics agree that papal claims and administration grew greatly in the Middle Ages and that much of this was contingent. They disagree on whether the core defined in 1870 is the development of something present from the beginning.",
            },
          ],
          sources: ["westminster-confession", "st-thirty-nine-articles", "smalcald-articles-2-4"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Orthodox Christians honor Peter as the first of the apostles and agree that in the first millennium the bishop of Rome held the first place among the Churches. They deny that this was a primacy of universal jurisdiction. In the words of the Orthodox Church in America, the early councils, “while acknowledging the Pope as the ‘first among equals,’ in no way envision the Bishop of Rome's ‘primacy of honor’ as a ‘supremacy of jurisdiction.’” From the Orthodox perspective, papal claims to jurisdiction over all the Churches were the chief cause of the separation of East and West.",
          variations:
            "Orthodox Churches agree in rejecting papal supremacy but describe primacy among themselves differently. In an official position prepared at the request of its Holy Synod (2013), the Moscow Patriarchate holds that the primacy of honour once held by Rome passed to the Patriarch of Constantinople “as the first among equal Primates of Local Orthodox Churches,” carrying no powers of governance over the whole Church, and it disagreed with the Ravenna Document's section on primacy at the universal level. In January 2014, Metropolitan Elpidophoros of Bursa, a hierarch of the Ecumenical Patriarchate and professor of theology, replied that the Ecumenical Patriarch is “first without equals” (primus sine paribus). Each text speaks from one Church's side of a continuing disagreement, not for all Orthodoxy. The joint commission's Chieti document (2016) records that the Western understanding of Rome's primacy with reference to Peter “was not adopted in the East” (16), and its Alexandria document (2023) concludes that for Roman Catholics synodality is not merely consultative and for Orthodox primacy is not merely honorific (5.1). These dialogue texts are not binding on either Church.",
          arguments: [
            {
              id: "primacy-of-honor",
              claim: "The early Church knew a primacy of honor, not of jurisdiction; the councils' canons give the bishop of Rome no authority over other Churches.",
              response:
                "Catholics and Orthodox agree that Rome held the first place in the first millennium. The joint commission records that they disagree on how to interpret the evidence about the bishop of Rome's prerogatives, which was already understood in different ways during the first thousand years (Ravenna 41). Both sides cite the Council of Chalcedon (451): an Orthodox account records that the bishops cried out at the reading of Pope Leo's letter, “Peter has spoken through Leo!”, and adds that the letter “was not the last word” but was examined by the council. Catholics see there a recognized Petrine authority; Orthodox see conciliar reception.",
              authority: "apologetic-argument",
              standing: "Catholics and Orthodox agree on a primacy of Rome in the first millennium; they disagree on what it included. Both can cite councils, popes and Fathers, and both must explain evidence that fits the other's reading less easily, such as Rome's appellate role at Sardica or the twenty-eighth canon of Chalcedon. The question is open in dialogue.",
              reply: { objection: "Rome's place was set by canons that ranked sees by their cities, and councils examined Rome's letters. That is a primacy of honour within a conciliar Church, not jurisdiction.", response: "Catholics answer that the canons ranked sees within regions and did not address the universal Church, that Rome itself grounded its role in Peter, and that councils acclaimed papal letters as Peter's voice as well as examining them. Orthodox writers answer that acclamation followed examination. The record contains both, and each tradition treats one side of it as decisive." },
            },
            {
              id: "christ-alone-is-head",
              claim: "Christ alone is the head of the Church; its unity comes from the one faith and the one Eucharist, not from one bishop's jurisdiction.",
              response:
                "Catholics agree that Christ is the head of the Church and that the Eucharist makes the Church. They hold that Christ also gave the Church a visible principle of unity in Peter and his successors (CCC 882). St. John Paul II acknowledged the difficulties the papacy has caused other Christians and committed himself to seeking a way of exercising the primacy that gives up nothing essential to its mission yet is open to a new situation (Ut Unum Sint 95).",
              authority: "doctrine",
              standing: "Both sides agree that Christ is the head of the Church and that the Eucharist builds it up. They disagree on whether Christ also willed a visible ministry of unity at the universal level, held by one bishop.",
            },
            {
              id: "universal-bishop",
              claim: "Pope Gregory the Great himself rejected the title “universal bishop,” which condemns the later papacy.",
              response:
                "Gregory rejected the title because it seemed to make one bishop the only true bishop and the others not; he wrote that his honour was “the honour of the universal Church” and the strength of his brothers (Register 8.30). Yet he also wrote that the care of the whole Church was committed to Peter (Register 5.20). The First Vatican Council quoted Gregory to show that papal primacy supports the bishops' own authority rather than replacing it (Pastor Aeternus, ch. 3). Orthodox readers see in Gregory a stronger rejection of later claims.",
              authority: "apologetic-argument",
              reply: { objection: "If Gregory called the title “universal” proud and dangerous, later popes who claimed universal jurisdiction contradicted him.", response: "Gregory objected to a title that would make one bishop the only bishop and the others not. The First Vatican Council quoted him against that very reading, teaching that papal primacy does not replace the bishops' own ordinary power (Pastor Aeternus, ch. 3). Whether later claims respected the line Gregory drew is a fair question for each period; Catholics hold that the defined doctrine does." },
              standing: "Gregory's letters are cited by both sides with reason: he rejected the title “universal” and also held that the care of the whole Church was committed to Peter. How the two fit together is still discussed.",
            },
            {
              id: "councils-over-popes",
              claim: "Ecumenical councils judged popes. Chalcedon examined Leo's letter before accepting it, the Third Council of Constantinople anathematized Pope Honorius, and the Council of Constance declared that a council holds its power immediately from Christ.",
              response:
                "The councils did examine papal letters, and one condemned a pope. Catholics answer that examining a letter to confirm its agreement with the faith is not authority over its author, and that the same councils acclaimed papal letters as Peter's voice: “Peter has spoken thus through Leo” at Chalcedon, and “Peter spoke through Agatho” at the Third Council of Constantinople. Honorius's condemnation was confirmed by Pope Leo II, so it was not imposed against Rome. Constance met to end a schism among rival claimants; its decree Haec Sancta (1415) has been debated ever since, and the First Vatican Council rejected appeals from a pope's judgment to a council “as if this were an authority superior to the Roman pontiff” (Pastor Aeternus, ch. 3). In Catholic teaching a council is never ecumenical “unless it is confirmed or at least accepted as such by the successor of Peter” (Lumen Gentium 22).",
              authority: "apologetic-argument",
              reply: { objection: "Requiring papal confirmation assumes the papal claim. In the first millennium a council became ecumenical by its reception in the whole Church, including the other patriarchs, not by Rome's confirmation alone.", response: "Catholics agree that reception by the Churches mattered in the first millennium and that Rome's confirmation was part of a wider process. They argue that Rome's agreement was treated as indispensable in a way that no other single see's was, while the Orthodox point to councils that overrode Roman wishes, such as canon 28. Each side reads the councils through its own ecclesiology, which is why the joint commission left the matter for further study (Ravenna 45)." },
              standing: "The facts are shared: councils examined papal letters, acclaimed some, condemned one pope, and in one crisis claimed authority over rival claimants. Whether this shows conciliar authority over the pope or the pope's authority received in council is the core disagreement.",
              ask: ["Councils are above the pope", "Conciliarism"],
            },
            {
              id: "first-millennium",
              claim: "Orthodox ecclesiology fits the first millennium better. Rome's primacy rested on canons and custom; Nicaea treated Rome as one regional centre; Constantinople and Chalcedon ranked sees by the cities' status; and universal jurisdiction appears only in the second millennium.",
              response:
                "Catholics grant that the first millennium did not know the exercise of papal authority defined in 1870, and that Rome's prerogatives were understood in different ways (Ravenna 41). They argue that it nevertheless shows more than honour: Rome intervened beyond its region, received appeals (Sardica, canons 3–5), had its doctrinal letters acclaimed by councils, and required Eastern bishops to profess its unfailing faith to end a schism (the Formula of Hormisdas, 519). The canons that ranked sees by their cities were resisted by Rome, which grounded its role in Peter. The joint commission agreed that East and West both accept the fact of primacy at the universal level, while differing on its exercise and its foundations (Ravenna 43).",
              authority: "apologetic-argument",
              reply: { objection: "Those episodes are exceptions, made in crises and often resisted; the ordinary life of the Church was synodal, and Rome's interventions were accepted only when they agreed with the faith.", response: "Catholics answer that the Petrine office was exercised chiefly in crises, which is when a ministry of unity is needed, and that its reception when it agreed with the faith is what Catholics would expect of a ministry that serves the faith rather than inventing it. The disagreement is whether those crises reveal a standing authority or occasional deference." },
              standing: "Catholics and Orthodox agree on Rome's first place in the first millennium and on the interdependence of primacy and synodality. They disagree on whether universal jurisdiction is a development of that primacy or a departure from it; the dialogue has narrowed the question but not settled it.",
              ask: ["The early Church was Orthodox", "First among equals", "Primacy of honor not jurisdiction"],
            },
          ],
          sources: ["oca-qa-pope-unity", "oca-great-schism", "mospat-primacy-2013", "first-without-equals", "apostolic-canons"],
        },
      ],
      fathers: [
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book 3, Chapter 3 (c. 180)",
          note: "Lists the bishops of Rome in succession from the apostles Peter and Paul as a witness to apostolic teaching, and says that every Church must agree with the church of Rome “on account of its preeminent authority.” The passage survives only in Latin (potiorem principalitatem), and scholars debate what kind of authority the phrase means.",
          url: "https://www.newadvent.org/fathers/0103303.htm",
        },
        {
          name: "St. Ignatius of Antioch",
          work: "Letter to the Romans, greeting (about 110)",
          note: "Greets the church of Rome as the one that “presides in the place of the region of the Romans” and “presides over love.” Ignatius does not mention a bishop of Rome; whether the phrase implies a primacy among the churches is debated.",
          url: "https://www.newadvent.org/fathers/0107.htm",
        },
        {
          name: "St. Cyprian of Carthage",
          work: "The Unity of the Church, Chapter 4 (c. 251)",
          note: "Quotes Matthew 16:18–19 and John 21 and says Christ gave all the apostles equal power while setting forth unity “as beginning from one.” A second form of the chapter speaks of a primacy given to Peter; Cyprian also resisted Pope Stephen over baptism by heretics.",
          url: "https://www.newadvent.org/fathers/050701.htm",
        },
        {
          name: "St. Clement of Rome",
          work: "Letter to the Corinthians, Chapters 1, 5, 44 and 63 (c. 96)",
          note: "The church of Rome writes to restore presbyters removed at Corinth and asks to be obeyed as speaking through the Holy Spirit; it recalls Peter's martyrdom. The letter names no author or bishop; whether it shows Roman authority or brotherly concern is debated.",
          url: "https://www.newadvent.org/fathers/1010.htm",
        },
        {
          name: "St. Dionysius of Corinth",
          work: "Letter to the Romans, quoted in Eusebius, Church History 2.25 and 4.23 (c. 170)",
          note: "Writes that Peter and Paul planted and taught at Corinth and in Italy and suffered martyrdom at the same time, and that the Corinthians still read Clement's letter in church.",
          url: "https://www.newadvent.org/fathers/250102.htm",
          limits: "Shows an early tradition of Peter's work and death in Rome and of the Roman letter's standing at Corinth; it says nothing about a Roman bishop's jurisdiction.",
        },
        {
          name: "Hegesippus",
          work: "Memoirs, quoted in Eusebius, Church History 4.22 (c. 180)",
          note: "Visited Rome under Anicetus and reports that in every succession and every city the same doctrine is held.",
          url: "https://www.newadvent.org/fathers/250104.htm",
          limits: "A witness to succession as a guarantee of teaching, not to the primacy of the Roman see.",
        },
        {
          name: "Tertullian",
          work: "The Prescription Against Heretics, Chapter 36 (c. 200)",
          note: "Calls the church of Rome happy because the apostles poured out their doctrine there with their blood, and Peter suffered a death like his Lord's.",
          url: "https://www.newadvent.org/fathers/0311.htm",
        },
        {
          name: "St. Jerome",
          work: "Letter 15, to Pope Damasus (c. 376)",
          note: "Caught in a dispute at Antioch, Jerome writes that he communicates with the chair of Peter, which he calls the rock on which the Church is built.",
          url: "https://www.newadvent.org/fathers/3001015.htm",
        },
        {
          name: "St. Augustine",
          work: "Letter 53 (c. 400)",
          note: "Lists the bishops of Rome in succession from Peter to Anastasius to show the Donatists that their party has no place in that line. Elsewhere he reads the rock as Christ, whom Peter confessed, while saying the Church received the keys in Peter's person (Tractates on John 124.5); his writings support more than one reading.",
          url: "https://www.newadvent.org/fathers/1102053.htm",
        },
        {
          name: "St. Leo the Great",
          work: "Sermon 3 (c. 440s)",
          note: "Teaches that Peter has not abandoned the helm of the Church and that his work continues in his successors.",
          url: "https://www.newadvent.org/fathers/360303.htm",
        },
        {
          name: "St. Gregory the Great",
          work: "Register, Book 8, Letter 30 (598)",
          note: "Refuses to be called “universal pope,” saying his honour is the honour of the universal Church and the strength of his brothers. Catholics and Orthodox read his position differently.",
          url: "https://www.newadvent.org/fathers/360208030.htm",
        },
      ],
    },
  },
  {
    slug: "papal-infallibility",
    core: 2,
    title: "Papal Infallibility",
    question: "What is papal infallibility?",
    alsoKnownAs: ["Ex cathedra", "Infallibility", "Infallible papal teaching", "Pastor Aeternus"],
    category: "church",
    keywords: ["papal infallibility", "is the pope infallible", "can the pope make mistakes", "ex cathedra", "infallible", "does the pope sin", "First Vatican Council", "Vatican I", "how many infallible statements", "Immaculate Conception", "Assumption", "Honorius", "Pope Honorius", "John XXII", "Liberius", "has a pope taught heresy", "can the pope be wrong", "impeccability", "Vigilius", "Three Chapters", "Western Schism", "Avignon", "antipope", "Galileo", "Constance", "Haec Sancta", "universal jurisdiction", "ordinary and universal magisterium", "religious submission of mind and will", "bad popes", "Alexander VI"],
    summary:
      "Papal infallibility does not mean the pope cannot sin or never makes mistakes. It means that when the pope, as shepherd and teacher of all Christians, solemnly defines a doctrine of faith or morals to be held by the whole Church, the Holy Spirit protects that definition from error. Such definitions are rare. The same gift belongs to the bishops together with the pope, especially in an ecumenical council.",
    explanation: [
      "The definition: the First Vatican Council (1870) defined that when the Roman pontiff speaks ex cathedra, that is, when in his office as shepherd and teacher of all Christians he defines a doctrine of faith or morals to be held by the whole Church, he possesses the infallibility Christ willed his Church to have. This is a defined dogma (Pastor Aeternus, ch. 4; CCC 891).",
      "What it is not: it is not sinlessness, not inspiration, and not a power to invent new teaching. The Council said the Holy Spirit was promised to Peter's successors “not so that they might, by his revelation, make known some new doctrine, but that, by his assistance, they might religiously guard and faithfully expound the revelation or deposit of faith transmitted by the apostles.” Most papal teaching is not infallible, though Catholics owe it “religious assent” (CCC 892).",
      "Part of a larger gift: Christ willed to give his whole Church a share in his own infallibility, so that the People of God “unfailingly adheres” to the faith (CCC 889). The bishops united with the pope also teach infallibly when they define a doctrine together, above all in an ecumenical council, or when, dispersed throughout the world, they agree on a doctrine to be held definitively (CCC 891; Lumen Gentium 25). How doctrines are classified is explained in “What is a dogma?”",
      "Examples: the two clearest papal definitions are the Immaculate Conception (1854) and the Assumption of Mary (1950) (CCC 491, 966).",
      "Scripture: Catholics see the basis in Christ's prayer that Peter's faith would not fail (Luke 22:32), his promise that the Spirit would guide the apostles into all the truth (John 16:13), and the Church as the pillar and bulwark of the truth (1 Timothy 3:15).",
      "Other Christians: the Orthodox Churches and most Protestant churches do not accept papal infallibility. Their views and the Catholic responses are set out below.",
      "The conditions: the First Vatican Council's definition contains specific conditions. The pope must speak ex cathedra, that is, in the exercise of his office as shepherd and teacher of all Christians and by his supreme apostolic authority; he must define a doctrine; the doctrine must concern faith or morals; and it must be one to be held by the whole Church (Pastor Aeternus, ch. 4). If any condition is missing, the statement is not an infallible papal definition, however much respect it deserves.",
      "What the First Vatican Council defined: Pastor Aeternus (1870) defined two things. First, the primacy: that the Roman pontiff has not merely an office of supervision and guidance but “the full and supreme power of jurisdiction over the whole church,” in discipline and government as well as in faith and morals, a power “ordinary and immediate both over all and each of the churches and over all and each of the pastors and faithful” (ch. 3). The same chapter states that this power “by no means detracts from that ordinary and immediate power of episcopal jurisdiction” by which bishops govern their own flocks, and it rejects appeals from the pope's judgments to an ecumenical council “as if this were an authority superior to the Roman pontiff.” Second, infallibility, under the conditions above, adding that such definitions are irreformable “of themselves, and not by the consent of the church” (ch. 4).",
      "What it did not define: the council did not teach that the pope is inspired, sinless or all-knowing; that everything he teaches is infallible; that he may make known new doctrine; that he governs each diocese in place of its bishop; or which earlier papal acts were ex cathedra. It did not complete its teaching on the bishops, because the council was suspended in 1870; the Second Vatican Council took that up (Lumen Gentium, chapter 3). The phrase “not by the consent of the church” excludes a juridical requirement that the Church ratify a definition before it binds; it does not set the pope apart from the Church's faith, since a definition expresses the faith already handed down, and the Second Vatican Council adds that “the assent of the Church can never be wanting” to such definitions (Lumen Gentium 25).",
      "The pope, the bishops and councils: the Second Vatican Council teaches that the college of bishops “is also the subject of supreme and full power over the universal Church, provided we understand this body together with its head the Roman Pontiff and never without this head” (Lumen Gentium 22). That power is exercised solemnly in an ecumenical council, and “a council is never ecumenical unless it is confirmed or at least accepted as such by the successor of Peter” (22). Bishops “are not to be regarded as vicars of the Roman Pontiffs, for they exercise an authority that is proper to them” (27). Catholic teaching thus holds together two things that its critics often see as competing: a supreme power of the pope, and a supreme power of the college with him.",
      "Kinds of papal teaching: a pope teaches in different ways, and they call for different responses, matching the three kinds of assent explained in “Who teaches with authority in the Church?”. A solemn ex cathedra definition of a revealed truth calls for the assent of faith. A doctrine that the pope confirms as to be held definitively, often one already taught by the ordinary and universal Magisterium, is to be firmly accepted and held. His ordinary authoritative teaching calls for the “religious submission of mind and will” that Lumen Gentium 25 describes, according to his manifest mind and will, shown “from the character of the documents, from his frequent repetition of the same doctrine, or from his manner of speaking.” Prudential judgments and disciplinary decisions are different again: they call for respect and, where they are laws, obedience, but they are not teaching to be believed. The ordinary and universal Magisterium is not the pope's alone: it is the bishops' agreement, in communion with him, that a doctrine is to be held definitively (Lumen Gentium 25).",
      "Not inspiration or omniscience: inspiration means that God is the author of a text, which the Church claims only for Scripture (Dei Verbum 11). Infallibility is a protection from error in a definition, not a source of new knowledge: it does not make a pope wise in every matter, guarantee that a definition is the best possible statement of a truth, or ensure that it was made at the best time. The First Vatican Council says the Spirit was promised to Peter's successors “not so that they might, by his revelation, make known some new doctrine, but that, by his assistance, they might religiously guard and faithfully expound” the deposit of faith (ch. 4).",
      "Not impeccability: infallibility concerns certain acts of teaching, not a pope's conduct. A pope can sin, govern badly, make poor appointments, hold mistaken private opinions, and misjudge political or scientific questions. Popes go to Confession like other Catholics. Their ordinary teaching, which is not infallible, still calls for “religious submission of mind and will” (Lumen Gentium 25), and the Church distinguishes such teaching from prudential judgments on practical matters (see “Who teaches with authority in the Church?”).",
      "Common misunderstandings: infallibility does not mean that popes cannot sin; that everything a pope says or writes is infallible; that a pope can reveal new doctrine, since the Holy Spirit was promised to Peter's successors not to make known new doctrine but to guard and explain the deposit of faith (Pastor Aeternus, ch. 4); that a pope's political opinions bind Catholics as dogma; or that popes have never been wrong. The hard cases below show why the conditions matter.",
      "Honorius: Pope Honorius I (625–638), answering Patriarch Sergius of Constantinople, wrote approvingly of speaking of one will in Christ, a position later condemned as Monothelitism. The Third Council of Constantinople (680–681) anathematized “Honorius who was some time Pope of Old Rome” by name, together with Sergius and others, and Pope Leo II, confirming the council, condemned Honorius for failing to uphold the apostolic tradition and allowing its purity to be stained (one Latin text says he tried to stain it) [cite:ce-honorius].",
      "How Catholics answer the case of Honorius: Catholic theologians, including the Catholic Encyclopedia's article, argue that his letters were replies to a particular question, not definitions binding the whole Church, so they do not meet Vatican I's conditions; that his fault lay in negligence and ambiguous language rather than a defined error; and that he was condemned for failing in his duty to suppress heresy. Not every Catholic historian has classified the letter the same way. These explanations are theological arguments, not definitions of the Church. Orthodox and Protestant writers often cite Honorius as evidence that a pope can teach error and be judged by a council.",
      "A Catholic who grants the error: not every Catholic defends Honorius against the charge of error. The philosopher Edward Feser argues that the Third Council of Constantinople, which Pope Leo II confirmed, plainly called Honorius a heretic; that “heresy” then meant at least positive doctrinal error; and that the Second Council of Nicaea later condemned, as he notes, “the doctrine of one will held by Sergius, Honorius, Cyrus, and Pyrrhus.” He concludes that Honorius did teach error, at least by speaking ambiguously where the truth needed to be affirmed, though without obstinacy and not in any definition [cite:feser-honorius]. On his view the case says nothing against infallibility as the First Vatican Council defined it, but it does show that a pope can err in non-definitive teaching. Catholics therefore disagree among themselves about how to describe Honorius; they agree that his letters were not ex cathedra.",
      "John XXII: in four sermons preached in the winter of 1331–32, Pope John XXII (1316–1334) argued that the souls of the blessed would not have the full vision of God until the resurrection and the Last Judgment, a view he had already set out in writing before he became pope [cite:britannica-john-xxii] [cite:ce-john-xxii]. Many theologians opposed it. In December 1333 the theologians of Paris, deciding the other way, pointed out that the pope had given no decision but only advanced his personal opinion; in January 1334 he declared in consistory that he had not intended to decide the question; and before his death in December 1334 he withdrew his opinion. His successor Benedict XII defined that the souls of the blessed see God before the Last Judgment (Benedictus Deus, 1336). Catholics note that John preached a personal theological opinion and never defined it, so the case falls outside the conditions for infallibility; critics note that a pope publicly preached an error.",
      "John XXII, the strongest objection: here a pope, in his own cathedral pulpit, preached a theological error to the faithful, and the Church's response came from theologians and a successor. Catholics answer that John presented his view as a disputed opinion, did not define it, declared in 1334 that he had not intended to decide the question, and withdrew it before his death, after which Benedict XII defined the opposite. The case shows that a pope can err in ordinary preaching, which Catholic teaching admits. Critics reply that if a pope can err publicly in this way, it is hard to know when papal teaching can be trusted; Catholics answer that this is exactly why the conditions for infallibility, and the different levels of assent, are spelled out.",
      "Liberius: Pope Liberius (352–366) was exiled for refusing to condemn Athanasius. Athanasius reports that after two years, under threat of death, Liberius signed; what exactly he signed is disputed [cite:ce-liberius]. Catholics hold that an act signed under duress defines nothing for the Church; critics see a pope yielding to error.",
      "Liberius, the strongest case: Catholics often say that a document signed under duress defines nothing, and that is true. But the objection is not only about infallibility. If a pope could, under pressure, abandon Athanasius and sign an ambiguous formula, his role as a guardian of the faith failed in that moment. The Catholic response is that the Church never claimed that popes cannot fail in courage or judgment, only that they cannot impose a false doctrine on the whole Church by a solemn definition; Liberius's own earlier exile for refusing to condemn Athanasius, and the Church's eventual vindication of Nicaea, are part of the same story. What exactly he signed, and whether it was heterodox or merely evasive, remains disputed [cite:ce-liberius].",
      "Vigilius and the Three Chapters: Emperor Justinian condemned the “Three Chapters,” writings and persons associated with Theodore of Mopsuestia, Theodoret and Ibas, which the West feared would discredit the Council of Chalcedon. Pope Vigilius was brought to Constantinople, condemned the Three Chapters in his Judicatum (548), withdrew it in the face of Western protest, then issued a Constitutum that the Second Council of Constantinople (553) refused to accept before condemning the Chapters itself; finally he accepted the council's decisions (letter of 8 December 553; constitution of 26 February 554) [cite:ce-vigilius] [cite:ce-three-chapters]. Parts of the West broke communion over it, at Aquileia and Milan, for decades. The strongest objection is that a pope took contradictory positions on a doctrinal judgment under imperial pressure, and that a council proceeded against his stated wish. Catholics answer that the faith of Chalcedon was professed by all sides, that the dispute concerned whether particular writings and dead persons should be condemned, and that none of Vigilius's shifting acts was a definition binding the whole Church in the sense of 1870. Critics reply that condemning writings for heresy is itself a doctrinal act. The case shows how much papal conduct could fail without a false definition being made; how much it implies about Rome's teaching authority is disputed.",
      "Avignon and the Western Schism: from 1309 Clement V and his successors lived at Avignon, near French territory, until Gregory XI returned to Rome in 1377; critics charged them with dependence on the French crown and worldliness, and St. Catherine of Siena urged the pope's return [cite:ce-avignon]. After Gregory's death in 1378 the cardinals elected Urban VI, then, within months, most of them declared the election invalid and chose Clement VII, who settled at Avignon. For almost forty years Western Christians were divided between claimants, and saints took both sides. The Council of Pisa (1409) added a third claimant; the Council of Constance deposed John XXIII, received the resignation of Gregory XII and deposed Benedict XIII, and in 1417 elected Martin V [cite:ce-western-schism]. The strongest objection is that if the pope is the visible principle of unity, the faithful should not have been unable to know who he was. Catholics answer that the dispute concerned a fact, the validity of an election, not a doctrine; that the Church remained one in faith and sacraments; and that the schism was healed. The Church History Explorer tells the story in full, including the debate over Constance's decree Haec Sancta, which declared that a council holds its power immediately from Christ. Avignon raises questions of governance and independence rather than doctrine; the Schism shows that the papacy's role does not guarantee that every election will be undisputed.",
      "Galileo: in 1616 the Congregation of the Index prohibited works advocating the Copernican system, with Pope Paul V's approval, and in 1633 the Holy Office condemned Galileo, who was made to abjure. The Catholic Encyclopedia itself judged that the authorities “committed a grave and deplorable error,” while arguing that neither pope condemned Copernicanism ex cathedra and that a Roman congregation is “absolutely incompetent to make a dogmatic decree” [cite:st-ce-galileo]. In 1992 St. John Paul II said that most theologians of the time failed to distinguish Scripture from its interpretation and so carried a question of scientific fact into the doctrine of the faith [cite:st-jp2-galileo-1992]. The strongest objection is that Roman authority, with papal approval, bound Catholics to an error and punished a man for the truth. Catholics answer that the case falls outside infallibility, and that it shows why non-definitive judgments call for religious submission rather than the assent of faith. Critics reply that the distinction was drawn only afterwards, and that Catholics at the time were bound to obey. Both points have force; “Can faith and science conflict?” treats the wider story.",
      "Popes who lived badly: some popes lived scandalously. Alexander VI (1492–1503), for example, had several children and used the papacy to advance them. Catholic doctrine never claimed that popes would be holy: Peter himself denied Christ, and the Church confesses that all its members, its ministers included, must acknowledge that they are sinners (CCC 827). St. John Paul II, recalling the history that has made the papacy hard for other Christians to accept, wrote: “To the extent that we are responsible for these, I join my Predecessor Paul VI in asking forgiveness” (Ut Unum Sint 88). Scandals do not disprove infallibility, which concerns definitions, but they do bear on the papacy's credibility as a witness, and Catholics should say so plainly.",
      "Apparent contradictions: critics point to papal statements that seem to contradict later teaching. “What is a dogma?” works through three examples, lending at interest, religious freedom and the death penalty, separating principle, circumstance, prudential judgment and disputed interpretation, and it does not claim that every difficulty has been resolved. The same method applies to papal statements generally: first ask what kind of teaching each statement was, then what it actually affirmed, then whether the later teaching denies that or something else.",
      "Why the distinctions matter: pointing out that a statement was not ex cathedra is not, by itself, an answer. The distinctions matter because Catholic doctrine itself, as defined, limits infallibility to certain acts and asks a different assent for other teaching; they are not inventions to escape the evidence. But the hard cases do touch broader claims. Honorius shows a pope failing in his teaching office; Vigilius, a pope wavering under pressure; Galileo, Roman authority binding Catholics to an error in non-definitive teaching; the Western Schism, uncertainty about who the pope was. Catholics must therefore explain not only why infallibility survives these cases, but why the papacy remains trustworthy when its other acts can err. Their answer is that the Church never claimed more for those acts, that the record shows a ministry that can fail personally yet has not defined error, and that the Church corrected itself in each case. Critics judge that answer too convenient; readers should weigh it against the history.",
      "Teaching and explanation: what the Church teaches is the definition of the First Vatican Council and its conditions, received by the Second (Lumen Gentium 25). How particular historical cases fit that definition is a matter of historical and theological argument. Catholics should present those arguments as arguments, and should acknowledge what they show about the failures of individual popes.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "889–892", url: ccc("__P2A") },
        { paragraphs: "85–87", url: ccc("__PM") },
      ],
      scripture: [
        { passage: "Luke 22:31–32", url: bible("luke/22"), note: "Jesus prays for Simon that his faith may not fail, and tells him, once he has turned back, to strengthen his brothers. In context it follows the disciples' quarrel about greatness and precedes Peter's denial. The First Vatican Council read it as a promise to Peter and his successors; the NABRE notes link it to Peter's leadership in Acts." },
        { passage: "John 16:12–13", url: bible("john/16"), note: "At the Last Supper Jesus promises the disciples that the Spirit of truth will guide them into all truth. The promise is made to the apostles; Catholics believe it continues in the Church, which is kept in the truth without receiving new revelation (Dei Verbum 8, 10)." },
        { passage: "Matthew 16:18–19", url: bible("matthew/16"), note: "Jesus promises that the gates of the netherworld will not prevail against the Church built on the rock, and gives Peter the keys. The NABRE notes explain binding and loosing from rabbinic usage as authoritative teaching and the imposing or lifting of a ban." },
        { passage: "1 Timothy 3:14–16", url: bible("1timothy/3"), note: "Paul writes so that Timothy may know how to behave in the household of God, the Church of the living God, the pillar and ground of the truth, and then quotes an early hymn about Christ. Catholics see in it the Church's role in keeping the truth; the verse does not speak of the pope." },
      ],
      documents: ["vatican-i-pastor-aeternus", "lumen-gentium", "professio-fidei", "st-npnf-constantinople-iii", "st-benedictus-deus"],
    },
    resources: ["feser-honorius", "ce-vigilius", "ce-three-chapters", "ce-western-schism", "ce-avignon", "st-ce-galileo", "st-jp2-galileo-1992", "council-of-constance-decrees", "ut-unum-sint", "munificentissimus-deus", "ca-infallible-teachings", "ca-peter-and-the-papacy", "video-akin-infallibility-scripture", "video-bith-pope-infallible", "video-hahn-infallibility", "ce-honorius", "ce-john-xxii", "ce-liberius", "st-newman-norfolk-9", "council-of-sardica", "alexandria-2023", "britannica-john-xxii"],
    related: ["what-is-the-magisterium", "what-is-dogma", "what-is-the-pope", "peter-the-rock", "marks-of-the-church"],
    debate: {
      catholicPosition: {
        summary:
          "When the pope solemnly defines a doctrine of faith or morals for the whole Church (ex cathedra), he teaches infallibly by the assistance of the Holy Spirit; the same charism belongs to the college of bishops united with him. This was defined by the First Vatican Council and taught again by the Second.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Only Scripture is infallible. Popes and councils are human and can err, and history shows that they have contradicted one another. The Westminster Confession says the pope cannot “in any sense” be head of the Church (25.6) and that the supreme judge of all controversies is “the Holy Spirit speaking in the Scripture” (1.10). Church teachers are to be tested by the Bible, as the Bereans tested even Paul (Acts 17:11).",
          variations:
            "Protestant confessions agree in rejecting papal infallibility. Many Protestants still receive the ancient creeds as faithful witnesses to Scripture; the Lutheran Formula of Concord, for example, holds Scripture as the only rule while receiving the ancient creeds.",
          arguments: [
            {
              id: "popes-erred",
              claim: "Some popes taught errors or lived scandalously, which disproves infallibility.",
              response:
                "Catholics agree that popes can sin gravely and can err in ordinary teaching or personal opinion. Infallibility is a narrow claim about solemn definitions of faith and morals for the whole Church, not about a pope's holiness or every statement he makes (Pastor Aeternus, ch. 4; CCC 891–892).",
              authority: "apologetic-argument",
              ask: ["Popes are not infallible","Bad popes"],
              reply: { objection: "If popes erred in teaching, not only in conduct (Honorius, John XXII, the decree against Galileo), the narrow definition looks like a line drawn around whatever has not yet been shown false.", response: "Catholics answer that the conditions were not drawn after the fact: they were part of the definition of 1870 itself, and they follow from the long-standing distinction between definitive teaching and other teaching. The test is whether any solemn definition meeting those conditions has been shown false; Catholics hold that none has. Critics are right that the narrowness also means much papal teaching is fallible, which Catholics should acknowledge." },
              standing: "All sides agree that popes have sinned and that some have erred in non-definitive teaching. The dispute is whether any solemn definition has been false, and whether the conditions for infallibility are principled or convenient.",
            },
            {
              id: "invented-in-1870",
              claim: "Infallibility was invented in 1870; the early Church knew nothing of it.",
              response:
                "Catholics hold that 1870 defined, rather than invented, the belief. They point to the conviction that the Church cannot fail in the faith (Matthew 16:18; Luke 22:32), to Irenaeus's statement that every church must agree with the church of Rome (Against Heresies 3.3), and to appeals made to Rome in disputes, such as those the Council of Sardica allowed (343). Those appeals were not always accepted: Cyprian, for example, resisted Pope Stephen. Historians on both sides debate how this developed, and the Ravenna Document notes that the bishop of Rome's prerogatives were understood in different ways even in the first millennium.",
              authority: "apologetic-argument",
              reply: { objection: "Appeals to Rome and praise of its faith show respect, not infallibility. Councils, not popes, settled the great disputes of the early Church.", response: "Catholics agree that the early evidence is not a statement of the 1870 doctrine and that ecumenical councils were the ordinary way the great disputes were settled. They argue that the belief developed from seeds present early, as other doctrines did: the conviction that the Roman church kept the apostolic faith, appeals to its judgment, and papal letters received by councils as expressions of the faith, such as Pope Leo's letter at Chalcedon (451). Development is not invention, though both sides agree that the 1870 definition says more than anything stated explicitly in the first centuries." },
              standing: "Historians agree that Rome held a leading place early, and that papal infallibility was explicitly defined only in 1870. They disagree on whether the definition is a faithful development or an innovation. The answer depends partly on whether, and how, doctrine can develop, which Catholics affirm and many Protestants and Orthodox question in this case.",
            },
            {
              id: "honorius",
              claim: "Pope Honorius was condemned as a heretic by an ecumenical council, so popes can teach heresy.",
              response:
                "Catholics accept that the Third Council of Constantinople condemned Honorius and that Pope Leo II confirmed the condemnation. They argue that Honorius's letters were not definitions addressed to the whole Church, so they fall outside the First Vatican Council's conditions, and that he was condemned chiefly for failing to oppose heresy. This is a historical and theological argument, not a teaching of the Church, and it is disputed.",
              authority: "apologetic-argument",
              reply: { objection: "The council called Honorius a heretic, not merely negligent. If a pope can be anathematized for heresy, infallibility looks like a later theory shaped to avoid the evidence.", response: "Catholics grant that the council's language is severe. In confirming it, Pope Leo II blamed Honorius for failing to defend the apostolic faith and allowing it to be compromised; historians weigh how far that differs from the council's charge. Honorius's letters to Sergius did not claim to define doctrine for the whole Church, and the First Vatican Council's conditions are narrow: a pope speaking as pastor and teacher of all Christians, defining a doctrine of faith or morals to be held by the whole Church (Pastor Aeternus 4). The case shows that a pope can fail in his teaching office; Catholics argue that it does not show a solemn definition that was false." },
              standing: "That Honorius was condemned is accepted by everyone. Whether his letters were heretical or only ambiguous and negligent, and whether they fall under what the First Vatican Council defined, are disputed by historians and theologians. For Catholics the case shows how narrow the claim of infallibility is; for its critics it shows the claim being fitted to history.",
            },
            {
              id: "liberius",
              claim: "Pope Liberius signed a semi-Arian formula and abandoned Athanasius, so a pope failed in the faith during the greatest doctrinal crisis of the early Church.",
              response:
                "Liberius was exiled for refusing to condemn Athanasius, and Athanasius reports that after two years, under threat, he gave way and signed; what he signed is disputed. Catholics answer that an act extorted under duress is not a free definition binding the whole Church, and that the case concerns a pope's failure of courage, which the Church does not claim popes are spared.",
              authority: "apologetic-argument",
              reply: { objection: "Even if it was not a definition, the bishop who is supposed to strengthen his brothers failed them when it mattered most.", response: "Catholics grant the point about Liberius's conduct, as they grant Peter's denial. The claim of infallibility is narrower than the claim that popes will always be heroic. Whether the case weakens confidence in Rome's teaching authority more broadly is a fair question; Catholics point to the eventual vindication of Nicaea, which Rome supported." },
              standing: "Liberius's exile and his later concession are attested; the content of what he signed is disputed. All agree he defined nothing; they disagree on what the episode shows about the papacy.",
              ask: ["Liberius Arianism"],
            },
            {
              id: "vigilius",
              claim: "Pope Vigilius reversed himself repeatedly on the Three Chapters under imperial pressure, and the Second Council of Constantinople went ahead without him, so neither papal consistency nor papal authority over councils held.",
              response:
                "Vigilius condemned the Three Chapters (548), withdrew the condemnation, issued a Constitutum the council refused, and finally accepted the council's decisions (553–554). Catholics answer that all sides professed the faith of Chalcedon, that the dispute concerned whether certain writings and persons should be condemned, and that none of these acts was a definition of faith addressed to the whole Church; the council's decisions were received as ecumenical only after the pope accepted them.",
              authority: "apologetic-argument",
              reply: { objection: "Condemning writings for heresy is a doctrinal judgment, and the pope's judgment changed. A council also acted against his will.", response: "Catholics grant that condemning a text involves a doctrinal judgment, and that Vigilius's wavering was a real failure. They answer that his successive acts were not definitions in the sense of 1870, and that the council's authority as ecumenical was completed by his acceptance. Whether that fits the first-millennium pattern better on the Catholic or the Orthodox reading is disputed." },
              standing: "The sequence of events is well documented. Whether Vigilius's acts were doctrinal definitions, and what the council's action against his Constitutum shows about papal and conciliar authority, are disputed.",
              ask: ["Vigilius Three Chapters", "Second Council of Constantinople"],
            },
            {
              id: "western-schism",
              claim: "During the Western Schism there were two and then three popes, and no one could be sure which was real. A visible principle of unity that cannot be identified is no principle of unity at all.",
              response:
                "Catholics answer that the schism (1378–1417) concerned a disputed fact, the validity of Urban VI's election, not a doctrine; that the Church remained one in faith and sacraments; and that it was healed at the Council of Constance, with the resignation of the Roman claimant Gregory XII and the election of Martin V. Catholic tradition regards the Roman line as legitimate, while recognizing that saints and faithful Catholics followed other claimants in good faith.",
              authority: "apologetic-argument",
              reply: { objection: "Constance ended the schism by acting above the claimants and declaring that a council holds its power immediately from Christ. That is conciliarism, not papal supremacy.", response: "The council did claim that power in Haec Sancta (1415), and its binding force has been debated ever since. Catholics answer that the council's legitimacy depended on which claimant had convoked it, that Gregory XII formally convoked it before resigning, and that the idea that a council stands above the pope was later rejected by popes and by the First Vatican Council (Pastor Aeternus, ch. 3). Conciliarist historians read Constance differently." },
              standing: "The facts of the schism are shared. Catholics see a crisis over a fact, resolved within the Church; critics see evidence against papal supremacy and for conciliar authority. The authority of Haec Sancta remains debated.",
              ask: ["Three popes at once", "Antipopes", "Great Western Schism"],
            },
            {
              id: "galileo-papal",
              claim: "The Church, with papal approval, declared heliocentrism contrary to Scripture and forced Galileo to recant. If Rome could err that badly, its authority cannot be trusted.",
              response:
                "Catholics agree that the authorities erred: the Catholic Encyclopedia called it “a grave and deplorable error,” and St. John Paul II said in 1992 that theologians of the time wrongly carried a scientific question into the doctrine of faith. They answer that the decree of 1616 came from the Congregation of the Index and the sentence of 1633 from the Holy Office, not from an ex cathedra definition, and that the case shows why non-definitive judgments do not receive the assent of faith.",
              authority: "apologetic-argument",
              reply: { objection: "That distinction was drawn only afterwards. At the time Catholics were bound to obey, and Galileo was punished.", response: "Catholics grant that Catholics were bound to obey and that Galileo was wronged. The distinction between definitive and non-definitive teaching was not invented for this case, but it was certainly applied to it with hindsight. The case is a real argument that the Church's non-definitive authority can err seriously, which Catholic teaching itself admits." },
              standing: "Historians agree on the main facts and that Church authorities erred. Whether the case touches infallibility is largely agreed (it does not); how much it should weaken trust in non-definitive teaching is the real question.",
              ask: ["Galileo papal infallibility"],
            },
          ],
          sources: ["westminster-confession", "formula-of-concord"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "According to the Orthodox Church in America, “Orthodoxy does not believe in the infallibility of the Pope of Rome, nor of any other individual. Orthodoxy upholds the reality that the Church, gathered together in Council under the inspiration of the Holy Spirit, is guided in making correct decisions and in enunciating truth.” The Orthodox Churches have not accepted the First Vatican Council's definitions on papal primacy and infallibility.",
          variations:
            "The Encyclical of the Eastern Patriarchs (1848), written in reply to Pope Pius IX, expressed the conviction that the faith is safeguarded by the whole Church: “the protector of religion is the very body of the Church, even the people themselves.”",
          arguments: [
            {
              id: "whole-church",
              claim: "Infallibility belongs to the whole Church gathered in council, not to one bishop.",
              response:
                "Catholics agree that infallibility is first a gift to the whole Church: the People of God, guided by the Spirit, “unfailingly adheres” to the faith (CCC 889), and the bishops teach infallibly together, above all in an ecumenical council (CCC 891). The disagreement is whether the bishop of Rome can, in certain solemn acts, express that infallibility of the Church on his own, as the First Vatican Council taught.",
              authority: "doctrine",
              reply: { objection: "If the bishop of Rome can define alone, the council and the Church become unnecessary; the Orthodox see the whole Church's reception as the sign of truth.", response: "Catholics answer that papal definitions have, in practice, followed consultation of the bishops: before defining the Assumption, Pius XII asked every bishop whether it could be defined and whether they, with their clergy and people, desired it (Munificentissimus Deus 11–12), and that the pope defines as head of the college, not apart from it (Lumen Gentium 22, 25). The disagreement is whether reception is a condition of a definition's truth, as the Orthodox hold, or its sign, as Catholics hold." },
              standing: "Catholics and Orthodox agree that the Spirit keeps the whole Church in the truth. They disagree on whether one bishop can express that infallibility in a solemn act of his own, and on the role of reception.",
            },
            {
              id: "irreformable",
              claim: "Saying that papal definitions are irreformable without the consent of the Church sets the pope above the Church.",
              response:
                "The Second Vatican Council repeats that such definitions are irreformable of themselves, not because the Church consents to them (Lumen Gentium 25, following the First Vatican Council). Catholics read this as excluding a later veto, not as separating the pope from the Church's faith: he defines what belongs to the deposit of faith, and the Spirit's assistance is given to guard it, not to reveal new doctrine. How the First Vatican Council's teaching should be understood in light of the first millennium is, in the joint commission's words, a crucial question for dialogue (Ravenna 45).",
              authority: "apologetic-argument",
              standing: "The Catholic reading of “not by the consent of the church” is that it excludes a juridical requirement of later ratification, not a separation of pope from Church. The Orthodox regard the formula as placing one bishop above the Church. The joint commission named the understanding of the Vatican councils in the light of the first millennium as a question for further study.",
            },
          ],
          sources: ["oca-qa-infallibility", "encyclical-eastern-patriarchs"],
        },
      ],
    },
  },
  {
    slug: "apostolic-succession",
    core: 2,
    title: "Apostolic Succession",
    question: "What is apostolic succession?",
    alsoKnownAs: ["Succession of bishops", "Apostolicity", "Laying on of hands"],
    category: "church",
    keywords: ["apostolic succession", "bishops successors of the apostles", "laying on of hands", "ordination", "unbroken line", "valid orders", "Clement of Rome", "Irenaeus", "Timothy and Titus", "apostolic church", "Matthias", "presbyter and bishop", "episkopos", "Ignatius of Antioch bishops", "Cyprian", "episcopate is one", "early Church bishops", "Smyrnaeans 8"],
    summary:
      "Apostolic succession is the handing on of the apostles' mission and authority, through the laying on of hands, to the bishops who succeed them. Catholics believe it links today's bishops to the apostles in an unbroken line, so that the Church keeps the apostles' teaching, sacraments, and pastoral care until Christ returns. Many Protestants understand apostolic succession as faithfulness to the apostles' teaching rather than an unbroken line of bishops.",
    explanation: [
      "In the New Testament: the apostles appointed others to share and continue their work. When Judas died, they chose Matthias to take his office (Acts 1:20–26). Paul laid hands on Timothy, told him to pass on what he had heard to trustworthy people able to teach others, and told Titus to appoint presbyters in every town (2 Timothy 1:6; 2:2; Titus 1:5).",
      "Why it matters: part of the apostles' office could not be passed on, being the chosen witnesses of the Resurrection, but part was permanent: their mission to teach, sanctify, and shepherd (CCC 860). So “the apostles left bishops as their successors,” so that the Gospel would be preserved “in a continuous line of succession until the end of time” (CCC 77, 861–862).",
      "Early witnesses: around the year 96, St. Clement of Rome wrote that the apostles appointed bishops and deacons and gave instructions that when these died, “other approved men should succeed them in their ministry” (1 Clement 42, 44). Around 180, St. Irenaeus answered false teachers by pointing to the succession of bishops in the churches founded by the apostles (Against Heresies 3.3).",
      "Succession and teaching go together: succession is not a guarantee of personal holiness, nor a mere list of names. It serves the faithful handing on of the apostles' teaching and sacraments (CCC 857). The Catholic Church recognizes valid apostolic succession, and so true sacraments, in the Orthodox Churches (CCC 838, 1399).",
      "Registers of bishops: around 200, Tertullian challenged heretics to show a succession like that of the apostolic churches, “as the church of Smyrna, which records that Polycarp was placed therein by John; as also the church of Rome, which makes Clement to have been ordained in like manner by Peter” (Prescription Against Heretics 32).",
      "Apostles and successors: the apostles were unique. They were the chosen witnesses of the risen Lord and the foundation stones of the Church, and that part of their office cannot be handed on (CCC 860). Bishops are not new apostles. What continues is the apostles' pastoral charge to teach, sanctify and govern, which they entrusted to others so that it would last to the end of time (CCC 861–862).",
      "Matthias: after Judas's death, Peter told about a hundred and twenty gathered believers that someone must take his office. The candidates had to have been with Jesus from John's baptism to the Ascension, so as to be a witness of the Resurrection; the community put forward two, prayed, and cast lots, and Matthias was counted with the eleven (Acts 1:15–26). The NABRE notes suggest that the number twelve, recalling the twelve tribes, required the replacement. Catholics see here that an apostolic office continues after its holder; the requirement of having seen the risen Jesus also shows what could not be handed on later.",
      "Presbyters and overseers: Paul and Barnabas appointed presbyters in each church they founded (Acts 14:23); Paul told the presbyters of Ephesus that the Holy Spirit had made them overseers (episkopoi) to shepherd the Church of God (Acts 20:17, 28); and Philippians is addressed to the overseers and deacons there (Philippians 1:1). In these texts “presbyter” and “overseer” describe the same people, as the NABRE notes say of Titus 1:5–7 and Acts 20, and at Philippi and Ephesus there was more than one overseer. The NABRE notes add that episkopos came to mean the bishop who heads a local church only from the second century.",
      "Timothy and Titus: the Pastoral Letters show Paul's delegates with authority over the local presbyters. Timothy received a gift through the laying on of hands, is to guard what was entrusted to him, and is to hand on what he heard to faithful people able to teach others (1 Timothy 4:14; 2 Timothy 1:6, 14; 2:2); he is given qualifications for overseers and deacons (1 Timothy 3:1–13). Titus is to appoint presbyters in every town (Titus 1:5–9). Many scholars date these letters after Paul's lifetime; either way, they show early concern to hand on teaching faithfully through appointed ministers. The NABRE notes connect the laying on of hands with Moses' commissioning of Joshua (Numbers 27:18–23).",
      "One bishop in each church: around 110, Ignatius of Antioch writes to churches in Asia Minor that each have one bishop, with presbyters and deacons, and urges unity around them: the bishop presides “in the place of God,” the presbyters in the place of the council of the apostles (Magnesians 6), and without these three orders “there is no Church” (Trallians 3). His letter to the Romans mentions no bishop, and historians debate how quickly a single presiding bishop became the pattern everywhere. Catholics hold that the shape of the ministry developed while the apostles' authority was handed on, as 1 Clement already shows around 96.",
      "More than a chain of ordinations: Catholic teaching does not reduce succession to an unbroken series of hand-layings. Bishops receive the apostolic office within the communion of the Church, in the college of bishops united with the successor of Peter, and they hand on the apostles' faith together with their ministry (CCC 857, 861–862). Apostolic succession is one of the visible bonds of the Church's unity, alongside one faith and common sacraments (CCC 815). For the same reason, succession does not guarantee that every bishop teaches rightly or lives well.",
      "How Christians differ: the Eastern Orthodox and Oriental Orthodox Churches, and the Assyrian Church of the East, have kept the succession of bishops and hold it to be essential, understanding it within the local Church gathered around its bishop at the Eucharist. The Catholic Church calls these Churches true particular Churches because they have kept apostolic succession, the priesthood and the Eucharist (CDF, Responses 2007, question 4; CCC 838). The Anglican Communion names “the Historic Episcopate, locally adapted” among the four essentials it brings to the search for Christian unity (the Chicago–Lambeth Quadrilateral, 1886 and 1888) [cite:chicago-lambeth-quadrilateral]; its member churches are autonomous, and the Quadrilateral itself allows the way the episcopate is administered to differ from place to place. Lutheran churches differ from one another. Within the Porvoo Communion, the churches of Sweden and Finland, like the Anglican churches, kept the historic succession of bishops, while the churches of Denmark, Norway and Iceland kept the episcopal office but at the Reformation continued it through ordination by priests [cite:porvoo-statement-introduction]; the Porvoo Common Statement (1992) treats the historic succession as a sign of continuity that does not by itself guarantee fidelity (51–53) [cite:porvoo-common-statement]. These are the practices of particular churches, not of Lutheranism as a whole: the Augsburg Confession says that agreement in the teaching of the Gospel and the administration of the sacraments is enough for the Church's true unity (Article VII). Reformed, Baptist and most evangelical churches understand apostolicity as fidelity to the apostles' teaching in Scripture, under elders or congregations. Questions about the validity of particular ordinations outside the Catholic Church are matters for the Church's own judgment; this page makes none.",
      "What the early evidence shows, and what it does not: the earliest sources speak clearly about handing on teaching and office, but they do not describe the Church of later centuries. 1 Clement is sent in the name of “the church of God which sojourns at Rome” and names no single bishop (1 Clement 1), though it says the apostles appointed bishops and deacons and provided for others to succeed them (42, 44). Around 110, Ignatius tells the Smyrnaeans to follow their bishop, adding that “wherever Jesus Christ is, there is the Catholic Church” (Smyrnaeans 8) [cite:ignatius-smyrnaeans]. Irenaeus points to the succession of bishops in the apostolic churches as public proof of apostolic teaching (Against Heresies 3.3.1). Around 251, Cyprian writes that “the episcopate is one, each part of which is held by each one for the whole” (On the Unity of the Church 5) [cite:cyprian-unity]. Catholics see in these a continuous line of teaching and office from the apostles to the bishops. Protestants note that the vocabulary of office was still fluid, that Clement's letter speaks for a church rather than a named bishop, and that succession was valued as a safeguard of teaching which Scripture now supplies. Orthodox Christians read Cyprian as describing a communion of bishops, each holding the one episcopate in full. Every reading has to respect the fact that second-century churches were not organized exactly as churches are today.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "77", url: ccc("__PK") },
        { paragraphs: "815, 838, 857–862", url: ccc("__P29") },
        { paragraphs: "1399", url: ccc("__P42") },
      ],
      scripture: [
        { passage: "Acts 1:15–26", url: bible("acts/1"), note: "Peter leads the believers in choosing a replacement for Judas from those who had accompanied Jesus throughout his ministry, to be a witness of the Resurrection. The NABRE notes connect the replacement with the symbolism of the twelve tribes and present the Twelve as a body of divinely mandated witnesses." },
        { passage: "2 Timothy 1:6; 2:2", url: bible("2timothy/2"), note: "Paul reminds Timothy of the gift he received through the laying on of Paul's hands, and tells him to entrust what he heard to faithful people able to teach others. The NABRE notes call the gift the grace of an ecclesiastical office and stress the faithful handing on of teaching." },
        { passage: "Titus 1:5–9", url: bible("titus/1"), note: "Titus is told to appoint presbyters in every town and is given their qualifications. The NABRE notes point out that here, as in Acts 20, the words presbyter and overseer (bishop) refer to the same people." },
        { passage: "Luke 10:16", url: bible("luke/10"), note: "Jesus tells the disciples he sends that whoever listens to them listens to him. In context it concerns the mission of the seventy-two; the Catechism applies it to the apostles' successors (CCC 862)." },
        { passage: "Acts 14:21–23", url: bible("acts/14"), note: "On their first missionary journey Paul and Barnabas appoint presbyters in each church, with prayer and fasting. The NABRE notes say the communities received their own leaders, on the model of the Jerusalem church." },
        { passage: "Acts 20:17–38", url: bible("acts/20"), note: "Paul's farewell to the presbyters of Ephesus, whom the Holy Spirit has made overseers to shepherd the Church of God; he warns them to guard the flock after he leaves. The NABRE notes present it as Paul's last testament and refer to the note on Philippians 1:1 for the term overseer." },
        { passage: "Philippians 1:1", url: bible("philippians/1"), note: "Paul greets the church at Philippi with its overseers and ministers (deacons). The NABRE notes explain that episkopos came to mean the bishop heading a local church in the second century; at Philippi there were several overseers, and their exact role is uncertain." },
        { passage: "1 Timothy 3:1–13", url: bible("1timothy/3"), note: "The qualifications for an overseer (bishop) and for deacons. The NABRE notes observe that the presbyter-bishops of the Pastoral Letters lack some functions reserved to Paul and Timothy, a sign of a ministry still taking shape." },
        { passage: "1 Timothy 4:14", url: bible("1timothy/4"), note: "Timothy is not to neglect the gift given him with the laying on of hands by the presbyters. The NABRE notes connect the gesture with Moses' commissioning of Joshua (Numbers 27:18–23) and with the installation of the Seven and of Paul and Barnabas (Acts 6:6; 13:3)." },
      ],
      documents: ["lumen-gentium", "dei-verbum", "st-cdf-responses-2007"],
    },
    resources: ["ca-early-apostolic-succession", "ca-bishop-priest-deacon", "tertullian-prescription", "video-pitre-apostolic-succession-acts-14", "video-staples-apostolic-succession", "video-ciy-120-apostolic-church", "clement-1-corinthians", "ignatius-magnesians", "ignatius-trallians", "irenaeus-against-heresies-3-3", "st-thirty-nine-articles", "chicago-lambeth-quadrilateral", "porvoo-common-statement", "porvoo-statement-introduction", "vid-a-dominican-priest-explains-apostolic-succession", "ignatius-smyrnaeans", "cyprian-unity"],
    related: ["bishops-priests-deacons", "peter-the-rock", "did-jesus-found-a-church", "what-is-the-magisterium", "marks-of-the-church"],
    debate: {
      catholicPosition: {
        summary:
          "By divine institution the bishops have succeeded the apostles as pastors of the Church. Through the laying on of hands they receive and hand on the apostles' mission to teach, sanctify, and govern, in communion with the successor of Peter.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "What matters is succession in apostolic teaching: a church is apostolic when it holds the faith the apostles taught in Scripture and administers the sacraments rightly, whether or not its ministers stand in an unbroken line of bishops. The Augsburg Confession holds that, by divine right, bishops' authority consists in the ministry of the Word and sacraments, and that for the true unity of the Church “it is enough to agree concerning the doctrine of the Gospel and the administration of the Sacraments” (Articles VII, XXVIII).",
          variations:
            "Protestant churches differ on bishops. The Lutheran reformers wrote that it was their “greatest wish to maintain church-polity and the grades in the Church,” the government of bishops, while regarding it as established by human authority (Apology XIV). Other Protestant churches are governed by elders or by congregations. Views on whether any form of succession matters vary within and between traditions.",
          arguments: [
            {
              id: "call-no-man-father",
              claim: "Jesus said to call no one on earth your father (Matthew 23:9), yet Catholics call their priests “Father.”",
              response: "Jesus said it while warning against religious leaders who love places of honor and titles (Matthew 23:5–7), and in the same breath he says not to be called teacher (23:8, 10). Yet the New Testament freely uses both words for Christian leaders: Paul says he became the Corinthians' father in Christ Jesus through the Gospel (1 Corinthians 4:15), calls Timothy his son (1 Timothy 1:2), and lists teachers among Christ's gifts to the Church (Ephesians 4:11). Catholics read Jesus' words as forbidding anyone to take the place of God the Father or to seek honor for themselves, not as banning the word. Calling a priest “Father” expresses spiritual fatherhood of the kind Paul describes.",
              authority: "apologetic-argument",
              reply: { objection: "Paul uses the image to describe how he brought them to faith; he never makes it a title. Addressing a clergyman as “Father” is exactly the kind of honorific Jesus forbade.", response: "Catholics grant that the New Testament never uses “Father” as a form of address for a Christian minister, and that the custom is later; for centuries it was used of monks, abbots and bishops before it became common for parish priests. The question is whether Jesus forbade a title or the attitude behind it. If the words themselves were forbidden, “teacher” and “doctor” would be forbidden too, and Christians would not call their own fathers “father.” Catholics also agree with Jesus' warning: a priest who sought honor for himself through the title would be failing his calling." },
              standing: "This is a disagreement about how to apply a command, not about what it says. Some Christians avoid the title out of reverence, and Catholics need not regard that as unreasonable. The Catholic reading is supported by the way Paul and John speak of spiritual fatherhood (1 Corinthians 4:15; 1 John 2:13); those who avoid the title hold that Jesus' words are best kept literally.",
              verses: ["Matthew 23:9", "1 Corinthians 4:15"],
              ask: ["Call no man father","Call no one father","Why do Catholics call priests Father"],
            },
            {
              id: "succession-no-guarantee",
              claim: "A line of bishops does not guarantee true doctrine; bishops in succession have taught error.",
              response:
                "Catholics agree that individual bishops can err and sin. Succession does not replace fidelity to the apostolic faith but serves it; the Church's teaching office is the servant of the word of God (CCC 86). Early writers like Irenaeus used succession precisely as a safeguard of apostolic teaching.",
              authority: "apologetic-argument",
              standing: "Catholics agree that bishops in succession have taught error, and do not claim that succession guarantees the orthodoxy of every bishop. They claim that the college of bishops in communion with the pope is protected in defining the faith. Protestants hold that faithfulness to apostolic teaching, not succession, is the mark of a true ministry.",
            },
            {
              id: "bishop-and-presbyter",
              claim: "The New Testament uses “bishop” and “presbyter” interchangeably and does not describe a single bishop over each church.",
              response:
                "Catholics acknowledge that New Testament terminology is fluid and that historians debate how quickly a single bishop presided in every church, as “What do bishops, priests, and deacons do?” notes. They hold that the apostles' authority was nonetheless handed on, as 1 Clement shows around 96, and they note that Ignatius of Antioch, around 110, writes to churches in Asia Minor each led by one bishop with presbyters and deacons (Magnesians 6; Trallians 3). His letter to Rome mentions no bishop, and historians still debate how quickly that pattern spread everywhere.",
              authority: "apologetic-argument",
              reply: { objection: "If a single bishop over each church emerged gradually, the episcopate is a human arrangement, and the claim that it is of divine institution is not supported.", response: "Catholics answer that what Christ instituted is the apostolic ministry and its handing on, not a fixed pattern of titles. The Church teaches that bishops succeed the apostles by divine institution (CCC 862; Lumen Gentium 20), and holds that the Spirit guided the Church as the form of that ministry became clear. That the development took time does not show it was merely human, any more than the gradual recognition of the canon shows that the Bible is a human arrangement." },
              standing: "Historians across traditions agree that New Testament terms are fluid and that by the late second century a single bishop led most churches. They disagree on whether this carried forward an apostolic ministry or was a human arrangement. Orthodox and Anglicans keep the episcopate, as Catholics do; many Protestant churches do not.",
            },
          ],
          sources: ["augsburg-confession", "apology-augsburg-confession", "st-thirty-nine-articles"],
        },
      ],
      fathers: [
        {
          name: "St. Clement of Rome",
          work: "Letter to the Corinthians, Chapters 42 and 44 (c. 96)",
          note: "Says the apostles appointed bishops and deacons and provided that other approved men should succeed them.",
          url: "https://www.newadvent.org/fathers/1010.htm",
        },
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book 3, Chapter 3 (c. 180)",
          note: "Points to the succession of bishops from the apostles as the safeguard of apostolic teaching.",
          url: "https://www.newadvent.org/fathers/0103303.htm",
        },
        {
          name: "St. Ignatius of Antioch",
          work: "Letters to the Magnesians (Chapter 6) and the Trallians (Chapter 3) (about 110)",
          note: "Describes churches each led by a bishop, with presbyters and deacons, and says that without them there is no Church. His letter to the Romans, by contrast, mentions no bishop of Rome.",
          url: "https://www.newadvent.org/fathers/0105.htm",
        },
      ],
    },
  },
  {
    slug: "praying-directly-to-god",
    title: "Why Not Pray Directly to God?",
    question: "Why not just pray directly to God?",
    alsoKnownAs: ["One mediator", "1 Timothy 2:5", "Intercession of the saints", "Praying to saints"],
    category: "objections",
    keywords: ["pray directly to God", "why pray to saints", "one mediator", "1 Timothy 2:5", "intercession", "do Catholics worship saints", "pray to Mary", "can the dead hear us", "communion of saints", "ask the saints to pray"],
    summary:
      "Catholics do pray directly to God: the Mass, the Our Father, and most Catholic prayer are addressed to him. Asking a saint to pray for you is like asking a friend to pray for you: it does not replace prayer to God or Christ's unique mediation, but shares in it. Because the saints are alive in Christ, Catholics believe they can still pray for us. Many Protestants hold that prayer should be addressed to God alone.",
    explanation: [
      "Christians pray for one another: just before calling Christ the “one mediator,” Paul asks Christians to offer every kind of prayer, petition, and thanksgiving for all people (1 Timothy 2:1–5). James teaches that the earnest prayer of a righteous person has great power (James 5:16). Such intercession “participates in Christ's” own intercession; it does not compete with it (CCC 2634–2635).",
      "The saints are alive: Jesus says God is the God of the living, not of the dead, for to him all are alive (Luke 20:38). In Revelation, the elders in heaven hold golden bowls of incense, which are the prayers of God's holy people (Revelation 5:8). The Church teaches that the saints in heaven “do not cease to intercede with the Father for us” through Christ (CCC 956), and that we can and should ask them to (CCC 2683).",
      "Not worship: Catholics distinguish the worship owed to God alone from the honor given to the saints. Even Mary's role “in no way obscures or diminishes this unique mediation of Christ, but rather shows its power” (CCC 970).",
      "A family: asking the saints' prayers expresses the communion of saints, the bond between all who belong to Christ in heaven and on earth, the great crowd of witnesses that surrounds us (Hebrews 12:1).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "956", url: ccc("__P2B") },
        { paragraphs: "969–970", url: ccc("__P2C") },
        { paragraphs: "2634–2636", url: ccc("__P98") },
        { paragraphs: "2683", url: ccc("__P9H") },
      ],
      scripture: [
        { passage: "1 Timothy 2:1–5", url: bible("1timothy/2") },
        { passage: "James 5:16", url: bible("james/5") },
        { passage: "Luke 20:37–38", url: bible("luke/20") },
        { passage: "Revelation 5:8", url: bible("revelation/5") },
        { passage: "Hebrews 12:1", url: bible("hebrews/12") },
      ],
      documents: ["lumen-gentium"],
    },
    resources: ["oxford-cult-of-saints-e05109", "ca-praying-to-the-saints", "spc-one-mediator", "video-horn-intercession-objections", "video-akin-one-mediator"],
    related: ["catholic-and-protestant-differences", "sola-scriptura", "who-is-jesus"],
    debate: {
      catholicPosition: {
        summary:
          "Christ is the one mediator between God and humanity. The saints, alive in him, share in his intercession; asking for their prayers, like asking living Christians to pray for us, honors his mediation rather than replacing it.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Because Christ is the one mediator between God and humanity (1 Timothy 2:5) and every believer can approach God's throne with confidence through him (Hebrews 4:16), prayer should be addressed to God alone. The Westminster Confession teaches that worship is to be given to God “and to him alone; not to angels, saints, or any other creature,” and offered in the mediation of Christ alone (21.2). Scripture, on this view, gives no command or example of praying to the departed.",
          variations:
            "Protestants commonly ask living Christians to pray for them. The Lutheran Confessions grant that the saints in heaven “pray for the Church in general,” while holding that Scripture does not teach invoking them (Augsburg Confession XXI; Apology XXI). Reformed confessions reject invocation as well (Westminster 21.2). Practice and belief vary among other Protestant churches.",
          arguments: [
            {
              id: "one-mediator-saints",
              claim: "There is one mediator, Christ Jesus (1 Timothy 2:5); going through saints adds other mediators.",
              response:
                "Catholics agree that Christ alone is mediator in the unique sense of being both God and man and redeeming us. Asking others to pray for us does not add mediators in that sense; Paul urges intercession for all in the same passage (1 Timothy 2:1). Catholics argue that if asking a living friend to pray does not violate Christ's mediation, asking a saint does not either.",
              authority: "apologetic-argument",
              reply: { objection: "Asking living believers to pray for us is commanded in Scripture; asking the departed is never modelled there. We should not add practices Scripture does not show.", response: "Catholics grant that the New Testament contains no example of a request addressed to a departed saint. Their case is that the practice follows from what Scripture does teach: God is the God of the living, not of the dead (Mark 12:27); the prayer of a righteous person is powerful (James 5:16); and the heavenly worship includes the prayers of the saints (Revelation 5:8; 8:3–4). Early Christians drew that conclusion: graffiti at the memorial of Peter and Paul beneath the church of San Sebastiano on the Appian Way in Rome, a site archaeologists date to the third century, invoke the two apostles (The Cult of Saints in Late Antiquity database, University of Oxford, E05109) [cite:oxford-cult-of-saints-e05109]." },
              standing: "The practice is early and is shared by the Orthodox and Oriental Orthodox Churches. Scripture neither commands nor forbids it, and whether the departed know our prayers is inferred rather than stated. Many Protestants hold that worship should follow what Scripture teaches; the Augsburg Confession, for example, honors the saints as examples but says that Scripture does not teach calling on them, since it sets before us Christ the one Mediator (Article XXI). The disagreement turns on that principle.",
              verses: ["1 Timothy 2:5"],
              ask: ["Jesus is the only mediator","One mediator between God and men"],
            },
            {
              id: "contacting-the-dead",
              claim: "Scripture forbids contacting the dead, and nothing shows that the dead can hear our prayers.",
              response:
                "Catholics agree with Scripture's ban on necromancy, the attempt to summon or consult the dead. Asking a saint for prayer is a request to someone alive in Christ, not an attempt to obtain hidden knowledge. Catholics point to Revelation 5:8 and Hebrews 12:1 as signs that those in heaven are aware of and join in the prayers of the Church on earth. These texts suggest rather than prove it: many Protestant interpreters read the “witnesses” of Hebrews 12:1 as those who bore witness by their faith (Hebrews 11), not as onlookers, and Revelation 5:8 shows the elders holding bowls of incense that are the prayers of God's people, without saying the prayers were addressed to them; interpreters also differ on whether the elders represent departed believers.",
              authority: "apologetic-argument",
              reply: { objection: "Whatever the intention, addressing someone who has died is speaking to the dead, which Scripture forbids.", response: "Scripture's prohibition concerns consulting the dead through mediums and divination to gain knowledge or power, instead of seeking God (Deuteronomy 18:10–12; Isaiah 8:19; 1 Chronicles 10:13). Asking a saint's prayer is made within prayer to God, summons no one and seeks no hidden knowledge. Scripture itself shows the departed alive to God: Moses and Elijah speak with Jesus at the Transfiguration (Matthew 17:3), and the martyrs cry out to God about events on earth (Revelation 6:10)." },
              standing: "All Christians reject necromancy. The disagreement is whether invoking a saint is a different act in kind, as Catholics and the Orthodox hold, or too close to what Scripture forbids, as many Protestants judge, given that Scripture shows no example of it.",
              verses: ["Deuteronomy 18:10–11"],
              ask: ["Praying to saints is necromancy","Talking to the dead"],
            },
          ],
          sources: ["westminster-confession", "augsburg-confession", "apology-augsburg-confession"],
        },
      ],
    },
  },
  {
    slug: "muhammad-and-the-quran",
    title: "Muhammad and the Qur'an",
    question: "How do Catholics view Muhammad and the Qur'an?",
    alsoKnownAs: ["Muhammad", "The Qur'an", "Islam and revelation"],
    category: "objections",
    keywords: ["Muhammad", "Prophet Muhammad", "Quran", "Qur'an", "Koran", "is Muhammad a prophet", "seal of the prophets", "Islamic revelation", "Sunni and Shia", "Imamate", "Catholic view of Islam"],
    summary:
      "Muslims believe that Muhammad is the final prophet of God and that the Qur'an is God's own speech, revealed to him in Arabic in the seventh century. The Catholic Church regards Muslims with esteem and honors what is true in their faith, but it does not accept Muhammad as a prophet who brings new public revelation, or the Qur'an as the word of God, because Catholics believe that God's revelation is complete in Jesus Christ.",
    explanation: [
      "Muhammad in Islam: the Qur'an calls him “the Messenger of Allah, and the Seal of the Prophets” (Qur'an 33:40, Yusuf Ali translation). Muslims understand him as the final prophet sent by God, and Muslim teachers present his message as continuous with that of earlier prophets on the oneness of God.",
      "The Qur'an in Islam: Muslims hold that the Qur'an, revealed to Muhammad and recited in Arabic, is God's own word. As the Yaqeen Institute puts it, the Qur'an “presents itself as the literal speech of God” and asserts that nothing like it will ever be produced.",
      "Different Muslim traditions: Sunni and Shia Muslims agree that Muhammad is the final prophet. Shia Muslims also hold that God designated Imams to succeed him in leading the community, a teaching called the Imamate, which is “one of the points of difference between Shi'a and Sunnis” (WikiShia).",
      "Faith, history, and theology: these are Islamic religious beliefs. Historians study the origins of Islam and of the Qur'an with their own methods, and Catholic theology reaches its own conclusions; the three are distinct.",
      "Catholic teaching: the Second Vatican Council expressed the Church's esteem for Muslims, who worship the one God who has spoken to humanity (Nostra Aetate 3); with Christians, they “adore the one, merciful God, mankind's judge on the last day” (CCC 841). Catholics believe that Christ, the Son of God made man, “is the Father's one, perfect and unsurpassable Word”: “there will be no other word than this one” (CCC 65), and “no new public revelation is to be expected” (CCC 66). For this reason the Church does not receive the Qur'an as revelation.",
      "The differences concern above all Jesus: see “Is the Trinity in the Bible?”, “Is Jesus truly God?”, “Was Jesus really crucified?”, and “Did Jesus really rise from the dead?” The Islamic view and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "65–67", url: ccc("__PH") },
        { paragraphs: "841", url: ccc("__P29") },
      ],
      scripture: [
        { passage: "Hebrews 1:1–2", url: bible("hebrews/1") },
        { passage: "John 1:14–18", url: bible("john/1") },
      ],
      documents: ["nostra-aetate", "dei-verbum", "lumen-gentium"],
    },
    resources: ["quran-33-40", "yaqeen-inimitable-quran", "wikishia-imamate"],
    related: ["catholics-and-muslims", "trinity-in-scripture", "divinity-of-jesus", "was-jesus-crucified", "resurrection"],
    debate: {
      catholicPosition: {
        summary:
          "God's revelation reaches its fullness in Jesus Christ, the Father's “one, perfect and unsurpassable Word”; no new public revelation is to be expected before his return (CCC 65–66; Dei Verbum 4). The Church regards Muslims with esteem and acknowledges that they adore the one God (Nostra Aetate 3; CCC 841), but she does not accept a revelation that claims to complete or correct Christ (CCC 67).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "islam",
          position:
            "Muslims believe that Muhammad is “the Messenger of Allah and the seal of the prophets” (Qur'an 33:40), the last of the prophets sent by God, and that the Qur'an, which “presents itself as the literal speech of God,” is God's final revelation and cannot be imitated (Yaqeen Institute).",
          variations:
            "Sunni and Shia Muslims share these beliefs about Muhammad and the Qur'an, but differ over leadership after him: Shia Muslims hold that God designated Imams as his successors (WikiShia).",
          arguments: [
            {
              id: "inimitable-quran",
              claim: "The Qur'an's unique beauty and inimitability show that it comes from God.",
              response:
                "Catholics respect the Qur'an's religious and literary significance for Muslims. But Christians believe God's definitive self-revelation is a person, not a book: Christianity is “not a ‘religion of the book’” but “the religion of the ‘Word’ of God, ‘not a written and mute word, but incarnate and living’” (CCC 108).",
              authority: "apologetic-argument",
              reply: { objection: "If the Qur'an's language could not be produced by a human being, how else is it to be explained?", response: "Christians can admire the Qur'an's beauty and its power in Muslim life. But literary excellence, however great, is not by itself proof of divine origin: other great texts have also been judged unequaled in their languages, and judgments of literary uniqueness depend partly on the tradition that values them. Christians look instead at the content of the claim, above all what it says about Jesus Christ, and compare it with the earlier, historically attested witness of the New Testament." },
              standing: "The inimitability of the Qur'an is a central Islamic argument and is taken seriously by Muslim scholars. Christians and non-Muslim scholars generally do not regard literary excellence as proof of revelation. The deeper disagreement concerns whether a revelation after Christ can correct the apostolic witness to him.",
            },
            {
              id: "seal-of-the-prophets",
              claim: "Muhammad is the seal of the prophets, who completed and confirmed earlier revelations.",
              response:
                "Catholics believe that in these last days God has spoken to us through his Son (Hebrews 1:2) and that in Christ he “has said everything; there will be no other word than this one” (CCC 65). Christian faith therefore “cannot accept ‘revelations’ that claim to surpass or correct the Revelation of which Christ is the fulfilment” (CCC 67).",
              authority: "doctrine",
              standing: "The two faiths make incompatible claims about the final revelation: Islam that it came through Muhammad, Christianity that God's definitive Word is Jesus Christ. Each judges the other's claim by its own criteria, and the question cannot be settled by one argument.",
            },
            {
              id: "honor-jesus-as-prophet",
              claim: "Muslims honor Jesus, so Christians should honor Muhammad as Muslims honor Jesus.",
              response:
                "The difference is not whether Jesus is honored but who he is. The Qur'an teaches that Jesus is a messenger and not God's Son (Qur'an 4:171), while Christians confess him as the eternal Son made man, crucified and risen. Catholics can respect Muslims' devotion while disagreeing on this central point.",
              authority: "doctrine",
              standing: "Christians can sincerely acknowledge the Muslim reverence for Jesus and Mary (Nostra Aetate 3) without accepting the Qur'an's account of Jesus. Respect does not require treating the central difference, whether Jesus is the Son of God, as unimportant.",
            },
          ],
          sources: ["quran-33-40", "quran-4-171", "yaqeen-inimitable-quran", "wikishia-imamate"],
        },
      ],
    },
  },
];
