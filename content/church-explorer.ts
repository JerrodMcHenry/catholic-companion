// The Church History Explorer (2026-12-15): six views of the same history, built on the content the app already has.
// - Story of the Church: the twelve Church History periods (content/church-history), each with its people, popes,
//   councils and the beliefs whose milestones fall in it.
// - Apostles and Succession: content/church-explorer-apostles.ts, every relationship with its source and evidence.
// - The Popes: the Holy See's list (content/church-explorer-popes.ts), placed in the periods.
// - Church Councils: content/church-explorer-councils.ts.
// - Saints, Martyrs and Fathers: the people the periods name, and the saint profiles, in overlapping groups.
// - Beliefs Through History: the nine histories of content/beliefs, laid out as paths of milestones.
// Every link between them comes from something the content states: a council's own list of popes and people, a belief
// milestone that names a person or council, a period's dates. Nothing is inferred from closeness in time alone.
import { apostles, evidenceLabels, links as apostleLinks, succession, type Evidence } from "./church-explorer-apostles";
import { councils, type CouncilText, type DecisionKind } from "./church-explorer-councils";
import { antipopes, currentPope, popeRows, popeSources } from "./church-explorer-popes";
import { CH_EXPLORER_HREF, churchModes } from "./church-explorer-modes";
import { periods, periodHref } from "./church-history";
import { beliefHref, beliefs, claimKinds, claimLabel, type Belief } from "./beliefs";
import type { ClaimKind } from "./church-history/types";
import { topics, resourcesFor, profileLine } from "./index";
import { passageUrl } from "./bible-explorer";
import { findLesson } from "./studies";

export { CH_EXPLORER_HREF, churchModes, type ChurchModeId } from "./church-explorer-modes";
export { apostles, apostleLinks, councils, evidenceLabels, succession, antipopes, currentPope, popeSources, claimKinds };
export type { Evidence, DecisionKind };

export type Step = { href: string; label: string; note: string; glyph: string };
const H = CH_EXPLORER_HREF;

// ---------------------------------------------------------------------------------------------------------------
// Periods: the twelve, with their year ranges, so popes, councils and dated milestones can be placed in them.

/** The years each period covers (its dates as the periods give them; "to the present" ends this year). */
export const periodYears: [number, number][] = [
  [30, 100],
  [100, 313],
  [313, 451],
  [451, 800],
  [800, 1200],
  [1200, 1417],
  [1417, 1517],
  [1517, 1600],
  [1545, 1700],
  [1700, 1903],
  [1903, 1965],
  [1965, 2100],
];
/** Each period's symbol, from the explorer's set. */
export const periodGlyphs = ["flame", "quill", "church", "book", "crown", "temple", "scroll", "link", "cross", "city", "dawn", "people"] as const;
/** The period a year belongs to: the latest period that has begun (so 1545 is the Catholic Reformation, not 1517–1600). */
export function periodOf(year: number) {
  let n = 1;
  periodYears.forEach(([from], i) => {
    if (year >= from) n = i + 1;
  });
  return n;
}
const periodId = (n: number) => `period-${n}`;
const periodLink = (n: number) => `${H}#${periodId(n)}`;

/** The first year a date names: "about 107–110" → 107; "late first century" → 80; "9th–11th centuries" → 850. */
export function yearOf(date: string): number | null {
  const d = date.toLowerCase().replace("second half of the", "late");
  const words = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
  const part = (at: number) => (/late/.test(d.slice(Math.max(0, at - 16), at)) ? 75 : /early/.test(d.slice(Math.max(0, at - 8), at)) ? 20 : 50);
  const ord = d.match(/(\d{1,2})(?:st|nd|rd|th)\b/);
  // A year of three or four digits wins over a day of the month ("October 31, 1999"); two digits only when no longer number is given.
  const nums = [...d.matchAll(/(?<![\d])(\d{2,4})(?![\d]|st|nd|rd|th)/g)].filter((m) => Number(m[1]) >= 30);
  const num = nums.find((m) => m[1].length >= 3) ?? nums[0];
  if (num && (!ord || num.index! < ord.index!)) return Number(num[1]);
  if (ord) return (Number(ord[1]) - 1) * 100 + part(ord.index!);
  for (const [i, w] of words.entries()) {
    const at = d.search(new RegExp(`\\b${w}\\b`));
    if (at >= 0 && /centur/.test(d)) return i * 100 + part(at);
  }
  return null;
}

// ---------------------------------------------------------------------------------------------------------------
// People: those the periods name, and the saints with profiles, in groups that overlap.

