// Liturgical Bible Study (DL6C): which study a calendar day uses, how studies are grouped for browsing, and the
// official Scripture links for a set of reading references. Pure functions only (no fetch, no storage), shared by the
// build step (scripts/bible-study/build-data.mjs), the hub's browser islands and the checks. The calendar stays the
// authority for dates: this file only maps a day's Lectionary numbers (public/liturgy) to study ids.
import { sundayOnOrAfter, type CalendarDay } from "./liturgical-day.ts";

export type Cycle = "A" | "B" | "C";
export type BrowseGroup = "advent" | "christmas" | "lent" | "holy-week" | "easter" | "ordinary";
/** One line per study in public/bible-study/index.json: enough to select and list studies, nothing more. */
export type StudyIndexEntry = { id: string; lectionary: string; cycle: Cycle | null; mass?: string; celebration: string; season: string; group: BrowseGroup; file: string; title: string };

/** The data file that holds a study: one per season, with Ordinary Time split by year (the only large season). */
export const studyFile = (s: { season: string; cycle: Cycle | null }) =>
  s.season === "ordinary" ? `ordinary-${s.cycle ? s.cycle.toLowerCase() : "solemnities"}` : s.season;

export const BROWSE_GROUPS: { id: BrowseGroup; label: string }[] = [
  { id: "advent", label: "Advent" },
  { id: "christmas", label: "Christmas Time" },
  { id: "lent", label: "Lent" },
  { id: "holy-week", label: "Holy Week and the Paschal Triduum" },
  { id: "easter", label: "Easter Time and Pentecost" },
  { id: "ordinary", label: "Ordinary Time and solemnities" },
];

/** Palm Sunday (38) and the Triduum (39–41) are browsed together; Easter Sunday (42) opens Easter Time. */
export function browseGroupOf(s: { lectionary: string; season: string }): BrowseGroup {
  if (["38", "39", "40", "41"].includes(s.lectionary)) return "holy-week";
  return s.season === "triduum" ? "holy-week" : (s.season as BrowseGroup);
}

/** The Sunday cycle of a date's liturgical year (the year begins on the First Sunday of Advent, the Sunday on or
 *  after 27 November): 2026 is Year A, 2027 Year B, 2028 Year C. */
export function cycleOf(date: string): Cycle {
  const y = Number(date.slice(0, 4));
  const ly = date >= sundayOnOrAfter(`${y}-11-27`) ? y + 1 : y;
  return (["C", "A", "B"] as const)[ly % 3];
}

/** The Sunday a "This Sunday" view shows: today if it is Sunday, otherwise the coming Sunday. */
export const targetSunday = (today: string) => sundayOnOrAfter(today);

/** The Lectionary set a Mass belongs to: Palm Sunday lists 37 (procession) and 38 (Mass); All Souls lists the
 *  Masses for the Dead with 668; the Pentecost Extended Vigil has no number of its own and uses the Vigil (62). */
export function primaryLectionary(m: { label: string | null; lectionary: string[] }): string | null {
  if (m.label === "Extended Vigil") return "62";
  if (m.lectionary.includes("38")) return "38";
  if (m.lectionary.includes("668")) return "668";
  return m.lectionary.find(Boolean) ?? null;
}

/** The only alternatives that replace a whole reading set: the Year A Lent readings used with the scrutinies.
 *  (Easter Sunday's other Gospels replace the Gospel only; each study's note names them.) */
export const SCRUTINY_SETS = ["28", "31", "34"];

export type StudyOption = {
  key: string;
  label: string; // "Mass during the Day", "Provinces keeping the Ascension today", "Year A readings (scrutinies)"
  kind: "readings" | "mass" | "region" | "scrutiny";
  studyId: string | null; // null: no study for this Mass (explained in the view)
  celebrationId: string;
  celebrationTitle: string;
  massLabel: string | null;
};

const MASS_LABEL: Record<string, string> = {
  Vigil: "Vigil Mass",
  Night: "Mass during the Night",
  Dawn: "Mass at Dawn",
  Day: "Mass during the Day",
  "Extended Vigil": "Extended Vigil",
  "Easter Vigil": "Easter Vigil",
  "Evening Mass of the Lord's Supper": "Evening Mass of the Lord's Supper",
  Morning: "Morning Mass",
};
const REGION_LABEL = {
  "ascension-thursday": "Provinces that kept the Ascension on Thursday",
  "ascension-sunday": "Provinces that keep the Ascension on Sunday",
} as const;

export function findStudy(index: StudyIndexEntry[], lect: string, cycle: Cycle, massLabel: string | null): StudyIndexEntry | null {
  let hits = index.filter((s) => s.lectionary === lect);
  if (hits.length > 1) hits = hits.filter((s) => !s.cycle || s.cycle === cycle);
  if (hits.length > 1) hits = hits.filter((s) => !s.mass || s.mass === massLabel || (lect === "62" && massLabel === "Extended Vigil"));
  return hits[0] ?? null;
}

