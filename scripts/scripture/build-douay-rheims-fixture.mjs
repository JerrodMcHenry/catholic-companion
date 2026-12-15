// Builds scripts/checks/data/douay-rheims.json: the text of every Douay-Rheims verse the site quotes, taken from the
// public-domain Project Gutenberg eBook #1581, so that check:scripture-quotations can verify each quotation word for
// word without the whole Bible in the repository (and nothing of it in the production app).
//
//   1. Download https://www.gutenberg.org/cache/epub/1581/pg1581.txt (any folder outside the repository).
//   2. node scripts/scripture/build-douay-rheims-fixture.mjs /path/to/pg1581.txt
// Run it again whenever a new Douay-Rheims quotation cites a verse the fixture does not yet hold.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { douayRheimsQuotations, parseGutenberg, verseKeys } from "./douay-rheims.mjs";
import { ROOT, readSource, sourceFiles } from "./sources.mjs";

// The edition verified on 2026-12-14 (title page: "The Whole Revised and Diligently Compared with the Latin Vulgate by
// Bishop Richard Challoner A.D. 1749-1752"; Gutenberg release 1 December 1998, most recently updated 23 September 2023).
export const SOURCE = {
  title: "The Bible, Douay-Rheims, Complete",
  edition: "Douay-Rheims, revised by Bishop Richard Challoner, 1749–1752",
  publisher: "Project Gutenberg, eBook #1581 (most recently updated 23 September 2023)",
  url: "https://www.gutenberg.org/ebooks/1581",
  text: "https://www.gutenberg.org/cache/epub/1581/pg1581.txt",
  status: "Public domain (eighteenth-century text); Project Gutenberg eBook",
  sha256: "7d10da78d8ec97db53b4e2bd8719cc01e16106b44937a673ba34aa534a04c007",
};

const path = process.argv[2];
if (!path) { console.error("usage: node scripts/scripture/build-douay-rheims-fixture.mjs /path/to/pg1581.txt"); process.exit(2); }
const raw = readFileSync(path);
const sha = createHash("sha256").update(raw).digest("hex");
if (sha !== SOURCE.sha256 && !process.argv.includes("--accept-new-source")) {
  console.error(`The file's SHA-256 (${sha}) is not the verified edition's. Compare the new Gutenberg text, then rerun with --accept-new-source and update SOURCE.`);
  process.exit(1);
}
const all = parseGutenberg(raw.toString("utf8"));
const needed = new Set();
for (const f of sourceFiles()) for (const q of douayRheimsQuotations(readSource(f))) for (const k of verseKeys(q.refs ?? [])) needed.add(k);
const verses = {};
const missing = [];
for (const k of [...needed].sort()) {
  if (all[k]) verses[k] = all[k];
  else missing.push(k);
}
if (missing.length) { console.error(`Not in the Douay-Rheims: ${missing.join(", ")}`); process.exit(1); }
mkdirSync(`${ROOT}/scripts/checks/data`, { recursive: true });
writeFileSync(`${ROOT}/scripts/checks/data/douay-rheims.json`, JSON.stringify({ source: { ...SOURCE, sha256: sha }, verses }, null, 1) + "\n");
console.log(`${Object.keys(verses).length} verses written to scripts/checks/data/douay-rheims.json`);