export type CategoryId = "apostolic" | "apostolic-fathers" | "martyrs" | "fathers" | "doctors" | "missionaries" | "founders" | "theologians" | "reformers" | "popes" | "modern" | "everyday" | "others";
export const categories: { id: CategoryId; label: string; explain: string }[] = [
  { id: "apostolic", label: "Apostles and their companions", explain: "The first generation: the apostles Jesus sent, and those who worked beside them." },
  { id: "apostolic-fathers", label: "Apostolic Fathers", explain: "Writers of the generation after the apostles, some of whom knew them." },
  { id: "martyrs", label: "Martyrs", explain: "Christians killed because of their faith in Christ, from the first century to the twentieth." },
  {
    id: "fathers",
    label: "Church Fathers",
    explain: "Teachers of the first eight centuries whose writings witness to the Church's faith. Tertullian and Origen are studied among them, though not honored as saints.",
  },
  { id: "doctors", label: "Doctors of the Church", explain: "Saints whose teaching the Church holds up for everyone. There are 38." },
  { id: "missionaries", label: "Missionaries", explain: "Those who carried the Gospel to new peoples and lands." },
  { id: "founders", label: "Founders of religious life", explain: "Founders and reformers of monasteries, religious orders and communities of service." },
  { id: "theologians", label: "Theologians and writers", explain: "Those whose thinking and writing shaped how Christians understand their faith." },
  {
    id: "reformers",
    label: "Reformers and leaders",
    explain: "Those who called for reform or led Christians through change: Catholic reformers, and Orthodox and Protestant leaders, described as their own traditions see them.",
  },
  { id: "popes", label: "Popes", explain: "Bishops of Rome, successors of Peter. Every pope is in The Popes." },
  { id: "modern", label: "Modern saints", explain: "Saints and blessed of the last two centuries." },
  { id: "everyday", label: "Holiness in everyday life", explain: "Lay men, women and young people who became saints in families, work and school." },
  { id: "others", label: "Rulers and others", explain: "Emperors, kings, scholars and critics who are part of the story without being among its saints." },
];

