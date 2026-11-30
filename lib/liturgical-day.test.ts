// The browser-side resolver: local dates (never UTC), time zones, daylight saving, readings links and the
// unavailable states. Run with `npm test`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { clearCalendarCache, isSupported, localDateKey, lookupDay, massReadingsUrl, readingsUrl, type CalendarYear } from "./liturgical-day.ts";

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
