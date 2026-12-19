// Sacred art (2026-12-15): every work shown in the app has its two local files at the recorded size, a public-domain or
// CC0 licence with its source and credit, alt text and context, and a record on /sacred-art; every placement names a
// real work and a real place; the export stays within Cloudflare Pages' limits. Structural only: it cannot judge an
// attribution or a licence, which were verified against each Commons file page when the work was added.
// Run after `npm run build`: npm run check:art
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const { artworks, artPlacement } = await import(`${R}/content/art.ts`);
const C = await import(`${R}/content/index.ts`);
const { mysteries, prayerCollections } = await import(`${R}/content/prayers.ts`);
const { eras } = await import(`${R}/content/salvation-history.ts`);
const { periods } = await import(`${R}/content/church-history/index.ts`);
const { beliefs } = await import(`${R}/content/beliefs/index.ts`);
const { apologeticsSubjects, evidenceStrands } = await import(`${R}/content/apologetics.ts`);
const { journeys } = await import(`${R}/content/faith-journeys.ts`);
const { ociaPeriods } = await import(`${R}/content/ocia-companion.ts`);
let pass = 0,
  fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));

// Each work.
const ids = new Set();
const KINDS = [
  "painting",
  "fresco",
  "icon",
  "mosaic",
  "illumination",
  "drawing",
  "photograph",
];
for (const a of artworks) {
  ok(
    /^[a-z0-9-]+$/.test(a.id) && !ids.has(a.id),
    `${a.id}: a unique lower-case id`,
  );
  ids.add(a.id);
  for (const f of [
    "title",
    "artist",
    "collection",
    "source",
    "licence",
    "credit",
    "context",
    "alt",
  ])
    ok(typeof a[f] === "string" && a[f].trim().length > 1, `${a.id}: ${f}`);
  ok(
    /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(a.source),
    `${a.id}: source is its Commons file page`,
  );
  ok(
    /^(Public domain|CC0)/.test(a.licence),
    `${a.id}: public domain or CC0 (${a.licence})`,
  );
  ok(!/\bCC BY\b/.test(a.licence), `${a.id}: no attribution licence`);
  ok(KINDS.includes(a.kind), `${a.id}: kind`);
  ok(
    a.alt.length >= 30 &&
      a.alt.length <= 260 &&
      !/^(image|picture|painting) of/i.test(a.alt),
    `${a.id}: alt text describes the work (30–260 characters)`,
  );
  ok(a.context.length >= 60, `${a.id}: context`);
  ok(
    !a.institutionUrl || a.institutionUrl.startsWith("https://"),
    `${a.id}: institution link`,
  );
  // The two files, at the recorded size.
  for (const [suffix, w] of [
    ["l", a.width],
    ["s", Math.round(a.width / 2)],
  ]) {
    const f = `${R}/public/art/${a.id}-${suffix}.jpg`;
    if (!existsSync(f)) {
      ok(false, `${a.id}: public/art/${a.id}-${suffix}.jpg exists`);
      continue;
    }
    const out = execFileSync(
      "sips",
      ["-g", "pixelWidth", "-g", "pixelHeight", f],
      { encoding: "utf8" },
    );
    const [, pw] = out.match(/pixelWidth: (\d+)/),
      [, ph] = out.match(/pixelHeight: (\d+)/);
    ok(
      Math.abs(Number(pw) - w) <= 1,
      `${a.id}-${suffix}: width ${pw} matches ${w}`,
    );
    if (suffix === "l")
      ok(Number(ph) === a.height, `${a.id}: height ${ph} matches ${a.height}`);
    const kb = statSync(f).size / 1024;
    ok(
      kb <= (suffix === "l" ? 420 : 140),
      `${a.id}-${suffix}: ${Math.round(kb)} KB within budget`,
    );
  }
}
// No stray files.
const files = readdirSync(`${R}/public/art`).filter((f) => !f.startsWith("."));
for (const f of files)
  ok(
    ids.has(f.replace(/-[ls]\.jpg$/, "")) && /-[ls]\.jpg$/.test(f),
    `public/art/${f} belongs to a work`,
  );

