// Bible Explorer (2026-12-14): every mode covers what it should (twelve eras, 73 books, the seven covenants, the ten
// themes), every explanation resolves to existing text with a link back to it, the kind of each connection is stated,
// and the entry points and deep links hold in the built pages. Run after `npm run build`: npm run check:bible-explorer
// It checks structure and references only; it says nothing about whether a connection is rightly drawn.
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const X = await import(`${R}/content/bible-explorer.ts`);
const SH = await import(`${R}/content/salvation-history.ts`);
const SC = await import(`${R}/content/scripture/index.ts`);
const C = await import(`${R}/content/index.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const page = (route) => {
  const f = `${R}/.next/server/app${route === "/" ? "/index" : route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const links = (h, href) => h.includes(`href="${href.replaceAll("&", "&amp;")}"`);
const hasId = (h, id) => h.includes(`id="${id}"`);

// 1. Story of Salvation: all twelve eras, in order, Christ (era 10) first selected; era 12 carries no date.
const eras = X.eraViews();
ok(eras.length === 12 && eras.every((e, i) => e.number === i + 1), "twelve eras in the order of the story");
ok(/no dates/i.test(eras[11].when), "era 12 is the Church's hope, not a dated event");
ok(eras[10].continues.some((c) => c.href === "/learn/church-history/apostolic-church"), "era 11 leads on to Church History");
for (const e of eras) {
  ok(e.readings.length > 0 && e.toward.length > 0 && e.tradition.length > 0, `era ${e.number}: readings, New Testament and tradition`);
  ok(!/\]\(\//.test(JSON.stringify(e)), `era ${e.number}: no unrendered [text](/link) markup`);
}

// 2. Books: 73, each on exactly one shelf, 46 and 27; Hebrews with Paul's letters.
const shelved = X.shelves.flatMap((s) => s.books);
ok(shelved.length === 73 && new Set(shelved).size === 73, "all 73 books, each on one shelf");
ok(X.shelves.filter((s) => s.testament === "old").flatMap((s) => s.books).length === 46, "46 Old Testament books");
ok(X.shelves.filter((s) => s.testament === "new").flatMap((s) => s.books).length === 27, "27 New Testament books");
ok(X.shelves.find((s) => s.id === "paul").books.includes("hebrews"), "Hebrews stands with the Pauline letters");
for (const b of X.bookViews()) {
  ok(b.glance.date && b.eras.every((e) => e.number >= 1 && e.number <= 12), `${b.slug}: written date and era kept apart`);
  ok(b.keyPassages.length > 0 && b.authorship && b.catholic, `${b.slug}: passages, authorship and Catholic reading`);
}

// 3. People: every hand-joined entry names a real era entry; Jesus is the center; names in one era are unique.
const eraEntry = new Set(SH.publishedEras.flatMap((e) => e.people.map((p) => `${e.number}:${p.name}`)));
for (const p of X.samePerson) for (const e of p.entries) ok(eraEntry.has(e), `same person ${p.id}: "${e}" is an era entry`);
const ids = X.people.map((p) => p.id);
ok(new Set(ids).size === ids.length, "each person has one id");
ok(ids.includes("jesus-christ"), "Jesus Christ is in Biblical People");
const totalEntries = SH.publishedEras.reduce((n, e) => n + e.people.length, 0);
ok(X.people.reduce((n, p) => n + p.mentions.length, 0) === totalEntries + 1, "every era entry is shown once (and Jesus)");
for (const p of X.people) for (const w of p.with) ok(ids.includes(w), `${p.id}: named alongside ${w}`);
for (const p of X.people) for (const b of p.books) ok(Boolean(SC.findBook(b)), `${p.id}: book ${b}`);

// 4. Covenants: the seven stops of the covenant thread, each with its kind; people resolve.
ok(X.covenants.length === 7, "seven covenant stops");
for (const c of X.covenants) {
  ok(Boolean(c.kind) && Boolean(c.url), `${c.title}: kind and passage link`);
  for (const p of c.people) ok(ids.includes(p), `${c.title}: person ${p}`);
}
ok(/not used/.test(X.covenants[6].kind), "the final fulfillment is marked as imagery, not a named covenant");
ok(/never been revoked/.test(X.readingNotes.ownSetting.text), "the covenant page keeps that the Old Covenant has never been revoked");

// 5. Connections: the ten themes; every stop has a kind, text and a source link; the Eucharist path holds.
const want = ["eucharist", "papacy", "mary", "confession", "baptism", "salvation", "priesthood", "church", "trinity", "jesus"];
ok(JSON.stringify(X.themes.map((t) => t.id)) === JSON.stringify(want), "the ten themes, in order");
const kinds = new Set(X.linkKinds.map((k) => k.kind));
for (const t of X.themes) {
  ok(t.stops.some((s) => s.testament === "old") && t.stops.some((s) => s.testament === "new"), `${t.id}: Old and New Testament stops`);
  ok(t.stops.some((s) => s.kind !== "scripture"), `${t.id}: not every stop is presented as explicit teaching`);
  for (const s of t.stops) {
    ok(kinds.has(s.kind) && s.text.length > 25 && s.from.href.startsWith("/"), `${t.id} / ${s.title}: kind, text and source`);
    ok(s.kind === "history" ? Boolean(s.date) : Boolean(s.passage && s.url), `${t.id} / ${s.title}: a passage or a date`);
    if (s.passage) {
      const b = s.passage.match(/^((?:[1-3] )?[A-Za-z ]+?) (\d+)/);
      ok(b && s.url.endsWith(`/${b[2]}`), `${t.id} / ${s.title}: the link opens the chapter shown (${s.passage})`);
    }
  }
  for (const l of t.teaching) ok(Boolean(C.getTopic(l.href.replace("/topic/", ""))), `${t.id}: topic ${l.href}`);
}
const eu = X.themes[0].stops.map((s) => s.passage ?? s.title);
const order = ["Exodus 12", "Exodus 16", "John 6", "Luke 22", "1 Corinthians 11"].map((p) => eu.findIndex((x) => x.startsWith(p)));
ok(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1])), "the Eucharist path: Passover, manna, John 6, Luke 22, 1 Corinthians 11");
ok(X.themes[0].stops.some((s) => s.kind === "history") && X.themes[0].objections.href.startsWith("/apologetics/subjects/"), "the Eucharist path reaches history and the objections");

