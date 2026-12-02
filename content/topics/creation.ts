// Learn › What Catholics Believe: creation, the purpose of human life, and original sin.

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
    slug: "original-sin",
    title: "Original Sin",
    question: "What is original sin?",
    alsoKnownAs: ["The Fall", "Concupiscence"],
    category: "beliefs",
    keywords: ["original sin", "the Fall", "Adam and Eve", "Genesis 3", "concupiscence", "are babies born with sin", "inherited sin", "Romans 5", "first sin", "why do we sin", "inherited guilt", "the Fall", "Adam and Eve", "concupiscence", "why are babies baptized", "contracted not committed"],
    summary:
      "Original sin is the state in which every human being is born: deprived of the original holiness and justice God intended, as a consequence of the first sin of our first parents. It is not a personal fault that we committed, but a wound in human nature, which is subject to ignorance, suffering, and death and inclined to sin. Christ's grace, given in Baptism, takes away original sin, though the inclination to sin remains as a struggle.",
    explanation: [
      "The first sin: “Man, tempted by the devil, let his trust in his Creator die in his heart and, abusing his freedom, disobeyed God's command” (CCC 397). The account in Genesis 3 “uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390).",
      "Passed on to all: St. Paul writes that sin came into the world through one man, and death came through sin (Romans 5:12). How this happens “is a mystery that we cannot fully understand” (CCC 404).",
      "Not personal guilt: original sin “does not have the character of a personal fault in any of Adam's descendants.” Human nature “has not been totally corrupted”; it is wounded, subject to ignorance, suffering, and death, and inclined to sin, an inclination called concupiscence (CCC 405).",
      "The remedy: Baptism, “by imparting the life of Christ's grace, erases original sin and turns a man back towards God,” though its consequences remain as a call to spiritual struggle (CCC 405). Christ is the new Adam, through whose obedience many will be made righteous (Romans 5:19).",
      "Settled teaching and open questions: the doctrine of original sin is established Church teaching. How it is to be related to scientific accounts of human origins is still being studied by theologians; see “Can Catholics accept evolution?”",
      "The beginning: God created human beings in friendship with him, sharing his life in what the Church calls an original “state of holiness and justice” (CCC 375). Genesis presents this friendship in the garden, where the man and woman are at peace with God, with each other, and with creation (Genesis 2).",
      "What Genesis teaches: “The account of the fall in Genesis 3 uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390). Tempted to grasp at being like God on their own terms (Genesis 3:5), our first parents distrusted God and disobeyed. They lost the grace of original holiness, became afraid of God, and their harmony with each other and with creation was broken (CCC 399–400).",
      "Adam and Christ: Paul's central contrast is between the two heads of humanity: as one man's disobedience made many sinners, so one man's obedience will make many righteous (Romans 5:19); as all die in Adam, so all will be brought to life in Christ (1 Corinthians 15:22). Around 180, St. Irenaeus echoed Paul: as “by the disobedience of the one man... the many were made sinners, and forfeited life,” so by “the obedience of one man... many should be justified and receive salvation” (Against Heresies 3.18.7). The doctrine of original sin is therefore the reverse side of the Good News: we learn how deep the wound is by seeing how great the remedy is (CCC 389).",
      "Contracted, not committed: Adam and Eve committed a personal sin, but what is passed on to their descendants is a human nature “deprived of original holiness and justice.” That is why original sin is called sin “only in an analogical sense: it is a sin ‘contracted’ and not ‘committed’ - a state and not an act” (CCC 404). The Council of Trent taught that it is passed on “by propagation, not by imitation” (Session 5, canon 3): it is not simply copying bad examples.",
      "Effects of the fall: human nature is “wounded in the natural powers proper to it, subject to ignorance, suffering and the dominion of death, and inclined to sin”; this inclination is called concupiscence (CCC 405). Concupiscence is not itself a sin, but it inclines us to sin (CCC 2515). Paul describes the struggle: he does not do the good he wants, but the evil he does not want is what he does (Romans 7:19). Human freedom remains real, and we remain responsible for our choices (CCC 407).",
      "Is it unjust to inherit Adam's sin? Catholics do not believe that anyone is personally guilty of Adam's act: original sin “does not have the character of a personal fault” (CCC 405). What is inherited is the absence of a gift, original holiness, that Adam received “not for himself alone, but for all human nature” (CCC 404). God's answer was not to abandon us but to promise a Redeemer from the beginning (Genesis 3:15; CCC 410), and the Church sings at Easter of the “happy fault” that gained so great a Redeemer (CCC 412).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "389–390, 396–412", url: ccc("__P1C") },
        { paragraphs: "374–379", url: ccc("__P1B") },
        { paragraphs: "2515", url: ccc("__P8P") },
      ],
      scripture: [
        { passage: "Genesis 3", url: bible("genesis/3") },
        { passage: "Romans 5:12–21", url: bible("romans/5") },
        { passage: "Genesis 2:15–25", url: bible("genesis/2") },
        { passage: "Genesis 3:1–24", url: bible("genesis/3") },
        { passage: "Romans 5:12–21", url: bible("romans/5") },
        { passage: "1 Corinthians 15:21–22", url: bible("1corinthians/15") },
        { passage: "Romans 7:14–25", url: bible("romans/7") },
      ],
      documents: ["humani-generis", "trent-session-5"],
    },
    resources: ["irenaeus-against-heresies-3-18", "ca-catholics-right-original-sin", "video-broussard-born-sinners", "video-ti-original-sin", "video-ti-adam-and-eve", "video-ciy-56-first-sin"],
    related: ["baptism", "creation-and-evolution", "immaculate-conception", "why-did-jesus-die"],
  },
];
