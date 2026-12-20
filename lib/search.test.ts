// Focused tests for search normalization and ranking. Run with `npm test`.

import assert from "node:assert/strict";
import { test } from "node:test";
import { buildIndex, normalize, search, WEIGHT, type SearchEntry } from "./search.ts";

// Each entry has its own address, as real entries do: search lists each address once (see the last test).
const entry = (title: string, fields: [string, number][]): SearchEntry => ({
  kind: "topic",
  title,
  href: `/${normalize(title).replace(/ /g, "-")}`,
  label: "",
  fields: [[title, WEIGHT.title], ...fields],
});

const index = buildIndex([
  entry("What is the Real Presence of Jesus in the Eucharist?", [["Communion, transubstantiation", WEIGHT.keyword]]),
  entry("Is the Bible the only authority?", [["Sola Scriptura", WEIGHT.alias]]),
  entry("Jehovah’s Witnesses", [["Watchtower", WEIGHT.keyword]]),
  entry("Why does God allow suffering?", [["pain, evil", WEIGHT.keyword]]),
  entry("What happens during Mass?", [["Communion is received at the end of Mass.", WEIGHT.summary]]),
]);

const top = (query: string) => search(index, query)[0]?.entry.title;

test("normalize folds case, accents, apostrophes, and punctuation", () => {
  assert.equal(normalize("Jehovah’s  WITNESSES"), "jehovahs witnesses");
  assert.equal(normalize("Jehovah's Witnesses"), "jehovahs witnesses");
  assert.equal(normalize("ʿĪsā — Qur’an 4:171"), "isa quran 4 171");
});

test("matches partial words, plurals, and single typos", () => {
  assert.equal(top("euchar"), "What is the Real Presence of Jesus in the Eucharist?");
  assert.equal(top("transubstantation"), "What is the Real Presence of Jesus in the Eucharist?");
  assert.equal(top("jehovah"), "Jehovah’s Witnesses");
  assert.equal(top("suffring"), "Why does God allow suffering?");
});

test("does not treat a real word as a typo of another", () => {
  const words = buildIndex([entry("Baptist", []), entry("Baptism", [])]);
  assert.deepEqual(search(words, "baptist").map((r) => r.entry.title), ["Baptist"]);
});

test("ranks strong fields above passing mentions", () => {
  assert.equal(top("communion"), "What is the Real Presence of Jesus in the Eucharist?");
  assert.equal(top("sola scriptura"), "Is the Bible the only authority?");
  assert.equal(top("Is the Bible the only authority?"), "Is the Bible the only authority?");
});

test("ignores common words and does not require every word", () => {
  assert.equal(top("why does God allow pain"), "Why does God allow suffering?");
  assert.ok(search(index, "what is").length > 0); // A query of only common words still searches them.
  assert.deepEqual(search(index, "   "), []);
  assert.deepEqual(search(index, "xylophone"), []);
});

test("an exact title match does not hide other relevant results", () => {
  const traditions = buildIndex([
    entry("Islam", [["Muslim", WEIGHT.alias]]),
    entry("Is Jesus truly God?", [["Islam, Jehovah’s Witnesses", WEIGHT.context]]),
  ]);
  assert.deepEqual(
    search(traditions, "islam").map((r) => r.entry.title),
    ["Islam", "Is Jesus truly God?"],
  );
});

test("keywords outrank passing mentions in summaries", () => {
  const results = search(index, "communion").map((r) => r.entry.title);
  assert.deepEqual(results, ["What is the Real Presence of Jesus in the Eucharist?", "What happens during Mass?"]);
});

test("numbers match references, not running text", () => {
  const refs = buildIndex([
    entry("Real Presence", [["John 6:22–71", WEIGHT.context]]),
    entry("Divinity", [["John 1:1–18", WEIGHT.context], ["As Philippians 2:6 says", WEIGHT.detail]]),
  ]);
  assert.equal(search(refs, "John 6")[0].entry.title, "Real Presence");
});

test("contractions do not outweigh meaningful words", () => {
  const visit = buildIndex([
    entry("I'm going to Mass for the first time. What should I know?", []),
    entry("Can non-Catholics attend Mass?", [["Can non-Catholics receive Communion?", WEIGHT.alias]]),
  ]);
  assert.equal(search(visit, "Can I receive Communion if I'm not Catholic?")[0].entry.title, "Can non-Catholics attend Mass?");
});

test("a leading article does not prevent an exact title match", () => {
  const titles = buildIndex([
    entry("Why do Catholics stand and sing Alleluia?", [["The Gospel Acclamation", WEIGHT.title]]),
    entry("Why is the Gospel treated differently from the other readings?", [["The Gospel", WEIGHT.title]]),
  ]);
  assert.equal(search(titles, "gospel")[0].entry.title, "Why is the Gospel treated differently from the other readings?");
  assert.equal(search(titles, "gospel acclamation")[0].entry.title, "Why do Catholics stand and sing Alleluia?");
});

test("an -ing form finds its base word, but short words are untouched", () => {
  const idx = buildIndex([
    entry("How to report abuse", [["child protection", WEIGHT.keyword]]),
    entry("How do I pray?", [["prayer", WEIGHT.keyword]]),
    entry("The King of kings", []),
  ]);
  assert.equal(search(idx, "abusing")[0]?.entry.title, "How to report abuse");
  assert.equal(search(idx, "praying")[0]?.entry.title, "How do I pray?");
  assert.equal(search(idx, "king")[0]?.entry.title, "The King of kings");
  assert.equal(search(idx, "sing").length, 0); // "sing" is not shortened to "s"
});

test("an exact-name preference decides only exact matches (NE2: a prayer's name opens the prayer)", () => {
  const about: SearchEntry = { kind: "topic", title: "What is the Our Father?", href: "/topic/our-father", label: "Prayer", fields: [["What is the Our Father?", WEIGHT.title], ["The Our Father", WEIGHT.title], ["meaning of the Lord's Prayer petitions", WEIGHT.summary]] };
  const prayer: SearchEntry = { kind: "category", title: "The Our Father", href: "/prayer/essential-prayers#prayer-our-father", label: "Prayer", exact: 5, fields: [["The Our Father", WEIGHT.title], ["Lord's Prayer", WEIGHT.alias]] };
  const index = buildIndex([about, prayer]);
  assert.equal(search(index, "Our Father")[0].entry.href, prayer.href);
  assert.equal(search(index, "Lord's Prayer")[0].entry.href, prayer.href);
  // Not an exact name: the teaching page, which matches more of the question, stays first.
  assert.equal(search(index, "meaning of the Our Father")[0].entry.href, about.href);
});

test("a page reached by several entries is listed once, at its best rank; deep links stay distinct", () => {
  const section: SearchEntry = { kind: "category", title: "Spiritual Warfare", href: "/category/spiritual-warfare", label: "Section", fields: [["Spiritual Warfare", WEIGHT.title]] };
  const category: SearchEntry = { kind: "category", title: "Spiritual Warfare", href: "/category/spiritual-warfare", label: "Category", fields: [["Spiritual Warfare", WEIGHT.title], ["temptation", WEIGHT.keyword]] };
  const anchor: SearchEntry = { kind: "category", title: "Spiritual warfare in OCIA", href: "/start#growth", label: "Section", fields: [["Spiritual warfare", WEIGHT.alias]] };
  const hrefs = search(buildIndex([section, category, anchor]), "spiritual warfare").map((r) => r.entry.href);
  assert.deepEqual(hrefs, ["/category/spiritual-warfare", "/start#growth"]);
});