/** Every study a day offers, in the calendar's own order: each region, each Mass, and the scrutiny alternative. */
export function studyOptions(day: CalendarDay, index: StudyIndexEntry[]): StudyOption[] {
  const groups = day.regional
    ? day.regional.map((r) => ({ c: r.celebration, masses: r.masses, region: r.region as keyof typeof REGION_LABEL }))
    : [{ c: day.celebration, masses: day.masses, region: null }];
  const out: StudyOption[] = [];
  for (const g of groups) {
    const masses = g.masses.filter((m) => m.label !== "Chrism Mass");
    for (const m of masses) {
      const lect = primaryLectionary(m);
      const study = lect ? findStudy(index, lect, day.sundayCycle, m.label) : null;
      const base = { celebrationId: g.c.id, celebrationTitle: g.c.title, massLabel: m.label };
      const label = [g.region ? REGION_LABEL[g.region] : null, m.label && masses.length > 1 ? MASS_LABEL[m.label] ?? m.label : null].filter(Boolean).join(": ") || "The readings of the day";
      out.push({ key: `${g.region ?? ""}|${m.label ?? ""}|${lect}`, label, kind: g.region ? "region" : masses.length > 1 ? "mass" : "readings", studyId: study?.id ?? null, ...base });
      for (const alt of m.lectionary.filter((l) => l !== lect && SCRUTINY_SETS.includes(l))) {
        const s = findStudy(index, alt, "A", null);
        out.push({ key: `${g.region ?? ""}|${m.label ?? ""}|${alt}`, label: "Year A readings, used with the scrutinies", kind: "scrutiny", studyId: s?.id ?? null, ...base });
      }
    }
  }
  return out;
}

/** The option shown first: the Mass during the Day where a celebration has several Masses, otherwise the first. */
export const defaultOption = (options: StudyOption[]) => options.find((o) => o.massLabel === "Day") ?? options[0] ?? null;

// Official Scripture links (USCCB New American Bible, chapter pages with the translation's own notes). Book
// abbreviations are those used in the Lectionary references; slugs verified on bible.usccb.org (2026-11-30).
const BOOKS: Record<string, [string, string]> = {
  Gn: ["genesis", "Genesis"], Ex: ["exodus", "Exodus"], Lv: ["leviticus", "Leviticus"], Nm: ["numbers", "Numbers"], Dt: ["deuteronomy", "Deuteronomy"],
  Jos: ["joshua", "Joshua"], "1 Sm": ["1samuel", "1 Samuel"], "2 Sm": ["2samuel", "2 Samuel"], "1 Kgs": ["1kings", "1 Kings"], "2 Kgs": ["2kings", "2 Kings"],
  "1 Chr": ["1chronicles", "1 Chronicles"], "2 Chr": ["2chronicles", "2 Chronicles"], Neh: ["nehemiah", "Nehemiah"], "2 Mc": ["2maccabees", "2 Maccabees"],
  Jb: ["job", "Job"], Prv: ["proverbs", "Proverbs"], Eccl: ["ecclesiastes", "Ecclesiastes"], Wis: ["wisdom", "Wisdom"], Sir: ["sirach", "Sirach"],
  Is: ["isaiah", "Isaiah"], Jer: ["jeremiah", "Jeremiah"], Bar: ["baruch", "Baruch"], Ez: ["ezekiel", "Ezekiel"], Dn: ["daniel", "Daniel"],
  Hos: ["hosea", "Hosea"], Jl: ["joel", "Joel"], Am: ["amos", "Amos"], Jon: ["jonah", "Jonah"], Mi: ["micah", "Micah"], Hb: ["habakkuk", "Habakkuk"],
  Zep: ["zephaniah", "Zephaniah"], Zec: ["zechariah", "Zechariah"], Mal: ["malachi", "Malachi"],
  Mt: ["matthew", "Matthew"], Mk: ["mark", "Mark"], Lk: ["luke", "Luke"], Jn: ["john", "John"], Acts: ["acts", "Acts"], Rom: ["romans", "Romans"],
  "1 Cor": ["1corinthians", "1 Corinthians"], "2 Cor": ["2corinthians", "2 Corinthians"], Gal: ["galatians", "Galatians"], Eph: ["ephesians", "Ephesians"],
  Phil: ["philippians", "Philippians"], Col: ["colossians", "Colossians"], "1 Thes": ["1thessalonians", "1 Thessalonians"], "2 Thes": ["2thessalonians", "2 Thessalonians"],
  "1 Tm": ["1timothy", "1 Timothy"], "2 Tm": ["2timothy", "2 Timothy"], Ti: ["titus", "Titus"], Phlm: ["philemon", "Philemon"], Heb: ["hebrews", "Hebrews"],
  Jas: ["james", "James"], "1 Pt": ["1peter", "1 Peter"], "2 Pt": ["2peter", "2 Peter"], "1 Jn": ["1john", "1 John"], Rv: ["revelation", "Revelation"],
};
const BOOK_RE = new RegExp(`(?:^|[/;]\\s*|\\bor,?\\s+(?:(?:for|in) Year [ABC],\\s+|at an afternoon or evening Mass,\\s+)?)(${Object.keys(BOOKS).sort((a, b) => b.length - a.length).map((k) => k.replace(/ /g, " ")).join("|")})\\.?\\s*(\\d+)(?=:|[\\s,-]|$)`, "g");

export type ScriptureLink = { label: string; href: string };
/** One link per book and chapter cited (first verse's chapter), in the order of the references, without duplicates.
 *  Philemon has a single chapter. Unknown book abbreviations are skipped (the check reports them). */
export function scriptureLinks(refs: string): ScriptureLink[] {
  const out: ScriptureLink[] = [];
  for (const m of refs.matchAll(BOOK_RE)) {
    const [slug, name] = BOOKS[m[1]];
    const chapter = m[1] === "Phlm" ? 1 : Number(m[2]);
    const href = `https://bible.usccb.org/bible/${slug}/${chapter}`;
    if (!out.some((l) => l.href === href)) out.push({ label: m[1] === "Phlm" ? name : `${name} ${chapter}`, href });
  }
  return out;
}
