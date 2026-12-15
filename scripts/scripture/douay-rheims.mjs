// The Catholic Scripture translation standard (CLAUDE.md): reproduced Scripture is quoted from the Douay-Rheims Bible
// (Challoner revision, 1749–1752), labelled, and verified word for word against a public-domain source. This module is
// shared by the fixture builder (scripts/scripture/build-douay-rheims-fixture.mjs) and the check
// (scripts/checks/scripture-quotations.mjs). It reads labels; it does not judge whether a passage is apt.
//
// Label forms (the modern reference comes first, so the NABRE link beside it still matches):
//   (Exodus 12:14, Douay-Rheims)                         the same chapter and verse in the Douay-Rheims
//   (Psalm 22:1; Psalm 21:2 in the Douay-Rheims)         where the Douay-Rheims numbers it differently
// Every quotation (“…”) between the previous closing parenthesis and the label is covered by it. A quotation may
// leave words out with "…"; each part must then appear in the verses named. Wording is compared word for word,
// ignoring case and punctuation (a quotation may begin mid-sentence or stop at a comma).

/** Modern book names → the Douay-Rheims books (named as in Project Gutenberg #1581). */
export const DR_BOOK = {
  Genesis: "Genesis", Exodus: "Exodus", Leviticus: "Leviticus", Numbers: "Numbers", Deuteronomy: "Deuteronomy", Joshua: "Josue", Judges: "Judges", Ruth: "Ruth",
  "1 Samuel": "1 Kings", "2 Samuel": "2 Kings", "1 Kings": "3 Kings", "2 Kings": "4 Kings", "1 Chronicles": "1 Paralipomenon", "2 Chronicles": "2 Paralipomenon",
  Ezra: "1 Esdras", Nehemiah: "2 Esdras", Tobit: "Tobias", Judith: "Judith", Esther: "Esther", "1 Maccabees": "1 Machabees", "2 Maccabees": "2 Machabees",
  Job: "Job", Psalm: "Psalms", Psalms: "Psalms", Proverbs: "Proverbs", Ecclesiastes: "Ecclesiastes", "Song of Songs": "Canticle of Canticles", "Song of Solomon": "Canticle of Canticles",
  Wisdom: "Wisdom", Sirach: "Ecclesiasticus", Isaiah: "Isaias", Jeremiah: "Jeremias", Lamentations: "Lamentations", Baruch: "Baruch", Ezekiel: "Ezechiel", Daniel: "Daniel",
  Hosea: "Osee", Joel: "Joel", Amos: "Amos", Obadiah: "Abdias", Jonah: "Jonas", Micah: "Micheas", Nahum: "Nahum", Habakkuk: "Habacuc", Zephaniah: "Sophonias",
  Haggai: "Aggeus", Zechariah: "Zacharias", Malachi: "Malachias",
  Matthew: "Matthew", Mark: "Mark", Luke: "Luke", John: "John", Acts: "Acts", Romans: "Romans", "1 Corinthians": "1 Corinthians", "2 Corinthians": "2 Corinthians",
  Galatians: "Galatians", Ephesians: "Ephesians", Philippians: "Philippians", Colossians: "Colossians", "1 Thessalonians": "1 Thessalonians", "2 Thessalonians": "2 Thessalonians",
  "1 Timothy": "1 Timothy", "2 Timothy": "2 Timothy", Titus: "Titus", Philemon: "Philemon", Hebrews: "Hebrews", James: "James", "1 Peter": "1 Peter", "2 Peter": "2 Peter",
  "1 John": "1 John", "2 John": "2 John", "3 John": "3 John", Jude: "Jude", Revelation: "Apocalypse",
};
const DR_NAMES = new Set(Object.values(DR_BOOK));
const ALL_NAMES = [...new Set([...Object.keys(DR_BOOK), ...DR_NAMES])].sort((a, b) => b.length - a.length);

