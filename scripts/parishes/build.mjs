#!/usr/bin/env node
// Builds the Find a Parish dataset from OpenStreetMap (ODbL) into public/parishes/.
// Dataset tooling only: the runtime app never imports this file. See docs/find-a-parish-plan.md.
//
//   npm run parishes:build                      fetch a fresh extract from QLever and build
//   npm run parishes:build -- --input FILE.tsv  rebuild from a saved extract (reproducible)
//   npm run parishes:build -- --out DIR         write somewhere other than public/parishes
//
// Every fresh extract is saved to .parish-data/extract-<date>.tsv (git-ignored) so a build can be repeated
// exactly. The new dataset is written to a temporary folder and swapped in only when complete, so a failed
// run leaves the previous dataset in place.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CELL_DEGREES, EASTERN_RITES, LATIN_DENOMINATIONS, cellOf, distanceKm, normalizeName, safePhone, safeWebsite } from "../../lib/parishes.ts";

const ENDPOINT = "https://qlever.dev/api/osm-planet"; // Public, read-only OSM query service (University of Freiburg).
const USER_AGENT = "catholic-companion-parish-data/1.0 (monthly dataset build)";
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const OUT = opt("--out") ?? "public/parishes";
const RAW_DIR = ".parish-data";

const DENOMINATIONS = [...LATIN_DENOMINATIONS, ...Object.keys(EASTERN_RITES)];
const KEYS = ["building", "place_of_worship", "website", "contact:website", "phone", "contact:phone", "addr:housenumber", "addr:street", "addr:city", "historic", "disused", "abandoned", "end_date"];
const v = (k) => `?${k.replace(/:/g, "_")}`;

