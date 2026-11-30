// Liturgical Bible Study content check (DL6B). npm run check:bible-study
// Identity: every study's readings equal the USCCB-verified calendar's readings on every verified date that uses its
// Lectionary set; ids are unique; a Lectionary number is split by year only where its readings differ by year.
// Coverage: every in-scope celebration in 2025–2031 (batch 1: Advent Sundays and the Christmas Time celebrations) maps to
// exactly one study, or to a listed exclusion. Resources: commentary is verified and recorded, never held; general and
// paid resources are registry items with the right access. Copyright: references only, short quotations only.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const B = await import(`${R}/content/bible-study.ts`);
const C = await import(`${R}/content/index.ts`);
const held = JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings;
const heldIds = new Set(held.map((h) => h.id));
const heldUrls = new Set(held.map((h) => h.url).filter(Boolean));
const evidence = readFileSync(`${R}/docs/evidence/dl6b-bible-study.md`, "utf8");
const studies = B.bibleStudies;

// Calendar occurrences in scope (batch 1).
const scope = new Set(["christmas", "holy-family", "mary-mother-of-god", "epiphany", "baptism-of-the-lord"]);
const occurrences = [];
for (let y = 2025; y <= 2031; y++) {
  for (const d of JSON.parse(readFileSync(`${R}/public/liturgy/${y}.json`, "utf8")).days) {
    const sunday = new Date(`${d.date}T12:00:00Z`).getUTCDay() === 0;
    const inScope = (d.season === "advent" && sunday) || scope.has(d.celebration.id);
    if (!inScope || d.regional) continue;
    for (const m of d.masses) occurrences.push({ date: d.date, status: d.status, cycle: d.sundayCycle, celebration: d.celebration.id, label: m.label, lect: m.lectionary, refs: m.refs });
  }
}
const matches = (s, o) => o.lect.includes(s.lectionary) && (!s.cycle || s.cycle === o.cycle) && (!s.mass || s.mass === o.label);

