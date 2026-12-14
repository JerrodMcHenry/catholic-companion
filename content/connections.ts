// NE6: how the Learn and Defend features point to one another. Every link here is drawn from links the features
// already make (an era's, period's or belief's Advanced Studies lessons), or names the page of another feature that
// tells the same subject at an introductory level. Nothing here is new teaching.
import { beliefHref, beliefs } from "./beliefs";
import { CHURCH_HISTORY_HREF, periodHref, periods } from "./church-history";
import { SH_HREF, eraHref, publishedEras } from "./salvation-history";

export type Connection = { href: string; eyebrow: string; title: string };

const period = (slug: string, section?: string): Connection => {
  const p = periods.find((x) => x.slug === slug);
  if (!p) throw new Error(`Content error: no Church History period "${slug}"`);
  const s = section ? p.sections.find((x) => x.id === section) : undefined;
  if (section && !s) throw new Error(`Content error: no section "${section}" in the period "${slug}"`);
  return { href: `${periodHref(p)}${s ? `#${s.id}` : ""}`, eyebrow: `Church History · ${p.dates}`, title: s ? `${p.title}: ${s.title}` : p.title };
};
const belief = (slug: string): Connection => {
  const b = beliefs.find((x) => x.slug === slug);
  if (!b) throw new Error(`Content error: no belief "${slug}"`);
  return { href: beliefHref(b), eyebrow: "Catholic Beliefs Through History", title: b.title };
};

/** The Learn pages that send readers to an Advanced Studies lesson (its path: /learn/studies/subject/lesson). */
export function learnPagesForLesson(path: string): Connection[] {
  const lessonSlug = path.split("/").pop();
  return [
    ...publishedEras
      .filter((e) => e.deeper.lessons.includes(lessonSlug!))
      .map((e) => ({ href: eraHref(e), eyebrow: `The Story of Salvation · Era ${e.number}`, title: e.title })),
    ...periods.filter((p) => p.studies.includes(path)).map((p) => period(p.slug)),
    ...beliefs.filter((b) => b.studies.includes(path)).map((b) => belief(b.slug)),
  ];
}

/** An introductory place to begin before each Advanced Studies subject that has one. */
export const subjectIntroductions: Record<string, Connection[]> = {
  "sacred-scripture": [
    { href: "/learn/scripture", eyebrow: "Learn", title: "The Books of the Bible" },
    { href: "/learn/scripture/how-we-got-the-bible", eyebrow: "Learn", title: "How We Got the Bible" },
    { href: SH_HREF, eyebrow: "Learn", title: "The Story of Salvation" },
  ],
  "revelation-tradition-magisterium": [belief("scripture-and-tradition")],
  "early-christianity-church-fathers": [period("apostolic-church"), period("martyrs-and-apologists"), period("fathers-and-councils")],
  "god-trinity-christ": [belief("trinity-and-christ")],
  "creation-grace-salvation": [belief("salvation-and-grace")],
  "church-mary-saints": [belief("papacy-and-succession"), belief("mary"), belief("saints-and-purgatory")],
  "church-history-councils": [{ href: CHURCH_HISTORY_HREF, eyebrow: "Learn", title: "The History of Christ's Church" }],
  "sacraments-liturgy-spirituality": [belief("eucharist-and-mass"), belief("sacraments"), belief("devotions-and-practices")],
  "ecumenism-orthodoxy-religions": [{ href: `${CHURCH_HISTORY_HREF}#other-traditions`, eyebrow: "Church History", title: "Other Christian traditions, period by period" }],
};

/** Where the biblical story continues in the history of the Church (era number → pages). */
export const eraContinues: Record<number, Connection[]> = {
  11: [period("apostolic-church"), { href: CHURCH_HISTORY_HREF, eyebrow: "Learn", title: "The History of Christ's Church" }],
  12: [period("martyrs-and-apologists"), { href: CHURCH_HISTORY_HREF, eyebrow: "Learn", title: "The History of Christ's Church" }],
};

/** How We Got the Bible: the same events told in Church History, and the belief they bear on. */
export const bibleHistoryLinks: Connection[] = [
  period("fathers-and-councils"),
  period("protestant-reformation"),
  period("catholic-reformation"),
  belief("scripture-and-tradition"),
];

/** Each tradition page's history (traditions with their own page; Lutheran, Reformed, Anglican, Baptist and Methodist
 * views sit inside the Protestantism page): where Church History tells how that tradition arose or met the Catholic Church,
 * and the beliefs most discussed with it. Comparative pages only link; they do not repeat the history. */
const reformation: Connection[] = [period("protestant-reformation", "many-reformations"), period("protestant-reformation", "later-reconciliation"), belief("scripture-and-tradition"), belief("salvation-and-grace")];
export const traditionHistory: Record<string, Connection[]> = {
  protestantism: reformation,
  evangelical: [period("protestant-reformation", "many-reformations"), belief("scripture-and-tradition"), belief("salvation-and-grace")],
  pentecostal: [period("protestant-reformation", "many-reformations"), belief("sacraments")],
  "eastern-orthodoxy": [period("christendom-and-schism", "1054"), period("renaissance-and-reform", "council-of-florence"), period("wars-and-vatican-ii", "ecumenism-1965"), belief("papacy-and-succession")],
  "oriental-orthodoxy": [period("fathers-and-councils", "churches-of-the-east"), period("east-and-west", "islam-and-the-east"), belief("trinity-and-christ")],
  "latter-day-saints": [belief("trinity-and-christ")],
  "jehovahs-witnesses": [belief("trinity-and-christ")],
};
