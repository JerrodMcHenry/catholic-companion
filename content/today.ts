// Today with Christ (DL2): which existing content the Today page and homepage card offer. Nothing here is new
// content; every entry points to an existing topic or registry resource, checked by scripts/checks/today.mjs.
// Later milestones (Prayer Companion, Saint of the Day, Examination, Bible Study, Novenas, Journeys) will add their
// own entries here when they exist.

/** Calendar celebration ids with an existing saint profile (content/topics/saints.ts). */
export const saintProfiles: Record<string, string> = {
  "stephen": "stephen-first-martyr",
  "polycarp": "polycarp-of-smyrna",
  "perpetua-felicity": "perpetua-and-felicity",
  "paul-miki": "paul-miki-and-companions",
  "thomas-aquinas": "thomas-aquinas",
  "catherine-of-siena": "catherine-of-siena",
  "charles-lwanga": "uganda-martyrs",
  "john-fisher-thomas-more": "thomas-more-and-john-fisher",
  "maximilian-kolbe": "maximilian-kolbe",
  "augustine": "augustine-of-hippo",
  "teresa-of-calcutta": "teresa-of-calcutta",
  "andrew-kim": "korean-martyrs",
  "therese": "therese-of-lisieux",
  "francis-of-assisi": "francis-of-assisi",
  "teresa-of-jesus": "teresa-of-avila",
};

/** Existing topics that explain each season (used for "This season"). */
export const seasonTopics: Record<string, { slug: string; label: string }[]> = {
  advent: [{ slug: "advent", label: "Advent: preparing for Christ" }],
  christmas: [{ slug: "liturgical-year", label: "Christmas Time in the Church's year" }],
  lent: [{ slug: "lent", label: "Lent: prayer, fasting and almsgiving" }, { slug: "fasting-and-abstinence", label: "Fasting and abstinence" }],
  "holy-week": [{ slug: "holy-week", label: "Holy Week" }],
  triduum: [{ slug: "holy-week", label: "Holy Week and the Triduum" }, { slug: "easter-vigil", label: "The Easter Vigil" }],
  easter: [{ slug: "resurrection", label: "The Resurrection" }, { slug: "liturgical-year", label: "Easter Time in the Church's year" }],
  ordinary: [{ slug: "liturgical-year", label: "Ordinary Time in the Church's year" }],
};

/** Existing topics and registry resources for each part of the day. */
export const todaySections = {
  morning: { topics: ["daily-spiritual-life"], resources: [] as string[] },
  reflection: { topics: ["how-to-read-the-bible"], resources: ["guide-usccb-lectio-divina", "video-ascension-lectio-divina"] },
  walking: { topics: ["virtues"], resources: ["video-schmitz-praying-busy"] },
  evening: { topics: ["thanking-god-for-blessings"], resources: [] as string[] },
  study: { topics: ["how-to-read-the-bible", "where-to-start-reading-the-bible"], resources: ["lectionary-overview"] },
  live: { topics: ["what-happens-at-mass", "how-to-go-to-confession", "how-to-pray", "finding-a-parish"] },
};

/** Prayer Companion (DL3): one prayer shown on Today itself, and the collections each part links to. */
export const todayPrayer = {
  morning: { inline: "orig-morning", collections: ["morning", "essential-prayers"] },
  walking: { collections: ["through-the-day", "rosary", "divine-mercy"] },
  evening: { inline: "orig-evening", collections: ["evening", "seasons-of-life"] },
};

/** Bishop Robert Barron's free daily Gospel reflection (Word on Fire). The page shows the current date's reflection
 *  only, so it is offered for today's date and never for another day. Verified 2026-11-29: First Sunday of Advent,
 *  Mark 13:33–37, matching the calendar. */
export const dailyReflection = {
  url: "https://www.wordonfire.org/reflections/",
  title: "Daily Gospel Reflection",
  source: "Bishop Robert Barron, Word on Fire",
  verified: "2026-11-29",
};
