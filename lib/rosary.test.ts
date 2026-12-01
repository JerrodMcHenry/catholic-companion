// The weekday Rosary pattern (Rosarium Virginis Mariae 38).
import assert from "node:assert/strict";
import { test } from "node:test";
import { mysteriesAnchor, rosaryFor } from "./rosary.ts";

test("each weekday has its customary set", () => {
  // 2026-12-13 is a Sunday.
  const week = ["13", "14", "15", "16", "17", "18", "19"].map((d) => rosaryFor(`2026-12-${d}`));
  assert.deepEqual(week.map((w) => w.set), ["Glorious", "Joyful", "Sorrowful", "Glorious", "Luminous", "Sorrowful", "Joyful"]);
  assert.deepEqual(week.map((w) => w.weekday), ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]);
});

test("the weekday does not depend on the device's time zone", () => {
  assert.equal(rosaryFor("2027-01-01").weekday, "Friday");
  assert.equal(rosaryFor("2028-02-29").set, "Sorrowful"); // a Tuesday
});

test("anchors match the Rosary page", () => {
  assert.equal(mysteriesAnchor("Luminous"), "mysteries-luminous");
});
