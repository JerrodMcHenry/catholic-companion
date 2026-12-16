// The OCIA Companion (2026-12-15): the six areas of /start that bring the app's existing pages together around the
// journey of becoming Catholic. Data only. Every topic slug and link is checked at build time (scripts/checks/ocia.mjs).
//
// Sources. The periods and rites follow what the app's existing pages already document from the Catechism (CCC
// 1229–1233, 1247–1249), the Code of Canon Law and the U.S. bishops' National Statutes for the Catechumenate (see
// /topic/stages-of-ocia and /topic/catechumen-or-candidate). The current approved U.S. ritual book, the Order of
// Christian Initiation of Adults, could not be consulted for this page: no ritual text is quoted or reconstructed, rite
// names are those the existing pages already use, and every rite says where the parish decides. Catechism paragraphs
// quoted here were checked against the Vatican's English text (vatican.va/archive/ENG0015) on 2026-12-15.
// Scripture is quoted only from the Douay-Rheims, labelled (npm run check:scripture-quotations); everything else is
// paraphrase in our own words. None of this is pastoral, medical or canonical advice for an individual: each answer
// sends particular circumstances to the parish.

export type OciaPath =
  "unbaptized" | "baptized-christian" | "baptized-catholic";
export type CompanionLink = { href: string; label: string };
export type CccRef = { paragraphs: string; url: string };

const ccc = (paragraphs: string, page: string): CccRef => ({
  paragraphs,
  url: `https://www.vatican.va/archive/ENG0015/__${page}.HTM`,
});
const topic = (slug: string, label: string): CompanionLink => ({
  href: `/topic/${slug}`,
  label,
});

// The three ways people come to OCIA. Chosen on the page to show what applies; never stored or sent anywhere.
export const ociaPaths: {
  id: OciaPath;
  label: string;
  short: string;
  who: string;
}[] = [
  {
    id: "unbaptized",
    label: "I have never been baptized",
    short: "Never baptized",
    who: "You are preparing for Baptism, Confirmation and the Eucharist (Holy Communion). After the first public rite you are called a catechumen, someone preparing for Baptism; from the Rite of Election, one of the elect.",
  },
  {
    id: "baptized-christian",
    label: "I was baptized in another Christian church",
    short: "Baptized in another church",
    who: "Your Baptism is not repeated. You are a candidate for reception into full communion, usually by a profession of faith, Confirmation if you have not already been validly confirmed, and First Communion if you have not already received the Eucharist. Orthodox and other Eastern Christians are received more simply, because their Churches' sacraments are recognized.",
  },
  {
    id: "baptized-catholic",
    label: "I was baptized Catholic but have not completed initiation",
    short: "Baptized Catholic",
    who: "You are already Catholic. You are completing your initiation: Confirmation if you have not yet been confirmed, and First Communion if you have not yet received the Eucharist.",
  },
];

export type Rite = {
  name: string;
  when?: string;
  text: string;
  for: OciaPath[];
};
export type Period = {
  id: string;
  number: number;
  title: string;
  tagline: string; // what the milestone is for, in a few words
  stage: string; // a period of the catechumenate, or the step between two periods
  also: string;
  when: string;
  purpose: string;
  growth: string;
  rites: Rite[];
  prepare: string[];
  questions: string[]; // topic slugs
  links: CompanionLink[];
};

const ALL: OciaPath[] = [
  "unbaptized",
  "baptized-christian",
  "baptized-catholic",
];
const BAPTIZED: OciaPath[] = ["baptized-christian", "baptized-catholic"];

