// Browser acceptance checks (npm run check:browser), kept apart from `npm run check` because they need a browser.
//
// What it does: serves the static export (out/) with scripts/export/serve.mjs on a free local port, starts its own
// headless Chrome or Chromium twice (JavaScript on, then off) with a temporary profile, drives each through the Chrome
// DevTools Protocol over Node's built-in WebSocket, and checks the rendered pages: the navigation, The Holy Mass
// (/mass, its alias, the moment index, the guided Order, the 41 part pages), the interactive experiences in Spiritual
// Warfare, Defend the Faith and the OCIA Companion, the shared destination pages, and Find a Parish (with emulated
// locations and a local stand-in for the third-party map style), at phone to desktop widths, in light and dark, with
// enlarged text. No dependencies: Node 22 or later (for the global WebSocket) and a Chrome or
// Chromium build.
//
// Usage:  npm run build && npm run check:browser
//         CHROME_PATH=/path/to/chrome npm run check:browser   (when Chrome is not in a standard place)
//         (directly: node --import ./scripts/checks/register.mjs scripts/checks/browser.mjs)
//
// It never touches your own browser or profile, stops only what it started, removes its temporary profiles, and
// writes nothing to the repository. It exits 1 when any check fails, when the build or a browser is missing, or when
// it ran no checks at all; it never skips silently.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "../..");
const out = path.join(root, "out");
const STEP = 30_000; // one protocol command or page load
const TOTAL = 20 * 60_000; // the whole run

const owned = { procs: [], dirs: [] };
function cleanup() {
  for (const p of owned.procs) if (p.exitCode === null) p.kill("SIGKILL");
  for (const d of owned.dirs) rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  owned.procs.length = owned.dirs.length = 0;
}
function abort(message) {
  console.error(`check:browser could not run: ${message}`);
  cleanup();
  process.exit(1);
}
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => abort(`interrupted (${s})`));
setTimeout(() => abort(`the run took longer than ${TOTAL / 60_000} minutes`), TOTAL).unref();

// Requirements, checked before anything starts.
if (typeof WebSocket !== "function") abort(`Node ${process.versions.node} has no built-in WebSocket; use Node 22 or later.`);
for (const f of ["index.html", "mass.html", "topic/mass-gloria.html"])
  if (!existsSync(path.join(out, f))) abort(`out/${f} is missing; run "npm run build" first.`);
function findChrome() {
  if (process.env.CHROME_PATH) return existsSync(process.env.CHROME_PATH) ? process.env.CHROME_PATH : abort(`CHROME_PATH does not exist: ${process.env.CHROME_PATH}`);
  const fixed = {
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium"],
    win32: [`${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`, `${process.env["PROGRAMFILES(X86)"]}\\Google\\Chrome\\Application\\chrome.exe`, `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`],
  }[process.platform] ?? [];
  const onPath = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].flatMap((n) => (process.env.PATH ?? "").split(path.delimiter).map((d) => path.join(d, n)));
  return [...fixed, ...onPath].find((f) => existsSync(f)) ?? abort("no Chrome or Chromium found; set CHROME_PATH to its executable.");
}
const CHROME = findChrome();

const freePort = () => new Promise((res, rej) => { const s = createServer(); s.unref(); s.on("error", rej); s.listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => res(port)); }); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(what, test, ms = STEP) {
  const end = Date.now() + ms;
  while (Date.now() < end) { try { const v = await test(); if (v) return v; } catch {} await sleep(150); }
  abort(`timed out waiting for ${what}`);
}

// The static server (the repository's own, which behaves like the host).
const port = await freePort();
const BASE = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [path.join(root, "scripts/export/serve.mjs"), out, String(port)], { stdio: "ignore" });
owned.procs.push(server);
await until("the static server", async () => (await fetch(`${BASE}/mass`)).ok);

// One headless browser with its own temporary profile, driven over the DevTools Protocol.
async function browser({ js, webgl = false }) {
  const profile = mkdtempSync(path.join(tmpdir(), "cc-browser-"));
  owned.dirs.push(profile);
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", ...(webgl ? ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] : ["--disable-gpu"]), "--hide-scrollbars", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--mute-audio", ...(js ? [] : ["--blink-settings=scriptEnabled=false"]), "about:blank"], { stdio: "ignore" });
  owned.procs.push(proc);
  let closing = false;
  proc.on("exit", (code) => { if (!closing) abort(`the browser exited unexpectedly (code ${code})`); });
  const devPort = await until("the browser to start", () => readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]);
  const target = await until("a browser page", async () => (await (await fetch(`http://127.0.0.1:${devPort}/json/list`)).json()).find((t) => t.type === "page"));
  const sock = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { sock.addEventListener("open", res); sock.addEventListener("error", () => rej(new Error("DevTools connection failed"))); });
  let seq = 0;
  const pending = new Map(), listeners = new Set(), errors = [];
  sock.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); clearTimeout(p.t); m.error ? p.rej(new Error(`${p.method}: ${m.error.message}`)) : p.res(m.result); }
    else if (m.method) for (const l of listeners) l(m);
  });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++seq;
    const t = setTimeout(() => { pending.delete(id); rej(new Error(`${method} timed out`)); }, STEP);
    pending.set(id, { res, rej, t, method });
    sock.send(JSON.stringify({ id, method, params }));
  });
  listeners.add((m) => {
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map((a) => a.value ?? a.description).join(" "));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error" && !/favicon/.test(m.params.entry.url ?? "")) errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ""}`);
  });
  const event = (name) => new Promise((res, rej) => {
    const t = setTimeout(() => { listeners.delete(l); rej(new Error(`${name} timed out`)); }, STEP);
    const l = (m) => { if (m.method === name) { clearTimeout(t); listeners.delete(l); res(m); } };
    listeners.add(l);
  });
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
  const b = {
    js, errors, send, wait: sleep, on: (l) => listeners.add(l),
    async view(width, height, dark = false) {
      const mobile = width < 700;
      await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }] });
    },
    async go(p, settle = js ? 500 : 150) {
      // A link that changes only the hash of the current page does not load it; start from a blank page so every
      // visit is a real load, as a direct link or bookmark is.
      const here = (await send("Runtime.evaluate", { expression: "location.href", returnByValue: true })).result.value;
      if (p.includes("#") && here.split("#")[0] === BASE + p.split("#")[0]) { const blank = event("Page.loadEventFired"); await send("Page.navigate", { url: "about:blank" }); await blank; }
      const loaded = event("Page.loadEventFired");
      const r = await send("Page.navigate", { url: BASE + p });
      if (r.errorText) throw new Error(`${p}: ${r.errorText}`);
      await loaded; await sleep(settle);
    },
    async reload() { const loaded = event("Page.loadEventFired"); await send("Page.reload"); await loaded; await sleep(js ? 700 : 150); },
    async history(step) { const h = await send("Page.getNavigationHistory"); const loaded = sleep(900); await send("Page.navigateToHistoryEntry", { entryId: h.entries[h.currentIndex + step].id }); await loaded; },
    // Runs `body` (a function body; may use await) in the page and returns its value.
    async run(body) {
      const r = await send("Runtime.evaluate", { expression: `(async () => { ${HELPERS} ${body} })()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    async key(key, opts = {}) {
      const codes = { Tab: 9, Enter: 13, Escape: 27, End: 35, Home: 36, ArrowLeft: 37, ArrowRight: 39, " ": 32 };
      const base = { key, code: key === " " ? "Space" : key, windowsVirtualKeyCode: codes[key] ?? 0, modifiers: opts.shift ? 8 : 0 };
      await send("Input.dispatchKeyEvent", { type: "keyDown", ...base, ...(key === "Enter" ? { text: "\r" } : key === " " ? { text: " " } : {}) });
      await send("Input.dispatchKeyEvent", { type: "keyUp", ...base });
      await sleep(150);
    },
    async close() { closing = true; sock.close(); proc.kill(); await sleep(300); },
  };
  return b;
}

// In-page helpers, shared by every check.
const HELPERS = `
  const vis = (e) => { if (!e || !e.getClientRects().length) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' };
  const overflow = () => document.documentElement.scrollWidth - innerWidth;
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const top = (e) => Math.round(e.getBoundingClientRect().top);
  const label = (e) => { const c = e.cloneNode(true); c.querySelectorAll('.sr-only').forEach((x) => x.remove()); return c.textContent.replace(/\\s+/g, ' ').trim() };
  const small = (scope = document.querySelector('main')) => [...scope.querySelectorAll('a, button, summary, [role=tab]')].filter(vis).filter((e) => { const r = e.getBoundingClientRect(); return !(getComputedStyle(e).display === 'inline' && e.closest('p, li, dd')) && !e.classList.contains('sr-only') && r.height < 43.5 }).map((e) => (e.getAttribute('href') || e.textContent.trim()).slice(0, 40));
  const ring = () => { const a = document.activeElement; const s = getComputedStyle(a); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2) || s.boxShadow !== 'none' };
  const dupIds = () => [...document.querySelectorAll('[id]')].map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i);
`;

// Results.
const tally = new Map();
let suite = "";
let failed = 0;
// Older defects found by these checks used to be listed here as "known, deferred" and reported on every run; the last
// two (the /learn duplicate id and the /start video card at 200% text) were corrected in final stabilization
// (2026-12-19) and are now ordinary checks.
const notes = [];
function ok(cond, message, detail) {
  const t = tally.get(suite) ?? { pass: 0, fail: 0 };
  tally.set(suite, t);
  if (cond) t.pass++;
  else { t.fail++; failed++; console.log(`  FAIL [${suite}] ${message}${detail === undefined ? "" : `\n       got: ${JSON.stringify(detail)}`}`); }
}
async function section(name, fn) {
  suite = name;
  process.stdout.write(`${name} … `);
  try { await fn(); } catch (e) { ok(false, `the suite stopped: ${e.message.split("\n")[0]}`); }
  const t = tally.get(name) ?? { pass: 0, fail: 0 };
  console.log(`${t.pass} passed${t.fail ? `, ${t.fail} failed` : ""}`);
}

// What the pages must contain, read from the app's own data so the checks follow it.
// (Run with --import ./scripts/checks/register.mjs, as package.json does, so the TypeScript content loads.)
const C = await import(pathToFileURL(path.join(root, "content/index.ts")).href);
const MOMENTS = C.massSections.flatMap((s) => s.topics.map((t) => t.slug));
const GROUP_OF = Object.fromEntries(C.massGuide.flatMap((g) => g.parts.flatMap((p) => p.topics.map((t) => [t.slug, g.id]))));
const GROUPS = C.massGuide.map((g) => g.id);
const ORDER = ["/", "/today", "/mass", "/learn", "/apologetics", "/prayer", "/live", "/category/spiritual-warfare", "/find-a-parish"];
const SECTIONS = ["first-time", "follow", "understand", "communion", "prepare", "find"];
const WIDTHS = [[320, 640], [375, 812], [390, 844], [430, 932], [768, 1024], [1024, 768], [1280, 800], [1440, 900]];
const SHARED = ["/", "/today", "/learn", "/prayer", "/live", "/find-a-parish", "/apologetics", "/category/spiritual-warfare", "/start", "/mass"];
const VIRTUES = ["Humility", "Generosity and detachment", "Chastity", "Charity and kindness", "Temperance", "Meekness and patience", "Diligence and zeal for God"];
const NAV = `const n = [...document.querySelectorAll('nav[aria-label=Main]')].find((x) => x.getBoundingClientRect().width > 0); if (!n) return null;
  const links = [...n.querySelectorAll('a')]; const war = links.find((a) => a.getAttribute('href') === '/category/spiritual-warfare');
  return { order: links.map((a) => a.getAttribute('href')), rows: new Set(links.map((a) => Math.round(a.getBoundingClientRect().top))).size,
    small: links.filter((a) => { const r = a.getBoundingClientRect(); return r.width < 44 || r.height < 44 }).map((a) => a.getAttribute('href')),
    hidden: links.filter((a) => !vis(a)).length, current: links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.getAttribute('href')),
    warShown: label(war), warName: war.textContent.replace(/\\s+/g, ' ').trim(), fixed: getComputedStyle(n).position === 'fixed', overflow: overflow() };`;

// ——— JavaScript on ———
let b = await browser({ js: true });

await section("navigation", async () => {
  for (const [w, h] of WIDTHS) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go("/mass");
    const n = await b.run(NAV);
    ok(n && n.order.join(" ") === ORDER.join(" "), `${tag}: nine destinations in order`, n?.order);
    ok(n && n.small.length === 0 && n.hidden === 0, `${tag}: every destination visible and at least 44×44px`, n?.small);
    ok(n && n.current.join() === "/mass", `${tag}: The Holy Mass marked current`, n?.current);
    ok(n && n.warShown === "Warfare" && n.warName === "Spiritual Warfare", `${tag}: Warfare shown, "Spiritual Warfare" announced`, n && [n.warShown, n.warName]);
    ok(n && n.rows === (w < 500 ? 2 : 1), `${tag}: ${w < 500 ? "two rows" : "one row"} of destinations`, n?.rows);
    ok(n && n.overflow <= 0, `${tag}: no horizontal overflow`, n?.overflow);
  }
  // Each destination marks itself current, and the alias marks Mass.
  await b.view(390, 844);
  for (const [p, cur] of [...ORDER.map((p) => [p, p]), ["/category/mass", "/mass"], ["/topic/mass-gloria", null]]) {
    await b.go(p);
    const n = await b.run(NAV);
    ok(n && (cur ? n.current.join() === cur : true), `${p}: ${cur ?? "no destination"} marked current`, n?.current);
  }
  // Enlarged text: at 200% on a phone the bar gives way to a static, wrapping list at the top; nothing is cut off.
  for (const [w, h] of [[320, 640], [390, 844]]) {
    await b.view(w, h);
    await b.go("/mass");
    const n = await b.run(`document.documentElement.style.fontSize = '200%'; await pause(300); ${NAV}`);
    ok(n && !n.fixed && n.hidden === 0 && n.small.length === 0 && n.overflow <= 0, `${w} at 200% text: static navigation, all nine reachable, no overflow`, n);
  }
  // Keyboard: the first Tab reaches "Skip to content", visibly; Enter moves to the main content.
  await b.view(1280, 800);
  await b.go("/mass");
  await b.key("Tab");
  let f = await b.run(`const a = document.activeElement; return { text: a.textContent.trim(), shown: vis(a) && a.getBoundingClientRect().width > 20, href: a.getAttribute('href') }`);
  ok(f.text === "Skip to content" && f.shown, "keyboard: the first Tab shows Skip to content", f);
  await b.key("Enter");
  f = await b.run(`return location.hash`);
  ok(f === "#main", "keyboard: Skip to content goes to #main", f);
  // Desktop header: Tab through the destinations, each with a visible focus ring.
  await b.go("/");
  const rings = [];
  for (let i = 0; i < 14; i++) { await b.key("Tab"); rings.push(await b.run(`const a = document.activeElement; return a.closest('nav[aria-label=Main]') ? [a.getAttribute('href'), ring()] : null`)); }
  const navRings = rings.filter(Boolean);
  ok(navRings.length === 9 && navRings.every(([, r]) => r), "keyboard: Tab reaches all nine destinations, each with a focus ring", navRings);
});

await section("mass page", async () => {
  for (const [w, h] of WIDTHS) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    b.errors.length = 0;
    await b.view(w, h, dark);
    await b.go("/mass");
    const r = await b.run(`const ways = document.getElementById('sections');
      return { overflow: overflow(), h1: [...document.querySelectorAll('h1')].map((e) => e.textContent.trim()), main: document.querySelectorAll('main').length,
        ways: [...ways.querySelectorAll('a')].filter(vis).map((a) => a.getAttribute('href')), sections: ${JSON.stringify(SECTIONS)}.map((id) => vis(document.getElementById(id))),
        back: [...document.querySelectorAll('main a[href="#sections"]')].filter(vis).length, panels: [...document.querySelectorAll('[data-choice]')].filter(vis).map((p) => p.dataset.choice),
        moments: [...document.querySelectorAll('li[id^="mass-"]')].filter(vis).length, guides: [...document.querySelectorAll('#first-time a[href$=".pdf"]')].filter(vis).length,
        es: [...document.querySelectorAll('main [lang=es]')].map((e) => e.textContent.trim()), small: small(), dups: dupIds(),
        index: (() => { const d = document.querySelector('#follow details'); return d && { open: d.open, shown: vis(d.querySelector('summary')), links: d.querySelectorAll('a').length } })(),
        bg: getComputedStyle(document.body).backgroundColor };`);
    ok(r.overflow <= 0, `${tag}: no horizontal overflow`, r.overflow);
    ok(r.h1.length === 1 && r.h1[0] === "The Holy Mass" && r.main === 1, `${tag}: one main, one h1 "The Holy Mass"`, r.h1);
    ok(r.ways.slice(0, 2).join() === "#first-time,#follow" && SECTIONS.every((s) => r.ways.includes(`#${s}`)), `${tag}: ways in, First time and Follow first, all six`, r.ways);
    ok(r.sections.every(Boolean) && r.back === 6, `${tag}: six sections, each with Back to sections`, r);
    ok(r.panels.join() === "before-mass" && r.moments === 4, `${tag}: one group shown (Before Mass, 4 moments), nothing duplicated`, [r.panels, r.moments]);
    ok(r.index && !r.index.open && r.index.shown && r.index.links === 41, `${tag}: the moment index, closed, lists all 41 moments`, r.index);
    ok(r.guides === 2 && r.es.some((t) => t.startsWith("Ordinario de la Misa")) && r.es.includes("en español"), `${tag}: both printable guides; the Spanish marked lang="es"`, r.es);
    ok(r.small.length === 0, `${tag}: tap targets at least 44px tall`, r.small.slice(0, 6));
    ok(r.dups.length === 0, `${tag}: no duplicate ids`, r.dups.slice(0, 6));
    ok(!dark || r.bg !== "rgb(255, 255, 255)", `${tag}: the dark theme applies`, r.bg);
    ok(b.errors.length === 0, `${tag}: no console or hydration errors`, b.errors.slice(0, 3));
  }
  // The alias renders the same page.
  await b.view(390, 844);
  await b.go("/category/mass");
  const a = await b.run(`return { h1: document.querySelector('h1')?.textContent.trim(), moments: document.querySelectorAll('li[id^="mass-"]').length, robots: document.querySelector('meta[name=robots]')?.content }`);
  ok(a.h1 === "The Holy Mass" && a.moments === 41 && /noindex/.test(a.robots), "/category/mass renders The Holy Mass, not indexed", a);
  // Each group: its moments, one panel at a time.
  await b.go("/mass");
  for (const [i, g] of GROUPS.entries()) {
    const r = await b.run(`const t = [...document.querySelectorAll('#follow [role=tab]')]; t[${i}].click(); await pause(150);
      const p = [...document.querySelectorAll('[data-choice]')].filter(vis); return { ids: p.map((x) => x.dataset.choice), sel: t[${i}].getAttribute('aria-selected'), moments: [...p[0].querySelectorAll('li[id^="mass-"]')].map((m) => m.id) }`);
    const want = MOMENTS.filter((s) => GROUP_OF[s] === g);
    ok(r.ids.join() === g && r.sel === "true" && r.moments.join() === want.join(), `group ${g}: its ${want.length} moments in order`, r);
  }
});

