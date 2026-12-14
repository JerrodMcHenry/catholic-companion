// Scripture link check (F1-13, implemented in F3B). npm run check:scripture
// Structural validation only, with no network: every generated https://bible.usccb.org/bible/<book>/<chapter> link
// uses a real USCCB book identifier and a chapter that exists in the New American Bible (Revised Edition), and
// where a link carries a visible reference ("Luke 2:1–20"), the book and chapter agree with the link.
// It does NOT establish that the live page is available (see docs/evidence/f3b-refinements.md for the separate,
// manual availability check), nor that the passage is apt or rightly interpreted.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

// USCCB book identifiers with their NABRE chapter counts (Catholic canon; Joel 4, Malachi 3, Esther 10, Daniel 14).
const CHAPTERS = {
  genesis: 50, exodus: 40, leviticus: 27, numbers: 36, deuteronomy: 34, joshua: 24, judges: 21, ruth: 4, "1samuel": 31, "2samuel": 24,
  "1kings": 22, "2kings": 25, "1chronicles": 29, "2chronicles": 36, ezra: 10, nehemiah: 13, tobit: 14, judith: 16, esther: 10,
  "1maccabees": 16, "2maccabees": 15, job: 42, psalms: 150, proverbs: 31, ecclesiastes: 12, songofsongs: 8, wisdom: 19, sirach: 51,
  isaiah: 66, jeremiah: 52, lamentations: 5, baruch: 6, ezekiel: 48, daniel: 14, hosea: 14, joel: 4, amos: 9, obadiah: 1, jonah: 4,
  micah: 7, nahum: 3, habakkuk: 3, zephaniah: 3, haggai: 2, zechariah: 14, malachi: 3,
  matthew: 28, mark: 16, luke: 24, john: 21, acts: 28, romans: 16, "1corinthians": 16, "2corinthians": 13, galatians: 6, ephesians: 6,
  philippians: 4, colossians: 4, "1thessalonians": 5, "2thessalonians": 3, "1timothy": 6, "2timothy": 4, titus: 3, philemon: 1,
  hebrews: 13, james: 5, "1peter": 5, "2peter": 3, "1john": 5, "2john": 1, "3john": 1, jude: 1, revelation: 22,
};
ok(Object.keys(CHAPTERS).length === 73, "the Catholic canon has 73 books");

// Visible book names (as written in references) → identifier. Abbreviations are handled by lib/bible-study.ts.
const NAMES = Object.fromEntries(Object.keys(CHAPTERS).map((s) => [s, s]));
Object.assign(NAMES, {
  "1 samuel": "1samuel", "2 samuel": "2samuel", "1 kings": "1kings", "2 kings": "2kings", "1 chronicles": "1chronicles", "2 chronicles": "2chronicles",
  "1 maccabees": "1maccabees", "2 maccabees": "2maccabees", psalm: "psalms", "song of songs": "songofsongs", "song of solomon": "songofsongs",
  qoheleth: "ecclesiastes", ecclesiasticus: "sirach", "1 corinthians": "1corinthians", "2 corinthians": "2corinthians",
  "1 thessalonians": "1thessalonians", "2 thessalonians": "2thessalonians", "1 timothy": "1timothy", "2 timothy": "2timothy",
  "1 peter": "1peter", "2 peter": "2peter", "1 john": "1john", "2 john": "2john", "3 john": "3john", "acts of the apostles": "acts",
  "revelation to john": "revelation", apocalypse: "revelation",
});

