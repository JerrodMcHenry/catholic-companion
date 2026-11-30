// Focused tests for Saint of the Day selection (DL4). Run with `npm test`. Every supported date is also checked
// against the real calendar files by scripts/checks/today.mjs.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dayNumber, reflectionFor, saintOfTheDay } from "./saint-of-the-day.ts";
import type { CalendarDay, CalendarYear } from "./liturgical-day.ts";
import { celebrationTopics, notSaints, reflectionOrder, saintLinks, saintProfiles, vaticanNewsLink } from "../content/today.ts";

const cfg = { profiles: saintProfiles, topics: celebrationTopics, notSaints, links: saintLinks, vaticanNews: vaticanNewsLink, reflection: reflectionOrder };
const year = (y: number) => (JSON.parse(readFileSync(new URL(`../public/liturgy/${y}.json`, import.meta.url), "utf8")) as CalendarYear).days;
const day = (iso: string): CalendarDay => year(+iso.slice(0, 4)).find((d) => d.date === iso)!;

test("a saint's memorial with a profile links the profile; Sundays and the Triduum feature no saint", () => {
  const r = saintOfTheDay(day("2026-01-28"), "2026-01-28", cfg);
  assert.equal(r.kind, "saints");
  if (r.kind === "saints") assert.deepEqual([r.saints[0].profile, r.saints[0].role, r.saints[0].link], ["thomas-aquinas", "celebration", null]);
  for (const iso of ["2026-11-29", "2026-04-02", "2026-04-03", "2026-04-04", "2026-04-05", "2026-02-18"]) assert.equal(saintOfTheDay(day(iso), iso, cfg).kind, "lord", iso);
});

test("optional memorials are labelled optional, and a saint without a profile gets a verified external link", () => {
  const r = saintOfTheDay(day("2026-07-18"), "2026-07-18", cfg); // Camillus de Lellis (U.S. date) → Vatican News 14 July
  assert.equal(r.kind, "saints");
  if (r.kind === "saints") {
    const s = r.saints.find((x) => x.id === "camillus-de-lellis")!;
    assert.equal(s.role, "optional");
    assert.match(s.link!.href, /saints\/07\/14\.html$/);
  }
});

test("saints celebrated within the Octave of Christmas are shown; optional memorials there follow the octave day", () => {
  const stephen = saintOfTheDay(day("2026-12-26"), "2026-12-26", cfg);
  assert.ok(stephen.kind === "saints" && stephen.saints[0].profile === "stephen-first-martyr" && stephen.before === null);
  const becket = saintOfTheDay(day("2026-12-29"), "2026-12-29", cfg);
  assert.ok(becket.kind === "saints" && becket.before !== null && becket.saints[0].role === "optional");
});

test("Marian and angels days point to their topic, with no saint for reflection", () => {
  const r = saintOfTheDay(day("2026-10-02"), "2026-10-02", cfg); // The Guardian Angels
  assert.ok(r.kind === "topic" && r.items[0].slug === "angels");
});

test("a free weekday offers a saint for reflection, the same one for the same date, and never a held profile", () => {
  const free = year(2026).find((d) => saintOfTheDay(d, d.date, cfg).kind === "reflection")!;
  const a = saintOfTheDay(free, free.date, cfg), b = saintOfTheDay(free, free.date, cfg);
  assert.deepEqual(a, b);
  assert.ok(a.kind === "reflection" && a.calendar && reflectionOrder.includes(a.slug));
});

test("missing calendar data still gives a labelled saint for reflection, with no claim about the celebration", () => {
  const r = saintOfTheDay(null, "2032-03-01", cfg);
  assert.deepEqual(r, { kind: "reflection", slug: reflectionFor("2032-03-01", reflectionOrder), calendar: false });
});

test("the reflection list advances one place a day across month, year and leap-day boundaries", () => {
  assert.equal(dayNumber("2025-01-01"), 0);
  assert.equal(dayNumber("2024-12-31"), -1);
  for (const [a, b] of [["2025-12-31", "2026-01-01"], ["2028-02-28", "2028-02-29"], ["2028-02-29", "2028-03-01"]]) assert.equal(dayNumber(b) - dayNumber(a), 1);
  const n = reflectionOrder.length;
  assert.equal(reflectionFor("2025-01-01", reflectionOrder), reflectionOrder[0]);
  assert.equal(reflectionFor("2024-12-31", reflectionOrder), reflectionOrder[n - 1]);
});

test("on the regional Ascension days both celebrations are named, as on Today and in the journeys (DL9)", () => {
  assert.deepEqual(saintOfTheDay(day("2027-05-06"), "2027-05-06", cfg), { kind: "lord", title: "The Ascension of the Lord or Easter Weekday, depending on your province" });
  const sunday = saintOfTheDay(day("2027-05-09"), "2027-05-09", cfg);
  assert.equal(sunday.kind, "lord");
  assert.match(sunday.kind === "lord" ? sunday.title : "", /Seventh Sunday of Easter or The Ascension of the Lord, depending on your province/);
});