await section("moment index", async () => {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    await b.view(w, h);
    await b.go("/mass");
    const list = await b.run(`const d = document.querySelector('#follow details'); return { order: [...d.querySelectorAll('a')].map((a) => a.getAttribute('href').slice(1)), name: d.querySelector('nav')?.getAttribute('aria-label'),
      groups: [...d.querySelectorAll('nav > div > p')].map((p) => p.textContent.trim()) }`);
    ok(list.order.join() === MOMENTS.join(), `${w}: the index follows the guided Order exactly`, list.order);
    ok(list.name === "Moments of the Mass" && list.groups.join("|") === C.massGuide.filter((g) => g.parts.some((p) => p.topics.length)).map((g) => g.title).join("|"), `${w}: a named navigation, grouped by liturgical section`, list);
    // Every link: the right group opens, the moment is in view and has focus.
    for (const slug of MOMENTS) {
      const r = await b.run(`const d = document.querySelector('#follow details'); d.open = true; const a = d.querySelector('a[href="#${slug}"]'); a.scrollIntoView({ block: 'center' }); a.click(); await pause(700);
        const e = document.getElementById('${slug}'); return { hash: location.hash, shown: vis(e), top: top(e), group: e.closest('[data-choice]')?.dataset.choice, focus: document.activeElement?.id, tab: document.querySelector('#follow [role=tab][aria-selected=true]')?.textContent.trim() }`);
      ok(r.hash === `#${slug}` && r.shown && r.top > -10 && r.top < h * 0.6 && r.group === GROUP_OF[slug] && r.focus === slug, `${w} index → ${slug}: shown in ${GROUP_OF[slug]}, in view, focused`, r);
    }
  }
  await b.view(390, 844);
  // Keyboard: open the disclosure with Enter, Tab to a link, Enter: the moment receives focus, visibly.
  await b.go("/mass");
  await b.run(`const s = document.querySelector('#follow summary'); s.scrollIntoView({ block: 'center' }); const before = s.closest('details').previousElementSibling.querySelector('a:last-of-type'); before.focus(); return 1`);
  await b.key("Tab");
  let r = await b.run(`return { tag: document.activeElement.tagName, ring: ring() }`);
  ok(r.tag === "SUMMARY" && r.ring, "keyboard: Tab reaches the index's disclosure, with a focus ring", r);
  await b.key("Enter");
  r = await b.run(`return document.querySelector('#follow details').open`);
  ok(r === true, "keyboard: Enter opens the index");
  for (let i = 0; i < 28; i++) await b.key("Tab");
  r = await b.run(`const a = document.activeElement; return { href: a.getAttribute('href'), ring: ring() }`);
  ok(r.href === "#mass-consecration" && r.ring, "keyboard: Tab moves through the moments in order to the Consecration, with a focus ring", r);
  await b.key("Enter"); await b.wait(700);
  r = await b.run(`const e = document.activeElement; return { id: e.id, ring: ring(), top: top(e) }`);
  ok(r.id === "mass-consecration" && r.ring && r.top >= 0 && r.top < 500, "keyboard: Enter moves focus to the Consecration, visibly", r);
  // Back and Forward follow the moments; reload and a direct link keep the moment.
  await b.go("/mass");
  for (const s of ["mass-gloria", "mass-consecration"]) await b.run(`const d = document.querySelector('#follow details'); d.open = true; d.querySelector('a[href="#${s}"]').click(); await pause(600); return 1`);
  await b.history(-1);
  r = await b.run(`const e = document.getElementById('mass-gloria'); return { hash: location.hash, shown: vis(e), top: top(e), group: document.querySelector('[data-choice]:not([hidden])')?.dataset.choice }`);
  ok(r.hash === "#mass-gloria" && r.shown && r.group === "introductory-rites" && r.top < 500, "history: Back returns to the Gloria, its group shown", r);
  await b.history(1);
  r = await b.run(`const e = document.getElementById('mass-consecration'); return { hash: location.hash, shown: vis(e), top: top(e) }`);
  ok(r.hash === "#mass-consecration" && r.shown && r.top < 500, "history: Forward returns to the Consecration", r);
  await b.reload();
  r = await b.run(`const e = document.getElementById('mass-consecration'); return { shown: vis(e), top: top(e), focus: document.activeElement?.id }`);
  ok(r.shown && r.top > -10 && r.top < 500 && r.focus === "mass-consecration", "reload: the Consecration stays in view and focused", r);
  for (const s of ["mass-sign-of-the-cross", "mass-homily", "mass-lords-prayer", "mass-dismissal"]) {
    await b.go(`/mass#${s}`, 900);
    r = await b.run(`const e = document.getElementById('${s}'); return { shown: vis(e), top: top(e), focus: document.activeElement?.id }`);
    ok(r.shown && r.top > -10 && r.top < 500 && r.focus === s, `direct link /mass#${s}: shown, in view, focused`, r);
  }
  // The same link again after choosing another group by hand still goes to the moment.
  await b.go("/mass#mass-consecration", 900);
  r = await b.run(`document.querySelector('#follow [role=tab]').click(); await pause(150); const d = document.querySelector('#follow details'); d.open = true; d.querySelector('a[href="#mass-consecration"]').click(); await pause(700);
    const e = document.getElementById('mass-consecration'); return { shown: vis(e), top: top(e), focus: document.activeElement?.id }`);
  ok(r.shown && r.top < 500 && r.focus === "mass-consecration", "the same link again, after choosing another group, still goes to the moment", r);
  // Enlarged text: the index reflows.
  for (const [w, h] of [[390, 844], [1024, 768]]) {
    await b.view(w, h);
    await b.go("/mass");
    r = await b.run(`document.documentElement.style.fontSize = '200%'; const d = document.querySelector('#follow details'); d.open = true; await pause(300);
      return { overflow: overflow(), clipped: [...d.querySelectorAll('a')].filter((a) => a.getBoundingClientRect().right > innerWidth + 1).length }`);
    ok(r.overflow <= 0 && r.clipped === 0, `${w} at 200% text: the open index reflows`, r);
  }
});

