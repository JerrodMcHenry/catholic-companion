// Checks a static export (out/) before upload to Cloudflare Pages (F5B):
//  1. capacity against the Pages Free limits verified 2026-12-01 (20,000 files, 25 MiB per file);
//  2. _headers present, within 100 rules and 2,000 characters per line, and applied to every page;
//  3. parish data present (public/parishes/ is not in Git) and matching its manifest;
//  4. every internal link and in-page anchor in the exported HTML resolves;
//  5. search privacy (D3): no exported page carries a search field that would put words in the address.
// Usage: node scripts/export/verify.mjs [dir=out]
import fs from "node:fs";
import path from "node:path";
import { headersFor, parseHeaders } from "./headers.mjs";

const root = path.resolve(process.argv[2] ?? "out");
const LIMIT_FILES = 20_000, LIMIT_FILE_BYTES = 25 * 1024 * 1024, LIMIT_RULES = 100, LIMIT_LINE = 2_000;
const problems = [];
const fail = (m) => problems.push(m);

const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else files.push(f); } })(root);
const sizes = files.map((f) => [f, fs.statSync(f).size]).sort((a, b) => b[1] - a[1]);
const total = sizes.reduce((s, [, n]) => s + n, 0);
const rel = (f) => "/" + path.relative(root, f).split(path.sep).join("/");
const parishFiles = files.filter((f) => rel(f).startsWith("/parishes/")).length;
console.log(`Files: ${files.length} of ${LIMIT_FILES} (${((files.length / LIMIT_FILES) * 100).toFixed(1)}%), parish data ${parishFiles}`);
console.log(`Total: ${(total / 1e6).toFixed(1)} MB; largest: ${rel(sizes[0][0])} ${(sizes[0][1] / 1e6).toFixed(2)} MB`);
if (files.length > LIMIT_FILES) fail(`too many files: ${files.length}`);
for (const [f, n] of sizes) if (n > LIMIT_FILE_BYTES) fail(`file over 25 MiB: ${rel(f)}`);

// 2. Headers.
const hf = path.join(root, "_headers");
let rules = [];
if (!fs.existsSync(hf)) fail("out/_headers is missing");
else {
  const text = fs.readFileSync(hf, "utf8");
  rules = parseHeaders(text);
  if (rules.length > LIMIT_RULES) fail(`_headers has ${rules.length} rules (limit ${LIMIT_RULES})`);
  for (const l of text.split("\n")) if (l.length > LIMIT_LINE) fail(`_headers line over ${LIMIT_LINE} characters`);
  const need = ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy"];
  for (const p of ["/", "/search", "/find-a-parish", "/_next/static/x.js", "/parishes/manifest.json"]) {
    const h = headersFor(rules, p);
    for (const n of need) if (!h[n]) fail(`${p} lacks ${n}`);
    if (Object.values(h).some((v) => /,\s*public/.test(v) && /max-age=.*max-age=/.test(v))) fail(`${p} has a joined Cache-Control`);
  }
  console.log(`_headers: ${rules.length} rules`);
}

// 3. Parish data.
const mf = path.join(root, "parishes", "manifest.json");
if (!fs.existsSync(mf)) fail("parish data missing: out/parishes/manifest.json (run the parish build into public/parishes first)");
else {
  const m = JSON.parse(fs.readFileSync(mf, "utf8"));
  const dir = path.join(root, "parishes", m.path ?? "");
  if (!m.path || !fs.existsSync(dir)) fail(`parish manifest points to a missing folder: ${m.path}`);
  else console.log(`Parish data: ${m.path} (${fs.readdirSync(dir).length} cells)`);
}

