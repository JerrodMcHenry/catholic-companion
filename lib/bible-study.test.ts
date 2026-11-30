// Focused tests for Bible Study selection (DL6C). Run with `npm test`. Every supported date is also checked by
// scripts/checks/bible-study.mjs against the real calendar and data files.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cycleOf, defaultOption, scriptureLinks, studyOptions, targetSunday, type StudyIndexEntry } from "./bible-study.ts";
import type { CalendarDay, CalendarYear } from "./liturgical-day.ts";

const index: StudyIndexEntry[] = JSON.parse(readFileSync(new URL("../public/bible-study/index.json", import.meta.url), "utf8")).studies;
const day = (iso: string): CalendarDay =>
  (JSON.parse(readFileSync(new URL(`../public/liturgy/${iso.slice(0, 4)}.json`, import.meta.url), "utf8")) as CalendarYear).days.find((d) => d.date === iso)!;
const ids = (iso: string) => studyOptions(day(iso), index).map((o) => o.studyId);

test("This Sunday is today on a Sunday and the coming Sunday otherwise, across year boundaries", () => {
  assert.equal(targetSunday("2026-11-29"), "2026-11-29");
  assert.equal(targetSunday("2026-11-30"), "2026-12-06");
  assert.equal(targetSunday("2027-12-31"), "2028-01-02");
  assert.equal(targetSunday("2028-02-29"), "2028-03-05");
});

test("the Sunday cycle changes on the First Sunday of Advent", () => {
  assert.deepEqual(["2026-11-28", "2026-11-29", "2027-11-27", "2027-11-28", "2028-12-02", "2028-12-03"].map(cycleOf), ["A", "B", "B", "C", "C", "A"]);
});

test("the three Sunday cycles each find their own study", () => {
  assert.deepEqual(ids("2025-11-30"), ["L1"]); // Year A
  assert.deepEqual(ids("2026-11-29"), ["L2"]); // Year B
  assert.deepEqual(ids("2027-11-28"), ["L3"]); // Year C
});

test("Christmas offers its four Masses, with the Mass during the Day first by default", () => {
  const o = studyOptions(day("2026-12-25"), index);
  assert.deepEqual(o.map((x) => x.studyId), ["L13", "L14", "L15", "L16"]);
  assert.equal(defaultOption(o)?.studyId, "L16");
});

test("Holy Family and the Baptism of the Lord use the study for their year", () => {
  assert.deepEqual(ids("2025-12-28"), ["L17-A"]);
  assert.deepEqual(ids("2026-12-27"), ["L17-B"]);
  assert.deepEqual(ids("2027-01-10"), ["L21-B"]);
});

test("Lent 3–5 in Years B and C offer the Year A scrutiny readings as a separate study; Year A does not", () => {
  const o = studyOptions(day("2027-02-28"), index);
  assert.deepEqual(o.map((x) => [x.studyId, x.kind]), [["L29", "readings"], ["L28", "scrutiny"]]);
  assert.deepEqual(ids("2026-03-08"), ["L28"]);
});

test("Palm Sunday, the Triduum and Easter Sunday", () => {
  assert.deepEqual(ids("2026-03-29"), ["L38-A"]);
  assert.deepEqual(ids("2026-04-02"), ["L39"]); // the Chrism Mass is not offered
  assert.deepEqual(ids("2026-04-03"), ["L40"]);
  assert.deepEqual(ids("2026-04-04"), ["L41-A"]);
  assert.deepEqual(ids("2026-04-05"), ["L42-A"]); // Easter Sunday's other Gospels are named in the study note, not offered as other studies
});

test("the Ascension offers both regional practices", () => {
  const o = studyOptions(day("2027-05-09"), index);
  assert.deepEqual(o.map((x) => [x.kind, x.studyId]), [["region", "L60"], ["region", "L58-B"]]);
});

test("Pentecost offers the Vigil (also for the Extended Vigil) and the Day, the Day first", () => {
  const o = studyOptions(day("2026-05-24"), index);
  assert.deepEqual(o.map((x) => x.studyId), ["L62", "L62", "L63-A"]);
  assert.equal(defaultOption(o)?.studyId, "L63-A");
});

test("a solemnity replacing an Ordinary Time Sunday uses its own study", () => {
  assert.deepEqual(ids("2026-11-01"), ["L667"]);
  assert.deepEqual(ids("2025-11-02"), ["L668"]);
});

test("official Scripture links: one per book and chapter, including alternatives and Philemon", () => {
  assert.deepEqual(scriptureLinks("Wis 9:13-18b/Phlm 9-10, 12-17/Lk 14:25-33").map((l) => l.label), ["Wisdom 9", "Philemon", "Luke 14"]);
  assert.deepEqual(scriptureLinks("Acts 10:34a, 37-43/Col 3:1-4 or 1 Cor 5:6b-8/Jn 20:1-9 or Mt 28:1-10").map((l) => l.href.split("/bible/")[1]), ["acts/10", "colossians/3", "1corinthians/5", "john/20", "matthew/28"]);
});
