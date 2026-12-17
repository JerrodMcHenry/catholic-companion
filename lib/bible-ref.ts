// Bible references (2026-12-16): the 73 books of the Catholic Bible with the names and abbreviations people type,
// a parser for a reference typed as a query ("John 6", "Jn 6:53", "1 Cor 11:23-29", "James 2"), a parser for the
// passages written in the content ("John 3:3–5, 16", "Job 1–2; 4:7", "Psalm 110:4"), and how closely a passage
// matches a reference. Pure functions with no dependencies (lib/search.ts and Defend's verse lookup use them).

/** The books in canonical order, with their usual names first. The first name is the one used in the content. */
export const BIBLE_BOOKS: { name: string; testament: "old" | "new"; aliases: string[] }[] = [
  ["Genesis", "gen|gn|ge"],
  ["Exodus", "exod|ex|exo"],
  ["Leviticus", "lev|lv"],
  ["Numbers", "num|nm|nb"],
  ["Deuteronomy", "deut|dt|deu"],
  ["Joshua", "josh|jos"],
  ["Judges", "judg|jgs|jdg"],
  ["Ruth", "ru|rt"],
  ["1 Samuel", "1 sam|1 sm|1 sa"],
  ["2 Samuel", "2 sam|2 sm|2 sa"],
  ["1 Kings", "1 kgs|1 ki|1 kin"],
  ["2 Kings", "2 kgs|2 ki|2 kin"],
  ["1 Chronicles", "1 chr|1 chron|1 ch"],
  ["2 Chronicles", "2 chr|2 chron|2 ch"],
  ["Ezra", "ezr"],
  ["Nehemiah", "neh|ne"],
  ["Tobit", "tob|tb"],
  ["Judith", "jdt|jth"],
  ["Esther", "est|esth"],
  ["1 Maccabees", "1 macc|1 mac|1 mc"],
  ["2 Maccabees", "2 macc|2 mac|2 mc"],
  ["Job", "jb"],
  ["Psalms", "psalm|ps|pss|psa"],
  ["Proverbs", "prov|prv|pr"],
  ["Ecclesiastes", "eccl|eccles|qoheleth|qoh|ec"],
  ["Song of Songs", "canticle of canticles|song of solomon|song|canticles|sg"],
  ["Wisdom", "wisdom of solomon|wis"],
  ["Sirach", "sir|ecclesiasticus"],
  ["Isaiah", "isa|is"],
  ["Jeremiah", "jer"],
  ["Lamentations", "lam"],
  ["Baruch", "bar"],
  ["Ezekiel", "ezek|ez"],
  ["Daniel", "dan|dn"],
  ["Hosea", "hos"],
  ["Joel", "jl"],
  ["Amos", "am"],
  ["Obadiah", "obad|ob"],
  ["Jonah", "jon"],
  ["Micah", "mic|mi"],
  ["Nahum", "nah|na"],
  ["Habakkuk", "hab|hb"],
  ["Zephaniah", "zeph|zep"],
  ["Haggai", "hag|hg"],
  ["Zechariah", "zech|zec"],
  ["Malachi", "mal"],
  ["Matthew", "matt|mt"],
  ["Mark", "mk|mrk"],
  ["Luke", "lk|luk"],
  ["John", "jn|jhn"],
  ["Acts", "acts of the apostles|ac"],
  ["Romans", "rom|rm"],
  ["1 Corinthians", "1 cor"],
  ["2 Corinthians", "2 cor"],
  ["Galatians", "gal"],
  ["Ephesians", "eph"],
  ["Philippians", "phil|php"],
  ["Colossians", "col"],
  ["1 Thessalonians", "1 thess|1 thes|1 th"],
  ["2 Thessalonians", "2 thess|2 thes|2 th"],
  ["1 Timothy", "1 tim|1 tm"],
  ["2 Timothy", "2 tim|2 tm"],
  ["Titus", "ti|tit"],
  ["Philemon", "phlm|philem"],
  ["Hebrews", "heb"],
  ["James", "jas|jm"],
  ["1 Peter", "1 pet|1 pt"],
  ["2 Peter", "2 pet|2 pt"],
  ["1 John", "1 jn|1 jhn"],
  ["2 John", "2 jn|2 jhn"],
  ["3 John", "3 jn|3 jhn"],
  ["Jude", "jud"],
  ["Revelation", "rev|rv|apocalypse|revelations"],
].map(([name, aliases], i) => ({
  name,
  testament: i < 46 ? "old" : "new",
  aliases: [name.toLowerCase(), ...aliases.split("|")],
}));

/** "First Corinthians", "I Cor.", "1st Cor", "1Cor" → "1 cor". Lowercase, no full stops, single spaces. */
function clean(text: string) {
  return text
    .toLowerCase()
    .replace(/(?<!\d)\.|\.(?!\d)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(first|1st|i)\s+/, "1 ")
    .replace(/^(second|2nd|ii)\s+/, "2 ")
    .replace(/^(third|3rd|iii)\s+/, "3 ")
    .replace(/^([123])(?=[a-z])/, "$1 ");
}

const ALIASES: [string, number][] = BIBLE_BOOKS.flatMap((b, i) => b.aliases.map((a): [string, number] => [a, i])).sort((x, y) => y[0].length - x[0].length);

/** The book a name or abbreviation stands for (its index in BIBLE_BOOKS), or -1. */
export function bookIndex(name: string) {
  const n = clean(name);
  return ALIASES.find(([a]) => a === n)?.[1] ?? -1;
}