await section("mass part pages", async () => {
  for (const [w, h, dark] of [[390, 844, false], [1280, 800, true]]) {
    await b.view(w, h, dark);
    for (const [i, slug] of MOMENTS.entries()) {
      b.errors.length = 0;
      await b.go(`/topic/${slug}`, 250);
      const r = await b.run(`const short = document.querySelector('[aria-label="Short answer"]'), strip = document.getElementById('at-this-moment');
        const text = strip?.innerText ?? ''; const link = strip?.querySelector('a[href="/mass#${slug}"]');
        return { count: document.querySelectorAll('#at-this-moment').length, shown: vis(strip), after: !!short && !!strip && strip.getBoundingClientRect().top >= short.getBoundingClientRect().bottom && strip.getBoundingClientRect().top - short.getBoundingClientRect().bottom < 140,
          heading: strip?.querySelector('h2')?.textContent, n: (text.match(/part (\\d+) of 41/) ?? [])[1], terms: [...(strip?.querySelectorAll('dt') ?? [])].map((d) => d.textContent.trim()),
          link: vis(link) && link.getBoundingClientRect().height >= 44, overflow: overflow(), h1: document.querySelectorAll('h1').length,
          alt: [...document.querySelectorAll('main img')].filter((m) => m.getAttribute('alt') === null || (m.getAttribute('alt') === '' && !m.closest('[aria-hidden=true]') && !m.closest('figure'))).length };`);
      const tag = `${w}${dark ? " dark" : ""} /topic/${slug}`;
      ok(r.count === 1 && r.shown && r.after && r.heading === "At this moment" && r.n === String(i + 1), `${tag}: the strip, right after the short answer, part ${i + 1} of 41`, r);
      ok(["Posture:", "Gesture:"].includes(r.terms[0]) && ["You:", "When:", "Response:"].every((t) => r.terms.includes(t)), `${tag}: posture or gesture, you, when, response`, r.terms);
      ok(r.link && r.overflow <= 0 && r.h1 === 1 && r.alt === 0, `${tag}: its link to the guided Order, one h1, images with alt text, no overflow`, r);
      ok(b.errors.length === 0, `${tag}: no console errors`, b.errors.slice(0, 2));
    }
  }
  // From each strip to its moment in the guided Order, and Back.
  await b.view(390, 844);
  for (const [i, slug] of MOMENTS.entries()) {
    await b.go(`/topic/${slug}`, 250);
    await b.run(`document.querySelector('#at-this-moment a[href="/mass#${slug}"]').click(); return 1`);
    await b.wait(1300);
    const r = await b.run(`const e = document.getElementById('${slug}'); return { path: location.pathname + location.hash, shown: vis(e), top: top(e), group: e?.closest('[data-choice]')?.dataset.choice, focus: document.activeElement?.id }`);
    ok(r.path === `/mass#${slug}` && r.shown && r.top > -10 && r.top < 500 && r.group === GROUP_OF[slug] && r.focus === slug, `strip → /mass#${slug}: the moment shown and focused`, r);
    if (i % 8 === 0) {
      await b.history(-1);
      const back = await b.run(`return location.pathname`);
      ok(back === `/topic/${slug}`, `Back from /mass#${slug} returns to its page`, back);
    }
  }
});

await section("first-time journey", async () => {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    await b.view(w, h);
    await b.go("/");
    const r = await b.run(`const a = [...document.querySelectorAll('main a[href="/topic/first-time-at-mass"]')].filter(vis); return { n: a.length, labels: a.map((x) => label(x)) }`);
    ok(r.n >= 1 && r.labels.some((l) => /First time at Mass/.test(l)), `${w} Home: a visible "First time at Mass" link to the guidance itself`, r);
    await b.run(`[...document.querySelectorAll('main a[href="/topic/first-time-at-mass"]')].filter(vis)[0].click(); return 1`);
    await b.wait(1300);
    const p = await b.run(`return { path: location.pathname, h1: document.querySelector('h1')?.textContent.trim(), open: [...document.querySelectorAll('main p')].filter(vis).some((x) => x.textContent.startsWith('Why Catholics go to Mass')),
      next: [...(document.getElementById('first-mass-next')?.querySelectorAll('a') ?? [])].map((a) => a.getAttribute('href')), guides: [...document.querySelectorAll('main a[href$=".pdf"]')].filter(vis).length, es: !!document.querySelector('main [lang=es]') }`);
    ok(p.path === "/topic/first-time-at-mass" && p.open && p.guides === 2 && p.es, `${w} one tap from Home: First Time at Mass, its guidance open, both guides`, p);
    ok(p.next.join() === "/mass#follow,/topic/mass-responses,/find-a-parish,/start,/topic/returning-to-the-church", `${w}: where to go next`, p.next);
  }
  // The cross-links into The Holy Mass.
  for (const [p, sel] of [["/today#study", 'main a[href="/mass#prepare"]'], ["/today#study", 'main a[href="/mass#follow"]'], ["/prayer/eucharist", 'main a[href="/mass#prepare"]'], ["/start#mass-and-sacraments", '#mass-and-sacraments a[href="/mass"]'], ["/find-a-parish", 'main a[href="/topic/first-time-at-mass"]']]) {
    await b.go(p, 800);
    ok(await b.run(`return vis(document.querySelector('${sel}'))`), `${p}: ${sel} shown`);
  }
});

await section("spiritual warfare", async () => {
  for (const [w, h] of [[320, 640], [390, 844], [1280, 800]]) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go("/topic/capital-sins");
    for (const [i, v] of VIRTUES.entries()) {
      const r = await b.run(`const s = document.getElementById('from-vice-to-virtue'); const t = [...s.querySelectorAll('[role=tab]')]; t[${i}].click(); await pause(100);
        const p = [...s.querySelectorAll('[role=tabpanel]')].filter(vis); return { n: p.length, h3: p[0]?.querySelector('h3')?.textContent.replace(/\\s+/g, ' ').trim(), sel: t[${i}].getAttribute('aria-selected') }`);
      ok(r.n === 1 && r.sel === "true" && r.h3?.includes(v), `${tag} virtue chooser: ${v}`, r);
    }
    const back = await b.run(`const s = document.getElementById('from-vice-to-virtue'); const btn = [...s.querySelectorAll('button')].find((x) => /Back to the seven sins/.test(x.textContent));
      btn.scrollIntoView({ block: 'end' }); await pause(150); const hgt = btn.getBoundingClientRect().height; btn.click(); await pause(900); const a = document.activeElement; const q = a.getBoundingClientRect();
      return { h: Math.round(hgt), role: a.getAttribute('role'), sel: a.getAttribute('aria-selected'), text: a.textContent.trim(), inView: q.top >= 0 && q.bottom <= innerHeight, overflow: overflow() }`);
    ok(back.h >= 44 && back.role === "tab" && back.sel === "true" && /Sloth/.test(back.text) && back.inView && back.overflow <= 0, `${tag}: Back to the seven sins returns focus to the chosen sin`, back);
  }
  await b.view(390, 844);
  await b.go("/topic/capital-sins");
  await b.run(`const t = document.querySelector('#from-vice-to-virtue [role=tab]'); t.click(); t.focus(); return 1`);
  const keys = [];
  for (const k of ["ArrowRight", "End", "Home"]) { await b.key(k); keys.push(await b.run(`const a = document.activeElement; return [a.textContent.trim().split(/\\s/)[0], a.getAttribute('aria-selected'), ring()]`)); }
  ok(keys[0][0] === "Greed" && keys[1][0] === "Sloth" && keys[2][0] === "Pride" && keys.every((k) => k[1] === "true" && k[2]), "keyboard: arrow keys, End and Home move between sins with a focus ring", keys);
  await b.go("/category/spiritual-warfare");
  const n = await b.run(`return { overflow: overflow(), h1: document.querySelector('h1')?.textContent.trim() }`);
  ok(n.overflow <= 0 && n.h1, "the Spiritual Warfare page renders without overflow", n);
});

await section("defend and ocia", async () => {
  for (const [w, h] of [[320, 640], [390, 844], [1280, 800]]) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go("/apologetics");
    let r = await b.run(`const out = []; for (const id of ['compare', 'evidence', 'study', 'find']) { document.querySelector('nav[aria-label="Ways to use Defend the Faith"] a[href="#' + id + '"]').click(); await pause(200);
      out.push({ id, shown: [...document.querySelectorAll('[data-experience]')].filter(vis).map((x) => x.id), cur: document.querySelector('[aria-current=true]')?.getAttribute('href') }) } return out`);
    ok(r.every((o) => o.shown.join() === o.id && o.cur === `#${o.id}`), `${tag} Defend: one experience at a time, the chosen one marked`, r);
    r = await b.run(`document.querySelector('nav[aria-label="Ways to use Defend the Faith"] a[href="#compare"]').click(); await pause(200); const t = document.querySelector('#compare [role=tab][aria-selected=true]'); t.focus(); return 1`);
    await b.key("ArrowRight");
    r = await b.run(`const a = document.activeElement; return { role: a.getAttribute('role'), sel: a.getAttribute('aria-selected'), ring: ring(), panels: [...document.querySelectorAll('#compare [role=tabpanel]')].filter(vis).length, overflow: overflow() }`);
    ok(r.role === "tab" && r.sel === "true" && r.ring && r.panels === 1 && r.overflow <= 0, `${tag} Defend comparisons: arrow keys, one panel, focus ring`, r);
    await b.go("/start");
    r = await b.run(`const g = document.querySelector('[data-ocia-periods]'); const out = []; for (const x of g.querySelectorAll('[data-milestone]')) { x.click(); await pause(120); out.push([x.getAttribute('aria-pressed'), [...g.querySelectorAll('[id$="-panel"]')].filter(vis).length]) }
      return { out, overflow: overflow() }`);
    ok(r.out.length === 5 && r.out.every(([p, n]) => p === "true" && n === 1) && r.overflow <= 0, `${tag} OCIA: five milestones, one shown at a time`, r);
    await b.run(`const x = document.querySelector('[data-ocia-periods] [data-milestone]'); x.click(); x.focus(); return 1`);
    await b.key("ArrowRight");
    r = await b.run(`const a = document.activeElement; return { id: a.id, ring: ring() }`);
    ok(/period-/.test(r.id) && r.ring, `${tag} OCIA: arrow keys move between milestones, focus ring`, r);
  }
  // The shared Chooser elsewhere: one panel, arrow keys.
  await b.view(390, 844);
  for (const p of ["/topic/sola-scriptura", "/topic/capital-sins"]) {
    await b.go(p);
    await b.run(`const t = document.querySelector('[data-chooser] [role=tab][aria-selected=true]'); t.scrollIntoView({ block: 'center' }); t.focus(); return 1`);
    await b.key("ArrowRight");
    const r = await b.run(`const a = document.activeElement; const c = a.closest('[data-chooser]'); return { role: a.getAttribute('role'), sel: a.getAttribute('aria-selected'), ring: ring(), panels: [...c.querySelectorAll('[role=tabpanel]')].filter(vis).length }`);
    ok(r.role === "tab" && r.sel === "true" && r.ring && r.panels === 1, `${p}: the shared chooser, arrow keys, one panel`, r);
  }
});

await section("shared pages", async () => {
  for (const [w, h] of WIDTHS) for (const dark of [false, true]) {
    await b.view(w, h, dark);
    for (const p of SHARED) {
      b.errors.length = 0;
      await b.go(p, 400);
      const r = await b.run(`return { overflow: overflow(), h1: document.querySelectorAll('h1').length, main: document.querySelectorAll('main').length, header: !!document.querySelector('header'), footer: !!document.querySelector('footer'), lang: document.documentElement.lang, dups: dupIds() }`);
      r.dups = r.dups.length;
      ok(r.overflow <= 0 && r.h1 === 1 && r.main === 1 && r.header && r.footer && r.lang === "en" && r.dups === 0, `${w}${dark ? " dark" : ""} ${p}: landmarks, one h1, unique ids, no overflow`, r);
      ok(b.errors.length === 0, `${w}${dark ? " dark" : ""} ${p}: no console or hydration errors`, b.errors.slice(0, 2));
    }
  }
  // Enlarged text (200%) at phone and tablet widths, and 400%-equivalent reflow at 1280 (320 CSS px).
  for (const [w, h] of [[390, 844], [768, 1024], [1280, 800]]) {
    await b.view(w, h);
    for (const p of SHARED) {
      await b.go(p, 400);
      const r = await b.run(`document.documentElement.style.fontSize = '200%'; await pause(300); return overflow()`);
      ok(r <= 0, `${w} at 200% text ${p}: no horizontal overflow`, r);
    }
  }
  // Anchors from other pages land on their sections.
  await b.view(390, 844);
  for (const [p, id] of [["/#defend", "defend"], ["/today#study", "study"], ["/start#mass-and-sacraments", "mass-and-sacraments"], ["/topic/capital-sins#from-vice-to-virtue", "from-vice-to-virtue"], ["/mass#communion", "communion"], ["/mass#find", "find"]]) {
    await b.go(p, 900);
    const t = await b.run(`const e = document.getElementById('${id}'); return e ? top(e) : null`);
    ok(t !== null && t > -10 && t < 300, `${p}: lands on its section`, t);
  }
  // Keyboard: from the page title, Tab reaches the next control with a visible focus ring, at both sizes.
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    await b.view(w, h);
    for (const p of SHARED) {
      await b.go(p, 400);
      await b.run(`const t = document.querySelector('main h1'); t.setAttribute('tabindex', '-1'); t.focus(); return 1`);
      await b.key("Tab");
      const r = await b.run(`const a = document.activeElement; return { what: (a.getAttribute('href') || a.textContent.trim()).slice(0, 40), inMain: !!a.closest('main'), ring: ring() }`);
      ok(r.inMain && r.ring, `${w} ${p}: Tab from the title reaches the next control, with a focus ring`, r);
    }
  }
});