// Named places of worship tagged with a Catholic denomination. Names are never used to decide what is Catholic.
const QUERY = `PREFIX osmkey: <https://www.openstreetmap.org/wiki/Key:>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX geof: <http://www.opengis.net/def/function/geosparql/>
SELECT ?osm ?c ?name ?den ${KEYS.map(v).join(" ")} WHERE {
  ?osm osmkey:amenity "place_of_worship" ; osmkey:denomination ?den ; osmkey:name ?name .
  VALUES ?den { ${DENOMINATIONS.map((d) => JSON.stringify(d)).join(" ")} }
  ?osm geo:hasGeometry/geo:asWKT ?w . BIND(geof:centroid(?w) AS ?c)
  ${KEYS.map((k) => `OPTIONAL { ?osm <https://www.openstreetmap.org/wiki/Key:${k}> ${v(k)} }`).join("\n  ")}
}`;

// Not churches (or not in use): shrines, grottoes, wells, crosses, ruins, closed or former buildings.
const EXCLUDE = {
  place_of_worship: new Set(["lourdes_grotto", "holy_well", "wayside_shrine", "wayside_chapel", "cross", "wayside_cross", "mass_rock", "calvary", "shrine"]),
  building: new Set(["wayside_shrine", "shrine", "ruins"]),
  historic: new Set(["wayside_shrine", "wayside_chapel", "wayside_cross", "ruins", "memorial"]),
};

function unquote(field) {
  if (!field) return "";
  const m = field.match(/^"(.*)"(?:@[\w-]+|\^\^<[^>]+>)?$/s);
  const s = m ? m[1] : field;
  return s.replace(/\\(["\\tnr])/g, (_, c) => ({ t: "\t", n: "\n", r: "\r" })[c] ?? c).trim();
}

function parse(tsv) {
  const [header, ...lines] = tsv.split("\n").filter(Boolean);
  const cols = header.split("\t").map((h) => h.replace(/^\?/, ""));
  return lines.map((line) => Object.fromEntries(line.split("\t").map((f, i) => [cols[i], f])));
}

async function fetchExtract() {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/tab-separated-values", "User-Agent": USER_AGENT },
    body: new URLSearchParams({ query: QUERY }),
    signal: AbortSignal.timeout(10 * 60_000),
  });
  if (!res.ok) throw new Error(`QLever returned ${res.status}`);
  return res.text();
}

function classify(row) {
  const tag = (k) => unquote(row[k.replace(/:/g, "_")]);
  const pow = tag("place_of_worship");
  const building = tag("building");
  const historic = tag("historic");
  if (EXCLUDE.place_of_worship.has(pow)) return { skip: `place_of_worship=${pow}` };
  if (EXCLUDE.building.has(building)) return { skip: `building=${building}` };
  if (EXCLUDE.historic.has(historic)) return { skip: `historic=${historic}` };
  if (tag("disused") === "yes") return { skip: "disused=yes" };
  if (tag("abandoned") === "yes") return { skip: "abandoned=yes" };
  if (tag("end_date")) return { skip: "end_date set" };
  const kind =
    building === "cathedral" || pow === "cathedral" ? "cathedral"
    : building === "chapel" || pow === "chapel" ? "chapel"
    : pow === "monastery" || pow === "monastery_church" || building === "monastery" ? "monastery"
    : "church";
  return { kind };
}

function toRecord(row) {
  const m = /<https:\/\/www\.openstreetmap\.org\/(node|way|relation)\/(\d+)>/.exec(row.osm);
  const p = /POINT\(([-\d.e]+) ([-\d.e]+)\)/.exec(row.c ?? "");
  if (!m || !p) return { skip: "no id or location" };
  const name = unquote(row.name);
  if (!name) return { skip: "no name" };
  const c = classify(row);
  if (c.skip) return c;
  const den = unquote(row.den);
  const tag = (k) => unquote(row[k.replace(/:/g, "_")]);
  const street = [tag("addr:housenumber"), tag("addr:street")].filter(Boolean).join(" ");
  const address = [street, tag("addr:city")].filter(Boolean).join(", ");
  const lon = Math.round(Number(p[1]) * 1e6) / 1e6;
  const lat = Math.round(Number(p[2]) * 1e6) / 1e6;
  return {
    record: [
      `${m[1][0]}${m[2]}`,
      name,
      lat,
      lon,
      c.kind,
      EASTERN_RITES[den] ?? "",
      safeWebsite(tag("website") || tag("contact:website")) ?? "",
      safePhone(tag("phone") || tag("contact:phone")) ?? "",
      street ? address : "", // A city alone is not shown as an address.
    ],
  };
}

const richness = (r) => (r[6] ? 2 : 0) + (r[7] ? 2 : 0) + (r[8] ? 1 : 0) + (r[0][0] === "n" ? 0 : 0.5);

// The same church is often mapped twice: a point and a building outline. Merge same-name entries within 150 m.
function dedupe(records) {
  const byName = new Map();
  for (const r of records) {
    const key = `${normalizeName(r[1])}|${r[5]}`;
    const list = byName.get(key) ?? [];
    const twin = list.find((o) => distanceKm(o[2], o[3], r[2], r[3]) < 0.15);
    if (!twin) list.push(r);
    else if (richness(r) > richness(twin)) list[list.indexOf(twin)] = r;
    byName.set(key, list);
  }
  return [...byName.values()].flat();
}

const date = new Date().toISOString().slice(0, 10);
let tsv;
const input = opt("--input");
if (input) {
  tsv = readFileSync(input, "utf8");
  console.log(`Read ${input}`);
} else {
  console.log(`Fetching extract from ${ENDPOINT}…`);
  tsv = await fetchExtract();
  mkdirSync(RAW_DIR, { recursive: true });
  writeFileSync(join(RAW_DIR, `extract-${date}.tsv`), tsv);
}
const sourceHash = createHash("sha256").update(tsv).digest("hex").slice(0, 12);
const version = `${input ? (input.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? date) : date}-${sourceHash}`;

const rows = parse(tsv);
const excluded = {};
const kept = [];
for (const row of rows) {
  const r = toRecord(row);
  if (r.skip) excluded[r.skip] = (excluded[r.skip] ?? 0) + 1;
  else kept.push(r.record);
}
if (kept.length < 100_000) throw new Error(`Only ${kept.length} churches; refusing to replace the dataset. Check the extract.`);

const cells = new Map();
for (const r of kept) {
  const key = cellOf(r[2], r[3]);
  cells.set(key, [...(cells.get(key) ?? []), r]);
}
let duplicates = 0;
const tmp = `${OUT}.tmp`;
rmSync(tmp, { recursive: true, force: true });
mkdirSync(join(tmp, version), { recursive: true });
const counts = {};
const notice = { license: "ODbL-1.0", licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/", attribution: "© OpenStreetMap contributors", source: "https://www.openstreetmap.org/copyright" };
let bytes = 0;
for (const key of [...cells.keys()].sort()) {
  const unique = dedupe(cells.get(key)).sort((a, b) => a[0].localeCompare(b[0]));
  duplicates += cells.get(key).length - unique.length;
  counts[key] = unique.length;
  const json = JSON.stringify({ ...notice, version, items: unique });
  bytes += Buffer.byteLength(json);
  writeFileSync(join(tmp, version, `${key}.json`), json);
}
const total = Object.values(counts).reduce((a, b) => a + b, 0);
const kinds = {};
const rites = {};
for (const key of cells.keys()) for (const r of cells.get(key)) { kinds[r[4]] = (kinds[r[4]] ?? 0) + 1; if (r[5]) rites[r[5]] = (rites[r[5]] ?? 0) + 1; }
const manifest = {
  ...notice,
  version,
  generated: new Date().toISOString(),
  extractSha256: sourceHash,
  sourceEndpoint: ENDPOINT,
  cellDegrees: CELL_DEGREES,
  path: `${version}/`,
  totals: { extracted: rows.length, churches: total, duplicatesMerged: duplicates, excluded, kindsBeforeMerge: kinds, easternBeforeMerge: rites, cells: cells.size, bytes },
  cells: counts,
};
writeFileSync(join(tmp, "manifest.json"), JSON.stringify(manifest));
writeFileSync(
  join(tmp, "README.txt"),
  `Catholic Companion: Find a Parish dataset