/** "Psalm 22:1–3; 23:4" → [{ book, chapter, verses }], resolving names as modern (or, with `dr`, as the Douay-Rheims names them). */
export function parseRefs(text, { dr = false } = {}) {
  const out = [];
  let book = null;
  for (const part of text.split(/;\s*/)) {
    const m = part.trim().match(new RegExp(`^(?:(${ALL_NAMES.join("|")}) )?(\\d+)(?::([\\d–,\\- ]+[a-z]?))?$`));
    if (!m) return null;
    if (m[1]) book = dr && DR_NAMES.has(m[1]) ? m[1] : DR_BOOK[m[1]] ?? (DR_NAMES.has(m[1]) ? m[1] : null);
    if (!book) return null;
    const verses = [];
    for (const r of (m[3] ?? "").split(",").map((x) => x.trim().replace(/[a-z]$/, "")).filter(Boolean)) {
      const [a, b] = r.split(/[–-]/).map(Number);
      for (let v = a; v <= (b || a); v++) verses.push(v);
    }
    out.push({ book, chapter: Number(m[2]), verses });
  }
  return out;
}
export const verseKeys = (refs) => refs.flatMap((r) => r.verses.map((v) => `${r.book} ${r.chapter}:${v}`));

/** Every Douay-Rheims label in a text, with the quotations it covers and the verses it names. */
export function douayRheimsQuotations(text) {
  const out = [];
  const label = /\(([^()]*?)(?:, Douay-Rheims|; ([^()]*?) in the Douay-Rheims)\)/g;
  let prevEnd = 0;
  for (const m of text.matchAll(label)) {
    const start = m.index;
    const segStart = Math.max(prevEnd, text.lastIndexOf(")", start - 1) + 1, text.lastIndexOf("\n", start - 1) + 1);
    const seg = text.slice(segStart, start);
    const quotes = [...seg.matchAll(/“([^”]+)”|\\"([^"\\]+)\\"/g)].map((q) => q[1] ?? q[2]);
    const where = m[2] ? parseRefs(m[2], { dr: true }) : parseRefs(m[1]);
    out.push({ label: m[0], index: start, quotes, refs: where, ref: m[2] ?? m[1] });
    prevEnd = start + m[0].length;
  }
  // A caption under a displayed verse: “…” then, a few lines on, "1 John 4:19 (Douay-Rheims)".
  for (const m of text.matchAll(/([1-3]? ?[A-Z][a-z]+(?: of [A-Z][a-z]+)? \d+:[\d–,\- ]+) \(Douay-Rheims\)/g)) {
    const before = text.slice(Math.max(0, m.index - 600), m.index);
    const q = [...before.matchAll(/“([^”]+)”/g)].pop();
    out.push({ label: m[0], index: m.index, quotes: q ? [q[1]] : [], refs: parseRefs(m[1]), ref: m[1] });
  }
  return out;
}

const words = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/(^| )'|'( |$)/g, " ").split(/\s+/).filter(Boolean).join(" ");
/** Is each part of the quotation (split at "…") found, word for word, in the verses? */
export function quotationMatches(quote, verseText) {
  const hay = ` ${words(verseText)} `;
  return quote.split(/…|\.\.\./).map((p) => words(p)).filter(Boolean).every((p) => hay.includes(` ${p} `));
}

/** Parse Project Gutenberg #1581 into { "Psalms 21:2": text }. Challoner's notes (paragraphs without a verse number) are left out. */
export function parseGutenberg(raw) {
  const body = raw.replace(/\r/g, "").split("*** START")[1].split("*** END")[0];
  const verses = {};
  let book = null, ch = null, cur = null;
  const flush = () => { if (cur) { verses[`${book} ${ch}:${cur.v}`] = cur.t.join(" ").replace(/\s+/g, " ").trim(); cur = null; } };
  for (const line of body.split("\n")) {
    const h = line.match(/^(.+?) Chapter (\d+)$/);
    if (h) { flush(); book = h[1].trim(); ch = Number(h[2]); continue; }
    if (!book) continue;
    const v = line.match(/^(\d+):(\d+)\. ?(.*)$/);
    if (v && Number(v[1]) === ch) { flush(); cur = { v: Number(v[2]), t: [v[3]] }; continue; }
    if (line.trim() === "") { flush(); continue; }
    if (cur) cur.t.push(line.trim());
  }
  flush();
  return verses;
}
