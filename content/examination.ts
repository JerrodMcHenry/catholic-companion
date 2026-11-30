// Examination of Conscience (DL5): which existing content and which curated outside examinations the page offers.
// The examinations themselves stay with their publishers (USCCB, dioceses, the Jesuits): this site links to them and
// never copies or rehosts them. Sources and verification: docs/evidence/dl5-examination-sources.md. Nothing on the
// page records anything: no answer fields, checklists or storage (scripts/checks/examination.mjs).

export const EXAMINATION_HREF = "/examination-of-conscience";

/** A short daily Examen, in the tradition of St. Ignatius (original wording; shown on the page and on Today). */
export const dailyExamen = [
  { title: "Thank God", text: "Remember that God loves you, and thank him for one or two gifts of the day." },
  { title: "Ask for light", text: "Ask the Holy Spirit to help you see the day as God sees it, with honesty and mercy." },
  { title: "Look back", text: "Go gently through the day: where was God present? Where did you love well?" },
  { title: "Ask forgiveness", text: "Where you failed to love, tell God you are sorry, and trust his mercy." },
  { title: "Look to tomorrow", text: "Ask for the grace you need tomorrow, and end with the Our Father." },
];

export type ExamGroup = {
  id: string;
  title: string;
  audience: string; // Who it is for, in plain words.
  resources: string[]; // Registry ids (content/resources.ts), in order.
  note?: string;
};

/** Curated examinations, by audience. One verified resource is better than several unverified ones.
 *  Children's and teenagers' examinations are not offered until safeguarding and pastoral review is complete: they are
 *  kept only in the internal inventory docs/evidence/dl5-held-examinations.json, outside the registry, search and Saved. */
export const examGroups: ExamGroup[] = [
  {
    id: "everyone",
    title: "For everyone: the Ten Commandments",
    audience: "Adults, before any Confession",
    resources: ["usccb-examination-ten-commandments", "usccb-examinations-of-conscience"],
    note: "A short, printable page from the U.S. bishops, and their full list of examinations.",
  },
  {
    id: "married",
    title: "Married people and parents",
    audience: "Husbands, wives, mothers and fathers",
    resources: ["usccb-examination-married"],
    note: "Includes responsibilities to one's children.",
  },
  {
    id: "single",
    title: "Single adults",
    audience: "Single, separated, divorced or widowed adults",
    resources: ["usccb-examination-single"],
  },
  {
    id: "first-and-returning",
    title: "Guides for First Confession or returning",
    audience: "Adults confessing for the first time or for the first time in a long while",
    resources: ["light-is-on-reconciliation-guide", "catholic-review-returning-confession"],
  },
];

/** Existing topics this page builds on, and the topics that link back to it. */
export const examinationTopics = {
  confession: ["how-to-go-to-confession", "confession", "why-confess-to-a-priest", "mortal-and-venial-sin"],
  moral: ["ten-commandments", "what-is-sin", "conscience", "temptation"],
  returning: ["returning-to-the-church", "returning-after-mortal-sin", "how-to-become-catholic", "what-is-ocia"],
  peace: ["does-god-still-love-me", "trusting-god-when-anxious"],
  linkFrom: [
    "how-to-go-to-confession", "confession", "mortal-and-venial-sin", "what-is-sin", "ten-commandments", "conscience",
    "returning-to-the-church", "returning-after-mortal-sin", "how-to-become-catholic", "what-is-ocia", "daily-spiritual-life",
  ],
};
