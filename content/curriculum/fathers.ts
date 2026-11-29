import type { StudiesSubject } from "../studies";

// Subject 7: Early Christianity and the Church Fathers (batch E3).
export const fathers: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The first centuries of the Church through its own writers: the apostolic Fathers and apologists, the martyrs, the great Fathers of East and West, the rise of monasticism, and how the Fathers read Scripture. Primary texts are at the center, with Benedict XVI's catecheses and modern scholarship as guides.",
  prerequisites: "Subject 5's lessons on the canon and on typology; Subject 6's lesson on Scripture and Tradition.",
  modules: [
    {
      id: "apostolic-fathers-apologists",
      title: "The Apostolic Fathers and the Apologists",
      level: "foundational",
      description: "Who the Fathers are, the earliest writings after the New Testament, and the first defenders of the faith.",
      lessons: [
        {
          slug: "who-are-the-fathers",
          title: "Who Are the Church Fathers?",
          level: "foundational",
          intro:
            "The Fathers of the Church are the early Christian writers recognized for orthodox teaching, holiness of life, antiquity and the Church's approval. They are conventionally dated to the end of the patristic era, around Gregory the Great (604) in the West and John of Damascus (c. 749) in the East.",
          why: "The Fathers are a principal witness to Tradition and the bridge between the apostles and the later Church.",
          outcomes: [
            "The traditional marks of a Father of the Church",
            "The main periods and languages of patristic literature",
            "Why the Church gives the Fathers particular weight, and its limits",
          ],
          teaching:
            "Church teaching gives special weight to the Fathers' consensus in interpreting Scripture (Trent, Session 4; Vatican I, Dei Filius chapter 2). An individual Father's opinion is not thereby Church teaching, and the Fathers sometimes disagreed.",
          resources: [
            { id: "ce-fathers-of-the-church", role: "start", reviewed: "sections" },
            { id: "st-hop-greek-fathers", role: "start", alt: true },
            { id: "dei-verbum", role: "core", section: "Paragraph 8: the Fathers as witnesses to Tradition" },
            { id: "st-hop-latin-fathers", role: "further" },
            { id: "bk-wilken-first-thousand", role: "book" },
          ],
          related: ["who-are-the-church-fathers", "early-church"],
        },
        {
          slug: "apostolic-fathers",
          title: "The Apostolic Fathers",
          level: "intermediate",
          intro:
            "The “apostolic Fathers” are the earliest Christian writings after the New Testament, from about 70 to 150: the Didache, the First Letter of Clement, the letters of Ignatius of Antioch, Polycarp's letter, and others. They show a Church already organized around baptism, the Eucharist and its ministers.",
          why: "These texts are the earliest evidence for Christian worship and Church order outside the New Testament, and they are cited in debates about the early Church.",
          outcomes: [
            "What the Didache shows about baptism, the Eucharist and Christian life",
            "What 1 Clement and Ignatius say about Church order and the bishop",
            "How scholars date these texts, and where dates are uncertain",
          ],
          teaching: "Dates and authorship of several apostolic Fathers are uncertain (the Didache is dated anywhere from the late first to the early second century). These texts are witnesses to Tradition, not Scripture.",
          resources: [
            { id: "st-b16-ignatius", role: "start", reviewed: "sections" },
            { id: "st-yale-nt-25", role: "core", reviewed: "sections" },
            { id: "didache", role: "primary", section: "Chapters 7–10 and 14", reviewed: "sections" },
            { id: "clement-1-corinthians", role: "primary", section: "Chapters 40–44" },
            { id: "ignatius-smyrnaeans", role: "primary", section: "Chapters 6–8" },
            { id: "st-b16-clement", role: "further" },
            { id: "bk-holmes-apostolic-fathers", role: "book" },
          ],
          related: ["early-church", "apostolic-succession"],
        },
        {
          slug: "the-apologists",
          title: "The Apologists: Justin and Irenaeus",
          level: "intermediate",
          intro:
            "In the second century, Christian writers defended the faith to the Roman world and against the Gnostics. Justin Martyr argued that the Logos, the Word, had sown seeds of truth in philosophy, and described Christian baptism and Sunday Eucharist to the emperor. Irenaeus answered the Gnostics with the rule of faith and the public succession of bishops.",
          why: "The apologists began the dialogue between Christian faith and philosophy, and Irenaeus is a key witness to Scripture, Tradition and the Church.",
          outcomes: [
            "Justin's account of Christian worship in his First Apology",
            "Justin's idea of the “seeds of the Word”",
            "Irenaeus's answer to Gnosticism",
          ],
          resources: [
            { id: "st-b16-justin", role: "start", reviewed: "sections" },
            { id: "st-b16-irenaeus", role: "start", alt: true },
            { id: "justin-first-apology", role: "primary", section: "Chapters 46 and 61–67", reviewed: "sections" },
            { id: "st-diognetus", role: "primary", section: "Chapters 5–6", reviewed: "sections" },
            { id: "irenaeus-against-heresies-3-3", role: "primary" },
            { id: "st-hop-greek-fathers", role: "further" },
          ],
          related: ["early-church"],
        },
      ],
    },
    {
      id: "martyrs-persecution",
      title: "Martyrs and Persecution",
      level: "intermediate",
      description: "Roman persecution of Christians, and what the martyrs' own accounts show.",
      lessons: [
        {
          slug: "roman-persecution",
          title: "Persecution in the Roman Empire",
          level: "intermediate",
          intro:
            "Christians were persecuted intermittently for two and a half centuries: locally under Nero and in the second century, empire-wide under Decius (250) and in the Great Persecution under Diocletian (303–311). Pliny's letter to Trajan shows how a Roman governor handled Christians. Toleration came under Galerius and Constantine.",
          why: "Persecution shaped early Christian identity, its theology of martyrdom and its relationship with the state.",
          outcomes: [
            "The main phases of persecution and their causes",
            "What Pliny's and Tacitus's accounts show about Roman views of Christians",
            "How toleration came about, and what historians debate about its extent",
          ],
          contentNote: "The Roman and Christian sources describe executions, including Nero's burning of Christians (Tacitus).",
          teaching: "Historians debate the number of martyrs, the legal basis of persecution and how systematic it was before 250. Ancient Christian sources sometimes heighten the drama.",
          resources: [
            { id: "st-yale-hist-3", role: "start", reviewed: "sections" },
            { id: "st-ce-persecution", role: "core", why: "A detailed older account; note its 1911 date." },
            { id: "pliny-letters-10-96", role: "primary", reviewed: "sections" },
            { id: "tacitus-annals-15", role: "primary", section: "Chapter 44" },
            { id: "lactantius-deaths-of-persecutors", role: "primary", section: "Chapters 34 and 48: the edicts of toleration" },
            { id: "st-yale-nt-25", role: "further" },
          ],
          related: ["martyrdom", "early-church"],
        },
        {
          slug: "the-martyrs-own-words",
          title: "The Martyrs in Their Own Words",
          level: "intermediate",
          intro:
            "Early Christians preserved accounts of their martyrs: Ignatius's letter to the Romans on his way to death, the Martyrdom of Polycarp, and the Passion of Perpetua and Felicity, which includes Perpetua's own prison diary. These texts shaped Christian ideas of witness, courage and the communion of saints.",
          why: "Martyr accounts are among the most powerful early Christian texts, and they show how the early Church understood death, faith and holiness.",
          outcomes: [
            "What Ignatius, Polycarp's community and Perpetua understood martyrdom to be",
            "How the early Church honored the martyrs",
            "How historians read martyr accounts as sources",
          ],
          contentNote: "These ancient accounts describe imprisonment, torture and execution. They are historical and devotional texts, not sensational ones, but some readers may find them distressing.",
          teaching: "The Church honors the martyrs' witness, not the seeking of death; later Church teaching distinguishes martyrdom from provoking persecution.",
          resources: [
            { id: "st-b16-ignatius", role: "start" },
            { id: "ignatius-romans", role: "primary", section: "Chapters 4–7" },
            { id: "martyrdom-of-polycarp", role: "primary", section: "Chapters 9–18", reviewed: "sections" },
            { id: "passion-perpetua-felicity", role: "primary", section: "Chapters 1–3 (in this translation’s division): Perpetua’s own account of her imprisonment and visions; chapter 6 tells of the martyrdom", reviewed: "sections" },
            { id: "st-yale-nt-25", role: "core", why: "A secular historian on martyrdom and the early Church." },
          ],
          related: ["martyrdom"],
        },
      ],
    },
    {
      id: "great-fathers",
      title: "The Great Fathers of East and West",
      level: "intermediate",
      description: "Athanasius and the Cappadocians in the East; Ambrose, Jerome, Augustine, Leo and Gregory in the West.",
      lessons: [
        {
          slug: "fathers-of-the-east",
          title: "Athanasius and the Cappadocians",
          level: "intermediate",
          intro:
            "In the fourth century, Athanasius of Alexandria defended the Council of Nicaea against Arianism, and the Cappadocians (Basil the Great, Gregory of Nazianzus and Gregory of Nyssa) developed the language of one divine nature in three persons. John Chrysostom, the great preacher, belongs to the next generation.",
          why: "These Fathers shaped the doctrine of the Trinity professed in the Creed, and they remain the theological masters of the Christian East.",
          outcomes: [
            "Athanasius's argument from the Incarnation",
            "How the Cappadocians distinguished nature and persons",
            "The pastoral theology of John Chrysostom",
          ],
          resources: [
            { id: "st-b16-athanasius", role: "start", reviewed: "sections" },
            { id: "st-hop-cappadocians", role: "start", alt: true },
            { id: "st-b16-basil", role: "core" },
            { id: "athanasius-on-the-incarnation", role: "primary", section: "Chapters 8–10 and 54" },
            { id: "basil-on-the-holy-spirit", role: "primary", section: "Chapters 9 and 18" },
            { id: "st-gregory-nazianzen-oration-29", role: "primary", section: "Sections 2–3 (the monarchy of the Father) and 19–20", reviewed: "sections" },
            { id: "st-b16-gregory-nazianzus", role: "further" },
            { id: "st-b16-chrysostom", role: "further" },
            { id: "bk-kelly-early-doctrines", role: "book", section: "Chapters on the Trinity" },
          ],
          related: ["what-is-the-trinity", "council-of-nicaea"],
        },
        {
          slug: "fathers-of-the-west",
          title: "Ambrose, Jerome, Augustine, Leo and Gregory",
          level: "intermediate",
          intro:
            "The Latin Fathers shaped Western Christianity: Ambrose, bishop of Milan; Jerome, translator of the Vulgate; Augustine, the most influential theologian of the West; Leo the Great, whose Tome was received at Chalcedon; and Gregory the Great, pope and pastor at the end of the ancient world.",
          why: "Western theology, liturgy and spirituality grow from these writers, and the Doctors of the Church begin with them.",
          outcomes: [
            "The contribution of each of the five Latin Fathers",
            "Augustine's conversion and its place in the Confessions",
            "Gregory the Great's model of the pastor",
          ],
          resources: [
            { id: "b16-audience-augustine", role: "start", reviewed: "sections" },
            { id: "st-hop-latin-fathers", role: "start", alt: true },
            { id: "st-yale-hist-4", role: "core", why: "A secular historian on the Christian Roman Empire and its bishops.", reviewed: "sections" },
            { id: "st-augustine-confessions-8", role: "primary", section: "Chapters 5–12", reviewed: "sections" },
            { id: "st-gregory-pastoral-rule-2", role: "primary", section: "Chapters 1–6" },
            { id: "st-jerome-letter-53", role: "primary", section: "Sections 3–9" },
            { id: "st-b16-ambrose", role: "further" },
            { id: "st-b16-jerome", role: "further" },
            { id: "st-b16-leo", role: "further" },
            { id: "st-b16-gregory-great", role: "further" },
            { id: "bk-brown-augustine", role: "book" },
          ],
          related: ["who-are-the-church-fathers"],
        },
      ],
    },
    {
      id: "monasticism",
      title: "Monasticism",
      level: "intermediate",
      description: "The desert, the monastery, and their legacy.",
      lessons: [
        {
          slug: "desert-monasticism",
          title: "The Desert Fathers and Mothers",
          level: "intermediate",
          intro:
            "From the late third century, Christians withdrew to the Egyptian and Syrian deserts to seek God in prayer and asceticism. Athanasius's Life of Antony made the hermit Antony a model; Pachomius founded communal monasteries. John Cassian brought desert teaching to the West, centered on purity of heart.",
          why: "Monasticism shaped Christian prayer, spirituality and culture for more than a thousand years.",
          outcomes: [
            "Why early Christians went to the desert",
            "What the Life of Antony shows about early monastic ideals",
            "Cassian's account of the goal of the monastic life",
          ],
          resources: [
            { id: "st-hop-asceticism", role: "start" },
            { id: "st-yale-hist-13", role: "core", reviewed: "sections" },
            { id: "st-athanasius-life-antony", role: "primary", section: "Chapters 1–15", reviewed: "sections" },
            { id: "st-cassian-conference-1", role: "primary", section: "Chapters 4–7: the goal and end of the monk", reviewed: "sections" },
            { id: "st-ce-monasticism", role: "further" },
          ],
        },
        {
          slug: "benedict-and-the-monastery",
          title: "Benedict and Western Monasticism",
          level: "intermediate",
          intro:
            "St. Benedict of Nursia (c. 480–547) wrote a Rule for monks living in community that balanced prayer, work and reading. Gregory the Great's account of his life spread his fame, and the Rule became the basis of Western monasticism, preserving learning through the early Middle Ages.",
          why: "The Rule of Benedict remains one of the most influential texts of Christian spirituality, and Benedictine monasteries shaped European culture.",
          outcomes: [
            "The structure and spirit of the Rule of Benedict",
            "The balance of prayer and work",
            "The role of monasteries in preserving learning",
          ],
          resources: [
            { id: "st-b16-benedict", role: "start", reviewed: "sections" },
            { id: "st-yale-hist-13", role: "core" },
            { id: "benedict-rule", role: "primary", section: "Prologue and chapters 1, 4, 5, 48 and 72", reviewed: "sections" },
            { id: "st-ce-monasticism", role: "further" },
          ],
        },
      ],
    },
    {
      id: "patristic-exegesis",
      title: "How the Fathers Read Scripture",
      level: "advanced",
      description: "Origen and the Alexandrian tradition, and Augustine's rules for interpretation.",
      lessons: [
        {
          slug: "origen",
          title: "Origen and the Spiritual Reading of Scripture",
          level: "advanced",
          intro:
            "Origen of Alexandria (c. 185–254) was the first great Christian biblical scholar, author of the Hexapla and countless commentaries. In On First Principles he set out a theory of Scripture's bodily, psychic and spiritual senses. Some of his speculative ideas were later condemned, and scholars debate how far those condemnations fit what he taught.",
          why: "Origen shaped Christian exegesis for centuries, and he is a case study in distinguishing a theologian's lasting contribution from his errors.",
          outcomes: [
            "Origen's theory of the senses of Scripture in On First Principles IV",
            "His achievement as a biblical scholar",
            "Which teachings associated with him were condemned, and the debate about that",
          ],
          teaching:
            "Origen is not venerated as a saint. In the sixth century, anathemas were issued against Origenist teachings (by Emperor Justinian in 543, and in connection with the Second Council of Constantinople in 553); historians debate the anathemas' conciliar status and whether the condemned positions were Origen's own or those of later Origenists. The Church nonetheless values much of his exegesis and spiritual teaching.",
          resources: [
            { id: "st-b16-origen-1", role: "start", reviewed: "sections" },
            { id: "st-hop-origen", role: "start", alt: true },
            { id: "st-sep-origen", role: "core", section: "Sections 1–3", reviewed: "sections" },
            { id: "st-iep-origen", role: "core", alt: true },
            { id: "st-origen-de-principiis-4", role: "primary", section: "Chapter 1, sections 11–13 (the threefold sense)", reviewed: "sections" },
            { id: "st-b16-origen-2", role: "further" },
          ],
        },
        {
          slug: "augustine-on-interpretation",
          title: "Augustine's Rules for Reading Scripture",
          level: "advanced",
          intro:
            "In On Christian Doctrine, Augustine teaches how to read Scripture: things and signs, the rule that any reading must build up love of God and neighbor, and methods for telling literal from figurative language. John Cassian's four senses and the medieval tradition grew from these foundations.",
          why: "Augustine's principles still underlie Catholic interpretation and connect the Fathers to the Catechism's teaching on the senses.",
          outcomes: [
            "Augustine's rule of charity in interpretation",
            "How to tell literal from figurative language, according to Augustine",
            "How Cassian's four senses relate to Augustine",
          ],
          resources: [
            { id: "st-ccc-senses", role: "start", section: "Paragraphs 115–119" },
            { id: "st-augustine-doctrina-1", role: "primary", section: "Chapters 35–40: love as the goal of Scripture", reviewed: "sections" },
            { id: "st-augustine-doctrina-3", role: "primary", section: "Chapters 10–16: literal and figurative expressions", reviewed: "sections" },
            { id: "st-cassian-conference-14", role: "core", section: "Chapter 8" },
            { id: "st-yale-nt-22", role: "further" },
            { id: "bk-danielou-shadows", role: "book" },
          ],
          related: ["how-to-read-the-bible"],
        },
      ],
    },
  ],
};
