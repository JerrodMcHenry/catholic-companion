// Church History Explorer (2026-12-15): every mode covers what it should (twelve periods, the 267 popes ending with the
// pope the Holy See names, the 21 councils, the apostles and those after them, the people, nine beliefs), every
// relationship resolves to existing content and states its evidence, and the entry points and deep links hold in the
// built pages. Run after `npm run build`: npm run check:church-explorer
// It checks structure and references only; it says nothing about whether a historical judgment is right.
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const X = await import(`${R}/content/church-explorer.ts`);
const P = await import(`${R}/content/church-explorer-popes.ts`);
const B = await import(`${R}/content/bible-explorer.ts`);
const C = await import(`${R}/content/index.ts`);
const S = await import(`${R}/content/saints.ts`);
let pass = 0,
  fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const page = (route) => {
  const f = `${R}/.next/server/app${route === "/" ? "/index" : route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const links = (h, href) => h.includes(`href="${href.replaceAll("&", "&amp;")}"`);
const hasId = (h, id) => h.includes(`id="${id}"`);
const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// 1. Story of the Church: twelve periods; every year falls in one; every pope, council and person is placed in one.
ok(X.periods.length === 12 && X.periodYears.length === 12 && X.periodGlyphs.length === 12, "twelve periods, each with years and a glyph");
for (const [y, n] of [
  [33, 1],
  [325, 3],
  [1054, 5],
  [1545, 9],
  [1962, 11],
  [2025, 12],
])
  ok(X.periodOf(y) === n, `the year ${y} falls in period ${n}`);
for (const n of X.periods.map((p) => p.number)) {
  ok(X.peopleInPeriod(n).length > 0 && X.popesInPeriod(n).length > 0, `period ${n}: people and popes`);
}

// 2. Popes: all 267 in the Holy See's order, numbered without gaps; the last is the pope the Holy See names today.
ok(X.popes.length === 267 && X.popes.every((p, i) => p.n === i + 1), "267 popes, numbered 1 to 267 without gaps");
ok(new Set(X.popes.map((p) => p.id)).size === 267, "every pope has his own id");
ok(X.popes[0].name === "Peter" && X.popes[266].name === P.currentPope.name, "from Peter to the reigning pope");
ok(/^https:\/\/www\.vatican\.va\//.test(P.currentPope.source) && P.currentPope.evidence.includes(P.currentPope.name), "the reigning pope is verified on vatican.va, with the evidence quoted");
ok(X.popes[130].name === "Leo VIII" && X.popes[131].name === "Benedict V", "the Holy See's order at 131 and 132");
ok(
  X.popes.every((p) => p.period >= 1 && p.period <= 12 && p.years),
  "every pope has years and a period",
);
ok(X.popes[266].years.endsWith("to the present") && X.popes.filter((p) => /present/.test(p.years)).length === 1, "only the reigning pope reigns to the present");
let ordered = true;
for (let i = 1; i < 267; i++) if (X.popes[i].from !== null && X.popes[i - 1].from !== null && X.popes[i].from < X.popes[i - 1].from) ordered = false;
ok(ordered, "the popes' years never run backwards");
for (const [name, id] of Object.entries(X.personOfPope)) ok(X.findPope(name) && X.findPerson(id), `pope ${name} is the person ${id}`);
for (const name of Object.keys(X.popeNotes)) ok(X.findPope(name), `a note on pope ${name} names a pope in the list`);
for (const [name, ms] of Object.entries(X.popeMilestones)) {
  ok(X.findPope(name), `milestones of pope ${name}: the pope exists`);
  for (const [slug, title] of ms)
    ok(
      X.beliefPath(X.beliefs.find((b) => b.slug === slug)).some((m) => m.title === title),
      `${name}: milestone “${title}” in ${slug}`,
    );
}
ok(P.antipopes.length > 0 && P.antipopes.every((a) => a.name && a.years && a.note), "antipopes are listed apart from the succession, each with a note");

// 3. Councils: the 21, in order, each with its question, decisions of a stated kind, recognition and documents.
const KINDS = ["defined", "teaching", "discipline", "history"];
ok(X.councils.length === 21 && new Set(X.councils.map((c) => c.id)).size === 21, "21 councils, each with its own id");
ok(X.councils[0].id === "nicaea-i" && X.councils[20].id === "vatican-ii", "from Nicaea to the Second Vatican Council");
for (const [i, c] of X.councils.entries()) {
  ok(c.question && c.today && c.recognition && c.decisions.length > 0, `${c.id}: question, decisions, today and recognition`);
  ok(
    c.decisions.every((d) => KINDS.includes(d.kind)),
    `${c.id}: every decision says whether it is defined teaching, teaching, discipline or history`,
  );
  ok(i === 0 || c.year >= X.councils[i - 1].year, `${c.id}: in order`);
  ok(X.periodOf(c.year) === c.period, `${c.id}: in the period of its year`);
  ok(c.popes.length > 0 && c.popes.every((n) => X.findPope(n)), `${c.id}: its popes are in the list`);
  ok(
    c.people.every((id) => X.findPerson(id)),
    `${c.id}: its people are in the directory`,
  );
  ok(
    c.beliefs.every((s) => X.beliefs.some((b) => b.slug === s)),
    `${c.id}: its beliefs exist`,
  );
  ok(c.documents.length > 0, `${c.id}: at least one document`);
  for (const d of c.documents) {
    if (typeof d === "string") ok(C.resourcesFor([d]).length === 1, `${c.id}: document ${d} is a resource`);
    else ok(/^https:\/\//.test(d.url) && d.title, `${c.id}: document ${d.title} has a secure link`);
  }
  for (const id of c.media ?? []) ok(C.resourcesFor([id])[0]?.type === "video", `${c.id}: media ${id} is a video resource`);
  for (const t of c.topics ?? []) ok(C.getTopic(t), `${c.id}: topic ${t}`);
  ok(i >= 3 || /Oriental/.test(c.recognition), `${c.id}: the Oriental Orthodox recognition is stated`);
  ok(i >= 7 || /Orthodox/.test(c.recognition), `${c.id}: the Orthodox recognition is stated`);
}

// 4. Apostles: every relationship joins two people in the diagram and says how it is known; nothing is ordained
// without a source that says so; the links to the rest of the app resolve.
const EV = ["scripture", "early", "tradition", "uncertain"];
const aIds = new Set(X.apostles.map((a) => a.id));
ok(X.apostles.filter((a) => a.row === 1).length === 12, "the Twelve, in one row");
ok(
  ["matthias", "paul"].every((id) => aIds.has(id)),
  "Matthias and Paul",
);
for (const a of X.apostles) {
  ok(
    a.facts.every((f) => EV.includes(f.evidence) && f.source),
    `${a.id}: every fact has its evidence and source`,
  );
  if (a.bible)
    ok(
      B.people.some((p) => p.id === a.bible),
      `${a.id}: Bible Explorer person ${a.bible}`,
    );
  if (a.person) ok(X.findPerson(a.person), `${a.id}: directory person ${a.person}`);
  if (a.pope) ok(X.popes[a.pope - 1]?.name.startsWith(a.name.split(" ")[0]), `${a.id}: pope ${a.pope}`);
}
for (const l of X.apostleLinks) {
  ok(aIds.has(l.from) && aIds.has(l.to) && l.from !== l.to, `link ${l.from} → ${l.to}: both in the diagram`);
  ok(EV.includes(l.evidence) && l.source, `link ${l.from} → ${l.to}: evidence and source`);
  ok(!/ordain|consecrat/i.test(l.label) || ["scripture", "early"].includes(l.evidence), `link ${l.from} → ${l.to}: no ordination without a source`);
}
ok(X.succession.others.some((t) => /Orthodox/.test(t)) && X.succession.scripture.length > 0, "succession: Scripture and the Orthodox view");

// 5. People: unique, in a period, in explained groups that may overlap; Doctors are the Church's Doctors.
const cats = new Set(X.categories.map((c) => c.id));
ok(
  X.categories.every((c) => c.explain.length > 40),
  "every group is explained",
);
ok(new Set(X.directory.map((p) => p.id)).size === X.directory.length, "every person has their own id");
const doctors = S.doctorsOfTheChurch.map(fold);
for (const p of X.directory) {
  ok(p.categories.length > 0 && p.categories.every((c) => cats.has(c)), `${p.id}: in at least one known group`);
  ok(p.period >= 1 && p.period <= 12 && p.why, `${p.id}: a period and why they matter`);
  if (p.topic) ok(C.getTopic(p.topic), `${p.id}: topic ${p.topic}`);
  if (p.categories.includes("doctors"))
    ok(
      doctors.some((d) => fold(p.name).startsWith(d.split(" ")[0])),
      `${p.id}: a Doctor of the Church`,
    );
}
ok(X.directory.filter((p) => p.categories.length > 1).length > 10, "the groups overlap, as the page says");

// 6. Beliefs: each a path from Scripture to today, in stage order; definitions found; subjects and themes resolve.
const ORDER = X.stages.map((s) => s.id);
let defined = 0;
for (const b of X.beliefs) {
  const path = X.beliefPath(b);
  ok(path[0].stage === "scripture" && path.at(-1).stage === "today", `${b.slug}: from Scripture to today`);
  ok(
    path.every((m, i) => i === 0 || ORDER.indexOf(m.stage) >= ORDER.indexOf(path[i - 1].stage)),
    `${b.slug}: stages in order`,
  );
  ok(
    path.every((m, i) => m.id === `${b.slug}-m-${i + 1}`),
    `${b.slug}: milestone ids`,
  );
  defined += path.filter((m) => m.defined).length;
  ok(
    path.every((m) => m.kind === "scripture" || m.kind === "today" || X.claimLabel[m.kind]),
    `${b.slug}: every milestone states its kind`,
  );
  for (const t of X.bibleThemes[b.slug] ?? [])
    ok(
      B.themes.some((x) => x.id === t),
      `${b.slug}: Bible theme ${t}`,
    );
}
ok(X.beliefs.length === 9, "nine beliefs");
ok(defined === X.definitions.length, `every listed definition is found (${defined} of ${X.definitions.length})`);
ok(
  X.subjects.every((s) => X.beliefs.some((b) => b.slug === s.belief)),
  "every subject leads to a belief",
);

// 7. Relationships the panels draw from text: they name what they say they name.
ok(X.milestonesNaming("ignatius-of-antioch").length > 0, "Ignatius of Antioch in the beliefs' histories");
ok(X.milestonesOfCouncil("trent").length > 0 && X.milestonesOfCouncil("nicaea-i").length > 0, "Trent and Nicaea in the beliefs' histories");
for (const n of [1, 3, 9, 12]) ok(X.periodSteps(n).length >= 2 && X.periodSteps(n).length <= 3, `period ${n}: two or three next steps`);
for (const c of X.councils) ok(X.councilSteps(c).length >= 2 && X.councilSteps(c).length <= 3, `${c.id}: two or three next steps`);

// 8. Built pages: each mode answers its question, invites a choice, and carries the ids its deep links open.
const routes = Object.fromEntries(X.churchModes.map((m) => [m.id, m.href]));
const built = Object.fromEntries(Object.entries(routes).map(([k, r]) => [k, page(r)]));
for (const m of X.churchModes) {
  const h = built[m.id];
  ok(h.length > 0, `${m.href} is built`);
  ok(h.includes(m.question.replaceAll("'", "&#x27;")) || h.includes(m.question), `${m.id}: its question`);
  ok(/Select|Choose/.test(h) && h.includes("New to Church history?"), `${m.id}: a hint and the newcomer's pointer`);
  ok(
    X.churchModes.every((o) => links(h, o.href)),
    `${m.id}: links to every mode`,
  );
  ok(h.includes("not yet been reviewed by qualified historians or theologians"), `${m.id}: the review notice`);
}
for (const p of X.periods) ok(hasId(built.story, `period-${p.number}`), `story: #period-${p.number}`);
for (const p of X.popes) if (!hasId(built.popes, p.id)) ok(false, `popes: #${p.id}`);
ok(
  X.popes.every((p) => hasId(built.popes, p.id)),
  "popes: every pope can be opened from a link",
);
ok(
  X.councils.every((c) => hasId(built.councils, c.id)),
  "councils: every council can be opened from a link",
);
ok(
  X.directory.every((p) => hasId(built.people, p.id)),
  "people: every person can be opened from a link",
);
ok(
  X.apostles.every((a) => hasId(built.apostles, a.id)),
  "apostles: everyone in the diagram can be opened from a link",
);
ok(
  X.beliefs.every((b) => hasId(built.beliefs, b.slug)),
  "beliefs: every belief can be opened from a link",
);
ok(built.popes.includes(P.currentPope.evidence.slice(0, 40)) || built.popes.includes(P.currentPope.source), "popes: the Holy See's source for the reigning pope");

