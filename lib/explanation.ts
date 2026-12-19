// NE3 Batch 0: how a topic's explanation is presented, and the anchors future pages can link to.
//
// Most explanation paragraphs open with a short label: "The Jewish roots: Brant Pitre points out…". The label gives the
// paragraph a stable, meaningful anchor (/topic/real-presence#the-jewish-roots), so later experiences (NE4) can link
// into a topic instead of copying it. The anchor comes from the label's words: it changes only if the label is edited,
// and `npm run check:depth` fails if any link in the app points at an anchor that no longer exists.

// A label is a short phrase before ": " at the start of a paragraph, without sentence punctuation or quotation marks,
// so "Why: …", "Old Testament priesthood: …" and "Ignatius of Antioch (about 110): …" are labels, while a question
// ("Can salvation be lost? …") or a quotation is not.
const LABEL = /^([A-Z][^.:?!“”"]{0,59}): /;

export function paragraphLabel(paragraph: string): string | undefined {
  return paragraph.match(LABEL)?.[1];
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Ids the topic page already uses for its own sections. A label never takes one of these: it gets "-note" added.
export const TOPIC_PAGE_IDS = ["explanation", "learn-more", "teaching", "watch", "watch-title", "deeper", "go-deeper", "objections", "related", "related-objections", "steps", "follow", "people", "lessons", "words", "from-the-fathers", "pray-about-this", "pray-about-this-title", "continue-growing", "continue-growing-title", "understanding", "at-this-moment", "at-this-moment-title", "first-mass-next", "first-mass-next-title"];

/** One anchor per paragraph (undefined for an unlabelled paragraph). A repeated label gets "-2", "-3"…; `reserved`
 *  holds ids already on the page (the page's sections, and a profile's people). */
export function explanationAnchors(paragraphs: string[], reserved: string[] = TOPIC_PAGE_IDS): (string | undefined)[] {
  const page = new Set(reserved);
  const taken = new Set(reserved);
  return paragraphs.map((p) => {
    const label = paragraphLabel(p);
    const slug = label && slugify(label);
    if (!slug) return undefined;
    const base = page.has(slug) ? `${slug}-note` : slug;
    let id = base;
    for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
    taken.add(id);
    return id;
  });
}

/** Splits the explanation into the paragraphs shown open (the first `core`, which state what the Church teaches and
 *  why) and the rest, which stay under "Learn more". Without `core`, everything stays under "Learn more" as before. */
export function splitExplanation<T>(paragraphs: T[], core?: number): { open: T[]; more: T[] } {
  const n = Math.max(0, Math.min(core ?? 0, paragraphs.length));
  return { open: paragraphs.slice(0, n), more: paragraphs.slice(n) };
}
