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
let pass = 0,
  fail = 0;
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
ok(
  eras[10].continues.some((c) => c.href === "/learn/church-history/apostolic-church"),
  "era 11 leads on to Church History",
);
for (const e of eras) {
  ok(e.readings.length > 0 && e.toward.length > 0 && e.tradition.length > 0, `era ${e.number}: readings, New Testament and tradition`);
  ok(!/\]\(\//.test(JSON.stringify(e)), `era ${e.number}: no unrendered [text](/link) markup`);
}

// 2. Books: 73, each on exactly one shelf, 46 and 27; Hebrews with Paul's letters.
const shelved = X.shelves.flatMap((s) => s.books);
ok(shelved.length === 73 && new Set(shelved).size === 73, "all 73 books, each on one shelf");
ok(X.shelves.filter((s) => s.testament === "old").flatMap((s) => s.books).length === 46, "46 Old Testament books");
ok(X.shelves.filter((s) => s.testament === "new").flatMap((s) => s.books).length === 27, "27 New Testament books");
// The shelves are the Scripture section's own groups, so the app groups the books one way everywhere: Hebrews with the
// Catholic Letters, after Paul's thirteen, and nothing claims that Paul wrote it.
for (const b of SC.books) ok(X.shelves.find((s) => s.books.includes(b.slug))?.id === b.group, `${b.slug}: on its Sacred Scripture group's shelf`);
ok(
  X.shelves.find((s) => s.id === "catholic-letters").books[0] === "hebrews" && X.shelves.find((s) => s.id === "paul").books.length === 13,
  "Hebrews with the Catholic Letters; Paul's thirteen letters apart",
);
ok(!X.shelves.some((s) => /Paul wrote Hebrews|Paul's Hebrews|Hebrews, by Paul/i.test(s.intro)), "no shelf implies that Paul wrote Hebrews");
for (const b of X.bookViews()) {
  ok(b.glance.date && b.eras.every((e) => e.number >= 1 && e.number <= 12), `${b.slug}: written date and era kept apart`);
  ok(b.keyPassages.length > 0 && b.authorship && b.catholic, `${b.slug}: passages, authorship and Catholic reading`);
}

// The timeline: a short name, a few words and a symbol for every era, Christ marked apart, and no dates.
ok(Object.keys(X.eraMarks).length === 12 && eras.every((e) => e.mark?.short && e.mark.glance && e.mark.symbol), "every era has a short name, a glance and a symbol");
ok(
  eras
    .filter((e) => e.mark.part === "christ")
    .map((e) => e.number)
    .join() === "10" && eras.filter((e) => e.mark.part === "church").length === 2,
  "Old Testament, Christ (era 10) and the Church told apart",
);
ok(
  eras.every((e) => !/\b\d{3,4}\b|\bBC\b|\bAD\b/.test(e.mark.glance)),
  "the timeline's words carry no dates",
);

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

// Relationships: only between real entries (or named members of a group entry), each with a passage that links, and
// every family line is one of them. No line or label speaks for a whole group when Scripture says it of one member.
const KINDS = ["parent", "spouse", "sibling", "disciple", "other"];
const known = (id) => ids.includes(id) || (Boolean(X.individuals[id]) && ids.includes(X.individuals[id].entry));
for (const [k, v] of Object.entries(X.individuals))
  ok(
    ids.includes(v.entry) && / and /.test(X.people.find((p) => p.id === v.entry).name) && X.people.find((p) => p.id === v.entry).name.includes(v.name) && !ids.includes(k),
    `member ${k}: ${v.name}, one of the group entry ${v.entry}`,
  );
const pairs = new Set();
for (const r of X.relations) {
  ok(known(r.from) && known(r.to) && r.from !== r.to, `relation ${r.from} → ${r.to}: both are Biblical People`);
  ok(KINDS.includes(r.type) && (r.type !== "other" || r.roles?.length === 2), `relation ${r.from} → ${r.to}: a stated type (and roles when "other")`);
  ok(!r.basis || ["scripture", "tradition", "uncertain"].includes(r.basis), `relation ${r.from} → ${r.to}: basis`);
  ok(/^[1-3]? ?[A-Z][a-z]+ \d+:\d/.test(r.ref) && Boolean(X.passageUrl(r.ref)), `relation ${r.from} → ${r.to}: passage ${r.ref} links`);
  const pair = [r.from, r.to].sort().join("|");
  ok(!pairs.has(pair), `relation ${pair}: stated once`);
  pairs.add(pair);
}
const groupIds = ["leah-and-rachel-2", "bilhah-and-zilpah-2", "judah-and-tamar-2", "andrew-james-and-john-10"];
ok(
  X.relations.every((r) => !groupIds.includes(r.from) && !groupIds.includes(r.to)),
  "relations name the member of a group entry, never the group",
);
ok(
  X.relations.some((r) => r.from === "jacob-israel-2" && r.to === "judah-2" && r.type === "parent") && !X.relations.some((r) => r.to === "judah-and-tamar-2"),
  "Judah, not “Judah and Tamar”, is Jacob's son",
);
ok(
  X.relations.some((r) => r.from === "peter" && r.to === "andrew-10" && r.type === "sibling"),
  "Andrew alone is Peter's brother",
);
ok(X.relations.find((r) => r.from === "joseph-10" && r.to === "jesus-christ")?.basis === "tradition", "Joseph as foster father is marked as the Church's understanding");
ok(
  X.relations.find((r) => r.to === "james-the-brother-of-the-lord-11")?.basis === "uncertain" && /CCC 500/.test(X.relations.find((r) => r.to === "james-the-brother-of-the-lord-11").note),
  "“brother of the Lord”: kinship uncertain, Mary's perpetual virginity kept (CCC 500)",
);
ok(
  ["family-abraham", "family-moses", "family-david", "family-jesus", "family-twelve"].every((f) => X.families.some((x) => x.id === f)),
  "the five family and circle diagrams",
);
for (const f of X.families) {
  const members = f.rows.flat().map((m) => m.id);
  const told = [...members, ...(f.also ?? [])];
  ok(told.every(known) && new Set(told).size === told.length, `${f.id}: members are Biblical People, each once`);
  for (const row of f.rows)
    ok(
      row.every((m, i) => i === 0 || m.at - row[i - 1].at >= 1),
      `${f.id}: members of a row do not overlap`,
    );
  for (const m of told)
    ok(
      X.relations.some((r) => (r.from === m || r.to === m) && told.includes(r.from) && told.includes(r.to)),
      `${f.id}: ${m} is joined by a stated relationship`,
    );
}
for (const r of X.relations.filter((x) => x.type === "parent")) {
  const f = X.families.find((x) => x.rows.flat().some((m) => m.id === r.from) && x.rows.flat().some((m) => m.id === r.to));
  if (f) ok(f.rows.findIndex((row) => row.some((m) => m.id === r.from)) < f.rows.findIndex((row) => row.some((m) => m.id === r.to)), `${f.id}: ${r.from} is drawn above ${r.to}`);
}
for (const p of ["leah-and-rachel-2", "judah-and-tamar-2", "andrew-james-and-john-10"])
  ok(X.relationsOf(p).length > 0 && X.relationsOf(p).every((r) => r.who), `${p}: its relationships name the member they concern`);

// 4. Covenants: the seven stops of the covenant thread, each with its kind; people resolve.
ok(X.covenants.length === 7, "seven covenant stops");
ok(X.covenants.map((c) => c.form).join() === "named,named,named,promise,promise,named,fulfillment", "named covenants, promises and the final fulfillment kept apart");
ok(
  X.covenants.every((c) => c.symbol && c.promise && c.id.startsWith("covenant-")),
  "every covenant has a symbol, a promise at a glance and an id",
);
ok(X.covenants[5].symbol === "cross" && /Christ/.test(X.covenants[5].title), "the New Covenant in Christ is marked with the cross");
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
  ok(
    t.stops.some((s) => s.kind !== "scripture"),
    `${t.id}: not every stop is presented as explicit teaching`,
  );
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
ok(
  order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1])),
  "the Eucharist path: Passover, manna, John 6, Luke 22, 1 Corinthians 11",
);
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
for (const [n] of X.themes[0].stops.entries()) ok(hasId(built.connections, `eucharist-stop-${n + 1}`), `connections: #eucharist-stop-${n + 1}`);
ok(X.linkKinds.every((k) => k.short && k.label && k.description) && !/What the letters mean/.test(built.connections), "every kind of connection has a word label, not a letter");
for (const f of X.families) ok(hasId(built.people, f.id), `people: #${f.id}`);