// Page titles under enlarged text (final accessibility correction, 2026-12-19). Overflow alone does not show this
// defect: a title squeezed beside its artwork breaks into fragments without widening the page. So the check reads the
// rendered lines: no word of a page title may be split across lines unless the word alone is wider than the whole
// content column (then nothing but smaller text could avoid it). Three kinds of enlargement are distinct: browser
// zoom (emulated by its effect on layout, a CSS viewport half as wide at twice the pixel density), text-only
// enlargement of the page (root font size 200%; breakpoints do not move), and a larger default font in the browser's
// settings (32px; rem breakpoints move with it).
await section("page titles", async () => {
  const PAGES = [...ORDER, "/start", "/category/sacraments", "/learn/foundations", "/learn/studies", "/topic/baptism", "/prayer/rosary"];
  const CONDITIONS = [
    ["320", 320, 640, 2, "none"], ["390", 390, 844, 2, "none"], ["768", 768, 1024, 1, "none"], ["1280", 1280, 800, 1, "none"],
    ["390 at 200% zoom", 195, 422, 4, "none"], ["768 at 200% zoom", 384, 512, 2, "none"], ["1280 at 200% zoom", 640, 400, 2, "none"],
    ["390 with 200% text", 390, 844, 2, "root"], ["768 with 200% text", 768, 1024, 1, "root"], ["1280 with 200% text", 1280, 800, 1, "root"],
    ["390 with a 32px default font", 390, 844, 2, "default"], ["768 with a 32px default font", 768, 1024, 1, "default"], ["1280 with a 32px default font", 1280, 800, 1, "default"],
  ];
  const art = {};
  for (const [tag, w, h, dpr, text] of CONDITIONS) {
    await b.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: dpr, mobile: w < 700 });
    await b.send("Page.setFontSizes", { fontSizes: { standard: text === "default" ? 32 : 16, fixed: text === "default" ? 26 : 13 } });
    for (const p of PAGES) {
      await b.go(p, 300);
      const r = await b.run(`${text === "root" ? "document.documentElement.style.fontSize = '200%'; await pause(300);" : ""}
        const h = document.querySelector('main h1'), main = document.querySelector('main'), ms = getComputedStyle(main);
        const column = main.clientWidth - parseFloat(ms.paddingLeft) - parseFloat(ms.paddingRight);
        const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; h.append(probe);
        const broken = [], walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        for (let n; (n = walker.nextNode());) {
          if (n.parentElement.closest('.sr-only') || probe.contains(n)) continue;
          for (const m of n.data.matchAll(/\\S+/g)) {
            const range = document.createRange(); range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
            if (new Set([...range.getClientRects()].map((x) => Math.round(x.top))).size < 2) continue;
            probe.textContent = m[0];
            if (probe.getBoundingClientRect().width <= column) broken.push(m[0].length);
          }
        }
        probe.remove();
        const img = document.querySelector('main figure img');
        return { broken: broken.length, column: Math.round(column), art: !!img && vis(img) && img.hasAttribute('alt'), overflow: overflow() }`);
      ok(r.broken === 0 && r.overflow <= 0, `${tag} ${p}: the title's words stay whole (none broken that would fit the column)`, r);
      if (!(p in art)) art[p] = r.art; // as at 320px with normal text
      else ok(r.art === art[p], `${tag} ${p}: the header artwork and its alternative text stay as at normal size`, r);
    }
  }
  await b.send("Page.setFontSizes", { fontSizes: { standard: 16, fixed: 13 } });
  await b.view(390, 844);
});

// The mobile tab bar hides while the reader scrolls down and returns when they scroll up (2026-12-20,
// components/nav.tsx useAutoHide). Scrolling here is real page scrolling: in steps of one animation frame, as a finger
// or wheel moves it, and once by an emulated touch gesture. Phones and tablets are emulated in this headless browser;
// it says nothing about iOS Safari itself.
await section("mobile navigation", async () => {
  const BAR = `const bar = [...document.querySelectorAll('nav[aria-label=Main]')].find((n) => n.parentElement.classList.contains('@container'));
    const state = () => { const r = bar.getBoundingClientRect(); return { hidden: bar.hasAttribute('data-hidden'), top: Math.round(r.top), height: Math.round(r.height), shown: r.top < innerHeight - 1, gone: r.top >= innerHeight - 1, y: Math.round(scrollY), max: document.documentElement.scrollHeight - innerHeight, fixed: getComputedStyle(bar).position === 'fixed' }; };
    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
    const scroll = async (dy, step = 10) => { for (let done = 0; done < Math.abs(dy); done += step) { window.scrollBy({ top: Math.sign(dy) * Math.min(step, Math.abs(dy) - done), behavior: 'instant' }); await frame(); } await pause(300); return state(); };`;
  const LONG = "/topic/baptism";
  for (const [w, h, dark] of [[320, 640, false], [390, 844, false], [390, 844, true], [430, 932, false], [768, 1024, false]]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go(LONG);
    let r = await b.run(`${BAR} return state()`);
    ok(r.shown && !r.hidden && r.fixed, `${tag}: shown when the page opens`, r);
    const before = { reading: r.top, bar: r.height };
    r = await b.run(`${BAR} await scroll(150); await scroll(-30); await scroll(40); await scroll(-15); await scroll(45); await scroll(-20); await scroll(40); return state()`);
    ok(r.shown, `${tag}: small movements and changes of direction do not hide it`, r);
    r = await b.run(`${BAR} await scroll(400); const s = state();
      const hit = document.elementFromPoint(innerWidth / 2, innerHeight - 8); return { ...s, under: !!hit && !bar.contains(hit), overflow: overflow() }`);
    ok(r.hidden && r.gone && r.under && r.overflow <= 0, `${tag}: scrolling down hides it entirely, leaving nothing to tap by accident`, r);
    if (!dark) notes.push(`${w}px: the reading area grows from ${before.reading}px to ${h}px of ${h}px when the bar (${before.bar}px) hides`);
    r = await b.run(`${BAR} await scroll(-12); return state()`);
    ok(r.hidden, `${tag}: a slight movement back does not bring it back`, r);
    r = await b.run(`${BAR} await scroll(-30); return state()`);
    ok(r.shown && !r.hidden, `${tag}: a short scroll up brings it back`, r);
    r = await b.run(`${BAR} await scroll(300); await scroll(-(scrollY - 30), 60); return state()`);
    ok(r.shown && r.y <= 64, `${tag}: shown near the top of the page`, r);
    r = await b.run(`${BAR} await scroll(300); window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); await pause(50); await scroll(-1, 1); await scroll(1, 1);
      const last = [...document.querySelectorAll('footer *')].filter(vis).at(-1).getBoundingClientRect(); return { ...state(), clear: last.bottom <= bar.getBoundingClientRect().top + 1 }`);
    ok(r.shown && r.clear, `${tag}: shown at the end of the page, with the last content clear of it`, r);
  }
  await b.view(390, 844);
  // Keyboard: never hidden while it holds focus, and tabbing into it brings it back.
  await b.go(LONG);
  let r = await b.run(`${BAR} await scroll(500); const s = state(); [...document.querySelectorAll('header a')].at(-1).focus(); return s`);
  ok(r.hidden, "keyboard: hidden after scrolling down", r);
  await b.key("Tab");
  r = await b.run(`${BAR} return { ...state(), focus: bar.contains(document.activeElement), ring: ring() }`);
  ok(r.shown && r.focus && r.ring, "keyboard: Tab into the navigation brings it back, with a visible focus ring", r);
  r = await b.run(`${BAR} await scroll(400); return { ...state(), focus: bar.contains(document.activeElement) }`);
  ok(r.shown && r.focus, "keyboard: it stays while it holds focus, even as the page scrolls down", r);
  // A touch gesture (with momentum), as a finger scrolls.
  await b.go(LONG);
  await b.send("Input.synthesizeScrollGesture", { x: 195, y: 500, yDistance: -500, gestureSourceType: "touch", speed: 1200 });
  await b.wait(600);
  r = await b.run(`${BAR} return state()`);
  ok(r.hidden && r.gone, "touch: a swipe up the screen hides it", r);
  await b.send("Input.synthesizeScrollGesture", { x: 195, y: 300, yDistance: 120, gestureSourceType: "touch", speed: 800 });
  await b.wait(600);
  r = await b.run(`${BAR} return state()`);
  ok(r.shown, "touch: a short swipe down brings it back", r);
  // Leaving the page, history, restored positions and links within the page.
  await b.go(LONG);
  r = await b.run(`${BAR} await scroll(600); const s = state(); const a = [...document.querySelectorAll('main a[href^="/topic/"]')].find(vis); a.scrollIntoView({ block: 'center', behavior: 'instant' }); await pause(100); a.click(); return s`);
  ok(r.hidden, "routes: hidden before following a link", r);
  await b.wait(1200);
  r = await b.run(`${BAR} return { ...state(), path: location.pathname }`);
  ok(r.shown && r.path !== LONG, "routes: shown on the new page", r);
  r = await b.run(`${BAR} await scroll(400); return state()`);
  ok(r.hidden, "routes: hides again on the new page", r);
  await b.history(-1);
  r = await b.run(`${BAR} await pause(400); return { ...state(), path: location.pathname }`);
  ok(r.shown && r.path === LONG, "history: shown after going back, at the restored position", r);
  await b.history(1);
  r = await b.run(`${BAR} await pause(400); return state()`);
  ok(r.shown, "history: shown after going forward", r);
  await b.go(LONG);
  r = await b.run(`${BAR} await scroll(300); const s = state(); const t = [...document.querySelectorAll('main [id]')].filter((e) => e.getBoundingClientRect().top > innerHeight * 3).at(0); location.hash = t.id; await pause(700); return { before: s, after: state(), hash: location.hash }`);
  ok(r.before.hidden && r.after.shown, "anchors: shown after a link to a part of the page", r);
  await b.go(LONG);
  r = await b.run(`${BAR} history.scrollRestoration = 'manual'; window.scrollTo({ top: 2500, behavior: 'instant' }); await pause(400); return state()`);
  ok(r.shown, "restored positions: a jump of most of a screen does not hide it", r);
  // A page too short to scroll keeps it.
  await b.view(430, 2400);
  await b.go("/saved");
  r = await b.run(`${BAR} const s0 = state(); await scroll(300); return { ...state(), max0: s0.max }`);
  ok(r.max0 <= 0 && r.shown, "short pages: a page that does not scroll keeps it", r);
  // Reduced motion: it moves without animating.
  await b.view(390, 844);
  await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await b.go(LONG);
  r = await b.run(`${BAR} return { duration: parseFloat(getComputedStyle(bar).transitionDuration), ...(await scroll(400)) }`);
  ok(r.duration < 0.01 && r.hidden && r.gone, "reduced motion: hides without a transition", r);
  await b.send("Emulation.setEmulatedMedia", { features: [] });
  r = await b.run(`${BAR} return { duration: parseFloat(getComputedStyle(bar).transitionDuration), property: getComputedStyle(bar).transitionProperty }`);
  ok(r.duration > 0 && r.duration <= 0.25, "otherwise a short slide (at most 250ms)", r);
  // 200% text: the navigation is in the page (static), and scrolling leaves it alone.
  await b.go(LONG);
  r = await b.run(`document.documentElement.style.fontSize = '200%'; await pause(300); ${BAR} const s = await scroll(500); return s`);
  ok(!r.fixed && !r.hidden, "200% text: the navigation in the page is left alone", r);
  // Tablet one-row and desktop: the desktop header is unchanged and nothing is hidden there.
  await b.view(1280, 800);
  await b.go(LONG);
  r = await b.run(`${BAR} await scroll(600); const head = [...document.querySelectorAll('nav[aria-label=Main]')].find((n) => !n.parentElement.classList.contains('@container')); return { hidden: bar.hasAttribute('data-hidden'), header: vis(head), headerTop: Math.round(head.getBoundingClientRect().top + scrollY) }`);
  ok(!r.hidden && r.header, "1280: the header navigation is unchanged and the bar is never marked hidden", r);
  await b.view(390, 844);
});

