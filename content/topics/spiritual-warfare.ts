// Live the Faith › Spiritual Warfare.
// Spiritual Warfare Phase 1 (2026-12-18): two paragraphs shown open on each page (core: 2); two paragraphs labelled so
// they get a heading and an anchor ("Saint Michael and true devotion"; "Demons and our thoughts (a theological opinion)").
// Phase 2: two more ("When sin is serious" on temptation; "Why they are called capital" on capital-sins).
// Phase 5B (2026-12-18): the story in Scripture on "What is spiritual warfare?", four paragraphs under Learn more (The
// first promise, Jesus in the desert, The kingdom breaks in, The end of the story). Scripture is paraphrased, not quoted;
// each passage was read in context, and each Catechism quotation checked against vatican.va. Pending qualified review.
// Phase 6B (2026-12-18): resources curated (docs/evidence/multimedia.md, "Spiritual Warfare resources (Phase 6B)"). Two
// conference texts were withdrawn; the sentences that cited them ("The wounds we carry", "After a fall") now rest on the
// Catechism (CCC 405, 1811, 2847). Church documents added: Gaudete et Exsultate ch. 5 (Spiritual Warfare, Discernment)
// and two of Pope Francis's 2023–2024 audiences (Temptation, the capital sins). The Directory on Popular Piety is listed
// once per page, under Church documents.
// Phase 8B (2026-12-19), the Phase 8A audit corrections: the virtue pairings agree across the capital sins, the
// panels and the Virtues topic (envy: charity and kindness; the label "Envy, and kindness" is kept for its anchor);
// the Miraculous Medal sentence now says only what Directory on Popular Piety 206 and CCC 67 say; Temptation, Is Satan
// real? and What is spiritual warfare? list the pages on anxiety and unwanted thoughts; the sloth, intrusive-thoughts and
// unusual-experiences wording is more precise; CCC 2851 and 2853 are cited only for what they say. Pending review.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const spiritualWarfare: Topic[] = [
  {
    slug: "spiritual-warfare",
    title: "Spiritual Warfare",
    question: "What is spiritual warfare?",
    alsoKnownAs: ["Spiritual combat", "The world, the flesh, and the devil", "The armor of God"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["spiritual warfare", "spiritual battle", "spiritual combat", "armor of God", "Ephesians 6", "world flesh and devil", "Christ's victory", "should Catholics be afraid of demons", "fear of demons", "spiritual protection", "protect my spiritual life", "Protoevangelium", "Genesis 3:15", "first gospel", "new Adam", "Jesus tempted in the desert", "Jesus casting out demons", "kingdom of God and Satan", "Michael and the dragon"],
    summary:
      "Spiritual warfare is the Christian name for the struggle every believer faces in following Christ: against sin within us, against the pull of a world that forgets God, and against the devil, who tempts. It begins with good news: Jesus Christ has already conquered sin, death, and the devil. Christians are called to vigilance, not fear, and they fight mainly through faith, prayer, the sacraments, and growing in virtue, so that they grow in holiness and in communion with God.",
    explanation: [
      "Christ's victory first: John writes that the Son of God appeared in order to destroy the works of the devil (1 John 3:8). By his cross Christ disarmed the powers of evil and exposed them openly, leading them in his triumph (Colossians 2:15), and he tells his disciples to take heart, because he has overcome the world (John 16:33). The Catechism says this victory “was won once for all at the Hour when Jesus freely gave himself up to death to give us his life” (CCC 2853). Spiritual warfare does not mean an equal contest between good and evil; it means living out a victory that is already Christ's.",
      "Why Christians still struggle: Baptism frees us from sin, but the inclination to sin remains, and the Church describes human life as “a battle” (CCC 405, 409). Christian tradition names three sources of temptation: the world (a culture that leads away from God; 1 John 2:15–16), the flesh (our own disordered desires; Galatians 5:16–17), and the devil, the Evil One who opposes God's plan of salvation (CCC 2851). St. Thomas Aquinas taught that not every sin comes directly from the devil: “some are due to the free-will and the corruption of the flesh” (Summa Theologiae I, q. 114, a. 3). Most of the battle is ordinary: resisting temptation, praying when we do not feel like it, forgiving, and doing what is right.",
      "The first promise: when the first man and woman turned from God, he did not abandon them. Speaking to the serpent, God announced lasting hostility between the serpent and the woman, and between their offspring (Genesis 3:14–15). The Church calls this passage the Protoevangelium, the “first gospel”: “the first announcement of the Messiah and Redeemer, of a battle between the serpent and the Woman, and of the final victory of a descendant of hers” (CCC 410). Christian tradition sees in it the New Adam, Christ, whose obedience unto death on the cross more than makes amends for Adam's disobedience (CCC 411). The fall itself is explained in “What is original sin?”",
      "Jesus in the desert: after his baptism the Spirit led Jesus into the desert, where he fasted for forty days and was tempted by the devil; he answered each temptation from Scripture and stayed faithful to the Father, and afterwards angels ministered to him (Matthew 4:1–11; Luke 4:1–13). The Catechism calls him “the new Adam who remained faithful just where the first Adam had given in to temptation,” and says that he fulfils Israel's vocation, faithful where the people had once tested God during forty years in the desert (CCC 538–539). His temptation shows the way he is Messiah, by obedience to the Father and not by the way Satan proposed (CCC 540). He was tested in every way as we are, yet without sin, and so Christians are not alone when they are tempted (Hebrews 4:15; see “Is being tempted a sin?”).",
      "The kingdom breaks in: Jesus drove out demons as signs that God's kingdom was arriving. In Matthew's Gospel he says that if it is by the Spirit of God that he drives out demons, the kingdom of God has come upon his hearers (Matthew 12:28); in Luke's account of the same saying he speaks of the finger of God (Luke 11:20). The Catechism draws the conclusion: “The coming of God's kingdom means the defeat of Satan's” (CCC 550). Jesus gave the Twelve authority over demons as he sent them to proclaim the kingdom (Luke 9:1–2), and the Church has received from him “the power and office of exorcizing”; the solemn exorcism is reserved to a priest with his bishop's permission (CCC 1673). It is not a practice for individual Christians to imitate (see “What is exorcism?”).",
      "The end of the story: the Book of Revelation is prophecy written in symbols. In one vision Michael and his angels fight the dragon, called the ancient serpent, the Devil and Satan; the dragon does not prevail and is thrown down, and a voice in heaven proclaims the salvation and kingdom of God and the authority of his Anointed (Revelation 12:7–12). Revelation is not a timetable of future events or a guide to demonic activity; it shows that the struggle is real and that its outcome is already decided. The Catechism places that victory at the Cross, where Jesus freely gave up his life for us (CCC 2853; see “Christ's victory first” above). The Bible's story ends not with the dragon but with God dwelling among his people and making all things new (Revelation 21:1–5).",
      "The wounds we carry: original sin left human nature “wounded in the natural powers proper to it” and “inclined to sin” (CCC 405). Baptism erases original sin and turns us back toward God, but this weakened nature and its inclination to evil remain, and they call us to a spiritual battle (CCC 405). It is not easy for people wounded by sin to keep their moral balance; Christ gives the grace to persevere in the virtues, and everyone should ask for it, “frequent the sacraments,” and cooperate with the Holy Spirit (CCC 1811).",
      "The armor of God: Paul tells believers to put on the full armor of God so that they can stand firm against the devil's schemes (Ephesians 6:11), and he names its pieces: truth, righteousness, readiness to proclaim the Gospel of peace, faith, salvation, the word of God, and constant prayer (Ephesians 6:14–18). Every item is a gift of God or a Christian virtue; none is a technique or object.",
      "Grace and freedom: God's grace makes victory possible, and our freedom cooperates with it. The Catechism teaches that the battle against temptation is possible “only through prayer,” as Jesus overcame the tempter by prayer (CCC 2849). Paul assures believers that God is faithful and will not allow them to be tested beyond what they can bear (1 Corinthians 10:13).",
      "Vigilance, not fear: Peter urges believers to stay alert and clear-headed, because the devil prowls like a roaring lion looking for someone to devour, and to resist him, firm in their faith (1 Peter 5:8–9). And John reminds believers that the One who lives in them is stronger than the one at work in the world (1 John 4:4). The Church warns against reading life as a constant battle between good and evil spirits in which we are helpless, or blaming every setback on the Devil and crediting every success to the guardian angels; the real Gospel struggle calls for moral commitment, a basic choice for the Gospel, humility, and prayer (Directory on Popular Piety and the Liturgy, 217).",
      "Where to go next: the practical heart of spiritual warfare is learning how temptation works, growing in virtue against the capital sins, praying daily, and receiving the sacraments, especially Confession and the Eucharist. The related questions below explain each. If you are frightened by an experience, see What is exorcism?, which explains calmly when to speak to a priest and when to seek medical care, and why both can go together.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "405, 409–411", url: ccc("__P1C") },
        { paragraphs: "538–540, 550", url: ccc("__P1L") },
        { paragraphs: "1673", url: ccc("__P58") },
        { paragraphs: "1810–1811", url: ccc("__P65") },
        { paragraphs: "2015", url: ccc("__P71") },
        { paragraphs: "2725", url: ccc("__P9O") },
        { paragraphs: "2849–2854", url: ccc("__PAC") },
      ],
      scripture: [
        { passage: "1 John 3:8", url: bible("1john/3") },
        { passage: "Genesis 3:14–15", url: bible("genesis/3") },
        { passage: "Matthew 4:1–11", url: bible("matthew/4") },
        { passage: "Luke 4:1–13", url: bible("luke/4") },
        { passage: "Matthew 12:22–28", url: bible("matthew/12") },
        { passage: "Luke 11:14–20", url: bible("luke/11") },
        { passage: "Revelation 12:7–12", url: bible("revelation/12") },
        { passage: "Colossians 2:13–15", url: bible("colossians/2") },
        { passage: "John 16:33", url: bible("john/16") },
        { passage: "Ephesians 6:10–18", url: bible("ephesians/6") },
        { passage: "1 Peter 5:8–9", url: bible("1peter/5") },
        { passage: "1 John 4:4", url: bible("1john/4") },
      ],
      documents: ["gaudete-et-exsultate", "directory-popular-piety"],
    },
    resources: ["aquinas-summa-i-q114", "desales-introduction-devout-life", "video-schmitz-prayer-is-a-battle", "video-ciy-58-spiritual-battle"],
    related: ["temptation", "satan-and-demons", "trusting-god-when-anxious", "unwanted-thoughts-and-low-mood", "angels", "capital-sins", "daily-spiritual-life", "virtues", "original-sin", "salvation-history"],
  },
  {
    slug: "angels",
    title: "Angels",
    question: "What are angels?",
    alsoKnownAs: ["Guardian angels", "Archangels", "St. Michael the Archangel"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["angels", "do angels exist", "guardian angel", "do I have a guardian angel", "archangels", "Michael", "Gabriel", "Raphael", "St. Michael", "St. Michael prayer", "choirs of angels", "angelic hierarchy", "seraphim", "cherubim"],
    summary:
      "Angels are real spiritual beings created by God: personal, intelligent, and free, without bodies. They worship God and serve his plan of salvation as his messengers. The Church teaches that each person is surrounded by their care, and it honors especially the archangels Michael, Gabriel, and Raphael, the only angels Scripture names. Devotion to the angels is good when it leads us to God rather than replacing trust in him.",
    explanation: [
      "A truth of faith: “The existence of the spiritual, non-corporeal beings that Sacred Scripture usually calls ‘angels’ is a truth of faith” (CCC 328). As St. Augustine put it, “‘Angel’ is the name of their office, not of their nature. If you seek the name of their nature, it is ‘spirit’” (CCC 329). Angels “have intelligence and will: they are personal and immortal creatures” (CCC 330), created through and for Christ, who is “the centre of the angelic world” (CCC 331).",
      "In Scripture: angels appear throughout salvation history: they guard Eden, stay Abraham's hand, and announce Christ's birth (CCC 332). The archangel Raphael reveals himself to Tobit as one of the seven angels who stand before the glory of the Lord (Tobit 12:15); Gabriel brings the Annunciation (Luke 1:26); Michael is named in Daniel (Daniel 10:13; 12:1) and fights the dragon in Revelation (Revelation 12:7). The Letter to the Hebrews describes angels as spirits who serve God, sent to help those who will inherit salvation (Hebrews 1:14).",
      "Guardian angels: Jesus warns against despising little ones, because their angels in heaven always see the face of his Father (Matthew 18:10). The Catechism teaches, “From infancy to death human life is surrounded by their watchful care and intercession” (CCC 336). That each person has a guardian angel is the common teaching of the Church's tradition; St. Thomas Aquinas wrote, “Each man has an angel guardian appointed to him” (Summa Theologiae I, q. 113, a. 2). The Church celebrates the Guardian Angels on October 2 and the archangels Michael, Gabriel, and Raphael on September 29 (Directory on Popular Piety, 215).",
      "Hierarchies of angels: Scripture mentions seraphim, cherubim, thrones, dominions, principalities, and powers (Isaiah 6:2; Colossians 1:16). Arranging them in nine “choirs” comes from later theological tradition (Pseudo-Dionysius, followed by St. Thomas Aquinas); it is a traditional explanation, not defined doctrine.",
      "Saint Michael and true devotion: Pope Leo XIII composed a prayer to St. Michael, and in 2018 Pope Francis asked the faithful to pray it, with the Rosary, to ask St. Michael to protect us and help us in the fight against evil (Holy See Press Office, September 29, 2018; the prayer's text is linked below). The Church calls devotion to the angels legitimate and good, but warns against blaming every setback on the Devil and crediting every success to the guardian angels, and discourages giving the angels names other than those found in Scripture: Gabriel, Raphael, and Michael (Directory on Popular Piety, 217).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "328–336, 350–352", url: ccc("__P1A") },
      ],
      scripture: [
        { passage: "Tobit 12:6–15", url: bible("tobit/12") },
        { passage: "Daniel 10:12–14", url: bible("daniel/10") },
        { passage: "Matthew 18:10", url: bible("matthew/18") },
        { passage: "Hebrews 1:13–14", url: bible("hebrews/1") },
        { passage: "Revelation 12:7–12", url: bible("revelation/12") },
      ],
      documents: ["directory-popular-piety"],
    },
    resources: ["aquinas-summa-i-q113", "holy-see-st-michael-2018", "video-schmitz-guardian-angels", "video-ciy-47-angels"],
    related: ["satan-and-demons", "spiritual-warfare", "heaven", "the-rosary", "sacramentals"],
  },
  {
    slug: "satan-and-demons",
    title: "Satan and Demons",
    question: "Is Satan real?",
    alsoKnownAs: ["The devil", "Fallen angels", "Demons", "Lucifer"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["Satan", "devil", "is the devil real", "is Satan real", "demons", "fallen angels", "Lucifer", "can demons read my thoughts", "are demons powerful", "Satan God's equal", "evil one", "should I be afraid of the devil"],
    summary:
      "Yes. The Church teaches that Satan and the demons are real: angels created good by God who freely and irrevocably rejected him. They are creatures, not rival gods; their power is real but limited, and permitted by God, who remains sovereign. Christ has already defeated them. Christians take the devil seriously but do not fear him, because they belong to Christ.",
    explanation: [
      "Created good, fallen by choice: Scripture and Tradition see behind the temptation of our first parents “a fallen angel, called ‘Satan’ or the ‘devil’” (CCC 391). “The devil and the other demons were indeed created naturally good by God, but they became evil by their own doing” (Fourth Lateran Council, quoted in CCC 391). Their fall “consists in the free choice of these created spirits, who radically and irrevocably rejected God and his reign” (CCC 392). Scripture does not give a detailed history of that rebellion, and speculative accounts should not be treated as revealed.",
      "Not God's equal: “The power of Satan is, nonetheless, not infinite. He is only a creature, powerful from the fact that he is pure spirit, but still a creature. He cannot prevent the building up of God's reign” (CCC 395). In Job, Satan can act only within limits God sets (Job 1:12; 2:6). Christianity is not dualism, a contest between two equal powers; there is one God, and everything else, including the devil, is his creature.",
      "What Scripture reveals: Jesus calls the devil a murderer from the beginning, a liar, and the father of lies (John 8:44). He “would even try to divert Jesus from the mission received from his Father” (CCC 394). Peter warns that he prowls about like a roaring lion, and urges believers to resist him, firm in their faith (1 Peter 5:8–9). The devil's main work is temptation and deception, drawing people away from God (CCC 394).",
      "Demons and our thoughts (a theological opinion): Can demons read my thoughts? The Church has not defined this. St. Thomas Aquinas taught that spirits can guess our thoughts from outward signs, but that thoughts “as they are in the mind,” and the choices of the will, can be known by “God alone” (Summa Theologiae I, q. 57, a. 4). This is a theological opinion, widely held, not a dogma.",
      "Christ's victory and our confidence: “The reason the Son of God appeared was to destroy the works of the devil” (CCC 394; 1 John 3:8). When the disciples rejoiced that demons were subject to them, Jesus redirected their joy: they should rejoice not over power over spirits but because their names are written in heaven (Luke 10:20). The Christian focus is not the devil but Christ. John reminds believers that the One who lives in them is stronger than the one at work in the world (1 John 4:4).",
      "Not every sin comes from the devil: St. Thomas Aquinas taught that the devil is in one sense a cause of all our sins, because he tempted our first parents and their sin left a proneness to sin in the human race; but that “all sins are not committed at the devil's instigation, but some are due to the free-will and the corruption of the flesh.” Citing Origen, he noted that even if there were no devil, people would still have desires for food, love, and other pleasures that can become disordered unless they are governed by reason (Summa Theologiae I, q. 114, a. 3).",
      "A healthy perspective: not every misfortune, illness, or bad thought comes from the devil, and fascination with demons is itself a spiritual danger. The Church warns against blaming every setback on the Devil (Directory on Popular Piety, 217). The ordinary means of resisting evil are faith, prayer, the sacraments, and a life of virtue.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "391–395", url: ccc("__P1C") },
        { paragraphs: "2850–2854", url: ccc("__PAC") },
      ],
      scripture: [
        { passage: "Job 1:6–12", url: bible("job/1") },
        { passage: "John 8:42–47", url: bible("john/8") },
        { passage: "Luke 10:17–20", url: bible("luke/10") },
        { passage: "1 Peter 5:8–9", url: bible("1peter/5") },
        { passage: "1 John 3:7–10", url: bible("1john/3") },
        { passage: "Revelation 12:7–12", url: bible("revelation/12") },
      ],
      documents: ["directory-popular-piety"],
    },
    resources: ["aquinas-summa-i-q57", "aquinas-summa-i-q114"],
    related: ["spiritual-warfare", "trusting-god-when-anxious", "unwanted-thoughts-and-low-mood", "angels", "temptation", "exorcism-and-deliverance", "original-sin", "divine-providence"],
  },
  {
    slug: "temptation",
    title: "Temptation",
    question: "Is being tempted a sin?",
    alsoKnownAs: ["Resisting temptation", "Unwanted thoughts", "Occasions of sin"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["temptation", "is temptation a sin", "resisting temptation", "how to resist temptation", "unwanted thoughts", "intrusive thoughts", "bad thoughts", "impure thoughts", "occasion of sin", "near occasion of sin", "consent", "habits", "why do I keep sinning", "same sin", "passions", "emotions sinful", "intellect and will", "self-control", "scrupulosity"],
    summary:
      "No. Being tempted is not a sin; Jesus himself was tempted. Sin begins only when we freely consent to what we know is wrong. Thoughts and feelings that come to us unbidden, including unwanted or intrusive thoughts, are not sins in themselves. Temptation is resisted best by prayer, by avoiding situations we know lead us into sin, and by building good habits, with God's grace.",
    explanation: [
      "Jesus was tempted: after his baptism Jesus was tempted in the desert (Matthew 4:1–11), and he rebuffed every temptation, showing himself “the new Adam who remained faithful just where the first Adam had given in to temptation” (CCC 539). Hebrews says that Jesus was tempted in every way that we are, yet never sinned (Hebrews 4:15). Being tempted is part of being human; it is not a failure.",
      "Thought, pleasure, consent, action: St. Francis de Sales described “the three downward steps of temptation, delectation, and consent,” and taught that even constant temptation would not harm us before God “provided we took no pleasure in it, and did not consent to it; and that because in temptation we do not act, we only suffer” (Introduction to the Devout Life IV.3). The Catechism likewise asks us to “discern between being tempted and consenting to temptation” (CCC 2847). James traces the path from desire to sin: each person is tempted when drawn away and enticed by his own desire, and desire, once it has conceived, gives birth to sin (James 1:14–15). What matters morally is the free choice of the will.",
      "Unwanted and intrusive thoughts: thoughts, images, or urges that arrive uninvited and that you do not want are not sins. Feelings and passions “in themselves… are neither good nor evil” (CCC 1767). Some people are troubled by repeated, distressing intrusive thoughts, sometimes linked to anxiety or obsessive-compulsive disorder (OCD). An unwanted thought is not deliberate consent, and such thoughts on their own establish neither personal sin nor demonic influence; they should not be read as a spiritual diagnosis. They call for patience, a calm confessor, and, if they persist or cause distress, help from a doctor or licensed mental health professional. Prayer and professional care work together.",
      "How the soul works, in brief: in the Catholic (Thomistic) understanding, the intellect knows what is true and good, the will chooses, and the passions, or emotions, move us toward or away from what we perceive as good or bad (CCC 1762–1764). Passions are natural and can serve the good; virtue is the formation of reason, will, and passions together: “Moral perfection consists in man's being moved to the good not by his will alone, but also by his sensitive appetite” (CCC 1770). This is a philosophical and theological account of the person, not a substitute for clinical psychology.",
      "When sin is serious: A sin is mortal only when three conditions are met together: grave matter, “full knowledge and deliberate consent” (CCC 1857–1859). Responsibility can be diminished by fear, habit, and “other psychological or social factors” (CCC 1735). If you are unsure whether you consented, that uncertainty itself is a reason not to assume the worst; bring it to Confession and follow your confessor's guidance rather than repeatedly examining yourself.",
      "Why temptations recur: repeated choices form habits. “Sin creates a proclivity to sin; it engenders vice by repetition of the same acts” (CCC 1865), and virtue grows the same way, “by deliberate acts and by a perseverance ever-renewed in repeated efforts” (CCC 1810). Concupiscence, the inclination to sin left by original sin, remains even in the baptized (CCC 1426, 2515). So progress is usually gradual, and falls do not undo it.",
      "Occasions of sin: an occasion of sin is a person, place, situation, or habit that you know tends to lead you into sin, such as certain websites late at night, gossip in a particular group, or being alone with alcohol. Recognizing and avoiding them is one of the most practical steps in the spiritual life. Jesus tells his disciples to stay awake and pray so as not to fall into temptation, because the spirit is willing but the flesh is weak (Matthew 26:41).",
      "What to do when temptation comes (practical suggestions): turn to God at once with a short prayer (for example, “Jesus, help me”); leave or change the situation if you can; do something good instead, such as calling a friend, going for a walk, or doing the next task; practice the opposite virtue in small ways; and do not argue with the temptation at length. St. Francis de Sales advised resisting small temptations as well as great ones, since there are “infinitely more in number of little temptations” (Introduction IV.8). For ongoing struggles, find accountability with a trusted friend, a confessor, or a support group, and seek professional help for addictions.",
      "After a fall: do not despair. Tell God you are sorry and get up again; Proverbs says that the righteous may fall seven times and still get up again (Proverbs 24:16). If you have committed a serious sin, bring it to Confession, where God's mercy waits for you. Examine your conscience honestly but briefly, focusing on God's mercy and the next step rather than on minute self-scrutiny. The Catechism sees “a certain usefulness to temptation”: it teaches us to know ourselves, so that we discover our evil inclinations and also give thanks for the good God has given us (CCC 2847). Finding a weakness is not a reason to lose heart: bring it to God in prayer and, where it helps, to a confessor or spiritual director. Knowing ourselves is meant to lead to hope, not to anxious self-scrutiny, and a temptation or unwanted thought you did not consent to is not a sin. See also What are the seven deadly sins?",
    ],
    teaching: {
      catechism: [
        { paragraphs: "538–540", url: ccc("__P1L") },
        { paragraphs: "1426", url: ccc("__P48") },
        { paragraphs: "1735", url: ccc("__P5N") },
        { paragraphs: "1762", url: ccc("__P5U") },
        { paragraphs: "1763–1764", url: ccc("__P5V") },
        { paragraphs: "1767–1770", url: ccc("__P5W") },
        { paragraphs: "1810", url: ccc("__P65") },
        { paragraphs: "1857–1860", url: ccc("__P6C") },
        { paragraphs: "1865", url: ccc("__P6D") },
        { paragraphs: "2515", url: ccc("__P8P") },
        { paragraphs: "2846–2849", url: ccc("__PAC") },
      ],
      scripture: [
        { passage: "Matthew 4:1–11", url: bible("matthew/4") },
        { passage: "Hebrews 4:14–16", url: bible("hebrews/4") },
        { passage: "James 1:12–15", url: bible("james/1") },
        { passage: "Matthew 26:41", url: bible("matthew/26") },
        { passage: "1 Corinthians 10:13", url: bible("1corinthians/10") },
        { passage: "Romans 7:14–25", url: bible("romans/7") },
      ],
      documents: ["francis-audience-2024-01-03"],
    },
    resources: ["desales-introduction-devout-life", "video-schmitz-face-temptation", "video-schmitz-same-sins", "video-ti-powers-of-soul"],
    related: ["capital-sins", "unwanted-thoughts-and-low-mood", "confession", "mortal-and-venial-sin", "virtues", "daily-spiritual-life", "spiritual-warfare", "are-my-feelings-sinful", "augustine-of-hippo"],
  },
  {
    slug: "capital-sins",
    title: "The Seven Deadly Sins",
    question: "What are the seven deadly sins?",
    alsoKnownAs: ["Capital sins", "Capital vices", "Seven deadly sins"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["seven deadly sins", "capital sins", "capital vices", "pride", "greed", "avarice", "lust", "envy", "gluttony", "wrath", "anger", "sloth", "acedia", "how to overcome pride", "how to resist lust", "how to overcome anger", "pornography", "envy and comparison", "laziness", "resentment", "unforgiveness", "how to forgive", "porn", "stop watching porn", "pornography addiction", "can't forgive", "forgive someone who hurt me", "holding a grudge"],
    summary:
      "The seven deadly sins, also called the capital sins, are pride, greed, lust, envy, gluttony, anger, and sloth. They are called “capital” (from the Latin for “head”) because they are the sources of many other sins. Each is a disordered pattern of desire that can be healed by grace, as we cooperate with it by practicing the virtues that oppose it. Having one of these tendencies is not the same as committing a mortal sin.",
    explanation: [
      "Where the list comes from: the Catechism says vices can be linked to “the capital sins which Christian experience has distinguished, following St. John Cassian and St. Gregory the Great. They are called ‘capital’ because they engender other sins, other vices” (CCC 1866). Cassian, writing for monks in the fifth century, described “the struggle against the eight principal faults,” beginning with gluttony and ending with vainglory and pride (Institutes V.1); Gregory the Great later shaped the list of seven used today.",
      "Why they are called capital: the word comes from the Latin for “head.” St. Thomas Aquinas explains that a capital vice is one “from which other vices arise,” chiefly because its goal draws other sins into its service (Summa Theologiae I-II, q. 84, a. 3). Pairing each capital sin with opposing virtues is a traditional teaching aid, not a complete or exclusive list and not the only Catholic way to describe the virtues; the Catechism presents the virtues mainly through the cardinal and theological virtues (CCC 1803–1829), and charity animates them all (CCC 1827).",
      "Vice is not the same as mortal sin: a capital sin is a tendency or habit (a vice). Whether a particular act is a mortal sin depends on grave matter, full knowledge, and deliberate consent (CCC 1857). Recognizing a tendency in yourself is the first step toward healing it.",
      "Pride, the root, and humility: pride is putting oneself in God's place and inflating one's own importance. Proverbs warns that pride comes before destruction and arrogance before a fall (Proverbs 16:18). It can look like refusing correction, constant comparison, or needing to be right. The remedy is humility, which is simply living in the truth about ourselves before God; Jesus invites us to learn from him, because he is meek and lowly in heart (Matthew 11:29). Practice: thank God for gifts instead of claiming credit, accept correction, and serve without being noticed.",
      "Greed, and generosity: greed (avarice) is a disordered love of money and possessions. Jesus warns against every kind of greed, because a person's life does not consist in what he owns, however rich he is (Luke 12:15). The opposing virtues are generosity, which gives freely, and detachment, which frees the heart to put God first (CCC 2544). Practice: give regularly, especially to the poor, and ask whether a purchase is a want or a need.",
      "Lust, and chastity: lust is disordered desire for sexual pleasure, cut off from love and from its place in marriage (CCC 2351). It can take the form of pornography, which harms dignity and relationships. The opposing virtue is chastity, which is for everyone, married or single (CCC 2337, 2348). Practice: guard your eyes and devices, avoid known triggers, use accountability software or partners if needed, pray at the first moment of temptation, and go to Confession regularly; for compulsive use, seek professional help. See also What does the Church teach about sexuality?",
      "Envy, and kindness: envy is sadness at another's good, often fed today by comparison on social media. The opposing virtue is charity, which rejoices in another's good; kindness is one everyday way that charity shows itself. Paul says that love is patient and kind and does not envy (1 Corinthians 13:4), and the Catechism adds that we struggle against envy through good will, humility and trust in God's providence (CCC 2554). Practice: thank God for what you have, pray for the person you envy, and genuinely congratulate others.",
      "Gluttony, and temperance: gluttony is disordered desire for food or drink, including drunkenness. The opposing virtue is temperance, which “moderates the attraction of pleasures” (CCC 1809). Practice: eat and drink with gratitude and moderation, and keep the Church's days of fasting and abstinence as small, regular acts of self-mastery.",
      "Anger, and patience: anger as a feeling is not sinful; the vice is anger that is disordered, nursed, or vengeful. Paul teaches that we may be angry without sinning, but should not let the day end with our anger still burning (Ephesians 4:26). The opposing virtues are meekness, which calms anger and the desire for revenge, and patience. Unforgiveness keeps anger alive. Practice: pause before speaking, pray for the person who hurt you, and remember that forgiving does not mean excusing harm or staying in danger. Forgiveness is often a process, made possible by grace.",
      "Sloth, and diligence: sloth (acedia) is not mainly laziness about work but a spiritual sadness or apathy toward God and the good. The opposing virtues are diligence and zeal for God. Acedia is not the same as clinical depression, though spiritual difficulties and mental-health conditions can coexist. Practice: keep a small daily commitment to prayer even when it feels dry, and do the next good thing. See also How do I build a daily spiritual life?",
      "Healing by grace: we do not overcome these patterns by willpower alone. Grace heals and strengthens, and our efforts cooperate with it (CCC 1810–1811). Confession, the Eucharist, prayer, and friendship with people who encourage the good are the ordinary means of growth.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1803", url: ccc("__P64") },
        { paragraphs: "1804–1811", url: ccc("__P65") },
        { paragraphs: "1812–1829", url: ccc("__P66") },
        { paragraphs: "1857–1860", url: ccc("__P6C") },
        { paragraphs: "1865–1869", url: ccc("__P6D") },
        { paragraphs: "2094", url: ccc("__P7C") },
        { paragraphs: "2337, 2348, 2351", url: ccc("__P85") },
        { paragraphs: "2536–2540", url: ccc("__P8U") },
        { paragraphs: "2554", url: ccc("__P8Y") },
        { paragraphs: "2733", url: ccc("__P9Q") },
      ],
      scripture: [
        { passage: "Galatians 5:16–26", url: bible("galatians/5") },
        { passage: "Proverbs 16:18", url: bible("proverbs/16") },
        { passage: "Matthew 11:28–30", url: bible("matthew/11") },
        { passage: "Luke 12:13–21", url: bible("luke/12") },
        { passage: "1 Corinthians 13:4–7", url: bible("1corinthians/13") },
        { passage: "Ephesians 4:25–32", url: bible("ephesians/4") },
      ],
      documents: ["francis-audience-2023-12-27"],
    },
    resources: ["cassian-institutes-5", "ripperger-virtues", "aquinas-summa-i-ii-q61", "video-barron-pride-game", "video-johnson-root-of-sin"],
    related: ["virtues", "temptation", "sexuality", "confession", "fasting-and-abstinence", "daily-spiritual-life", "are-my-feelings-sinful", "forgiving-someone-who-hurt-you"],
  },
  {
    slug: "discernment",
    title: "Spiritual Discernment",
    question: "What is spiritual discernment?",
    alsoKnownAs: ["Discernment of spirits", "Consolation and desolation", "Ignatian discernment"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["discernment", "spiritual discernment", "discernment of spirits", "consolation", "desolation", "Ignatian", "how do I know God's will", "is this thought from God", "spiritual direction", "spiritual director", "decision making"],
    summary:
      "Spiritual discernment is learning to notice how God is leading us, and what leads us away from him, in our thoughts, desires, and choices. It relies on prayer, the teaching of Scripture and the Church, honest reflection, and wise counsel. It is not about decoding signs, feelings, or coincidences, and it never requires diagnosing spiritual attacks.",
    explanation: [
      "Testing what comes to us: Scripture tells believers to test everything and hold on to what is good (1 Thessalonians 5:21), and not to believe every spirit but to test whether it comes from God (1 John 4:1). The first test is always the faith: a thought or desire that contradicts Scripture, the Church's teaching, or charity does not come from God.",
      "Consolation and desolation: St. Ignatius of Loyola described “consolation” as “every increase of hope, faith and charity, and all interior joy which calls and attracts to heavenly things,” and “desolation” as the contrary: darkness and disturbance of soul, “moving to want of confidence, without hope, without love” (Spiritual Exercises, Rules for the Discernment of Spirits, First Week, rules 3–4, in Elder Mullan's 1914 translation). These are movements of the heart, not proof of anything by themselves.",
      "A key rule: Ignatius counsels, “In time of desolation never to make a change; but to be firm and constant in the resolutions and determination in which one was the day preceding such desolation” (Spiritual Exercises, rule 5, Mullan translation). In practice: do not make major decisions while discouraged; keep praying, and wait for a calmer time.",
      "When desolation comes: Ignatius teaches that a person in desolation can still resist “with the divine help, which always remains with him, though he does not clearly feel it,” and he gives three reasons desolation may come: our own lukewarmness or negligence in prayer; a trial of how much we will serve God without consolation; and to teach us that consolation is God's gift, not something we produce (Spiritual Exercises, rules 7 and 9, in Fr. Timothy Gallagher's translation). Desolation is not proof that God has left, and consolation is not proof that a choice is right; both are weighed with reason, Scripture, Church teaching, and wise counsel. Spiritual desolation is also not the same as depression or anxiety, though a person can experience both at once; if low mood, hopelessness, or anxiety persist, talk to a doctor or mental health professional as well as a priest.",
      "Discernment in daily life: most discernment concerns ordinary choices. Ask: Does this fit what the Church teaches? Will it help me love God and neighbor? What do wise, faithful people advise? What do I notice when I pray about it over time? Prudence, “right reason in action,” helps us choose the right means (CCC 1806), and humility keeps us open to correction.",
      "What discernment is not: it is not reading dreams, coincidences, bodily sensations, or strong emotions as messages, and it does not involve deciding whether thoughts or events are demonic attacks. The Church warns against reading daily events in an oversimplified way that blames every setback on the Devil and credits every success to the guardian angels (Directory on Popular Piety, 217). Unwanted thoughts are usually just thoughts; see Is being tempted a sin?",
      "Spiritual direction: for larger questions (a vocation, a major decision, persistent spiritual struggles), it helps to speak with a priest or a trained spiritual director. The Church values direction by people with “wisdom, faith and discernment” (CCC 2690).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1806", url: ccc("__P65") },
        { paragraphs: "2690", url: ccc("__P9H") },
        { paragraphs: "2847", url: ccc("__PAC") },
      ],
      scripture: [
        { passage: "1 Thessalonians 5:16–22", url: bible("1thessalonians/5") },
        { passage: "1 John 4:1–6", url: bible("1john/4") },
        { passage: "Romans 12:1–2", url: bible("romans/12") },
        { passage: "James 1:5–8", url: bible("james/1") },
      ],
      documents: ["gaudete-et-exsultate", "directory-popular-piety"],
    },
    resources: ["ignatius-spiritual-exercises", "gallagher-discernment-handouts", "video-gallagher-discernment-intro", "video-godsplaining-gallagher-discernment"],
    related: ["how-to-pray", "conscience", "virtues", "temptation", "daily-spiritual-life", "discovering-your-vocation"],
  },
  {
    slug: "sacramentals",
    title: "Sacramentals",
    question: "What are sacramentals?",
    alsoKnownAs: ["Holy water", "Blessed medals", "Scapular", "Blessings"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["sacramentals", "holy water", "crucifix", "medals", "blessed medal", "Miraculous Medal", "St. Benedict Medal", "Benedict medal", "Brown Scapular", "scapular", "blessings", "blessed objects", "are sacramentals magic", "superstition", "spiritual protection", "St. Michael prayer"],
    summary:
      "Sacramentals are sacred signs, such as blessings, holy water, crucifixes, medals, and the scapular, that the Church provides to help us pray and to dispose us to receive God's grace. Unlike the seven sacraments, they do not give grace by themselves; they work through the Church's prayer and our own faith. They are reminders and aids, never magic charms or guarantees against harm.",
    explanation: [
      "Sacraments and sacramentals: sacramentals “are sacred signs which bear a resemblance to the sacraments,” obtained “through the intercession of the Church” (CCC 1667). They “do not confer the grace of the Holy Spirit in the way that the sacraments do, but by the Church's prayer, they prepare us to receive grace and dispose us to cooperate with it” (CCC 1670). The seven sacraments were instituted by Christ; sacramentals were instituted by the Church.",
      "Blessings come first: “Among sacramentals blessings (of persons, meals, objects, and places) come first. Every blessing praises God and prays for his gifts” (CCC 1671). Every baptized person is called to bless (for example, parents blessing their children or grace before meals); blessings closer to the Church's sacramental life are reserved to bishops, priests, and deacons (CCC 1669).",
      "Holy water and the crucifix: holy water recalls our Baptism; Catholics bless themselves with it on entering church (see Why do Catholics use holy water?). The crucifix keeps before our eyes the love of Christ who died for us. Both are ways of remembering, and praying, not objects with power of their own.",
      "Medals: the Church blesses medals because they can remind the faithful of God's love and increase their trust in the Blessed Virgin Mary, while insisting that devotion must be matched by a consistent Christian life (Directory on Popular Piety, 206). The Directory traces the Miraculous Medal to the apparitions of Our Lady to St. Catherine Labouré in Paris in 1830, and warns that, like all medals, it “is never to be regarded as a talisman” (Directory on Popular Piety, 206). Private revelations, even those the Church recognizes, do not belong to the deposit of faith (CCC 67): this devotion is optional, and wearing the medal expresses faith and asks Mary's intercession. Medals of saints, such as the St. Benedict Medal, likewise express trust in the saint's intercession and in Christ's protection.",
      "The Brown Scapular: the Scapular of Our Lady of Mount Carmel is a small form of the Carmelite habit. The Church calls it “an external sign of the filial relationship established between the Blessed Virgin Mary… and the faithful who entrust themselves totally to her protection” and says that its imposition “should not be improvised” but should follow a period of preparation (Directory on Popular Piety, 205). Promises popularly attached to the scapular should be understood within this relationship of faith and prayer, not as automatic guarantees.",
      "The Rosary and St. Michael: the Rosary is a contemplative prayer centered on Christ (see How do I pray the Rosary?). The prayer to St. Michael, composed by Pope Leo XIII, asks the archangel's protection in the battle against evil; see What are angels?",
      "Avoiding superstition: “To attribute the efficacy of prayers or of sacramental signs to their mere external performance, apart from the interior dispositions that they demand, is to fall into superstition” (CCC 2111). A medal worn without faith, or a prayer said as a formula to control outcomes, misunderstands them. Sacramentals belong within a life of faith, prayer, repentance, and the sacraments. They do not promise protection from illness, accidents, or misfortune.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1667–1672, 1674–1676", url: ccc("__P58") },
        { paragraphs: "2111", url: ccc("__P7E") },
      ],
      scripture: [
        { passage: "Ephesians 1:3", url: bible("ephesians/1") },
        { passage: "Numbers 6:22–27", url: bible("numbers/6") },
        { passage: "Acts 19:11–12", url: bible("acts/19") },
      ],
      documents: ["directory-popular-piety", "canon-law-funerals"],
    },
    resources: ["ce-miraculous-medal", "holy-see-st-michael-2018", "video-stpatricks-sacramentals"],
    related: ["what-is-a-sacrament", "mass-holy-water", "sign-of-the-cross", "the-rosary", "angels", "spiritual-warfare"],
  },
  {
    slug: "daily-spiritual-life",
    title: "A Daily Spiritual Life",
    question: "How do I build a daily spiritual life?",
    alsoKnownAs: ["Rule of life", "Morning offering", "Examination of conscience"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["daily prayer", "daily spiritual life", "prayer routine", "rule of life", "morning offering", "morning prayer", "evening prayer", "examen", "examination of conscience", "how to grow closer to God", "spiritual discipline", "grow in holiness", "spiritual direction", "what are Catholics required to do"],
    summary:
      "A daily spiritual life does not have to be long or complicated. A few minutes of prayer in the morning, remembering God during the day, and a short examination of conscience at night, together with Sunday Mass and regular Confession for Catholics, can sustain a lifetime of growth. God's love does not depend on completing a routine; these practices are simply ways of staying close to him.",
    explanation: [
      "Start small and be realistic: the Church proposes “certain rhythms of praying intended to nourish continual prayer,” such as “morning and evening prayer, grace before and after meals” (CCC 2698). Choose a few practices you can actually keep, and let them grow over time. Missing a day is not failure; simply begin again.",
      "One step at a time: prayer is a gift and also “a determined response on our part,” and it “always presupposes effort” (CCC 2725). Fr. Mike Schmitz warns against false obligations, such as thinking you must pray like someone else or piling up devotions to check off, and recommends choosing one way to pray and sticking with it for a season, then evaluating it: there is no single required way to pray; what matters is that you pray [cite:schmitz-prayer-feels-like-work]. Nothing below is a checklist to complete every day.",
      "Morning (suggestions): offer the day to God in your own words or with a traditional morning offering, giving him your joys, work, and sufferings. Read a short Scripture passage, such as the day's Gospel, and ask for help with what lies ahead.",
      "During the day: remember that God is present. A short prayer, a pause before meals, or a moment of thanks keeps the day connected to him; Paul urges believers to pray constantly (1 Thessalonians 5:17). Practice one small act of virtue, such as patience, generosity, or honesty, and when temptation comes, turn to God at once (see Is being tempted a sin?).",
      "Evening: a brief examination of conscience. St. Ignatius's daily examen has five simple steps: give thanks to God for the day's gifts; ask grace to see clearly; review the day; ask pardon for your faults; and resolve to do better with God's grace (Spiritual Exercises, General Examen). Keep it short and honest. The aim is to grow in love, not to search anxiously for every fault; if examining your conscience makes you anxious or scrupulous, ask a confessor for a simpler approach.",
      "What the Church requires of Catholics: these are the Church's precepts, the “indispensable minimum” (CCC 2041). Catholics attend Mass on Sundays and holy days of obligation (CCC 2180–2181), confess serious sins at least once a year, receive Communion at least during the Easter season, keep the prescribed days of fasting and abstinence, and help provide for the Church's needs (CCC 2042–2043).",
      "What is recommended, not required: regular Confession even without serious sin (CCC 1458), daily Scripture reading, the Rosary, Eucharistic Adoration, weekday Mass, additional fasting within healthy limits, and spiritual direction (CCC 2690). These are invitations, not burdens; choose what helps you, with guidance.",
      "If you are not yet Catholic: you are welcome to pray in all these ways now: morning and evening prayer, Scripture, an examen, and visits to a church or adoration chapel. The Church's precepts apply to Catholics; the invitation to pray is for everyone. Jesus invites all who are weary and weighed down to come to him for rest (Matthew 11:28).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1458", url: ccc("__P4D") },
        { paragraphs: "2041–2043", url: ccc("__P75") },
        { paragraphs: "2180–2181", url: ccc("__P7O") },
        { paragraphs: "2690", url: ccc("__P9H") },
        { paragraphs: "2697–2699", url: ccc("__P9J") },
      ],
      scripture: [
        { passage: "Psalm 5:2–4", url: bible("psalms/5") },
        { passage: "1 Thessalonians 5:16–18", url: bible("1thessalonians/5") },
        { passage: "Matthew 6:5–13", url: bible("matthew/6") },
        { passage: "Matthew 11:28–30", url: bible("matthew/11") },
      ],
      documents: [],
    },
    resources: ["ignatius-spiritual-exercises", "desales-introduction-devout-life", "schmitz-prayer-feels-like-work", "video-schmitz-praying-busy", "video-gallagher-examen-intro"],
    related: ["how-to-pray", "basic-catholic-prayers", "how-to-go-to-confession", "eucharistic-adoration", "fasting-and-abstinence", "virtues", "therese-of-lisieux", "carlo-acutis"],
  },
  {
    slug: "occult-practices",
    title: "Occult Practices",
    question: "Why does the Church warn against occult practices?",
    alsoKnownAs: ["Divination", "Ouija boards", "Astrology", "Tarot"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["occult", "occult practices", "divination", "astrology", "horoscopes", "tarot", "tarot cards", "Ouija board", "seances", "mediums", "psychics", "spiritism", "witchcraft", "magic", "talking to the dead", "fortune telling", "palm reading", "superstition", "I used a Ouija board", "past involvement in the occult"],
    summary:
      "The Church teaches that practices such as divination, astrology, tarot used for fortune-telling, mediums, Ouija boards, and magic conflict with trust in God. They seek hidden knowledge or power apart from him. If you have taken part in them, you are not beyond God's mercy: stop, bring it to Confession, and talk to a priest if you are troubled. Past involvement does not mean you are under demonic control.",
    explanation: [
      "What the Church teaches: “All forms of divination are to be rejected: recourse to Satan or demons, conjuring up the dead or other practices falsely supposed to ‘unveil’ the future. Consulting horoscopes, astrology, palm reading, interpretation of omens and lots, the phenomena of clairvoyance, and recourse to mediums” all conceal “a desire for power over time, history, and, in the last analysis, other human beings” (CCC 2116). “All practices of magic or sorcery, by which one attempts to tame occult powers, so as to place them at one's service and have a supernatural power over others,” are “gravely contrary to the virtue of religion” (CCC 2117).",
      "In Scripture: Israel was forbidden every form of divination, fortune-telling, sorcery, and spell-casting, and any attempt to consult the spirits of the dead (Deuteronomy 18:10–11). In Ephesus, new believers who had practiced magic gathered their books and burned them publicly (Acts 19:19).",
      "Why the Church calls it superstition: St. Thomas Aquinas classed divination as superstition, “undue divine worship,” because it tries to take for oneself a knowledge of the free future that belongs to God alone (Summa Theologiae II-II, q. 95, aa. 1–2). The Church's own teaching rests on the virtue of religion and on trust in God's providence (CCC 2115–2117). Pastorally, this does not mean anyone should assume that a past mistake has left them cursed or under a spiritual influence.",
      "Why it matters: the Christian alternative is trust. “A sound Christian attitude consists in putting oneself confidently into the hands of Providence for whatever concerns the future, and giving up all unhealthy curiosity about it” (CCC 2115). Occult practices, even when treated as games or entertainment, turn toward hidden powers instead of toward God. Superstition, attributing magical power to objects or formulas, distorts even genuine religious practices (CCC 2111).",
      "If you have taken part: many people have tried a Ouija board, horoscopes, or tarot without understanding what they were doing. Turn away from it, ask God's forgiveness, and, if you are Catholic, bring it to Confession. Get rid of objects used for occult purposes, as the Ephesians did. If you remain afraid or troubled, speak with a parish priest. Prior involvement does not by itself mean that anything demonic has attached to you; fear and anxiety after such experiences are common and are often best helped by calm pastoral guidance, and, where appropriate, by a doctor or counselor.",
      "No instructions: Catholic Companion does not describe occult rituals or how to perform them. The aim is understanding and a way back to trust in God.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2110–2117", url: ccc("__P7E") },
        { paragraphs: "2138", url: ccc("__P7G") },
      ],
      scripture: [
        { passage: "Deuteronomy 18:9–14", url: bible("deuteronomy/18") },
        { passage: "Acts 19:17–20", url: bible("acts/19") },
        { passage: "Acts 16:16–18", url: bible("acts/16") },
      ],
      documents: [],
    },
    resources: ["aquinas-summa-ii-ii-q95"],
    related: ["satan-and-demons", "exorcism-and-deliverance", "confession", "sacramentals", "spiritual-warfare"],
  },
  {
    slug: "exorcism-and-deliverance",
    title: "Exorcism and Deliverance",
    question: "What is exorcism?",
    alsoKnownAs: ["Deliverance prayer", "Possession", "Prayer for protection"],
    category: "spiritual-warfare",
    core: 2,
    keywords: ["exorcism", "exorcist", "deliverance", "deliverance prayer", "possession", "demonic possession", "oppression", "obsession", "infestation", "demonic oppression", "am I possessed", "frightening experience", "sleep paralysis", "nightmares", "when to talk to a priest", "prayer for protection"],
    summary:
      "Exorcism is the Church's public, authoritative prayer, in the name of Jesus Christ, that a person or thing be protected from the power of the Evil One. A solemn (major) exorcism may be performed only by a priest with his bishop's express permission, after careful evaluation, including medical evaluation. Ordinary prayer for protection, such as the Our Father, is for everyone. If you are frightened by an experience, talk to a parish priest, and, where appropriate, a doctor; these forms of help work together.",
    explanation: [
      "What exorcism is: “When the Church asks publicly and authoritatively in the name of Jesus Christ that a person or object be protected against the power of the Evil One and withdrawn from his dominion, it is called exorcism.” Jesus himself cast out demons, and the Church received from him “the power and office of exorcizing.” A simple exorcism is part of every Baptism; the solemn exorcism “can be performed only by a priest and with the permission of the bishop” (CCC 1673).",
      "Who may perform it: Church law states that no one may lawfully perform an exorcism on a possessed person without the special, explicit permission of the local bishop, who may give it only to a priest known for piety, knowledge, prudence, and integrity of life (canon 1172). In 1985 the Congregation for the Doctrine of the Faith added that the faithful may not use the formula of exorcism against Satan and the fallen angels, and that those without the faculty may not lead gatherings in which demons are questioned directly or asked to identify themselves. The same letter encourages all the faithful to pray to be delivered from evil (Matthew 6:13) and to rely on the sacraments and the intercession of Mary, the angels, and the saints.",
      "Illness is a different matter: the Catechism insists, “Illness, especially psychological illness, is a very different matter; treating this is the concern of medical science. Therefore, before an exorcism is performed, it is important to ascertain that one is dealing with the presence of the Evil One, and not an illness” (CCC 1673). Mental illness, addiction, intrusive thoughts, nightmares, sleep paralysis, and other unusual experiences do not establish that demonic activity is occurring, and they should not be used to diagnose it. Never stop medical treatment or medication because of a spiritual explanation; seek both pastoral and professional help.",
      "Terms you may encounter: in the writings of exorcists and in pastoral literature, words such as “oppression,” “obsession,” and “infestation” are sometimes used, alongside “possession,” for different kinds of diabolic influence. They are not defined categories in the Catechism or the Code of Canon Law, writers use them in different ways, and they are not diagnoses that anyone can apply to themselves or others. Discernment of such cases belongs to the bishop and the priests he appoints, working with medical professionals.",
      "Ordinary prayer for protection: every Christian may pray for protection and deliverance from evil. “Deliver us from evil” in the Our Father is “always ‘we’ who pray, in communion with the whole Church” (CCC 2850). Faith, prayer, Confession, the Eucharist, Scripture, the Rosary, and asking the intercession of Mary, St. Michael, and the saints are the ordinary means the Church offers. These are not techniques, and they do not involve speaking to, commanding, or identifying spirits.",
      "What laypeople should avoid: do not attempt exorcisms or “deliverance sessions,” do not address or question alleged spirits, do not try to diagnose yourself or others, and be cautious of anyone who claims special powers or charges money for spiritual help. The Acts of the Apostles records a warning about people who tried to use Jesus' name without authority (Acts 19:13–16).",
      "When to talk to a priest: if you or someone you love is frightened by an experience, is troubled after involvement in occult practices, or believes something extraordinary is happening, contact your parish priest. He can listen, pray with you, offer the sacraments, and, if needed, consult the diocese, which handles such questions with care. Remember Christ's victory: the One who lives in you is stronger than the one at work in the world (1 John 4:4).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1673", url: ccc("__P58") },
        { paragraphs: "2850–2854", url: ccc("__PAC") },
      ],
      scripture: [
        { passage: "Mark 1:21–28", url: bible("mark/1") },
        { passage: "Luke 9:1–2", url: bible("luke/9") },
        { passage: "Acts 19:13–16", url: bible("acts/19") },
        { passage: "Matthew 6:9–13", url: bible("matthew/6") },
        { passage: "1 John 4:4", url: bible("1john/4") },
      ],
      documents: ["canon-law-funerals", "cdf-letter-exorcism-1985"],
    },
    resources: [],
    related: ["satan-and-demons", "spiritual-warfare", "occult-practices", "sacramentals", "our-father"],
  },
];