Version ${version}, generated ${manifest.generated}

Contains information from OpenStreetMap (https://www.openstreetmap.org/copyright), which is made available
here under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/
© OpenStreetMap contributors.

This folder is a derivative database of OpenStreetMap and is offered under the same licence. Every file in it
is free to download: manifest.json lists the cells; ${version}/<cell>.json holds the churches in each
${CELL_DEGREES}° grid cell as [OpenStreetMap id, name, latitude, longitude, kind, Eastern Catholic Church,
website, phone, street address].

Method: named OpenStreetMap places of worship (amenity=place_of_worship) whose denomination tag is Latin or
Eastern Catholic (${DENOMINATIONS.join(", ")}). Excluded: shrines, grottoes, holy wells, wayside crosses and
chapels, ruins, and entries tagged disused, abandoned or with an end date. Kind comes from building or
place_of_worship tags (cathedral, chapel, monastery), otherwise "church"; parish status is not recorded
because OpenStreetMap has no reliable tag for it. The same church mapped twice under a similar name within
150 m is merged. Names are never used to decide whether a place is Catholic. The generating script is
scripts/parishes/build.mjs in the Catholic Companion source; the full query is in manifest.json.

Corrections belong in OpenStreetMap itself, so everyone benefits: https://www.openstreetmap.org/fixthemap
`,
);
writeFileSync(join(tmp, "query.sparql"), QUERY);
if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
renameSync(tmp, OUT);
console.log(`Version ${version}: ${total} churches in ${cells.size} cells (${(bytes / 1e6).toFixed(1)} MB), ${duplicates} duplicates merged.`);
console.log("Excluded:", excluded);
