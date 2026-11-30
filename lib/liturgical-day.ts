// Resolves a civil date to its liturgical-calendar entry for pages (from DL1C onward). It loads only the one
// annual file needed (public/liturgy/<year>.json), never all seven, and builds the official USCCB readings link.
// It stores nothing and asks for no location: the date comes from the device's own clock, in its own time zone.
import type { Penance, Obligation, Season, Subdivision } from "./liturgical-calendar.ts";

export const FIRST_YEAR = 2025;
export const LAST_YEAR = 2031;
export const READINGS_CALENDAR_URL = "https://bible.usccb.org/readings/calendar";

export type DayStatus = "matched" | "provisional" | "unresolved";
export type Mass = { label: string | null; lectionary: string[]; refs: string | null };
export type CalendarCelebration = { id: string; title: string; rank: string; kind?: "celebration" | "observance"; colors: string[]; colorChoice?: true; usProper?: true };
export type RegionalAlternative = {
  region: "ascension-thursday" | "ascension-sunday";
  provinces: string[] | null;
  celebration: CalendarCelebration;
  optional?: { id: string | null; title: string }[];
  masses: Mass[];
  obligation: Obligation;
};
export type CalendarDay = {
  date: string;
  liturgicalYear: number;
  season: Season;
  subdivision: Subdivision;
  week: number | null;
  sundayCycle: "A" | "B" | "C";
  weekdayCycle: "I" | "II" | null;
  status: DayStatus;
  celebration: CalendarCelebration;
  optional: { id: string | null; title: string; colors?: string[] }[];
  transferredFrom?: string;
  omitted?: { id: string; title: string; rank: string | null }[];
  masses: Mass[];
  obligation: Obligation;
  penance: Penance;
  regional?: RegionalAlternative[];
  source: { liturgicalYear: number; page: number | null } | null;
  unresolved?: string[];
};
export type CalendarYear = { note: string; built: string; year: number; sources: unknown[]; regions: Record<string, string>; days: CalendarDay[] };
export type Lookup =
  | { state: "ok"; day: CalendarDay }
  | { state: "unsupported"; date: string }
  | { state: "unavailable"; date: string; reason: string };

