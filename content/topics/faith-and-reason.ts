// Learn › Faith and Reason: the existence of God, faith and science, and evolution.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const faithAndReason: Topic[] = [
  {
    slug: "what-is-truth",
    core: 2,
    title: "What Is Truth?",
    question: "What is truth, and how can we know it?",
    alsoKnownAs: ["Objective truth", "Faith and reason", "Relativism"],
    category: "faith-and-reason",
    keywords: ["what is truth", "truth", "objective truth", "subjective", "is truth relative", "moral relativism", "relativism", "can we know the truth", "how do I know what is true", "faith and reason", "religious truth claims", "how to investigate religion", "Pilate"],
    summary:
      "Truth is what is actually so: what we think or say is true when it matches reality. Catholics hold that truth is objective, not merely personal opinion, and that human beings can really know it, through reason and experience, and more fully through what God has revealed. Christians believe that truth is finally a person, Jesus Christ. Anyone can investigate these claims honestly, with an open mind and a willingness to follow the evidence.",
    explanation: [
      "What truth means (philosophy): St. Thomas Aquinas gave a classic definition: “truth is defined by the conformity of intellect and thing” (Summa Theologiae I, q. 16, a. 2). A statement is true when it says of what is that it is. Whether a bridge will bear a truck depends on the bridge, not on how we feel about it. This is a point of ordinary reasoning that anyone can test, believer or not.",
      "Objective truth and opinion: some things are matters of taste, like a favorite song. Others are matters of fact, like whether a medicine works. The Church holds that the great questions of life belong to the second kind: whether God exists, who Jesus was, and whether an act is just are questions with real answers, even when people disagree. Disagreement shows that a question is hard, not that it has no answer.",
      "Can we know truth? We know many truths with real certainty, through our senses, reasoning, and trustworthy testimony, even though we never know everything. The Church teaches that every person is “impelled by their nature and bound by a moral obligation to seek the truth, especially religious truth” (CCC 2467), and that human reason can come to know God's existence from the created world (CCC 31–36).",
      "Faith and reason: faith is not believing against reason. Pope John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio, opening). Because the same God gives both, “God cannot deny himself, nor can truth ever contradict truth” (CCC 159). Reason can establish some truths, such as that God exists; revelation adds truths reason could never reach on its own, such as the Trinity (CCC 50, 237).",
      "Moral relativism: relativism holds that there is no truth binding on everyone, especially about right and wrong. Philosophers often point out two problems: the claim that no truth binds everyone is itself offered as true for everyone, and if morality is only opinion, we cannot say that ending slavery was moral progress rather than mere change. In 2005, the future Pope Benedict XVI warned against a “dictatorship of relativism”, in which nothing is recognized as certain and the only final measure is the self and its desires (Homily at the Mass for the Election of the Roman Pontiff). The Church's alternative is not coercion: truth is to be proposed, never forced, because “nobody is to be forced to embrace the faith against his will” (CCC 160).",
      "Jesus Christ, the truth (revealed faith): Christianity makes a striking claim: truth is not only a set of correct statements but a person. Jesus called himself the way, the truth, and the life (John 14:6). On trial, he told Pilate that he had come into the world to bear witness to the truth, and Pilate answered with his famous question, asking what truth is (John 18:37–38). The Church teaches that “in Jesus Christ, the whole of God's truth has been made manifest” (CCC 2466). St. Augustine wrote that the happy life everyone longs for “is joy in the truth,” and he found that truth in God (Confessions X.23). These are claims of faith, offered for investigation, not assumptions you must accept in advance.",
      "Philosophy and revelation: the first points above (what truth is, whether we can know it, and the problems with relativism) are philosophical reasoning open to everyone. That God has revealed himself, and that Jesus is the truth, are matters of Christian faith. The Church holds that faith is reasonable, supported by signs and evidence, yet rests finally on trust in God who reveals (CCC 156).",
      "How to investigate honestly (practical suggestions): be honest about what you hope is true; look at the strongest version of each position, including the objections; read primary sources, not only summaries; weigh the evidence (philosophical arguments about God, the historical sources about Jesus, the Resurrection, and how well a worldview fits human experience); talk with people who hold the views you are examining; and, if you are open to it, ask God to show you the truth. Good places to begin here are Does God exist?, Did Jesus really exist?, Did Jesus really rise from the dead?, and the Common Questions & Objections section.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "31–35", url: ccc("__PA") },
        { paragraphs: "36", url: ccc("__PB") },
        { paragraphs: "50", url: ccc("__PE") },
        { paragraphs: "156–160", url: ccc("__PX") },
        { paragraphs: "237", url: ccc("__P17") },
        { paragraphs: "2465–2470", url: ccc("__P8I") },
      ],
      scripture: [
        { passage: "John 14:1–7", url: bible("john/14") },
        { passage: "John 18:33–38", url: bible("john/18") },
        { passage: "John 8:31–32", url: bible("john/8") },
        { passage: "Romans 1:19–20", url: bible("romans/1") },
      ],
      documents: ["fides-et-ratio"],
    },
    resources: ["aquinas-summa-i-q16", "augustine-confessions-10", "ratzinger-homily-2005", "video-schmitz-real-truth", "video-horn-moral-relativism", "video-ti-non-contradiction", "video-ti-what-is-truth"],
    related: ["what-is-faith", "does-god-exist", "divine-revelation", "who-is-jesus", "faith-and-science", "did-jesus-exist"],
  },
  {
    slug: "does-god-exist",
    core: 2,
    title: "Does God Exist?",
    question: "Does God exist?",
    alsoKnownAs: ["Arguments for God", "Natural theology", "The Five Ways", "Cosmological argument"],
    category: "faith-and-reason",
    keywords: ["does God exist", "is there a God", "proof of God", "arguments for God", "cosmological argument", "contingency", "first cause", "Five Ways", "Aquinas", "natural theology", "atheism", "agnosticism", "who made God", "moral argument", "why believe in God", "is God real"],
    summary:
      "The Catholic Church teaches that God's existence can be known with certainty by human reason from the created world, and it offers what the Catechism calls not scientific proofs but “converging and convincing arguments.” Philosophers continue to debate these arguments, and many thoughtful people are not persuaded by them. Faith in God also rests on his revelation, above all in Jesus Christ.",
    explanation: [
      "What the Church teaches: the First Vatican Council taught that God “can be known with certainty from the created world by the natural light of human reason” (CCC 36, drawing on Dei Filius 2). St. Paul writes that God's invisible qualities, his eternal power and divine nature, can be clearly seen and understood through the things he has made (Romans 1:20).",
      "Not laboratory proofs: these are proofs “not in the sense of proofs in the natural sciences, but rather in the sense of ‘converging and convincing arguments’” (CCC 31). They are philosophical arguments about why anything exists at all, not scientific experiments or measurements.",
      "Arguments from the world: “starting from movement, becoming, contingency, and the world's order and beauty, one can come to a knowledge of God” (CCC 32). These are cosmological arguments: they reason from the fact that the things around us are changing and dependent, and could have not existed, to a first cause that depends on nothing. St. Thomas Aquinas set out five “ways,” beginning with change: nothing passes from potential to actual except by something already actual (Summa Theologiae I, q. 2, a. 3). Bishop Robert Barron regards the argument from contingency as the most fundamental. We, a tree, even the solar system all depend on other things in order to exist, and explaining dependent things only by other dependent things never completes the explanation. So there must finally be a reality whose very nature is to exist, which is what the Catholic tradition, following Aquinas, means by God. On this view God is not one cause competing with others inside the universe but the ground of the existence of everything, which is why the sciences, which study things within the universe, could never rule him out [cite:barron-sciences-never-disprove-god]. Not every philosopher accepts that an endless chain of dependent causes is impossible; see the objections below.",
      "The First Way, step by step: Aquinas begins from something no one doubts: things change. (1) To change is to go from what something could be to what it actually is, as cold water that could be hot becomes hot. Philosophers call these potential and act. (2) Nothing gives itself what it does not yet have, so whatever changes is changed by something else that is already actual in the relevant way: the water is heated by the fire. (3) If that changer is itself being changed while it acts, it too depends on another here and now. (4) This series of changers cannot go on without end, because every member only passes on a power it does not have of itself; Aquinas's example is a staff that moves something only because a hand moves the staff. (5) So there must be a first changer that is not itself changed by anything: pure actuality, with no unrealized potential, “and this everyone understands to be God” (Summa Theologiae I, q. 2, a. 3). The argument is philosophical: its premises come from ordinary experience and its steps from reasoning, not from Scripture or from a scientific experiment.",
      "Two kinds of series: the fourth step is easily misunderstood. Aquinas is not mainly reasoning back through time, from today to the beginning of the universe. Philosophers distinguish a series in time, such as grandparent, parent and child, where the child goes on living after the parent dies, from an essentially ordered series, in which each member acts only while it is being acted on, as the hand moves the staff that moves the stone. Aquinas himself held that an endless series of the first kind cannot be ruled out by reason: he believed by faith that the world had a beginning, and wrote that “by no demonstration can it be proved” (Summa Theologiae I, q. 46, a. 2). What he denies is an endless series of the second kind. A chain made only of borrowed power, however long, explains nothing unless something has that power without borrowing it. Nor does he claim that everything needs a cause: only what changes, or what depends on something else in order to exist.",
      "What the arguments show, and what they do not: if they succeed, arguments like these reach a first cause that is unchanging, depends on nothing and is the source of everything else. Aquinas then spends further questions arguing that such a being must be simple, perfect, good, infinite, eternal and one (Summa Theologiae I, qq. 3–11). The arguments do not show that God is Father, Son and Holy Spirit, that he became man, or that he forgives sins. Those truths are known only because God has revealed them. Aquinas calls what reason can prove about God “preambles to the articles” of faith, not the faith itself (Summa Theologiae I, q. 2, a. 2), and he warns that whoever tries to prove the Trinity by natural reason “derogates from faith” (I, q. 32, a. 1). Nor are these scientific results. Science studies how things in the world change; these arguments ask why there is anything that changes and exists at all, which every experiment takes for granted.",
      "Arguments from the person: our openness to truth and beauty, our sense of moral goodness, our freedom and conscience, and our longing for the infinite also lead people to ask about God (CCC 33). One version is the argument from desire: natural desires, such as hunger or thirst, correspond to something real that can satisfy them, and every person longs for a complete happiness that nothing in this world can give; so, the argument concludes, something real must answer that longing, and this is what people call God. Bishop Barron defends it against the charge of wishful thinking by distinguishing natural desires from invented ones, like the wish to fly [cite:barron-argument-from-desire].",
      "Wisdom 13 in context: the Book of Wisdom, written in Greek by a Jewish author, probably in Alexandria, about fifty years before Christ according to the introduction in the NABRE (older scholarship proposed earlier dates; the exact date is debated), criticizes people who admired fire, wind, the stars and the sea and took them for gods. Seeing the beauty of created things, they should have recognized the one who made them: from the greatness and beauty of creatures, the author says, their Creator is seen by analogy (Wisdom 13:5). The author even says their fault is less than others', because they were seeking God (Wisdom 13:6), yet they should have found the Lord of these things (Wisdom 13:9). It is a Jewish argument against idolatry, not a philosophical treatise, but it shows that Scripture itself expects creation to point beyond itself.",
      "Romans 1 in context: St. Paul's words that God's eternal power and divinity can be perceived in what he has made (Romans 1:19–20) open an argument that runs through the first chapters of Romans: Gentiles and Jews alike have sinned and need the Gospel (Romans 3:23). People are without excuse, Paul says, because they knew God yet did not honor him, and turned to images instead (Romans 1:20–23); the passage closely echoes Wisdom 13. The First Vatican Council drew on these words when it taught that God can be known by reason (CCC 36). Paul is not setting out a proof, and he speaks of humanity as a whole; he is not passing judgment on any individual who doubts.",
      "Reason and faith: the world and the person point to “a reality which is the first cause and final end of all things” (CCC 34). Such arguments “can predispose one to faith,” but to know God personally we rely on his revelation (CCC 35). The Church also recognizes that in our actual condition people meet “many difficulties in coming to know God by the light of reason alone” (CCC 37).",
      "Atheism and agnosticism are not a single position, and the arguments for God are disputed among philosophers. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "31–35", url: ccc("__PA") },
        { paragraphs: "36–37", url: ccc("__PB") },
      ],
      scripture: [
        {
          passage: "Romans 1:19–20",
          url: bible("romans/1"),
          note: "Part of Paul's argument that all people, Gentiles and Jews, need the Gospel. He says God's power and divinity can be perceived in creation, so those who turned to idols are without excuse. The First Vatican Council drew on it for its teaching on reason (CCC 36).",
        },
        {
          passage: "Wisdom 13:1–9",
          url: bible("wisdom/13"),
          note: "A Jewish critique of nature worship, written in Greek, probably in Alexandria, about fifty years before Christ: from the greatness and beauty of creatures their Creator is seen by analogy. Paul's words in Romans 1 echo it.",
        },
        {
          passage: "Acts 17:22–28",
          url: bible("acts/17"),
          note: "Paul in Athens, as Luke tells it, starts from the Athenians' own altar to an unknown god and their own poets, and argues that the Creator is near to everyone. A model of reasoning with people who do not share the Bible.",
        },
        {
          passage: "Psalm 19:2–5",
          url: bible("psalms/19"),
          note: "A hymn: the heavens declare the glory of God. Poetry and praise, not an argument, but it expresses the biblical conviction that creation speaks of its Maker.",
        },
      ],
      documents: ["vatican-i-dei-filius", "fides-et-ratio"],
    },
    resources: ["aquinas-summa-i-q2", "aquinas-summa-i-q32", "sep-cosmological", "kreeft-can-you-prove-god", "barron-sciences-never-disprove-god", "barron-argument-from-desire", "video-barron-why-believe-in-god", "video-ascension-prove-god-exists", "video-ti-five-ways", "video-barron-scientism-god"],
    related: ["problem-of-evil", "who-is-god", "faith-and-science", "creation", "what-is-truth", "thomas-aquinas"],
    debate: {
      catholicPosition: {
        summary:
          "God, the first principle and last end of all things, can be known with certainty from the created world by the natural light of human reason (First Vatican Council; CCC 36). The arguments for God are philosophical, not empirical experiments, and they can prepare the way for faith, which rests on God's revelation (CCC 31, 35).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "In philosophy, atheism usually means the claim that God does not exist. The Stanford Encyclopedia of Philosophy distinguishes global atheism, which denies that any God exists, from local atheism, which denies a particular concept of God, such as the all-powerful, all-knowing, perfectly good Creator of classical theism. Atheist philosophers argue, for example, that the evil in the world makes such a God improbable, or that theism starts with a low probability compared with simpler naturalistic explanations.",
          variations:
            "Atheism is not one position. In a looser, psychological sense, an atheist is simply someone who lacks belief in God; in philosophy the word usually means affirming that God does not exist.",
          arguments: [
            {
              id: "who-made-god",
              claim: "If everything needs a cause, what caused God?",
              response:
                "The cosmological arguments do not claim that everything needs a cause, but that whatever is changeable or dependent, and could have not existed, depends on something else. Their conclusion is a reality that is not dependent, “Being itself, which alone is without origin or end” (CCC 34). Whether the reasoning succeeds is debated among philosophers.",
              authority: "apologetic-argument",
              reply: { objection: "Then why stop at God? If the universe could simply exist without depending on anything, the step to God adds nothing.", response: "The argument does not assume that the universe needs a cause because it is large or old, but because each thing in it has an existence it does not own: it could fail to exist, and it depends now on other things. Something whose existence depends on nothing would have to be different in kind, not one more link in the chain. Whether the universe as a whole could be that kind of reality is the real point of dispute, and philosophers such as Bertrand Russell held that the universe is simply there and needs no explanation." },
              standing: "The question “What caused God?” misreads the argument, which is about dependent things, not about everything. What the argument then establishes, and whether a necessary reality must be personal and good, is debated among philosophers. Catholics hold that reason can know God from the world (CCC 36), while granting that many thoughtful people are not persuaded by these arguments.",
              ask: ["Who made God","Who created God","If God made everything who made God"],
            },
            {
              id: "infinite-regress",
              claim: "An endless chain of causes needs no first cause: each link is explained by the one before it.",
              response:
                "Aquinas agreed that reason cannot rule out an endless series in time (Summa Theologiae I, q. 46, a. 2). His argument concerns causes acting here and now, each of which acts only because another is acting on it, like a hand moving a staff. Such a chain, however long, has no power of its own unless something has that power without receiving it. Critics, following David Hume, reply that once the cause of each member of a series has been given, the whole is “sufficiently explained in explaining the cause of the parts” (Dialogues Concerning Natural Religion, Part IX). Thomists answer that this holds for a series in time but not for a chain of causes acting here and now; the debate continues among philosophers.",
              authority: "apologetic-argument",
              standing: "This is a live debate in philosophy, not a settled proof either way. The Thomist distinction between a series in time and a chain of causes acting now is widely discussed; critics answer that the whole needs no explanation beyond its parts. The argument establishes at most a first cause that does not receive its existence; that this cause is the God of the Bible is a further step that Catholics take with revelation.",
            },
            {
              id: "science-explains-it",
              claim: "Science can explain the universe without God.",
              response:
                "Science explains how natural things act and develop. The arguments for God ask a different question: why anything exists and continues to exist at all (CCC 31–34). The Church teaches that methodical research in every field “can never conflict with the faith” (CCC 159). A scientific account of a process does not answer why there is a world to explain.",
              authority: "apologetic-argument",
              reply: { objection: "Asking why anything exists at all assumes there must be an answer. The universe could simply be a brute fact.", response: "That is a possible position, and some philosophers hold it. Catholics reply that we do not normally accept brute facts: science itself proceeds on the expectation that things have explanations, and it would be strange to drop that expectation only for the existence of everything. The classical arguments ask what could explain why things that need not exist exist at all, and conclude that the explanation must be something that does not itself depend on anything else, which is what believers mean by God (CCC 31–34)." },
              standing: "Whether the universe needs an explanation beyond itself is one of the basic disagreements between theists and atheists, and serious philosophers hold each view. Science does not settle it, because the question is why there are things and laws at all, not how they behave.",
              ask: ["Science disproves God","Science explains everything"],
            },
            {
              id: "evidence-from-evil",
              claim: "The amount of evil and suffering in the world makes a good and all-powerful God unlikely.",
              response:
                "The Church takes this question with full seriousness: “no quick answer will suffice,” and “only Christian faith as a whole constitutes the answer” (CCC 309). It is treated at length in “Why does God allow suffering?”",
              authority: "doctrine",
            },
          ],
          sources: ["sep-atheism-agnosticism"],
        },
        {
          tradition: "agnosticism",
          position:
            "Agnostics hold that neither theism nor atheism is known to be true. The word was coined by the biologist T. H. Huxley, who described agnostics as those who confess themselves “hopelessly ignorant” about matters on which metaphysicians and theologians “dogmatise with the utmost confidence.” One modest form of agnosticism argues that there is no firm basis for judging either theism or atheism more probable than the other.",
          variations:
            "The Stanford Encyclopedia of Philosophy distinguishes several forms of agnosticism, from the modest view that the question is unresolved to more ambitious claims that it cannot be resolved.",
          arguments: [
            {
              id: "too-balanced",
              claim: "The evidence for and against God is too balanced to justify belief either way.",
              response:
                "The Church holds that reason can reach certainty about God's existence from the world (CCC 36), while acknowledging the real obstacles people meet (CCC 37). Faith goes further, resting on God who reveals himself, yet it is “in accordance with reason,” supported by signs such as Christ's miracles and the Church's life (CCC 156).",
              authority: "doctrine",
            },
            {
              id: "reason-cannot-know",
              claim: "Human reason cannot know anything beyond what we experience.",
              response:
                "Catholics hold that reason, starting from experience, can reach truths beyond it, as every philosophy of causes attempts to do. St. John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio, opening).",
              authority: "apologetic-argument",
            },
          ],
          sources: ["sep-atheism-agnosticism"],
        },
      ],
    },
  },
  {
    slug: "faith-and-science",
    core: 1,
    title: "Faith and Science",
    question: "Are faith and science in conflict?",
    alsoKnownAs: ["Science and religion", "Faith and reason"],
    category: "faith-and-reason",
    keywords: ["faith and science", "science and religion", "conflict between science and religion", "Galileo", "scientism", "naturalism", "can a scientist believe in God", "Big Bang", "Catholic scientists", "truth cannot contradict truth"],
    summary:
      "No. The Catholic Church teaches that faith and reason, including the natural sciences, come from the same God and cannot truly contradict each other. Science studies the natural world by observation and experiment; faith concerns God's revelation and the ultimate meaning of things. Real conflicts arise when one oversteps its own method, for example when Scripture is read as a science textbook, or when science is treated as the only source of knowledge.",
    explanation: [
      "Truth cannot contradict truth: “Though faith is above reason, there can never be any real discrepancy between faith and reason. Since the same God who reveals mysteries and infuses faith has bestowed the light of reason on the human mind, God cannot deny himself, nor can truth ever contradict truth” (CCC 159).",
      "Freedom of research: methodical research in all branches of knowledge, “provided it is carried out in a truly scientific manner and does not override moral laws, can never conflict with the faith” (CCC 159). St. John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio).",
      "Three different things: scientific findings come from observation and experiment; philosophical naturalism is the further claim that nature is all there is, which philosophers distinguish from science's method of looking for natural explanations; theology reflects on what God has revealed. Confusing them causes many apparent conflicts.",
      "History: the idea of a permanent war between science and religion relies heavily on the trial of Galileo and the reception of Darwin's theory. Most scholars in the field of science and religion now regard that “conflict model” as a superficial and one-sided reading of the history (Stanford Encyclopedia of Philosophy).",
      "God is not one cause among others: Bishop Robert Barron argues that the sciences can never rule God out, because God is not a thing within the universe competing with natural causes but the ground of the existence of everything [cite:barron-sciences-never-disprove-god]. A priest can also be a pioneering scientist: the Belgian priest and cosmologist Georges Lemaître, a member of the Pontifical Academy of Sciences, predicted in 1927 the relation between galaxies' distances and their speeds of recession that is the observational basis for an expanding universe. In 2018 the International Astronomical Union recommended renaming the Hubble law the Hubble–Lemaître law; the historian Helge Kragh, who agrees on Lemaître's 1927 priority, criticized the resolution's historical reasoning (Kragh, 2018).",
      "Some people see a conflict between faith and science. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "159", url: ccc("__PX") },
        { paragraphs: "283–284", url: ccc("__P19") },
      ],
      scripture: [
        { passage: "Psalm 19:2–5", url: bible("psalms/19") },
        { passage: "Wisdom 13:1–5", url: bible("wisdom/13") },
      ],
      documents: ["fides-et-ratio", "vatican-i-dei-filius"],
    },
    resources: ["sep-religion-science", "baglow-fake-conflict", "barron-sciences-never-disprove-god", "pas-lemaitre", "kragh-hubble-lemaitre", "video-ti-faith-science-wisdom", "video-barron-science-opposed-faith"],
    related: ["creation-and-evolution", "creation", "does-god-exist", "what-is-the-bible", "what-is-truth"],
    debate: {
      catholicPosition: {
        summary:
          "Faith and reason come from the same God, so there can never be a real contradiction between them; methodical scientific research carried out honestly “can never conflict with the faith” (CCC 159; First Vatican Council, Dei Filius 4).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "Some atheists hold that science and religion are in principled conflict: scientific explanation leaves no room for God, and the success of science supports philosophical naturalism, the view that nature is all there is. The Stanford Encyclopedia of Philosophy notes that some philosophers argue that the success of methodological naturalism is evidence for ontological naturalism, and that the conflict model draws heavily on the Galileo affair and the reception of Darwinism.",
          variations:
            "Not all atheists hold the conflict model. The same encyclopedia reports that it is at present a minority position among scholars of science and religion.",
          arguments: [
            {
              id: "god-of-the-gaps",
              claim: "Science keeps replacing religious explanations, so eventually it will explain everything.",
              response:
                "Catholics welcome scientific explanations of natural processes; faith does not depend on gaps in science. A 2004 study of the International Theological Commission warns against inserting divine action to fill “gaps” in scientific understanding (Communion and Stewardship 70). The claim that nothing exists beyond nature is a philosophical position, not a scientific finding.",
              authority: "apologetic-argument",
            },
            {
              id: "galileo",
              claim: "The Church opposed science, as the Galileo affair shows.",
              response:
                "The Galileo affair is a real episode of conflict, but historians caution against treating it as typical. The Church teaches today that honest research “can never conflict with the faith” (CCC 159) and that scientific discoveries “invite us to even greater admiration for the greatness of the Creator” (CCC 283).",
              authority: "apologetic-argument",
            },
          ],
          sources: ["sep-religion-science", "sep-naturalism"],
        },
      ],
    },
  },
  {
    slug: "creation-and-evolution",
    core: 2,
    title: "Creation and Evolution",
    question: "Can Catholics accept evolution?",
    alsoKnownAs: ["Humani Generis", "Evolution and the Church"],
    category: "faith-and-reason",
    keywords: ["evolution", "can Catholics believe in evolution", "Darwin", "natural selection", "common descent", "human evolution", "Adam and Eve", "human soul", "Humani Generis", "young earth", "creationism", "intelligent design"],
    summary:
      "Yes. The Catholic Church does not forbid accepting scientific accounts of evolution, including the development of the human body from earlier forms of life, provided that God is acknowledged as Creator, that each human soul is created directly by God, and that the doctrine of original sin is upheld. Evolution as a scientific theory is different from the philosophical claim that the universe has no Creator.",
    explanation: [
      "What science finds: the Smithsonian's Human Origins Program explains that “scientific evidence shows that the physical and behavioral traits shared by all people originated from apelike ancestors and evolved over a period of approximately six million years.” Many questions remain open, such as how life first began and what came before the earliest moments of the universe.",
      "What the Church teaches: in 1950 Pius XII taught that the Church permits research and discussion on evolution insofar as it concerns the origin of the human body from earlier living matter, while the Catholic faith requires us to hold that each soul is created directly by God (Humani Generis 36). In 1996 St. John Paul II observed that it was remarkable how researchers had come to accept the theory more and more, following discoveries in several fields of knowledge.",
      "The soul and human dignity: “every spiritual soul is created immediately by God” (CCC 366). St. John Paul II taught that theories which treat the mind as a mere by-product of matter cannot be reconciled with the truth about the human person, in whom there is a difference, a leap, in the very order of being.",
      "Reading Genesis: the six days are presented “symbolically” (CCC 337), and Genesis 3 uses “figurative language” while affirming a real first sin at the beginning of human history (CCC 390). Genesis is not a scientific account.",
      "What is settled and what is open: the doctrine of original sin, a real first sin at the beginning of human history whose effects reach all people, is established Catholic teaching (CCC 390, 404). Humani Generis rejected the idea that humanity descends from many first parents, because there was no apparent way to reconcile it with that doctrine (37). How the doctrine relates to current scientific findings about early human populations is a question theologians are still studying. A 2004 study of the International Theological Commission describes the appearance of the first human beings, “whether as individuals or in populations,” as an event not susceptible of a purely natural explanation (Communion and Stewardship 70); it is a commission study, not a magisterial teaching.",
      "Some argue that evolution makes God unnecessary. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "283–284", url: ccc("__P19") },
        { paragraphs: "337", url: ccc("__P1A") },
        { paragraphs: "362–366", url: ccc("__P1B") },
        { paragraphs: "390", url: ccc("__P1C") },
      ],
      scripture: [
        { passage: "Genesis 1–2", url: bible("genesis/1") },
        { passage: "Psalm 104:24–30", url: bible("psalms/104") },
      ],
      documents: ["humani-generis", "jp2-evolution-1996", "itc-communion-stewardship"],
    },
    resources: ["smithsonian-human-evolution", "nasa-universe", "video-ti-adam-and-eve", "video-ti-evolution-creation-man", "video-wofi-evolution-theology"],
    related: ["creation", "original-sin", "faith-and-science", "does-god-exist"],
    debate: {
      catholicPosition: {
        summary:
          "God is the Creator of all that exists and works in and through the causes he has made (CCC 308). The Church permits study of the evolution of the human body while teaching that each human soul is created immediately by God and that original sin must be upheld (Humani Generis 36–37; CCC 366, 390). Evolution as a scientific theory is distinct from materialist philosophies built on it.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "Many atheists hold that evolution by natural selection explains the apparent design of living things without any Creator, and see it as support for philosophical naturalism, the view that nature is all there is and that everything can in principle be explained by natural causes.",
          arguments: [
            {
              id: "evolution-explains-design",
              claim: "Evolution explains the design of living things, so God is unnecessary.",
              response:
                "Catholics distinguish the scientific question of how living things developed from the question of why anything exists and acts at all. God is “the first cause who operates in and through secondary causes” (CCC 308), so a natural explanation of a process does not exclude the Creator. St. John Paul II noted that there are several theories of evolution, interpreted in materialist, reductionist, and spiritualist ways; materialism is a philosophy, not a finding of biology.",
              authority: "doctrine",
            },
            {
              id: "soul-and-evolution",
              claim: "If humans evolved, the soul and human dignity are illusions.",
              response:
                "The Church teaches that each human soul is created directly by God (CCC 366) and that the human person “is not just something, but someone” (CCC 357). St. John Paul II spoke of a difference, a leap, in the very order of being in the human person that biological description alone does not capture.",
              authority: "doctrine",
            },
            {
              id: "first-couple",
              claim: "Original sin requires a single first couple, which modern genetics rules out.",
              response:
                "The doctrine of original sin is established Catholic teaching: a real first sin, freely committed by our first parents at the beginning of human history and described in figurative language in Genesis 3, whose consequences are passed on to all (CCC 390, 402–405). Humani Generis judged that it was not apparent how belief in many first parents could be reconciled with that doctrine (37). What remains open is not the doctrine itself but how it is to be related to scientific findings about early human populations, which theologians continue to study.",
              authority: "doctrine",
            },
          ],
          sources: ["sep-naturalism"],
        },
      ],
    },
  },
];
