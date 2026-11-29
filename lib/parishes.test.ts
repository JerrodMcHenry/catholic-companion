import { test } from "node:test";
import assert from "node:assert/strict";
import {
  cellOf,
  cellsAround,
  churchLabel,
  defaultUnit,
  directionsLinks,
  distanceKm,
  formatDistance,
  fromRecord,
  nearest,
  normalizeName,
  osmUrl,
  safePhone,
  safeWebsite,
  telHref,
  type Church,
} from "./parishes.ts";

test("cells: 0.5° grid, southern and western hemispheres floor correctly", () => {
  assert.equal(cellOf(37.7799, -121.978), "75_-244");
  assert.equal(cellOf(-33.45, -70.66), "-67_-142");
  assert.equal(cellOf(41.9, 12.48), "83_24");
  assert.equal(cellOf(90, 0), "179_0"); // The pole stays in the last row.
});

test("cells: a search near a cell edge includes the neighbouring cells", () => {
  const cells = cellsAround(37.99, -122.01, 25); // Just below 38°N and just west of 122°W.
  for (const c of ["75_-245", "76_-245", "75_-244", "76_-244"]) assert.ok(cells.includes(c), c);
});

test("cells: wider radii cover more cells; the antimeridian wraps", () => {
  assert.ok(cellsAround(10, 10, 100).length > cellsAround(10, 10, 25).length);
  const fiji = cellsAround(-17.7, 179.9, 25);
  assert.ok(fiji.includes("-36_359") && fiji.includes("-36_-360"), fiji.join(" "));
});

test("distance: great-circle kilometres", () => {
  assert.ok(Math.abs(distanceKm(37.7749, -122.4194, 34.0522, -118.2437) - 559) < 3); // San Francisco to Los Angeles.
  assert.equal(distanceKm(1, 1, 1, 1), 0);
});

const church = (id: string, name: string, lat: number, lon: number): Church => ({ id, name, lat, lon, kind: "church", rite: "" });

test("nearest: filters by radius and sorts by straight-line distance", () => {
  const list = [church("n1", "Far", 38.5, -122), church("n2", "Near", 37.78, -121.98), church("n3", "Middle", 37.9, -122)];
  const found = nearest(list, 37.7799, -121.978, 25);
  assert.deepEqual(found.map((c) => c.name), ["Near", "Middle"]);
  assert.ok(found[0].km < 1);
});

test("labels: Latin and Eastern Catholic churches, cathedrals, chapels; never 'parish'", () => {
  assert.equal(churchLabel("church", ""), "Catholic church");
  assert.equal(churchLabel("chapel", ""), "Chapel");
  assert.equal(churchLabel("cathedral", "Ukrainian Greek Catholic"), "Ukrainian Greek Catholic cathedral");
  assert.equal(churchLabel("church", "Maronite Catholic"), "Maronite Catholic church");
  for (const k of ["church", "cathedral", "chapel", "monastery"] as const) assert.doesNotMatch(churchLabel(k, ""), /parish/i);
});

test("records: unsafe links in a data file are dropped at runtime", () => {
  const c = fromRecord(["n1", "X", 1, 2, "church", "", "javascript:alert(1)", "not a phone", ""]);
  assert.equal(c.website, undefined);
  assert.equal(c.phone, undefined);
});

test("records: empty fields stay empty", () => {
  const c = fromRecord(["w5", "St. Mary", 1, 2, "church", "", "", "", ""]);
  assert.equal(c.website, undefined);
  assert.equal(c.phone, undefined);
  assert.equal(c.address, undefined);
});

test("websites: only http(s); bare www gets https; scripts and junk are dropped", () => {
  assert.equal(safeWebsite("https://sjasr.org/"), "https://sjasr.org/");
  assert.equal(safeWebsite("www.example.org"), "https://www.example.org/");
  assert.equal(safeWebsite("javascript:alert(1)"), undefined);
  assert.equal(safeWebsite("not a url"), undefined);
  assert.equal(safeWebsite("https://a.org; https://b.org"), "https://a.org/");
  assert.equal(safeWebsite(""), undefined);
});

test("phones: plausible numbers only; tel links keep digits and +", () => {
  assert.equal(safePhone("+1 925-830-0600"), "+1 925-830-0600");
  assert.equal(safePhone("call the office"), undefined);
  assert.equal(safePhone("123"), undefined);
  assert.equal(telHref("+1 (925) 830-0600"), "tel:+19258300600");
});

test("units: miles in the US and UK, kilometres elsewhere", () => {
  assert.equal(defaultUnit("en-US"), "mi");
  assert.equal(defaultUnit("en-GB"), "mi");
  assert.equal(defaultUnit("es-MX"), "km");
  assert.equal(defaultUnit("it"), "km");
  assert.equal(formatDistance(1.609344, "mi"), "1.0 mi");
  assert.equal(formatDistance(25, "km"), "25 km");
});

test("duplicate names: point and building variants normalise alike", () => {
  assert.equal(normalizeName("Saint Brendan Catholic Church"), normalizeName("St. Brendan Catholic Church"));
  assert.equal(normalizeName("Santa María"), normalizeName("Santa Maria"));
  assert.notEqual(normalizeName("St. Mary"), normalizeName("St. Martin"));
});

test("directions and corrections: only the church's coordinates; OSM links by element type", () => {
  for (const d of directionsLinks({ lat: 37.123456, lon: -121.5, name: "St. Joan of Arc" })) assert.match(d.href, /37\.123456/);
  assert.equal(osmUrl("w123"), "https://www.openstreetmap.org/way/123");
  assert.equal(osmUrl("x1"), undefined);
});
