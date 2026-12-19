// Daily Catholic Companion regression check (DL2; called Today with Christ until F3D). npm run check:today
// Content: every topic, resource and saint profile Today offers exists, and none is a held recording.
// Navigation: Today is a destination; Live the Faith remains reachable from Today. Search: the daily queries reach
// Today and the calendar. Privacy: the Today code stores nothing and asks for no permission. Payload: the homepage
// does not load the calendar page's code or any annual file in its bundle.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const C = await import(`${R}/content/index.ts`);
const T = await import(`${R}/content/today.ts`);
const { sanctoral } = await import(`${R}/content/liturgy/sanctoral-us.ts`);
const held = JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings;
const heldIds = new Set(held.map((h) => h.id));
const slugs = new Set(C.topics.map((t) => t.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));

for (const [part, s] of Object.entries(T.todaySections)) {
  for (const slug of s.topics ?? []) ok(slugs.has(slug), `today ${part}: topic ${slug} does not exist`);
  for (const id of s.resources ?? []) { ok(resourceIds.has(id), `today ${part}: resource ${id} does not exist`); ok(!heldIds.has(id), `today ${part}: ${id} is held`); }
}
for (const list of Object.values(T.seasonTopics)) for (const { slug } of list) ok(slugs.has(slug), `season topic ${slug} does not exist`);
const calendarIds = new Set(sanctoral.map((e) => e.id));
for (const [id, slug] of Object.entries(T.saintProfiles)) {
  ok(calendarIds.has(id), `saint profile key ${id} is not a calendar celebration`);
  ok(C.getTopic(slug)?.profile, `saint profile ${slug} does not exist`);
}
ok(/^https:\/\/www\.wordonfire\.org\/reflections\/$/.test(T.dailyReflection.url), "daily reflection link changed: re-verify date and Gospel match");

// Navigation and pages.
const nav = readFileSync(`${R}/components/nav.tsx`, "utf8");
// NE1 (2026-12-11) with the owner's correction of 2026-12-12: seven destinations, Home, Today, Learn, Defend, Pray,
// Live and Spiritual Warfare; Parishes (Find a Parish) added at the owner's request, 2026-12-14. Today is its own destination, second as before NE1, and its pages and the calendar are marked under it; Pray
// stays a separate destination that links /today without repeating its card; the homepage keeps the card (below).
const ids = [...nav.matchAll(/\bid: "(\w+)", label:|^\s{4}id: "(\w+)",$/gm)].map((m) => m[1] ?? m[2]);
ok(/id: "today"[\s\S]*?href: "\/today"/.test(nav), "navigation: Today must be a destination");
// The Holy Mass added after Today at the owner's request, 2026-12-19.
ok(JSON.stringify(ids) === JSON.stringify(["home", "today", "mass", "learn", "defend", "pray", "live", "warfare", "parishes"]), `navigation order: ${ids}`);
const { routeDestination } = await import(`${R}/content/navigation.ts`);
ok(routeDestination.today === "today" && routeDestination["liturgical-calendar"] === "today", "navigation: Today and the calendar should be marked under Today");
const prayHub = readFileSync(`${R}/app/prayer/page.tsx`, "utf8");
ok(!prayHub.includes("<TodayCard") && prayHub.includes('href="/today"'), "Pray must link /today and not repeat the Today card (separate destinations)");
const todayPage = readFileSync(`${R}/app/today/page.tsx`, "utf8");
ok(todayPage.includes('href="/live"') && /how-to-go-to-confession/.test(todayPage) && /what-happens-at-mass/.test(todayPage), "Today must link Live the Faith, the Mass and Confession");
for (const id of ["morning", "walking", "evening", "study"]) ok(todayPage.includes(`id="${id}"`), `Today section ${id} missing`);
const home = readFileSync(`${R}/app/page.tsx`, "utf8");
// Homepage order (owner, 2026-12-14): hero and search, Life's Greatest Questions, the Today card, Find Your Catholic
// Community, then Your Journey in the Catholic Faith.
const homeOrder = ["</SearchHandoffForm>", 'aria-labelledby="questions"', "<TodayCard />", 'aria-labelledby="community"', 'aria-labelledby="journey"'].map((s) => home.indexOf(s));
ok(homeOrder.every((n, i) => n > 0 && (i === 0 || n > homeOrder[i - 1])), `homepage: sections out of order (${homeOrder})`);
ok(/1 John 4:19/.test(home) && /home-search/.test(home) && /find-a-parish/.test(home), "homepage: verse, search and Find a Parish kept");

