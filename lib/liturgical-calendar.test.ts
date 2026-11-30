// The calendar calculator against hand-written expectations. Expected values come from the USCCB calendars
// (LY2024–LY2028, read in DL1A/DL1B) and from the Universal Norms for years no calendar covers yet; none is
// produced by the calculator itself. Run with `npm test`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advent1, calculateDay, easter, sundayCycle, weekdayCycle } from "./liturgical-calendar.ts";

test("computus: Easter Sunday 2000–2035", () => {
  const known: Record<number, string> = {
    2000: "2000-04-23", 2019: "2019-04-21", 2024: "2024-03-31", 2025: "2025-04-20", 2026: "2026-04-05", 2027: "2027-03-28", 2028: "2028-04-16",
    2029: "2029-04-01", 2030: "2030-04-21", 2031: "2031-04-13", 2032: "2032-03-28", 2033: "2033-04-17", 2034: "2034-04-09", 2035: "2035-03-25",
  };
  for (const [y, d] of Object.entries(known)) assert.equal(easter(Number(y)), d, `Easter ${y}`);
});

test("First Sunday of Advent and the Lectionary cycles (USCCB cycles boxes)", () => {
  assert.deepEqual([2023, 2024, 2025, 2026, 2027].map(advent1), ["2023-12-03", "2024-12-01", "2025-11-30", "2026-11-29", "2027-11-28"]);
  assert.equal(advent1(2028), "2028-12-03");
  assert.deepEqual([2024, 2025, 2026, 2027, 2028, 2029].map(sundayCycle), ["B", "C", "A", "B", "C", "A"]);
  assert.deepEqual([2024, 2025, 2026, 2027, 2028].map(weekdayCycle), ["II", "I", "II", "I", "II"]);
});

const c = (iso: string) => calculateDay(iso);

test("seasons and their boundaries (UNLY §§17–44)", () => {
  const expect: [string, string, string][] = [
    ["2025-11-29", "ordinary", "Weekday"], ["2025-11-30", "advent", "FIRST SUNDAY OF ADVENT"],
    ["2025-12-24", "advent", "Advent Weekday"], ["2025-12-25", "christmas", "THE NATIVITY OF THE LORD (Christmas)"],
    ["2026-01-04", "christmas", "THE EPIPHANY OF THE LORD"], ["2026-01-11", "christmas", "THE BAPTISM OF THE LORD"],
    ["2026-01-12", "ordinary", "Weekday"], ["2026-02-18", "lent", "ASH WEDNESDAY"],
    ["2026-03-29", "lent", "PALM SUNDAY OF THE PASSION OF THE LORD"], ["2026-04-02", "lent", "Thursday of Holy Week (Holy Thursday)"],
    ["2026-04-03", "triduum", "Friday of the Passion of the Lord (Good Friday)"], ["2026-04-04", "triduum", "Holy Saturday"],
    ["2026-04-05", "easter", "EASTER SUNDAY OF THE RESURRECTION OF THE LORD"], ["2026-05-24", "easter", "PENTECOST SUNDAY"],
    ["2026-05-25", "ordinary", "The Blessed Virgin Mary, Mother of the Church"], ["2026-05-31", "ordinary", "THE MOST HOLY TRINITY"],
    ["2026-06-07", "ordinary", "THE MOST HOLY BODY AND BLOOD OF CHRIST (Corpus Christi)"], ["2026-06-12", "ordinary", "THE MOST SACRED HEART OF JESUS"],
    ["2026-11-22", "ordinary", "OUR LORD JESUS CHRIST, KING OF THE UNIVERSE"], ["2026-11-29", "advent", "FIRST SUNDAY OF ADVENT"],
  ];
  for (const [d, season, title] of expect) {
    assert.equal(c(d).season, season, `${d} season`);
    assert.equal(c(d).celebration.title, title, `${d} title`);
  }
  assert.equal(c("2026-11-29").liturgicalYear, 2027);
  assert.equal(c("2026-03-31").subdivision, "holy-week");
  assert.equal(c("2025-12-20").subdivision, "late-advent");
});

test("transfers and omissions (UNLY §60; USCCB notes)", () => {
  assert.equal(c("2027-04-05").celebration.id, "annunciation");
  assert.equal(c("2027-04-05").transferredFrom, "2027-03-25");
  assert.equal(c("2028-03-20").celebration.id, "joseph-spouse");
  assert.equal(c("2028-03-19").celebration.title, "THIRD SUNDAY OF LENT");
  assert.equal(c("2024-04-08").celebration.id, "annunciation"); // LY2024: 25 March was Monday of Holy Week
  assert.equal(c("2024-12-09").celebration.id, "immaculate-conception");
  assert.ok(c("2024-12-09").omitted.includes("juan-diego"));
  assert.ok(c("2027-12-12").omitted.includes("our-lady-of-guadalupe"));
  assert.equal(c("2027-12-26").celebration.id, "holy-family");
  assert.ok(c("2027-12-26").omitted.includes("stephen"));
  assert.equal(c("2028-06-05").celebration.id, "mary-mother-of-the-church");
  assert.ok(c("2028-06-05").omitted.includes("boniface"));
  // Calculated (no USCCB calendar yet): Annunciation on Palm Sunday 2029; Immaculate Conception on an Advent
  // Sunday in 2030; Christmas on a Sunday in 2033 puts the Holy Family on 30 December.
  assert.equal(c("2029-04-09").celebration.id, "annunciation");
  assert.equal(c("2030-12-09").celebration.id, "immaculate-conception");
  assert.equal(c("2033-12-30").celebration.id, "holy-family");
});

