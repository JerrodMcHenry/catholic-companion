// Unauthorized-access check for a protected deployment (F5B). Run it from a machine with NO Cloudflare Access
// session, against every hostname: the production *.pages.dev address, a deployment-specific
// <hash>.<project>.pages.dev address, a branch preview, and any custom domain.
// Every request must be refused (401/403) or redirected to Cloudflare Access; a 200 with content is a failure.
// Paths come from the local export, so pages, data files, scripts, parish cells and the search index are all tried.
// Usage: node scripts/export/check-access.mjs https://<project>.pages.dev [https://<hash>.<project>.pages.dev ...]
import fs from "node:fs";
import path from "node:path";

const bases = process.argv.slice(2);
if (!bases.length) { console.error("Give at least one base URL."); process.exit(2); }
const out = path.resolve("out");
const pick = (dir, re) => { try { return fs.readdirSync(path.join(out, dir)).find((f) => re.test(f)); } catch { return undefined; } };
const manifest = JSON.parse(fs.readFileSync(path.join(out, "parishes", "manifest.json"), "utf8"));
const chunk = pick("_next/static/chunks", /\.js$/);
const media = pick("_next/static/media", /\.woff2$/);
const cell = pick(path.join("parishes", manifest.path), /\.json$/);
const paths = [
  "/", "/search", "/today", "/find-a-parish", "/topic/why-become-catholic", "/start", "/examination-of-conscience",
  "/does-not-exist", "/index.html", "/index.txt", "/search-index.json", "/search-rest.json",
  "/parishes/manifest.json", cell && `/parishes/${manifest.path}${cell}`, "/liturgy/2026.json", "/bible-study/index.json",
  chunk && `/_next/static/chunks/${chunk}`, media && `/_next/static/media/${media}`, "/favicon.ico", "/_headers",
].filter(Boolean);

let failures = 0;
for (const base of bases) {
  console.log(`\n${base}`);
  for (const p of paths) {
    let res;
    try { res = await fetch(base.replace(/\/$/, "") + p, { redirect: "manual", headers: { "User-Agent": "catholic-companion-access-check" } }); }
    catch (e) { console.log(`  ?  ${p}: ${e.message} (unreachable is not a pass; check the address)`); failures++; continue; }
    const loc = res.headers.get("location") ?? "";
    const toAccess = res.status >= 300 && res.status < 400 && /\.cloudflareaccess\.com\//.test(loc);
    const refused = res.status === 401 || res.status === 403;
    const ok = toAccess || refused;
    if (!ok) failures++;
    console.log(`  ${ok ? "✓" : "✗ EXPOSED"} ${res.status} ${p}${loc ? " -> " + loc.slice(0, 80) : ""}`);
  }
}
console.log(failures ? `\n${failures} request(s) not blocked. Do not invite anyone; fix Access first.` : "\nEvery request was blocked or sent to the Cloudflare Access login.");
process.exit(failures ? 1 : 0);
