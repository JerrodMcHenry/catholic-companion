// The browser-side resolver: local dates (never UTC), time zones, daylight saving, readings links and the
// unavailable states. Run with `npm test`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { clearCalendarCache, colorText, readingRoles, sundayOnOrAfter, displayTitle, isSupported, isValidYear, localDateKey, longDate, lookupDay, massReadingsUrl, readingsUrl, type CalendarYear } from "./liturgical-day.ts";

function inZone<T>(tz: string, fn: () => T): T {
  const before = process.env.TZ;
  process.env.TZ = tz;
  try { return fn(); } finally { if (before === undefined) delete process.env.TZ; else process.env.TZ = before; }
}

test("local midnight decides the date, not UTC", () => {
  inZone("America/Los_Angeles", () => {
    assert.equal(localDateKey(new Date("2026-03-08T07:59:00Z")), "2026-03-07"); // 23:59 PST
    assert.equal(localDateKey(new Date("2026-03-08T08:00:00Z")), "2026-03-08"); // 00:00 PST
  });
  inZone("Pacific/Honolulu", () => assert.equal(localDateKey(new Date("2026-12-25T09:59:00Z")), "2026-12-24")); // UTC-10
  inZone("America/New_York", () => assert.equal(localDateKey(new Date("2027-01-01T04:59:00Z")), "2026-12-31")); // civil-year boundary
});

test("daylight saving changes do not skip or repeat a date", () => {
  inZone("America/Los_Angeles", () => {
    assert.equal(localDateKey(new Date("2026-03-08T10:30:00Z")), "2026-03-08"); // 03:30 PDT, just after the change
    assert.equal(localDateKey(new Date("2026-03-09T06:59:00Z")), "2026-03-08"); // 23:59 PDT
    assert.equal(localDateKey(new Date("2026-11-01T08:30:00Z")), "2026-11-01"); // 01:30 PDT
    assert.equal(localDateKey(new Date("2026-11-01T09:30:00Z")), "2026-11-01"); // 01:30 PST (repeated hour)
    assert.equal(localDateKey(new Date("2026-11-02T07:59:00Z")), "2026-11-01"); // 23:59 PST
  });
});

test("supported range and invalid dates", () => {
  assert.equal(isSupported("2025-01-01"), true);
  assert.equal(isSupported("2031-12-31"), true);
  assert.equal(isSupported("2024-12-31"), false);
  assert.equal(isSupported("2032-01-01"), false);
  assert.equal(isSupported("2026-02-29"), false);
  assert.equal(isSupported("2028-02-29"), true);
});

test("USCCB readings links", () => {
  assert.equal(readingsUrl("2026-11-29"), "https://bible.usccb.org/bible/readings/112926.cfm");
  assert.equal(massReadingsUrl("2026-12-25", "christmas", "Night"), "https://bible.usccb.org/bible/readings/122526-Night.cfm");
  assert.equal(massReadingsUrl("2027-05-16", "pentecost", "Extended Vigil"), "https://bible.usccb.org/bible/readings/051627-Extended.cfm");
  // Other days with several Masses link to the date's page, which lists its own alternatives.
  assert.equal(massReadingsUrl("2027-06-24", "nativity-of-john-the-baptist", "Vigil"), "https://bible.usccb.org/bible/readings/062427.cfm");
});

test("lookup loads only the one year needed and reports missing data", async () => {
  clearCalendarCache();
  const requested: string[] = [];
  const file = JSON.parse(readFileSync("public/liturgy/2026.json", "utf8")) as CalendarYear;
  const fetcher = async (url: string) => { requested.push(url); return url.endsWith("/2026.json") ? { ok: true, json: async () => file } : { ok: false, json: async () => null }; };
  const ok = await lookupDay("2026-05-14", fetcher);
  assert.equal(ok.state, "ok");
  assert.equal(ok.state === "ok" && ok.day.status, "matched");
  assert.deepEqual(requested, ["/liturgy/2026.json"]);
  await lookupDay("2026-12-31", fetcher);
  assert.deepEqual(requested, ["/liturgy/2026.json"], "a second date in the same year reuses the loaded file");
  assert.equal((await lookupDay("2027-01-01", fetcher)).state, "unavailable");
  assert.equal((await lookupDay("2032-01-01", fetcher)).state, "unsupported");
  clearCalendarCache();
  assert.equal((await lookupDay("2026-05-14", async () => { throw new Error("offline"); })).state, "unavailable");
  clearCalendarCache();
});