/** The book at the start of a text, and the rest of the text. */
function splitBook(text: string): { book: number; rest: string } | null {
  const t = clean(text);
  for (const [alias, book] of ALIASES) {
    if (t === alias) return { book, rest: "" };
    if (t.startsWith(`${alias} `) || (t.startsWith(alias) && /^\d/.test(t.slice(alias.length)))) return { book, rest: t.slice(alias.length).trim() };
  }
  return null;
}

/** A reference typed as a query. Verses run from `from` to `to`; a chapter alone has neither. */
export type Reference = { book: number; chapter?: number; from?: number; to?: number };

/** "John 6", "Jn 6:53", "1 Cor 11:23-29", "James 2", "Psalm 23", "Matthew 16.18". Null if the whole query is not a reference. */
export function parseReference(query: string): Reference | null {
  const split = splitBook(query.replace(/[–—]/g, "-"));
  if (!split) return null;
  const { book, rest } = split;
  if (!rest) return { book };
  const m = rest.match(/^(\d{1,3})(?:\s*[:.]\s*(\d{1,3})(?:\s*-\s*(\d{1,3}))?)?$/);
  if (!m) return null;
  const chapter = Number(m[1]);
  if (!m[2]) return { book, chapter };
  const from = Number(m[2]);
  const to = m[3] ? Math.max(from, Number(m[3])) : from;
  return { book, chapter, from, to };
}

/** A stretch of a book, from chapter:verse to chapter:verse (verse 0 is the start of a chapter, 999 its end). */
export type Span = { book: number; start: number; end: number };
const at = (chapter: number, verse: number) => chapter * 1000 + verse;

/** The spans a written passage covers: "John 6:22–71", "John 3:3–5, 16", "Matthew 5–7", "Job 1–2; 4:7; 42:7",
 *  "Genesis 1:1–2:3", "Psalm 110". A passage that cannot be read gives no spans (and so never matches). */
export function parsePassage(passage: string): Span[] {
  const split = splitBook(passage.replace(/[–—]/g, "-"));
  if (!split) return [];
  const { book, rest } = split;
  if (!rest) return [{ book, start: at(1, 0), end: at(999, 999) }];
  const spans: Span[] = [];
  let chapter = 0;
  let verses = false; // Whether the last part named verses, so that a bare number after a comma is a verse.
  for (const raw of rest.split(/\s*[;,]\s*/)) {
    const part = raw.trim();
    let m: RegExpMatchArray | null;
    if ((m = part.match(/^(\d+)[:.](\d+)(?:-(\d+)(?:[:.](\d+))?)?[a-z]?$/))) {
      chapter = Number(m[1]);
      const from = Number(m[2]);
      if (m[4]) {
        spans.push({ book, start: at(chapter, from), end: at(Number(m[3]), Number(m[4])) });
        chapter = Number(m[3]);
      } else spans.push({ book, start: at(chapter, from), end: at(chapter, m[3] ? Number(m[3]) : from) });
      verses = true;
    } else if ((m = part.match(/^(\d+)(?:-(\d+))?[a-z]?$/))) {
      const [a, b] = [Number(m[1]), m[2] ? Number(m[2]) : Number(m[1])];
      if (verses && chapter) spans.push({ book, start: at(chapter, a), end: at(chapter, b) });
      else {
        spans.push({ book, start: at(a, 0), end: at(b, 999) });
        chapter = b;
      }
    } else return spans; // Anything else ends the reading; what was read so far stands.
  }
  return spans;
}

/** How closely a written passage matches a reference: 0 for not at all, then, from weakest to strongest,
 *  1 the same book only, 2 the same chapter but other verses, 3 the chapter (for a chapter query) or a passage around
 *  the verses, 4 a passage the verses fall within or that falls within them, 5 exactly these verses. */
export function matchLevel(ref: Reference, passage: string | Span[]): number {
  const spans = typeof passage === "string" ? parsePassage(passage) : passage;
  let best = 0;
  for (const s of spans) {
    if (s.book !== ref.book) continue;
    const wholeBook = s.start === at(1, 0) && s.end === at(999, 999);
    if (ref.chapter === undefined || wholeBook) {
      best = Math.max(best, 1);
      continue;
    }
    const [qs, qe] = ref.from === undefined ? [at(ref.chapter, 0), at(ref.chapter, 999)] : [at(ref.chapter, ref.from), at(ref.chapter, ref.to!)];
    const overlaps = s.start <= qe && s.end >= qs;
    const sameChapter = Math.floor(s.start / 1000) <= ref.chapter && Math.floor(s.end / 1000) >= ref.chapter;
    if (!overlaps) {
      if (sameChapter) best = Math.max(best, 2);
      continue;
    }
    if (ref.from === undefined) {
      best = Math.max(best, 3);
      continue;
    }
    if (s.start === qs && s.end === qe) best = Math.max(best, 5);
    else if ((s.start >= qs && s.end <= qe) || (s.start <= qs && s.end >= qe && s.end - s.start <= 60)) best = Math.max(best, 4);
    else best = Math.max(best, 3);
  }
  return best;
}

/** The reference written out in full: "John 6:53–56". */
export function formatReference(ref: Reference) {
  const name = BIBLE_BOOKS[ref.book].name;
  if (ref.chapter === undefined) return name;
  if (ref.from === undefined) return `${name} ${ref.chapter}`;
  return `${name} ${ref.chapter}:${ref.from}${ref.to !== undefined && ref.to !== ref.from ? `–${ref.to}` : ""}`;
}
