// Tests for the two-part search index delivery (F2). Run with `npm test`. The real index is also checked in
// scripts/checks/search-safety.mjs (every safety case on the merged index, and the danger rules on the first part).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { searchEntries } from "../content/search-entries.ts";
import { buildIndex, search, type SearchEntry } from "./search.ts";
import { firstEntries, mergeEntries, splitEntries } from "./search-data.ts";

const all = searchEntries();
// What the browser receives: JSON, as the two static routes serve it.
const { first, rest } = JSON.parse(JSON.stringify(splitEntries(all))) as ReturnType<typeof splitEntries>;
const merged = mergeEntries(first, rest);
const sortFields = (e: SearchEntry) => ({ ...e, fields: [...e.fields].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) });

test("the two parts merge back into every entry, in order, with every field (nothing searchable is lost)", () => {
  assert.equal(merged.length, all.length);
  assert.deepEqual(merged.map(sortFields), (JSON.parse(JSON.stringify(all)) as SearchEntry[]).map(sortFields)); // as served (JSON omits undefined keys)
});

test("the first part holds the app's own pages with their strongest fields; the rest holds every outside resource", () => {
  const f = firstEntries(first);
  assert.ok(f.every((e) => e.kind !== "resource" && e.fields.every(([, w]) => w >= 3)));
  assert.equal(f.length, all.filter((e) => e.kind !== "resource").length);
  assert.equal(rest.filter((r) => !Array.isArray(r)).length, all.filter((e) => e.kind === "resource").length);
});

test("search on the merged index gives exactly the same results and scores as before", () => {
  const before = buildIndex(all), after = buildIndex(merged);
  const queries = [...all.filter((_, i) => i % 9 === 0).map((e) => e.title), "grace", "athiest", "why does God allow suffering", "Communion", "Jehovah’s Witnesses", "euchar", "praying for the dead", "1374", "I want to kill myself", "lost my job"];
  for (const q of queries) {
    const a = search(before, q).map((r) => `${r.entry.href} ${r.score.toFixed(9)}`);
    const b = search(after, q).map((r) => `${r.entry.href} ${r.score.toFixed(9)}`);
    assert.deepEqual(b, a, q);
  }
});

test("the search page no longer embeds the index; it loads the two static files", () => {
  const page = readFileSync(new URL("../app/search/page.tsx", import.meta.url), "utf8");
  const component = readFileSync(new URL("../components/search.tsx", import.meta.url), "utf8");
  assert.ok(!page.includes("searchEntries"));
  assert.ok(component.includes('"/search-index.json"') && component.includes('"/search-rest.json"'));
});