// Identity
ok(new Set(studies.map((s) => s.id)).size === studies.length, "study ids are unique");
for (const s of studies) {
  ok(/^L\d+(-[ABC])?$/.test(s.id) && s.id === `L${s.lectionary}${s.cycle && /-/.test(s.id) ? `-${s.cycle}` : ""}`, `${s.id}: id is L + Lectionary number (+ year only where needed)`);
  ok(["advent", "christmas"].includes(s.season), `${s.id}: season`);
  const v = occurrences.find((o) => o.date === s.verifiedOn && matches(s, o));
  ok(v && v.status === "matched", `${s.id}: verifiedOn ${s.verifiedOn} is a USCCB-verified date with this set`);
  ok(v && v.refs === s.readings, `${s.id}: readings differ from the verified calendar (${v?.refs})`);
  ok(v && v.celebration === s.celebration, `${s.id}: celebration ${s.celebration} does not match the calendar`);
  for (const o of occurrences.filter((o) => matches(s, o) && o.status === "matched")) ok(o.refs === s.readings, `${s.id}: verified date ${o.date} has different readings (${o.refs})`);
  // The study's Gospel book and chapter are those of the first Gospel option in the readings.
  const g = s.readings.split("/").pop().match(/^(Mt|Mk|Lk|Jn) (\d+):/);
  ok(g && { Mt: "matthew", Mk: "mark", Lk: "luke", Jn: "john" }[g[1]] === s.gospel.book && Number(g[2]) === s.gospel.chapter, `${s.id}: Gospel ${s.gospel.book} ${s.gospel.chapter} does not match the readings`);
  ok(/^https:\/\/isidore\.co\/aquinas\/english\/CA(Matthew|Mark|Luke|John)\.htm#\d+$/.test(B.catenaUrl(s.gospel)), `${s.id}: Catena link`);
  if (/ or, (for|in) Year/.test(s.readings)) ok(s.note && /alternative/.test(s.note), `${s.id}: alternative readings must be explained in the note`);
  if (/(Mt|Lk|Jn|Mk) [\d:, -]+ or \d/.test(s.readings)) ok(s.note, `${s.id}: a longer and shorter form must be explained in the note`);
}
// A Lectionary number shared by all years only where its verified readings are the same in every year.
const lects = new Set(studies.map((s) => s.lectionary));
for (const l of lects) {
  const refsByCycle = new Map();
  for (const o of occurrences.filter((o) => o.lect.includes(l) && o.status === "matched")) refsByCycle.set(o.cycle, o.refs);
  const differs = new Set(refsByCycle.values()).size > 1;
  const forL = studies.filter((s) => s.lectionary === l);
  if (differs) ok(forL.every((s) => s.cycle) && new Set(forL.map((s) => s.cycle)).size === refsByCycle.size, `Lectionary ${l}: readings differ by year, so it needs one study per year`);
  else ok(forL.length === 1 || forL.every((s) => s.mass), `Lectionary ${l}: the same readings every year should have one study`);
}

// Coverage
const excluded = new Set(B.notStudied.map((n) => n.lectionary));
let verified = 0, provisional = 0;
for (const o of occurrences) {
  if (o.lect.some((l) => excluded.has(l))) continue;
  const hits = studies.filter((s) => matches(s, o));
  ok(hits.length === 1, `${o.date} ${o.celebration} ${o.label ?? ""} (Lectionary ${o.lect.join("/")}, Year ${o.cycle}): ${hits.length} studies`);
  if (o.status === "matched") verified++; else provisional++;
}
for (const n of B.notStudied) ok(!occurrences.some((o) => o.lect.includes(n.lectionary)), `excluded Lectionary ${n.lectionary} must not occur in the U.S. calendar`);
ok(studies.filter((s) => s.season === "advent").length === 12, "Advent: 4 Sundays × 3 years");
for (const c of ["A", "B", "C"]) for (const w of [1, 2, 3, 4]) ok(studies.some((s) => s.celebration === `advent-${w}` && s.cycle === c), `Advent ${w}, Year ${c}`);
for (const m of ["Vigil", "Night", "Dawn", "Day"]) ok(studies.some((s) => s.celebration === "christmas" && s.mass === m), `Christmas ${m} Mass`);

// Resources and references
const slugs = new Set(C.topics.map((t) => t.slug));
let words = 0;
const wc = (t) => t.split(/\s+/).filter(Boolean).length;
for (const s of studies) {
  for (const t of s.topics) ok(slugs.has(t), `${s.id}: topic ${t}`);
  ok(s.catechism.length >= 1 && s.catechism.every((c) => /^https:\/\/www\.vatican\.va\/archive\/ENG0015\/__P[0-9A-Z]+\.HTM$/.test(c.url) && evidence.includes(c.url.match(/__P[0-9A-Z]+/)[0])), `${s.id}: Catechism links verified and recorded`);
  for (const l of s.commentary) {
    ok(/^https:\/\/(stpaulcenter\.com|www\.wordonfire\.org)\//.test(l.href), `${s.id}: commentary host ${l.href}`);
    ok(evidence.includes(l.href), `${s.id}: ${l.href} verification recorded`);
    ok(!heldUrls.has(l.href), `${s.id}: ${l.href} is held`);
  }
  ok(new Set(s.commentary.map((l) => l.href)).size === s.commentary.length, `${s.id}: no duplicate links`);
  ok(wc(s.theme) <= 60 && wc(s.question) <= 25 && wc(s.live) <= 25, `${s.id}: original text stays concise`);
  for (const q of `${s.theme} ${s.question} ${s.live}`.match(/“[^”]+”/g) ?? []) ok(wc(q) <= 15, `${s.id}: quotation too long: ${q}`);
  words += wc(s.theme) + wc(s.question) + wc(s.live) + (s.note ? wc(s.note) : 0);
}
for (const v of Object.values(B.studySeasons)) words += wc(v.intro) + v.questions.reduce((n, q) => n + wc(q), 0);
const resourceIds = new Set(C.resources.map((r) => r.id));
for (const id of [...B.studyGeneral.free, ...B.studyGeneral.paid]) { ok(resourceIds.has(id), `general resource ${id} exists`); ok(!heldIds.has(id), `${id} is held`); }
for (const id of B.studyGeneral.paid) ok(C.resources.find((r) => r.id === id)?.access, `${id}: paid resources carry their access label`);
for (const id of B.studyGeneral.free) ok(!C.resources.find((r) => r.id === id)?.access, `${id}: free resources must be free`);
ok(!JSON.stringify(studies).match(/In the beginning was the Word, and the Word was with God/), "no Scripture text is reproduced");

// Not yet built (DL6C): no route, no search entries.
ok(!existsSync(`${R}/app/bible-study`), "the Bible Study interface is not built in DL6B");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
ok(!searchEntries().some((e) => e.href.startsWith("/bible-study")), "no Bible Study search entries yet");

console.log(`Bible Study batch 1: ${studies.length} studies; ${verified} verified and ${provisional} provisional calendar occurrences covered; ${studies.reduce((n, s) => n + s.commentary.length, 0)} verified commentary links; about ${words} original words`);
console.log(problems.length ? problems.join("\n") : "Bible Study checks passed");
console.log(`${checks - problems.length}/${checks} Bible Study checks passed`);
if (problems.length) process.exit(1);