// Spiritual Warfare Phase 7 (2026-12-19): "From vice to virtue", the seven capital sins on "What are the seven deadly
// sins?", one at a time with virtues that heal them. Rendered by the topic page with the shared Chooser. Every Catechism
// paragraph was read on vatican.va, every Summa article on New Advent, and every passage in context; Scripture is
// paraphrased, not quoted. The examples are editorial suggestions. Pending qualified review.
export type ViceAndVirtue = {
  id: string;
  vice: string;
  virtues: string;
  vicePart: string;
  virtuePart: string;
  notThis: string;
  example: string;
  scripture: { passage: string; url: string; paraphrase: string };
  links: { href: string; label: string }[];
};

export const viceToVirtue = {
  title: "From vice to virtue",
  intro: "Explore the capital sins and the virtues that oppose them.",
  hint: "Choose a capital sin to see the virtues that oppose it.",
  note: "Pairing each capital sin with opposing virtues is a traditional way of teaching, not a list the Church defines: many virtues work together against each vice, and charity gives life to them all (CCC 1827). A capital sin names a tendency. Whether a particular act is a mortal sin depends on grave matter, full knowledge and deliberate consent (CCC 1857).",
  items: [
    {
      id: "pride",
      vice: "Pride",
      virtues: "Humility",
      vicePart: "Pride is a disordered love of our own excellence: putting ourselves at the center, in the place that belongs to God. The tradition sees it at the root of many other sins; envy, for one, often comes from pride (CCC 2540).",
      virtuePart: "Humility is living in the truth before God: every good we have is his gift, and we need his mercy. The Catechism calls humility the foundation of prayer (CCC 2559).",
      notThis: "Humility is not humiliation, self-hatred or denying the gifts you really have. Thanking God for your abilities and using them well for others is part of it.",
      example: "Ask someone you trust for honest feedback on something you did, and thank them for it.",
      scripture: { passage: "1 Peter 5:5–7", url: bible("1peter/5"), paraphrase: "Peter asks all believers to clothe themselves with humility toward one another, because God sets himself against the proud and favors the humble, and to hand all their worries to God, who cares for them." },
      links: [{ href: "#pride-the-root-and-humility", label: "More on pride and humility" }, { href: "/topic/how-to-pray", label: "How do I pray?" }],
    },
    {
      id: "greed",
      vice: "Greed (avarice)",
      virtues: "Generosity and detachment",
      vicePart: "Greed is a disordered love of money and possessions: wanting to gather earthly goods without limit, or holding on to them as if they were our security (CCC 2536).",
      virtuePart: "Generosity (the virtue St. Thomas calls liberality) uses money well and gives freely, and detachment frees the heart to put God first (CCC 2544). What we own makes us stewards, caring first for our family and sharing with others (CCC 2404).",
      notThis: "Owning property, saving, planning responsibly and providing for your family are not greed. The Church affirms that ownership is legitimate (CCC 2402).",
      example: "Set aside a regular gift for the poor or your parish, in proportion to what you can afford, and give it gladly.",
      scripture: { passage: "2 Corinthians 9:6–8", url: bible("2corinthians/9"), paraphrase: "Paul encourages each believer to give what they have decided in their heart, not reluctantly or under pressure, because God loves those who give gladly and can give them every grace in abundance." },
      links: [{ href: "#greed-and-generosity", label: "More on greed and generosity" }, { href: "/topic/works-of-mercy", label: "How can I help others?" }],
    },
    {
      id: "lust",
      vice: "Lust",
      virtues: "Chastity",
      vicePart: "Lust is a disordered desire for sexual pleasure, sought for its own sake and cut off from the self-giving love it is meant to express (CCC 2351).",
      virtuePart: "Chastity is not a refusal of love but love rightly ordered. It gathers our sexuality into the whole person, so that we see others as persons to be loved, never used (CCC 2337). Every baptized person is called to it, in the way that fits their state of life, married or single (CCC 2348).",
      notThis: "Sexuality is a good gift, and attraction or temptation is not in itself a sin. Chastity grows over time, with grace, patience and, when needed, Confession and practical help.",
      example: "Choose what you watch and scroll with the dignity of every person in mind, and keep your friendships honest and respectful.",
      scripture: { passage: "1 Thessalonians 4:3–5", url: bible("1thessalonians/4"), paraphrase: "Paul writes that God's will is our holiness, and asks believers to live their bodily lives with holiness and respect, not ruled by passion like those who do not know God." },
      links: [{ href: "#lust-and-chastity", label: "More on lust and chastity" }, { href: "/topic/sexuality#chastity-for-everyone", label: "Chastity for everyone" }],
    },
    {
      id: "envy",
      vice: "Envy",
      virtues: "Charity and kindness",
      vicePart: "Envy is sadness at someone else's good, often with a wish to have it ourselves, even unjustly (CCC 2539). It is a refusal of charity (CCC 2540).",
      virtuePart: "Charity, the theological virtue, rejoices in another's good, and kindness is one practical way that charity shows itself each day. The Catechism says we struggle against envy through good will, humility and trust in God's providence (CCC 2554).",
      notThis: "Admiring someone, wanting to grow, and working hard to excel are not envy. Wanting what others have is not wrong when we seek it by just means (CCC 2537).",
      example: "When someone you know succeeds, tell them you are glad, and thank God for the gift they received.",
      scripture: { passage: "Romans 12:9–16", url: bible("romans/12"), paraphrase: "Paul asks believers to love without pretense, to compete in showing one another honor, and to share the joy of those who are glad and the sorrow of those who grieve." },
      links: [{ href: "#envy-and-kindness", label: "More on envy" }, { href: "/topic/are-my-feelings-sinful#envy-jealousy-and-resentment", label: "Envy, jealousy and resentment" }],
    },
    {
      id: "gluttony",
      vice: "Gluttony",
      virtues: "Temperance",
      vicePart: "Gluttony is not the ordinary desire to eat and drink but a disordered one, in which food or drink rules us instead of serving us (Summa Theologiae II-II, q. 148, a. 1).",
      virtuePart: "Temperance moderates the attraction of pleasures and brings balance to our use of created goods (CCC 1809), so that we can enjoy God's gifts with gratitude and freedom. It avoids the abuse of food, alcohol and medicine (CCC 2290).",
      notThis: "This is not about body weight or appearance. Eating what your health needs, and following medical advice, is part of the reasonable care for health the Church asks of us (CCC 2288). If food or drink feels out of your control, talk with a doctor as well as a priest.",
      example: "Say grace before a meal, eat it without hurry, and share it with others when you can.",
      scripture: { passage: "1 Corinthians 10:31", url: bible("1corinthians/10"), paraphrase: "Paul writes that whether we eat or drink, or do anything else at all, we can do it for the glory of God." },
      links: [{ href: "#gluttony-and-temperance", label: "More on gluttony and temperance" }, { href: "/topic/fasting-and-abstinence#health-first", label: "Fasting and your health" }],
    },
    {
      id: "anger",
      vice: "Anger (wrath)",
      virtues: "Meekness and patience",
      vicePart: "As a capital sin, anger is a desire for revenge (CCC 2302), or anger out of proportion to what right reason asks (Summa Theologiae II-II, q. 158, a. 1).",
      virtuePart: "Meekness calms the passion of anger and the desire for revenge (Summa Theologiae II-II, q. 157, a. 1), so that we can answer wrong with justice and love. Patience bears what cannot yet be changed, trusting God.",
      notThis: "Anger at injustice can be right: St. Thomas teaches that anger in keeping with right reason deserves praise (Summa Theologiae II-II, q. 158, a. 1). Meekness never means accepting abuse or staying somewhere unsafe; your safety comes first.",
      example: "When something makes you angry, wait and pray before you answer, then name the wrong calmly and directly.",
      scripture: { passage: "James 1:19–20", url: bible("james/1"), paraphrase: "James asks us to be quick to listen and slow both to speak and to anger, because human anger does not bring about the justice God wants." },
      links: [{ href: "#anger-and-patience", label: "More on anger and patience" }, { href: "/topic/forgiving-someone-who-hurt-you#if-you-were-abused", label: "If you were abused" }],
    },
    {
      id: "sloth",
      vice: "Sloth (acedia)",
      virtues: "Diligence and zeal for God",
      vicePart: "Acedia is above all spiritual: a sadness or apathy toward God and the good, which can go so far as to refuse the joy that comes from God (CCC 2094). Spiritual writers connect it with lax spiritual practice, falling vigilance and carelessness of heart; when the Catechism calls it “a form of depression” there, it uses the word in this older spiritual sense, not as a medical diagnosis (CCC 2733).",
      virtuePart: "Diligence and zeal keep us faithful to prayer and to doing good when it feels dry; by God's grace, joy in him can grow again. The humble are not surprised by their struggles; they trust God more and hold fast (CCC 2733).",
      notThis: "Acedia is a spiritual condition and is not the same as clinical depression. Illness, disability, grief, exhaustion and the need for rest are not themselves moral faults. Spiritual difficulties and mental-health conditions can coexist. If you are struggling, seek appropriate guidance from a priest or spiritual director and, where needed, a qualified healthcare professional.",
      example: "Keep a small, fixed time of prayer each day, even a few minutes, and offer it to God as it is when it feels dry.",
      scripture: { passage: "Galatians 6:9", url: bible("galatians/6"), paraphrase: "Paul encourages believers not to tire of doing good, because the harvest will come in its time if we do not give up." },
      links: [{ href: "#sloth-and-diligence", label: "More on sloth and diligence" }, { href: "/topic/unwanted-thoughts-and-low-mood#low-mood-and-its-causes", label: "Low mood and its causes" }],
    },
  ] satisfies ViceAndVirtue[],
  grace: "Growth in virtue is not a self-improvement technique: virtues grow through God's grace and our cooperation with it. Grace is God's free help, and even our first turning toward him is his work; it stirs and sustains our cooperation (CCC 1996, 2001). No virtue guarantees freedom from struggle: we keep returning to God in prayer and the sacraments. This is for learning, not an examination of conscience or a substitute for a priest's guidance.",
  growth: [
    { href: "/topic/what-is-grace", label: "What is grace?" },
    { href: "/topic/repentance-and-conversion", label: "Repentance and conversion" },
    { href: "/topic/confession", label: "Confession" },
    { href: "/topic/virtues#the-cardinal-virtues", label: "The cardinal virtues" },
    { href: "/topic/virtues#faith-hope-and-charity", label: "Faith, hope and charity" },
    { href: "/examination-of-conscience", label: "Examination of Conscience" },
  ],
};