export const ociaPeriods: Period[] = [
  {
    id: "period-inquiry",
    number: 1,
    title: "Inquiry",
    tagline: "Discover Jesus Christ",
    stage: "Period 1 of 4",
    also: "Evangelization and the precatechumenate",
    when: "No fixed length. It lasts as long as you need.",
    purpose:
      "A time to hear the Gospel, meet Jesus Christ and ask every question you have. You are not committing to anything yet. A parish team listens to your story, and you begin to discover what the Church believes and why.",
    growth:
      "Faith often begins quietly: curiosity, a sense of being drawn, the first attempts to pray. Everything starts with God, who seeks us before we seek him.",
    rites: [
      {
        name: "Rite of Acceptance into the Order of Catechumens",
        when: "When you and your parish discern that you are ready",
        text: "The first public step. Those who are not baptized ask to become catechumens (people preparing for Baptism), are signed with the cross and are welcomed by the parish; their names are written in the register of catechumens. The U.S. bishops' OCIA page now calls it the Rite for Entrance into the Order of Catechumens.",
        for: ["unbaptized"],
      },
      {
        name: "Rite of Welcoming",
        when: "Where the parish celebrates it",
        text: "Catechetical guides describe a parallel rite in which baptized candidates are welcomed. You are not made a catechumen, because you are already baptized. Your parish will tell you whether it celebrates this rite.",
        for: BAPTIZED,
      },
    ],
    prepare: [
      "Contact a parish and ask about OCIA. There is no cost and nothing to sign up for online.",
      "Go to Sunday Mass. Everyone is welcome, Catholic or not.",
      "Find your baptismal certificate if you were baptized, and mention any previous marriage early, for you or your partner. Some situations take time to resolve.",
      "Begin to pray, even in a few words.",
    ],
    questions: [
      "what-is-ocia",
      "how-to-become-catholic",
      "catechumen-or-candidate",
      "first-time-at-mass",
    ],
    links: [
      { href: "/find-a-parish", label: "Find a parish near you" },
      {
        href: "/learn/foundations",
        label: "Foundations of the Catholic Faith",
      },
    ],
  },
  {
    id: "period-catechumenate",
    number: 2,
    title: "Catechumenate",
    tagline: "Learn and grow in faith",
    stage: "Period 2 of 4",
    also: "Formation in the whole Christian life",
    when: "Often about a year, sometimes longer. In the United States the bishops ask that it normally last at least a year from the Rite of Acceptance.",
    purpose:
      "A longer time of formation in the whole Christian life (CCC 1248): learning the faith, praying, taking part in the Sunday Liturgy of the Word, and beginning to live as a disciple in the parish. Catechumens are already joined to the Church in a special way and are “already of the household of Christ” (CCC 1249).",
    growth:
      "Conversion becomes a way of life. You learn to pray with Scripture, notice where you need to change, and begin to practice charity. Struggles and questions are a normal part of this time, not a sign that you are on the wrong path.",
    rites: [
      {
        name: "Celebrations of the Word and the dismissal",
        text: "Catechumens often leave Mass after the homily, with a catechist, to reflect on the readings together. It is a sending to be nourished by the Word, not a rejection. They will stay for the whole Mass once they are baptized.",
        for: ["unbaptized"],
      },
      {
        name: "Minor exorcisms and blessings",
        text: "Short prayers asking God to free catechumens from the power of evil and to strengthen them. They are ordinary prayers of the rite for every catechumen and imply nothing frightening. See “What are minor exorcisms?” under Spiritual Growth.",
        for: ["unbaptized"],
      },
      {
        name: "Formation for baptized candidates",
        text: "Your preparation builds on the faith you already have. Many parishes prepare you alongside catechumens. Your parish will explain whether you take part in the dismissal: you are already baptized, though you will not receive Communion until you are received.",
        for: BAPTIZED,
      },
      {
        name: "Rite of Sending",
        when: "Before the Rite of Election, where the parish celebrates it",
        text: "An optional parish rite in which the community sends its catechumens, with their godparents, to the bishop. Not every parish celebrates it.",
        for: ALL,
      },
    ],
    prepare: [
      "Choose a sponsor or godparent, a practicing Catholic who walks with you and presents you to the Church, with your parish's help.",
      "Keep coming to Sunday Mass and your OCIA sessions. If you miss one, just talk to your OCIA director.",
      "Bring your questions and doubts into the open. They are welcome.",
    ],
    questions: [
      "stages-of-ocia",
      "sponsors-and-godparents",
      "what-is-prayer",
      "why-go-to-mass-on-sunday",
    ],
    links: [
      {
        href: "#understanding",
        label: "Understanding the Faith, subject by subject",
      },
    ],
  },
  {
    id: "period-purification",
    number: 3,
    title: "Purification and Enlightenment",
    tagline: "Prepare your heart",
    stage: "Period 3 of 4",
    also: "The final preparation, usually during Lent",
    when: "Usually the six weeks of Lent before Easter.",
    purpose:
      "A time of retreat more than of instruction: prayer, repentance and deepening conversion as the sacraments draw near. The whole parish keeps Lent alongside you.",
    growth:
      "Lent shows where you still need God's healing, and his mercy. It is a time to let Christ take hold of what is weak and strengthen what is good.",
    rites: [
      {
        name: "Rite of Election",
        when: "Usually the First Sunday of Lent, with the bishop",
        text: "The bishop chooses the catechumens for the sacraments, and they enroll their names in the Book of the Elect. From then on they are called the elect.",
        for: ["unbaptized"],
      },
      {
        name: "Call to Continuing Conversion",
        when: "Often celebrated together with the Rite of Election",
        text: "According to catechetical guides, baptized candidates are recognized and called to continuing conversion. They are not “elected”, because they are already baptized.",
        for: BAPTIZED,
      },
      {
        name: "The Scrutinies",
        when: "The Third, Fourth and Fifth Sundays of Lent",
        text: "Rites of healing and strengthening for the elect, with the Gospels of the woman at the well, the man born blind and the raising of Lazarus. See “What are the Scrutinies?” under Spiritual Growth.",
        for: ["unbaptized"],
      },
      {
        name: "The Sacrament of Penance",
        when: "Before you are received",
        text: "Baptized candidates normally go to Confession before they are received or complete their initiation. Your parish will help you prepare. Those who are not yet baptized do not go to Confession: Baptism itself forgives all sins.",
        for: BAPTIZED,
      },
      {
        name: "The paschal fast",
        when: "Good Friday and, if possible, Holy Saturday",
        text: "The U.S. bishops encourage the elect to keep the paschal fast through Holy Saturday, as they prepare for the Easter Vigil.",
        for: ["unbaptized"],
      },
    ],
    prepare: [
      "Make time for quiet prayer, and read the Sunday Gospels of Lent.",
      "Talk with your sponsor or godparent about what is on your heart.",
      "Ask your parish about rehearsals and the practical arrangements for Easter.",
    ],
    questions: [
      "lent",
      "fasting-and-abstinence",
      "how-to-go-to-confession",
      "already-baptized",
    ],
    links: [
      {
        href: "/prayer/stations-of-the-cross",
        label: "The Stations of the Cross",
      },
      { href: "/spiritual-journeys#journey-lent", label: "The Lent journey" },
    ],
  },
  {
    id: "period-sacraments",
    number: 4,
    title: "Celebration of the Sacraments of Initiation",
    tagline: "Enter sacramental life",
    stage: "The step between periods 3 and 4",
    also: "Baptism, Confirmation and the Eucharist",
    when: "For the elect, normally at the Easter Vigil. Baptized candidates may be received at the Easter Vigil or at another time of year the parish arranges.",
    purpose:
      "Christ makes you a member of his Body. The elect receive Baptism, Confirmation and the Eucharist together, normally at the Easter Vigil (CCC 1233). Baptized candidates are received into full communion, or complete their initiation, in the way that applies to them, and not always at the Easter Vigil.",
    growth:
      "This is a beginning, not a graduation: the start of a life nourished by the Eucharist and guided by the Holy Spirit.",
    rites: [
      {
        name: "Baptism, Confirmation and First Communion",
        when: "Normally the Easter Vigil",
        text: "The elect are baptized, which forgives all sins and makes them children of God. They are confirmed and receive the Body and Blood of Christ for the first time. From now on they are called neophytes, the newly baptized.",
        for: ["unbaptized"],
      },
      {
        name: "Reception into full communion",
        when: "At the Easter Vigil or at another time",
        text: "You make a profession of the Catholic faith, are confirmed if you have not already been validly confirmed, and receive your First Communion if you have not already received the Eucharist. Orthodox and other Eastern Christians have already been validly chrismated (confirmed) and have received the Eucharist, so they are usually received by a profession of faith alone. Your Baptism is not repeated. You are baptized conditionally only if, after a serious investigation, there is real doubt that it took place or was valid.",
        for: ["baptized-christian"],
      },
      {
        name: "Completing your initiation",
        when: "At the Easter Vigil or at another time",
        text: "You are confirmed if you have not yet been, and receive your First Communion if you have not yet received the Eucharist. You are already Catholic, so you are not “received”: you complete what began at your Baptism.",
        for: ["baptized-catholic"],
      },
    ],
    prepare: [
      "Ask your parish what to wear and where to sit, and when to arrive for rehearsal.",
      "If you are being baptized, bring a change of clothes if your parish asks you to.",
      "Invite the people who have walked with you. Remember that the night is about Christ, not about getting everything right.",
    ],
    questions: [
      "easter-vigil",
      "baptism",
      "confirmation",
      "what-is-the-eucharist",
    ],
    links: [
      {
        href: "#mass-and-sacraments",
        label: "Mass and sacramental preparation",
      },
    ],
  },
  {
    id: "period-mystagogy",
    number: 5,
    title: "Mystagogy",
    tagline: "Continue growing in Christ",
    stage: "Period 4 of 4",
    also: "Postbaptismal catechesis: living the mysteries",
    when: "The Easter season, and many parishes continue through the first year.",
    purpose:
      "“Mystagogy” means being led into the mysteries. The newly initiated reflect on the sacraments they have received, join fully in the Eucharist and find their place in the parish and its mission.",
    growth:
      "The struggles and joys of the Christian life continue. Concupiscence, the inclination to sin, remains even in the baptized, and grace is given for the struggle (CCC 1426). You now receive Christ in the Eucharist and can bring your sins to Confession.",
    rites: [
      {
        name: "The Sunday Masses of Easter",
        text: "The newly initiated are often given a special place at the Sunday Masses of the Easter season, whose readings speak of the sacraments.",
        for: ALL,
      },
    ],
    prepare: [
      "Keep Sunday Mass at the center of your week.",
      "Find a way to serve, and keep meeting other Catholics.",
      "Go to Confession when you need it. Many new Catholics find a regular rhythm helps.",
    ],
    questions: [
      "after-becoming-catholic",
      "daily-spiritual-life",
      "serving-in-your-parish",
      "confession",
    ],
    links: [{ href: "#after-ocia", label: "Life after OCIA" }],
  },
];