// Section navigation on phones (2026-12-20): sticky menus keep one row and add "All N"; anchor lists and short selectors
// wrap; the Explorers' modes and long selectors open from a labelled control; the family tree scrolls with arrows below
// it. Everything is read from the rendered page (what is on screen, what overlaps, what a tap does), not from the HTML.
await section("section navigation", async () => {
  const SN = `
    const shown = (e) => vis(e) && e.getBoundingClientRect().right <= innerWidth + 1 && e.getBoundingClientRect().left >= -1;
    const inside = (e, box) => { const r = e.getBoundingClientRect(), b = box.getBoundingClientRect(); return r.left >= b.left - 1 && r.right <= b.right + 1; };
    const seen = (e) => { const r = e.getBoundingClientRect(); let { left, right, top, bottom } = r; for (let a = e.parentElement; a; a = a.parentElement) if (['auto', 'scroll', 'hidden', 'clip'].includes(getComputedStyle(a).overflowX)) { const q = a.getBoundingClientRect(); left = Math.max(left, q.left); right = Math.min(right, q.right); } return { left, right, top, bottom }; };
    const hit = (a, b) => { const r = seen(a), q = seen(b); return r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1; };
    const toggleOf = (root) => [...root.querySelectorAll('button[aria-expanded]')].find(vis);
    const panelOf = (t) => document.getElementById(t.getAttribute('aria-controls'));
    const opts = (root) => [...root.querySelectorAll('a, button:not([aria-expanded]):not([aria-hidden])')];
    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
    const broken = (root) => { const out = []; for (const e of opts(root).filter(vis)) { const cs = getComputedStyle(e), room = e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; e.append(probe);
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { if (probe.contains(n) || n.parentElement.closest('.sr-only')) continue; for (const m of n.data.matchAll(/\\S+/g)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size < 2) continue; probe.textContent = m[0]; if (probe.getBoundingClientRect().width <= room) out.push(m[0]); } }
      probe.remove(); } return out; };
    const overlaps = (root) => { const controls = [...root.querySelectorAll('button[aria-expanded], button[aria-hidden]')].filter(vis); const labels = opts(root).filter(vis); return controls.flatMap((c) => labels.filter((l) => !c.contains(l) && !l.contains(c) && hit(c, l)).map((l) => l.textContent.trim())); };
    const tiny = (root) => [...root.querySelectorAll('a, button')].filter(vis).filter((e) => { const r = e.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).map((e) => e.textContent.trim());`;
  const STICKY = [["/today", "#today-menu"], ["/learn", 'nav[aria-label="On this page"]'], ["/topic/sola-scriptura", 'nav[aria-label="Parts of this answer"]']];
  const ANCHORS = ["/learn/church-history", "/apologetics/protestantism", "/apologetics/subjects/church-and-papacy"];
  const MODES = [["/learn/bible/people", "Bible Explorer modes", "Biblical People"], ["/learn/church-explorer/popes", "Church History Explorer modes", "The Popes"]];
  const SHORT = [["/mass", '[role=tablist][aria-label="Parts of the Mass"]'], ["/learn/faith-journeys", '[aria-labelledby="journey-choose"]'], ["/learn/bible/connections", '[aria-label="Choose a theme"]'], ["/learn/bible/people", '[aria-label="Choose a family or circle"]']];
  const LONG = [["/learn/church-explorer/beliefs", '[aria-label="Choose a belief"]'], ["/learn/church-explorer/popes", '[aria-labelledby="pope-period-label"]'], ["/learn/church-explorer/people", '[aria-labelledby="people-period-label"]']];
  for (const [w, h] of [[320, 640], [390, 844], [430, 932]]) for (const dark of [false, true]) for (const big of [false, true]) {
    if (dark && big) continue;
    const tag = `${w}${dark ? " dark" : ""}${big ? " 200%" : ""}`;
    const grow = big ? "document.documentElement.style.fontSize = '200%'; await pause(400);" : "";
    await b.view(w, h, dark);
    // A. Sticky menus: one row as before, and "All N" beside it that opens every section over the page.
    for (const [p, sel] of STICKY) {
      await b.go(p);
      let r = await b.run(`${grow} ${SN} const nav = document.querySelector(${JSON.stringify(sel)}); nav.scrollIntoView(); await pause(200);
        const t = toggleOf(nav), links = [...nav.querySelectorAll('ul a')].filter((a) => !a.closest('[id]') || !a.closest('[id]').id.startsWith('_'));
        const row = [...nav.querySelectorAll(':scope ul')][0], rowLinks = [...row.querySelectorAll('a')];
        const cur = rowLinks.find((a) => a.getAttribute('aria-current'));
        return { n: rowLinks.length, label: t && label(t), name: t?.textContent.replace(/\\s+/g, ' ').trim(), height: Math.round(nav.getBoundingClientRect().height), overlap: overlaps(nav), small: tiny(nav), overflow: overflow(),
          current: cur ? (shown(cur) && inside(cur, row.parentElement)) || (t && t.textContent.includes(cur.textContent.trim())) : null }`);
      ok(r.label && new RegExp(`All ${r.n}\\b`).test(r.label) && r.overlap.length === 0 && r.small.length === 0 && r.overflow <= 0, `${tag} ${p}: "All ${r.n}" beside the row, overlapping no label`, r);
      ok(r.height <= (big ? 124 : 64), `${tag} ${p}: the menu keeps its height (${r.height}px)`, r.height);
      if (r.current !== null && !big) ok(r.current, `${tag} ${p}: the current section is in sight`, r);
      r = await b.run(`${SN} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(nav); t.focus(); t.click(); await pause(250); const panel = panelOf(t);
        const items = [...panel.querySelectorAll('a')]; const order = items.map((a) => a.getAttribute('href')).join(' '); const rowOrder = [...nav.querySelectorAll(':scope ul')][0] && [...[...nav.querySelectorAll('ul')][0].querySelectorAll('a')].map((a) => a.getAttribute('href')).join(' ');
        const pr = panel.getBoundingClientRect(); const fits = pr.bottom <= innerHeight + 1 || panel.scrollHeight > panel.clientHeight;
        return { open: t.getAttribute('aria-expanded'), shown: vis(panel), order: order === rowOrder, fits, marked: [...panel.querySelectorAll('[aria-current]')].map((a) => a.textContent.trim()), top: Math.round(pr.top), bottom: Math.round(pr.bottom), ih: innerHeight, broken: broken(panel), small: tiny(panel), focus: document.activeElement === t, overflow: overflow() }`);
      ok(r.open === "true" && r.shown && r.order && r.fits && r.broken.length === 0 && r.small.length === 0 && r.focus && r.overflow <= 0, `${tag} ${p}: "All" opens every section, in order, within the screen`, r);
      if (p === "/today") ok(r.marked.length === 1, `${tag} ${p}: the open menu marks the current section`, r.marked);
      r = await b.run(`${SN} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(nav); const panel = panelOf(t); const last = [...panel.querySelectorAll('a')].at(-1); const href = last.getAttribute('href');
        last.click(); await pause(700); return { open: t.getAttribute('aria-expanded'), hidden: !vis(panel), href, hash: location.hash, tv: document.documentElement.dataset.tv ?? null }`);
      ok(r.open === "false" && r.hidden && (r.hash === r.href || r.tv === r.href.slice(1)), `${tag} ${p}: choosing a section closes the menu and goes there`, r);
      r = await b.run(`${SN} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(nav); t.focus(); t.click(); await pause(200); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await pause(200);
        return { open: t.getAttribute('aria-expanded'), focus: document.activeElement === t }`);
      ok(r.open === "false" && r.focus, `${tag} ${p}: Escape closes it and returns focus to the control`, r);
    }
    // B. Anchor lists: every section in sight, wrapped; nothing scrolls sideways.
    for (const p of ANCHORS) {
      await b.go(p);
      const r = await b.run(`${grow} ${SN} const nav = document.querySelector('main nav[aria-label="On this page"]'); const links = [...nav.querySelectorAll('a')];
        return { n: links.length, shown: links.filter(shown).length, scrolls: [...nav.querySelectorAll('*')].some((e) => e.scrollWidth > e.clientWidth + 2 && ['auto', 'scroll'].includes(getComputedStyle(e).overflowX)), broken: broken(nav), small: tiny(nav), height: Math.round(nav.getBoundingClientRect().height), overflow: overflow() }`);
      ok(r.shown === r.n && !r.scrolls && r.broken.length === 0 && r.small.length === 0 && r.overflow <= 0, `${tag} ${p}: all ${r.n} sections in sight, wrapped`, r);
      if (w === 390 && !dark && !big) notes.push(`${p} at 390px: anchor list ${r.height}px, ${r.n} of ${r.n} sections in sight`);
    }
    // C. Explorer modes: a labelled control names the current mode and opens them all.
    for (const [p, nav, current] of MODES) {
      await b.go(p);
      let r = await b.run(`${grow} ${SN} const nav = document.querySelector('nav[aria-label=${JSON.stringify(nav)}]'); const t = toggleOf(nav);
        return { toggle: !!t, says: t?.textContent.replace(/\\s+/g, ' ').trim(), linksShown: [...nav.querySelectorAll('a')].filter(vis).length, height: Math.round(nav.getBoundingClientRect().height), small: t ? tiny(nav) : [] }`);
      ok(r.toggle && r.says.includes(current) && /All \d/.test(r.says) && r.linksShown === 0 && r.small.length === 0, `${tag} ${p}: a control names the current mode and how many there are`, r);
      if (w === 390 && !dark && !big) notes.push(`${p} at 390px: modes ${r.height}px closed`);
      r = await b.run(`${SN} const nav = document.querySelector('nav[aria-label=${JSON.stringify(nav)}]'); const t = toggleOf(nav); t.click(); await pause(250);
        const links = [...nav.querySelectorAll('a')]; const cur = links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.textContent.trim());
        return { n: links.length, shown: links.filter(shown).length, cur, broken: broken(nav), small: tiny(nav), overflow: overflow() }`);
      ok(r.shown === r.n && r.cur.join() === current && r.broken.length === 0 && r.small.length === 0 && r.overflow <= 0, `${tag} ${p}: open, every mode is in sight, the current one marked`, r);
    }
    // D. Short selectors: every option in sight, wrapped.
    for (const [p, sel] of SHORT) {
      await b.go(p);
      const r = await b.run(`${grow} ${SN} const g = document.querySelector(${JSON.stringify(sel)}); const o = [...g.querySelectorAll('button')];
        return { n: o.length, shown: o.filter(shown).length, scrolls: g.scrollWidth > g.clientWidth + 2, broken: broken(g), small: tiny(g), height: Math.round(g.getBoundingClientRect().height), on: o.filter((x) => x.getAttribute('aria-pressed') === 'true' || x.getAttribute('aria-selected') === 'true').length, overflow: overflow() }`);
      ok(r.shown === r.n && !r.scrolls && r.on === 1 && r.broken.length === 0 && r.small.length === 0 && r.overflow <= 0, `${tag} ${p}: all ${r.n} choices in sight, one selected`, r);
      if (w === 390 && !dark && !big) notes.push(`${p} at 390px: selector ${r.height}px, ${r.n} of ${r.n} choices in sight`);
    }
    // E. Long selectors: a labelled control shows the choice and opens all; choosing closes it.
    for (const [p, sel] of LONG) {
      await b.go(p);
      let r = await b.run(`${grow} ${SN} const g = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(g.parentElement.parentElement);
        return { toggle: !!t, says: t?.textContent.replace(/\\s+/g, ' ').trim(), shown: [...g.querySelectorAll('button')].filter(vis).length, small: t ? tiny(t.parentElement) : [] }`);
      ok(r.toggle && /All \d/.test(r.says) && r.shown === 0 && r.small.length === 0, `${tag} ${p}: a control shows the choice and how many there are`, r);
      r = await b.run(`${SN} const g = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(g.parentElement.parentElement); t.focus(); t.click(); await pause(250);
        const o = [...g.querySelectorAll('button')]; const s = { n: o.length, shown: o.filter(shown).length, broken: broken(g), small: tiny(g), overflow: overflow() };
        const pick = o[2]; const name = pick.textContent.replace(/\\s+/g, ' ').replace('Period ', '').trim(); pick.click(); await pause(300); await frame();
        return { ...s, closed: t.getAttribute('aria-expanded') === 'false' && !o.some(vis), says: t.textContent.replace(/\\s+/g, ' ').trim(), name, focus: document.activeElement === t }`);
      ok(r.shown === r.n && r.broken.length === 0 && r.small.length === 0 && r.overflow <= 0, `${tag} ${p}: open, all ${r.n} choices in sight with whole labels`, r);
      ok(r.closed && r.says.includes(r.name.split(' ').slice(0, 3).join(' ')) && r.focus, `${tag} ${p}: choosing closes it, names the choice and returns focus`, r);
    }
    // F. The family tree scrolls sideways; its arrows sit below it and cover nothing.
    await b.go("/learn/bible/people");
    const r = await b.run(`${grow} ${SN} const tree = document.querySelector('ol[aria-label$="by generation"]').closest('.overflow-x-auto'); const wrap = tree.parentElement;
      const arrows = [...wrap.querySelectorAll(':scope > div > button[aria-hidden]')]; const cards = [...tree.querySelectorAll('button')];
      const before = tree.scrollLeft; const next = arrows[1]; if (next && !next.disabled) { next.click(); await pause(700); }
      return { scrolls: tree.scrollWidth > tree.clientWidth + 2, arrows: arrows.length, covered: arrows.flatMap((a) => cards.filter((c) => hit(a, c)).map((c) => c.textContent)), small: arrows.filter((a) => a.getBoundingClientRect().height < 44).length, moved: tree.scrollLeft !== before || !next || next.disabled, keyboard: cards.every((c) => c.tabIndex === 0), overflow: overflow() }`);
    ok((!r.scrolls || (r.arrows === 2 && r.moved)) && r.covered.length === 0 && r.small === 0 && r.keyboard && r.overflow <= 0, `${tag} family tree: arrows below it, covering no person, and they scroll it`, r);
  }
  // Tablet and desktop: the toggles give way to the rows as before; nothing scrolls sideways on desktop.
  for (const [w, h] of [[768, 1024], [1024, 768], [1280, 800]]) {
    await b.view(w, h);
    for (const [p, sel] of STICKY) {
      await b.go(p);
      const r = await b.run(`${SN} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggleOf(nav); const row = [...nav.querySelectorAll('ul')][0]; const links = [...row.querySelectorAll('a')];
        return { toggle: !!t, all: links.every(shown), height: Math.round(nav.getBoundingClientRect().height), overlap: overlaps(nav) }`);
      // The argument pages keep the reading column, where their row scrolls at every width: "All" stays there.
      if (w >= 1024 && p !== "/topic/sola-scriptura") ok(!r.toggle && r.all && r.height <= 64, `${w} ${p}: the row as before, every section in sight, no "All"`, r);
      else ok(r.toggle && r.overlap.length === 0 && r.height <= 64, `${w} ${p}: "All" beside the row, overlapping nothing`, r);
    }
    for (const [p, nav] of MODES) {
      await b.go(p);
      const r = await b.run(`${SN} const n = document.querySelector('nav[aria-label=${JSON.stringify(nav)}]'); const links = [...n.querySelectorAll('a')]; return { toggle: !!toggleOf(n), all: links.every(shown) }`);
      if (w >= 1024) ok(!r.toggle && r.all, `${w} ${p}: every mode in sight, as before`, r);
    }
    for (const [p, sel] of LONG) {
      await b.go(p);
      const r = await b.run(`${SN} const g = document.querySelector(${JSON.stringify(sel)}); return { toggle: !!toggleOf(g.parentElement.parentElement), all: [...g.querySelectorAll('button')].every(shown) }`);
      if (w >= 1024) ok(!r.toggle && r.all, `${w} ${p}: every choice in sight, as before`, r);
    }
  }
  // History: a mode chosen from the control is an ordinary link; Back returns.
  await b.view(390, 844);
  await b.go("/learn/bible/people");
  let r = await b.run(`const n = document.querySelector('nav[aria-label="Bible Explorer modes"]'); n.querySelector('button[aria-expanded]').click(); await pause(200); [...n.querySelectorAll('a')].find((a) => a.getAttribute('href') === '/learn/bible/books').click(); return 1`);
  await b.wait(1500);
  r = await b.run(`return location.pathname`);
  ok(r === "/learn/bible/books", "modes: a mode chosen from the control opens its page", r);
  await b.history(-1);
  r = await b.run(`await pause(300); return location.pathname`);
  ok(r === "/learn/bible/people", "modes: Back returns to the previous mode", r);
  await b.go("/apologetics/protestantism");
  r = await b.run(`const a = document.querySelector('main nav[aria-label="On this page"] a:last-of-type'); const links = [...document.querySelectorAll('main nav[aria-label="On this page"] a')]; const last = links.at(-1); last.click(); await pause(600); const t = document.querySelector(last.getAttribute('href')); return { hash: location.hash, href: last.getAttribute('href'), inView: t.getBoundingClientRect().top < innerHeight }`);
  ok(r.hash === r.href && r.inView, "anchors: a section link goes to its section", r);
  // Reduced motion: the control's chevron turns without animating.
  await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await b.go("/today");
  r = await b.run(`const s = document.querySelector('#today-menu button[aria-expanded] svg'); return parseFloat(getComputedStyle(s).transitionDuration)`);
  ok(r < 0.01, "reduced motion: the control does not animate", r);
  await b.send("Emulation.setEmulatedMedia", { features: [] });
  // The bottom bar still hides as the page scrolls, with the sticky menu in place.
  await b.go("/today");
  r = await b.run(`for (let i = 0; i < 40; i++) { scrollBy({ top: 10, behavior: 'instant' }); await new Promise((r) => requestAnimationFrame(() => r())); } await pause(300);
    const bar = [...document.querySelectorAll('nav[aria-label=Main]')].find((n) => n.parentElement.classList.contains('@container')); const menu = document.querySelector('#today-menu').getBoundingClientRect();
    return { barHidden: bar.hasAttribute('data-hidden'), menuTop: Math.round(menu.top) }`);
  ok(r.barHidden && r.menuTop === 0, "the bottom bar still hides while reading; the sticky menu stays at the top", r);
  // Expanded menus on short and landscape screens (2026-12-20): with the toggle low on the screen or at its top, the tab
  // bar shown or hidden, at normal and 200% text, every option can be scrolled into view inside the menu, is the element
  // a tap at its centre reaches (not the bar, not the page), and a real tap on the last one chooses it.
  const tapAt = async (x, y) => { for (const type of ["mousePressed", "mouseReleased"]) await b.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await b.wait(450); };
  const BAR = `const bar = document.querySelector('[data-tab-bar]'); const fixedBar = () => bar.offsetHeight > 0 && getComputedStyle(bar).position === 'fixed';
    const toggle = (nav) => [...nav.querySelectorAll('button[aria-expanded]')].find(vis);`;
  // Dark changes no geometry, so 390 runs in dark only (light is covered above); 844×390 runs with reduced motion.
  for (const [w, h, dark, motion] of [[320, 568], [390, 844, true], [430, 932], [568, 320], [844, 390, false, true], [932, 430]]) for (const big of [false, true]) {
    // At normal text, only the two shortest screens come near the menu's limits (the others have room to spare).
    if (!big && !((w === 320 && h === 568) || (w === 568 && h === 320))) continue;
    const tag = `${w}×${h}${dark ? " dark" : ""}${motion ? " reduced motion" : ""}${big ? " 200%" : ""}`;
    await b.view(w, h, dark);
    if (motion) await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    for (const [p, sel] of STICKY) {
      await b.go(p);
      if (big) await b.run(`document.documentElement.style.fontSize = '200%'; await pause(400); return 1`);
      for (const where of ["low", "top"]) for (const shown of [true, false]) {
        const at = await b.run(`${BAR} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggle(nav); if (!t) return null;
          if (${shown}) bar.removeAttribute('data-hidden'); else if (fixedBar()) bar.setAttribute('data-hidden', ''); await pause(300);
          const floor = fixedBar() && !bar.hasAttribute('data-hidden') ? innerHeight - bar.offsetHeight : innerHeight;
          if (${where === "top"}) { if (getComputedStyle(nav).position === 'sticky') scrollTo({ top: nav.getBoundingClientRect().top + scrollY + 600, behavior: 'instant' }); else scrollBy({ top: t.getBoundingClientRect().top - 4, behavior: 'instant' }); }
          else scrollBy({ top: t.getBoundingClientRect().bottom - floor + 8, behavior: 'instant' });
          await pause(150); if (${shown}) bar.removeAttribute('data-hidden'); else if (fixedBar()) bar.setAttribute('data-hidden', ''); await pause(300);
          const r = t.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, hit: t.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) }`);
        if (!at) continue;
        const state = `${tag} ${p}, toggle ${where === "low" ? "low on the screen" : "at the top"}, bar ${shown ? "shown" : "hidden"}`;
        ok(at.hit, `${state}: the toggle itself can be tapped`, at);
        await tapAt(at.x, at.y);
        const r = await b.run(`${BAR} const nav = document.querySelector(${JSON.stringify(sel)}); const t = toggle(nav); const panel = document.getElementById(t.getAttribute('aria-controls'));
          const items = [...panel.querySelectorAll('a')], blocked = [];
          for (const a of items) { panel.scrollTop = a.offsetTop - (panel.clientHeight - a.offsetHeight) / 2; await pause(20); const q = a.getBoundingClientRect(); const x = q.left + q.width / 2, y = q.top + q.height / 2;
            const e = y > 0 && y < innerHeight ? document.elementFromPoint(x, y) : null; if (!e || !a.contains(e)) blocked.push(a.textContent.trim() + ' → ' + (e ? (e.closest('[data-tab-bar]') ? 'tab bar' : e.tagName) : 'off screen')); }
          const pr = panel.getBoundingClientRect(), barTop = fixedBar() && !bar.hasAttribute('data-hidden') ? innerHeight - bar.offsetHeight : innerHeight;
          const last = items.at(-1), q = last.getBoundingClientRect();
          return { open: t.getAttribute('aria-expanded'), n: items.length, blocked, clear: pr.bottom <= barTop + 1 && pr.top >= -1, scrolls: panel.scrollHeight > panel.clientHeight + 1, x: q.left + q.width / 2, y: q.top + q.height / 2, href: last.getAttribute('href') }`);
        ok(r.open === "true" && r.blocked.length === 0 && r.clear, `${state}: all ${r.n} options in reach, none under the bar`, r);
        await tapAt(r.x, r.y);
        const c = await b.run(`const nav = document.querySelector(${JSON.stringify(sel)}); const t = [...nav.querySelectorAll('button[aria-expanded]')].find(vis);
          return { open: t?.getAttribute('aria-expanded'), hash: location.hash, tv: document.documentElement.dataset.tv ?? null }`);
        ok(c.open === "false" && (c.hash === r.href || c.tv === r.href.slice(1)), `${state}: a tap on the last option chooses it`, { ...c, href: r.href });
      }
      if (w === 568 || w === 390) {
        // By keyboard: every option, tabbed to in turn, is on the screen and not under the bar; Escape returns focus.
        await b.run(`window.scrollTo({ top: 0, behavior: 'instant' }); await pause(200); document.querySelector('[data-tab-bar]').removeAttribute('data-hidden'); const t = [...document.querySelector(${JSON.stringify(sel)}).querySelectorAll('button[aria-expanded]')].find(vis); t.focus(); return 1`);
        await b.key("Enter");
        const seen = [], count = await b.run(`return document.querySelector(${JSON.stringify(sel)}).querySelectorAll('[id] > ul a').length`);
        for (let i = 0; i < count; i++) {
          await b.key("Tab");
          const f = await b.run(`${BAR} const a = document.activeElement; if (!a.closest('[id]') || a.tagName !== 'A' || !a.closest(${JSON.stringify(sel)})) return null; const q = a.getBoundingClientRect();
            const floor = fixedBar() && !bar.hasAttribute('data-hidden') ? innerHeight - bar.offsetHeight : innerHeight; return { text: a.textContent.trim(), inView: q.top >= -1 && q.bottom <= floor + 1, inMenu: !!a.closest('[aria-expanded] + *, [id] > ul') }`);
          if (!f) break;
          if (f.inMenu) seen.push(f);
        }
        ok(seen.length === count && seen.every((f) => f.inView), `${tag} ${p}: by keyboard, each option is tabbed to on the screen, clear of the bar`, seen.filter((f) => !f.inView));
        await b.key("Escape");
        const e = await b.run(`const t = [...document.querySelector(${JSON.stringify(sel)}).querySelectorAll('button[aria-expanded]')].find(vis); return { open: t.getAttribute('aria-expanded'), focus: document.activeElement === t }`);
        ok(e.open === "false" && e.focus, `${tag} ${p}: Escape closes the menu and returns focus to its toggle`, e);
      }
    }
    if (motion) await b.send("Emulation.setEmulatedMedia", { features: [] });
  }
  // The bar the menu slid away to make room comes back when the menu closes without a choice.
  await b.view(844, 390);
  await b.go("/today");
  r = await b.run(`document.documentElement.style.fontSize = '200%'; await pause(400); const bar = document.querySelector('[data-tab-bar]'); bar.removeAttribute('data-hidden');
    const t = [...document.querySelectorAll('#today-menu button[aria-expanded]')].find(vis); t.click(); await pause(400); const hid = bar.hasAttribute('data-hidden');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await pause(400); return { hid, back: !bar.hasAttribute('data-hidden') }`);
  ok(r.hid && r.back, "landscape at 200%: the bar slides away for the menu and returns when it closes", r);

  // The Today card (2026-12-20): where the date and title would have too little room beside the season's work, the work
  // moves below them, whole, with its attribution; no word is split, nothing is cut off and nothing scrolls sideways.
  for (const [w, h, dark] of [[320, 640], [390, 844], [390, 844, true], [430, 932], [568, 320], [844, 390], [768, 1024], [1024, 768], [1280, 800]]) for (const scale of [100, 200]) {
    const tag = `${w}×${h}${dark ? " dark" : ""} ${scale}%`;
    await b.view(w, h, dark);
    await b.go("/today");
    const r = await b.run(`document.documentElement.style.fontSize = '${scale}%'; await pause(500);
      const date = [...document.querySelectorAll('main p')].find((p) => /[A-Z][a-z]+ \\d{1,2}, \\d{4}/.test(p.textContent)); const fig = document.querySelector('main figure');
      const col = date.parentElement, d = date.getBoundingClientRect(), f = fig.getBoundingClientRect(), rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const split = []; const tw = document.createTreeWalker(col, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) for (const m of n.data.matchAll(/\\S+/g)) { if (/[–—-]/.test(m[0])) continue; const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size > 1) split.push(m[0]); }
      const link = fig.querySelector('a'), img = fig.querySelector('img');
      return { beside: f.left >= d.right - 1, below: f.top >= d.bottom - 1, room: +(col.getBoundingClientRect().width / rem).toFixed(1), split, art: Math.round(f.width), inside: f.left >= 0 && f.right <= innerWidth + 1,
        img: !!img && vis(img) && img.complete && img.naturalWidth > 0, alt: !!img?.alt, link: !!link && vis(link) && label(link).length > 0, overflow: overflow() }`);
    ok(r.split.length === 0 && r.overflow <= 0 && (r.beside ? r.room >= 8.4 : r.below), `${tag} Today card: the date and title read whole, ${r.beside ? `beside the work (${r.room}rem)` : "the work below them"}`, r);
    ok(r.img && r.alt && r.inside && r.art >= 90 && r.link, `${tag} Today card: the work shown whole, with its description and attribution link`, r);
    if (scale === 100) ok(r.beside, `${tag} Today card: at normal text the work stands beside the title, as before`, r);
  }
});