// Each person's groups. A person can be in several; nobody is left out of the directory for having none.
const groups: Record<string, CategoryId[]> = {
  peter: ["apostolic", "martyrs", "popes"],
  paul: ["apostolic", "martyrs", "missionaries", "theologians"],
  "james-the-lord-s-brother": ["apostolic", "martyrs"],
  barnabas: ["apostolic", "missionaries"],
  "john-the-apostle": ["apostolic"],
  "clement-of-rome": ["apostolic-fathers", "fathers", "popes"],
  "flavius-josephus": ["others"],
  nero: ["others"],
  "ignatius-of-antioch": ["apostolic-fathers", "fathers", "martyrs"],
  "polycarp-of-smyrna": ["apostolic-fathers", "fathers", "martyrs"],
  "justin-martyr": ["fathers", "martyrs", "theologians"],
  "irenaeus-of-lyons": ["fathers", "doctors", "theologians"],
  "perpetua-and-felicity": ["martyrs"],
  tertullian: ["fathers", "theologians"],
  origen: ["fathers", "theologians"],
  "cyprian-of-carthage": ["fathers", "martyrs"],
  marcion: ["others"],
  "constantine-i": ["others"],
  "athanasius-of-alexandria": ["fathers", "doctors", "theologians"],
  "basil-of-caesarea": ["fathers", "doctors", "founders", "theologians"],
  "gregory-of-nazianzus": ["fathers", "doctors", "theologians"],
  "ambrose-of-milan": ["fathers", "doctors"],
  jerome: ["fathers", "doctors", "theologians"],
  "augustine-of-hippo": ["fathers", "doctors", "theologians"],
  "cyril-of-alexandria": ["fathers", "doctors", "theologians"],
  "leo-the-great": ["fathers", "doctors", "popes"],
  "hypatia-of-alexandria": ["others"],
  patrick: ["missionaries"],
  "benedict-of-nursia": ["founders"],
  "justinian-i": ["others"],
  "gregory-the-great": ["fathers", "doctors", "popes"],
  "maximus-the-confessor": ["fathers", "theologians"],
  bede: ["fathers", "doctors", "theologians"],
  "john-of-damascus": ["fathers", "doctors", "theologians"],
  boniface: ["missionaries", "martyrs"],
  charlemagne: ["others"],
  "cyril-and-methodius": ["missionaries"],
  photius: ["reformers"],
  "vladimir-of-kyiv": ["others"],
  "gregory-vii": ["popes", "reformers"],
  "michael-cerularius": ["reformers"],
  "urban-ii": ["popes"],
  "anselm-of-canterbury": ["doctors", "theologians"],
  "bernard-of-clairvaux": ["doctors", "founders", "theologians"],
  "hildegard-of-bingen": ["doctors", "theologians"],
  "innocent-iii": ["popes"],
  "francis-of-assisi": ["founders"],
  dominic: ["founders"],
  "thomas-aquinas": ["doctors", "theologians"],
  bonaventure: ["doctors", "theologians"],
  "john-duns-scotus": ["theologians"],
  "boniface-viii": ["popes"],
  "catherine-of-siena": ["doctors", "reformers"],
  "jan-hus": ["reformers"],
  "eugene-iv": ["popes"],
  "mark-of-ephesus": ["reformers", "theologians"],
  "thomas-a-kempis": ["theologians"],
  "alexander-vi-rodrigo-borgia": ["popes"],
  "girolamo-savonarola": ["reformers"],
  "erasmus-of-rotterdam": ["theologians", "reformers"],
  "francisco-jimenez-de-cisneros-ximenes": ["reformers"],
  "antonio-de-montesinos": ["missionaries"],
  "martin-luther": ["reformers", "theologians"],
  "huldrych-zwingli": ["reformers"],
  "conrad-grebel-and-felix-manz": ["reformers"],
  "john-calvin": ["reformers", "theologians"],
  "philip-melanchthon": ["reformers", "theologians"],
  "henry-viii": ["others"],
  "thomas-more-and-john-fisher": ["martyrs"],
  "thomas-cranmer": ["reformers"],
  "edmund-campion": ["martyrs"],
  "paul-iii": ["popes"],
  "ignatius-of-loyola": ["founders", "reformers"],
  "teresa-of-avila": ["doctors", "founders", "reformers"],
  "charles-borromeo": ["reformers"],
  "francis-de-sales": ["doctors", "theologians"],
  "bartolome-de-las-casas": ["missionaries"],
  "matteo-ricci": ["missionaries"],
  "peter-claver": ["missionaries"],
  "galileo-galilei": ["others"],
  "juan-diego-cuauhtlatoatzin": ["everyday"],
  "pius-vii": ["popes"],
  "elizabeth-ann-seton": ["founders", "modern"],
  "frederic-ozanam": ["founders", "modern", "everyday"],
  "pius-ix": ["popes"],
  "john-henry-newman": ["doctors", "theologians", "modern"],
  "bernadette-soubirous": ["modern"],
  "the-uganda-martyrs": ["martyrs", "modern"],
  "josephine-bakhita": ["modern"],
  "leo-xiii": ["popes"],
  "pius-x": ["popes", "modern"],
  "benedict-xv": ["popes"],
  "pius-xi": ["popes"],
  "maximilian-kolbe": ["martyrs", "modern"],
  "edith-stein-teresa-benedicta-of-the-cross": ["martyrs", "modern", "theologians"],
  "bernhard-lichtenberg": ["modern"],
  "pius-xii": ["popes"],
  "jozsef-mindszenty": ["others"],
  "john-xxiii": ["popes", "modern"],
  "paul-vi": ["popes", "modern"],
  "oscar-romero": ["martyrs", "modern"],
  "teresa-of-calcutta": ["founders", "modern"],
  "john-paul-ii": ["popes", "modern"],
  "benedict-xvi": ["popes", "theologians"],
  "bartholomew-i": ["reformers"],
  francis: ["popes"],
  "carlo-acutis": ["modern", "everyday"],
  "leo-xiv": ["popes"],
  // Saints with profiles who are not among the periods' people.
  stephen: ["apostolic", "martyrs"],
  monica: ["everyday"],
  "isidore-the-farmer": ["everyday"],
  "stanislaus-kostka": ["everyday"],
  "pedro-calungsod": ["martyrs", "missionaries"],
  "kateri-tekakwitha": ["everyday"],
  "martin-de-porres": ["everyday"],
  "paul-miki-and-companions": ["martyrs"],
  "dominic-savio": ["modern", "everyday"],
  "louis-and-zelie-martin": ["modern", "everyday"],
  "therese-of-lisieux": ["doctors", "modern"],
  "korean-martyrs": ["martyrs", "modern"],
  "francisco-and-jacinta-marto": ["modern", "everyday"],
  "pier-giorgio-frassati": ["modern", "everyday"],
  "jose-sanchez-del-rio": ["martyrs", "modern"],
  "gianna-beretta-molla": ["modern", "everyday"],
  "chiara-badano": ["modern", "everyday"],
};

