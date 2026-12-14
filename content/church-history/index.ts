// NE4D: The History of Christ's Church. Twelve periods in order, from the apostles to the present day. The text of each
// period is in periods-1.ts to periods-4.ts (original prose); this module adds the order, dates and helpers.
import { periods as p1 } from "./periods-1";
import { periods as p2 } from "./periods-2";
import { periods as p3 } from "./periods-3";
import { periods as p4 } from "./periods-4";
import type { PeriodText, SectionKind } from "./types";

export const CHURCH_HISTORY_HREF = "/learn/church-history";

const META = [
  { slug: "apostolic-church", title: "The Apostolic Church", dates: "About AD 30–100" },
  { slug: "martyrs-and-apologists", title: "Martyrs and Apologists", dates: "100–313" },
  { slug: "fathers-and-councils", title: "The Fathers and the Great Councils", dates: "313–451" },
  { slug: "east-and-west", title: "East and West after Chalcedon", dates: "451–800" },
  { slug: "christendom-and-schism", title: "Christendom, Reform and the Great Schism", dates: "800–1200" },
  { slug: "friars-universities-crisis", title: "Friars, Universities and Crisis", dates: "1200–1417" },
  { slug: "renaissance-and-reform", title: "Renaissance and the Call for Reform", dates: "1417–1517" },
  { slug: "protestant-reformation", title: "The Protestant Reformation", dates: "1517–1600" },
  { slug: "catholic-reformation", title: "The Catholic Reformation and the Worldwide Church", dates: "1545–1700" },
  { slug: "revolution-and-renewal", title: "Enlightenment, Revolution and Renewal", dates: "1700–1903" },
  { slug: "wars-and-vatican-ii", title: "World Wars and the Second Vatican Council", dates: "1903–1965" },
  { slug: "the-church-today", title: "The Church Today", dates: "1965 to the present" },
] as const;

const texts = new Map<string, PeriodText>([...p1, ...p2, ...p3, ...p4].map((p) => [p.slug, p]));

export type Period = PeriodText & { number: number; title: string; dates: string };
export const periods: Period[] = META.map((m, i) => {
  const t = texts.get(m.slug);
  if (!t) throw new Error(`No text for the Church History period ${m.slug}`);
  return { ...t, ...m, number: i + 1 };
});

export const periodHref = (p: { slug: string }) => `${CHURCH_HISTORY_HREF}/${p.slug}`;
export const findPeriod = (slug: string) => periods.find((p) => p.slug === slug);

export const kindLabel: Record<SectionKind, string | null> = {
  history: null,
  difficult: "A difficult chapter",
  traditions: "Other Christian traditions",
  continuity: "Apostolic continuity",
};

/** Every section of one kind across the periods, in order: the overview's indexes of difficult chapters, other
 *  traditions and the evidence for continuity. */
export const sectionsOfKind = (kind: SectionKind) =>
  periods.flatMap((p) => p.sections.filter((s) => s.kind === kind).map((s) => ({ period: p, section: s })));

export const overview = {
  title: "The History of Christ's Church",
  short: "Two thousand years of the Church's history, from the apostles to today: its saints and councils, its divisions and reforms, and its failures, told from the evidence.",
  intro: [
    "Christianity is a historical faith. It rests on events, a man who was crucified under Pontius Pilate and the witness of those who said they had seen him risen, and on a community that has handed that witness on, generation after generation, for two thousand years. This history follows that community through twelve periods, from the apostles to the present day.",
    "Each period names its people, events and writings, and points to the primary sources so that you can read them yourself. It tells the difficult chapters plainly, and it describes the Orthodox, the Oriental churches and the Protestant traditions as they understand themselves. Where historians disagree, or the evidence is thin, it says so.",
  ],
  continuity: [
    "The Catholic Church claims to be the same Church the apostles founded, continuing in their teaching, their sacraments and their ministry (CCC 77, 815, 861–862). That is a claim of faith, but it is also a claim about history, and it can be tested against the sources. The evidence most often cited is early and specific: Clement of Rome, writing to Corinth in the 90s, says that the apostles appointed successors and provided for others to follow them; Ignatius of Antioch, about 107, describes churches gathered around a bishop with presbyters and deacons; Irenaeus, about 180, lists the bishops of Rome from Peter's time to his own and argues that the apostolic teaching can be found in the churches that the apostles founded.",
    "The evidence has limits, and the pages below say so: the earliest names in the Roman list are known only from later writers, and historians debate when a single presiding bishop emerged in Rome. Orthodox Christians read the same sources as evidence of their own apostolic succession; most Protestants locate continuity chiefly in faithfulness to the apostles' teaching in Scripture. In each period, a section marked \"Apostolic continuity\" looks at what the evidence of that age shows.",
  ],
  resources: [] as string[],
  topics: ["church-history-overview", "early-church", "who-are-the-church-fathers", "apostolic-succession", "did-jesus-found-a-church", "great-schism", "protestant-reformation", "abuse-crisis"],
};