/** The device's local civil date ("YYYY-MM-DD"), never the UTC date. */
export function localDateKey(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export const isValidDateKey = (iso: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
};
export const isSupported = (iso: string) => isValidDateKey(iso) && Number(iso.slice(0, 4)) >= FIRST_YEAR && Number(iso.slice(0, 4)) <= LAST_YEAR;

/** The USCCB daily readings page for a date (bible.usccb.org/bible/readings/MMDDYY.cfm). */
export function readingsUrl(iso: string): string {
  return `https://bible.usccb.org/bible/readings/${iso.slice(5, 7)}${iso.slice(8, 10)}${iso.slice(2, 4)}.cfm`;
}

// Separate pages for each Mass were verified only for Christmas and Pentecost (DL1A, browser); every other day
// links to the date's page, which lists its own alternatives.
const MASS_SUFFIX: Record<string, Record<string, string>> = {
  christmas: { Vigil: "-Vigil", Night: "-Night", Dawn: "-Dawn", Day: "-Day" },
  pentecost: { Vigil: "-Vigil", "Extended Vigil": "-Extended", Day: "-Day" },
};
export function massReadingsUrl(iso: string, celebrationId: string, label: string | null): string {
  const suffix = label ? MASS_SUFFIX[celebrationId]?.[label] : undefined;
  return suffix ? readingsUrl(iso).replace(/\.cfm$/, `${suffix}.cfm`) : readingsUrl(iso);
}

const cache = new Map<number, Promise<CalendarYear | null>>();
type Fetcher = (url: string) => Promise<{ ok: boolean; json(): Promise<unknown> }>;

/** A year file is used only if every date of the year is present, in order, with the fields pages rely on. */
export function isValidYear(data: unknown, year: number): data is CalendarYear {
  const y = data as CalendarYear | null;
  if (!y || y.year !== year || !Array.isArray(y.days)) return false;
  const n = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
  if (y.days.length !== n) return false;
  const start = Date.UTC(year, 0, 1);
  return y.days.every((d, i) =>
    d?.date === new Date(start + i * 86400000).toISOString().slice(0, 10) &&
    ["matched", "provisional", "unresolved"].includes(d.status) &&
    typeof d.celebration?.title === "string" && Array.isArray(d.celebration.colors) && Array.isArray(d.masses) && !!d.obligation && !!d.penance);
}

/**
 * Loads one civil year's file, cached for the page's lifetime. Returns null when the file cannot be loaded or is
 * not a valid calendar; a failure is not cached, so trying again fetches again.
 */
export function loadYear(year: number, fetcher: Fetcher = (u) => fetch(u)): Promise<CalendarYear | null> {
  if (!cache.has(year)) {
    const p = fetcher(`/liturgy/${year}.json`)
      .then(async (r) => (r.ok ? await r.json() : null))
      .then((data) => (isValidYear(data, year) ? data : null))
      .catch(() => null);
    p.then((v) => { if (!v) cache.delete(year); });
    cache.set(year, p);
  }
  return cache.get(year)!;
}
export const clearCalendarCache = () => cache.clear();

/** The calendar entry for a civil date, or why there is none. Never guesses a missing day. */
export async function lookupDay(iso: string, fetcher?: Fetcher): Promise<Lookup> {
  if (!isSupported(iso)) return { state: "unsupported", date: iso };
  const year = await loadYear(Number(iso.slice(0, 4)), fetcher);
  if (!year) return { state: "unavailable", date: iso, reason: "The calendar file could not be loaded or was not valid." };
  const day = year.days.find((d) => d.date === iso);
  return day ? { state: "ok", day } : { state: "unavailable", date: iso, reason: "This date is missing from the calendar file." };
}

// Standing notes, to be shown wherever obligations, penance, readings or status appear. They give general
// information only and never decide any person's obligations.
export const NOTES = {
  obligation: "General information for the dioceses of the United States, not a ruling on your situation. The obligation can be met at a Mass in the evening before (can. 1248). A serious reason, such as illness or the care of infants, excuses (Catechism 2181); a pastor can dispense in individual cases (can. 1245). Eastern Catholics follow their own Church's calendar and law. Ask your parish or diocese if unsure.",
  penance: "Fasting binds ages 18 to 59; abstinence from meat binds from age 14. Those who are ill or otherwise unable are not held to it, and a pastor can dispense or substitute another pious work in individual cases (can. 1245). On Fridays outside Lent, U.S. Catholics may choose another act of penance instead of abstaining from meat. Eastern Catholics follow their own Church's law. Ember Days are a tradition, not an obligation.",
  readings: "The readings at your Mass may differ: local feasts, ritual and votive Masses, and permitted options all change them. References and links only; the texts are on the USCCB site.",
  matched: "Automatically matched against the published U.S. liturgical calendar (USCCB). Not reviewed by a liturgist; not an ecclesiastical approval.",
  provisional: "Calculated, not yet confirmed against an official U.S. calendar. Obligations and reading assignments are expected, not established; check your parish or the USCCB.",
  unresolved: "Part of this day's information is not settled. Check the USCCB calendar or your parish.",
  regional: "The Ascension is kept on Thursday in the ecclesiastical provinces of Boston, Hartford, New York, Omaha and Philadelphia, and on the following Sunday in all other provinces. Your diocese's province decides; this app does not know where you are.",
} as const;

// ---- Display helpers --------------------------------------------------------------------------------------
const SMALL = new Set(["a", "an", "and", "as", "at", "by", "for", "in", "of", "on", "or", "the", "to", "within"]);
const caps = (w: string, i: number) => {
  const lower = w.toLowerCase();
  if (i > 0 && SMALL.has(lower.replace(/^\(/, ""))) return lower;
  if (/^[IVX]+$/.test(w)) return w; // Roman numerals ("John XXIII", "Pss II")
  return lower.replace(/(^|[-(])(\p{L})/gu, (m, p, c) => p + c.toUpperCase());
};
/**
 * The calendars print Sundays and solemnities in capitals, sometimes followed by a subtitle in ordinary case
 * ("SOLEMNITY OF MARY, THE HOLY MOTHER OF GOD The Octave Day of the Nativity of the Lord"). Pages show the
 * capitals in title case and the subtitle separately. "USA:" prefixes become a note; "BVM" is spelled out.
 */
export function displayTitle(raw: string): { title: string; subtitle: string | null; us: boolean } {
  let s = raw.trim();
  const us = /^USA:\s*/.test(s);
  s = s.replace(/^USA:\s*/, "");
  if (s === "BVM") return { title: "The Blessed Virgin Mary on Saturday", subtitle: null, us };
  const words = s.split(" ");
  const isCapsWord = (w: string) => /\p{Lu}{2,}/u.test(w) && !/\p{Ll}/u.test(w.replace(/\([^)]*\)/g, ""));
  if (!isCapsWord(words[0])) return { title: s, subtitle: null, us };
  let k = 0;
  while (k < words.length && (isCapsWord(words[k]) || /^[,—–-]+$/.test(words[k]))) k++;
  const head = words.slice(0, k).map(caps).join(" ");
  const tail = words.slice(k).join(" ").trim();
  if (/^\(.*\)$/.test(tail)) return { title: `${head} ${tail}`, subtitle: null, us };
  return { title: head, subtitle: tail || null, us };
}

export const COLOR_LABEL: Record<string, string> = { white: "White", red: "Red", green: "Green", violet: "Violet", rose: "Rose", black: "Black" };
/** "Violet or rose" when the colours are alternatives; the day's own colour otherwise. */
export function colorText(colors: string[], choice?: boolean): string {
  const names = (choice ? colors : colors.slice(0, 1)).map((c) => COLOR_LABEL[c] ?? c);
  return names.length > 1 ? `${[names[0], ...names.slice(1, -1).map((n) => n.toLowerCase())].join(", ")} or ${names.at(-1)!.toLowerCase()}` : names[0];
}

export const SEASON_LABEL: Record<string, string> = { advent: "Advent", christmas: "Christmas Time", ordinary: "Ordinary Time", lent: "Lent", triduum: "The Paschal Triduum", easter: "Easter Time" };
export const SUBDIVISION_LABEL: Record<string, string> = { "late-advent": "the last days before Christmas (17–24 December)", "octave-of-christmas": "the Octave of Christmas", "holy-week": "Holy Week", "octave-of-easter": "the Octave of Easter" };
export const RANK_LABEL: Record<string, { label: string; about: string }> = {
  solemnity: { label: "Solemnity", about: "the highest rank of celebration" },
  feast: { label: "Feast", about: "a celebration of the second rank" },
  memorial: { label: "Memorial", about: "a saint is remembered at Mass and in the Liturgy of the Hours" },
  optional: { label: "Optional memorial", about: "may be celebrated or omitted" },
  sunday: { label: "Sunday", about: "the Lord's Day" },
  weekday: { label: "Weekday", about: "the readings of the season are used" },
  observance: { label: "U.S. observance", about: "a day of prayer or national observance, not a saint's day" },
};

/** "Friday, March 19, 2027" for a civil date, independent of the device's time zone. */
export function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

// ---- Reading roles --------------------------------------------------------------------------------------
export type ReadingRole = "First Reading" | "Second Reading" | "Gospel";
const GOSPEL = /^(Mt|Mk|Lk|Jn) \d/;
const REFERENCE = /^(?:[123] )?[A-Z][a-z]{0,4} [A-F0-9]/;
/**
 * The calendars list a Mass's readings separated by "/": first reading, (second reading,) Gospel. The Responsorial
 * Psalm is not listed. Roles are given only when the pattern is unambiguous: two or three plain references, the
 * last from a Gospel and no other from a Gospel, with no alternative-Mass notes. Otherwise null: never guess.
 */
export function readingRoles(refs: string | null): { role: ReadingRole; ref: string }[] | null {
  if (!refs) return null;
  const parts = refs.split("/").map((p) => p.trim());
  if (parts.length < 2 || parts.length > 3) return null;
  if (!parts.every((p) => REFERENCE.test(p) && !/\b(for|Year|Mass|readings|choice|see)\b|,\s*at\b/i.test(p))) return null;
  if (!GOSPEL.test(parts.at(-1)!) || parts.slice(0, -1).some((p) => GOSPEL.test(p))) return null;
  const roles: ReadingRole[] = parts.length === 3 ? ["First Reading", "Second Reading", "Gospel"] : ["First Reading", "Gospel"];
  return parts.map((ref, i) => ({ role: roles[i], ref }));
}

/** The Sunday on or after a civil date ("this week's" Sunday for Bible study preparation). */
export function sundayOnOrAfter(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + ((7 - d.getUTCDay()) % 7));
  return d.toISOString().slice(0, 10);
}

