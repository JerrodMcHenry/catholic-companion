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
    keywords: ["what is truth", "truth", "objective truth", "subjective", "is truth relative", "moral relativism", "relativism", "can we know the truth", "how do I know what is true", "faith and reason", "religious truth claims", "how to investigate religion", "Pilate", "skepticism", "can we know anything", "true for me", "subjective vs objective"],
    summary:
      "Truth is what is actually so: what we think or say is true when it matches reality. Catholics hold that truth is objective, not merely personal opinion, and that human beings can really know it, through reason and experience, and more fully through what God has revealed. Christians believe that truth is finally a person, Jesus Christ. Anyone can investigate these claims honestly, with an open mind and a willingness to follow the evidence.",
    explanation: [
      "What truth means (philosophy): St. Thomas Aquinas gave a classic definition: “truth is defined by the conformity of intellect and thing” (Summa Theologiae I, q. 16, a. 2). A statement is true when it says of what is that it is. Whether a bridge will bear a truck depends on the bridge, not on how we feel about it. This is a point of ordinary reasoning that anyone can test, believer or not.",
      "Objective truth and opinion: some things are matters of taste, like a favorite song. Others are matters of fact, like whether a medicine works. The Church holds that the great questions of life belong to the second kind: whether God exists, who Jesus was, and whether an act is just are questions with real answers, even when people disagree. Disagreement shows that a question is hard, not that it has no answer.",
      "Can we know truth? We know many truths with real certainty, through our senses, reasoning, and trustworthy testimony, even though we never know everything. The Church teaches that every person is “impelled by their nature and bound by a moral obligation to seek the truth, especially religious truth” (CCC 2467), and that human reason can come to know God's existence from the created world (CCC 31–36).",
      "Preferences and truths, more carefully: “I like coffee” and “coffee contains caffeine” can both be true, but in different ways. The first reports a fact about the speaker; the second states a fact about coffee, true whether anyone likes it or not. Saying that something is “true for me” often blurs this line, confusing what a person believes with what is so. Philosophers also distinguish the observation that people and cultures disagree, which no one denies, from the claim that truth itself varies with the person or culture. Relativism is plausible for some matters, such as taste or etiquette, and Catholics can grant that. Applied to all truth, it undermines itself: the statement that all truth is relative is offered as true for everyone.",
      "Skepticism and the possibility of knowledge: a thoroughgoing skeptic says we cannot know anything. St. Augustine, answering the skeptical Academics of his day, pointed to one thing the doubter cannot doubt: “For if I am deceived, I am” (City of God XI.26). Whoever doubts exists and is thinking. This answer establishes little by itself, and it does not refute every skeptical worry, such as whether the outside world is as it seems. Its point is that knowledge is possible, and that global skepticism cannot be stated without assuming some knowledge. Many philosophers, believers or not, take a moderate view, often called fallibilism: we can be mistaken, yet we know many things without being infallible. The Church holds that reason, rightly used, reaches real truth, and St. John Paul II pointed to “the principles of non-contradiction, finality and causality” as truths that people in every culture implicitly rely on (Fides et Ratio 4).",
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
    resources: ["aquinas-summa-i-q16", "augustine-confessions-10", "ratzinger-homily-2005", "video-schmitz-real-truth", "video-horn-moral-relativism", "video-ti-non-contradiction", "video-ti-what-is-truth", "st-augustine-city-of-god-11"],
    related: ["what-is-faith", "does-god-exist", "divine-revelation", "who-is-jesus", "faith-and-science", "did-jesus-exist"],
  },
  {
    slug: "does-god-exist",
    core: 2,
    title: "Does God Exist?",
    question: "Does God exist?",
    alsoKnownAs: ["Arguments for God", "Natural theology", "The Five Ways", "Cosmological argument"],
    category: "faith-and-reason",
    keywords: ["does God exist", "is there a God", "proof of God", "arguments for God", "cosmological argument", "contingency", "first cause", "Five Ways", "Aquinas", "natural theology", "atheism", "agnosticism", "who made God", "moral argument", "why believe in God", "is God real", "kalam", "kalam cosmological argument", "did the universe have a beginning", "Big Bang and God", "Fourth Way", "argument from desire", "burden of proof", "agnostic", "suspend judgment", "divine hiddenness", "why is God hidden"],
    summary:
      "The Catholic Church teaches that God's existence can be known with certainty by human reason from the created world, and it offers what the Catechism calls not scientific proofs but “converging and convincing arguments.” Philosophers continue to debate these arguments, and many thoughtful people are not persuaded by them. Faith in God also rests on his revelation, above all in Jesus Christ.",
    explanation: [
      "What the Church teaches: the First Vatican Council taught that God “can be known with certainty from the created world by the natural light of human reason” (CCC 36, drawing on Dei Filius 2). St. Paul writes that God's invisible qualities, his eternal power and divine nature, can be clearly seen and understood through the things he has made (Romans 1:20).",
      "Not laboratory proofs: these are proofs “not in the sense of proofs in the natural sciences, but rather in the sense of ‘converging and convincing arguments’” (CCC 31). They are philosophical arguments about why anything exists at all, not scientific experiments or measurements.",
      "Key terms in plain words: natural theology is what reason can know about God without relying on revelation. Something is contingent if it exists but could have failed to exist, like you, a star, or the universe as we find it. A necessary being, in the sense these arguments use, is one that cannot fail to exist and does not receive its existence from anything else. Act and potency are what something actually is and what it can become. Classical theism, the view of Aquinas and of the Church's tradition, holds that God is not a very large or very old being alongside others but Being itself, the source of everything that exists (CCC 34). Many debates about God go wrong because they argue against a god who would be one more thing inside the universe; the Catholic tradition agrees that such a being would not be God.",
      "Kinds of argument: the arguments on this page do not all claim the same thing. Some aim to demonstrate their conclusion, so that whoever grants the premises must grant the conclusion: Aquinas's Five Ways and the argument from contingency are meant in this way. The First Vatican Council teaches that God can be known with certainty by reason, which affirms that such knowledge is possible; it does not guarantee that every formulation of every argument succeeds. Other arguments are cumulative or probabilistic: fine-tuning, the intelligibility of the world and, in many versions, the moral argument ask which explanation best fits the evidence, and their force can be weighed but not compelled. Others are experiential, like the argument from desire, which invites a person to examine their own longing. Treating a probabilistic argument as a proof overstates it; treating a demonstration as a guess misreads it.",
      "Arguments from the world: “starting from movement, becoming, contingency, and the world's order and beauty, one can come to a knowledge of God” (CCC 32). These are cosmological arguments: they reason from the fact that the things around us are changing and dependent, and could have not existed, to a first cause that depends on nothing. St. Thomas Aquinas set out five “ways,” beginning with change: nothing passes from potential to actual except by something already actual (Summa Theologiae I, q. 2, a. 3). Bishop Robert Barron regards the argument from contingency as the most fundamental. We, a tree, even the solar system all depend on other things in order to exist, and explaining dependent things only by other dependent things never completes the explanation. So there must finally be a reality whose very nature is to exist, which is what the Catholic tradition, following Aquinas, means by God. On this view God is not one cause competing with others inside the universe but the ground of the existence of everything, which is why the sciences, which study things within the universe, could never rule him out [cite:barron-sciences-never-disprove-god]. Not every philosopher accepts that an endless chain of dependent causes is impossible; see the objections below.",
      "The First Way, step by step: Aquinas begins from something no one doubts: things change. (1) To change is to go from what something could be to what it actually is, as cold water that could be hot becomes hot. Philosophers call these potential and act. (2) Nothing gives itself what it does not yet have, so whatever changes is changed by something else that is already actual in the relevant way: the water is heated by the fire. (3) If that changer is itself being changed while it acts, it too depends on another here and now. (4) This series of changers cannot go on without end, because every member only passes on a power it does not have of itself; Aquinas's example is a staff that moves something only because a hand moves the staff. (5) So there must be a first changer that is not itself changed by anything: pure actuality, with no unrealized potential, “and this everyone understands to be God” (Summa Theologiae I, q. 2, a. 3). The argument is philosophical: its premises come from ordinary experience and its steps from reasoning, not from Scripture or from a scientific experiment.",
      "Two kinds of series: the fourth step is easily misunderstood. Aquinas is not mainly reasoning back through time, from today to the beginning of the universe. Philosophers distinguish a series in time, such as grandparent, parent and child, where the child goes on living after the parent dies, from an essentially ordered series, in which each member acts only while it is being acted on, as the hand moves the staff that moves the stone. Aquinas himself held that an endless series of the first kind cannot be ruled out by reason: he believed by faith that the world had a beginning, and wrote that “by no demonstration can it be proved” (Summa Theologiae I, q. 46, a. 2). What he denies is an endless series of the second kind. A chain made only of borrowed power, however long, explains nothing unless something has that power without borrowing it. Nor does he claim that everything needs a cause: only what changes, or what depends on something else in order to exist.",
      "The Five Ways at a glance: Aquinas gives five short arguments, each starting from a different feature of the world that anyone can observe (Summa Theologiae I, q. 2, a. 3). The first starts from change; the second from efficient causes, things that bring others about and are themselves brought about; the third from possibility and necessity: if every being could fail to exist, he argues, at some time nothing would have existed and nothing would exist now (a step critics question, which is why the modern version below is stated differently), so “not all beings are merely possible, but there must exist something the existence of which is necessary.” The fourth starts from the degrees of goodness, truth and nobility we find in things. The fifth starts from the way natural things that lack intelligence act regularly toward an end, and concludes that “some intelligent being exists by whom all natural things are directed to their end.” Each ends at a first cause, and each conclusion is only a beginning: in the questions that follow, Aquinas argues for what that cause must be like. The Five Ways are compressed summaries written for students of theology and use terms from Aristotle's philosophy, so they are best read with an introduction, such as the Aquinas 101 videos listed below.",
      "The argument from contingency, premise by premise: a common modern form, drawing on Aquinas's Third Way and on the philosopher Leibniz, runs like this. (1) Some things exist that could have failed to exist; they are contingent. (2) Whatever is contingent has the explanation of its existence in something else, since nothing contingent explains its own existence. (3) That explanation cannot consist only of further contingent things: a collection of things that each borrow their existence, however large, still leaves unexplained why there is anything at all. (4) So there is at least one necessary being, which exists of itself and explains the existence of the rest. Premise 1 is not in dispute. Premise 2 is a modest form of what philosophers call the principle of sufficient reason: we expect contingent things to have explanations everywhere else, in science and in ordinary life, and defenders ask why the existence of contingent things as a whole should be the one exception. Premise 3 is where the real debate lies. David Hume held that once each part of a series is explained, the whole needs no further explanation, and Bertrand Russell that the universe may simply be there, a brute fact; other critics argue that a strong principle of sufficient reason would make everything necessary. Defenders reply that the argument needs only the modest principle, for contingent things, and that the sum of contingent things is itself contingent. This is the argument Bishop Barron regards as most fundamental (above). Philosophers continue to debate it [cite:sep-cosmological].",
      "The Fourth Way, explained: “The fourth way is taken from the gradation to be found in things” (Summa Theologiae I, q. 2, a. 3). Things are more or less good, true and noble, and Aquinas argues that such degrees are measured by, and depend on, something that has these perfections without limit, adding that “those things that are greatest in truth are greatest in being, as it is written in Metaph. ii.” He concludes that there is something which is the cause of the being, goodness and every other perfection of all things. The foundation is the idea of participation: a thing that has a perfection only in a limited degree has received it, rather than being that perfection itself, and what is received points to a source. Four misunderstandings are common. The argument does not apply to every quality that comes in degrees, such as size or temperature, which could have no maximum; it concerns perfections such as being, goodness and truth, which imply no limit in themselves. Aquinas's illustration, “as fire, which is the maximum heat, is the cause of all hot things,” reflects Aristotle's physics; it is an example, and the argument does not depend on it. It is not the ontological argument, which reasons from the idea of a greatest being: it starts from degrees really found in things. And it is not about personal rankings of value. Critics reply that comparing degrees requires only a standard of comparison, not a really existing maximum. The Fourth Way is the hardest of the five to present on its own, because it depends on the wider metaphysics of participation that Aquinas inherited from Augustine and the Platonic tradition.",
      "The kalam argument: a different argument starts from the beginning of the universe: (1) whatever begins to exist has a cause; (2) the universe began to exist; (3) so the universe has a cause. It takes its name from the kalam tradition of medieval Islamic theology, where al-Ghazali defended it, and the philosopher William Lane Craig has developed it in our time. The second premise is defended philosophically, on the ground that an actually infinite series of past events could not have been completed or would lead to absurdities, and scientifically, from the evidence for the Big Bang and a 2003 theorem by Arvind Borde, Alan Guth and Alexander Vilenkin, which shows that a universe that has been inflating cannot be extended indefinitely into the past [cite:bgv-inflationary-past]. Its authors conclude that inflation needs other physics to describe its past boundary; cosmologists disagree about whether some models avoid an absolute beginning, and modern cosmology does not conclusively prove that the universe came from nothing. Catholics should not claim that it does. Trent Horn, who defends a finite past, argues that some familiar defenses need repair: the scientific case is more speculative than it is often presented, and the trouble with an infinite past lies in the contradictions it would make possible, not in the bare idea of an infinite past [cite:horn-craig-mistake]. Critics reply that the first premise is learned from things inside the universe and may not apply to the universe as a whole, and that nothing can cause the beginning of time; Horn answers the second objection by arguing that a cause can act at the same moment as its effect, so God can cause the universe to begin at the first moment of time [cite:ca-horn-god-created-universe]. The difference from Aquinas matters. The kalam argument depends on the universe having a beginning; Aquinas's arguments do not, because he held that reason cannot prove a beginning (Summa Theologiae I, q. 46, a. 2) and argued from what things need here and now in order to change and to exist. The Church believes that God “by his almighty power at the beginning of time created from nothing both spiritual and corporeal creatures” (Fourth Lateran Council, 1215), and a Catholic can hold that truth of faith without staking it on any one argument or cosmological model.",
      "Order and intelligibility: the Fifth Way is often confused with the design argument made famous by William Paley, who compared living things to a watch. Aquinas starts from something more basic: natural things, even those without minds, act in regular, directed ways, as fire heats and an acorn grows into an oak, not into a fish, and this directedness needs explaining however science traces the processes involved. Evolution does not answer this argument, because evolution itself depends on stable natural laws. A related consideration is that the world is intelligible: it has a rational structure that minds can grasp, often in mathematics developed long before anyone applied it to nature. The physicist Eugene Wigner, who was not making an argument for God, called the effectiveness of mathematics in physics something close to mysterious [cite:wigner-unreasonable-effectiveness]. Christians see here a sign that the world comes from a Mind and that our minds are made to know it, since God creates through wisdom and his creation is ordered (CCC 32, 299). Naturalists reply that evolution explains why our minds track the world well enough to survive, and that only a universe we could understand would contain anyone asking the question. Intelligibility is best offered as a fact that fits a created world well, not as a stand-alone proof.",
      "Fine-tuning, and how to weigh it: physicists have found that several features of the universe, such as the strength of gravity relative to the other forces and the value of the cosmological constant, appear to lie within narrow ranges that allow life, compared with the ranges that seem physically possible; how narrow, and how such ranges should be measured, is debated [cite:sep-fine-tuning]. The argument asks whether this is best explained by physical necessity, by chance or by design, and concludes for design. Trent Horn stresses that “fine-tuned” here is a technical description of a narrow life-permitting range, not a claim that the universe is ideal for life; most of the universe is hostile to life, and the argument does not deny it [cite:ca-horn-fine-tuning]. The replies are serious: a deeper physical theory might show that the values could not have been otherwise; if there are very many universes, observers would inevitably find themselves in one that permits them; and some philosophers doubt that probabilities over unlimited ranges of possible values make sense at all. Two cautions keep the argument honest. It is not a God-of-the-gaps argument when it concerns the laws and constants that every scientific explanation assumes, rather than a process science has not yet explained; it would become one if it rested on such a gap. And the Church's teaching that God can be known by reason does not depend on it: the classical arguments above start from the existence and change of anything at all. If it succeeds, fine-tuning points to a designing intelligence; it does not by itself show that this intelligence is the necessary, all-good Creator.",
      "The moral argument: most people, believers or not, hold that some things are really wrong, not merely disliked: torturing a child for fun would be wrong even if a whole society approved of it. Philosophers call the view that there are such objective moral truths moral realism. A common form of the argument runs: (1) if there are moral truths that bind every person whatever anyone thinks, they need a foundation deeper than human opinion or instinct; (2) there are such truths; (3) the best foundation is a transcendent Good, which is God. The Church names the sense of moral goodness and the voice of conscience among the signs that lead people to God (CCC 33), and teaches that the natural law, known by reason, is written in the human heart (CCC 1954–1955; Romans 2:14–15). For Aquinas, “the natural law is nothing else than the rational creature's participation of the eternal law” (Summa Theologiae I-II, q. 91, a. 2). The argument does not claim that atheists cannot know right from wrong or live good lives; it asks what makes moral truths true and binding. The objections are real. Some atheist philosophers, such as Erik Wielenberg, defend objective moral truths that need no foundation beyond themselves; others, following J. L. Mackie, deny objective morality altogether; and the Euthyphro dilemma asks whether something is good because God commands it, which seems to make morality arbitrary, or whether God commands it because it is good, which seems to make goodness independent of God [cite:st-sep-moral-arguments]. The classical answer takes neither horn: goodness is not a standard outside God but his own nature, so that “He Himself alone is good essentially” (Summa Theologiae I, q. 6, a. 3), and his commands are neither arbitrary nor answerable to anything higher [cite:ca-broussard-god-cant-command-evil]. Trent Horn presents the argument both as a deduction and as an inference to the best explanation, and answers the view that moral truths are simply brute facts by arguing that such facts would still call for explanation [cite:horn-best-moral-argument]. Whether moral realism without God is coherent remains a live debate among philosophers.",
      "What the arguments show, and what they do not: if they succeed, arguments like these reach a first cause that is unchanging, depends on nothing and is the source of everything else. Aquinas then spends further questions arguing that such a being must be simple, perfect, good, infinite, eternal and one (Summa Theologiae I, qq. 3–11). The arguments do not show that God is Father, Son and Holy Spirit, that he became man, or that he forgives sins. Those truths are known only because God has revealed them. Aquinas calls what reason can prove about God “preambles to the articles” of faith, not the faith itself (Summa Theologiae I, q. 2, a. 2), and he warns that whoever tries to prove the Trinity by natural reason “derogates from faith” (I, q. 32, a. 1). Nor are these scientific results. Science studies how things in the world change; these arguments ask why there is anything that changes and exists at all, which every experiment takes for granted.",
      "Arguments from the person: our openness to truth and beauty, our sense of moral goodness, our freedom and conscience, and our longing for the infinite also lead people to ask about God (CCC 33). One version is the argument from desire: natural desires, such as hunger or thirst, correspond to something real that can satisfy them, and every person longs for a complete happiness that nothing in this world can give; so, the argument concludes, something real must answer that longing, and this is what people call God. Bishop Barron defends it against the charge of wishful thinking by distinguishing natural desires from invented ones, like the wish to fly [cite:barron-argument-from-desire].",
      "What kind of argument desire is: St. Augustine opened his Confessions with the prayer, “for You have made us for Yourself, and our hearts are restless until they rest in You” (Confessions I.1), and Aquinas argued that nothing created can fully satisfy the human will, because “every creature has goodness by participation,” so that “God alone constitutes man's happiness” (Summa Theologiae I-II, q. 2, a. 8). As a strict deduction, the argument depends on a premise that is contested: that every natural desire has an object that can satisfy it. Critics reply that a desire can be natural and still unfulfillable, or a by-product of other drives, and Sigmund Freud argued that religious belief grows from wishes. The argument's main strength lies elsewhere. It asks a person to take seriously an experience nearly everyone has, that every good thing leaves us wanting more, and it shows that Christianity explains that experience well: we are made for God. Its force is experiential and cumulative, an invitation to examine one's own longing alongside the other arguments, not a proof that compels assent.",
      "Wisdom 13 in context: the Book of Wisdom, written in Greek by a Jewish author, probably in Alexandria, about fifty years before Christ according to the introduction in the NABRE (older scholarship proposed earlier dates; the exact date is debated), criticizes people who admired fire, wind, the stars and the sea and took them for gods. Seeing the beauty of created things, they should have recognized the one who made them: from the greatness and beauty of creatures, the author says, their Creator is seen by analogy (Wisdom 13:5). The author even says their fault is less than others', because they were seeking God (Wisdom 13:6), yet they should have found the Lord of these things (Wisdom 13:9). It is a Jewish argument against idolatry, not a philosophical treatise, but it shows that Scripture itself expects creation to point beyond itself.",
      "Romans 1 in context: St. Paul's words that God's eternal power and divinity can be perceived in what he has made (Romans 1:19–20) open an argument that runs through the first chapters of Romans: Gentiles and Jews alike have sinned and need the Gospel (Romans 3:23). People are without excuse, Paul says, because they knew God yet did not honor him, and turned to images instead (Romans 1:20–23); the passage closely echoes Wisdom 13. The First Vatican Council drew on these words when it taught that God can be known by reason (CCC 36). Paul is not setting out a proof, and he speaks of humanity as a whole; he is not passing judgment on any individual who doubts.",
      "Reason and faith: the world and the person point to “a reality which is the first cause and final end of all things” (CCC 34). Such arguments “can predispose one to faith,” but to know God personally we rely on his revelation (CCC 35). The Church also recognizes that in our actual condition people meet “many difficulties in coming to know God by the light of reason alone” (CCC 37).",
      "Agnosticism, evidence and disagreement: agnostics often ask what standard of evidence belief should meet. The philosopher W. K. Clifford argued in 1877 that it is always wrong to believe anything on insufficient evidence; William James replied in “The Will to Believe” (1896) that when a question is live, forced and momentous, and evidence cannot settle it, refusing to decide is itself a decision with consequences. Catholics agree with Clifford that belief should be responsible, and add that the evidence for God is mainly philosophical argument, not experiment, so it must be judged by the standards of philosophy. Suspending judgment can be reasonable for a time, especially while someone is still examining the arguments; the Church teaches that every person is bound to seek the truth, especially about God (CCC 2467). Disagreement among thoughtful people is real, and philosophers debate how much it should lower anyone's confidence [cite:sep-disagreement]. Catholics can grant that unbelievers may be reasonable and sincere without concluding that no one can know the answer. A related argument, that a loving God would not remain hidden from sincere seekers, is treated under divine hiddenness on “The Problem of Evil.”",
      "From a first cause to the God of Jesus Christ: even if these arguments succeed, they reach God as Creator, not the Trinity, the Incarnation or the Church. Catholics take those further steps on other grounds: God's revelation, received in faith, and the historical evidence about Jesus, above all his Resurrection (see “The Historical Jesus” and “The Resurrection”). Keeping the steps distinct is a matter of honesty: someone who grants a first cause has not thereby granted Christianity, and no Christian should suggest otherwise.",
      "In a conversation: you might put it like this. Everything we know of could have failed to exist, and depends on other things for its existence. If that were true of everything, nothing would explain why there is anything at all. So it is reasonable to think that something exists that does not depend on anything else, and this is what Christians mean by God: not one more thing in the universe, but the reason there is a universe. Add that the world is orderly enough to be understood, and that some moral truths bind us whatever anyone thinks, and you have converging reasons, not a laboratory proof. Then listen: most people's real questions are about suffering, the Church or Jesus, and the reasons for God are only the beginning of that conversation.",
      "Atheism and agnosticism are not a single position, and the arguments for God are disputed among philosophers. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "31–35", url: ccc("__PA") },
        { paragraphs: "36–37", url: ccc("__PB") },
        { paragraphs: "271", url: ccc("__P18") },
        { paragraphs: "299", url: ccc("__P19") },
        { paragraphs: "1954–1955", url: ccc("__P6U") },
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
    resources: ["aquinas-summa-i-q2", "aquinas-summa-i-q32", "sep-cosmological", "kreeft-can-you-prove-god", "barron-sciences-never-disprove-god", "barron-argument-from-desire", "video-barron-why-believe-in-god", "video-ascension-prove-god-exists", "video-ti-five-ways", "video-barron-scientism-god", "sep-fine-tuning", "st-sep-moral-arguments", "wigner-unreasonable-effectiveness", "ca-horn-fine-tuning", "ca-horn-faith-quantum-physics", "ca-broussard-god-cant-command-evil", "horn-best-moral-argument", "bgv-inflationary-past", "horn-craig-mistake", "ca-horn-god-created-universe", "sep-disagreement", "augustine-confessions-1", "st-summa-i-ii-q2"],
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
              id: "something-from-nothing",
              claim: "Quantum physics shows that something can come from nothing, so the universe needs no cause.",
              response:
                "The “nothing” in these accounts is a quantum vacuum or a set of quantum fields governed by physical laws: something with properties, not the absence of anything. The physicist and philosopher David Albert made this criticism in his review of Lawrence Krauss's A Universe from Nothing, and Trent Horn draws on it in his article “Faith and Quantum Physics.” Physics can study how one physical state gives rise to another; the classical arguments ask why there are fields, laws and states at all (CCC 31–34).",
              authority: "apologetic-argument",
              reply: { objection: "Quantum events have no cause, so the principle that things need causes is false.", response: "Physicists disagree about how quantum mechanics should be interpreted; some interpretations are deterministic, and on others events are governed by probabilities set by physical laws rather than being uncaused in the sense the objection needs. Even on the most indeterministic reading, these events happen within a physical system that already exists, so they do not show that something can come from nothing in the philosopher's sense, from no being at all." },
              standing: "How the universe began, and whether it had a first moment, are scientific questions still being investigated. Whether physics could ever explain why there is something rather than nothing, as distinct from how one physical state becomes another, is a philosophical question, and critics including Albert have argued that the quantum vacuum does not answer it.",
              ask: ["A universe from nothing","Something can come from nothing","Quantum physics disproves God"],
            },
            {
              id: "multiverse",
              claim: "If there are countless universes, one suited to life is bound to exist, so fine-tuning needs no designer.",
              response:
                "A multiverse is a serious scientific proposal, and Catholics have no stake in denying it: God could create many universes as easily as one. As a reply to the fine-tuning argument, defenders answer that a mechanism producing many universes with different constants would itself depend on particular laws, which raises the question again, and that appealing to unlimited chances could explain away any improbable pattern, which we do not accept in other inquiries. The classical arguments for God from contingency and change do not depend on fine-tuning at all.",
              authority: "apologetic-argument",
              reply: { objection: "Then fine-tuning gives no evidence for God: a multiverse explains the data as well as a designer does.", response: "That depends on the evidence for a multiverse, which physicists currently debate, and on disputed questions about probability; some philosophers argue that inferring many universes from our own fine-tuning is itself a fallacy. Catholics can grant that the fine-tuning argument is more contested than popular presentations suggest without weakening the case that rests on contingency and change." },
              standing: "Fine-tuning is one of the most discussed arguments in current philosophy of religion, and the multiverse is its main rival explanation; neither side regards the question as closed. Even if it succeeds, the argument reaches a designer, not by itself the God of classical theism.",
              ask: ["The multiverse explains fine-tuning","The universe is not fine-tuned for life"],
            },
            {
              id: "euthyphro",
              claim: "Either something is good because God commands it, which makes morality arbitrary, or God commands it because it is good, which makes God unnecessary for morality.",
              response:
                "The dilemma is strong against the view that goodness depends on God's will alone, which Catholic teaching does not hold: “God's almighty power is in no way arbitrary” (CCC 271). Following Aquinas, the Church holds that goodness is not a standard outside God but God's own nature, since God alone is good by his very essence (Summa Theologiae I, q. 6, a. 3). God commands what is good because he is goodness itself, so his commands are neither arbitrary nor answerable to a law above him.",
              authority: "apologetic-argument",
              reply: { objection: "That only moves the problem: is God's nature good because it is his, or because it meets a standard of goodness?", response: "The question assumes that goodness must be either a decree or an outside standard. On the classical view, God's nature is the standard itself, not something measured by another standard. Every account of morality ends somewhere: the atheist moral realist with moral facts that simply hold, the Catholic with a Good that is also the source of everything that exists, which also explains why there are persons able to know it and be bound by it." },
              standing: "The Euthyphro dilemma tells against theories on which morality rests on God's will alone. Classical theists answer it by grounding goodness in God's nature rather than his will; critics reply that this relocates the problem rather than solving it. Philosophers continue to debate it, along with whether objective morality could exist without God.",
              ask: ["Euthyphro dilemma","Morality without God","Is something good because God commands it"],
            },
            {
              id: "no-beginning",
              claim: "The Big Bang does not show that the universe began to exist. Physics may yet describe what came before it.",
              response:
                "Catholics can agree that cosmology has not settled whether the universe had an absolute beginning. Big Bang cosmology describes how the universe expanded from an extremely hot, dense early state; whether that state had anything before it is an open question, and even the theorem most often cited for a beginning concludes only that inflation needs other physics to describe its past boundary. The Church's belief that God created at the beginning of time is held by faith (Fourth Lateran Council, 1215), and Aquinas taught that reason cannot demonstrate it (Summa Theologiae I, q. 46, a. 2). His own arguments for God do not depend on a beginning at all.",
              authority: "apologetic-argument",
              reply: { objection: "Then the kalam argument fails, and with it the case for a Creator.", response: "The kalam argument's second premise is contested, and its defenders also offer philosophical reasons for a finite past that do not rest on cosmology. But the case for a Creator does not stand or fall with it. Creation means that everything depends on God for its existence at every moment, whether or not time had a first moment, and that is what the arguments from change and contingency address." },
              standing: "Whether the universe had a beginning is an open question in cosmology, and philosophers dispute whether an infinite past is possible. The Catholic doctrine of creation is held by faith and does not depend on any one cosmological model; Aquinas's arguments for God are built to work even if the universe had no beginning.",
              ask: ["The Big Bang doesn't prove a beginning","The universe has always existed","What came before the Big Bang"],
            },
            {
              id: "which-god",
              claim: "Even if there is a first cause, it does not follow that it is the Christian God.",
              response:
                "That is true, and Catholics should say so. The arguments from reason aim at a first cause that is necessary, unchanging and the source of all being; Aquinas then argues that such a cause must be simple, perfect, good, infinite and one (Summa Theologiae I, qq. 3–11), which already rules out gods who are parts of the world. That this God is Father, Son and Holy Spirit and became man in Jesus is known through revelation, and Christians point to the historical evidence for the Resurrection; reason can prepare for faith but does not replace it (CCC 35).",
              authority: "apologetic-argument",
              standing: "A cosmological argument by itself does not establish Christianity, and its defenders do not claim that it does. How much reason can show about the nature of the first cause is debated: Aquinas defends a long series of further conclusions, and each of them can be examined in its own right.",
              ask: ["Why the Christian God","Which God","A first cause is not the God of the Bible"],
            },
            {
              id: "evidence-from-evil",
              claim: "The amount of evil and suffering in the world makes a good and all-powerful God unlikely.",
              response:
                "The Church takes this question with full seriousness: “no quick answer will suffice,” and “only Christian faith as a whole constitutes the answer” (CCC 309). It is treated at length in “Why does God allow suffering?”",
              authority: "doctrine",
              standing: "The evidential problem of evil is regarded by many philosophers as the strongest argument against God. Catholics hold that it does not refute God's existence but must be weighed with the arguments for it, and that Christian faith answers it finally not with a theory but with the Cross and Resurrection. The fuller discussion is in “Why does God allow suffering?”",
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
              standing: "Reasonable people weigh the evidence differently, and the Church does not claim that the arguments compel assent. It teaches that God can be known with certainty by reason, while acknowledging that many obstacles make this hard in practice (CCC 36–38). Agnosticism is a position the Church respects as sincere while inviting continued search.",
            },
            {
              id: "reason-cannot-know",
              claim: "Human reason cannot know anything beyond what we experience.",
              response:
                "Catholics hold that reason, starting from experience, can reach truths beyond it, as every philosophy of causes attempts to do. St. John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio, opening).",
              authority: "apologetic-argument",
              standing: "The claim that reason cannot know beyond experience is itself a philosophical thesis, defended by Hume and Kant and disputed by many philosophers. Catholics hold, with the First Vatican Council, that reason can know God from created things; they also distinguish knowing that God exists from knowing who God is, which requires revelation.",
            },
            {
              id: "burden-of-proof",
              claim: "The burden of proof is on the believer. Until it is met, the reasonable default is not to believe.",
              response:
                "Whoever makes a claim takes on a burden: the believer who says God exists, and equally the atheist who says God does not. An agnostic who reports only that they are not yet persuaded claims less, but still has to weigh the reasons offered rather than treat unbelief as the conclusion that wins by default. Catholics accept the burden and offer reasons, set out on this page, while holding that faith itself rests finally on God who reveals himself (CCC 156).",
              authority: "apologetic-argument",
              reply: { objection: "The default should be the simplest view, and a universe without God is simpler than a universe with God.", response: "Simplicity is a real guide in choosing between explanations, but which view is simpler is itself disputed. Classical theism holds that the final explanation of everything is a single, simple, unlimited reality, while naturalism accepts the universe, with its particular laws and constants, as a brute fact. Philosophers on both sides make the case from simplicity, so it cannot settle the question before the arguments are weighed." },
              standing: "Where the burden of proof lies depends on what is being claimed. The disagreement that matters is not about a default position but about how strong the arguments on each side are, and that cannot be decided by procedure alone.",
              ask: ["Burden of proof is on the believer","Atheism is the default position","Lack of belief in God"],
            },
            {
              id: "reasonable-disagreement",
              claim: "Intelligent, informed people disagree about God, so the reasonable response is to suspend judgment.",
              response:
                "Some philosophers hold that disagreement with someone equally informed and capable should lower our confidence; others hold that a person may keep a carefully reasoned view while respecting those who disagree. Applied strictly, the first view would require suspending judgment on most philosophical, moral and political questions, and perhaps on itself, since it is disputed too. Catholics can grant that unbelievers may be sincere and reasonable, and that suspending judgment while examining the question can be honest, while holding that the question is answerable and that every person is bound to seek the truth about God (CCC 2467).",
              authority: "apologetic-argument",
              standing: "How disagreement among peers should affect belief is an open debate in philosophy, between conciliatory and steadfast views. Disagreement about God is real and long-standing; whether it requires agnosticism, or only humility and continued inquiry, is what remains in dispute.",
              ask: ["Smart people disagree about God","Nobody can know if God exists","Agnosticism is the only honest position"],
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
              reply: { objection: "Then belief in God explains nothing that science cannot explain.", response: "Catholics agree that God is not a hypothesis competing with particular scientific explanations, as if he were one more cause inside nature. The classical arguments ask why there is a world with stable laws for science to study at all, a question every scientific explanation presupposes rather than answers. That is why the Church can welcome each genuine discovery as a further insight into creation (CCC 283–284)." },
              standing: "Catholic thinkers themselves reject God-of-the-gaps reasoning, and an argument for God that rests on what science has not yet explained is weak for that reason. The real disagreement is philosophical: whether nature is all there is, a question that scientific methods, which look for natural causes by design, do not settle either way.",
            },
            {
              id: "galileo",
              claim: "The Church opposed science, as the Galileo affair shows.",
              response:
                "The Galileo affair is a real episode of conflict, but historians caution against treating it as typical. The Church teaches today that honest research “can never conflict with the faith” (CCC 159) and that scientific discoveries “invite us to even greater admiration for the greatness of the Creator” (CCC 283).",
              authority: "apologetic-argument",
              reply: { objection: "The Church condemned Galileo, banned his books and made him recant; that is not an isolated episode but a sign of the institution's attitude.", response: "Catholics do not excuse it. In 1616 the Congregation of the Index prohibited Copernican books, and in 1633 Galileo was condemned and forced to abjure. In 1992 John Paul II acknowledged that Galileo's theological judges had failed to distinguish Scripture from its interpretation. But historians also point to the Church's long support for astronomy, from the Gregorian calendar to the Vatican Observatory, and to Catholic scientists such as Lemaître. The affair is a real failure, not the whole story." },
              standing: "The Galileo affair was a real wrong done by Church authorities, which the Church has acknowledged. Historians of science generally reject the claim that it shows a permanent conflict between science and Christianity, while recognizing that it damaged the Church's credibility and that its causes were theological and political as well as scientific.",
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
              standing: "Catholics accept that evolution can explain the development of living things, and do not rely on gaps in biology as evidence for God. The argument for God from the order of nature concerns why there is an orderly world capable of evolution at all, which evolutionary biology presupposes rather than explains.",
            },
            {
              id: "soul-and-evolution",
              claim: "If humans evolved, the soul and human dignity are illusions.",
              response:
                "The Church teaches that each human soul is created directly by God (CCC 366) and that the human person “is not just something, but someone” (CCC 357). St. John Paul II spoke of a difference, a leap, in the very order of being in the human person that biological description alone does not capture.",
              authority: "doctrine",
              standing: "The Church accepts that the human body may have come from earlier forms of life, while teaching that each human soul is created directly by God (CCC 366; Humani Generis 36). Whether the mind can be fully explained by physical processes is a philosophical question on which serious thinkers disagree.",
            },
            {
              id: "first-couple",
              claim: "Original sin requires a single first couple, which modern genetics rules out.",
              response:
                "The doctrine of original sin is established Catholic teaching: a real first sin, freely committed by our first parents at the beginning of human history and described in figurative language in Genesis 3, whose consequences are passed on to all (CCC 390, 402–405). Humani Generis judged that it was not apparent how belief in many first parents could be reconciled with that doctrine (37). What remains open is not the doctrine itself but how it is to be related to scientific findings about early human populations, which theologians continue to study.",
              authority: "doctrine",
              reply: { objection: "Population genetics indicates that the human population never fell to a single couple, so a literal Adam and Eve is impossible.", response: "Catholic philosophers and theologians have taken the genetic evidence seriously and proposed ways of relating it to the doctrine. One proposal distinguishes the biological population from the first beings with spiritual souls: God could have created rational souls for a first pair within a larger population of biologically similar hominins, whose descendants later interbred with that population, so that all human beings descend from the first couple without the population ever numbering two. Others propose different accounts. None of these has been adopted by the Church, and each has critics. What the Church holds is that each soul is created directly by God (CCC 366), that a real first sin occurred at the beginning of human history (CCC 390), and that the doctrine of original sin must be upheld (Humani Generis 37)." },
              standing: "Geneticists broadly agree that the ancestral human population did not pass through a bottleneck of two individuals in the period usually discussed. How to relate this to the doctrine of original sin is an open theological question; the Church has not endorsed any particular model, and Catholic thinkers disagree about the proposals.",
              verses: ["Genesis 2:7", "Romans 5:12"],
              ask: ["Genetics disproves Adam and Eve", "Did Adam and Eve really exist", "Adam and Eve and evolution"],
            },
          ],
          sources: ["sep-naturalism"],
        },
      ],
    },
  },
];
