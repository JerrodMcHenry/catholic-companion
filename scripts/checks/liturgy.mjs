// Liturgical calendar regression check (DL1B). npm run check:liturgy
// 1. Structure: every civil date 2025–2031 exactly once; statuses fit the source coverage; required fields.
// 2. Reproducibility: rebuilding from the committed transcription gives byte-identical public/liturgy files.
// 3. Provenance: the transcription records exactly the reviewed corrections; the reconciliation has no
//    unexplained difference.
// 4. No protected text: reading fields hold references only (an allowlist of citation words).
// 5. Independent fixtures written by hand from canon law, the USCCB norms and the USCCB calendars (not from the
//    calculator): holy days, penance and the DL1A edge cases.
// 6. Payload: no page or component imports the calendar data; each annual file stays small.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
const fail = (m) => problems.push(m);
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) fail(m); };

const FIRST = 2025, LAST = 2031, VERIFIED_END = "2028-12-02";
const COLORS = new Set(["white", "red", "green", "violet", "rose", "black"]);
const STATUSES = new Set(["matched", "provisional", "unresolved"]);
const PROVINCES = ["Boston", "Hartford", "New York", "Omaha", "Philadelphia"];
const years = {};
for (let y = FIRST; y <= LAST; y++) {
  const f = `${R}/public/liturgy/${y}.json`;
  if (!existsSync(f)) { fail(`missing ${f}`); continue; }
  years[y] = JSON.parse(readFileSync(f, "utf8"));
}
const day = (iso) => years[iso.slice(0, 4)]?.days.find((d) => d.date === iso);

