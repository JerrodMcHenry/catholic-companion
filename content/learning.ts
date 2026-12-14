// Educational Paths (/learn). One shared source for the beginner sequence: Foundations of the Catholic Faith uses
// existing topics only (no duplicated articles). Journey to Catholicism (/start) keeps the practical path of becoming
// Catholic and links here for learning. Every slug is checked at build time (content/index.ts).
// Plan and approved decisions: docs/educational-paths-plan.md.

import { bible, ccc } from "./topics/refs";

export type FoundationsUnit = {
  id: string; // Anchor on /learn/foundations: "unit-1".
  title: string;
  description: string;
  essential: string[]; // Read in this order, if you like.
  deeper: string[]; // Optional.
  questions: string[]; // Common questions about this unit, woven in rather than kept in a separate unit.
  readAlongside: { label: string; href: string }[]; // The Catechism and one Scripture passage to read beside the topics.
  next?: { href: string; label: string }[]; // Non-topic pages (the practical journey, Find a Parish, Advanced Studies).
};

export const foundationsUnits: FoundationsUnit[] = [
  {
    id: "unit-1",
    title: "Discovering God",
    description: "Whether God exists, who he is, why he made us, and how he has made himself known.",
    essential: ["does-god-exist", "who-is-god", "why-did-god-create-us", "divine-revelation"],
    deeper: ["what-is-truth", "what-is-faith", "faith-and-science", "creation", "creation-and-evolution", "problem-of-evil"],
    questions: ["do-all-religions-lead-to-god"],
    readAlongside: [
      { label: "Catechism 27–49: our capacity for God", href: ccc("__P9") },
      { label: "Genesis 1–2", href: bible("genesis/1") },
    ],
  },
  {
    id: "unit-2",
    title: "Discovering Jesus Christ",
    description: "Who Jesus is, what he taught, why he died and rose, and why it matters for us.",
    essential: ["who-is-jesus", "what-did-jesus-teach", "why-did-jesus-die", "resurrection", "divinity-of-jesus"],
    deeper: ["incarnation", "how-are-we-saved", "trinity-in-scripture", "understanding-the-four-gospels"],
    questions: ["did-jesus-exist", "was-jesus-crucified", "council-of-nicaea"],
    readAlongside: [
      { label: "Catechism 422–429: the Good News of Jesus", href: ccc("__P1D") },
      { label: "The Gospel of Mark", href: bible("mark/1") },
    ],
  },
  {
    id: "unit-3",
    title: "Sacred Scripture",
    description: "What the Bible is, the story it tells from creation to Christ, and how to read it.",
    essential: ["what-is-the-bible", "salvation-history", "how-to-read-the-bible", "where-to-start-reading-the-bible", "understanding-the-four-gospels"],
    deeper: ["inspiration-of-scripture", "catholic-bible-books", "which-bible-translation"],
    questions: ["sola-scriptura"],
    readAlongside: [
      { label: "Catechism 101–141: Sacred Scripture", href: ccc("__PO") },
      { label: "Luke 24:13–35, the road to Emmaus", href: bible("luke/24") },
    ],
    next: [{ href: "/learn/salvation-history", label: "The Story of Salvation, era by era" }, { href: "/learn/scripture", label: "The Books of the Bible" }, { href: "/learn/scripture/how-we-got-the-bible", label: "How We Got the Bible" }], // NE4A A2 (plan §10); NE4B–NE4C
  },
  {
    id: "unit-4",
    title: "The Catholic Church",
    description: "Why Catholics believe Jesus founded a Church, entrusted it to the apostles, and still guides it through Tradition and the Magisterium.",
    essential: ["what-is-the-church", "did-jesus-found-a-church", "apostolic-succession", "what-is-sacred-tradition"],
    deeper: [
      "peter-the-rock", "what-is-the-pope", "what-is-the-magisterium", "early-church", "who-are-the-church-fathers",
      "council-of-nicaea", "church-history-overview", "what-does-catholic-mean", "marks-of-the-church", "catholic-and-protestant-differences", "catholic-and-orthodox-differences",
    ],
    questions: ["are-catholics-christians", "papal-infallibility"],
    readAlongside: [
      { label: "Catechism 748–870: the Church", href: ccc("__P26") },
      { label: "Acts 1–2", href: bible("acts/1") },
    ],
    next: [{ href: "/learn/church-history", label: "The History of Christ's Church" }, { href: "/apologetics/beliefs-through-history", label: "Catholic Beliefs Through History" }], // NE4D–NE4E
  },
  {
    id: "unit-5",
    title: "Essential Beliefs: the Creed",
    description: "The Creed in brief: the Trinity, grace and salvation, and what happens after death.",
    essential: ["what-is-the-creed", "what-do-catholics-believe", "what-is-the-trinity", "what-is-grace", "how-are-we-saved", "what-happens-when-we-die"],
    deeper: ["who-is-the-holy-spirit", "original-sin", "what-is-sin", "heaven", "hell", "purgatory", "angels", "what-is-dogma"],
    questions: ["faith-and-works", "salvation-of-non-christians"],
    readAlongside: [
      { label: "Catechism 185–197: the Creed", href: ccc("__P14") },
      { label: "1 Corinthians 15:1–11", href: bible("1corinthians/15") },
    ],
  },
  {
    id: "unit-6",
    title: "Mary, Saints & Martyrs",
    description: "Who Mary is, what a saint is, and the men, women and children whose lives show that holiness is possible for anyone.",
    essential: ["who-is-mary", "what-is-a-saint", "praying-to-saints"],
    deeper: ["mother-of-god", "immaculate-conception", "perpetual-virginity", "assumption", "canonization", "martyrdom"],
    questions: ["why-honor-mary", "statues-and-images", "praying-directly-to-god"],
    readAlongside: [
      { label: "Catechism 963–975: Mary, Mother of the Church", href: ccc("__P2C") },
      { label: "Luke 1:26–56", href: bible("luke/1") },
    ],
    next: [{ href: "/category/mary-and-the-saints#young-saints", label: "Young Saints & Martyrs" }],
  },
  {
    id: "unit-7",
    title: "The Mass & Sacraments",
    description: "What the sacraments are, what happens at Mass, and how Christ meets us in the Eucharist and Confession.",
    essential: ["what-is-a-sacrament", "seven-sacraments", "what-happens-at-mass", "what-is-the-eucharist", "baptism", "confession"],
    deeper: ["real-presence", "mass-as-sacrifice", "confirmation", "marriage-sacrament", "anointing-of-the-sick", "bishops-priests-deacons", "fathers-on-the-eucharist", "first-time-at-mass", "mass-etiquette", "why-go-to-mass-on-sunday", "who-can-receive-communion", "how-to-receive-communion"], // F3B: F1-06
    questions: ["why-confess-to-a-priest", "infant-baptism"],
    readAlongside: [
      { label: "Catechism 1322–1419: the Eucharist", href: ccc("__P3W") },
      { label: "John 6", href: bible("john/6") },
    ],
  },
  {
    id: "unit-8",
    title: "Prayer & Spiritual Growth",
    description: "What prayer is, how to begin, the prayers Catholics know by heart, and a simple daily rhythm.",
    essential: ["what-is-prayer", "how-to-pray", "basic-catholic-prayers", "daily-spiritual-life"],
    deeper: ["our-father", "the-rosary", "liturgical-year", "lent", "sacramentals", "discernment", "eucharistic-adoration", "temptation", "spiritual-warfare"],
    questions: ["praying-directly-to-god", "statues-and-images"],
    readAlongside: [
      { label: "Catechism 2558–2565: what prayer is", href: ccc("__P8Z") },
      { label: "Matthew 6:5–15", href: bible("matthew/6") },
    ],
  },
  {
    id: "unit-9",
    title: "Living the Faith",
    description: "How Catholics decide right and wrong: conscience, the commandments, the virtues, and love of neighbor in work, family and society.",
    essential: ["how-catholics-decide-right-and-wrong", "ten-commandments", "virtues", "conscience", "what-is-catholic-social-teaching"],
    deeper: ["mortal-and-venial-sin", "human-life-dignity", "forgiving-someone-who-hurt-you", "discovering-your-vocation", "raising-children-in-faith", "money-success-and-generosity"],
    questions: ["after-becoming-catholic"],
    readAlongside: [
      { label: "Catechism 1691–1698: life in Christ", href: ccc("__P5D") },
      { label: "Matthew 5–7, the Sermon on the Mount", href: bible("matthew/5") },
    ],
    next: [{ href: "/life", label: "Faith & Life" }],
  },
  {
    id: "unit-10",
    title: "Next Steps",
    description: "Where to go from here: becoming Catholic, coming back to the Church, finding a parish, or studying the faith in depth.",
    essential: ["how-to-become-catholic", "returning-to-the-church", "finding-a-parish"],
    deeper: [],
    questions: ["what-is-the-church", "did-jesus-found-a-church"],
    readAlongside: [
      { label: "Catechism 1229–1233: becoming a Christian", href: ccc("__P3J") },
      { label: "Acts 8:26–40", href: bible("acts/8") },
    ],
    next: [
      { href: "/start", label: "Journey to Catholicism and OCIA" },
      { href: "/find-a-parish", label: "Find a parish near you" },
      { href: "/learn/studies", label: "Advanced Catholic Studies" },
    ],
  },
];

