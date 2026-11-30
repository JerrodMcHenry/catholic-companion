// Seasonal Spiritual Journeys (DL8): which journey a calendar day belongs to. Pure functions, no fetch or storage.
// The calendar decides everything: the season and subdivision of the day (public/liturgy), and, for the Pentecost
// journey, the novena dates from lib/devotions.ts (the nine days after the Ascension, taken from the calendar's
// Pentecost). No date arithmetic of its own. A journey is a way to browse existing resources, not a liturgical
// classification: Holy Week belongs to Lent and the Triduum is its own time; Pentecost concludes Easter Time.
import { novenaDates } from "./devotions.ts";
import type { CalendarDay, CalendarYear } from "./liturgical-day.ts";

export type JourneyId = "advent" | "christmas" | "ordinary" | "lent" | "holy-week" | "easter" | "pentecost";
export const JOURNEY_ORDER: JourneyId[] = ["advent", "christmas", "ordinary", "lent", "holy-week", "easter", "pentecost"];

/** The journey for a day: Holy Week (from Palm Sunday) and the Triduum share one journey; the days from the
 *  Pentecost novena to Pentecost Sunday form the Pentecost journey; every other day follows its season. */
export function journeyFor(day: CalendarDay, year: CalendarYear | null): JourneyId {
  if (day.season === "triduum" || day.subdivision === "holy-week") return "holy-week";
  if (day.season === "easter") {
    if (day.celebration.id === "pentecost") return "pentecost";
    const novena = year ? novenaDates(year).find((n) => n.id === "holy-spirit") : null;
    if (novena && novena.start <= day.date && day.date <= novena.end) return "pentecost";
    return "easter";
  }
  return day.season as JourneyId; // advent, christmas, ordinary or lent (the triduum returned above)
}

/** Titles for the small browser islands (Today and the hub's "Now"), so they never load the journey content. */
export const JOURNEY_TITLES: Record<JourneyId, { title: string; theme: string }> = {
  advent: { title: "Advent", theme: "Preparing our hearts for Christ" },
  christmas: { title: "Christmas", theme: "Celebrating the Incarnation" },
  ordinary: { title: "Ordinary Time", theme: "Growing in everyday holiness" },
  lent: { title: "Lent", theme: "Returning to God" },
  "holy-week": { title: "Holy Week and the Paschal Triduum", theme: "Walking with Jesus" },
  easter: { title: "Easter", theme: "Living in the hope of the Resurrection" },
  pentecost: { title: "Pentecost", theme: "Growing in the Holy Spirit" },
};

/** Guidance for a particular day: its celebration, its subdivision of the season, or the Pentecost novena. */
export type MomentKey = { celebrations?: string[]; subdivision?: string; novena?: true };
export function momentFor<M extends MomentKey>(moments: M[], day: CalendarDay, year: CalendarYear | null): M | null {
  const inNovena = year ? novenaDates(year).some((n) => n.id === "holy-spirit" && n.start <= day.date && day.date <= n.end) : false;
  return moments.find((m) => m.celebrations?.includes(day.celebration.id))
    ?? moments.find((m) => m.subdivision && m.subdivision === day.subdivision)
    ?? moments.find((m) => m.novena && inNovena)
    ?? null;
}
