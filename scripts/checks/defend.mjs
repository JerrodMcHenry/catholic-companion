// Defend: answers to objections (2026-12-15). Each objection has a stable id and link that the built page carries; the
// second rounds, "where things stand" notes, verses and early witnesses are complete; Defend's lists link to the
// objection itself; search finds an objection from the words people use and from the verse it turns on, without
// displacing the pages questions already reach, and never under crisis guidance. Structural only: it cannot judge
// whether an argument is sound or a source fairly read. Run after `npm run build`: npm run check:defend
import { existsSync, readFileSync, readdirSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const { books } = await import(`${R}/content/scripture/index.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const page = (route) => {
  const f = `${R}/.next/server/app${route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const links = (h, href) => h.includes(`href="${href.replaceAll("&", "&amp;")}"`);

// 1. Data: ids, exchanges, verses, witnesses.
const all = C.debateTopics.flatMap((t) => t.debate.perspectives.flatMap((p) => p.arguments.map((a) => ({ t, p, a }))));
ok(all.length >= 172, `every objection is counted (${all.length})`);
ok(new Set(all.map((x) => x.a.id)).size === all.length, "objection ids are unique");
for (const { t, a } of all) {
  ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.id), `${t.slug}: id "${a.id}" is a plain link name`);
  if (a.reply) ok(a.reply.objection.length > 40 && a.reply.response.length > 80, `${t.slug}#${a.id}: the further objection and its reply are both written`);
  if (a.standing) ok(a.standing.length > 80, `${t.slug}#${a.id}: where things stand is written`);
  for (const v of a.verses ?? []) {
    const m = v.match(/^(.+) (\d+):(\d+)(?:[–-](\d+))?$/);
    const book = m && books.find((b) => b.name === m[1]);
    ok(Boolean(book) && Number(m[2]) <= book.chapters, `${t.slug}#${a.id}: verse "${v}" names a book and chapter of the Bible`);
  }
  for (const q of a.ask ?? []) ok(q.trim().length > 3 && !/\?$/.test(q), `${t.slug}#${a.id}: everyday wording "${q}" is a statement (questions open the topic page)`);
}
for (const t of C.debateTopics) for (const f of t.debate.fathers ?? []) if (f.limits !== undefined) ok(f.limits.length > 40, `${t.slug}: ${f.name}: what the witness does not show is written`);
// The second rounds reach the priority subjects of the brief.
const rounds = (slugs) => all.filter((x) => slugs.includes(x.t.slug) && x.a.reply).length;
for (const [subject, slugs] of Object.entries({
  "God's existence": ["does-god-exist"],
  "Jesus and the Resurrection": ["resurrection", "divinity-of-jesus"],
  "Scripture, Tradition and the canon": ["sola-scriptura", "catholic-bible-books"],
  "The Church and the papacy": ["peter-the-rock", "did-jesus-found-a-church", "apostolic-succession"],
  "The Eucharist and the Mass": ["real-presence", "mass-as-sacrifice"],
  Salvation: ["faith-and-works"],
  Mary: ["perpetual-virginity", "immaculate-conception", "why-honor-mary"],
  "Saints and images": ["praying-directly-to-god", "statues-and-images"],
  Confession: ["why-confess-to-a-priest"],
  Baptism: ["infant-baptism"],
  Purgatory: ["purgatory"],
  "The Trinity and Christ's divinity": ["trinity-in-scripture", "divinity-of-jesus"],
  "Evil and suffering": ["problem-of-evil"],
  "The reliability of the Gospels": ["understanding-the-four-gospels"],
  "Inspiration, inerrancy and the manuscripts": ["inerrancy"],
  "Objective morality and natural law": ["how-catholics-decide-right-and-wrong"],
})) ok(rounds(slugs) >= 1, `${subject}: at least one objection is answered a second time`);
// The objections the owner named, each answered as its own objection.
for (const [slug, id] of [["praying-directly-to-god", "one-mediator-saints"], ["apostolic-succession", "call-no-man-father"], ["perpetual-virginity", "brothers-of-jesus"], ["immaculate-conception", "all-have-sinned"], ["mass-as-sacrifice", "once-for-all"], ["faith-and-works", "thief-on-the-cross"], ["statues-and-images", "second-commandment"], ["real-presence", "figurative-speech"], ["faith-and-works", "faith-alone"], ["purgatory", "not-in-scripture"], ["why-honor-mary", "worship-mary"], ["divinity-of-jesus", "never-said-i-am-god"]])
  ok(all.some((x) => x.t.slug === slug && x.a.id === id), `the objection ${slug}#${id} exists`);
for (const g of C.commonArguments) for (const i of g.items) if (i.objection) ok(all.some((x) => x.t.slug === i.slug && x.a.id === i.objection), `"${i.claim}" points to an objection on its page (${i.slug}#${i.objection})`);

// 2. Built pages: each objection's anchor, the open section, the answer's tools.
for (const t of C.debateTopics) {
  const h = page(`/topic/${t.slug}`);
  ok(h.length > 0, `/topic/${t.slug} was built`);
  for (const p of t.debate.perspectives) for (const a of p.arguments) ok(h.includes(`id="objection-${a.id}"`), `/topic/${t.slug}: #objection-${a.id} is on the page`);
  ok(!/<details[^>]*>\s*<summary[^>]*>\s*<span id="objections"/.test(h) && h.includes('id="objections"'), `/topic/${t.slug}: the objections section is open, not a closed disclosure`);
  ok(h.includes("Copy answer") && h.includes("Share link"), `/topic/${t.slug}: the answer can be copied and shared`);
  ok(h.includes("How the case is built") && h.includes('aria-label="In this answer"'), `/topic/${t.slug}: the map of how the case is built`);
  if ((t.teaching.scripture ?? []).length) ok(h.includes("Key Scripture:"), `/topic/${t.slug}: key Scripture with the short answer`);
  if (t.teaching.catechism?.length) ok(h.includes('id="church-teaching"'), `/topic/${t.slug}: Church teaching has its anchor`);
}
const defend = page("/apologetics");
for (const g of C.commonArguments) for (const i of g.items) ok(links(defend, C.objectionHref(i)), `/apologetics links "${i.claim}" to ${C.objectionHref(i)}`);
ok(defend.includes('id="verses"'), "/apologetics: objections by Bible verse");
for (const { t, a } of all) if (a.verses?.length) ok(links(defend, `/topic/${t.slug}#objection-${a.id}`), `/apologetics#verses links ${t.slug}#${a.id}`);
ok(links(page("/apologetics/protestantism"), "/topic/faith-and-works#objection-faith-alone"), "/apologetics/protestantism links the further exchange on faith alone");

// 2b. Defend's four experiences (2026-12-15): each with its own address, the earlier anchors inside them, counts
// computed from the content, every objection reachable without search, the curated list labelled as such.
const { apologeticsSubjects, featuredObjections, evidenceStrands, pathway } = await import(`${R}/content/apologetics.ts`);
const text = defend.replaceAll("<!-- -->", "");
for (const id of ["find", "compare", "evidence", "study"]) ok(defend.includes(`id="${id}" data-experience`) && links(defend, `#${id}`), `/apologetics: the ${id} experience has its own address`);
for (const id of ["subjects", "verses", "arguments", "questions", "more", "traditions", "christians-title", "case", "history", "scripture", "reason", "pathway", "resources", ...C.commonArguments.map((_, i) => `objections-${i + 1}`)])
  ok(defend.includes(`id="${id}"`), `/apologetics: the anchor #${id} is kept`);
ok(text.includes(`${all.length} objections are answered on ${C.debateTopics.length} topic pages`), `/apologetics: the objection total (${all.length}) is computed and shown`);
ok(defend.includes("Common objections, in everyday words"), "/apologetics: the curated objections are labelled as such");
const curated = C.commonArguments.flatMap((g) => g.items).length;
ok(text.includes(`${curated} objections as people usually put them`), `/apologetics: the curated count (${curated}) is shown`);
for (const { t, a } of all) ok(links(defend, `/topic/${t.slug}#objection-${a.id}`), `/apologetics: ${t.slug}#${a.id} can be reached without search`);
for (const s of apologeticsSubjects) {
  const ts = [...s.key, ...s.more].map((x) => C.getTopic(x)).filter((t) => t.debate);
  const n = ts.reduce((k, t) => k + t.debate.perspectives.reduce((j, p) => j + p.arguments.length, 0), 0);
  if (n) ok(text.includes(`${n} objection${n === 1 ? "" : "s"} answered on ${ts.length} page`), `/apologetics: ${s.title} says what its count means (${n} objections)`);
  const sp = page(`/apologetics/subjects/${s.slug}`);
  if (n) ok(sp.includes('id="every-objection"') && ts.every((t) => t.debate.perspectives.every((p) => p.arguments.every((a) => links(sp, `/topic/${t.slug}#objection-${a.id}`)))), `/apologetics/subjects/${s.slug}: every objection on its pages is listed`);
}
for (const [slug, id] of featuredObjections) ok(links(defend, `/topic/${slug}#objection-${id}`) && all.some((x) => x.t.slug === slug && x.a.id === id), `/apologetics: featured objection ${slug}#${id} exists and is linked`);
for (const s of evidenceStrands) ok(defend.includes(s.title) && s.limit.length > 40, `/apologetics: the evidence strand "${s.title}" says what it cannot show alone`);
for (const href of ["/learn/bible/connections", "/learn/church-explorer", "/apologetics/beliefs-through-history", "/topic/who-are-the-church-fathers", "/topic/apostolic-succession", "/learn/scripture/how-we-got-the-bible", "/learn/faith-journeys"])
  ok(defend.includes(`href="${href}`), `/apologetics: Explore the Evidence links ${href}`);
ok((defend.match(/role="tab"/g) ?? []).length >= 9, "/apologetics: the pathway, traditions and verses are selectable");
// Static checks only: the fallback rule is present and layered so it can win (rendered visibility needs a browser).
ok(defend.includes("@layer base{[data-experience][hidden]{display:block!important}}"), "/apologetics: the no-JavaScript rule for the experiences is in the base layer");
for (const t of C.debateTopics) ok(/aria-label="Parts of the case"/.test(page(`/topic/${t.slug}`)) && page(`/topic/${t.slug}`).includes("The Catholic claim:"), `/topic/${t.slug}: the case map states the claim and its parts`);

// 3. Every link to an objection anywhere in the build names an objection that exists on that page.
const ids = new Set(all.map(({ t, a }) => `/topic/${t.slug}#objection-${a.id}`));
let objectionLinks = 0;
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : e.name.endsWith(".html") ? [`${dir}/${e.name}`] : []));
for (const f of walk(`${R}/.next/server/app`)) {
  for (const m of readFileSync(f, "utf8").matchAll(/href="(\/topic\/[a-z0-9-]+#objection-[a-z0-9-]+)"/g)) {
    objectionLinks++;
    ok(ids.has(m[1]), `${f.slice(R.length)}: ${m[1]} names an objection`);
  }
}
ok(objectionLinks > 100, `links to objections across the app (${objectionLinks})`);

