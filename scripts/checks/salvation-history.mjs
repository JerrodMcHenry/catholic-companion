// Salvation History regression check (NE4A). npm run check:salvation-history
// Content: the twelve approved eras in order; only written eras are published (A1: eras 1–2); every section id, person,
// reading, topic link, anchor, lesson and resource resolves; no page or link exists for a future era. Dating: no
// calendar dates (BC numbers, "years ago") in the narrated eras. Safeguards: content notes, the hard passages framed,
// non-replacement wording, no explanation copied from a topic, Draft labels, never offered under crisis guidance.
// Integration (needs `npm run build`): routes, anchors, previous/next, Learn card, topic link, bookmarks, search.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

const C = await import(`${R}/content/index.ts`);
const SH = await import(`${R}/content/salvation-history.ts`);
const S = await import(`${R}/content/studies.ts`);
const E = await import(`${R}/lib/explanation.ts`);

// 1. The approved twelve eras, in order; A1 publishes only eras 1 and 2.
const TITLES = ["In the Beginning", "Abraham and the Patriarchs", "Passover and the Exodus", "Sinai: Covenant, Law and Worship", "The Promised Land and the Judges", "David and the Kingdom", "The Divided Kingdom and the Prophets", "Exile and Restoration", "The Second Temple World", "Jesus Christ and the New Covenant", "Pentecost and the Apostolic Church", "The Fulfillment of God's Plan"];
ok(JSON.stringify(SH.eras.map((e) => e.title)) === JSON.stringify(TITLES), "the twelve approved era titles, in order");
ok(SH.eras.every((e, i) => e.number === i + 1), "eras are numbered 1–12");
ok(new Set(SH.eras.map((e) => e.slug)).size === 12 && SH.eras.every((e) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)), "era slugs are unique and URL-safe");
ok(JSON.stringify(SH.publishedEras.map((e) => e.slug)) === JSON.stringify(["in-the-beginning", "abraham-and-the-patriarchs"]), "Batch A1 publishes eras 1 and 2 only");
const future = SH.eras.filter((e) => e.status === "future");
ok(future.every((e) => Object.keys(e).sort().join() === "number,short,slug,status,title"), "future eras carry only a title and one line (no empty pages)");

// 2. Every link in a published era resolves.
const lessonSlugs = new Set(S.lessonSequence.map((l) => l.lesson.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const topicLink = (href, where) => {
  const [path, hash] = href.split("#");
  if (path.startsWith("/topic/")) {
    const t = C.getTopic(path.slice(7));
    ok(t, `${where}: topic ${path}`);
    if (t && hash) ok(E.explanationAnchors(t.explanation ?? []).includes(hash), `${where}: anchor ${href}`);
    return;
  }
  const era = SH.findEra(path.replace(`${SH.SH_HREF}/`, ""));
  ok(path === SH.SH_HREF || (era && (!hash || era.sections.some((s) => s.id === hash))), `${where}: ${href} is a published page or section`);
};
const allText = (era) => [...era.intro, era.when, era.contentNote ?? "", era.description, ...era.sections.flatMap((s) => [s.title, ...s.paragraphs, ...(s.note ? [s.note.title, ...s.note.paragraphs] : [])]), ...era.people.map((p) => p.line), ...era.readings.map((r) => r.why), ...era.leads.nt, ...era.leads.tradition, ...era.leads.jewish];
for (const era of SH.publishedEras) {
  const ids = era.sections.map((s) => s.id);
  ok(new Set(ids).size === ids.length && ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)), `${era.slug}: section ids are unique and URL-safe`);
  ok(ids.every((id) => !["people", "read", "how-the-story-continues", "go-deeper"].includes(id)), `${era.slug}: section ids do not collide with the page's own ids`);
  for (const p of era.people) ok(ids.includes(p.section), `${era.slug}: ${p.name} links to a section of this era`);
  for (const r of era.readings) ok(/^https:\/\/bible\.usccb\.org\/bible\/genesis\/\d+$/.test(r.url), `${era.slug}: ${r.passage} uses a Genesis chapter link`);
  for (const r of era.readings) ok(r.url.endsWith(`/${r.passage.match(/^Genesis (\d+)/)?.[1]}`), `${era.slug}: ${r.passage} links its own first chapter`);
  for (const l of era.deeper.lessons) ok(lessonSlugs.has(l), `${era.slug}: lesson ${l}`);
  for (const id of era.deeper.resources) ok(resourceIds.has(id), `${era.slug}: resource ${id}`);
  for (const t of era.deeper.topics) topicLink(t.href, `${era.slug} go deeper`);
  for (const text of allText(era)) for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) topicLink(m[1], `${era.slug} inline`);
  ok(era.contentNote, `${era.slug}: a content note`);
}

