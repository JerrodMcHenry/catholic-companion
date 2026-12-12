// Focused tests for explanation labels, anchors and the open/closed split (NE3 Batch 0). Run with `npm test`.

import assert from "node:assert/strict";
import { test } from "node:test";
import { explanationAnchors, paragraphLabel, slugify, splitExplanation } from "./explanation.ts";

test("labels are short phrases before a colon", () => {
  assert.equal(paragraphLabel("The Jewish roots: Brant Pitre points out…"), "The Jewish roots");
  assert.equal(paragraphLabel("Why: the Eucharistic Prayer is…"), "Why");
  assert.equal(paragraphLabel("Ignatius of Antioch (about 110): “…”"), "Ignatius of Antioch (about 110)");
  assert.equal(paragraphLabel("Jesus’ claim at his trial: when the high priest…"), "Jesus’ claim at his trial");
  assert.equal(paragraphLabel("Can salvation be lost? Catholics believe: …"), undefined);
  assert.equal(paragraphLabel("St. Paul writes: …"), undefined);
  assert.equal(paragraphLabel("Jesus is present to his Church in many ways: in Scripture…"), "Jesus is present to his Church in many ways");
  assert.equal(paragraphLabel("“Spirit” translates the Hebrew word ruah: …"), undefined);
});

test("anchors are readable slugs", () => {
  assert.equal(slugify("Ignatius of Antioch (about 110)"), "ignatius-of-antioch-about-110");
  assert.equal(slugify("Jesus’ claim at his trial"), "jesus-claim-at-his-trial");
  assert.equal(slugify("East and West"), "east-and-west");
  assert.equal(slugify("Théologie"), "theologie");
});

test("anchors are unique and avoid the page's own ids", () => {
  const ids = explanationAnchors(["The seal: one.", "No label here.", "The seal: two.", "Teaching: three.", "Why: four."], ["teaching"]);
  assert.deepEqual(ids, ["the-seal", undefined, "the-seal-2", "teaching-note", "why"]);
});

test("the split keeps every paragraph, in order", () => {
  const p = ["a", "b", "c"];
  assert.deepEqual(splitExplanation(p), { open: [], more: ["a", "b", "c"] });
  assert.deepEqual(splitExplanation(p, 2), { open: ["a", "b"], more: ["c"] });
  assert.deepEqual(splitExplanation(p, 9), { open: ["a", "b", "c"], more: [] });
});
