import type { StudiesSubject } from "../studies";

// Subject 10: Creation, Grace, Salvation and the Last Things (batch E4). Builds on Subject 3 (the human person),
// Subject 5 (Genesis, Paul) and Subject 9 (Christ).
export const creationGraceSalvation: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The drama of salvation from beginning to end: creation from nothing and the human person in God's image; sin and the grace that heals and elevates; how Christ saves; and death, judgment, heaven, hell, purgatory and the resurrection. Several of these questions are where Catholic theological schools disagree most openly, and where Catholics and Protestants have argued longest.",
  prerequisites:
    "Subject 3's lessons on the soul and on freedom; Subject 5's “Creation and the Primeval History” and “Paul and Justification”; Subject 9's module on Christology.",
  modules: [
    {
      id: "creation-and-the-human-person",
      title: "Creation and the Human Person",
      level: "intermediate",
      description: "Creation from nothing, the human person in the image of God, and the invisible creation of angels.",
      lessons: [
        {
          slug: "creation-from-nothing",
          title: "Creation from Nothing",
          level: "intermediate",
          intro:
            "Christians confess that God made all things “out of nothing,” freely and without need, and keeps them in being at every moment. Lateran IV and Vatican I defined it; 2 Maccabees and the early Fathers already taught it. Aquinas distinguished creation, the total dependence of creatures on God for their being, from the question whether the world had a beginning in time: the first, he argued, reason can show; the second is known by faith.",
          why: "Creation from nothing separates the Christian God from every god who shapes pre-existing matter, and it is the basis for the Christian dialogue with modern cosmology.",
          outcomes: [
            "What creatio ex nihilo means, and the scriptural and conciliar sources",
            "Aquinas's distinction between creation as dependence and creation as beginning",
            "How creation and conservation relate, and what providence adds",
          ],
          terms: [
            { term: "Creatio ex nihilo", meaning: "Creation from nothing: not from pre-existing material, and not from God's own substance." },
            { term: "Conservation", meaning: "God's continuing to give creatures their existence; without it they would cease to be (Catechism 301)." },
          ],
          teaching:
            "Defined dogma: God freely created all things from nothing, at the beginning of time (Lateran IV; Vatican I, Dei Filius chapter 1; Catechism 296). That the world's beginning cannot be proved by reason is Aquinas's view, not dogma; other medieval theologians held that it can be, and Aquinas answers their arguments in the same article. The relation of creation to the Big Bang is a matter of philosophy and science, not doctrine.",
          resources: [
            { id: "st-ccc-creation", role: "start", section: "Paragraphs 279–308 (especially 296–301)", reviewed: "sections" },
            { id: "video-ti-creation-isnt", role: "start", alt: true },
            { id: "st-summa-i-q44", role: "core", section: "Article 1", reviewed: "sections" },
            { id: "st-summa-i-q45", role: "core", section: "Article 1", reviewed: "sections" },
            { id: "st-summa-i-q46", role: "core", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-bible-2maccabees-7", role: "primary", section: "Verse 28", reviewed: "sections" },
            { id: "st-lateran-iv", role: "primary", section: "Constitution 1, “Confession of Faith”", reviewed: "sections" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Session 3, chapter 1 “On God the creator of all things”", reviewed: "sections" },
            { id: "st-ti-ayres-creation", role: "further" },
            { id: "st-sep-creation-conservation", role: "further" },
            { id: "st-ce-creation", role: "further" },
            { id: "bk-ratzinger-in-the-beginning", role: "book" },
            { id: "st-nd-step-creation", role: "course", why: "Optional and paid: a guided six-week course by a patristics scholar. Everything needed for this lesson is free above." },
          ],
          related: ["creation", "why-did-god-create-us", "faith-and-science"],
        },
        {
          slug: "the-image-of-god",
          title: "The Human Person in the Image of God",
          level: "intermediate",
          intro:
            "Genesis says that God created human beings in his image (Genesis 1:26–27). The tradition has read the image in the intellect and will, in dominion over creation, and in the capacity for communion. Aquinas distinguished the image by nature, found in every human being, from its renewal by grace and its perfection in glory. Vatican II added that Christ fully reveals to human beings what it means to be human (Gaudium et Spes 22). The Church holds that each soul is created directly by God, while leaving the evolution of the body open to scientific inquiry.",
          why: "Human dignity, Catholic moral teaching and Catholic social teaching all rest on this doctrine.",
          outcomes: [
            "The main readings of the image of God, from the Fathers to Gaudium et Spes",
            "Aquinas's threefold image: by creation, re-creation and likeness",
            "What the Church teaches about the soul's creation and about evolution",
          ],
          terms: [
            { term: "Imago Dei", meaning: "The image of God in human beings (Genesis 1:26–27)." },
          ],
          teaching:
            "Church teaching: every human being is created in God's image, body and soul in unity, and each spiritual soul is created immediately by God (Catechism 355–368; Humani Generis 36). The evolution of the human body may be studied by science, within these limits (Humani Generis 36). The ITC's 2004 study is a theological document, not magisterial teaching.",
          resources: [
            { id: "st-ccc-man", role: "start", section: "Paragraphs 355–368", reviewed: "sections" },
            { id: "gaudium-et-spes", role: "core", section: "Paragraphs 12–22", reviewed: "sections" },
            { id: "itc-communion-stewardship", role: "core", section: "Chapter 1 and paragraphs 63–70 (on evolution)", reviewed: "sections" },
            { id: "st-bible-genesis-1", role: "primary", section: "Genesis 1:26–27", reviewed: "sections" },
            { id: "st-summa-i-q93", role: "primary", section: "Article 4", reviewed: "sections" },
            { id: "humani-generis", role: "primary", section: "Paragraphs 36–37", reviewed: "sections" },
            { id: "bk-ratzinger-in-the-beginning", role: "book" },
          ],
          related: ["creation", "creation-and-evolution", "human-life-dignity"],
        },
        {
          slug: "the-angels",
          title: "The Invisible Creation: Angels",
          level: "intermediate",
          intro:
            "The Creed confesses God as maker of things “visible and invisible.” The Church teaches that angels exist as purely spiritual, personal and immortal creatures, and that some fell. Theologians have speculated a great deal more: Aquinas argued that each angel is its own species, since there is no matter to distinguish individuals of one kind. The lesson separates what is taught from what is speculation.",
          why: "Angels are part of the Creed and of Scripture's account of salvation, and the doctrine is often confused with popular imagery.",
          outcomes: [
            "What the Church teaches about angels, and on what basis",
            "The fall of the angels and its place in the account of sin",
            "Which parts of angelology are theological speculation",
          ],
          teaching:
            "Church teaching: the existence of angels is a truth of faith (Catechism 328); they are created, spiritual and personal (Lateran IV; Catechism 330); some freely and irrevocably rejected God (Catechism 391–395). The nine choirs and Aquinas's theory that each angel is a distinct species are theological opinion.",
          resources: [
            { id: "st-ccc-angels", role: "start", section: "Paragraphs 328–336", reviewed: "sections" },
            { id: "st-ce-angels", role: "core", reviewed: "sections" },
            { id: "st-lateran-iv", role: "primary", section: "Constitution 1 (“angelic and earthly”)", reviewed: "sections" },
            { id: "st-summa-i-q50", role: "primary", section: "Articles 1 and 4", reviewed: "sections" },
            { id: "st-ccc-fall", role: "further", section: "Paragraphs 391–395 (the fall of the angels)", reviewed: "sections" },
          ],
          related: ["angels", "satan-and-demons"],
        },
      ],
    },
    {
      id: "sin-and-grace",
      title: "Sin and Grace",
      level: "advanced",
      description: "Original sin, Augustine against Pelagius, the theology of grace, and justification.",
      lessons: [
        {
          slug: "original-sin",
          title: "Original Sin",
          level: "intermediate",
          intro:
            "Paul compares Adam and Christ: through one man sin entered the world, through one man grace abounds. Augustine developed the doctrine, and Trent defined it against the Reformers on one side and Pelagian views on the other. The Catechism explains that original sin is “contracted” and not “committed”: a state, not a personal act. Orthodox theology speaks rather of an inherited mortality and a world under the power of sin and death. Modern science raises questions about how to understand the first parents.",
          why: "Original sin explains why salvation is needed at all, and it is one of the doctrines most often misunderstood.",
          outcomes: [
            "Romans 5 and the Catechism's account of original sin as a state",
            "What Trent defined, and the Orthodox emphasis on mortality and the power of death",
            "How the Church approaches evolution, the first parents and unbaptized infants",
          ],
          terms: [
            { term: "Concupiscence", meaning: "The inclination to sin that remains after baptism; not itself sin (Trent, session 5)." },
            { term: "Limbo", meaning: "A theory about unbaptized infants, never defined; the ITC calls it “a possible theological hypothesis” and stresses grounds for hope." },
          ],
          teaching:
            "Defined dogma: Adam lost holiness and justice for himself and for us; original sin is transmitted by propagation, not imitation, and is taken away by baptism (Trent, session 5; Catechism 404–405). Church teaching: Genesis 3 uses figurative language but affirms a real primeval event (Catechism 390). Humani Generis 37 said that there was no apparent way in which polygenism could be reconciled with the doctrine of original sin; how to relate the doctrine to modern genetics is an open theological discussion. Limbo is not Church teaching (ITC, 2007).",
          resources: [
            { id: "st-ccc-fall", role: "start", section: "Paragraphs 385–409", reviewed: "sections" },
            { id: "video-ti-original-sin", role: "start", alt: true },
            { id: "st-b16-adam-christ", role: "core", reviewed: "sections" },
            { id: "st-bible-romans-5", role: "primary", section: "Verses 12–21", reviewed: "sections" },
            { id: "st-trent-5-waterworth", role: "primary", section: "The decree, paragraphs 1–5", reviewed: "sections" },
            { id: "st-oca-sin", role: "further", why: "The Orthodox account, which does not speak of inherited guilt.", reviewed: "sections" },
            { id: "humani-generis", role: "further", section: "Paragraph 37 (polygenism)", reviewed: "sections" },
            { id: "st-itc-unbaptised-infants", role: "further", section: "The introduction and conclusions", reviewed: "sections" },
            { id: "st-ce-original-sin", role: "further" },
            { id: "bk-ratzinger-in-the-beginning", role: "book" },
          ],
          related: ["original-sin", "baptism", "infant-baptism"],
        },
        {
          slug: "augustine-and-pelagius",
          title: "Augustine, Pelagius and the Necessity of Grace",
          level: "advanced",
          intro:
            "Pelagius, a British ascetic in Rome, taught that human nature could avoid sin by its own effort with the help of the law and Christ's example. Augustine replied that fallen nature needs grace to will and to do good, and that even the beginning of faith is God's gift. African councils condemned Pelagius (418), and the Council of Orange (529), later approved by Boniface II, rejected the view that the first movement toward faith comes from us. The council did not adopt Augustine's harshest views on predestination.",
          why: "This controversy fixed the Western Church's teaching that salvation is God's free gift from start to finish, and it frames the later debates of the Reformation.",
          outcomes: [
            "The positions of Pelagius and of Augustine, in their own writings",
            "What the councils of Carthage and Orange decided, and what they left open",
            "Why “Semipelagianism” was rejected",
          ],
          terms: [
            { term: "Pelagianism", meaning: "The view that human beings can be good and saved by natural effort without interior grace." },
            { term: "Semipelagianism", meaning: "A later name for the view that the beginning of faith comes from human freedom and grace follows." },
          ],
          teaching:
            "Church teaching: grace is necessary for salvation, including for the beginning of faith (Orange, canon 5; Catechism 2001). Orange explicitly condemned predestination to evil and was approved by Pope Boniface II. Augustine's further views on predestination and the number of the saved have never been adopted as dogma.",
          resources: [
            { id: "st-ce-pelagianism", role: "start", reviewed: "sections" },
            { id: "st-hop-augustine-freedom", role: "start", alt: true },
            { id: "st-augustine-nature-grace", role: "core", section: "The extract from the Retractations and the opening chapters" },
            { id: "council-of-carthage-419", role: "primary", section: "Canons 108 and following (the synod against Pelagius and Celestius)", reviewed: "sections" },
            { id: "st-orange-529", role: "primary", section: "Canons 1–8 and the conclusion", reviewed: "sections" },
            { id: "st-augustine-spirit-letter", role: "further" },
            { id: "st-ce-semipelagianism", role: "further", reviewed: "sections" },
            { id: "bk-brown-augustine", role: "book" },
          ],
          related: ["what-is-grace", "augustine-of-hippo"],
        },
        {
          slug: "nature-and-grace",
          title: "Nature and Grace: Aquinas and the Schools",
          level: "advanced",
          intro:
            "Aquinas asks what human nature can do without grace, what grace is, and how it is divided. Grace heals fallen nature and raises it to share in God's life; it is a real quality in the soul, not only God's favor. Later Catholic theologians divided sharply over how efficacious grace and human freedom fit together: Dominicans following Báñez, Jesuits following Molina. In 1607 Pope Paul V allowed both schools to teach their views and forbade each to condemn the other. In the twentieth century Henri de Lubac reopened the question of nature's desire for God.",
          why: "This is a clear case of legitimate disagreement between Catholic schools on an important question, alongside a firm common teaching.",
          outcomes: [
            "Aquinas on the necessity of grace and on grace as a quality (Summa I-II, qq. 109–111)",
            "Sanctifying and actual grace, operating and cooperating grace",
            "The de auxiliis controversy and the twentieth-century debate on the natural desire to see God",
          ],
          terms: [
            { term: "Sanctifying grace", meaning: "The abiding gift by which a person shares in God's life (Catechism 1999–2000)." },
            { term: "Actual grace", meaning: "God's help for particular acts, at the beginning of conversion and throughout the Christian life (Catechism 2000)." },
            { term: "Middle knowledge", meaning: "Molina's theory that God knows what any free creature would do in any circumstances; rejected by Thomists." },
          ],
          teaching:
            "Church teaching: grace is a free, undeserved participation in God's life; even preparation for grace is grace's work; merit itself depends on grace (Catechism 1996–2011). The supernatural order is gratuitous (Humani Generis 26). The Thomist and Molinist theories of efficacious grace are both permitted (Paul V, 1607). How to state the natural desire to see God is debated between de Lubac's followers and his Thomist critics.",
          resources: [
            { id: "st-ccc-grace", role: "start", section: "Paragraphs 1996–2005", reviewed: "sections" },
            { id: "st-ti-grace-necessity", role: "start", alt: true },
            { id: "st-summa-i-ii-q109", role: "core", section: "Articles 1–2 and 6", reviewed: "sections" },
            { id: "st-summa-i-ii-q110", role: "core", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-summa-i-ii-q111", role: "primary", section: "Articles 1–2", reviewed: "sections" },
            { id: "st-ccc-merit", role: "primary", section: "Paragraphs 2006–2011", reviewed: "sections" },
            { id: "st-summa-i-ii-q114", role: "primary", section: "Article 1", reviewed: "sections" },
            { id: "st-ce-de-auxiliis", role: "further", reviewed: "sections" },
            { id: "st-ce-molinism", role: "further", reviewed: "sections" },
            { id: "st-ce-sanctifying-grace", role: "further" },
            { id: "humani-generis", role: "further", section: "Paragraph 26 (the gratuity of the supernatural order)", reviewed: "sections" },
            { id: "bk-de-lubac-mystery-supernatural", role: "book" },
            { id: "bk-feingold-natural-desire", role: "book" },
          ],
          related: ["what-is-grace"],
        },
        {
          slug: "predestination-grace-freedom",
          title: "Predestination, Grace and Human Freedom",
          level: "advanced",
          intro:
            "Scripture speaks of those whom God foreknew and predestined (Romans 8:29) and of believers chosen in Christ before the world was made (Ephesians 1:4); it also teaches that God wants everyone to be saved (1 Timothy 2:4). Augustine taught that even the beginning of faith is God's gift. Aquinas treated predestination as part of providence, which governs all things without imposing necessity on free choices. Later Catholic schools, Thomist and Molinist, explained differently how grace and freedom fit together. Calvin taught an eternal decree of election and of reprobation; the Lutheran Formula of Concord limited election to the children of God. Catholic teaching holds two truths together: salvation is wholly God's gift, and God predestines no one to hell.",
          why: "Few doctrines are more often misunderstood, or more likely to cause needless fear. Seeing exactly what the Church teaches, and what it leaves to theologians, frees the doctrine from fatalism.",
          outcomes: [
            "What Scripture, Augustine and Aquinas say about providence, foreknowledge and predestination",
            "The Thomist and Molinist explanations, and the Lutheran and Reformed positions in their own words",
            "What the Church has defined, including the rejection of predestination to evil and to hell, and what remains open",
          ],
          terms: [
            { term: "Predestination", meaning: "God's eternal plan to bring people to eternal life, which includes each person's free response to his grace (Catechism 600)." },
            { term: "Reprobation (in Aquinas)", meaning: "God's permitting some to fall away and willing punishment on account of their sin; Aquinas holds that it is never the cause of sin (Summa I, q. 23, a. 3)." },
            { term: "Double predestination", meaning: "Calvin's teaching that God by an eternal decree ordained some to eternal life and others to damnation." },
          ],
          teaching:
            "Defined teaching: grace is necessary even for the beginning of faith, and the view that some are foreordained to evil by God's power is condemned (Council of Orange, conclusion; Trent, session 6, canon 17). No one may claim certainty of being among the predestined without special revelation (Trent, session 6, chapter 12 and canon 16). Church teaching: God predestines no one to hell (Catechism 1037), and his plan includes each person's free response (Catechism 600). How God's efficacious grace and human freedom are reconciled is left open: the Thomist and Molinist schools may both be taught (Paul V, 1607). Calvin's double predestination is contrary to Catholic teaching; the Lutheran and Reformed texts are presented in their own words.",
          pastoralNote: "The Church teaches that God wills all people to be saved and predestines no one to hell (Catechism 1037). These debates are about how to understand God's grace, not a test of whether you are among the saved, and no one is asked to work that out. If questions like these cause you persistent anxiety or scrupulosity, it usually helps more to speak with a priest you trust, and, where appropriate, a qualified counselor or doctor, than to keep returning to them alone.",
          resources: [
            { id: "st-ccc-redemptive-death", role: "start", section: "Paragraph 600", reviewed: "sections" },
            { id: "st-ti-predestination", role: "start", alt: true },
            { id: "st-summa-i-q22", role: "core", section: "Articles 2 and 4", reviewed: "sections" },
            { id: "st-summa-i-q23", role: "core", section: "Articles 3 and 5", reviewed: "sections" },
            { id: "st-bible-romans-8", role: "primary", section: "Verses 28–30", reviewed: "sections" },
            { id: "st-bible-ephesians-1", role: "primary", section: "Verses 3–14", reviewed: "sections" },
            { id: "st-bible-1timothy-2", role: "primary", section: "Verses 1–6", reviewed: "sections" },
            { id: "st-augustine-predestination-1", role: "primary", section: "Chapters 3–8", reviewed: "sections" },
            { id: "st-orange-529", role: "primary", section: "The conclusion", reviewed: "sections" },
            { id: "trent-session-6", role: "primary", section: "Chapter 12 and canons 16–17", reviewed: "sections" },
            { id: "st-ccc-hell", role: "primary", section: "Paragraph 1037", reviewed: "sections" },
            { id: "st-summa-i-q14", role: "further", section: "Article 13 (God's knowledge of future contingents)", reviewed: "sections" },
            { id: "st-ce-de-auxiliis", role: "further", reviewed: "sections" },
            { id: "st-ce-predestination", role: "further", why: "The Thomist and Molinist positions set out in detail; polemical toward Calvinism.", reviewed: "sections" },
            { id: "st-calvin-institutes-3-21", role: "further", section: "Sections 1–5", why: "The Reformed position in its own words.", reviewed: "sections" },
            { id: "st-formula-concord-election", role: "further", why: "The Lutheran position in its own words.", reviewed: "sections" },
            { id: "st-augustine-grace-free-will", role: "further" },
            { id: "st-sep-foreknowledge", role: "further" },
            { id: "st-sep-providence", role: "further" },
            { id: "bk-levering-predestination", role: "book" },
          ],
          related: ["what-is-grace", "how-are-we-saved", "catholic-and-protestant-differences", "does-god-still-love-me"],
        },
        {
          slug: "justification-doctrine",
          title: "Justification: Trent, the Reformers and the Joint Declaration",
          level: "advanced",
          intro:
            "Subject 5 studied Paul's language of justification; this lesson studies the doctrinal dispute. The Augsburg Confession taught that we are justified freely for Christ's sake through faith, which God reckons as righteousness. Trent taught that the single formal cause of justification is God's justice by which he makes us just, and rejected justification by faith alone in the sense that nothing else is required, and by imputation alone. In 1999 the Catholic Church and the Lutheran World Federation signed a Joint Declaration expressing a consensus on basic truths of the doctrine of justification.",
          why: "Justification divided Western Christianity. Understanding exactly what each side affirmed and rejected is essential for honest ecumenical conversation.",
          outcomes: [
            "What Trent's decree on justification teaches about its causes and about merit",
            "The Lutheran position in the Augsburg Confession, in its own words",
            "What the Joint Declaration claims and what it leaves unresolved",
          ],
          terms: [
            { term: "Imputation", meaning: "Reckoning Christ's righteousness to the believer; Trent rejected justification by imputation alone." },
            { term: "Formal cause", meaning: "That which makes a thing what it is; for Trent, God's justice given to us and inhering in us." },
          ],
          teaching:
            "Defined dogma: Trent, session 6, chapters and canons. The Joint Declaration (1999) is an official agreement between the Catholic Church and the Lutheran World Federation on basic truths of justification; its paragraphs 40–44 state how it regards the sixteenth-century condemnations (its PDF could not be examined automatically for this lesson, so read those paragraphs directly). Catholic and Protestant theologians continue to discuss its adequacy.",
          resources: [
            { id: "st-ccc-justification", role: "start", section: "Paragraphs 1987–1995", reviewed: "sections" },
            { id: "video-ti-grace-justification", role: "start", alt: true },
            { id: "trent-session-6", role: "core", section: "Chapters 7–10 and canons 9–12", reviewed: "sections" },
            { id: "st-augsburg-4", role: "primary", reviewed: "sections" },
            { id: "st-summa-i-ii-q113", role: "primary", section: "Articles 1–2" },
            { id: "st-jddj", role: "primary", section: "Paragraphs 14–18 and 40–44", why: "The PDF's text could not be examined automatically; read the stated paragraphs." },
            { id: "st-ce-justification", role: "further" },
            { id: "bk-mcgrath-iustitia-dei", role: "book" },
          ],
          related: ["how-are-we-saved", "faith-and-works", "catholic-and-protestant-differences"],
        },
      ],
    },
    {
      id: "redemption",
      title: "Redemption and Salvation",
      level: "advanced",
      description: "Anselm's question why God became man, theories of the atonement, and God's will that all be saved.",
      lessons: [
        {
          slug: "why-god-became-man",
          title: "Anselm: Why God Became Man",
          level: "intermediate",
          intro:
            "In Cur Deus Homo, written as a dialogue, Anselm asks why the Son had to become man and die. Sin dishonors God and leaves a debt humanity owes but cannot pay; only God can pay it, yet only a man ought to. Hence the God-man, whose freely offered death makes satisfaction. Aquinas took up satisfaction but argued that the Cross was the most fitting way, not strictly necessary, for God could have forgiven otherwise.",
          why: "Anselm's satisfaction theory shaped Western theology of the Cross, Catholic and Protestant, and is often caricatured.",
          outcomes: [
            "Anselm's argument in Cur Deus Homo, step by step",
            "How satisfaction differs from punishment",
            "Aquinas's correction: the Cross as most fitting rather than necessary",
          ],
          terms: [
            { term: "Satisfaction", meaning: "Making amends for an offense by offering something the offended party loves more than it hated the offense (Summa III, q. 48, a. 2)." },
          ],
          teaching:
            "Church teaching: Christ's Passion made satisfaction for our sins to the Father (Trent, session 6, chapter 7; Catechism 615–616). Anselm's argument that the Incarnation was necessary is a theological argument; Aquinas and later theology hold that it was most fitting.",
          resources: [
            { id: "st-b16-anselm", role: "start", reviewed: "sections" },
            { id: "st-anselm-cur-deus-homo", role: "core", section: "Book I, chapters 11–15 and 20–24; Book II, chapters 6–7", reviewed: "sections" },
            { id: "st-summa-iii-q46", role: "primary", section: "Articles 1–3", reviewed: "sections" },
            { id: "st-ccc-redemptive-death", role: "primary", section: "Paragraphs 613–617", reviewed: "sections" },
            { id: "st-ce-atonement", role: "further", reviewed: "sections" },
          ],
          related: ["why-did-jesus-die", "incarnation"],
        },
        {
          slug: "theories-of-the-atonement",
          title: "How Christ Saves: Theories of the Atonement",
          level: "advanced",
          intro:
            "Aquinas gathers four ways Christ's Passion saves: by merit, satisfaction, sacrifice and redemption, all rooted in his love. Calvin taught that Christ took on himself the punishment that the just judgment of God would have imposed on sinners, the classic Reformed account of penal substitution. Gustaf Aulén revived the patristic theme of Christ the victor over sin, death and the devil. Abelard stressed the Cross as the revelation of love that moves us. Catholic theology integrates several of these themes; most Catholic theologians reject the idea of the Father punishing the Son in our place.",
          why: "How one understands the Cross shapes preaching, spirituality and ecumenical dialogue. The models are often set against each other more sharply than the sources do.",
          outcomes: [
            "Aquinas's fourfold account in Summa III, q. 48",
            "Penal substitution in Calvin's own words, and Catholic objections to it",
            "The Christus Victor and moral influence models, and how they relate",
          ],
          teaching:
            "Church teaching: Christ's death is the sacrifice of the new covenant, an act of love and obedience that redeems and makes satisfaction (Catechism 599–618). The Church has never defined one theory of the atonement. Penal substitution is a Protestant doctrine; Catholic theologians differ on how much of it can be accepted, generally rejecting any idea of the Father punishing the Son. The SEP entry is a philosophical survey.",
          resources: [
            { id: "st-ccc-redemptive-death", role: "start", section: "Paragraphs 599–618", reviewed: "sections" },
            { id: "st-summa-iii-q48", role: "core", section: "Articles 1–4", reviewed: "sections" },
            { id: "st-bible-isaiah-53", role: "primary", section: "Isaiah 52:13–53:12" },
            { id: "st-calvin-institutes-2-16", role: "primary", section: "Sections 1–6", why: "The Reformed position in its own words.", reviewed: "sections" },
            { id: "st-sep-atonement", role: "further" },
            { id: "st-ce-atonement", role: "further", reviewed: "sections" },
            { id: "bk-aulen-christus-victor", role: "book" },
          ],
          related: ["why-did-jesus-die", "how-are-we-saved"],
        },
        {
          slug: "god-wills-all-to-be-saved",
          title: "God Wills All to Be Saved: Salvation and the Church",
          level: "intermediate",
          intro:
            "God wants all people to be saved and to come to know the truth (1 Timothy 2:4). The Fathers and the Council of Florence also taught that there is no salvation outside the Church; Florence said those outside cannot share in eternal life. Vatican II and the Catechism hold both truths together: the Church is necessary for salvation, but those who through no fault of their own do not know Christ or his Church, and seek God sincerely, may be saved. How many will be saved is a question the Church has not answered.",
          why: "This is one of the most asked and most misunderstood questions, and it shows how later teaching interprets earlier formulas.",
          outcomes: [
            "How Lumen Gentium 14–16 and the Catechism reformulate “outside the Church no salvation”",
            "What Florence said, and how the Church now reads it",
            "Why Dominus Iesus holds that other religions are objectively in a deficient situation, without denying grace to their members",
          ],
          teaching:
            "Church teaching: Christ is the one Savior; the Church is necessary for salvation; those who are inculpably ignorant of the Gospel and seek God may attain salvation (Lumen Gentium 14–16; Catechism 846–848; Dominus Iesus 20–22). Interpretations of Lumen Gentium 16 differ on how hopeful to be about the number of the saved (see the books by Balthasar and Martin in the eschatology lessons). Religions as such are treated further in Subject 14.",
          resources: [
            { id: "st-ccc-marks", role: "start", section: "Paragraphs 846–848", reviewed: "sections" },
            { id: "lumen-gentium", role: "core", section: "Paragraphs 14–16", reviewed: "sections" },
            { id: "st-bible-1timothy-2", role: "primary", section: "Verses 1–6", reviewed: "sections" },
            { id: "florence-decree-copts", role: "primary", section: "The bull of union with the Copts (Session 11): “all those who are outside the catholic church…”", reviewed: "sections" },
            { id: "dominus-iesus", role: "primary", section: "Paragraphs 20–22", reviewed: "sections" },
            { id: "st-placuit-deo", role: "further", reviewed: "sections" },
          ],
          related: ["salvation-of-non-christians", "how-are-we-saved", "do-all-religions-lead-to-god"],
        },
      ],
    },
    {
      id: "eschatology",
      title: "The Last Things",
      level: "intermediate",
      description: "Death and judgment, heaven, hell and purgatory, and the resurrection of the body.",
      lessons: [
        {
          slug: "death-judgment-and-heaven",
          title: "Death, Judgment and the Vision of God",
          level: "intermediate",
          intro:
            "Christian hope is not a vague survival but seeing God “face to face.” In 1336 Benedict XII defined that the souls of the just see the divine essence with an intuitive vision immediately, without waiting for the resurrection. The Church teaches a particular judgment at death and a last judgment at Christ's return. Benedict XVI presented judgment as a reason for hope: the one who judges is the one who loves us.",
          why: "Eschatology gives Christian life its direction, and these lessons separate what is taught from popular imagery.",
          outcomes: [
            "What the Church teaches about death, the particular judgment and the last judgment",
            "Benedictus Deus on the beatific vision",
            "Heaven as communion with God, not a place in the sky",
          ],
          terms: [
            { term: "Beatific vision", meaning: "The immediate vision of God that is the happiness of the saints (Catechism 1028)." },
            { term: "Intermediate state", meaning: "The condition of the soul between death and the resurrection." },
          ],
          teaching:
            "Defined dogma: the souls of the just who need no purification see God immediately after death (Benedictus Deus, 1336). Church teaching: particular judgment at death (Catechism 1021–1022), the last judgment (Catechism 1038–1041). Descriptions of heaven are images; John Paul II stressed that heaven is “not a place” but a state of communion. The ITC's 1992 document is a theological study.",
          resources: [
            { id: "st-ccc-heaven", role: "start", section: "Paragraphs 1023–1029", reviewed: "sections" },
            { id: "st-ti-last-things", role: "start", alt: true },
            { id: "spe-salvi", role: "core", section: "Paragraphs 41–48", reviewed: "sections" },
            { id: "st-benedictus-deus", role: "primary", section: "The definition", reviewed: "sections" },
            { id: "st-ccc-particular-judgment", role: "primary", section: "Paragraphs 1021–1022", reviewed: "sections" },
            { id: "st-ccc-last-judgment", role: "primary", section: "Paragraphs 1038–1041" },
            { id: "st-ccc-death", role: "further", section: "Paragraphs 1005–1014", reviewed: "sections" },
            { id: "st-jp2-heaven", role: "further", reviewed: "sections" },
            { id: "st-cdf-eschatology-1979", role: "further", reviewed: "sections" },
            { id: "augustine-city-of-god-22", role: "further", section: "Chapters 29–30 (the vision of God)", reviewed: "sections" },
            { id: "bk-ratzinger-eschatology", role: "book" },
          ],
          related: ["what-happens-when-we-die", "heaven"],
        },
        {
          slug: "purgatory-hell-and-hope",
          title: "Purgatory, Hell and Christian Hope",
          level: "advanced",
          intro:
            "Florence and Trent taught that those who die in God's grace but still need purification are cleansed after death and helped by the prayers of the living; John Paul II described purgatory as a condition, not a place. The Orthodox Church rejects purgatory as a “third” state alongside heaven and hell. Hell is the state of definitive self-exclusion from God. Whether we may hope that all will in fact be saved is disputed: Balthasar argued we may hope it; Augustine argued at length against those who denied eternal punishment; Ralph Martin and others warn against presuming it.",
          why: "These doctrines are often caricatured, and they show clearly the difference between dogma, theological hope and opinion.",
          outcomes: [
            "What Florence, Trent and the Catechism teach about purgatory, and the Orthodox objection",
            "The Church's teaching on hell as definitive self-exclusion",
            "The debate over hope for universal salvation, with the arguments on both sides",
          ],
          terms: [
            { term: "Purgatory", meaning: "The final purification of those who die in God's friendship but are not yet fully purified (Catechism 1030–1031)." },
            { term: "Universalism", meaning: "The view that all will be saved; held as certain, it contradicts Church teaching; as a hope, it is debated." },
          ],
          teaching:
            "Defined dogma: purgatory exists, and the faithful departed are helped by prayer and the Mass (Florence; Trent, session 25). The fire of purgatory and its duration are not defined. Church teaching: hell exists and is eternal; God predestines no one to it (Catechism 1033–1037). Whether one may hope that all will be saved is debated among Catholic theologians.",
          pastoralNote: "This lesson studies what the Church teaches; it is not a way of judging anyone's salvation, your own included. Christian hope rests on God's mercy, which is greater than any sin, and the Church commends every person to that mercy. If thoughts of hell or judgment cause you persistent fear, or you struggle with scrupulosity, it usually helps more to speak with a priest you trust, and, where appropriate, a qualified counselor or doctor, than to keep going over the questions alone.",
          resources: [
            { id: "st-ccc-purgatory", role: "start", section: "Paragraphs 1030–1032", reviewed: "sections" },
            { id: "st-jp2-purgatory", role: "start", alt: true, reviewed: "sections" },
            { id: "st-ccc-hell", role: "core", section: "Paragraphs 1033–1037", reviewed: "sections" },
            { id: "florence-decree-copts", role: "primary", section: "The decree of union with the Greeks (Session 6): souls “cleansed after death by cleansing pains”", reviewed: "sections" },
            { id: "trent-session-25", role: "primary", section: "The decree on purgatory", reviewed: "sections" },
            { id: "st-augustine-city-of-god-21", role: "primary", section: "Chapters 17–27", reviewed: "sections" },
            { id: "st-jp2-hell", role: "further", reviewed: "sections" },
            { id: "st-b16-catherine-genoa", role: "further", reviewed: "sections" },
            { id: "oca-qa-indulgences", role: "further", why: "Includes the Orthodox position that purgatory is not a third state.", reviewed: "sections" },
            { id: "st-oca-eternal-life", role: "further", why: "The Orthodox understanding of paradise and hell, in its own words.", reviewed: "sections" },
            { id: "st-sep-heaven-hell", role: "further" },
            { id: "st-ce-purgatory", role: "further" },
            { id: "st-ce-hell", role: "further" },
            { id: "bk-balthasar-dare-we-hope", role: "book" },
            { id: "bk-martin-will-many-be-saved", role: "book" },
          ],
          related: ["purgatory", "hell", "heaven"],
        },
        {
          slug: "resurrection-and-new-creation",
          title: "The Resurrection of the Body and the New Creation",
          level: "intermediate",
          intro:
            "Christians hope not for the soul's escape from the body, but for the resurrection: the same person, body and soul, raised and transformed, in Paul's contrast between the natural body that is sown and the spiritual body that is raised (1 Corinthians 15). Lateran IV taught that all will rise with their own bodies. Some modern theologians proposed a “resurrection in death” without an intermediate state; the CDF (1979) and the ITC (1992) defended the soul's survival between death and resurrection. The whole creation will be renewed.",
          why: "The resurrection of the body is distinctive to Christian hope and grounds the Christian valuing of the body and the material world.",
          outcomes: [
            "Paul's teaching in 1 Corinthians 15 and the Fathers' defense of the resurrection",
            "Why the Church holds an intermediate state, and the debate over “resurrection in death”",
            "The hope of a new heaven and a new earth",
          ],
          teaching:
            "Defined dogma: the resurrection of the dead, all with their own bodies (Lateran IV; Catechism 988–1004). Church teaching: the spiritual soul survives between death and resurrection (CDF, 1979; Catechism 997, 1005). How the risen body relates to the present body, and what the new creation will be like, are matters of theological reflection.",
          resources: [
            { id: "st-ccc-resurrection", role: "start", section: "Paragraphs 992–1004", reviewed: "sections" },
            { id: "st-cdf-eschatology-1979", role: "core", reviewed: "sections" },
            { id: "st-bible-1corinthians-15", role: "primary", section: "Verses 12–58", reviewed: "sections" },
            { id: "st-lateran-iv", role: "primary", section: "Constitution 1 (“all of them will rise with their own bodies”)", reviewed: "sections" },
            { id: "st-cyril-jerusalem-18", role: "primary", section: "Sections 1–21 (the resurrection of the flesh)" },
            { id: "st-itc-eschatology-1992", role: "further", section: "Sections on the intermediate state and “resurrection in death”", reviewed: "sections" },
            { id: "st-ccc-new-creation", role: "further", section: "Paragraphs 1042–1050", reviewed: "sections" },
            { id: "st-ce-resurrection", role: "further" },
            { id: "bk-daley-hope-early-church", role: "book" },
            { id: "bk-ratzinger-eschatology", role: "book" },
          ],
          related: ["resurrection", "what-happens-when-we-die"],
        },
      ],
    },
  ],
};
