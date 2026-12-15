// The Catholic Scripture translation standard (CLAUDE.md): reproduced English Scripture is quoted from the Douay-Rheims
// (Challoner), labelled, and every labelled quotation is found word for word in the verses its label names
// (scripts/checks/data/douay-rheims.json, built from Project Gutenberg #1581 by scripts/scripture/build-douay-rheims-fixture.mjs).
// The King James Version is named only where a page compares translations or numbering. npm run check:scripture-quotations
// Structural and textual only: it does not judge whether a passage is apt, and it cannot see a quotation with no label.
import { readFileSync } from "node:fs";
import { douayRheimsQuotations, quotationMatches, verseKeys } from "../scripture/douay-rheims.mjs";
import { ROOT, readSource, sourceFiles } from "../scripture/sources.mjs";
const { source, verses } = JSON.parse(readFileSync(`${ROOT}/scripts/checks/data/douay-rheims.json`, "utf8"));
let pass = 0, fail = 0, quotations = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
ok(/Challoner/.test(source.edition) && /1581/.test(source.publisher) && /^[0-9a-f]{64}$/.test(source.sha256), "the fixture names its verified source");

// Where the King James Version may still be named: comparisons of translations, wording or numbering (owner standard, 2026-12-14).
const KJV_ALLOWED = [
  /in the King James (?:Version|numbering)|King James Version; [\d:–]+ in Catholic Bibles/, // chapter and verse numbering comparisons ("Joel 3:6 in the King James Version; 4:6 in Catholic Bibles")
  /"can Catholics use a Protestant Bible", "King James"/, // a search keyword of the Bible translations topic
  /King James Version (?:and many Protestant Bibles|numbers|similarly|reads)/, // numbering and wording comparisons
  /the Douay-Rheims as well as the King James Version/, // how older English Bibles render a name (Hebrews 4:8)
  /“vain repetitions” \(the King James Version\)/, // how versions render Matthew 6:7
  /1 John 5:7 \(King James Version\)/, // the objection about the Johannine Comma, a textual question
  /King James Version of 1611|passed into the King James Version|King James Bible/, // translation history (How We Got the Bible, search terms)
  /“ordinances” in the King James Version|\\"ordinances\\" in the King James Version/, // a word comparison
];
for (const f of sourceFiles()) {
  const text = readSource(f);
  for (const line of text.split("\n")) {
    for (const m of line.matchAll(/King James|KJV/g)) {
      const around = line.slice(Math.max(0, m.index - 60), m.index + 60);
      ok(KJV_ALLOWED.some((r) => r.test(around)), `${f}: the King James Version is named outside a translation comparison: …${around}…`);
    }
  }
  for (const q of douayRheimsQuotations(text)) {
    const at = `${f}:${text.slice(0, q.index).split("\n").length}`;
    ok(Boolean(q.refs), `${at}: unreadable reference in ${q.label}`);
    if (!q.refs) continue;
    const keys = verseKeys(q.refs);
    ok(keys.length > 0 && keys.every((k) => verses[k]), `${at}: ${q.label} names verses the fixture does not hold (${keys.filter((k) => !verses[k]).join(", ") || "none named"}); rebuild it (scripts/scripture/build-douay-rheims-fixture.mjs)`);
    ok(q.quotes.length > 0, `${at}: ${q.label} labels no quotation`);
    const hay = keys.map((k) => verses[k] ?? "").join(" ");
    for (const quote of q.quotes) { quotations++; ok(quotationMatches(quote, hay), `${at}: “${quote}” is not the Douay-Rheims of ${keys.join(", ")}`); }
  }
}
console.log(`${pass}/${pass + fail} Scripture quotation checks passed (${quotations} Douay-Rheims quotations, ${Object.keys(verses).length} verses in the fixture)`);
if (fail) process.exit(1);