test("Baptism of the Lord on Monday when Epiphany is 7 or 8 January (LY2024)", () => {
  assert.equal(c("2024-01-07").celebration.id, "epiphany");
  assert.equal(c("2024-01-08").celebration.id, "baptism-of-the-lord");
  assert.equal(c("2024-01-09").season, "ordinary");
});

test("optional memorials, conflicts and the Saturday of the Blessed Virgin Mary", () => {
  const d = c("2026-06-13");
  assert.equal(d.celebration.title, "Weekday");
  assert.deepEqual(d.optional.map((o) => o.id), ["immaculate-heart", "anthony-of-padua", "bvm-saturday"]);
  assert.deepEqual(c("2027-10-09").optional.map((o) => o.id), ["denis", "john-leonardi", "john-henry-newman", "bvm-saturday"]);
  assert.deepEqual(c("2026-03-07").optional.map((o) => o.id), ["perpetua-felicity"]); // a memorial in Lent becomes optional
});

test("29 February 2028 is an Ordinary Time weekday of Year II", () => {
  const d = c("2028-02-29");
  assert.equal(d.season, "ordinary");
  assert.equal(d.weekdayCycle, "II");
});

test("regional Ascension: both observances on both days (1999 decree; USCCB calendars)", () => {
  const thu = c("2026-05-14");
  assert.equal(thu.celebration.id, "matthias");
  assert.equal(thu.regional?.["ascension-thursday"]?.celebration.id, "ascension");
  assert.equal(thu.regional?.["ascension-thursday"]?.obligation.mass, "holy-day");
  assert.equal(thu.regional?.["ascension-sunday"]?.obligation.mass, "none");
  const sun = c("2026-05-17");
  assert.equal(sun.celebration.id, "ascension");
  assert.equal(sun.regional?.["ascension-thursday"]?.celebration.id, "easter-7");
  assert.equal(c("2027-05-06").regional?.["ascension-sunday"]?.celebration.title, "Easter Weekday");
});

test("holy days of obligation and their U.S. exceptions (can. 1246; complementary norm)", () => {
  const ob = (d: string) => c(d).obligation;
  assert.deepEqual(ob("2025-01-01"), { mass: "holy-day" });
  assert.deepEqual(ob("2025-11-01"), { mass: "none", abrogated: true }); // Saturday
  assert.deepEqual(ob("2026-08-15"), { mass: "none", abrogated: true }); // Saturday
  assert.deepEqual(ob("2027-11-01"), { mass: "none", abrogated: true }); // Monday
  assert.deepEqual(ob("2028-01-01"), { mass: "none", abrogated: true }); // Saturday
  assert.deepEqual(ob("2027-08-15"), { mass: "sunday" });
  assert.deepEqual(ob("2025-12-08"), { mass: "holy-day" }); // Monday: no exception for 8 December
  assert.deepEqual(ob("2026-12-25"), { mass: "holy-day" });
  assert.equal(ob("2030-12-09").mass, "unresolved"); // a transferred Immaculate Conception: not established
});

test("penance: Ash Wednesday, Good Friday, Fridays of Lent, solemnities on Fridays (cann. 1250–1253)", () => {
  const p = (d: string) => c(d).penance;
  assert.deepEqual(p("2026-02-18"), { penitentialSeason: true, fridayPenance: false, abstinence: "required", fast: true });
  assert.deepEqual(p("2026-04-03"), { penitentialSeason: true, fridayPenance: true, abstinence: "required", fast: true });
  assert.deepEqual(p("2026-02-20"), { penitentialSeason: true, fridayPenance: true, abstinence: "required", fast: false });
  assert.deepEqual(p("2027-03-19"), { penitentialSeason: true, fridayPenance: false, abstinence: null, fast: false }); // St Joseph on a Lenten Friday
  assert.deepEqual(p("2026-06-12"), { penitentialSeason: false, fridayPenance: false, abstinence: null, fast: false }); // Sacred Heart
  assert.deepEqual(p("2026-07-10"), { penitentialSeason: false, fridayPenance: true, abstinence: "encouraged", fast: false });
  assert.deepEqual(p("2026-12-25"), { penitentialSeason: false, fridayPenance: false, abstinence: null, fast: false }); // Christmas on Friday
});

test("Lectionary numbers follow the Lectionary's numbering (checked against the USCCB calendars)", () => {
  assert.deepEqual(c("2025-11-30").masses[0].lectionary, ["1"]);
  assert.deepEqual(c("2026-11-29").masses[0].lectionary, ["2"]);
  assert.deepEqual(c("2027-11-28").masses[0].lectionary, ["3"]);
  assert.deepEqual(c("2026-09-06").masses[0].lectionary, ["127"]);
  assert.deepEqual(c("2027-01-13").masses[0].lectionary, ["307"]);
  assert.deepEqual(c("2026-12-25").masses.map((m) => m.label), ["Vigil", "Night", "Dawn", "Day"]);
});