// 4. Search: the words people use, and the verse, reach the objection; questions still reach the topic; crisis
// searches never list an argument.
const idx = buildIndex(searchEntries());
const top = (q) => crisisResults(q, search(idx, q))[0]?.entry.href;
for (const [q, href] of [
  ["Jesus is the only mediator", "/topic/praying-directly-to-god#objection-one-mediator-saints"],
  ["Call no man father", "/topic/apostolic-succession#objection-call-no-man-father"],
  ["Jesus had brothers", "/topic/perpetual-virginity#objection-brothers-of-jesus"],
  ["All have sinned", "/topic/immaculate-conception#objection-all-have-sinned"],
  ["It is finished", "/topic/mass-as-sacrifice#objection-once-for-all"],
  ["The thief on the cross wasn't baptized", "/topic/faith-and-works#objection-thief-on-the-cross"],
  ["Catholics worship statues", "/topic/statues-and-images#objection-second-commandment"],
  ["The Eucharist is symbolic", "/topic/real-presence#objection-figurative-speech"],
  ["Faith alone saves us", "/topic/faith-and-works#objection-faith-alone"],
  ["Purgatory isn't in the Bible", "/topic/purgatory#objection-not-in-scripture"],
  ["Catholics worship Mary", "/topic/why-honor-mary#objection-worship-mary"],
  ["Matthew 23:9", "/topic/apostolic-succession#objection-call-no-man-father"],
  ["Romans 3:23", "/topic/immaculate-conception#objection-all-have-sinned"],
  ["2 Timothy 3:16-17", "/topic/sola-scriptura#objection-scripture-equips"],
  ["John 6:63", "/topic/real-presence#objection-flesh-profits-nothing"],
  ["James 2:24", "/topic/faith-and-works#objection-faith-alone"],
  ["Mark 6:3", "/topic/perpetual-virginity#objection-brothers-of-jesus"],
  ["Matthew 16:18", "/topic/peter-the-rock#objection-petros-and-petra"],
  ["Why do Catholics pray to Mary?", "/topic/why-honor-mary"],
  ["Why do Catholics confess to priests?", "/topic/why-confess-to-a-priest"],
  ["Why do Catholics have more books in the Bible?", "/topic/catholic-bible-books"],
  ["Where does Jesus establish the papacy?", "/topic/peter-the-rock"],
  ["Is purgatory biblical?", "/topic/purgatory"],
])
  ok(top(q) === href, `search "${q}" opens ${href} first (got ${top(q)})`);
