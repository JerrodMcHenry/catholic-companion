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
  omitted?: string[];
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

/** Loads one civil year's file (cached for the page's lifetime). Returns null when the file cannot be loaded. */
export function loadYear(year: number, fetcher: Fetcher = (u) => fetch(u)): Promise<CalendarYear | null> {
  if (!cache.has(year)) {
    cache.set(year, fetcher(`/liturgy/${year}.json`).then(async (r) => (r.ok ? ((await r.json()) as CalendarYear) : null)).catch(() => null));
  }
  return cache.get(year)!;
}
export const clearCalendarCache = () => cache.clear();

/** The calendar entry for a civil date, or why there is none. Never guesses a missing day. */
export async function lookupDay(iso: string, fetcher?: Fetcher): Promise<Lookup> {
  if (!isSupported(iso)) return { state: "unsupported", date: iso };
  const year = await loadYear(Number(iso.slice(0, 4)), fetcher);
  if (!year) return { state: "unavailable", date: iso, reason: "The calendar file could not be loaded." };
  const day = year.days.find((d) => d.date === iso);
  return day ? { state: "ok", day } : { state: "unavailable", date: iso, reason: "This date is missing from the calendar file." };
}

// Standing notes, to be shown wherever obligations, penance, readings or status appear. They give general
// information only and never decide any person's obligations.
export const NOTES = {
  obligation: "General information for the dioceses of the United States, not a ruling on your situation. The obligation can be met at a Mass in the evening before (can. 1248). A serious reason, such as illness or the care of infants, excuses (Catechism 2181); a pastor can dispense in individual cases (can. 1245). Eastern Catholics follow their own Church's calendar and law. Ask your parish or diocese if unsure.",
  penance: "Fasting binds ages 18 to 59; abstinence from meat binds from age 14. Those who are ill or otherwise unable are not held to it, and a pastor can dispense or substitute another pious work in individual cases (can. 1245). On Fridays outside Lent, U.S. Catholics may choose another act of penance instead of abstaining from meat. Eastern Catholics follow their own Church's law. Ember Days are a tradition, not an obligation.",
  readings: "The readings at your Mass may differ: local feasts, ritual and votive Masses, and permitted options all change them. References and links only; the texts are on the USCCB site.",
  matched: "Matches the USCCB liturgical calendar for this year (automated comparison). Not reviewed by a liturgist; not an ecclesiastical approval.",
  provisional: "Calculated, not yet confirmed against an official U.S. calendar. Obligations and reading assignments are expected, not established; check your parish or the USCCB.",
  unresolved: "Part of this day's information is not settled. Check the USCCB calendar or your parish.",
  regional: "The Ascension is kept on Thursday in the ecclesiastical provinces of Boston, Hartford, New York, Omaha and Philadelphia, and on the following Sunday in all other provinces. Your diocese's province decides; this app does not know where you are.",
} as const;
