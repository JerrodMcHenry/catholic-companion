// Navigation regression check (NE1, 2026-12-11; Today and Spiritual Warfare restored 2026-12-12; The Holy Mass added
// after Today, 2026-12-19). Run after `npm run build`: npm run check:navigation
// - The nine destinations, in order, in both the header and the mobile tab bar, on every built page.
// - The highlighted destination (aria-current) on every built page: exactly one per navigation for every topic,
//   category and hub page; none on Search, Saved, Privacy and 404; and the expected one for representative pages.
// - Every route and section anchor that existed before NE1 still exists, including the /explore alias.
// - Every category has a destination, and its page's back link returns to that destination's page.
// Reads the prerendered HTML in .next/server/app; it does not test real users' experience.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const APP = `${R}/.next/server/app`;
const N = await import(`${R}/content/navigation.ts`);
const C = await import(`${R}/content/index.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log(`✗ ${msg}`); } };

if (!existsSync(APP)) {
  console.log("(no build found: run `npm run build` first)");
  process.exit(1);
}
const pages = new Map();
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) pages.set(p.slice(APP.length, -5).replace(/^\/index$/, "/") || "/", readFileSync(p, "utf8"));
  }
})(APP);
const html = (route) => pages.get(route);

const TABS = [["/", "Home"], ["/today", "Today"], ["/mass", "Mass"], ["/learn", "Learn"], ["/apologetics", "Defend"], ["/prayer", "Pray"], ["/live", "Live"], ["/category/spiritual-warfare", "Warfare"], ["/find-a-parish", "Parishes"]];
const navs = (h) => [...h.matchAll(/<nav aria-label="Main"[^>]*>([\s\S]*?)<\/nav>/g)].map((m) => m[1]);
const current = (nav) => [...nav.matchAll(/<a [^>]*aria-current="page"[^>]*href="([^"]+)"/g)].map((m) => m[1]);

// 1. The nine destinations, in order, at every width (header and tab bar), on every page.
for (const [route, h] of pages) {
  if (route.startsWith("/_")) continue; // Next's internal not-found shell
  const ns = navs(h);
  ok(ns.length === 2, `${route}: expected the header and tab-bar navigation (found ${ns.length})`);
  for (const nav of ns) {
    const hrefs = [...nav.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
    ok(JSON.stringify(hrefs) === JSON.stringify(TABS.map(([href]) => href)), `${route}: navigation destinations ${hrefs}`);
    // Spiritual Warfare reads "Spiritual Warfare" everywhere; the header and the tab bar show "Warfare" (the header since
    // 2026-12-19), with "Spiritual " for screen readers.
    for (const [, label] of TABS) ok(nav.includes(`>${label}<`) || (label === "Warfare" && /<span class="sr-only">Spiritual <\/span>Warfare</.test(nav)), `${route}: navigation label "${label}"`);
    ok(!/Discover|>Life</.test(nav), `${route}: a retired tab label is back`);
  }
}

// A client module's export used as a string by a server component renders as an error message, not a class name.
for (const [route, h] of pages) ok(!/Attempted to call [^"]* from the server/.test(h), `${route}: a client-module export was rendered as text`);

// 2. The highlighted destination.
const tabFor = (d) => ({ home: "/", today: "/today", mass: "/mass", learn: "/learn", defend: "/apologetics", pray: "/prayer", live: "/live", warfare: "/category/spiritual-warfare", parishes: "/find-a-parish" })[d];
const expected = (route) => {
  if (route === "/") return "/";
  const [, first, second] = route.split("/");
  if (first === "topic") { const t = C.getTopic(second); return t && tabFor(N.categoryDestination[t.category]); }
  if (first === "category") return tabFor(N.categoryDestination[second]);
  return N.routeDestination[first] ? tabFor(N.routeDestination[first]) : null;
};
for (const [route, h] of pages) {
  if (route.startsWith("/_")) continue;
  const want = expected(route);
  for (const nav of navs(h)) {
    const got = current(nav);
    ok(want ? got.length === 1 && got[0] === want : got.length === 0, `${route}: highlighted ${got.join(",") || "nothing"}, expected ${want ?? "nothing"}`);
  }
}
// Representative pages, stated independently of the mapping (the NE1 brief's tasks and the audit's mismatches).
for (const [route, want] of [
  ["/today", "/today"], ["/liturgical-calendar", "/today"],
  ["/prayer", "/prayer"], ["/prayer/rosary", "/prayer"], ["/prayer/morning", "/prayer"], ["/novenas-and-devotions", "/prayer"],
  ["/examination-of-conscience", "/prayer"], ["/spiritual-journeys", "/prayer"], ["/topic/how-to-pray", "/prayer"], ["/topic/the-rosary", "/prayer"],
  ["/start", "/learn"], ["/topic/what-is-ocia", "/learn"], ["/learn/foundations", "/learn"], ["/learn/studies", "/learn"], ["/explore", "/learn"], ["/bible-study", "/learn"],
  ["/learn/salvation-history", "/learn"], ["/learn/salvation-history/in-the-beginning", "/learn"], ["/learn/salvation-history/abraham-and-the-patriarchs", "/learn"], // NE4A A1
  ["/learn/salvation-history/passover-and-the-exodus", "/learn"], ["/learn/salvation-history/sinai", "/learn"], // NE4A A2
  ["/learn/salvation-history/the-promised-land-and-the-judges", "/learn"], ["/learn/salvation-history/david-and-the-kingdom", "/learn"], // NE4A A3
  ["/learn/salvation-history/the-divided-kingdom-and-the-prophets", "/learn"], ["/learn/salvation-history/exile-and-restoration", "/learn"], // NE4A A4
  ["/learn/salvation-history/the-second-temple-world", "/learn"], ["/learn/salvation-history/jesus-christ-and-the-new-covenant", "/learn"], // NE4A A5
  ["/learn/salvation-history/pentecost-and-the-apostolic-church", "/learn"], ["/learn/salvation-history/the-fulfillment-of-gods-plan", "/learn"], // NE4A A6
  ["/learn/scripture", "/learn"], ["/learn/scripture/genesis", "/learn"], ["/learn/scripture/revelation", "/learn"], ["/learn/scripture/how-we-got-the-bible", "/learn"], // NE4B–NE4C
  ["/learn/church-history", "/learn"], ["/learn/church-history/apostolic-church", "/learn"], ["/learn/church-history/the-church-today", "/learn"], // NE4D
  ["/apologetics/beliefs-through-history", "/apologetics"], ["/apologetics/beliefs-through-history/mary", "/apologetics"], // NE4E
  ["/topic/real-presence", "/learn"], ["/category/mary-and-the-saints", "/learn"],
  // The Holy Mass (2026-12-19): the page, its alias, and all 53 Mass topics, the 41 parts included.
  ["/mass", "/mass"], ["/category/mass", "/mass"], ["/topic/what-happens-at-mass", "/mass"], ["/topic/first-time-at-mass", "/mass"], ["/topic/mass-gloria", "/mass"], ["/topic/mass-great-amen", "/mass"], ["/topic/how-to-receive-communion", "/mass"],
  ["/apologetics", "/apologetics"], ["/apologetics/protestantism", "/apologetics"], ["/topic/sola-scriptura", "/apologetics"], ["/topic/does-god-exist", "/apologetics"],
  ["/live", "/live"], ["/life", "/live"], ["/find-a-parish", "/find-a-parish"],
  ["/category/spiritual-warfare", "/category/spiritual-warfare"], ["/topic/temptation", "/category/spiritual-warfare"], ["/topic/spiritual-warfare", "/category/spiritual-warfare"], ["/topic/coping-with-grief", "/live"], ["/topic/virtues", "/live"],
  ["/search", null], ["/saved", null], ["/privacy", null],
]) {
  const h = html(route);
  ok(Boolean(h), `${route} was not built`);
  if (h) for (const nav of navs(h)) ok(JSON.stringify(current(nav)) === JSON.stringify(want ? [want] : []), `${route}: highlighted ${current(nav)}, expected ${want ?? "nothing"}`);
}

// 3. Routes and anchors from before NE1 still exist.
const anchors = {
  "/": ["journey", "defend", "seasons", "questions", "community"], // #defend and #seasons from before NE1
  "/explore": ["start", "understand", "questions", "deeper"],
  "/learn": ["start", "understand", "questions", "deeper"],
  "/apologetics": ["questions", "arguments", "traditions", "christians-title"],
  "/live": ["essentials", "grow", "seasons", "warfare", "everyday", // the first two from before NE1
    // Live (2026-12-18): the four ways in, serving others, and every circumstance group, as on /life.
    "sections", "blessings", "growth", "hope", "living", "serve", ...C.lifeGroups.map((g) => `life-${g.id}`)],
  "/prayer": ["g-learning-to-pray", "g-morning", "g-essential-prayers", "g-scripture", "g-seasons-of-life", "g-journeys", "g-devotions", "g-examination"],
  "/life": C.lifeGroups.map((g) => `life-${g.id}`),
  "/start": ["curious", "considering", "ocia", "becoming", "new-catholic", ...Array.from({ length: 8 }, (_, i) => `stage-${i + 1}`)],
  "/category/spiritual-warfare": ["spiritual-world", "temptation", "strengthen", "further", "ordinary-path"],
  "/mass": ["sections", "first-time", "follow", "understand", "communion", "prepare", "find", ...C.massSections.flatMap((s) => s.topics.map((t) => t.slug))],
  "/category/mass": ["sections", "first-time", "follow", "understand", "communion", "prepare", "find", ...C.massSections.flatMap((s) => s.topics.map((t) => t.slug))],
  "/today": ["readings", "pray", "morning", "walking", "evening", "rosary", "saint", "season", "study", "live"],
};
for (const [route, ids] of Object.entries(anchors)) {
  const h = html(route);
  ok(Boolean(h), `${route} still exists`);
  if (h) for (const id of ids) ok(h.includes(`id="${id}"`), `${route}#${id} still exists`);
}
for (const route of ["/", "/today", "/mass", "/category/mass", "/explore", "/learn", "/learn/foundations", "/learn/studies", "/start", "/apologetics", "/prayer", "/novenas-and-devotions", "/spiritual-journeys", "/examination-of-conscience", "/bible-study", "/liturgical-calendar", "/live", "/life", "/find-a-parish", "/resources", "/search", "/saved", "/privacy"])
  ok(pages.has(route), `${route} still exists`);