// Placements: real works in real places.
const places = {
  page: [
    "home",
    "learn",
    "pray",
    "live",
    "warfare",
    "mass",
    "becoming-catholic",
    "studies",
    "faith-journeys",
    "start",
    "apologetics",
  ],
  season: [
    "advent",
    "christmas",
    "lent",
    "holy-week",
    "triduum",
    "easter",
    "ordinary",
  ],
  mystery: mysteries.flatMap((m) => m.items.map(([t]) => t)),
  era: eras.map((e) => e.slug),
  period: periods.map((p) => p.slug),
  topic: C.topics.map((t) => t.slug),
  subject: apologeticsSubjects.map((s) => s.slug),
  belief: beliefs.map((b) => b.slug),
  journey: journeys.map((j) => j.id),
  ocia: [...ociaPeriods.map((p) => p.id), "growth", "mass-and-sacraments", "daily-life", "after-ocia"],
  today: ["scripture", "morning", "walking", "evening", "sunday", "live"],
  evidence: evidenceStrands.map((s) => s.id),
  learn: ["foundations", "bible-explorer", "church-explorer", ...["encounter", "jesus", "scripture", "church", "beliefs", "live", "deepen"].map((s) => `step-${s}`)],
  // Pray (2026-12-18): prayer collections, never the crisis-adjacent Seasons of Life.
  prayer: prayerCollections.map((c) => c.slug).filter((s) => s !== "seasons-of-life"),
  // Live (2026-12-18): the four ways into Live.
  live: ["blessings", "growth", "hope", "living"],
  // Spiritual Warfare (2026-12-18): the hub's four ways in, by their section anchors.
  warfare: ["spiritual-world", "temptation", "strengthen", "further"],
};
const used = new Set();
for (const [kind, map] of Object.entries(artPlacement)) {
  ok(places[kind], `placement kind ${kind} is known`);
  for (const [key, id] of Object.entries(map)) {
    ok(places[kind]?.includes(key), `${kind} "${key}" is a real place`);
    ok(ids.has(id), `${kind} "${key}" → ${id} is a work`);
    used.add(id);
  }
}
for (const id of ids) ok(used.has(id), `${id} appears somewhere`);
ok(
  places.mystery.length === 20 &&
    places.mystery.every((t) => artPlacement.mystery[t]),
  "all twenty mysteries of the Rosary have art",
);
// Held topics carry no art (they wait for qualified or pastoral review).
for (const t of C.topics)
  if (t.support === "crisis")
    ok(!artPlacement.topic[t.slug], `${t.slug}: no art on a crisis page`);

// The built pages: the record page carries every work, and captions link to it.
const html = (route) => {
  const f = `${R}/.next/server/app${route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const record = html("/sacred-art");
ok(record.length > 0, "/sacred-art is built");
for (const id of ids)
  ok(record.includes(`id="${id}"`), `/sacred-art has a record for ${id}`);
ok(
  /an artist(&#x27;|')s interpretation/.test(record),
  "/sacred-art distinguishes interpretation from documentation",
);
const home = html("/index");
if (artPlacement.page.home) {
  ok(
    home.includes(`/art/${artPlacement.page.home}-l.jpg`) &&
      home.includes('fetchPriority="high"'),
    "Home: the hero art loads first",
  );
  ok(
    home.includes(`href="/sacred-art#${artPlacement.page.home}"`),
    "Home: the hero art links to its record",
  );
}
const rosary = html("/prayer/rosary");
ok(
  places.mystery.every((t) =>
    rosary.includes(`/art/${artPlacement.mystery[t]}-`),
  ),
  "the Rosary page shows each mystery's art",
);
for (const [route, label] of [
  ["/learn", "Learn"],
  ["/prayer", "Pray"],
  ["/live", "Live"],
  ["/category/spiritual-warfare", "Warfare"],
]) {
  const h = html(route);
  ok(
    /<img[^>]+src="\/art\/[^"]+"[^>]+width="\d+"[^>]+height="\d+"/.test(
      h.replace(/\n/g, " "),
    ) || /<img[^>]+width="\d+"[^>]+height="\d+"[^>]+src="\/art\//.test(h),
    `${label}: art with explicit dimensions`,
  );
}
// Every art image anywhere is local and sized, and nothing but /art is requested from an <img>.
let imgs = 0;
for (const route of [
  "/index",
  "/learn",
  "/prayer",
  "/prayer/rosary",
  "/live",
  "/sacred-art",
  "/category/spiritual-warfare",
  "/category/mass",
  "/mass",
]) {
  for (const tag of html(route).match(/<img\b[^>]*>/g) ?? []) {
    if (!tag.includes("/art/")) continue;
    imgs++;
    ok(
      /\bwidth="\d+"/.test(tag) &&
        /\bheight="\d+"/.test(tag) &&
        /\balt="/.test(tag),
      `${route}: an art image without width, height or alt`,
    );
    ok(!/src="https?:/.test(tag), `${route}: an external art image`);
  }
}
ok(imgs > 30, `art images found in the built pages (${imgs})`);

// Deployment limits (Cloudflare Pages: 20,000 files, 25 MiB a file).
const count = (d) =>
  readdirSync(d, { withFileTypes: true }).reduce(
    (n, e) => n + (e.isDirectory() ? count(`${d}/${e.name}`) : 1),
    0,
  );
if (existsSync(`${R}/out`))
  ok(count(`${R}/out`) < 19000, "out/ stays under 19,000 files");
const artKB =
  files.reduce((n, f) => n + statSync(`${R}/public/art/${f}`).size, 0) / 1024;
ok(
  artKB < 30 * 1024,
  `public/art totals ${Math.round((artKB / 1024) * 10) / 10} MB (under 30 MB)`,
);
console.log(
  `art: ${artworks.length} works, ${files.length} files, ${Math.round((artKB / 1024) * 10) / 10} MB, ${imgs} images in sampled pages`,
);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
