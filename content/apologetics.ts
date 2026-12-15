// Defend the Faith (2026-12-14): the subjects, the preparation pathway and the apologetics resources, as data. Nothing
// here is new teaching: every entry points to an existing topic, belief, lesson, Foundations unit or registry resource,
// and the objections themselves stay in content/topics/index.ts (commonArguments). scripts/checks/apologetics.mjs checks
// that every link resolves, that every objection belongs to a subject, and that every resource is a registry entry.
// Data only, safe to import from pages; it never imports content/index.ts, so it adds no cycle.

import { lessonSequence } from "./studies";
import { foundationsUnits } from "./learning";
import { BELIEFS_HREF } from "./beliefs";
import { CHURCH_HISTORY_HREF } from "./church-history";

export const SUBJECTS_HREF = "/apologetics/subjects";
export const subjectHref = (s: { slug: string }) => `${SUBJECTS_HREF}/${s.slug}`;

export type ApologeticsSubject = {
  slug: string;
  title: string;
  short: string; // One line, under the title on the card.
  key: string[]; // Topics shown as quick-reference answers, the most-needed first.
  more: string[]; // Further topics on the subject, listed by name.
  beliefs: string[]; // Catholic Beliefs Through History, by slug.
  lessons: string[]; // Advanced Catholic Studies lessons: "subject/lesson".
  unit: number; // The Catholic Foundations unit that introduces the subject.
};