for (const t of C.topics) ok(pages.has(`/topic/${t.slug}`), `/topic/${t.slug} still exists`);
const aliasNoIndex = /<meta name="robots" content="noindex, ?follow"/.test(html("/explore") ?? "");
ok(aliasNoIndex, "/explore asks search engines not to index the alias");
ok(/<meta name="robots" content="noindex, ?follow"/.test(html("/category/mass") ?? ""), "/category/mass asks search engines not to index the alias");
ok(!/<meta name="robots" content="noindex/.test(html("/mass") ?? ""), "/mass may be indexed");

// Live (2026-12-18): every group appears in exactly one season, and every "Pray about this" and "Continue growing" link
// on a circumstance page leads to a built page and, where it names one, to an element with that id.
const seasonGroups = C.lifeSeasons.flatMap((s) => s.groups);
ok(seasonGroups.length === C.lifeGroups.length && C.lifeGroups.every((g) => seasonGroups.filter((id) => id === g.id).length === 1), "every life group is in exactly one Live season");
for (const [slug, g] of Object.entries(C.lifeGuidance)) {
  ok(Boolean(C.getTopic(slug)), `lifeGuidance: topic ${slug} exists`);
  ok(g.pray.length > 0, `lifeGuidance: ${slug} offers prayer`);
  for (const l of [...g.pray, ...(g.next ?? [])]) {
    const [path, hash] = l.href.split("#");
    const h = html(path);
    ok(Boolean(h) && (!hash || h.includes(`id="${hash}"`)), `lifeGuidance ${slug}: ${l.href} exists`);
  }
  const t = html(`/topic/${slug}`) ?? "";
  ok(t.includes('id="pray-about-this"') && t.includes('id="continue-growing"'), `/topic/${slug} shows Pray about this and Continue growing`);
}
for (const slug of new Set(C.lifeGroups.flatMap((g) => g.prompts.map((p) => p.slug)))) ok(slug in C.lifeGuidance, `every Live circumstance offers prayer: ${slug}`);

// The brief crisis line on Live (restored 2026-12-12) and on Faith Through Every Season of Life, where the Life tab led
// before NE1. Its wording and placement stay subject to clinical and safeguarding review.
for (const route of ["/live", "/life"]) {
  const h = html(route) ?? "";
  ok(/<aside aria-label="Support"[^>]*>If you are thinking about suicide or self-harm, you are not alone\./.test(h) && h.includes('href="tel:988"'), `${route} shows the brief crisis notice`);
}

// 4. Categories: each has a destination, and its page's back link leads there.
for (const c of C.categories) {
  const d = N.categoryDestination[c.slug];
  ok(Boolean(d), `category ${c.slug} has a destination`);
  const h = html(`/category/${c.slug}`);
  if (!h || !d) continue;
  // Spiritual Warfare is a destination itself, so its page has no back link (as before NE1).
  // The Holy Mass likewise (/category/mass is its alias, 2026-12-19).
  if (d === "mass") { ok(c.slug === "mass" && /<h1[^>]*>The Holy Mass<\/h1>/.test(h), `/category/${c.slug} renders The Holy Mass`); continue; }
  if (d === "warfare") { ok(!h.slice(h.indexOf("<main")).match(/<a [^>]*href="\/live"[^>]*>(?:(?!<\/a>)[\s\S])*?<\/svg>Live the Faith<\/a>/), `/category/${c.slug} is a destination and has no back link`); continue; }
  const back = c.slug === "faith-and-life" ? { href: "/life", label: "Every Season of Life" } : N.destinationPage[d];
  // The back link is the first link in the page's main content: an arrow, then the destination's name.
  const first = h.slice(h.indexOf("<main")).match(/<a [^>]*href="([^"]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?<\/svg>([^<]+)<\/a>/);
  ok(first?.[1] === back.href && first?.[2].replace(/&amp;/g, "&") === back.label, `/category/${c.slug}: back link ${first?.[1]} "${first?.[2]}", expected ${back.href} "${back.label}"`);
}

