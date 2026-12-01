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

// F3B: two levels of support (provisional until clinical review; P0-1 stays open).
import { supportLevel } from "./crisis.ts";

test("Level 1: any mention of suicide or self-harm, including educational and theological questions, shows the short support line", () => {
  for (const q of [
    "suicide", "Suicide", "SUICIDE", "suicide prevention", "is suicide a sin", "catholic funeral after suicide",
    "what does the church teach about suicide", "suicide in the bible", "self-injury", "self injury",
    "suïcide", "suicide?", "sucide", "suicde", "suiside"
  ]) assert.equal(supportLevel(q), "subject", q);
});

test("Level 2: personal disclosures and danger keep the full crisis notice (never both)", () => {
  // "self-harm" and "suicidal" in any form were already Level 2 searches before F3B, and stay so.
  for (const q of ["suicidal thoughts in teenagers", "self-harm", "self harm", "selfharm", "my friend is self-harming", "I want to kill myself", "I'm thinking about suicide", "I've been cutting myself", "i am suicidal", "I want to die", "my husband hits me", "someone is abusing my child", "I'm in danger", "I wish I was dead"])
    assert.equal(supportLevel(q), "crisis", q);
});

test("ordinary searches show neither", () => {
  for (const q of ["grace", "pray", "is god real", "depressed", "my mom just died", "purgatory", "self-control", "selfie", "suite", "the martyrdom of St. Lawrence", "death penalty", "euthanasia", ""])
    assert.equal(supportLevel(q), null, q);
});

// F3D closeout: first-person wishes not to be alive show the full notice; other people's deaths and general
// questions about death do not. Keyword detection is limited: it can miss other wordings and occasionally match
// an unintended sentence; the clinical reviewer decides the final list (docs/review-packages.md, 7.12–7.13).
test("F3D: a personal wish to die or not to wake up shows the full notice", () => {
  for (const q of ["I wish I had died", "I wish I'd died", "i wish i had died instead of him", "I wish I were dead", "I wish I was dead", "I don't want to be alive", "I do not want to be alive anymore", "I wish I wouldn't wake up", "I wish I would not wake up", "I wish I would never wake up", "I wish I could die", "I wish I could just die", "I wish I was never born", "I wish I had never been born", "I wish I were not alive", "I wish I didn't wake up", "I wish I won’t wake up tomorrow"])
    assert.equal(supportLevel(q), "crisis", q);
});
test("F3D: other people's deaths and questions about death do not", () => {
  for (const q of ["I wish my dad hadn't died", "I wish my mom had not died", "did Jesus wish to die", "why did Jesus have to die", "what happens when I die", "I wish I could see my mother again", "I wish I had more faith", "I wish I had been there when he died", "St. Paul wished to depart and be with Christ", "the saints who wished to die for Christ", "is it wrong to wish for death", "I wish I knew what happens after death", "I wish I'd prayed for him before he died"])
    assert.notEqual(supportLevel(q), "crisis", q);
});
