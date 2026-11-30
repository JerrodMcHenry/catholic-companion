#!/usr/bin/env node
// Builds public/liturgy/<year>.json for civil years 2025–2031 and the reconciliation evidence.
// Dataset tooling only: the app never imports this file. See docs/liturgical-calendar.md.
//
//   npm run liturgy:build            build, compare and write (fails without writing on any unexplained difference)
//   npm run liturgy:build -- --check compare and report only; write nothing
//
// For each civil date: when a transcribed USCCB calendar covers it, the transcription is the source of truth and
// the independent calculation (lib/liturgical-calendar.ts) is compared with it field by field. Every difference
// must be explained in content/liturgy/reconciliation.json; an unexplained difference stops the build. Dates
// with no USCCB calendar are calculated and marked provisional. Files are written to a temporary folder and moved
// into place only when the whole build succeeds, so the last good dataset is kept on failure.
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { calculateDay, addDays } from "../../lib/liturgical-calendar.ts";
import { sanctoral } from "../../content/liturgy/sanctoral-us.ts";
import { compareDay, normTitle } from "./compare.mjs";

const CHECK = process.argv.includes("--check");
const FIRST = 2025, LAST = 2031;
const OUT = process.argv.includes("--out") ? process.argv[process.argv.indexOf("--out") + 1] : "public/liturgy";
const QUIET = process.argv.includes("--quiet");
const BUILT = JSON.parse(readFileSync("content/liturgy/reconciliation.json", "utf8")).verifiedOn;
const sources = JSON.parse(readFileSync("content/liturgy/sources.json", "utf8")).calendars;
const notes = JSON.parse(readFileSync("content/liturgy/reconciliation.json", "utf8"));
const PROVINCES = ["Boston", "Hartford", "New York", "Omaha", "Philadelphia"];

const transcribed = new Map();
for (const s of sources) {
  const f = `content/liturgy/transcribed/ly${s.liturgicalYear}.json`;
  if (!existsSync(f)) { console.error(`✗ ${f} missing: run npm run liturgy:transcribe`); process.exit(1); }
  transcribed.set(s.liturgicalYear, JSON.parse(readFileSync(f, "utf8")));
}
const sourceFor = (iso) => {
  for (const t of transcribed.values()) if (iso >= t.start && iso <= t.end) return t;
  return null;
};

// Stable identifiers for printed titles: the calculator's own id when the titles agree, otherwise the sanctoral
// table or a reviewed alias (reconciliation.json "aliases"), so spelling differences never create new identities.
const titleIndex = new Map();
for (const e of sanctoral) titleIndex.set(normTitle(e.title), e.id);
for (const [title, id] of Object.entries(notes.aliases)) titleIndex.set(normTitle(title), id);
titleIndex.set("bvm", "bvm-saturday");
const idFor = (title, calc) => (calc && normTitle(calc.title) === normTitle(title) ? calc.id : titleIndex.get(normTitle(title)) ?? null);

const explained = (date, field) => notes.differences.find((n) => (n.dates ?? [n.date]).includes(date) && n.field === field);
const KIND = (c) => (c.kind === "observance" ? "observance" : "celebration");
const slimOptional = (o) => ({ id: o.id, title: o.title, colors: o.colors });
// Omitted celebrations carry their title and rank so pages can name the significant ones.
const MOVEABLE = { "immaculate-heart": ["The Immaculate Heart of the Blessed Virgin Mary", "memorial"], "mary-mother-of-the-church": ["The Blessed Virgin Mary, Mother of the Church", "memorial"], "day-of-prayer-unborn": ["Day of Prayer for the Legal Protection of Unborn Children", "observance"], "thanksgiving-day": ["Thanksgiving Day", "observance"] };
const omittedList = (ids) => ids.map((id) => { const e = sanctoral.find((s) => s.id === id); return { id, title: e?.title ?? MOVEABLE[id]?.[0] ?? id, rank: e?.rank ?? MOVEABLE[id]?.[1] ?? null }; });

function fromSource(iso, e, calc, regionCalc) {
  const c = regionCalc ?? calc;
  return {
    id: idFor(e.title, c.celebration),
    title: e.title,
    // The printed rank where the calendar prints one; otherwise the rank from the rules (Sundays, weekdays, the
    // Easter octave, All Souls), whose identity has already been matched.
    rank: e.rank ?? c.celebration.rank,
    kind: KIND(c.celebration),
    colors: e.colors,
    ...(e.colorAlternatives ? { colorChoice: true } : {}),
    optional: e.optional.map((t) => ({ id: idFor(t, c.optional.find((o) => normTitle(o.title) === normTitle(t))), title: t })),
    masses: e.masses.map((m) => ({ label: m.label, lectionary: m.lectionary, refs: m.refs.replace(/\s*\((?:\d[^()]*)\)/g, "").trim() || null })),
    usProper: e.usProper || undefined,
  };
}

