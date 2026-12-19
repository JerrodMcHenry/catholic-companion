// Learn › Moral Life: how Catholics judge right and wrong, life and dignity, sexuality, and social teaching.
// Phase 5B (2026-12-18): "What does it mean to repent?" added after "What is sin?" (CCC 1427–1439, 1446–1460; canons
// 1249–1250). Scripture is paraphrased, not quoted; each passage was read in context and each Catechism quotation
// checked against vatican.va. Its pastoral paragraphs are editorial and pending qualified review.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const morality: Topic[] = [
  {
    slug: "how-catholics-decide-right-and-wrong",
    title: "Right and Wrong",
    question: "How do Catholics decide what is right and wrong?",
    alsoKnownAs: ["Moral theology", "Sources of morality"],
    category: "morality",
    keywords: ["right and wrong", "morality", "moral theology", "how do Catholics decide", "natural law", "object intention circumstances", "the end does not justify the means", "intrinsically evil", "moral relativism", "good intentions"],
    summary:
      "Catholics believe that right and wrong are not simply matters of opinion. God has written a moral law into human nature that reason can know, and he has revealed it more fully in Scripture and in Jesus Christ. To judge a particular action, the Church looks at what is chosen (the object), why it is chosen (the intention), and the circumstances. Conscience applies this knowledge to concrete choices, and the Church's teaching helps to form it.",
    explanation: [
      "A law written in us: “The natural law expresses the original moral sense which enables man to discern by reason the good and the evil, the truth and the lie” (CCC 1954). St. Paul says that even those without the law of Moses show that what the law requires is written on their hearts (Romans 2:15).",
      "A law revealed: God's law is revealed in the Ten Commandments and fulfilled in Jesus, who summed it up in two commandments: love God with all your heart, and love your neighbor as yourself (Matthew 22:37–40; CCC 2055).",
      "Three questions about any act: the morality of an act depends on “the object chosen; the end in view or the intention; the circumstances of the action” (CCC 1750). A good act needs all three to be good (CCC 1755).",
      "The end does not justify the means: a good intention “does not make behavior that is intrinsically disordered, such as lying and calumny, good or just” (CCC 1753). Some acts, such as murder, are “always gravely illicit by reason of their object,” whatever the intention or circumstances (CCC 1756). The Church calls such acts intrinsically evil.",
      "The act and the person: an act can be objectively wrong while a person's responsibility for it is lessened. Responsibility “can be diminished or even nullified by ignorance, inadvertence, duress, fear, habit, inordinate attachments, and other psychological or social factors” (CCC 1735).",
      "Out of step with modern society? Many people, including some Catholics, find parts of Catholic moral teaching hard to accept, especially on sexuality, marriage, contraception, abortion, and euthanasia. Some argue that moral understanding grows with history and experience, that appeals to “nature” are contested, and that rules formed in earlier centuries cannot simply bind people in circumstances their authors never foresaw. The Church's answer is that its moral teaching rests on what human beings are, not on the customs of one period: the natural law “is immutable and permanent throughout the variations of history” (CCC 1958). St. John Paul II granted that every person lives within a particular culture, but wrote that no one is completely defined by that culture; he added that such norms, while valid in their substance, must be applied in the light of historical circumstances and expressed in ways suited to different cultures (Veritatis Splendor 53). Catholic teaching on human dignity also leads the Church to defend the poor, workers, migrants, the sick, and the dying (see “What is Catholic social teaching?”). Disagreement is best met with honest conversation, not contempt on either side.",
      "Secular views of morality, and the Catholic answer: philosophers who do not ground morality in God fall into three broad groups. Secular moral realists, such as Erik Wielenberg, hold that there are objective moral truths that need no foundation beyond themselves, much as many people regard truths of mathematics. Constructivists hold that moral truths are made, not found: in Kantian versions (John Rawls, Christine Korsgaard), by what rational agents as such are committed to; in Humean versions (Sharon Street), by each agent's own evaluative starting points, so that an “ideally coherent Caligula” who values suffering would, on that view, have reasons to cause it [cite:sep-constructivism-metaethics]. Anti-realists deny objective moral truth: error theorists such as J. L. Mackie hold that moral claims aim at truth but are all false, while expressivists hold that they express attitudes rather than describe facts [cite:sep-moral-anti-realism]. The Catholic natural-law tradition shares the realist's conviction that some acts are really wrong and the constructivist's emphasis on practical reason: for Aquinas, “the natural law is nothing else than the rational creature's participation of the eternal law” (Summa Theologiae I-II, q. 91, a. 2). Against all three it argues that moral truth is grounded in what human beings are and in God, the source of both their nature and its good. Each of these positions is defended by serious philosophers; the objections below set out the main points of disagreement.",
      "Conscience applies all this to real choices; see “What is conscience?” This page explains the Church's general teaching; it is not personal pastoral, medical, or legal advice. For a particular situation, speak with a priest.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1735", url: ccc("__P5N") },
        { paragraphs: "1750, 1753", url: ccc("__P5R") },
        { paragraphs: "1755–1756", url: ccc("__P5S") },
        { paragraphs: "1954–1958", url: ccc("__P6U") },
        { paragraphs: "2055", url: ccc("__P78") },
      ],
      scripture: [
        { passage: "Romans 2:14–16", url: bible("romans/2") },
        { passage: "Matthew 22:34–40", url: bible("matthew/22") },
        { passage: "Micah 6:8", url: bible("micah/6") },
      ],
      documents: ["veritatis-splendor", "gaudium-et-spes"],
    },
    resources: ["ca-conscience-heschmeyer", "video-ti-natural-law", "video-barron-modernity-morality", "st-sep-moral-arguments", "horn-best-moral-argument", "st-summa-i-ii-q91"],
    related: ["conscience", "ten-commandments", "what-is-sin", "mortal-and-venial-sin", "thomas-more-and-john-fisher"],
    debate: {
      catholicPosition: {
        summary:
          "Catholics hold that there are objective moral truths, grounded in God and in human nature, that reason can know: the natural law, which God has also revealed more fully in Scripture and in Christ (CCC 1954–1960). Moral teaching protects the goods that let human beings flourish rather than imposing arbitrary rules. Conscience must be followed, and it must also be formed, with the help of the Church's teaching (CCC 1776–1802, 2039).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "atheism",
          position:
            "Atheists hold a wide range of moral views. Many are moral realists who think that moral truths exist without God; others think that morality is a human creation, rooted in evolution, culture and agreement. Many object that religious morality is arbitrary or authoritarian, and that individuals, not churches, should decide moral questions for themselves.",
          variations: "Secular ethics includes consequentialists, Kantians, virtue ethicists and relativists, who disagree with one another as much as with Catholics. Some of these objections are also made by religious believers, including some Catholics.",
          arguments: [
            {
              id: "morality-is-relative",
              claim: "Morality is relative: cultures disagree about right and wrong, so there is no objective moral truth.",
              response:
                "That people disagree does not show there is no truth, any more than old disagreements about the shape of the earth showed it had none. Cultures also agree more than the objection suggests: all forbid some killing, value fairness and loyalty, and honor the care of children. Above all, we speak of moral progress, as when slavery was abolished; if morality were only custom, abolition would be a change of fashion, not an improvement. The Church teaches that the natural law is known by reason and binds all people, though not everyone perceives its precepts clearly (CCC 1956, 1960).",
              authority: "apologetic-argument",
              reply: { objection: "Talk of moral progress only means that today's values judge yesterday's. It assumes the standard it is trying to prove.", response: "Catholics reply that almost no one can live as if that were true: to say that slavery was only different, not wrong, gives up something nearly everyone knows. Relativists also usually commend tolerance as binding on everyone, which is itself an objective moral claim. This does not prove the Catholic account of morality, but it shows that denying objective morality comes at a high cost, and that the burden of argument does not fall only on those who affirm it." },
              standing: "Whether there are objective moral truths is an open question in philosophy, and many philosophers, religious and not, defend moral realism. Catholics add a further claim, that moral truth is grounded in God and in human nature, which secular realists do not accept. Agreement that some things are really wrong is the common ground from which that further discussion can begin.",
              ask: ["Morality is relative", "There is no objective morality", "Right and wrong are just opinions"],
            },
            {
              id: "good-without-god",
              claim: "You do not need God to be good. Atheists can be just as moral as believers.",
              response:
                "Catholics agree. The Church teaches that the moral law is written on the human heart and can be known by reason, so people who do not believe in God can know and do much that is good (CCC 1954–1956; Romans 2:14–15). The question is not whether atheists can be good but what makes goodness real and binding. If there is no God and human beings are only the product of blind processes, it is hard to say why moral claims bind us, rather than expressing feelings or social pressure.",
              authority: "apologetic-argument",
              reply: { objection: "Grounding morality in God fails too. Either something is good because God commands it, which makes morality arbitrary, or God commands it because it is good, which makes God unnecessary. This is the dilemma of Plato's Euthyphro.", response: "Catholic theology, following Aquinas, takes a third way. God does not invent goodness by decree, nor does he look to a standard outside himself: God is goodness itself, and his commands express his nature and his wisdom in creating human beings with a nature that has its own good. Moral truths are therefore neither arbitrary nor independent of God, and because they are known through the nature he created, reason can grasp them before faith does." },
              standing: "Both sides agree that unbelievers can recognize and do good. The disagreement concerns the foundation of morality: whether objective moral truths can exist in a universe without God. Philosophers defend secular moral realism with serious arguments, and theists reply that such views leave the binding force of morality unexplained. Neither side has an argument the other accepts as decisive.",
              verses: ["Romans 2:14–15"],
              ask: ["You don't need God to be good", "Atheists can be moral"],
            },
            {
              id: "is-ought",
              claim: "Natural law commits a fallacy: you cannot derive what we ought to do from facts about nature.",
              response:
                "David Hume famously argued that no “ought” follows from an “is” alone. Natural law theory does not try to deduce morality from biological facts. Aquinas held that practical reason grasps its first principle directly: “good is to be done and pursued, and evil is to be avoided” (Summa Theologiae I-II, q. 94, a. 2). Reason then recognizes what is good for beings with our nature, such as preserving life, raising children, knowing the truth and living in society. The “ought” is there from the start, in reason's grasp of the good.",
              authority: "apologetic-argument",
              reply: { objection: "Nature has no purposes. Evolution explains our inclinations, and some natural inclinations, such as aggression, are bad, so “natural” cannot be a guide.", response: "Catholics agree that not every inclination is a guide: the natural law is a law of reason, and the passions are good only when reason orders them to the good (CCC 1767). “Natural” here does not mean what is frequent or biologically driven, but what fulfills a human being as a rational and social creature. Whether nature has purposes is a real philosophical question. The Catholic view stands in the tradition of Aristotle, and its defenders argue that we cannot describe living things, including health and illness, without some idea of what they are for." },
              standing: "Whether moral truths can be grounded in human nature depends on whether nature has ends, a question on which philosophers deeply disagree. Natural law thinkers themselves differ about how to state the theory, and some of its applications are disputed among them. The Catholic claim is modest at its base: that reason can know basic human goods without first accepting revelation.",
              ask: ["Natural law is a fallacy", "You can't get an ought from an is"],
            },
            {
              id: "godless-moral-realism",
              claim: "Objective moral truths can exist without God. They are necessary truths, like the truths of mathematics, and need no further foundation.",
              response:
                "Catholics welcome the agreement that some things are objectively right and wrong. The disagreement is about explanation. Moral truths are not abstract like arithmetic: they concern what is good for beings like us and they bind us to act, and the Catholic tradition explains both by grounding them in human nature and in God, the source of that nature and its good (CCC 1954–1955). On the secular realist view, it remains unexplained why such truths exist, why they concern human beings, and how creatures produced by blind processes came to know them.",
              authority: "apologetic-argument",
              reply: { objection: "Every view has to stop somewhere. The theist stops at God; the secular realist stops at basic moral truths. Neither has an advantage.", response: "That is a fair challenge, and it is the heart of the debate. Catholics reply that God is not one more unexplained fact but the necessary source of all being, goodness and knowledge, so that grounding morality in God also explains why there are rational creatures able to know moral truth and be bound by it. Whether that is a real advantage, or only a relocation of the stopping point, is what philosophers on both sides continue to argue." },
              standing: "Secular moral realism is a serious and widely defended position, and its defenders have answered many of these objections. Theists argue that it leaves the existence and authority of moral truths unexplained; its defenders reply that basic truths need no explanation. Neither side regards the matter as settled.",
              ask: ["Morality doesn't need God", "Moral facts are like math"],
            },
            {
              id: "morality-is-constructed",
              claim: "Morality is constructed by rational agents. What is right is what reasonable people would agree to, not a fact about God or nature.",
              response:
                "Catholics agree that reason is central to morality: the natural law is known by reason (CCC 1954–1956). Constructivism takes different forms. On Humean versions, what a person has reason to do depends on their own starting values, and some defenders accept that an ideally consistent person who valued cruelty would have reason to be cruel, a conclusion many will find hard to accept. Kantian versions avoid it by grounding morality in rational agency itself, which brings them close to the Catholic view that practical reason grasps real goods. The remaining question is why rational agency has the authority it does, and Catholics answer that it does because human beings are made by God to know and love the good.",
              authority: "apologetic-argument",
              standing: "Constructivism is a major position in current ethics, with Kantian and Humean versions that disagree with each other. Whether it can secure the conclusion that some acts are wrong for everyone, whatever their starting values, is one of its central debates.",
              ask: ["Morality is a human construction", "Morality is what society agrees on"],
            },
            {
              id: "evolutionary-debunking",
              claim: "Evolution explains why we have the moral beliefs we do, so we have no reason to think they track objective moral truth.",
              response:
                "The philosopher Sharon Street pressed this argument against moral realism in general, and it is a serious challenge for any realist. A theist has an answer that a secular realist lacks: if God creates through natural processes, including evolution (CCC 308), then the faculties that result can be ordered toward truth, including moral truth, so their origin in evolution does not make them unreliable. Critics add that a similar debunking argument would also seem to threaten our trust in logic and mathematics, though defenders of the argument dispute that parallel.",
              authority: "apologetic-argument",
              standing: "Evolutionary debunking arguments are among the most discussed challenges in metaethics. Realists of every kind have offered replies, and philosophers disagree about whether the argument succeeds. Theism offers one explanation of why evolved minds could know moral truth; whether that explanation is the best one is part of the wider debate about God.",
              ask: ["Evolution explains morality", "Morality is just evolution"],
            },
            {
              id: "arbitrary-rules",
              claim: "Catholic moral teaching is a list of arbitrary restrictions, especially about sex, that limit people's freedom.",
              response:
                "The Church presents its moral teaching with reasons, not as bare rules: each precept protects a good, such as life, marriage, truthfulness or the dignity of the body, and can be examined and argued for (CCC 1950–1953). It also understands freedom differently. Freedom is not only the absence of limits but the power to choose the good; the Catechism teaches that the more a person does what is good, the freer he becomes, and that choosing evil is an abuse of freedom that leads to slavery to sin (CCC 1731–1733).",
              authority: "apologetic-argument",
              reply: { objection: "Even many Catholics, and some who accept natural law, reject some of these teachings, such as the teaching on contraception. That suggests the reasons are not as clear as claimed.", response: "Catholics grant that some teachings are hard to accept and that their arguments do not persuade everyone; the Church itself says that not everyone perceives the natural law clearly and immediately (CCC 1960). It does not rest these teachings on argument alone: it teaches them with authority and asks Catholics to receive its authentic teaching with religious submission of mind and will, even when it is not solemnly defined (Lumen Gentium 25). Disagreement shows that moral questions can be hard, not that the teachings are arbitrary; each comes with reasons that can be studied." },
              standing: "That the Church gives reasons for its moral teaching is clear from its documents. Whether those reasons succeed is contested, most sharply in sexual ethics, where many people, including some Catholics, reject the conclusions. The deeper disagreement is about what freedom and human fulfillment are.",
              ask: ["Catholic rules are arbitrary", "The Church is obsessed with sex", "Catholic morality restricts freedom"],
            },
            {
              id: "conscience-decides",
              claim: "Each person should follow their own conscience; no church has the authority to tell adults what is right.",
              response:
                "The Church agrees that a person must follow the certain judgment of conscience (CCC 1790), and that no one may be forced to act against it. But conscience is not a source of its own moral truths: it is a judgment of reason that applies a law it did not make, and it can be mistaken (CCC 1778, 1790–1791). For that reason it must be formed, and Catholics believe Christ gave the Church authority to teach moral truth as part of the faith (CCC 2032–2036). Personal conscience and the Church's teaching are meant to work together, not to compete (CCC 2039).",
              authority: "apologetic-argument",
              reply: { objection: "If conscience must always be obeyed, then whenever a person's conscience disagrees with the Church, that person is right to follow conscience.", response: "A person must follow a certain conscience, even an erring one, and is not guilty of an error that comes from ignorance for which he is not responsible (CCC 1790–1793). But the duty to follow conscience comes with a duty to form it honestly, which for a Catholic includes taking the Church's teaching as a guide, not as one opinion among others (CCC 1783–1785). Disagreement is therefore a reason to study, pray and seek counsel; a conscience can be sincere and still mistaken." },
              standing: "Catholics and secular thinkers agree that conscience must not be coerced and that people are responsible for following it. They differ about authority: whether a teaching office can know moral truth that binds those who do not see it. Within the Church, how conscience relates to particular teachings is discussed seriously, but the principle that conscience is to be formed by the Church's teaching is itself Church teaching (CCC 2039; Veritatis Splendor 64).",
              ask: ["Follow your conscience", "My conscience is my guide", "The Church can't tell me what's right"],
            },
            {
              id: "free-will-illusion",
              claim: "Neuroscience shows that free will is an illusion, so no one is really morally responsible.",
              response:
                "Experiments such as Benjamin Libet's, which recorded brain activity before people reported deciding to move, are often cited for this. But they concern simple, unplanned movements, and what they show is disputed among neuroscientists and philosophers; later research suggested that the measured activity may reflect a general readiness rather than a decision. The Church teaches that freedom is real (CCC 1730–1731) and also that responsibility can be diminished by ignorance, fear, habit and other factors (CCC 1735), so it does not claim that every choice is fully free.",
              authority: "apologetic-argument",
              reply: { objection: "Even without neuroscience, every event has prior causes. If our choices are caused by our brains and our past, they are not free in any meaningful sense.", response: "This is the old problem of determinism, and philosophers are divided on it: many argue that freedom is compatible with causes, others that it is not. Catholics hold that the human person is not only a material process, because the spiritual soul is the form of the body (CCC 365), and that a free agent is moved by reasons, not only by causes. The objection also struggles in practice: those who make it still praise, blame and argue as if others could weigh reasons and change their minds." },
              standing: "Whether free will exists, and what it is, is among the most disputed questions in philosophy, and neuroscience has not settled it. Catholic teaching holds that freedom is real but limited, and that judging an act and judging a person's responsibility for it are different things.",
              ask: ["Free will is an illusion", "There is no free will"],
            },
            {
              id: "dignity-is-religious",
              claim: "Human dignity is a religious idea. Human beings are animals, and moral status depends on abilities such as reason and self-awareness.",
              response:
                "Many people who are not religious also defend equal human dignity, which is affirmed in declarations of human rights. The Catholic reason for it is that every human being is created in God's image, someone rather than something (CCC 357, 1700). If moral worth depended on present abilities, it would rise and fall with intelligence, age and health, and newborns, people with severe disabilities and people with dementia would count for less. The Catholic view grounds dignity in what a human being is, not in what he or she can do at the moment.",
              authority: "apologetic-argument",
              reply: { objection: "Views based on abilities can still protect infants and disabled people by other means, such as their relationships, their potential or the interests of others.", response: "Some do, and their defenders take that protection seriously. Catholics reply that protection then depends on other people's interests, or on a capacity that some human beings will never have, so it remains conditional. Equal dignity is most secure if it belongs to every human being by nature. This is a philosophical argument made by people of many beliefs; the Church adds that faith confirms and deepens what reason can see." },
              standing: "That every human being has equal dignity is very widely affirmed, including in the Universal Declaration of Human Rights (1948), but its foundation is debated. Some philosophers defend views on which moral status depends on capacities, with consequences for the beginning and end of life. The Catholic position, shared by many who are not Catholic, is that dignity belongs to every human being by nature.",
              ask: ["Humans are just animals", "Human dignity is a religious idea"],
            },
          ],
          sources: ["sep-moral-realism", "sep-moral-anti-realism", "sep-constructivism-metaethics"],
        },
      ],
    },
  },
  {
    slug: "conscience",
    title: "Conscience",
    question: "What is conscience?",
    alsoKnownAs: ["Formation of conscience", "Moral conscience"],
    category: "morality",
    keywords: ["conscience", "what is conscience", "follow your conscience", "forming conscience", "examination of conscience", "erroneous conscience", "invincible ignorance", "conscience and Church teaching", "moral judgment"],
    summary:
      "Conscience is a judgment of reason by which a person recognizes whether a particular act is good or evil. Catholics believe it is where we hear God's law written in our hearts, so a person must follow the certain judgment of his or her conscience. But conscience can be mistaken, so it needs to be formed: by Scripture, prayer, honest reflection, good advice, and the teaching of the Church.",
    explanation: [
      "A sanctuary: “Conscience is man's most secret core and his sanctuary. There he is alone with God whose voice echoes in his depths” (CCC 1776, quoting Gaudium et Spes 16).",
      "A judgment, not a feeling: conscience is “a judgment of reason whereby the human person recognizes the moral quality of a concrete act” (CCC 1778). Feeling guilty or at peace is not the same as a judgment of conscience.",
      "We must follow it: “A human being must always obey the certain judgment of his conscience” (CCC 1790). To act deliberately against it would be to condemn oneself.",
      "It can be wrong: conscience can make mistaken judgments. When someone “takes little trouble to find out what is true and good,” he is responsible for the errors that follow (CCC 1791). When ignorance is not the person's fault, the evil done “cannot be imputed to him,” but “it remains no less an evil,” and errors of conscience should be corrected (CCC 1793).",
      "Forming conscience: “Conscience must be informed and moral judgment enlightened” (CCC 1783). We are helped by the Word of God, prayer, examining our conscience, the gifts of the Holy Spirit, the advice of others, and “the authoritative teaching of the Church” (CCC 1785).",
      "Conscience and Church teaching: Catholics are bound to follow a certain conscience, and also to form it. St. John Paul II argued that the Church's teaching “in no way undermines the freedom of conscience of Christians,” because freedom of conscience “is never freedom ‘from’ the truth but always and only freedom ‘in’ the truth,” and the Magisterium brings to light truths conscience ought already to recognize (Veritatis Splendor 64) [cite:veritatis-splendor]. A Catholic who disagrees with a moral teaching is therefore asked to study its reasons seriously and with humility, not simply to set it aside. The Church also defends the civil right not to be forced to act against conscience in religious matters (Dignitatis Humanae 2).",
      "Hard decisions: in difficult situations a person should seek what is right with the help of prudence, the advice of competent people, and the Holy Spirit (CCC 1787–1788). A priest or spiritual director can help with a personal situation.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1776", url: ccc("__P5Y") },
        { paragraphs: "1777–1778", url: ccc("__P5Z") },
        { paragraphs: "1783–1785", url: ccc("__P60") },
        { paragraphs: "1787–1788", url: ccc("__P61") },
        { paragraphs: "1790–1794", url: ccc("__P62") },
      ],
      scripture: [
        { passage: "Romans 2:14–16", url: bible("romans/2") },
        { passage: "Psalm 119:105", url: bible("psalms/119") },
        { passage: "1 Timothy 1:5", url: bible("1timothy/1") },
      ],
      documents: ["gaudium-et-spes", "veritatis-splendor"],
    },
    resources: ["veritatis-splendor", "ca-conscience-heschmeyer", "video-cc-conscience", "video-ascension-examination"],
    related: ["how-catholics-decide-right-and-wrong", "what-is-sin", "how-to-go-to-confession", "mortal-and-venial-sin", "thomas-more-and-john-fisher"],
  },
  {
    slug: "ten-commandments",
    title: "The Ten Commandments",
    question: "What are the Ten Commandments?",
    alsoKnownAs: ["Decalogue", "The Law of God"],
    category: "morality",
    keywords: ["Ten Commandments", "Decalogue", "commandments", "Moses", "Mount Sinai", "Exodus 20", "Deuteronomy 5", "list of the Ten Commandments", "greatest commandment", "do Christians still keep the commandments", "changed the Ten Commandments", "second commandment", "graven images"],
    summary:
      "The Ten Commandments are the “ten words” God gave to Israel through Moses on Mount Sinai, summing up the duties of love toward God and neighbor. Jesus confirmed them and summed them up in two commandments: love God with all your heart, and love your neighbor as yourself. Catholics believe they express the moral law written in every human heart and still bind Christians today.",
    explanation: [
      "Ten words: “Decalogue” means “ten words.” God revealed them on the holy mountain, and they are recorded in Exodus 20 and Deuteronomy 5 (CCC 2056).",
      "The commandments, in summary, following the Catholic numbering: 1. worship the one true God alone; 2. do not misuse God's name; 3. keep holy the Lord's day; 4. honor your father and mother; 5. do not kill; 6. do not commit adultery; 7. do not steal; 8. do not bear false witness; 9. do not covet your neighbor's spouse; 10. do not covet your neighbor's goods.",
      "Different numberings: the Catholic Church follows the division of St. Augustine, as do the Lutheran confessions; the Orthodox Churches and Reformed communities divide them slightly differently (CCC 2066). The content is the same.",
      "Love of God and neighbor: the first three commandments concern love of God, the other seven love of neighbor (CCC 2067). When asked how to reach eternal life, Jesus answered that the way into life is to keep the commandments (Matthew 19:17).",
      "Still binding: the commandments “are fundamentally immutable, and they oblige always and everywhere. No one can dispense from them” (CCC 2072). They are to be read in the light of the commandment of love (CCC 2055).",
      "Why the numbering differs: Scripture says there are ten (Exodus 34:28) but does not number them. Tim Staples points out that the text contains more than ten commands, so any list depends on how the commands are grouped, and notes that the Catholic numbering keeps coveting a neighbor's wife and coveting a neighbor's goods as two separate commandments [cite:ca-ten-commandments-staples]. The Catholic division follows St. Augustine and is also that of the Lutheran confessions; the Orthodox and Reformed follow a division worked out by the Greek Fathers (CCC 2066).",
      "Did the Church remove the commandment against images? No. In the Catholic numbering, “You shall not make for yourself an idol” is part of the First Commandment rather than counted separately, and the full text is in Exodus 20 and Deuteronomy 5 in every Bible. Short catechism lists can make it look omitted, which is an understandable source of the charge. The Catechism teaches that the commandment forbids representing God “by the hand of man” and worshiping images (CCC 2129), and that the veneration of sacred images “is not contrary to the first commandment which proscribes idols,” because “the honor rendered to an image passes to its prototype” (CCC 2132). The Second Council of Nicaea (787) defended icons on the basis of the Incarnation (CCC 2131).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2052–2074", url: ccc("__P78") },
        { paragraphs: "2129–2132", url: ccc("__P7F") },
      ],
      scripture: [
        { passage: "Exodus 20:1–17", url: bible("exodus/20") },
        { passage: "Deuteronomy 5:6–21", url: bible("deuteronomy/5") },
        { passage: "Matthew 19:16–21", url: bible("matthew/19") },
        { passage: "Matthew 22:34–40", url: bible("matthew/22") },
      ],
      documents: ["veritatis-splendor"],
    },
    resources: ["ca-ten-commandments-staples", "video-broussard-ten-commandments", "video-staples-ten-commandments"],
    related: ["how-catholics-decide-right-and-wrong", "what-is-sin", "why-go-to-mass-on-sunday", "human-life-dignity"],
  },
  {
    slug: "what-is-sin",
    title: "Sin",
    question: "What is sin?",
    alsoKnownAs: ["Personal sin", "Offense against God"],
    category: "morality",
    keywords: ["sin", "what is sin", "kinds of sin", "sins of omission", "social sin", "structures of sin", "offense against God", "temptation", "forgiveness of sins", "is sin real"],
    summary:
      "Sin is a free choice to do what is wrong: an offense against God and a failure in genuine love for God and neighbor. It harms the sinner and other people as well as offending God. Catholics distinguish original sin, which we inherit, from the personal sins we commit, and mortal from venial sin. Above all, the Church teaches that God's mercy is greater than any sin.",
    explanation: [
      "What sin is: “Sin is an offense against reason, truth, and right conscience; it is failure in genuine love for God and neighbor caused by a perverse attachment to certain goods. It wounds the nature of man and injures human solidarity” (CCC 1849).",
      "In the light of God's love: sin can only be understood in relation to God. The Catechism says that only in that relationship is sin unmasked as humanity's rejection of God, and that without Revelation we are tempted to explain it away as a developmental flaw, a psychological weakness or a social failure; in the light of God's plan it is seen as an abuse of the freedom he gives us so that we can love him and one another (CCC 386–387).",
      "Against God: the psalmist confesses that he has sinned against God, against God alone, and has done what is evil in his sight (Psalm 51:6). Sin turns our hearts away from God's love (CCC 1850).",
      "David and Nathan: Scripture shows how God brings sin to light in order to heal it. The prophet Nathan tells King David a story about a rich man who takes a poor man's only lamb; David is outraged, and Nathan answers, “Thou art the man” (2 Samuel 12:7; 2 Kings 12:7 in the Douay-Rheims). David confesses, and hears that the LORD has taken away his sin (2 Samuel 12:13). Psalm 51, whose heading links it to this moment, asks God not only to wipe away sin but to create a clean heart.",
      "Kinds of sin: personal sins can be in thought, word, deed, or omission, and “the root of sin is in the heart of man, in his free will” (CCC 1853). Original sin is different: it is not a personal act but a condition we are born into (see “What is original sin?”). The difference between mortal and venial sin is explained in “What is the difference between mortal and venial sin?”",
      "Sin is never only private: sin “makes men accomplices of one another,” and personal sins can give rise to “structures of sin” in society (CCC 1869).",
      "Mercy: “The Gospel is the revelation in Jesus Christ of God's mercy to sinners” (CCC 1846). St. Paul writes that where sin increased, grace became even more abundant (Romans 5:20). Christ forgives sins in the sacrament of Confession.",
      "Grace greater than sin: God does not show us our sin to crush us. The Catechism compares him to a physician who examines the wound before treating it: grace uncovers sin in order to convert the heart, and the conviction of sin becomes the start of a new gift of grace and love, “the gift of the truth of conscience and the gift of the certainty of redemption” (CCC 1848). St. Augustine wrote that God “created us without us: but he did not will to save us without us” (CCC 1847): his mercy invites our response.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "386–387", url: ccc("__P1C") },
        { paragraphs: "1846–1848", url: ccc("__P69") },
        { paragraphs: "1849–1850", url: ccc("__P6A") },
        { paragraphs: "1853", url: ccc("__P6B") },
        { paragraphs: "1869", url: ccc("__P6D") },
      ],
      scripture: [
        { passage: "Psalm 51", url: bible("psalms/51") },
        { passage: "Romans 5:20–21", url: bible("romans/5") },
        { passage: "1 John 1:8–9", url: bible("1john/1") },
        { passage: "2 Samuel 12:1–13", url: bible("2samuel/12") },
      ],
      documents: ["reconciliatio-et-paenitentia"],
    },
    resources: ["video-schmitz-what-is-sin", "video-barron-what-is-sin", "video-ti-vice-and-sin"],
    related: ["mortal-and-venial-sin", "repentance-and-conversion", "original-sin", "confession", "conscience"],
  },
  {
    slug: "repentance-and-conversion",
    core: 2,
    title: "Repentance and Conversion",
    question: "What does it mean to repent?",
    alsoKnownAs: ["Conversion", "Interior conversion", "Penance", "Metanoia"],
    category: "morality",
    keywords: ["repent", "repentance", "how do I repent", "conversion", "conversion of heart", "ongoing conversion", "second conversion", "turning back to God", "turn my life around", "start again with God", "change my life", "sorry for my sins", "contrition", "perfect contrition", "penance", "doing penance", "acts of penance", "prayer fasting and almsgiving", "almsgiving", "metanoia", "prodigal son", "coming back to God", "can God forgive me", "making amends", "reconciliation with others"],
    summary:
      "To repent is to turn back to God with your whole heart: to turn away from sin and toward his mercy, with the desire to change your life. Conversion begins with God's grace, not with our own effort; he gives us a new heart and the strength to begin again. Coming to faith and Baptism is the first conversion, and for every Christian conversion continues throughout life: in prayer, fasting and generosity, in reconciliation with others, in the Eucharist and, for the baptized, in the sacrament of Confession. Penance expresses sorrow and love; it never buys God's forgiveness.",
    explanation: [
      "Jesus calls us to turn back: Jesus began his preaching by announcing that the time was fulfilled and the kingdom of God at hand, and by calling people to repent and believe in the gospel (Mark 1:15). The Church addresses this call first to those who do not yet know Christ, and teaches that “Baptism is the principal place for the first and fundamental conversion”: by faith in the Gospel and by Baptism one renounces evil and receives the forgiveness of all sins and new life (CCC 1427). At Pentecost, when the crowd asked Peter what they should do, he told them to repent and be baptized (Acts 2:37–38).",
      "A lifelong conversion: Christ's call to conversion “continues to resound in the lives of Christians.” This second conversion is an uninterrupted task for the whole Church, and it is not just a human work: it is the movement of a contrite heart, “drawn and moved by grace to respond to the merciful love of God who loved us first” (CCC 1428). Peter, who had denied Jesus three times, wept when the Lord looked at him, and after the Resurrection three times affirmed his love (Luke 22:61–62; John 21:15–17; CCC 1429).",
      "The heart first: Jesus' call, like the prophets' before him, “does not aim first at outward works,” such as fasting and mortification, “but at the conversion of the heart.” Without it, outward penances “remain sterile and false,” and yet interior conversion “urges expression in visible signs, gestures and works of penance” (CCC 1430). Through Joel, God calls his people to return with their whole heart and to rend their hearts, not their garments (Joel 2:12–13). Interior repentance is a reorientation of the whole life: a turning away from evil and the resolution to change, with hope in God's mercy and trust in his grace (CCC 1431).",
      "God's work first: “Conversion is first of all a work of the grace of God who makes our hearts return to him” (CCC 1432). Through Ezekiel God promised to give his people a new heart and a new spirit (Ezekiel 36:26–27), and the psalmist asks God to create a clean heart within him (Psalm 51). It is in discovering how great God's love is that the heart is moved by the weight of sin (CCC 1432). Repentance responds to God's mercy; it does not earn it.",
      "The prodigal son: Jesus pictured conversion in the parable of the son who squandered his inheritance, came to his senses and set out for home, and whose father, seeing him while he was still far off, was filled with compassion and ran to embrace him (Luke 15:11–32). The Catechism notes that the center of the parable is the merciful father (CCC 1439).",
      "Contrition: the first act of a repentant heart is contrition, “sorrow of the soul and detestation for the sin committed, together with the resolution not to sin again” (CCC 1451). Sorrow that comes from love of God above all is called perfect contrition; it forgives venial sins, and it obtains forgiveness even of mortal sins if it includes the firm resolution to go to Confession as soon as possible (CCC 1452). Sorrow that comes from other motives, such as fear of sin's consequences, is imperfect contrition; it too is a gift of God, and it disposes a person to receive forgiveness in the sacrament (CCC 1453). An Act of Contrition puts this sorrow into words.",
      "Confession and the Eucharist: Christ instituted the sacrament of Penance for all sinful members of his Church, “above all for those who, since Baptism, have fallen into grave sin” (CCC 1446). Catholics are bound to confess serious sins at least once a year, and someone aware of mortal sin should receive absolution before Holy Communion, apart from the rare exception the Church allows (CCC 1457). Confessing everyday faults is not strictly necessary, but it is “strongly recommended” (CCC 1458). “Daily conversion and penance find their source and nourishment in the Eucharist,” which frees us from daily faults and preserves us from mortal sin (CCC 1436). Step-by-step guidance is in “How do I go to Confession?”",
      "Prayer, fasting and almsgiving: interior penance can be expressed in many ways, but Scripture and the Fathers insist above all on three, fasting, prayer and almsgiving, which express conversion in relation to oneself, to God and to others (CCC 1434). Jesus taught that each is done for the Father who sees in secret, not to be seen by others (Matthew 6:1–18). Conversion also happens in daily life: in gestures of reconciliation, concern for the poor, the defense of justice, admitting our faults, the examination of conscience, spiritual direction and the acceptance of suffering; “taking up one's cross each day and following Jesus is the surest way of penance” (CCC 1435). Reading Scripture and praying the Our Father renew the spirit of conversion (CCC 1437).",
      "Reconciliation with others: many sins wrong our neighbor, and simple justice asks us to do what we can to repair the harm, such as returning what was taken or restoring someone's good name (CCC 1459). Jesus teaches that if we remember at the altar that someone has something against us, we should first go and be reconciled (Matthew 5:23–24).",
      "What the Church asks, and what we choose: by divine law every Catholic is bound to do penance, each in his or her own way, and the Church sets common penitential days, every Friday and the season of Lent (canons 1249–1250). Who must fast or abstain, and who is excused, is explained in “What are the rules for fasting and abstinence?” Catholics are also bound to confess serious sins at least once a year (CCC 1457). Beyond these, the Church recommends other practices, such as spiritual exercises, pilgrimages, voluntary self-denial and works of charity (CCC 1438). They are chosen freely and prudently, suited to a person's health and state of life, and a confessor or spiritual director can help. The penance a confessor gives must take into account the penitent's situation and seek his or her spiritual good (CCC 1460).",
      "Penance never buys forgiveness: forgiveness is God's gift in Christ. The penance given in Confession helps repair the harm sin has done and configures us to Christ, “who alone expiated our sins once for all” (CCC 1460). Even this satisfaction is not ours apart from him: we make it through Christ, who strengthens us (CCC 1460). See “What is Confession?”",
      "Gentle, not harsh: conversion is not self-punishment, and penance must never harm health. People who are ill, or who have or have had an eating disorder, should follow the advice of a doctor and a priest about fasting. If worry about sin keeps troubling you, speak with one priest regularly and follow his guidance, as “What if I keep having unwanted thoughts, or I feel low and can't tell why?” explains. God's mercy is greater than our sins.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1427–1429", url: ccc("__P49") },
        { paragraphs: "1430–1432", url: ccc("__P4A") },
        { paragraphs: "1434–1439", url: ccc("__P4B") },
        { paragraphs: "1446", url: ccc("__P4C") },
        { paragraphs: "1451–1460", url: ccc("__P4D") },
      ],
      scripture: [
        { passage: "Mark 1:14–15", url: bible("mark/1") },
        { passage: "Acts 2:37–41", url: bible("acts/2") },
        { passage: "Luke 15:11–32", url: bible("luke/15") },
        { passage: "Joel 2:12–13", url: bible("joel/2") },
        { passage: "Ezekiel 36:24–28", url: bible("ezekiel/36") },
        { passage: "Psalm 51", url: bible("psalms/51") },
        { passage: "Matthew 6:1–18", url: bible("matthew/6") },
        { passage: "Luke 22:54–62", url: bible("luke/22") },
      ],
      documents: ["reconciliatio-et-paenitentia", "paenitemini"],
    },
    resources: ["st-augustine-confessions-8", "aquinas-summa-iii-q85"],
    related: ["confession", "how-to-go-to-confession", "mortal-and-venial-sin", "fasting-and-abstinence", "lent", "what-is-sin", "what-is-grace"],
  },
  {
    slug: "human-life-dignity",
    title: "Human Life and Dignity",
    question: "Why does the Church defend every human life?",
    alsoKnownAs: ["Sanctity of life", "Human dignity"],
    category: "morality",
    keywords: ["human dignity", "sanctity of life", "pro-life", "right to life", "euthanasia", "assisted suicide", "image of God", "Dignitas Infinita", "Evangelium Vitae", "consistent life", "disability", "death penalty", "capital punishment", "execution", "Catechism 2267", "medical aid in dying", "ordinary and extraordinary means", "palliative care"],
    summary:
      "Because every human being is created in the image of God and loved by him, every human life has a dignity that does not depend on age, health, ability, or usefulness. The Church therefore teaches that innocent human life must never be directly taken, from conception to natural death, and that the poor, the sick, and the vulnerable deserve special care.",
    explanation: [
      "Willed by God: “Every human life, from the moment of conception until death, is sacred because the human person has been willed for its own sake in the image and likeness of the living and holy God” (CCC 2319; Genesis 1:27).",
      "An infinite dignity: every human person has an infinite dignity, rooted in his or her very being, which can never be lost and which remains in every circumstance, condition, or situation the person may face (Dignitas Infinita 1).",
      "God is the Lord of life: “no one can under any circumstance claim for himself the right directly to destroy an innocent human being” (CCC 2258). The Church also teaches that legitimate defense of persons and societies is not an exception to this, because the aim is to protect life, not to kill the innocent (CCC 2263).",
      "The death penalty: for centuries the Church accepted that legitimate authority, after a fair trial, could use the death penalty to protect the common good, and theologians such as St. Thomas Aquinas defended it on that ground (Summa II-II q. 64 a. 2). St. John Paul II taught that cases in which it is absolutely necessary to defend society are very rare, if they exist at all in practice (Evangelium Vitae 56). In 2018 Pope Francis approved a revision of the Catechism, which now teaches that “the death penalty is inadmissible because it is an attack on the inviolability and dignity of the person,” and that the Church works for its abolition worldwide (CCC 2267). The 2024 declaration Dignitas Infinita names the death penalty among violations of human dignity (34). The Congregation for the Doctrine of the Faith explained the revision as a genuine development of doctrine that does not contradict earlier teaching of the Magisterium [cite:st-cdf-2267-letter-2018]. The teaching rests on the dignity that a person keeps even after committing the most serious crimes; it concerns punishment, and does not remove the right and duty of legitimate defense (CCC 2265).",
      "From conception to natural death: this applies to unborn children (see “What does the Church teach about abortion?”) and to the sick and dying: “direct euthanasia … is morally unacceptable” (CCC 2277). “Those whose lives are diminished or weakened deserve special respect” (CCC 2276).",
      "What euthanasia is and is not: the Church defines euthanasia as “an action or omission which of itself and by intention causes death, with the purpose of eliminating all suffering” (Evangelium Vitae 65) [cite:evangelium-vitae]. It is distinct from refusing “aggressive medical treatment” that no longer corresponds to the patient's real situation, because it is disproportionate to any expected result or excessively burdensome (Evangelium Vitae 65; CCC 2278). The Church also accepts painkillers and sedatives to relieve suffering even when they may shorten life, provided death is not intended (Evangelium Vitae 65; CCC 2279). Whether a treatment is proportionate depends on the patient's condition, the burdens and benefits of the treatment and the patient's own resources, and is judged case by case (Iura et Bona IV) [cite:st-iura-et-bona].",
      "Why the line is drawn there: the Catholic argument rests on the same principle as its teaching on abortion: it is never right deliberately to kill an innocent human being, whatever his or her condition (CCC 2277; Evangelium Vitae 57). A person's worth does not depend on health, independence or usefulness; to accept that some lives are no longer worth living is, Catholics argue, to make human dignity something others may judge to be lost. Choosing to stop a burdensome treatment accepts that death will come; giving a lethal dose intends to bring it about. Catholics also see compassion in accompanying the dying, through palliative care and presence, rather than in ending their lives. St. John Paul II confirmed that euthanasia is “a grave violation of the law of God,” teaching “taught by the ordinary and universal Magisterium” (Evangelium Vitae 65).",
      "The strongest case on the other side: supporters of euthanasia or assisted suicide, religious and secular, argue that respect for autonomy and compassion for unbearable suffering should allow competent adults to choose the time and manner of their death with medical help. Some philosophers add that there is no real moral difference between letting a patient die by withdrawing treatment and helping the patient die more quickly. Laws and proposals differ widely, from assisted suicide for the terminally ill to euthanasia for suffering without terminal illness.",
      "The Catholic response: the Church shares the concern to relieve suffering and to respect patients' decisions about treatment, which they may refuse when it is disproportionate or burdensome. It holds that intention and action make a real difference: refusing such treatment accepts a death that illness brings, while euthanasia intends and causes it (Evangelium Vitae 65). Catholics also argue that once a law accepts that some lives are no longer worth continuing, the sick, the disabled and the elderly may come to feel a duty to die; that is a prediction about social consequences, debated on the evidence, and the teaching does not rest on it. The disagreement finally concerns whether consent and compassion can ever justify deliberately killing an innocent person, which the Church holds they cannot.",
      "A wider vision: the Church's concern for dignity also includes poverty, the situation of migrants, violence against women, human trafficking, and war, themes treated in the 2024 declaration Dignitas Infinita. See also “What is Catholic social teaching?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "357", url: ccc("__P1B") },
        { paragraphs: "2258", url: ccc("__P7Y") },
        { paragraphs: "2263, 2265, 2267, 2276–2277", url: ccc("__P7Z") },
        { paragraphs: "2319", url: ccc("__P82") },
      ],
      scripture: [
        { passage: "Genesis 1:26–27", url: bible("genesis/1") },
        { passage: "Psalm 139:13–16", url: bible("psalms/139") },
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
      ],
      documents: ["evangelium-vitae", "dignitas-infinita", "st-cdf-2267-letter-2018"],
    },
    resources: ["evangelium-vitae", "st-iura-et-bona", ],
    related: ["abortion", "what-is-catholic-social-teaching", "ten-commandments", "why-did-god-create-us", "money-worries-and-job-loss", "maximilian-kolbe", "teresa-of-calcutta"],
  },
  {
    slug: "abortion",
    title: "Abortion",
    question: "What does the Church teach about abortion?",
    alsoKnownAs: ["Procured abortion", "Right to life of the unborn"],
    category: "morality",
    keywords: ["abortion", "Catholic teaching on abortion", "pro-life", "unborn child", "when does life begin", "excommunication abortion", "forgiveness after abortion", "Project Rachel", "Didache", "Evangelium Vitae", "is the embryo a person", "bodily autonomy", "abortion arguments", "ensoulment"],
    summary:
      "The Catholic Church teaches that human life must be respected and protected from the moment of conception, so direct abortion, intended either as an end or as a means, is a grave moral evil. This teaching has been constant since the first century. The Church also offers mercy and healing: anyone involved in an abortion can receive God's forgiveness through repentance and the sacrament of Reconciliation.",
    explanation: [
      "The teaching: “Human life must be respected and protected absolutely from the moment of conception” (CCC 2270). “Since the first century the Church has affirmed the moral evil of every procured abortion. This teaching has not changed and remains unchangeable” (CCC 2271).",
      "What “direct” means: the teaching concerns abortion “willed either as an end or a means” (CCC 2271). Complex medical situations require careful moral reasoning, and this general page cannot settle any particular case.",
      "Why the Church teaches this: the argument does not begin from Church authority but from two premises that can be examined by reason. First, from fertilization there exists a new living human organism, distinct from father and mother, which directs its own development; the Congregation for the Doctrine of the Faith wrote that from that point “a life is begun which is neither that of the father nor of the mother” (Declaration on Procured Abortion 12) [cite:cdf-procured-abortion]. That is an embryological claim, and standard embryology describes the beginning of a new organism in this way. Second, it is always gravely wrong deliberately to kill an innocent human being (CCC 2258, 2261). If both premises hold, direct abortion is the deliberate killing of an innocent human being. Disagreement almost always concerns the first premise's moral meaning: whether every living human organism is a person with a right to life.",
      "Being and functioning: many who defend abortion hold that personhood depends on capacities such as consciousness, self-awareness or the ability to value one's own future, which the embryo lacks. The Catholic reply is that a human being has those capacities by nature from the beginning, as a newborn or a sleeping adult has them without exercising them, and that making the right to life depend on present abilities would leave the weakest members of the human family without protection. The Congregation for the Doctrine of the Faith put the question this way: “how could a human individual not be a human person?”, while noting that the Magisterium has not committed itself to a philosophical definition of the moment the soul is infused (Donum Vitae I.1) [cite:st-donum-vitae].",
      "Ensoulment and history: medieval theologians, following Aristotle's biology, commonly held that the rational soul was infused some weeks after conception, and the law sometimes treated early and late abortion differently. The Church has never defined the moment of ensoulment. Its moral teaching did not depend on that question: the 1974 Declaration says the condemnation of abortion is “perfectly independent of the discussions on the moment of animation,” and that if a soul is even probably present, killing the embryo means accepting the risk of killing a human person (Declaration on Procured Abortion 13 and note 19) [cite:cdf-procured-abortion]. Christians condemned abortion from the Didache onward, through all these debates.",
      "What kind of teaching this is: the wrongness of direct abortion is not a prudential judgment or a disputed opinion. St. John Paul II, in communion with the bishops, declared that direct abortion “always constitutes a grave moral disorder, since it is the deliberate killing of an innocent human being,” teaching that is “based upon the natural law and upon the written Word of God” and “taught by the ordinary and universal Magisterium” (Evangelium Vitae 62) [cite:evangelium-vitae]. How the law should protect the unborn, what support societies owe to mothers and children, and how to apply the principle in rare medical cases where a mother's life is at risk involve further moral reasoning and, in part, prudential judgment.",
      "The strongest case on the other side: many people, religious and secular, hold that abortion is often morally permissible and should be legal, for different reasons. Some argue that an embryo or early fetus, though biologically human, is not yet a person, because personhood requires consciousness or interests it does not yet have. Others, following the philosopher Judith Jarvis Thomson in 1971, grant for the sake of argument that the fetus is a person and argue that no one can be required to use their body to keep another alive. Others hold that in a pluralist society the law should not impose a contested moral view. These are serious arguments, held in good faith.",
      "The Catholic response: to the first, that the capacities for consciousness belong to a human being by nature from the beginning, as they do to a newborn or a sleeping adult who is not exercising them, and that a right to life based on present abilities would no longer be equal. To the second, that abortion directly ends the child's life rather than merely withholding help, and that parents have duties to their own children that strangers do not; the Church acknowledges the real and sometimes immense burdens of pregnancy, including after rape, and holds that mothers must be surrounded with care (Evangelium Vitae 99). To the third, that the teaching rests on premises available to reason, not only on faith, and that every law on killing reflects a judgment about who is protected.",
      "Where the disagreement stands: the biological facts about the embryo's development are not in serious dispute. The disagreement is philosophical, about whether personhood belongs to every living human organism or depends on developed capacities, and about whether abortion is killing or the withdrawal of bodily support. Thoughtful people hold both views; Catholics believe reason, not faith alone, can show that every human being has an equal right to life.",
      "An early witness: the Didache, one of the earliest Christian writings, says, “you shall not murder a child by abortion nor kill that which is begotten” (Didache 2). The Letter to Diognetus describes Christians as those who “beget children; but they do not destroy their offspring.”",
      "Mercy, not only law: the Church attaches the canonical penalty of excommunication to procuring a completed abortion, but “the Church does not thereby intend to restrict the scope of mercy” (CCC 2272). Pope Francis granted all priests the faculty to absolve the sin of procured abortion (Misericordia et Misera 12).",
      "To women who have had an abortion, St. John Paul II wrote with honesty and tenderness: what happened was, and remains, gravely wrong, but they should not give in to discouragement or lose hope, because the Father of mercies is ready to give them his forgiveness and peace in the Sacrament of Reconciliation (Evangelium Vitae 99). In the United States, Project Rachel Ministry, “a diocesan-based network of priests, religious, counselors, and laypeople,” offers confidential help to anyone who has been involved in an abortion, “open to people of all faiths or no faith” (USCCB).",
      "Objective wrong and personal responsibility are distinct: many factors can lessen a person's culpability, which only God judges (CCC 1735, 1861). This page explains the Church's general teaching; it is not personal pastoral, medical, or legal advice. For a particular situation, speak with a priest.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1735", url: ccc("__P5N") },
        { paragraphs: "2270–2275", url: ccc("__P7Z") },
      ],
      scripture: [
        { passage: "Jeremiah 1:4–5", url: bible("jeremiah/1") },
        { passage: "Psalm 139:13–16", url: bible("psalms/139") },
        { passage: "Luke 1:39–44", url: bible("luke/1") },
      ],
      documents: ["evangelium-vitae", "misericordia-et-misera"],
    },
    resources: ["cdf-procured-abortion", "st-donum-vitae", "evangelium-vitae", "usccb-abortion-healing", "ca-abortion-early-church", "didache"],
    related: ["human-life-dignity", "confession", "returning-after-mortal-sin", "mortal-and-venial-sin"],
  },
  {
    slug: "sexuality",
    title: "Sexuality and Chastity",
    question: "What does the Church teach about sex and chastity?",
    alsoKnownAs: ["Chastity", "Sexual morality"],
    category: "morality",
    keywords: ["sex", "chastity", "sexual morality", "sex before marriage", "contraception", "natural family planning", "pornography", "same-sex attraction", "Humanae Vitae", "purity", "marriage", "why wait until marriage", "Theology of the Body", "birth control", "why is contraception wrong"],
    summary:
      "The Church teaches that sexuality is a good gift of God that involves the whole person, body and soul, and is meant for the total, faithful, and fruitful self-giving of husband and wife in marriage. Chastity, the virtue that integrates sexuality within the person, is a call for everyone, married or single, according to their state of life. The Church teaches that sexual acts outside marriage are morally wrong, while entrusting the judgment of persons to God and offering his mercy and grace to all who struggle.",
    explanation: [
      "A good gift: God created human beings male and female, in his image, and blessed them (Genesis 1:27–28). “Sexuality affects all aspects of the human person in the unity of his body and soul” (CCC 2332).",
      "Made for marriage: “Sexuality is ordered to the conjugal love of man and woman” (CCC 2360). It is “realized in a truly human way only if it is an integral part of the love by which a man and woman commit themselves totally to one another until death” (CCC 2361). The union of spouses has two meanings, unitive and procreative, which “cannot be separated” (CCC 2363; Humanae Vitae 12). The Church accepts natural methods of spacing births based on the infertile periods, and teaches that contraception is morally wrong (CCC 2370).",
      "Why the Church teaches this about contraception: St. Paul VI based the teaching on “the inseparable connection, established by God, which man on his own initiative may not break, between the unitive significance and the procreative significance” of the marriage act (Humanae Vitae 12) [cite:humanae-vitae]. The Church does not teach that every act must result in a child, or that couples must have as many children as possible: spouses may space births for serious reasons by using the infertile periods (Humanae Vitae 16; CCC 2368). Paul VI argued that the two cases differ: in one the couple make use of the body's natural rhythm, in the other they act to render a particular act infertile (Humanae Vitae 16). The argument is about the meaning of the act itself, not only about consequences.",
      "Principle, prediction and disputed questions: the moral principle is the inseparability of the unitive and procreative meanings. Paul VI also predicted social consequences, such as an easier road to infidelity and a loss of respect for women (Humanae Vitae 17); those are empirical predictions, which can be debated on the evidence, and the teaching does not rest on them. The teaching is authoritative and has been repeatedly reaffirmed (CCC 2370). Whether it has been taught infallibly by the ordinary and universal Magisterium is a question theologians dispute; it has not been solemnly defined. Many Catholics find it hard, and the Church asks them to study its reasons, pray and keep coming to the sacraments, not to pretend the difficulty is absent.",
      "Chastity for everyone: chastity “means the successful integration of sexuality within the person” (CCC 2337). “All the baptized are called to chastity” in keeping with their state of life, married, single, or consecrated (CCC 2348–2349). It “has laws of growth which progress through stages marked by imperfection and too often by sin” (CCC 2343).",
      "Acts contrary to chastity: the Catechism names acts such as lust, masturbation, fornication, pornography, prostitution, and rape as contrary to chastity (CCC 2351–2356), and notes that various factors can lessen a person's moral responsibility (CCC 2352).",
      "Same-sex attraction: the Church teaches that homosexual acts are contrary to the natural law, and that people with deep-seated homosexual tendencies “must be accepted with respect, compassion, and sensitivity. Every sign of unjust discrimination in their regard should be avoided” (CCC 2357–2358). Like everyone, they are called to chastity, supported by friendship, prayer, and grace (CCC 2359).",
      "Mercy and growth: the Church judges acts, but “we must entrust judgment of persons to the justice and mercy of God” (CCC 1861). Christ's forgiveness is offered in Confession. This page explains the Church's general teaching; it is not personal pastoral, medical, or legal advice. For a particular situation, speak with a priest.",
      "The underlying vision: the Church's teaching begins with who we are, not with a list of rules. God “is love and in himself he lives a mystery of personal loving communion,” and he created man and woman with “the vocation, and thus the capacity and responsibility, of love and communion” (CCC 2331). The body is not merely something we use: Paul reminds believers that their bodies are temples of the Holy Spirit who dwells in them (1 Corinthians 6:19). Sexual union expresses a total gift of self, which is why the Church teaches that it belongs within marriage, where that gift is complete, faithful, and open to life (CCC 2337, 2360–2363).",
      "Chastity as freedom: chastity is not repression but “the successful integration of sexuality within the person” (CCC 2337), and it is a virtue for married and single people alike (CCC 2348). It grows through self-knowledge, prayer, the sacraments, and good friendships, and it is honest about setbacks: “Self-mastery is a long and exacting work. One can never consider it acquired once and for all” (CCC 2342).",
      "Pastoral honesty: many people find this teaching hard, including committed Catholics. The Church asks those who struggle not to give up but to keep coming to Christ in prayer and Confession, and it insists that every person be met “with respect, compassion, and sensitivity” (CCC 2358). For questions about your own life, a priest can help in confidence.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1861", url: ccc("__P6C") },
        { paragraphs: "2331–2336", url: ccc("__P84") },
        { paragraphs: "2337–2359", url: ccc("__P85") },
        { paragraphs: "2360–2370", url: ccc("__P86") },
      ],
      scripture: [
        { passage: "Genesis 1:27–28", url: bible("genesis/1") },
        { passage: "Matthew 19:4–6", url: bible("matthew/19") },
        { passage: "1 Corinthians 6:18–20", url: bible("1corinthians/6") },
        { passage: "1 Corinthians 6:12–20", url: bible("1corinthians/6") },
      ],
      documents: ["humanae-vitae", "gaudium-et-spes", "truth-and-meaning-of-human-sexuality"],
    },
    resources: ["humanae-vitae", ],
    related: ["marriage-sacrament", "how-catholics-decide-right-and-wrong", "mortal-and-venial-sin", "confession"],
    debate: {
      catholicPosition: {
        summary:
          "Sexual union belongs within marriage, where its unitive and procreative meanings belong together. Contraception, which deliberately renders a sexual act infertile, is morally wrong, while spacing births for serious reasons through the infertile periods is permitted (CCC 2360–2370; Humanae Vitae 12, 14, 16). This is authoritative teaching, though not solemnly defined.",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Most Protestant churches today accept contraception within marriage as a matter of responsible parenthood, holding that the procreative purpose of marriage is fulfilled across a marriage as a whole rather than in each act. Until the twentieth century, Protestant churches generally opposed contraception, and some Protestants still do.",
          variations:
            "Positions differ: mainline churches generally accept contraception; many evangelicals accept it within marriage while rejecting methods that may act after conception; a minority, sometimes for reasons close to the Catholic argument, reject it.",
          arguments: [
            {
              id: "totality-of-marriage",
              claim: "Openness to children applies to marriage as a whole, not to every act; a couple who use contraception for a time are still open to life.",
              response:
                "Paul VI considered this argument, from the “principle of totality,” before writing Humanae Vitae (Humanae Vitae 3). He answered that each marriage act keeps its own meaning, and that its unitive and procreative meanings may not be deliberately separated in a particular act (Humanae Vitae 12, 14). Catholics do not require every act to result in a child: the infertile periods are used legitimately. They hold that it is the deliberate act of making an act infertile that changes its meaning.",
              authority: "doctrine",
              reply: { objection: "Natural family planning also aims to avoid children. If the intention is the same, the difference between methods seems trivial.", response: "Paul VI acknowledged that the intention may be the same and still held that the two cases “are completely different”: in one the couple use a natural rhythm the body already has, in the other they act to remove fertility from an act (Humanae Vitae 16). Catholics argue that the moral character of an act depends on what is done, not only on its purpose. Many people find this distinction unpersuasive, and it remains the heart of the disagreement." },
              standing: "The disagreement concerns whether each sexual act, or only the marriage as a whole, must remain open to life. Paul VI rejected the second view, noting that the papal advisory commission had not been in complete agreement and that some of the criteria proposed within it were at variance with the Church's moral teaching (Humanae Vitae 6); the teaching has been reaffirmed since, and Catholic theologians differ on whether it has been taught infallibly.",
              ask: ["Why is contraception wrong", "Birth control in marriage", "Natural family planning is the same as contraception"],
            },
          ],
          sources: [],
        },
      ],
    },
  },
  {
    slug: "what-is-catholic-social-teaching",
    title: "Catholic Social Teaching",
    question: "What is Catholic social teaching?",
    alsoKnownAs: ["Social doctrine", "Catholic social thought"],
    category: "morality",
    keywords: ["Catholic social teaching", "social justice", "common good", "subsidiarity", "solidarity", "option for the poor", "dignity of work", "Rerum Novarum", "care for creation", "Catholic politics"],
    summary:
      "Catholic social teaching is the Church's teaching on how to build a just society, drawn from the Gospel and from reason and developed especially since Pope Leo XIII's encyclical Rerum Novarum in 1891. Its core principles are the dignity of the human person, the common good, subsidiarity, and solidarity, with special concern for the poor and vulnerable, workers, families, and the care of creation.",
    explanation: [
      "A body of teaching: “The Church's social teaching comprises a body of doctrine, which is articulated as the Church interprets events in the course of history … in the light of the whole of what has been revealed by Jesus Christ” (CCC 2422). It developed in the nineteenth century, when the Gospel met modern industrial society (CCC 2421).",
      "Four principles: the Compendium of the Social Doctrine of the Church calls the dignity of the human person, the common good, subsidiarity, and solidarity the core principles of Catholic social teaching (Compendium 160).",
      "What they mean: the common good is “the sum total of social conditions which allow people, either as groups or as individuals, to reach their fulfillment more fully and more easily” (CCC 1906). Subsidiarity means that a larger community “should not interfere in the internal life of a community of a lower order,” but support it when needed (CCC 1883). Solidarity, also called “friendship” or “social charity,” is a demand of human and Christian brotherhood (CCC 1939).",
      "Seven themes: the U.S. bishops summarize the tradition in seven themes: life and dignity of the human person; call to family, community, and participation; rights and responsibilities; option for the poor and vulnerable; the dignity of work and the rights of workers; solidarity; and care for God's creation.",
      "Rooted in the Gospel: Jesus said that what we do for the least of his brothers and sisters we do for him (Matthew 25:31–46), and “it is by what they have done for the poor that Jesus Christ will recognize his chosen ones” (CCC 2443).",
      "Not a party program: the Church offers moral judgment on social and economic matters “when the fundamental rights of the person or the salvation of souls requires it,” with a mission distinct from that of political authorities (CCC 2420). It has rejected both totalitarian and atheistic ideologies and the “absolute primacy of the law of the marketplace over human labor” (CCC 2425).",
      "Principles and prudential judgments: Catholic social teaching contains principles that bind every Catholic, such as the dignity of every person, the common good and the duty to care for the poor, and some judgments that admit no exception, such as the condemnation of the deliberate killing of the innocent. How best to apply the principles in a particular economic or political policy is often a prudential judgment. The Second Vatican Council noted that “with equal sincerity some of the faithful will disagree with others on a given matter,” and that no one may “appropriate the Church's authority” for his own opinion (Gaudium et Spes 43) [cite:gaudium-et-spes]. Distinguishing the two prevents both treating every policy view as Catholic doctrine and treating the principles themselves as optional.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1883", url: ccc("__P6G") },
        { paragraphs: "1905–1906", url: ccc("__P6K") },
        { paragraphs: "1939", url: ccc("__P6Q") },
        { paragraphs: "2419–2425", url: ccc("__P8C") },
        { paragraphs: "2443–2448", url: ccc("__P8F") },
      ],
      scripture: [
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
        { passage: "Luke 4:16–21", url: bible("luke/4") },
        { passage: "James 2:14–17", url: bible("james/2") },
      ],
      documents: ["compendium-social-doctrine", "rerum-novarum", "gaudium-et-spes"],
    },
    resources: ["usccb-seven-themes", "video-cc-social-teaching", "video-ascension-cst-one-thing", "video-godsplaining-cst"],
    related: ["human-life-dignity", "ten-commandments", "what-is-sin", "why-did-god-create-us", "money-worries-and-job-loss", "money-success-and-generosity", "pier-giorgio-frassati", "teresa-of-calcutta"],
  },
  {
    slug: "virtues",
    title: "Virtue and Growing in Holiness",
    question: "What are the virtues?",
    alsoKnownAs: ["Theological virtues", "Cardinal virtues", "Holiness"],
    category: "morality",
    core: 2, // Spiritual Warfare Phase 1 (2026-12-18): the first two paragraphs shown open.
    keywords: ["virtue", "virtues", "faith hope and charity", "faith hope and love", "cardinal virtues", "prudence", "justice", "fortitude", "courage", "temperance", "self-control", "holiness", "become a better person", "good habits", "character", "spiritual growth", "fruits of the Spirit", "works of mercy", "corporal works of mercy", "spiritual works of mercy", "feed the hungry", "visit the sick"],
    summary:
      "A virtue is a firm habit of doing good. Catholics speak of three theological virtues, faith, hope, and charity, which are God's gifts uniting us to him, and four cardinal virtues, prudence, justice, fortitude, and temperance, in which we grow by practice, strengthened by grace. Holiness is not a matter of rare heroics but of growing, day by day, in love for God and neighbor.",
    explanation: [
      "What virtue is: “A virtue is an habitual and firm disposition to do the good. It allows the person not only to perform good acts, but to give the best of himself” (CCC 1803). Paul urges believers to fill their minds with whatever is true, honorable, just, pure, lovely, and gracious, with whatever is excellent and worthy of praise (Philippians 4:8).",
      "Faith, hope, and charity: the theological virtues “relate directly to God” (CCC 1812) and are poured into us by God (CCC 1813). Faith believes God and all he has revealed (CCC 1814); hope desires heaven and trusts Christ's promises (CCC 1817); charity loves God above all things and our neighbor as ourselves for love of God (CCC 1822). Paul concludes that faith, hope, and love remain, and that the greatest of these is love (1 Corinthians 13:13). Charity “is the form of the virtues,” the source and goal of all the others (CCC 1827).",
      "The cardinal virtues: four virtues “play a pivotal role and accordingly are called ‘cardinal’; all the others are grouped around them” (CCC 1805). The Book of Wisdom already names them, saying that Wisdom teaches self-control and prudence, justice and courage (Wisdom 8:7). Prudence discerns our true good and the right way to reach it (CCC 1806); justice gives God and neighbor their due (CCC 1807); fortitude keeps us firm in difficulties and constant in doing good (CCC 1808); temperance moderates the attraction of pleasures (CCC 1809).",
      "Grace and effort: human virtues grow “by deliberate acts and by a perseverance ever-renewed in repeated efforts,” and they are “purified and elevated by divine grace” (CCC 1810). Grace does not replace our effort, and our effort cannot replace grace. Prayer, the sacraments, and the gifts of the Holy Spirit sustain this growth (CCC 1811, 1830–1831).",
      "An early witness: St. Augustine described the cardinal virtues as forms of love for God: “temperance is love giving itself entirely to that which is loved; fortitude is love readily bearing all things for the sake of the loved object; justice is love serving only the loved object, and therefore ruling rightly; prudence is love distinguishing with sagacity between what hinders it and what helps it” (On the Morals of the Catholic Church 15).",
      "Living them day to day (suggestions, not rules): faith, pray the Creed and read the Gospels; hope, in hard times entrust the future to God instead of giving in to despair; charity, do a concrete act of kindness each day, especially for someone hard to love; prudence, before important decisions, pray, seek good advice, and consider the consequences; justice, be honest at work, pay what you owe, and stand up for the vulnerable; fortitude, do what is right when it costs you and keep praying when it is hard; temperance, practice moderation in food, drink, screens, and spending, for example through Friday penance.",
      "The works of mercy: love becomes concrete in “charitable actions by which we come to the aid of our neighbor in his spiritual and bodily necessities” (CCC 2447). The traditional list, given in the Compendium of the Catechism, has seven corporal works of mercy (feed the hungry, give drink to the thirsty, clothe the naked, shelter the homeless, visit the sick, visit the imprisoned, bury the dead) and seven spiritual works of mercy (counsel the doubtful, instruct the ignorant, admonish sinners, comfort the afflicted, forgive offenses, bear wrongs patiently, pray for the living and the dead). The U.S. bishops' list also includes giving alms to the poor, which the Catechism calls “one of the chief witnesses to fraternal charity” (CCC 2447). They come from Jesus' own teaching: at the last judgment the King says that whatever was done for the least of his brothers and sisters was done for him (Matthew 25:31–46). In practice: bring a meal to a neighbor, give to a food bank, visit someone in the hospital or a nursing home, go to a funeral, listen to someone who is struggling, forgive a hurt, pray for the dead by name.",
      "Holiness: all Christians, in every state of life, are called to holiness (CCC 2013). “There is no holiness without renunciation and spiritual battle” (CCC 2015), but holiness is above all growth in love. Peter urges believers to add to their faith goodness, then knowledge, self-control, perseverance, godliness, affection for one another, and finally love (2 Peter 1:5–7). The fruits of the Spirit are signs of this growth (Galatians 5:22–23; CCC 1832).",
      "Virtues against the capital sins: Christian tradition pairs virtues with the vices they oppose: humility against pride, generosity and detachment against greed, chastity against lust, charity and kindness against envy, temperance against gluttony, meekness and patience against anger, and diligence and zeal for God against sloth. These are traditional teaching associations, not a complete or exclusive list, and charity animates all the virtues (CCC 1827). With God's grace, practicing the opposite virtue is one of the most practical ways to resist temptation, though it does not end every struggle; see What are the seven deadly sins?",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1803", url: ccc("__P64") },
        { paragraphs: "1804–1811", url: ccc("__P65") },
        { paragraphs: "1812–1829", url: ccc("__P66") },
        { paragraphs: "1830–1832", url: ccc("__P67") },
        { paragraphs: "2013–2016", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "Philippians 4:8–9", url: bible("philippians/4") },
        { passage: "1 Corinthians 13:1–13", url: bible("1corinthians/13") },
        { passage: "Wisdom 8:7", url: bible("wisdom/8") },
        { passage: "2 Peter 1:3–11", url: bible("2peter/1") },
        { passage: "Galatians 5:22–25", url: bible("galatians/5") },
      ],
      documents: [],
    },
    resources: ["augustine-morals-catholic-church", "aquinas-summa-i-ii-q61", "video-pine-virtues", "video-ti-virtue-happiness", "desales-introduction-devout-life", "usccb-corporal-works-of-mercy", "usccb-spiritual-works-of-mercy"],
    related: ["what-is-faith", "ten-commandments", "how-catholics-decide-right-and-wrong", "how-to-pray", "after-becoming-catholic", "what-is-grace", "capital-sins", "temptation"],
  },
];
