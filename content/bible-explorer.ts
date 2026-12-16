// The Bible Explorer (2026-12-14): an interactive way into Sacred Scripture and Salvation History, in five modes. It adds
// no teaching of its own. Every explanation shown is resolved, at build time, from text that already exists and has been
// reviewed with it: a topic's Scripture notes, a belief's passages and dated evidence (Beliefs Through History), an era's
// readings, people and sections, the covenant thread and the two threads on the Salvation History overview, and the 73
// book introductions. A reference that does not resolve fails the build (and scripts/checks/bible-explorer.mjs).
//
// What is new is small and stated here: the order of the stops in each theme, a label for the kind of connection each
// stop makes, which era entries name the same person, the people of each covenant, and how a passage becomes a link.
// Each label follows the existing note it labels; where a note says a reading is typological or Catholic interpretation,
// the label says so too.

import { getTopic } from "./index";
import { findBelief, beliefHref } from "./beliefs";
import { books, findBook, type BibleBook } from "./scripture";
import { eraContinues } from "./connections";
import { bookHref, groups, HOW_WE_GOT_HREF } from "./scripture";
import { covenantNote, covenantThread, eraHref, overview, plainText, publishedEras, SH_HREF, threads } from "./salvation-history";

export { EXPLORER_HREF, explorerModes, HOW_WE_GOT_QUESTION, type ModeId } from "./bible-explorer-modes";
import { EXPLORER_HREF } from "./bible-explorer-modes";
import { artFor } from "./art";

// ---------------------------------------------------------------------------------------------------------------
// Passages as links. "Psalm 110:4" → the USCCB chapter page, from the book list (names and USCCB ids already checked).

const byName = new Map<string, BibleBook>(books.map((b) => [b.name.toLowerCase(), b]));
byName.set("psalm", findBook("psalms")!);
/** The USCCB link for the first chapter a reference names, or undefined when no book matches. */
export function passageUrl(ref: string): string | undefined {
  const first = ref.split(/;|,(?=\s*[1-3]?\s?[A-Z])/)[0].trim();
  const m = first.match(/^((?:[1-3] )?[A-Za-z][A-Za-z ]*?)\s+(\d+)/);
  if (!m) return undefined;
  const b = byName.get(m[1].toLowerCase());
  return b ? `https://bible.usccb.org/bible/${b.usccb}/${m[2]}` : undefined;
}

// ---------------------------------------------------------------------------------------------------------------
// The kinds of connection (Biblical Connections). Shown as a legend and on every stop.

export type LinkKind = "scripture" | "nt-ot" | "typology" | "catholic" | "history";
export const linkKinds: { kind: LinkKind; label: string; short: string; description: string }[] = [
  { kind: "scripture", label: "Explicit biblical teaching", short: "Scripture says", description: "What the passage itself says, in its own setting." },
  { kind: "nt-ot", label: "The New Testament reads the Old", short: "New reads Old", description: "A New Testament text that itself refers to the Old Testament passage." },
  { kind: "typology", label: "Christian typology", short: "Typology", description: "A figure that Christians see fulfilled in Christ; the text itself does not say so." },
  { kind: "catholic", label: "Catholic interpretation", short: "Catholic reading", description: "How the Church reads the passage; other Christians may read it differently." },
  { kind: "history", label: "Historical testimony and development", short: "Early Church", description: "What early Christian sources show, and how understanding developed." },
];

export type Stop = {
  title: string;
  kind: LinkKind;
  testament?: "old" | "new";
  passage?: string;
  url?: string;
  text: string; // Existing text, resolved below.
  date?: string; // Historical stops only.
  from: { href: string; label: string }; // Where the text comes from, and where to read more.
};

const topicNote = (slug: string, passage: string) => {
  const t = getTopic(slug);
  const s = t?.teaching.scripture?.find((x) => x.passage === passage);
  if (!t || !s?.note) throw new Error(`Bible Explorer: no note for ${passage} on /topic/${slug}`);
  return { passage, url: s.url, text: s.note, from: { href: `/topic/${slug}`, label: t.title } };
};
const beliefPassage = (slug: string, ref: string) => {
  const b = findBelief(slug);
  const p = b?.scripture.passages.find((x) => x.ref === ref);
  if (!b || !p) throw new Error(`Bible Explorer: no passage ${ref} in belief ${slug}`);
  return { passage: ref, url: passageUrl(ref), text: p.why, from: { href: `${beliefHref(b)}#in-scripture`, label: b.title } };
};
const beliefEvidence = (slug: string, source: string) => {
  const b = findBelief(slug);
  const e = b?.earliest.find((x) => x.source.startsWith(source));
  if (!b || !e) throw new Error(`Bible Explorer: no evidence "${source}" in belief ${slug}`);
  return { text: e.text, date: e.date, from: { href: `${beliefHref(b)}#earliest-evidence`, label: b.title } };
};
const eraReading = (n: number, passage: string) => {
  const e = publishedEras[n - 1];
  const r = e?.readings.find((x) => x.passage === passage);
  if (!r) throw new Error(`Bible Explorer: no reading ${passage} in era ${n}`);
  return { passage, url: r.url, text: r.why, from: { href: `${eraHref(e)}#read`, label: `Era ${n}: ${e.title}` } };
};
const threadStop = (thread: string, title: string) => {
  const th = threads.find((t) => t.id === thread);
  const s = th?.stops.find((x) => x.title === title);
  if (!s) throw new Error(`Bible Explorer: no stop "${title}" in thread ${thread}`);
  const e = publishedEras[s.era - 1];
  return { passage: s.passage, url: passageUrl(s.passage), text: s.text, from: { href: `${eraHref(e)}#${s.section}`, label: `Era ${s.era}: ${e.title}` } };
};

type Theme = {
  id: string;
  title: string;
  intro: string; // One line: what the path follows. Not an argument.
  stops: Stop[];
  teaching: { href: string; label: string }[]; // Catholic teaching: the topic pages.
  objections: { href: string; label: string }; // Common objections and Catholic responses.
};

const ot = "old" as const,
  nt = "new" as const;