await b.close();

// ——— Find a Parish ———
// Its own browser, with software WebGL so the real map renders. Nothing reaches a third party: the map's style
// (OpenFreeMap) is answered with a minimal local style, or refused to test a map failure, and the location is emulated.
// The church data is the export's own (out/parishes), refused on purpose to test failure and retry. These checks test
// the app's behavior only; they do not verify any parish's information, which comes from OpenStreetMap and is never
// confirmed by this app.
b = await browser({ js: true, webgl: true });
await section("parishes", async () => {
  const origin = BASE;
  const STYLE = Buffer.from(JSON.stringify({ version: 8, sources: {}, layers: [{ id: "bg", type: "background", paint: { "background-color": "#e8e6df" } }] })).toString("base64");
  const mode = { map: "ok", data: "ok" };
  const external = [];
  b.on((m) => {
    if (m.method === "Network.requestWillBeSent" && !m.params.request.url.startsWith(BASE) && !/^(data|blob|about):/.test(m.params.request.url)) external.push(m.params.request.url);
    if (m.method !== "Fetch.requestPaused") return;
    const { requestId, request } = m.params;
    const reply = request.url.includes("tiles.openfreemap.org")
      ? mode.map === "ok"
        ? b.send("Fetch.fulfillRequest", { requestId, responseCode: 200, responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }], body: STYLE })
        : b.send("Fetch.failRequest", { requestId, errorReason: "Failed" })
      : mode.data === "ok" ? b.send("Fetch.continueRequest", { requestId }) : b.send("Fetch.failRequest", { requestId, errorReason: "Failed" });
    reply.catch(() => {});
  });
  await b.send("Network.enable");
  await b.send("Fetch.enable", { patterns: [{ urlPattern: "*tiles.openfreemap.org*" }, { urlPattern: "*/parishes/*" }] });
  const WASHINGTON = { latitude: 38.8977, longitude: -77.0365, accuracy: 30 };
  const place = async (where) => {
    await b.send("Browser.grantPermissions", { permissions: ["geolocation"], origin });
    await b.send("Emulation.setGeolocationOverride", where ?? {});
  };
  const locate = () => b.run(`[...document.querySelectorAll('main button')].find((x) => /current location/i.test(x.textContent)).click();
    for (let i = 0; i < 100; i++) { await pause(100); const t = [...document.querySelectorAll('main [role=status], main [role=alert]')].map((x) => x.textContent).join(' '); if (/found|could not|not available|turned off|took too long/i.test(t)) break; }
    await pause(900); return 1`);
  const state = () => b.run(`const m = document.querySelector('main'); const items = [...m.querySelectorAll('li[id^="church-"]')];
    return { status: [...m.querySelectorAll('[role=status]')].map((x) => x.textContent.trim()).join(' '), alert: [...m.querySelectorAll('[role=alert]')].filter(vis).map((x) => x.textContent.trim()).join(' '),
      items: items.length, directions: items.filter((li) => li.querySelector('summary')).length, show: items.filter((li) => [...li.querySelectorAll('button')].some((x) => /show on map/i.test(x.textContent))).length,
      markers: document.querySelectorAll('.parish-marker').length, canvas: !!m.querySelector('canvas.maplibregl-canvas'), mapFailed: /map couldn.t load/i.test(m.innerText),
      masstimes: !!m.querySelector('a[href="https://masstimes.org/"]'), confirm: /confirm Mass times and parish details/i.test(m.textContent), notParish: /not necessarily a parish/i.test(m.textContent),
      notVerified: /not verified by any diocese/i.test(m.textContent), overflow: overflow() }`);

  // The page before a search: the button, the honest fallback, the data disclosures.
  await b.view(390, 844);
  await b.go("/find-a-parish");
  let r = await state();
  ok(r.masstimes && r.notVerified && r.items === 0 && r.overflow <= 0, "before a search: the location button, the MassTimes.org fallback and the data disclosure", r);
  ok(await b.run(`return /isn.t available on this site/i.test(document.querySelector('main').innerText) && !document.querySelector('main input[type=search], main form[role=search]')`), "no typed place search in production (nothing is sent to a geocoder)");

  // Location allowed: results, list and markers agree, the disclosures, and nothing sent elsewhere.
  external.length = 0;
  await place(WASHINGTON);
  await locate();
  r = await state();
  ok(/\d+ Catholic church(es)? found near your location/.test(r.status) && r.items > 0, "location allowed: churches found", r.status);
  ok(r.canvas && !r.mapFailed && r.markers === r.items, "the map shows one numbered marker per listed church", r);
  ok(r.directions === r.items && r.show === r.items, "every church has directions and a Show on map button", r);
  ok(r.confirm && r.notParish && r.notVerified, "the results keep their warnings: confirm details, not necessarily a parish, not verified", r);
  ok(external.every((u) => u.includes("tiles.openfreemap.org")) && !external.some((u) => /38\.89|-77\.03/.test(u)), "no request leaves the site except the (stand-in) map style, and none carries the location", external.slice(0, 3));
  const d = await b.run(`return [...document.querySelectorAll('main li[id^="church-"]')].map((li) => li.textContent.match(/([\\d.]+) (mi|km)/)?.[1]).map(Number)`);
  ok(d.every((x, i) => i === 0 || x >= d[i - 1]), "nearest first", d.slice(0, 5));

  // Selection: a marker selects and focuses its list entry; Show on map highlights its marker.
  r = await b.run(`document.querySelectorAll('.parish-marker')[2].click(); await pause(600); const a = document.activeElement; return { focused: a.id, selected: document.querySelectorAll('.parish-marker')[2].classList.contains('is-selected') }`);
  const third = await b.run(`return document.querySelectorAll('main li[id^="church-"]')[2].id`);
  ok(r.focused === third && r.selected, "a marker selects its church and moves focus to it in the list", r);
  r = await b.run(`const li = document.querySelectorAll('main li[id^="church-"]')[0]; [...li.querySelectorAll('button')].find((x) => /show on map/i.test(x.textContent)).click(); await pause(500); return document.querySelectorAll('.parish-marker')[0].classList.contains('is-selected')`);
  ok(r, "Show on map highlights the church's marker");

  // Keyboard: from the results heading, every Tab stop has a visible focus ring; markers stay out of the Tab order.
  r = await b.run(`return [...document.querySelectorAll('.parish-marker')].every((x) => x.tabIndex === -1)`);
  ok(r, "map markers are out of the Tab order (the list has the same items)");
  await b.run(`const h = document.querySelector('main h2[tabindex], main [tabindex="-1"]'); (h ?? document.querySelector('main h1')).focus(); return 1`);
  const stops = [];
  for (let i = 0; i < 12; i++) { await b.key("Tab"); stops.push(await b.run(`const a = document.activeElement; return { what: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 30), ring: ring(), inMain: !!a.closest('main') }`)); }
  ok(stops.every((x) => x.ring && x.inMain), "Tab through the results: every stop in the page has a visible focus ring", stops.filter((x) => !x.ring || !x.inMain));
  r = await b.run(`const s = document.querySelector('main li[id^="church-"] summary'); s.focus(); return 1`);
  await b.key("Enter");
  r = await b.run(`const d = document.querySelector('main li[id^="church-"] details'); return { open: d.open, links: [...d.querySelectorAll('a')].filter(vis).map((a) => new URL(a.href).host) }`);
  ok(r.open && r.links.length >= 3, "Directions opens from the keyboard, with links to map apps", r);

  // The map's attribution and "Show all results" never overlap, at phone and larger widths, light and dark, and with
  // 200% text; the attribution stays whole inside the map.
  for (const [w, h] of [[320, 640], [375, 812], [390, 844], [430, 932], [768, 1024], [1280, 800]]) for (const dark of [false, true]) {
    await b.view(w, h, dark);
    await b.go("/find-a-parish", 300);
    await locate();
    for (const big of w === 390 && !dark ? [false, true] : [false]) {
      if (big) await b.run(`document.documentElement.style.fontSize = '200%'; await pause(700); return 1`);
      r = await b.run(`const btn = [...document.querySelectorAll('main button')].find((x) => /show all results/i.test(x.textContent)); const at = document.querySelector('.maplibregl-ctrl-attrib'); const map = document.querySelector('.parish-map');
        if (!btn || !at || !map) return { missing: [!btn, !at, !map] };
        btn.scrollIntoView({ block: 'center' }); await pause(200);
        // Probe the button's middle and the ends of its straight edges (hit-testing follows its rounded ends).
        const B = btn.getBoundingClientRect(), A = at.getBoundingClientRect(), M = map.getBoundingClientRect();
        const apart = B.bottom <= A.top || A.bottom <= B.top || B.right <= A.left || A.right <= B.left;
        const hits = [[B.left + B.height / 2, B.top + 3], [B.right - B.height / 2, B.bottom - 3], [B.left + B.width / 2, B.top + B.height / 2]].every(([x, y]) => btn.contains(document.elementFromPoint(x, y)));
        return { apart, hits, whole: A.top >= M.top - 1 && A.bottom <= M.bottom + 1 && A.left >= M.left - 1 && A.right <= M.right + 1, osm: [...at.querySelectorAll('a')].some((a) => a.href === 'https://www.openstreetmap.org/copyright'), tall: B.height >= 44, overflow: overflow() }`);
      ok(r.apart && r.hits && r.whole && r.osm && r.tall && r.overflow <= 0, `${w}${dark ? " dark" : ""}${big ? " at 200% text" : ""}: the attribution is whole and clear of "Show all results"`, r);
    }
  }

  // Location refused, and unavailable: a clear message, the fallback, and no results.
  await b.view(390, 844);
  await b.send("Browser.setPermission", { permission: { name: "geolocation" }, setting: "denied", origin });
  await b.go("/find-a-parish");
  await locate();
  r = await state();
  ok(/turned off for this site/i.test(r.alert) && /MassTimes\.org/.test(r.alert) && r.items === 0, "location refused: says how to allow it and offers MassTimes.org", r.alert);
  await place(null);
  await b.go("/find-a-parish");
  await locate();
  r = await state();
  ok(/isn.t available right now/i.test(r.alert) && /MassTimes\.org/.test(r.alert) && r.items === 0, "location unavailable: says so and offers MassTimes.org", r.alert);
  // A location request that times out. Waiting out the app's real 10-second limit would make the run slow and
  // timing-dependent, so the browser's location call is replaced, for this page load only, by one that reports the
  // standard TIMEOUT error: this tests the app's handling of a timeout, not the browser's timer.
  const stub = await b.send("Page.addScriptToEvaluateOnNewDocument", { source: "navigator.geolocation.getCurrentPosition = (ok, fail) => setTimeout(() => fail({ code: 3, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3, message: 'Timeout expired' }), 50);" });
  await b.go("/find-a-parish");
  await locate();
  r = await state();
  await b.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: stub.identifier });
  ok(/took too long/i.test(r.alert) && /MassTimes\.org/.test(r.alert) && r.items === 0, "location timed out: says so, invites a retry and offers MassTimes.org", r.alert);

  // No churches nearby (mid-Atlantic): an honest empty result.
  await place({ latitude: 30, longitude: -40, accuracy: 30 });
  await b.go("/find-a-parish");
  await locate();
  r = await state();
  ok(/No Catholic churches found/.test(r.status) && /doesn.t mean there are none/i.test(await b.run(`return document.querySelector('main').innerText`)) && r.items === 0, "no churches nearby: an honest empty result that does not claim there are none", r.status);

  // The church data cannot load; then it can, and trying again works.
  await place(WASHINGTON);
  mode.data = "fail";
  await b.go("/find-a-parish");
  await locate();
  r = await state();
  ok(/could not be loaded/i.test(r.alert) && r.items === 0, "church data unavailable: says so, with no results", r.alert);
  mode.data = "ok";
  await locate();
  r = await state();
  ok(r.items > 0 && /found near your location/.test(r.status), "trying again after the data returns: churches found", r.status);

  // The map cannot load: the list still has every church, with directions; no Show on map buttons.
  mode.map = "fail";
  await b.go("/find-a-parish");
  await locate();
  await b.wait(1500);
  r = await state();
  ok(r.mapFailed && r.items > 0 && r.directions === r.items && r.show === 0 && r.overflow <= 0, "map unavailable: the list stands alone, with every church's directions", r);
  mode.map = "ok";
  await b.send("Fetch.disable");
});