// Privacy: nothing stored, no permission requested.
for (const f of ["components/today.tsx", "components/today-card.tsx", "app/today/page.tsx", "components/today-views.tsx", "lib/today-views.ts"]) {
  const t = readFileSync(`${R}/${f}`, "utf8");
  ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|geolocation|Notification|navigator\.permissions/.test(t), `${f} stores data or asks for a permission`);
}

// Search: one entry each, and the daily queries reach them. No per-date entries.
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const entries = searchEntries();
ok(entries.filter((e) => e.href === "/today").length === 1 && entries.filter((e) => e.href === "/liturgical-calendar").length === 1, "search: one entry each for Today and the calendar");
ok(!entries.some((e) => /liturgical-calendar\?date=|\/today\?/.test(e.href)), "search: no per-date entries");
const index = buildIndex(entries);
for (const [q, href] of [["daily Mass readings", "/today"], ["today's Gospel", "/today"], ["liturgical calendar", "/liturgical-calendar"], ["Today with Christ", "/today"], ["Daily Catholic Companion", "/today"], ["morning prayer", "/today"], ["evening prayer", "/today"], ["Catholic daily prayer", "/today"]])
  ok(search(index, q).slice(0, 3).some((r) => r.entry.href === href), `search "${q}" should reach ${href} in the top three`);

