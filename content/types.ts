// The shape of all app content. Data lives in the other files in this folder.

// The sections of Learn the Faith (route /explore). "apologetics" is the internal id of Common Questions
// & Objections (its route is /apologetics); "resources" is linked from the page rather than shown as a section.
export type PillarId = "discover" | "scripture" | "apologetics" | "becoming" | "mass" | "sacraments" | "live" | "life" | "spiritual-warfare" | "deeper" | "resources";

export type Pillar = {
  id: PillarId;
  title: string;
  subtitle?: string;
  description: string;
};

export type Category = {
  slug: string;
  pillar: Exclude<PillarId, "resources">; // The Resources pillar lists resources, not categories.
  title: string;
  description: string;
};

// "document" is an official Catholic Church document; "source" is a primary source
// from another tradition, used to state that tradition's views in its own words;
// "directory" is a searchable listing, such as parish and Mass times.
export type ResourceType = "document" | "source" | "article" | "video" | "podcast" | "book" | "course" | "directory" | "guide";

// Kept here, beside the type and away from the content data, so browser code can use
// it without pulling the whole content registry into the JavaScript bundle.
export const resourceTypeLabel: Record<ResourceType, string> = {
  document: "Church document",
  source: "Primary source",
  article: "Article",
  video: "Video",
  podcast: "Podcast",
  book: "Book",
  course: "Course",
  directory: "Directory",
  guide: "Printable guide",
};

// How a resource can be reached. Omitted on a resource means free to read, watch or listen to, with no sign-up.
export type Access = "registration" | "audit" | "partial" | "paid" | "subscription" | "purchase";
export const accessLabel: Record<Access | "free", string> = {
  free: "Free",
  registration: "Free with sign-up",
  audit: "Free to audit",
  partial: "Partly free",
  paid: "Paid",
  subscription: "Subscription",
  purchase: "Buy or borrow from a library", // Commercially published books. Library holdings vary; this is not a free resource.
};

// The basis on which a free resource is free (Advanced Catholic Studies). "free-to-read": copyrighted but offered free
// by its publisher or author; "open-license": an open licence such as Creative Commons; "commercial": sold.
export type Rights = "public-domain" | "open-license" | "free-to-read" | "commercial";
export const rightsLabel: Record<Rights, string> = {
  "public-domain": "Public domain",
  "open-license": "Openly licensed",
  "free-to-read": "Free to read from the publisher",
  commercial: "Commercially published",
};

// Advanced Catholic Studies: how demanding a resource or lesson is, and whose perspective a resource represents.
export type Level = "foundational" | "intermediate" | "advanced" | "scholarly";
export const levelLabel: Record<Level, string> = {
  foundational: "Foundational",
  intermediate: "Intermediate",
  advanced: "Advanced",
  scholarly: "Scholarly",
};
export type SourcePerspective = "church" | "catholic" | "christian" | "classical" | "other-religion" | "secular" | "non-catholic";
export const perspectiveLabel: Record<SourcePerspective, string> = {
  church: "Official Church teaching",
  catholic: "Catholic author (not official teaching)",
  christian: "Non-Catholic Christian author",
  classical: "Classical source (pre-Christian)",
  "other-religion": "Jewish or Islamic thought",
  secular: "Secular academic",
  "non-catholic": "Non-Catholic philosopher",
};

// The small label shown above a resource: its type, publisher, year, and any cost or sign-up.
export function resourceLabel(r: Resource) {
  const access = r.access ? ` · ${accessLabel[r.access]}` : "";
  return `${resourceTypeLabel[r.type]} · ${r.presenter ? `${r.presenter} · ` : ""}${r.source}${r.year ? ` · ${r.year}` : ""}${access}`;
}