export const apologeticsSubjects: ApologeticsSubject[] = [
  {
    slug: "gods-existence",
    title: "God's Existence",
    short: "Arguments for God, truth, and the problem of evil.",
    key: ["does-god-exist", "problem-of-evil", "what-is-truth"],
    more: ["who-is-god", "do-all-religions-lead-to-god", "what-is-faith"],
    beliefs: [],
    lessons: ["being-nature-and-god/the-five-ways", "apologetics-evangelization/cumulative-case-for-god", "being-nature-and-god/the-problem-of-evil", "apologetics-evangelization/atheism-agnosticism-epistemology"],
    unit: 1,
  },
  {
    slug: "jesus-christ",
    title: "Jesus Christ",
    short: "His divinity, his Resurrection, and the reliability of the Gospels.",
    key: ["divinity-of-jesus", "resurrection", "did-jesus-exist", "understanding-the-four-gospels"],
    more: ["was-jesus-crucified", "why-did-jesus-die", "who-is-jesus", "incarnation", "council-of-nicaea"],
    beliefs: ["trinity-and-christ"],
    lessons: ["sacred-scripture/the-historical-jesus", "god-trinity-christ/the-resurrection-of-christ", "apologetics-evangelization/historical-case-and-its-limits", "god-trinity-christ/new-testament-christology"],
    unit: 2,
  },
  {
    slug: "trinity",
    title: "The Trinity",
    short: "One God in three Persons, in Scripture and the early Church.",
    key: ["trinity-in-scripture", "what-is-the-trinity", "who-is-the-holy-spirit"],
    more: ["divinity-of-jesus", "council-of-nicaea"],
    beliefs: ["trinity-and-christ"],
    lessons: ["god-trinity-christ/the-mystery-of-the-trinity", "god-trinity-christ/ousia-and-hypostasis", "god-trinity-christ/the-divinity-of-the-spirit"],
    unit: 5,
  },
  {
    slug: "scripture-and-tradition",
    title: "Scripture & Tradition",
    short: "Sola Scriptura, the canon, and the Bible's reliability.",
    key: ["sola-scriptura", "what-is-sacred-tradition", "catholic-bible-books", "inerrancy"],
    more: ["what-is-the-bible", "inspiration-of-scripture", "ten-commandments", "how-to-read-the-bible", "what-is-the-magisterium"],
    beliefs: ["scripture-and-tradition"],
    lessons: ["sacred-scripture/the-canon", "revelation-tradition-magisterium/scripture-and-tradition", "revelation-tradition-magisterium/development-of-doctrine"],
    unit: 3,
  },
  {
    slug: "church-and-papacy",
    title: "The Catholic Church & Papacy",
    short: "Peter, the popes, apostolic succession, and the Church's credibility.",
    key: ["peter-the-rock", "did-jesus-found-a-church", "apostolic-succession", "papal-infallibility", "early-church"],
    more: ["what-is-the-pope", "marks-of-the-church", "what-is-the-church", "what-is-dogma", "great-schism", "catholic-and-orthodox-differences", "abuse-crisis"],
    beliefs: ["papacy-and-succession"],
    lessons: ["church-mary-saints/peter-and-the-early-church", "revelation-tradition-magisterium/magisterium-and-infallibility", "apologetics-evangelization/the-case-for-the-church"],
    unit: 4,
  },
  {
    slug: "eucharist-and-mass",
    title: "The Eucharist & Mass",
    short: "The Real Presence, the sacrifice of the Mass, and the early witnesses.",
    key: ["real-presence", "fathers-on-the-eucharist", "mass-as-sacrifice", "mass-in-scripture"],
    more: ["eucharistic-adoration", "who-can-receive-communion", "what-is-the-eucharist"],
    beliefs: ["eucharist-and-mass"],
    lessons: ["sacraments-liturgy-spirituality/real-presence", "sacraments-liturgy-spirituality/eucharistic-sacrifice"],
    unit: 7,
  },
  {
    slug: "mary-and-the-saints",
    title: "Mary & the Saints",
    short: "Honoring Mary, praying to the saints, images, and the Marian dogmas.",
    key: ["why-honor-mary", "praying-to-saints", "praying-directly-to-god", "statues-and-images"],
    more: ["perpetual-virginity", "immaculate-conception", "assumption", "mother-of-god", "the-rosary"],
    beliefs: ["mary", "saints-and-purgatory"],
    lessons: ["church-mary-saints/mother-of-god-ever-virgin", "church-mary-saints/immaculate-conception-and-assumption", "church-mary-saints/the-communion-of-saints", "church-mary-saints/veneration-and-images"],
    unit: 6,
  },
  {
    slug: "salvation-and-grace",
    title: "Salvation & Grace",
    short: "Faith and works, grace, assurance, and who can be saved.",
    key: ["faith-and-works", "how-are-we-saved", "what-is-grace", "are-catholics-christians"],
    more: ["salvation-of-non-christians", "why-did-jesus-die"],
    beliefs: ["salvation-and-grace"],
    lessons: ["creation-grace-salvation/justification-doctrine", "sacred-scripture/paul-and-justification", "creation-grace-salvation/god-wills-all-to-be-saved"],
    unit: 5,
  },
  {
    slug: "sacraments",
    title: "Baptism, Confession & the Sacraments",
    short: "Infant Baptism, confessing to a priest, and the priesthood.",
    key: ["why-confess-to-a-priest", "infant-baptism", "baptism"],
    more: ["what-is-a-sacrament", "seven-sacraments", "bishops-priests-deacons", "confession"],
    beliefs: ["sacraments"],
    lessons: ["sacraments-liturgy-spirituality/signs-of-grace", "sacraments-liturgy-spirituality/christian-initiation", "sacraments-liturgy-spirituality/penance-and-anointing"],
    unit: 7,
  },
  {
    slug: "last-things",
    title: "Heaven, Hell & Purgatory",
    short: "Purgatory, indulgences, hell, and judgment.",
    key: ["purgatory", "hell", "heaven"],
    more: ["what-happens-when-we-die", "salvation-of-non-christians"],
    beliefs: ["saints-and-purgatory"],
    lessons: ["creation-grace-salvation/purgatory-hell-and-hope", "creation-grace-salvation/death-judgment-and-heaven"],
    unit: 5,
  },
  {
    slug: "moral-teaching",
    title: "Catholic Moral Teaching",
    short: "How the Church judges right and wrong, conscience, and human life.",
    key: ["how-catholics-decide-right-and-wrong", "conscience", "human-life-dignity"],
    more: ["abortion", "sexuality", "what-is-catholic-social-teaching", "after-becoming-catholic"],
    beliefs: [],
    lessons: ["human-person-ethics-natural-law/what-is-natural-law", "moral-theology-social-teaching/conscience-and-its-formation", "apologetics-evangelization/secularism-relativism-freedom"],
    unit: 9,
  },
  {
    slug: "faith-and-reason",
    title: "Faith, Science & Reason",
    short: "Science, evolution, and why faith is reasonable.",
    key: ["faith-and-science", "creation-and-evolution", "what-is-faith"],
    more: ["what-is-truth", "does-god-exist"],
    beliefs: [],
    lessons: ["introduction/faith-and-reason", "faith-science-technology/christianity-and-science-history", "faith-science-technology/the-galileo-case", "faith-science-technology/evolution-and-human-origins"],
    unit: 1,
  },
];