// Spiritual growth and spiritual struggles (CCC 1426, 2725–2745, 2846–2849, 1237, 1673). Each answer is our own
// summary; quotations of the Catechism are exact; Scripture quotations are Douay-Rheims and labelled.
export type GrowthQuestion = {
  id: string;
  question: string;
  answer: string[];
  ccc?: CccRef[];
  links: CompanionLink[];
  status?: string;
};

export const growthGroups: {
  id: string;
  title: string;
  intro: string;
  questions: GrowthQuestion[];
}[] = [
  {
    id: "struggles",
    title: "When the struggle begins",
    intro:
      "Many people are surprised that turning toward God brings new struggles. It is common, and you are not alone.",
    questions: [
      {
        id: "growth-temptation-awareness",
        question: "Why might pursuing God make me more aware of temptation?",
        answer: [
          "As you come closer to the light, you see more clearly. Things you never noticed before now stand out, because your conscience is waking up. That is a sign of grace at work, not a sign that you are getting worse.",
          "Jesus himself was tempted in the desert right after his Baptism, at the start of his mission. The Catechism calls the Christian life a struggle: even after Baptism the inclination to sin remains, so that “with the help of the grace of Christ” we “may prove themselves in the struggle of Christian life” (CCC 1426). Becoming more aware of temptation does not mean that anything unusual is happening to you.",
        ],
        ccc: [ccc("1426", "P48"), ccc("2846–2849", "PAC")],
        links: [
          topic("temptation", "Is being tempted a sin?"),
          topic("spiritual-warfare", "What is spiritual warfare?"),
        ],
      },
      {
        id: "growth-old-habits",
        question: "Why am I still struggling with old habits?",
        answer: [
          "Habits are formed by repetition, and they are changed the same way. The Catechism says that sin “engenders vice by repetition of the same acts” (CCC 1865), while virtue grows “by deliberate acts and by a perseverance ever-renewed in repeated efforts” (CCC 1810). Conversion is usually gradual, and a fall does not undo the progress you have made.",
          "Practical help: notice what situations lead you into the old habit and avoid them where you can; replace the habit with something good; tell a trusted person; and bring it to the sacraments as your situation allows: Catholics can go to Confession, baptized candidates will be prepared for it before they are received, and Baptism itself will forgive every sin of those preparing for it. For addictions, seek professional help as well. Grace and good care work together.",
        ],
        ccc: [ccc("1810", "P65"), ccc("1865", "P6D")],
        links: [
          topic("temptation", "Is being tempted a sin?"),
          topic("capital-sins", "The seven deadly sins"),
          topic("virtues", "What are the virtues?"),
        ],
      },
      {
        id: "growth-temptation-vs-sin",
        question: "What is the difference between temptation and sin?",
        answer: [
          "Being tempted is not a sin. Sin begins only when we freely consent to what we know is wrong. Thoughts and feelings that come uninvited, including unwanted or intrusive thoughts, are not sins in themselves. The Catechism asks us to “discern between being tempted and consenting to temptation” (CCC 2847).",
          "If you are unsure whether you consented, do not assume the worst. Talk to a priest rather than examining yourself over and over.",
        ],
        ccc: [ccc("2846–2849", "PAC"), ccc("1857–1860", "P6C")],
        links: [
          topic("temptation", "Is being tempted a sin?"),
          topic("mortal-and-venial-sin", "Mortal and venial sin"),
          topic("are-my-feelings-sinful", "Are my feelings sinful?"),
        ],
      },
      {
        id: "growth-doubts",
        question: "Why do I experience doubts about my faith?",
        answer: [
          "Faith is a gift and a free response, and questions are part of how it grows: “faith seeks understanding” (CCC 158). The Church distinguishes deliberately refusing to believe from involuntary doubt, which it describes as “hesitation in believing, difficulty in overcoming objections connected with the faith, or also anxiety aroused by its obscurity” (CCC 2088). The second is a struggle, not a rejection of God.",
          "The Catechism quotes St. John Henry Newman: “Ten thousand difficulties do not make one doubt” (CCC 157). Bring your questions into the open with your OCIA team, read and pray about them, and remember that you do not have to resolve everything before God can work in you. If doubts mean you need more time before entering the Church, that is all right.",
        ],
        ccc: [ccc("156–160", "PX"), ccc("2088", "P7C")],
        links: [
          topic("what-is-faith", "What is faith?"),
          topic("does-god-exist", "Does God exist?"),
          {
            href: "/apologetics",
            label: "Defend the Faith: answers to objections",
          },
        ],
      },
      {
        id: "growth-dryness",
        question: "What if I feel spiritually dry?",
        answer: [
          "Dryness in prayer is a known part of the spiritual life, especially for those who sincerely want to pray. The Catechism calls it “the moment of sheer faith clinging faithfully to Jesus in his agony and in his tomb” (CCC 2731). Feelings come and go; God's presence does not depend on them. Keep praying simply and faithfully, even briefly.",
          "Spiritual dryness is not the same as depression. If low mood, loss of interest in everything, or changes in sleep or appetite last for weeks, talk to a doctor. The two can occur together, and each needs its own kind of help.",
        ],
        ccc: [ccc("2729–2731", "P9Q")],
        links: [
          topic("what-is-prayer", "What is prayer?"),
          topic("daily-spiritual-life", "Building a daily spiritual life"),
          { href: "/prayer/learning-to-pray", label: "Learning to pray" },
        ],
      },
      {
        id: "growth-distant",
        question: "Why do I sometimes feel distant from God?",
        answer: [
          "Everyone who prays goes through times when God seems far away, including the saints. Feeling far from God is not the same as being far from him. Paul wrote: “For I am sure that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor might, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God which is in Christ Jesus our Lord” (Romans 8:38–39, Douay-Rheims).",
          "Return simply: a short prayer, Sunday Mass, a Gospel passage, a conversation with your sponsor or a priest. Christ's promise stands: “behold I am with you all days, even to the consummation of the world” (Matthew 28:20, Douay-Rheims).",
        ],
        links: [
          topic("daily-spiritual-life", "Building a daily spiritual life"),
          topic("does-god-still-love-me", "Does God still love me?"),
        ],
      },
      {
        id: "growth-unworthy",
        question: "What if I feel discouraged or unworthy?",
        answer: [
          "No one becomes Catholic because they are worthy. At every Mass, before Communion, the whole Church confesses that it is not worthy to receive the Lord. Jesus invites precisely those who feel the weight of their lives: “Come to me all you that labor and are burdened, and I will refresh you” (Matthew 11:28, Douay-Rheims).",
          "The Catechism says that discouragement is “the reverse of presumption”, and that “the humble are not surprised by their distress; it leads them to trust more, to hold fast in constancy” (CCC 2733). God told Paul: “My grace is sufficient for thee: for power is made perfect in infirmity” (2 Corinthians 12:9, Douay-Rheims). If discouragement becomes hopelessness, please talk to someone you trust today.",
        ],
        ccc: [ccc("2732–2733", "P9Q")],
        links: [
          topic("does-god-still-love-me", "Does God still love me?"),
          topic(
            "mass-invitation-to-communion",
            "What does “Lord, I am not worthy” mean?",
          ),
        ],
      },
      {
        id: "growth-opposition",
        question: "How do I respond to opposition from family and friends?",
        answer: [
          "Many people entering the Church meet misunderstanding, from people they love. Respond with patience and charity rather than argument; explain what you can, listen, and keep loving them. Your example will usually speak more than your words. Jesus warned that following him could bring division even within families, and he asked his disciples to love and pray for everyone.",
          "Your OCIA director, sponsor or priest can help you think through a hard conversation. If opposition turns into threats or coercion, talk to someone you trust and seek help.",
        ],
        links: [
          topic(
            "telling-family",
            "What if my family opposes my becoming Catholic?",
          ),
        ],
      },
    ],
  },
  {
    id: "growing",
    title: "Growing in holiness",
    intro:
      "Spiritual growth is God's work in you and your free response, day by day.",
    questions: [
      {
        id: "growth-virtues",
        question: "How do I develop virtues?",
        answer: [
          "A virtue is “an habitual and firm disposition to do the good” (CCC 1803). The human virtues grow by practice: small, repeated choices to be patient, honest, generous or brave. Faith, hope and charity are gifts of God, received in Baptism, which grow as we pray and live them. Choose one virtue to work on, practice it in small ways, and ask God for help.",
        ],
        ccc: [ccc("1803", "P64"), ccc("1810", "P65")],
        links: [
          topic("virtues", "What are the virtues?"),
          topic("capital-sins", "The seven deadly sins"),
          {
            href: "/examination-of-conscience",
            label: "Examination of Conscience",
          },
        ],
      },
      {
        id: "growth-discernment",
        question: "What is spiritual discernment?",
        answer: [
          "Discernment is learning to recognize how God is leading you, and what leads away from him. The Holy Spirit helps us “discern between trials, which are necessary for the growth of the inner man, and temptation, which leads to sin and death” (CCC 2847). It is done in prayer, with Scripture and the teaching of the Church, and with the help of someone experienced, such as a priest or spiritual director. It is not about finding hidden signs.",
        ],
        ccc: [ccc("2846–2849", "PAC")],
        links: [
          topic("discernment", "What is spiritual discernment?"),
          topic(
            "discovering-your-vocation",
            "Discovering what God is calling you to do",
          ),
        ],
      },
      {
        id: "growth-warfare",
        question: "What is spiritual warfare?",
        answer: [
          "Spiritual warfare is the ordinary Christian struggle against sin and evil, fought with Christ, who has already won the victory. Its weapons are ordinary: prayer, the sacraments, Scripture, the virtues and the support of the Church. Most of the struggle happens in daily choices: to pray when you would rather not, to forgive, to resist a temptation.",
          "It is not about fear, and it does not mean that ordinary hardships come from demons. The Church teaches that the power of evil is real but limited, and that God's love is greater: nothing “shall be able to separate us from the love of God which is in Christ Jesus our Lord” (Romans 8:39, Douay-Rheims).",
        ],
        ccc: [ccc("2849–2854", "PAC")],
        links: [
          { href: "/category/spiritual-warfare", label: "Spiritual Warfare" },
          topic("spiritual-warfare", "What is spiritual warfare?"),
          {
            href: "/prayer/spiritual-protection",
            label: "Prayers for spiritual protection",
          },
        ],
      },
      {
        id: "growth-persevere",
        question: "How can I persevere in faith?",
        answer: [
          "Perseverance is not a matter of willpower alone. It is sustained by grace, prayer and the community of the Church. “Against our dullness and laziness, the battle of prayer is that of humble, trusting, and persevering love” (CCC 2742). Keep a simple daily rhythm, stay close to Sunday Mass, keep friends who share your faith, and begin again whenever you fall.",
        ],
        ccc: [ccc("2742–2745", "P9S")],
        links: [
          topic("daily-spiritual-life", "Building a daily spiritual life"),
          topic(
            "after-becoming-catholic",
            "What happens after I become Catholic?",
          ),
          { href: "#daily-life", label: "A simple daily rhythm" },
        ],
      },
    ],
  },
  {
    id: "rites",
    title: "The rites of the journey",
    intro:
      "Two rites of the catechumenate sound unfamiliar or frightening. They are neither.",
    questions: [
      {
        id: "growth-scrutinies",
        question: "What are the Scrutinies?",
        answer: [
          "The Scrutinies are three rites for the elect, celebrated at Mass on the Third, Fourth and Fifth Sundays of Lent. They use the Gospels of the Samaritan woman at the well, the man born blind and the raising of Lazarus: Christ as living water, light and life. The community prays over the elect, asking God to heal what is weak or sinful in them and to strengthen what is good. The prayers include a prayer of exorcism, asking God to free them from evil.",
          "A scrutiny is not an examination of your knowledge, not a public confession of sins and not a judgment that something is wrong with you. Every one of the elect receives them, as a gift of the whole Church on the way to Baptism.",
        ],
        status:
          "The Scrutinies are for the elect, who are preparing for Baptism. Baptized candidates do not celebrate them; some parishes celebrate a separate penitential rite for baptized candidates, and all baptized candidates prepare with the Sacrament of Penance.",
        links: [
          topic("stages-of-ocia", "What are the stages of OCIA?"),
          {
            href: "/bible-study#study-L28",
            label: "Bible Study: the woman at the well",
          },
        ],
      },
      {
        id: "growth-minor-exorcisms",
        question: "What are minor exorcisms in Christian initiation?",
        answer: [
          "The minor exorcisms are short prayers prayed over catechumens during their formation, asking God to free them from the power of evil and to strengthen them for the Christian life. They are addressed to God, not to any spirit. They come from the Church's oldest tradition of Baptism: “Since Baptism signifies liberation from sin and from its instigator the devil, one or more exorcisms are pronounced over the candidate” (CCC 1237).",
          "They are entirely different from a solemn or major exorcism, which is rare, concerns a person judged after careful evaluation to be possessed, and may be performed only by a priest with the bishop's express permission (CCC 1673). The minor exorcisms imply nothing of the kind. They are prayed over every catechumen, as part of the rite.",
        ],
        status:
          "For catechumens, who are not yet baptized. Baptized candidates do not receive the minor exorcisms, because the prayers of Baptism were prayed over them at their Baptism.",
        ccc: [ccc("1237", "P3J"), ccc("1673", "P58")],
        links: [
          topic("exorcism-and-deliverance", "What is exorcism?"),
          topic("baptism", "What is Baptism?"),
        ],
      },
      {
        id: "growth-prepare-sacraments",
        question: "How do I prepare spiritually for the sacraments?",
        answer: [
          "Pray each day, even briefly. Read the Sunday Gospels of Lent. Take part in your parish's Lenten practices of prayer, fasting and almsgiving, and make time for a retreat day if your parish offers one. Talk with your sponsor or godparent about what you are hoping for. Above all, remember that the sacraments are God's gifts: you are not earning them.",
          "If you are not yet baptized, you do not go to Confession before Baptism: Baptism forgives all sins (CCC 1263). You can still examine your life honestly and tell God you are sorry. If you are already baptized, your parish will help you prepare for the Sacrament of Penance before you are received or complete your initiation.",
        ],
        ccc: [ccc("1262–1274", "P3N")],
        links: [
          topic("how-to-go-to-confession", "How do I go to Confession?"),
          topic("easter-vigil", "What happens at the Easter Vigil?"),
          {
            href: "/examination-of-conscience",
            label: "Examination of Conscience",
          },
        ],
      },
    ],
  },
];

