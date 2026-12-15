// Connected Faith Journeys (2026-12-16): every journey maps onto content that exists (a Biblical Connections theme,
// a belief's milestones, topic pages, a Defend subject and pages for living the faith), every destination and anchor
// resolves in the built app, the Eucharist journey holds what the owner's example asks for, newcomers are told what
// they may and may not do before the sacraments, and the entry points hold. Run after `npm run build`:
// npm run check:faith-journeys. It checks structure and references only, not whether a connection is rightly drawn.
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const F = await import(`${R}/content/faith-journeys.ts`);
const B = await import(`${R}/content/bible-explorer.ts`);
const X = await import(`${R}/content/church-explorer.ts`);
const A = await import(`${R}/content/apologetics.ts`);
const C = await import(`${R}/content/index.ts`);
let pass = 0,
  fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const page = (route) => {
  const f = `${R}/.next/server/app${route === "/" ? "/index" : route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const links = (h, href) => h.includes(`href="${href.replaceAll("&", "&amp;")}"`);
/** A destination in the built export: its page exists and, if it names an anchor, the anchor is on the page. */
const resolves = (href) => {
  const [path, anchor] = href.split("#");
  const f = `${R}/out${path}.html`;
  if (!existsSync(f)) return false;
  return !anchor || readFileSync(f, "utf8").includes(`id="${anchor}"`);
};

// 1. Coverage: the ten journeys the owner named, each mapped to a theme, a belief and a Defend subject that exist.
const want = ["eucharist", "mary", "papacy", "baptism", "confession", "salvation", "church", "scripture-and-tradition", "trinity", "jesus"];
ok(F.journeys.length === 10 && want.every((id) => F.findJourney(id)), "the ten journeys");
ok(new Set(F.journeys.map((j) => j.id)).size === 10, "every journey has its own id");
ok(F.journeyStages.length === 7, "seven stages, each with its question");
for (const j of F.journeys) {
  const belief = X.beliefs.find((b) => b.slug === j.belief);
  ok(belief, `${j.id}: belief ${j.belief}`);
  if (j.theme) ok(B.themes.some((t) => t.id === j.theme) && j.theme === j.id, `${j.id}: Biblical Connections theme, same id`);
  ok(A.findSubject(j.subject), `${j.id}: Defend subject ${j.subject}`);
  const path = X.beliefPath(belief);
  for (const n of j.milestones ?? []) {
    const m = path.find((x) => x.id === `${j.belief}-m-${n}`);
    ok(m && m.stage !== "scripture" && m.stage !== "today", `${j.id}: milestone ${n} is a historical milestone of ${j.belief}`);
  }
  for (const s of [...j.teaching, ...j.questions, ...(j.newcomer ? [j.newcomer] : [])]) ok(C.getTopic(s), `${j.id}: topic ${s}`);
  for (const s of j.questions) {
    ok(C.getTopic(s)?.debate?.perspectives.length > 0, `${j.id}: “${s}” sets out other views`);
    ok(resolves(`/topic/${s}#objections`), `${j.id}: /topic/${s}#objections`);
  }
  for (const l of j.living) ok(resolves(F.livingHref(l)) && (typeof l !== "string" || C.getTopic(l)), `${j.id}: living ${F.livingHref(l)}`);
  ok(j.teaching.length > 0 && j.questions.length > 0, `${j.id}: teaching and questions`);
  // No relationship by shared words: a journey sharing a belief with another names its milestones one by one.
  const shared = F.journeys.filter((o) => o.belief === j.belief).length > 1;
  ok(!shared || j.milestones?.length || j.id === "papacy", `${j.id}: milestones of a shared belief are chosen by name`);
}
ok(
  F.journeys
    .filter((j) => !j.theme)
    .map((j) => j.id)
    .join() === "scripture-and-tradition",
  "only Scripture and Tradition lacks a Biblical Connections theme",
);
ok(
  F.journeys
    .filter((j) => j.living.length === 0)
    .map((j) => j.id)
    .join() === "papacy",
  "only the Papacy has no living step (a gap, reported)",
);