// 6b. First-time use: each mode says the question it answers and what to do, points a newcomer to the story, and
// offers next steps that resolve and rest on stated relationships.
const QUESTIONS = {
  story: "What is the Bible's story?",
  books: "What is each book about?",
  people: "Who are the people in the Bible?",
  covenants: "What promises has God made?",
  connections: "How does Scripture connect to Catholic beliefs?",
};
const text = (h) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const HINTS = {
  story: "Select an era to discover what happened",
  books: "Select a book from the shelves or search for its name",
  people: "Select a family to explore its relationships",
  covenants: "Follow God's promises through Scripture",
  connections: "Choose a belief and follow its connections",
};
for (const [k, q] of Object.entries(QUESTIONS)) {
  const h = text(built[k]);
  ok(h.includes(q) && h.includes(HINTS[k]) && h.includes("Where did the Bible come from?"), `${routes[k]}: its question, its instruction and the questions of every part`);
  ok(h.includes("New to the Bible?") && (k === "story" || links(built[k], "/learn/bible")), `${routes[k]}: a newcomer is pointed to the story`);
}
const stopIds = new Set(X.themes.flatMap((t) => [t.id, ...t.stops.map((_, n) => `${t.id}-stop-${n + 1}`)]));
const resolves = (href) => {
  const [path, id] = href.split("#");
  if (path === "/learn/bible/connections") return stopIds.has(id);
  if (path === "/learn/bible/covenants") return X.covenants.some((c) => c.id === id);
  if (path === "/learn/bible/books") return Boolean(SC.findBook(id));
  if (path === "/learn/bible") return eras.some((e) => e.id === id);
  return false;
};
for (const e of eras) for (const s of e.next) ok(resolves(s.href), `era ${e.number}: next step ${s.href}`);
for (const b of X.bookViews()) for (const s of b.next) ok(resolves(s.href), `${b.slug}: next step ${s.href}`);
ok(eras.filter((e) => e.next.length).length >= 9, "most eras lead on to Biblical Connections");
ok(
  X.connectionsIn({ at: X.refsOf("Luke 22:20") })
    .map((s) => s.label)
    .join() === "The Last Supper",
  "a covenant leads only to stops at its own verses",
);
ok(
  X.connectionsNaming("moses").some((s) => s.label === "The blood of the covenant"),
  "Moses leads to a stop that names him",
);
ok(X.connectionsNaming("james-the-brother-of-the-lord-11").length === 0 && X.connectionsNaming("matthew-10").length === 0, "no next step by a name that is shared, or is a book's name");
ok(
  JSON.stringify(X.refsOf("Genesis 11:27–25:11")) === JSON.stringify([{ book: "genesis", from: 11, to: 25 }]) && X.refsOf("Exodus 19–24")[0].to === 24,
  "references across chapters are read as chapter spans",
);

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