// Payload, after a build: the homepage's scripts carry no calendar page code and no annual data.
const html = `${R}/.next/server/app/index.html`;
if (existsSync(html)) {
  const chunks = [...readFileSync(html, "utf8").matchAll(/\/_next\/static\/chunks\/([^"]+?\.js)/g)].map((m) => `${R}/.next/static/chunks/${m[1]}`);
  for (const f of chunks.filter(existsSync)) {
    const t = readFileSync(f, "utf8");
    ok(!t.includes("Each bar shows the day") && !t.includes("ascension-thursday\",\"provinces"), `homepage script ${f.replace(R, "")} includes calendar page code or data`);
  }
  ok(chunks.length > 0, "homepage scripts not found in the build");
} else console.log("(no build found: run `npm run build` to check the homepage payload)");

// Saint of the Day (DL4): every supported date, against the real calendar files.
const { saintOfTheDay, isLordsDay } = await import(`${R}/lib/saint-of-the-day.ts`);
const cfg = { profiles: T.saintProfiles, topics: T.celebrationTopics, notSaints: T.notSaints, links: T.saintLinks, vaticanNews: T.vaticanNewsLink, reflection: T.reflectionOrder };
const byId = new Map(sanctoral.map((e) => [e.id, e]));
const persons = new Set(sanctoral.filter((e) => !e.lord && e.rank !== "observance" && !T.celebrationTopics[e.id] && !T.notSaints.includes(e.id)).map((e) => e.id));
const links = JSON.parse(readFileSync(`${R}/docs/evidence/dl4-saint-links.json`, "utf8")).saints;
const linkRec = new Map(links.map((l) => [l.id, l]));
const hold = new Set(T.todayHold);
const profileTopics = C.topics.filter((t) => t.profile);
for (const t of profileTopics) if (t.profile.young || t.profile.martyr) ok(hold.has(t.slug), `${t.slug} (young or martyr) must not be featured on Today before safeguarding review`);
for (const s of ["gianna-beretta-molla", "monica", "josephine-bakhita", "kateri-tekakwitha", "teresa-benedicta-of-the-cross"]) ok(hold.has(s), `${s} awaits specialist review and must be held from Today`);
for (const s of T.todayHold) ok(C.getTopic(s)?.profile, `held profile ${s} does not exist`);
ok(profileTopics.length <= 37, `V1 ceiling: ${profileTopics.length} profiles (at most 37)`);
ok(T.reflectionOrder.length >= 7 && new Set(T.reflectionOrder).size === T.reflectionOrder.length, "reflection list: at least a week, no repeats");
for (const s of T.reflectionOrder) { ok(C.getTopic(s)?.profile, `reflection saint ${s} is not a profile`); ok(!hold.has(s), `reflection saint ${s} is held for review`); }
for (const [, slug] of Object.entries(T.celebrationTopics)) ok(slugs.has(slug), `celebration topic ${slug} does not exist`);
for (const [s, p] of Object.entries(T.saintPrayers)) { ok(C.getTopic(s)?.profile, `saint prayer for unknown profile ${s}`); ok(/^\/prayer\/[a-z-]+(#[a-z-]+)?$/.test(p.href), `saint prayer link ${p.href}`); }
const P = await import(`${R}/content/prayers.ts`);
for (const p of Object.values(T.saintPrayers)) {
  const [slug, sec] = p.href.replace("/prayer/", "").split("#");
  const c = P.getPrayerCollection(slug);
  ok(c && (!sec || c.sections.some((x) => x.id === sec)), `saint prayer link ${p.href} reaches an existing collection section`);
}
// Every non-saint calendar celebration is classified, and every saint on the calendar has a profile or a verified link.
for (const e of sanctoral) if (e.lord || e.rank === "observance") ok(T.notSaints.includes(e.id) || T.celebrationTopics[e.id], `${e.id} (not a saint) must be listed in notSaints`);
for (const id of persons) {
  if (id === "all-saints") continue;
  const rec = linkRec.get(id);
  ok(rec, `${id}: no link record in docs/evidence/dl4-saint-links.json`);
  if (!rec) continue;
  if (T.saintProfiles[id]) ok(rec.outcome === "profile", `${id}: link record should say profile`);
  else if (id in T.saintLinks) ok(rec.outcome === "override" && rec.url === (T.saintLinks[id]?.href ?? null), `${id}: override differs from the verified record`);
  else ok(rec.outcome === "vatican-news" && rec.heading, `${id}: Vatican News coverage not verified`);
}
const counts = {};
let dates = 0, leap = 0;
const temporalSeen = new Set();
for (let y = 2025; y <= 2031; y++) {
  for (const d of JSON.parse(readFileSync(`${R}/public/liturgy/${y}.json`, "utf8")).days) {
    dates++;
    if (d.date.endsWith("02-29")) leap++;
    const c = d.celebration;
    if (!byId.has(c.id) && !["weekday", "sunday"].includes(c.rank)) temporalSeen.add(c.id);
    const r = saintOfTheDay(d, d.date, cfg);
    ok(JSON.stringify(r) === JSON.stringify(saintOfTheDay(d, d.date, cfg)), `${d.date}: not deterministic`);
    const key = r.kind === "saints" ? (r.saints.some((s) => s.role === "celebration") ? "saint-celebrated" : "optional-only") : r.kind;
    counts[key] = (counts[key] ?? 0) + 1;
    if (r.saints?.length > 1) counts.multiple = (counts.multiple ?? 0) + 1;
    if (d.status === "provisional") counts.provisional = (counts.provisional ?? 0) + 1;
    const lords = isLordsDay(d, cfg);
    if (c.rank === "sunday" || d.season === "triduum") ok(r.kind === "lord" || (r.kind === "saints" && r.saints.every((s) => s.role === "celebration" && s.rank === "solemnity")), `${d.date}: a Sunday or the Triduum must feature no saint (unless a saint's solemnity replaces the Sunday)`);
    if (r.kind === "reflection") ok(!lords && r.calendar && T.reflectionOrder.includes(r.slug), `${d.date}: reflection only on a free weekday`);
    if (r.kind === "saints") for (const s of r.saints) {
      ok(persons.has(s.id), `${d.date}: ${s.id} is presented as a saint but is not a saint's celebration`);
      ok(s.profile ? C.getTopic(s.profile)?.profile : s.link && /^https:\/\//.test(s.link.href), `${d.date}: ${s.id} has neither a profile nor a link`);
      ok(s.role === "optional" ? d.optional.some((o) => o.id === s.id) : c.id === s.id, `${d.date}: ${s.id} role does not match the calendar`);
    }
    const any = [c.id, ...d.optional.map((o) => o.id)].some((id) => persons.has(id));
    if (any && !d.regional) ok(r.kind === "saints", `${d.date}: the calendar celebrates a saint that is not shown`);
  }
}
for (const id of temporalSeen) ok(T.notSaints.includes(id) || T.celebrationTopics[id], `temporal celebration ${id} must be classified`);
ok(dates === 2556 && leap === 1, `expected 2,556 dates with one 29 February, found ${dates} and ${leap}`);
const missing = saintOfTheDay(null, "2032-01-01", cfg);
ok(missing.kind === "reflection" && !missing.calendar, "missing calendar data: a labelled saint for reflection");
const todayTsx = readFileSync(`${R}/components/today.tsx`, "utf8");
ok(/"Saint for Reflection"/.test(todayTsx) && /Not today\\u2019s liturgical celebration/.test(todayTsx), "the reflection saint is labelled as not today's celebration");
ok(/Optional memorial today/.test(todayTsx) && /Celebrated today/.test(todayTsx), "official and optional celebrations are labelled");
// F3C order: celebration, Scripture, prayer (morning, through the day, evening), Rosary, saint, season, Sunday, Live the Faith.
const order = ['<TodayHeader', 'id="readings"', 'id="morning"', 'id="walking"', 'id="evening"', 'id="rosary"', "<TodaySaint", 'id="season"', 'id="study"', 'id="live"'].map((s) => todayPage.indexOf(s));
ok(order.every((i, k) => i > 0 && (k === 0 || order[k - 1] < i)), `Today sections in the F3C order: ${order}`);
// The day's Rosary comes from the one weekday rule (lib/rosary.ts), shared with the homepage card and the Rosary page.
for (const f of ["components/today.tsx", "components/today-card.tsx", "components/prayer-today.tsx"]) ok(readFileSync(`${R}/${f}`, "utf8").includes("rosaryFor("), `${f} should use lib/rosary.ts`);
// A novena is offered only from the calendar's nine days (novenasOn), never as the reader's progress.
for (const f of ["components/today-card.tsx", "components/today-seasonal.tsx"]) {
  const s = readFileSync(`${R}/${f}`, "utf8");
  ok(s.includes("novenasOn(") && !/localStorage|sessionStorage|you(.ve| have) (started|completed|finished)|your progress/i.test(s), `${f}: novena from the calendar only, with no progress`);
}
ok(!/TodaySaint|saint/i.test(readFileSync(`${R}/components/today-card.tsx`, "utf8")), "the homepage Today card is unchanged (no saint)");
ok(entries.filter((e) => e.href.startsWith("/saint")).length === 0, "no saint-of-the-day route or per-date search entries");
for (const [q, href] of [["saint of the day", "/today"], ["today's saint", "/today"]]) ok(search(index, q).slice(0, 3).some((r) => r.entry.href === href), `search "${q}" should reach ${href}`);
console.log(`Saint of the Day across ${dates} dates: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")}`);

// Views (2026-12-15): eight views, one at a time, each at its section anchor from before; the Overview first.
const V = await import(`${R}/lib/today-views.ts`);
ok(JSON.stringify(V.TODAY_VIEWS.map((v) => v.label)) === JSON.stringify(["Overview", "Scripture", "Prayer", "Rosary", "Saints", "Season", "Sunday", "Live"]), "views: the eight views in order");
for (const id of ["readings", "pray", "morning", "walking", "evening", "rosary", "saint", "season", "study", "live", "growing", "overview"]) ok(V.VIEW_OF[id], `views: the anchor #${id} opens a view`);
const css = readFileSync(`${R}/app/globals.css`, "utf8");
for (const v of V.TODAY_VIEWS) {
  ok(todayPage.includes(`data-view="${v.id}"`) || todayPage.includes(`view="${v.id}"`), `views: ${v.id} is on the page`);
  ok(css.includes(`html[data-tv="${v.id}"] [data-view="${v.id}"]`), `views: ${v.id} can be shown`);
}
ok(/html\[data-tv\] \[data-view\]/.test(css) && /html:not\(\[data-tv\]\) \.today-js/.test(css), "views: without script every view shows and the script-only controls hide");
ok(/TODAY_BOOT/.test(todayPage) && todayPage.indexOf("TODAY_BOOT }}") < todayPage.indexOf('data-view="overview"'), "views: the view is chosen before the page is drawn");
ok(!/streak|completed|progress|score/i.test(readFileSync(`${R}/components/today-views.tsx`, "utf8")), "views: no streaks, scores or progress");
const built = `${R}/out/today.html`;
if (existsSync(built)) {
  const h = readFileSync(built, "utf8");
  ok(h.indexOf('d.dataset.tv=') > 0 && h.indexOf('d.dataset.tv=') < h.indexOf('data-view="overview"'), "views: the built page sets the view before the views");
  for (const id of ["overview", "growing", "readings", "pray", "morning", "walking", "evening", "rosary", "saint", "season", "study", "live"]) ok(h.includes(`id="${id}"`), `views: #${id} is in the built page`);
}

console.log(problems.length ? problems.join("\n") : "Daily Catholic Companion checks passed");
console.log(`${checks - problems.length}/${checks} Daily Catholic Companion checks passed`);
if (problems.length) process.exit(1);