/** Words a person is named by in other content (belief milestones, sources), to find what they wrote or shaped. */
const namedAs: Record<string, RegExp> = {
  "ignatius-of-antioch": /Ignatius of Antioch/,
  "polycarp-of-smyrna": /Polycarp/,
  "justin-martyr": /Justin Martyr/,
  "irenaeus-of-lyons": /Irenaeus/,
  tertullian: /Tertullian/,
  origen: /^Origen/,
  "cyprian-of-carthage": /Cyprian/,
  "clement-of-rome": /Clement of Rome|^1 Clement/,
  "athanasius-of-alexandria": /Athanasius/,
  "basil-of-caesarea": /Basil the Great/,
  "augustine-of-hippo": /Augustine/,
  jerome: /Jerome/,
  "perpetua-and-felicity": /Perpetua/,
  "thomas-aquinas": /Thomas Aquinas/,
  "john-henry-newman": /Newman/,
  "gregory-the-great": /Gregory the Great/,
  "leo-the-great": /Leo the Great/,
  "pius-x": /Pius X\b/,
  "martin-luther": /Luther/,
};

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export type DirectoryPerson = {
  id: string;
  name: string;
  dates: string;
  why: string;
  period: number;
  categories: CategoryId[];
  topic?: string; // A topic page (saint profiles are topics).
  line?: string; // The profile's one line: "Saint · 354–430 · North Africa".
};

const profiled = topics.filter((t) => t.profile);
const fromPeriods: DirectoryPerson[] = [];
for (const p of periods)
  for (const f of p.figures) {
    const id = slug(f.name);
    const seen = fromPeriods.find((x) => x.id === id);
    if (seen) continue; // Paul VI appears in two periods; his place is where his pontificate began.
    const t = f.topic ? profiled.find((x) => x.slug === f.topic) : undefined;
    fromPeriods.push({ id, name: f.name, dates: f.dates, why: f.why, period: p.number, categories: groups[id] ?? [], topic: f.topic, line: t?.profile ? profileLine(t.profile) : undefined });
  }
const extra: DirectoryPerson[] = profiled
  .filter((t) => !fromPeriods.some((p) => p.topic === t.slug) && t.slug !== "joseph-husband-of-mary")
  .map((t) => {
    const name = t.title.replace(/^(Sts?\.|Bl\.|The) /, "");
    const id = slug(name.replace(/ \(.*\)$/, ""));
    const year = yearOf(t.profile!.lived.replace(/^Died about AD /, "")) ?? 1900;
    return { id, name, dates: t.profile!.lived, why: t.summary.split(/(?<=\.) /)[0], period: periodOf(year), categories: groups[id] ?? [], topic: t.slug, line: profileLine(t.profile!) };
  });
export const directory: DirectoryPerson[] = [...fromPeriods, ...extra].sort((a, b) => a.period - b.period);
export const findPerson = (id: string) => directory.find((p) => p.id === id);

// ---------------------------------------------------------------------------------------------------------------
// Popes: every pope, in his period, and what the content says about the ones it names.

export type Pope = { n: number; id: string; name: string; years: string; from: number | null; title: string; period: number };
const firstYear = (s: string | null) => (s ? Number(s.match(/\d+/)![0]) : null);
export const popes: Pope[] = popeRows.map(([n, name, from, to, title]) => {
  const start = firstYear(from);
  // The Holy See gives alternatives for some early popes ("108 or 109"); a range then reads "108 or 109 to 116 or 119".
  const alt = /or/.test(`${from} ${to}`);
  const years = from ? (to === null ? `${from} to the present` : from === to ? from : alt ? `${from} to ${to}` : `${from}–${to}`) : `died ${to}`;
  return { n, id: `pope-${n}`, name, years, from: start, title, period: periodOf(start ?? 64) };
});
export const findPope = (name: string) => popes.find((p) => p.name === name);

/** The directory's popes, by the name the papal list uses. */
const popeOfPerson: Record<string, string> = {
  peter: "Peter",
  "clement-of-rome": "Clement I",
  "leo-the-great": "Leo I",
  "gregory-the-great": "Gregory I",
  "gregory-vii": "Gregory VII",
  "urban-ii": "Urban II",
  "innocent-iii": "Innocent III",
  "boniface-viii": "Boniface VIII",
  "eugene-iv": "Eugene IV",
  "alexander-vi-rodrigo-borgia": "Alexander VI",
  "paul-iii": "Paul III",
  "pius-vii": "Pius VII",
  "pius-ix": "Pius IX",
  "leo-xiii": "Leo XIII",
  "pius-x": "Pius X",
  "benedict-xv": "Benedict XV",
  "pius-xi": "Pius XI",
  "pius-xii": "Pius XII",
  "john-xxiii": "John XXIII",
  "paul-vi": "Paul VI",
  "john-paul-ii": "John Paul II",
  "benedict-xvi": "Benedict XVI",
  francis: "Francis",
  "leo-xiv": "Leo XIV",
};
export const personOfPope = Object.fromEntries(Object.entries(popeOfPerson).map(([id, name]) => [name, id]));

