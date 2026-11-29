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