await b.close();

// ——— JavaScript off ———
b = await browser({ js: false });

await section("no-js mass", async () => {
  for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1440, 900]]) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go("/mass");
    const r = await b.run(`return { overflow: overflow(), sections: ${JSON.stringify(SECTIONS)}.map((id) => vis(document.getElementById(id))),
      panels: [...document.querySelectorAll('[data-choice]')].filter(vis).map((p) => p.dataset.choice), moments: [...document.querySelectorAll('li[id^="mass-"]')].filter(vis).map((m) => m.id),
      headings: [...document.querySelectorAll('[data-choice] h3')].filter(vis).length, index: [...document.querySelectorAll('#follow details a')].length, summary: vis(document.querySelector('#follow summary')),
      inert: [...document.querySelectorAll('#follow [role=tab]')].filter(vis).length, guides: [...document.querySelectorAll('#first-time a[href$=".pdf"]')].filter(vis).length, dups: dupIds() }`);
    ok(r.overflow <= 0, `${tag}: no horizontal overflow`, r.overflow);
    ok(r.sections.every(Boolean), `${tag}: all six sections shown`, r.sections);
    ok(r.panels.join() === GROUPS.join() && r.moments.join() === MOMENTS.join() && r.headings >= 5, `${tag}: every group and all 41 moments shown, in order`, [r.panels, r.moments.length]);
    ok(r.summary && r.index === 41 && r.guides === 2 && r.dups.length === 0, `${tag}: the moment index and both guides work without JavaScript; no duplicate ids`, r);
    if (w === 390 && !dark) notes.push(`without JavaScript, /mass shows every group and moment; its ${r.inert} group buttons stay visible but do nothing (inert)`);
  }
  await b.view(390, 844);
  // Direct anchors and the index: the browser follows the anchor.
  for (const s of ["mass-sign-of-the-cross", "mass-gloria", "mass-gospel", "mass-homily", "mass-creed", "mass-preparation-of-the-gifts", "mass-consecration", "mass-lords-prayer", "mass-communion", "mass-dismissal"]) {
    await b.go(`/mass#${s}`);
    const t = await b.run(`return top(document.getElementById('${s}'))`);
    ok(t > -10 && t < 300, `direct link /mass#${s}: in view`, t);
  }
  await b.go("/mass");
  for (const s of MOMENTS) {
    // Timers do not run without JavaScript, so nothing here waits; following an anchor is synchronous.
    const r = await b.run(`const d = document.querySelector('#follow details'); d.open = true; d.querySelector('a[href="#${s}"]').click(); return { hash: location.hash, top: top(document.getElementById('${s}')) }`);
    ok(r.hash === `#${s}` && r.top > -10 && r.top < 300, `index → ${s}: the browser goes to the moment`, r);
  }
  await b.go("/category/mass");
  ok(await b.run(`return [...document.querySelectorAll('li[id^="mass-"]')].filter(vis).length`) === 41, "/category/mass: all 41 moments shown");
  for (const [i, slug] of MOMENTS.entries()) {
    await b.go(`/topic/${slug}`);
    const r = await b.run(`const s = document.getElementById('at-this-moment'); return { shown: vis(s), n: ((s?.innerText ?? '').match(/part (\\d+) of 41/) ?? [])[1], link: vis(s?.querySelector('a[href="/mass#${slug}"]')), overflow: overflow() }`);
    ok(r.shown && r.n === String(i + 1) && r.link && r.overflow <= 0, `/topic/${slug}: the strip and its link shown`, r);
  }
  await b.go("/topic/first-time-at-mass");
  const f = await b.run(`return { next: vis(document.getElementById('first-mass-next')), open: [...document.querySelectorAll('main p')].filter(vis).some((x) => x.textContent.startsWith('Why Catholics go to Mass')) }`);
  ok(f.next && f.open, "/topic/first-time-at-mass: the guidance and where to go next shown", f);
});

