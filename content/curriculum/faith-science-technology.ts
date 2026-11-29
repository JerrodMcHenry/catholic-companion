import type { StudiesSubject } from "../studies";

// Subject 16: Faith, Science, Technology and AI (batch E6). Every lesson distinguishes established science, scientific
// hypotheses, philosophical interpretation, theology, Church teaching, prudential judgment and speculation, and never
// presents speculative claims about AI as fact. Builds on Subject 1's "Faith and Reason", Subject 2's "Purpose in Nature
// and Modern Science", Subject 3's "Mind and Body: Dualism and Physicalism" and "The Soul as the Form of the Body", and
// Subject 10's "Creation from Nothing".
export const faithScienceTechnology: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How Christian faith relates to the sciences and to technology. The subject reads Fides et Ratio closely; studies the history of Christianity and science, including the Galileo case; asks what cosmology and evolution do and do not imply for creation and human origins; examines the soul, consciousness and freedom in the light of neuroscience; and studies the Church's teaching on artificial intelligence, work, enhancement and transhumanism.",
  prerequisites:
    "Subject 1's 'Faith and Reason'; Subject 3's lessons on the soul and on mind and body; Subject 10's lessons on creation. No scientific training is assumed.",
  modules: [
    {
      id: "faith-and-reason-fides-et-ratio",
      title: "Faith and Reason: Fides et Ratio",
      level: "intermediate",
      description: "A close reading of John Paul II's encyclical on faith and reason.",
      lessons: [
        {
          slug: "fides-et-ratio-close-reading",
          title: "Reading Fides et Ratio",
          level: "intermediate",
          intro:
            "John Paul II's Fides et Ratio (1998) opens with an image: faith and reason are like two wings on which the human spirit rises to the contemplation of truth. The encyclical traces how the questions 'Who am I? Where have I come from?' appear in every culture; how revelation and reason relate in Scripture and the Fathers; and how Aquinas achieved a synthesis in which faith does not fear reason (43). It describes the later 'separation of faith and reason' from the late Middle Ages onward (45) and the harm done to both: faith without reason risks myth or superstition, and reason without faith risks losing sight of the final questions. It names dangers in modern thought, such as scientism, pragmatism and nihilism, and invites philosophers to recover the 'sapiential' dimension of philosophy.",
          why: "Fides et Ratio is the Church's fullest modern statement on faith and reason. Its principles govern every later lesson in this subject, including those on science and AI.",
          outcomes: [
            "The structure and main argument of Fides et Ratio",
            "The 'separation of faith and reason' and its consequences",
            "Scientism and the other errors the encyclical names",
            "The principle that faith and reason cannot truly contradict each other",
          ],
          terms: [
            { term: "Scientism", meaning: "The philosophical view that only the methods of the natural sciences yield knowledge. Fides et Ratio distinguishes it from science itself (88)." },
          ],
          teaching:
            "Defined teaching: there can never be a real disagreement between faith and reason, because the same God reveals mysteries and gives the light of reason (First Vatican Council, Dei Filius, chapter 4; Catechism 159). Fides et Ratio is an encyclical: authoritative papal teaching, though its historical narrative and its assessments of particular philosophers are not definitions of doctrine.",
          resources: [
            { id: "fides-et-ratio", role: "start", section: "The opening sentence, and paragraphs 43, 45 and 71", reviewed: "sections" },
            { id: "st-ccc-faith-understanding", role: "core", section: "Paragraph 159", reviewed: "sections" },
            { id: "vatican-i-dei-filius", role: "primary", section: "Chapter 4 (no real disagreement between faith and reason)", reviewed: "sections" },
            { id: "st-regensburg", role: "further", why: "Benedict XVI on the 'broadening of reason'." },
          ],
          related: ["faith-and-science", "what-is-truth"],
        },
      ],
    },
    {
      id: "science-and-theology",
      title: "Science and Theology: Cosmology, Evolution and the Galileo Case",
      level: "advanced",
      description: "The history of Christianity and science, the Galileo case, cosmology and creation, and evolution and human origins.",
      lessons: [
        {
          slug: "christianity-and-science-history",
          title: "Christianity and Science: History beyond the Conflict Myth",
          level: "intermediate",
          intro:
            "A popular story says that religion and science have always been at war. Historians of science now regard this 'conflict thesis' as a product of nineteenth-century polemic, notably books by John William Draper and Andrew Dickson White. The real history is complex. Medieval universities, founded by the Church, taught natural philosophy; many founders of modern science were devout Christians; clergy made major contributions, such as the Augustinian friar Gregor Mendel's work on heredity and the priest-physicist Georges Lemaître's proposal of an expanding universe. There were also real conflicts, of which Galileo's is the most famous. Today the Holy See maintains the Vatican Observatory and the Pontifical Academy of Sciences, whose members include scientists of all faiths and none.",
          why: "The conflict myth shapes how many people, believers included, think about faith and science. Correcting it requires history, not slogans in the other direction.",
          outcomes: [
            "The origins of the 'conflict thesis' and why historians reject it",
            "Major Catholic contributions to science, and real episodes of conflict",
            "The models historians and philosophers use for relating science and religion",
          ],
          teaching:
            "Church teaching: methodical research in any branch of knowledge, carried out in a truly scientific manner and in accord with moral norms, can never conflict with faith, and the earthly sciences have their own legitimate autonomy (Gaudium et Spes 36). Basic and applied research are a significant expression of human dominion over creation, and must serve the person (Catechism 2293–2294). Historical judgments about particular episodes are matters for historians.",
          resources: [
            { id: "baglow-fake-conflict", role: "start" },
            { id: "gaudium-et-spes", role: "core", section: "Paragraph 36", reviewed: "sections" },
            { id: "sep-religion-science", role: "primary", why: "The models for relating religion and science, assessed by a philosopher." },
            { id: "st-ccc-science-research", role: "primary", section: "Paragraphs 2293–2294", reviewed: "sections" },
            { id: "st-vatican-observatory", role: "further" },
            { id: "pas-lemaitre", role: "further" },
          ],
          related: ["faith-and-science", "church-history-overview"],
        },
        {
          slug: "the-galileo-case",
          title: "The Galileo Case",
          level: "advanced",
          intro:
            "In 1616 the Congregation of the Index suspended Copernicus's On the Revolutions pending correction, and Cardinal Bellarmine instructed Galileo not to hold or defend the Earth's motion. Galileo had argued, in his 1615 letter to the Grand Duchess Christina, that Scripture teaches how one goes to heaven, not how the heavens go, a saying he heard from 'an ecclesiastic of the most eminent degree', traditionally identified as Cardinal Baronius, and he appealed to Augustine's principle that interpretation must respect what is demonstrated about nature. After his Dialogue on the Two Chief World Systems (1632), he was tried in 1633, convicted of 'vehement suspicion of heresy', made to abjure, and confined to house arrest until his death in 1642. In 1992 John Paul II received the conclusions of a commission he had set up; he spoke of a 'tragic mutual incomprehension', and said that the theologians of the time wrongly thought the literal sense of Scripture imposed a particular picture of the physical world.",
          why: "Galileo is the standard example in every argument about faith and science, and it is often told inaccurately on both sides.",
          outcomes: [
            "The events of 1616 and 1633, and the theological and scientific issues involved",
            "Galileo's own principles for interpreting Scripture",
            "What John Paul II said in 1992, and how historians assess the case",
          ],
          teaching:
            "The condemnation of Galileo was a disciplinary and doctrinal decision of a Roman congregation; it was not an infallible definition, and the Church has never defined anything about the motion of the Earth; John Paul II's address recalls that the sentence of 1633 was not irreformable. The address also quotes Leo XIII's Providentissimus Deus (1893): since truth cannot contradict truth, an apparent conflict means an error in interpretation or in the argument. Historians continue to debate the roles of personal, political and theological factors.",
          resources: [
            { id: "st-sep-galileo", role: "start", section: "The events of 1616 and 1633", reviewed: "sections" },
            { id: "st-galileo-letter-christina", role: "core", why: "Galileo in his own words. Fordham states that the copyright status of this translation is uncertain.", reviewed: "sections" },
            { id: "st-jp2-galileo-1992", role: "primary", section: "Paragraphs 10–11 (French)", reviewed: "sections" },
            { id: "st-ce-galileo", role: "further", section: "The second trial (1633)", reviewed: "sections" },
            { id: "baglow-fake-conflict", role: "further" },
          ],
          related: ["faith-and-science", "papal-infallibility"],
        },
        {
          slug: "cosmology-and-creation",
          title: "Cosmology and Creation",
          level: "advanced",
          intro:
            "In 1927 Georges Lemaître, a Belgian priest and physicist, proposed that the universe is expanding, and in 1931 that it began from a 'primeval atom', the idea later called the Big Bang. The standard cosmological model now describes the universe expanding from a hot, dense state about 13.8 billion years ago. What this means for theology is debated. Pius XII, in 1951, spoke of modern science as confirming a beginning; Lemaître himself held that his theory was neutral with respect to religion and did not want it used as a proof of creation. Theologians distinguish creation, the dependence of everything on God for its existence at every moment, from a temporal beginning. Aquinas held that reason cannot demonstrate that the world had a beginning, which is known by faith. Speculative proposals in physics, such as a multiverse or models without an initial singularity, are hypotheses, not established results.",
          why: "Cosmology raises the oldest questions about creation, but both believers and sceptics often draw conclusions the science does not support.",
          outcomes: [
            "Lemaître's contribution and the standard cosmological model",
            "The difference between creation and a temporal beginning",
            "What cosmology can and cannot contribute to arguments about God",
            "How to distinguish established cosmology from speculative hypotheses",
          ],
          terms: [
            { term: "Creatio ex nihilo", meaning: "Creation from nothing: the dependence of all that exists on God, not a process within time." },
            { term: "Fine-tuning", meaning: "The apparent sensitivity of the conditions for life to the values of physical constants; its interpretation is disputed." },
          ],
          teaching:
            "Defined teaching: God created the world from nothing, and with time (Fourth Lateran Council; First Vatican Council). Whether science can show a temporal beginning is a scientific and philosophical question, not a matter of faith. The International Theological Commission (2004) accepts the widely held scientific account of the universe's history and holds it compatible with creation, while distinguishing the sciences' explanations from divine causality (63–70); it is a study document of the Commission, not magisterial teaching. Fine-tuning arguments are philosophical arguments that Catholic thinkers assess differently.",
          resources: [
            { id: "itc-communion-stewardship", role: "start", section: "Paragraph 63", reviewed: "sections" },
            { id: "st-ccc-creation", role: "core", why: "The Catechism's teaching on God the Creator." },
            { id: "st-summa-i-q46", role: "primary", section: "Article 2 (the beginning of the world is known by faith)" },
            { id: "kragh-hubble-lemaitre", role: "primary" },
            { id: "st-sep-cosmology-theology", role: "primary", why: "A philosopher and a historian of science on the Big Bang, creation and fine-tuning." },
            { id: "pas-lemaitre", role: "further" },
            { id: "bk-barr-modern-physics", role: "book" },
          ],
          related: ["creation", "why-did-god-create-us"],
        },
        {
          slug: "evolution-and-human-origins",
          title: "Evolution and Human Origins",
          level: "advanced",
          intro:
            "The theory of evolution by natural selection is one of the best-established theories in science, supported by genetics, palaeontology and comparative anatomy. The Smithsonian summarizes the human story as about six million years of evolution in which bipedalism, larger brains and culture emerged gradually. Pius XII's Humani Generis (1950) allowed research on the evolution of the human body from pre-existing living matter, while holding that the soul is created immediately by God (36), and said the faithful cannot embrace polygenism, the view that humans descend from many first parents, because it is not apparent how it could be reconciled with original sin (37). John Paul II said in 1996 that new knowledge had led to recognizing evolution as 'more than a hypothesis', and spoke of an 'ontological leap' with the human spirit. Creationism and Intelligent Design reject or modify evolutionary theory; they are positions held mainly in Protestant and some Catholic circles and are not Church teaching.",
          why: "Evolution is where many people feel the conflict between faith and science most sharply. The Church's teaching here distinguishes carefully between science, philosophy and doctrine.",
          outcomes: [
            "What evolutionary science has established about human origins",
            "The teaching of Humani Generis and of John Paul II's 1996 message",
            "The immediate creation of the soul, and why it is not a 'gap' in evolution",
            "The current theological discussion of Adam, monogenism and population genetics",
          ],
          teaching:
            "Church teaching: each spiritual soul is created immediately by God (Humani Generis 36; Catechism 366); the account of the fall uses figurative language but affirms a primeval event at the beginning of human history (Catechism 390). Evolution as a scientific theory is compatible with faith; a materialist philosophy that claims evolution excludes divine causality and providence is not (International Theological Commission, 2004, 69). How to reconcile a first human couple with population genetics is an open theological question; several proposals exist, and none is Church teaching. Creationism and Intelligent Design are not Catholic doctrine; Ruse's SEP entry presents them critically from a philosopher of biology's perspective.",
          resources: [
            { id: "smithsonian-human-evolution", role: "start", reviewed: "sections" },
            { id: "humani-generis", role: "core", section: "Paragraphs 36–37", reviewed: "sections" },
            { id: "jp2-evolution-1996", role: "primary", section: "Paragraph 4 and the 'ontological leap'", reviewed: "sections" },
            { id: "itc-communion-stewardship", role: "primary", section: "Paragraphs 69–70", reviewed: "sections" },
            { id: "st-ccc-man", role: "further", section: "Paragraphs 362–368" },
            { id: "st-ccc-fall", role: "further", section: "Paragraph 390" },
            { id: "st-sep-creationism", role: "further", section: "Creationism and Intelligent Design; the Catholic approach", reviewed: "sections" },
          ],
          related: ["creation-and-evolution", "original-sin"],
        },
      ],
    },
    {
      id: "mind-and-soul",
      title: "Philosophy of Mind and the Soul",
      level: "advanced",
      description: "The soul, consciousness and neuroscience; freedom, determinism and materialism.",
      lessons: [
        {
          slug: "soul-consciousness-neuroscience",
          title: "The Soul, Consciousness and Neuroscience",
          level: "advanced",
          intro:
            "Neuroscience has shown in great detail how mental life depends on the brain: damage to particular areas affects memory, language or personality, and brain activity correlates with conscious experience. Does this show that the mind is nothing but the brain? Philosophers distinguish the 'easy problems' of explaining how the brain processes information from the 'hard problem', named by David Chalmers, of why there is conscious experience at all. Physicalists hold that consciousness is a physical process or will be explained as one; dualists hold that the mind is not physical; Thomists hold a third view, hylomorphism, in which the soul is the form of the living body and the intellect is not the act of a bodily organ. Subject 3 studied these positions; this lesson asks what the neuroscience itself has established.",
          why: "Claims that 'science has disproved the soul' are common. Testing them requires separating what experiments show from the philosophy built on them.",
          outcomes: [
            "What the neuroscience of consciousness has established and what it has not",
            "The 'hard problem' and the main theories of consciousness",
            "The Thomist account of the soul and why it is not Cartesian dualism",
          ],
          terms: [
            { term: "Neural correlate of consciousness", meaning: "Brain activity that accompanies a conscious experience. A correlate is not, by itself, an explanation." },
            { term: "Hylomorphism", meaning: "Aristotle's and Aquinas's view that a living thing is a unity of matter and form; the soul is the form of the body." },
          ],
          teaching:
            "Defined teaching: the rational soul is of itself and essentially the form of the body (Council of Vienne, 1312), and each soul is created immediately by God and is immortal (Fifth Lateran Council; Catechism 365–366). The Church does not teach a particular theory of consciousness. The neuroscience entry describes a field in rapid development; its findings are science, but claims that consciousness has been reduced to neural activity are philosophical interpretations, not results.",
          resources: [
            { id: "st-sep-consciousness", role: "start", section: "The 'hard problem'", reviewed: "sections" },
            { id: "st-ccc-man", role: "core", section: "Paragraphs 362–368" },
            { id: "st-summa-i-q75", role: "primary", section: "Article 2 (the soul is incorporeal and subsistent)" },
            { id: "st-summa-i-q76", role: "primary", section: "Article 1 (the soul as the form of the body)" },
            { id: "st-sep-consciousness-neuroscience", role: "further" },
            { id: "st-ti-body-soul", role: "further" },
            { id: "st-ti-immortal-soul", role: "further" },
            { id: "bk-feser-philosophy-mind", role: "book" },
          ],
          related: ["what-happens-when-we-die", "why-did-god-create-us"],
        },
        {
          slug: "freedom-and-materialism",
          title: "Freedom, Determinism and Materialism",
          level: "advanced",
          intro:
            "If every event in the brain is caused by earlier physical events, can human choices be free? Hard determinists say no; compatibilists say freedom is compatible with determinism if choices flow from one's own reasons; libertarians hold that free choices are not determined. Some neuroscientists have argued that experiments disprove free will. In the 1980s Benjamin Libet reported brain activity, the 'readiness potential', that began before subjects reported deciding to move; later researchers have questioned both the interpretation and whether such simple movements tell us anything about deliberate choice. Modern physics has also undermined the clockwork picture of the universe that drove earlier determinism, though quantum indeterminacy is not by itself freedom. Materialism, the view that only matter exists, is a philosophical position, not a finding of science.",
          why: "The denial of free will undermines responsibility, morality and faith. It is often presented as a scientific result when it is a philosophical interpretation.",
          outcomes: [
            "Determinism, compatibilism and libertarianism",
            "What the Libet experiments found, and why their interpretation is disputed",
            "The difference between physicalism as a philosophy and physics as a science",
          ],
          teaching:
            "Church teaching: human beings are free and responsible; freedom is rooted in reason and will and can be diminished by ignorance, fear, habit and psychological factors (Catechism 1731–1738). The Church does not teach a particular metaphysics of free will; Thomist and other Catholic accounts differ. Experiments on readiness potentials are science; the claim that they disprove freedom is a philosophical inference that many scientists and philosophers reject.",
          resources: [
            { id: "st-sep-freewill", role: "start" },
            { id: "st-ccc-responsibility", role: "core", section: "Paragraphs 1731–1738" },
            { id: "st-summa-i-q83", role: "primary", section: "Article 1" },
            { id: "st-sep-physicalism", role: "further", why: "Physicalism stated at its strongest by a specialist." },
            { id: "st-ti-freedom", role: "further" },
          ],
          related: ["conscience", "how-catholics-decide-right-and-wrong"],
        },
      ],
    },
    {
      id: "ai-and-human-nature",
      title: "Artificial Intelligence and Human Nature",
      level: "advanced",
      description: "Antiqua et Nova and Magnifica Humanitas on AI and the human person; AI ethics, work and war; enhancement and transhumanism.",
      lessons: [
        {
          slug: "antiqua-et-nova",
          title: "Human and Artificial Intelligence: Antiqua et Nova",
          level: "intermediate",
          intro:
            "In January 2025 the Dicastery for the Doctrine of the Faith and the Dicastery for Culture and Education published Antiqua et Nova, a note approved by Pope Francis on the relationship between artificial intelligence and human intelligence. It begins from the tradition's understanding of intelligence: reason, embodiment, relationship, and openness to truth and to God. It argues that AI systems have sophisticated abilities to perform tasks, but not the ability to think (12), and that calling them 'intelligent' can mislead if it obscures what is most precious in the human person (35). It warns against anthropomorphizing AI (60), notes that some developers aim at 'artificial general intelligence' or even 'superintelligence', and says that treating any human artifact as a substitute for God would be idolatry (105). It closes by calling for wisdom of heart (117). In May 2026 Pope Leo XIV's encyclical Magnifica Humanitas developed this teaching for the age of AI.",
          why: "AI is changing work, education, relationships and warfare. The Church's response begins with the question of what human intelligence is.",
          outcomes: [
            "How Antiqua et Nova distinguishes human and artificial intelligence",
            "The risks it identifies, from anthropomorphism to idolatry",
            "How to tell established facts about AI from forecasts and speculation",
            "The status of Antiqua et Nova and Magnifica Humanitas",
          ],
          terms: [
            { term: "Artificial general intelligence (AGI)", meaning: "A hypothetical system able to perform any intellectual task a human can. It does not exist; whether and when it could is speculative and disputed." },
            { term: "Kinds of claim", meaning: "Distinguish: what current systems demonstrably do (fact); what researchers expect (forecast); what AI 'really' is (philosophy); what the Church teaches about the person (teaching); what policies to adopt (prudential judgment)." },
          ],
          pastoralNote: "AI systems can seem understanding and companionable, but they are not persons and cannot replace human relationships, spiritual direction or the sacraments. If you are struggling, please reach out to people you trust, a priest or a counselor; in the U.S. you can call or text 988, and elsewhere findahelpline.com lists local services.",
          teaching:
            "Antiqua et Nova is a doctrinal note of two dicasteries, approved by the Pope: authoritative guidance, though less solemn than an encyclical. Magnifica Humanitas (2026) is an encyclical. Its teaching on the human person, dignity and responsibility draws on settled doctrine. Claims about the future of AI, whether optimistic or apocalyptic, are forecasts, not facts, and the Church's documents treat them as such. Whether a machine could ever think is a philosophical question; Searle's Chinese Room argument is one influential argument that running a program does not produce understanding, with well-known replies.",
          resources: [
            { id: "st-antiqua-et-nova", role: "start", section: "Paragraphs 12, 35, 60, 105 and 117", reviewed: "sections" },
            { id: "st-magnifica-humanitas", role: "core", why: "Pope Leo XIV's 2026 encyclical on safeguarding the human person in the age of AI." },
            { id: "st-sep-chinese-room", role: "primary", reviewed: "sections" },
            { id: "st-sep-artificial-intelligence", role: "further", why: "The history of AI and the philosophical arguments about 'strong AI'." },
            { id: "st-ti-human-intelligence", role: "further" },
          ],
          related: ["what-is-truth", "human-life-dignity"],
        },
        {
          slug: "ai-ethics-work-war",
          title: "AI Ethics: Work, Truth and War",
          level: "advanced",
          intro:
            "The Church's teaching on AI ethics applies its social doctrine to a new technology. John Paul II wrote in Laborem Exercens (1981) that technology can be the ally of work and can also almost become its enemy, by displacing workers or reducing them to servants of the machine (5). Antiqua et Nova warns that AI can deskill workers and subject them to surveillance, and that replacing rather than complementing workers risks 'disproportionate benefit for the few' (67–68). The Rome Call for AI Ethics (2020), signed by the Pontifical Academy for Life with technology companies and others, proposes principles of transparency, inclusion, responsibility, impartiality, reliability and security. Pope Francis's 2024 World Day of Peace message said that lethal autonomous weapon systems can never be morally responsible subjects, and at the G7 in 2024 he insisted on proper human control over the choices made by AI programs. Magnifica Humanitas treats truth, work and freedom as the areas in which digital transformation has its most concrete consequences (131).",
          why: "AI's effects on employment, information and war are already real. Catholic social teaching offers principles, not ready-made policies, for judging them.",
          outcomes: [
            "How the principles of human dignity, the common good and the priority of labor apply to AI",
            "The Church's concerns about autonomous weapons, surveillance and misinformation",
            "The status of the Rome Call and other statements",
            "Which questions are matters of principle and which are prudential",
          ],
          teaching:
            "Church teaching: the person is the subject of work and has priority over capital and technology (Laborem Exercens); science and technology must serve the person and the common good (Catechism 2293–2294). The call for a ban on lethal autonomous weapons is a papal moral judgment; how to regulate AI, which labor policies to adopt, and how to balance innovation and safety are prudential judgments on which Catholics may disagree. The Rome Call is a statement of commitment with non-Church signatories, not magisterial teaching.",
          resources: [
            { id: "st-antiqua-et-nova", role: "start", section: "Paragraphs 67–68 and 100", reviewed: "sections" },
            { id: "laborem-exercens", role: "core", section: "Paragraph 5", reviewed: "sections" },
            { id: "st-wdp-2024", role: "primary", section: "Lethal autonomous weapon systems", reviewed: "sections" },
            { id: "st-francis-g7-2024", role: "primary", section: "Proper human control", reviewed: "sections" },
            { id: "st-rome-call-2020", role: "primary", reviewed: "sections" },
            { id: "st-magnifica-humanitas", role: "further", section: "Chapter 4 (paragraph 131 onward): truth, work, freedom", reviewed: "sections" },
            { id: "st-ccc-science-research", role: "further", section: "Paragraphs 2293–2294", reviewed: "sections" },
          ],
          related: ["what-is-catholic-social-teaching", "human-life-dignity"],
        },
        {
          slug: "transhumanism-and-enhancement",
          title: "Transhumanism, Enhancement and Biotechnology",
          level: "advanced",
          intro:
            "Transhumanists propose using technology, genetic engineering, drugs, implants and AI, to overcome the limits of the human condition, including ageing and death. Nick Bostrom argues that enhanced 'posthumans' could have dignity and that enhancement is a natural extension of medicine and education. Critics argue that it threatens equality, solidarity and the acceptance of human limits. Philosophers distinguish therapy, which restores normal function, from enhancement, which goes beyond it, though the line is contested. Magnifica Humanitas describes transhumanism and posthumanism as an 'archipelago' of views sharing the central role of technology and the aspiration to transcend human limits (115–116), recognizes in them a yearning for a fuller life less exposed to suffering, and answers that the Incarnation opens a different path (232). Dignitas Personae (2008) judged that genetic engineering for purposes other than medical treatment raises grave ethical problems (27).",
          why: "Biotechnology is making enhancement a practical question. Transhumanism is also a worldview with its own promise of salvation, which Christians need to understand fairly.",
          outcomes: [
            "What transhumanism and posthumanism propose, in their advocates' words",
            "The therapy–enhancement distinction and its difficulties",
            "The Church's response in Dignitas Personae and Magnifica Humanitas",
          ],
          teaching:
            "Church teaching: genetic interventions for therapy can be legitimate; non-therapeutic genetic engineering, especially of the germ line, and eugenic projects are rejected (Dignitas Personae 25–27). Magnifica Humanitas is an encyclical; its assessment of transhumanist currents is papal teaching on the person, not a scientific forecast. Whether particular enhancements will ever be technically possible is uncertain and should not be presented as fact; judgments about specific technologies and regulations are often prudential.",
          resources: [
            { id: "st-magnifica-humanitas", role: "start", section: "Paragraphs 115–116 and 232", reviewed: "sections" },
            { id: "st-dignitas-personae", role: "core", section: "Paragraph 27", reviewed: "sections" },
            { id: "st-bostrom-posthuman-dignity", role: "primary", why: "The transhumanist case in its own words." },
            { id: "st-sep-enhancement", role: "primary" },
            { id: "st-ccc-science-research", role: "further", section: "Paragraphs 2292–2296" },
          ],
          related: ["human-life-dignity", "why-did-god-create-us"],
        },
      ],
    },
  ],
};
