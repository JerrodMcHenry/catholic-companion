// NE4E: Catholic Beliefs and Practices Through History, under Defend the Faith. Nine beliefs, each traced from Scripture
// through the earliest evidence and later development to present teaching, with every dated item labelled by the kind
// of claim it makes. The text is in beliefs-1.ts to beliefs-3.ts (original prose).
import { beliefs as b1 } from "./beliefs-1";
import { beliefs as b2 } from "./beliefs-2";
import { beliefs as b3 } from "./beliefs-3";
import type { BeliefText, ClaimKind } from "./types";

export const BELIEFS_HREF = "/apologetics/beliefs-through-history";

const ORDER = [
  "trinity-and-christ",
  "scripture-and-tradition",
  "salvation-and-grace",
  "eucharist-and-mass",
  "sacraments",
  "papacy-and-succession",
  "mary",
  "saints-and-purgatory",
  "devotions-and-practices",
] as const;

const texts = new Map<string, BeliefText>([...b1, ...b2, ...b3].map((b) => [b.slug, b]));
export type Belief = BeliefText & { number: number };
export const beliefs: Belief[] = ORDER.map((slug, i) => {
  const t = texts.get(slug);
  if (!t) throw new Error(`No text for the belief ${slug}`);
  return { ...t, number: i + 1 };
});

export const beliefHref = (b: { slug: string }) => `${BELIEFS_HREF}/${b.slug}`;
export const findBelief = (slug: string) => beliefs.find((b) => b.slug === slug);

export const claimKinds: { kind: ClaimKind; label: string; description: string }[] = [
  { kind: "apostolic", label: "Apostolic teaching", description: "Taught by the apostles: found in Scripture, or attested as handed down from them." },
  { kind: "evidence", label: "Historical evidence", description: "What a dated source shows about what Christians believed or did at that time." },
  { kind: "development", label: "Doctrinal development", description: "A later, fuller understanding or definition of what was believed from the beginning (CCC 66, 94)." },
  { kind: "discipline", label: "Church discipline", description: "A law or practice of the Church that can change, such as the rules for fasting." },
  { kind: "devotion", label: "Devotional tradition", description: "A form of prayer the Church commends but does not require, such as the Rosary." },
];
export const claimLabel = Object.fromEntries(claimKinds.map((k) => [k.kind, k.label])) as Record<ClaimKind, string>;

export const overview = {
  title: "Catholic Beliefs Through History",
  short: "Where Catholic beliefs and practices come from: their roots in Scripture, the earliest evidence, how they developed, and what the Church teaches today.",
  intro: [
    "A common objection to the Catholic faith is that its beliefs and practices were added long after the apostles. These pages take the question seriously. For nine subjects they set out what Scripture says, what the earliest dated sources show, how understanding and practice developed over the centuries, and what the Church teaches now.",
    "Catholics hold that doctrine develops the way a seed grows into a tree: the Church comes to understand more fully, and to state more precisely, what was given once for all (CCC 66, 94). That claim does not mean every modern practice existed in its present form in the first century, and these pages say plainly where it did not. Each dated item is labelled, so you can tell apostolic teaching from later development, Church discipline from devotion, and evidence from interpretation.",
  ],
  topics: ["what-is-sacred-tradition", "sola-scriptura", "who-are-the-church-fathers", "early-church", "what-is-the-magisterium", "catholic-and-protestant-differences", "catholic-and-orthodox-differences"],
};

/** Topic pages that link to the belief whose history they summarize (a single question answered there; the history here). */
export const beliefTopics: Record<string, string> = {
  "real-presence": "eucharist-and-mass", "mass-in-scripture": "eucharist-and-mass", "fathers-on-the-eucharist": "eucharist-and-mass", "mass-as-sacrifice": "eucharist-and-mass", "what-is-the-eucharist": "eucharist-and-mass",
  "peter-the-rock": "papacy-and-succession", "apostolic-succession": "papacy-and-succession", "papal-infallibility": "papacy-and-succession", "what-is-the-pope": "papacy-and-succession",
  "who-is-mary": "mary", "why-honor-mary": "mary", "mother-of-god": "mary", "immaculate-conception": "mary", "perpetual-virginity": "mary", assumption: "mary",
  "what-is-sacred-tradition": "scripture-and-tradition", "sola-scriptura": "scripture-and-tradition", "what-is-the-magisterium": "scripture-and-tradition",
  "faith-and-works": "salvation-and-grace", "how-are-we-saved": "salvation-and-grace",
  "what-is-a-sacrament": "sacraments", baptism: "sacraments", "infant-baptism": "sacraments", confession: "sacraments", "why-confess-to-a-priest": "sacraments", "bishops-priests-deacons": "sacraments",
  "trinity-in-scripture": "trinity-and-christ", "divinity-of-jesus": "trinity-and-christ",
  purgatory: "saints-and-purgatory", "praying-to-saints": "saints-and-purgatory", canonization: "saints-and-purgatory",
  "the-rosary": "devotions-and-practices", "eucharistic-adoration": "devotions-and-practices", "statues-and-images": "devotions-and-practices",
};
