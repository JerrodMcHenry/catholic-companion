// Novenas and Devotions (DL7): when each curated novena is traditionally prayed. Pure functions only (no fetch, no
// storage), shared by the hub, Today and the checks. The calendar stays the authority for movable celebrations: the
// Pentecost, Divine Mercy and Sacred Heart novenas take their dates from public/liturgy (by celebration id). The
// saints' novenas and the Christmas novena use the fixed dates their publishers give. Nothing here tracks a person's
// novena: "day 3 of 9" describes the calendar, not anyone's progress.
import type { CalendarYear } from "./liturgical-day.ts";

export type NovenaTiming = {
  id: string;
  name: string;
  /** The celebration the novena prepares for, as the calendar names it. */
  feast: string;
  /** The celebration's calendar id. For a movable feast the novena's dates come from it; for a fixed one it is used
   *  only to note when the celebration is moved or not kept that year. */
  celebration: string;
  /** A fixed date (MM-DD) for the feast, as the novena's publisher gives the novena's dates. The novena keeps these
   *  dates even in a year when the celebration is moved or not kept (for example, St. Joseph on March 20, 2028, and
   *  St. Monica and St. Thérèse in 2028, whose days fall on Sundays). */
  fixed?: string;
};

export const NOVENA_TIMINGS: NovenaTiming[] = [
  { id: "holy-spirit", name: "Novena to the Holy Spirit", feast: "Pentecost", celebration: "pentecost" },
  { id: "divine-mercy", name: "Divine Mercy Novena", feast: "Divine Mercy Sunday", celebration: "easter-2" },
  { id: "sacred-heart", name: "Novena to the Sacred Heart of Jesus", feast: "the Solemnity of the Sacred Heart", celebration: "sacred-heart" },
  { id: "st-joseph", name: "Novena to St. Joseph", feast: "St. Joseph's day (March 19)", fixed: "03-19", celebration: "joseph-spouse" },
  { id: "st-monica", name: "Novena to St. Monica", feast: "St. Monica's day (August 27)", fixed: "08-27", celebration: "monica" },
  { id: "st-therese", name: "Novena to St. Thérèse", feast: "St. Thérèse's day (October 1)", fixed: "10-01", celebration: "therese" },
  { id: "st-jude", name: "Novena to St. Jude", feast: "the day of Sts. Simon and Jude (October 28)", fixed: "10-28", celebration: "simon-jude" },
  { id: "christmas", name: "Christmas Novena", feast: "Christmas", fixed: "12-25", celebration: "christmas" },
];

const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export type NovenaDates = {
  id: string; name: string; feast: string; feastDate: string; start: string; end: string;
  /** For a fixed novena: where the calendar keeps the celebration that year, when that differs from the traditional
   *  date ("moved", with the date) or the celebration is not kept because a Sunday or higher day replaces it. */
  liturgy?: { kind: "moved"; date: string } | { kind: "not-kept" };
};

const observedOn = (year: CalendarYear, id: string) =>
  year.days.find((d) => d.celebration.id === id || d.optional?.some((o) => o.id === id))?.date ?? null;

/** The traditional nine days (the nine days before the feast) of each novena in a calendar year. A movable feast
 *  missing from the year's data is left out rather than guessed. */
export function novenaDates(year: CalendarYear): NovenaDates[] {
  const out: NovenaDates[] = [];
  for (const n of NOVENA_TIMINGS) {
    const feastDate = n.fixed ? `${year.year}-${n.fixed}` : observedOn(year, n.celebration);
    if (!feastDate) continue;
    const kept = n.fixed ? observedOn(year, n.celebration) : feastDate;
    const liturgy = kept === feastDate ? undefined : kept ? { kind: "moved" as const, date: kept } : { kind: "not-kept" as const };
    out.push({ id: n.id, name: n.name, feast: n.feast, feastDate, start: addDays(feastDate, -9), end: addDays(feastDate, -1), ...(liturgy ? { liturgy } : {}) });
  }
  return out.sort((a, b) => a.start.localeCompare(b.start));
}

/** The novenas whose traditional nine days include `iso`, with the day of the nine it is. */
export function novenasOn(year: CalendarYear, iso: string): (NovenaDates & { day: number })[] {
  return novenaDates(year)
    .filter((n) => n.start <= iso && iso <= n.end)
    .map((n) => ({ ...n, day: Math.round((Date.parse(iso) - Date.parse(n.start)) / 86_400_000) + 1 }));
}

/** The next novena to begin after `iso` in the same calendar year, if any. */
export const nextNovena = (year: CalendarYear, iso: string) => novenaDates(year).find((n) => n.start > iso) ?? null;

/** "December 16–24" or "May 29 – June 6" (US style, as elsewhere in the app). */
export function rangeLabel(start: string, end: string): string {
  const f = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
  return start.slice(5, 7) === end.slice(5, 7) ? `${f(start)}–${Number(end.slice(8))}` : `${f(start)} – ${f(end)}`;
}

/** When a novena is traditionally prayed, in words that hold for every year (the hub's "Now" gives this year's dates). */
export function whenLabel(id: string): string {
  const n = NOVENA_TIMINGS.find((x) => x.id === id);
  if (!n) return "";
  if (n.fixed) {
    const feast = `2001-${n.fixed}`; // any non-leap year: the fixed dates do not move
    return `${rangeLabel(addDays(feast, -9), addDays(feast, -1))}, the nine days before ${n.feast}`;
  }
  return { "holy-spirit": "From the Friday after the Ascension to the eve of Pentecost", "divine-mercy": "From Good Friday to the eve of Divine Mercy Sunday", "sacred-heart": "The nine days before the Solemnity of the Sacred Heart" }[id] ?? `The nine days before ${n.feast}`;
}
