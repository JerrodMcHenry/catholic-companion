// The Church History Explorer's six modes and their addresses (content/church-explorer.ts). Kept apart from the
// explorer's data, which reads the topics, so that the bookmarks registry and search (content/index.ts) can list the
// modes without a cycle.
export const CH_EXPLORER_HREF = "/learn/church-explorer";
export const churchModes = [
  {
    id: "story",
    href: CH_EXPLORER_HREF,
    title: "Story of the Church",
    question: "How did Christianity grow from the apostles to the Church we know today?",
    short: "Twelve periods, from Pentecost to today.",
  },
  {
    id: "apostles",
    href: `${CH_EXPLORER_HREF}/apostles`,
    title: "Apostles and Succession",
    question: "What happened to the apostles, and how was their mission carried forward?",
    short: "The Twelve, Paul, and the first bishops after them.",
  },
  {
    id: "popes",
    href: `${CH_EXPLORER_HREF}/popes`,
    title: "The Popes",
    question: "How has the leadership of the Catholic Church continued from St. Peter to today?",
    short: "All 267 popes, from Peter to Leo XIV.",
  },
  {
    id: "councils",
    href: `${CH_EXPLORER_HREF}/councils`,
    title: "Church Councils",
    question: "Why has the Church held councils, and what did they teach?",
    short: "The 21 ecumenical councils, Nicaea to Vatican II.",
  },
  {
    id: "people",
    href: `${CH_EXPLORER_HREF}/people`,
    title: "Saints, Martyrs and Fathers",
    question: "Who are the people who shaped, defended and lived the Christian faith?",
    short: "The people of the Church's story, period by period.",
  },
  {
    id: "beliefs",
    href: `${CH_EXPLORER_HREF}/beliefs`,
    title: "Beliefs Through History",
    question: "Where do Catholic beliefs come from, and how have they been understood throughout history?",
    short: "Nine beliefs, from Scripture to today's teaching.",
  },
] as const;
export type ChurchModeId = (typeof churchModes)[number]["id"];