// When you are struggling spiritually: five steps, faith rather than fear (2026-12-15). Each links existing pages;
// Matthew 4:1–11 is referred to, not quoted, and linked to the NABRE for reading.
export const strugglingSteps: {
  title: string;
  text: string;
  links: CompanionLink[];
}[] = [
  {
    title: "Remember God's love",
    text: "Difficulty and temptation do not mean God has abandoned you. He loved you first, and nothing can separate you from his love in Christ.",
    links: [
      topic("does-god-still-love-me", "Does God still love me?"),
      { href: "#growth-distant", label: "When God feels distant" },
    ],
  },
  {
    title: "Turn to Scripture",
    text: "Begin with Christ's temptation in the wilderness (Matthew 4:1–11). Jesus answered each temptation with the word of God, and he faces every struggle with you.",
    links: [
      {
        href: "https://bible.usccb.org/bible/matthew/4",
        label: "Read Matthew 4:1–11 (NABRE)",
      },
      { href: "/prayer/scripture", label: "Praying with Scripture" },
    ],
  },
  {
    title: "Turn to prayer",
    text: "Ask Jesus for strength, wisdom and perseverance, in your own words or with the prayers of the Church. A short prayer is enough.",
    links: [
      {
        href: "/prayer/spiritual-protection",
        label: "Prayers for spiritual protection",
      },
      { href: "/prayer/learning-to-pray", label: "Learning to pray" },
    ],
  },
  {
    title: "Seek guidance",
    text: "Speak with your priest, sponsor or OCIA director. You do not have to work things out alone, and they have walked with many people before you.",
    links: [
      topic("sponsors-and-godparents", "What a sponsor does"),
      { href: "/find-a-parish", label: "Find a parish" },
    ],
  },
  {
    title: "Continue walking with Christ",
    text: "Persevere in prayer, charity, virtue and the sacramental life appropriate to your circumstances: Sunday Mass, and Confession for Catholics, or the preparation your parish gives you.",
    links: [
      topic("daily-spiritual-life", "Building a daily spiritual life"),
      { href: "#daily-life", label: "A simple daily rhythm" },
      { href: "/category/spiritual-warfare", label: "Spiritual Warfare" },
    ],
  },
];