const years = {};
const report = { built: BUILT, compared: 0, fields: {}, differences: [], unexplained: [], unresolvedDates: [], provisional: 0, bySource: {} };
for (let y = FIRST; y <= LAST; y++) {
  const days = [];
  for (let iso = `${y}-01-01`; iso <= `${y}-12-31`; iso = addDays(iso, 1)) {
    const calc = calculateDay(iso);
    const t = sourceFor(iso);
    const common = { date: iso, liturgicalYear: calc.liturgicalYear, season: calc.season, subdivision: calc.subdivision, week: calc.week, sundayCycle: calc.sundayCycle, weekdayCycle: calc.weekdayCycle };
    if (!t) {
      report.provisional++;
      const c = calc.celebration;
      days.push({
        ...common,
        status: "provisional",
        celebration: { id: c.id, title: c.title, rank: c.rank, kind: KIND(c), colors: c.colors, ...(c.colorChoice ? { colorChoice: true } : {}) },
        optional: calc.optional.map(slimOptional),
        ...(calc.transferredFrom ? { transferredFrom: calc.transferredFrom } : {}),
        ...(calc.omitted.length ? { omitted: omittedList(calc.omitted) } : {}),
        masses: calc.masses.map((m) => ({ label: m.label, lectionary: m.lectionary, refs: null })),
        obligation: calc.obligation,
        penance: calc.penance,
        ...(calc.regional ? { regional: Object.entries(calc.regional).map(([region, r]) => ({ region, provinces: region === "ascension-thursday" ? PROVINCES : null, celebration: { id: r.celebration.id, title: r.celebration.title, rank: r.celebration.rank, colors: r.celebration.colors }, masses: r.masses.map((m) => ({ label: m.label, lectionary: m.lectionary, refs: null })), obligation: r.obligation })) } : {}),
        source: null,
      });
      continue;
    }
    const rec = t.days[iso];
    report.compared++;
    const diffs = compareDay(iso, rec, calc);
    for (const d of diffs.fieldsChecked) report.fields[d] = (report.fields[d] ?? 0) + 1;
    const open = [];
    for (const d of diffs.differences) {
      const n = explained(iso, d.field);
      report.differences.push({ ...d, resolution: n?.resolution ?? "unexplained", note: n?.id ?? null });
      if (!n) { report.unexplained.push(d); open.push(d); } else if (n.resolution === "unresolved") open.push(d);
    }
    const baseRec = rec.base ?? rec.regional?.["ascension-sunday"];
    const regionalBase = rec.base ? null : calc.regional?.["ascension-sunday"];
    const entry = fromSource(iso, baseRec, calc, regionalBase);
    // Obligations: the rule (canon law and the USCCB norm) is applied, and checked against the calendar's markers
    // where it prints them; penance is rule-based (the calendars do not print it) and checked against a fixture.
    days.push({
      ...common,
      status: open.length ? "unresolved" : "matched",
      celebration: { id: entry.id, title: entry.title, rank: entry.rank, kind: entry.kind, colors: entry.colors, ...(entry.colorChoice ? { colorChoice: true } : {}), ...(entry.usProper ? { usProper: true } : {}) },
      optional: entry.optional,
      ...(calc.transferredFrom ? { transferredFrom: calc.transferredFrom } : {}),
      ...(calc.omitted.length ? { omitted: omittedList(calc.omitted) } : {}),
      masses: entry.masses,
      obligation: calc.obligation,
      penance: calc.penance,
      ...(rec.regional ? { regional: Object.entries(rec.regional).map(([region, e]) => {
        const r = fromSource(iso, e, calc, calc.regional?.[region]);
        return { region, provinces: region === "ascension-thursday" ? PROVINCES : null, celebration: { id: r.id, title: r.title, rank: r.rank, colors: r.colors }, optional: r.optional, masses: r.masses, obligation: calc.regional?.[region]?.obligation ?? { mass: "unresolved" } };
      }) } : {}),
      source: { liturgicalYear: t.source.liturgicalYear, page: baseRec.page },
      ...(open.length ? { unresolved: open.map((d) => d.field) } : {}),
    });
    if (open.length) report.unresolvedDates.push(iso);
    report.bySource[t.source.liturgicalYear] = (report.bySource[t.source.liturgicalYear] ?? 0) + 1;
  }
  years[y] = days;
}

// Structural guarantees: every civil date exactly once, in order.
for (const [y, days] of Object.entries(years)) {
  const n = (Number(y) % 4 === 0 && Number(y) % 100 !== 0) || Number(y) % 400 === 0 ? 366 : 365;
  if (days.length !== n || new Set(days.map((d) => d.date)).size !== n) { console.error(`✗ ${y}: ${days.length} entries, expected ${n}`); process.exitCode = 1; }
}