// 6. Built pages: every chooser item carries its id, so deep links resolve; the modes link to each other.
const routes = { story: "/learn/bible", books: "/learn/bible/books", people: "/learn/bible/people", covenants: "/learn/bible/covenants", connections: "/learn/bible/connections" };
const built = Object.fromEntries(Object.entries(routes).map(([k, r]) => [k, page(r)]));
for (const [k, h] of Object.entries(built)) {
  ok(h.length > 0, `${routes[k]} is built`);
  for (const r of Object.values(routes)) ok(links(h, r), `${routes[k]} links to ${r}`);
  ok(links(h, "/learn/scripture/how-we-got-the-bible"), `${routes[k]} links to How We Got the Bible`);
}
for (const e of eras) ok(hasId(built.story, e.id), `story: #${e.id}`);
for (const s of shelved) ok(hasId(built.books, s), `books: #${s}`);
for (const p of X.people) ok(hasId(built.people, p.id), `people: #${p.id}`);
for (const c of X.covenants) ok(hasId(built.covenants, `covenant-${X.covenantId(c.title)}`), `covenants: #${c.title}`);
for (const t of X.themes) ok(hasId(built.connections, t.id), `connections: #${t.id}`);

// 7. Entry points, bookmarks and search; no new navigation destination.
ok(links(page("/learn"), "/learn/bible"), "Learn features the Bible Explorer");
ok(links(page("/"), "/learn/bible"), "Home links to the Bible Explorer");
ok(links(page("/apologetics"), "/learn/bible/connections"), "Defend links to Biblical Connections");
ok(links(page("/learn/scripture"), "/learn/bible/books"), "Sacred Scripture links to the bookshelf");
ok(links(page("/learn/salvation-history"), "/learn/bible"), "Salvation History links to the timeline");
ok(links(page("/topic/real-presence"), "/learn/bible/connections#eucharist"), "a theme's topic page links back to its path");
const saved = C.savableItems();
for (const m of X.explorerModes) ok(saved[`page:bible-explorer-${m.id}`]?.href === m.href, `bookmarks: ${m.id}`);
const index = existsSync(`${R}/out/search-index.json`) ? readFileSync(`${R}/out/search-index.json`, "utf8") : "";
for (const m of X.explorerModes) ok(index.includes(`"${m.href}"`), `search: ${m.href}`);
const nav = readFileSync(`${R}/content/navigation.ts`, "utf8");
ok(!/learn\/bible/.test(nav), "no new navigation tab");

console.log(`${pass}/${pass + fail} Bible Explorer checks passed`);
if (fail) process.exit(1);
