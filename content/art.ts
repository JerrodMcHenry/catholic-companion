// Sacred art (2026-12-15): every work of art the app shows, and where each one appears. One record per work
// (content/art-works.ts, written from the verified source records; see docs/evidence/sacred-art.md), reused by id, so
// its attribution is never repeated or allowed to drift. Each is a public-domain work reproduced in a file the source
// marks public domain or CC0. Most are an artist's interpretation of a scene, not a historical record; the few
// photographs are labelled as such.

import type { Artwork } from "./art-types";
import { artworks } from "./art-works";

export type { Artwork } from "./art-types";
export { artworks };

const byId = new Map(artworks.map((a) => [a.id, a]));
export const getArt = (id: string) => byId.get(id);
export const artHref = (a: Pick<Artwork, "id">) => `/sacred-art#${a.id}`;

/** Where each work appears. A place may have no work: then nothing is drawn there. */
export const artPlacement = {
  page: {
    home: "home-christ",
    learn: "learn-hero",
    pray: "pray-hero",
    live: "live-hero",
    warfare: "warfare-hero",
    mass: "mass-hero",
    "becoming-catholic": "baptism",
    studies: "subj-reason",
    "faith-journeys": "era-fulfillment",
    start: "baptism",
    // Defend the Faith (2026-12-16): the boy Jesus answering and questioning the teachers in the Temple (Luke 2:46–47).
    apologetics: "finding",
  },
  // Today: the season the day falls in (the key Today uses).
  season: {
    advent: "annunciation",
    christmas: "nativity",
    lent: "lent",
    "holy-week": "carrying",
    triduum: "crucifixion",
    easter: "resurrection",
    ordinary: "proclamation",
  },
  // The Rosary: the twenty mysteries, by title (content/prayers.ts).
  mystery: {
    "The Annunciation": "annunciation",
    "The Visitation": "visitation",
    "The Nativity": "nativity",
    "The Presentation in the Temple": "presentation",
    "The Finding in the Temple": "finding",
    "The Baptism of Jesus": "baptism",
    "The Wedding at Cana": "cana",
    "The Proclamation of the Kingdom": "proclamation",
    "The Transfiguration": "transfiguration",
    "The Institution of the Eucharist": "institution",
    "The Agony in the Garden": "agony",
    "The Scourging at the Pillar": "scourging",
    "The Crowning with Thorns": "crowning",
    "The Carrying of the Cross": "carrying",
    "The Crucifixion": "crucifixion",
    "The Resurrection": "resurrection",
    "The Ascension": "ascension",
    "The Descent of the Holy Spirit": "pentecost",
    "The Assumption of Mary": "assumption",
    "The Coronation of Mary": "coronation",
  },
  // Salvation History eras (also the Bible Explorer's story).
  era: {
    "in-the-beginning": "era-beginning",
    "abraham-and-the-patriarchs": "era-abraham",
    "passover-and-the-exodus": "era-exodus",
    sinai: "era-sinai",
    "the-promised-land-and-the-judges": "era-promised-land",
    "david-and-the-kingdom": "era-david",
    "the-divided-kingdom-and-the-prophets": "era-prophets",
    "exile-and-restoration": "era-exile",
    "the-second-temple-world": "era-second-temple",
    "jesus-christ-and-the-new-covenant": "era-christ",
    "pentecost-and-the-apostolic-church": "era-apostolic",
    "the-fulfillment-of-gods-plan": "era-fulfillment",
  },
  // Church History periods (also the Church History Explorer's story).
  period: {
    "apostolic-church": "period-apostolic",
    "martyrs-and-apologists": "period-martyrs",
    "fathers-and-councils": "period-councils",
    "east-and-west": "period-east-west",
    "christendom-and-schism": "period-christendom",
    "friars-universities-crisis": "period-friars",
    "renaissance-and-reform": "period-renaissance",
    "protestant-reformation": "period-reformation",
    "catholic-reformation": "period-catholic-reformation",
    "revolution-and-renewal": "period-revolution",
  },
  // Topic pages: saint profiles, and a few doctrines with a defining work (topic slugs).
  topic: {
    "stephen-first-martyr": "saint-stephen",
    "thomas-more-and-john-fisher": "saint-thomas-more",
    "augustine-of-hippo": "saint-augustine",
    "thomas-aquinas": "saint-thomas-aquinas",
    "catherine-of-siena": "saint-catherine-of-siena",
    "teresa-of-avila": "saint-teresa-of-avila",
    "francis-of-assisi": "saint-francis",
    "joseph-husband-of-mary": "saint-joseph",
    monica: "saint-monica",
    "juan-diego": "saint-juan-diego",
    "therese-of-lisieux": "saint-therese",
    "bernadette-soubirous": "saint-bernadette",
    "john-henry-newman": "saint-newman",
    "kateri-tekakwitha": "saint-kateri",
    "isidore-the-farmer": "saint-isidore",
    "elizabeth-ann-seton": "saint-elizabeth-ann-seton",
    "frederic-ozanam": "saint-ozanam",
    "louis-and-zelie-martin": "saint-louis-zelie",
  },
  // Defend the Faith subjects.
  subject: {
    "gods-existence": "era-beginning",
    "jesus-christ": "era-christ",
    trinity: "subj-trinity",
    "scripture-and-tradition": "subj-scripture",
    "church-and-papacy": "subj-church",
    "eucharist-and-mass": "institution",
    "mary-and-the-saints": "annunciation",
    "salvation-and-grace": "subj-salvation",
    sacraments: "subj-sacraments",
    "last-things": "subj-last-things",
    "moral-teaching": "subj-moral",
    "faith-and-reason": "subj-reason",
  },
  // Catholic Beliefs Through History.
  belief: {
    "trinity-and-christ": "subj-trinity",
    "scripture-and-tradition": "subj-scripture",
    "salvation-and-grace": "subj-salvation",
    "eucharist-and-mass": "institution",
    sacraments: "subj-sacraments",
    "papacy-and-succession": "subj-church",
    mary: "annunciation",
    "saints-and-purgatory": "subj-last-things",
    "devotions-and-practices": "pray-hero",
  },
  // Connected Faith Journeys.
  // The OCIA Companion (/start): each period of the journey, and the areas of the page.
  ocia: {
    "period-inquiry": "home-christ",
    "period-catechumenate": "proclamation",
    "period-purification": "lent",
    "period-sacraments": "baptism",
    "period-mystagogy": "institution",
    growth: "subj-salvation",
    "mass-and-sacraments": "mass-hero",
    "daily-life": "pray-hero",
    "after-ocia": "pentecost",
  },
  // The Daily Catholic Companion's views (2026-12-15; the season, Rosary and saints use the places above): Christ
  // teaching beside the Gospel, prayer at each time of day, the Mass for Sunday, the Holy Family for daily life.
  today: {
    scripture: "proclamation",
    morning: "period-martyrs",
    walking: "pray-hero",
    evening: "agony",
    sunday: "mass-hero",
    live: "live-hero",
  },
  // Learn the Faith (2026-12-16): Catholic Foundations (Christ teaching), the two explorers on the Overview (St Jerome
  // with Scripture; the keys given to Peter), and the steps of Start Here's suggested path.
  learn: {
    foundations: "proclamation",
    "bible-explorer": "subj-scripture",
    "church-explorer": "subj-church",
    "step-encounter": "era-beginning",
    "step-jesus": "era-christ",
    "step-scripture": "subj-scripture",
    "step-church": "pentecost",
    "step-beliefs": "subj-trinity",
    "step-live": "live-hero",
    "step-deepen": "learn-hero",
  },
  // Defend the Faith, Explore the Evidence (2026-12-16): one work for each strand of evidence. St Jerome translating
  // Scripture; the earliest Christian art (the praying woman of the catacomb); the first council at Nicaea; and the
  // triumph of St Thomas Aquinas, for reason.
  evidence: {
    scripture: "subj-scripture",
    "early-church": "period-martyrs",
    history: "period-councils",
    reason: "subj-reason",
  },
  // Prayer collections (Pray, 2026-12-18): a work only where it serves the prayer: the Rosary (the Annunciation, its
  // first mystery), the Stations (Christ carrying the Cross), the Divine Mercy Chaplet (the Passion it prays through;
  // this is not the Divine Mercy image) and Eucharistic prayer (Christ giving Communion to the apostles).
  prayer: {
    rosary: "annunciation",
    "stations-of-the-cross": "carrying",
    "divine-mercy": "crucifixion",
    eucharist: "institution",
  },
  // Live (2026-12-18): one work for each way into Live. The wedding at Cana for life's blessings; St Joseph, the working
  // father of the Holy Family, for growth through everyday life; Christ the Consoler for hope in hard seasons; the
  // Sermon on the Mount, Christ teaching the way of life, for living the faith. Shown beside the section, never on a
  // crisis-support page.
  live: {
    blessings: "cana",
    growth: "saint-joseph",
    hope: "home-christ",
    living: "proclamation",
  },
  // Spiritual Warfare (2026-12-18): one work for each way in, already verified and used elsewhere. The risen Christ for
  // understanding (the victory is his); Christ fasting in the wilderness for temptation; the Angelus, prayer in the midst
  // of ordinary work, for the spiritual life; Christ the Consoler for clarity and peace. Nothing frightening is shown.
  warfare: {
    "spiritual-world": "resurrection",
    temptation: "lent",
    strengthen: "pray-hero",
    further: "home-christ",
  },
  journey: {
    eucharist: "institution",
    mary: "annunciation",
    papacy: "subj-church",
    baptism: "baptism",
    confession: "subj-salvation",
    salvation: "crucifixion",
    church: "pentecost",
    "scripture-and-tradition": "subj-scripture",
    trinity: "subj-trinity",
    jesus: "era-christ",
  },
} satisfies Record<string, Record<string, string>>;

export type ArtPlace = {
  [K in keyof typeof artPlacement]: [K, string];
}[keyof typeof artPlacement];

/** The work assigned to a place, if any. */
export function artFor(
  kind: keyof typeof artPlacement,
  key: string,
): Artwork | undefined {
  const id = (artPlacement[kind] as Record<string, string>)[key];
  return id ? byId.get(id) : undefined;
}

/** The works assigned to every key of one kind of place, for client components (only the works, not the registry). */
export function artMap(
  kind: keyof typeof artPlacement,
): Record<string, Artwork> {
  return Object.fromEntries(
    Object.keys(artPlacement[kind]).flatMap((k) =>
      artFor(kind, k) ? [[k, artFor(kind, k)!]] : [],
    ),
  );
}