// One entry in the shared registry. Topics refer to resources by id.
export type Resource = {
  id: string;
  type: ResourceType;
  title: string;
  source: string; // Author (if any) and publisher: "Vatican", "Trent Horn, Catholic Answers". No dates here.
  year?: number; // Year of publication, where it matters (Church documents, councils).
  url: string;
  note?: string; // One line on what it is or why it is recommended.
  access?: Access; // Omitted when the resource is free to read or watch.
  // Video and audio only (shown in Watch & Learn on topic pages):
  presenter?: string; // Who speaks, when verified from the publisher's own page or description.
  duration?: string; // "9 min", from the platform's own listing.
  review?: MediaReview; // How much of the recording's content has actually been reviewed.
  segment?: string; // When only part is recommended: "From 12:30 to 20:05" (the URL carries the start time).
  // Printable guides only: the file format and page count, from the publisher's file itself.
  format?: "PDF";
  lang?: string; // The language of the title and file when not English (BCP 47), so the title is marked up and read correctly: "es".
  pages?: number;
  // Advanced Catholic Studies resources (content/resources-studies.ts). See docs/evidence/studies.md.
  level?: Level;
  perspective?: SourcePerspective;
  verified?: string; // ISO date the link, title, author and access were last checked by request. Not a content review.
  rights?: Rights;
  edition?: string; // Books: publisher, year, translation: "Oneworld, 2009".
  worldcat?: string; // Books: a WorldCat search, for borrowing from a library or through interlibrary loan.
  freeEdition?: string; // Books: a legitimate free edition (public domain or the publisher's own), when one exists.
  price?: string; // Paid courses only, and only when reliably verified: "$27 a month".
  priceVerified?: string; // ISO date the price was checked.
};

// How much of a recording has been reviewed. "supplementary": source, title, presenter, and relevance verified
// from the publisher's listing, content not reviewed. "transcript": the publisher's full transcript was read.
// "content": watched or listened to in full by a named human reviewer. "segment": only the stated segment reviewed.
// Details of each review live in docs/evidence/. None of these is a statement of Church approval.
export type MediaReview = "supplementary" | "transcript" | "content" | "segment";

export const mediaReviewLabel: Record<MediaReview, string> = {
  supplementary: "Supplementary · content not yet reviewed",
  transcript: "Transcript reviewed",
  content: "Content reviewed",
  segment: "Reviewed segment",
};

// How deep a recording goes, where that is clear: the level set for it (Advanced Catholic Studies), otherwise its
// length from the platform's listing: a short recording (12 minutes or less) is an introduction, a long talk,
// lecture or debate (45 minutes or more) goes in depth. Between the two, or with no length listed, nothing is shown.
// A description of format, not a judgment of the content.
export function mediaDepth(r: Resource): string | undefined {
  if (r.level) return r.level === "foundational" ? "Introductory" : levelLabel[r.level];
  const m = r.duration?.match(/^(\d+) min$/);
  if (!m) return undefined;
  const minutes = Number(m[1]);
  return minutes <= 12 ? "Introductory" : minutes >= 45 ? "In depth" : undefined;
}

// The line under a recording: how deep it goes, and how much of it has been reviewed (source-verified recordings are
// labelled "Supplementary · content not yet reviewed").
export function mediaLine(r: Resource): string | undefined {
  if (r.type !== "video" && r.type !== "podcast") return undefined;
  const review = r.review ? `${mediaReviewLabel[r.review]}${r.segment ? `: ${r.segment}` : ""}` : undefined;
  return [mediaDepth(r), review].filter(Boolean).join(" · ") || undefined;
}

export type Topic = {
  slug: string;
  title: string; // Short name: "The Real Presence"
  question: string; // How a beginner would ask it; shown as the page heading.
  alsoKnownAs?: string[]; // Theological names for the question: "Sola Scriptura".
  category: string;
  keywords: string[]; // Synonyms and everyday wording, for search.
  summary: string; // The short, beginner-friendly answer.
  explanation?: string[]; // Optional paragraphs behind "Learn more".
  // NE3 Batch 0: how many of the first explanation paragraphs are shown open, beneath the short answer, because they
  // state what the Church teaches and why. The rest stay under "Learn more". Set per topic after reading it; unset
  // keeps the earlier presentation (everything under "Learn more").
  core?: number;
  teaching: {
    catechism?: { paragraphs: string; url: string }[];
    // NE3 (D2): an optional note says what the passage means in its own context and why it matters here, marking
    // where the link is Catholic interpretation or typology rather than the text's explicit teaching. Written one by
    // one, never generated; a reference without a note is shown as before.
    scripture?: { passage: string; url: string; note?: string }[];
    documents?: string[]; // Resource ids of official Church documents.
  };
  resources?: string[]; // Resource ids, best first.
  guides?: string[]; // Printable guides (type "guide") shown near the top of the page, such as the Mass responses.
  related?: string[]; // Topic slugs.
  debate?: Debate; // Apologetics topics only.
  support?: "crisis"; // Shows always-visible crisis guidance under the short answer (topics where people in pain often land).
  profile?: Profile; // Saint and martyr profiles only (Mary, Saints & Martyrs). See docs/saints-and-martyrs-plan.md.
  atMass?: AtMass; // The 41 parts of the Mass only: the moment at a glance, for the guided Order on /mass (content/topics/mass-moments.ts).
};

