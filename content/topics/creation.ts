// Learn › What Catholics Believe: creation, the purpose of human life, divine providence, and original sin.
// Phase 5B (2026-12-18): "What is divine providence?" added after Creation (CCC 302–314 follow the creation articles).
// Scripture is paraphrased, not quoted; each passage was read in context and each Catechism quotation checked against
// vatican.va. Its pastoral paragraphs (suffering, trust and action) are editorial and pending qualified review.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const creationTopics: Topic[] = [
  {
    slug: "why-did-god-create-us",
    title: "Why God Created Us",
    question: "Why did God create us?",
    alsoKnownAs: ["Purpose of life", "Meaning of life"],
    category: "beliefs",
    keywords: ["why did God create us", "purpose of life", "meaning of life", "why am I here", "what is the purpose of life", "know love and serve God", "image of God", "human dignity", "restless heart", "does God love me", "does my life have meaning", "purpose of life", "why am I here"],
    summary:
      "God created us out of love, not because he needed anything, but to share his own goodness and life. The Church teaches that we were made to know, love, and serve God in this life and to be happy with him forever. Every human being is willed by God for his or her own sake and called to communion with him, and this is the deepest source of human dignity.",
    explanation: [
      "Out of love, not need: God created all things “not to increase his glory, but to show it forth and to communicate it” (St. Bonaventure, quoted in CCC 293). The world is not the product of necessity or chance; it comes from God's free will to share his being, wisdom, and goodness (CCC 295).",
      "To know and love God: the human person is the only visible creature “able to know and love his creator” and “the only creature on earth that God has willed for himself” (CCC 356). In the Catechism's words, “God put us in the world to know, to love, and to serve him, and so to come to paradise” (CCC 1721).",
      "Free, so that we can love: God created us free, so that we might “of [our] own accord seek [our] Creator” (CCC 1730). In The Moral Universe (1936), Archbishop Fulton Sheen asked why God made a world in which we can fail. He answered that God could have made a world in which everything acts by necessity, the way fire is hot and ice is cold, but chose instead to make free persons, so that character and virtue could grow and their allegiance to him could be freely given, even though that same freedom makes refusal possible. In his words, “It is only the man who has the possibility of saying ‘no’ who can have so much charm in his heart when he says ‘yes’” [cite:sheen-moral-universe].",
      "A restless heart: “The desire for God is written in the human heart, because man is created by God and for God” (CCC 27). St. Augustine prayed, “You made us for yourself, and our heart is restless until it rests in you” (Confessions I.1, translated from the Latin).",
      "Dignity: because we are made in God's image, each person “is not just something, but someone,” capable of knowing himself, giving himself freely, and entering into communion with others and with God (CCC 357). Writing in 1941, when dictatorships were denying human rights, Sheen put it simply: each person's worth comes from being made by God, not from being recognized by the State [cite:sheen-declaration-of-dependence].",
      "Fulfillment: the purpose of life is fully revealed in Jesus Christ, who calls us to share the life of the Trinity forever (CCC 1721). Fr. Mike Schmitz draws out what this means for each person: God knows why you are alive, and he loves you better than you love yourself, so the life you were made for is the one God wants for you, and you can trust him [cite:schmitz-purpose-in-life]. See “What is heaven?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "27", url: ccc("__P9") },
        { paragraphs: "293–295", url: ccc("__P19") },
        { paragraphs: "356–357", url: ccc("__P1B") },
        { paragraphs: "1721", url: ccc("__P5K") },
        { paragraphs: "1730", url: ccc("__P5M") },
      ],
      scripture: [
        { passage: "Genesis 1:26–31", url: bible("genesis/1") },
        { passage: "Psalm 8", url: bible("psalms/8") },
        { passage: "Ephesians 1:3–6", url: bible("ephesians/1") },
      ],
      documents: ["gaudium-et-spes"],
    },
    resources: ["sheen-moral-universe", "sheen-declaration-of-dependence", "schmitz-purpose-in-life", "barron-argument-from-desire", "video-ascension-whats-the-point", "video-barron-meaningful-life", "video-ciy-1-know-and-love-god"],
    related: ["who-is-god", "creation", "heaven", "what-is-grace", "discovering-your-vocation"],
  },
  {
    slug: "creation",
    core: 3,
    title: "Creation",
    question: "Did God create the world?",
    alsoKnownAs: ["Creation from nothing", "Creatio ex nihilo", "God the Creator"],
    category: "beliefs",
    keywords: ["creation", "did God create the world", "Creator", "creation from nothing", "ex nihilo", "Genesis 1", "six days", "Big Bang", "who made the universe", "God sustains the world"],
    summary:
      "Yes. Catholics believe that God freely created everything that exists, visible and invisible, out of nothing, and that he keeps all things in existence at every moment. Creation is not only a past event but an ongoing relationship of dependence on God. This faith concerns why anything exists at all; it does not compete with scientific accounts of how the universe has developed.",
    explanation: [
      "The Creed: Christians confess God as “Creator of heaven and earth,” “of all that is, seen and unseen” (CCC 279), echoing the opening of the Bible, which begins with God creating the heavens and the earth (Genesis 1:1).",
      "Out of nothing: God “needs no pre-existent thing or any help in order to create”; he creates freely “out of nothing” (CCC 296). Creation is an act of his love and wisdom, not a necessity or an emanation of his substance (CCC 295–296).",
      "Held in being: God does not create and then step away. He “at every moment, upholds and sustains them in being, enables them to act and brings them to their final end” (CCC 301).",
      "Reading Genesis: “Scripture presents the work of the Creator symbolically as a succession of six days” (CCC 337). The sacred text teaches “the truths revealed by God for our salvation,” not a scientific account of how the cosmos formed (CCC 337).",
      "Creation and science: scientific studies have “splendidly enriched our knowledge of the age and dimensions of the cosmos, the development of life-forms and the appearance of man” (CCC 283). Cosmologists date the universe to around 13.8 billion years. Faith asks a question of another order: not only when and how the universe arose, but what it means and whether it comes from “a transcendent, intelligent and good Being called ‘God’” (CCC 284). See “Are faith and science in conflict?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "279, 283–284, 290–301", url: ccc("__P19") },
        { paragraphs: "337", url: ccc("__P1A") },
      ],
      scripture: [
        { passage: "Genesis 1:1–2:3", url: bible("genesis/1") },
        { passage: "Psalm 104", url: bible("psalms/104") },
        { passage: "John 1:1–3", url: bible("john/1") },
        { passage: "2 Maccabees 7:28", url: bible("2maccabees/7") },
      ],
      documents: ["vatican-i-dei-filius"],
    },
    resources: ["nasa-universe", "video-barron-misreading-genesis", "video-ti-genesis-creation-accounts", "video-ti-creation-isnt"],
    related: ["why-did-god-create-us", "creation-and-evolution", "faith-and-science", "who-is-god", "francis-of-assisi"],
  },
  {
    slug: "divine-providence",
    core: 2,
    title: "Divine Providence",
    question: "What is divine providence?",
    alsoKnownAs: ["Providence", "God's plan", "God's care for creation"],
    category: "beliefs",
    keywords: ["providence", "divine providence", "God's plan", "does God have a plan", "does God have a plan for my life", "God's will", "is God in control", "does God control everything", "everything happens for a reason", "God's care", "trust God's plan", "trusting God", "free will and God's plan", "does God cause evil", "does God cause suffering", "is my suffering a punishment", "is illness a punishment from God", "all things work for good", "Romans 8:28", "sparrows", "fate", "luck", "coincidence", "first cause", "secondary causes"],
    summary:
      "Divine providence is God's loving care for everything he has made: the ways by which he guides creation toward the good he intends for it. God cares for the smallest things and for the whole of history, and he works through his creatures, including our free choices. He is never the cause of moral evil, though he permits it, and he can bring good even out of evil. Trusting his providence does not mean expecting a particular outcome or neglecting practical care; it means doing what is ours to do and leaving the rest in his hands.",
    explanation: [
      "God cares for everything: creation did not come from God's hands complete; it was made “in a state of journeying” toward a perfection God intends, and providence is the name for the ways he guides it there (CCC 302). His care is “concrete and immediate,” reaching “from the least things to the great events of the world and its history” (CCC 303). Jesus says that not even a sparrow falls to the ground without the Father knowing, that the hairs of our head are counted, and so we need not be afraid (Matthew 10:29–31).",
      "Through his creatures and our freedom: God is the master of his plan, but he carries it out with his creatures' cooperation, not out of weakness but from his greatness and goodness, giving them “the dignity of acting on their own” (CCC 306). He is at work in all that happens, and created things are real causes too: a doctor's skill, a farmer's work, our own choices (CCC 308). To human beings he even gives a free share in his providence, entrusting the earth to their care (CCC 307).",
      "Moral evil and suffering: the Church distinguishes physical evil, such as illness and natural disaster, which exists while creation has not yet reached its perfection (CCC 310), from moral evil, the evil of sin freely chosen by angels and human beings, which is far more harmful (CCC 311). God is “in no way, directly or indirectly, the cause of moral evil.” He permits it because he respects the freedom of his creatures and, mysteriously, knows how to draw good from it (CCC 311). Why God allows evil and suffering is a question to which “no quick answer will suffice”; only the Christian faith as a whole answers it (CCC 309). A fuller treatment is in “Why does God allow suffering?”",
      "Good from evil: Joseph told the brothers who had sold him that they had meant him harm, but God had meant it for good, to save many lives (Genesis 50:20; CCC 312). From the greatest evil ever done, the rejection and death of God's Son, God brought the greatest good, our redemption, yet “evil never becomes a good” (CCC 312). The Catechism renders Paul's words: “We know that in everything God works for good for those who love him” (Romans 8:28; CCC 313). The ways of providence are often hidden from us; we will know them fully only when we see God face to face (CCC 314).",
      "Suffering is not a verdict: when the disciples asked whose sin had caused a man's blindness, Jesus answered that neither the man nor his parents had sinned (John 9:1–3). Illness, tragedy and hardship are not necessarily punishment for sin, a sign of the devil's activity, or proof of weak faith, and no one should claim to know God's reasons for a particular sorrow. Christians may bring their grief and their questions honestly to God, as Job and the psalmists did.",
      "Trust and action together: trusting providence is not fatalism. Jesus tells his disciples not to be consumed by worry, because the Father knows what they need, and to seek first his kingdom (Matthew 6:25–34). The Catechism calls this “the filial trust that cooperates with our Father's providence”: Jesus “is not inviting us to idleness, but wants to relieve us from nagging worry and preoccupation” (CCC 2830). So we pray, and we also work, plan, see a doctor and take the next responsible step; God works through these means (CCC 306–308). Trust is not a guarantee of a particular earthly outcome: in Gethsemane Jesus asked that the cup might pass from him, and entrusted himself to the Father's will (Matthew 26:39).",
      "First and secondary causes: theologians put the same truth this way. God is the first cause, who gives everything its being and acts in and through all things; creatures are secondary causes, which truly act by the powers God gives them (CCC 308). The two are not rivals: what a creature does, it does by God's power, and God's action does not crowd out the creature's own.",
      "Providence and spiritual warfare: Satan is a creature; his power is real but not infinite, and he “cannot prevent the building up of God's reign” (CCC 395). The Catechism calls it “a great mystery that providence should permit diabolical activity,” and answers with Paul's words: “we know that in everything God works for good with those who love him” (CCC 395). Christians therefore resist evil without fear, trusting the Father's care (see “Is Satan real?”).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "302–314", url: ccc("__P19") },
        { paragraphs: "395", url: ccc("__P1C") },
        { paragraphs: "2830", url: ccc("__PAA") },
      ],
      scripture: [
        { passage: "Matthew 10:29–31", url: bible("matthew/10") },
        { passage: "Matthew 6:25–34", url: bible("matthew/6") },
        { passage: "Genesis 50:15–21", url: bible("genesis/50") },
        { passage: "Romans 8:28", url: bible("romans/8") },
        { passage: "John 9:1–3", url: bible("john/9") },
        { passage: "Matthew 26:36–46", url: bible("matthew/26") },
      ],
    },
    resources: ["augustine-enchiridion", "st-summa-i-q22"],
    related: ["trusting-god-when-anxious", "problem-of-evil", "unanswered-prayer", "what-is-grace", "satan-and-demons", "creation"],
  },
  {
    slug: "original-sin",
    core: 4,
    title: "Original Sin",
    question: "What is original sin?",
    alsoKnownAs: ["The Fall", "Concupiscence"],
    category: "beliefs",
    keywords: ["original sin", "the Fall", "Adam and Eve", "Genesis 3", "concupiscence", "are babies born with sin", "inherited sin", "Romans 5", "first sin", "why do we sin", "inherited guilt", "the Fall", "Adam and Eve", "concupiscence", "why are babies baptized", "contracted not committed", "total depravity", "protoevangelium", "Genesis 3:15", "image of God", "polygenism", "Pelagius"],
    summary:
      "Original sin is the state in which every human being is born: deprived of the original holiness and justice God intended, as a consequence of the first sin of our first parents. It is not a personal fault that we committed, but a wound in human nature, which is subject to ignorance, suffering, and death and inclined to sin. Christ's grace, given in Baptism, takes away original sin, though the inclination to sin remains as a struggle.",
    explanation: [
      "The first sin: “Man, tempted by the devil, let his trust in his Creator die in his heart and, abusing his freedom, disobeyed God's command” (CCC 397). The account in Genesis 3 “uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390).",
      "Passed on to all: St. Paul writes that sin came into the world through one man, and death came through sin (Romans 5:12). How this happens “is a mystery that we cannot fully understand” (CCC 404).",
      "Not personal guilt: original sin “does not have the character of a personal fault in any of Adam's descendants.” Human nature “has not been totally corrupted”; it is wounded, subject to ignorance, suffering, and death, and inclined to sin, an inclination called concupiscence (CCC 405).",
      "The remedy: Baptism, “by imparting the life of Christ's grace, erases original sin and turns a man back towards God,” though its consequences remain as a call to spiritual struggle (CCC 405). Christ is the new Adam, through whose obedience many will be made righteous (Romans 5:19).",
      "Settled teaching and open questions: the doctrine of original sin is established Church teaching. How it is to be related to scientific accounts of human origins is still being studied by theologians; see “Can Catholics accept evolution?”",
      "Made good first: the Bible's story does not begin with sin. God makes human beings in his image and likeness, blesses them, and finds everything he has made very good (Genesis 1:26–31). The NABRE note explains that image and likeness express the worth of human beings, who have value in themselves. Original sin wounds this goodness but does not erase it: human nature “has not been totally corrupted” (CCC 405), and “the dignity of man rests above all on the fact that he is called to communion with God” (CCC 27).",
      "The beginning: God created human beings in friendship with him, sharing his life in what the Church calls an original “state of holiness and justice” (CCC 375). Genesis presents this friendship in the garden, where the man and woman are at peace with God, with each other, and with creation (Genesis 2).",
      "What Genesis teaches: “The account of the fall in Genesis 3 uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390). Tempted to grasp at being like God on their own terms (Genesis 3:5), our first parents distrusted God and disobeyed. They lost the grace of original holiness, became afraid of God, and their harmony with each other and with creation was broken (CCC 399–400).",
      "Reading Genesis 3: the chapter is carefully crafted. The NABRE notes point to a wordplay between “naked” and “cunning” (the couple seek to be wise and discover that they are naked), and observe that each consequence touches both a person and a basic relationship. The serpent's promise can be read “like gods” or “like God”: the temptation is to be like God, but without God (CCC 398). Christian tradition, from St. Irenaeus on, has read 3:15, the enmity between the serpent and the woman's offspring, as the first announcement of a Redeemer (CCC 410–411).",
      "Doctrine and interpretation: the Church teaches as doctrine that human history is marked from its beginning by a first sin freely committed, that it affects every human being, and that Christ is the remedy (CCC 390, 402–405). That does not require reading every detail of Genesis 2–3 literally: the account “uses figurative language” (CCC 390). How the doctrine relates to the scientific study of human origins remains a question for theologians. In 1950 Pius XII held that the faithful could not embrace polygenism, because it was “in no way apparent” how it could be reconciled with the teaching that original sin comes from a sin “actually committed by an individual Adam” (Humani Generis 37). See “Can Catholics accept evolution?”",
      "Adam and Christ: Paul's central contrast is between the two heads of humanity: as one man's disobedience made many sinners, so one man's obedience will make many righteous (Romans 5:19); as all die in Adam, so all will be brought to life in Christ (1 Corinthians 15:22). Around 180, St. Irenaeus echoed Paul: as “by the disobedience of the one man... the many were made sinners, and forfeited life,” so by “the obedience of one man... many should be justified and receive salvation” (Against Heresies 3.18.7). The doctrine of original sin is therefore the reverse side of the Good News: we learn how deep the wound is by seeing how great the remedy is (CCC 389).",
      "Contracted, not committed: Adam and Eve committed a personal sin, but what is passed on to their descendants is a human nature “deprived of original holiness and justice.” That is why original sin is called sin “only in an analogical sense: it is a sin ‘contracted’ and not ‘committed’ - a state and not an act” (CCC 404). The Council of Trent taught that it is passed on “by propagation, not by imitation” (Session 5, canon 3): it is not simply copying bad examples.",
      "Effects of the fall: human nature is “wounded in the natural powers proper to it, subject to ignorance, suffering and the dominion of death, and inclined to sin”; this inclination is called concupiscence (CCC 405). Concupiscence is not itself a sin, but it inclines us to sin (CCC 2515). Paul describes the struggle: he does not do the good he wants, but the evil he does not want is what he does (Romans 7:19). Human freedom remains real, and we remain responsible for our choices (CCC 407).",
      "Is it unjust to inherit Adam's sin? Catholics do not believe that anyone is personally guilty of Adam's act: original sin “does not have the character of a personal fault” (CCC 405). What is inherited is the absence of a gift, original holiness, that Adam received “not for himself alone, but for all human nature” (CCC 404). God's answer was not to abandon us but to promise a Redeemer from the beginning (Genesis 3:15; CCC 410), and the Church sings at Easter of the “happy fault” that gained so great a Redeemer (CCC 412).",
      "How Christians differ: the Catechism notes that the Church set out this teaching against two opposite errors: Pelagius, who reduced Adam's influence to bad example, and the first Protestant reformers, who taught that original sin had radically perverted human nature and destroyed its freedom (CCC 406). The Augsburg Confession calls original sin a true sin: being born “without the fear of God, without trust in God, and with concupiscence” (Article II), and the Westminster Confession speaks of a corruption by which we are “utterly indisposed, disabled, and made opposite to all good” (6.4). Yet the Lutheran Formula of Concord insists that human nature, even after the Fall, “is and remains a creature of God,” distinct from original sin (Epitome I). Orthodox teaching, as the Orthodox Church in America presents it, stresses that every person remains the image of God, which “cannot be changed,” though born into a world bound by death and corruption. The Council of Trent taught that concupiscence remains in the baptized but is called sin only “because it is of sin, and inclines to sin” (Session 5).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "27", url: ccc("__P9") },
        { paragraphs: "386–390, 396–412", url: ccc("__P1C") },
        { paragraphs: "374–379", url: ccc("__P1B") },
        { paragraphs: "2515", url: ccc("__P8P") },
      ],
      scripture: [
        { passage: "Genesis 3", url: bible("genesis/3"), note: "The serpent's temptation, the couple's distrust and disobedience, and the consequences for every relationship. The NABRE notes point out its wordplay and call 3:15 the protoevangelium, read by Irenaeus and other Fathers as the first promise of a Redeemer. The Church holds that its figurative language affirms a real event at the beginning of human history (CCC 390)." },
        { passage: "Romans 5:12–21", url: bible("romans/5"), note: "Paul contrasts Adam, through whom sin and death entered the world, with Christ, through whose obedience many are made righteous; where sin increased, grace overflowed all the more. The NABRE notes discuss translating 5:12 as “inasmuch as” or “because” all sinned, and stress that God's act in Christ far outweighs Adam's." },
        { passage: "Genesis 2:15–25", url: bible("genesis/2"), note: "The man is placed in the garden to cultivate and care for it, receives one command, and is given the woman as a partner like himself; they are naked and feel no shame. The picture of harmony with God, each other and creation that the Church calls original justice (CCC 376)." },
        { passage: "1 Corinthians 15:21–22", url: bible("1corinthians/15"), note: "Death came through one man and resurrection through one man: as in Adam all die, so in Christ all will be made alive. The NABRE note says that human existence is corporate, and that Paul presents Adam as at least a literary type of Christ." },
        { passage: "Romans 7:14–25", url: bible("romans/7"), note: "Paul, speaking in the first person, describes a self that does not do the good it wants, and gives thanks for rescue through Jesus Christ. The NABRE notes read it as the plight of anyone who relies on the law apart from God's grace. The Church sees in this struggle the inclination called concupiscence (CCC 2515)." },
        { passage: "Genesis 1:26–31", url: bible("genesis/1"), note: "God creates human beings, male and female, in his image and likeness, blesses them, entrusts creation to their care, and sees all he has made as very good. The NABRE note says image and likeness express human worth: people have value in themselves (compare Genesis 9:6). Original sin never cancels this (CCC 27, 405)." },
        { passage: "Psalm 51", url: bible("psalms/51"), note: "David's prayer of repentance, asking God for a clean heart. The NABRE note calls verse 7, about being conceived in sin, a hyperbole meaning the psalmist was never without sin, and says it does not imply that the act of conception is sinful." },
      ],
      documents: ["humani-generis", "trent-session-5"],
    },
    resources: ["irenaeus-against-heresies-3-18", "ca-catholics-right-original-sin", "augsburg-confession", "westminster-confession", "formula-of-concord-ep1", "oca-sin", "video-broussard-born-sinners", "video-ti-original-sin", "video-ti-adam-and-eve", "video-ciy-56-first-sin"],
    related: ["baptism", "creation-and-evolution", "immaculate-conception", "why-did-jesus-die", "how-are-we-saved", "what-is-grace", "salvation-history", "what-is-sin"],
  },
];
