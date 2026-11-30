// Today with Christ regression check (DL2). npm run check:today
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
ok(/id: "today"[\s\S]*?href: "\/today"/.test(nav) && !/id: "live"/.test(nav), "navigation: Today should replace Live the Faith as a destination");
const ids = [...nav.matchAll(/\bid: "(\w+)", label:|^\s{4}id: "(\w+)",$/gm)].map((m) => m[1] ?? m[2]);
ok(JSON.stringify(ids) === JSON.stringify(["home", "today", "discover", "life", "warfare"]), `navigation order: ${ids}`);
const todayPage = readFileSync(`${R}/app/today/page.tsx`, "utf8");
ok(todayPage.includes('href="/live"') && /how-to-go-to-confession/.test(todayPage) && /what-happens-at-mass/.test(todayPage), "Today must link Live the Faith, the Mass and Confession");
for (const id of ["morning", "walking", "evening", "study"]) ok(todayPage.includes(`id="${id}"`), `Today section ${id} missing`);
const home = readFileSync(`${R}/app/page.tsx`, "utf8");
ok(home.indexOf("<TodayCard />") > home.indexOf("</Form>") && home.indexOf("<TodayCard />") < home.indexOf('aria-labelledby="questions"'), "homepage: the Today card belongs right below the hero and search");
ok(/1 John 4:19/.test(home) && /home-search/.test(home) && /find-a-parish/.test(home), "homepage: verse, search and Find a Parish kept");

// Privacy: nothing stored, no permission requested.
for (const f of ["components/today.tsx", "components/today-card.tsx", "app/today/page.tsx"]) {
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
for (const [q, href] of [["daily Mass readings", "/today"], ["today's Gospel", "/today"], ["liturgical calendar", "/liturgical-calendar"], ["Today with Christ", "/today"], ["morning prayer", "/today"], ["evening prayer", "/today"], ["Catholic daily prayer", "/today"]])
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

console.log(problems.length ? problems.join("\n") : "Today with Christ checks passed");
console.log(`${checks - problems.length}/${checks} Today with Christ checks passed`);
if (problems.length) process.exit(1);
