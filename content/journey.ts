// Journey to Catholicism (/start): the practical path of becoming Catholic, OCIA and life after reception, for people
// who are considering it or already in OCIA. The learning sequence that used to be here is now Foundations of the
// Catholic Faith (content/learning.ts), its one shared source. Data only; every slug is checked at build time
// (content/index.ts). Nothing here tracks progress or decides readiness: the page supplements parish formation.

// Practical help someone may need before reading anything else.
export const needToday: { href: string; label: string }[] = [
  { href: "/topic/first-time-at-mass", label: "Going to Mass for the first time" },
  { href: "/topic/non-catholics-at-mass", label: "Can I receive Communion?" },
  { href: "/topic/how-to-go-to-confession", label: "How to go to Confession" },
  { href: "/topic/basic-catholic-prayers", label: "Essential prayers" },
  { href: "/find-a-parish", label: "Find a parish near you" },
];

// For people considering becoming Catholic: the questions that usually come first, then the practical steps.
export const consideringPath = {
  questions: ["did-jesus-found-a-church", "catholic-and-protestant-differences", "sola-scriptura", "why-honor-mary", "real-presence"],
  steps: ["how-to-become-catholic", "already-baptized", "married-before-ocia", "telling-family", "finding-a-parish"],
};

// OCIA companion: what people in weekly sessions most often want to review between meetings.
export type OciaGroup = { title: string; slugs: string[]; labels?: Record<string, string>; more?: { href: string; label: string }[]; also?: boolean }; // also: repeats a stage, so shown under "More for OCIA".

export const ociaGroups: OciaGroup[] = [
  { title: "OCIA stages and terms", labels: { "what-is-ocia": "What is OCIA?" }, slugs: ["what-is-ocia", "stages-of-ocia", "catechumen-or-candidate", "already-baptized", "married-before-ocia", "easter-vigil"], more: [{ href: "/find-a-parish", label: "Find a parish near you" }] },
  { title: "Sponsors and godparents", labels: { "how-to-become-catholic": "What sponsors and godparents do" }, slugs: ["how-to-become-catholic"] },
  { title: "Essential teachings", slugs: ["what-do-catholics-believe", "what-is-the-creed", "what-did-jesus-teach", "what-is-the-trinity", "how-are-we-saved", "what-is-the-church"], also: true },
  { title: "Common questions", slugs: ["sola-scriptura", "faith-and-works", "why-honor-mary", "praying-to-saints", "purgatory"], more: [{ href: "/apologetics", label: "All common questions" }], also: true },
  { title: "Scripture and Church history", slugs: ["where-to-start-reading-the-bible", "catholic-bible-books", "salvation-history", "early-church", "church-history-overview"], also: true },
  { title: "Understanding the Mass", slugs: ["what-happens-at-mass", "first-time-at-mass", "mass-responses", "mass-postures"], also: true },
  { title: "The seven sacraments", slugs: ["seven-sacraments", "baptism", "confirmation", "what-is-the-eucharist", "confession", "marriage-sacrament"], also: true },
  { title: "Preparing for Confession", slugs: ["how-to-go-to-confession", "confession", "why-confess-to-a-priest"] },
  { title: "Preparing for Holy Communion", slugs: ["who-can-receive-communion", "how-to-receive-communion", "non-catholics-at-mass", "mass-thanksgiving-after-communion"] },
  { title: "Essential prayers", labels: { "basic-catholic-prayers": "Glory Be, Act of Contrition, and more" }, slugs: ["sign-of-the-cross", "our-father", "hail-mary", "basic-catholic-prayers", "what-is-the-creed", "mass-creed", "the-rosary", "how-to-pray"] },
  { title: "Practical Catholic life", slugs: ["after-becoming-catholic", "why-go-to-mass-on-sunday", "fasting-and-abstinence", "holy-days-of-obligation", "liturgical-year"], also: true },
];

// Conversation starters, not assignments (wording approved by the owner, 2026-11-26).
export const ociaQuestions = [
  "Which parts of the Catholic faith should I focus on understanding right now?",
  "How does my baptismal background affect my preparation?",
  "What should I know before receiving the sacraments?",
  "How can I prepare for my first Confession, if applicable?",
  "How should I participate in Mass before receiving Communion?",
  "What is the role of my sponsor or godparent?",
  "What questions about my circumstances should I discuss with the priest?",
  "How can I continue growing in faith after entering the Church?",
];

// After you're received (#new-catholic): the first habits of Catholic life.
export const afterReceived = ["after-becoming-catholic", "why-go-to-mass-on-sunday", "how-to-go-to-confession", "daily-spiritual-life", "liturgical-year"];

export const journeySlugs = [
  ...needToday.flatMap((n) => (n.href.startsWith("/topic/") ? [n.href.slice(7)] : [])),
  ...consideringPath.questions,
  ...consideringPath.steps,
  ...ociaGroups.flatMap((g) => g.slugs),
  ...afterReceived,
];
