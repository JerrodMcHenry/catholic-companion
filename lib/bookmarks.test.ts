// Focused tests for saved-item parsing and toggling. Run with `npm test`.

import assert from "node:assert/strict";
import { test } from "node:test";
import { parseBookmarks, toggleBookmark, type Bookmark } from "./bookmarks.ts";

const mass: Bookmark = { kind: "topic", id: "what-happens-at-mass" };
const islam: Bookmark = { kind: "tradition", id: "islam" };

test("toggling saves an item, and toggling again removes it", () => {
  const saved = toggleBookmark([], mass);
  assert.deepEqual(saved, [mass]);
  assert.deepEqual(toggleBookmark(saved, mass), []);
});

test("newest items come first and nothing is duplicated", () => {
  const list = toggleBookmark(toggleBookmark([], mass), islam);
  assert.deepEqual(list, [islam, mass]);
  assert.deepEqual(parseBookmarks(JSON.stringify([mass, mass, islam])), [mass, islam]);
});

test("missing or corrupted storage yields an empty list", () => {
  assert.deepEqual(parseBookmarks(null), []);
  assert.deepEqual(parseBookmarks("not json"), []);
  assert.deepEqual(parseBookmarks('{"kind":"topic"}'), []);
});

test("malformed entries are skipped, valid ones kept", () => {
  const raw = JSON.stringify([null, 42, { kind: "folder", id: "x" }, { kind: "topic", id: "" }, { kind: "topic" }, mass]);
  assert.deepEqual(parseBookmarks(raw), [mass]);
});

test("Advanced Catholic Studies lessons can be saved and are read back", () => {
  const lesson: Bookmark = { kind: "lesson", id: "act-and-potency" };
  assert.deepEqual(parseBookmarks(JSON.stringify(toggleBookmark([], lesson))), [lesson]);
  assert.deepEqual(parseBookmarks('[{"kind":"course","id":"x"}]'), []); // Unknown kinds are still ignored.
});

test("prayer collections can be saved; unknown kinds are still ignored", () => {
  const list = parseBookmarks(JSON.stringify([{ kind: "prayer", id: "rosary" }, { kind: "journal", id: "x" }]));
  assert.deepEqual(list, [{ kind: "prayer", id: "rosary" }]);
});

test("a guide page can be saved as a page, and nothing else about it is stored", () => {
  const list = parseBookmarks(JSON.stringify([{ kind: "page", id: "examination-of-conscience", note: "my sins" }, { kind: "examination", id: "answers" }]));
  assert.deepEqual(list, [{ kind: "page", id: "examination-of-conscience" }]);
});