// What the Church's teaching makes clear, so struggles are met with faith rather than fear.
export const struggleTruths: string[] = [
  "Temptation is not itself sin.",
  "Spiritual growth does not require constant positive feelings.",
  "Doubt is not automatically a rejection of God.",
  "Spiritual warfare is part of ordinary Christian life.",
  "Difficult experiences are not proof of extraordinary demonic activity.",
  "Psychological symptoms are not evidence of demonic activity, and they deserve proper professional assessment and care.",
  "Prayer, pastoral guidance and good healthcare work together.",
  "The minor exorcisms and the Scrutinies of initiation are not solemn exorcisms.",
];

// Telling ordinary struggles apart from what calls for other help (CCC 1673: "Illness, especially psychological
// illness, is a very different matter; treating this is the concern of medical science.").
export const struggleKinds: { title: string; text: string; help: string }[] = [
  {
    title: "Ordinary temptation",
    text: "Everyone is tempted, including Jesus. Temptation is not sin, and it is not evidence of anything unusual.",
    help: "Prayer, avoiding occasions of sin, good habits and, for Catholics, Confession.",
  },
  {
    title: "Spiritual struggles",
    text: "Dryness, doubt, discouragement and the pull of old habits are normal parts of the life of faith.",
    help: "Perseverance in prayer, the sacraments, and talking with your sponsor, OCIA director or a priest.",
  },
  {
    title: "Psychological distress",
    text: "Anxiety, depression, intrusive thoughts, trauma and addiction can be signs of health conditions. Symptoms like these are not evidence of demonic activity or of spiritual failure, and they deserve proper assessment and care.",
    help: "A doctor or licensed mental health professional, alongside prayer and pastoral care. Do not stop or change treatment because of a spiritual explanation; talk to your doctor first.",
  },
  {
    title: "Claims of extraordinary activity",
    text: "Genuine cases of demonic possession are rare, and nothing about OCIA makes them likely. Do not diagnose yourself or others, and do not seek out deliverance sessions.",
    help: "Talk to your parish priest. The bishop is responsible for such questions, and works with medical professionals (CCC 1673).",
  },
];

