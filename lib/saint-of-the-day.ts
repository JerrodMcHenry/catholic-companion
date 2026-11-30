// Saint of the Day (DL4): which saints Today presents for a date, and how. The saints celebrated always come from
// the liturgical calendar (the day's principal celebration and optional memorials); a saint for reflection is
// offered only on a weekday with no saint, no Marian or angels celebration, and no higher-ranking day of the Lord.
// Pure and deterministic: the same date and calendar entry always give the same result. Rules: docs/saint-of-the-day-plan.md §6.
import { displayTitle, type CalendarDay } from "./liturgical-day.ts";

export type SaintConfig = {
  profiles: Record<string, string>; // calendar celebration id → profile topic slug
  topics: Record<string, string>; // non-saint celebration id → topic slug
  notSaints: readonly string[];
  links: Record<string, { href: string; label: string } | null>; // verified overrides; null: no biography link
  vaticanNews: (date: string) => { href: string; label: string };
  reflection: readonly string[]; // profile slugs, in order
};

export type SaintEntry = {
  id: string;
  title: string; // The calendar's official title, as displayed.
  role: "celebration" | "optional";
  rank: string; // "memorial" | "feast" | "solemnity" | "optional"
  profile: string | null;
  link: { href: string; label: string } | null; // External biography, only when there is no profile.
};

export type SaintOfTheDay =
  | { kind: "saints"; saints: SaintEntry[]; before: string | null } // Rule 2 (before: a higher-ranking day it follows)
  | { kind: "lord"; title: string } // Rule 1
  | { kind: "topic"; items: { id: string; title: string; slug: string; rank: string }[] } // Rule 3
  | { kind: "reflection"; slug: string; calendar: boolean }; // Rules 4 and 5 (calendar: false when there is no calendar data)

const DAY = 86_400_000;
/** Days from 1 January 2025 to a civil date (negative before it). */
export const dayNumber = (date: string) =>
  Math.round((Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10)) - Date.UTC(2025, 0, 1)) / DAY);

/** "The Ascension of the Lord or Easter Weekday, depending on your province", or null on an ordinary day. */
export function regionalTitle(day: CalendarDay): string | null {
  if (!day.regional) return null;
  const titles = [...new Set(day.regional.map((r) => displayTitle(r.celebration.title).title))];
  return `${titles.join(" or ")}, depending on your province`;
}

export function reflectionFor(date: string, list: readonly string[]): string {
  const n = list.length;
  return list[((dayNumber(date) % n) + n) % n];
}

/** The day of the Lord comes first: Sundays, his solemnities and feasts, All Souls, Ash Wednesday, Holy Week, the
 *  Triduum, the octaves of Christmas and Easter, and the Ascension where provinces differ. */
export function isLordsDay(day: CalendarDay, cfg: SaintConfig): boolean {
  const c = day.celebration;
  return (
    c.rank === "sunday" ||
    Boolean(day.regional) ||
    day.season === "triduum" ||
    day.subdivision === "holy-week" ||
    day.subdivision === "octave-of-christmas" ||
    day.subdivision === "octave-of-easter" ||
    c.id === "ash-wednesday" ||
    ((c.rank === "solemnity" || c.rank === "feast") && cfg.notSaints.includes(c.id))
  );
}

export function saintOfTheDay(day: CalendarDay | null, date: string, cfg: SaintConfig): SaintOfTheDay {
  if (!day) return { kind: "reflection", slug: reflectionFor(date, cfg.reflection), calendar: false };
  const isSaint = (id: string | null): id is string => Boolean(id) && !cfg.topics[id!] && !cfg.notSaints.includes(id!);
  const linkDate = day.transferredFrom ?? day.date;
  const entry = (id: string, rawTitle: string, role: SaintEntry["role"], rank: string): SaintEntry => {
    const profile = cfg.profiles[id] ?? null;
    const link = profile ? null : id in cfg.links ? cfg.links[id] : cfg.vaticanNews(linkDate);
    return { id, title: displayTitle(rawTitle).title, role, rank, profile, link };
  };
  const c = day.celebration;
  const principalIsSaint = !day.regional && ["memorial", "feast", "solemnity"].includes(c.rank) && isSaint(c.id);
  const optional = day.regional ? [] : day.optional.filter((o) => isSaint(o.id));
  const saints = [
    ...(principalIsSaint ? [entry(c.id, c.title, "celebration", c.rank)] : []),
    ...optional.map((o) => entry(o.id!, o.title, "optional", "optional")).sort((a, b) => Number(!a.profile) - Number(!b.profile)),
  ];
  if (saints.length) return { kind: "saints", saints, before: !principalIsSaint && isLordsDay(day, cfg) ? displayTitle(c.title).title : null };
  // On a day whose celebration depends on the province (the Ascension), name both, as Today's header does (DL9).
  if (isLordsDay(day, cfg)) return { kind: "lord", title: regionalTitle(day) ?? displayTitle(c.title).title };
  const topicItems = [
    ...(cfg.topics[c.id] ? [{ id: c.id, title: displayTitle(c.title).title, slug: cfg.topics[c.id], rank: c.rank }] : []),
    ...day.optional.filter((o) => o.id && cfg.topics[o.id]).map((o) => ({ id: o.id!, title: displayTitle(o.title).title, slug: cfg.topics[o.id!], rank: "optional" })),
  ];
  if (topicItems.length) return { kind: "topic", items: topicItems };
  return { kind: "reflection", slug: reflectionFor(date, cfg.reflection), calendar: true };
}