/**
 * One moment of the Mass at a glance (The Holy Mass, Phase 2, 2026-12-19). Our own descriptive wording, never the
 * official texts: a response is described ("a spoken response"), not quoted (review item 10.1). The 41 moments are
 * an educational framework, not a transcription of every celebration; the notes carry the legitimate variations.
 */
export type AtMass = {
  /** practice: before or after Mass, outside the Order of Mass; rite: a part of the Order of Mass; prayer: the
   *  Eucharistic Prayer as a whole; element: an element within the Eucharistic Prayer (GIRM 78–79). */
  kind: "practice" | "rite" | "prayer" | "element";
  /** every: at every Mass; conditional: only on some days; optional: may be used; custom: a custom, not a rubric. */
  occurs: "every" | "conditional" | "optional" | "custom";
  occursNote?: string; // When, and the variable forms: "Sundays and solemnities (GIRM 68)".
  posture: string; // As shown: "Stand", "Kneel (U.S.)", "No particular posture".
  /** prescribed: by the GIRM with its U.S. adaptations (GIRM 43); custom: customary, not prescribed; gesture: a
   *  gesture rather than a posture; none: no particular posture. */
  postureBasis: "prescribed" | "custom" | "gesture" | "none";
  postureNote?: string; // Qualifications and accommodations.
  happening: string; // What is happening, in a sentence.
  minister?: string; // What the priest or another minister does.
  people: string; // What the congregation does.
  response: "spoken" | "sung-or-recited" | "listen" | "silent" | "none" | "varies";
  responseNote?: string;
  why: string; // Why the moment matters, in a sentence or two.
  sources: string[]; // What the wording rests on: GIRM paragraphs (USCCB edition) and the Catechism.
};

// How each AtMass value is shown in the guided Order on /mass and on the topic pages (moved here in Phase 3).
export const momentKind: Record<AtMass["kind"], string | undefined> = {
  practice: "Not part of the Order of Mass",
  rite: undefined,
  prayer: "The whole Eucharistic Prayer",
  element: "Within the Eucharistic Prayer",
};
export const momentOccurs: Record<AtMass["occurs"], string> = {
  every: "Every Mass",
  conditional: "Some Masses",
  optional: "When used",
  custom: "Custom",
};
export const momentResponse: Record<AtMass["response"], string> = {
  spoken: "Spoken response",
  "sung-or-recited": "Sung or recited together",
  listen: "Listen attentively",
  silent: "Silent prayer",
  none: "No congregational response",
  varies: "Response varies",
};

// The Church's titles on the way to canonization, in order. Only a verified title is ever shown.
export type SaintStatus = "Saint" | "Blessed" | "Venerable" | "Servant of God";
export const statusAbbreviation: Record<SaintStatus, string> = { Saint: "St.", Blessed: "Bl.", Venerable: "Ven.", "Servant of God": "Servant of God" };