// 1. Structure
const ascension = (y) => { // hand-checked Ascension Thursdays (USCCB calendars) and the computus thereafter
  const thu = { 2025: "2025-05-29", 2026: "2026-05-14", 2027: "2027-05-06", 2028: "2028-05-25", 2029: "2029-05-10", 2030: "2030-05-30", 2031: "2031-05-22" }[y];
  const d = new Date(`${thu}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 3);
  return [thu, d.toISOString().slice(0, 10)];
};
for (const [y, file] of Object.entries(years)) {
  const n = Number(y) % 4 === 0 ? 366 : 365;
  ok(file.days.length === n, `${y}: ${file.days.length} days, expected ${n}`);
  const d0 = new Date(`${y}-01-01T00:00:00Z`);
  file.days.forEach((d, i) => {
    const expect = new Date(d0.getTime() + i * 86400000).toISOString().slice(0, 10);
    ok(d.date === expect, `${y}: entry ${i} is ${d.date}, expected ${expect}`);
    ok(STATUSES.has(d.status), `${d.date}: status ${d.status}`);
    const covered = d.date <= VERIFIED_END;
    ok(covered ? d.status !== "provisional" && d.source?.page > 0 : d.status === "provisional" && d.source === null, `${d.date}: status ${d.status} outside its coverage`);
    ok(d.celebration?.id && d.celebration.title && d.celebration.rank, `${d.date}: celebration needs id, title and rank`);
    ok(d.celebration.colors.length && d.celebration.colors.every((c) => COLORS.has(c)), `${d.date}: colours ${d.celebration.colors}`);
    ok(d.optional.every((o) => o.id && o.title), `${d.date}: optional memorial without identifier`);
    ok(d.masses.length > 0, `${d.date}: no Mass readings entry`);
    ok(d.masses.every((m) => m.lectionary.length || m.refs), `${d.date}: a Mass with neither Lectionary number nor references`);
    if (d.status === "provisional") ok(d.masses.every((m) => m.refs === null), `${d.date}: provisional date carries reading references`);
    ok(["A", "B", "C"].includes(d.sundayCycle), `${d.date}: Sunday cycle`);
    ok(d.obligation && d.penance, `${d.date}: obligation and penance required`);
    if (d.status === "unresolved") ok(d.unresolved?.length, `${d.date}: unresolved without the fields named`);
  });
  const [thu, sun] = ascension(y);
  const regional = file.days.filter((d) => d.regional).map((d) => d.date);
  ok(JSON.stringify(regional) === JSON.stringify([thu, sun]), `${y}: regional alternatives on ${regional}, expected ${thu} and ${sun}`);
  for (const iso of [thu, sun]) {
    const r = day(iso)?.regional ?? [];
    ok(r.length === 2 && JSON.stringify(r.find((x) => x.region === "ascension-thursday")?.provinces) === JSON.stringify(PROVINCES) && r.find((x) => x.region === "ascension-sunday")?.provinces === null, `${iso}: regional provinces`);
    ok(r.find((x) => x.region === (iso === thu ? "ascension-thursday" : "ascension-sunday"))?.celebration.id === "ascension", `${iso}: Ascension alternative`);
  }
}

// 2. Reproducibility
const tmp = mkdtempSync(join(tmpdir(), "liturgy-"));
try {
  execFileSync(process.execPath, ["scripts/liturgy/build-calendar.mjs", "--out", tmp, "--quiet"], { cwd: R, stdio: ["ignore", "ignore", "inherit"] });
  for (let y = FIRST; y <= LAST; y++) ok(readFileSync(`${tmp}/${y}.json`, "utf8") === readFileSync(`${R}/public/liturgy/${y}.json`, "utf8"), `public/liturgy/${y}.json differs from a fresh build: run npm run liturgy:build`);
} catch { fail("the calendar build failed (unexplained differences or a missing transcription)"); }
finally { rmSync(tmp, { recursive: true, force: true }); }

// 3. Provenance
const corrections = JSON.parse(readFileSync(`${R}/content/liturgy/corrections.json`, "utf8")).corrections;
const sources = JSON.parse(readFileSync(`${R}/content/liturgy/sources.json`, "utf8")).calendars;
for (const s of sources) {
  const t = JSON.parse(readFileSync(`${R}/content/liturgy/transcribed/ly${s.liturgicalYear}.json`, "utf8"));
  ok(t.source.sha256 === s.sha256, `LY${s.liturgicalYear}: transcription from a different PDF than sources.json`);
  ok(JSON.stringify(t.corrections) === JSON.stringify(corrections.filter((c) => c.liturgicalYear === s.liturgicalYear).map((c) => c.id)), `LY${s.liturgicalYear}: applied corrections differ from corrections.json`);
  for (const c of corrections.filter((c) => c.liturgicalYear === s.liturgicalYear)) ok(c.reason?.length > 30 && c.page > 0, `correction ${c.id} needs a reason and page`);
}
const rep = JSON.parse(readFileSync(`${R}/docs/evidence/dl1b-reconciliation.json`, "utf8"));
ok(rep.compared === 1432, `reconciliation compared ${rep.compared} dates, expected 1432 (2025-01-01 to ${VERIFIED_END})`);
ok(rep.differences.every((d) => d.resolution !== "unexplained"), "reconciliation has unexplained differences");
const unresolved = Object.values(years).flatMap((f) => f.days.filter((d) => d.status === "unresolved").map((d) => d.date));
ok(JSON.stringify(unresolved) === JSON.stringify(rep.unresolvedDates), "unresolved dates differ from the reconciliation report");

// 4. No protected text in the data: references and short functional phrases only
const WORDS = new Set("Gn Ex Lv Nm Dt Jos Jgs Ru Sm Kgs Chr Ezr Neh Tb Jdt Est Mc Jb Ps Pss Prv Eccl Sg Wis Sir Is Jer Lam Bar Ez Dn Dan Hos Jl Am Ob Jon Mi Na Hb Zep Hg Zec Mal Mt Mk Lk Jn Acts Rom Cor Gal Eph Phil Col Thes Tm Ti Phlm Heb Jas Pt Jude Rv or Any any readings from the Mass Masses for of Optional Memorial Day Year in at an afternoon evening Lectionary Supplement see no choice first second proper Common Blessed Virgin Mary Dead Immaculate Heart Dedication Independence Country City Peace Justice Prayer Giving Thanks to God Gift Human Life Thanksgiving In and For".split(" "));
for (const f of Object.values(years)) for (const d of f.days) {
  for (const m of [...d.masses, ...(d.regional ?? []).flatMap((r) => r.masses)]) if (m.refs) {
    ok(m.refs.length <= 260, `${d.date}: references longer than expected`);
    for (const w of m.refs.match(/[A-Za-z’]{2,}/g) ?? []) if (!WORDS.has(w) && !/^[a-f]{1,5}$/.test(w)) { fail(`${d.date}: unexpected word "${w}" in references`); break; }
  }
  ok(d.celebration.title.length <= 120 && d.optional.every((o) => o.title.length <= 120), `${d.date}: title too long`);
}

// 5. Independent fixtures (hand-written; DL1A §§5, 8; canons 1246–1253; USCCB complementary norms)
const HOLY = {
  "2025-01-01": "holy-day", "2025-08-15": "holy-day", "2025-11-01": "none", "2025-12-08": "holy-day", "2025-12-25": "holy-day",
  "2026-01-01": "holy-day", "2026-08-15": "none", "2026-11-01": "sunday", "2026-12-08": "holy-day", "2026-12-25": "holy-day",
  "2027-01-01": "holy-day", "2027-08-15": "sunday", "2027-11-01": "none", "2027-12-08": "holy-day", "2027-12-25": "holy-day",
  "2028-01-01": "none", "2028-08-15": "holy-day", "2028-11-01": "holy-day", "2028-12-08": "holy-day", "2028-12-25": "holy-day",
};
const ABROGATED = ["2025-11-01", "2026-08-15", "2027-11-01", "2028-01-01"];
for (const [iso, mass] of Object.entries(HOLY)) {
  ok(day(iso)?.obligation.mass === mass, `${iso}: obligation ${day(iso)?.obligation.mass}, expected ${mass}`);
  ok(!!day(iso)?.obligation.abrogated === ABROGATED.includes(iso), `${iso}: abrogation flag`);
}
for (const y of [2025, 2026, 2027, 2028]) {
  const [thu, sun] = ascension(y);
  const r = day(thu).regional;
  ok(r.find((x) => x.region === "ascension-thursday").obligation.mass === "holy-day" && r.find((x) => x.region === "ascension-sunday").obligation.mass === "none" && day(thu).obligation.mass === "none", `${thu}: Ascension obligations by region`);
  ok(day(sun).obligation.mass === "sunday", `${sun}: Sunday obligation`);
}
// Days with a Mass obligation other than Sundays, 2025 to 2 December 2028: exactly the holy days above.
const weekdayHoly = Object.values(years).flatMap((f) => f.days).filter((d) => d.date <= VERIFIED_END && d.obligation.mass === "holy-day").map((d) => d.date);
ok(JSON.stringify(weekdayHoly) === JSON.stringify(Object.keys(HOLY).filter((d) => HOLY[d] === "holy-day" && d <= VERIFIED_END)), `weekday holy days: ${weekdayHoly}`);
const ASH = ["2025-03-05", "2026-02-18", "2027-02-10", "2028-03-01"];
const GOOD = ["2025-04-18", "2026-04-03", "2027-03-26", "2028-04-14"];
const SOLEMN_FRIDAYS = ["2025-04-25", "2025-06-27", "2025-08-15", "2026-04-10", "2026-06-12", "2026-12-25", "2027-01-01", "2027-03-19", "2027-04-02", "2027-06-04", "2028-04-21", "2028-06-23", "2028-12-08"];
for (let y = 2025; y <= 2028; y++) for (const d of years[y].days) {
  const fri = new Date(`${d.date}T00:00:00Z`).getUTCDay() === 5;
  // Penitential season: Ash Wednesday to Holy Saturday (Lent, then the Triduum before the Easter Vigil, when the
  // paschal fast is kept, UNLY §20); abstinence is required on its Fridays.
  const holySat = new Date(new Date(`${GOOD[y - 2025]}T00:00:00Z`).getTime() + 86400000).toISOString().slice(0, 10);
  const lent = d.date >= ASH[y - 2025] && d.date <= holySat;
  const expect = ASH.includes(d.date) || GOOD.includes(d.date) ? { fast: true, abstinence: "required" }
    : fri && SOLEMN_FRIDAYS.includes(d.date) ? { fast: false, abstinence: null }
    : fri && lent ? { fast: false, abstinence: "required" }
    : fri ? { fast: false, abstinence: "encouraged" } : { fast: false, abstinence: null };
  ok(d.penance.fast === expect.fast && d.penance.abstinence === expect.abstinence, `${d.date}: penance ${JSON.stringify(d.penance)}, expected ${JSON.stringify(expect)}`);
  ok(d.penance.penitentialSeason === lent, `${d.date}: penitential season`);
}
ok(Object.values(years).every((f) => f.days.every((d) => !/ember|rogation/i.test(JSON.stringify(d)))), "Ember or Rogation Days presented as calendar entries");
const EDGE = [
  ["2025-01-05", "epiphany"], ["2025-01-12", "baptism-of-the-lord"], ["2025-03-05", "ash-wednesday"], ["2025-11-02", "all-souls"],
  ["2025-11-30", "advent-1"], ["2025-12-08", "immaculate-conception"], ["2026-01-04", "epiphany"], ["2026-03-19", "joseph-spouse"],
  ["2026-03-25", "annunciation"], ["2026-03-29", "palm-sunday"], ["2026-04-02", "holy-thursday"], ["2026-04-03", "good-friday"],
  ["2026-04-04", "holy-saturday"], ["2026-04-05", "easter"], ["2026-05-14", "matthias"], ["2026-05-17", "ascension"],
  ["2026-05-24", "pentecost"], ["2026-05-25", "mary-mother-of-the-church"], ["2026-05-31", "trinity"], ["2026-06-07", "corpus-christi"],
  ["2026-06-12", "sacred-heart"], ["2026-11-01", "all-saints"], ["2026-11-22", "christ-the-king"], ["2027-01-03", "epiphany"],
  ["2027-03-19", "joseph-spouse"], ["2027-03-25", "holy-thursday"], ["2027-04-05", "annunciation"], ["2027-12-12", "advent-3"],
  ["2027-12-26", "holy-family"], ["2028-01-02", "epiphany"], ["2028-03-19", "lent-3"], ["2028-03-20", "joseph-spouse"],
  ["2028-06-05", "mary-mother-of-the-church"], ["2028-11-26", "christ-the-king"], ["2028-12-03", "advent-1"],
  ["2029-04-09", "annunciation"], ["2030-12-09", "immaculate-conception"], ["2031-12-28", "holy-family"],
];
for (const [iso, id] of EDGE) ok(day(iso)?.celebration.id === id, `${iso}: ${day(iso)?.celebration.id}, expected ${id}`);
ok(day("2027-04-05").transferredFrom === "2027-03-25" && day("2028-03-20").transferredFrom === "2028-03-19", "transferred solemnities record their own date");
ok(day("2027-12-12").omitted?.some((o) => o.id === "our-lady-of-guadalupe") && day("2027-12-26").omitted?.some((o) => o.id === "stephen" && o.rank === "feast"), "displaced celebrations are recorded as omitted, with title and rank");
ok(Object.values(years).every((f) => f.days.every((d) => (d.omitted ?? []).every((o) => o.title && o.title !== o.id && o.rank))), "every omitted celebration has a title and rank");
ok(JSON.stringify(day("2026-06-13").optional.map((o) => o.id)) === JSON.stringify(["immaculate-heart", "anthony-of-padua", "bvm-saturday"]), "2026-06-13: Immaculate Heart conflict");
ok(day("2028-02-29")?.weekdayCycle === "II" && day("2028-02-29").season === "ordinary", "29 February 2028");
ok(day("2029-04-09").status === "provisional" && day("2028-12-02").status === "matched" && day("2028-12-03").status === "provisional", "coverage boundary at 2 December 2028");

// 6. Payload: calendar data reaches pages only by fetch, one year at a time; nothing imports it.
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(`${d}/${n}`).isDirectory() ? walk(`${d}/${n}`) : /\.(tsx?|mjs|js)$/.test(n) ? [`${d}/${n}`] : []));
for (const f of ["app", "components"].flatMap((d) => walk(`${R}/${d}`)).filter((x) => !x.endsWith(".js"))) {
  const t = readFileSync(f, "utf8");
  // Pages may use lib/liturgical-day.ts; the build-time calculator, sanctoral table and transcription stay out.
  ok(!/liturgy\/transcribed|sanctoral-us|lib\/liturgical-calendar|from "\.\.?\/.*public\/liturgy/.test(t), `${f.replace(R, "")} imports calendar build data`);
}
// The calendar page links only to topics that exist.
const { topics } = await import(`${R}/content/index.ts`);
const slugs = new Set(topics.map((x) => x.slug));
const page = readFileSync(`${R}/components/liturgical-calendar.tsx`, "utf8");
for (const [, s] of page.matchAll(/"\/topic\/([a-z0-9-]+)"/g)) ok(slugs.has(s), `calendar page links to a missing topic: ${s}`);
// After a build: no client JavaScript carries the calendar data (it is fetched one year at a time).
const chunks = `${R}/.next/static/chunks`;
if (existsSync(chunks)) for (const f of walk(chunks).filter((x) => x.endsWith(".js"))) {
  const t = readFileSync(f, "utf8");
  ok(!t.includes("Gregory of Narek") && !t.includes("ascension-thursday\",\"provinces"), `${f.replace(R, "")} bundles calendar data`);
}
for (let y = FIRST; y <= LAST; y++) ok(statSync(`${R}/public/liturgy/${y}.json`).size < 300_000, `public/liturgy/${y}.json is over 300 KB`);

console.log(problems.length ? problems.slice(0, 60).join("\n") : "liturgical calendar checks passed");
console.log(`${checks - problems.length}/${checks} liturgical calendar checks passed (${Object.values(years).reduce((n, f) => n + f.days.length, 0)} dates; ${rep.compared} compared with the USCCB calendars)`);
if (problems.length) process.exit(1);
