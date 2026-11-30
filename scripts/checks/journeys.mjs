// Seasonal Spiritual Journeys regression check (DL8). npm run check:journeys
// Definitions: seven journeys in order, every link resolves to existing content (topics, prayers, Bible studies,
// novenas and devotions), each invitation says whether it is an obligation, a practice, a custom or a suggestion,
// and no outcome is promised. Selection: every calendar date 2025–2031 maps to the right journey from the calendar's
// own season, Holy Week, Triduum and Pentecost novena dates. Privacy: nothing is stored. Integration once built.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

const C = await import(`${R}/content/index.ts`);
const J = await import(`${R}/content/journeys.ts`);
const L = await import(`${R}/lib/journeys.ts`);
const D = await import(`${R}/content/devotions.ts`);
const P = await import(`${R}/content/prayers.ts`);
const LD = await import(`${R}/lib/liturgical-day.ts`);
const held = new Set(JSON.parse(read("docs/evidence/held-recordings.json")).recordings.map((h) => h.id));
const studies = new Set(JSON.parse(read("public/bible-study/index.json")).studies.map((s) => s.id));
const sections = new Map(P.prayerCollections.map((c) => [c.slug, new Set(c.sections.map((s) => s.id))]));
const anchors = new Set([...D.novenas.map((n) => `novena-${n.id}`), ...D.devotions.map((d) => `devotion-${d.id}`), "now", "what", "life", "year", "novenas", "devotions"]);
const bibleBooks = new Set(["isaiah", "luke", "mark", "john", "matthew", "1corinthians", "joel", "acts", "galatians"]);

// 1. Definitions and links
ok(JSON.stringify(J.journeys.map((j) => j.id)) === JSON.stringify(L.JOURNEY_ORDER), "seven journeys, in the order of the year");
for (const j of J.journeys) ok(L.JOURNEY_TITLES[j.id]?.title === j.title && L.JOURNEY_TITLES[j.id]?.theme === j.theme, `${j.id}: the islands' title and theme match the content`);
const internal = (href, where) => {
  const [path, hash] = href.split("#");
  if (path.startsWith("/topic/")) return ok(C.getTopic(path.slice(7)), `${where}: topic ${path}`);
  if (path.startsWith("/prayer/")) { const s = sections.get(path.slice(8)); return ok(s && (!hash || s.has(hash)), `${where}: ${href} in the Prayer Companion`); }
  if (path === "/novenas-and-devotions") return ok(anchors.has(hash), `${where}: ${href} names a novena or devotion`);
  if (path === "/bible-study") return ok(["this-sunday", "browse"].includes(hash) || studies.has(hash?.replace(/^study-/, "")), `${where}: ${href} is a Bible study`);
  if (path.startsWith("/category/")) return ok(C.getCategory(path.slice(10)), `${where}: ${path}`);
  if (path.startsWith("https://bible.usccb.org/bible/")) return ok(bibleBooks.has(path.split("/")[4]), `${where}: ${href} uses a verified book slug`);
  ok(["/examination-of-conscience", "/liturgical-calendar"].includes(path) || existsSync(`${R}/app${path}/page.tsx`), `${where}: ${href} is a page`);
};
let words = 0;
for (const j of J.journeys) {
  const w = j.id;
  for (const f of ["title", "theme", "classification", "about", "significance"]) ok(j[f]?.length > 3, `${w}: ${f}`);
  ok(j.cccRefs.length > 0, `${w}: cites the Catechism`);
  ok(j.scripture.length >= 2, `${w}: Scripture`);
  ok(j.studies.length >= 2, `${w}: Sunday or celebration studies`);
  for (const s of j.studies) for (const id of [s.ids].flat()) ok(studies.has(id), `${w}: study ${id} exists`);
  for (const l of [...j.scripture, ...j.prayers, ...j.devotions, ...j.sacraments, ...(j.more ?? []), ...j.moments.flatMap((m) => m.links), ...j.invitations.flatMap((i) => (i.link ? [i.link] : [])), ...(j.notice ? [j.notice.link] : [])]) internal(l.href, w);
  ok(j.prayers.length > 0 && j.devotions.length > 0 && j.sacraments.length > 0, `${w}: prayers, devotions and sacraments`);
  for (const t of j.teaching) { ok(C.getTopic(t), `${w}: teaching topic ${t}`); ok(!held.has(t), `${w}: ${t} is not held`); }
  ok(j.invitations.every((i) => ["obligation", "practice", "custom", "suggestion"].includes(i.kind)), `${w}: every invitation is labelled`);
  ok(j.invitations.some((i) => i.kind !== "obligation"), `${w}: optional invitations`);
  ok(j.questions.length >= 1 && j.questions.length <= 3, `${w}: one to three optional questions`);
  ok(j.moments.length >= 1, `${w}: guidance for particular days`);
  words += [j.theme, j.classification, j.about, j.significance, ...j.invitations.map((i) => i.text), ...j.questions, ...j.moments.flatMap((m) => [m.title, m.text]), j.notice?.text ?? ""].join(" ").split(/\s+/).filter(Boolean).length;
}
words += J.journeyPrinciples.join(" ").split(/\s+/).length;
const all = JSON.stringify(J.journeys);
ok(!/guarantee|will (surely )?(receive|be granted|be healed)|never fail|must complete|every day without fail|streak/i.test(all), "no promises or burdensome expectations in the journeys");
ok(/popular custom, not part of the liturgy/.test(all), "Advent: the candle themes are labelled as a popular custom");
ok(/Christmas as a season, not a single day|continues after the civil holiday/.test(all), "Christmas Time is distinguished from the civil holiday");
ok(/Not a separate season: Pentecost Sunday concludes Easter Time/.test(all), "Pentecost is not a separate season");
ok(/until Holy Thursday evening it is the last part of Lent/.test(all) && /Paschal Triduum is its own time/.test(all), "Holy Week and the Triduum are distinguished");
const hw = J.journeys.find((j) => j.id === "holy-week"), lent = J.journeys.find((j) => j.id === "lent");
ok(/blaming the Jewish people/.test(hw.notice?.text ?? "") && /597–598/.test(hw.notice?.text ?? ""), "Holy Week: the Jewish–Catholic safeguard");
ok(/never harm your health/.test(lent.notice?.text ?? "") && /scrupulous/.test(lent.notice?.text ?? ""), "Lent: health and scrupulosity safeguard");
ok(lent.invitations.some((i) => i.kind === "obligation" && i.link?.href === "/topic/fasting-and-abstinence" && /exceptions apply/.test(i.text)), "Lent: the obligations point to the verified fasting guidance with its exceptions");
ok(J.journeyPrinciples.some((p) => /No practice guarantees/.test(p)) && J.journeyPrinciples.some((p) => /nothing to complete/.test(p)), "the principles: no guarantees, nothing to complete");

