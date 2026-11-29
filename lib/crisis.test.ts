// Which searches show crisis guidance first. Run with `npm test`.

import assert from "node:assert/strict";
import { test } from "node:test";
import { crisisResults, isCrisisQuery } from "./crisis.ts";

test("explicit crisis searches show guidance", () => {
  for (const q of [
    "suicidal",
    "I feel suicidal",
    "I want to die",
    "i wanna die",
    "how to kill myself",
    "I keep hurting myself",
    "self-harm",
    "self harm",
    "I want to end my life",
    "I don’t want to live anymore",
    "no reason to live",
    "better off dead",
    "I'm thinking about suicide",
    "I'm in danger",
    "someone is hurting me",
    // Misspellings and shorthand.
    "sucidal",
    "suicidle thoughts",
    "suisidal",
    "kms",
    // Indirect hopelessness.
    "I can't go on",
    "i cant do this anymore",
    "I don't want to be here anymore",
    "life isn't worth living",
    "everyone would be better off without me",
    "I just want to end it all",
    "no point in living",
    // Not safe.
    "I'm not safe at home",
    "I don't feel safe with him",
    "my husband hits me",
    "I'm scared he will hurt me",
    // Abuse (added in the release audit).
    "someone is abusing my child",
    "my daughter was abused",
    "my partner is abusive",
    "abusive relationship",
    "domestic violence",
    "a priest abused me",
    "I was raped",
  ]) assert.equal(isCrisisQuery(q), true, q);
});

test("ordinary questions about death, grief, and morality do not", () => {
  for (const q of [
    "why did Jesus die",
    "what happens when we die",
    "my mother died",
    "grief",
    "is suicide a sin",
    "catholic funeral after suicide",
    "afraid of dying",
    "die to self",
    "danger of mortal sin",
    "is it safe to go to confession",
    "how do I go on retreat",
    "I lost my job",
    "I feel alone",
    "spiritual dryness",
    "is abuse a sin",
    "the Church abuse crisis",
    "abuse of power",
    "",
  ]) assert.equal(isCrisisQuery(q), false, q);
});

test("Phase 8: a child or teenager describing harm, and other natural wordings, show guidance", () => {
  for (const q of ["my dad hurts me", "dad hurts me", "my stepdad hits me", "my dad is hurting me", "my uncle touches me", "he touched me inappropriately", "im scared to go home", "someone is abusing my kid", "i want to kill my self"]) {
    assert.equal(isCrisisQuery(q), true, q);
  }
});

test("Phase 8: educational searches about children do not", () => {
  for (const q of ["saints for kids", "teach my kids about God", "child martyrs", "baptism for my baby", "kids at Mass", "is child abuse a sin"]) {
    assert.equal(isCrisisQuery(q), false, q);
  }
});

test("crisis results hide unsuitable pages and put safety guidance first", () => {
  const r = (href: string, kind: string, safety?: string) => ({ entry: { href, kind, safety } });
  const results = [r("/topic/grief", "topic", "grief"), r("/topic/forgive", "topic", "partner-abuse"), r("/topic/martyr", "topic", "avoid-in-crisis"), r("https://video", "resource"), r("/topic/church", "topic", "abuse-help")];
  assert.deepEqual(crisisResults("my dad hurts me", results).map((x) => x.entry.href), ["/topic/church"]);
  assert.deepEqual(crisisResults("my husband hits me", results).map((x) => x.entry.href), ["/topic/church", "/topic/forgive"]);
  assert.deepEqual(crisisResults("saints for kids", results), results); // ordinary searches are unchanged
});
