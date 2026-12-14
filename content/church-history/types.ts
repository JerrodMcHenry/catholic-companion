// NE4D–NE4E: the text of Church History periods and of Beliefs Through History pages.
// Paragraph strings may contain inline links in the form [visible text](/path), only to paths in the reference files.

/** How a section of a period page is presented: ordinary history, a difficult chapter told honestly, how other
 *  Christian traditions see or lived the period, or the evidence for apostolic continuity. */
export type SectionKind = "history" | "difficult" | "traditions" | "continuity";

export type PeriodText = {
  slug: string;
  short: string; // One sentence, at most 30 words, ending with a period.
  intro: string[]; // 1–2 paragraphs: what this period is and why it matters.
  sections: { id: string; title: string; kind: SectionKind; paragraphs: string[] }[]; // 6–9 sections, at least one "continuity"; "difficult" where the period has one.
  figures: { name: string; dates: string; why: string; topic?: string }[]; // 6–10 people; topic = an existing topic slug (saint profiles are topics).
  sources: { title: string; author: string; date: string; why: string; resource?: string; url?: string }[]; // 4–8 primary sources: a resource id if one exists, else a verified url.
  topics: string[]; // existing topic slugs
  studies: string[]; // existing Advanced Studies lesson paths (/learn/studies/...)
  resources: string[]; // existing resource ids (secondary reading, videos)
};

/** What kind of claim an entry makes. Readers see it as a label. */
export type ClaimKind =
  | "apostolic" // taught by the apostles: in Scripture or attested as apostolic Tradition
  | "evidence" // what a dated historical source shows
  | "development" // a doctrine's later, fuller understanding or definition
  | "discipline" // a Church law or practice that can change (fasting rules, celibacy for Latin priests, communion under one kind)
  | "devotion"; // a devotional tradition (the Rosary, novenas, adoration outside Mass), commended but not required

export type BeliefText = {
  slug: string;
  title: string;
  short: string; // One sentence, at most 30 words.
  question: string; // The question a reader brings: "Did the first Christians believe in the Real Presence?"
  intro: string[]; // 1–2 paragraphs.
  scripture: { paragraphs: string[]; passages: { ref: string; why: string }[] }; // biblical foundations
  earliest: { date: string; source: string; text: string; kind: ClaimKind; resource?: string; url?: string }[]; // 4–8 dated items, oldest first
  development: { date: string; title: string; text: string; kind: ClaimKind }[]; // 5–10 milestones, in order
  today: string[]; // 1–3 paragraphs: the Church's present teaching (CCC)
  notAtFirst: string[]; // 1–2 paragraphs: what did not exist in its current form in the earliest Church
  otherViews: string[]; // 1–2 paragraphs: Orthodox and Protestant views, fairly
  practices?: { name: string; kind: ClaimKind; paragraphs: string[] }[]; // the practices page, and sub-topics elsewhere where useful
  topics: string[];
  studies: string[];
  resources: string[];
};

/** A new resource proposed by a drafting agent: every field verified by fetching the url. */
export type NewResource = { id: string; type: "document" | "source" | "article" | "video" | "book" | "course"; title: string; source: string; presenter?: string; year?: number; url: string; note: string };