export const themes: Theme[] = [
  {
    id: "eucharist",
    title: "The Eucharist",
    intro: "From the Passover and the manna to the Last Supper and the first Christians.",
    stops: [
      { title: "Bread and wine with Melchizedek", kind: "typology", testament: ot, ...topicNote("mass-in-scripture", "Genesis 14:18–20") },
      { title: "The Passover", kind: "nt-ot", testament: ot, ...topicNote("mass-in-scripture", "Exodus 12:1–14") },
      { title: "Manna in the wilderness", kind: "nt-ot", testament: ot, ...topicNote("mass-in-scripture", "Exodus 16:4–15") },
      { title: "The blood of the covenant", kind: "nt-ot", testament: ot, ...topicNote("real-presence", "Exodus 24:3–8") },
      { title: "A new covenant promised", kind: "nt-ot", testament: ot, ...topicNote("mass-in-scripture", "Jeremiah 31:31–34") },
      { title: "The Bread of Life", kind: "catholic", testament: nt, ...topicNote("real-presence", "John 6:22–71") },
      { title: "The Last Supper", kind: "scripture", testament: nt, ...topicNote("real-presence", "Luke 22:14–20") },
      { title: "Paul hands on the tradition", kind: "scripture", testament: nt, ...topicNote("real-presence", "1 Corinthians 11:23–29") },
      { title: "The breaking of the bread", kind: "scripture", testament: nt, ...topicNote("mass-in-scripture", "Acts 2:42") },
      { title: "The Didache", kind: "history", ...beliefEvidence("eucharist-and-mass", "The Didache") },
      { title: "Ignatius of Antioch", kind: "history", ...beliefEvidence("eucharist-and-mass", "Ignatius of Antioch") },
      { title: "Justin Martyr", kind: "history", ...beliefEvidence("eucharist-and-mass", "Justin Martyr") },
    ],
    teaching: [
      { href: "/topic/real-presence", label: "The Real Presence" },
      { href: "/topic/mass-as-sacrifice", label: "The Mass as sacrifice" },
      { href: "/topic/fathers-on-the-eucharist", label: "The Fathers on the Eucharist" },
    ],
    objections: { href: "/apologetics/subjects/eucharist-and-mass", label: "Defend: The Eucharist & Mass" },
  },
  {
    id: "papacy",
    title: "The Papacy",
    intro: "From the key of David's house to Peter, the rock, and the early Church of Rome.",
    stops: [
      { title: "The key of the house of David", kind: "catholic", testament: ot, ...topicNote("peter-the-rock", "Isaiah 22:15–25") },
      { title: "Simon is named Cephas", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "John 1:42") },
      { title: "The rock and the keys", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Matthew 16:13–19") },
      { title: "Strengthen your brothers", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Luke 22:31–32") },
      { title: "Feed my sheep", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "John 21:15–17") },
      { title: "Peter at the Jerusalem meeting", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Acts 15:1–21") },
      { title: "Clement of Rome", kind: "history", ...beliefEvidence("papacy-and-succession", "1 Clement") },
      { title: "Irenaeus of Lyons", kind: "history", ...beliefEvidence("papacy-and-succession", "Irenaeus of Lyons") },
    ],
    teaching: [
      { href: "/topic/peter-the-rock", label: "Peter the rock" },
      { href: "/topic/apostolic-succession", label: "Apostolic succession" },
      { href: "/topic/papal-infallibility", label: "Papal infallibility" },
    ],
    objections: { href: "/apologetics/subjects/church-and-papacy", label: "Defend: The Catholic Church & Papacy" },
  },
  {
    id: "mary",
    title: "Mary",
    intro: "From the promise in Eden to the woman clothed with the sun.",
    stops: [
      { title: "The woman and her offspring", kind: "catholic", testament: ot, ...topicNote("immaculate-conception", "Genesis 3:15") },
      { title: "The ark comes to Jerusalem", kind: "typology", testament: ot, ...topicNote("immaculate-conception", "2 Samuel 6:1–16") },
      { title: "The queen mother", kind: "typology", testament: ot, ...topicNote("why-honor-mary", "1 Kings 2:13–25") },
      { title: "Full of grace", kind: "catholic", testament: nt, ...topicNote("immaculate-conception", "Luke 1:26–38") },
      { title: "The mother of my Lord", kind: "scripture", testament: nt, ...topicNote("mother-of-god", "Luke 1:39–45") },
      { title: "Born of a woman", kind: "scripture", testament: nt, ...topicNote("mother-of-god", "Galatians 4:4–5") },
      { title: "Cana", kind: "scripture", testament: nt, ...topicNote("why-honor-mary", "John 2:1–11") },
      { title: "The woman clothed with the sun", kind: "catholic", testament: nt, ...topicNote("why-honor-mary", "Revelation 12:1–6") },
      { title: "Justin Martyr: the new Eve", kind: "history", ...beliefEvidence("mary", "Justin Martyr") },
      { title: "Irenaeus of Lyons", kind: "history", ...beliefEvidence("mary", "Irenaeus of Lyons") },
    ],
    teaching: [
      { href: "/topic/why-honor-mary", label: "Why Catholics honor Mary" },
      { href: "/topic/mother-of-god", label: "Mother of God" },
      { href: "/topic/immaculate-conception", label: "The Immaculate Conception" },
    ],
    objections: { href: "/apologetics/subjects/mary-and-the-saints", label: "Defend: Mary & the Saints" },
  },
  {
    id: "confession",
    title: "Confession",
    intro: "From David's repentance to the risen Lord's gift to the apostles.",
    stops: [
      { title: "Nathan and David", kind: "scripture", testament: ot, ...eraReading(6, "2 Samuel 11:1–12:25") },
      { title: "A psalm of repentance", kind: "scripture", testament: ot, ...eraReading(6, "Psalm 51") },
      { title: "The Day of Atonement", kind: "nt-ot", testament: ot, ...topicNote("how-are-we-saved", "Leviticus 16") },
      { title: "Binding and loosing", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Matthew 18:15–20") },
      { title: "Whose sins you forgive", kind: "scripture", testament: nt, ...beliefPassage("sacraments", "John 20:21–23") },
      { title: "Confess your sins to one another", kind: "scripture", testament: nt, ...beliefPassage("sacraments", "James 5:14–16") },
      { title: "The Shepherd of Hermas", kind: "history", ...beliefEvidence("sacraments", "The Shepherd of Hermas") },
      { title: "Cyprian on the lapsed", kind: "history", ...beliefEvidence("sacraments", "Cyprian of Carthage, On the Lapsed") },
    ],
    teaching: [
      { href: "/topic/confession", label: "Confession" },
      { href: "/topic/why-confess-to-a-priest", label: "Why confess to a priest?" },
    ],
    objections: { href: "/apologetics/subjects/sacraments", label: "Defend: Baptism, Confession & the Sacraments" },
  },
  {
    id: "baptism",
    title: "Baptism",
    intro: "From the sea crossed in the Exodus to new birth of water and the Spirit.",
    stops: [
      { title: "Through the sea", kind: "nt-ot", testament: ot, ...topicNote("how-are-we-saved", "Exodus 14:10–31") },
      { title: "Israel's privileges, and a warning", kind: "nt-ot", testament: nt, ...topicNote("how-are-we-saved", "1 Corinthians 10:1–13") },
      { title: "Born of water and the Spirit", kind: "catholic", testament: nt, ...topicNote("how-are-we-saved", "John 3:3–5, 16") },
      { title: "Baptize all nations", kind: "scripture", testament: nt, ...beliefPassage("sacraments", "Matthew 28:18–20") },
      { title: "Repent and be baptized", kind: "scripture", testament: nt, ...beliefPassage("sacraments", "Acts 2:37–41") },
      { title: "Dying and rising with Christ", kind: "scripture", testament: nt, ...beliefPassage("sacraments", "Romans 6:3–4") },
      { title: "The Didache", kind: "history", ...beliefEvidence("sacraments", "The Didache") },
      { title: "Cyprian on baptizing infants", kind: "history", ...beliefEvidence("sacraments", "Cyprian, Letter 58") },
    ],
    teaching: [
      { href: "/topic/baptism", label: "Baptism" },
      { href: "/topic/infant-baptism", label: "Infant Baptism" },
    ],
    objections: { href: "/apologetics/subjects/sacraments", label: "Defend: Baptism, Confession & the Sacraments" },
  },
  {
    id: "salvation",
    title: "Salvation and Grace",
    intro: "From Abraham's faith to grace that works through love.",
    stops: [
      { title: "Abram believes", kind: "nt-ot", testament: ot, ...topicNote("faith-and-works", "Genesis 15:1–6") },
      { title: "Choose life", kind: "nt-ot", testament: ot, ...topicNote("faith-and-works", "Deuteronomy 30:11–20") },
      { title: "A new heart and a new spirit", kind: "scripture", testament: ot, ...topicNote("how-are-we-saved", "Ezekiel 36:24–28") },
      { title: "Justified through faith", kind: "scripture", testament: nt, ...topicNote("faith-and-works", "Romans 3:21–28") },
      { title: "By grace, for good works", kind: "scripture", testament: nt, ...topicNote("faith-and-works", "Ephesians 2:8–10") },
      { title: "Faith without works is dead", kind: "scripture", testament: nt, ...topicNote("faith-and-works", "James 2:14–26") },
      { title: "God at work in you", kind: "scripture", testament: nt, ...topicNote("faith-and-works", "Philippians 2:12–13") },
      { title: "Clement of Rome", kind: "history", ...beliefEvidence("salvation-and-grace", "Clement of Rome") },
      { title: "Augustine and Pelagius", kind: "history", ...beliefEvidence("salvation-and-grace", "Augustine") },
    ],
    teaching: [
      { href: "/topic/how-are-we-saved", label: "How are we saved?" },
      { href: "/topic/faith-and-works", label: "Faith and works" },
      { href: "/topic/what-is-grace", label: "What is grace?" },
    ],
    objections: { href: "/apologetics/subjects/salvation-and-grace", label: "Defend: Salvation & Grace" },
  },
  {
    id: "priesthood",
    title: "The Priesthood",
    intro: "From Melchizedek and Aaron to Christ the high priest and the apostles' successors.",
    stops: [
      { title: "Melchizedek", kind: "typology", testament: ot, ...topicNote("mass-in-scripture", "Genesis 14:18–20") },
      { title: "The Day of Atonement", kind: "nt-ot", testament: ot, ...topicNote("mass-in-scripture", "Leviticus 16") },
      { title: "A priest for ever", kind: "nt-ot", testament: ot, ...topicNote("mass-in-scripture", "Psalm 110") },
      { title: "Christ enters once for all", kind: "scripture", testament: nt, ...topicNote("mass-in-scripture", "Hebrews 9:11–28") },
      { title: "A replacement for Judas", kind: "scripture", testament: nt, ...topicNote("apostolic-succession", "Acts 1:15–26") },
      { title: "The laying on of hands", kind: "scripture", testament: nt, ...topicNote("apostolic-succession", "1 Timothy 4:14") },
      { title: "Presbyters in every town", kind: "scripture", testament: nt, ...topicNote("apostolic-succession", "Titus 1:5–9") },
      { title: "Clement of Rome", kind: "history", ...beliefEvidence("sacraments", "Clement of Rome") },
    ],
    teaching: [
      { href: "/topic/bishops-priests-deacons", label: "Bishops, priests and deacons" },
      { href: "/topic/apostolic-succession", label: "Apostolic succession" },
    ],
    objections: { href: "/apologetics/subjects/sacraments", label: "Defend: Baptism, Confession & the Sacraments" },
  },
  {
    id: "church",
    title: "The Church",
    intro: "From God dwelling with Israel to the Spirit poured out on the Church.",
    stops: [
      { title: "The Tabernacle", kind: "scripture", testament: ot, ...threadStop("presence", "The Tabernacle") },
      { title: "The Temple", kind: "scripture", testament: ot, ...threadStop("presence", "The Temple") },
      { title: "The Twelve", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Matthew 10:1–4") },
      { title: "I will build my Church", kind: "scripture", testament: nt, ...topicNote("peter-the-rock", "Matthew 16:13–19") },
      { title: "The Spirit poured out", kind: "typology", testament: nt, ...threadStop("presence", "The Spirit poured out") },
      { title: "The first community", kind: "scripture", testament: nt, ...topicNote("mass-in-scripture", "Acts 2:42") },
      { title: "One body", kind: "scripture", testament: nt, ...eraReading(11, "1 Corinthians 12:4–13:13") },
      { title: "Irenaeus of Lyons", kind: "history", ...beliefEvidence("papacy-and-succession", "Irenaeus of Lyons") },
    ],
    teaching: [
      { href: "/topic/what-is-the-church", label: "What is the Church?" },
      { href: "/topic/did-jesus-found-a-church", label: "Did Jesus found a Church?" },
      { href: "/topic/marks-of-the-church", label: "The marks of the Church" },
    ],
    objections: { href: "/apologetics/subjects/church-and-papacy", label: "Defend: The Catholic Church & Papacy" },
  },
  {
    id: "trinity",
    title: "The Trinity",
    intro: "From Israel's confession that God is one to the Father, the Son and the Spirit.",
    stops: [
      { title: "The LORD is one", kind: "scripture", testament: ot, ...topicNote("trinity-in-scripture", "Deuteronomy 6:4") },
      { title: "“Let us make”", kind: "typology", testament: ot, ...topicNote("trinity-in-scripture", "Genesis 1:26–27") },
      { title: "Wisdom with God", kind: "nt-ot", testament: ot, ...topicNote("trinity-in-scripture", "Proverbs 8:22–31") },
      { title: "The Spirit poured out", kind: "nt-ot", testament: ot, ...topicNote("trinity-in-scripture", "Joel 3:1–2") },
      { title: "The baptism of Jesus", kind: "scripture", testament: nt, ...topicNote("what-is-the-trinity", "Luke 3:21–22") },
      { title: "The Word was God", kind: "scripture", testament: nt, ...topicNote("trinity-in-scripture", "John 1:1–14") },
      { title: "One God, one Lord", kind: "scripture", testament: nt, ...topicNote("trinity-in-scripture", "1 Corinthians 8:4–6") },
      { title: "In the name of the Father, Son and Spirit", kind: "scripture", testament: nt, ...topicNote("what-is-the-trinity", "Matthew 28:19") },
    ],
    teaching: [
      { href: "/topic/what-is-the-trinity", label: "What is the Trinity?" },
      { href: "/topic/trinity-in-scripture", label: "The Trinity in Scripture" },
    ],
    objections: { href: "/apologetics/subjects/trinity", label: "Defend: The Trinity" },
  },
  {
    id: "jesus",
    title: "Jesus Christ",
    intro: "The King and Messiah promised to David, and the Son who shares God's own name.",
    stops: [
      { title: "The first promise", kind: "catholic", testament: ot, ...topicNote("who-is-jesus", "Genesis 3:15") },
      { title: "The promise to David", kind: "catholic", testament: ot, ...topicNote("who-is-jesus", "2 Samuel 7:12–16") },
      { title: "A child on David's throne", kind: "typology", testament: ot, ...topicNote("who-is-jesus", "Isaiah 9:5–6") },
      { title: "One like a son of man", kind: "nt-ot", testament: ot, ...topicNote("who-is-jesus", "Daniel 7:13–14") },
      { title: "The throne of his father David", kind: "scripture", testament: nt, ...threadStop("king-and-messiah", "The throne of his father David") },
      { title: "Before Abraham was, I AM", kind: "scripture", testament: nt, ...topicNote("divinity-of-jesus", "John 8:58") },
      { title: "The Son of Man at God's right hand", kind: "nt-ot", testament: nt, ...topicNote("who-is-jesus", "Mark 14:61–62") },
      { title: "Lord and Christ", kind: "nt-ot", testament: nt, ...threadStop("king-and-messiah", "Lord and Christ") },
      { title: "Worship of the Lamb", kind: "scripture", testament: nt, ...topicNote("divinity-of-jesus", "Revelation 5:11–14") },
    ],
    teaching: [
      { href: "/topic/who-is-jesus", label: "Who is Jesus?" },
      { href: "/topic/divinity-of-jesus", label: "The divinity of Jesus" },
      { href: "/topic/resurrection", label: "The Resurrection" },
    ],
    objections: { href: "/apologetics/subjects/jesus-christ", label: "Defend: Jesus Christ" },
  },
];

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const covenantId = (title: string) => slug(title.replace(/^The /, ""));

// ---------------------------------------------------------------------------------------------------------------
// Symbols (drawn in components/explorer-ui.tsx) and the twelve eras at a glance: a short name and a few words for the
// timeline, summarizing each era's own one-line description (its "short"), with no dates.

export type Glyph = "creation" | "stars" | "waves" | "tablets" | "hills" | "crown" | "scroll" | "harp" | "temple" | "cross" | "flame" | "dawn" | "rainbow" | "heart" | "city";
export const eraMarks: Record<number, { short: string; glance: string; symbol: Glyph; part: "old" | "christ" | "church" }> = {
  1: { short: "In the Beginning", glance: "Creation, the Fall, Noah", symbol: "creation", part: "old" },
  2: { short: "Abraham", glance: "God's call and promise", symbol: "stars", part: "old" },
  3: { short: "The Exodus", glance: "Passover and freedom", symbol: "waves", part: "old" },
  4: { short: "Sinai", glance: "Covenant, Law, worship", symbol: "tablets", part: "old" },
  5: { short: "The Judges", glance: "Joshua, Judges, Ruth", symbol: "hills", part: "old" },
  6: { short: "David", glance: "The kingdom and the Temple", symbol: "crown", part: "old" },
  7: { short: "The Prophets", glance: "Two kingdoms, prophets' call", symbol: "scroll", part: "old" },
  8: { short: "The Exile", glance: "Babylon and the return", symbol: "harp", part: "old" },
  9: { short: "Second Temple", glance: "Waiting under foreign rule", symbol: "temple", part: "old" },
  10: { short: "Jesus Christ", glance: "Life, death, Resurrection", symbol: "cross", part: "christ" },
  11: { short: "The Church", glance: "Pentecost and mission", symbol: "flame", part: "church" },
  12: { short: "Fulfillment", glance: "Christ's return, new creation", symbol: "dawn", part: "church" },
};

// ---------------------------------------------------------------------------------------------------------------
// God's Covenants: the covenant thread, with what kind of text each stop is and who it concerns. The labels follow the
// thread's own wording ("2 Samuel 7 does not use the word covenant; Psalm 89 does"; Revelation "does not use the word").

// People are Biblical People ids (below). The form says what kind of text it is (a covenant Scripture names, a promise,
// or fulfillment imagery); the promise is a few words of our own, summarizing the stop's text, for the journey at a glance.
export type CovenantForm = "named" | "promise" | "fulfillment";
export const covenantDetails: Record<string, { kind: string; form: CovenantForm; symbol: Glyph; promise: string; people: string[] }> = {
  Noah: { kind: "A covenant named in Scripture", form: "named", symbol: "rainbow", promise: "Never again a flood; every living creature", people: ["noah-1"] },
  Abraham: { kind: "A covenant named in Scripture", form: "named", symbol: "stars", promise: "Land, descendants, blessing for all nations", people: ["abraham-abram-2", "sarah-sarai-2"] },
  Sinai: { kind: "A covenant named in Scripture", form: "named", symbol: "tablets", promise: "God's own people, living by his Law", people: ["moses", "aaron"] },
  David: { kind: "A promise later called a covenant (Psalm 89)", form: "promise", symbol: "crown", promise: "A son of David on a lasting throne", people: ["david-6", "nathan-6"] },
  "A new covenant promised": { kind: "A promise of a new covenant", form: "promise", symbol: "heart", promise: "The law written on the heart; sins forgiven", people: ["jeremiah-8"] },
  "The New Covenant in Christ": { kind: "The New Covenant, named by Jesus", form: "named", symbol: "cross", promise: "The new covenant in Christ's blood", people: ["jesus-christ", "peter"] },
  "God with his people for ever": {
    kind: "Fulfillment imagery: the word “covenant” is not used",
    form: "fulfillment",
    symbol: "city",
    promise: "God dwelling with his people for ever",
    people: ["john-of-patmos-12"],
  },
};
export const covenants = covenantThread.map((c) => {
  const d = covenantDetails[c.title];
  if (!d) throw new Error(`Bible Explorer: no details for the covenant stop "${c.title}"`);
  const e = publishedEras[c.era - 1];
  return { ...c, ...d, url: passageUrl(c.passage), href: c.section ? `${eraHref(e)}#${c.section}` : eraHref(e), eraTitle: e.title, id: `covenant-${covenantId(c.title)}` };
});

// ---------------------------------------------------------------------------------------------------------------
// Biblical People: every person or group the eras name, with their own line. Each entry is one era's mention, except
// where the same person is named in more than one era: those are joined here, by hand, and nowhere else (Joseph the
// patriarch and Joseph of Nazareth, for example, stay apart).

export const samePerson: { id: string; name: string; entries: string[] }[] = [
  { id: "moses", name: "Moses", entries: ["3:Moses", "4:Moses"] },
  { id: "aaron", name: "Aaron", entries: ["3:Aaron", "4:Aaron"] },
  { id: "miriam", name: "Miriam", entries: ["3:Miriam", "4:Miriam"] },
  { id: "joshua", name: "Joshua", entries: ["3:Joshua", "4:Joshua", "5:Joshua"] },
  { id: "jeroboam", name: "Jeroboam", entries: ["6:Jeroboam", "7:Jeroboam"] },
  { id: "herod-the-great", name: "Herod the Great", entries: ["9:Herod the Great", "10:Herod the Great"] },
  { id: "gamaliel", name: "Gamaliel", entries: ["9:Gamaliel", "11:Gamaliel"] },
  { id: "matthias", name: "Matthias", entries: ["10:Matthias", "11:Matthias"] },
  { id: "daniel", name: "Daniel", entries: ["8:Daniel", "12:Daniel"] },
  { id: "mary", name: "Mary, the mother of Jesus", entries: ["10:Mary", "11:Mary, the mother of Jesus"] },
  { id: "peter", name: "Peter (Simon, Cephas)", entries: ["10:Simon Peter", "11:Peter (Simon, Cephas)"] },
  { id: "paul", name: "Paul (Saul)", entries: ["11:Saul, called Paul", "12:Paul"] },
  { id: "maccabean-martyrs", name: "The mother and her seven sons", entries: ["9:The mother and her seven sons", "12:The mother and her seven sons"] },
  { id: "simeon", name: "Simeon", entries: ["9:Simeon", "10:Simeon"] },
];

/** Topic pages about a person, where one exists. */
export const personTopics: Record<string, string> = {
  "jesus-christ": "who-is-jesus",
  mary: "who-is-mary",
  peter: "peter-the-rock",
};

export type Person = {
  id: string;
  name: string;
  testament: "old" | "new";
  mentions: { era: number; eraTitle: string; line: string; href: string }[];
  topic?: { href: string; label: string };
  books: string[]; // Book slugs whose introductions name this person and tell this era.
  with: string[]; // Ids of the others named in the same era section.
};

/** The first name a person is known by, for finding them in the book introductions ("Abraham (Abram)" → "Abraham"). */
const searchName = (name: string) => name.replace(/^The /, "").split(/[ ,(]/)[0];

export const people: Person[] = (() => {
  const joined = new Map<string, (typeof samePerson)[number]>();
  for (const p of samePerson) for (const e of p.entries) joined.set(e, p);
  const list = new Map<string, Person>();
  const bySection = new Map<string, string[]>();
  // Jesus Christ is the center of every era rather than a name in one era's list: his entry uses era 10's own summary.
  const era10 = publishedEras[9];
  list.set("jesus-christ", {
    id: "jesus-christ",
    name: "Jesus Christ",
    testament: "new",
    mentions: [{ era: 10, eraTitle: era10.title, line: era10.short, href: eraHref(era10) }],
    books: [],
    with: [],
  });
  for (const era of publishedEras) {
    for (const p of era.people) {
      const key = `${era.number}:${p.name}`;
      const same = joined.get(key);
      const id = same?.id ?? `${slug(p.name)}-${era.number}`;
      const mention = { era: era.number, eraTitle: era.title, line: p.line, href: `${eraHref(era)}#${p.section}` };
      const person = list.get(id) ?? { id, name: same?.name ?? p.name, testament: era.number >= 10 ? "new" : "old", mentions: [], books: [], with: [] };
      person.mentions.push(mention);
      list.set(id, person);
      const sectionKey = `${era.number}#${p.section}`;
      bySection.set(sectionKey, [...(bySection.get(sectionKey) ?? []), id]);
    }
  }
  for (const [id, entries] of Object.entries(personTopics)) {
    const t = getTopic(entries);
    const p = list.get(id);
    if (!t || !p) throw new Error(`Bible Explorer: person topic ${id} → ${entries}`);
    p.topic = { href: `/topic/${t.slug}`, label: t.title };
  }
  for (const p of list.values()) {
    const name = searchName(p.name);
    const word = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
    p.books = books.filter((b) => b.eras.some((e) => p.mentions.some((m) => m.era === e.era)) && word.test([b.short, ...b.story, ...b.keyPassages.map((k) => k.why)].join(" "))).map((b) => b.slug);
    p.with = [...new Set(p.mentions.flatMap((m) => bySection.get(`${m.era}#${m.href.split("#")[1]}`) ?? []))].filter((x) => x !== p.id);
  }
  return [...list.values()];
})();
/** The Biblical People id of an era's entry ("6:David" → "david-6"). */
export const personIdOf = (era: number, name: string) => {
  const id = samePerson.find((s) => s.entries.includes(`${era}:${name}`))?.id ?? `${slug(name)}-${era}`;
  if (!people.some((p) => p.id === id)) throw new Error(`Bible Explorer: no person for ${era}:${name}`);
  return id;
};

// ---------------------------------------------------------------------------------------------------------------
// Relationships between Biblical People, each stated by the passage given (checked against the Douay-Rheims; the
// passage is linked to the NABRE). Being named in the same section is not a relationship and is never shown as one.
// "parent": from is a parent of to. "disciple": to is a disciple of from. "other": the roles are named, [from, to].
// Where Scripture says something of one member of a group entry ("Leah and Rachel"), the relation names that member.

export type RelationType = "parent" | "spouse" | "sibling" | "disciple" | "other";
/** How we know: stated by the passage (the default); a traditional Catholic understanding; or stated, but its exact nature unknown. */
export type RelationBasis = "scripture" | "tradition" | "uncertain";
export type Relation = { from: string; to: string; type: RelationType; ref: string; roles?: [string, string]; note?: string; basis?: RelationBasis };

/**
 * Members of a group entry ("Leah and Rachel") drawn and related one by one, so that no line or label speaks for the
 * whole group when Scripture says it of one member. Each keeps the shared directory entry it belongs to.
 */
export const individuals: Record<string, { entry: string; name: string }> = {
  "leah-2": { entry: "leah-and-rachel-2", name: "Leah" },
  "rachel-2": { entry: "leah-and-rachel-2", name: "Rachel" },
  "bilhah-2": { entry: "bilhah-and-zilpah-2", name: "Bilhah" },
  "zilpah-2": { entry: "bilhah-and-zilpah-2", name: "Zilpah" },
  "judah-2": { entry: "judah-and-tamar-2", name: "Judah" },
  "andrew-10": { entry: "andrew-james-and-john-10", name: "Andrew" },
  "james-10": { entry: "andrew-james-and-john-10", name: "James" },
  "john-10": { entry: "andrew-james-and-john-10", name: "John" },
};
/** The directory entry a diagram member belongs to. */
export const entryOf = (id: string) => individuals[id]?.entry ?? id;

const rel = (from: string, type: RelationType, to: string, ref: string, extra: Partial<Relation> = {}): Relation => ({ from, to, type, ref, ...extra });
export const relations: Relation[] = [
  // Abraham's family
  rel("abraham-abram-2", "spouse", "sarah-sarai-2", "Genesis 11:29"),
  rel("abraham-abram-2", "spouse", "hagar-2", "Genesis 16:3", { note: "Sarai gave Hagar to Abram as a wife" }),
  rel("abraham-abram-2", "other", "lot-2", "Genesis 12:5", { roles: ["Uncle", "Nephew"] }),
  rel("abraham-abram-2", "parent", "isaac-2", "Genesis 21:2–3"),
  rel("sarah-sarai-2", "parent", "isaac-2", "Genesis 21:2–3"),
  rel("abraham-abram-2", "parent", "ishmael-2", "Genesis 16:15"),
  rel("hagar-2", "parent", "ishmael-2", "Genesis 16:15"),
  rel("isaac-2", "spouse", "rebekah-2", "Genesis 24:67"),
  rel("isaac-2", "parent", "esau-2", "Genesis 25:24–26"),
  rel("isaac-2", "parent", "jacob-israel-2", "Genesis 25:24–26"),
  rel("rebekah-2", "parent", "esau-2", "Genesis 25:24–26"),
  rel("rebekah-2", "parent", "jacob-israel-2", "Genesis 25:24–26"),
  rel("esau-2", "sibling", "jacob-israel-2", "Genesis 25:24–26", { note: "twins" }),
  rel("jacob-israel-2", "spouse", "leah-2", "Genesis 29:23"),
  rel("jacob-israel-2", "spouse", "rachel-2", "Genesis 29:28"),
  rel("jacob-israel-2", "spouse", "bilhah-2", "Genesis 30:4", { note: "Rachel's maid, given to Jacob" }),
  rel("jacob-israel-2", "spouse", "zilpah-2", "Genesis 30:9", { note: "Leah's maid, given to Jacob" }),
  rel("jacob-israel-2", "parent", "judah-2", "Genesis 35:22–23"),
  rel("leah-2", "parent", "judah-2", "Genesis 35:22–23"),
  rel("jacob-israel-2", "parent", "dinah-2", "Genesis 46:15"),
  rel("leah-2", "parent", "dinah-2", "Genesis 46:15"),
  rel("jacob-israel-2", "parent", "joseph-2", "Genesis 35:22–24"),
  rel("rachel-2", "parent", "joseph-2", "Genesis 35:22–24"),
  rel("jacob-israel-2", "parent", "benjamin-2", "Genesis 35:22–24"),
  rel("rachel-2", "parent", "benjamin-2", "Genesis 35:22–24"),
  // Moses' family
  rel("jochebed-3", "parent", "moses", "Exodus 6:20"),
  rel("jochebed-3", "parent", "aaron", "Exodus 6:20"),
  rel("jochebed-3", "parent", "miriam", "Numbers 26:59"),
  rel("aaron", "sibling", "moses", "Exodus 4:14"),
  rel("miriam", "sibling", "aaron", "Exodus 15:20"),
  rel("miriam", "sibling", "moses", "Numbers 26:59"),
  rel("pharaoh-s-daughter-3", "other", "moses", "Exodus 2:10", { roles: ["Adoptive mother", "Adopted son"] }),
  rel("jethro-reuel-3", "parent", "zipporah-3", "Exodus 2:18–21"),
  rel("moses", "spouse", "zipporah-3", "Exodus 2:21"),
  rel("aaron", "parent", "nadab-and-abihu-4", "Exodus 6:23"),
  rel("aaron", "parent", "eleazar-4", "Exodus 6:23"),
  rel("eleazar-4", "parent", "phinehas-4", "Exodus 6:25"),
  // David's family
  rel("saul-6", "parent", "jonathan-6", "1 Samuel 14:49"),
  rel("saul-6", "parent", "michal-6", "1 Samuel 14:49"),
  rel("jonathan-6", "sibling", "michal-6", "1 Samuel 14:49"),
  rel("david-6", "other", "jonathan-6", "1 Samuel 18:3", { roles: ["Covenant friend", "Covenant friend"] }),
  rel("david-6", "spouse", "michal-6", "1 Samuel 18:27"),
  rel("david-6", "spouse", "abigail-6", "1 Samuel 25:42"),
  rel("david-6", "spouse", "bathsheba-6", "2 Samuel 11:27"),
  rel("uriah-the-hittite-6", "spouse", "bathsheba-6", "2 Samuel 11:3"),
  rel("david-6", "parent", "absalom-6", "2 Samuel 3:3"),
  rel("david-6", "parent", "tamar-6", "2 Samuel 13:1"),
  rel("absalom-6", "sibling", "tamar-6", "2 Samuel 13:1"),
  rel("david-6", "parent", "solomon-6", "2 Samuel 12:24"),
  rel("bathsheba-6", "parent", "solomon-6", "2 Samuel 12:24"),
  rel("david-6", "other", "joab-6", "1 Chronicles 2:13–16", { roles: ["Uncle", "Nephew"], note: "Joab is a son of David's sister Zeruiah" }),
  // Jesus' family, and John the Baptist's
  rel("joseph-10", "spouse", "mary", "Matthew 1:16"),
  rel("mary", "parent", "jesus-christ", "Matthew 1:16"),
  rel("joseph-10", "other", "jesus-christ", "Luke 3:23", {
    roles: ["Foster father", "Foster son"],
    basis: "tradition",
    note: "Scripture calls Joseph Mary's husband, and Luke says people supposed Jesus to be his son. The Church honours him as Jesus' foster father: a father in care and authority, not by blood, for Jesus was conceived by the Holy Spirit (Matthew 1:20)",
  }),
  rel("zechariah-10", "spouse", "elizabeth-10", "Luke 1:5"),
  rel("zechariah-10", "parent", "john-the-baptist-10", "Luke 1:13"),
  rel("elizabeth-10", "parent", "john-the-baptist-10", "Luke 1:57–60"),
  rel("mary", "other", "elizabeth-10", "Luke 1:36", { roles: ["Kinswoman", "Kinswoman"], basis: "uncertain", note: "Luke calls them kin; the exact relationship is not stated" }),
  rel("jesus-christ", "other", "james-the-brother-of-the-lord-11", "Galatians 1:19", {
    roles: ["Relative", "Relative"],
    basis: "uncertain",
    note: "Paul calls him “the brother of the Lord”. The Church teaches that Mary had no other children, so such “brothers” are close relatives; the exact kinship is not known (CCC 500)",
  }),
  // Jesus and the Twelve
  rel("jesus-christ", "disciple", "peter", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "andrew-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "james-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "john-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "matthew-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "thomas-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "judas-iscariot-10", "Matthew 10:2–4", { note: "one of the Twelve" }),
  rel("jesus-christ", "disciple", "matthias", "Acts 1:26", { note: "numbered with the eleven apostles after the Ascension" }),
  rel("peter", "sibling", "andrew-10", "Matthew 4:18"),
  rel("james-10", "sibling", "john-10", "Matthew 4:21", { note: "sons of Zebedee" }),
  rel("james-son-of-zebedee-11", "sibling", "john-son-of-zebedee-11", "Matthew 4:21"),
  // Elsewhere in the story
  rel("adam-and-eve-1", "parent", "cain-and-abel-1", "Genesis 4:1–2"),
  rel("noah-1", "parent", "shem-ham-and-japheth-1", "Genesis 6:10"),
  rel("naomi-5", "other", "ruth-5", "Ruth 1:4–8", { roles: ["Mother-in-law", "Daughter-in-law"] }),
  rel("boaz-5", "spouse", "ruth-5", "Ruth 4:13"),
  rel("ruth-5", "other", "david-6", "Ruth 4:13–17", { roles: ["Great-grandmother", "Great-grandson"] }),
  rel("hannah-6", "parent", "samuel-6", "1 Samuel 1:20"),
  rel("jephthah-5", "parent", "jephthah-s-daughter-5", "Judges 11:34"),
  rel("solomon-6", "parent", "rehoboam-7", "1 Kings 11:43"),
  rel("omri-7", "parent", "ahab-7", "1 Kings 16:28"),
  rel("ahab-7", "spouse", "jezebel-7", "1 Kings 16:31"),
  rel("elijah-7", "disciple", "elisha-7", "1 Kings 19:19–21"),
  rel("hezekiah-7", "parent", "manasseh-7", "2 Kings 20:21"),
  rel("martha-and-mary-of-bethany-10", "sibling", "lazarus-10", "John 11:1–2"),
  rel("paul", "other", "andronicus-and-junia-11", "Romans 16:7", { roles: ["Kinsman", "Kinsfolk"], basis: "uncertain", note: "the word may mean relatives or fellow Jews" }),
];

/**
 * Small diagrams, one family or circle each. Rows are generations; "at" is the column a member is centred on, so a child
 * stands under its parents. Every line drawn is one of the relations above. "also" are members related in words beside
 * the diagram but not drawn, where drawing them would cross the lines that matter.
 */
export type FamilyMember = { id: string; at: number; sub?: string };
const m = (id: string, at: number, sub?: string): FamilyMember => ({ id, at, ...(sub ? { sub } : {}) });
export const families: { id: string; title: string; summary: string; lead: string; rows: FamilyMember[][]; also?: string[] }[] = [
  {
    id: "family-abraham",
    title: "Abraham's family",
    summary: "Four generations of the patriarchs: Abraham, Isaac, Jacob, and Jacob's children, who became the tribes of Israel.",
    lead: "abraham-abram-2",
    rows: [
      [m("lot-2", 0), m("hagar-2", 1), m("abraham-abram-2", 2), m("sarah-sarai-2", 3)],
      [m("ishmael-2", 1.5), m("isaac-2", 2.5), m("rebekah-2", 3.5)],
      [m("esau-2", 1.5), m("leah-2", 2.5), m("jacob-israel-2", 3.5), m("rachel-2", 4.5)],
      [m("judah-2", 2), m("dinah-2", 3), m("joseph-2", 4), m("benjamin-2", 5)],
    ],
    also: ["bilhah-2", "zilpah-2"],
  },
  {
    id: "family-moses",
    title: "Moses and his family",
    summary: "Moses, his brother and sister, the women who saved him, and Aaron's priestly line.",
    lead: "moses",
    rows: [
      [m("jethro-reuel-3", 0), m("pharaoh-s-daughter-3", 1), m("jochebed-3", 2)],
      [m("zipporah-3", 0), m("moses", 1), m("aaron", 2), m("miriam", 3)],
      [m("nadab-and-abihu-4", 1.5), m("eleazar-4", 2.5)],
      [m("phinehas-4", 2.5)],
    ],
  },
  {
    id: "family-david",
    title: "David's family",
    summary: "Saul's children, David's wives and children, and his nephew Joab.",
    lead: "david-6",
    rows: [
      [m("saul-6", 0.5)],
      [m("jonathan-6", 0), m("michal-6", 1), m("david-6", 2), m("bathsheba-6", 3), m("uriah-the-hittite-6", 4), m("abigail-6", 5)],
      [m("absalom-6", 1), m("tamar-6", 2), m("solomon-6", 3.5)],
    ],
    also: ["joab-6"],
  },
  {
    id: "family-jesus",
    title: "Jesus' family",
    summary: "Mary and Joseph, and Mary's kinswoman Elizabeth, with Zechariah and their son John the Baptist.",
    lead: "jesus-christ",
    rows: [
      [m("joseph-10", 0), m("mary", 1), m("elizabeth-10", 2), m("zechariah-10", 3)],
      [m("jesus-christ", 1, "Son of Mary"), m("john-the-baptist-10", 2.5)],
    ],
  },
  {
    id: "family-twelve",
    title: "Jesus and the apostles",
    summary: "Those of the Twelve named in Biblical People, and Matthias, chosen after the Ascension.",
    lead: "jesus-christ",
    rows: [
      [m("peter", 0, "Apostle"), m("andrew-10", 1, "Apostle"), m("james-10", 2, "Son of Zebedee"), m("john-10", 3, "Son of Zebedee")],
      [m("jesus-christ", 1.5, "The Teacher")],
      [m("matthew-10", 0, "Apostle"), m("thomas-10", 1, "Apostle"), m("judas-iscariot-10", 2, "Apostle"), m("matthias", 3, "Chosen after the Ascension")],
    ],
  },
];

/** The others related to one directory entry, with the role from this entry's side ("Parent", "Child", "Uncle"…). */
export function relationsOf(id: string) {
  const out: { other: string; name?: string; role: string; ref: string; url?: string; note?: string; basis: RelationBasis; who?: string }[] = [];
  for (const r of relations) {
    const [f, t] = [entryOf(r.from), entryOf(r.to)];
    if ((f !== id && t !== id) || f === t) continue;
    const mine = f === id;
    const me = mine ? r.from : r.to;
    const them = mine ? r.to : r.from;
    const role =
      r.type === "parent"
        ? mine
          ? "Child"
          : "Parent"
        : r.type === "spouse"
          ? "Spouse"
          : r.type === "sibling"
            ? "Sibling"
            : r.type === "disciple"
              ? mine
                ? "Disciple"
                : "Teacher"
              : mine
                ? r.roles![1]
                : r.roles![0];
    const item = { other: entryOf(them), name: individuals[them]?.name, role, ref: r.ref, url: passageUrl(r.ref), note: r.note, basis: r.basis ?? "scripture", who: individuals[me]?.name };
    // One line for the same person, role and passage, naming each member of a group it concerns ("Andrew, James, John").
    const same = out.find((o) => o.other === item.other && o.name === item.name && o.role === item.role && o.ref === item.ref);
    if (same && item.who) same.who = same.who ? `${same.who}, ${item.who}` : item.who;
    else out.push(item);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Next steps: Biblical Connections stops whose passage lies in a given book (and, when given, chapter). The link rests
// only on where the passage is found, so it is stated that way ("Exodus 12:1–14, on the path of The Eucharist").

/**
 * The books, chapters and (where given) verses a reference names: "Exodus 19–24" → exodus 19 to 24; "Genesis 15; 17" →
 * genesis 15 and 17; "Luke 22:14–20" → luke 22, verses 14 to 20; "Genesis 11:27–25:11" → genesis 11 to 25.
 */
type Span = { book: string; from: number; to: number; verses?: [number, number] };
export function refsOf(ref: string): Span[] {
  const out: Span[] = [];
  let book: string | undefined;
  for (const part of ref.split(/;|,(?=\s*[1-3]?\s?[A-Z])/)) {
    const m = part.trim().match(/^((?:[1-3] )?[A-Za-z][A-Za-z ]*?)?\s*(\d+)(?::(\d+)(?:[–-](\d+)(:\d+)?)?|[–-](\d+))?/);
    if (!m) continue;
    if (m[1]) book = byName.get(m[1].trim().toLowerCase())?.slug;
    if (!book) continue;
    const chapter = Number(m[2]);
    if (m[5])
      out.push({ book, from: chapter, to: Number(m[4]) }); // "11:27–25:11": chapters 11 to 25
    else if (m[3]) out.push({ book, from: chapter, to: chapter, verses: [Number(m[3]), Number(m[4] ?? m[3])] });
    else out.push({ book, from: chapter, to: Number(m[6] ?? chapter) });
  }
  return out;
}
/** Whether a passage falls within a span: same book and chapter, and overlapping verses where both give them. */
const within = (r: Span, a: Span) => r.book === a.book && r.from >= a.from && r.from <= a.to && (!r.verses || !a.verses || (r.verses[0] <= a.verses[1] && a.verses[0] <= r.verses[1]));
export type NextStep = { href: string; label: string; note: string; glyph: string };
/** How a person is named in running text: "Moses", "Mary" (from "Mary, the mother of Jesus"), "Judas the Galilean". */
const textName = (name: string) =>
  name
    .replace(/ \(.*\)$/, "")
    .split(",")[0]
    .trim();
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/**
 * At most `limit` stops, one per theme, whose own title or text names this person: the whole name, not inside a
 * reference ("James 2:24"), and not the start of another person's name ("Mary Magdalene").
 */
export function connectionsNaming(personId: string, limit = 2): NextStep[] {
  const p = people.find((x) => x.id === personId);
  if (!p || personId === "jesus-christ") return [];
  const key = textName(p.name);
  // Two people known by the same short name ("James") cannot be told apart in running text: no next step by name.
  if (people.some((x) => x.id !== p.id && textName(x.name) === key)) return [];
  // Nor can a person who shares a book's name ("Matthew", "Isaiah"): in the text the name usually means the book.
  if (byName.has(key.toLowerCase())) return [];
  const longer = people
    .map((x) => textName(x.name))
    .filter((k) => k.startsWith(`${key} `))
    .map((k) => escape(k.slice(key.length)));
  const word = new RegExp(`\\b${escape(key)}\\b(?!\\s*\\d)${longer.map((r) => `(?!${r})`).join("")}`);
  const out: NextStep[] = [];
  for (const th of themes) {
    if (out.length >= limit) break;
    const n = th.stops.findIndex((s) => word.test(`${s.title} ${s.text}`));
    if (n >= 0) out.push({ href: `${EXPLORER_HREF}/connections#${th.id}-stop-${n + 1}`, label: th.stops[n].title, note: `On the path of ${th.title}`, glyph: "link" });
  }
  return out;
}
/** At most `limit` stops, one per theme (and no title twice), whose passage lies in these books, or in these chapters. */
export function connectionsIn(where: { books?: string[]; at?: Span[] }, limit = 2): NextStep[] {
  const out: NextStep[] = [];
  for (const th of themes) {
    if (out.length >= limit) break;
    const n = th.stops.findIndex((s) => {
      if (!s.passage || out.some((o) => o.label === s.title || o.note.startsWith(`${s.passage},`))) return false;
      const r = refsOf(s.passage)[0];
      return r && (where.at ? where.at.some((a) => within(r, a)) : (where.books ?? []).includes(r.book));
    });
    if (n >= 0) out.push({ href: `${EXPLORER_HREF}/connections#${th.id}-stop-${n + 1}`, label: th.stops[n].title, note: `${th.stops[n].passage}, on the path of ${th.title}`, glyph: "link" });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Books: related books are those told in the same era (a relationship the book introductions already state).

export const relatedBooks = (b: BibleBook) => books.filter((x) => x.slug !== b.slug && x.eras.some((e) => b.eras.some((f) => f.era === e.era))).map((x) => x.slug);

// ---------------------------------------------------------------------------------------------------------------
// What each mode hands to the browser: plain, serializable data, built here at build time.

const note = (title: string) => {
  const n = overview.howToRead.find((x) => x.title === title);
  if (!n) throw new Error(`Bible Explorer: no reading note "${title}"`);
  return n;
};
/** The overview's own notes on reading the story, shown beside the timeline and the covenants. */
export const readingNotes = {
  setting: note("When a story is set, and when it was written"),
  ownSetting: note("Read it in its own setting first"),
  israel: note("The story of Israel"),
};
export { covenantNote, HOW_WE_GOT_HREF, SH_HREF };

export type EraView = ReturnType<typeof eraViews>[number];
export const eraViews = () =>
  publishedEras.map((e) => ({
    id: `era-${e.number}`,
    number: e.number,
    title: e.title,
    short: e.short,
    told: e.told,
    when: e.when,
    intro: plainText(e.intro[0]),
    href: eraHref(e),
    art: artFor("era", e.slug),
    mark: eraMarks[e.number],
    people: e.people.slice(0, 8).map((p) => ({ name: p.name, href: `${EXPLORER_HREF}/people#${personIdOf(e.number, p.name)}` })),
    peopleCount: e.people.length,
    sections: e.sections.map((s) => ({ title: s.title, href: `${eraHref(e)}#${s.id}` })),
    readings: e.readings.slice(0, 5).map((r) => ({ passage: r.passage, url: r.url, why: r.why })),
    books: books.filter((b) => b.eras.some((x) => x.era === e.number)).map((b) => ({ name: b.name, href: `${EXPLORER_HREF}/books#${b.slug}` })),
    covenants: covenantThread
      .filter((c) => c.era === e.number)
      .map((c) => ({ title: c.title, symbol: covenantDetails[c.title].symbol, promise: covenantDetails[c.title].promise, href: `${EXPLORER_HREF}/covenants#covenant-${covenantId(c.title)}` })),
    toward: e.leads.nt.map(plainText),
    tradition: e.leads.tradition.map(plainText),
    deeper: e.deeper.topics,
    continues: eraContinues[e.number] ?? [],
    // Biblical Connections stops at this era's own readings (in books told in this era).
    next: connectionsIn({ at: e.readings.flatMap((r) => refsOf(r.passage)).filter((s) => books.some((b) => b.slug === s.book && b.eras.some((x) => x.era === e.number))) }),
  }));

export type BookView = ReturnType<typeof bookViews>[number];
export const bookViews = () =>
  books.map((b) => ({
    slug: b.slug,
    name: b.name,
    number: b.number,
    testament: b.testament,
    group: b.group,
    deutero: b.deutero ?? false,
    alsoCalled: b.alsoCalled,
    chapters: b.chapters,
    short: b.short,
    glance: b.glance,
    authorship: plainText(b.authorship[0]),
    setting: plainText(b.setting[0]),
    catholic: plainText(b.catholic[0]),
    keyPassages: b.keyPassages.slice(0, 3).map((k) => ({ ref: k.ref, why: k.why, url: `https://bible.usccb.org/bible/${b.usccb}/${k.chapter}` })),
    eras: b.eras.map((x) => {
      const e = publishedEras[x.era - 1];
      return { number: e.number, title: e.title, symbol: eraMarks[e.number].symbol, href: x.section ? `${eraHref(e)}#${x.section}` : eraHref(e) };
    }),
    people: people
      .filter((p) => p.books.includes(b.slug))
      .slice(0, 8)
      .map((p) => ({ id: p.id, name: p.name })),
    related: relatedBooks(b)
      .slice(0, 6)
      .map((s) => ({ slug: s, name: findBook(s)!.name })),
    // A covenant this book tells, and Biblical Connections stops at passages in this book.
    next: [
      ...covenants
        .filter((c) => refsOf(c.passage).some((r) => r.book === b.slug))
        .slice(0, 1)
        .map((c) => ({ href: `${EXPLORER_HREF}/covenants#${c.id}`, label: c.title, note: "A covenant this book tells", glyph: c.symbol })),
      ...connectionsIn({ books: [b.slug] }),
    ].slice(0, 3),
    href: bookHref(b),
  }));
// The shelves are the Scripture section's own groups, so the whole app groups the books one way: Paul's thirteen letters,
// then Hebrews with the Catholic Letters. Hebrews names no author, and its introduction explains how it came to be
// counted among Paul's letters without the Church defining who wrote it.
export const shelves = groups.map((g) => ({
  id: g.id,
  title: g.title,
  testament: g.testament,
  intro: g.intro,
  books: books.filter((b) => b.group === g.id).map((b) => b.slug),
}));

// ---------------------------------------------------------------------------------------------------------------
// Entry points on topic pages: a topic that a theme leads to points back to that theme's path through the Bible.
export const themeForTopic: Record<string, { id: string; title: string }> = Object.fromEntries(
  themes.flatMap((t) => t.teaching.map((l) => [l.href.replace("/topic/", ""), { id: t.id, title: t.title }] as const)),
);
