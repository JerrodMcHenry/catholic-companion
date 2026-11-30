// Examination of Conscience regression check (DL5). npm run check:examination
// Privacy: the page asks for, records and stores nothing (no fields, checklists, forms or storage). Curation: every
// examination is a verified registry resource linked to its publisher, PDFs are marked as PDFs, nothing is held,
// and the children's and teenagers' examinations carry their review flag. Teaching: the three conditions for mortal
// sin, no judgment of anyone's sins, temptation and abuse suffered are not sins, scrupulosity guidance with support.
// Navigation: Today, the Prayer Companion, Live the Faith and the Confession and OCIA topics link to it. Search and Saved.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

const C = await import(`${R}/content/index.ts`);
const E = await import(`${R}/content/examination.ts`);
const held = new Set(JSON.parse(read("docs/evidence/held-recordings.json")).recordings.map((h) => h.id));
const page = read("app/examination-of-conscience/page.tsx");
const data = read("content/examination.ts");

// Privacy
for (const [f, t] of [["page", page], ["content/examination.ts", data]]) {
  ok(!/<input|<textarea|<select|<form|type="checkbox"|contentEditable|localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|navigator\.sendBeacon/.test(t), `${f}: no fields, forms, storage or network calls`);
}
ok(/kind="page" id="examination-of-conscience"/.test(page), "Save bookmarks the page itself");
ok(C.savableItems()["page:examination-of-conscience"]?.href === "/examination-of-conscience", "Saved: page:examination-of-conscience");
ok(/"page"/.test(read("lib/bookmarks.ts")), "bookmarks accept the page kind");
ok(/nothing to tick/.test(page) && /not recorded|is recorded, stored/.test(page), "the page says that nothing is recorded");