/** Topic pages that link to the period that tells their history. */
export const historyTopics: Record<string, string> = {
  "early-church": "apostolic-church",
  "who-are-the-church-fathers": "martyrs-and-apologists",
  "council-of-nicaea": "fathers-and-councils",
  "great-schism": "christendom-and-schism",
  "protestant-reformation": "protestant-reformation",
  "catholic-and-orthodox-differences": "christendom-and-schism",
  "catholic-and-protestant-differences": "protestant-reformation",
};
/** Topics that open the whole history. */
export const historyOverviewTopics = ["church-history-overview", "did-jesus-found-a-church", "marks-of-the-church"];

/** Names people search for, at keyword weight on each period. Councils are left out: their topics and Advanced
 * Studies lessons answer those searches first, and each period's sections still match them at context weight. */
export const periodSearchTerms: Record<string, string> = {
  "apostolic-church": "apostolic Church history; first-century Church; Church in the first century; Peter and Paul in Rome; Didache; Clement of Rome; destruction of the Temple AD 70",
  "martyrs-and-apologists": "persecution of Christians; Roman persecution; early martyrs; apologists; Ignatius of Antioch; Justin Martyr; Irenaeus; Gnosticism; Marcion; Decius; Diocletian; catacombs",
  "fathers-and-councils": "Constantine; Edict of Milan; Arius; Arianism; Athanasius; Augustine; early monasticism; Desert Fathers",
  "east-and-west": "fall of Rome; Benedict; Rule of St. Benedict; Gregory the Great; Justinian; iconoclasm; rise of Islam; Charlemagne; Pope Honorius",
  "christendom-and-schism": "Great Schism; East-West Schism; 1054; Crusades; First Crusade; Gregorian reform; investiture controversy; Canossa; Cluny; Cyril and Methodius; conversion of the Slavs",
  "friars-universities-crisis": "Fourth Crusade; sack of Constantinople; Franciscans; Dominicans; medieval universities; scholasticism; medieval Inquisition; Avignon papacy; Black Death; Western Schism; Jan Hus",
  "renaissance-and-reform": "Renaissance popes; Borgia; fall of Constantinople 1453; Spanish Inquisition; expulsion of the Jews 1492; Erasmus; printing press; Savonarola; Age of Discovery",
  "protestant-reformation": "Martin Luther; 95 theses; indulgences; Zwingli; Calvin; Anabaptists; English Reformation; Henry VIII; Thomas More; Wars of Religion; Augsburg Confession",
  "catholic-reformation": "Counter-Reformation; Catholic Reformation; Jesuits; Ignatius of Loyola; Teresa of Avila; Galileo; missions; Our Lady of Guadalupe; Thirty Years' War",
  "revolution-and-renewal": "Enlightenment; French Revolution; Napoleon; suppression of the Jesuits; papal infallibility 1870; Syllabus of Errors; Rerum Novarum; Newman; Papal States",
  "wars-and-vatican-ii": "Pius XII; Holocaust; World War; Modernism; Lateran Treaty; Nostra Aetate; John XXIII",
  "the-church-today": "Church since Vatican II; John Paul II; Benedict XVI; Pope Francis; Pope Leo XIV; abuse crisis history; new Mass; Humanae Vitae; Catholic Church today",
};