// 3. Nothing links to an unpublished era.
const futureLink = new RegExp(`${SH.SH_HREF}/(${future.map((e) => e.slug).join("|")})\\b`);
const sources = ["content/salvation-history.ts", "app/learn/salvation-history/page.tsx", "app/learn/salvation-history/[era]/page.tsx", "app/learn/page.tsx", "app/topic/[slug]/page.tsx", "content/index.ts", "content/search-entries.ts"];
for (const f of sources) ok(!futureLink.test(read(f)), `${f} links no future era`);
for (const c of SH.covenantThread) {
  const era = SH.eras.find((e) => e.number === c.era);
  ok(era && (c.section ? era.status === "published" && era.sections.some((s) => s.id === c.section) : true), `covenant thread: ${c.title} links only a published section`);
}

// 4. Dating rules: no calendar dates and no age of the earth in the narrated eras.
for (const era of SH.publishedEras) {
  const text = allText(era).join("\n");
  ok(!/\b\d[\d,]*\s*(BC|BCE|B\.C\.|B\.C\.E\.)\b/.test(text), `${era.slug}: no BC dates`);
  ok(!/\b\d[\d,.]*\s*(thousand|million|billion)?\s*years (ago|old)\b/i.test(text), `${era.slug}: no age of the earth or of humanity`);
  ok(!/\bcirca\b|\bc\. \d/.test(text), `${era.slug}: no approximate dates`);
}

// 5. Safeguards and distinctions in the text.
const [e1, e2] = SH.publishedEras;
const t1 = allText(e1).join("\n");
const t2 = allText(e2).join("\n");
ok(/CCC 337/.test(t1) && /age of the earth/.test(t1) && /Dei Verbum 12/.test(t1), "era 1: the six days, no required age of the earth, literary forms");
ok(/do not count against its inspiration/.test(t1), "era 1: ancient Near Eastern parallels are not presented as disproving inspiration");
ok(/curse of Ham/.test(t1) && /CCC 1935/.test(t1) && /CCC 2414/.test(t1), "era 1: the misuse of Genesis 9 to defend slavery is named and rejected");
ok(/not personal guilt|not a personal guilt/.test(t1) && /primeval event/.test(t1), "era 1: original sin taught accurately (figurative language, real event, not personal guilt)");
ok(/not an example to imitate/.test(t2) && /No one should ever harm a child/.test(t2) && /condemned it outright/.test(t2), "era 2: the binding of Isaac is never presented as a model to imitate");
ok(/does not present that offer as right/.test(t2) && /does not approve the massacre/.test(t2) && /does not excuse the deception/.test(t2), "era 2: wrongs in the narrative are not presented as approved");
ok(/injustice done to Hagar/.test(t2) && /allegory, his own word/.test(t2), "era 2: Hagar's story is told with its injustice; Galatians 4 is labelled allegory");
ok(/do not know whether Abraham existed/.test(t2) && /Archaeology has not proved or disproved/.test(t2) && /not tied faith to any one historical reconstruction/.test(t2), "era 2: the limits of historical evidence are stated, with no archaeological proof claimed");
ok(/midrash/.test(t2) && /not part of the biblical text/.test(t2), "era 2: the midrash is labelled as later tradition");
for (const [name, text] of [["era 1", t1], ["era 2", t2], ["overview", JSON.stringify(SH.overview) + SH.covenantNote]]) {
  ok(!/\b(replaced|superseded|rejected by God|Christ-?killers|deicide|perfidious)\b/i.test(text.replace("rejected or accursed by God", "")), `${name}: no replacement or anti-Jewish language`);
  ok(!/\b(proves?|proven|confirms?) (that )?(the Bible|Genesis|Abraham|the patriarchs|the Flood)\b/i.test(text), `${name}: no claim that evidence proves the narrative`);
  ok(!/\byou should\b|\bif you are (being|in)\b/i.test(text), `${name}: no individual pastoral advice`);
  ok(!/New American Bible|NABRE/.test(text), `${name}: Scripture is quoted only from the King James Version`);
}
ok(/never been revoked/.test(JSON.stringify(SH.overview)) && /Nostra Aetate 4/.test(JSON.stringify(SH.overview)), "overview: the Old Covenant never revoked; Nostra Aetate 4");
ok(e1.leads.jewish.length > 0 && e2.leads.jewish.length > 0, "both eras present Jewish tradition in its own right");
// Quotations are King James only: every quoted verse is followed by its KJV label or comes from a Church document.
for (const [name, text] of [["era 1", t1], ["era 2", t2]]) {
  const kjv = [...text.matchAll(/\(([1-3]? ?[A-Z][a-z]+ \d+:\d+[^)]*), King James Version\)/g)].length;
  ok(kjv >= 5, `${name}: King James quotations are labelled (found ${kjv})`);
}

