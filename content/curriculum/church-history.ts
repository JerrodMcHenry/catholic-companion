import type { StudiesSubject } from "../studies";

// Subject 8: Church History and the Ecumenical Councils (batch E3).
export const churchHistory: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The history of the Church through its councils and turning points: the early councils from Nicaea to Chalcedon, the separation of East and West, the medieval Church and its universities, the Reformation and Trent, and the First and Second Vatican Councils. Each lesson reads the councils' own texts alongside historians, including those who see the events differently.",
  prerequisites: "Subject 7, especially the great Fathers; for the councils, Subject 9 (God, Trinity and Christ) will go deeper into the doctrines.",
  modules: [
    {
      id: "early-councils",
      title: "The Early Councils: Nicaea to Chalcedon",
      level: "intermediate",
      description: "The first four ecumenical councils and the doctrines of the Trinity and of Christ.",
      lessons: [
        {
          slug: "nicaea-and-constantinople",
          title: "Nicaea and Constantinople: The Divinity of Christ and the Spirit",
          level: "intermediate",
          intro:
            "In 325, the Council of Nicaea, called by Constantine, rejected Arius's teaching that the Son was created and professed him “one in being” (homoousios) with the Father. Decades of conflict followed. In 381 the Council of Constantinople completed the Creed, professing the divinity of the Holy Spirit.",
          why: "The Nicene Creed, professed at every Sunday Mass, was formed by these councils.",
          outcomes: [
            "What Arius taught and why Nicaea rejected it",
            "What homoousios means and why it was controversial",
            "How the Creed of 381 completed Nicaea",
          ],
          terms: [{ term: "Homoousios", meaning: "“Of the same substance”: the Nicene term for the Son's full divinity with the Father." }],
          teaching:
            "Defined teaching: the Creeds of Nicaea (325) and Constantinople (381) (Catechism 242, 245, 465). Historians debate the role of Constantine and the course of the fourth-century controversies.",
          resources: [
            { id: "st-b16-athanasius", role: "start" },
            { id: "st-ce-nicaea", role: "core", why: "A detailed older history; note its 1911 date." },
            { id: "st-yale-hist-4", role: "core", alt: true, why: "A secular historian on the Christian Roman Empire, including the Arian controversy.", reviewed: "sections" },
            { id: "st-npnf-nicaea", role: "primary", section: "The Creed and its anathemas (homoousios: “of one substance”)", reviewed: "sections" },
            { id: "st-npnf-constantinople", role: "primary", section: "The Creed", reviewed: "sections" },
            { id: "alexander-epistles-arianism", role: "primary", why: "Arius's own bishop describes his teaching." },
            { id: "britannica-nicaea", role: "further" },
            { id: "bk-ayres-nicaea", role: "book" },
            { id: "bk-kelly-early-doctrines", role: "book" },
          ],
          related: ["council-of-nicaea", "what-is-the-trinity", "divinity-of-jesus"],
        },
        {
          slug: "ephesus-and-chalcedon",
          title: "Ephesus and Chalcedon: One Christ, Two Natures",
          level: "advanced",
          intro:
            "The fifth-century councils asked how Christ is both God and man. Ephesus (431) affirmed, against Nestorius, that Mary is Theotokos, Mother of God. Chalcedon (451), drawing on Pope Leo's Tome, defined that Christ is “to be confessed to be in two natures, unconfusedly, immutably, indivisibly, inseparably [united]” (in the public-domain translation linked below). The Assyrian Church of the East did not accept Ephesus, and the Oriental Orthodox Churches did not accept Chalcedon; modern dialogues have reached common Christological declarations with both.",
          why: "Chalcedon's definition remains the standard of orthodox Christology, and its reception is a living ecumenical question.",
          outcomes: [
            "What Nestorius and Cyril disagreed about",
            "The Chalcedonian definition and Leo's Tome",
            "Why some Eastern Churches did not accept Ephesus or Chalcedon, and what a modern Christological declaration achieved",
          ],
          terms: [{ term: "Hypostatic union", meaning: "The union of divine and human natures in the one person (hypostasis) of the Word." }],
          teaching:
            "Defined teaching: the councils of Ephesus and Chalcedon (Catechism 466–468). Whether the non-Chalcedonian Churches hold the same faith in different terms is the subject of ecumenical dialogue.",
          resources: [
            { id: "st-b16-cyril-alexandria", role: "start", reviewed: "sections" },
            { id: "st-ce-chalcedon", role: "core" },
            { id: "st-npnf-ephesus", role: "primary", section: "Cyril's second letter to Nestorius, read at the council", reviewed: "sections" },
            { id: "st-npnf-chalcedon", role: "primary", section: "The Definition of the Faith (“Following the holy Fathers…”)", reviewed: "sections" },
            { id: "st-leo-tome", role: "primary", section: "Sections 3–4", reviewed: "sections" },
            { id: "st-b16-leo", role: "further" },
            { id: "st-ccd-assyrian-1994", role: "further", why: "How a modern dialogue resolved a dispute dating from Ephesus: “Mother of God” and “Mother of Christ our God and Saviour” recognized as expressions of the same faith.", reviewed: "sections" },
            { id: "bk-kelly-early-doctrines", role: "book", section: "Chapters on Christology" },
          ],
          related: ["incarnation", "mother-of-god"],
        },
      ],
    },
    {
      id: "east-and-west",
      title: "East and West: The Schism",
      level: "intermediate",
      description: "How the Churches of East and West separated, the filioque controversy, and the path of reconciliation.",
      lessons: [
        {
          slug: "the-great-schism",
          title: "The Separation of East and West",
          level: "intermediate",
          intro:
            "The Churches of Rome and Constantinople grew apart over centuries: language, culture, the authority of the Pope, and the Western addition of the filioque (“and the Son”) to the Creed. The mutual excommunications of 1054 are a symbolic date; the sack of Constantinople by Crusaders in 1204 deepened the break. In 1965 Pope Paul VI and Patriarch Athenagoras lifted the excommunications.",
          why: "The East–West schism is the oldest major division among Christians, and Catholics and Orthodox tell its story differently.",
          outcomes: [
            "The long-term causes of separation",
            "What happened in 1054, and why historians call it symbolic",
            "The 1965 Joint Declaration and current Catholic–Orthodox relations",
          ],
          teaching:
            "Church teaching: the Orthodox Churches are true particular Churches with apostolic succession and valid sacraments (Unitatis Redintegratio 14–15). Catholic and Orthodox accounts of the schism, and of papal primacy, differ; historians debate when the schism became definitive.",
          resources: [
            { id: "oca-great-schism", role: "start", why: "An Orthodox account, read first so that the other side is heard in its own words." },
            { id: "st-ce-caerularius", role: "core", why: "A Catholic account from 1911; compare with the Orthodox one." },
            { id: "common-declaration-1965", role: "primary", reviewed: "sections" },
            { id: "unitatis-redintegratio", role: "primary", section: "Paragraphs 14–18: the Eastern Churches" },
            { id: "ut-unum-sint", role: "further", section: "Paragraphs 50–61: relations with the Churches of the East" },
            { id: "orientale-lumen", role: "further" },
          ],
          related: ["catholic-and-orthodox-differences"],
        },
        {
          slug: "the-filioque",
          title: "The Filioque Controversy",
          level: "advanced",
          intro:
            "The Creed of 381 says the Holy Spirit “proceeds from the Father”. From the sixth century, Churches in Spain and then the Frankish West added “and the Son” (filioque). Rome at first advised against changing the Creed, but adopted the addition in the liturgy, probably under Benedict VIII (1014–15); scholars disagree about the exact date. The Greek East objected to the unilateral addition to an ecumenical creed and, from Photius in the ninth century, to the theology it seemed to express. The Council of Florence (1439) reached a short-lived agreement; modern dialogue has clarified the terms on both sides.",
          why: "The filioque is, with papal primacy, one of the two main theological questions between Catholics and Orthodox. It shows how one faith can be expressed in different theological languages, and where real differences may remain.",
          outcomes: [
            "What the Creed of 381 and the Latin addition say, and how the addition spread",
            "The Orthodox objections: the unilateral change to an ecumenical creed, and the Father as the sole source of the Spirit",
            "How Florence, the Catechism and the 1995 Vatican clarification interpret the filioque, and what modern dialogue recommends",
          ],
          terms: [
            { term: "Procession", meaning: "The Holy Spirit's eternal origin. The 1995 clarification notes that the Greek ekporeusis names origin from the Father as sole source, while the Latin processio is a broader term." },
            { term: "Monarchy of the Father", meaning: "The Father as the one source, without source, of the Son and the Spirit, affirmed by both traditions." },
          ],
          teaching:
            "Catholic teaching: the Spirit proceeds eternally from the Father and the Son as from one principle (Council of Florence; Catechism 246–248), and this legitimately complements the Eastern formula “from the Father through the Son” (Catechism 248). The Catholic Church affirms the normative value of the Creed of 381 in Greek (1995 clarification). The Orthodox Churches reject the filioque, and its place in the Creed remains a point of disagreement (Catechism 247); whether the remaining differences divide the Churches is a question for continuing dialogue. The theology of the Spirit's procession is treated further in Subject 9, and the ecumenical dialogue in Subject 14.",
          resources: [
            { id: "st-ccc-trinity-procession", role: "start", section: "Paragraphs 243–248", reviewed: "sections" },
            { id: "st-pcpcu-filioque-1995", role: "core", why: "The Vatican's own clarification of how the filioque should be understood in relation to the Greek tradition.", reviewed: "sections" },
            { id: "st-bible-john-15", role: "primary", section: "Verse 26", reviewed: "sections" },
            { id: "st-npnf-constantinople", role: "primary", section: "The Creed: the article on the Holy Spirit", reviewed: "sections" },
            { id: "florence-decree-copts", role: "primary", section: "The decree of union with the Greeks (Session 6, 6 July 1439), on “from the Father and the Son” and “through the Son”", reviewed: "sections" },
            { id: "st-oca-holy-spirit", role: "further", why: "The Orthodox position in its own words.", reviewed: "sections" },
            { id: "st-usccb-filioque-2003", role: "further", why: "A joint Catholic–Orthodox study and its eight recommendations (the PDF's text could not be examined automatically; its recommendations were confirmed from the USCCB's announcement)." },
            { id: "st-ce-filioque", role: "further", reviewed: "sections" },
            { id: "bk-siecienski-filioque", role: "book" },
          ],
          related: ["who-is-the-holy-spirit", "catholic-and-orthodox-differences", "what-is-the-creed"],
        },
      ],
    },
    {
      id: "medieval-church",
      title: "The Medieval Church and the Universities",
      level: "intermediate",
      description: "Reform, the papacy, the Fourth Lateran Council, and the rise of the universities.",
      lessons: [
        {
          slug: "reform-and-papacy",
          title: "Reform and the Medieval Papacy",
          level: "intermediate",
          intro:
            "The eleventh-century Gregorian reform sought to free the Church from lay control, ending simony and lay investiture of bishops. Gregory VII's Dictatus Papae made sweeping claims for papal authority. The Fourth Lateran Council (1215) taught that in the Eucharist the bread and wine are “changed in substance” into Christ's body and blood (the Latin word is transubstantiatis), and required annual confession and communion. Boniface VIII's Unam Sanctam (1302) marked a high point of papal claims.",
          why: "The medieval papacy shaped the Western Church's structure and its relations with the state, and its claims remain debated.",
          outcomes: [
            "The goals and conflicts of the Gregorian reform",
            "What the Fourth Lateran Council decreed",
            "How historians and theologians interpret medieval papal claims",
          ],
          teaching:
            "Lateran IV's confession of faith is a dogmatic text. The Dictatus Papae is a list of claims, not a definition. Of Unam Sanctam, only its final sentence on the necessity of being subject to the Roman Pontiff for salvation is generally regarded as a definition; how to understand it is debated, and later teaching (for example Lumen Gentium 16) must be read with it.",
          resources: [
            { id: "st-ce-gregory-vii", role: "start" },
            { id: "st-dictatus-papae", role: "primary", reviewed: "sections" },
            { id: "st-lateran-iv", role: "primary", section: "Constitution 1 (Confession of faith) and Constitution 21 (annual confession and communion)", reviewed: "sections" },
            { id: "st-unam-sanctam", role: "primary", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Paragraphs 14–16", why: "How the Second Vatican Council teaches on salvation and the Church, to read alongside Unam Sanctam." },
          ],
          related: ["what-is-the-pope"],
        },
        {
          slug: "universities-and-scholastic-theology",
          title: "Monastery, School and University",
          level: "intermediate",
          intro:
            "In the twelfth century, theology moved from monasteries to cathedral schools and then to the new universities of Paris, Oxford and Bologna. Bernard of Clairvaux and Peter Abelard represent two approaches: monastic theology rooted in prayer, and scholastic theology built on questions and disputation. The thirteenth century produced Aquinas and Bonaventure.",
          why: "The universities created the methods and institutions of Western theology, and Subject 1 and Subject 4 build on them.",
          outcomes: [
            "How monastic and scholastic theology differed",
            "Why Bernard and Abelard clashed",
            "How the universities shaped theology",
          ],
          resources: [
            { id: "st-b16-monastic-scholastic", role: "start", reviewed: "sections" },
            { id: "st-hop-universities", role: "core" },
            { id: "st-ce-universities", role: "core", alt: true },
            { id: "st-b16-bernard-abelard", role: "primary", reviewed: "sections" },
            { id: "st-summa-i-q1", role: "primary", section: "Article 8: theology as argument" },
            { id: "st-sep-medieval-philosophy", role: "further" },
          ],
        },
      ],
    },
    {
      id: "reformation-and-trent",
      title: "The Reformation and the Council of Trent",
      level: "intermediate",
      description: "Luther and the Protestant Reformation, and the Catholic response at Trent.",
      lessons: [
        {
          slug: "the-reformation",
          title: "Luther and the Protestant Reformation",
          level: "intermediate",
          intro:
            "In 1517, Martin Luther's Ninety-five Theses against the sale of indulgences began a movement that divided Western Christianity. Luther taught justification by faith alone, the authority of Scripture alone and the priesthood of all believers. Reformers such as Zwingli and Calvin went further, and the English Reformation followed its own path.",
          why: "The Reformation shaped the modern world and the Churches Catholics encounter today; understanding it fairly is essential for ecumenism.",
          outcomes: [
            "What provoked the Ninety-five Theses",
            "Luther's main theological convictions",
            "How historians now assess the causes and character of the Reformation",
          ],
          teaching:
            "The Catholic Church rejects justification by faith alone as Luther taught it (Trent, Session 6), while the 1999 Joint Declaration records consensus on basic truths of justification. Catholic historiography of Luther has changed greatly since the polemics of earlier centuries.",
          resources: [
            { id: "ca-horn-luther-myths", role: "start" },
            { id: "st-sep-luther", role: "core", section: "Sections 1–2", reviewed: "sections" },
            { id: "luther-95-theses", role: "primary", section: "Theses 1–7, 27–28 and 62", reviewed: "sections" },
            { id: "st-ce-luther", role: "further", why: "A 1910 Catholic biography: read it as evidence of the older polemical style, alongside the SEP." },
            { id: "bk-macculloch-reformation", role: "book" },
          ],
          related: ["catholic-and-protestant-differences", "faith-and-works"],
        },
        {
          slug: "council-of-trent",
          title: "The Council of Trent",
          level: "intermediate",
          intro:
            "The Council of Trent (1545–1563) answered the Reformers on Scripture and Tradition, justification, the sacraments and the Mass, and launched reforms of the clergy, seminaries and liturgy. Its decrees shaped Catholic life until the Second Vatican Council and remain Church teaching.",
          why: "Trent defined much of what distinguishes Catholic from Protestant teaching, and its reforms formed the modern Church.",
          outcomes: [
            "Trent's teaching on Scripture and Tradition and on justification",
            "Its teaching on the Mass and the sacraments",
            "How historians now describe Trent's reforms",
          ],
          teaching: "Trent's doctrinal decrees are defined teaching. Its disciplinary decrees were reforms of their time, many later revised.",
          resources: [
            { id: "video-barron-council-of-trent", role: "start" },
            { id: "st-ce-trent", role: "core" },
            { id: "trent-session-4", role: "primary", reviewed: "sections" },
            { id: "trent-session-6", role: "primary", section: "Chapters 1–9" },
            { id: "trent-session-22", role: "primary", section: "Chapters 1–2" },
            { id: "st-jddj", role: "further", section: "Paragraphs 40–44" },
            { id: "bk-omalley-trent", role: "book" },
          ],
          related: ["catholic-and-protestant-differences", "mass-as-sacrifice"],
        },
      ],
    },
    {
      id: "vatican-councils",
      title: "The Vatican Councils and the Modern Church",
      level: "intermediate",
      description: "The First and Second Vatican Councils and the debate about interpreting Vatican II.",
      lessons: [
        {
          slug: "vatican-i",
          title: "The First Vatican Council",
          level: "intermediate",
          intro:
            "The First Vatican Council (1869–1870) defined Catholic teaching on faith and reason (Dei Filius) and on papal primacy and infallibility (Pastor Aeternus). It was cut short by the Franco-Prussian War. Newman, who had doubted the timing of the definition, explained its limits in his Letter to the Duke of Norfolk.",
          why: "Vatican I's definitions are often misunderstood; their history and wording show what was, and was not, defined.",
          outcomes: [
            "The two constitutions of Vatican I",
            "The debate at the council over the timing of the definition",
            "Newman's account of the definition's limits",
          ],
          teaching: "Dei Filius and Pastor Aeternus are defined teaching. Vatican II's teaching on the college of bishops (Lumen Gentium 22–25) completes Vatican I's unfinished treatment of the Church.",
          resources: [
            { id: "st-ce-vatican-council", role: "start" },
            { id: "vatican-i-pastor-aeternus", role: "primary", section: "Session 4, chapters 3–4" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Session 3, the chapter “On faith and reason”" },
            { id: "st-newman-norfolk-9", role: "core", reviewed: "sections" },
            { id: "lumen-gentium", role: "further", section: "Paragraphs 22–25" },
          ],
          related: ["papal-infallibility"],
        },
        {
          slug: "vatican-ii",
          title: "The Second Vatican Council and Its Interpretation",
          level: "advanced",
          intro:
            "The Second Vatican Council (1962–1965) issued sixteen documents on the liturgy, the Church, revelation, the modern world, ecumenism, other religions and religious freedom. How to interpret it has been contested: Benedict XVI contrasted a “hermeneutic of discontinuity and rupture” with a “hermeneutic of reform”, while some historians stress the council as an event of change.",
          why: "Vatican II shapes the Church today; understanding its texts and the debate about them is essential for any Catholic theologian.",
          outcomes: [
            "What the council said it intended, in its own opening paragraphs",
            "The four constitutions and the most debated declarations",
            "The debate over continuity, reform and rupture",
          ],
          teaching:
            "The council's documents are authoritative teaching of an ecumenical council, of varying weight (constitutions, decrees, declarations). Its interpretation is debated; Benedict XVI's “hermeneutic of reform” is papal guidance, not a definition, and historians' accounts are scholarship.",
          resources: [
            { id: "video-cc-vatican-ii", role: "start" },
            { id: "st-b16-curia-2005", role: "core", reviewed: "sections" },
            { id: "sacrosanctum-concilium", role: "primary", section: "Paragraphs 1–4" },
            { id: "st-dignitatis-humanae", role: "primary", section: "Paragraphs 1–2", reviewed: "sections" },
            { id: "gaudium-et-spes", role: "further", section: "Paragraphs 1–3" },
            { id: "bk-omalley-vatican-ii", role: "book" },
          ],
          related: ["church-history-overview"],
        },
      ],
    },
  ],
};
