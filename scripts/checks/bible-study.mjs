// Liturgical Bible Study content check (DL6B). npm run check:bible-study
// Inventory: the studies are exactly the intended three-year set of Sunday and Sunday-replacing reading sets (built
// here from the Lectionary numbering, independently of the dates in 2025–2031), plus the Triduum.
// Identity: every study's readings equal the USCCB-verified calendar's readings on every verified date that uses its
// set; a Lectionary number is split by year only where its readings differ by year; the 13 sets without a verified
// date cite a dated USCCB page or the published Lectionary tables. Coverage: every in-scope Mass in 2025–2031 maps to
// exactly one study, and every alternative set it offers (Year A scrutiny readings, Easter's other Gospels) has one.
// Resources: commentary verified and recorded, never held; general and paid resources labelled. Copyright: references
// only, short quotations only. Architecture: data only; no route, search entry or bundle uses it yet.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const B = await import(`${R}/content/bible-study/index.ts`);
const C = await import(`${R}/content/index.ts`);
const held = JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings;
const heldIds = new Set(held.map((h) => h.id));
const heldUrls = new Set(held.map((h) => h.url).filter(Boolean));
const evidence = readFileSync(`${R}/docs/evidence/dl6b-bible-study.md`, "utf8");
const studies = B.bibleStudies;
const byId = new Map(studies.map((s) => [s.id, s]));

// 1. Intended inventory (independent of the calendar dates).
const split = new Set(["17", "21", "38", "41", "42", "58", "63", "614"]);
const intended = [];
const add = (n) => (split.has(String(n)) ? ["A", "B", "C"].forEach((c) => intended.push(`L${n}-${c}`)) : intended.push(`L${n}`));
for (let n = 1; n <= 18; n++) add(n);
add(20); add(21);
for (let n = 22; n <= 36; n++) add(n);
for (const n of [38, 39, 40, 41, 42]) add(n);
for (let n = 43; n <= 169; n++) if (n !== 163) add(n);
for (const n of [524, 586, 587, 590, 591, 614, 621, 622, 638, 667, 668, 671]) add(n);
ok(new Set(studies.map((s) => s.id)).size === studies.length, "study ids are unique");
for (const id of intended) ok(byId.has(id), `missing study ${id}`);
for (const s of studies) ok(intended.includes(s.id), `unexpected study ${s.id}`);
ok(studies.length === intended.length, `${studies.length} studies, ${intended.length} intended`);
ok(!byId.has("L19") && B.notStudied.some((n) => n.lectionary === "19"), "Lectionary 19 is excluded with its reason");

// 2. Calendar occurrences in scope (all supported dates, including regional Ascension days).
const scope = new Set(["christmas", "mary-mother-of-god", "epiphany", "baptism-of-the-lord", "holy-thursday", "good-friday", "holy-saturday", "easter", "ascension", "pentecost", "trinity", "corpus-christi", "christ-the-king", "presentation-of-the-lord", "nativity-of-john-the-baptist", "peter-and-paul", "transfiguration", "assumption", "exaltation-of-the-cross", "all-saints", "all-souls", "dedication-lateran"]);
const occurrences = [];
for (let y = 2025; y <= 2031; y++) {
  for (const d of JSON.parse(readFileSync(`${R}/public/liturgy/${y}.json`, "utf8")).days) {
    const sunday = new Date(`${d.date}T12:00:00Z`).getUTCDay() === 0;
    const alts = d.regional ? d.regional.map((r) => ({ c: r.celebration, masses: r.masses, region: r.region })) : [{ c: d.celebration, masses: d.masses, region: null }];
    for (const a of alts) {
      if (!sunday && !scope.has(a.c.id)) continue;
      if (a.c.id === "holy-saturday" && !a.masses.some((m) => m.label === "Easter Vigil")) continue;
      for (const m of a.masses) {
        if (m.label === "Chrism Mass") continue;
        occurrences.push({ date: d.date, status: d.status, cycle: d.sundayCycle, celebration: a.c.id, label: m.label, lect: m.lectionary.filter(Boolean), refs: m.refs, region: a.region });
      }
    }
  }
}
const primary = (o) => (o.label === "Extended Vigil" ? "62" : o.lect.includes("38") ? "38" : o.lect.includes("668") ? "668" : o.lect[0]);
const matches = (s, o) => primary(o) === s.lectionary && (!s.cycle || !split.has(s.lectionary) || s.cycle === o.cycle) && (!s.mass || s.mass === o.label || (s.lectionary === "62" && o.label === "Extended Vigil"));
const gospelOf = (refs) => {
  const own = refs.split(" or, for Year A")[0].split("/");
  for (const p of own.reverse()) { const m = p.trim().match(/^(Mt|Mk|Lk|Jn) (\d+):/); if (m) return { book: { Mt: "matthew", Mk: "mark", Lk: "luke", Jn: "john" }[m[1]], chapter: Number(m[2]) }; }
  return null;
};