// 4. Links and anchors. Pages serve /a/b from a/b.html or a/b/index.html.
const html = files.filter((f) => f.endsWith(".html"));
const pageOf = (p) => [p, `${p}.html`, path.join(p, "index.html")].map((t) => path.join(root, t)).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
const idsCache = new Map();
const ids = (f) => { if (!idsCache.has(f)) idsCache.set(f, new Set([...fs.readFileSync(f, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return idsCache.get(f); };
let links = 0, anchors = 0;
const missingAnchors = new Map();
for (const f of html) {
  const body = fs.readFileSync(f, "utf8");
  for (const [, href] of body.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    if (href.startsWith("//")) continue;
    const u = new URL(href.replaceAll("&amp;", "&"), "http://x" + rel(f).replace(/(index)?\.html$/, ""));
    const target = href.startsWith("#") ? f : pageOf(decodeURIComponent(u.pathname));
    links++;
    if (!target) { fail(`broken link ${href} in ${rel(f)}`); continue; }
    if (u.hash.length > 1 && target.endsWith(".html")) {
      anchors++;
      const id = decodeURIComponent(u.hash.slice(1));
      if (!ids(target).has(id)) { const k = `${rel(target)}#${id}`; missingAnchors.set(k, (missingAnchors.get(k) ?? 0) + 1); }
    }
  }
  // 5. D3: no field named "q" (or any named search field) that a plain form submission would put in the address.
  for (const [tag] of body.matchAll(/<input\b[^>]*>/g)) if (/type="search"/.test(tag) && /\sname="/.test(tag)) fail(`named search field in ${rel(f)}: ${tag.slice(0, 80)}`);
  if (/["'(]\/search\?q=/.test(body)) fail(`an internal /search?q= link appears in ${rel(f)}`);
}
console.log(`Internal links: ${links} checked in ${html.length} pages; anchors: ${anchors}, of which ${missingAnchors.size} distinct targets are not in the static HTML`);
const ANCHOR_ALLOW = /^\/bible-study\.html#study-/; // Study anchors are rendered in the browser from /bible-study/*.json (verified in DL6C).
// A Biblical Connections stop is rendered in the browser once its theme is chosen; every stop id linked as a next step is
// checked against the content by check:bible-explorer, and the interaction tests open one.
const STOP_ALLOW = /^\/learn\/bible\/connections\.html#[a-z]+-stop-\d+$/;
// Likewise a milestone of a belief in the Church History Explorer, and the popes of a period (a filter, not an element);
// check:church-explorer checks every such link against the content.
const CH_ALLOW = /^\/learn\/church-explorer\/(beliefs\.html#[a-z-]+-m-\d+|popes\.html#period-\d+)$/;
// And a step of a Connected Faith Journey (#eucharist-living); check:faith-journeys checks every such link.
const FJ_ALLOW = /^\/learn\/faith-journeys\.html#[a-z-]+$/;
for (const [k, n] of missingAnchors) if (!ANCHOR_ALLOW.test(k) && !STOP_ALLOW.test(k) && !CH_ALLOW.test(k) && !FJ_ALLOW.test(k)) fail(`missing anchor ${k} (${n} links)`);
const allowed = [...missingAnchors.keys()].filter((k) => ANCHOR_ALLOW.test(k)).length;
if (allowed) console.log(`  ${allowed} Bible Study anchors are client-rendered (checked by check:bible-study and in the browser)`);
const stops = [...missingAnchors.keys()].filter((k) => STOP_ALLOW.test(k)).length;
if (stops) console.log(`  ${stops} Biblical Connections stop anchors are client-rendered (checked by check:bible-explorer and in the browser)`);
const chAnchors = [...missingAnchors.keys()].filter((k) => CH_ALLOW.test(k)).length;
if (chAnchors) console.log(`  ${chAnchors} Church History Explorer anchors are client-rendered (checked by check:church-explorer and in the browser)`);
const fjAnchors = [...missingAnchors.keys()].filter((k) => FJ_ALLOW.test(k)).length;
if (fjAnchors) console.log(`  ${fjAnchors} Connected Faith Journeys anchors are client-rendered (checked by check:faith-journeys and in the browser)`);

if (problems.length) { console.error(`\n${problems.length} problem(s):\n- ` + problems.slice(0, 60).join("\n- ")); process.exit(1); }
console.log("\nExport verified.");