// 6. No explanation copied from a topic: no 12-word run shared with any topic paragraph.
const shingles = new Set();
// Quotations (of the Catechism or Scripture) are sources, not copied explanation, and are left out on both sides.
const words = (s) => s.replace(/“[^”]*”/g, " ").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
for (const t of C.topics) for (const p of t.explanation ?? []) { const w = words(p); for (let i = 0; i + 12 <= w.length; i++) shingles.add(w.slice(i, i + 12).join(" ")); }
for (const era of SH.publishedEras) for (const s of era.sections) for (const p of s.paragraphs) {
  const w = words(SH.plainText(p));
  let shared = false;
  for (let i = 0; i + 12 <= w.length && !shared; i++) shared = shingles.has(w.slice(i, i + 12).join(" "));
  ok(!shared, `${era.slug}#${s.id}: a paragraph repeats a topic's wording instead of linking it`);
}

// 7. Bookmarks, search and crisis behaviour.
const saved = C.savableItems();
ok(saved["page:salvation-history"]?.href === SH.SH_HREF, "the overview can be saved");
for (const era of SH.publishedEras) ok(saved[`page:salvation-history-${era.slug}`]?.href === SH.eraHref(era), `${era.slug} can be saved`);
ok(!Object.keys(saved).some((k) => future.some((e) => k === `page:salvation-history-${e.slug}`)), "future eras cannot be saved");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const entries = searchEntries();
const shEntries = entries.filter((e) => e.href.startsWith(SH.SH_HREF));
ok(shEntries.length === 1 + SH.publishedEras.length, `one search entry for the overview and each published era (found ${shEntries.length})`);
ok(shEntries.every((e) => e.safety === "avoid-in-crisis"), "Salvation History is never offered under crisis guidance");
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
const si = buildIndex(entries);
const top = (q, n) => search(si, q).slice(0, n).map((r) => r.entry.href);
for (const q of ["salvation history", "story of the bible", "bible timeline"]) ok(top(q, 3).includes(SH.SH_HREF), `search "${q}" finds the overview in the top 3 (${top(q, 3)})`);
for (const [q, href] of [["Noah", SH.eraHref(e1)], ["Tower of Babel", SH.eraHref(e1)], ["Joseph in Egypt", SH.eraHref(e2)], ["patriarchs", SH.eraHref(e2)], ["Hagar", SH.eraHref(e2)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["original sin", "/topic/original-sin"], ["creation", "/topic/creation"], ["evolution", "/topic/creation-and-evolution"], ["salvation", "/topic/how-are-we-saved"]]) ok(top(q, 1)[0] === href, `search "${q}" still opens ${href} first (${top(q, 1)})`);
for (const q of ["I want to kill myself", "I want to die", "my husband hits me", "suicide"]) ok(!crisisResults(q, search(si, q)).some((r) => r.entry.href.startsWith(SH.SH_HREF)), `crisis search "${q}" offers no Salvation History page`);

// 8. Housekeeping (D12): the objection count on Learn is derived from the data.
const learnSrc = read("app/learn/page.tsx");
ok(!/All 41 objections/.test(learnSrc) && /All \$\{objectionCount\} objections/.test(learnSrc), "Learn derives the objection count from the data");

// 9. The built pages (npm run build).
const APP = `${R}/.next/server/app`;
if (!existsSync(APP)) problems.push("(no build found: run `npm run build` first)");
else {
  const pages = new Map();
  (function walk(dir) {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".html")) pages.set(p.slice(APP.length, -5), readFileSync(p, "utf8"));
    }
  })(APP);
  const built = [...pages.keys()].filter((k) => k.startsWith(SH.SH_HREF));
  ok(JSON.stringify(built.sort()) === JSON.stringify([SH.SH_HREF, ...SH.publishedEras.map(SH.eraHref)].sort()), `exactly the overview and the published eras are built (${built})`);
  const all = [...pages.values()].join("\n");
  ok(!futureLink.test(all), "no built page links a future era");
  const ov = pages.get(SH.SH_HREF) ?? "";
  ok(future.every((e) => ov.includes(e.title.replace("'", "&#x27;")) || ov.includes(e.title)) && (ov.match(/In preparation<\/span>/g) ?? []).length === future.length, "the overview lists every future era as in preparation");
  ok(ov.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"salvation-history\\"`), "overview: the Save button uses the registered bookmark id");
  ok(/kind="page"|Save/.test(ov) && /not yet been reviewed/.test(ov) && /Draft/.test(ov), "overview: save button and Draft label");
  for (const era of SH.publishedEras) {
    const h = pages.get(SH.eraHref(era)) ?? "";
    for (const s of era.sections) ok(h.includes(`id="${s.id}"`), `${era.slug}#${s.id} is on the page`);
    for (const id of ["people", "read", "how-the-story-continues", "go-deeper"]) ok(h.includes(`id="${id}"`), `${era.slug}#${id} is on the page`);
    ok(/Content note: /.test(h) && /Draft/.test(h) && /not yet been reviewed/.test(h), `${era.slug}: content note and Draft label`);
    ok(h.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"salvation-history-${era.slug}\\"`), `${era.slug}: the Save button uses the registered bookmark id`);
    const { prev, next, upcoming } = SH.eraNeighbors(era);
    ok(prev ? h.includes(`href="${SH.eraHref(prev)}"`) : h.includes("‹ Overview"), `${era.slug}: previous link`);
    ok(next ? h.includes(`href="${SH.eraHref(next)}"`) : Boolean(upcoming) && h.includes("Next era, in preparation"), `${era.slug}: next link, or the next era shown unlinked`);
  }
  ok((pages.get("/learn") ?? "").includes(`href="${SH.SH_HREF}"`), "Learn links the overview");
  ok((pages.get("/topic/salvation-history") ?? "").includes(`href="${SH.SH_HREF}"`), "the salvation-history topic links the overview");
  const n = C.commonArguments.reduce((a, g) => a + g.items.length, 0);
  ok((pages.get("/learn") ?? "").includes(`All ${n} objections`) || (pages.get("/learn") ?? "").includes(`All <!-- -->${n}<!-- --> objections`), `Learn shows the real objection count (${n})`);
}

console.log(`Salvation History: ${SH.publishedEras.length} of ${SH.eras.length} eras published; ${SH.publishedEras.reduce((a, e) => a + e.sections.length, 0)} sections`);
if (problems.length) { console.log(problems.slice(0, 40).join("\n")); console.log(`${checks - problems.length}/${checks} salvation-history checks passed`); process.exit(1); }
console.log(`${checks}/${checks} salvation-history checks passed`);