// Curation
const evidence = read("docs/evidence/dl5-examination-sources.md");
const ids = E.examGroups.flatMap((g) => g.resources);
ok(new Set(ids).size === ids.length, "each examination listed once");
for (const id of [...ids, "jesuits-ignatian-examen"]) {
  const r = C.resources.find((x) => x.id === id);
  ok(r, `examination ${id} is in the registry`);
  if (!r) continue;
  ok(!held.has(id), `${id} is held`);
  ok(/^https:\/\//.test(r.url) && !r.url.includes("catholic-companion"), `${id}: links to the publisher, not a copy`);
  ok(r.format === "PDF" ? /\.pdf$/i.test(r.url) && r.pages > 0 : !/\.pdf$/i.test(r.url), `${id}: PDF marking matches the link`);
  ok(evidence.includes(r.url), `${id}: verification recorded in dl5-examination-sources.md`);
}
for (const g of ["everyone", "married", "single", "first-and-returning"]) ok(E.examGroups.some((x) => x.id === g), `coverage: ${g}`);
// Children's and teenagers' examinations: held until safeguarding and pastoral review (DL5 closeout). They exist only in
// the internal inventory, never in the registry, a recommendation card, search or Saved.
const youth = JSON.parse(read("docs/evidence/dl5-held-examinations.json")).held;
ok(youth.length === 2, "the internal inventory keeps the two youth examinations");
const savable = C.savableItems();
for (const y of youth) {
  ok(!C.resources.some((r) => r.id === y.id || r.url === y.url), `${y.id} must not be in the registry until reviewed`);
  ok(!JSON.stringify(E.examGroups).includes(y.id) && !page.includes(y.url), `${y.id} must not be recommended on the page`);
  ok(!Object.keys(savable).some((k) => k.endsWith(`:${y.id}`)) && !Object.values(savable).some((s) => s.href === y.url), `${y.id} must not be savable`);
}
ok(!E.examGroups.some((g) => /children|teen|young/i.test(g.id + g.title + g.audience)), "no children's or teenagers' group is shown");
ok(!/Grades-10-12-Guide-to-Confession|Confession%20Guide%20Digital/.test(JSON.stringify(C.resources)), "excluded examinations (recorded in the evidence) stay out");
ok(E.dailyExamen.length === 5, "the daily Examen has five steps");

// Teaching and safeguarding
ok(/grave matter<\/strong>/.test(page) && /full knowledge/.test(page) && /deliberate consent/.test(page), "the three conditions for mortal sin");
ok(/cannot tell you whether something you did was a mortal sin/.test(page), "no judgment of a person's sins");
ok(/Temptation is not sin/.test(page) && /Unwanted thoughts and feelings are not choices/.test(page), "temptation and unwanted thoughts are not sins");
ok(/What others did to you is not your sin/.test(page), "abuse suffered is not the person's sin");
ok(/scrupulosity/.test(page) && /one regular confessor/.test(page) && /mental-health professional/.test(page) && /tel:988/.test(page), "scrupulosity guidance with confessor and mental-health support");
ok(/prayers\["act-of-contrition"\]/.test(page) && /how-to-go-to-confession/.test(page), "reuses the Act of Contrition and the Confession guide");
ok(/not a requirement|not a duty/.test(page), "the daily Examen is not presented as an obligation");
for (const s of [...Object.values(E.examinationTopics).flat()]) ok(C.getTopic(s), `topic ${s} exists`);

// Navigation
ok(/dailyExamen/.test(read("app/today/page.tsx")) && /EXAMINATION_HREF/.test(read("app/today/page.tsx")), "Today: the short Examen and the link in Evening with God");
const todayPage = read("app/today/page.tsx");
ok(todayPage.indexOf("dailyExamen.map") > todayPage.indexOf('id="evening"'), "Today: the Examen sits in Evening with God");
const P = await import(`${R}/content/prayers.ts`);
ok(JSON.stringify(P.getPrayerCollection("evening")).includes("/examination-of-conscience"), "Prayer Companion: the evening prayers link the page");
ok(read("app/prayer/page.tsx").includes('href="/examination-of-conscience"'), "Prayer Companion hub links the page");
ok(read("app/live/page.tsx").includes('href: "/examination-of-conscience"'), "Live the Faith links the page");
ok(/examinationTopics\.linkFrom\.includes\(topic\.slug\)/.test(read("app/topic/[slug]/page.tsx")), "Confession and OCIA topics link the page");
for (const s of ["how-to-go-to-confession", "confession", "mortal-and-venial-sin", "returning-to-the-church", "how-to-become-catholic", "what-is-ocia"]) ok(E.examinationTopics.linkFrom.includes(s), `${s} links the page`);
ok(!/examination/i.test(read("app/page.tsx")) && !/examination/i.test(read("components/today-card.tsx")), "the homepage is unchanged");

ok(/Forgetting is not a sin/.test(page) && /CCC 1493/.test(page) && /Deliberately holding back/.test(page) && /Do not go back over sins that have already been confessed/.test(page), "forgotten, remembered and concealed sins are distinguished, with the scrupulosity safeguard");

// Search
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
const entries = searchEntries();
const index = buildIndex(entries);
const top = (q, n) => crisisResults(q, search(index, q)).slice(0, n).map((r) => r.entry.href);
for (const [q, href, n] of [
  ["examination of conscience", "/examination-of-conscience", 1], ["daily examen", "/examination-of-conscience", 3],
  ["preparing for confession", "/examination-of-conscience", 3], ["first confession", "/examination-of-conscience", 3],
  ["returning to confession", "/examination-of-conscience", 3], ["scrupulosity", "/examination-of-conscience", 3],
  ["ten commandments", "/topic/ten-commandments", 1], ["mortal sin", "/topic/mortal-and-venial-sin", 1], ["venial sin", "/topic/mortal-and-venial-sin", 1],
  ["act of contrition", "/topic/how-to-go-to-confession", 3], ["how to go to confession", "/topic/how-to-go-to-confession", 1],
]) ok(top(q, n).includes(href), `search "${q}" should reach ${href} in the top ${n}; got ${top(q, n).join(", ")}`);
ok(entries.find((e) => e.href === "/examination-of-conscience")?.safety === "avoid-in-crisis", "the page is never listed under crisis guidance");
for (const y of youth) ok(!entries.some((e) => e.href === y.url), `search must not list ${y.id}`);
ok(!/for teens|for children|for young adults/.test(JSON.stringify(entries.find((e) => e.href === "/examination-of-conscience"))), "search does not advertise youth examinations");
for (const q of ["I want to die because of my sins", "I want to kill myself", "my husband hits me and I feel guilty", "someone is hurting me"]) ok(!top(q, 10).includes("/examination-of-conscience"), `crisis search "${q}" must not offer the examination page`);

// Built page (after npm run build)
const built = `${R}/.next/server/app/examination-of-conscience.html`;
if (existsSync(built)) {
  const html = readFileSync(built, "utf8");
  ok(!/<input|<textarea|<form/.test(html), "built page: no inputs or forms");
  ok(/Open PDF guide/.test(html) && /Web page · USCCB/.test(html), "built page: PDF and web examinations are distinguished");
  ok(/noindex/.test(html), "built page: not offered to search engines during development");
  const conf = readFileSync(`${R}/.next/server/app/topic/how-to-go-to-confession.html`, "utf8");
  ok(conf.includes('href="/examination-of-conscience"'), "built: How to Go to Confession links the page");
} else console.log("(no build found: run `npm run build` to check the built page)");

console.log(problems.length ? problems.join("\n") : "Examination of Conscience checks passed");
console.log(`${checks - problems.length}/${checks} Examination of Conscience checks passed`);
if (problems.length) process.exit(1);