/** What the content says of popes it does not otherwise profile. Each is a fact stated in the periods or beliefs, or
 *  a plain fact of the succession. */
export const popeNotes: Record<string, string> = {
  Linus: "The first bishop of Rome after the apostles in Irenaeus's list, about 180.",
  Anacletus: "Second after the apostles in Irenaeus's list; also called Cletus.",
  Anicetus: "Received Polycarp in Rome about 155; they could not agree on the date of Easter but stayed in communion.",
  "Victor I": "Threatened to cut off the churches of Asia over the date of Easter, and was rebuked by Irenaeus.",
  "Stephen I": "Held, against Cyprian of Carthage, that baptism given by heretics is not repeated.",
  "Innocent I": "His letter to Decentius (416) is an early witness to the rites of the sacraments.",
  "Celestine V": "A hermit elected after a vacancy of more than two years, he resigned after five months.",
  "Urban VI": "Cardinals who disputed his election in 1378 chose a rival, beginning the Western Schism.",
  "Gregory XII": "Resigned in 1415 so that the Council of Constance could end the Western Schism.",
  "Martin V": "Elected at the Council of Constance in 1417, ending the Western Schism.",
  "Pius V": "Put the Council of Trent into practice: the Roman Catechism (1566), the Roman Missal (1570) and the fixed form of the Rosary.",
  "Gregory XIII": "Gave his name to the Gregorian calendar (1582).",
  "John Paul I": "Reigned for thirty-three days in 1978.",
};

/** Belief milestones that name a pope: pope → [belief slug, milestone title]. Checked against the milestone's text. */
export const popeMilestones: Record<string, [string, string][]> = {
  Anicetus: [["papacy-and-succession", "Anicetus, Polycarp and Victor, reported by Eusebius"]],
  "Victor I": [["papacy-and-succession", "Anicetus, Polycarp and Victor, reported by Eusebius"]],
  "Stephen I": [["sacraments", "Who can validly baptize: Cyprian, Stephen and Augustine"]],
  "Innocent I": [["sacraments", "Pope Innocent I to Decentius"]],
  "Leo I": [["papacy-and-succession", "Leo the Great and the Council of Chalcedon"]],
  "Gregory I": [
    ["papacy-and-succession", "Gregory the Great refuses the title “universal bishop”"],
    ["saints-and-purgatory", "Gregory the Great on purification"],
  ],
  "Pius V": [["devotions-and-practices", "Fixed forms under Pius V"]],
  "Pius IX": [
    ["mary", "The Immaculate Conception defined"],
    ["papacy-and-succession", "The First Vatican Council"],
  ],
  "Pius X": [["eucharist-and-mass", "Pius X and frequent communion"]],
  "Pius XII": [["mary", "The Assumption defined"]],
  "Paul VI": [["eucharist-and-mass", "The Second Vatican Council and the Missal of Paul VI"]],
  "John Paul II": [
    ["sacraments", "Ordinatio Sacerdotalis"],
    ["devotions-and-practices", "The Luminous Mysteries"],
  ],
};

/** How the office developed: the papacy's own history, from the belief that traces it. */
export const officeDevelopment = () => beliefs.find((b) => b.slug === "papacy-and-succession")!.development;

/** Uncertain chronology, rival claimants and vacancies, said plainly. */
export const succession_notes = [
  {
    title: "The earliest dates are uncertain",
    text: "The names of the first bishops of Rome come from lists made in the second century, such as Irenaeus's, and the Holy See's own list gives alternative years for the first popes. Historians debate when a single bishop first presided over the Roman church; before that it may have been led by a group of presbyters.",
  },
  {
    title: "Antipopes",
    text: "An antipope is someone who claimed to be pope in opposition to the one the Church recognizes. Some were set up by emperors or factions, and during the Western Schism (1378–1417) rival lines in Rome, Avignon and Pisa each had supporters among saints and scholars. The Catholic list follows the Roman line, ending with Gregory XII, who resigned at the Council of Constance.",
  },
  {
    title: "Vacancies",
    text: "Between the death or resignation of one pope and the election of the next, the see is vacant. The longest vacancy, from 1268 to 1271, led the Second Council of Lyon to require that cardinals be shut in until they elect a pope: the conclave.",
  },
  {
    title: "Numbers and names",
    text: "Papal numbering has its quirks. There was never a John XX, and a Stephen elected in 752 who died before he was consecrated is no longer counted, so later popes named Stephen are numbered differently in older books. Some antipopes' names were counted when later popes chose their numbers.",
  },
  {
    title: "Popes who resigned",
    text: "Celestine V resigned in 1294, Gregory XII in 1415 to end the Western Schism, and Benedict XVI in 2013.",
  },
];

