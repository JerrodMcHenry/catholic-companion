// Focused tests for journey selection (DL8). Every date 2025–2031 is also checked by scripts/checks/journeys.mjs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { journeyFor, momentFor } from "./journeys.ts";
import type { CalendarYear } from "./liturgical-day.ts";

const years = new Map<number, CalendarYear>();
const year = (y: number) => years.get(y) ?? years.set(y, JSON.parse(readFileSync(new URL(`../public/liturgy/${y}.json`, import.meta.url), "utf8"))).get(y)!;
const day = (iso: string) => year(Number(iso.slice(0, 4))).days.find((d) => d.date === iso)!;
const j = (iso: string) => journeyFor(day(iso), year(Number(iso.slice(0, 4))));

test("seasons and their boundaries", () => {
  assert.equal(j("2026-11-28"), "ordinary");
  assert.equal(j("2026-11-29"), "advent");
  assert.equal(j("2026-12-24"), "advent");
  assert.equal(j("2026-12-25"), "christmas");
  assert.equal(j("2027-01-10"), "christmas"); // the Baptism of the Lord
  assert.equal(j("2027-01-11"), "ordinary");
  assert.equal(j("2027-02-10"), "lent"); // Ash Wednesday
});

test("Holy Week and the Triduum share a journey; Easter Sunday begins Easter", () => {
  assert.equal(j("2027-03-20"), "lent");
  assert.equal(j("2027-03-21"), "holy-week"); // Palm Sunday
  assert.equal(j("2027-03-25"), "holy-week"); // Holy Thursday (Lent until evening)
  assert.equal(j("2027-03-27"), "holy-week"); // Holy Saturday (Triduum)
  assert.equal(j("2027-03-28"), "easter");
});

test("the Pentecost journey runs from the novena to Pentecost Sunday, whichever day the Ascension is kept", () => {
  assert.equal(j("2027-05-06"), "easter"); // Ascension Thursday in some provinces
  assert.equal(j("2027-05-07"), "pentecost"); // the novena's first day
  assert.equal(j("2027-05-09"), "pentecost"); // the Ascension in most provinces
  assert.equal(j("2027-05-16"), "pentecost");
  assert.equal(j("2027-05-17"), "ordinary");
});

test("guidance is matched by celebration, then subdivision, then the novena", () => {
  const moments = [{ celebrations: ["advent-3"], t: "Gaudete" }, { subdivision: "late-advent", t: "late" }, { novena: true as const, t: "novena" }];
  assert.equal(momentFor(moments, day("2026-12-13"), year(2026))?.t, "Gaudete");
  assert.equal(momentFor(moments, day("2026-12-18"), year(2026))?.t, "late");
  assert.equal(momentFor(moments, day("2027-05-10"), year(2027))?.t, "novena");
  assert.equal(momentFor(moments, day("2026-12-01"), year(2026)), null);
});
