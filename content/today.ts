// Today with Christ (DL2): which existing content the Today page and homepage card offer. Nothing here is new
// content; every entry points to an existing topic or registry resource, checked by scripts/checks/today.mjs.
// Saint of the Day (DL4) adds the saint lists below. Later milestones (Examination, Bible Study, Novenas, Journeys) will add their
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
  // DL4 profiles on the U.S. calendar.
  "joseph-spouse": "joseph-husband-of-mary",
  "joseph-the-worker": "joseph-husband-of-mary",
  "monica": "monica",
  "elizabeth-ann-seton": "elizabeth-ann-seton",
  "isidore-farmer": "isidore-the-farmer",
  "juan-diego": "juan-diego",
  "kateri-tekakwitha": "kateri-tekakwitha",
  "martin-de-porres": "martin-de-porres",
  "josephine-bakhita": "josephine-bakhita",
  "teresa-benedicta": "teresa-benedicta-of-the-cross",
  "john-henry-newman": "john-henry-newman",
};

/** Existing topics that explain each season (used for "This season"). */
export const seasonTopics: Record<string, { slug: string; label: string }[]> = {
  advent: [{ slug: "advent", label: "Advent: preparing for Christ" }],
  christmas: [{ slug: "christmas", label: "Christmas Time" }, { slug: "epiphany", label: "The Epiphany" }],
  lent: [{ slug: "lent", label: "Lent: prayer, fasting and almsgiving" }, { slug: "fasting-and-abstinence", label: "Fasting and abstinence" }],
  "holy-week": [{ slug: "holy-week", label: "Holy Week" }],
  triduum: [{ slug: "holy-week", label: "Holy Week and the Triduum" }, { slug: "easter-vigil", label: "The Easter Vigil" }],
  easter: [{ slug: "resurrection", label: "The Resurrection" }, { slug: "ascension", label: "The Ascension" }, { slug: "pentecost", label: "Pentecost" }],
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

// Saint of the Day (DL4; docs/saint-of-the-day-plan.md). The day's saints always come from the liturgical calendar;
// these lists only say how to present them. Checked by scripts/checks/today.mjs against every supported date.

/** Profiles not featured on Today (no introduction or lesson, never chosen for reflection) until the specialist
 *  review they need is done (docs/review-packages.md): young saints and martyrs (safeguarding), and the DL4
 *  profiles flagged for pastoral, safeguarding or interfaith review. On their own feast they are still named,
 *  with a link to their profile, as the calendar requires. */
export const todayHold = [
  // Young saints and martyrs (every profile marked young or martyr).
  "carlo-acutis", "dominic-savio", "francisco-and-jacinta-marto", "chiara-badano", "stanislaus-kostka", "therese-of-lisieux",
  "pier-giorgio-frassati", "bernadette-soubirous", "jose-sanchez-del-rio", "pedro-calungsod", "uganda-martyrs", "korean-martyrs",
  "stephen-first-martyr", "polycarp-of-smyrna", "perpetua-and-felicity", "thomas-more-and-john-fisher", "paul-miki-and-companions",
  "maximilian-kolbe", "kateri-tekakwitha", "teresa-benedicta-of-the-cross",
  // Pastoral (medical decisions; family relationships), safeguarding (slavery) and Jewish–Catholic review.
  "gianna-beretta-molla", "monica", "josephine-bakhita",
];

/** Saints for reflection on weekdays with no saint's celebration, in a fixed mixed order. The day's place in the
 *  list is its day count from 1 January 2025, so every device shows the same saint on the same date. */
export const reflectionOrder = [
  "joseph-husband-of-mary", "teresa-of-calcutta", "isidore-the-farmer", "augustine-of-hippo", "elizabeth-ann-seton",
  "francis-of-assisi", "juan-diego", "thomas-aquinas", "louis-and-zelie-martin", "catherine-of-siena", "martin-de-porres",
  "john-henry-newman", "frederic-ozanam", "teresa-of-avila",
];

/** Celebrations that are not of a saint but point to an existing topic (Marian days, the angels, All Saints). */
export const celebrationTopics: Record<string, string> = {
  "our-lady-of-lourdes": "who-is-mary", "our-lady-of-fatima": "who-is-mary", "visitation": "who-is-mary",
  "our-lady-of-mount-carmel": "who-is-mary", "dedication-st-mary-major": "who-is-mary", "assumption": "who-is-mary",
  "queenship-of-mary": "who-is-mary", "nativity-of-mary": "who-is-mary", "holy-name-of-mary": "who-is-mary",
  "our-lady-of-sorrows": "who-is-mary", "our-lady-of-the-rosary": "the-rosary", "presentation-of-mary": "who-is-mary",
  "immaculate-conception": "immaculate-conception", "our-lady-of-loreto": "who-is-mary", "our-lady-of-guadalupe": "juan-diego",
  "immaculate-heart": "who-is-mary", "mary-mother-of-the-church": "who-is-mary",
  "archangels": "angels", "guardian-angels": "angels", "all-saints": "what-is-a-saint",
};

/** Celebrations that are neither a saint nor a topic above: the Lord's solemnities and feasts, All Souls, U.S.
 *  observances, and optional celebrations of the Lord or of a church. On a weekday the optional ones change nothing. */
export const notSaints = [
  "mary-mother-of-god", "epiphany", "baptism-of-the-lord", "easter", "ascension", "pentecost", "trinity", "corpus-christi",
  "sacred-heart", "christ-the-king", "christmas", "holy-family", "all-souls",
  "easter-octave-1", "easter-octave-2", "easter-octave-3", "easter-octave-4", "easter-octave-5", "easter-octave-6",
  "presentation-of-the-lord", "annunciation", "transfiguration", "exaltation-of-the-cross", "dedication-lateran",
  "holy-name-of-jesus", "dedication-peter-paul", "bvm-saturday", "thanksgiving-day", "independence-day", "day-of-prayer-unborn",
];

/** Where the calendar's U.S. date differs from Vatican News's saint pages, or Vatican News has no page for that saint:
 *  one verified authoritative page instead (docs/evidence/dl4-saint-links.json). Every other saint without a profile
 *  links to Vatican News's page for the date, verified to name that saint. */
const vn = (mmdd: string) => `https://www.vaticannews.va/en/saints/${mmdd}.html`;
const ds = (slug: string) => `https://www.causesanti.va/it/santi-e-beati/${slug}.html`;
const VN_LABEL = "Vatican News: saints of the day";
const DS_LABEL = "Dicastery for the Causes of Saints (in Italian)";
export const saintLinks: Record<string, { href: string; label: string } | null> = {
  "vincent-deacon": { href: vn("01/22"), label: VN_LABEL },
  "marianne-cope": { href: ds("marianna-cope"), label: DS_LABEL },
  "angela-merici": { href: ds("angela-merici"), label: DS_LABEL },
  "chair-of-peter": { href: "https://www.vatican.va/content/benedict-xvi/en/audiences/2006/documents/hf_ben-xvi_aud_20060222.html", label: "Pope Benedict XVI on the Chair of Peter (2006)" },
  "gregory-of-narek": { href: ds("gregorio-di-narek"), label: DS_LABEL },
  "katharine-drexel": { href: ds("katharine-drexel"), label: DS_LABEL },
  "damien-de-veuster": { href: "https://www.vatican.va/content/benedict-xvi/en/homilies/2009/documents/hf_ben-xvi_hom_20091011_canonizzazioni.html", label: "Pope Benedict XVI's canonization homily (2009)" },
  "junipero-serra": { href: ds("junipero-serra"), label: DS_LABEL },
  "elizabeth-of-portugal": { href: vn("07/04"), label: VN_LABEL },
  "camillus-de-lellis": { href: vn("07/14"), label: VN_LABEL },
  "lawrence-of-brindisi": { href: "https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110323.html", label: "Pope Benedict XVI on St. Lawrence of Brindisi (2011)" },
  "passion-of-john-the-baptist": { href: "https://www.vatican.va/content/benedict-xvi/en/audiences/2012/documents/hf_ben-xvi_aud_20120829.html", label: "Pope Benedict XVI on the martyrdom of St. John the Baptist (2012)" },
  "francis-xavier-seelos": { href: ds("francesco-saverio-seelos"), label: DS_LABEL },
  "marie-rose-durocher": { href: ds("marie-rose-durocher"), label: DS_LABEL },
  "paul-of-the-cross": { href: vn("10/19"), label: VN_LABEL },
  "frances-xavier-cabrini": { href: vn("12/22"), label: VN_LABEL },
  "miguel-pro": { href: ds("miguel-agustin-pro"), label: DS_LABEL },
  // Vatican News's 29 July page names Martha only; the Holy See's decree of 2021 presents all three (verified 2026-11-30).
  "martha-mary-lazarus": { href: "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2021/02/02/210202c.html", label: "the Holy See's 2021 decree on Sts. Martha, Mary and Lazarus" },
};
export const vaticanNewsLink = (date: string) => ({ href: vn(`${date.slice(5, 7)}/${date.slice(8, 10)}`), label: VN_LABEL });

/** One existing Prayer Companion section for some profiles (no new prayers in DL4). */
export const saintPrayers: Record<string, { href: string; label: string }> = {
  "joseph-husband-of-mary": { href: "/prayer/through-the-day#work", label: "Prayers before work" },
  "isidore-the-farmer": { href: "/prayer/through-the-day#work", label: "Prayers before work" },
  "louis-and-zelie-martin": { href: "/prayer/seasons-of-life#family", label: "Prayers for marriage, family and parenting" },
  "elizabeth-ann-seton": { href: "/prayer/seasons-of-life#family", label: "Prayers for marriage, family and parenting" },
  "juan-diego": { href: "/prayer/marian", label: "Marian prayers" },
  "martin-de-porres": { href: "/prayer/seasons-of-life#others", label: "Praying for others" },
  "frederic-ozanam": { href: "/prayer/seasons-of-life#others", label: "Praying for others" },
  "teresa-of-calcutta": { href: "/prayer/seasons-of-life#others", label: "Praying for others" },
  "teresa-of-avila": { href: "/prayer/learning-to-pray", label: "Learning to pray" },
};
