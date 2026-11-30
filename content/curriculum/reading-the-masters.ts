import type { StudiesSubject } from "../studies";

// Subject 4: Reading the Masters (batch E6). Close reading of the major Catholic thinkers in their own texts.
// Complements, and does not repeat, earlier lessons: "How to Read the Summa Theologiae" and "Thomism and the Church
// Today" (Subject 1/2), "Augustine and Boethius" (Subject 2), "Augustine, Pelagius and the Necessity of Grace" and
// "Anselm: Why God Became Man" (Subject 10), "Augustine's On the Trinity" (Subject 9) and "The Development of
// Doctrine" (Subject 6). Distinguishes what these authors taught from what the Church teaches.
export const readingTheMasters: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "A guided reading of the thinkers the Church has most often held up as models: Augustine, Aquinas, Anselm, Bonaventure and Newman, and the great Catholic theologians of the twentieth century. Each lesson starts from the author's own text, explains its argument and context, and notes where the Church has adopted an author's teaching and where it remains one theological voice among others.",
  prerequisites:
    "Subject 1's lessons on reading primary sources and on the Summa; Subject 2's lessons on Plato, Aristotle and Augustine. Later lessons assume some familiarity with Subjects 9 and 10.",
  modules: [
    {
      id: "augustine",
      title: "Augustine: Confessions, City of God and the Great Treatises",
      level: "intermediate",
      description: "The most influential Western Father in his own words: the Confessions, the City of God, and his teaching on grace, freedom and knowledge.",
      lessons: [
        {
          slug: "augustine-confessions",
          title: "Reading Augustine's Confessions",
          level: "intermediate",
          intro:
            "Augustine (354–430) wrote the Confessions in the late 390s, some ten years after his baptism in Milan. It is a prayer addressed to God from beginning to end, in thirteen books. The first nine tell the story of his restless search, through Manichaeism, scepticism and the books of the Platonists, to his conversion in a garden and the death of his mother Monica. The last four turn from his past to his present: memory, in which he searches for God (Book X); time, which he finds he cannot define (Book XI); and creation and the meaning of Genesis (Books XII–XIII). The opening line states the book's theme: the heart is restless until it rests in God.",
          why: "The Confessions is the first great Christian autobiography and a work of philosophy. Its accounts of desire, memory, time and grace shaped Western thought on all four.",
          outcomes: [
            "The structure of the Confessions, and why the last four books belong to the work",
            "Augustine's account of his conversion (Books VII–VIII), including what he found and did not find in the Platonists",
            "His inquiries into memory (Book X) and time as a 'distension' of the soul (Book XI)",
          ],
          terms: [
            { term: "Confessio", meaning: "For Augustine, both confession of sin and confession, that is praise, of God." },
            { term: "Distentio animi", meaning: "Augustine's description of time as a stretching of the mind between memory, attention and expectation (Confessions XI)." },
          ],
          teaching:
            "Augustine's reading of his own life is not Church teaching, and his philosophy of time is one influential theory among others. The Church does, however, draw on the Confessions for its teaching on the desire for God: the Catechism states that the desire for God is written in the human heart (Catechism 27). Readers sometimes take Augustine's severity about his youth as a general verdict on the body or pleasure; his own target is disordered love, not created goods.",
          resources: [
            { id: "augustine-confessions-1", role: "start", section: "Chapter 1: “our heart is restless”", reviewed: "sections" },
            { id: "st-hop-augustine-confessions", role: "start", alt: true },
            { id: "st-ccc-desire-for-god", role: "core", section: "Paragraph 27", reviewed: "sections" },
            { id: "st-augustine-confessions-7", role: "primary", section: "The Platonist books (chapters 9–10, 20–21)" },
            { id: "st-augustine-confessions-8", role: "primary", section: "The garden in Milan (chapter 12)" },
            { id: "augustine-confessions-9", role: "primary", section: "Ostia and Monica's death (chapters 10–13)" },
            { id: "augustine-confessions-10", role: "primary", section: "The chapters on memory, and chapter 27 (“Late have I loved you”)", reviewed: "sections" },
            { id: "st-augustine-confessions-11", role: "primary", section: "Chapter 14 (“What, then, is time?”) to chapter 28", reviewed: "sections" },
            { id: "augustine-confessions-4", role: "further", section: "The death of a friend (chapters 4–9)" },
            { id: "b16-audience-augustine", role: "further" },
            { id: "st-sep-augustine", role: "further", why: "The philosophical issues the Confessions raises, assessed by a specialist." },
            { id: "bk-brown-augustine", role: "book" },
          ],
          related: ["augustine-of-hippo", "doctors-of-the-church"],
        },
        {
          slug: "augustine-city-of-god",
          title: "The City of God: Two Loves, Two Cities",
          level: "intermediate",
          intro:
            "When Alaric's Goths sacked Rome in 410, pagans blamed the abandonment of the old gods. Augustine answered in the City of God (413–426), twenty-two books long. Books I–X refute the claim that the gods secured Rome's earthly or eternal welfare; Books XI–XXII trace two cities from their origin in the angels, through history, to their ends. The cities are not Church and state. They are two communities formed by two loves: love of self to the contempt of God, and love of God to the contempt of self (Book XIV, chapter 28). They are intermingled in this life and separated only at the judgment. Book XIX defines peace as 'the tranquillity of order' and asks what an earthly commonwealth can and cannot achieve.",
          why: "The City of God shaped Christian thinking on politics, history and providence for fifteen centuries, and it is still a basic text in political theology.",
          outcomes: [
            "The occasion and plan of the work",
            "What the two cities are, and why they cannot be identified with the Church and the empire",
            "Augustine's account of peace and of the earthly city's limited goods (Book XIX)",
            "His answer to Cicero on foreknowledge and free will (Book V)",
          ],
          terms: [
            { term: "The two cities", meaning: "The city of God and the earthly city, defined by what their members love (City of God XIV.28)." },
            { term: "Tranquillitas ordinis", meaning: "“The tranquillity of order”: Augustine's definition of peace (XIX.13)." },
          ],
          teaching:
            "The City of God is a theological work, not a statement of Church teaching. Later readers drew from it very different political theories, including medieval claims for the subordination of rulers to the Church that Augustine did not make. Church teaching today speaks of the proper autonomy of earthly affairs (Gaudium et Spes 36) and of peace as the work of justice and love. Pope Leo XIV draws on the image of the two cities and two loves in Magnifica Humanitas (2026).",
          resources: [
            { id: "st-augustine-city-of-god-1", role: "start", section: "Preface", reviewed: "sections" },
            { id: "st-augustine-city-of-god-14", role: "core", section: "Chapter 28", reviewed: "sections" },
            { id: "st-augustine-city-of-god-19", role: "primary", section: "Chapters 13 and 17", reviewed: "sections" },
            { id: "st-augustine-city-of-god-5", role: "primary", section: "Chapters 9–10", reviewed: "sections" },
            { id: "st-augustine-city-of-god-8", role: "primary", section: "Augustine's assessment of the Platonists" },
            { id: "st-augustine-city-of-god-11", role: "further", section: "The origin of the two cities in the angels" },
            { id: "st-augustine-city-of-god-21", role: "further" },
            { id: "augustine-city-of-god-22", role: "further", section: "The end of the city of God (chapter 30)" },
            { id: "st-iep-augustine", role: "further", why: "A clear overview of Augustine's thought, including his political ideas." },
          ],
          related: ["augustine-of-hippo", "what-is-the-church"],
        },
        {
          slug: "augustine-will-grace-illumination",
          title: "Augustine on Freedom, Grace and Knowledge",
          level: "advanced",
          intro:
            "In On Free Choice of the Will (begun 388), a dialogue with his friend Evodius, Augustine argued that evil is not a substance but a turning of the will away from the unchangeable good. In the Pelagian controversy he wrote On Nature and Grace (415) and On Grace and Free Will (around 426), insisting that every good act needs God's grace without denying human freedom. Alongside these he developed an account of knowledge: in the Soliloquies (386–387) he says he desires to know only God and the soul, and in On the Trinity (Book XII) he explains knowledge of unchanging truth by a divine light that illumines the mind, not by Plato's recollection. On Christian Doctrine applied his theory of signs to the reading of Scripture.",
          why: "These works set the terms of later Western debates on free will, grace and the knowledge of truth, from Anselm and Aquinas to Luther, Calvin and the Jansenists.",
          outcomes: [
            "Augustine's account of evil as a turning of the will",
            "The main lines of his anti-Pelagian teaching on grace and freedom",
            "What 'divine illumination' meant for Augustine, and how Bonaventure and Aquinas received it",
            "The influence, and contested later uses, of Augustine",
          ],
          terms: [
            { term: "Illumination", meaning: "Augustine's view that the mind knows unchanging truths in a light that comes from God (On the Trinity XII.15)." },
            { term: "Liberum arbitrium", meaning: "Free choice of the will." },
          ],
          teaching:
            "The Church has adopted Augustine's central anti-Pelagian teaching: grace is necessary for every saving act and goes before human merit (Council of Orange, 529; Trent, session 6). It has not adopted every Augustinian thesis. His harshest views on the fate of unbaptized infants, and later Jansenist readings of his teaching on grace, were not followed; the Jansenist propositions were condemned. Illumination is a philosophical theory, not a doctrine of faith; Aquinas reinterpreted it in terms of the mind's own natural light. No authorized free translation of On Free Choice of the Will was confirmed; the Stanford Encyclopedia entry on Augustine summarizes it.",
          resources: [
            { id: "st-augustine-soliloquies-1", role: "start", section: "Book I: “God and the soul”", reviewed: "sections" },
            { id: "st-sep-augustine", role: "core", why: "Includes Augustine's account of free choice of the will and of evil." },
            { id: "st-augustine-nature-grace", role: "primary" },
            { id: "st-augustine-grace-free-will", role: "primary" },
            { id: "st-augustine-trinity-12", role: "primary", section: "Chapter 15 (illumination, not recollection)" },
            { id: "st-augustine-trinity-9", role: "further", section: "The mind, its knowledge and its love" },
            { id: "st-augustine-trinity-5", role: "further" },
            { id: "st-augustine-trinity-15", role: "further" },
            { id: "st-augustine-doctrina-1", role: "further", section: "Things and signs; use and enjoyment" },
            { id: "st-augustine-doctrina-3", role: "further", section: "The rule of charity in interpretation" },
            { id: "st-sep-illumination", role: "further", why: "The history of the illumination theory from Augustine to the Franciscans and Aquinas." },
          ],
          related: ["what-is-grace", "faith-and-works"],
        },
      ],
    },
    {
      id: "aquinas",
      title: "Aquinas: The Summa and Its Sources",
      level: "advanced",
      description: "Aquinas's works, sources and method, and a guided path through the key questions of the Summa Theologiae.",
      lessons: [
        {
          slug: "aquinas-works-and-sources",
          title: "Aquinas's Works, Sources and Method",
          level: "advanced",
          intro:
            "Thomas Aquinas (1225–1274), a Dominican friar, taught at Paris, Naples and in Italian houses of his order. His works include commentaries on Scripture and on Aristotle, disputed questions, the early treatise On Being and Essence, the Summa contra Gentiles (around 1259–1265) and the Summa Theologiae, which he left unfinished at his death. In On Being and Essence he distinguished a thing's essence, what it is, from its act of existing, that it is, and identified God as the one in whom they are the same. The Summa contra Gentiles distinguishes truths about God that reason can reach from those that exceed it, and argues first from reason and then from revelation. The Summa Theologiae, written, as its prologue says, to instruct beginners, moves from God, to the movement of rational creatures toward God, to Christ, who is the way. Aquinas called Aristotle 'the Philosopher', but also drew deeply on Augustine, Dionysius, and Jewish and Muslim thinkers such as Maimonides and Averroes.",
          why: "Knowing which work is which, and what each was for, prevents the commonest misreadings of Aquinas, such as treating an objection as his view or a reason-only argument as his whole account.",
          outcomes: [
            "The main works of Aquinas and their purposes",
            "The real distinction of essence and existence in On Being and Essence",
            "The two kinds of truth about God in the Summa contra Gentiles",
            "How Aquinas used Aristotle, Augustine and Arab and Jewish thought",
          ],
          terms: [
            { term: "Esse", meaning: "The act of existing; for Aquinas, God is subsistent existence itself." },
            { term: "Preambles of faith", meaning: "Truths about God that reason can establish, such as his existence, which faith presupposes." },
          ],
          teaching:
            "The Church has recommended Aquinas as a master in a unique way, from Leo XIII's Aeterni Patris (1879) to John Paul II, who praised his dialogue with the Arab and Jewish thought of his time (Fides et Ratio 43). Fides et Ratio also says the Church has no philosophy of its own and does not canonize any one philosophy (49). Particular Thomist theses, such as the real distinction of essence and existence, are philosophical positions, debated among Catholic thinkers.",
          resources: [
            { id: "st-summa-prologue", role: "start", section: "The general prologue", reviewed: "sections" },
            { id: "st-ti-why-read-aquinas", role: "start", alt: true },
            { id: "fides-et-ratio", role: "core", section: "Paragraphs 43, 45 and 49", reviewed: "sections" },
            { id: "st-aquinas-de-ente", role: "primary", section: "Chapter 4 (essence and existence)" },
            { id: "st-aquinas-contra-gentiles", role: "primary", section: "Book I, chapters 3–4 (two kinds of truth)" },
            { id: "st-summa-i-q1", role: "primary", section: "Articles 1, 2 and 8" },
            { id: "st-ti-essence-existence", role: "further" },
            { id: "st-sep-aquinas", role: "further" },
            { id: "st-sep-aristotle", role: "further", why: "Background on the Aristotle Aquinas commented on." },
            { id: "b16-audience-aquinas", role: "further" },
            { id: "st-hop-aquinas", role: "further" },
            { id: "bk-torrell-aquinas", role: "book" },
            { id: "bk-stump-aquinas", role: "book" },
          ],
          related: ["thomas-aquinas", "doctors-of-the-church"],
        },
        {
          slug: "aquinas-reading-path",
          title: "A Reading Path through the Summa Theologiae",
          level: "advanced",
          intro:
            "No one needs to read the Summa from start to finish to understand it. This lesson gives a route through about twenty questions that show its architecture. In the First Part: sacred doctrine as a science (question 1); the Five Ways (2); divine simplicity (3) and the names of God and analogy (13); creation (44–46); the soul as the form of the body (75–76) and how it knows (84). In the First Part of the Second Part: happiness as the human end (1–3), virtue (55), law and natural law (90 and 94), and grace (109). In the Second Part of the Second Part: charity (23) and prudence (47). In the Third Part: why God became man (1) and what a sacrament is (60). Read each article in order: the objections, the 'on the contrary', Aquinas's answer, and the replies.",
          why: "The selected questions are the ones Church documents and later theology cite most often. Together they show how Aquinas joins metaphysics, natural theology, the human person, ethics, grace, Christ and the sacraments in one design.",
          outcomes: [
            "The plan of the Summa: from God, through the return of rational creatures to God, through Christ",
            "Key positions on God's existence and attributes, the soul and knowledge",
            "Aquinas on happiness, virtue, natural law and grace",
            "The opening questions of the Third Part on Christ and the sacraments",
          ],
          teaching:
            "Some of these positions are Church teaching in substance, such as the knowability of God by reason (First Vatican Council, Dei Filius; Catechism 36) and the soul as the form of the body (Council of Vienne, 1312). Others, such as the details of Aquinas's theory of knowledge or his particular formulation of the Five Ways, are philosophical arguments that Catholic thinkers continue to debate. A short introduction to the article method is in the lesson 'How to Read the Summa Theologiae'.",
          resources: [
            { id: "st-ti-read-summa", role: "start" },
            { id: "st-summa-i-q1", role: "core", section: "Article 8 (argument in theology)" },
            { id: "aquinas-summa-i-q2", role: "primary", section: "Article 3" },
            { id: "st-summa-i-q3", role: "primary", section: "Articles 4 and 7" },
            { id: "st-summa-i-q13", role: "primary", section: "Article 5 (analogy)" },
            { id: "st-summa-i-q44", role: "primary", section: "Article 1" },
            { id: "st-summa-i-q75", role: "primary", section: "Articles 2 and 6" },
            { id: "st-summa-i-q76", role: "primary", section: "Article 1" },
            { id: "st-summa-i-q84", role: "primary", section: "Article 7" },
            { id: "st-summa-i-ii-q3", role: "primary", section: "Article 8" },
            { id: "st-summa-i-ii-q55", role: "primary", section: "Article 4" },
            { id: "st-summa-i-ii-q94", role: "primary", section: "Article 2" },
            { id: "st-summa-i-ii-q109", role: "primary", section: "Articles 2 and 6" },
            { id: "st-summa-ii-ii-q23", role: "further", section: "Article 1 (charity as friendship)" },
            { id: "st-summa-ii-ii-q47", role: "further" },
            { id: "st-summa-iii-q1", role: "further", section: "Articles 2–3" },
            { id: "st-summa-iii-q60", role: "further", section: "Articles 1–3" },
            { id: "st-ccc-knowledge-of-god", role: "further", section: "Paragraph 36", reviewed: "sections" },
            { id: "bk-feser-aquinas", role: "book" },
          ],
          related: ["thomas-aquinas", "does-god-exist"],
        },
      ],
    },
    {
      id: "anselm-bonaventure",
      title: "Anselm and Bonaventure",
      level: "advanced",
      description: "Faith seeking understanding: Anselm's meditations and arguments, and Bonaventure's journey of the mind into God.",
      lessons: [
        {
          slug: "reading-anselm",
          title: "Anselm: Faith Seeking Understanding",
          level: "advanced",
          intro:
            "Anselm (1033–1109), monk and abbot of Bec and later Archbishop of Canterbury, wrote for monks who asked him to show the reasonableness of the faith without simply appealing to Scripture. The Monologion (1075–1076) reasons from the many goods of experience to one supreme good through which all are good. Dissatisfied with its chain of arguments, he sought a single argument and found it in the Proslogion (1077–1078), whose original title, he says, was 'Faith Seeking Understanding': God is that than which nothing greater can be conceived, and such a being cannot exist only in the understanding. The monk Gaunilo replied 'on behalf of the fool', and Anselm answered him. In Why God Became Man (1094–1098) he argued that only one who is both God and man could make satisfaction for sin.",
          why: "Anselm's method, reason working within faith, is a model for theology, and his arguments are still debated in philosophy of religion.",
          outcomes: [
            "What 'faith seeking understanding' meant for Anselm",
            "The arguments of the Monologion and Proslogion, and Gaunilo's objection",
            "The plan of Why God Became Man",
          ],
          terms: [
            { term: "Fides quaerens intellectum", meaning: "“Faith seeking understanding”: the original title of the Proslogion and a classic description of theology." },
          ],
          teaching:
            "Anselm is a Doctor of the Church, but neither the ontological argument nor his theory of satisfaction is defined doctrine. Aquinas rejected the Proslogion argument as a proof (Summa I q2 a1), and many philosophers still regard it as invalid, while others defend modal versions. The argument is studied in detail in Subject 3's 'The Ontological Argument'; satisfaction in Subject 10's 'Anselm: Why God Became Man'.",
          resources: [
            { id: "st-b16-anselm", role: "start" },
            { id: "st-anselm-proslogion", role: "core", section: "Chapters 2–3", reviewed: "sections" },
            { id: "st-anselm-monologion", role: "primary", section: "Chapter 1", reviewed: "sections" },
            { id: "st-anselm-cur-deus-homo", role: "primary", section: "Book I, chapter 1", reviewed: "sections" },
            { id: "st-sep-anselm", role: "further" },
          ],
          related: ["does-god-exist", "doctors-of-the-church"],
        },
        {
          slug: "reading-bonaventure",
          title: "Bonaventure: The Journey of the Mind into God",
          level: "advanced",
          intro:
            "Bonaventure (around 1217–1274) taught at Paris alongside Aquinas, became minister general of the Franciscans in 1257, and died during the Second Council of Lyons. In 1259, on Mount La Verna where Francis had received the stigmata, he wrote the Journey of the Mind into God (Itinerarium mentis in Deum). It leads the reader in six stages, modelled on the six wings of the seraph Francis saw, from God's traces in the material world, to his image in the soul, to contemplation of God as being and as goodness, and finally to a passing over into God in love. Bonaventure kept Augustine's teaching on illumination and was wary of an Aristotelianism that claimed independence from faith. Joseph Ratzinger wrote his habilitation thesis on Bonaventure's theology of history.",
          why: "Bonaventure is the great Franciscan theologian. He shows a way of doing theology that is speculative and contemplative at once, and an alternative to Aquinas within the same tradition.",
          outcomes: [
            "The six stages of the Itinerarium",
            "Bonaventure's Augustinian account of knowledge and his view of philosophy",
            "How Bonaventure and Aquinas differ and agree",
          ],
          teaching:
            "Bonaventure is a Doctor of the Church (the 'Seraphic Doctor'). The differences between Franciscan and Dominican theology, on illumination, the primacy of will or intellect, and the role of Aristotle, are differences between theological schools; neither is Church teaching. No authorized free English translation of the Itinerarium was confirmed: the George Boas translation (1953) that appears on some websites was renewed for copyright in 1981, so it is not linked here. The Stanford Encyclopedia and Benedict XVI's audiences summarize the work, which is not the same as reading it; Bonaventure's Latin text is public domain.",
          resources: [
            { id: "st-b16-bonaventure", role: "start" },
            { id: "st-b16-bonaventure-2", role: "core", section: "The Itinerarium mentis in Deum", reviewed: "sections" },
            { id: "st-sep-bonaventure", role: "core", section: "The Itinerarium and the arguments for God", reviewed: "sections" },
            { id: "st-b16-bonaventure-3", role: "further", why: "Bonaventure and Aquinas compared." },
            { id: "st-ce-bonaventure", role: "further" },
          ],
          related: ["francis-of-assisi", "doctors-of-the-church"],
        },
      ],
    },
    {
      id: "newman",
      title: "Newman: Development and Assent",
      level: "intermediate",
      description: "Newman's Essay on Development and Grammar of Assent, and his account of his own path to the Catholic Church.",
      lessons: [
        {
          slug: "newman-development-essay",
          title: "Reading Newman's Essay on Development",
          level: "intermediate",
          intro:
            "John Henry Newman (1801–1890), an Anglican priest and leader of the Oxford Movement, wrote An Essay on the Development of Christian Doctrine in 1845, while deciding whether to become a Catholic; he was received in October of that year. The introduction sets the problem: Christianity has changed over the centuries, so how can a Church claim to teach what the apostles taught? Newman argued that a living idea develops as it meets new questions, and he proposed seven 'notes' that distinguish a true development from a corruption, such as preservation of type, continuity of principles and chronic vigour. His Apologia Pro Vita Sua (1864) tells the story of his conversion; there he writes that ten thousand difficulties do not make one doubt.",
          why: "Newman's account is the classic modern answer to the question of how doctrine can grow without changing, and it shaped the Second Vatican Council's teaching on Tradition.",
          outcomes: [
            "The problem Newman set out to solve",
            "The seven notes of a genuine development",
            "The difference between difficulty and doubt",
          ],
          teaching:
            "The Church teaches that understanding of revelation grows in the Church through contemplation, study and the teaching of the bishops (Dei Verbum 8), and that new developments must keep 'the same meaning and the same judgment' (the First Vatican Council, quoting Vincent of Lérins). Newman's seven notes are his theological account, not defined doctrine. Newman was canonized in 2019 and proclaimed a Doctor of the Church by Pope Leo XIV in 2025. Subject 6's 'The Development of Doctrine' places Newman among other accounts.",
          resources: [
            { id: "st-newman-development-intro", role: "start" },
            { id: "st-ti-newman-development", role: "start", alt: true },
            { id: "st-newman-development-5", role: "core", section: "The seven notes", reviewed: "sections" },
            { id: "newman-essay-development", role: "primary" },
            { id: "st-newman-apologia-5", role: "primary", section: "“Ten thousand difficulties do not make one doubt”", reviewed: "sections" },
            { id: "homily-leo-xiv-newman-doctor", role: "further" },
            { id: "bk-ker-newman", role: "book" },
          ],
          related: ["what-is-sacred-tradition", "what-is-dogma"],
        },
        {
          slug: "newman-grammar-of-assent",
          title: "The Grammar of Assent: How We Come to Believe",
          level: "advanced",
          intro:
            "In An Essay in Aid of a Grammar of Assent (1870), Newman asked how ordinary people can be certain of religious truths they could not prove in a formal argument. He distinguished notional assent, given to abstract propositions, from real assent, given to things as present to the imagination, which moves the whole person. Certitude in concrete matters, he argued, usually comes from many converging probabilities judged by a personal faculty he called the illative sense, much as a person becomes certain that Britain is an island without a single demonstration. The final chapter applies this to natural religion, conscience and the evidence for Christianity.",
          why: "Newman's account of reasonable belief without formal proof anticipates later work in the epistemology of religion and speaks to anyone who believes without being a philosopher.",
          outcomes: [
            "Notional and real assent",
            "The illative sense and converging probabilities",
            "Newman's argument from conscience and his case for Christianity",
          ],
          terms: [
            { term: "Real assent", meaning: "Assent to something apprehended as real and present, which engages the imagination and will (Grammar of Assent, chapter 4)." },
            { term: "Illative sense", meaning: "Newman's name for the mind's power of judging that converging evidence warrants certitude (chapter 9)." },
          ],
          teaching:
            "Newman's epistemology is a philosophical theory, not Church teaching. It agrees with the Church's teaching that faith is reasonable and free and is an assent of the whole person (Catechism 150–160). Benedict XVI took Newman's motto, 'heart speaks unto heart', as a key to his thought. Subject 3's 'Faith, Evidence and Reasonable Belief' compares Newman with recent epistemology.",
          resources: [
            { id: "st-b16-newman-beatification", role: "start", section: "“Cor ad cor loquitur”", reviewed: "sections" },
            { id: "st-newman-grammar-4", role: "core", section: "Notional and real assent", reviewed: "sections" },
            { id: "st-newman-grammar", role: "primary", section: "The illative sense", reviewed: "sections" },
            { id: "st-newman-grammar-10", role: "primary" },
          ],
          related: ["what-is-faith", "conscience"],
        },
      ],
    },
    {
      id: "twentieth-century-masters",
      title: "Twentieth-Century Masters",
      level: "advanced",
      description: "Gilson and Maritain, the ressourcement of de Lubac and Congar, and Joseph Ratzinger.",
      lessons: [
        {
          slug: "gilson-maritain-thomism",
          title: "Gilson, Maritain and the Thomist Revival",
          level: "advanced",
          intro:
            "After Leo XIII's Aeterni Patris (1879) called for a return to Aquinas, two French lay philosophers did most to bring Thomism into twentieth-century debate. Étienne Gilson (1884–1978), a historian of medieval thought, argued that Aquinas's philosophy must be read in its own texts and not through later manuals, and that Christian revelation had genuinely enriched philosophy; this sparked the 'Christian philosophy' debate of the 1930s. Jacques Maritain (1882–1973) applied Thomist principles to knowledge, art, education and politics, defending the dignity of the person, the common good and democracy in works such as The Person and the Common Good and Man and the State.",
          why: "Gilson and Maritain showed that Thomism could engage modern philosophy, history and political life, and their ideas on the person and human rights influenced Catholic social thought.",
          outcomes: [
            "What Aeterni Patris asked for, and how the Thomist revival developed",
            "Gilson's historical method and the 'Christian philosophy' debate",
            "Maritain on the person, the common good and democracy",
          ],
          teaching:
            "The Church continues to recommend Aquinas (Code of Canon Law, canon 252 §3; Fides et Ratio 43–44), but Fides et Ratio also says the Church does not canonize any one philosophy. The forms of Thomism, historical, 'strict observance' or existential, are schools within Catholic thought. Maritain's political philosophy is one Catholic theory, not Church teaching, though many of its themes appear in later social teaching.",
          resources: [
            { id: "st-aeterni-patris", role: "start", section: "Paragraphs 17 and 24", reviewed: "sections" },
            { id: "st-sep-maritain", role: "core" },
            { id: "st-maritain-center-books", role: "primary", why: "Maritain's own books, including An Essay on Christian Philosophy and The Person and the Common Good. The page does not state their rights status." },
            { id: "fides-et-ratio", role: "further", section: "Paragraph 74, on Christian philosophers", reviewed: "sections" },
            { id: "bk-gilson-spirit", role: "book" },
            { id: "bk-maritain-man-state", role: "book" },
          ],
          related: ["thomas-aquinas", "what-is-truth"],
        },
        {
          slug: "ressourcement-de-lubac-congar",
          title: "Ressourcement: De Lubac and Congar",
          level: "advanced",
          intro:
            "From the 1930s, a group of mainly French theologians called for a 'return to the sources': Scripture, the Fathers and the liturgy, rather than the manuals of the schools. Henri de Lubac (1896–1991), a Jesuit, wrote Catholicism (1938) on the social and communal character of the faith and Surnaturel (1946) on the human desire to see God, which he argued the later scholastic idea of 'pure nature' had obscured. Yves Congar (1904–1995), a Dominican, wrote on the laity, on true and false reform, on Tradition and on ecumenism. Both faced suspicion and restrictions in the 1950s, after Pius XII's Humani Generis (1950) warned against certain 'new' theologies; both later served as experts at the Second Vatican Council and were made cardinals.",
          why: "Ressourcement theology shaped the Second Vatican Council, especially its teaching on the Church, revelation and ecumenism, and it remains a reference point in debates about nature and grace.",
          outcomes: [
            "What ressourcement was and how it differed from the manual tradition",
            "De Lubac on nature and the supernatural, and the debate it provoked",
            "Congar on Tradition, reform and ecumenism",
          ],
          teaching:
            "Humani Generis 26 rejected the view that God could not create intellectual beings without ordering them to the beatific vision; whether de Lubac held that view is disputed, and the Church Life Journal article sets out the scholarly debate. De Lubac's and Congar's theologies are not Church teaching, though the Council adopted many of their emphases. Nature and grace are treated in Subject 10's 'Nature and Grace: Aquinas and the Schools'.",
          resources: [
            { id: "st-clj-de-lubac-myths", role: "start", reviewed: "sections" },
            { id: "humani-generis", role: "core", section: "Paragraph 26" },
            { id: "st-b16-curia-2005", role: "primary", why: "Benedict XVI on reading the Council by a 'hermeneutic of reform' rather than of rupture." },
            { id: "bk-de-lubac-mystery-supernatural", role: "book" },
            { id: "bk-congar-tradition", role: "book" },
            { id: "bk-kerr-twentieth-century", role: "book" },
          ],
          related: ["what-is-sacred-tradition", "what-is-grace"],
        },
        {
          slug: "reading-ratzinger",
          title: "Joseph Ratzinger: Faith, Reason and Love",
          level: "advanced",
          intro:
            "Joseph Ratzinger (1927–2022) was a theology professor, an expert at the Second Vatican Council, Archbishop of Munich, Prefect of the Congregation for the Doctrine of the Faith from 1981, and Pope Benedict XVI from 2005 to 2013. His Introduction to Christianity (1968), lectures on the Apostles' Creed, remains widely read. As pope he returned again and again to the relation of faith and reason. At Regensburg (2006) he argued that acting against reason is contrary to God's nature and criticized the 'dehellenization' of Christianity; at the Collège des Bernardins (2008) he described monastic culture as a search for God (quaerere Deum); at Westminster Hall (2010) and the German Bundestag (2011) he spoke of the mutual correction of faith and reason in public life and of an 'ecology of man'. His first encyclical, Deus Caritas Est, joined eros and agape.",
          why: "Ratzinger is the most important Catholic theologian to have become pope in modern times. His work joins the Fathers, Bonaventure and Augustine with modern debates about reason, culture and politics.",
          outcomes: [
            "The main themes of Introduction to Christianity",
            "The Regensburg argument about faith, reason and violence, and the controversy it caused",
            "Ratzinger on reason and religion in public life",
          ],
          teaching:
            "Encyclicals such as Deus Caritas Est are papal teaching; addresses such as Regensburg are papal speeches with less formal weight; Ratzinger's books written before or outside his pontificate are the work of a theologian. As pope he said his book Jesus of Nazareth was not a magisterial act. The quotation from a Byzantine emperor in the Regensburg lecture caused offence in the Muslim world; Benedict XVI said it did not express his own view, and the episode led to new Catholic–Muslim exchanges, including A Common Word (2007).",
          resources: [
            { id: "st-regensburg", role: "start" },
            { id: "st-b16-bundestag-2011", role: "core", section: "Natural law and the 'ecology of man'", reviewed: "sections" },
            { id: "st-b16-bernardins-2008", role: "primary", section: "“Quaerere Deum”", reviewed: "sections" },
            { id: "st-b16-westminster-2010", role: "primary", section: "The 'corrective' role of religion for reason", reviewed: "sections" },
            { id: "st-deus-caritas-est", role: "primary", section: "Paragraphs 3–8 (eros and agape)" },
            { id: "bk-ratzinger-intro-christianity", role: "book" },
          ],
          related: ["what-is-faith", "what-is-truth"],
        },
      ],
    },
  ],
};