// ---------------------------------------------------------------------------------------------------------------
// Beliefs: each history as a path of milestones in six stages.

export type StageId = "scripture" | "early" | "fathers" | "councils" | "later" | "today";
export const stages: { id: StageId; label: string; short: string }[] = [
  { id: "scripture", label: "In Scripture", short: "Biblical foundations" },
  { id: "early", label: "The earliest witnesses", short: "Before about 200" },
  { id: "fathers", label: "The Church Fathers", short: "To about 800" },
  { id: "councils", label: "Councils and controversies", short: "Where it was disputed and defined" },
  { id: "later", label: "Later development", short: "Theology and practice" },
  { id: "today", label: "The Church's teaching today", short: "The Catechism and recent documents" },
];
export type MilestoneKind = ClaimKind | "scripture" | "today";
export type Milestone = { id: string; stage: StageId; date: string; title: string; text: string; kind: MilestoneKind; defined?: boolean; source?: string; link?: { title: string; url: string } };

/** Milestones that record a solemn definition: a doctrine the Church holds as revealed (CCC 88). */
export const definitions: [string, string][] = [
  ["trinity-and-christ", "Arius and the Council of Nicaea"],
  ["trinity-and-christ", "The Council of Constantinople"],
  ["trinity-and-christ", "Ephesus and Chalcedon"],
  ["scripture-and-tradition", "Trent, Session 4"],
  ["scripture-and-tradition", "The First Vatican Council"],
  ["salvation-and-grace", "Trent, Session 6, on justification"],
  ["eucharist-and-mass", "The Fourth Lateran Council names the change"],
  ["eucharist-and-mass", "The Council of Trent, Sessions 13 and 22"],
  ["sacraments", "The Council of Trent"],
  ["papacy-and-succession", "The First Vatican Council"],
  ["mary", "The Council of Ephesus: Theotokos"],
  ["mary", "The Immaculate Conception defined"],
  ["mary", "The Assumption defined"],
  ["saints-and-purgatory", "Florence and Trent"],
];
const disputed = /Council|Trent|Lateran|Vatican|Florence|Ephesus|Nicaea|Constantinople|Constance|Chalcedon|Orange|Carthage|controvers|Reformers|Luther|faith alone|dispute|debate/i;

export function beliefPath(b: Belief): Milestone[] {
  const out: Milestone[] = [];
  const id = () => `${b.slug}-m-${out.length + 1}`;
  for (const p of b.scripture.passages) {
    const url = passageUrl(p.ref);
    out.push({ id: id(), stage: "scripture", date: "Scripture", title: p.ref, text: p.why, kind: "scripture", link: url ? { title: `Read ${p.ref}`, url } : undefined });
  }
  const dated = [
    ...b.earliest.map((e) => ({ date: e.date, title: e.source, text: e.text, kind: e.kind as MilestoneKind, res: e.resource, url: e.url, early: true })),
    ...b.development.map((d) => ({ date: d.date, title: d.title, text: d.text, kind: d.kind as MilestoneKind, res: undefined, url: undefined, early: false })),
  ].map((x) => ({ ...x, year: yearOf(x.date) ?? 0 }));
  const stageOf = (x: (typeof dated)[number]): StageId => (x.early ? (x.year < 200 ? "early" : "fathers") : disputed.test(x.title) ? "councils" : x.year < 800 ? "fathers" : "later");
  for (const s of ["early", "fathers", "councils", "later"] as StageId[])
    for (const x of dated.filter((d) => stageOf(d) === s).sort((p, q) => p.year - q.year)) {
      const r = x.res ? resourcesFor([x.res])[0] : undefined;
      out.push({
        id: id(),
        stage: s,
        date: x.date,
        title: x.title,
        text: x.text,
        kind: x.kind,
        defined: definitions.some(([slug, t]) => slug === b.slug && t === x.title),
        link: r ? { title: r.title, url: r.url } : x.url ? { title: x.title, url: x.url } : undefined,
      });
    }
  out.push({ id: id(), stage: "today", date: "Today", title: "What the Church teaches", text: b.today.join("\n\n"), kind: "today" });
  out.push({ id: id(), stage: "today", date: "Then and now", title: "What did not exist at first", text: b.notAtFirst.join("\n\n"), kind: "today" });
  out.push({ id: id(), stage: "today", date: "Other Christians", title: "How other Christians see it", text: b.otherViews.join("\n\n"), kind: "today" });
  return out;
}

