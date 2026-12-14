// Held recordings (docs/evidence/held-recordings.json) must not reach anyone: not the resource registry, any topic
// or tradition page's lists, the saint collections, search, Saved items, or any generated public file. Complements
// lib/held.test.ts (which scans source files). Run after `npm run build`: npm run check:held
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const held = JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings;
const C = await import(`${R}/content/index.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const ids = new Set(held.map((h) => h.id));
const vids = held.map((h) => h.youtubeId).filter(Boolean);
const isHeld = (s = "") => ids.has(s) || vids.some((v) => s.includes(v)) || held.some((h) => s === h.url);
const problems = [];
const ytIds = new Set(held.map((h) => h.youtubeId));
if (ytIds.size !== held.length || ids.size !== held.length) problems.push("held list has duplicate ids or videos");
for (const r of C.resources) if (isHeld(r.id) || isHeld(r.url)) problems.push(`registry: ${r.id}`);
for (const t of C.topics) for (const id of [...(t.resources ?? []), ...(t.guides ?? []), ...(t.teaching.documents ?? [])]) if (isHeld(id)) problems.push(`topic ${t.slug}: ${id}`);
for (const t of C.traditions) for (const id of [...(t.resources ?? []), ...(t.sources ?? [])]) if (isHeld(id)) problems.push(`tradition ${t.slug}: ${id}`);
for (const c of C.saintCollections) for (const s of C.collectionSlugs(c)) for (const id of C.getTopic(s).resources ?? []) if (isHeld(id)) problems.push(`collection ${c.id}: ${id}`);
const entries = searchEntries();
for (const e of entries) if (isHeld(e.href)) problems.push(`search: ${e.href}`);
for (const [key, item] of Object.entries(C.savableItems())) if (isHeld(key.replace(/^resource:/, "")) || isHeld(item.href)) problems.push(`saved: ${key}`);
// The review rule (docs/evidence/multimedia.md, retroactive standards audit): a recording that is only source-verified
// (Level 1) is held if its title shows (a) debate or rebuttal framing, (b) a subject that is mainly another religion
// or tradition, (c) demons or the devil, or (d) a testimony about a former religion or worldview. A title screen
// cannot judge content, so a flagged recording must either be held or be listed below as judged and kept.
const screen = {
  a: /\b(rebut\w*|refut\w*|debate[sd]?|vs\.?|versus|debunk\w*|destroy\w*|wrong about)\b/i,
  b: /\b(protestant\w*|orthodoxy|eastern orthodox|evangelicals?|luther\w*|calvin\w*|anglican\w*|baptists?|muslims?|islam\w*|qur'?an|judaism|mormon\w*|latter-day|jehovah\w*|atheis\w*|hindu\w*|buddhis\w*|sola (?:scriptura|fide)|your religion|other religions?)\b/i,
  c: /\b(demons?|demonic|devil\w*|satan\w*|exorcis\w*|possession|occult|ouija)\b/i,
  d: /\b(testimony|conversion story|journey home|why i (?:became|left|am|'m))\b/i,
};
const judgedAndKept = new Set([
  // Ordinary teaching kept in the retroactive audit or since ("vs." between two kinds of sin; Jewish roots; history).
  "video-akin-john-6-63", "video-schmitz-faith-vs-works", "video-ascension-mortal-venial", "yale-rlst152-lecture-4",
  "st-yale-nt-16", "video-schmitz-christianity-different", "video-pitre-jewish-roots-eucharist",
  "vid-the-evangelical-power-of-the-nicene-creed", // "evangelical" in the sense of evangelization
]);
for (const r of C.resources) {
  if (!["video", "podcast"].includes(r.type) || (r.review && r.review !== "supplementary") || judgedAndKept.has(r.id)) continue;
  const rules = Object.entries(screen).filter(([, re]) => re.test(r.title)).map(([k]) => k);
  if (rules.length) problems.push(`review rule (${rules.join(", ")}): ${r.id} "${r.title}" is only source-verified; hold it, or review it and list it as judged and kept`);
}
// Every recording carries a review label, so readers can tell source-verified from content-reviewed recordings.
for (const r of C.resources) if (["video", "podcast"].includes(r.type) && !r.review) problems.push(`no review label: ${r.id}`);

// Generated public files: prerendered pages and their data, plus static assets.
let files = 0;
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = `${d}/${n}`;
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|rsc|json|js|txt|body|meta)$/.test(n)) {
      files++;
      const t = readFileSync(p, "utf8");
      for (const h of held) if (t.includes(`"${h.id}"`) || (h.youtubeId && t.includes(`v=${h.youtubeId}`))) problems.push(`built ${p.replace(R, "")}: ${h.id}`);
    }
  }
};
for (const d of [`${R}/.next/server/app`, `${R}/.next/static`, `${R}/out`]) if (existsSync(d)) walk(d);
if (!files) console.log("(no build found: run `npm run build` to check generated files)");
console.log(problems.length ? problems.join("\n") : "no held recording found");
console.log(`${held.length} held recordings checked against the registry, topic and tradition lists, ${C.saintCollections.length} collections, ${entries.length} search entries, Saved items and ${files} generated files: ${problems.length} problems`);
if (problems.length) process.exit(1);
