// Live the Faith › Becoming Catholic.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const becomingCatholic: Topic[] = [
  {
    slug: "how-to-become-catholic",
    title: "Becoming Catholic",
    question: "How do I become Catholic?",
    category: "becoming-catholic",
    keywords: [
      "OCIA",
      "RCIA",
      "becoming Catholic",
      "become Catholic",
      "convert",
      "conversion",
      "join the Church",
      "join the Catholic Church",
      "baptism",
      "confirmation",
      "catechumen",
      "candidate",
      "sponsor",
      "godparent",
      "Easter Vigil",
      "classes",
    ],
    summary:
      "Most adults become Catholic through a parish process called OCIA, the Order of Christian Initiation of Adults. You begin simply by contacting a local Catholic parish. Over a season of learning, prayer, and getting to know the parish community, often about a year, you prepare to receive the sacraments, usually at the Easter Vigil, the night before Easter. Starting the process does not commit you to joining.",
    explanation: [
      "The Church has welcomed new members this way since the time of the apostles: through a journey in stages that includes hearing the Gospel, turning toward God, professing the faith, Baptism, the gift of the Holy Spirit, and receiving the Eucharist.",
      "If you have never been baptized, you become a catechumen. After a time of inquiry, a period of formation, and a final preparation during Lent, you receive Baptism, Confirmation, and the Eucharist together, normally at the Easter Vigil.",
      "If you are already a baptized Christian, you are not baptized again: the Church recognizes Baptism celebrated in other Christian communities. Instead you prepare to be received into full communion, usually by making a profession of faith and receiving Confirmation and your first Communion. Your preparation takes into account what you already know and practice.",
      "Sponsors and godparents: along the way, a practicing Catholic walks with you. Church law asks that, as far as possible, someone being baptized have a sponsor (a godparent) who assists an adult in Christian initiation and helps the newly baptized live a Christian life (canon 872); there may be one sponsor, or two, one man and one woman (canon 873). Among other requirements, a sponsor is generally to be at least sixteen (unless the bishop sets another age or an exception is made), a Catholic who has been confirmed and has received the Eucharist and who leads a life of faith, not under a canonical penalty, and not the person's own parent; a baptized member of a non-Catholic ecclesial community may take part only as a witness alongside a Catholic sponsor (canon 874). Confirmation also has a sponsor, who must meet the same requirements, ideally the same person who was godparent at Baptism (canons 892–893; CCC 1311). The Catechism calls this role “a truly ecclesial function” (CCC 1255). In everyday use, “godparent” usually refers to Baptism and “sponsor” to Confirmation or to accompanying someone through OCIA, though the Code of Canon Law uses one word for both. Whether someone you have in mind can serve is for your parish to confirm.",
      "Every parish and every person is different, so your parish will help you discern the preparation that is right for you.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1229–1233", url: ccc("__P3J") },
        { paragraphs: "1247–1249, 1255", url: ccc("__P3K") },
        { paragraphs: "1271", url: ccc("__P3N") },
        { paragraphs: "1311", url: ccc("__P3T") },
      ],
      scripture: [
        { passage: "Matthew 28:19–20", url: bible("matthew/28") },
        { passage: "Acts 2:37–42", url: bible("acts/2") },
      ],
      documents: ["usccb-ocia"],
    },
    resources: ["ca-ocia-guide", "video-schmitz-why-be-catholic-rules", "video-where-do-i-start", "ascension-become-catholic", "video-cc-become-catholic-faq", "video-springfield-confirmation-sponsor"],
    related: ["what-is-ocia", "catechumen-or-candidate", "finding-a-parish", "what-happens-at-mass", "returning-to-the-church", "sponsors-and-godparents", "why-become-catholic"],
  },
  {
    slug: "what-is-ocia",
    title: "OCIA",
    question: "What is OCIA?",
    alsoKnownAs: ["RCIA", "Order of Christian Initiation of Adults", "Rite of Christian Initiation of Adults", "Inquiry classes"],
    category: "becoming-catholic",
    keywords: ["OCIA", "RCIA", "what does OCIA stand for", "why the name changed", "classes to become Catholic", "how long is OCIA", "inquiry", "convert classes", "adult baptism", "do I have to commit", "cost of OCIA", "older child baptism", "child baptized at age of reason", "OCIA for children"],
    summary:
      "OCIA, the Order of Christian Initiation of Adults, is the Church's way of welcoming adults into the Catholic faith. It is not just a class but a journey of learning, prayer, and life in a parish community, marked by liturgical rites and leading to the sacraments of Baptism, Confirmation, and the Eucharist. It was long known in English as RCIA; the new name comes from the current English translation of the ritual book.",
    explanation: [
      "Ancient roots: “From the time of the apostles, becoming a Christian has been accomplished by a journey and initiation in several stages” (CCC 1229). The Second Vatican Council restored the adult catechumenate, “comprising several distinct steps,” for the Latin Church (CCC 1232). OCIA is that restored path.",
      "More than information: the catechumenate aims to bring conversion and faith to maturity, “a formation in the whole Christian life,” including prayer, the liturgy, and charity (CCC 1248). The U.S. bishops' statutes say formation should follow the liturgical year, be rooted in Scripture and Catholic teaching, and include works of service and charity (National Statutes, Norm 6).",
      "Who it is for: mainly adults who have never been baptized. Baptized Christians from other churches, and Catholics who were baptized but never confirmed or given First Communion, are often prepared alongside them, but their path is different; see “What's the difference between a catechumen and a candidate?” Unbaptized children who have reached the age of reason (presumed at seven, canon 97) are not baptized as infants are: Church law applies the rules for adult Baptism to them (canon 852). They receive preparation suited to their age and, as adults do, normally receive Confirmation and the Eucharist when they are baptized (canon 866). Parishes organize this preparation in different ways; ask yours.",
      "How long: there is no single length for everyone. For the unbaptized, the U.S. norm is that the catechumenate itself last at least from one Easter Time to the next (National Statutes, Norm 4), usually after a period of inquiry. Baptized candidates' preparation is adapted to what they already know and live.",
      "Getting started: contact a parish. Early on, a priest, deacon, or OCIA leader will meet with you individually to hear your story and discuss anything, such as a previous marriage, that could affect your path (National Statutes, Norm 2). Asking questions does not commit you to becoming Catholic.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1229–1233", url: ccc("__P3J") },
        { paragraphs: "1247–1249", url: ccc("__P3K") },
      ],
      scripture: [
        { passage: "Acts 8:26–39", url: bible("acts/8") },
        { passage: "Matthew 28:19–20", url: bible("matthew/28") },
      ],
      documents: ["usccb-nscia", "canon-law-catechumens", "usccb-ocia"],
    },
    resources: ["ca-ocia-guide", "ascension-become-catholic", "video-where-do-i-start", "video-bith-how-become-catholic", "video-cc-become-catholic-older-child"],
    related: ["stages-of-ocia", "catechumen-or-candidate", "how-to-become-catholic", "finding-a-parish", "why-become-catholic"],
  },
  {
    slug: "stages-of-ocia",
    title: "The Stages of OCIA",
    question: "What are the stages of OCIA?",
    alsoKnownAs: ["Precatechumenate", "Catechumenate", "Purification and Enlightenment", "Rite of Acceptance", "Rite of Sending", "Rite of Election"],
    category: "becoming-catholic",
    keywords: ["stages of OCIA", "periods of OCIA", "inquiry", "precatechumenate", "catechumenate", "rite of acceptance", "rite of entrance", "rite of welcoming", "rite of sending", "rite of election", "call to continuing conversion", "scrutinies", "Lent", "Easter Vigil", "mystagogy", "neophyte", "book of the elect"],
    summary:
      "OCIA has four periods, each marked by a liturgical step: a time of inquiry and first evangelization; the catechumenate, a longer time of formation; a time of purification and enlightenment, usually during Lent; and mystagogy, the time after the sacraments are received. The steps between them include the Rite of Acceptance, the Rite of Election, and the celebration of the sacraments, usually at the Easter Vigil.",
    explanation: [
      "1. Evangelization and precatechumenate (inquiry): through Scripture, prayer, and conversation, inquirers come to know Jesus Christ (National Statutes, Norm 1). There is no fixed length. It ends when someone is ready to take the first public step.",
      "Rite of Acceptance: the unbaptized are received as catechumens, and their names are written in a register (canon 788 §1). The U.S. bishops' OCIA page now calls this first step the Rite for Entrance into the Order of Catechumens [cite:usccb-ocia]. Catechetical guides describe a parallel Rite of Welcoming for baptized candidates.",
      "2. Catechumenate: a time of formation in the whole Christian life (CCC 1248). Catechumens are already joined to the Church in a special way (canon 206), take part in the Liturgy of the Word, and are often dismissed after the homily to reflect on the readings (National Statutes, Norms 8, 10).",
      "Rite of Sending: before the Rite of Election, many U.S. parishes celebrate an optional rite in which the parish community sends its catechumens, with their godparents, to the bishop. Not every parish celebrates it, and this app has not been able to consult the ritual book that gives its form; your parish will explain whether and how it is celebrated.",
      "Rite of Election: usually on the First Sunday of Lent, the bishop chooses the catechumens for the sacraments, and they enroll their names in the Book of the Elect (National Statutes, Norm 15). From then on they are called the elect. Baptized candidates are recognized at a parallel Call to Continuing Conversion, according to catechetical guides.",
      "3. Purification and enlightenment: Lent becomes a time of prayer and conversion. On the Third, Fourth, and Fifth Sundays of Lent, the elect celebrate the Scrutinies, rites of healing and strengthening. The U.S. bishops encourage the elect to keep the paschal fast through Holy Saturday (Norm 12).",
      "Sacraments of initiation: the elect receive Baptism, Confirmation, and the Eucharist together, normally at the Easter Vigil (CCC 1233; canon 866).",
      "4. Mystagogy: during Easter Time the newly baptized, called neophytes, deepen their understanding of the sacraments and their place in the parish, and are encouraged to keep meeting afterward (National Statutes, Norm 13; canon 789).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1229–1233", url: ccc("__P3J") },
        { paragraphs: "1247–1249", url: ccc("__P3K") },
      ],
      scripture: [{ passage: "Acts 2:37–42", url: bible("acts/2") }],
      documents: ["usccb-nscia", "canon-law-catechumens", "canon-law-sacraments"],
    },
    resources: ["ascension-become-catholic", "ca-ocia-guide", "video-cc-become-catholic-unbaptized", "video-san-antonio-scrutinies"],
    related: ["what-is-ocia", "catechumen-or-candidate", "sponsors-and-godparents", "baptism", "confirmation"],
  },
  {
    slug: "catechumen-or-candidate",
    title: "Catechumens and Candidates",
    question: "What's the difference between a catechumen and a candidate?",
    alsoKnownAs: ["Catechumen", "Candidate for full communion", "The elect", "Neophyte"],
    category: "becoming-catholic",
    keywords: ["catechumen", "candidate", "difference between catechumen and candidate", "elect", "neophyte", "convert", "unbaptized", "baptized Christian", "Protestant becoming Catholic", "baptized but not confirmed"],
    summary:
      "A catechumen has never been baptized and is preparing for Baptism, Confirmation, and First Communion. A candidate has already been baptized, as a Protestant, an Orthodox Christian, or a Catholic who was never fully initiated, and is preparing to complete Christian initiation or to be received into full communion. The difference matters because Baptism is never repeated.",
    explanation: [
      "Catechumens: the U.S. bishops reserve the word “catechumen” strictly for the unbaptized who have entered the catechumenate (National Statutes, Norm 3). They are already joined to the Church in a special way (canon 206) and, the Catechism says, “already of the household of Christ” (CCC 1249). If a catechumen dies before Baptism, the desire for it, with repentance and charity, assures salvation (CCC 1259).",
      "The elect and neophytes: after the Rite of Election, catechumens are called the elect; after Baptism, neophytes, the newly baptized.",
      "Candidates: Christians baptized with water in the name of the Trinity are already Christians, and the Church accepts them “as brothers in the Lord” (CCC 818, 1271). They are not baptized again (canon 864). They are received into full communion, usually by a profession of faith, Confirmation, and First Communion; see “I'm already a baptized Christian. What changes for me?”",
      "Baptized Catholics who were never confirmed or never received First Communion are also candidates; they complete their initiation rather than being “received.”",
      "Words matter: the U.S. bishops reserve the word “convert” for those coming to Christian faith, and never use it for baptized Christians received into full communion (National Statutes, Norm 18).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "818", url: ccc("__P29") },
        { paragraphs: "1249", url: ccc("__P3K") },
        { paragraphs: "1259", url: ccc("__P3M") },
        { paragraphs: "1271", url: ccc("__P3N") },
      ],
      scripture: [{ passage: "Ephesians 4:4–6", url: bible("ephesians/4") }],
      documents: ["usccb-nscia", "canon-law-catechumens", "canon-law-sacraments"],
    },
    resources: ["ca-ocia-guide", "ascension-become-catholic", "video-helena-catechumens-candidates", "video-cc-become-catholic-unbaptized", "video-cc-become-catholic-already-baptized"],
    related: ["already-baptized", "stages-of-ocia", "what-is-ocia", "baptism", "perpetua-and-felicity", "sponsors-and-godparents"],
  },
  {
    slug: "already-baptized",
    title: "Coming from Another Church",
    question: "I'm already a baptized Christian. What changes for me?",
    alsoKnownAs: ["Reception into full communion", "Becoming Catholic as a Protestant", "Profession of faith"],
    category: "becoming-catholic",
    keywords: ["already baptized", "Protestant becoming Catholic", "do I need to be baptized again", "rebaptized", "conditional baptism", "valid baptism", "full communion", "profession of faith", "Orthodox becoming Catholic", "Lutheran", "Baptist", "Methodist", "convert from another church"],
    summary:
      "If you were baptized with water in the name of the Father, the Son, and the Holy Spirit, the Catholic Church recognizes your Baptism, and you will not be baptized again. You are received into full communion with the Catholic Church, usually by making a profession of faith and receiving Confirmation and the Eucharist. Your preparation builds on the faith you already have.",
    explanation: [
      "Your Baptism counts: Baptism “constitutes the foundation of communion among all Christians,” and those properly baptized in other churches are incorporated into Christ and “have a right to be called Christians” (CCC 1271). Baptism can never be repeated (CCC 1272; canon 864).",
      "Only a real doubt: the Church baptizes conditionally only when, after a serious investigation, there is a real reason to doubt that a Baptism took place or was valid, for example if water or the Trinitarian words were not used. Baptism in another Christian community is not to be questioned without a serious reason (canon 869). A few groups that use other forms, or do not believe in the Trinity, are treated differently; your parish will look into this with you.",
      "What you will need: a record of your Baptism, if you can obtain one. Early on, a parish minister will also ask about anything, such as a previous marriage, that could affect your reception (National Statutes, Norm 2).",
      "Preparation fits your situation: the diocesan bishop sets norms for the reception of validly baptized Christians (National Statutes, Norm 17). Many are prepared with OCIA groups, but their formation recognizes that they already believe in Christ and often already pray, read Scripture, and worship.",
      "What stays: much of what you love about Christ and the Scriptures you will keep. The Church acknowledges that many elements of sanctification and truth exist in other Christian communities (CCC 819). Becoming Catholic adds what Catholics believe Christ gave his Church, above all the Eucharist and the other sacraments, in communion with the pope and bishops.",
      "Orthodox Christians: the Catholic Church recognizes that the Orthodox Churches have true sacraments (CCC 1399), including Chrismation, which is never repeated, so their path is simpler; a priest or the diocese will explain it.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "818–819", url: ccc("__P29") },
        { paragraphs: "1271–1272", url: ccc("__P3N") },
        { paragraphs: "1399", url: ccc("__P42") },
      ],
      scripture: [
        { passage: "Ephesians 4:4–6", url: bible("ephesians/4") },
        { passage: "John 17:20–23", url: bible("john/17") },
      ],
      documents: ["unitatis-redintegratio", "usccb-nscia", "canon-law-sacraments"],
    },
    resources: ["ca-ocia-guide", "ascension-become-catholic", "video-cc-become-catholic-already-baptized", "video-akin-baptized-twice"],
    related: ["catechumen-or-candidate", "are-catholics-christians", "sola-scriptura", "who-can-receive-communion"],
  },
  {
    slug: "married-before-ocia",
    title: "Previously Married and Becoming Catholic",
    question: "What if I've been married before?",
    alsoKnownAs: ["Annulment and OCIA", "Declaration of nullity", "Divorced and becoming Catholic"],
    category: "becoming-catholic",
    keywords: ["divorced", "married before", "annulment", "declaration of nullity", "remarried", "previous marriage", "OCIA marriage", "irregular marriage", "convalidation", "Pauline privilege", "tribunal", "can I become Catholic if I'm divorced", "annulment", "declaration of nullity", "divorced", "tribunal", "remarried"],
    summary:
      "A previous marriage does not by itself keep anyone from becoming Catholic, and many people in OCIA have been married before. Because the Church presumes that marriages, including those of non-Catholics, are valid, a past marriage can matter, especially if you or your spouse were married before and are now in a new marriage. Every situation is different, and only your parish and the diocesan tribunal can look at yours. Tell the parish early; this page explains the general principles, not your individual case.",
    explanation: [
      "Why it matters: the Church follows Jesus' teaching that marriage is permanent: no human being may separate what God has joined (Matthew 19:6). It regards the marriages of non-Catholics as true marriages, and in a case of doubt a marriage is presumed valid until the contrary is proven (canon 1060). Someone bound by a prior marriage cannot validly marry again, even if that marriage was invalid, until its nullity is established (canon 1085).",
      "Divorced and not remarried: a civil divorce on its own is generally not an obstacle to becoming Catholic. Your parish will still want to hear your story.",
      "Married again: if you or your spouse were married before, the Church usually needs to examine the earlier marriage before the present one can be recognized. You are welcome to begin OCIA in the meantime; the U.S. bishops ask that an unbaptized person in this situation not celebrate the Rite of Election until free to marry in the Church (National Statutes, Norm 7), and they ask parish leaders to discuss such questions early (Norm 2).",
      "What a declaration of nullity is: after examining a case, a Church tribunal can declare that a marriage was null from the beginning, that is, that a true marriage never existed. It is not a Catholic divorce (CCC 1629), and children of the marriage remain legitimate (canon 1137). Cases are heard by diocesan tribunals (canons 1671–1673).",
      "Other paths: in some situations, such as a prior marriage between two unbaptized people, Church law provides other procedures, such as the Pauline privilege (canon 1143). Which path, if any, applies to you is for the tribunal to determine.",
      "You are not alone: the Church asks pastors and communities to show attentive care to the divorced, who are not separated from the Church and are encouraged to attend Mass, pray, and take part in parish life (CCC 1651). The first step is simply a conversation with the parish priest or OCIA leader, who can put you in touch with the diocesan tribunal if needed.",
      "What it is not: a declaration of nullity is not a Catholic divorce. Civil divorce ends the legal effects of a marriage under civil law; it cannot end a valid marriage bond, though the Church may tolerate it to protect legal rights or the care of children (CCC 2383). A declaration of nullity is the Church's finding that a marriage thought to be valid lacked something essential from the start. It “does not deny that a relationship existed,” and it does not make children of the marriage illegitimate (canon 1137; USCCB, Annulment FAQ).",
      "Taking the first step: talk with your parish priest, deacon, or OCIA leader, who can explain the process and put you in touch with the diocesan tribunal. Costs vary by diocese; Pope Francis has asked dioceses to provide tribunal services free of charge whenever possible, and fees can often be reduced or waived (USCCB, Annulment FAQ). Only the tribunal can judge a particular marriage, so avoid drawing conclusions about your own situation from general information, including this page.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1629", url: ccc("__P53") },
        { paragraphs: "1640", url: ccc("__P54") },
        { paragraphs: "1650–1651", url: ccc("__P55") },
        { paragraphs: "2382–2386", url: ccc("__P87") },
      ],
      scripture: [
        { passage: "Matthew 19:3–9", url: bible("matthew/19") },
        { passage: "1 Corinthians 7:10–15", url: bible("1corinthians/7") },
      ],
      documents: ["usccb-nscia", "canon-law-orders-marriage", "canon-law-marriage-cases"],
    },
    resources: ["ca-divorce-annulment-primer", "usccb-annulment-faq", "vid-ascension-truth-about-annulments", "vid-ca-eligible-for-annulment"],
    related: ["marriage-sacrament", "what-is-ocia", "who-can-receive-communion", "returning-to-the-church"],
  },
  {
    slug: "telling-family",
    title: "When Family Objects",
    question: "What if my family opposes my becoming Catholic?",
    alsoKnownAs: ["Telling family about becoming Catholic", "Spouse not Catholic"],
    category: "becoming-catholic",
    keywords: ["family opposition", "family against me becoming Catholic", "parents upset", "spouse objects", "husband not Catholic", "wife not Catholic", "telling my parents", "converting to Catholicism family", "friends disapprove", "interfaith marriage"],
    summary:
      "Many people come to the Catholic Church while a spouse, parents, or friends are worried or opposed. Go gently: listen to their concerns, explain what Catholics actually believe, keep loving and serving your family, and do not rush. Your parish priest or OCIA leader can help you take the next step at a pace that respects your family.",
    explanation: [
      "Listen first: family members may fear losing you, misunderstand Catholic teaching, or feel that their own faith is being rejected. Ask what worries them, and listen without rushing to rebut. A Coming Home Network guide for converts makes the point that this is not an argument to win but a conversation with someone you are called to love deeply.",
      "Explain, don't argue: Christians are asked to be ready to explain the reason for their hope to anyone who asks, but to do it gently and respectfully (1 Peter 3:15–16). Many objections rest on misunderstandings, such as the idea that Catholics worship Mary or try to earn salvation; the Common Questions section can help you explain what the Church actually teaches. Share what drew you, rather than trying to win every point.",
      "Keep your family responsibilities: becoming Catholic should make you a more loving spouse, son or daughter, and parent, not a more distant one. The commandment to honor your father and mother (Exodus 20:12) still applies, and Paul urges believers, as far as it depends on them, to live at peace with everyone (Romans 12:18). He told believers married to unbelievers not to leave their spouses (1 Corinthians 7:12–14). Avoid ultimatums, and do not pressure anyone to convert: “nobody is to be forced to embrace the faith against his will” (CCC 160).",
      "When following Christ is costly: the Catechism says that “family ties are important but not absolute,” because “the first vocation of the Christian is to follow Jesus” (CCC 2232), echoing his warning that anyone who loves father or mother more than him is not worthy of him (Matthew 10:37). This is not permission to cut yourself off from your family. It means that, after patient discernment, you may follow your conscience even when people you love disagree.",
      "Patience and practical steps: there is usually no need to rush. Many people move through OCIA at a pace that gives family time to ask questions; some invite a spouse to Mass or to meet the priest. If you are married, your spouse's concerns matter, including questions about how children will be raised; talk about them openly and with the parish. If you are under eighteen, ask the parish what is needed in your situation. Pray for your family, and ask others to pray for them too.",
      "Get help early: talk with your parish priest or OCIA director. They have walked with many people in this situation and can help you discern timing. Organizations such as the Coming Home Network also support converts whose families do not share their journey.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "160", url: ccc("__PX") },
        { paragraphs: "2232–2233", url: ccc("__P7V") },
      ],
      scripture: [
        { passage: "1 Peter 3:13–17", url: bible("1peter/3") },
        { passage: "Romans 12:9–18", url: bible("romans/12") },
        { passage: "1 Corinthians 7:12–16", url: bible("1corinthians/7") },
        { passage: "Matthew 10:34–39", url: bible("matthew/10") },
      ],
      documents: [],
    },
    resources: ["chn-marital-struggles", "ca-spouse-family-not-catholic", "ca-sharing-faith-with-parents", "video-cal-tell-parents", "video-fradd-converts-families"],
    related: ["how-to-become-catholic", "what-is-ocia", "married-before-ocia", "are-catholics-christians", "catholic-and-protestant-differences"],
  },
  {
    slug: "finding-a-parish",
    title: "Finding a Parish",
    question: "How do I find a parish?",
    alsoKnownAs: ["Parish", "Registering at a parish", "Mass times"],
    category: "becoming-catholic",
    keywords: ["find a parish", "Catholic church near me", "Mass times", "parish registration", "register at a parish", "territorial parish", "which parish should I go to", "diocese", "personal parish", "Eastern Catholic parish", "Spanish Mass"],
    summary:
      "A parish is a local community of Catholics, led by a pastor under the diocesan bishop, where people gather for Sunday Mass and the sacraments. Most parishes serve a neighborhood, so you can start with the nearest one, look up Mass times online, and contact the parish office. Many Catholics register with the parish they attend, and anyone asking about becoming Catholic should ask for the OCIA coordinator.",
    explanation: [
      "What a parish is: the Church's law describes a parish as a stable community of the faithful in a diocese, entrusted to a pastor under the authority of the bishop (canon 515; CCC 2179). It is where the faithful gather for the Sunday Eucharist and where they are taught and serve others (CCC 2179, 2226).",
      "Where you belong: as a general rule parishes are territorial, including everyone in a certain area, though some are personal parishes for a particular rite, language, or community (canon 518). In practice, many Catholics attend a parish other than their territorial one; Sunday Mass can be attended at any Catholic church (CCC 2180).",
      "How to look: search the website of your diocese or an online directory of Mass times, then visit. Notice the Sunday Masses, opportunities for Confession, and how the parish welcomes newcomers.",
      "Registering: registering with a parish is a common U.S. practice rather than a requirement of Church law. It helps the parish know and serve you, and some parish programs and sacraments, such as weddings and OCIA, normally go through your parish.",
      "Eastern Catholic parishes: the Catholic Church includes Eastern Churches with their own liturgies. Any Catholic may take part in Mass and receive Communion in any Catholic rite (canon 923), so an Eastern Catholic parish is also an option.",
      "Remember that early Christians gave themselves to the apostles' teaching, to life in common, to the breaking of the bread, and to the prayers (Acts 2:42). A parish is where that happens today.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2179–2182", url: ccc("__P7O") },
        { paragraphs: "2226", url: ccc("__P7U") },
      ],
      scripture: [
        { passage: "Acts 2:42–47", url: bible("acts/2") },
        { passage: "Hebrews 10:24–25", url: bible("hebrews/10") },
      ],
      documents: ["canon-law-parishes", "canon-law-eucharist"],
    },
    resources: ["masstimes-directory"],
    related: ["what-is-ocia", "why-go-to-mass-on-sunday", "first-time-at-mass", "returning-to-the-church"],
  },
  {
    slug: "returning-to-the-church",
    title: "Returning to the Church",
    question: "I was raised Catholic but stopped practicing. How do I come back?",
    alsoKnownAs: ["Returning Catholics", "Coming home to the Church", "Fallen-away Catholic"],
    category: "becoming-catholic",
    keywords: ["return to the Church", "returning Catholic", "come back to the Catholic Church", "lapsed Catholic", "fallen away", "haven't been to confession in years", "haven't been to Mass in years", "coming home", "inactive Catholic", "prodigal son", "how to come back"],
    summary:
      "You are welcome home, and coming back is simpler than many people expect. If you were baptized Catholic, you are still Catholic; there is no class to retake. You can come back to Sunday Mass right away. Before receiving Holy Communion again, the usual step is to go to Confession, telling the priest how long it has been. If something more is involved, such as a marriage outside the Church, talk with a priest, who will help you take the next steps.",
    explanation: [
      "Still a member: Baptism marks a person permanently (CCC 1272). Returning is a homecoming, not a new initiation. The Church calls this ongoing turning back to God “second conversion,” which is a task for every Christian (CCC 1428).",
      "Confession: Christ gave the sacrament of Penance especially for those who, after Baptism, have fallen into grave sin and lost the grace of Baptism (CCC 1446). Deliberately missing Sunday Mass is itself grave matter (CCC 2181); the priest will help you with this too. In Confession, tell the priest roughly how long it has been and ask for help; he will guide you (see “How do I go to Confession?”).",
      "Coming to Mass and receiving Communion are different steps. Everyone is welcome at Mass, so start coming now, even before Confession. Receiving Communion waits until after Confession if you are aware of serious sin (CCC 1385); until then, stay in the pew and pray, as many people do for many reasons. After Confession, you can receive again.",
      "Particular situations: if you married outside the Church, never received Confirmation, or have other questions, a priest can explain what to do, including whether a marriage can be recognized by the Church or needs a tribunal's help (CCC 1650–1651).",
      "The father's welcome: Jesus' parable of the prodigal son describes the whole journey of conversion: leaving home, realizing what has been lost, the journey back, and the father who sees his son from far away and runs out to meet him (Luke 15:20; CCC 1439). St. Augustine, looking back on his conversion, wrote to God: “You were with me, but I was not with You… You called, and cried aloud, and forced open my deafness” (Confessions X.27).",
      "Many people return with questions or wounds, including hurt caused by others in the Church. Bringing those honestly to a priest or to God in prayer is part of the journey home.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1272", url: ccc("__P3N") },
        { paragraphs: "1385", url: ccc("__P42") },
        { paragraphs: "1427–1429", url: ccc("__P49") },
        { paragraphs: "1439", url: ccc("__P4B") },
        { paragraphs: "1446", url: ccc("__P4C") },
        { paragraphs: "2181", url: ccc("__P7O") },
      ],
      scripture: [
        { passage: "Luke 15:11–32", url: bible("luke/15") },
        { passage: "1 John 1:9", url: bible("1john/1") },
      ],
      documents: ["canon-law-penance"],
    },
    resources: ["relevant-radio-return", "catholics-come-home", "augustine-confessions-10", "video-mercedarian-coming-back", "video-cc-become-catholic-faq", "video-schmitz-journey-back"],
    related: ["how-to-go-to-confession", "returning-after-mortal-sin", "confession", "finding-a-parish", "married-before-ocia", "does-god-still-love-me", "augustine-of-hippo"],
  },
  {
    slug: "after-becoming-catholic",
    title: "After Becoming Catholic",
    question: "What happens after I become Catholic?",
    alsoKnownAs: ["Mystagogy"],
    category: "becoming-catholic",
    keywords: ["after OCIA", "after becoming Catholic", "mystagogy", "neophyte", "new Catholic", "what next after Easter Vigil", "precepts of the Church", "Catholic obligations", "growing in faith", "spiritual direction", "parish life", "too many rules", "Catholic rules", "just became Catholic", "recently became Catholic", "newly received Catholic", "I was just received into the Church"],
    summary:
      "Becoming Catholic is a beginning, not a graduation. After the sacraments of initiation comes mystagogy, a time of reflecting on the sacraments and growing into parish life, and then a lifetime of formation. The Church asks a few things of every Catholic, such as Sunday Mass and yearly Confession, and recommends much more: daily prayer, Scripture, learning, service, and good guidance.",
    explanation: [
      "Mystagogy: the time after initiation is called mystagogy, a word for catechesis that leads “from the visible to the invisible, from the sign to the thing signified, from the ‘sacraments’ to the ‘mysteries’” (CCC 1075). The newly baptized are called neophytes. After it ends, the U.S. bishops encourage neophytes to keep meeting “to deepen their Christian formation, especially through opportunities that enhance their participation in the life of the parish” (National Statutes for the Christian Initiation of Adults, Norm 13).",
      "What the Church requires of every Catholic: attending Mass on Sundays and holy days of obligation; confessing one's sins at least once a year; receiving Communion at least during the Easter season; keeping the holy days; observing the days of fasting and abstinence; and helping to provide for the Church's needs (CCC 2042–2043). These are “the indispensable minimum” (CCC 2041), not the whole of Christian life.",
      "What the Church recommends: a daily rhythm of prayer (see “How do I start praying?”); reading Scripture (see “Where should a beginner start reading the Bible?”); continuing to learn the faith, for example with the Catechism; and regular Confession, even of venial sins, which “is nevertheless strongly recommended by the Church” (CCC 1458).",
      "Parish and service: formation is meant to lead into “the ordinary life of the Christian people” (National Statutes, Norm 5). Join a ministry or small group, and practice the works of mercy, such as feeding the hungry and visiting the sick (CCC 2447; see “What is Catholic social teaching?”).",
      "Guidance: the Church values spiritual direction by people with “wisdom, faith and discernment” (CCC 2690). A priest, your sponsor, or a trusted parishioner can help you grow and work through questions.",
      "When it gets hard: faith grows over a lifetime, with dry seasons as well as joyful ones. Struggles do not mean you failed; keep coming to Mass and Confession, and ask for help. If you ever drift away, the way back is always open (see “Returning to the Church”).",
      "Too many rules? The Church's own precepts are few: Mass on Sundays and holy days, yearly Confession, Communion in the Easter season, fasting and abstinence on set days, and supporting the Church. Their purpose is “to guarantee to the faithful the indispensable minimum in the spirit of prayer and moral effort, in the growth in love of God and neighbor” (CCC 2041). Jesus summed up the law as love of God and neighbor (Matthew 22:37–40) and told his disciples that those who love him will keep his commandments (John 14:15). The New Law is “a law of love,” “a law of grace,” and “a law of freedom” (CCC 1972). The rules are a floor, not the ceiling.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1075", url: ccc("__P2T") },
        { paragraphs: "1458", url: ccc("__P4D") },
        { paragraphs: "2041–2043", url: ccc("__P75") },
        { paragraphs: "2447", url: ccc("__P8F") },
        { paragraphs: "2690", url: ccc("__P9H") },
        { paragraphs: "1972", url: ccc("__P6W") },
      ],
      scripture: [
        { passage: "Acts 2:42", url: bible("acts/2") },
        { passage: "Colossians 2:6–7", url: bible("colossians/2") },
        { passage: "2 Peter 3:18", url: bible("2peter/3") },
        { passage: "Matthew 22:34–40", url: bible("matthew/22") },
        { passage: "John 14:15–21", url: bible("john/14") },
      ],
      documents: ["usccb-nscia"],
    },
    resources: ["usccb-ocia", "ca-focus-first-year-catholic", "video-schmitz-why-be-catholic-rules", "video-schmitz-master-basics"],
    related: ["stages-of-ocia", "why-go-to-mass-on-sunday", "how-to-pray", "finding-a-parish", "how-to-go-to-confession", "serving-in-your-parish"],
  },
  // F3D Checkpoint 4 (2026-12-01): the practical role of sponsors and godparents. Sources checked on 2026-12-01:
  // canons 872–874, 892–893 (vatican.va); CCC 1255, 1311; the U.S. bishops' OCIA page (godparents chosen before the
  // Rite of Election); National Statutes for the Christian Initiation of Adults (2024), Norm 16. Awaiting OCIA and canonical review.
  {
    slug: "sponsors-and-godparents",
    title: "Sponsors and Godparents",
    question: "What does a sponsor or godparent do?",
    alsoKnownAs: ["OCIA sponsor", "Godparent for an adult", "Confirmation sponsor"],
    category: "becoming-catholic",
    keywords: ["sponsor", "godparent", "godmother", "godfather", "OCIA sponsor", "RCIA sponsor", "Confirmation sponsor", "who can be my sponsor", "sponsor requirements", "what does a sponsor do", "Christian witness"],
    summary:
      "A sponsor or godparent is a practicing Catholic who walks with you as you prepare to become Catholic: praying for you, encouraging you, answering questions and showing what Catholic life looks like. An unbaptized adult chooses a godparent, who stands with them at the Rite of Election and at Baptism; a baptized candidate has a sponsor, especially for Confirmation. Church law sets basic requirements, and your parish will explain its own practice.",
    explanation: [
      "Why: Church law asks that, as far as possible, an adult being baptized has a sponsor who assists in Christian initiation and helps the newly baptized live a Christian life (canon 872). The Catechism calls this a true service of the Church (CCC 1255).",
      "Godparents for catechumens: before the Rite of Election, a catechumen may choose one or two godparents, who accompany them on the day of Election, at the sacraments of initiation and during mystagogy [cite:usccb-ocia]. There may be one godparent, or two, one man and one woman (canon 873). Parishes often also speak of a sponsor who accompanies a catechumen from the first public step; it may be the same person, and your parish will explain how it uses these words.",
      "Sponsors for baptized candidates: someone already baptized is not baptized again, but has a sponsor for Confirmation (canon 892), and sponsors are recorded when a candidate is received into full communion (National Statutes, Norm 16). Where possible, it is fitting that a Confirmation sponsor also be a baptismal godparent (CCC 1311; canon 893).",
      "Who can be one: Church law asks that a sponsor be chosen by you and able and willing to do it; be at least sixteen, unless the bishop sets another age or an exception is made; be a Catholic who has been confirmed and has received the Eucharist and who leads a life of faith in keeping with the role; not be under a canonical penalty; and not be your parent (canon 874 §1). A baptized Christian of another church may stand as a Christian witness alongside a Catholic sponsor (canon 874 §2). Your parish or diocese may add its own expectations.",
      "What a good sponsor does: prays for you, comes with you to the rites, is available to talk about faith and about the questions that come up, goes to Mass with you when possible, introduces you to parish life, and shows by example what living as a Catholic looks like. There is no fixed schedule; agree together on what is realistic.",
      "Things to talk about together: how your sponsor came to faith; how they pray; what they find hard; how they prepare for Confession and Communion; and how the parish can become home for you.",
      "After initiation: the relationship continues. A godparent or sponsor keeps helping the newly initiated to live a Christian life (canon 872), through prayer, friendship and example.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1255", url: ccc("__P3K") },
        { paragraphs: "1311", url: ccc("__P3T") },
      ],
      scripture: [{ passage: "Acts 8:26–39", url: bible("acts/8") }],
      documents: ["usccb-ocia", "usccb-nscia", "canon-law-sacraments"],
    },
    resources: ["video-springfield-confirmation-sponsor"],
    related: ["how-to-become-catholic", "catechumen-or-candidate", "stages-of-ocia", "baptism", "confirmation", "already-baptized"],
  },
  // F3D Checkpoint 4: the positive Catholic case, in eight parts, linking the pages that develop each. Sources checked on
  // 2026-12-01: CCC 77, 816, 819, 838, 1324; Lumen Gentium 8; Unitatis Redintegratio 3, 15 (vatican.va). It states the
  // Church's own teaching about other Christians, including their real communion with the Church and the elements of
  // sanctification found among them. Awaiting theological review and the fairness review (release item P1-9).
  {
    slug: "why-become-catholic",
    title: "Why Become Catholic?",
    question: "Why become Catholic?",
    alsoKnownAs: ["The case for the Catholic Church", "Why the Catholic Church?"],
    category: "becoming-catholic",
    keywords: ["why become Catholic", "why be Catholic", "reasons to become Catholic", "why the Catholic Church", "is the Catholic Church the true Church", "fullness of the faith", "why not just be Christian", "should I become Catholic", "case for Catholicism"],
    summary:
      "Becoming Catholic begins with Jesus Christ. Catholics believe he founded one Church on the apostles, which continues today in the Catholic Church, led by the bishops in communion with Peter's successor, and that in her is found the fullness of the means of salvation: the whole faith handed on in Scripture and Tradition, the seven sacraments, above all the Eucharist, and communion with believers across the world and the centuries. The Church also teaches that other baptized Christians are truly brothers and sisters in Christ, and that much that is true and holy is found among them.",
    explanation: [
      "1. Encountering Jesus Christ: the reason to become Catholic is not an institution but a person. Jesus calls himself the way, the truth and the life (John 14:6), and the Church exists to bring people to him. See “Who is Jesus?”.",
      "2. The Church Christ established: Jesus gathered disciples, chose the Twelve and gave Peter a particular role (Matthew 16:18–19). The Catholic Church teaches that the one Church of Christ “subsists in” the Catholic Church, governed by Peter's successor and the bishops in communion with him (CCC 816; Lumen Gentium 8). See “Did Jesus found a Church?” and “Did Jesus make Peter the leader of the apostles?”.",
      "3. The apostles and their successors: “the apostles left bishops as their successors,” so that the full and living Gospel would be preserved in the Church (CCC 77). See “What is apostolic succession?”.",
      "4. Scripture and Tradition: Catholics receive the Bible as God's word, together with the living Tradition through which the apostles' teaching is handed on, and it was within the Church that the canon of Scripture was recognized. See “What is Sacred Tradition?”, “Is the Bible the only authority?” and “Why do Catholic Bibles have more books?”.",
      "5. Historical continuity: early Christians already wrote of “the Catholic Church” gathered around the bishop and the Eucharist; St. Ignatius of Antioch, early in the second century, is among the first known to use the phrase [cite:ignatius-smyrnaeans]. See “What was the early Church like?” and “Who are the Church Fathers?”.",
      "6. The Eucharist and the sacraments: Catholics believe that the Eucharist is truly Christ's Body and Blood, “the source and summit of the Christian life” (CCC 1324; John 6:51–58), and that Christ acts in all seven sacraments. See “What is the Real Presence of Jesus in the Eucharist?”.",
      "7. Communion with the universal Church: to be Catholic is to belong to one family of faith across nations and centuries, united in one faith, the same sacraments and the communion of the bishops with the Pope, as Jesus prayed that his disciples might be one (John 17:20–21).",
      "8. Holiness and eternal life: the Church exists so that people may become saints and share God's life forever. Salvation is God's free gift of grace, received in faith and Baptism and lived out in love. See “How are we saved?” and “Are we saved by faith or by works?”.",
      "Other Christians: the Church teaches that those who believe in Christ and are properly baptized are in a real, though imperfect, communion with the Catholic Church (CCC 838), and are rightly called Christians and brothers and sisters [cite:unitatis-redintegratio]. Many elements of sanctification and truth, such as the written Word of God and the life of grace, are found outside her visible structure, and the Spirit of Christ uses other Churches and communities as means of salvation (CCC 819). With the Orthodox Churches, which have true sacraments and apostolic succession, communion is so profound that it lacks little (CCC 838).",
      "The fullness of the means of salvation: the Second Vatican Council teaches that it is through Christ's Catholic Church, “the universal help toward salvation,” that the fullness of the means of salvation can be received (CCC 816, quoting Unitatis Redintegratio 3). This is a claim about what Christ entrusted to his Church, not a judgment about anyone's personal faith or holiness.",
      "Taking your time: becoming Catholic is a free decision of faith. Ask questions, read, pray, and talk with a priest or your parish's OCIA team; asking does not commit you to anything.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "77", url: ccc("__PK") },
        { paragraphs: "816, 819, 838", url: ccc("__P29") },
        { paragraphs: "1324", url: ccc("__P3X") },
      ],
      scripture: [
        { passage: "John 14:6", url: bible("john/14") },
        { passage: "Matthew 16:18–19", url: bible("matthew/16") },
        { passage: "John 6:51–58", url: bible("john/6") },
        { passage: "John 17:20–21", url: bible("john/17") },
      ],
      documents: ["lumen-gentium", "unitatis-redintegratio"],
    },
    resources: ["video-schmitz-why-be-catholic", "video-schmitz-why-be-catholic-rules"],
    related: ["did-jesus-found-a-church", "peter-the-rock", "apostolic-succession", "what-is-sacred-tradition", "sola-scriptura", "catholic-bible-books", "early-church", "real-presence", "how-are-we-saved", "faith-and-works", "are-catholics-christians", "catholic-and-protestant-differences", "catholic-and-orthodox-differences"],
  },
];