export const findSubject = (slug: string) => apologeticsSubjects.find((s) => s.slug === slug);

/** A Studies lesson, from "subject/lesson". Throws on a lesson that does not exist (caught at build). */
export function studiesLesson(path: string) {
  const [subject, lesson] = path.split("/");
  const l = lessonSequence.find((x) => x.subject.slug === subject && x.lesson.slug === lesson);
  if (!l) throw new Error(`Content error: content/apologetics.ts names the Studies lesson "${path}", which does not exist`);
  return { href: `/learn/studies/${subject}/${lesson}`, label: l.lesson.title, subject: l.subject.title };
}

/** A Catholic Foundations unit, by number. */
export function foundationsUnit(n: number) {
  const u = foundationsUnits.find((x) => x.id === `unit-${n}`);
  if (!u) throw new Error(`Content error: content/apologetics.ts names Foundations unit ${n}, which does not exist`);
  return { href: `/learn/foundations#unit-${n}`, label: `Foundations ${n}: ${u.title}` };
}

// Become a Better Catholic Apologist: a suggested order through what already exists. No tests, no assignments.
// Links are "topic:slug", "lesson:subject/lesson", "unit:n", or a plain path with its label.
export type PathwayLink = string | { href: string; label: string };
export const pathway: { title: string; description: string; links: PathwayLink[] }[] = [
  {
    title: "Foundations of Christian apologetics",
    description: "What apologetics is, how to weigh Church teaching, and how to answer with gentleness and respect.",
    links: ["lesson:apologetics-evangelization/what-is-apologetics", "lesson:introduction/levels-of-church-teaching", "lesson:apologetics-evangelization/modern-apologetics"],
  },
  {
    title: "God's existence, truth, faith and reason",
    description: "The reasons for believing in God, and why faith and reason do not compete.",
    links: ["unit:1", "topic:does-god-exist", "topic:what-is-truth", "lesson:being-nature-and-god/the-five-ways"],
  },
  {
    title: "Jesus Christ and the Resurrection",
    description: "Who Jesus claimed to be, and the historical case for the Resurrection, with its limits.",
    links: ["unit:2", "topic:divinity-of-jesus", "topic:resurrection", "lesson:apologetics-evangelization/historical-case-and-its-limits"],
  },
  {
    title: "Scripture, revelation and interpretation",
    description: "How God reveals himself, how the Bible came to us, and how to read it in context.",
    links: ["unit:3", { href: "/learn/scripture/how-we-got-the-bible", label: "How We Got the Bible" }, "topic:sola-scriptura", "lesson:sacred-scripture/senses-of-scripture"],
  },
  {
    title: "The Church, authority and apostolic succession",
    description: "Why Catholics believe Christ founded one Church, built on Peter and the apostles.",
    links: ["unit:4", "topic:peter-the-rock", "topic:apostolic-succession", "lesson:apologetics-evangelization/the-case-for-the-church"],
  },
  {
    title: "Essential Catholic doctrines and sacraments",
    description: "The Creed, salvation, the Eucharist, Mary and the sacraments, with the objections to each.",
    links: ["unit:5", "unit:7", "topic:real-presence", "topic:faith-and-works"],
  },
  {
    title: "Church history and the Church Fathers",
    description: "What the first Christians believed and how the Church has handed on the faith.",
    links: [{ href: CHURCH_HISTORY_HREF, label: "The History of Christ's Church" }, { href: BELIEFS_HREF, label: "Catholic Beliefs Through History" }, "topic:who-are-the-church-fathers", "lesson:early-christianity-church-fathers/apostolic-fathers"],
  },
  {
    title: "Comparative apologetics",
    description: "Other Christians, other religions and worldviews, described fairly in their own words.",
    links: [{ href: "/apologetics#traditions", label: "Other traditions and religions" }, "lesson:ecumenism-orthodoxy-religions/catholic-principles-of-ecumenism", "lesson:apologetics-evangelization/religious-pluralism"],
  },
  {
    title: "Advanced philosophy and theology",
    description: "Logic, metaphysics and systematic theology, in Advanced Catholic Studies.",
    links: [{ href: "/learn/studies", label: "Advanced Catholic Studies" }, "lesson:logic-knowledge-history-of-philosophy/fallacies", "lesson:being-nature-and-god/being-and-metaphysics", "lesson:god-trinity-christ/the-hypostatic-union"],
  },
];