// DL9: the four foundational celebrations have their own topics, used by the journeys.
for (const [slug, j] of [["christmas", "christmas"], ["epiphany", "christmas"], ["ascension", "easter"], ["pentecost", "pentecost"]]) {
  ok(C.getTopic(slug)?.category === "church-year", `topic ${slug} exists in The Church Year`);
  ok(J.journeys.find((x) => x.id === j).teaching.includes(slug), `the ${j} journey teaches ${slug}`);
}
ok(/Not a separate season|not a separate season/.test(C.getTopic("pentecost").summary), "Pentecost is described as the end of Easter Time, not a season");
ok(/Boston, Hartford, New York, Omaha and Philadelphia/.test(C.getTopic("ascension").explanation.join(" ")), "the Ascension topic names the provinces exactly as the calendar does");
ok(/does not change the liturgy/.test(C.getTopic("pentecost").explanation.join(" ")), "the Pentecost novena does not change the liturgy of the day");

// 2. Selection from the calendar, every date
const counts = {};
for (let y = LD.FIRST_YEAR; y <= LD.LAST_YEAR; y++) {
  const year = JSON.parse(read(`public/liturgy/${y}.json`));
  const novena = (await import(`${R}/lib/devotions.ts`)).novenaDates(year).find((n) => n.id === "holy-spirit");
  for (const d of year.days) {
    const j = L.journeyFor(d, year);
    counts[j] = (counts[j] ?? 0) + 1;
    const expect = d.season === "triduum" || d.subdivision === "holy-week" ? "holy-week"
      : d.season === "easter" && (d.celebration.id === "pentecost" || (d.date >= novena.start && d.date <= novena.end)) ? "pentecost"
      : d.season === "easter" ? "easter" : d.season;
    ok(j === expect, `${d.date}: ${j}, expected ${expect}`);
    if (d.celebration.id === "palm-sunday") ok(j === "holy-week", `${d.date}: Palm Sunday begins the Holy Week journey`);
    if (d.celebration.id === "easter") ok(j === "easter", `${d.date}: Easter Sunday begins the Easter journey`);
    if (d.celebration.id === "pentecost") ok(j === "pentecost", `${d.date}: Pentecost`);
    if (d.celebration.id === "baptism-of-the-lord") ok(j === "christmas", `${d.date}: the Baptism of the Lord ends Christmas`);
  }
  for (const j of J.journeys) for (const m of j.moments) for (const id of m.celebrations ?? []) ok(LD.FIRST_YEAR !== y || [...Array(7)].some((_, k) => JSON.parse(read(`public/liturgy/${LD.FIRST_YEAR + k}.json`)).days.some((d) => d.celebration.id === id)), `${j.id}: moment ${id} is a calendar celebration`);
}
ok(Object.keys(counts).length === 7, `every journey is selected on some date (${JSON.stringify(counts)})`);