// A saint's profile: the facts shown in a short panel at the top of the page. Everything is verified
// against the Dicastery for the Causes of Saints, the Vatican, or the primary sources listed in
// docs/evidence/saints.md; anything uncertain says so in its own words ("about 13", "c. 155").
export type Profile = {
  status: SaintStatus; // For a shared profile, the title all of them hold.
  lived: string; // "1991–2006"; "c. 69–155"; "Died 203"
  ageAtDeath?: string; // Young saints only: "15"; "about 13 (sources differ)"
  region: string;
  era: string; // "Early Church", "Middle Ages", "Reformation era", "Modern"
  vocation: string;
  martyr?: boolean;
  doctor?: string; // Year proclaimed a Doctor of the Church.
  young?: boolean; // Belongs in Young Saints & Martyrs: holiness as a child, teenager or young adult.
  feast: string; // "October 12"
  honored: string; // How the Church recognized them: "Canonized 7 September 2025 by Pope Leo XIV"
  patronage?: string; // Only patronages the Church has declared.
  history: string; // What is documented history, what is tradition, what is uncertain.
  lessons: string[]; // What their example teaches, and how to live it today. Shown openly, not under Learn more.
  words?: { text: string; source: string }[]; // Authenticated words only, each traced to a primary or official source.
  people?: ProfilePerson[]; // Shared profiles: each person named in the title gets a section with its own anchor.
};

// One line for lists: "Saint · 1991–2006 · Italy".
export const profileLine = (p: Profile) =>
  [p.status === "Saint" && p.people ? "Saints" : p.status, p.lived, p.region].join(" · ");

export type ProfilePerson = {
  id: string; // Anchor on the profile page, used by search: /topic/uganda-martyrs#kizito
  name: string; // "St. Kizito"
  alsoKnownAs?: string[]; // Other names and spellings, for search.
  facts: string; // One line: "Died 1886, aged about 13 · Royal page"
  story: string[];
};

// Apologetics: one debate topic can hold several opposing perspectives,
// each with its own position, arguments, Catholic responses, and sources.
// Traditions are never stored on the topic itself: a tradition page lists every
// topic with a perspective from that tradition, so nothing is duplicated.

// How authoritative a Catholic claim is, so doctrine is never confused with opinion.
// Labels are assigned conservatively; anything uncertain is flagged for theological review.
export type Authority =
  | "dogma" // Solemnly defined (e.g. by an ecumenical council).
  | "doctrine" // Taught by the Church, e.g. in the Catechism.
  | "theological-opinion"
  | "pastoral-reflection" // A reflection drawing on Church teaching, not a formal teaching itself.
  | "apologetic-argument";

export type Debate = {
  catholicPosition: { summary: string; authority: Authority };
  perspectives: Perspective[];
  // Early Church witnesses. `limits`: what the witness does not show on its own (2026-12-15), so a source is not made
  // to carry more than it says.
  fathers?: { name: string; work: string; note: string; url: string; limits?: string }[];
};

// One objection and the Catholic answer to it (2026-12-15: given a stable id, so each has its own link,
// /topic/<slug>#objection-<id>, and its own search result).
export type Argument = {
  id: string;
  claim: string; // The objection, as those who make it would put it.
  response: string;
  authority: Authority;
  // A second round: how an informed holder of the view would answer the response, and the Catholic reply to that.
  reply?: { objection: string; response: string };
  // Where things stand: what the evidence establishes and what remains in dispute, and why.
  standing?: string;
  verses?: string[]; // The Bible verses the objection turns on ("Matthew 23:9"), listed on Defend and searchable.
  ask?: string[]; // Everyday ways of putting it ("Call no man father"), for search only.
};

export type Perspective = {
  tradition: string; // Tradition slug.
  position: string; // A fair statement of the view, as its holders would put it.
  variations?: string; // How views differ within the tradition.
  arguments: Argument[]; // Strongest first.
  sources: string[]; // Resource ids of the tradition's own primary sources.
};

export type Tradition = {
  slug: string;
  name: string;
  group: "christian" | "religion" | "worldview";
  parent?: string; // Denominations point to "protestantism".
  /** How the tradition is described where its group alone would mislead (2026-12-15): its own self-identification
   *  first, then the point of difference, in neutral words. Shown in place of "Christian" on Compare Beliefs. */
  classification?: { label: string; note: string };
  keywords?: string[]; // Other names people search for: "Muslim", "Watchtower".
  // Everything below is optional: a tradition gets a page only once it has an overview.
  overview?: string[];
  differences?: string[]; // Main points where Catholics and this tradition differ.
  sources?: string[]; // Resource ids of primary sources from the tradition.
  resources?: string[]; // Resource ids of recommended Catholic resources.
  related?: string[]; // Non-debate topic slugs worth reading alongside.
};
