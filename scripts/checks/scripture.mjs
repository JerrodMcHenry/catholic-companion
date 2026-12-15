// Sacred Scripture check (NE4B: the books of the Bible; NE4C: How We Got the Bible). npm run check:scripture-books
// Content: the 73 books of the Catholic canon in the order of Catholic Bibles (46 + 27), their USCCB identifiers and
// chapter counts, the deuterocanonical books marked, every part of each introduction written, every link, era, topic
// and resource resolving, no topic's or era's wording copied. Search, bookmarks and crisis behaviour. With a build:
// every page, its sections, its Save button and Draft label, and the links from Learn, Foundations, OCIA, topics and
// the Salvation History eras.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const C = await import(`${R}/content/index.ts`);
const SB = await import(`${R}/content/scripture/index.ts`);
const { howWeGot } = await import(`${R}/content/scripture/how-we-got.ts`);
const SH = await import(`${R}/content/salvation-history.ts`);

// 1. The canon, in order.
const ORDER = "genesis exodus leviticus numbers deuteronomy joshua judges ruth 1-samuel 2-samuel 1-kings 2-kings 1-chronicles 2-chronicles ezra nehemiah tobit judith esther 1-maccabees 2-maccabees job psalms proverbs ecclesiastes song-of-songs wisdom sirach isaiah jeremiah lamentations baruch ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi matthew mark luke john acts romans 1-corinthians 2-corinthians galatians ephesians philippians colossians 1-thessalonians 2-thessalonians 1-timothy 2-timothy titus philemon hebrews james 1-peter 2-peter 1-john 2-john 3-john jude revelation".split(" ");
ok(JSON.stringify(SB.books.map((b) => b.slug)) === JSON.stringify(ORDER), "the 73 books in the order of Catholic Bibles");
ok(SB.books.filter((b) => b.testament === "old").length === 46 && SB.books.filter((b) => b.testament === "new").length === 27, "46 Old Testament and 27 New Testament books");
ok(JSON.stringify(SB.books.filter((b) => b.deutero === "book").map((b) => b.slug)) === JSON.stringify(["tobit", "judith", "1-maccabees", "2-maccabees", "wisdom", "sirach", "baruch"]), "the seven deuterocanonical books are marked");
ok(JSON.stringify(SB.books.filter((b) => b.deutero === "parts").map((b) => b.slug)) === JSON.stringify(["esther", "daniel"]), "Esther and Daniel are marked for their Greek parts");
// USCCB identifiers and chapter counts, as the Scripture link check knows them.
const linkCheck = readFileSync(`${R}/scripts/checks/scripture-links.mjs`, "utf8");
const CHAPTERS = Function(`return ${linkCheck.match(/const CHAPTERS = (\{[\s\S]*?\});/)[1]}`)();
for (const b of SB.books) ok(CHAPTERS[b.usccb] === b.chapters, `${b.slug}: USCCB identifier ${b.usccb} with ${b.chapters} chapters`);
ok(new Set(SB.books.map((b) => b.usccb)).size === 73, "every USCCB identifier used once");
ok(SB.groups.every((g) => SB.booksIn(g.id).length > 0) && SB.books.every((b) => SB.groups.some((g) => g.id === b.group && g.testament === b.testament)), "every book in a group of its testament");

