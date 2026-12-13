import type { StudiesSubject } from "../studies";

// Subject 9: God, Trinity and Christ (batch E4). Systematic theology, building on Subject 2 (natural theology),
// Subject 5 (Scripture) and the historical lessons of Subjects 7–8, which this subject does not repeat.
export const godTrinityChrist: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The heart of Catholic doctrine: the one God who is Father, Son and Holy Spirit, and the Son made man. Subjects 7 and 8 told how the councils came to their definitions; this subject asks what those definitions mean, how theologians have explained them, and where Catholic, Orthodox and Protestant theologians agree and differ.",
  prerequisites:
    "Subject 2's “God's Nature: Simplicity, Eternity and Perfection” and “Analogy and the Transcendentals”; Subject 8's lessons on the early councils and the filioque.",
  modules: [
    {
      id: "triune-god",
      title: "The Triune God",
      level: "intermediate",
      description: "One God in three persons: the mystery, the technical terms, and the missions of the Son and the Spirit.",
      lessons: [
        {
          slug: "the-mystery-of-the-trinity",
          title: "The Mystery of the Trinity",
          level: "intermediate",
          intro:
            "Christians confess one God, the God of Israel's Shema, and baptize in the name of the Father, the Son and the Holy Spirit. The Catechism calls the Trinity “the central mystery of Christian faith and life”: not a puzzle to be solved, but the truth of who God is, known only because God has revealed it. The Church speaks of one divine nature and three persons, distinguished only by their relations to one another.",
          why: "Every other Christian doctrine, from creation to grace to the sacraments, presupposes the Trinity. Learning its precise language protects against the two classic errors: three gods, or one God wearing three masks.",
          outcomes: [
            "How Scripture grounds both the oneness of God and the distinction of Father, Son and Spirit",
            "The basic terms: nature (substance), person, procession and relation",
            "Why the Church calls the Trinity a mystery in the strict sense",
          ],
          terms: [
            { term: "Consubstantial", meaning: "Of one and the same substance: each divine person is the whole of the one God, not a third of it (Catechism 253)." },
            { term: "Modalism", meaning: "The error that Father, Son and Spirit are only three ways the one God appears, not truly distinct persons." },
            { term: "Mystery (in the strict sense)", meaning: "A truth that could not be known without revelation and that, once revealed, still exceeds full understanding (Catechism 237)." },
          ],
          teaching:
            "Defined dogma: one God in three really distinct persons, consubstantial and coequal (Nicaea, Constantinople I; Lateran IV; Catechism 253–256). That the Trinity cannot be known by reason alone is Church teaching (Catechism 237). The analogies used to explain it, from Augustine's psychological image to modern “social” models, are theological explanations, not dogma.",
          resources: [
            { id: "st-ccc-trinity", role: "start", section: "Paragraphs 232–267 (especially 234, 237 and 253–256)", reviewed: "sections" },
            { id: "st-ti-triune-god", role: "start", alt: true },
            { id: "st-ce-trinity", role: "core", section: "Sections I–II (the dogma and its proof from Scripture)" },
            { id: "st-bible-deuteronomy-6", role: "primary", section: "Verse 4", reviewed: "sections" },
            { id: "st-bible-matthew-28", role: "primary", section: "Verse 19", reviewed: "sections" },
            { id: "st-bible-2corinthians-13", role: "primary", section: "Verse 13", reviewed: "sections" },
            { id: "st-npnf-constantinople", role: "primary", section: "The Creed of 381", reviewed: "sections" },
            { id: "st-oca-one-father", role: "further", why: "The Orthodox emphasis on the Father as the one source of the Son and the Spirit, in its own words.", reviewed: "sections" },
            { id: "bk-emery-trinity", role: "book" },
          ],
          related: ["what-is-the-trinity", "trinity-in-scripture", "who-is-god"],
        },
        {
          slug: "processions-relations-persons",
          title: "Processions, Relations and Persons",
          level: "advanced",
          intro:
            "How can there be real distinction in a God who is utterly simple? Augustine's answer, developed by Aquinas, is relation. In God nothing is said by way of accident; names are said either of the one substance or relatively. The Son proceeds from the Father as the Word, the Spirit as Love; these processions ground relations of origin that are really distinct from each other, and a divine person is a relation subsisting in the divine nature.",
          why: "This is the classical Western explanation of the Trinity and the background to the Catholic position on the filioque. It also shows how the philosophy of Subject 2 serves theology.",
          outcomes: [
            "Augustine's rule that in God names are said either of the substance or relatively",
            "Aquinas's account of two processions, of the Word and of Love",
            "Why Aquinas defines a divine person as a subsisting relation, and what the Lateran IV warning about analogy adds",
          ],
          terms: [
            { term: "Procession", meaning: "Origin of one divine person from another within God: the Son by generation, the Spirit by spiration." },
            { term: "Relation of origin", meaning: "Fatherhood, sonship and spiration: the only real distinctions in God, since everything else in God is one." },
            { term: "Subsisting relation", meaning: "Aquinas's account of a divine person: a relation that is not an accident but is the divine essence itself, existing as distinct (Summa I, q. 29, a. 4)." },
          ],
          teaching:
            "Church teaching: the persons are distinguished only by relations of origin, and “everything (in them) is one where there is no opposition of relationship” (Council of Florence, quoted in Catechism 255). Lateran IV warned that every likeness between creatures and God includes a greater unlikeness. Aquinas's psychological analogy and his definition of person are the classic theological explanation, widely followed but not themselves dogma.",
          resources: [
            { id: "st-ccc-trinity", role: "start", section: "Paragraphs 252–256 (the dogmatic terms)", reviewed: "sections" },
            { id: "st-summa-i-q27", role: "core", section: "Articles 1–3", reviewed: "sections" },
            { id: "st-summa-i-q28", role: "core", section: "Articles 1–3", reviewed: "sections" },
            { id: "st-summa-i-q29", role: "core", section: "Article 4", reviewed: "sections" },
            { id: "st-augustine-trinity-5", role: "primary", section: "Chapters 3–5", reviewed: "sections" },
            { id: "st-lateran-iv", role: "primary", section: "Constitution 2, “On the error of abbot Joachim”", reviewed: "sections" },
            { id: "st-ce-trinity", role: "further", section: "Section III (the theology of the Trinity)" },
            { id: "bk-emery-trinity", role: "book" },
          ],
          related: ["what-is-the-trinity"],
        },
        {
          slug: "the-divine-missions",
          title: "The Divine Missions: Theology and Economy",
          level: "advanced",
          intro:
            "The Fathers distinguished theologia, God's inner life, from oikonomia, God's works in history. The two are linked by the missions: the Son and the Spirit are sent into the world. Aquinas explains a mission as the eternal procession with a new way of existing in a creature. The persons act inseparably in every work, yet each acts in the way proper to him.",
          why: "The missions explain why Christian prayer and sacraments are Trinitarian, and how knowing Christ and receiving the Spirit is knowing God as God is.",
          outcomes: [
            "The distinction between theology and economy (Catechism 236)",
            "Aquinas's account of the visible and invisible missions",
            "Why the persons' works are inseparable, and what “appropriation” means",
          ],
          terms: [
            { term: "Mission", meaning: "The sending of a divine person: the eternal procession, together with a new way of being present in creatures (Summa I, q. 43, a. 1)." },
            { term: "Appropriation", meaning: "Attributing a common divine work to one person because of a likeness to what is proper to him, as creation to the Father." },
          ],
          teaching:
            "Church teaching: the divine works are common to the three persons, and the whole economy is their common work, while each shows forth what is proper to him (Catechism 258, 267). Karl Rahner's axiom that the “economic” Trinity is the “immanent” Trinity, and the debates about how far it holds, are theological opinion.",
          resources: [
            { id: "st-ccc-trinity", role: "start", section: "Paragraphs 236 and 257–260", reviewed: "sections" },
            { id: "st-summa-i-q43", role: "core", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-bible-john-14", role: "primary", section: "Verses 15–26", reviewed: "sections" },
            { id: "st-augustine-trinity-15", role: "primary", section: "Chapters 17 and 26 (the Spirit as Love and Gift)", reviewed: "sections" },
            { id: "st-ti-kilby-trinity", role: "further" },
            { id: "bk-emery-trinity", role: "book" },
          ],
          related: ["what-is-the-trinity", "who-is-the-holy-spirit"],
        },
      ],
    },
    {
      id: "trinitarian-development",
      title: "Trinitarian Theology: The Fathers and Today",
      level: "advanced",
      description: "How the Cappadocians and Augustine explained the faith of Nicaea, and how philosophers and theologians discuss it now.",
      lessons: [
        {
          slug: "ousia-and-hypostasis",
          title: "Ousia and Hypostasis: The Cappadocian Settlement",
          level: "advanced",
          intro:
            "After Nicaea, Greek theology needed words for what is one and what is three in God. Basil of Caesarea and Gregory of Nyssa distinguished ousia, the common essence, from hypostasis, the distinct and particular. Gregory of Nyssa then answered the obvious objection: if Peter, James and John are three men, why are Father, Son and Spirit not three gods? Gregory Nazianzen applied the same framework to the Holy Spirit.",
          why: "The Cappadocian vocabulary became the Church's shared language for the Trinity, in the East and the West. Reading it closely prevents the common misunderstanding that the Trinity is “three persons” in the modern psychological sense.",
          outcomes: [
            "The difference between ousia and hypostasis, and how it was fixed",
            "Gregory of Nyssa's argument against “three gods” from the one divine operation",
            "Why the analogy of three human individuals both helps and fails",
          ],
          terms: [
            { term: "Ousia", meaning: "Essence or substance: what God is, common to the three." },
            { term: "Hypostasis", meaning: "A distinct, concrete subsistent: in the Trinity, each of the three persons." },
          ],
          teaching:
            "The Cappadocian terms were received at Constantinople I (381) and became the Church's language for the Trinity. Their philosophical explanations, including the analogy of three individuals sharing one nature, are theological explanations, not dogma, and the Fathers themselves stressed their limits. Letter 38 is transmitted among Basil's letters; many scholars attribute it to Gregory of Nyssa.",
          resources: [
            { id: "st-hop-cappadocians", role: "start" },
            { id: "st-basil-letter-38", role: "core", section: "Sections 1–4", reviewed: "sections" },
            { id: "st-nyssa-not-three-gods", role: "primary", section: "The whole letter (short)", reviewed: "sections" },
            { id: "st-nazianzen-oration-31", role: "primary", section: "Section 26 (the gradual revelation of the Trinity)", reviewed: "sections" },
            { id: "st-gregory-nazianzen-oration-29", role: "further", section: "Section 2 (the monarchy of the Father)" },
            { id: "bk-ayres-nicaea", role: "book" },
          ],
          related: ["what-is-the-trinity", "who-are-the-church-fathers"],
        },
        {
          slug: "augustine-on-the-trinity",
          title: "Augustine's On the Trinity and Modern Debates",
          level: "advanced",
          intro:
            "Augustine's On the Trinity defends the equality of the persons from Scripture, explains their distinction by relation, and then looks for an image of the Trinity in the human mind: the mind, its knowledge of itself, and its love. Modern theology has argued about this inheritance. Some theologians proposed “social” models built on the three persons' communion; others, and many philosophers, find those models close to tritheism. Analytic philosophers now debate whether the doctrine is even coherent.",
          why: "Augustine shaped all later Western Trinitarian thought, and the modern debates show how the doctrine is still being explained and defended.",
          outcomes: [
            "Augustine's image of the Trinity in the mind (Book IX) and its purpose",
            "What “Latin” and “social” models of the Trinity are, and the main objections to each",
            "How a contemporary Catholic theologian approaches mystery and understanding",
          ],
          teaching:
            "Church teaching is the dogma of one God in three persons; it does not canonize any model. Augustine's psychological analogy is the classic Western explanation. Social Trinitarianism and its alternatives are theological and philosophical proposals; the Stanford Encyclopedia entry assesses them from a philosophical, not a Catholic, standpoint.",
          resources: [
            { id: "st-ti-kilby-trinity", role: "start" },
            { id: "st-augustine-trinity-9", role: "core", section: "Chapters 2–5 (mind, knowledge and love)", reviewed: "sections" },
            { id: "augustine-on-the-trinity-1", role: "primary", section: "Chapter 4 (the faith of the Catholic Church concerning the Trinity)" },
            { id: "st-augustine-trinity-15", role: "primary", section: "Chapters 17 and 26", reviewed: "sections" },
            { id: "st-sep-trinity", role: "further", section: "The introduction and section 1 (one-self theories), then the discussion of “social” theories" },
            { id: "st-iep-trinity", role: "further" },
            { id: "bk-emery-trinity", role: "book" },
          ],
          related: ["what-is-the-trinity", "augustine-of-hippo"],
        },
      ],
    },
    {
      id: "christology",
      title: "Christology: From the New Testament to Chalcedon and Beyond",
      level: "intermediate",
      description: "Who Jesus is in the New Testament, why the Word became flesh, the union of two natures, and Christ's human mind and will.",
      lessons: [
        {
          slug: "new-testament-christology",
          title: "Jesus in the New Testament: How High, How Early?",
          level: "intermediate",
          intro:
            "Writing some twenty-five to thirty years after the crucifixion, Paul cites what many scholars think is an earlier hymn in which Christ Jesus, being divine, empties himself, takes the form of a slave and is exalted above every name (Philippians 2). Colossians presents him as the visible image of the invisible God, and John's prologue as the Word who was God. Scholars debate how quickly Jesus came to be worshipped: some argue for a gradual development, others, such as Larry Hurtado, for very early devotion to Jesus alongside God.",
          why: "The Church's later definitions claim to state what the New Testament already confesses. This lesson tests that claim against the texts and against modern scholarship.",
          outcomes: [
            "The main New Testament passages that call Jesus divine or pre-existent",
            "The modern debate about early and late “high Christology”",
            "How the Church relates historical research to the faith of Chalcedon",
          ],
          terms: [
            { term: "High Christology", meaning: "An understanding of Jesus as divine and pre-existent, as opposed to a merely human messiah." },
            { term: "Kenosis", meaning: "“Self-emptying” (Philippians 2:7): the Son's taking the form of a slave." },
          ],
          teaching:
            "Church teaching: Jesus is true God and true man, and the New Testament witnesses to his divinity (Catechism 422–455; Dei Verbum 19). How early and how explicitly the first Christians worshipped Jesus is a historical question on which scholars, including Catholic scholars, disagree. The ITC's 1979 document is a theological study, not magisterial teaching.",
          resources: [
            { id: "st-ti-historical-jesus", role: "start" },
            { id: "st-itc-christology-1979", role: "core", section: "The sections on historical research and on the Council of Chalcedon", reviewed: "sections" },
            { id: "st-bible-philippians-2", role: "primary", section: "Verses 5–11", reviewed: "sections" },
            { id: "st-bible-colossians-1", role: "primary", section: "Verses 15–20", reviewed: "sections" },
            { id: "st-bible-john-1", role: "primary", section: "Verses 1–18" },
            { id: "st-yale-nt-11", role: "further", why: "A secular scholar on the Christology of John's Gospel." },
            { id: "bk-hurtado-lord-jesus", role: "book" },
          ],
          related: ["who-is-jesus", "divinity-of-jesus", "did-jesus-exist"],
        },
        {
          slug: "why-the-word-became-flesh",
          title: "Why the Word Became Flesh",
          level: "intermediate",
          intro:
            "The Creed answers: “for us men and for our salvation.” Athanasius explained that the Word took a body to undo death and to restore the image of God, so that “He was made man that we might be made God.” The Catechism gathers four reasons: to reconcile us with God, to make known God's love, to be our model of holiness, and to make us “partakers of the divine nature.” Medieval theologians then asked whether the Word would have become flesh if humanity had never sinned.",
          why: "The purpose of the Incarnation shapes how Christians understand salvation, the sacraments and the dignity of the body.",
          outcomes: [
            "Athanasius's argument for the Incarnation from death and the lost image",
            "The four reasons given in Catechism 456–460, including deification",
            "The disputed question whether the Incarnation depended on sin, and the Thomist and Scotist answers",
          ],
          terms: [
            { term: "Deification (theosis)", meaning: "Sharing by grace in the divine life (2 Peter 1:4), taught by East and West alike; not becoming God by nature." },
          ],
          teaching:
            "Church teaching: the Word became flesh for our salvation (Nicene Creed; Catechism 456–460). Whether the Incarnation would have happened without sin is an open question between theological schools: Aquinas thought it more fitting to say no while admitting the question is uncertain (Summa III, q. 1, a. 3); Scotus and the Franciscan tradition held that Christ was willed first, independently of sin.",
          resources: [
            { id: "st-ccc-word-made-flesh", role: "start", section: "Paragraphs 456–463", reviewed: "sections" },
            { id: "st-ti-meaning-incarnation", role: "start", alt: true },
            { id: "athanasius-on-the-incarnation", role: "core", section: "Chapters 1–10, then 54", reviewed: "sections" },
            { id: "st-summa-iii-q1", role: "primary", section: "Articles 2–3", reviewed: "sections" },
            { id: "st-b16-scotus", role: "further", why: "Benedict XVI on Scotus's view that the Incarnation was willed independently of sin." },
            { id: "bk-white-incarnate-lord", role: "book" },
            { id: "st-nd-step-christology", role: "course", why: "Optional and paid: a guided six-week course, for those who want structure and discussion. Everything needed for this lesson is free above." },
          ],
          related: ["incarnation", "who-is-jesus", "why-did-jesus-die"],
        },
        {
          slug: "the-hypostatic-union",
          title: "One Person in Two Natures",
          level: "advanced",
          intro:
            "Subject 8 told the story of Ephesus and Chalcedon; this lesson studies the doctrine. Cyril of Alexandria insisted that the Word himself was born, suffered and died in his own flesh, so Mary is truly Mother of God. Leo and Chalcedon added that the two natures remain whole, without confusion or change, without division or separation. Aquinas explains the union as taking place in the person of the Word. The Oriental Orthodox Churches rejected Chalcedon's language, yet modern common declarations have found the same faith expressed in different terms.",
          why: "Every claim about salvation in Christ depends on who the subject of his actions is. The modern agreements with the Oriental Orthodox show how terminology and faith can be distinguished.",
          outcomes: [
            "Cyril's principle that the one subject of Christ's acts is the Word, and the communication of idioms",
            "What Chalcedon's four adverbs exclude",
            "How the 1973 and 1984 common declarations relate to the Chalcedonian definition",
          ],
          terms: [
            { term: "Hypostatic union", meaning: "The union of divine and human natures in the one person (hypostasis) of the Word." },
            { term: "Communication of idioms", meaning: "Because there is one person, what belongs to either nature may be said of him: “God was born,” “the Son of God died.”" },
            { term: "Miaphysite", meaning: "The Oriental Orthodox formula “one incarnate nature of God the Word”, used in Cyril's sense, not as a mixture of natures." },
          ],
          teaching:
            "Defined dogma: one person, the Word, in two natures, divine and human, united without confusion, change, division or separation (Ephesus, Chalcedon; Catechism 464–469). The common declarations with the Coptic (1973) and Syrian (1984) Orthodox express agreement in faith while each Church keeps its own formulas; they are ecumenical agreements, not new definitions.",
          resources: [
            { id: "st-ccc-word-made-flesh", role: "start", section: "Paragraphs 464–469", reviewed: "sections" },
            { id: "st-ce-hypostatic-union", role: "core" },
            { id: "st-npnf-ephesus", role: "primary", section: "Cyril's letters to Nestorius", reviewed: "sections" },
            { id: "st-leo-tome", role: "primary", section: "Sections 3–5" },
            { id: "st-npnf-chalcedon", role: "primary", section: "The Definition of the Faith", reviewed: "sections" },
            { id: "st-summa-iii-q2", role: "primary", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-copts-1973", role: "further", why: "The shared confession with the Coptic Orthodox Church.", reviewed: "sections" },
            { id: "st-syrians-1984", role: "further", reviewed: "sections" },
            { id: "st-ti-white-christology", role: "further" },
            { id: "st-iep-incarnation", role: "further", why: "Philosophical objections to the coherence of the Incarnation and the main replies." },
            { id: "bk-white-incarnate-lord", role: "book" },
          ],
          related: ["incarnation", "mother-of-god", "divinity-of-jesus"],
        },
        {
          slug: "christs-mind-and-will",
          title: "Christ's Human Mind and Will",
          level: "advanced",
          intro:
            "If Christ is fully human, he has a human will and human knowledge. Maximus the Confessor defended this against Monothelitism, reading Jesus' prayer in Gethsemane, that the Father's will be done rather than his own, as the human will freely consenting to the divine; Constantinople III (681) defined two wills and two operations, not opposed. What Christ knew as man is a harder question. Aquinas held that his soul enjoyed the vision of God from conception; many modern theologians stress his growth and limitation instead; the International Theological Commission proposed a middle course.",
          why: "Christ's obedience, prayer and agony are real only if his human will and mind are real. The question of his knowledge is a live debate between theological schools.",
          outcomes: [
            "Why Constantinople III defined two wills, and Maximus's reading of Gethsemane",
            "Aquinas's account of Christ's three kinds of human knowledge",
            "The modern debate over Christ's consciousness and the ITC's four propositions",
          ],
          terms: [
            { term: "Monothelitism", meaning: "The seventh-century view that Christ has only one will, condemned at Constantinople III." },
            { term: "Beatific vision", meaning: "The direct vision of God enjoyed by the blessed; Aquinas attributed it to Christ's human soul throughout his life." },
          ],
          teaching:
            "Defined dogma: two natural wills and two natural operations in Christ, the human will following the divine without opposition (Constantinople III; Catechism 475). Church teaching: Christ had true human knowledge, which grew, and in his human knowledge he knew the Father and his mission (Catechism 471–474). Pius XII taught that Christ enjoyed the beatific vision from his conception (Mystici Corporis 75), following the Thomist tradition; how to understand this, and how it fits Christ's growth and suffering, is debated among theologians. The ITC's 1985 propositions are a theological study.",
          resources: [
            { id: "st-ccc-word-made-flesh", role: "start", section: "Paragraphs 470–478", reviewed: "sections" },
            { id: "st-b16-maximus", role: "start", alt: true, reviewed: "sections" },
            { id: "st-npnf-constantinople-iii", role: "core", section: "The definition of faith (“two natural wills and two natural operations”)", reviewed: "sections" },
            { id: "st-summa-iii-q18", role: "primary", section: "Articles 1 and 6", reviewed: "sections" },
            { id: "st-summa-iii-q9", role: "primary", section: "Articles 1–4", reviewed: "sections" },
            { id: "st-itc-consciousness-christ", role: "primary", section: "The four propositions", reviewed: "sections" },
            { id: "st-summa-iii-q10", role: "further", section: "Article 1" },
            { id: "st-ti-grace-knowledge-christ", role: "further" },
            { id: "st-mystici-corporis", role: "further", section: "Paragraph 75 (Christ's vision from his conception)", reviewed: "sections" },
            { id: "st-ti-white-consciousness", role: "further" },
            { id: "st-hop-maximus", role: "further" },
            { id: "st-ce-monothelitism", role: "further" },
            { id: "st-ce-knowledge-of-christ", role: "further" },
            { id: "bk-white-incarnate-lord", role: "book" },
          ],
          related: ["incarnation", "who-is-jesus"],
        },
        {
          slug: "the-mysteries-of-christs-life",
          title: "The Mysteries of Christ's Life",
          level: "intermediate",
          intro:
            "The Catechism moves from who Christ is to what he did and suffered. His whole earthly life, “his words and deeds, his silences and sufferings”, is a revelation of the Father, a mystery of redemption and a mystery of recapitulation (Catechism 516–518). Irenaeus taught that Christ “recapitulated” the history of humanity in himself. Aquinas gave a long series of questions in the Summa (III, qq. 27–59) to the events of Christ's life, asking of each why it was fitting: the Nativity, the baptism, the temptation, the miracles, the Transfiguration, the Passion and the Ascension.",
          why: "Here Christology meets prayer: the liturgical year and the mysteries of the Rosary follow the same events. The lesson connects the doctrine of the previous lessons with the Gospel narratives studied in Subject 5.",
          outcomes: [
            "Why the Catechism calls Christ's whole life revelation, redemption and recapitulation (Catechism 516–521)",
            "The theological meaning of the Nativity, the hidden life, the baptism, the temptation, the proclamation of the Kingdom, the miracles and the Transfiguration",
            "How the Passion, Resurrection and Ascension complete the mysteries, and how historical events, their theological interpretation and defined teaching differ",
          ],
          terms: [
            { term: "Recapitulation", meaning: "Irenaeus's idea that Christ “sums up” and renews in himself the whole history of humanity (Catechism 518)." },
            { term: "Mysteries of Christ's life", meaning: "In the Catechism's usage, the events of Christ's life seen as revealing the Father and bringing about salvation (Catechism 512–521)." },
          ],
          teaching:
            "Defined teaching concerns the essentials confessed in the Creed: the virginal conception and birth, the Passion and death under Pontius Pilate, the Resurrection and the Ascension. The Gospels narrate the other events; their historicity is studied by exegesis (Subject 5), and their meaning is set out by the Catechism (512–570). Aquinas's arguments from fittingness are theological explanation, not dogma. The Passion and its saving power are studied further in Subject 10.",
          resources: [
            { id: "st-ti-life-of-christ", role: "start" },
            { id: "st-ccc-mysteries", role: "core", section: "Paragraphs 512–570", reviewed: "sections" },
            { id: "irenaeus-against-heresies-3-18", role: "primary", section: "The chapter (short), especially its closing section", reviewed: "sections" },
            { id: "st-leo-sermon-21", role: "primary", section: "Section 3 (“Christian, acknowledge your dignity”)", reviewed: "sections" },
            { id: "st-bible-luke-2", role: "primary", section: "Verses 1–20 and 41–52", reviewed: "sections" },
            { id: "st-bible-matthew-3", role: "primary", section: "Verses 13–17", reviewed: "sections" },
            { id: "st-bible-matthew-4", role: "primary", section: "Verses 1–11", reviewed: "sections" },
            { id: "st-bible-mark-1", role: "primary", section: "Verses 14–15", reviewed: "sections" },
            { id: "st-bible-mark-9", role: "primary", section: "Verses 2–8", reviewed: "sections" },
            { id: "st-bible-acts-1", role: "primary", section: "Verses 6–11", reviewed: "sections" },
            { id: "st-summa-iii-q39", role: "primary", section: "Article 1 (the baptism)", reviewed: "sections" },
            { id: "st-summa-iii-q41", role: "primary", section: "Article 1 (the temptation)", reviewed: "sections" },
            { id: "st-summa-iii-q43", role: "primary", section: "Articles 1 and 4 (the miracles)", reviewed: "sections" },
            { id: "st-summa-iii-q45", role: "primary", section: "Article 1 (the Transfiguration)", reviewed: "sections" },
            { id: "st-summa-iii-q57", role: "further", section: "Articles 1 and 6 (the Ascension)", reviewed: "sections" },
            { id: "st-summa-iii-q36", role: "further", section: "Article 1 (the manifestation of the Nativity)", reviewed: "sections" },
            { id: "st-ccc-ascension", role: "further", section: "Paragraphs 659–664", reviewed: "sections" },
            { id: "rosarium-virginis-mariae", role: "further", section: "Paragraphs 19–25 (the mysteries, including the “mysteries of light”)", reviewed: "sections" },
            { id: "st-ti-pine-mysteries", role: "further" },
            { id: "st-ce-transfiguration", role: "further" },
            { id: "st-ce-miracle", role: "further" },
            { id: "bk-ratzinger-jesus-nazareth", role: "book" },
          ],
          related: ["incarnation", "what-did-jesus-teach", "the-rosary", "liturgical-year", "ascension"],
        },
        {
          slug: "the-resurrection-of-christ",
          title: "The Resurrection of Jesus Christ",
          level: "intermediate",
          intro:
            "Christians confess that Jesus, crucified and buried, rose bodily on the third day. The Catechism calls the Resurrection a real event with manifestations that were historically verified, yet also a transcendent event that no one witnessed and that surpasses history (Catechism 639, 643, 647). It was not a return to earthly life like that of Lazarus, but a passage to glorified life (646). It is the work of the whole Trinity (648). Paul links the Resurrection to our justification (Romans 4:25) and calls the risen Christ the first fruits of our own resurrection (1 Corinthians 15).",
          why: "Paul writes that if Christ was not raised, Christian faith is empty (1 Corinthians 15:17). This lesson studies the theology of the Resurrection; the historical and apologetic case is treated in the existing topics, and the resurrection of the dead in Subject 10.",
          outcomes: [
            "The difference between resurrection and resuscitation, and what Scripture and Aquinas say about Christ's glorified body",
            "The Resurrection as the work of the Trinity, and its place in redemption, justification and our own resurrection (Catechism 648–655)",
            "How the Church relates historical evidence to faith, and how contemporary scholars assess the evidence",
          ],
          terms: [
            { term: "Resuscitation", meaning: "A return to ordinary earthly life, which ends again in death, as with Jairus's daughter or Lazarus (Catechism 646)." },
            { term: "Glorified body", meaning: "Christ's risen body: truly his own, bearing his wounds, but no longer bound by space and time (Catechism 645; Summa III, q. 54)." },
          ],
          teaching:
            "Defined dogma: Christ truly rose from the dead on the third day (the Creeds; Catechism 638–658). Church teaching: the Resurrection is a real, historical event with historical signs, the empty tomb and the appearances, and at the same time a transcendent event that is an object of faith (Catechism 639–647); in it the three divine persons act together (648). How far historical reasoning alone can establish it is debated among scholars, including the authors of the optional books. Aquinas's account of the glorified body and of the Resurrection's causality is theological explanation.",
          resources: [
            { id: "st-b16-resurrection-paul", role: "start", reviewed: "sections" },
            { id: "st-ti-paschal-mystery", role: "start", alt: true },
            { id: "st-ccc-resurrection-christ", role: "core", section: "Paragraphs 638–658", reviewed: "sections" },
            { id: "st-bible-1corinthians-15", role: "primary", section: "Verses 1–28 and 42–49", reviewed: "sections" },
            { id: "st-bible-luke-24", role: "primary", section: "Verses 1–12 and 36–43", reviewed: "sections" },
            { id: "st-bible-john-20", role: "primary", section: "Verses 19–29", reviewed: "sections" },
            { id: "st-bible-romans-4", role: "primary", section: "Verse 25", reviewed: "sections" },
            { id: "st-bible-romans-6", role: "primary", section: "Verses 3–11", reviewed: "sections" },
            { id: "st-summa-iii-q53", role: "primary", section: "Articles 1 and 4", reviewed: "sections" },
            { id: "st-summa-iii-q54", role: "primary", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-summa-iii-q56", role: "primary", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-ce-resurrection-christ", role: "further", why: "The classic objections, such as the vision theory, and replies, from a 1911 apologetic standpoint.", reviewed: "sections" },
            { id: "st-iep-resurrection", role: "further", why: "Philosophical questions about bodily resurrection and personal identity." },
            { id: "bk-ratzinger-holy-week", role: "book" },
            { id: "bk-wright-resurrection", role: "book" },
            { id: "bk-allison-resurrection", role: "book" },
          ],
          related: ["resurrection", "was-jesus-crucified", "did-jesus-exist"],
        },
      ],
    },
    {
      id: "holy-spirit",
      title: "The Holy Spirit",
      level: "intermediate",
      description: "The divinity of the Spirit, the theology of his procession, and the Spirit's gifts in the Church.",
      lessons: [
        {
          slug: "the-divinity-of-the-spirit",
          title: "The Divinity of the Holy Spirit",
          level: "intermediate",
          intro:
            "Jesus promised to send the Spirit as Advocate, and the Spirit came at Pentecost. In the fourth century some Christians who accepted the Son's divinity denied the Spirit's. Basil argued from worship and baptism that the Spirit is glorified with the Father and the Son; Gregory Nazianzen explained why Scripture reveals the Spirit's divinity more gradually: the Old Testament proclaimed the Father openly and the Son more obscurely, the New the Son, and the Spirit now dwells among us.",
          why: "The Spirit is often the least understood person of the Trinity. The Fathers' arguments show how prayer and liturgy shaped doctrine.",
          outcomes: [
            "The New Testament witness to the Spirit as personal and divine",
            "Basil's argument from the doxology and baptism",
            "Gregory Nazianzen's account of the gradual revelation of the Trinity",
          ],
          terms: [
            { term: "Paraclete", meaning: "“One called to one's side”: advocate, consoler (John 14:16; Catechism 692)." },
            { term: "Pneumatomachians", meaning: "“Fighters against the Spirit”: those who denied the Spirit's divinity, condemned in 381." },
          ],
          teaching:
            "Defined dogma: the Holy Spirit is Lord and giver of life, worshipped and glorified with the Father and the Son (Constantinople I; Catechism 685, 689). Gregory Nazianzen's account of gradual revelation is a theological explanation.",
          resources: [
            { id: "st-ccc-holy-spirit", role: "start", section: "Paragraphs 689–690, then “Next” for 691–701 (the Spirit's names and titles)", reviewed: "sections" },
            { id: "basil-on-the-holy-spirit", role: "core", section: "Chapters 16 and 19", reviewed: "sections" },
            { id: "st-nazianzen-oration-31", role: "primary", section: "Sections 26–27", reviewed: "sections" },
            { id: "st-bible-john-14", role: "primary", section: "Verses 15–26", reviewed: "sections" },
            { id: "st-bible-acts-2", role: "primary", section: "Verses 1–13", reviewed: "sections" },
            { id: "st-ce-holy-ghost", role: "further", section: "Sections on the divinity of the Holy Ghost" },
            { id: "bk-congar-holy-spirit", role: "book" },
          ],
          related: ["who-is-the-holy-spirit"],
        },
        {
          slug: "theology-of-the-procession",
          title: "The Theology of the Spirit's Procession",
          level: "advanced",
          intro:
            "Subject 8 told the history of the filioque; this lesson studies the theology on both sides. Augustine taught that the Spirit proceeds from the Father and the Son, yet “principally” from the Father, as from the one who gives the Son everything. Aquinas argued that the Son and the Spirit could not be distinct unless they were related by origin, and accepted “from the Father through the Son.” John of Damascus, for the Greek tradition, wrote that we do not say the Spirit is from the Son, though he is the Spirit of the Son, “communicated through the Son.” Orthodox theology stresses the Father as sole source.",
          why: "The filioque is a test case for whether two traditions can say the same thing differently. Understanding each side's reasons is the precondition of honest dialogue.",
          outcomes: [
            "Augustine's “principally from the Father” and why it matters",
            "Aquinas's argument from relations, and his acceptance of “through the Son” (Summa I, q. 36)",
            "The Greek patristic and Orthodox emphasis on the monarchy of the Father, and the 1995 clarification's attempt at reconciliation",
          ],
          terms: [
            { term: "Monarchy of the Father", meaning: "The Father as the one principle without principle of the Son and the Spirit, affirmed by both traditions." },
            { term: "Spiration", meaning: "The act by which the Spirit proceeds; Latin theology attributes it to the Father and the Son as one principle." },
          ],
          teaching:
            "Catholic teaching: the Spirit proceeds eternally from the Father and the Son as from one principle; this complements the Eastern “from the Father through the Son” (Florence; Catechism 246–248). The 1995 clarification affirms that the Father is the sole source of the whole Trinity. Aquinas's argument that only relations of origin can distinguish the Son and the Spirit is theological reasoning; Orthodox theologians reject it. Whether the remaining difference is church-dividing is under dialogue.",
          resources: [
            { id: "st-ccc-trinity-procession", role: "start", section: "Paragraphs 243–248", reviewed: "sections" },
            { id: "st-pcpcu-filioque-1995", role: "core", reviewed: "sections" },
            { id: "st-augustine-trinity-15", role: "primary", section: "Chapters 17 and 26 (“principally”)", reviewed: "sections" },
            { id: "st-summa-i-q36", role: "primary", section: "Articles 2–4", reviewed: "sections" },
            { id: "st-damascene-exposition-1", role: "primary", section: "Chapters 8 and 12", reviewed: "sections" },
            { id: "st-oca-one-father", role: "further", why: "The Orthodox emphasis on the Father as sole source, in its own words.", reviewed: "sections" },
            { id: "st-oca-holy-spirit", role: "further", reviewed: "sections" },
            { id: "st-summa-i-q37", role: "further", section: "Article 1 (the Spirit as Love)" },
            { id: "bk-siecienski-filioque", role: "book" },
            { id: "bk-congar-holy-spirit", role: "book" },
          ],
          related: ["who-is-the-holy-spirit", "catholic-and-orthodox-differences"],
        },
        {
          slug: "the-spirit-in-the-church",
          title: "The Spirit as Gift: Grace, Gifts and Charisms",
          level: "intermediate",
          intro:
            "Augustine and Aquinas name the Spirit “Love” and “Gift”; John Paul II called him “Person-Love” and “Person-Gift.” The Spirit sanctifies the Church and every believer: through the seven gifts that make the soul docile to his promptings, and through charisms given for building up the Church. Vatican II taught that the Spirit equips the Church with both hierarchical and charismatic gifts; a 2016 letter called them “co-essential.”",
          why: "The theology of the Spirit becomes concrete here: how God acts in ordinary Christian life, and how charismatic renewal and Church order belong together.",
          outcomes: [
            "Why “Gift” and “Love” are proper names of the Holy Spirit",
            "The seven gifts and how Aquinas distinguishes them from the virtues",
            "Charisms in 1 Corinthians 12 and in Lumen Gentium 12, and their relation to the hierarchy",
          ],
          terms: [
            { term: "Charism", meaning: "A gift of grace given for the good of others and the building up of the Church (1 Corinthians 12:7; Catechism 799)." },
          ],
          teaching:
            "Church teaching: the Spirit dwells in the Church and gives both hierarchical and charismatic gifts (Lumen Gentium 4, 12; Iuvenescit Ecclesia). The seven gifts are part of the Church's common teaching (Catechism 1830–1831). Aquinas's precise distinction between gifts and virtues is a theological position.",
          resources: [
            { id: "dominum-et-vivificantem", role: "start", section: "Paragraphs 8–10 (Person-Love and Person-Gift)", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Paragraphs 4 and 12", reviewed: "sections" },
            { id: "st-iuvenescit-ecclesia", role: "core", section: "The sections on hierarchical and charismatic gifts as “co-essential”", reviewed: "sections" },
            { id: "st-bible-1corinthians-12", role: "primary", section: "Verses 1–11", reviewed: "sections" },
            { id: "st-summa-i-q38", role: "primary", section: "Article 2", reviewed: "sections" },
            { id: "st-summa-i-ii-q68", role: "primary", section: "Articles 1 and 4", reviewed: "sections" },
            { id: "bk-congar-holy-spirit", role: "book" },
          ],
          related: ["who-is-the-holy-spirit", "confirmation"],
        },
      ],
    },
  ],
};
