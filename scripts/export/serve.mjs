// Serves the static export (out/) the way Cloudflare Pages does, for local verification without a Next.js
// server: /page -> page.html, /dir -> dir/index.html, unknown paths -> 404.html with status 404, /page.html ->
// redirect to /page, and the headers in out/_headers. Plain HTTP, so HSTS and upgrade-insecure-requests can only
// be checked on the real deployment.
// Usage: node scripts/export/serve.mjs [dir=out] [port=3200]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { headersFor, parseHeaders } from "./headers.mjs";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 3200);
const rules = fs.existsSync(path.join(root, "_headers")) ? parseHeaders(fs.readFileSync(path.join(root, "_headers"), "utf8")) : [];
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".png": "image/png", ".webmanifest": "application/manifest+json", ".sparql": "text/plain; charset=utf-8",
};
const isFile = (f) => f.startsWith(root + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile();

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  if (p.endsWith(".html") || (p.length > 1 && p.endsWith("/"))) {
    const clean = p.replace(/(index)?\.html$/, "").replace(/(.)\/$/, "$1");
    res.writeHead(308, { Location: clean || "/" }).end();
    return;
  }
  const hidden = ["/_headers", "/_redirects"].includes(p);
  const file = hidden ? null : [p, `${p}.html`, path.join(p, "index.html")].map((t) => path.join(root, t)).find(isFile);
  const status = file ? 200 : 404;
  const f = file ?? path.join(root, "404.html");
  res.writeHead(status, { "Content-Type": types[path.extname(f)] ?? "application/octet-stream", ...headersFor(rules, p) });
  if (req.method === "HEAD") res.end();
  else fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port} (Cloudflare Pages behavior)`));
