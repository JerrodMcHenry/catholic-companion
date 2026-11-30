// Liturgical Bible Study (DL6B): one study per Sunday Lectionary reading set, keyed so that it returns every three years.
// The calendar (public/liturgy) decides which set a date uses; these files add only what the calendar does not have:
// a short original framing (theme, question, invitation), Catechism links, existing topics, and outside commentary
// verified against these exact readings. Plan and decisions: docs/liturgical-bible-study-plan.md; verification:
// docs/evidence/dl6b-bible-study.md; checks: scripts/checks/bible-study.mjs. Data only: no page uses it yet (DL6C).
//
// Identity: a study id is "L" + the Lectionary number, plus "-A", "-B" or "-C" only where the same number carries
// different readings in different years (17 Holy Family, 21 Baptism, 38 Palm Sunday, 41 Easter Vigil, 42 Easter
// Sunday, 58 Ascension, 63 Pentecost Day, 614 Transfiguration). `readings` is copied exactly from a verified source:
// a USCCB-matched calendar date (`verifiedOn`), or, for 13 Ordinary Time sets that do not fall on a verified date in
// 2025–2028, a dated USCCB readings page or the published Lectionary tables (`readingsSource`).
import { adventChristmas } from "./advent-christmas";
import { lentTriduum } from "./lent-triduum";
import { easterTime } from "./easter";
import { ordinaryTime } from "./ordinary-time";

export type Cycle = "A" | "B" | "C";
export type GospelBook = "matthew" | "mark" | "luke" | "john";
export type StudySeason = "advent" | "christmas" | "lent" | "triduum" | "easter" | "ordinary";
/** Commentary verified for these readings: the page lists the same Gospel, and (sermons) names the celebration. */
export type StudyLink = { kind: "written" | "video"; title: string; source: string; href: string };

export type BibleStudy = {
  id: string;
  lectionary: string; // Lectionary for Mass number (USCCB)
  cycle: Cycle | null; // null: the same readings every year
  mass?: string; // For celebrations with several Masses: the calendar's Mass label
  celebration: string; // Calendar celebration id
  title: string;
  season: StudySeason;
  readings: string; // References only, exactly as verified (never the text)
  verifiedOn: string | null; // A USCCB-verified calendar date (or the dated USCCB page) with these readings
  readingsSource?: { kind: "usccb-page" | "lectionary-table"; href: string }; // When not from the calendar
  gospel: { book: GospelBook; chapter: number } | null; // For the Catena Aurea and the NABRE notes; null when the readings vary
  theme: string; // Original (Catholic Companion), for review
  question: string; // Original
  live: string; // Original
  catechism: { paragraphs: string; url: string }[];
  topics: string[];
  commentary: StudyLink[];
  note?: string; // Alternative readings or forms, scrutinies, regional practice
};

export const bibleStudies: BibleStudy[] = [...adventChristmas, ...lentTriduum, ...easterTime, ...ordinaryTime];

/** Shared by every study in a season (original, for review). */
export const studySeasons = {
  advent: {
    title: "Advent",
    intro: "Advent prepares for Christ's coming: his return in glory and his birth at Christmas. The readings move from watchfulness, to John the Baptist's call to conversion, to Mary and Joseph's yes.",
    questions: ["What is God promising in today's first reading, and how does the Gospel fulfill it?", "What is one way I can prepare room for Christ this week?"],
  },
  christmas: {
    title: "Christmas Time",
    intro: "Christmas Time celebrates God made man: his birth, his family, his manifestation to the nations and his baptism. The readings invite wonder and gratitude.",
    questions: ["What does this celebration reveal about who Jesus is?", "How can the joy of this feast continue in my ordinary days?"],
  },
  lent: {
    title: "Lent",
    intro: "Lent prepares for Easter through prayer, fasting and almsgiving. The Sundays move from the temptation in the desert and the Transfiguration to three great Gospels of conversion, and, in Year A, to the readings used with those preparing for Baptism.",
    questions: ["What is God asking me to turn away from, and to turn toward, this Lent?", "How do these readings prepare me for Easter?"],
  },
  triduum: {
    title: "The Paschal Triduum",
    intro: "From the evening of Holy Thursday to Easter Sunday, the Church celebrates one great feast: Christ's Passover from death to life.",
    questions: ["What does this celebration reveal about how far God's love goes?", "How can I enter more deeply into these days?"],
  },
  easter: {
    title: "Easter Time",
    intro: "For fifty days the Church celebrates the Resurrection. The readings follow the early Church in the Acts of the Apostles, the risen Lord's appearances, and Jesus' promise of the Holy Spirit.",
    questions: ["How do these readings show the risen Christ at work in his Church?", "Where do I see signs of new life this week?"],
  },
  ordinary: {
    title: "Ordinary Time",
    intro: "Ordinary Time follows Jesus' ministry through one Gospel each year: Matthew in Year A, Mark in Year B and Luke in Year C (with John at times). The readings teach how to live as his disciples.",
    questions: ["What does this Gospel teach me about following Jesus?", "How does the first reading prepare for the Gospel?"],
  },
} as const;

/** Lectionary sets and celebrations deliberately without a Sunday study, and why. The calendar and Today still
 *  give their readings and links. */
export const notStudied = [
  { lectionary: "19", title: "Second Sunday after Christmas", reason: "Not celebrated in the United States: the Epiphany is always kept on the Sunday between 2 and 8 January." },
  { lectionary: "219", title: "Ash Wednesday", reason: "A weekday; no original weekday studies (the Lent studies begin with the First Sunday)." },
  { lectionary: "260", title: "Chrism Mass (Holy Thursday)", reason: "A diocesan Mass celebrated by the bishop; the study for Holy Thursday covers the Evening Mass of the Lord's Supper." },
  { lectionary: "170–172", title: "The Most Sacred Heart of Jesus", reason: "Always a Friday; it never replaces a Sunday." },
  { lectionary: "543", title: "St. Joseph, Spouse of the Blessed Virgin Mary", reason: "When March 19 falls on a Sunday of Lent it is transferred, so it never replaces a Sunday." },
  { lectionary: "545", title: "The Annunciation of the Lord", reason: "Never kept on a Sunday of Lent or in Holy Week or the Easter Octave; it is transferred." },
  { lectionary: "689", title: "The Immaculate Conception", reason: "When December 8 falls on a Sunday of Advent it is transferred in the United States, so it never replaces a Sunday." },
];

/** General resources for every study (registry ids): labelled as general, never as commentary on a particular Sunday. */
export const studyGeneral = {
  free: ["usccb-daily-readings", "hahn-sunday-bible-reflections", "wof-sunday-sermons", "catena-aurea-isidore", "guide-usccb-lectio-divina"],
  paid: ["catholic-productions-mass-readings-explained"],
};

/** The Catena Aurea (Oxford translation, 1841–45) on isidore.co, English-only pages, by Gospel and chapter.
 *  Large pages: Matthew 3.4 MB, Luke 1.8 MB, John 1.4 MB, Mark 1.3 MB (measured 2026-11-30). */
export const catenaUrl = (g: NonNullable<BibleStudy["gospel"]>) =>
  `https://isidore.co/aquinas/english/CA${g.book[0].toUpperCase()}${g.book.slice(1)}.htm#${g.chapter}`;
export const catenaSize: Record<GospelBook, string> = { matthew: "3.4 MB", mark: "1.3 MB", luke: "1.8 MB", john: "1.4 MB" };