// Questions people actually encounter. Each links to the existing answer; a short answer is given here only where the
// app had none. Individual canonical, marital and pastoral situations are always sent to the parish.
export type PracticalQuestion = {
  id: string;
  question: string;
  answer: string;
  links: CompanionLink[];
};

export const practicalQuestions: PracticalQuestion[] = [
  {
    id: "q-attend-mass",
    question: "Can I attend Mass if I am not Catholic?",
    answer:
      "Yes. Everyone is welcome at Mass, whatever their faith or background. You can join in the prayers and songs as you feel comfortable, and simply watch and listen for the rest.",
    links: [
      topic("non-catholics-at-mass", "Can non-Catholics attend Mass?"),
      topic("first-time-at-mass", "Going to Mass for the first time"),
    ],
  },
  {
    id: "q-communion",
    question: "Can I receive Communion during OCIA?",
    answer:
      "Normally not until you are initiated or received into the Church. The Church allows limited exceptions, for example for Orthodox Christians in some circumstances; your parish will tell you what applies to you. Until then you can pray a spiritual communion, asking Christ to come into your heart. In many parishes you may also come forward with your arms crossed over your chest for a blessing; follow your parish's custom.",
    links: [
      topic("who-can-receive-communion", "Who can receive Communion?"),
      topic("non-catholics-at-mass", "Can non-Catholics attend Mass?"),
    ],
  },
  {
    id: "q-baptized",
    question: "What if I have already been baptized?",
    answer:
      "If you were baptized with water in the name of the Father, the Son and the Holy Spirit, your Baptism is recognized and will not be repeated. Bring a record of it if you can. If you belong to an Orthodox or other Eastern Church, tell your parish: your path is simpler, and you would normally belong to the corresponding Eastern Catholic Church.",
    links: [
      topic("already-baptized", "I'm already a baptized Christian"),
      topic("catechumen-or-candidate", "Catechumen or candidate?"),
    ],
  },
  {
    id: "q-married",
    question: "What if I was previously married?",
    answer:
      "Tell your parish early, whether the previous marriage was yours or your spouse's. Many people in this situation become Catholic; each case is looked at individually, and some take time.",
    links: [topic("married-before-ocia", "What if I've been married before?")],
  },
  {
    id: "q-living-together",
    question: "What if I am living with my partner?",
    answer:
      "You are welcome to inquire and to take part in OCIA. Talk openly with the priest or OCIA director early on: the Church teaches that sexual union belongs within marriage (CCC 2390), and the right next steps depend on your circumstances, for example whether either of you was married before. They will help you discern them, without judgment, before you receive the sacraments.",
    links: [
      topic("marriage-sacrament", "Marriage as a sacrament"),
      topic("married-before-ocia", "What if I've been married before?"),
    ],
  },
  {
    id: "q-family",
    question: "What if my family disagrees with my conversion?",
    answer:
      "You can love your family and still follow Christ. Be patient, listen, and let your life speak. Your OCIA team can help you through hard conversations.",
    links: [
      topic(
        "telling-family",
        "What if my family opposes my becoming Catholic?",
      ),
      { href: "#growth-opposition", label: "Responding to opposition" },
    ],
  },
  {
    id: "q-doubts",
    question: "What if I still have doubts?",
    answer:
      "Questions do not disqualify you. Bring them to your OCIA sessions. If you need more time, take it.",
    links: [
      { href: "#growth-doubts", label: "Why do I experience doubts?" },
      topic("what-is-faith", "What is faith?"),
    ],
  },
  {
    id: "q-disagree",
    question: "What if I disagree with a Catholic teaching?",
    answer:
      "Say so, honestly. Ask why the Church teaches it, read what the Catechism says, and talk it through with your priest or OCIA director. Not every teaching has the same weight: it helps to know what the Church holds as revealed by God and what is a matter of discipline or opinion. When you are received you will profess the Catholic faith, so it is better to work through a serious disagreement beforehand than to rush.",
    links: [
      topic("what-is-dogma", "What is dogma?"),
      topic(
        "how-catholics-decide-right-and-wrong",
        "How do Catholics decide right and wrong?",
      ),
      { href: "/apologetics", label: "Defend the Faith" },
    ],
  },
  {
    id: "q-missed",
    question: "What if I miss an OCIA meeting?",
    answer:
      "Life happens. Let your OCIA director know, and ask what was covered. You can review the subject here in Understanding the Faith. OCIA is formation for your whole life, not a course you pass or fail.",
    links: [{ href: "#understanding", label: "Understanding the Faith" }],
  },
  {
    id: "q-not-ready",
    question: "What if I am not ready to enter the Church?",
    answer:
      "There is no fixed timeline. Readiness is discerned together with your parish, and some people take more than a year. Waiting is not failing: keep praying, keep coming to Mass, and tell your OCIA director honestly where you are.",
    links: [topic("stages-of-ocia", "What are the stages of OCIA?")],
  },
  {
    id: "q-pray",
    question: "What if I do not know how to pray?",
    answer:
      "Prayer is simply talking with God, who already knows you. Start with a few honest words, the Our Father, or a few minutes with a Gospel passage.",
    links: [
      { href: "/prayer/learning-to-pray", label: "Learning to pray" },
      topic("what-is-prayer", "What is prayer?"),
      topic("basic-catholic-prayers", "Essential prayers"),
    ],
  },
  {
    id: "q-temptation",
    question: "What if I struggle with temptation?",
    answer:
      "You are in good company: every Christian does. Temptation is not sin, and God gives grace for the struggle.",
    links: [
      { href: "#growth-temptation-vs-sin", label: "Temptation and sin" },
      topic("temptation", "Is being tempted a sin?"),
    ],
  },
  {
    id: "q-unworthy",
    question: "What if I feel unworthy of becoming Catholic?",
    answer:
      "Nobody is worthy; that is why we need a Savior. The sacraments are gifts, not rewards.",
    links: [
      { href: "#growth-unworthy", label: "Feeling discouraged or unworthy" },
    ],
  },
  {
    id: "q-sponsor",
    question: "How do I choose a sponsor?",
    answer:
      "Look for a practicing Catholic who prays, goes to Mass and can walk with you. Church law asks that a sponsor be at least sixteen, confirmed, have received the Eucharist and lead a life of faith in keeping with the role (canon 874). Your parish can suggest someone if you do not know anyone.",
    links: [
      topic("sponsors-and-godparents", "What does a sponsor or godparent do?"),
    ],
  },
  {
    id: "q-after",
    question: "What happens after initiation?",
    answer:
      "Your life as a Catholic begins: Sunday Mass, the sacraments, prayer, your parish and a lifetime of growing closer to Christ.",
    links: [
      topic("after-becoming-catholic", "What happens after I become Catholic?"),
      { href: "#after-ocia", label: "Life after OCIA" },
    ],
  },
];

