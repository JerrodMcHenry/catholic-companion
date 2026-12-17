// Focused tests for paragraph-level citation links. Run with `npm test`.

import assert from "node:assert/strict";
import { test } from "node:test";
import { citationData, citeSegments, paragraphRanges, parsePassage } from "./citations.ts";

const data = citationData(
  {
    catechism: [
      { paragraphs: "31–35", url: "https://www.vatican.va/archive/ENG0015/__PA.HTM" },
      { paragraphs: "1, 27", url: "https://www.vatican.va/archive/ENG0015/__P2.HTM" },
    ],
    scripture: [
      { passage: "John 14:1–7", url: "https://bible.usccb.org/bible/john/14" },
      { passage: "1 John 4:8–19", url: "https://bible.usccb.org/bible/1john/4" },
    ],
  },
  (id) => (id === "barron-article" ? { label: "Robert Barron, “Title”", url: "https://example.org/a" } : undefined),
);

const links = (text: string) => citeSegments(text, data).filter((s) => s.href).map((s) => `${s.text}→${s.href}`);
const plain = (text: string) => citeSegments(text, data).map((s) => s.text).join("");

test("paragraph ranges and passages parse", () => {
  assert.deepEqual(paragraphRanges("1730–1742, 1749"), [{ from: 1730, to: 1742 }, { from: 1749, to: 1749 }]);
  assert.deepEqual(parsePassage("1 John 4:19"), { book: "1 John", chapter: 4 });
  assert.deepEqual(parsePassage("Song of Songs 2:1"), { book: "Song of Songs", chapter: 2 });
});

test("Catechism numbers link only when an existing reference covers them", () => {
  assert.deepEqual(links("Reason can know God (CCC 32, 2467)."), ["32→https://www.vatican.va/archive/ENG0015/__PA.HTM"]);
});

test("Scripture links any chapter of a book the app already references", () => {
  assert.deepEqual(links("God is love (1 John 4:8; John 3:16)."), [
    "1 John 4:8→https://bible.usccb.org/bible/1john/4",
    "John 3:16→https://bible.usccb.org/bible/john/3",
  ]);
  // Unknown books, and prose that merely starts like a reference, stay plain.
  assert.deepEqual(links("(Romans 5:8; Confessions 10; John 3 is often quoted)"), []);
});

test("books of one chapter are cited by verse and link to chapter 1", () => {
  const one = citationData(
    { catechism: [], scripture: [{ passage: "Philemon 8–21", url: "https://bible.usccb.org/bible/philemon/1" }, { passage: "Jude 14–15", url: "https://bible.usccb.org/bible/jude/1" }] },
    () => undefined,
  );
  const l = (t: string) => citeSegments(t, one).filter((s) => s.href).map((s) => `${s.text}→${s.href}`);
  assert.deepEqual(l("(Philemon 16; Jude 14–15; Philemon 1:24)"), [
    "Philemon 16→https://bible.usccb.org/bible/philemon/1",
    "Jude 14–15→https://bible.usccb.org/bible/jude/1",
    "Philemon 1:24→https://bible.usccb.org/bible/philemon/1",
  ]);
});

test("text is never changed, only linked", () => {
  const text = "He said so (John 14:6; CCC 1, 27), and more (Augustine, Confessions X.23).";
  assert.equal(plain(text), text);
});

test("expert citation markers render as linked citations; unknown ids fail", () => {
  assert.deepEqual(links("Barron argues this [cite:barron-article]."), ["Robert Barron, “Title”→https://example.org/a"]);
  assert.equal(plain("x [cite:barron-article]"), "x (Robert Barron, “Title”)");
  assert.throws(() => citeSegments("[cite:missing]", data), /Unknown cited resource/);
});

test("disagreeing reference data is never linked", () => {
  const conflicted = citationData(
    {
      catechism: [
        { paragraphs: "10–12", url: "https://www.vatican.va/archive/ENG0015/__P1.HTM" },
        { paragraphs: "12", url: "https://www.vatican.va/archive/ENG0015/__P2.HTM" },
      ],
      scripture: [
        { passage: "Psalm 8", url: "https://bible.usccb.org/bible/psalms/8" },
        { passage: "Psalm 23", url: "https://bible.usccb.org/bible/psalm/23" },
      ],
    },
    () => undefined,
  );
  const hrefs = citeSegments("(CCC 11, 12; Psalm 22:2)", conflicted).filter((s) => s.href).map((s) => s.text);
  assert.deepEqual(hrefs, ["11"]);
});

test("names that only resemble books, and cross-chapter ranges, stay plain", () => {
  assert.deepEqual(links("(John Paul II, Salvifici Doloris 11; 1 Clement 42; John 1:1–2:11)"), []);
  assert.deepEqual(links("(John 1:1, 14)"), ["John 1:1, 14→https://bible.usccb.org/bible/john/1"]);
});