// 2. Each introduction: complete, of a sensible length, with resolving links.
const topicSlugs = new Set(C.topics.map((t) => t.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const eraBySlug = new Map(SH.publishedEras.map((e) => [e.slug, e]));
const linkOk = (href) => {
  const [path, hash] = href.split("#");
  if (path.startsWith("/topic/")) return topicSlugs.has(path.slice(7));
  if (path === SH.SH_HREF) return !hash || ["eras", "covenants", "presence", "king-and-messiah", "how-to-read"].includes(hash);
  if (path.startsWith(`${SH.SH_HREF}/`)) { const e = eraBySlug.get(path.slice(SH.SH_HREF.length + 1)); return Boolean(e) && (!hash || e.sections.some((s) => s.id === hash)); }
  if (path === SB.SCRIPTURE_HREF) return !hash || ["old-testament", "new-testament", ...SB.groups.map((g) => g.id)].includes(hash);
  if (path.startsWith(`${SB.SCRIPTURE_HREF}/`)) return path === SB.HOW_WE_GOT_HREF || SB.books.some((b) => SB.bookHref(b) === path);
  return false;
};
const links = (text) => [...text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => m[2]);
const plain = (t) => t.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
const countWords = (t) => plain(t).split(/\s+/).filter(Boolean).length;
const FIELDS = ["authorship", "setting", "purpose", "genre", "story", "catholic"];
for (const b of SB.books) {
  for (const f of FIELDS) ok(Array.isArray(b[f]) && b[f].length >= 1 && b[f].every((p) => typeof p === "string" && p.trim().length > 40), `${b.slug}: "${f}" is written`);
  const words = FIELDS.reduce((n, f) => n + b[f].reduce((m, p) => m + countWords(p), 0), 0);
  ok(words >= 250 && words <= 1400, `${b.slug}: ${words} words (expected 250–1,400)`);
  ok(countWords(b.short) <= 32 && b.short.endsWith("."), `${b.slug}: one short sentence for the list`);
  for (const k of ["author", "date", "genre"]) ok(b.glance[k] && countWords(b.glance[k]) <= 16, `${b.slug}: the "${k}" summary is short`);
  ok(b.keyPassages.length >= (b.chapters === 1 ? 1 : 2) && b.keyPassages.length <= 5, `${b.slug}: 2–5 places to begin reading (1 for a one-chapter book)`);
  for (const k of b.keyPassages) ok(Number.isInteger(k.chapter) && k.chapter >= 1 && k.chapter <= b.chapters && k.why.length > 20, `${b.slug}: ${k.ref} links a real chapter`);
  for (const e of b.eras) {
    const era = SH.publishedEras.find((x) => x.number === e.era);
    ok(Boolean(era) && (!e.section || era.sections.some((s) => s.id === e.section)), `${b.slug}: era ${e.era}${e.section ? `#${e.section}` : ""} exists`);
  }
  ok(b.topics.every((t) => topicSlugs.has(t)), `${b.slug}: every topic exists (${b.topics.filter((t) => !topicSlugs.has(t))})`);
  ok(b.resources.every((r) => resourceIds.has(r)) && new Set(b.resources).size === b.resources.length, `${b.slug}: every resource exists, once (${b.resources.filter((r) => !resourceIds.has(r))})`);
  for (const f of FIELDS) for (const p of b[f]) for (const h of links(p)) ok(linkOk(h), `${b.slug}: the link ${h} resolves`);
  const all = FIELDS.flatMap((f) => b[f]).join(" ");
  // Quotations are from the Douay-Rheims, labelled and verified (check:scripture-quotations); never from the NABRE, whose text is linked instead.
  ok(!/New American Bible|NABRE/.test(all), `${b.slug}: no NABRE wording or notes reproduced`);
  ok(!/, King James Version\)|\(KJV\)/.test(all), `${b.slug}: no King James quotation (the Douay-Rheims is the standard)`);
}
// The Old Testament in its own right, and the covenant never revoked, where Christian readings are given.
for (const b of SB.books.filter((x) => x.testament === "old")) ok(b.story.concat(b.catholic).join(" ").length > 200, `${b.slug}: its own place in the story and in Catholic faith`);

// 3. How We Got the Bible.
const SECTIONS = ["god-speaks-in-human-words", "oral-tradition", "composition-and-editing", "the-septuagint", "recognizing-the-canon", "church-fathers", "manuscripts-and-preservation", "translations", "the-reformation", "three-canons-today", "how-to-read-it-today"];
ok(JSON.stringify(howWeGot.sections.map((s) => s.id)) === JSON.stringify(SECTIONS), "How We Got the Bible: the eleven parts, in order");
for (const s of howWeGot.sections) {
  ok(s.paragraphs.length >= 2 && s.paragraphs.every((p) => p.trim().length > 60), `How We Got the Bible #${s.id}: written`);
  for (const p of s.paragraphs) for (const h of links(p)) ok(linkOk(h), `How We Got the Bible #${s.id}: the link ${h} resolves`);
  ok(!/New American Bible.{0,40}(reads|says|translates) “/.test(s.paragraphs.join(" ")), `How We Got the Bible #${s.id}: no NABRE wording reproduced`);
}
ok(howWeGot.topics.every((t) => topicSlugs.has(t)), "How We Got the Bible: every topic exists");
ok(howWeGot.resources.every((r) => resourceIds.has(r)), `How We Got the Bible: every resource exists (${howWeGot.resources.filter((r) => !resourceIds.has(r))})`);
ok(["what-is-the-bible", "catholic-bible-books", "inspiration-of-scripture"].every((t) => howWeGot.sections.some((s) => s.paragraphs.join(" ").includes(`(/topic/${t}`))), "How We Got the Bible links the canon and inspiration topics instead of repeating them");

// 4. Nothing copied from a topic or an era: no 12-word run shared with a topic paragraph or an era section.
const shingles = new Set();
const words = (s) => s.replace(/“[^”]*”/g, " ").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const add = (p) => { const w = words(plain(p)); for (let i = 0; i + 12 <= w.length; i++) shingles.add(w.slice(i, i + 12).join(" ")); };
for (const t of C.topics) for (const p of t.explanation ?? []) add(p);
for (const e of SH.publishedEras) for (const s of e.sections) for (const p of s.paragraphs) add(p);
// A shared 12-word run is often a Scripture formula ("in the name of the Father…"); five or more overlapping runs
// (16 or more words in a row) is copied prose.
const shares = (p) => { const w = words(plain(p)); let n = 0; for (let i = 0; i + 12 <= w.length; i++) if (shingles.has(w.slice(i, i + 12).join(" "))) n++; return n >= 5; };
for (const b of SB.books) for (const f of FIELDS) b[f].forEach((p, i) => ok(!shares(p), `${b.slug}: "${f}" paragraph ${i + 1} repeats a topic's or an era's wording`));
for (const s of howWeGot.sections) s.paragraphs.forEach((p, i) => ok(!shares(p), `How We Got the Bible #${s.id}: paragraph ${i + 1} repeats a topic's or an era's wording`));

// 5. Bookmarks, search and crisis behaviour.
const saved = C.savableItems();
ok(saved["page:scripture"]?.href === SB.SCRIPTURE_HREF && saved["page:how-we-got-the-bible"]?.href === SB.HOW_WE_GOT_HREF, "the overview and How We Got the Bible can be saved");
for (const b of SB.books) ok(saved[`page:scripture-${b.slug}`]?.href === SB.bookHref(b), `${b.slug} can be saved`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
const entries = searchEntries();
const si = buildIndex(entries);
const top = (q, n) => search(si, q).slice(0, n).map((r) => r.entry.href);
for (const b of SB.books) ok(entries.find((e) => e.href === SB.bookHref(b))?.safety === "avoid-in-crisis", `${b.slug}: never offered under crisis guidance`);
for (const b of SB.books) ok(top(`Book of ${b.name}`, 3).includes(SB.bookHref(b)), `search "Book of ${b.name}" finds its introduction in the top 3 (${top(`Book of ${b.name}`, 3)})`);
for (const q of ["how we got the Bible", "Dead Sea Scrolls", "Codex Sinaiticus", "who decided what books are in the Bible"]) ok(top(q, 5).includes(SB.HOW_WE_GOT_HREF), `search "${q}" finds How We Got the Bible in the top 5 (${top(q, 5)})`);
for (const q of ["books of the Bible", "73 books"]) ok(top(q, 5).includes(SB.SCRIPTURE_HREF), `search "${q}" finds the books of the Bible in the top 5 (${top(q, 5)})`);
for (const q of ["I want to kill myself", "I want to die", "my husband hits me", "suicide", "end it all"]) ok(!crisisResults(q, search(si, q)).some((r) => r.entry.href.startsWith(SB.SCRIPTURE_HREF)), `crisis search "${q}" offers no Sacred Scripture page`);

// 6. The built pages (npm run build).
const APP = `${R}/.next/server/app`;
if (!existsSync(APP)) problems.push("(no build found: run `npm run build` first)");
else {
  const pages = new Map();
  (function walk(dir) {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".html")) pages.set(p.slice(APP.length, -5), readFileSync(p, "utf8"));
    }
  })(APP);
  const ov = pages.get(SB.SCRIPTURE_HREF) ?? "";
  for (const b of SB.books) ok(ov.includes(`href="${SB.bookHref(b)}"`), `overview links ${b.slug}`);
  ok(["old-testament", "new-testament", ...SB.groups.map((g) => g.id)].every((id) => ov.includes(`id="${id}"`)), "overview: the testaments and groups have anchors");
  ok(ov.includes(`href="${SB.HOW_WE_GOT_HREF}"`) && /not yet been reviewed/.test(ov), "overview: How We Got the Bible linked, and the Draft label");
  for (const b of SB.books) {
    const h = pages.get(SB.bookHref(b)) ?? "";
    ok(h.length > 0, `${b.slug}: page built`);
    for (const id of ["who-wrote-it", "when-and-where", "for-whom-and-why", "what-kind-of-book", "in-the-story-of-salvation", "in-catholic-faith-and-life", "where-to-begin", "go-deeper"]) ok(h.includes(`id="${id}"`), `${b.slug}#${id} is on the page`);
    ok(h.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"scripture-${b.slug}\\"`), `${b.slug}: the Save button uses the registered bookmark id`);
    ok(/Draft/.test(h) && /not yet been reviewed/.test(h), `${b.slug}: Draft label`);
    ok(h.includes(`https://bible.usccb.org/bible/${b.usccb}/0`), `${b.slug}: links the whole book and its introduction`);
    ok(!b.deutero || h.includes('href="/topic/catholic-bible-books"'), `${b.slug}: deuterocanonical note links why Catholic Bibles have more books`);
  }
  const hw = pages.get(SB.HOW_WE_GOT_HREF) ?? "";
  for (const s of SECTIONS) ok(hw.includes(`id="${s}"`) && hw.includes(`href="#${s}"`), `How We Got the Bible #${s} is on the page and in its contents`);
  ok(hw.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"how-we-got-the-bible\\"`) && /not yet been reviewed/.test(hw), "How We Got the Bible: Save button and Draft label");
  ok((pages.get("/learn") ?? "").includes(`href="${SB.SCRIPTURE_HREF}"`) && (pages.get("/learn") ?? "").includes(`href="${SB.HOW_WE_GOT_HREF}"`), "Learn links Sacred Scripture and How We Got the Bible");
  const unit3 = (pages.get("/learn/foundations") ?? "").split('id="unit-3"')[1]?.split('id="unit-4"')[0] ?? "";
  ok(unit3.includes(`href="${SB.SCRIPTURE_HREF}"`) && unit3.includes(`href="${SB.HOW_WE_GOT_HREF}"`), "Foundations unit 3 links the books and How We Got the Bible");
  const ocia = (pages.get("/start") ?? "").split('id="ocia-scripture"')[1]?.split("</article>")[0] ?? "";
  ok(ocia.includes(`href="${SB.SCRIPTURE_HREF}"`) && ocia.includes(`href="${SB.HOW_WE_GOT_HREF}"`), "the OCIA subject Sacred Scripture links the books and How We Got the Bible");
  for (const [slug, cards] of Object.entries(SB.scriptureTopics)) for (const c of cards) ok((pages.get(`/topic/${slug}`) ?? "").includes(`href="${c.href}"`), `/topic/${slug} links ${c.href}`);
  for (const era of SH.publishedEras) {
    const want = SB.books.filter((b) => b.eras.some((e) => e.era === era.number));
    ok(want.length > 0 && want.every((b) => (pages.get(SH.eraHref(era)) ?? "").includes(`href="${SB.bookHref(b)}"`)), `${era.slug}: links the introductions of the books it tells (${want.map((b) => b.slug)})`);
  }
}

console.log(`Sacred Scripture: ${SB.books.length} books, ${SB.books.reduce((n, b) => n + FIELDS.reduce((m, f) => m + b[f].reduce((k, p) => k + countWords(p), 0), 0), 0)} words of introductions; How We Got the Bible ${howWeGot.sections.reduce((n, s) => n + s.paragraphs.reduce((m, p) => m + countWords(p), 0), 0)} words`);
if (problems.length) { console.log(problems.slice(0, 60).join("\n")); console.log(`${checks - problems.length}/${checks} Sacred Scripture checks passed`); process.exit(1); }
console.log(`${checks}/${checks} Sacred Scripture checks passed`);
