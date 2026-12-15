// Connected Faith Journeys (2026-12-16): one belief followed from its biblical foundations to Catholic life, built
// only from what the app already holds. The Bible stops come from Biblical Connections (content/bible-explorer.ts),
// the history from Beliefs Through History as the Church History Explorer lays it out (content/church-explorer.ts),
// the teaching and the questions from the topic pages, and the ways to live it from the existing prayer, Mass,
// Confession, OCIA and parish pages. This file is only the mapping: which of those belong to which journey. Nothing
// here is inferred from shared words; every milestone, topic and page is chosen by name and checked by
// scripts/checks/faith-journeys.mjs.

export const JOURNEYS_HREF = "/learn/faith-journeys";

export type JourneyStageId = "foundations" | "christ" | "early" | "development" | "teaching" | "questions" | "living";

/** The seven stages, each with the question it answers and why it matters. A journey shows only the stages it has. */
export const journeyStages: { id: JourneyStageId; label: string; group: "Scripture" | "History" | "Teaching" | "Life"; question: string; matters: string; glyph: string }[] = [
  {
    id: "foundations",
    label: "Biblical foundations",
    group: "Scripture",
    question: "Where does this belief come from?",
    matters: "Jesus and the apostles read the Scriptures of Israel as preparing for him. Seeing what came before shows what the New Testament says was fulfilled.",
    glyph: "scroll",
  },
  {
    id: "christ",
    label: "Jesus and the New Testament",
    group: "Scripture",
    question: "What did Jesus and the apostles teach?",
    matters: "Catholic belief rests first on what Christ said and did, as the apostles handed it on in the New Testament.",
    glyph: "cross",
  },
  {
    id: "early",
    label: "The first Christians",
    group: "History",
    question: "How did early Christians understand it?",
    matters: "The writers closest to the apostles show how their teaching was first received and lived, before later disputes.",
    glyph: "quill",
  },
  {
    id: "development",
    label: "Through the centuries",
    group: "History",
    question: "How has the Church articulated this teaching throughout history?",
    matters: "Questions and controversies led the Church to state what it believed more precisely. A later definition does not mean the belief began then.",
    glyph: "church",
  },
  {
    id: "teaching",
    label: "Catholic teaching today",
    group: "Teaching",
    question: "What do Catholics believe today, and why?",
    matters: "This is what the Church teaches now, in plain words, with the Catechism behind it.",
    glyph: "book",
  },
  {
    id: "questions",
    label: "Questions and objections",
    group: "Teaching",
    question: "What questions or objections do people have?",
    matters: "Sincere Christians and others see it differently. Each answer sets out their view fairly before the Catholic response.",
    glyph: "people",
  },
  {
    id: "living",
    label: "Living it",
    group: "Life",
    question: "How can I live this in my own life?",
    matters: "The faith is meant to be lived, in prayer, the sacraments and a parish, not only learned. These pages help you take a first step.",
    glyph: "heart",
  },
];

/** A page for living the faith that is not a topic page (topics are named by their own question). */
export type LivingLink = string | { href: string; label: string; note: string };

export type Journey = {
  id: string; // The Biblical Connections theme id where there is one, so the two link to each other.
  title: string;
  theme?: string; // Biblical Connections theme: its Old Testament stops are the foundations, its New Testament stops Jesus and the New Testament.
  belief: string; // Beliefs Through History.
  milestones?: number[]; // Which of the belief's milestones belong to this journey (by number); all of them where omitted.
  teaching: string[]; // Topic slugs: what the Church teaches.
  questions: string[]; // Topic slugs with objections and responses.
  subject: string; // Defend the Faith subject.
  living: LivingLink[]; // Topic slugs, or other pages with their own label.
  newcomer?: string; // Topic slug answering what a newcomer may and may not do, shown first in "Living it".
};

const parish = { href: "/find-a-parish", label: "Find a Catholic parish", note: "Mass times and parishes near you, and what to know before you go." };
const adoration = { href: "/novenas-and-devotions#devotion-adoration", label: "Eucharistic Adoration as a devotion", note: "How Catholics keep company with Christ in the Blessed Sacrament." };
const ocia = { href: "/start#ocia", label: "Becoming Catholic (OCIA)", note: "How adults are prepared for Baptism, Confirmation and the Eucharist." };