/** Biblical Connections themes that trace the same belief in Scripture (content/bible-explorer.ts). */
export const bibleThemes: Record<string, string[]> = {
  "trinity-and-christ": ["trinity", "jesus"],
  "salvation-and-grace": ["salvation"],
  "eucharist-and-mass": ["eucharist"],
  sacraments: ["baptism", "confession", "priesthood"],
  "papacy-and-succession": ["papacy", "church"],
  mary: ["mary"],
  "scripture-and-tradition": [],
  "saints-and-purgatory": [],
  "devotions-and-practices": [],
};
/** The belief each Biblical Connections theme continues into, for the way back from the Bible Explorer. */
export const beliefForTheme: Record<string, string> = Object.fromEntries(Object.entries(bibleThemes).flatMap(([b, ts]) => ts.map((t) => [t, b])));

/** Everyday names for subjects, each answered by one of the nine histories. */
export const subjects: { label: string; belief: string }[] = [
  { label: "The Eucharist", belief: "eucharist-and-mass" },
  { label: "The Mass", belief: "eucharist-and-mass" },
  { label: "The papacy", belief: "papacy-and-succession" },
  { label: "Apostolic succession", belief: "papacy-and-succession" },
  { label: "The Church", belief: "papacy-and-succession" },
  { label: "Scripture and Tradition", belief: "scripture-and-tradition" },
  { label: "Mary", belief: "mary" },
  { label: "Baptism", belief: "sacraments" },
  { label: "Confession", belief: "sacraments" },
  { label: "The priesthood", belief: "sacraments" },
  { label: "Salvation, grace, faith and works", belief: "salvation-and-grace" },
  { label: "The Trinity", belief: "trinity-and-christ" },
  { label: "Who Jesus is", belief: "trinity-and-christ" },
  { label: "Saints and intercession", belief: "saints-and-purgatory" },
  { label: "Purgatory", belief: "saints-and-purgatory" },
  { label: "The Rosary", belief: "devotions-and-practices" },
];

// ---------------------------------------------------------------------------------------------------------------
// Relationships the content states, gathered for each kind of item.

/** Milestones (in any belief) whose source or title names this person. */
export function milestonesNaming(personId: string) {
  const re = namedAs[personId];
  if (!re) return [];
  return beliefs.flatMap((b) =>
    beliefPath(b)
      .filter((m) => m.stage !== "scripture" && m.stage !== "today" && re.test(m.title))
      .map((m) => ({ belief: b, milestone: m })),
  );
}
/** Councils whose own record names this person, or whose popes include this pope. */
export const councilsOfPerson = (id: string) => councils.filter((c) => c.people.includes(id) || (popeOfPerson[id] && c.popes.includes(popeOfPerson[id])));
/** Belief milestones that name a council (by its distinctive name). */
const councilNames: Record<string, RegExp> = {
  "nicaea-i": /Nicaea(?!.*II)/,
  "constantinople-i": /Council of Constantinople/,
  ephesus: /Ephesus/,
  chalcedon: /Chalcedon/,
  "lateran-ii": /Second Lateran/,
  "lateran-iv": /Fourth Lateran/,
  florence: /Florence/,
  constance: /Constance/,
  trent: /Trent/,
  "vatican-i": /First Vatican/,
  "vatican-ii": /Second Vatican|Vatican II/,
};
export function milestonesOfCouncil(id: string) {
  const re = councilNames[id];
  if (!re) return [];
  return beliefs.flatMap((b) =>
    beliefPath(b)
      .filter((m) => m.stage === "councils" && re.test(m.title))
      .map((m) => ({ belief: b, milestone: m })),
  );
}
export const councilsInPeriod = (n: number) => councils.filter((c) => c.period === n);
export const popesInPeriod = (n: number) => popes.filter((p) => p.period === n);
export const peopleInPeriod = (n: number) => directory.filter((p) => p.period === n);
/** Dated belief milestones (outside Scripture and today's teaching) that fall in a period. */
export function milestonesInPeriod(n: number) {
  const [from, to] = periodYears[n - 1];
  return beliefs.flatMap((b) =>
    beliefPath(b)
      .filter((m) => m.stage !== "scripture" && m.stage !== "today")
      .filter((m) => {
        const y = yearOf(m.date);
        return y !== null && periodOf(y) === n && y >= from && y < to;
      })
      .map((m) => ({ belief: b, milestone: m })),
  );
}

/** Topic pages that link to The Popes, the line of bishops of Rome from St. Peter (Phase 5). */
export const popesTopics = ["what-is-the-pope"];

