// Tests for Bible references and Scripture search (2026-12-16). Run with `npm test`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { searchEntries } from "../content/search-entries.ts";
import { books } from "../content/scripture/index.ts";
import { BIBLE_BOOKS, bookIndex, formatReference, matchLevel, parsePassage, parseReference } from "./bible-ref.ts";
import { quoted } from "./quote.ts";
import { buildIndex, search } from "./search.ts";

test("all 73 books of the Catholic Bible, in the content's order and names", () => {
  assert.equal(BIBLE_BOOKS.length, 73);
  assert.deepEqual(
    BIBLE_BOOKS.map((b) => b.name),
    books.map((b) => b.name),
  );
  assert.equal(BIBLE_BOOKS.filter((b) => b.testament === "old").length, 46);
});

test("references as people type them: names, abbreviations, chapters, verses and ranges", () => {
  const cases: [string, string][] = [
    ["John 6", "John 6"],
    ["jn 6:53", "John 6:53"],
    ["John 6:53-56", "John 6:53–56"],
    ["1 Cor 11", "1 Corinthians 11"],
    ["I Cor. 11:24", "1 Corinthians 11:24"],
    ["First Corinthians 11", "1 Corinthians 11"],
    ["1cor 11:23–29", "1 Corinthians 11:23–29"],
    ["James 2", "James 2"],
    ["Mt 16.18", "Matthew 16:18"],
    ["Psalm 23", "Psalms 23"],
    ["2 Macc 12:42-46", "2 Maccabees 12:42–46"],
    ["Apocalypse 12:1", "Revelation 12:1"],
    ["Sirach 3", "Sirach 3"],
  ];
  for (const [q, want] of cases) assert.equal(formatReference(parseReference(q)!), want, q);
  for (const q of ["is purgatory biblical", "catholics worship Mary", "faith alone", "John Henry Newman"]) assert.equal(parseReference(q)?.chapter, undefined, q);
  assert.equal(bookIndex("Qoheleth"), bookIndex("Ecclesiastes"));
});

test("passages as the content writes them", () => {
  assert.deepEqual(parsePassage("John 3:3–5, 16").map((s) => [s.start, s.end]), [[3003, 3005], [3016, 3016]]);
  assert.deepEqual(parsePassage("Job 1–2; 4:7").map((s) => [s.start, s.end]), [[1000, 2999], [4007, 4007]]);
  assert.deepEqual(parsePassage("Genesis 1:1–2:3").map((s) => [s.start, s.end]), [[1001, 2003]]);
  const v = parseReference("John 6:53")!;
  assert.equal(matchLevel(v, "John 6:53"), 5);
  assert.equal(matchLevel(v, "John 6:51–58"), 4);
  assert.equal(matchLevel(v, "John 6:63"), 2);
  assert.equal(matchLevel(v, "John 3:5"), 0);
  assert.equal(matchLevel(v, "Matthew 6:53"), 0);
  assert.equal(matchLevel(parseReference("John 6")!, "John 6:63"), 3);
});

const index = buildIndex(searchEntries());
const hrefs = (q: string, n = 5) => search(index, q).slice(0, n).map((r) => r.entry.href);

test("a Scripture reference finds the passage's answers before anything that only shares a word", () => {
  assert.equal(hrefs("John 6")[0], "/topic/real-presence");
  assert.equal(hrefs("John 6:53")[0], "/topic/real-presence#objection-figurative-speech");
  assert.equal(hrefs("John 6:63")[0], "/topic/real-presence#objection-flesh-profits-nothing");
  assert.equal(hrefs("Matthew 16:18")[0], "/topic/peter-the-rock#objection-petros-and-petra");
  assert.ok(hrefs("Matthew 16:18", 2).includes("/topic/peter-the-rock"));
  assert.equal(hrefs("James 2")[0], "/topic/faith-and-works");
  assert.ok(hrefs("1 Corinthians 11", 3).includes("/topic/real-presence"));
  // Pages that share only the book's name are not listed for a reference.
  for (const q of ["John 6", "John 6:53", "1 John 4"]) assert.ok(!search(index, q).some((r) => /john-henry-newman|thomas-more-and-john-fisher/.test(r.entry.href)), q);
  // Every result listed first for a reference is about that passage.
  const ref = parseReference("1 Corinthians 11")!;
  for (const r of search(index, "1 Corinthians 11").filter((r) => r.score >= 1000)) assert.ok((r.entry.refs ?? []).some((p) => matchLevel(ref, p) > 0), r.entry.href);
});

test("an objection about a verse alone leads; objections citing it among other passages rank with the pages", () => {
  const top = hrefs("Matthew 16:18", 3);
  assert.equal(top[0], "/topic/peter-the-rock#objection-petros-and-petra");
  assert.ok(top.includes("/topic/did-jesus-found-a-church"));
  // The objection cites Matthew 16:18 with John 16:13 and 1 Timothy 3:15: still found for the verse, after the pages.
  assert.ok(hrefs("Matthew 16:18", 10).includes("/topic/did-jesus-found-a-church#objection-authority-not-infallibility"));
  // With no objection about the verse alone, an objection naming it exactly still leads.
  assert.equal(hrefs("James 2:24")[0], "/topic/faith-and-works#objection-faith-alone");
});

test("ordinary searches are unchanged by reference handling", () => {
  assert.equal(hrefs("Catholics worship Mary")[0], "/topic/why-honor-mary#objection-worship-mary");
  assert.ok(hrefs("faith alone", 3).includes("/topic/faith-and-works"));
});

test("search descriptions do not stop at an abbreviation such as St.", () => {
  for (const e of searchEntries()) if (e.description) assert.ok(!/\b(St|Sts|Fr)\.$/.test(e.description), `${e.href}: “${e.description}”`);
});

test("a quotation inside a quoted objection uses single marks (no doubled marks)", () => {
  assert.equal(quoted("He said “I am the vine.” “This is my body” means “This represents my body.”"), "“He said ‘I am the vine.’ ‘This is my body’ means ‘This represents my body.’”");
  assert.equal(quoted("Catholics worship Mary"), "“Catholics worship Mary”");
  assert.ok(!/[”"]{2}/.test(quoted('A "quoted" word at the end "here"')));
});
