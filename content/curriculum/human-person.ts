import type { StudiesSubject } from "../studies";

// Subject 3: The Human Person, Ethics and Natural Law (batch E2).
export const humanPerson: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "Philosophical anthropology and ethics: what a human being is, how intellect and will make us free, what makes a life good, and the natural law and common good that Catholic moral and social teaching build on.",
  prerequisites: "Subject 2’s lessons on matter and form, act and potency, and substance; Subject 1’s lesson on Aristotle.",
  modules: [
    {
      id: "philosophical-anthropology",
      title: "The Human Person",
      level: "intermediate",
      description: "The soul as the form of the body, intellect and will, the mind–body problem today, and what a person is.",
      lessons: [
        {
          slug: "soul-and-body",
          title: "The Soul as the Form of the Body",
          level: "intermediate",
          intro:
            "For Aristotle the soul is not a ghost inside a machine but the form of a living body: what makes it alive and the kind of living thing it is. Aquinas adds that the human soul, because it understands, has an activity that is not bodily, and so can exist after death.",
          why: "This view underlies the Catholic understanding of human unity, of death and resurrection, and of human dignity.",
          outcomes: [
            "Aristotle’s definition of the soul in On the Soul II",
            "Aquinas’s arguments that the human soul subsists and is the form of the body",
            "How this differs from both materialism and Cartesian dualism",
          ],
          teaching:
            "Defined teaching: the rational soul is truly and of itself the form of the human body (Council of Vienne, 1312; Catechism 365), and each soul is created immediately by God and is immortal (Catechism 366). The hylomorphic explanation of this is philosophical.",
          resources: [
            { id: "st-ti-body-soul", role: "start" },
            { id: "video-ti-powers-of-soul", role: "start", alt: true },
            { id: "st-sep-aristotle-psychology", role: "core", section: "Sections 2–3" },
            { id: "st-hop-aristotle-soul", role: "core", alt: true },
            { id: "st-aristotle-de-anima-2", role: "primary", section: "Parts 1–2" },
            { id: "st-summa-i-q75", role: "primary", section: "Articles 1, 2 and 6" },
            { id: "st-summa-i-q76", role: "primary", section: "Article 1" },
            { id: "st-ti-immortal-soul", role: "further" },
          ],
          related: ["what-happens-when-we-die", "human-life-dignity"],
        },
        {
          slug: "intellect-will-freedom",
          title: "Intellect, Will and Freedom",
          level: "intermediate",
          intro:
            "Aquinas distinguishes two spiritual powers: the intellect, which grasps what things are, and the will, which desires the good the intellect presents. Free choice arises from their cooperation. Modern debates ask whether freedom is compatible with determinism.",
          why: "Moral responsibility, sin, grace and merit all presuppose a sound account of freedom.",
          outcomes: [
            "Intellect and will as powers of the soul",
            "Aquinas’s account of free choice (liberum arbitrium)",
            "Compatibilism, libertarianism and their critics",
          ],
          terms: [
            { term: "Free choice (liberum arbitrium)", meaning: "The power to choose among means to our ends, arising from intellect and will together." },
            { term: "Compatibilism", meaning: "The view that freedom is compatible with determinism; libertarianism denies it." },
          ],
          teaching:
            "Church teaching: human beings have free will, which original sin weakened but did not destroy (Council of Trent, Session 6; Catechism 1730–1738). How freedom relates to God’s grace and foreknowledge was debated by Thomists and Molinists; in 1607 Pope Paul V allowed both views and asked each side not to condemn the other.",
          resources: [
            { id: "st-ti-freedom", role: "start" },
            { id: "st-ti-powers-soul-closer", role: "start", alt: true },
            { id: "st-sep-freewill", role: "core", section: "Sections 1–2" },
            { id: "st-sep-aquinas", role: "core", alt: true, section: "Section 7: will and freedom" },
            { id: "st-summa-i-q82", role: "primary", section: "Articles 1–2" },
            { id: "st-summa-i-q83", role: "primary", section: "Article 1" },
            { id: "st-summa-i-q79", role: "further", section: "Articles 1–4: the intellect as a power, and the agent intellect" },
            { id: "st-ti-human-intelligence", role: "further" },
          ],
          related: ["conscience"],
        },
        {
          slug: "mind-and-body-today",
          title: "Mind and Body: Dualism and Physicalism",
          level: "advanced",
          intro:
            "Contemporary philosophy of mind is dominated by physicalism, the view that the mind is wholly physical. Dualists answer that consciousness or thought cannot be physical. Many Catholic philosophers defend a third option: Aristotelian–Thomistic hylomorphism.",
          why: "These debates shape how our culture thinks about human beings, artificial intelligence, and the end of life.",
          outcomes: [
            "Substance dualism, property dualism and physicalism",
            "Descartes’ arguments for the distinction of mind and body",
            "Why many Thomists reject both Cartesian dualism and physicalism",
          ],
          terms: [
            { term: "Physicalism", meaning: "The view that everything, the mind included, is physical." },
            { term: "Substance dualism", meaning: "The view that mind and body are two distinct substances, as in Descartes." },
          ],
          teaching:
            "The Church teaches that the human being is a unity of body and spiritual soul (Catechism 362–368) and rejects reductive materialism. It does not require Descartes’ dualism; Catholic philosophers defend several views.",
          resources: [
            { id: "st-sep-dualism", role: "start", section: "Sections 1–3" },
            { id: "st-sep-physicalism", role: "core", section: "Section 1" },
            { id: "st-descartes-meditations", role: "primary", section: "Sixth Meditation" },
            { id: "st-ti-immortal-soul", role: "further", why: "A Thomist argument from the immateriality of thought." },
            { id: "sep-naturalism", role: "further" },
            { id: "bk-feser-philosophy-mind", role: "book" },
          ],
        },
        {
          slug: "the-human-person",
          title: "What Is a Person?",
          level: "intermediate",
          intro:
            "Boethius defined a person as “an individual substance of a rational nature”. Aquinas adopted and refined the definition for both human beings and the divine persons. Twentieth-century personalists, including St. Edith Stein and Karol Wojtyła, explored the person as a subject of experience and love.",
          why: "The concept of a person is central to human dignity, to bioethics, and to the theology of the Trinity and of Christ.",
          outcomes: [
            "Boethius’s definition and Aquinas’s defense of it",
            "How “person” is used of God and of human beings",
            "What phenomenology and personalism added",
          ],
          terms: [
            { term: "Person (Boethius)", meaning: "“An individual substance of a rational nature.”" },
            { term: "Personalism", meaning: "A family of philosophies centered on the dignity and inner life of persons." },
          ],
          teaching: "Church teaching: every human being is a person created in God’s image, with a dignity that does not depend on abilities (Gaudium et Spes 12–22; Catechism 357).",
          resources: [
            { id: "gaudium-et-spes", role: "start", section: "Paragraphs 12–22" },
            { id: "st-sep-stein", role: "core", section: "Section 3.2: The Nature of Persons", why: "How St. Edith Stein joined phenomenology and Aquinas in an account of the person.", reviewed: "sections" },
            { id: "st-summa-i-q29", role: "primary", section: "Article 1 (Boethius’s definition examined) and Article 3 (whether “person” can be said of God)" },
            { id: "st-sep-boethius", role: "further", section: "Section 4: the theological treatises", why: "Background to the treatise against Eutyches, where Boethius gives his definition." },
          ],
          related: ["human-life-dignity"],
        },
      ],
    },
    {
      id: "happiness-and-virtue",
      title: "Happiness and Virtue",
      level: "intermediate",
      description: "The human good, the virtues, and the modern alternatives of Kant and utilitarianism.",
      lessons: [
        {
          slug: "happiness",
          title: "Happiness and the Human Good",
          level: "intermediate",
          intro:
            "Aristotle argues that every action aims at some good, and the highest good is happiness (eudaimonia): living and acting well according to our nature as rational beings. Aquinas agrees, then argues that perfect happiness is found only in knowing and loving God.",
          why: "Catholic moral theology begins with the question of happiness, not with rules.",
          outcomes: [
            "Aristotle’s function argument and his account of happiness",
            "Why wealth, pleasure and honor cannot be the highest good",
            "Aquinas’s distinction between imperfect and perfect happiness",
          ],
          terms: [
            { term: "Eudaimonia", meaning: "Aristotle’s word for happiness: living and acting well, not a passing feeling." },
            { term: "Function argument", meaning: "Aristotle’s reasoning that the human good lies in doing well what is distinctively human: acting in accordance with reason." },
          ],
          resources: [
            { id: "video-ti-virtue-happiness", role: "start" },
            { id: "st-sep-aristotle-ethics", role: "core", section: "Sections 1–2" },
            { id: "st-hop-aristotle-ethics", role: "core", alt: true },
            { id: "st-aristotle-ethics-1", role: "primary", section: "Chapters 1–2 and 7–8" },
            { id: "st-summa-i-ii-q1", role: "primary", section: "Articles 4–7: whether there is one last end" },
            { id: "st-summa-i-ii-q2", role: "primary", section: "Article 8" },
            { id: "st-summa-i-ii-q3", role: "primary", section: "Article 8" },
            { id: "st-iep-aristotle-ethics", role: "further" },
          ],
          related: ["why-did-god-create-us"],
        },
        {
          slug: "the-virtues",
          title: "The Virtues",
          level: "intermediate",
          intro:
            "A virtue is a stable disposition to act well, formed by practice: courage, temperance, justice and, guiding them all, prudence. Aristotle’s doctrine of the mean, Aquinas’s synthesis, and the modern revival led by G. E. M. Anscombe and Alasdair MacIntyre make virtue ethics a major school today.",
          why: "Catholic moral teaching is centered on the virtues; the Catechism treats the moral life through them.",
          outcomes: [
            "Virtue as a habit, and the doctrine of the mean",
            "The cardinal virtues and the primacy of prudence",
            "Why virtue ethics revived in the twentieth century",
          ],
          terms: [
            { term: "Habit (habitus)", meaning: "A stable disposition, acquired by practice, to act in a certain way." },
            { term: "The mean", meaning: "For Aristotle, virtue lies between excess and deficiency, as courage lies between rashness and cowardice." },
            { term: "Cardinal virtues", meaning: "Prudence, justice, fortitude and temperance, on which the other moral virtues ‘hinge’." },
          ],
          resources: [
            { id: "st-ti-habit-virtue", role: "start" },
            { id: "st-ti-prudence", role: "start", alt: true },
            { id: "st-sep-ethics-virtue", role: "core", section: "Sections 1–2" },
            { id: "st-iep-virtue", role: "core", alt: true },
            { id: "st-aristotle-ethics-2", role: "primary", section: "Chapters 1–6" },
            { id: "st-summa-i-ii-q55", role: "primary", section: "Articles 1–4" },
            { id: "aquinas-summa-i-ii-q61", role: "primary", section: "Articles 1–2: the cardinal virtues" },
            { id: "st-summa-ii-ii-q47", role: "further", section: "Articles 1–2" },
            { id: "st-summa-i-ii-q58", role: "further", section: "Articles 2–5: moral and intellectual virtue, and prudence" },
            { id: "st-sep-anscombe", role: "further", section: "Section 2" },
            { id: "bk-pieper-cardinal-virtues", role: "book" },
            { id: "bk-macintyre-after-virtue", role: "book" },
          ],
          related: ["virtues"],
        },
        {
          slug: "kant-and-utilitarianism",
          title: "Rival Theories: Kant and Utilitarianism",
          level: "advanced",
          intro:
            "Kant grounded morality in duty and the categorical imperative: act only on principles you could will as universal law, and treat persons always as ends. Utilitarians such as Mill judge actions by their consequences for overall happiness. Both remain influential, and both have Catholic critics and admirers.",
          why: "Most contemporary moral debate is conducted in Kantian or consequentialist terms. Understanding them fairly is necessary for real dialogue.",
          outcomes: [
            "The categorical imperative and its formulas",
            "Classic utilitarianism and later consequentialism",
            "Why the Church rejects judging acts by consequences alone",
          ],
          terms: [
            { term: "Categorical imperative", meaning: "Kant’s supreme moral principle, binding regardless of what we want." },
            { term: "Consequentialism", meaning: "The view that the rightness of an act depends only on its consequences." },
            { term: "Intrinsically evil act", meaning: "An act that is wrong by its very object, whatever the intention or consequences." },
          ],
          teaching:
            "Church teaching: some acts are intrinsically evil whatever the intention or consequences, so moral theories that judge acts only by their foreseeable consequences are rejected (Veritatis Splendor 71–83). Kant’s emphasis on the dignity of persons is widely admired by Catholic thinkers.",
          resources: [
            { id: "veritatis-splendor", role: "start", section: "Paragraphs 71–83" },
            { id: "st-sep-kant-moral", role: "core", section: "Sections 1–6" },
            { id: "st-sep-consequentialism", role: "core", section: "Sections 1–2" },
            { id: "st-kant-groundwork", role: "primary", section: "Chapters 1–2" },
            { id: "st-mill-utilitarianism", role: "primary", section: "Chapter 2" },
          ],
          related: ["how-catholics-decide-right-and-wrong"],
        },
      ],
    },
    {
      id: "natural-law",
      title: "Natural Law",
      level: "intermediate",
      description: "Law in general, the natural law, and the debate between classical and new natural law theories.",
      lessons: [
        {
          slug: "law-and-eternal-law",
          title: "What Is Law? Eternal, Natural and Human Law",
          level: "intermediate",
          intro:
            "Aquinas defines law as an ordinance of reason for the common good, made by whoever has care of the community, and promulgated. All law participates in God’s eternal law; natural law is the rational creature’s share in it; human law applies it to particular circumstances.",
          why: "This framework underlies Catholic teaching on conscience, civil law, and the limits of political authority.",
          outcomes: [
            "Aquinas’s four-part definition of law",
            "The kinds of law and how they relate",
            "Why an unjust law is, for Aquinas, not truly law",
          ],
          terms: [
            { term: "Eternal law", meaning: "God’s wise plan directing all things to their ends." },
            { term: "Promulgation", meaning: "Making a law known to those it binds." },
          ],
          resources: [
            { id: "st-ti-law-general", role: "start" },
            { id: "st-sep-aquinas-moral-political", role: "core", section: "Sections 1–2" },
            { id: "st-summa-i-ii-q90", role: "primary", section: "Articles 1–4" },
            { id: "st-summa-i-ii-q91", role: "primary", section: "Articles 1–4" },
            { id: "st-iep-natural-law", role: "further", section: "Classical Natural Law Theory" },
          ],
        },
        {
          slug: "what-is-natural-law",
          title: "What Is Natural Law?",
          level: "intermediate",
          intro:
            "Natural law is the moral order that human reason can recognize in human nature. Its first principle is that good is to be done and evil avoided; its precepts follow our natural inclinations to life, to family, to knowing the truth about God, and to living in society.",
          why: "The Church grounds much of her moral and social teaching in natural law, and presents it as common ground with people of every faith or none.",
          outcomes: [
            "The first principle of practical reason and the precepts of natural law",
            "Why natural law is said to be universal and unchangeable",
            "How the Church presents natural law to the modern world",
          ],
          terms: [
            { term: "Practical reason", meaning: "Reason concerned with what to do, as distinct from what is the case." },
            { term: "Synderesis", meaning: "The natural grasp of the first principles of practical reason." },
          ],
          teaching:
            "Church teaching: there is a natural moral law, written in the heart and knowable by reason (Catechism 1954–1960; Veritatis Splendor 40–53). The International Theological Commission’s 2009 document is a study, not magisterial teaching.",
          resources: [
            { id: "video-ti-natural-law", role: "start" },
            { id: "st-sep-natural-law-ethics", role: "core", section: "Section 1" },
            { id: "st-iep-natural-law", role: "further", section: "“Classical Natural Law Theory”", why: "How natural law theory treats the relation of law and morality (legal philosophy)." },
            { id: "st-summa-i-ii-q94", role: "primary", section: "Articles 2 and 4–6" },
            { id: "veritatis-splendor", role: "primary", section: "Paragraphs 35–53" },
            { id: "st-itc-universal-ethic", role: "further", section: "Chapters 2–3" },
            { id: "bk-budziszewski-cant-not-know", role: "book" },
          ],
          related: ["how-catholics-decide-right-and-wrong", "conscience", "ten-commandments"],
        },
        {
          slug: "natural-law-debates",
          title: "Debates in Natural Law Theory",
          level: "advanced",
          intro:
            "Catholic philosophers disagree about how natural law works. The “new natural law” theory of Germain Grisez and John Finnis holds that the basic human goods, such as life, knowledge and friendship, are grasped as self-evident by practical reason, not first derived from a theoretical account of human nature. Classical or neo-Aristotelian theorists answer that what is good for us is grounded in our nature and its ends, and must be explained by it.",
          why: "This is a live academic debate with consequences for bioethics, law and politics. It is also a model of disagreement within the Church on a question the Church leaves open.",
          outcomes: [
            "The basic goods and practical principles in Grisez and Finnis",
            "The classical objection that new natural law cuts ethics off from nature",
            "Natural law in legal philosophy",
          ],
          terms: [
            { term: "Basic goods", meaning: "In new natural law theory, self-evident goods such as life, knowledge and friendship, which give reasons for action." },
            { term: "Is–ought problem", meaning: "Hume’s challenge: how can moral conclusions follow from factual premises?" },
          ],
          teaching:
            "The existence and knowability of natural law are Church teaching. Which theory best explains it is a disputed philosophical question among faithful Catholics.",
          resources: [
            { id: "st-sep-natural-law-ethics", role: "start", section: "Section 2: theoretical options for natural law theorists (including the Grisez and Finnis lists of basic goods)", reviewed: "sections" },
            { id: "st-sep-aquinas-moral-political", role: "core", section: "Section 2: practical reason’s first principles", why: "Finnis’s own reading of Aquinas, the core of the new natural law position.", reviewed: "sections" },
            { id: "st-summa-i-ii-q94", role: "primary", section: "Article 2: the first principle and the order of the natural inclinations", why: "The text both sides interpret." },
            { id: "st-iep-natural-law", role: "further", section: "“Classical Natural Law Theory” and “The Substantive Neo-Naturalism of John Finnis”", why: "Natural law in legal philosophy (the relation of law and morality).", reviewed: "sections" },
            { id: "st-sep-natural-law-theories", role: "further", section: "Section 1", why: "Finnis on natural law in legal and political philosophy." },
            { id: "bk-finnis-natural-law", role: "book" },
          ],
        },
      ],
    },
    {
      id: "common-good",
      title: "The Common Good and Political Life",
      level: "advanced",
      description: "The political community and its purpose, justice, and rights.",
      lessons: [
        {
          slug: "the-common-good",
          title: "The Common Good",
          level: "advanced",
          intro:
            "For Aristotle, human beings are political animals who flourish only in community. Aquinas defines law by its relation to the common good. Catholic social teaching defines the common good as the conditions that allow people and groups to reach their fulfilment more fully and easily.",
          why: "The common good is the organizing idea of Catholic social teaching, studied in Subject 13.",
          outcomes: [
            "Aristotle’s account of the political community",
            "Aquinas on law and the common good",
            "The Church’s definition and how it differs from the sum of private goods",
          ],
          terms: [
            { term: "Common good", meaning: "The conditions of social life that allow groups and individuals to reach their fulfilment more fully and more easily (Gaudium et Spes 26; Catechism 1906)." },
            { term: "Political animal", meaning: "Aristotle’s description of human beings as naturally living in communities." },
          ],
          resources: [
            { id: "compendium-social-doctrine", role: "start", section: "Paragraphs 164–170" },
            { id: "st-sep-common-good", role: "core", section: "Sections 1–4" },
            { id: "st-sep-aristotle-politics", role: "core", alt: true, section: "Sections 1–2" },
            { id: "st-aristotle-politics-1", role: "primary", section: "Parts 1–2" },
            { id: "st-summa-i-ii-q90", role: "primary", section: "Article 2" },
            { id: "st-ti-common-good-lecture", role: "further" },
            { id: "st-hop-aristotle-politics", role: "further" },
            { id: "bk-maritain-man-state", role: "book" },
          ],
          related: ["what-is-catholic-social-teaching"],
        },
        {
          slug: "justice-and-rights",
          title: "Justice and Rights",
          level: "advanced",
          intro:
            "Classically, justice is the constant will to give each their due. Aquinas distinguishes commutative justice (between individuals) from distributive justice (from the community to its members). Modern thought speaks above all of rights; Catholic teaching affirms human rights while grounding them in human dignity and duties.",
          why: "Justice and rights are the vocabulary of public life. Catholic social teaching uses both.",
          outcomes: [
            "Aquinas’s definition of justice and its kinds",
            "What rights are, and the main theories of rights",
            "How the Church grounds human rights",
          ],
          terms: [
            { term: "Commutative justice", meaning: "Justice in exchanges between individuals." },
            { term: "Distributive justice", meaning: "Justice in how a community shares its goods and burdens among its members." },
          ],
          resources: [
            { id: "st-ti-justice", role: "start" },
            { id: "st-sep-justice", role: "core", section: "Sections 1–2" },
            { id: "st-sep-rights", role: "core", section: "Sections 1–2" },
            { id: "st-summa-ii-ii-q58", role: "primary", section: "Articles 1, 11 and 12" },
            { id: "compendium-social-doctrine", role: "primary", section: "Paragraphs 152–159" },
            { id: "bk-finnis-natural-law", role: "book", section: "The chapters on justice and rights" },
          ],
        },
      ],
    },
  ],
};