// 1. Collect every link: from the content modules (including data shown only in the browser) and the built output.
const URL_RE = /https:\/\/bible\.usccb\.org\/bible\/([^/"'\s)?#\\]+)(?:\/([^/"'\s)?#\\]*))?/g; // stops at a backslash (escaped JSON)
const links = new Map(); // url -> where first seen
const scan = (text, where) => { for (const m of text.matchAll(URL_RE)) if (!links.has(m[0])) links.set(m[0], where); };
const modules = ["content/index.ts", "content/prayers.ts", "content/devotions.ts", "content/journeys.ts", "content/examination.ts", "content/today.ts", "content/bible-study/index.ts", "content/studies.ts", "content/learning.ts"];
const loaded = {};
for (const m of modules) { loaded[m] = await import(`${R}/${m}`); scan(JSON.stringify(loaded[m], (k, v) => (typeof v === "function" ? undefined : v)), m); }
const walk = (d) => readdirSync(d).flatMap((n) => { const p = `${d}/${n}`; return statSync(p).isDirectory() ? walk(p) : /\.(html|json|body|txt)$/.test(n) ? [p] : []; });
// Next.js splits a page's inline data into several self.__next_f.push(...) scripts, sometimes in the middle of a URL
// (found in NE4A A7 Step 1, when longer pages moved a split point): join the pieces before scanning, so a split is not
// read as a broken link. Nothing is skipped: the HTML and the joined data are both scanned.
const joinFlight = (text) => text.replace(/"\]\)<\/script><script>self\.__next_f\.push\(\[1,"/g, "");
for (const d of [`${R}/public/bible-study`, `${R}/.next/server/app`]) if (existsSync(d)) for (const f of walk(d)) scan(joinFlight(readFileSync(f, "utf8")), f.replace(R, ""));
ok(links.size > 100, `links found (${links.size})`);

// 2. Structure of each link. Daily-readings pages (/bible/readings/MMDDYY[-suffix].cfm) are a different kind of link:
// their date must be a real calendar date; they are not Scripture chapters.
let readingsPages = 0;
for (const [url, where] of links) {
  const r = url.match(/\/bible\/readings\/(\d{2})(\d{2})(\d{2})(-[A-Za-z0-9-]+)?\.cfm$/);
  if (url.includes("/bible/readings/")) {
    readingsPages++;
    const ok_ = r && (() => { const d = new Date(Date.UTC(2000 + Number(r[3]), Number(r[1]) - 1, Number(r[2]))); return d.getUTCMonth() === Number(r[1]) - 1 && d.getUTCDate() === Number(r[2]); })();
    ok(ok_, `${url}: not a valid daily-readings address (${where})`);
    continue;
  }
  const [, book, chapter] = url.match(/\/bible\/([^/]+)(?:\/(.*))?$/) ?? [];
  ok(book in CHAPTERS, `${url}: unknown book identifier "${book}" (${where})`);
  ok(chapter !== undefined && /^\d+$/.test(chapter), `${url}: missing or non-numeric chapter (${where})`);
  // Chapter 0 is the USCCB's address for a book's introduction (NE3 Batch 5: the NABRE introductions to Tobit and Jonah).
  if (book in CHAPTERS && /^\d+$/.test(chapter ?? "")) ok(Number(chapter) >= 0 && Number(chapter) <= CHAPTERS[book], `${url}: ${book} has ${CHAPTERS[book]} chapters (${where})`);
}

// 3. Visible references agree with their links ({ passage, url } pairs in topics, collections, the journeys, etc.).
const pairs = [];
const collect = (v, where) => {
  if (Array.isArray(v)) return v.forEach((x) => collect(x, where));
  if (v && typeof v === "object") {
    const label = v.passage ?? v.label;
    const url = v.url ?? v.href;
    if (typeof label === "string" && typeof url === "string" && url.startsWith("https://bible.usccb.org/bible/")) pairs.push([label, url, where]);
    for (const x of Object.values(v)) collect(x, where);
  }
};
for (const [m, mod] of Object.entries(loaded)) collect(mod, m);
const bookOf = (label) => {
  const l = label.toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
  const names = Object.keys(NAMES).sort((a, b) => b.length - a.length);
  const name = names.find((n) => l === n || l.startsWith(`${n} `) || l.startsWith(`${n}:`));
  if (!name) return null;
  const ch = l.slice(name.length).match(/^\s*(\d+)/)?.[1];
  return { book: NAMES[name], chapter: ch ? Number(ch) : null };
};
let compared = 0, notReferences = 0;
for (const [label, url, where] of pairs) {
  const ref = bookOf(label);
  if (!ref) { notReferences++; continue; } // A title, not a reference (for example "Praying with Scripture"); the URL is still checked above.
  compared++;
  const [, book, chapter] = url.match(/\/bible\/([^/]+)\/?(\d+)?/) ?? [];
  ok(ref.book === book, `"${label}" links to ${book} (${where})`);
  // The link's chapter must be one the reference names: "1 Corinthians 12:31–13:13" may link to 12 or 13.
  const named = new Set([String(ref.chapter), ...[...label.matchAll(/(\d+):/g)].map((m) => m[1])]);
  if (ref.chapter !== null && ref.book !== "philemon" && !["obadiah", "2john", "3john", "jude"].includes(ref.book)) ok(named.has(chapter), `"${label}" links to chapter ${chapter} (${where})`);
}
ok(compared > 300, `references compared with their links (${compared})`);

// 4. Similarly named works are not Scripture: lib/bible-study.ts only turns Lectionary references into links.
const { scriptureLinks } = await import(`${R}/lib/bible-study.ts`);
for (const text of ["St. John Paul II, Salvifici Doloris 12", "Wisdom of the Desert Fathers", "Acts of the Council of Trent", "Song of Bernadette"])
  ok(scriptureLinks(text).length === 0, `"${text}" is not turned into a Scripture link`);
ok(JSON.stringify(scriptureLinks("Wis 9:13-18b/Phlm 9-10/Lk 14:25-33").map((l) => l.href)) === JSON.stringify(["https://bible.usccb.org/bible/wisdom/9", "https://bible.usccb.org/bible/philemon/1", "https://bible.usccb.org/bible/luke/14"]), "Lectionary references become the right links");

console.log(`Scripture links: ${links.size - readingsPages} chapter links and ${readingsPages} daily-readings links checked; ${compared} visible references compared with their links (${notReferences} labelled links are titles, not references). Structural only: not a live availability check.`);
if (problems.length) { console.log(problems.slice(0, 40).join("\n")); console.log(`${checks - problems.length}/${checks} Scripture link checks passed`); process.exit(1); }
console.log(`${checks}/${checks} Scripture link checks passed`);