// 3. Privacy
ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|navigator\.sendBeacon|fetch\(/.test(read("content/journeys.ts") + read("lib/journeys.ts")), "no storage or network in the journeys code");

// 4. The hub and its integration (once built)
if (existsSync(`${R}/app/spiritual-journeys/page.tsx`)) {
  const hub = ["app/spiritual-journeys/page.tsx", "components/journeys.tsx", "components/today-seasonal.tsx", "components/calendar-hooks.ts"].map(read).join("\n"); // F2: Today's line and the shared hooks moved out
  ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|navigator\.sendBeacon|<textarea|<input type="(text|checkbox)"|<form|contentEditable/.test(hub), "the hub asks for and stores nothing: no fields, checklists or storage");
  ok(/kind="page" id="spiritual-journeys"/.test(hub) && C.savableItems()["page:spiritual-journeys"]?.href === "/spiritual-journeys", "Saved bookmarks the hub page only");
  ok(/written for\s+Catholic Companion/.test(hub) && /not yet had theological review/.test(hub), "original guidance is labelled and not described as reviewed");
  ok(/Obligation/.test(hub) && /Optional practice/.test(hub) && /Popular custom/.test(hub) && /Suggestion/.test(hub), "the four kinds are labelled on the page");
  ok(read("app/today/page.tsx").includes("<TodayJourney />"), "Today: the seasonal journey line");
  ok(read("components/liturgical-calendar.tsx").includes("/spiritual-journeys") || read("app/liturgical-calendar/page.tsx").includes("/spiritual-journeys"), "the calendar links the journeys");
  ok(read("app/prayer/page.tsx").includes('href="/spiritual-journeys"'), "the Prayer Companion links the journeys");
  ok(read("app/topic/[slug]/page.tsx").includes("/spiritual-journeys"), "seasonal topics link the journeys");
  ok(!/spiritual-journeys/.test(read("app/page.tsx")) && !/spiritual-journeys/.test(read("components/today-card.tsx")) && !/spiritual-journeys/.test(read("components/nav.tsx")), "the homepage and navigation are unchanged");
  const { searchEntries } = await import(`${R}/content/search-entries.ts`);
  const entries = searchEntries().filter((e) => e.href.startsWith("/spiritual-journeys"));
  ok(entries.length === 1, `one search entry (found ${entries.length})`);
  ok(entries[0]?.safety === "avoid-in-crisis", "the journeys are never offered under crisis guidance");
  const { buildIndex, search } = await import(`${R}/lib/search.ts`);
  const si = buildIndex(searchEntries());
  for (const q of ["spiritual journey", "seasonal journey", "Advent journey", "Lent journey", "Easter journey", "Pentecost journey", "living the liturgical seasons"])
    ok(search(si, q)[0]?.entry.href === "/spiritual-journeys", `search "${q}" should lead to the journeys`);
  for (const [q, href] of [["Christmas", "/topic/christmas"], ["Epiphany", "/topic/epiphany"], ["Ascension", "/topic/ascension"], ["Pentecost", "/topic/pentecost"], ["advent", "/topic/advent"], ["lent", "/topic/lent"], ["holy week", "/topic/holy-week"], ["fasting", "/topic/fasting-and-abstinence"], ["easter vigil", "/topic/easter-vigil"]])
    ok(search(si, q)[0]?.entry.href === href, `search "${q}" keeps ${href} first`);
}

console.log(`Journeys: ${J.journeys.length} journeys; about ${words} original words; selection over ${Object.values(counts).reduce((a, b) => a + b, 0)} dates ${JSON.stringify(counts)}`);
if (problems.length) { console.log(problems.slice(0, 40).join("\n")); console.log(`${checks - problems.length}/${checks} journeys checks passed`); process.exit(1); }
console.log(`${checks}/${checks} journeys checks passed`);