export const journeys: Journey[] = [
  {
    id: "eucharist",
    title: "The Eucharist",
    theme: "eucharist",
    belief: "eucharist-and-mass",
    teaching: ["what-is-the-eucharist", "real-presence", "mass-as-sacrifice"],
    questions: ["real-presence", "mass-as-sacrifice", "mass-in-scripture", "eucharistic-adoration", "who-can-receive-communion"],
    subject: "eucharist-and-mass",
    newcomer: "non-catholics-at-mass",
    living: [
      "what-happens-at-mass",
      "first-time-at-mass",
      "why-go-to-mass-on-sunday",
      "who-can-receive-communion",
      "how-to-receive-communion",
      "eucharistic-adoration",
      adoration,
      { href: "/prayer/eucharist", label: "Prayers before and after Communion", note: "The Church's prayers for the Eucharist." },
      parish,
    ],
  },
  {
    id: "mary",
    title: "Mary",
    theme: "mary",
    belief: "mary",
    teaching: ["who-is-mary", "mother-of-god", "immaculate-conception", "assumption", "perpetual-virginity"],
    questions: ["why-honor-mary", "mother-of-god", "immaculate-conception", "perpetual-virginity", "assumption"],
    subject: "mary-and-the-saints",
    living: [
      "hail-mary",
      "the-rosary",
      { href: "/prayer/rosary", label: "Pray the Rosary", note: "Every prayer and mystery, with a guide to praying along." },
      { href: "/prayer/marian", label: "Marian prayers", note: "The Church's prayers to and with Mary." },
      { href: "/novenas-and-devotions#devotion-immaculate-heart", label: "Devotion to the Immaculate Heart", note: "A devotion to Mary's love for God and for us." },
    ],
  },
  {
    id: "papacy",
    title: "The Papacy",
    theme: "papacy",
    belief: "papacy-and-succession",
    teaching: ["what-is-the-pope", "apostolic-succession", "papal-infallibility", "what-is-the-magisterium"],
    questions: ["peter-the-rock", "apostolic-succession", "papal-infallibility", "did-jesus-found-a-church"],
    subject: "church-and-papacy",
    living: [],
  },
  {
    id: "baptism",
    title: "Baptism",
    theme: "baptism",
    belief: "sacraments",
    milestones: [7, 11, 12, 14, 15, 20, 21],
    teaching: ["baptism", "what-is-a-sacrament", "seven-sacraments"],
    questions: ["infant-baptism"],
    subject: "sacraments",
    newcomer: "how-to-become-catholic",
    living: [ocia, "catechumen-or-candidate", "already-baptized", "sponsors-and-godparents", "raising-children-in-faith"],
  },
  {
    id: "confession",
    title: "Confession",
    theme: "confession",
    belief: "sacraments",
    milestones: [10, 13, 17, 19, 21, 22],
    teaching: ["confession", "mortal-and-venial-sin", "what-is-sin"],
    questions: ["why-confess-to-a-priest"],
    subject: "sacraments",
    newcomer: "how-to-become-catholic",
    living: [
      "how-to-go-to-confession",
      { href: "/examination-of-conscience", label: "Examination of Conscience", note: "Prepare for Confession, step by step, with the Act of Contrition." },
      { href: "/examination-of-conscience#exam-first-and-returning", label: "Your first Confession, or your first in years", note: "An examination for those coming for the first time or returning." },
      "returning-after-mortal-sin",
      "returning-to-the-church",
      "does-god-still-love-me",
    ],
  },
  {
    id: "salvation",
    title: "Salvation and Grace",
    theme: "salvation",
    belief: "salvation-and-grace",
    teaching: ["how-are-we-saved", "what-is-grace", "faith-and-works"],
    questions: ["faith-and-works", "what-is-grace", "salvation-of-non-christians"],
    subject: "salvation-and-grace",
    living: [
      "daily-spiritual-life",
      "how-to-pray",
      "virtues",
      { href: "/spiritual-journeys", label: "Spiritual journeys through the year", note: "Prayer and Scripture through the Church's seasons." },
    ],
  },
  {
    id: "church",
    title: "The Church",
    theme: "church",
    belief: "papacy-and-succession",
    milestones: [7, 10, 11, 17],
    teaching: ["what-is-the-church", "marks-of-the-church", "bishops-priests-deacons"],
    questions: ["did-jesus-found-a-church", "marks-of-the-church", "peter-the-rock"],
    subject: "church-and-papacy",
    living: ["finding-a-parish", parish, "why-go-to-mass-on-sunday", "serving-in-your-parish", "returning-to-the-church", ocia],
  },
  {
    id: "scripture-and-tradition",
    title: "Scripture and Tradition",
    belief: "scripture-and-tradition",
    teaching: ["divine-revelation", "what-is-sacred-tradition", "inspiration-of-scripture", "what-is-the-magisterium"],
    questions: ["sola-scriptura", "catholic-bible-books"],
    subject: "scripture-and-tradition",
    living: [
      "how-to-read-the-bible",
      "where-to-start-reading-the-bible",
      "which-bible-translation",
      { href: "/bible-study", label: "Bible Study", note: "Sunday's readings, studied week by week." },
      { href: "/prayer/scripture", label: "Praying with Scripture", note: "Lectio divina and other ways to pray with the Bible." },
    ],
  },
  {
    id: "trinity",
    title: "The Trinity",
    theme: "trinity",
    belief: "trinity-and-christ",
    milestones: [8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
    teaching: ["what-is-the-trinity", "who-is-god", "who-is-the-holy-spirit"],
    questions: ["trinity-in-scripture", "who-is-the-holy-spirit"],
    subject: "trinity",
    living: ["sign-of-the-cross", "gifts-of-the-holy-spirit", { href: "/novenas-and-devotions#novena-holy-spirit", label: "Novena to the Holy Spirit", note: "Nine days of prayer before Pentecost." }],
  },
  {
    id: "jesus",
    title: "Jesus Christ",
    theme: "jesus",
    belief: "trinity-and-christ",
    milestones: [8, 10, 11, 12, 13, 14, 19, 20, 22],
    teaching: ["who-is-jesus", "incarnation", "divinity-of-jesus", "why-did-jesus-die", "resurrection"],
    questions: ["divinity-of-jesus", "resurrection", "did-jesus-exist", "was-jesus-crucified", "why-did-jesus-die"],
    subject: "jesus-christ",
    living: [
      "what-did-jesus-teach",
      "how-to-pray",
      "understanding-the-four-gospels",
      { href: "/prayer/stations-of-the-cross", label: "The Stations of the Cross", note: "Walking with Christ to Calvary in prayer." },
      "holy-week",
      "how-to-become-catholic",
    ],
  },
];

export const findJourney = (id: string) => journeys.find((j) => j.id === id);
export const journeyHref = (id: string, stage?: JourneyStageId) => `${JOURNEYS_HREF}#${id}${stage ? `-${stage}` : ""}`;
/** The journeys a belief, a Bible theme, a Defend subject or a topic page belongs to. */
export const journeysOfBelief = (slug: string) => journeys.filter((j) => j.belief === slug);
export const journeyOfTheme = (theme: string) => journeys.find((j) => j.theme === theme);
export const journeysOfSubject = (slug: string) => journeys.filter((j) => j.subject === slug);
const livingHref = (l: LivingLink) => (typeof l === "string" ? `/topic/${l}` : l.href);
/** Where a topic or page appears in a journey: the first journey and stage that names it. */
export function journeyStageOf(href: string): { journey: Journey; stage: JourneyStageId } | undefined {
  const topic = href.startsWith("/topic/") ? href.slice(7) : undefined;
  for (const stage of ["teaching", "questions", "living"] as const)
    for (const j of journeys) {
      if (stage === "living" ? j.living.some((l) => livingHref(l) === href) || (topic && j.newcomer === topic) : topic && j[stage].includes(topic)) return { journey: j, stage };
    }
  return undefined;
}
export { livingHref };