// 3. Identity and reading accuracy.
for (const s of studies) {
  ok(/^L\d+(-[ABC])?$/.test(s.id) && s.id === `L${s.lectionary}${split.has(s.lectionary) ? `-${s.cycle}` : ""}`, `${s.id}: id is L + Lectionary number (+ year only where the readings differ by year)`);
  ok(["advent", "christmas", "lent", "triduum", "easter", "ordinary"].includes(s.season), `${s.id}: season`);
  const verified = occurrences.filter((o) => matches(s, o) && o.status === "matched" && o.label !== "Extended Vigil");
  if (!s.readingsSource) {
    const v = verified.find((o) => o.date === s.verifiedOn);
    ok(v, `${s.id}: verifiedOn ${s.verifiedOn} is a USCCB-verified date with this set`);
    ok(v && v.refs === s.readings, `${s.id}: readings differ from the verified calendar (${v?.refs})`);
    ok(v && v.celebration === s.celebration, `${s.id}: celebration ${s.celebration} does not match the calendar (${v?.celebration})`);
  } else {
    ok(verified.length === 0, `${s.id}: has a verified calendar date, so it must cite it rather than an outside source`);
    ok(s.readingsSource.kind === "usccb-page" ? s.readingsSource.href.endsWith(`${s.verifiedOn.slice(5, 7)}${s.verifiedOn.slice(8, 10)}${s.verifiedOn.slice(2, 4)}.cfm`) : s.verifiedOn === null && /catholic-resources\.org\/Lectionary\/1998USL-Ordinary[ABC]\.htm$/.test(s.readingsSource.href), `${s.id}: readings source`);
    ok(evidence.includes(s.readingsSource.href) && evidence.includes(s.readings), `${s.id}: outside verification recorded in the evidence`);
  }
  for (const o of verified) ok(o.refs === s.readings, `${s.id}: verified date ${o.date} has different readings (${o.refs})`);
  const g = gospelOf(s.readings);
  ok(s.lectionary === "668" ? s.gospel === null : g && s.gospel && g.book === s.gospel.book && g.chapter === s.gospel.chapter, `${s.id}: Gospel does not match the readings`);
  if (s.gospel) ok(/^https:\/\/isidore\.co\/aquinas\/english\/CA(Matthew|Mark|Luke|John)\.htm#\d+$/.test(B.catenaUrl(s.gospel)), `${s.id}: Catena link`);
  if (/ or, (for|in) Year|or, at an afternoon/.test(s.readings)) ok(s.note, `${s.id}: alternative readings must be explained in the note`);
  if (/ or, for Year A/.test(s.readings)) ok(/Year A/.test(s.note ?? ""), `${s.id}: the Year A scrutiny alternative must be named`);
}
for (const id of ["L28", "L31", "L34"]) ok(/scrutiny/.test(byId.get(id)?.note ?? ""), `${id}: note that these readings are used with the scrutinies`);
for (const id of ["L38-A", "L38-B", "L38-C", "L40"]) ok(byId.get(id).catechism.some((c) => c.paragraphs === "597–598"), `${id}: Passion study cites CCC 597–598 (responsibility for Christ's death)`);
for (const id of ["L58-A", "L58-B", "L58-C", "L59", "L60", "L61"]) ok(/provinces|Ascension/.test(byId.get(id).note ?? ""), `${id}: regional Ascension practice noted`);
// Split rule: one study per year exactly where the verified readings differ by year.
for (const l of new Set(studies.map((s) => s.lectionary))) {
  const refs = new Map();
  for (const o of occurrences.filter((o) => primary(o) === l && o.status === "matched" && o.label !== "Extended Vigil")) refs.set(`${o.cycle}|${o.label ?? ""}`, o.refs);
  const byCycle = new Map(); for (const [k, v] of refs) { const c = k.split("|")[0]; byCycle.set(c, [...(byCycle.get(c) ?? []), v]); }
  const differs = new Set([...byCycle.values()].map((v) => v.join("#"))).size > 1;
  ok(differs === split.has(l), `Lectionary ${l}: ${differs ? "readings differ by year but it is not split" : "split by year but the readings are the same"}`);
}

// 4. Coverage of every in-scope Mass, and of every alternative set it offers.
const excluded = new Set(B.notStudied.map((n) => n.lectionary));
let verifiedCount = 0, provisionalCount = 0;
for (const o of occurrences) {
  if (excluded.has(primary(o))) continue;
  const hits = studies.filter((s) => matches(s, o));
  ok(hits.length === 1, `${o.date} ${o.celebration} ${o.label ?? ""} (Lectionary ${o.lect.join("/")}, Year ${o.cycle}): ${hits.length} studies`);
  // Palm Sunday: Lectionary 37 (the procession Gospel) belongs to the Palm Sunday study (38).
  for (const alt of o.lect.filter((l) => l !== primary(o) && primary(o) !== "668" && !(primary(o) === "38" && l === "37"))) ok(studies.some((s) => s.lectionary === alt), `${o.date}: alternative set Lectionary ${alt} has no study`);
  if (o.status === "matched") verifiedCount++; else provisionalCount++;
}
for (const n of B.notStudied) if (n.lectionary === "19") ok(!occurrences.some((o) => o.lect.includes("19")), "Lectionary 19 never occurs in the U.S. calendar");

// 5. Resources, references and original text.
const slugs = new Set(C.topics.map((t) => t.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const wc = (t) => t.split(/\s+/).filter(Boolean).length;
let words = 0, written = 0, video = 0;
for (const s of studies) {
  ok(s.topics.length >= 1 && s.topics.every((t) => slugs.has(t)), `${s.id}: topics ${s.topics.filter((t) => !slugs.has(t))}`);
  ok(s.catechism.length >= 1 && s.catechism.every((c) => /^https:\/\/www\.vatican\.va\/archive\/ENG0015\/__P[0-9A-Z]+\.HTM$/.test(c.url) && evidence.includes(`${c.url.match(/__P[0-9A-Z]+/)[0]}: ${c.paragraphs}`)), `${s.id}: Catechism links verified and recorded`);
  for (const l of s.commentary) {
    ok(/^https:\/\/(stpaulcenter\.com|www\.wordonfire\.org)\//.test(l.href), `${s.id}: commentary host ${l.href}`);
    ok(evidence.includes(l.href), `${s.id}: ${l.href} verification recorded`);
    ok(!heldUrls.has(l.href), `${s.id}: ${l.href} is held`);
  }
  ok(new Set(s.commentary.map((l) => l.href)).size === s.commentary.length, `${s.id}: no duplicate links`);
  ok(wc(s.theme) <= 65 && wc(s.question) <= 25 && wc(s.live) <= 25, `${s.id}: original text stays concise`);
  for (const q of `${s.theme} ${s.question} ${s.live}`.match(/“[^”]+”/g) ?? []) ok(wc(q) <= 15, `${s.id}: quotation too long: ${q}`);
  words += wc(s.theme) + wc(s.question) + wc(s.live) + (s.note ? wc(s.note) : 0);
  if (s.commentary.some((l) => l.kind === "written")) written++;
  if (s.commentary.some((l) => l.kind === "video")) video++;
}
for (const v of Object.values(B.studySeasons)) words += wc(v.intro) + v.questions.reduce((n, q) => n + wc(q), 0);
ok(Object.keys(B.studySeasons).sort().join() === "advent,christmas,easter,lent,ordinary,triduum", "shared material for every season");
for (const id of [...B.studyGeneral.free, ...B.studyGeneral.paid]) { ok(resourceIds.has(id), `general resource ${id} exists`); ok(!heldIds.has(id), `${id} is held`); }
for (const id of B.studyGeneral.paid) ok(C.resources.find((r) => r.id === id)?.access, `${id}: paid resources carry their access label`);
for (const id of B.studyGeneral.free) ok(!C.resources.find((r) => r.id === id)?.access, `${id}: free resources must be free`);
ok(!JSON.stringify(studies).match(/In the beginning was the Word, and the Word was with God/), "no Scripture text is reproduced");

// 6. Architecture: data only (DL6C builds the interface).
ok(!existsSync(`${R}/app/bible-study`), "the Bible Study interface is not built yet");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
ok(!searchEntries().some((e) => e.href.startsWith("/bible-study")), "no Bible Study search entries yet");
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(`${d}/${n}`).isDirectory() ? walk(`${d}/${n}`) : /\.(tsx?)$/.test(n) ? [`${d}/${n}`] : []));
for (const f of [...walk(`${R}/app`), ...walk(`${R}/components`), ...walk(`${R}/lib`)]) ok(!/bible-study/.test(readFileSync(f, "utf8")), `${f.replace(R, "")} imports the study data (no bundle growth before DL6C)`);

const bySeason = {};
for (const s of studies) bySeason[s.season] = (bySeason[s.season] ?? 0) + 1;
console.log(`Bible Study: ${studies.length} studies (${Object.entries(bySeason).map(([k, v]) => `${k} ${v}`).join(", ")}); ${verifiedCount} verified and ${provisionalCount} provisional calendar Masses covered; direct written commentary for ${written}, video for ${video}; about ${words} original words`);
console.log(problems.length ? problems.slice(0, 40).join("\n") : "Bible Study checks passed");
console.log(`${checks - problems.length}/${checks} Bible Study checks passed`);
if (problems.length) process.exit(1);