// 5. Reflow with enlarged text and zoom (2026-12-12). The browser measurements are in docs/evidence/ne1-navigation.md;
// these are the structural rules they rest on, so a later change cannot quietly undo them.
const src = (f) => readFileSync(`${R}/${f}`, "utf8");
const css = src("app/globals.css");
ok(/body\s*{[^}]*overflow-wrap:\s*anywhere/.test(css), "globals.css: body text may break a word longer than its line (overflow-wrap: anywhere)");
ok(/@media \(width < 64rem\)\s*{\s*html\s*{\s*scroll-padding-bottom:\s*calc\(8\.5rem/.test(css), "globals.css: scrolling and focus keep clear of the fixed bar (scroll-padding-bottom)");
const codeFiles = [];
(function w(d) { for (const f of readdirSync(`${R}/${d}`)) { const p = `${d}/${f}`; if (statSync(`${R}/${p}`).isDirectory()) w(p); else if (/\.tsx?$/.test(f)) codeFiles.push(p); } })("app");
(function w(d) { for (const f of readdirSync(`${R}/${d}`)) { const p = `${d}/${f}`; if (statSync(`${R}/${p}`).isDirectory()) w(p); else if (/\.tsx?$/.test(f)) codeFiles.push(p); } })("components");
for (const f of codeFiles) ok(!/\bbreak-words\b/.test(src(f)), `${f}: break-words counts a long word in its box's minimum width; use wrap-anywhere`);
const navSrc = src("components/nav.tsx"), layout = src("app/layout.tsx");
ok(/grid-cols-9 @max-\[31rem\]:grid-cols-5 @max-\[17\.25rem\]:flex/.test(navSrc) && /@max-\[17\.25rem\]:static/.test(navSrc), "tab bar: one row of nine, two rows of five, or in the page, by text size");
ok(layout.indexOf("<TabBar ") > layout.indexOf("</header>") && layout.indexOf("<TabBar ") < layout.indexOf("<main") && layout.indexOf("<TabBarSpacer") > layout.indexOf("</footer>"), "layout: the tab bar follows the header, and its spacer ends the page");
for (const [route, h] of pages) {
  if (route.startsWith("/_")) continue;
  ok(/<div class="@container lg:hidden"><nav aria-label="Main"/.test(h) && /<div aria-hidden="true" class="@container lg:hidden"><div class="h-\[calc\(4rem/.test(h), `${route}: the tab bar and its spacer are rendered`);
}

console.log(fail ? `${pass}/${pass + fail} navigation checks passed` : `${pass}/${pass} navigation checks passed (${pages.size} built pages)`);
if (fail) process.exit(1);
