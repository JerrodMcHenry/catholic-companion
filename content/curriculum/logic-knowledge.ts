import type { StudiesSubject } from "../studies";

// Subject 1: Logic, Knowledge and the History of Philosophy (batch E2).
export const logicKnowledge: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The tools of clear thinking, the question of how we know anything at all, and the story of philosophy from Socrates to the present. Catholic programs of study begin here because theology borrows its methods and many of its concepts from this tradition.",
  prerequisites: "Subject 0 is helpful, especially “What Is Philosophy?” and “How to Read the Summa Theologiae”.",
  modules: [
    {
      id: "logic",
      title: "Logic",
      level: "foundational",
      description: "How arguments work, the classical syllogism, common fallacies, and modern symbolic logic.",
      lessons: [
        {
          slug: "arguments-and-validity",
          title: "Arguments, Validity and Soundness",
          level: "foundational",
          intro:
            "An argument offers reasons (premises) for a conclusion. It is valid when the conclusion must be true if the premises are, and sound when it is valid and its premises are in fact true. Traditional logic begins earlier still, with the “three acts of the mind”: understanding, judging and reasoning.",
          why: "Every lesson that follows asks you to follow and assess arguments, including arguments about God and the soul. Logic is the toolkit for doing that honestly.",
          outcomes: [
            "The difference between validity, truth and soundness",
            "Deduction and induction, and why each matters",
            "The three acts of the mind in Aristotelian logic",
          ],
          terms: [
            { term: "Valid", meaning: "An argument whose form guarantees that true premises yield a true conclusion." },
            { term: "Sound", meaning: "Valid, and with all premises true." },
            { term: "Induction", meaning: "Reasoning from particular cases to a general conclusion that is probable, not guaranteed." },
          ],
          resources: [
            { id: "st-ti-three-acts", role: "start" },
            { id: "st-iep-argument", role: "core", why: "A short, clear account of what arguments are and the kinds of support premises give." },
            { id: "st-forallx", role: "core", section: "Part I, chapters 1–3: key notions of logic", why: "A free university textbook; read these chapters for precise definitions with exercises." },
            { id: "st-aristotle-prior-analytics", role: "primary", section: "Parts 1–2" },
            { id: "st-hop-aristotle-logic", role: "further" },
            { id: "st-icc-traditional-logic", role: "further", section: "Lessons 8–10", why: "A free Catholic video course in Aristotelian logic (free account required)." },
            { id: "bk-kreeft-socratic-logic", role: "book" },
          ],
          related: ["what-is-truth"],
        },
        {
          slug: "the-syllogism",
          title: "Terms, Propositions and the Syllogism",
          level: "intermediate",
          intro:
            "Aristotle built logic from terms (“human”, “mortal”) joined into propositions (“every human is mortal”) and propositions joined into syllogisms. Medieval and early modern schools refined this into a precise system with the square of opposition and the valid figures and moods.",
          why: "Scholastic theology, including the Summa, is written in this logic. Without it, much of Aquinas’s reasoning is hard to follow or to assess.",
          outcomes: [
            "The four kinds of categorical proposition (A, E, I, O) and the square of opposition",
            "How a categorical syllogism works, and what makes one valid",
            "How Aristotle’s logic relates to modern logic",
          ],
          terms: [
            { term: "Syllogism", meaning: "An argument with two premises sharing a ‘middle term’, yielding a conclusion: every human is mortal; Socrates is human; so Socrates is mortal." },
            { term: "Square of opposition", meaning: "The logical relations among ‘all’, ‘no’, ‘some’ and ‘some… not’ propositions on the same terms." },
          ],
          resources: [
            { id: "st-iep-aristotle-logic", role: "start", section: "From “The Organon” through “The Syllogism”" },
            { id: "st-sep-aristotle-logic", role: "core", section: "Sections 3–5: syllogisms, premises, and the syllogistic" },
            { id: "st-aristotle-categories", role: "primary", section: "Parts 1–5" },
            { id: "st-aristotle-prior-analytics", role: "primary", section: "Parts 4–7: the three figures" },
            { id: "st-sep-logic-ancient", role: "further", section: "Section 2: Aristotle" },
            { id: "st-sep-medieval-terms", role: "further", why: "Advanced: how medieval logicians analyzed meaning and reference." },
            { id: "bk-kreeft-socratic-logic", role: "book" },
          ],
        },
        {
          slug: "fallacies",
          title: "Fallacies and Good Reasoning",
          level: "foundational",
          intro:
            "A fallacy is an argument that seems good but is not. Aristotle catalogued them in On Sophistical Refutations; logicians have argued about them ever since. Learning them sharpens your own reasoning and helps you answer bad arguments charitably.",
          why: "Debates about faith are full of fallacies on every side. Recognizing them is part of the intellectual honesty this curriculum aims at.",
          outcomes: [
            "The most common fallacies, with examples",
            "Aristotle’s original division of fallacies",
            "Why some “fallacies” are only fallacious in certain contexts",
          ],
          resources: [
            { id: "st-iep-fallacies", role: "start", section: "Introduction and “What is a Fallacy?”, then the list as reference" },
            { id: "st-sep-fallacies", role: "core", section: "Sections 1–2: the core fallacies and the history of fallacy theory" },
            { id: "st-aristotle-sophistical-refutations", role: "primary", section: "Parts 4–5: fallacies that depend on language, and those that do not", reviewed: "sections" },
            { id: "video-ti-non-contradiction", role: "further", why: "The first principle behind all reasoning." },
          ],
        },
        {
          slug: "modern-logic",
          title: "Modern Symbolic Logic",
          level: "advanced",
          intro:
            "Since Frege in the nineteenth century, logic has been done with symbols: propositional logic, then first-order logic with quantifiers (“for all”, “there exists”). It is the logic of contemporary analytic philosophy and of computer science.",
          why: "Contemporary philosophy of religion, including many arguments for and against God, is written in this notation. Some Catholic philosophers also debate how it relates to Aristotelian logic.",
          outcomes: [
            "Truth-functional propositional logic and truth tables",
            "First-order logic with quantifiers and identity",
            "Where modern and Aristotelian logic agree and differ",
          ],
          teaching: "Which logic best captures human reasoning is a philosophical question, not a matter of Church teaching.",
          resources: [
            { id: "st-forallx", role: "start", section: "Parts II–IV: truth-functional logic, truth tables and natural deduction" },
            { id: "st-mit-logic-1", role: "core", why: "A complete free MIT course to work through with forall x or alongside it." },
            { id: "st-sep-logic-classical", role: "core", section: "Sections 1–4" },
            { id: "st-sep-aristotle-logic", role: "further", section: "Section 3.2: Aristotelian deductions and modern valid arguments" },
          ],
        },
      ],
    },
    {
      id: "knowledge",
      title: "Knowledge and Certainty",
      level: "intermediate",
      description: "What knowledge is, the challenge of skepticism, the realist account of how the mind knows, and the reasonableness of faith.",
      lessons: [
        {
          slug: "what-is-knowledge",
          title: "What Is Knowledge?",
          level: "intermediate",
          intro:
            "Plato’s Theaetetus asks what knowledge is and rejects three answers, including “true belief with an account”. Modern philosophy long held that knowledge is justified true belief, until Edmund Gettier’s 1963 counterexamples. The debate is still open.",
          why: "Faith claims to be a kind of knowledge, and theology claims to be a science. Both presuppose an account of what knowing is.",
          outcomes: [
            "The difference between knowledge, opinion and belief",
            "The justified-true-belief analysis and the Gettier problem",
            "Plato’s arguments in the Theaetetus",
          ],
          resources: [
            { id: "st-ti-opinion-knowledge", role: "start" },
            { id: "st-sep-knowledge-analysis", role: "core", section: "Sections 1–3" },
            { id: "st-iep-epistemology", role: "core", alt: true, section: "“The Nature of Propositional Knowledge” and “The Gettier Problem”" },
            { id: "st-plato-theaetetus", role: "primary", section: "The third definition (Stephanus pages 201c–210d)" },
            { id: "st-sep-plato-theaetetus", role: "further", section: "Sections 1–3 and the section on the third definition" },
            { id: "st-hop-plato-theaetetus", role: "further" },
            { id: "st-sep-epistemology", role: "further", section: "Section 2: what is knowledge?" },
          ],
          related: ["what-is-truth"],
        },
        {
          slug: "skepticism-and-certainty",
          title: "Skepticism and Certainty",
          level: "intermediate",
          intro:
            "Can we be certain of anything? Ancient skeptics doubted it; Augustine replied that even in doubting “I exist”. Descartes made doubt his method and tried to rebuild knowledge on the certainty of his own thinking, setting the agenda for modern philosophy.",
          why: "Modern doubts about religious knowledge grow from this debate. Understanding it helps you see what can, and cannot, be demanded of faith.",
          outcomes: [
            "Cartesian, Humean and Pyrrhonian forms of skepticism",
            "Augustine’s and Descartes’ answers, and how they differ",
            "Why most Catholic philosophers start from realism rather than doubt",
          ],
          terms: [
            { term: "Skepticism", meaning: "The view that we know little or nothing, or that we should suspend judgment." },
            { term: "Cogito", meaning: "Descartes’ “I think, therefore I am”: the one certainty that survives doubt." },
          ],
          resources: [
            { id: "video-ti-non-contradiction", role: "start" },
            { id: "st-sep-skepticism", role: "core", section: "Sections 1–4" },
            { id: "st-descartes-meditations", role: "primary", section: "First and Second Meditations" },
            { id: "st-augustine-city-of-god-11", role: "primary", section: "Chapter 26" },
            { id: "st-sep-augustine", role: "further", section: "Section 5.1: skepticism and certainty" },
            { id: "st-sep-rationalism-empiricism", role: "further" },
          ],
        },
        {
          slug: "how-the-mind-knows",
          title: "How the Mind Knows: Thomistic Realism",
          level: "intermediate",
          intro:
            "Aquinas, following Aristotle, holds that knowledge begins in the senses: the intellect “abstracts” the nature of a thing from what we perceive. The mind is not trapped among its own ideas; in knowing, it becomes one with what it knows.",
          why: "This account underlies the Thomist arguments for God and the soul that follow, and it is the main Catholic alternative to modern skepticism.",
          outcomes: [
            "Abstraction, and the roles of sense, imagination and intellect",
            "Why Aquinas says knowledge begins in the senses but is not limited to them",
            "How realism answers the modern problem of the external world",
          ],
          teaching:
            "The Church affirms that the mind can know reality and truth (Fides et Ratio 82–83). Aquinas’s theory of abstraction is commended, but its details are philosophical positions debated among Catholics.",
          resources: [
            { id: "st-ti-epistemology", role: "start" },
            { id: "st-sep-aquinas", role: "core", section: "Section 6: cognitive theory" },
            { id: "st-hop-aquinas-soul-knowledge", role: "core", alt: true },
            { id: "st-summa-i-q84", role: "primary", section: "Articles 6–7" },
            { id: "st-summa-i-q85", role: "primary", section: "Articles 1–2" },
            { id: "st-hop-universals", role: "further", why: "The medieval debate about universals that lies behind this account." },
            { id: "fides-et-ratio", role: "further", section: "Paragraphs 82–83" },
            { id: "bk-stump-aquinas", role: "book", section: "The chapters on cognition" },
          ],
          related: ["what-is-truth"],
        },
        {
          slug: "faith-and-reasonable-belief",
          title: "Faith, Evidence and Reasonable Belief",
          level: "advanced",
          intro:
            "Must every belief be backed by evidence? Evidentialists say yes; Reformed epistemologists such as Alvin Plantinga argue that belief in God can be rational without arguments. St. John Henry Newman argued that we rightly reach certainty through converging probabilities judged by the “illative sense”.",
          why: "This is where the theory of knowledge meets the act of faith. It is also one of the liveliest areas of contemporary philosophy of religion.",
          outcomes: [
            "Evidentialism and the main objections to it",
            "Reformed epistemology, and how it differs from the Catholic tradition",
            "Newman’s account of certitude and the illative sense",
          ],
          teaching:
            "The Church teaches that faith is reasonable and not a blind impulse (Dei Filius, chapter 3; Catechism 156). Reformed epistemology is a Protestant school; Catholic philosophers engage it, and some draw on it, but it is not Church teaching.",
          resources: [
            { id: "st-iep-religious-epistemology", role: "start" },
            { id: "st-sep-religion-epistemology", role: "core", section: "Sections 2–6" },
            { id: "st-newman-grammar", role: "primary", section: "The whole chapter (three sections)" },
            { id: "st-sep-faith", role: "further" },
          ],
          related: ["what-is-faith"],
        },
      ],
    },
    {
      id: "ancient-philosophy",
      title: "Ancient Philosophy",
      level: "foundational",
      description: "Socrates, Plato, Aristotle and Plotinus: the thinkers the Fathers and the medieval theologians drew on most.",
      lessons: [
        {
          slug: "socrates",
          title: "Socrates and the Examined Life",
          level: "foundational",
          intro:
            "Socrates wrote nothing; we know him mainly through Plato. By questioning, he exposed false claims to knowledge and insisted that care for the soul matters more than wealth or reputation. He was executed in 399 BC for impiety and corrupting the young.",
          why: "Socrates set the pattern for philosophy as a way of life, and the Fathers often saw him as a witness to truth before Christ.",
          outcomes: [
            "The Socratic method of questioning",
            "The “Socratic problem”: what we can know of the historical Socrates",
            "The Euthyphro’s question about piety and the divine",
          ],
          resources: [
            { id: "st-hop-plato-socrates", role: "start" },
            { id: "st-sep-socrates", role: "core", section: "Sections 1–2" },
            { id: "st-plato-apology", role: "primary", section: "The whole dialogue" },
            { id: "st-plato-euthyphro", role: "primary", section: "The whole dialogue (short)" },
            { id: "st-icc-philosophy-101", role: "further", section: "Lessons 2–6" },
            { id: "bk-copleston-history", role: "book", section: "Volume 1, the chapters on Socrates" },
          ],
        },
        {
          slug: "plato",
          title: "Plato: The Forms, the Soul and the Good",
          level: "intermediate",
          intro:
            "Plato argued that beyond changing things are unchanging Forms, such as Justice itself, known by the mind rather than the senses, with the Form of the Good above all. The soul, akin to the Forms, is immortal. Augustine judged the Platonists the philosophers closest to Christianity.",
          why: "Platonism shaped the Church Fathers and, through Augustine, the whole Western tradition. Aquinas’s own synthesis is partly a reply to it.",
          outcomes: [
            "The theory of Forms and the allegory of the cave",
            "Plato’s arguments for the immortality of the soul",
            "Why Augustine valued the Platonists, and where he parted from them",
          ],
          terms: [
            { term: "Form (Idea)", meaning: "For Plato, the perfect, unchanging reality, such as Justice itself, that particular just things imperfectly share in." },
            { term: "Participation", meaning: "The relation by which things have a quality by sharing in its Form." },
          ],
          resources: [
            { id: "st-hop-plato-cave", role: "start" },
            { id: "st-sep-plato", role: "core", section: "Sections 1–2" },
            { id: "st-plato-republic-6-7", role: "primary", section: "The sun, the divided line and the cave (Book VI, 507b–Book VII, 521b)" },
            { id: "st-plato-phaedo", role: "primary", section: "The arguments for immortality (from 70c)" },
            { id: "st-augustine-city-of-god-8", role: "primary", section: "Chapters 4–12" },
            { id: "st-sep-plato-metaphysics", role: "further" },
          ],
        },
        {
          slug: "aristotle",
          title: "Aristotle: Substance, Nature and Wisdom",
          level: "intermediate",
          intro:
            "Aristotle, Plato’s student, brought the Forms down to earth: the form of a thing is in the thing. He gave the West its logic, its first systematic natural science, its ethics of virtue and its metaphysics of substance, act and potency. Medieval theologians simply called him “the Philosopher”.",
          why: "Aquinas’s philosophy is largely a Christian development of Aristotle. The lessons in Subjects 2 and 3 return to him again and again.",
          outcomes: [
            "How Aristotle’s view of form differs from Plato’s",
            "The outline of his works and their divisions",
            "Why medieval Christian thinkers adopted him, and what they changed",
          ],
          resources: [
            { id: "st-hop-aristotle-substance", role: "start" },
            { id: "st-sep-aristotle", role: "core", section: "Sections 1–7" },
            { id: "st-aristotle-metaphysics-1", role: "primary", section: "Parts 1–3" },
            { id: "st-aristotle-physics-2", role: "primary", section: "Parts 1–3" },
            { id: "st-sep-aristotle-metaphysics", role: "further", section: "Sections 1–3" },
            { id: "bk-copleston-history", role: "book", section: "Volume 1, the chapters on Aristotle" },
          ],
        },
        {
          slug: "plotinus-and-neoplatonism",
          title: "Plotinus and Neoplatonism",
          level: "advanced",
          intro:
            "In the third century, Plotinus taught that all things flow from a perfectly simple One, through Intellect and Soul, and that the soul can return to the One. Christian thinkers from Augustine to Pseudo-Dionysius borrowed his language, while rejecting necessary emanation in favor of free creation.",
          why: "Neoplatonism is the bridge from Greek philosophy to the Fathers, and much of Augustine is unintelligible without it.",
          outcomes: [
            "The One, Intellect and Soul",
            "What Augustine found in “the books of the Platonists”",
            "How creation from nothing differs from emanation",
          ],
          terms: [
            { term: "Emanation", meaning: "Plotinus’ picture of reality flowing necessarily from the One, as light from the sun." },
            { term: "Creation from nothing (ex nihilo)", meaning: "The Christian teaching that God freely gives the whole being of the world, from no pre-existing material." },
          ],
          teaching: "Creation is a free act of God, out of nothing (Catechism 296–298); Christian thinkers used Neoplatonic ideas but rejected the necessary emanation of the world.",
          resources: [
            { id: "st-hop-plotinus-one", role: "start" },
            { id: "st-iep-plotinus", role: "core", section: "Metaphysics and Cosmology" },
            { id: "st-sep-plotinus", role: "core", alt: true },
            { id: "st-augustine-confessions-7", role: "primary", section: "Chapters 9–10 and 20–21" },
          ],
        },
      ],
    },
    {
      id: "medieval-modern",
      title: "Medieval and Modern Philosophy",
      level: "intermediate",
      description: "From Augustine and Boethius through the scholastics to Descartes, Hume and Kant.",
      lessons: [
        {
          slug: "augustine-and-boethius",
          title: "Augustine and Boethius",
          level: "intermediate",
          intro:
            "St. Augustine (354–430) united Platonist philosophy with Christian faith in works on knowledge, evil, time and freedom. Boethius (c. 477–524), writing in prison before his execution, left the Middle Ages its logic and the Consolation of Philosophy, with its famous definitions of eternity and of a person.",
          why: "These two writers transmitted ancient philosophy to the Latin Middle Ages and framed many questions Aquinas later answered.",
          outcomes: [
            "Augustine’s Platonism, and his views on certainty, evil and time",
            "The argument of the Consolation of Philosophy",
            "Boethius on providence, free will and eternity",
          ],
          resources: [
            { id: "st-hop-augustine-confessions", role: "start" },
            { id: "st-sep-augustine", role: "core", section: "Sections 3–5" },
            { id: "st-sep-boethius", role: "core", section: "Sections 5–6" },
            { id: "st-boethius-consolation", role: "primary", section: "Book V: providence, foreknowledge and free will (“Read online”)" },
            { id: "st-hop-boethius", role: "further" },
            { id: "st-iep-augustine", role: "further" },
          ],
        },
        {
          slug: "scholasticism",
          title: "Scholasticism and the Universities",
          level: "intermediate",
          intro:
            "From the eleventh century, the cathedral schools and then the universities developed a method of disciplined disputation. Jewish and Muslim philosophers such as Maimonides and Avicenna passed on and transformed Aristotle; Aquinas, Bonaventure, Scotus and Ockham answered them in very different ways.",
          why: "Scholasticism produced the vocabulary of Catholic theology. Knowing its range also shows that “medieval philosophy” was never one view.",
          outcomes: [
            "The rise of the universities and the scholastic method",
            "The influence of Avicenna, Averroes and Maimonides",
            "The main differences among Aquinas, Scotus and Ockham",
          ],
          terms: [
            { term: "Disputation", meaning: "The schools’ method: a question, arguments on both sides, a resolution, and replies." },
            { term: "Nominalism", meaning: "The view, associated with Ockham, that only individual things are real and universals are only names or concepts." },
          ],
          resources: [
            { id: "st-hop-universities", role: "start" },
            { id: "st-sep-medieval-philosophy", role: "core", section: "Section 1: the ingredients of medieval philosophy" },
            { id: "st-ce-scholasticism", role: "core", alt: true, why: "A Catholic account from 1913; dated in places." },
            { id: "st-summa-i-q1", role: "primary", section: "Article 8: whether sacred doctrine is a matter of argument" },
            { id: "st-sep-ibn-sina", role: "further" },
            { id: "st-sep-maimonides", role: "further", section: "Section 4: God and the via negativa" },
            { id: "st-sep-duns-scotus", role: "further", section: "Section 2.3: univocity" },
            { id: "st-hop-ockham-nominalism", role: "further" },
            { id: "st-sep-ockham", role: "further", section: "Section 4: metaphysics, including Ockham’s razor" },
            { id: "bk-gilson-spirit", role: "book" },
          ],
        },
        {
          slug: "modern-philosophy",
          title: "Modern Philosophy: Descartes to Kant",
          level: "intermediate",
          intro:
            "Descartes (a Catholic) sought certainty in the thinking self; the empiricists Locke and Hume grounded knowledge in experience, and Hume doubted that we perceive causation at all. Kant answered that the mind shapes experience, and concluded that God, freedom and the soul cannot be known theoretically.",
          why: "Modern objections to natural theology come largely from Hume and Kant. Knowing their arguments at first hand is necessary to answer them fairly.",
          outcomes: [
            "Rationalism and empiricism, and their shared starting point in ideas",
            "Hume’s skepticism about causation and its consequences",
            "Kant’s “Copernican revolution” and its limits on metaphysics",
          ],
          terms: [
            { term: "Empiricism", meaning: "The view that all knowledge comes from experience." },
            { term: "Transcendental idealism", meaning: "Kant’s view that we know things only as they appear to us, shaped by the mind’s own forms, not as they are in themselves." },
          ],
          teaching:
            "The Church rejects the claim that reason cannot know God (Dei Filius, chapter 2) and warns against philosophies that cut reason off from truth (Fides et Ratio 81–91). Many modern insights have nonetheless been taken up by Catholic thinkers.",
          resources: [
            { id: "st-sep-rationalism-empiricism", role: "start", section: "Section 1" },
            { id: "st-sep-hume", role: "core", section: "Section 2" },
            { id: "st-sep-kant", role: "core", section: "Sections 2–3" },
            { id: "st-descartes-meditations", role: "primary", section: "Third Meditation" },
            { id: "st-hume-enquiry", role: "primary", section: "Sections 2–4" },
            { id: "st-kant-prolegomena", role: "further", section: "Introduction and Preamble" },
            { id: "st-sep-descartes", role: "further" },
            { id: "bk-kenny-new-history", role: "book", section: "The chapters on Descartes to Kant" },
          ],
        },
      ],
    },
    {
      id: "contemporary",
      title: "Contemporary Philosophy",
      level: "advanced",
      description: "Phenomenology and the person, and the revival of Thomism in the modern Church.",
      lessons: [
        {
          slug: "phenomenology-and-the-person",
          title: "Phenomenology and the Person",
          level: "advanced",
          intro:
            "Phenomenology, founded by Edmund Husserl, studies experience as it is lived from the inside. St. Edith Stein (St. Teresa Benedicta of the Cross) wrote on empathy and the person before bringing phenomenology into dialogue with Aquinas. Karol Wojtyła, later St. John Paul II, drew on the same tradition.",
          why: "The language of “person”, “dignity” and “experience” in recent Church teaching owes much to this movement.",
          outcomes: [
            "What phenomenology is and how it differs from other approaches",
            "Edith Stein’s contributions on empathy and the person",
            "Why Fides et Ratio names Stein among exemplary Christian philosophers",
          ],
          terms: [
            { term: "Intentionality", meaning: "The ‘aboutness’ of consciousness: every act of thinking or perceiving is of something." },
            { term: "Empathy (Einfühlung)", meaning: "For Stein, the act by which we experience another person’s experience as theirs." },
          ],
          resources: [
            { id: "st-sep-stein", role: "start", section: "Sections 1–3" },
            { id: "st-sep-phenomenology", role: "core", section: "Sections 1–4" },
            { id: "fides-et-ratio", role: "primary", section: "Paragraphs 59 and 74" },
            { id: "st-sep-anscombe", role: "further", why: "A Catholic thinker in the analytic tradition, for contrast." },
          ],
        },
        {
          slug: "thomism-today",
          title: "Thomism and the Church Today",
          level: "advanced",
          intro:
            "In 1879 Leo XIII’s Aeterni Patris launched a revival of St. Thomas’s philosophy. The twentieth century produced several Thomisms: the existential Thomism of Gilson and Maritain, the transcendental Thomism of Rahner and Lonergan, and later analytical Thomism. Fides et Ratio commends St. Thomas while affirming legitimate philosophical diversity.",
          why: "This curriculum leans on Aquinas, as Catholic programs do. This lesson explains why, and what that does and does not mean.",
          outcomes: [
            "What Aeterni Patris asked for, and why",
            "The main schools of twentieth-century Thomism",
            "Why preferring St. Thomas is not the same as making one philosophy dogma",
          ],
          terms: [
            { term: "Neo-scholasticism", meaning: "The nineteenth- and twentieth-century revival of scholastic, especially Thomist, philosophy." },
            { term: "Transcendental Thomism", meaning: "A reading of Aquinas, in Rahner and Lonergan, that begins from the conditions of human knowing, in dialogue with Kant." },
          ],
          teaching:
            "The Church commends St. Thomas as a master (Aeterni Patris; Fides et Ratio 43–44, 57–58) yet canonizes no single philosophy (Fides et Ratio 49). Catholic philosophers who are not Thomists are fully within the Church.",
          resources: [
            { id: "st-ce-thomism", role: "start", why: "How Thomism was understood at the height of the revival (1913)." },
            { id: "st-aeterni-patris", role: "core", section: "Paragraphs 17–33" },
            { id: "fides-et-ratio", role: "core", section: "Paragraphs 43–45, 49 and 57–62" },
            { id: "st-sep-maritain", role: "further", section: "Sections 2–3" },
            { id: "st-iep-lonergan", role: "further", why: "Transcendental Thomism, a different reading of St. Thomas." },
            { id: "bk-gilson-spirit", role: "book" },
          ],
        },
      ],
    },
  ],
};
