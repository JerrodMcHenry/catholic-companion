import type { StudiesSubject } from "../studies";

// Subject 5: Sacred Scripture (batch E3).
export const scripture: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How Catholics understand the inspiration, truth and canon of the Bible; the main parts of the Old and New Testaments read with both Catholic and historical-critical scholarship; and the Church's way of reading the two Testaments as one story.",
  prerequisites: "Subject 0, especially “Dogma, Doctrine and Theological Opinion”. Subject 6 goes further into revelation and Tradition.",
  modules: [
    {
      id: "inspiration-canon-interpretation",
      title: "Inspiration, Canon and Interpretation",
      level: "foundational",
      description: "What the Church teaches about the Bible, how its books were recognized, and how Catholics read it.",
      lessons: [
        {
          slug: "inspiration-and-truth",
          title: "Inspiration and the Truth of Scripture",
          level: "intermediate",
          intro:
            "The Church teaches that the books of Scripture have God as their author, because they were written under the inspiration of the Holy Spirit, and that the human writers were true authors who used their own abilities. The Second Vatican Council taught that the books teach without error the truth God wanted put down for the sake of our salvation.",
          why: "Every later lesson on Scripture depends on what “inspiration” and “truth” mean, and these are among the most discussed questions in Catholic theology since the nineteenth century.",
          outcomes: [
            "What the Church teaches about inspiration and the human authors (Dei Verbum 11)",
            "How Catholic teaching on biblical truth developed from Leo XIII to Vatican II",
            "Why literary forms matter for interpreting what a passage affirms",
          ],
          terms: [
            { term: "Inspiration", meaning: "The Holy Spirit's action on the human authors, so that God is the principal author of the text." },
            { term: "Inerrancy", meaning: "The teaching that Scripture teaches without error what God intended to teach." },
            { term: "Literary form (genre)", meaning: "The kind of writing a text is, such as history, poetry, parable or prophecy." },
          ],
          teaching:
            "Defined and authoritative teaching: Scripture is inspired and has God as its author (Council of Trent; Vatican I, Dei Filius chapter 2; Dei Verbum 11; Catechism 105–108). How to understand the scope of inerrancy, especially Dei Verbum 11's phrase “for the sake of our salvation”, is discussed among Catholic theologians.",
          resources: [
            { id: "st-ccc-scripture", role: "start", section: "Paragraphs 101–108", reviewed: "sections" },
            { id: "dei-verbum", role: "core", section: "Chapter III (paragraphs 11–13)", reviewed: "sections" },
            { id: "st-divino-afflante", role: "core", section: "Paragraphs 35–39: the literary forms of the ancient writers", reviewed: "sections" },
            { id: "st-bible-2timothy-3", role: "primary", section: "Verses 14–17" },
            { id: "st-bible-2peter-1", role: "primary", section: "Verses 16–21" },
            { id: "providentissimus-deus", role: "further", section: "Paragraphs 20–21: inspiration and freedom from error" },
            { id: "verbum-domini", role: "further", section: "Paragraphs 19–21: inspiration and truth" },
            { id: "st-yale-ot-1", role: "further", why: "A secular scholar on how the Bible's parts were formed, for contrast with the Church's theological account." },
          ],
          related: ["inspiration-of-scripture", "what-is-the-bible"],
        },
        {
          slug: "the-canon",
          title: "How the Canon Formed",
          level: "intermediate",
          intro:
            "The canon is the list of books the Church recognizes as Scripture. Early Christians received the Jewish Scriptures, largely in their Greek form, and gradually recognized the apostolic writings. Councils at Hippo and Carthage (393–419) listed the books Catholics use today, and the Council of Trent defined the canon in 1546. Protestant Bibles omit seven Old Testament books Catholics call deuterocanonical.",
          why: "The canon is where Scripture and Tradition meet: the Church recognized which books are inspired. It is also a frequent point of disagreement with Protestants.",
          outcomes: [
            "How the Old and New Testament canons took shape in the early Church",
            "What the councils of Carthage and Trent decided, and why",
            "Why the Catholic and Protestant Old Testaments differ, and what Jerome thought",
          ],
          terms: [{ term: "Deuterocanonical", meaning: "The seven Old Testament books (and parts of Esther and Daniel) in Catholic Bibles but not in the Hebrew Bible: Tobit, Judith, 1–2 Maccabees, Wisdom, Sirach, Baruch." }],
          teaching:
            "Defined teaching: the Council of Trent defined the canon, including the deuterocanonical books (Session 4; Catechism 120). The historical process by which the books were recognized, and the views of individual Fathers such as Jerome, are matters of historical scholarship.",
          resources: [
            { id: "st-ccc-canon", role: "start", section: "Paragraphs 120–130", reviewed: "sections" },
            { id: "st-yale-nt-2", role: "core", why: "A secular historian on how the New Testament canon formed.", reviewed: "sections" },
            { id: "athanasius-festal-letter-39", role: "primary", why: "The earliest surviving list of exactly the 27 New Testament books (367)." },
            { id: "council-of-carthage-419", role: "primary", section: "Canon 24, the list of canonical books" },
            { id: "trent-session-4", role: "primary", section: "The first decree, on the canonical Scriptures" },
            { id: "st-ce-canon-ot", role: "further" },
            { id: "jerome-vulgate-prefaces", role: "further", why: "Jerome's own, much-debated, views on the deuterocanonical books." },
          ],
          related: ["catholic-bible-books", "sola-scriptura"],
        },
        {
          slug: "senses-of-scripture",
          title: "Reading Scripture: The Literal and Spiritual Senses",
          level: "intermediate",
          intro:
            "Catholic interpretation distinguishes the literal sense, what the human author meant, from the spiritual senses: allegorical (pointing to Christ), moral (guiding life) and anagogical (pointing to eternal life). It also asks that Scripture be read as a unity, within the living Tradition, and in harmony with the faith.",
          why: "These principles govern how Catholics read every book of the Bible, and they connect modern scholarship with the Fathers.",
          outcomes: [
            "The literal and spiritual senses, and how they relate",
            "The three criteria of Dei Verbum 12 for theological interpretation",
            "How Aquinas grounds the spiritual senses in the literal sense",
          ],
          terms: [
            { term: "Literal sense", meaning: "The meaning conveyed by the words, as intended by the human author; the basis of all the others." },
            { term: "Spiritual senses", meaning: "Meanings that the realities described signify in God's plan: allegorical, moral and anagogical." },
          ],
          teaching: "Church teaching on interpretation: Dei Verbum 12; Catechism 109–119. Particular interpretations of particular passages are usually matters of scholarly and theological judgment.",
          resources: [
            { id: "st-ccc-senses", role: "start", section: "Paragraphs 109–119", reviewed: "sections" },
            { id: "dei-verbum", role: "core", section: "Paragraph 12", reviewed: "sections" },
            { id: "verbum-domini", role: "core", section: "Paragraph 37: the senses of Scripture" },
            { id: "st-summa-i-q1", role: "primary", section: "Article 10: whether one passage of Scripture may have several senses", reviewed: "sections" },
            { id: "st-cassian-conference-14", role: "primary", section: "Chapter 8: the four senses illustrated by Jerusalem", reviewed: "sections" },
            { id: "st-yale-nt-22", role: "further", why: "A secular scholar on medieval interpretation, including the four senses." },
          ],
          related: ["how-to-read-the-bible"],
        },
        {
          slug: "biblical-languages-and-tools",
          title: "Hebrew, Greek and Latin: Optional Tools for Reading the Sources",
          level: "intermediate",
          intro:
            "The Old Testament was written mainly in Hebrew, the New Testament in Greek, and the Western Church long read both in Latin. You do not need these languages to study Catholic theology well. For those who want to begin, free dictionaries, interlinear tools and a few public-domain grammars are available.",
          why: "Even a little knowledge of the original languages helps when reading commentaries and the Fathers, and Latin opens the Church's own documents and St. Thomas.",
          outcomes: [
            "Which free tools let you look at the Hebrew and Greek behind an English Bible",
            "Where to find the Church's Latin Bible and free Latin and Greek dictionaries",
            "What a learner can, and cannot, expect from older public-domain grammars",
          ],
          teaching: "Learning the biblical languages is a help, not a requirement. The Church recommends them to biblical scholars (Divino Afflante Spiritu 14–16), not to every reader.",
          resources: [
            { id: "st-tool-stepbible", role: "start", why: "The easiest way to see the Hebrew or Greek word behind any verse, with its dictionary entry. Free; from a Protestant research institute." },
            { id: "st-tool-logeion", role: "core", why: "Free Latin and Greek dictionaries in one search." },
            { id: "st-nova-vulgata", role: "core", why: "The Church's official Latin Bible." },
            { id: "st-divino-afflante", role: "core", section: "Paragraphs 14–16: the original languages" },
            { id: "st-machen-nt-greek", role: "further", why: "A complete first-year New Testament Greek course (1923; public domain in the U.S.)." },
            { id: "st-nunn-ecclesiastical-latin", role: "further", why: "A grammar of Church Latin (1922; public domain)." },
            { id: "st-gesenius-hebrew", role: "further", why: "The standard older reference grammar of Hebrew, for those already learning." },
            { id: "st-tool-perseus", role: "further" },
          ],
        },
      ],
    },
    {
      id: "pentateuch-salvation-history",
      title: "The Pentateuch and Salvation History",
      level: "intermediate",
      description: "Creation, the patriarchs, the Exodus and the covenant at Sinai.",
      lessons: [
        {
          slug: "genesis-1-11",
          title: "Creation and the Primeval History (Genesis 1–11)",
          level: "intermediate",
          intro:
            "Genesis 1–11 tells of creation, the fall, Cain and Abel, the flood and Babel. Read against other ancient Near Eastern stories, it makes distinctive claims: one God creates freely and by his word, the world is good, and human beings bear God's image. Modern scholars debate how these chapters were composed.",
          why: "These chapters ground the Christian doctrines of creation, the human person and original sin, and they are often misread both by literalists and by skeptics.",
          outcomes: [
            "What Genesis 1–3 teaches, read in its ancient context",
            "The Church's guidance on the figurative language of the primeval history",
            "The documentary hypothesis and the debate about it",
          ],
          terms: [{ term: "Documentary hypothesis", meaning: "The theory that the Pentateuch combines earlier sources (often labelled J, E, D and P). Widely used, much revised, and disputed in its details." }],
          teaching:
            "Church teaching: the account of the fall uses figurative language but affirms a primeval event at the beginning of human history (Catechism 390); creation is a free act of God (Catechism 296). Source theories of the Pentateuch are scholarly hypotheses, not doctrine.",
          resources: [
            { id: "video-ti-genesis-creation-accounts", role: "start" },
            { id: "st-yale-ot-3", role: "core", reviewed: "sections" },
            { id: "st-yale-ot-4", role: "core", alt: true, why: "The historical-critical method and source theories, explained by a secular scholar." },
            { id: "st-bible-genesis-1", role: "primary", section: "Chapters 1–3, then 6–9 and 11" },
            { id: "humani-generis", role: "further", section: "Paragraphs 36–38" },
            { id: "bk-bergsma-pitre-ot", role: "book", section: "The chapters on Genesis" },
          ],
          related: ["creation", "creation-and-evolution", "original-sin"],
        },
        {
          slug: "covenant-and-law",
          title: "Covenant, Exodus and Law",
          level: "intermediate",
          intro:
            "God's covenants with Noah, Abraham and Israel at Sinai give the Old Testament its shape. The Exodus from Egypt becomes Israel's defining story of liberation, and the Law of Moses is given as the way of life within the covenant. The New Testament presents Christ as fulfilling these covenants.",
          why: "Covenant is the thread that ties the Bible together, and the Exodus supplies the language of the Christian sacraments and of Easter.",
          outcomes: [
            "The covenants with Abraham and at Sinai, and what each promises",
            "How the Exodus and the Law shaped Israel's identity",
            "Why the Church calls the Old Covenant “never revoked” and how Christians read the Law",
          ],
          terms: [{ term: "Covenant", meaning: "A sacred, binding relationship established by oath, creating kinship between the parties." }],
          teaching: "Church teaching: the Old Covenant has never been revoked (Catechism 121); the Law of Moses is a preparation for the Gospel (Catechism 1961–1964). Historical questions about the Exodus are debated by scholars.",
          resources: [
            { id: "st-ccc-covenants", role: "start", section: "Paragraphs 54–64", reviewed: "sections" },
            { id: "st-yale-ot-8", role: "core", reviewed: "sections" },
            { id: "st-bible-genesis-15", role: "primary", section: "Genesis 15 and 17" },
            { id: "st-bible-exodus-19", role: "primary", section: "Exodus 19–20 and 24" },
            { id: "st-yale-ot-10", role: "further", why: "A secular scholar on the legal collections of the Pentateuch, compared with other ancient Near Eastern law codes (including their laws on violent crimes)." },
            { id: "bk-bergsma-pitre-ot", role: "book", section: "The chapters on Exodus to Deuteronomy" },
          ],
          related: ["salvation-history", "ten-commandments"],
        },
      ],
    },
    {
      id: "prophets-wisdom",
      title: "Prophets, Wisdom and Psalms",
      level: "intermediate",
      description: "The prophets' message, and the Bible's wisdom literature and prayer.",
      lessons: [
        {
          slug: "the-prophets",
          title: "The Prophets",
          level: "intermediate",
          intro:
            "The prophets spoke for God to Israel: calling for justice and faithfulness, warning of judgment, and promising restoration and a new covenant. Christians read passages such as Isaiah's suffering servant and Jeremiah's new covenant as fulfilled in Christ. Jewish readers and historical critics read them in their original setting.",
          why: "The prophets shape the New Testament's understanding of Jesus, and the question of how to read them is central to Christian–Jewish dialogue.",
          outcomes: [
            "Who the prophets were, and how prophecy worked in ancient Israel",
            "The message of Isaiah and Jeremiah in their historical contexts",
            "How Christian, Jewish and historical-critical readings of prophecy relate",
          ],
          teaching:
            "Church teaching: the Old Testament prepares for and announces Christ (Dei Verbum 15–16). The Pontifical Biblical Commission (a study body, not the Magisterium) affirms that Jewish readings of the Hebrew Bible are possible and legitimate in their own right (The Jewish People and their Sacred Scriptures, 22).",
          resources: [
            { id: "st-yale-ot-15", role: "start", reviewed: "sections" },
            { id: "st-yale-ot-17", role: "core" },
            { id: "st-yale-ot-19", role: "core", alt: true },
            { id: "st-bible-isaiah-53", role: "primary", section: "Isaiah 52:13–53:12" },
            { id: "st-bible-jeremiah-31", role: "primary", section: "Verses 31–34" },
            { id: "dei-verbum", role: "further", section: "Chapter IV (paragraphs 14–16)" },
            { id: "st-pbc-jewish-people", role: "further", section: "Paragraphs 19–22", reviewed: "sections" },
          ],
          related: ["salvation-history"],
        },
        {
          slug: "wisdom-and-psalms",
          title: "Wisdom Literature and the Psalms",
          level: "intermediate",
          intro:
            "Proverbs, Job, Ecclesiastes, Wisdom and Sirach reflect on how to live well, on suffering and on the limits of human understanding. The Psalms are Israel's prayers of praise, lament and thanksgiving, and the Church still prays them daily. Christians see personified Wisdom fulfilled in Christ, the Word.",
          why: "Wisdom literature engages the same questions as philosophy, and the Psalms are the prayer book of the Church.",
          outcomes: [
            "The main themes of Proverbs, Job, Ecclesiastes and Wisdom",
            "The forms of the Psalms and how the Church prays them",
            "How Christian tradition reads personified Wisdom",
          ],
          resources: [
            { id: "st-yale-ot-20", role: "start", why: "A secular scholar introduces Lamentations and the wisdom books. Lamentations describes the siege of Jerusalem, including famine and violence against women, and the lecture discusses those passages.", reviewed: "sections" },
            { id: "st-yale-ot-21", role: "core" },
            { id: "st-bible-job-38", role: "primary", section: "Job 38–42" },
            { id: "st-bible-proverbs-8", role: "primary", section: "Verses 22–31" },
            { id: "st-bible-psalms-22", role: "primary" },
            { id: "st-bible-wisdom-7", role: "further", section: "Wisdom 7:22–8:1" },
            { id: "augustine-psalm-99", role: "further", why: "How Augustine preached the Psalms." },
          ],
          related: ["problem-of-evil", "what-is-prayer"],
        },
      ],
    },
    {
      id: "gospels-historical-jesus",
      title: "The Gospels and the Historical Jesus",
      level: "intermediate",
      description: "How the Gospels came to be, the quest for the historical Jesus, and John's Gospel.",
      lessons: [
        {
          slug: "how-the-gospels-came-to-be",
          title: "How the Gospels Came to Be",
          level: "intermediate",
          intro:
            "The Church describes three stages in the formation of the Gospels: what Jesus said and did; the apostles' preaching after the Resurrection; and the evangelists' writing, selecting and arranging that tradition. Scholars debate the dates, authorship and literary relationships of the Gospels, especially of Matthew, Mark and Luke.",
          why: "Whether the Gospels are reliable is one of the most common questions about Christianity, and the Church's answer engages modern scholarship directly.",
          outcomes: [
            "The three stages of Gospel formation in Dei Verbum 19",
            "The Synoptic problem and the main proposed solutions",
            "What the earliest Christian writers said about the Gospels' origins, and how historians weigh it",
          ],
          terms: [{ term: "Synoptic problem", meaning: "The question of how Matthew, Mark and Luke are related, since they share much material, often word for word." }],
          teaching:
            "Church teaching: the four Gospels are of apostolic origin and faithfully hand on what Jesus did and taught (Dei Verbum 18–19). Dates, authorship and the solution to the Synoptic problem are questions of scholarship on which Catholic scholars differ.",
          resources: [
            { id: "dei-verbum", role: "start", section: "Chapter V (paragraphs 17–20)", reviewed: "sections" },
            { id: "st-yale-nt-6", role: "core", why: "How a secular historian reads a Gospel: not a modern biography but a crafted narrative with a message.", reviewed: "sections" },
            { id: "st-bible-luke-1", role: "primary", section: "Verses 1–4" },
            { id: "st-irenaeus-ah-3-1", role: "primary", section: "Section 1", reviewed: "sections" },
            { id: "eusebius-church-history-3", role: "primary", section: "Chapter 39: Papias on Mark and Matthew" },
            { id: "st-ce-synoptics", role: "further" },
            { id: "bk-brown-intro-nt", role: "book", section: "Chapters on the Synoptic Gospels" },
          ],
          related: ["what-is-the-bible", "did-jesus-exist", "understanding-the-four-gospels"],
        },
        {
          slug: "the-historical-jesus",
          title: "The Quest for the Historical Jesus",
          level: "advanced",
          intro:
            "Since the eighteenth century, scholars have tried to reconstruct what can be known of Jesus by historical method alone. Reconstructions vary widely: an apocalyptic prophet, a wisdom teacher, a social reformer. Catholic scholars engage this work while arguing that the Jesus of history and the Christ of faith are the same person.",
          why: "Historical-Jesus research shapes how many people think about Christianity, and its methods and limits need to be understood, not feared.",
          outcomes: [
            "The phases of the quest and its main criteria",
            "What a secular historian thinks can and cannot be known about Jesus",
            "How Catholic theology responds, including Benedict XVI's approach",
          ],
          teaching:
            "Church teaching: the Gospels hand on the truth about Jesus (Dei Verbum 19). Historical reconstructions are hypotheses, some compatible with faith and some not; historical method alone cannot establish or refute the Resurrection as an act of God.",
          resources: [
            { id: "st-ti-historical-jesus", role: "start" },
            { id: "st-yale-nt-13", role: "core", reviewed: "sections" },
            { id: "tacitus-annals-15", role: "primary", section: "Chapter 44: the earliest Roman reference to Christ's execution" },
            { id: "dei-verbum", role: "primary", section: "Paragraph 19" },
            { id: "bk-ratzinger-jesus-nazareth", role: "book", section: "Foreword and Introduction" },
            { id: "bk-brown-intro-nt", role: "book" },
          ],
          related: ["did-jesus-exist", "resurrection", "who-is-jesus", "understanding-the-four-gospels"],
        },
        {
          slug: "johns-gospel",
          title: "The Gospel of John",
          level: "intermediate",
          intro:
            "John's Gospel differs from the other three in structure, style and emphasis: long discourses, seven signs, and an explicit theology of Jesus as the Word made flesh. Ancient tradition ties it to the apostle John; modern scholars debate its authorship and its relation to the Synoptics.",
          why: "John's prologue and discourses shaped the Church's doctrines of the Trinity and the Incarnation more than any other book.",
          outcomes: [
            "How John differs from the Synoptic Gospels",
            "The theology of the prologue (John 1:1–18)",
            "The debate about John's authorship and historical value",
          ],
          teaching: "Church teaching: John is one of the four canonical Gospels and faithfully hands on the truth about Jesus (Dei Verbum 18–19). Questions of authorship and composition are disputed among scholars.",
          resources: [
            { id: "st-yale-nt-11", role: "start", reviewed: "sections" },
            { id: "st-bible-john-1", role: "primary", section: "Verses 1–18" },
            { id: "st-irenaeus-ah-3-11", role: "primary", section: "Section 8: why there are four Gospels", reviewed: "sections" },
            { id: "bk-brown-intro-nt", role: "book", section: "The chapter on John" },
          ],
          related: ["incarnation", "divinity-of-jesus", "understanding-the-four-gospels"],
        },
      ],
    },
    {
      id: "paul-apostolic-writings",
      title: "Paul and the Apostolic Writings",
      level: "intermediate",
      description: "Paul's life and mission, and his teaching on justification.",
      lessons: [
        {
          slug: "paul-life-and-mission",
          title: "Paul: Life and Mission",
          level: "intermediate",
          intro:
            "Paul, a Pharisee who persecuted the Church, encountered the risen Christ and became the apostle to the Gentiles. His letters, the earliest Christian writings, respond to the needs of particular communities. Scholars debate which letters he wrote himself and how to reconcile his letters with Acts.",
          why: "Paul's letters are the oldest witnesses to Christian faith and the source of much Catholic doctrine.",
          outcomes: [
            "Paul's call and his relationship with Peter and the Jerusalem Church",
            "The Council of Jerusalem and the question of the Gentiles",
            "Which letters are disputed, and why",
          ],
          teaching: "All fourteen letters traditionally attributed to Paul (including Hebrews) are canonical Scripture regardless of authorship debates. Which ones Paul wrote personally is a question of scholarship.",
          resources: [
            { id: "st-b16-paul-conversion", role: "start", reviewed: "sections" },
            { id: "st-yale-nt-14", role: "core", reviewed: "sections" },
            { id: "st-bible-galatians-1", role: "primary", section: "Galatians 1–2" },
            { id: "st-bible-acts-9", role: "primary", section: "Acts 9:1–30" },
            { id: "st-bible-acts-15", role: "primary", section: "Verses 1–35" },
            { id: "st-b16-paul-council-jerusalem", role: "further" },
            { id: "st-yale-nt-5", role: "further", why: "A secular historian compares Acts and Galatians on Paul's travels and the Jerusalem meeting.", reviewed: "sections" },
          ],
        },
        {
          slug: "paul-and-justification",
          title: "Paul and Justification",
          level: "advanced",
          intro:
            "How does a sinner become righteous before God? This question divided Catholics and Protestants in the sixteenth century. Benedict XVI's catechesis explains that by “the Law” Paul meant the Torah as a whole, and much recent scholarship (including the “New Perspective on Paul”) likewise reads Paul in light of first-century Judaism. The 1999 Joint Declaration recorded a Catholic–Lutheran consensus on basic truths of justification.",
          why: "Justification is central to Paul, to the Reformation and to ecumenism. It is a model case of reading Scripture, history and doctrine together.",
          outcomes: [
            "What Paul says about faith, works and grace in Romans and Galatians",
            "The Catholic teaching defined at Trent",
            "What the Joint Declaration agrees on, and what it leaves open",
          ],
          terms: [{ term: "Justification", meaning: "God's act of making a sinner righteous: for Catholic teaching, both forgiveness and inner renewal by grace." }],
          teaching:
            "Defined teaching: the Council of Trent's decree on justification (Session 6; Catechism 1987–1995). The Joint Declaration (1999) states a consensus on basic truths while noting remaining differences. The New Perspective on Paul is a scholarly movement, not Church teaching.",
          resources: [
            { id: "st-b16-paul-justification-1", role: "start", reviewed: "sections" },
            { id: "st-b16-paul-justification-2", role: "start", alt: true },
            { id: "st-yale-nt-16", role: "core", reviewed: "sections" },
            { id: "st-bible-romans-3", role: "primary", section: "Romans 3:21–5:11" },
            { id: "trent-session-6", role: "primary", section: "Chapters 7–9 and canons 9–12", reviewed: "sections" },
            { id: "st-jddj", role: "further", section: "Paragraphs 14–18 (the common understanding) and 40–44 (the significance of the consensus)" },
          ],
          related: ["how-are-we-saved", "faith-and-works", "what-is-grace"],
        },
      ],
    },
    {
      id: "biblical-theology-typology",
      title: "Biblical Theology and Typology",
      level: "advanced",
      description: "Reading the two Testaments as one story, and Christian and Jewish readings of the Old Testament.",
      lessons: [
        {
          slug: "typology",
          title: "Typology: The Old Testament in the New",
          level: "advanced",
          intro:
            "Typology reads persons, events and institutions of the Old Testament as “types” that prefigure Christ and the Church: the flood and baptism, the manna and the Eucharist, the sacrifices and the cross. The New Testament reads Scripture this way, and the Fathers developed it fully.",
          why: "Typology is how the Church reads the Bible as a single story, and it underlies the liturgy and the sacraments.",
          outcomes: [
            "What typology is, and how it differs from allegory",
            "How the New Testament itself reads the Old typologically",
            "Augustine's principle that the New is hidden in the Old and the Old revealed in the New",
          ],
          terms: [{ term: "Type", meaning: "A real person, event or institution that God intended to prefigure a later fulfillment." }],
          resources: [
            { id: "st-ccc-canon", role: "start", section: "Paragraphs 128–130: the unity of the Old and New Testaments", reviewed: "sections" },
            { id: "st-yale-nt-21", role: "core", reviewed: "sections" },
            { id: "verbum-domini", role: "core", section: "Paragraphs 40–41: the unity of the two Testaments" },
            { id: "st-bible-1corinthians-10", role: "primary", section: "Verses 1–11" },
            { id: "st-bible-1peter-3", role: "primary", section: "Verses 18–22" },
            { id: "st-bible-hebrews-8", role: "primary", section: "Hebrews 8–10" },
            { id: "bk-danielou-shadows", role: "book" },
          ],
          related: ["salvation-history"],
        },
        {
          slug: "christian-and-jewish-readings",
          title: "Christian and Jewish Readings of the Old Testament",
          level: "advanced",
          intro:
            "After the Shoah, the Church reconsidered how Christians speak about Judaism and the Jewish Scriptures. Nostra Aetate (1965) rejected the charge of collective Jewish guilt for Christ's death, and the Pontifical Biblical Commission's 2001 study asked how the Christian reading of the Old Testament relates to Jewish interpretation.",
          why: "This question touches biblical interpretation, theology and the Church's relationship with the Jewish people.",
          outcomes: [
            "What Nostra Aetate 4 teaches",
            "How the Pontifical Biblical Commission relates Christian and Jewish readings",
            "Why the Church holds both that Christ fulfils the Scriptures and that Jewish readings are legitimate",
          ],
          teaching:
            "Church teaching: Nostra Aetate 4 (an act of an ecumenical council). The Pontifical Biblical Commission's study is not magisterial but was published with the approval of the Congregation for the Doctrine of the Faith.",
          resources: [
            { id: "nostra-aetate", role: "start", section: "Paragraph 4", reviewed: "sections" },
            { id: "st-pbc-jewish-people", role: "core", section: "Paragraphs 19–22", reviewed: "sections" },
            { id: "dei-verbum", role: "primary", section: "Chapter IV (paragraphs 14–16)" },
            { id: "verbum-domini", role: "further", section: "Paragraph 43: Christians and Jews in relation to the Scriptures" },
          ],
        },
      ],
    },
  ],
};
