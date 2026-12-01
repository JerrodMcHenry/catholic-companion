// Novenas and Devotions regression check (DL7). npm run check:devotions
// Curation: every novena links to one verified registry resource (never copied), nothing held is used, every internal
// link resolves, and the life-circumstance groups reuse Faith & Life. Timing: every year's nine days come from the
// calendar (movable feasts) or the publisher's fixed dates. Teaching: the safeguards are present and sourced, private
// revelations are labelled, and no promise of an outcome appears in the curated text. Privacy: nothing is stored.
// Integration (hub, Today, search, Saved) is checked once the hub exists.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

const C = await import(`${R}/content/index.ts`);
const D = await import(`${R}/content/devotions.ts`);
const L = await import(`${R}/lib/devotions.ts`);
const P = await import(`${R}/content/prayers.ts`);
const held = new Set(JSON.parse(read("docs/evidence/held-recordings.json")).recordings.map((h) => h.id));
const byId = new Map(C.resources.map((r) => [r.id, r]));

// 1. Curation and links
const timingIds = L.NOVENA_TIMINGS.map((n) => n.id);
ok(JSON.stringify(D.novenas.map((n) => n.id).sort()) === JSON.stringify([...timingIds].sort()), "every novena has timing, and every timing a novena");
ok(D.novenas.length >= 8 && D.novenas.length <= 12, `an introductory collection of about ten novenas (found ${D.novenas.length})`);
ok(D.devotions.length === 12, `twelve traditional devotions (found ${D.devotions.length})`);
const used = new Set();
for (const n of D.novenas) {
  const r = byId.get(n.resource);
  ok(r, `${n.id}: resource ${n.resource} is in the registry`);
  ok(r && !r.access, `${n.id}: its text is free to read`);
  ok(r && /^https:\/\//.test(r.url), `${n.id}: secure link`);
  ok(r && (r.format !== "PDF" || r.pages > 0), `${n.id}: PDFs carry their page count`);
  for (const id of [n.resource, ...(n.more ?? [])]) { ok(byId.has(id), `${n.id}: ${id} exists`); used.add(id); }
  for (const f of ["about", "purpose", "begin"]) ok(n[f] && n[f].length > 20, `${n.id}: ${f}`);
}
for (const d of D.devotions) {
  for (const id of d.resources ?? []) { ok(byId.has(id), `${d.id}: ${id} exists`); used.add(id); }
  ok(d.links.length + (d.resources ?? []).length > 0, `${d.id}: links to existing content or an official source`);
  ok(d.sources.length > 0, `${d.id}: cites the Church's guidance`);
}
for (const id of used) ok(!held.has(id), `${id} is held and must not be used`);
const sections = new Map(P.prayerCollections.map((c) => [c.slug, new Set(c.sections.map((s) => s.id))]));
const devotionIds = new Set(D.devotions.map((d) => d.id));
const internal = (href, where) => {
  const [path, hash] = href.split("#");
  if (!path) return ok(devotionIds.has(hash?.replace(/^devotion-/, "")), `${where}: ${href} names a devotion`);
  if (path.startsWith("/topic/")) return ok(C.getTopic(path.slice(7)), `${where}: topic ${path} exists`);
  if (path.startsWith("/prayer/")) {
    const s = sections.get(path.slice(8));
    return ok(s && (!hash || s.has(hash)), `${where}: ${href} exists in the Prayer Companion`);
  }
  ok(["/prayer", "/examination-of-conscience"].includes(path) || existsSync(`${R}/app${path}/page.tsx`), `${where}: ${href} is a page`);
};
for (const n of D.novenas) for (const l of n.related) internal(l.href, n.id);
for (const d of D.devotions) for (const l of d.links) internal(l.href, d.id);
const lifeIds = new Set(C.lifeGroups.map((g) => g.id));
const novenaIds = new Set(timingIds);
ok(D.circumstances.length === 8, "eight life circumstances");
for (const c of D.circumstances) {
  ok(lifeIds.has(c.lifeGroup), `${c.id}: Faith & Life group ${c.lifeGroup}`);
  for (const id of c.novenas) ok(novenaIds.has(id), `${c.id}: novena ${id}`);
  for (const id of c.devotions) ok(devotionIds.has(id), `${c.id}: devotion ${id}`);
  for (const l of c.links) internal(l.href, c.id);
}
for (const s of D.seasonal) {
  for (const id of s.novenas) ok(novenaIds.has(id), `${s.id}: novena ${id}`);
  for (const id of s.devotions) ok(devotionIds.has(id), `${s.id}: devotion ${id}`);
  ok(s.liturgy.length > 0 && s.custom.length > 0, `${s.id}: liturgy and custom are listed separately`);
}

// 2. Teaching and safeguards
const curated = JSON.stringify([D.novenas, D.devotions, D.circumstances, D.seasonal]);
ok(!/never (been )?known to fail|guarantee|infallibl|always (answered|granted)|will (surely )?be granted|must (pray|be prayed)|obligat|required to pray/i.test(curated.replace(/not required|recommended but not required/g, "")), "no promises, guarantees or obligations in the curated text");
ok(!/curse|magic(al)? (prayer|formula)/i.test(curated), "no curse or formula language");
const guard = D.safeguards.map((s) => s.text).join(" ");
for (const [re, m] of [[/optional/, "devotions are optional"], [/never replace Mass, the sacraments/, "they never replace Mass and the sacraments"], [/not magic or a transaction/, "prayer is not magic"], [/not obliged to grant/, "God is not obliged to grant a request"], [/saints pray for us; every grace comes from God/, "saints intercede; God is the source of grace"], [/not part of the deposit of faith/, "private revelation is not obligatory belief"], [/Missing a day of a novena is not a failure/, "a missed day needs no fear or restarting"], [/current Manual of Indulgences/, "indulgences follow current Church teaching"]])
  ok(re.test(guard), `safeguard: ${m}`);
for (const s of D.safeguards.slice(0, 6)) ok(s.refs.length > 0, `safeguard sourced: ${s.text.slice(0, 40)}…`);
for (const id of ["divine-mercy", "first-fridays", "first-saturdays"]) ok(D.devotions.find((d) => d.id === id)?.privateRevelation, `${id} is labelled as approved private revelation`);
ok(D.novenas.find((n) => n.id === "divine-mercy")?.privateRevelation, "the Divine Mercy novena is labelled as approved private revelation");
ok(!("notIncluded" in D) && !/Undoer of Knots|Perpetual Help/.test(read("app/novenas-and-devotions/page.tsx")), "research notes on candidates not included stay in internal documentation, not on the page");
ok(/Research limitations/.test(read("docs/evidence/dl7-devotions-sources.md")), "candidates not included are recorded as research limitations");

// 3. Timing from the calendar
const L2 = await import(`${R}/lib/liturgical-day.ts`);
for (let y = L2.FIRST_YEAR; y <= L2.LAST_YEAR; y++) {
  const year = JSON.parse(read(`public/liturgy/${y}.json`));
  const dates = L.novenaDates(year);
  ok(dates.length === L.NOVENA_TIMINGS.length, `${y}: every novena has dates (${dates.length})`);
  for (const n of dates) {
    const days = Math.round((Date.parse(n.end) - Date.parse(n.start)) / 86400000) + 1;
    ok(days === 9, `${y} ${n.id}: nine days`);
    const t = L.NOVENA_TIMINGS.find((x) => x.id === n.id);
    if (!t.fixed) ok(year.days.find((d) => d.date === n.feastDate)?.celebration.id === t.celebration, `${y} ${n.id}: feast from the calendar`);
    ok(L.novenasOn(year, n.start).some((x) => x.id === n.id && x.day === 1) && L.novenasOn(year, n.end).some((x) => x.id === n.id && x.day === 9), `${y} ${n.id}: day 1 and day 9`);
    ok(!L.novenasOn(year, n.feastDate).some((x) => x.id === n.id), `${y} ${n.id}: not on the feast itself`);
  }
  for (const n of dates.filter((x) => x.liturgy)) ok(L.NOVENA_TIMINGS.find((t) => t.id === n.id).fixed, `${y} ${n.id}: only fixed novenas note a moved celebration`);
  const dm = dates.find((n) => n.id === "divine-mercy");
  ok(year.days.find((d) => d.date === dm.start)?.celebration.id === "good-friday", `${y}: the Divine Mercy novena begins on Good Friday`);
  const hs = dates.find((n) => n.id === "holy-spirit");
  ok(new Date(`${hs.start}T12:00:00Z`).getUTCDay() === 5, `${y}: the Pentecost novena begins on a Friday`);
}

// 4. Privacy
const code = ["content/devotions.ts", "lib/devotions.ts"].map(read).join("\n");
ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|navigator\.sendBeacon|fetch\(/.test(code), "no storage or network in the devotions code");

// 5. The hub and its integration
const hub = read("app/novenas-and-devotions/page.tsx"), island = ["components/devotions-now.tsx", "components/today-seasonal.tsx", "components/calendar-hooks.ts"].map(read).join("\n"); // F2: Today's chip and the shared hooks moved out
ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|navigator\.sendBeacon|<textarea|<input|<select|<form|contentEditable/.test(hub + island), "the hub asks for and stores nothing: no fields, forms or storage");
ok(/kind="page" id="novenas-and-devotions"/.test(hub) && C.savableItems()["page:novenas-and-devotions"]?.href === "/novenas-and-devotions", "Saved bookmarks the hub page only");
ok(/Nothing on this page is recorded/.test(hub) && /have not yet had theological review/.test(hub), "the page says nothing is recorded and that its explanations await review");
ok(/never a sign that someone did not pray enough/.test(hub) && /never replace a doctor, a counselor, financial or legal advice, or emergency services/.test(hub), "pastoral safeguards: no blame, no substitute for practical help");
ok(/<CrisisNotice variant="brief" \/>/.test(hub), "the circumstances section carries the crisis line");
ok(/examination-of-conscience#peace/.test(hub) && /topic\/spiritual-warfare/.test(hub), "scrupulosity and spiritual-warfare guidance are linked");
ok(/In the liturgy/.test(hub) && /Custom/.test(hub), "liturgical observances and customs are labelled apart");
for (const s of ["O Holy Spirit, Beloved of my soul", "Most holy Apostle, St. Jude", "O glorious Saint Joseph", "Exemplary mother of the Great Augustine", "Flower of fervor and love"])
  ok(!(hub + read("content/devotions.ts")).includes(s), `no novena text is copied (${s.slice(0, 24)}…)`);
ok(read("app/today/page.tsx").includes("<TodayNovena />") && read("app/today/page.tsx").includes('href="/novenas-and-devotions"'), "Today: the novena of the day and one link");
ok(read("app/prayer/page.tsx").includes('href="/novenas-and-devotions"'), "the Prayer Companion links the hub");
ok(/href[:=] ?"\/novenas-and-devotions#life"/.test(read("app/life/page.tsx")), "Faith & Life links the circumstances (F3C: from Pray and find support)");
ok(read("app/live/page.tsx").includes('href: "/novenas-and-devotions"'), "Live the Faith links the hub");
ok(read("app/topic/[slug]/page.tsx").includes('href="/novenas-and-devotions"'), "saint and devotion topics link the hub");
// F3C (approved): the homepage card links a novena only during its traditional nine days, from the calendar.
ok(!/novenas-and-devotions/.test(read("app/page.tsx")) && /novenasOn\(year, today\)[\s\S]*?novenas-and-devotions#novena-/.test(read("components/today-card.tsx")), "the homepage offers a novena only from the calendar's nine days");
ok(!/novenas-and-devotions/.test(read("components/nav.tsx")), "no new navigation tab");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const entries = searchEntries().filter((e) => e.href.startsWith("/novenas-and-devotions"));
ok(entries.length === 1, `one hub search entry (found ${entries.length})`);
ok(entries[0]?.safety === "avoid-in-crisis", "the hub is never offered under crisis guidance");
{
  const { buildIndex, search } = await import(`${R}/lib/search.ts`);
  const si = buildIndex(searchEntries());
  for (const q of ["novena", "novenas", "Catholic devotions", "how to pray a novena", "Divine Mercy novena", "Holy Spirit novena", "Christmas novena", "St. Joseph novena", "First Fridays", "First Saturdays", "Seven Sorrows", "Precious Blood"])
    ok(search(si, q)[0]?.entry.href === "/novenas-and-devotions", `search "${q}" should lead to the hub`);
  for (const [q, href] of [["rosary", "/topic/the-rosary"], ["St Joseph", "/topic/joseph-husband-of-mary"], ["St Therese", "/topic/therese-of-lisieux"], ["St Monica", "/topic/monica"], ["purgatory", "/topic/purgatory"], ["divine mercy chaplet", "/prayer/divine-mercy"]])
    ok(search(si, q)[0]?.entry.href === href, `search "${q}" keeps ${href} first`);
}
const built = `${R}/.next/server/app/novenas-and-devotions.html`;
if (existsSync(built)) ok(/noindex/.test(readFileSync(built, "utf8")), "the hub is not offered to search engines during development");

const words = [D.novenas.flatMap((n) => [n.about, n.purpose, n.begin]), D.devotions.flatMap((d) => [d.about, d.practice, d.liturgy ?? "", d.custom ?? ""]), D.circumstances.map((c) => c.text), D.safeguards.map((s) => s.text), ].flat().join(" ").split(/\s+/).filter(Boolean).length;
console.log(`Devotions: ${D.novenas.length} novenas, ${D.devotions.length} devotions, ${D.circumstances.length} circumstances; ${used.size} linked resources; about ${words} original words in the content file`);
if (problems.length) { console.log(problems.join("\n")); console.log(`${checks - problems.length}/${checks} devotions checks passed`); process.exit(1); }
console.log(`${checks}/${checks} devotions checks passed`);
