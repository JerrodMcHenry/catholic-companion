// The nine primary destinations (NE1, 2026-12-11; Today and Spiritual Warfare restored as their own destinations at
// the owner's request, 2026-12-12; Parishes added at the owner's request, 2026-12-14; The Holy Mass added after Today at
// the owner's request, 2026-12-19) and the one each topic category belongs to. A single map, so the
// highlighted tab (components/nav.tsx, app/layout.tsx) and a category page's back link always agree.
// Data only, small enough for the browser: the navigation component (components/nav.tsx) draws the tabs.

export type Destination = "home" | "today" | "mass" | "learn" | "defend" | "pray" | "live" | "warfare" | "parishes";

/** Each destination's landing page and the name its page carries (also the label of a back link to it). */
export const destinationPage: Record<Exclude<Destination, "home">, { href: string; label: string }> = {
  today: { href: "/today", label: "Daily Catholic Companion" },
  mass: { href: "/mass", label: "The Holy Mass" },
  learn: { href: "/learn", label: "Learn the Faith" },
  defend: { href: "/apologetics", label: "Defend the Faith" },
  pray: { href: "/prayer", label: "Pray" },
  live: { href: "/live", label: "Live the Faith" },
  warfare: { href: "/category/spiritual-warfare", label: "Spiritual Warfare" },
  parishes: { href: "/find-a-parish", label: "Find a Parish" },
};

/** Every other page route, by its first path segment. /explore is the compatibility alias of Learn. Today is the
 * day (its celebration, readings, saint, prayers and season) and the calendar of days; Pray is the whole library of
 * prayer, as before NE1. */
export const routeDestination: Record<string, Exclude<Destination, "home">> = {
  today: "today",
  "liturgical-calendar": "today",
  mass: "mass",
  learn: "learn",
  explore: "learn",
  start: "learn",
  "bible-study": "learn",
  resources: "learn",
  "sacred-art": "learn",
  apologetics: "defend",
  prayer: "pray",
  "novenas-and-devotions": "pray",
  "spiritual-journeys": "pray",
  "examination-of-conscience": "pray",
  live: "live",
  life: "live",
  "find-a-parish": "parishes",
};

/** Every topic category, by slug. A topic is highlighted under its own category's destination. */
export const categoryDestination: Record<string, Exclude<Destination, "home">> = {
  beliefs: "learn",
  church: "learn",
  bible: "learn",
  history: "learn",
  "mary-and-the-saints": "learn",
  sacraments: "learn",
  mass: "mass", // All 53 Mass topics, the 41 parts included, highlight The Holy Mass (owner decision, 2026-12-19).
  "becoming-catholic": "learn",
  objections: "defend",
  "faith-and-reason": "defend",
  prayer: "pray",
  "church-year": "pray",
  morality: "live",
  "catholic-life": "live",
  "spiritual-life": "live",
  "faith-and-life": "live",
  "spiritual-warfare": "warfare",
};
