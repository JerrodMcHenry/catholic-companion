// Paragraph-level citations. Turns the references already written into answer text into links,
// using only reference data the app already holds, so nothing is guessed:
//   - "(CCC 2467, 31–36)": each number links to the vatican.va page that an existing Catechism
//     reference in the app already maps it to. Numbers no reference covers stay plain text.
//   - "(John 14:6; Romans 5:8)": a book links to its NABRE chapter only when the app already
//     has a Scripture reference for that book (which supplies its USCCB address).
//   - "[cite:resource-id]": an explicit marker for an expert source, written where an explanation
//     draws on it. It renders as a short linked citation. An unknown id is an error.
// Anything that does not match stays exactly as written. Where the app's own data disagree (two
// references putting one Catechism number on different pages, or one book name at two addresses),
// the reference is left as plain text rather than linked to a possibly wrong source.

export type Segment = { text: string; href?: string };

export type CitationData = {
  ccc: { from: number; to: number; url: string }[]; // Paragraph ranges and the page holding them.
  books: Map<string, string>; // "1 John" -> "https://bible.usccb.org/bible/1john/"
  resource: (id: string) => { label: string; url: string } | undefined;
};

// "1, 27" or "31–35" or "1730–1742, 1749" -> ranges.
export function paragraphRanges(paragraphs: string) {
  return paragraphs.split(/,\s*/).flatMap((part) => {
    const m = part.trim().match(/^(\d+)(?:\s*[–-]\s*(\d+))?$/);
    return m ? [{ from: Number(m[1]), to: Number(m[2] ?? m[1]) }] : [];
  });
}

// "John 14:1–7" -> { book: "John", chapter: 14 }. Book names: "John", "1 John", "Song of Songs".
const SCRIPTURE = /^((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?) (\d+)\b/;
const SINGLE_CHAPTER = new Set(["Obadiah", "Philemon", "2 John", "3 John", "Jude"]);
export function parsePassage(passage: string) {
  const m = passage.match(SCRIPTURE);
  return m ? { book: m[1], chapter: Number(m[2]) } : undefined;
}

// Builds the lookup tables from the app's existing references.
export function citationData(
  refs: { catechism: { paragraphs: string; url: string }[]; scripture: { passage: string; url: string }[] },
  resource: CitationData["resource"],
): CitationData {
  const ccc = refs.catechism.flatMap((r) => paragraphRanges(r.paragraphs).map((range) => ({ ...range, url: r.url })));
  const books = new Map<string, string>();
  const conflicting = new Set<string>();
  for (const r of refs.scripture) {
    const p = parsePassage(r.passage);
    const base = r.url.match(/^(https:\/\/bible\.usccb\.org\/bible\/[a-z0-9]+\/)\d+/)?.[1];
    if (!p || !base) continue;
    if (books.has(p.book) && books.get(p.book) !== base) conflicting.add(p.book);
    else books.set(p.book, base);
  }
  for (const book of conflicting) books.delete(book);
  return { ccc, books, resource };
}

function cccSegments(part: string, data: CitationData): Segment[] {
  // "CCC 2467, 31–36" -> "CCC " + linked numbers.
  const out: Segment[] = [{ text: "CCC " }];
  for (const token of part.slice(4).split(/(,\s*)/)) {
    const m = token.match(/^(\d+)(?:[–-]\d+)?$/);
    const pages = m ? new Set(data.ccc.filter((r) => Number(m[1]) >= r.from && Number(m[1]) <= r.to).map((r) => r.url)) : new Set<string>();
    // Link only when exactly one page is known for this paragraph.
    out.push(pages.size === 1 ? { text: token, href: [...pages][0] } : { text: token });
  }
  return out;
}

function referenceSegments(inner: string, data: CitationData): Segment[] {
  return inner.split(/(;\s*)/).flatMap((part): Segment[] => {
    if (/^CCC \d/.test(part)) return cccSegments(part, data);
    const p = parsePassage(part);
    const base = p && data.books.get(p.book);
    // Link only a complete reference ("John 14:6", "Romans 5:8–11", "Genesis 1"), not prose that starts like one.
    // Books of one chapter are cited by verse ("Philemon 16", "Jude 14–15"): they always open chapter 1.
    const verses = p && SINGLE_CHAPTER.has(p.book) && !part.includes(":");
    const complete = verses ? /^[^,]*? \d+(?:[–-]\d+)?$/ : /^[^,]*? \d+(?::[\d–,\s-]+[a-z]?)?$/;
    if (base && complete.test(part)) return [{ text: part, href: `${base}${verses ? 1 : p.chapter}` }];
    return [{ text: part }];
  });
}

export function citeSegments(text: string, data: CitationData): Segment[] {
  const out: Segment[] = [];
  const push = (s: Segment) => {
    const last = out[out.length - 1];
    if (!s.href && last && !last.href) last.text += s.text;
    else if (s.text) out.push({ ...s });
  };
  // Explicit expert citations first, then parenthetical references inside the remaining text.
  for (const piece of text.split(/(\[cite:[a-z0-9-]+\])/)) {
    const cite = piece.match(/^\[cite:([a-z0-9-]+)\]$/);
    if (cite) {
      const r = data.resource(cite[1]);
      if (!r) throw new Error(`Unknown cited resource: ${cite[1]}`);
      push({ text: "(" });
      push({ text: r.label, href: r.url });
      push({ text: ")" });
      continue;
    }
    let last = 0;
    for (const m of piece.matchAll(/\(([^()]+)\)/g)) {
      push({ text: piece.slice(last, m.index! + 1) });
      for (const s of referenceSegments(m[1], data)) push(s);
      push({ text: ")" });
      last = m.index! + m[0].length;
    }
    push({ text: piece.slice(last) });
  }
  return out;
}