// 2. The owner's example: the Eucharist.
const eu = F.findJourney("eucharist");
const euTheme = B.themes.find((t) => t.id === "eucharist");
const ot = euTheme.stops.filter((s) => s.testament === "old").map((s) => s.title);
const nt = euTheme.stops.filter((s) => s.testament === "new").map((s) => s.title);
ok(
  ["Melchizedek", "Passover", "Manna"].every((w) => ot.some((t) => t.includes(w))),
  "Eucharist foundations: Melchizedek, the Passover, the manna",
);
ok(
  ["Bread of Life", "Last Supper", "Paul"].every((w) => nt.some((t) => t.includes(w))),
  "Eucharist and the New Testament: the Bread of Life, the Last Supper, Paul",
);
const early = X.beliefPath(X.beliefs.find((b) => b.slug === "eucharist-and-mass"))
  .filter((m) => m.stage === "early")
  .map((m) => m.title);
ok(
  ["Didache", "Ignatius", "Justin"].every((w) => early.some((t) => t.includes(w))),
  "Eucharist early witnesses: the Didache, Ignatius, Justin",
);
ok(
  ["real-presence", "mass-as-sacrifice"].every((s) => eu.teaching.includes(s) && eu.questions.includes(s)),
  "Eucharist: the Real Presence and the sacrifice of the Mass, taught and questioned",
);
const euLiving = eu.living.map(F.livingHref);
ok(
  ["/topic/what-happens-at-mass", "/topic/who-can-receive-communion", "/topic/eucharistic-adoration", "/find-a-parish", "/prayer/eucharist"].every((x) => euLiving.includes(x)),
  "Eucharist living: Mass, Communion, adoration, prayer, a parish",
);
// 3. Newcomers: before the sacraments, a newcomer is told first what they may and may not do.
ok(
  eu.newcomer === "non-catholics-at-mass" && /not to do is receive Holy Communion/.test(C.getTopic("non-catholics-at-mass").summary),
  "Eucharist: the newcomer note says non-Catholics do not receive Communion",
);
for (const id of ["baptism", "confession"]) ok(F.findJourney(id).newcomer === "how-to-become-catholic", `${id}: the newcomer note is the way into the Church`);

// 4. The built page: every journey and stage can be opened, and every link on it resolves.
const h = page("/learn/faith-journeys");
ok(h.includes("How does everything in the Catholic faith fit together?"), "the page asks its question");
ok(
  F.journeys.every((j) => h.includes(`id="${j.id}"`)),
  "every journey can be chosen",
);
ok(h.includes("Select a step to see what it shows"), "the hint above the journey");
ok(h.includes("not yet been reviewed by qualified theologians or historians"), "the review notice");
// Every step's links travel in the page's data, not only the first step's in its HTML.
const payload = existsSync(`${R}/out/learn/faith-journeys.txt`) ? readFileSync(`${R}/out/learn/faith-journeys.txt`, "utf8") : "";
const hrefs = [
  ...new Set(
    [...h.matchAll(/href="(\/[^"]*)"/g), ...payload.matchAll(/"href":"(\/[^"]*)"/g)]
      .map((m) => m[1].replaceAll("&amp;", "&"))
      .filter((x) => !x.startsWith("/_next") && !x.startsWith("/icons") && !/\.(png|ico|webmanifest|svg)$/.test(x)),
  ),
];
// Client-rendered destinations (a Biblical Connections stop, a belief milestone) are opened in the browser; checked by
// their own checks and the interaction tests.
const clientRendered = (x) => /^\/learn\/bible\/connections#[a-z]+-stop-\d+$/.test(x) || /^\/learn\/church-explorer\/beliefs#[a-z-]+-m-\d+$/.test(x);
const stopIds = new Set(B.themes.flatMap((th) => th.stops.map((_, n) => `${th.id}-stop-${n + 1}`)));
const milestoneIds = new Set(X.beliefs.flatMap((b) => X.beliefPath(b).map((m) => m.id)));
for (const x of hrefs.filter(clientRendered)) ok(stopIds.has(x.split("#")[1]) || milestoneIds.has(x.split("#")[1]), `${x} opens a stop or milestone that exists`);
for (const x of hrefs) if (!clientRendered(x) && !resolves(x === "/" ? "/index" : x)) ok(false, `the page links to ${x}, which does not resolve`);
ok(hrefs.length > 300, `the page's links resolve (${hrefs.length})`);