// Which sacraments, by path (the existing pages: catechumen-or-candidate, already-baptized, stages-of-ocia).
export const sacramentsByPath: Record<
  OciaPath,
  { receive: string; confession: string; note?: string }
> = {
  unbaptized: {
    receive:
      "Baptism, Confirmation and the Eucharist, together, normally at the Easter Vigil.",
    confession:
      "Not before Baptism: Baptism forgives all sins. You will learn about Confession for the time after your Baptism.",
  },
  "baptized-christian": {
    receive:
      "A profession of faith; Confirmation, unless you have already been validly confirmed, since it is never repeated (CCC 1304); and First Communion, unless you have already received the Eucharist. Your valid Baptism is not repeated; you are baptized conditionally only if there is real doubt that it took place or was valid.",
    confession:
      "Normally before you are received. Your parish will help you prepare.",
    note: "Orthodox and other Eastern Christians: your Chrismation (Confirmation) and Eucharist are recognized, so you are usually received by a profession of faith alone, and you would normally belong to the corresponding Eastern Catholic Church (Code of Canons of the Eastern Churches, canon 35).",
  },
  "baptized-catholic": {
    receive:
      "Confirmation if you have not yet been confirmed, and First Communion if you have not yet received the Eucharist, completing the initiation begun at your Baptism.",
    confession:
      "If you have not yet made your first Confession, your parish will help you prepare for it, normally before you complete your initiation. If you have, you can go to Confession at any time.",
  },
};

