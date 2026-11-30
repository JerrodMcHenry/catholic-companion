// Focused tests for novena timing (DL7). Every year 2025–2031 is also checked by scripts/checks/devotions.mjs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { nextNovena, novenaDates, novenasOn, rangeLabel, whenLabel } from "./devotions.ts";
import type { CalendarYear } from "./liturgical-day.ts";

const year = (y: number): CalendarYear => JSON.parse(readFileSync(new URL(`../public/liturgy/${y}.json`, import.meta.url), "utf8"));

test("movable novenas take their dates from the calendar", () => {
  const d = Object.fromEntries(novenaDates(year(2026)).map((n) => [n.id, [n.start, n.end]]));
  assert.deepEqual(d["divine-mercy"], ["2026-04-03", "2026-04-11"]); // Good Friday to the eve of Divine Mercy Sunday
  assert.deepEqual(d["holy-spirit"], ["2026-05-15", "2026-05-23"]); // the Friday after the Ascension to the eve of Pentecost
  assert.deepEqual(d["sacred-heart"], ["2026-06-03", "2026-06-11"]); // as the USCCB gives it for 2026
});

test("fixed novenas use their publishers' dates", () => {
  const d = Object.fromEntries(novenaDates(year(2028)).map((n) => [n.id, [n.start, n.end]]));
  assert.deepEqual(d["st-joseph"], ["2028-03-10", "2028-03-18"]);
  assert.deepEqual(d["christmas"], ["2028-12-16", "2028-12-24"]);
});

test("the day of the nine describes the calendar, and the feast itself is not a novena day", () => {
  const y = year(2026);
  assert.deepEqual(novenasOn(y, "2026-12-16").map((n) => [n.id, n.day]), [["christmas", 1]]);
  assert.deepEqual(novenasOn(y, "2026-12-24").map((n) => [n.id, n.day]), [["christmas", 9]]);
  assert.deepEqual(novenasOn(y, "2026-12-25"), []);
  assert.equal(nextNovena(y, "2026-11-30")?.id, "christmas");
  assert.equal(nextNovena(y, "2026-12-25"), null);
});

test("traditional novena dates stay fixed when the liturgical celebration moves or is not kept", () => {
  const d = Object.fromEntries(novenaDates(year(2028)).map((n) => [n.id, n]));
  assert.deepEqual([d["st-joseph"].start, d["st-joseph"].end, d["st-joseph"].liturgy], ["2028-03-10", "2028-03-18", { kind: "moved", date: "2028-03-20" }]);
  assert.deepEqual(d["st-therese"].liturgy, { kind: "not-kept" }); // October 1, 2028 is a Sunday
  assert.equal(novenaDates(year(2026)).some((n) => n.liturgy), false);
});

test("labels", () => {
  assert.equal(rangeLabel("2026-12-16", "2026-12-24"), "December 16–24");
  assert.equal(rangeLabel("2027-05-26", "2027-06-03"), "May 26 – June 3");
  assert.match(whenLabel("st-joseph"), /^March 10–18, the nine days before/);
});