// Trusted Apologetics Resources, by what each does best. Registry ids only (content/resources*.ts), so every entry has
// passed the registry's checks and carries its review label; recordings held for review are never in the registry.
export const apologeticsResources: { title: string; description: string; ids: string[] }[] = [
  {
    title: "The biblical case",
    description: "Scripture read in its Jewish and early Christian context.",
    ids: ["video-pitre-john-6", "video-pitre-papacy-keys", "video-hahn-mass-in-scripture", "video-hahn-pope-in-bible"],
  },
  {
    title: "Answering Protestant objections",
    description: "Careful, charitable answers on Scripture, salvation and Mary.",
    ids: ["ca-horn-four-things-protestants", "heschmeyer-seven-verses-sola-scriptura", "video-akin-one-mediator", "video-akin-have-you-been-saved"],
  },
  {
    title: "Jesus and the Gospels",
    description: "Who Jesus claimed to be, and how reliable the Gospels are.",
    ids: ["video-pitre-did-jesus-claim-god", "video-pitre-gospels-reliable", "video-barron-resurrection"],
  },
  {
    title: "God, philosophy and reason",
    description: "The classical arguments for God, explained from Aquinas.",
    ids: ["video-ti-five-ways", "video-aquinas101-faith-reason", "video-barron-why-believe-in-god"],
  },
  {
    title: "Explaining the faith simply",
    description: "Clear introductions to share with a friend.",
    ids: ["video-schmitz-why-be-catholic", "video-schmitz-worship-saints"],
  },
];

// Find an Answer (2026-12-15): the objections shown first on Defend, as [topic, objection id]. Each is answered on its
// topic page; scripts/checks/defend.mjs checks that every one exists.
export const featuredObjections: [string, string][] = [
  ["why-honor-mary", "worship-mary"],
  ["sola-scriptura", "scripture-equips"],
  ["real-presence", "figurative-speech"],
  ["faith-and-works", "faith-alone"],
  ["purgatory", "not-in-scripture"],
  ["why-confess-to-a-priest", "only-god-forgives"],
  ["divinity-of-jesus", "never-said-i-am-god"],
  ["perpetual-virginity", "brothers-of-jesus"],
];

// Explore the Evidence (2026-12-15): the kinds of evidence behind Catholic answers, what each can show and what it
// cannot show on its own, so that no single strand is presented as proving every conclusion.
export const evidenceStrands = [
  {
    id: "scripture",
    title: "Scripture",
    glyph: "scroll",
    asks: "What did God reveal, and what did the biblical authors mean?",
    limit: "A verse needs reading in context; Christians who share the Bible still disagree about what some passages teach.",
  },
  {
    id: "early-church",
    title: "The early Church",
    glyph: "quill",
    asks: "How did the first Christians, taught by the apostles and their successors, understand the faith?",
    limit: "One early writer shows what some Christians believed at a time and place, not always what all believed.",
  },
  {
    id: "history",
    title: "History",
    glyph: "church",
    asks: "What happened, and how did beliefs and practices develop over the centuries?",
    limit: "Historical study weighs probabilities. It can show that a belief is early or well attested, not that it is revealed by God.",
  },
  {
    id: "reason",
    title: "Philosophy and reason",
    glyph: "creation",
    asks: "What can careful thinking show about God, the human person and the reasonableness of faith?",
    limit: "Reason can show that faith is reasonable and answer objections; it does not reach what God alone reveals.",
  },
] as const;