export const massGroups: { id: string; title: string; slugs: string[] }[] = [
  {
    id: "first-mass",
    title: "Your first Masses",
    slugs: [
      "first-time-at-mass",
      "non-catholics-at-mass",
      "mass-etiquette",
      "mass-postures",
      "mass-responses",
      "mass-gestures",
    ],
  },
  {
    id: "meaning",
    title: "What the Mass is",
    slugs: [
      "what-happens-at-mass",
      "why-go-to-mass-on-sunday",
      "mass-in-scripture",
      "mass-as-sacrifice",
      "how-the-mass-changes-through-the-year",
      "liturgical-year",
    ],
  },
  {
    id: "eucharist",
    title: "The Eucharist and Communion",
    slugs: [
      "what-is-the-eucharist",
      "real-presence",
      "who-can-receive-communion",
      "how-to-receive-communion",
      "mass-thanksgiving-after-communion",
    ],
  },
  {
    id: "initiation",
    title: "Baptism, Confirmation and the Easter Vigil",
    slugs: [
      "baptism",
      "confirmation",
      "easter-vigil",
      "sponsors-and-godparents",
      "catechumen-or-candidate",
    ],
  },
  {
    id: "confession",
    title: "Confession",
    slugs: [
      "confession",
      "how-to-go-to-confession",
      "why-confess-to-a-priest",
      "mortal-and-venial-sin",
    ],
  },
];

// A simple, optional rhythm. Suggestions, not obligations: nothing is counted or kept.
export const dailyRhythm: {
  id: string;
  when: string;
  title: string;
  text: string;
  links: CompanionLink[];
}[] = [
  {
    id: "rhythm-morning",
    when: "Morning",
    title: "Give the day to God",
    text: "A sign of the cross and a short prayer when you wake: offer God the day ahead.",
    links: [
      { href: "/prayer/morning", label: "Morning with God" },
      topic("sign-of-the-cross", "The Sign of the Cross"),
    ],
  },
  {
    id: "rhythm-scripture",
    when: "During the day",
    title: "A few minutes with Scripture",
    text: "Read the day's Gospel, or a short passage, and ask what God is saying to you.",
    links: [
      { href: "/today", label: "Today's readings" },
      topic(
        "where-to-start-reading-the-bible",
        "Where to start reading the Bible",
      ),
      { href: "/prayer/scripture", label: "Praying with Scripture" },
    ],
  },
  {
    id: "rhythm-evening",
    when: "Evening",
    title: "Look back with gratitude",
    text: "Thank God for the day, notice where you fell short, ask for his mercy, and rest in his care.",
    links: [
      { href: "/prayer/evening", label: "Evening with God" },
      {
        href: "/examination-of-conscience",
        label: "Examination of Conscience",
      },
      topic("thanking-god-for-blessings", "Thanking God for blessings"),
    ],
  },
  {
    id: "rhythm-sunday",
    when: "Sunday",
    title: "The Lord's Day",
    text: "Mass with your parish, and time for rest, family and friends.",
    links: [
      topic(
        "why-go-to-mass-on-sunday",
        "Why Catholics go to Mass every Sunday",
      ),
      { href: "/bible-study", label: "Prepare with this Sunday's readings" },
    ],
  },
  {
    id: "rhythm-week",
    when: "Through the week",
    title: "Prayer, reading and service",
    text: "When you can: the Rosary, a good spiritual book, a work of mercy, and time with your parish community.",
    links: [
      { href: "/prayer/rosary", label: "The Rosary" },
      topic(
        "what-is-catholic-social-teaching",
        "Serving others: Catholic social teaching",
      ),
      topic("serving-in-your-parish", "Serving in your parish"),
      { href: "/resources", label: "Trusted Catholic resources" },
    ],
  },
];

// The precepts of the Church (CCC 2041–2043): what binds Catholics, as distinct from the suggestions above.
export const precepts = {
  intro:
    "The suggestions above are devotions: helps, not requirements. The Church asks a few things of every Catholic, called the precepts of the Church (CCC 2041–2043). Catechumens are not yet bound by them, but are warmly encouraged to take part in the Sunday liturgy.",
  items: [
    "Attend Mass on Sundays and holy days of obligation, and rest from unnecessary work.",
    "Confess your sins at least once a year.",
    "Receive the Eucharist at least during the Easter season.",
    "Keep the days of fasting and abstinence.",
    "Help to provide for the needs of the Church.",
  ],
  ccc: ccc("2041–2043", "P75"),
};

export const afterLinks: {
  title: string;
  description: string;
  href: string;
}[] = [
  {
    title: "What happens after I become Catholic?",
    description: "The first weeks and months as a Catholic.",
    href: "/topic/after-becoming-catholic",
  },
  {
    title: "Live the Faith",
    description:
      "Every season of life, the moral life, your parish and service.",
    href: "/live",
  },
  {
    title: "Pray",
    description: "The Rosary, novenas, and prayers for every time of day.",
    href: "/prayer",
  },
  {
    title: "Liturgical Bible Study",
    description: "Prepare for each Sunday's readings during the week.",
    href: "/bible-study",
  },
  {
    title: "Spiritual Warfare",
    description: "Temptation, virtue and perseverance, with Christ.",
    href: "/category/spiritual-warfare",
  },
  {
    title: "Defend the Faith",
    description: "Answers to the questions people will ask you.",
    href: "/apologetics",
  },
  {
    title: "Bible Explorer",
    description: "The whole story of Scripture, era by era.",
    href: "/learn/bible",
  },
  {
    title: "Advanced Catholic Studies",
    description: "Catholic philosophy and theology, when you are ready.",
    href: "/learn/studies",
  },
];

export const companionSlugs = [
  ...ociaPeriods.flatMap((p) => p.questions),
  ...massGroups.flatMap((g) => g.slugs),
  ...[
    ...growthGroups.flatMap((g) => g.questions.flatMap((q) => q.links)),
    ...practicalQuestions.flatMap((q) => q.links),
    ...dailyRhythm.flatMap((r) => r.links),
  ]
    .filter((l) => l.href.startsWith("/topic/"))
    .map((l) => l.href.slice(7)),
];
