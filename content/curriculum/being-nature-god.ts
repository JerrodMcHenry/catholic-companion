import type { StudiesSubject } from "../studies";

// Subject 2: Being, Nature and God (batch E2).
export const beingNatureGod: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "The philosophy of nature, metaphysics and natural theology: how change and causes work, what it is for anything to be, and what reason can know of God. These ideas are the backbone of Catholic theology, from the Five Ways to the doctrine of the Eucharist.",
  prerequisites: "Subject 1, especially the lessons on logic, on Aristotle, and on how the mind knows.",
  modules: [
    {
      id: "philosophy-of-nature",
      title: "Philosophy of Nature",
      level: "intermediate",
      description: "Change, the four causes, matter and form, and purpose in nature and in modern science.",
      lessons: [
        {
          slug: "change-and-the-four-causes",
          title: "Change and the Four Causes",
          level: "intermediate",
          intro:
            "Aristotle explained change by four kinds of cause: what a thing is made of (material), what it is (formal), what brings it about (efficient), and what it is for (final). To understand something is to know its causes.",
          why: "The four causes run through the Five Ways, the theology of creation, and the moral theory of human ends.",
          outcomes: [
            "The four causes, with examples",
            "Why Aristotle defends final causes in nature",
            "How these causes differ from the modern sense of “cause”",
          ],
          terms: [
            { term: "Efficient cause", meaning: "What brings something about: the builder of a house." },
            { term: "Final cause", meaning: "What something is for: the shelter a house gives." },
          ],
          resources: [
            { id: "st-ti-four-causes", role: "start" },
            { id: "st-hop-aristotle-four-causes", role: "start", alt: true },
            { id: "st-sep-aristotle-causality", role: "core", section: "Sections 1–5" },
            { id: "st-aristotle-physics-2", role: "primary", section: "Parts 1–3 and 7–8" },
            { id: "st-sep-aristotle-natphil", role: "further", section: "Sections 1–2" },
          ],
        },
        {
          slug: "matter-and-form",
          title: "Matter and Form (Hylomorphism)",
          level: "intermediate",
          intro:
            "Every bodily thing, Aristotle argued, is a union of matter (what it is made of) and form (what makes it this kind of thing). A substantial change, like the death of an animal, is the loss of one form and the gain of another by the same underlying matter.",
          why: "Hylomorphism is the framework for the Catholic understanding of the soul as the form of the body, and the background to the language of transubstantiation.",
          outcomes: [
            "Matter, form and privation as the principles of change",
            "Substantial versus accidental form",
            "The puzzle of prime matter and the principle of individuation",
          ],
          terms: [
            { term: "Hylomorphism", meaning: "From the Greek for matter (hyle) and form (morphe): the view that bodies are composites of both." },
            { term: "Substantial form", meaning: "The form that makes a thing the kind of thing it is, not merely how it is." },
          ],
          resources: [
            { id: "st-ti-form-matter", role: "start" },
            { id: "st-sep-form-matter", role: "core", section: "Sections 1–3" },
            { id: "st-aristotle-physics-1", role: "primary", section: "Parts 7–9" },
            { id: "st-aquinas-de-ente", role: "primary", section: "Chapter II: essence in composite substances" },
            { id: "st-ti-substantial-form", role: "further" },
          ],
          related: ["real-presence"],
        },
        {
          slug: "nature-teleology-science",
          title: "Purpose in Nature and Modern Science",
          level: "advanced",
          intro:
            "Early modern science set final causes aside, and many concluded that nature has no purposes at all. Yet biologists still speak of functions, and philosophers continue to debate whether that talk can be reduced to natural selection. Thomists argue that some directedness in nature is unavoidable.",
          why: "This debate bears directly on natural theology, on evolution, and on the claim that human nature has built-in goods.",
          outcomes: [
            "Why teleology was rejected in early modern science",
            "Current accounts of function in biology",
            "The Thomist case for directedness in nature, and objections to it",
          ],
          teaching:
            "The Church teaches that God is the creator of all and that creation has its own order and laws (Catechism 339; Gaudium et Spes 36). Whether particular teleological arguments succeed is a philosophical and scientific question.",
          resources: [
            { id: "st-ti-random-nature", role: "start" },
            { id: "st-sep-teleology-biology", role: "core", section: "Sections 1–4" },
            { id: "sep-religion-science", role: "core", alt: true },
            { id: "st-aristotle-physics-2", role: "primary", section: "Part 8: whether nature acts for an end" },
            { id: "video-ti-faith-science-wisdom", role: "further" },
          ],
          related: ["faith-and-science", "creation-and-evolution"],
        },
      ],
    },
    {
      id: "metaphysics",
      title: "Metaphysics",
      level: "intermediate",
      description: "Being as being; act and potency; substance and accidents; essence and existence; analogy and the transcendentals.",
      lessons: [
        {
          slug: "being-and-metaphysics",
          title: "Being and Metaphysics",
          level: "intermediate",
          intro:
            "Aristotle describes a science that studies being as being: not this or that kind of thing, but what it is for anything to be. For Aquinas, this inquiry leads to God as the cause of all being.",
          why: "Metaphysics supplies the concepts on which natural theology and much of dogmatic theology depend.",
          outcomes: [
            "What it means to study “being as being”",
            "The principle of non-contradiction as the first principle of thought",
            "How Aristotle’s and Aquinas’s metaphysics differ",
          ],
          terms: [
            { term: "Being as being", meaning: "Being considered simply as being, not as a body, a number or a living thing." },
            { term: "Principle of non-contradiction", meaning: "Nothing can both be and not be in the same respect at the same time." },
          ],
          resources: [
            { id: "st-ti-being-metaphysics", role: "start" },
            { id: "st-sep-aristotle-metaphysics", role: "core", section: "Sections 1–4" },
            { id: "st-aristotle-metaphysics-4", role: "primary", section: "Parts 1–3" },
            { id: "video-ti-non-contradiction", role: "further" },
            { id: "bk-clarke-one-many", role: "book" },
          ],
        },
        {
          slug: "act-and-potency",
          title: "Act and Potency",
          level: "intermediate",
          intro:
            "How can a thing change and remain itself? Aristotle’s answer: things are not only what they actually are (act) but also what they can become (potency). An acorn is actually an acorn and potentially an oak. Aquinas made this distinction the key to his whole metaphysics.",
          why: "Without act and potency, the First Way, the doctrine of God as pure act, and much later theology are hard to read correctly.",
          outcomes: [
            "The distinction between act and potency, with examples",
            "How it answers Parmenides’ puzzle about change",
            "Why it leads Aquinas to God as pure act",
          ],
          terms: [
            { term: "Act (actuality)", meaning: "What a thing already is or does." },
            { term: "Potency (potentiality)", meaning: "A real capacity to be or do something not yet actual." },
            { term: "Pure act", meaning: "Being with no unrealized potential at all; Aquinas’s name for God." },
          ],
          resources: [
            { id: "st-ti-act-potency", role: "start" },
            { id: "st-iep-thomas-aquinas", role: "core", section: "“On What There Is: Metaphysics as the Science of Being qua Being” (being in act and being in potency)", reviewed: "sections" },
            { id: "st-sep-aquinas", role: "core", alt: true, section: "Section 4: Form and Matter (the distinction between potentiality and actuality)", reviewed: "sections" },
            { id: "st-aristotle-metaphysics-9", role: "primary", section: "Parts 1–8" },
            { id: "aquinas-summa-i-q2", role: "primary", section: "Article 3, the First Way (“the reduction of something from potentiality to actuality”)", reviewed: "sections" },
            { id: "st-sep-aristotle-metaphysics", role: "further", section: "Section 12: Actuality and Potentiality", reviewed: "sections" },
            { id: "bk-feser-aquinas", role: "book" },
            { id: "bk-clarke-one-many", role: "book" },
          ],
          related: ["does-god-exist"],
        },
        {
          slug: "substance-and-accidents",
          title: "Substance and Accidents",
          level: "intermediate",
          intro:
            "A substance is what exists in its own right, such as a dog or a person; accidents exist in a substance, such as its color, size or location. Aristotle’s ten categories sort the ways things can be.",
          why: "These terms are used in Church teaching, most famously in the doctrine of transubstantiation, and in the theology of the Trinity and of Christ.",
          outcomes: [
            "Substance and the nine categories of accident",
            "Why substance is “first” among the categories",
            "How later philosophers criticized the idea of substance",
          ],
          terms: [
            { term: "Substance", meaning: "What exists in its own right, not in another: this dog, this person." },
            { term: "Accident", meaning: "What exists only in a substance: its size, color, place or relations." },
          ],
          teaching:
            "The Council of Trent teaches that the whole substance of bread and wine becomes the Body and Blood of Christ, a change “fittingly and properly” called transubstantiation (Catechism 1376). The Church uses this vocabulary without thereby canonizing Aristotle’s physics.",
          resources: [
            { id: "st-ti-substance-accidents", role: "start" },
            { id: "st-sep-substance", role: "core", section: "Sections 1–2.3" },
            { id: "st-aristotle-categories", role: "primary", section: "Parts 1–5" },
            { id: "st-hop-aristotle-substance", role: "further" },
            { id: "st-sep-medieval-categories", role: "further", section: "Section 4.3: Thomas Aquinas" },
          ],
          related: ["real-presence"],
        },
        {
          slug: "essence-and-existence",
          title: "Essence and Existence",
          level: "advanced",
          intro:
            "Aquinas argues that in every creature what it is (essence) and that it is (existence) are really distinct: no creature exists by its very nature. Only in God are essence and existence identical. This “real distinction” is often called the heart of Thomist metaphysics.",
          why: "It grounds Aquinas’s doctrine of creation, his account of divine simplicity, and arguments for God’s existence.",
          outcomes: [
            "The argument for the real distinction in On Being and Essence",
            "Why God is “subsistent being itself” for Aquinas",
            "Avicenna’s influence, and why some Catholic philosophers dispute the distinction",
          ],
          teaching: "The real distinction is a philosophical thesis. Some Catholic philosophers, including Suárez and many Scotists, have rejected it.",
          resources: [
            { id: "st-ti-essence-existence", role: "start" },
            { id: "st-ti-real-distinction", role: "start", alt: true },
            { id: "st-sep-aquinas", role: "core", section: "Section 2: God" },
            { id: "st-aquinas-de-ente", role: "primary", section: "Chapter IV" },
            { id: "st-summa-i-q3", role: "primary", section: "Article 4" },
            { id: "st-sep-ibn-sina", role: "further" },
            { id: "bk-wippel-metaphysics", role: "book" },
          ],
        },
        {
          slug: "analogy-and-transcendentals",
          title: "Analogy and the Transcendentals",
          level: "advanced",
          intro:
            "Being, one, true and good apply to everything that is, though not in exactly the same way. Aquinas holds that words like “good” and “wise” apply to God and creatures by analogy: neither in the same sense nor in unrelated senses. Scotus answered that our concept of being must be univocal.",
          why: "Analogy is how theology can speak truly of God at all, and the transcendentals connect metaphysics to truth, goodness and beauty.",
          outcomes: [
            "Univocal, equivocal and analogical predication",
            "The transcendentals and how they are convertible with being",
            "The Thomist–Scotist debate about univocity",
          ],
          teaching:
            "The Fourth Lateran Council (1215) taught that between Creator and creature no likeness can be found without a greater unlikeness (Catechism 43). How to explain this philosophically, by analogy or by univocity, is debated among Catholic philosophers.",
          resources: [
            { id: "st-ti-analogy", role: "start" },
            { id: "st-sep-analogy-medieval", role: "core", section: "Sections 4–7" },
            { id: "st-sep-transcendentals-medieval", role: "core", section: "Sections 1 and 4" },
            { id: "st-summa-i-q13", role: "primary", section: "Article 5" },
            { id: "aquinas-summa-i-q16", role: "primary", section: "Article 3: truth and being" },
            { id: "st-summa-i-q5", role: "primary", section: "Article 1: goodness and being" },
            { id: "st-ti-naming-god", role: "further" },
            { id: "bk-clarke-one-many", role: "book" },
          ],
        },
      ],
    },
    {
      id: "natural-theology",
      title: "Natural Theology",
      level: "intermediate",
      description: "Arguments for God’s existence, the divine attributes, and the strongest objections.",
      lessons: [
        {
          slug: "the-five-ways",
          title: "The Five Ways",
          level: "intermediate",
          intro:
            "In five short arguments, Aquinas reasons from motion, causation, contingency, degrees of perfection and the order of nature to a first cause, “to which everyone gives the name of God” (as the Second Way ends). They are compressed summaries of longer arguments, and their exact meaning is still debated.",
          why: "The Five Ways are the most discussed arguments in the history of natural theology, and the clearest test of the metaphysics in this subject.",
          outcomes: [
            "The structure of each of the Five Ways",
            "Why they are not about a first moment in time",
            "The main objections, including Hume’s and Kant’s, and Thomist replies",
          ],
          terms: [
            { term: "Contingent", meaning: "Able not to exist; existing, but not by its own nature." },
            { term: "Necessary being", meaning: "A being that cannot fail to exist." },
            { term: "Essentially ordered series", meaning: "A chain of causes in which each acts only while the one before it acts, like a hand moving a stick moving a stone." },
          ],
          teaching:
            "That God’s existence can be known by reason is defined teaching (Vatican I; Catechism 31–36). The Church does not teach that any particular argument, including any of the Five Ways, is successful; that is for philosophy to assess.",
          resources: [
            { id: "video-ti-five-ways", role: "start" },
            { id: "sep-cosmological", role: "core", section: "Sections 1–2 (history, Hume’s and Kant’s objections, and why Aquinas’s argument is not about a first moment in time), then Section 5 (the argument from contingency and four objections)", reviewed: "sections" },
            { id: "aquinas-summa-i-q2", role: "primary", section: "Articles 1–3", reviewed: "sections" },
            { id: "st-ti-prove-god", role: "further" },
            { id: "st-ti-first-proof-objections", role: "further", why: "Hear the objections to the First Way stated and answered." },
            { id: "st-aristotle-metaphysics-12", role: "further", section: "Parts 6–7: Aristotle’s unmoved mover" },
            { id: "bk-feser-five-proofs", role: "book" },
            { id: "bk-kenny-five-ways", role: "book", why: "The strongest critique, by an agnostic philosopher." },
          ],
          related: ["does-god-exist", "who-is-god"],
        },
        {
          slug: "the-ontological-argument",
          title: "The Ontological Argument",
          level: "intermediate",
          intro:
            "St. Anselm argued that God is “that than which nothing greater can be thought”, and that such a being must exist in reality, not only in the mind. The monk Gaunilo objected at once; Aquinas rejected the argument; Descartes, Leibniz and modern logicians revived it.",
          why: "It is the most philosophically puzzling argument for God, and following its debate trains precise reasoning about existence and necessity.",
          outcomes: [
            "Anselm’s argument in Proslogion 2–3",
            "Gaunilo’s, Aquinas’s and Kant’s objections",
            "Modern modal versions of the argument",
          ],
          terms: [
            { term: "A priori", meaning: "Known independently of experience, from concepts alone." },
            { term: "Modal", meaning: "Concerned with possibility and necessity." },
          ],
          resources: [
            { id: "st-hop-anselm-ontological", role: "start" },
            { id: "st-iep-anselm-ontological", role: "core" },
            { id: "st-anselm-proslogion", role: "primary", section: "Chapters 2–4, with Gaunilo’s reply and Anselm’s answer" },
            { id: "aquinas-summa-i-q2", role: "primary", section: "Article 1: why God’s existence is not self-evident to us" },
            { id: "st-sep-ontological-arguments", role: "further", section: "Sections 6, 8 and 12" },
            { id: "st-sep-anselm", role: "further", section: "Section 2.3" },
          ],
        },
        {
          slug: "divine-attributes",
          title: "God’s Nature: Simplicity, Eternity and Perfection",
          level: "advanced",
          intro:
            "If God is the first cause, what can reason say about him? Aquinas argues that God is simple (without parts), perfect, good, infinite, unchanging and eternal. Many contemporary philosophers question simplicity and timeless eternity; defenders argue they follow from God being the uncaused cause.",
          why: "These attributes shape all later theology of God, the Trinity and Christ.",
          outcomes: [
            "Aquinas’s arguments for divine simplicity and eternity",
            "Boethius’s definition of eternity",
            "The main modern objections, and replies",
          ],
          terms: [
            { term: "Divine simplicity", meaning: "The teaching that God has no parts of any kind, so that his attributes are identical with his being." },
            { term: "Eternity", meaning: "For Boethius, “the complete possession all at once of illimitable life”: not endless time but life without succession." },
          ],
          teaching:
            "Church teaching: God is “one, simple” and unchangeable (Fourth Lateran Council; Vatican I, Dei Filius, chapter 1; Catechism 202). Philosophical accounts of what simplicity and eternity involve are debated.",
          resources: [
            { id: "st-ti-divine-attributes", role: "start" },
            { id: "st-sep-divine-simplicity", role: "core", section: "Sections 1–2" },
            { id: "st-iep-god-west", role: "core", alt: true, section: "Divine Attributes" },
            { id: "st-summa-i-q3", role: "primary", section: "Articles 1–4 and 7" },
            { id: "st-summa-i-q10", role: "primary", section: "Articles 1–2" },
            { id: "st-boethius-consolation", role: "further", section: "Book V, prose 6: the definition of eternity" },
            { id: "st-sep-eternity", role: "further" },
          ],
          related: ["who-is-god"],
        },
        {
          slug: "critics-of-natural-theology",
          title: "Critics of Natural Theology: Hume and Kant",
          level: "advanced",
          intro:
            "David Hume’s Dialogues Concerning Natural Religion attacked the design argument, and the a priori argument for a necessary being, with objections still discussed today. Kant claimed the cosmological and design arguments depend on the ontological argument, which he thought fails because existence is not a property. Catholic and other philosophers have answered both.",
          why: "Natural theology is only as strong as its answers to its best critics. Reading them first hand is part of studying it honestly.",
          outcomes: [
            "Hume’s main objections to the design argument",
            "Kant’s critique of the traditional proofs",
            "How classical theists, including Thomists, respond",
          ],
          terms: [
            { term: "Design argument", meaning: "Reasoning from order or purpose in nature to an intelligent cause." },
            { term: "Inference to the best explanation", meaning: "Reasoning to the hypothesis that best explains the evidence." },
          ],
          resources: [
            { id: "st-iep-design", role: "start", section: "The classical versions and Hume’s formulation of the argument in Part 2 of the Dialogues", reviewed: "sections" },
            { id: "st-sep-teleological-arguments", role: "core", section: "Sections 1–3", reviewed: "sections" },
            { id: "sep-cosmological", role: "core", section: "Section 1: Hume’s and Kant’s attacks on the cosmological argument", reviewed: "sections" },
            { id: "st-iep-anselm-ontological", role: "core", section: "“Kant’s Criticism: Is Existence a Perfection?”" },
            { id: "st-hume-dialogues", role: "primary", section: "Parts 2 and 5 (the design argument) and Part 9 (the a priori argument for a necessary being)", reviewed: "sections" },
            { id: "sep-atheism-agnosticism", role: "further" },
            { id: "bk-mackie-miracle-theism", role: "book", why: "The classic atheist assessment." },
            { id: "bk-davies-philosophy-religion", role: "book", why: "A Dominican’s fair treatment of the arguments and objections." },
          ],
        },
      ],
    },
    {
      id: "philosophy-of-religion",
      title: "Philosophy of Religion",
      level: "intermediate",
      description: "The problem of evil, and the debate about miracles.",
      lessons: [
        {
          slug: "the-problem-of-evil",
          title: "The Problem of Evil",
          level: "intermediate",
          intro:
            "If God is all-good and all-powerful, why is there evil? Augustine and Aquinas answer that evil is not a thing but a privation, a lack of a good that should be there, and that God permits evil only to draw a greater good from it. Modern philosophers distinguish the logical and evidential forms of the problem.",
          why: "It is the most serious objection to belief in God, intellectually and personally.",
          outcomes: [
            "Evil as privation in Augustine and Aquinas",
            "The logical problem of evil and the free will defense",
            "The evidential problem and current responses",
          ],
          terms: [
            { term: "Privation", meaning: "The absence of a good that a thing ought to have, as blindness in an eye." },
            { term: "Theodicy", meaning: "An attempt to explain why God permits evil; a ‘defense’ aims only to show that God and evil are not contradictory." },
          ],
          teaching:
            "The Catechism treats evil as a mystery to which the whole of Christian faith is the answer, not any single argument (Catechism 309–314). This lesson studies the philosophical debate. If you are suffering, the Faith & Life pages may be a better place to begin.",
          resources: [
            { id: "st-ti-problem-evil", role: "start" },
            { id: "sep-problem-of-evil", role: "core" },
            { id: "st-iep-evil-logical", role: "core", alt: true },
            { id: "st-augustine-confessions-7", role: "primary", section: "Chapters 12–16" },
            { id: "st-summa-i-q49", role: "primary", section: "Articles 1–2" },
            { id: "st-ti-good-evil", role: "further" },
            { id: "bk-plantinga-god-freedom-evil", role: "book" },
            { id: "bk-davies-philosophy-religion", role: "book" },
          ],
          related: ["problem-of-evil"],
        },
        {
          slug: "miracles",
          title: "Miracles and the Laws of Nature",
          level: "intermediate",
          intro:
            "What is a miracle, and could we ever reasonably believe one happened? Hume argued that testimony can never outweigh the uniform experience behind a law of nature. Critics argue that his argument assumes what it sets out to prove.",
          why: "Christianity rests on the historical claim of the Resurrection, so the reasonableness of believing in miracles matters.",
          outcomes: [
            "Definitions of a miracle and how they differ",
            "Hume’s argument against belief in miracles",
            "The main replies to Hume",
          ],
          terms: [
            { term: "Law of nature", meaning: "A regularity in how natural things behave." },
            { term: "Testimony", meaning: "Knowledge received from the reports of others." },
          ],
          teaching: "Defined teaching: miracles are possible, can be known with certainty, and are among the signs that make the divine origin of the Christian revelation credible (First Vatican Council, Dei Filius, chapter 3 and canon 3.4; Catechism 156). Aquinas’s definition of a miracle as an effect whose cause is hidden from all, that cause being God (Summa I q. 105 a. 7), is the classic theological account, not itself a definition of faith. Whether Hume’s argument succeeds is a philosophical question.",
          resources: [
            { id: "st-sep-miracles", role: "start", section: "Section 1, then the sections on Hume’s argument and the replies" },
            { id: "st-hume-enquiry", role: "primary", section: "Section 10: Of miracles" },
            { id: "st-summa-i-q105", role: "primary", section: "Article 7 (what a miracle is)", reviewed: "sections" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Chapter 3 (miracles and prophecies as signs of revelation) and canon 3.4", reviewed: "sections" },
            { id: "st-ccc-faith-understanding", role: "further", section: "Paragraph 156", reviewed: "sections" },
            { id: "st-sep-religion-epistemology", role: "further", section: "Section 7: religious experience, revelation and tradition" },
          ],
          related: ["resurrection"],
        },
      ],
    },
  ],
};