test("invalid annual data is rejected, and a failed load can be retried", async () => {
  const good = JSON.parse(readFileSync("public/liturgy/2028.json", "utf8"));
  assert.equal(isValidYear(good, 2028), true);
  assert.equal(isValidYear(good, 2027), false, "wrong year");
  assert.equal(isValidYear({ ...good, days: good.days.slice(1) }, 2028), false, "a missing date");
  assert.equal(isValidYear({ ...good, days: [good.days[1], good.days[0], ...good.days.slice(2)] }, 2028), false, "dates out of order");
  assert.equal(isValidYear({ year: 2028, days: [{ date: "2028-01-01" }] }, 2028), false);
  clearCalendarCache();
  let calls = 0;
  const flaky = async () => (++calls === 1 ? { ok: true, json: async () => ({ year: 2028, days: [] }) } : { ok: true, json: async () => good });
  assert.equal((await lookupDay("2028-02-29", flaky)).state, "unavailable");
  const second = await lookupDay("2028-02-29", flaky);
  assert.equal(second.state, "ok", "the failure was not cached");
  clearCalendarCache();
});

test("display: printed capitals become title case; subtitles, U.S. notes and BVM are handled", () => {
  assert.deepEqual(displayTitle("SOLEMNITY OF MARY, THE HOLY MOTHER OF GOD The Octave Day of the Nativity of the Lord"), { title: "Solemnity of Mary, the Holy Mother of God", subtitle: "The Octave Day of the Nativity of the Lord", us: false });
  assert.equal(displayTitle("SECOND SUNDAY OF EASTER (OR SUNDAY OF DIVINE MERCY)").title, "Second Sunday of Easter (or Sunday of Divine Mercy)");
  assert.equal(displayTitle("THE NATIVITY OF THE LORD (Christmas)").title, "The Nativity of the Lord (Christmas)");
  assert.equal(displayTitle("Saint John XXIII, Pope").title, "Saint John XXIII, Pope");
  assert.deepEqual(displayTitle("USA: Independence Day"), { title: "Independence Day", subtitle: null, us: true });
  assert.equal(displayTitle("BVM").title, "The Blessed Virgin Mary on Saturday");
  assert.equal(colorText(["violet", "rose"], true), "Violet or rose");
  assert.equal(colorText(["green", "white"]), "Green");
  assert.equal(colorText(["violet", "white", "black"], true), "Violet, white or black");
  inZone("Pacific/Kiritimati", () => assert.equal(longDate("2028-02-29"), "Tuesday, February 29, 2028")); // UTC+14
  inZone("Pacific/Pago_Pago", () => assert.equal(longDate("2026-01-01"), "Thursday, January 1, 2026")); // UTC-11
});

test("reading roles only when the printed pattern is unambiguous", () => {
  assert.deepEqual(readingRoles("Is 63:16b-17, 19b; 64:2-7/1 Cor 1:3-9/Mk 13:33-37"), [
    { role: "First Reading", ref: "Is 63:16b-17, 19b; 64:2-7" }, { role: "Second Reading", ref: "1 Cor 1:3-9" }, { role: "Gospel", ref: "Mk 13:33-37" },
  ]);
  assert.deepEqual(readingRoles("Acts 9:1-20/Jn 6:52-59")?.map((r) => r.role), ["First Reading", "Gospel"]);
  assert.equal(readingRoles("Mt 21:1-11/Is 50:4-7/Phil 2:6-11/Mt 26:14—27:66"), null, "Palm Sunday: four parts");
  assert.equal(readingRoles("Gn 18:1-15/Mt 8:5-17 or, for the Optional Memorial of the Immaculate Heart, Gn 18:1-15/Lk 2:41-51"), null);
  assert.equal(readingRoles("Any readings from no. 668 or from the Masses for the Dead"), null);
  assert.equal(readingRoles("Acts 11:1-18/Jn 10:1-10 (first choice)"), null);
  assert.equal(readingRoles(null), null);
});

test("this week's Sunday", () => {
  assert.equal(sundayOnOrAfter("2026-11-29"), "2026-11-29");
  assert.equal(sundayOnOrAfter("2026-12-31"), "2027-01-03");
  assert.equal(sundayOnOrAfter("2028-02-28"), "2028-03-05");
});

