import { test } from "node:test";
import assert from "node:assert/strict";
import { clearHandoff, handOff, peekHandoff } from "./search-handoff.ts";

test("hands a query over in memory and clears it", () => {
  assert.equal(peekHandoff(), "");
  handOff("I want to die");
  assert.equal(peekHandoff(), "I want to die");
  assert.equal(peekHandoff(), "I want to die", "peeking twice is safe");
  clearHandoff();
  assert.equal(peekHandoff(), "");
});
