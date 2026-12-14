// NE4B: the text of one book's introduction in "The Books of the Bible". One object per book (books-*.ts).
// Paragraph strings may contain inline links in the form [visible text](/path) — only to paths listed in
// eras.txt (/learn/salvation-history/<era-slug>#<section-id>) or topics.txt (/topic/<slug>). No other markup.
export type BookText = {
  slug: string; // e.g. "genesis", "1-samuel", "song-of-songs" (lowercase, hyphenated; see the list in the brief)
  glance: {
    author: string; // ≤ 14 words, e.g. "Traditionally Moses; most scholars see several sources, edited after the exile"
    date: string; // ≤ 14 words, e.g. "Final form about the 6th–5th century BC (debated)"
    genre: string; // ≤ 10 words, e.g. "Narrative history with law and genealogy"
  };
  short: string; // one sentence, ≤ 30 words, for the list of books
  authorship: string[]; // "Who wrote it": tradition, what the book itself says, scholarly views, what is uncertain
  setting: string[]; // "When and where": approximate date(s) of composition and the historical setting
  purpose: string[]; // "For whom and why": intended audience and purpose
  genre: string[]; // "What kind of book it is": literary genre, structure, central themes
  story: string[]; // "In the story of salvation": its place and significance in salvation history
  catholic: string[]; // "In Catholic faith and life": Catholic understanding, theological connections, liturgy
  keyPassages: { ref: string; chapter: number; why: string }[]; // 2–4; ref like "Genesis 12:1–3"; chapter = the chapter to link; why = one sentence, your own words
  eras: { era: number; section?: string }[]; // Salvation History eras (and optionally a section id) where this book's story is told
  topics: string[]; // 1–5 existing topic slugs from topics.txt
  resources: string[]; // 1–6 existing resource ids from resources-existing.txt, specifically relevant to this book
};