// 9. Ways in: Learn, the Church History overview, Defend, Beliefs Through History, the Bible Explorer and topics.
ok(links(page("/learn"), "/learn/church-explorer"), "Learn features the Church History Explorer");
ok(links(page("/learn/church-history"), "/learn/church-explorer"), "The History of Christ's Church links to the explorer");
ok(links(page("/apologetics"), "/learn/church-explorer"), "Defend links to the explorer");
ok(links(page("/apologetics/beliefs-through-history"), "/learn/church-explorer/beliefs"), "Beliefs Through History links to the paths");
ok(links(page("/apologetics/beliefs-through-history/eucharist-and-mass"), "/learn/church-explorer/beliefs#eucharist-and-mass"), "a belief's page links to its path");
ok(links(page("/learn/bible/connections"), "/learn/church-explorer/beliefs#eucharist-and-mass"), "Biblical Connections leads on to the belief's history");
ok(links(page("/topic/council-of-nicaea"), "/learn/church-explorer/councils#nicaea-i"), "the Nicaea topic links to the council");
ok(links(page("/topic/augustine-of-hippo"), "/learn/church-explorer/people#augustine-of-hippo"), "a saint's profile links to the person");
// Every link into the explorer, anywhere in the built app, opens something that exists (milestones and the popes of a
// period are opened in the browser, so the export check leaves them to this one).
const { readdirSync } = await import("node:fs");
const htmlFiles = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? htmlFiles(`${d}/${e.name}`) : e.name.endsWith(".html") ? [`${d}/${e.name}`] : []));
const targets = {
  "": new Set(X.periods.map((p) => `period-${p.number}`)),
  apostles: new Set([...aIds, "succession-title"]),
  popes: new Set([...X.popes.map((p) => p.id), ...X.periods.map((p) => `period-${p.number}`)]),
  councils: new Set(X.councils.map((c) => c.id)),
  people: new Set(X.directory.map((p) => p.id)),
  beliefs: new Set(X.beliefs.flatMap((b) => [b.slug, ...X.beliefPath(b).map((m) => m.id)])),
};
let deep = 0;
for (const f of existsSync(`${R}/out`) ? htmlFiles(`${R}/out`) : []) {
  for (const [, mode, id] of readFileSync(f, "utf8").matchAll(/href="\/learn\/church-explorer(?:\/([a-z]+))?#([^"]+)"/g)) {
    deep++;
    if (!targets[mode ?? ""]?.has(id)) ok(false, `${f.slice(R.length)}: /learn/church-explorer/${mode ?? ""}#${id} opens nothing`);
  }
}
ok(deep > 50, `deep links into the explorer resolve (${deep})`);
const saved = C.savableItems();
for (const m of X.churchModes) ok(saved[`page:church-explorer-${m.id}`]?.href === m.href, `bookmarks: ${m.id}`);
const index = existsSync(`${R}/out/search-index.json`) ? readFileSync(`${R}/out/search-index.json`, "utf8") : "";
for (const m of X.churchModes) ok(index.includes(`"${m.href}"`), `search: ${m.href}`);
const nav = readFileSync(`${R}/content/navigation.ts`, "utf8");
ok(!/church-explorer/.test(nav), "no new navigation tab");

console.log(`${pass}/${pass + fail} Church History Explorer checks passed`);
if (fail) process.exit(1);
