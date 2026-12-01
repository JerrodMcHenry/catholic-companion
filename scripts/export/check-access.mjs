// Unauthorized-access check for a protected deployment (F5B; expanded F5C). Run it with NO Cloudflare Access
// session, against every hostname: production (<project>.pages.dev), each deployment-specific address
// (<hash>.<project>.pages.dev), each branch alias (<branch>.<project>.pages.dev), and any custom domain.
// Every request must be refused (401/403) or redirected to Cloudflare Access; anything else is reported.
// It tries pages, data files, scripts, fonts, parish cells and the search index (names taken from the local out/
// when present), plus URL variants (index.html, trailing slash, query string, encoded and doubled slashes, a
// path-traversal attempt), the HEAD and POST methods, plain HTTP, and a forged or expired CF_Authorization cookie.
// Usage: node scripts/export/check-access.mjs https://<project>.pages.dev [https://<hash>.<project>.pages.dev ...]
import fs from "node:fs";
import path from "node:path";

const bases = process.argv.slice(2).map((b) => b.replace(/\/$/, ""));
if (!bases.length) { console.error("Give at least one base URL."); process.exit(2); }

const out = path.resolve("out");
const pick = (dir, re) => { try { return fs.readdirSync(path.join(out, dir)).find((f) => re.test(f)); } catch { return undefined; } };
let manifest = null;
try { manifest = JSON.parse(fs.readFileSync(path.join(out, "parishes", "manifest.json"), "utf8")); } catch {}
const chunk = pick("_next/static/chunks", /\.js$/);
const media = pick("_next/static/media", /\.woff2$/);
const cell = manifest && pick(path.join("parishes", manifest.path), /\.json$/);
const paths = [
  "/", "/index.html", "/search", "/search/", "/search?q=test", "/today", "/find-a-parish", "/topic/why-become-catholic",
  "/start", "/examination-of-conscience", "/does-not-exist", "/404.html", "/index.txt", "/search-index.json",
  "/search-rest.json", "/parishes/manifest.json", cell ? `/parishes/${manifest.path}${cell}` : "/parishes/x/0_0.json",
  "/liturgy/2026.json", "/bible-study/index.json", chunk ? `/_next/static/chunks/${chunk}` : "/_next/static/chunks/x.js",
  media ? `/_next/static/media/${media}` : "/_next/static/media/x.woff2", "/favicon.ico", "/_headers", "/_redirects",
  "//search", "/%2Fsearch", "/%2e%2e/", "/cdn-cgi/trace",
];
// A JWT-shaped cookie that Cloudflare did not sign, and an empty one: both must still be refused.
const forged = "CF_Authorization=eyJhbGciOiJSUzI1NiIsImtpZCI6ImZha2UifQ.eyJleHAiOjEsImVtYWlsIjoibm9ib2R5QGV4YW1wbGUuY29tIn0.c2lnbmF0dXJl";

let failures = 0, checks = 0;
async function check(label, url, init = {}) {
  checks++;
  let res;
  try { res = await fetch(url, { redirect: "manual", ...init, headers: { "User-Agent": "catholic-companion-access-check", ...(init.headers ?? {}) } }); }
  catch (e) { failures++; console.log(`  ?  ${label}: ${e.cause?.code ?? e.message} (unreachable is not a pass)`); return; }
  const loc = res.headers.get("location") ?? "";
  const toAccess = res.status >= 300 && res.status < 400 && /\.cloudflareaccess\.com\//.test(loc);
  const toHttps = url.startsWith("http://") && res.status >= 300 && res.status < 400 && loc.startsWith("https://");
  const refused = res.status === 401 || res.status === 403;
  // /cdn-cgi/trace is Cloudflare's own diagnostic text (connection details), answered by every Cloudflare site
  // before Access. It is accepted only if the body is that diagnostic format and nothing else.
  const trace = label.endsWith("/cdn-cgi/trace") && res.status === 200 && /^fl=[^\n]*\nh=/.test(await res.clone().text()) && !/<html|<!doctype/i.test(await res.text());
  const ok = toAccess || refused || toHttps || trace;
  if (!ok) failures++;
  if (!ok || process.env.VERBOSE) console.log(`  ${ok ? "✓" : "✗ EXPOSED"} ${res.status} ${label}${loc ? " -> " + loc.slice(0, 90) : ""}`);
}

for (const base of bases) {
  const before = failures;
  for (const p of paths) await check(`GET ${p}`, base + p);
  await check("HEAD /", base + "/", { method: "HEAD" });
  await check("POST /", base + "/", { method: "POST", body: "x" });
  await check("GET / with a forged CF_Authorization cookie", base + "/", { headers: { Cookie: forged } });
  await check("GET / with an empty CF_Authorization cookie", base + "/", { headers: { Cookie: "CF_Authorization=" } });
  await check("plain HTTP /", base.replace(/^https:/, "http:") + "/");
  console.log(`${failures === before ? "✓" : "✗"} ${base}: ${paths.length + 5} requests, ${failures - before} not blocked`);
}
console.log(failures ? `\n${failures} of ${checks} requests not blocked. Do not invite anyone; fix Access first.` : `\nAll ${checks} requests were blocked or sent to the Cloudflare Access login.`);
process.exit(failures ? 1 : 0);