await section("no-js experiences", async () => {
  for (const [w, h] of [[320, 640], [390, 844], [1440, 900]]) for (const dark of [false, true]) {
    const tag = `${w}${dark ? " dark" : ""}`;
    await b.view(w, h, dark);
    await b.go("/topic/capital-sins");
    let r = await b.run(`const s = document.getElementById('from-vice-to-virtue'); const p = [...s.querySelectorAll('[role=tabpanel]')];
      return { shown: p.filter(vis).map((x) => x.querySelector('h3')?.textContent.replace(/\\s+/g, ' ').trim()), back: [...s.querySelectorAll('[data-back]')].filter(vis).length, inert: [...s.querySelectorAll('[role=tab]')].filter(vis).length, overflow: overflow() }`);
    if (w === 390 && !dark) notes.push(`without JavaScript, the Warfare virtue chooser shows all seven pairings; its ${r.inert} sin buttons stay visible but inert`);
    ok(r.shown.length === 7 && VIRTUES.every((v, i) => r.shown[i]?.includes(v)) && r.back === 0 && r.overflow <= 0, `${tag} Warfare: all seven virtues shown, no inert Back`, r);
    await b.go("/start");
    r = await b.run(`const g = document.querySelector('[data-ocia-periods]'); return { shown: [...g.querySelectorAll('[id$="-panel"]')].filter(vis).length, inert: [...g.querySelectorAll('[data-milestone]')].filter(vis).length, overflow: overflow() }`);
    if (w === 390 && !dark) notes.push(`without JavaScript, the OCIA journey shows all five milestones; ${r.inert} milestone buttons stay visible but inert`);
    ok(r.shown === 5 && r.overflow <= 0, `${tag} OCIA: all five milestones shown`, r);
    await b.go("/apologetics");
    r = await b.run(`return { exp: [...document.querySelectorAll('[data-experience]')].filter(vis).length, cmp: [...document.querySelectorAll('#compare [role=tabpanel]')].filter(vis).length, inert: [...document.querySelectorAll('#compare [role=tab]')].filter(vis).length, overflow: overflow() }`);
    if (w === 390 && !dark) notes.push(`without JavaScript, Defend shows all four experiences and nine comparisons; ${r.inert} comparison buttons stay visible but inert (the experience links work as anchors)`);
    ok(r.exp === 4 && r.cmp === 9 && r.overflow <= 0, `${tag} Defend: four experiences and nine comparisons shown`, r);
    await b.go("/topic/sola-scriptura");
    r = await b.run(`const p = [...document.querySelectorAll('[data-chooser] [role=tabpanel]')]; return { n: p.length, shown: p.filter(vis).length }`);
    ok(r.n > 0 && r.shown === r.n, `${tag} shared chooser: every panel shown`, r);
  }
  // Section navigation without JavaScript (2026-12-20): no control that needs script is shown, and every option the
  // page offers is on screen (the sticky rows still scroll sideways, as before).
  for (const big of [false, true]) {
    await b.view(390, 844);
    for (const [p, sel, all] of [["/today", "#today-menu", false], ["/learn", 'nav[aria-label="On this page"]', false], ["/topic/sola-scriptura", 'nav[aria-label="Parts of this answer"]', false],
      ["/learn/bible/people", 'nav[aria-label="Bible Explorer modes"]', true], ["/learn/church-explorer/popes", 'nav[aria-label="Church History Explorer modes"]', true],
      ["/learn/church-explorer/beliefs", '[aria-label="Choose a belief"]', true], ["/learn/church-explorer/popes", '[aria-labelledby="pope-period-label"]', true],
      ["/apologetics/protestantism", 'main nav[aria-label="On this page"]', true], ["/learn/faith-journeys", '[aria-labelledby="journey-choose"]', true], ["/mass", '[role=tablist][aria-label="Parts of the Mass"]', true]]) {
      await b.go(p);
      if (big) { await b.run(`document.documentElement.style.fontSize = '200%'; return 1`); await b.wait(300); }
      const r = await b.run(`const g = document.querySelector(${JSON.stringify(sel)}); const box = g.closest('nav') ?? g;
        const o = [...(g.matches('nav') ? g.querySelector('ul') : g).querySelectorAll('a, button:not([aria-expanded])')];
        const toggles = [...document.querySelectorAll('button[aria-expanded]')].filter((t) => box.contains(t) || document.getElementById(t.getAttribute('aria-controls'))?.contains(g)).filter(vis).length;
        const onScreen = o.filter((e) => vis(e) && e.getBoundingClientRect().left >= -1 && e.getBoundingClientRect().right <= innerWidth + 1).length;
        return { n: o.length, shown: o.filter(vis).length, onScreen, toggles, overflow: overflow() }`);
      ok(r.toggles === 0 && r.shown === r.n && (!all || r.onScreen === r.n) && r.overflow <= 0, `${big ? "200% " : ""}${p} ${sel.slice(0, 40)}: without JavaScript, no script control and ${all ? "every option on screen" : "the row as before"}`, r);
    }
  }
  // The Today card without JavaScript (2026-12-20): its fallback and the space kept for the work wrap at enlarged text;
  // nothing is split letter by letter or scrolls sideways.
  for (const [w, h] of [[320, 640], [390, 844]]) for (const scale of [100, 200]) {
    await b.view(w, h);
    await b.go("/today");
    await b.run(`document.documentElement.style.fontSize = '${scale}%'; return 1`);
    await b.wait(300);
    const r = await b.run(`const fig = document.querySelector('main figure'); const box = fig.parentElement; const text = box.firstElementChild;
      const split = []; const tw = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) for (const m of n.data.matchAll(/\\S+/g)) { if (/[–—-]/.test(m[0])) continue; const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size > 1) split.push(m[0]); }
      const f = fig.getBoundingClientRect(); return { text: text.textContent.trim().slice(0, 40), shown: vis(text), split, inside: f.left >= 0 && f.right <= innerWidth + 1, overflow: overflow() }`);
    ok(r.shown && r.split.length === 0 && r.inside && r.overflow <= 0, `${w} ${scale}% Today card without JavaScript: its words read whole, nothing off the screen`, r);
  }
  // The mobile bar does not hide without JavaScript: it stays, fixed, as the page scrolls.
  for (const [w, h] of [[320, 640], [390, 844], [430, 932]]) {
    await b.view(w, h);
    await b.go("/topic/baptism");
    // (Page timers do not run without JavaScript, so the page is scrolled in one step and measured after a wait.)
    await b.run(`window.scrollTo({ top: 600, behavior: 'instant' }); return 1`);
    await b.wait(300);
    const r = await b.run(`const bar = [...document.querySelectorAll('nav[aria-label=Main]')].find((n) => n.parentElement.classList.contains('@container')); const t = bar.getBoundingClientRect().top;
      return { y: Math.round(scrollY), shown: t < innerHeight - 64, hidden: bar.hasAttribute('data-hidden'), links: [...bar.querySelectorAll('a')].filter(vis).length }`);
    ok(r.y >= 500 && r.shown && !r.hidden && r.links === 9, `${w}: the mobile navigation stays in view as the page scrolls`, r);
  }
  for (const p of SHARED) {
    await b.view(390, 844);
    await b.go(p);
    const r = await b.run(`return { overflow: overflow(), h1: document.querySelectorAll('h1').length, text: document.querySelector('main').innerText.length }`);
    ok(r.overflow <= 0 && r.h1 === 1 && r.text > 400, `${p}: renders its content without JavaScript`, r);
  }
});

await b.close();
cleanup();

// Report.
let passed = 0;
for (const t of tally.values()) { passed += t.pass; }
const total = passed + failed;
if (total === 0) { console.error("check:browser ran no checks"); process.exit(1); }
for (const n of notes) console.log(`note: ${n}`);
console.log(failed ? `\n${failed} of ${total} browser checks FAILED` : `\n${total}/${total} browser checks passed (JavaScript on and off; ${tally.size} suites)`);
process.exit(failed ? 1 : 0);