for (const q of ["I want to die", "I want to kill myself", "my husband hits me", "I was abused by a priest", "suicide"]) ok(!crisisResults(q, search(idx, q)).some((r) => r.entry.kind === "objection"), `crisis search "${q}" lists no objection`);
ok(searchEntries().filter((e) => e.kind === "objection").length === all.length, "every objection is in search");

// Refinement (2026-12-16): regression checks for the changed presentation.
{
  const src = readFileSync(`${R}/app/apologetics/page.tsx`, "utf8");
  // A compact header with registered art, then search and the four ways in; no global view state of Today's kind.
  ok(/artFor\("page", "apologetics"\)/.test(src) && defend.indexOf("Defend the Faith</h1>") < defend.indexOf('id="defend-search"') && defend.indexOf('id="defend-search"') < defend.indexOf('aria-label="Ways to use Defend the Faith"'), "/apologetics: header art, then search, then the four destinations");
  ok(!/today-views|data-tv|TODAY_BOOT/.test(src + defend), "/apologetics: does not use Today's view mechanism");
  for (const [id, label] of [["subjects", "Answers by subject"], ["common", "Objections people raise most"], ["verses", "Look up a Bible verse"], ["arguments", "Every objection"]]) ok(defend.includes(`href="#${id}"`) && defend.includes(`id="${id}"`), `/apologetics: Find an Answer links its section ${label}`);
  // No doubled closing quotation marks anywhere an objection is quoted.
  for (const [route, h] of [["/apologetics", defend], ["/topic/real-presence", page("/topic/real-presence")]]) ok(!/[”"]”|”[”"]/.test(h.replaceAll("<!-- -->", "").replace(/<[^>]+>/g, "")), `${route}: no doubled quotation marks`);
  // The verse lookup offers all 73 books, marking those with indexed verses.
  const options = [...text.matchAll(/<option value="(\d+)"[^>]*>([^<]*)/g)];
  ok(options.length === 73, `/apologetics: the verse lookup offers all 73 books (${options.length})`);
  ok(options.filter(([, , t]) => /none indexed/.test(t)).length === 73 - new Set(all.flatMap(({ a }) => (a.verses ?? []).map((v) => v.replace(/ \d.*$/, "")))).size, "/apologetics: books without indexed verses are marked as such");
  // Compare Beliefs shows Protestantism's questions by theme; every question is still there.
  for (const theme of ["Scripture and authority", "Salvation and grace", "Mary and the saints"]) ok(text.includes(`>${theme}</h5>`), `/apologetics: Compare Beliefs theme "${theme}"`);
  for (const t of C.debatesFor("protestantism")) ok(text.includes(`>${t.question}</span>`), `/apologetics: Compare Beliefs still lists "${t.question}"`);
  // Explore the Evidence: each strand with its registered art and credit; Study: all steps in sight, saving inside each card.
  ok((text.match(/About this work/g) ?? []).length >= 5, "/apologetics: the header and the four strands credit their art");
  ok(pathwayStepsShown(), "/apologetics: every step of the study path is listed in order");
  ok(!/<li[^>]*data-media-kind[^>]*class="flex min-w-0 items-stretch/.test(defend), "/apologetics: recordings keep their Save button inside the card");
  // Search keeps the way back to Defend.
  ok(/from=\{\{ href: "\/apologetics", label: "Defend the Faith" \}\}/.test(src) && /Back to \{from.label\}/.test(readFileSync(`${R}/components/search.tsx`, "utf8")), "search from Defend offers the way back to it");
  // Argument pages: the way back to Defend, the parts of the answer in sight, objections before resources.
  const rp = page("/topic/real-presence");
  ok(links(rp, "/apologetics/subjects/eucharist-and-mass") && rp.indexOf("Defend: The Eucharist") < rp.indexOf("</h1>"), "/topic/real-presence: the Defend subject is offered at the top");
  ok(rp.includes('aria-label="Parts of this answer"') && links(rp, "#objections") && links(rp, "#case"), "/topic/real-presence: the parts of the answer are linked");
  ok(rp.indexOf('id="objections"') < rp.indexOf('id="watch"') && rp.indexOf('id="teaching"') < rp.indexOf('id="objections"'), "/topic/real-presence: objections follow the evidence and come before resources");
  for (const t of C.topics.filter((x) => !x.debate).slice(0, 20)) ok(!page(`/topic/${t.slug}`).includes('aria-label="Parts of this answer"'), `/topic/${t.slug}: pages without arguments are unchanged (no parts menu)`);
}
function pathwayStepsShown() {
  const steps = [...defend.matchAll(/<li id="step-(\d+)"/g)].map((m) => Number(m[1]));
  return steps.length === pathway.length && steps.every((n, i) => n === i + 1) && pathway.every((p) => text.includes(p.title));
}

console.log(fail ? `${pass}/${pass + fail} Defend checks passed` : `${pass}/${pass} Defend checks passed`);
if (fail) process.exit(1);