const byField = {};
for (const d of report.differences) byField[d.field] = (byField[d.field] ?? 0) + 1;
if (!QUIET) console.log(`compared ${report.compared} source-covered dates; ${report.differences.length} differences (${Object.entries(byField).map(([k, v]) => `${k} ${v}`).join(", ") || "none"}); ${report.unexplained.length} unexplained; ${report.unresolvedDates.length} unresolved dates; ${report.provisional} provisional dates`);
if (report.unexplained.length) {
  for (const d of report.unexplained.slice(0, Number(process.env.SHOW ?? 40))) console.log(`  ${d.date} ${d.field}${d.region ? ` [${d.region}]` : ""}: source ${JSON.stringify(d.source)} / calculated ${JSON.stringify(d.calculated)}`);
  console.error("✗ unexplained differences: investigate each against the PDF and record it in content/liturgy/reconciliation.json");
  process.exitCode = 1;
}
if (CHECK || process.exitCode) {
  if (!CHECK) console.error("Build failed: existing files in public/liturgy/ were left unchanged.");
} else {
  const tmp = `${OUT}.tmp-${process.pid}`;
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp, { recursive: true });
  const meta = {
    note: "Liturgical calendar for the dioceses of the United States (Roman Rite). Verified dates are transcribed from the USCCB annual calendars (facts only) and compared with an independent calculation; provisional dates are calculated and not confirmed. An automated match is not a review by a qualified liturgist, and nothing here is an ecclesiastical approval. Generated by scripts/liturgy/build-calendar.mjs.",
    built: BUILT,
    sources: sources.map((s) => ({ liturgicalYear: s.liturgicalYear, url: s.url, printings: s.printings, emendations: s.emendations, downloaded: s.downloaded, covers: [s.start, s.end] })),
    regions: { "ascension-thursday": "The ecclesiastical provinces of Boston, Hartford, New York, Omaha and Philadelphia keep the Ascension on Thursday (USCCB calendars 2025–2028).", "ascension-sunday": "All other ecclesiastical provinces of the United States transfer it to the Seventh Sunday of Easter." },
  };
  for (const [y, days] of Object.entries(years)) writeFileSync(`${tmp}/${y}.json`, JSON.stringify({ ...meta, year: Number(y), days }));
  mkdirSync(OUT, { recursive: true });
  for (const y of Object.keys(years)) renameSync(`${tmp}/${y}.json`, `${OUT}/${y}.json`);
  rmSync(tmp, { recursive: true, force: true });
  if (OUT === "public/liturgy") {
    writeFileSync("docs/evidence/dl1b-reconciliation.json", `${JSON.stringify({ ...report, unexplained: undefined }, null, 1)}\n`);
    // Review inventory for a qualified liturgical reviewer: one row per source-covered date, with the reasons a
    // row deserves attention first. Facts only, as in the annual files.
    const corr = JSON.parse(readFileSync("content/liturgy/corrections.json", "utf8")).corrections;
    const q = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const rows = [["date", "weekday", "source", "page", "celebration", "rank", "colors", "optional memorials", "lectionary", "obligation", "penance", "attention", "page in the app"].join(",")];
    for (const d of Object.values(years).flat().filter((d) => d.status !== "provisional")) {
      const flags = [
        d.transferredFrom && `transferred from ${d.transferredFrom}`,
        d.omitted?.length && `omitted: ${d.omitted.map((o) => o.id).join(" ")}`,
        d.regional && "regional Ascension",
        d.obligation.mass === "holy-day" || d.obligation.abrogated ? `holy day${d.obligation.abrogated ? " (obligation abrogated)" : ""}` : null,
        d.penance.fast || d.penance.abstinence === "required" ? "fast or abstinence" : null,
        d.optional.length > 1 && "several optional memorials",
        corr.some((c) => c.date === d.date) && "transcription corrected",
        report.differences.some((x) => x.date === d.date) && "calculator difference explained",
      ].filter(Boolean);
      const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(`${d.date}T00:00:00Z`).getUTCDay()];
      rows.push([d.date, wd, `LY${d.source.liturgicalYear}`, d.source.page, q(d.celebration.title), d.celebration.rank, d.celebration.colors.join("/"), q(d.optional.map((o) => o.title).join("; ")), q(d.masses.map((m) => `${m.label ? `${m.label}: ` : ""}${m.lectionary.join(", ")}`).join(" | ")), d.obligation.mass + (d.obligation.abrogated ? " (abrogated)" : ""), d.penance.fast ? "fast+abstinence" : d.penance.abstinence ?? "", q(flags.join("; ")), `/liturgical-calendar?date=${d.date}`].join(","));
    }
    writeFileSync("docs/evidence/dl1b-review-inventory.csv", `${rows.join("\n")}\n`);
  }
  if (!QUIET) console.log(`wrote ${Object.keys(years).length} files to ${OUT}/${OUT === "public/liturgy" ? " and docs/evidence/dl1b-reconciliation.json" : ""}`);
}
