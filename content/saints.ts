// Mary, Saints & Martyrs: the collections shown on the category page. Each collection lists topic slugs, so a
// profile can appear in several collections while keeping one page, one URL and one bookmark.
// Release 1 of Phase 6B (docs/saints-and-martyrs-plan.md). Validation is in content/index.ts.

export const SAINTS_CATEGORY = "mary-and-the-saints"; // The slug is kept from "Mary and the Saints" so links survive.

export type SaintCollection = {
  id: string; // Section anchor on the category page.
  title: string;
  intro: string;
  featured?: boolean;
  tagline?: string; // Featured collections only: the line under the title.
  search?: string[]; // Everyday wording that should open this collection in search.
  groups: { title?: string; slugs: string[] }[];
};

export const saintCollections: SaintCollection[] = [
  {
    id: "young-saints",
    title: "Young Saints & Martyrs",
    featured: true,
    tagline: "Holiness is possible at any age.",
    // Danger searches ("someone is hurting my kid") never list this collection: see crisisResults in lib/crisis.ts.
    search: ["young saints", "saints for kids", "saints for children", "child saints", "teen saints", "teenage saints", "saints for teens", "saints for young people", "youth saints", "young martyrs"],
    intro:
      "Most young saints were not martyrs: they grew close to Jesus at school, with friends and family, in prayer, online, through illness, and in small acts of love and service. Their courage was about loving Christ, never about staying where someone is hurting you.",
    groups: [
      {
        title: "Holiness in everyday life",
        slugs: ["carlo-acutis", "dominic-savio", "francisco-and-jacinta-marto", "chiara-badano", "stanislaus-kostka", "therese-of-lisieux", "pier-giorgio-frassati", "bernadette-soubirous", "kateri-tekakwitha"],
      },
      {
        title: "Young martyrs",
        slugs: ["jose-sanchez-del-rio", "pedro-calungsod", "uganda-martyrs", "korean-martyrs"],
      },
    ],
  },
  {
    id: "mary",
    title: "The Blessed Virgin Mary",
    intro:
      "Who Mary is, and why Catholics honor her while always pointing to her Son. Fátima and Lourdes are approved private revelations: they add nothing to the faith, and no Catholic is required to believe in them.",
    groups: [{ slugs: ["who-is-mary", "why-honor-mary", "mother-of-god", "immaculate-conception", "perpetual-virginity", "assumption", "bernadette-soubirous", "francisco-and-jacinta-marto"] }],
  },
  {
    id: "understanding",
    title: "Understanding the Saints",
    intro: "What a saint is, how the Church recognizes one, what martyrdom and the title Doctor of the Church mean, and why Catholics ask the saints to pray for them.",
    groups: [{ slugs: ["what-is-a-saint", "canonization", "martyrdom", "doctors-of-the-church", "praying-to-saints", "statues-and-images"] }],
  },
  {
    id: "martyrs",
    title: "Christian Martyrs",
    search: ["Christian martyrs", "list of martyrs", "famous martyrs"],
    intro: "Witnesses who gave their lives rather than deny Christ, from Jerusalem in the first century to Auschwitz in the twentieth, on every continent. Like Stephen, many died praying for the people who killed them.",
    groups: [
      {
        slugs: ["stephen-first-martyr", "polycarp-of-smyrna", "perpetua-and-felicity", "thomas-more-and-john-fisher", "paul-miki-and-companions", "pedro-calungsod", "korean-martyrs", "uganda-martyrs", "jose-sanchez-del-rio", "maximilian-kolbe", "teresa-benedicta-of-the-cross"],
      },
    ],
  },
  {
    id: "doctors",
    title: "Doctors of the Church",
    intro: "Saints whose teaching the Church holds up for everyone. There are 38; six have profiles here.",
    groups: [{ slugs: ["augustine-of-hippo", "thomas-aquinas", "catherine-of-siena", "teresa-of-avila", "therese-of-lisieux", "john-henry-newman"] }],
  },
  {
    id: "history",
    title: "Saints Throughout History",
    search: ["saints throughout history", "saints in history", "medieval saints", "early saints"],
    intro: "Holy men, women and young people from the Gospels to the nineteenth century, in order of birth.",
    groups: [{ slugs: ["joseph-husband-of-mary", "monica", "augustine-of-hippo", "isidore-the-farmer", "francis-of-assisi", "thomas-aquinas", "catherine-of-siena", "juan-diego", "teresa-of-avila", "stanislaus-kostka", "martin-de-porres", "kateri-tekakwitha", "elizabeth-ann-seton", "john-henry-newman", "frederic-ozanam", "louis-and-zelie-martin", "dominic-savio", "bernadette-soubirous"] }],
  },
  {
    id: "modern",
    title: "Modern Saints",
    search: ["modern saints", "recent saints", "new saints", "20th century saints", "saints of today"],
    intro: "Saints of the last 130 years, some of whom people alive today remember.",
    groups: [{ slugs: ["josephine-bakhita", "therese-of-lisieux", "francisco-and-jacinta-marto", "pier-giorgio-frassati", "maximilian-kolbe", "teresa-benedicta-of-the-cross", "chiara-badano", "teresa-of-calcutta", "gianna-beretta-molla", "carlo-acutis"] }],
  },
];

export const collectionSlugs = (c: SaintCollection) => c.groups.flatMap((g) => g.slugs);

// The 38 Doctors of the Church (Dicastery for the Causes of Saints; Irenaeus 2022, Newman 1 November 2025).
// A profile marked as a Doctor must be one of these.
export const doctorsOfTheChurch = [
  "Gregory the Great", "Ambrose", "Augustine of Hippo", "Jerome", "Thomas Aquinas", "John Chrysostom", "Basil the Great",
  "Gregory of Nazianzus", "Athanasius", "Bonaventure", "Anselm of Canterbury", "Isidore of Seville", "Peter Chrysologus",
  "Leo the Great", "Peter Damian", "Bernard of Clairvaux", "Hilary of Poitiers", "Alphonsus Liguori", "Francis de Sales",
  "Cyril of Alexandria", "Cyril of Jerusalem", "John Damascene", "Bede the Venerable", "Ephrem the Syrian",
  "Peter Canisius", "John of the Cross", "Robert Bellarmine", "Albert the Great", "Anthony of Padua",
  "Lawrence of Brindisi", "Teresa of Ávila", "Catherine of Siena", "Thérèse of Lisieux", "John of Ávila",
  "Hildegard of Bingen", "Gregory of Narek", "Irenaeus of Lyon", "John Henry Newman",
];