export const links = {
  period: periodLink,
  periodPage: (n: number) => periodHref(periods[n - 1]),
  council: (id: string) => `${H}/councils#${id}`,
  pope: (n: number) => `${H}/popes#pope-${n}`,
  popes: `${H}/popes`,
  person: (id: string) => `${H}/people#${id}`,
  apostle: (id: string) => `${H}/apostles#${id}`,
  belief: (slug: string) => `${H}/beliefs#${slug}`,
  milestone: (id: string) => `${H}/beliefs#${id}`,
  beliefPage: (slug: string) => beliefHref({ slug }),
  theme: (id: string) => `/learn/bible/connections#${id}`,
  biblePerson: (id: string) => `/learn/bible/people#${id}`,
};

// ---------------------------------------------------------------------------------------------------------------
// Next steps: two or three, each from a relationship above.

export function periodSteps(n: number): Step[] {
  const out: Step[] = [];
  const c = councilsInPeriod(n)[0];
  if (c) out.push({ href: links.council(c.id), label: c.name, note: `${c.dates}: ${c.short}`, glyph: "church" });
  const m = milestonesInPeriod(n)[0];
  if (m) out.push({ href: links.milestone(m.milestone.id), label: m.milestone.title, note: `${m.belief.title}, ${m.milestone.date}`, glyph: "link" });
  out.push({ href: links.periodPage(n), label: `Read “${periods[n - 1].title}”`, note: "The full history of this period, with its sources", glyph: "book" });
  return out.slice(0, 3);
}
export function councilSteps(c: CouncilText): Step[] {
  const out: Step[] = [{ href: periodLink(c.period), label: `Period ${c.period}: ${periods[c.period - 1].title}`, note: "Its place in the story of the Church", glyph: periodGlyphs[c.period - 1] }];
  const b = beliefs.find((x) => x.slug === c.beliefs[0]);
  if (b) out.push({ href: links.belief(b.slug), label: b.title, note: "The belief it shaped, through history", glyph: "link" });
  const theme = c.beliefs.flatMap((s) => bibleThemes[s] ?? [])[0];
  if (theme) out.push({ href: links.theme(theme), label: "In the Bible", note: "The same belief in Biblical Connections", glyph: "book" });
  else if (c.people[0]) out.push({ href: links.person(c.people[0]), label: findPerson(c.people[0])!.name, note: "Who took part, or whose teaching it upheld", glyph: "people" });
  // A council with no belief or person of its own here leads to the pope who presided.
  if (out.length < 2) {
    const pope = findPope(c.popes[0])!;
    out.push({ href: links.pope(pope.n), label: `Pope ${pope.name}`, note: "The pope of this council, in the line of popes", glyph: "crown" });
  }
  return out.slice(0, 3);
}
export function personSteps(p: DirectoryPerson): Step[] {
  const out: Step[] = [];
  const ap = apostles.find((a) => a.person === p.id);
  if (ap) out.push({ href: links.apostle(ap.id), label: "Among the apostles", note: "Their place in the apostles' mission, with the evidence", glyph: "people" });
  const c = councilsOfPerson(p.id)[0];
  if (c) out.push({ href: links.council(c.id), label: c.name, note: `${c.dates}: ${c.short}`, glyph: "church" });
  const m = milestonesNaming(p.id)[0];
  if (m) out.push({ href: links.milestone(m.milestone.id), label: m.belief.title, note: `${m.milestone.title} (${m.milestone.date})`, glyph: "link" });
  if (popeOfPerson[p.id]) out.push({ href: links.pope(findPope(popeOfPerson[p.id])!.n), label: "In the line of popes", note: `${popeOfPerson[p.id]}, among all 267`, glyph: "crown" });
  out.push({ href: periodLink(p.period), label: `Period ${p.period}: ${periods[p.period - 1].title}`, note: "The time they lived in", glyph: periodGlyphs[p.period - 1] });
  return out.slice(0, 3);
}
export function beliefSteps(b: Belief): Step[] {
  const out: Step[] = [];
  const theme = (bibleThemes[b.slug] ?? [])[0];
  if (theme) out.push({ href: links.theme(theme), label: "Follow it through the Bible", note: "Biblical Connections, from the Old Testament to the New", glyph: "book" });
  const c = councils.find((x) => x.beliefs.includes(b.slug));
  if (c) out.push({ href: links.council(c.id), label: c.name, note: `${c.dates}: ${c.short}`, glyph: "church" });
  out.push({ href: beliefHref(b), label: `Read “${b.title}”`, note: "The full history, with practices and sources", glyph: "scroll" });
  return out.slice(0, 3);
}

export { periods, beliefs, claimLabel };
/** An Advanced Studies lesson's own title, from its path (/learn/studies/<subject>/<lesson>). */
export const lessonTitle = (path: string) => findLesson(path.split("/").pop()!)?.lesson.title ?? "Advanced Studies lesson";
export const modeOf = (id: string) => churchModes.find((m) => m.id === id)!;