// 5. Ways in: Learn, Biblical Connections, the Church History Explorer, Beliefs Through History, Defend, topics, prayer.
ok(links(page("/learn"), "/learn/faith-journeys"), "Learn features the journeys");
ok(links(page("/learn/bible/connections"), "/learn/faith-journeys#eucharist"), "Biblical Connections leads to the Eucharist's journey");
ok(links(page("/learn/church-explorer/beliefs"), "/learn/faith-journeys#eucharist-development"), "the Church History Explorer leads to the journey");
ok(links(page("/apologetics/beliefs-through-history/mary"), "/learn/faith-journeys#mary-early"), "Beliefs Through History leads to the journey");
ok(links(page("/apologetics/subjects/eucharist-and-mass"), "/learn/faith-journeys#eucharist-questions"), "Defend leads to the journey's questions");
ok(links(page("/topic/real-presence"), "/learn/faith-journeys#eucharist-teaching"), "a teaching topic leads to its step");
ok(links(page("/topic/how-to-go-to-confession"), "/learn/faith-journeys#confession-living"), "a living topic leads to its step");
ok(links(page("/prayer/rosary"), "/learn/faith-journeys#mary-living"), "a prayer page leads to its journey");
ok(links(page("/examination-of-conscience"), "/learn/faith-journeys#confession-foundations"), "the Examination of Conscience leads to Confession's journey");
// Every link to a journey, anywhere in the built app, opens a journey and a step it has.
const { readdirSync } = await import("node:fs");
const htmlFiles = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? htmlFiles(`${d}/${e.name}`) : e.name.endsWith(".html") ? [`${d}/${e.name}`] : []));
const stagesOf = (j) => {
  const theme = B.themes.find((th) => th.id === j.theme);
  const path = X.beliefPath(X.beliefs.find((b) => b.slug === j.belief));
  const chosen = path.filter((m) => m.stage !== "scripture" && m.stage !== "today" && (!j.milestones || j.milestones.includes(Number(m.id.split("-m-")[1]))));
  const has = {
    foundations: theme?.stops.some((s) => s.testament === "old"),
    christ: theme ? theme.stops.some((s) => s.testament === "new") : path.some((m) => m.stage === "scripture"),
    early: chosen.some((m) => m.stage === "early"),
    development: chosen.some((m) => m.stage !== "early"),
    teaching: j.teaching.length > 0,
    questions: j.questions.length > 0,
    living: j.living.length > 0,
  };
  return F.journeyStages.map((s) => s.id).filter((s) => has[s]);
};
const targets = new Set(F.journeys.flatMap((j) => [j.id, ...stagesOf(j).map((s) => `${j.id}-${s}`)]));
let toJourneys = 0;
for (const f of htmlFiles(`${R}/out`)) {
  for (const [, id] of readFileSync(f, "utf8").matchAll(/href="\/learn\/faith-journeys#([^"]+)"/g)) {
    toJourneys++;
    if (!targets.has(id)) ok(false, `${f.slice(R.length)}: /learn/faith-journeys#${id} opens nothing`);
  }
}
ok(toJourneys > 50, `links into the journeys from across the app resolve (${toJourneys})`);
ok(C.savableItems()["page:faith-journeys"]?.href === "/learn/faith-journeys", "bookmarks");
const index = existsSync(`${R}/out/search-index.json`) ? readFileSync(`${R}/out/search-index.json`, "utf8") : "";
ok(index.includes(`"/learn/faith-journeys"`), "search");
ok(!/faith-journeys/.test(readFileSync(`${R}/content/navigation.ts`, "utf8")), "no new navigation tab");

console.log(`${pass}/${pass + fail} Connected Faith Journeys checks passed`);
if (fail) process.exit(1);