// The eight stages that used to be listed on /start. Their anchors (/start#stage-1 … #stage-8) still exist there and
// point to where that material now lives, so old links and bookmarks keep working.
export const legacyStages: { id: string; title: string; href: string; label: string }[] = [
  { id: "stage-1", title: "Discovering God", href: "/learn/foundations#unit-1", label: "Foundations, unit 1" },
  { id: "stage-2", title: "Discovering Jesus Christ", href: "/learn/foundations#unit-2", label: "Foundations, unit 2" },
  { id: "stage-3", title: "Why Catholicism?", href: "/learn/foundations#unit-4", label: "Foundations, unit 4: The Catholic Church" },
  { id: "stage-4", title: "Essential Catholic Beliefs", href: "/learn/foundations#unit-5", label: "Foundations, unit 5" },
  { id: "stage-5", title: "Common Questions & Objections", href: "/apologetics", label: "Common Questions (also woven into each Foundations unit)" },
  { id: "stage-6", title: "The Mass & Sacraments", href: "/learn/foundations#unit-7", label: "Foundations, unit 7" },
  { id: "stage-7", title: "Becoming Catholic", href: "/category/becoming-catholic", label: "Becoming Catholic, and the steps below on this page" },
  { id: "stage-8", title: "Living as a Catholic", href: "/learn/foundations#unit-9", label: "Foundations, unit 9, and “After you’re received” below" },
];

export const foundationsSlugs = foundationsUnits.flatMap((u) => [...u.essential, ...u.deeper, ...u.questions]);
