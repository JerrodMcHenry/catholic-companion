// NE3 educational-depth check (Batch 0). npm run check:depth
// Structure only; this is not theological, historical or pastoral review.
// - Presentation: `core` (paragraphs shown open) is set only where allowed, within the explanation, and short enough
//   not to lengthen pages needlessly. Pastoral and crisis pages keep their earlier presentation.
// - Anchors: every labelled paragraph has a unique, meaningful id on its built page, and every link in the built site
//   that points into a topic (/topic/x#id) lands on an id that exists.
// - Go deeper: at most four Advanced Catholic Studies lessons, each a real lesson page; none on crisis-support pages.
// - Related topics and references: no duplicates, no self-links; `salvation-history` is linked from other topics.
// - The Batch 0 corrections (docs/evidence/ne3-batch-0.md §4) do not regress.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const C = await import(`${R}/content/index.ts`);
const S = await import(`${R}/content/studies.ts`);
const E = await import(`${R}/lib/explanation.ts`);
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const topic = (slug) => C.getTopic(slug);

// Pages whose presentation Batch 0 leaves exactly as it was: crisis-support pages, the pastoral model pages, the
// Confession and sin pages (pastoral review first, Batch 8), and the Church overview (D5: reorganisation needs
// safeguarding and pastoral review first).
const KEEP = ["how-to-go-to-confession", "returning-after-mortal-sin", "unanswered-prayer", "coping-with-grief", "problem-of-evil", "confession", "why-confess-to-a-priest", "mortal-and-venial-sin", "what-is-sin", "what-is-the-church"];
const MAX_OPEN_WORDS = 250;

// Presentation
const withCore = C.topics.filter((t) => t.core !== undefined);
for (const t of withCore) {
  const n = (t.explanation ?? []).length;
  ok(Number.isInteger(t.core) && t.core >= 1 && t.core <= n, `${t.slug}: core ${t.core} must be 1–${n}`);
  ok(!t.support && !KEEP.includes(t.slug), `${t.slug}: core is not set on crisis-support or pastoral pages in Batch 0`);
  const open = (t.explanation ?? []).slice(0, t.core).join(" ");
  ok(words(open) <= MAX_OPEN_WORDS, `${t.slug}: the open explanation is ${words(open)} words (at most ${MAX_OPEN_WORDS})`);
}
ok(withCore.length >= 50, `core is set on the priority doctrinal topics (${withCore.length})`);

// Anchors (content side)
let anchorCount = 0;
for (const t of C.topics) {
  const ids = E.explanationAnchors(t.explanation ?? []).filter(Boolean);
  anchorCount += ids.length;
  ok(new Set(ids).size === ids.length, `${t.slug}: explanation anchors are unique`);
  for (const id of ids) ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && !E.TOPIC_PAGE_IDS.includes(id), `${t.slug}#${id}: anchor is a clean slug and not a page section id`);
}

// Go deeper
const lessonSlugs = new Set(S.lessonSequence.map((x) => x.lesson.slug));
let deeperTopics = 0;
for (const t of C.topics) {
  const ls = S.lessonsForTopic(t.slug, 4, [t.title, ...(t.alsoKnownAs ?? [])]);
  ok(ls.length <= 4, `${t.slug}: at most four Go deeper lessons`);
  for (const l of ls) ok(lessonSlugs.has(l.lesson.slug) && (l.lesson.related ?? []).includes(t.slug), `${t.slug}: Go deeper lesson ${l.lesson.slug} names this topic`);
  if (ls.length && !t.support) deeperTopics++;
}

// Related topics and references
for (const t of C.topics) {
  const rel = t.related ?? [];
  ok(!rel.includes(t.slug), `${t.slug}: related links to itself`);
  ok(new Set(rel).size === rel.length, `${t.slug}: duplicate related topic`);
  const sc = (t.teaching.scripture ?? []).map((x) => x.passage);
  ok(new Set(sc).size === sc.length, `${t.slug}: duplicate Scripture reference`);
  const docs = t.teaching.documents ?? [];
  ok(new Set(docs).size === docs.length, `${t.slug}: duplicate Church document`);
}
ok(C.topics.some((t) => (t.related ?? []).includes("salvation-history")), "salvation-history is linked from other topics");

// Corrections (Batch 0). Each is documented with its source in docs/evidence/ne3-batch-0.md.
const all = (slug) => [topic(slug).summary, ...(topic(slug).explanation ?? [])].join(" ");
const site = JSON.stringify(C.topics);
const tacitus = "“Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus”";
ok(all("did-jesus-exist").includes(tacitus) && all("was-jesus-crucified").includes(tacitus), "Tacitus is quoted in the Loeb translation the pages cite (LacusCurtius)");
ok(!site.includes("suffered the extreme penalty"), "no second Tacitus translation credited to the same source");
ok(!/separate topic on inerrancy/.test(site), "no promise of a topic that does not exist (inerrancy)");
ok(!/Council of Trent named this change/.test(all("real-presence")) && /Fourth Lateran Council in 1215/.test(all("real-presence")), "real-presence: the term is not said to originate at Trent");
ok(/World Methodist Council \(2006\)/.test(all("faith-and-works")) && /World Communion of Reformed Churches \(2017\)/.test(all("faith-and-works")), "faith-and-works: the Joint Declaration's later associations are stated");
ok(!/center and summit of the Mass/.test(site), "the Eucharistic Prayer is the “center and high point” (GIRM 78), not “center and summit”");
ok(!/with priests as co-workers, are “authentic teachers”/.test(site), "CCC 888: “authentic teachers” describes bishops");
ok(/First Apology 65–67/.test(all("what-happens-at-mass")), "what-happens-at-mass cites Justin Martyr");
ok(/a kind of waking vision/.test(all("praying-to-saints")), "praying-to-saints: 2 Maccabees 15 is presented as Judas's vision");
ok(/as St\. Augustine wrote, “we are only collaborating with God who works/.test(all("what-is-grace")), "what-is-grace: Augustine's words are attributed");

// Built pages
const OUT = `${R}/out`;
let pagesChecked = 0, linksChecked = 0;
if (existsSync(`${OUT}/topic`)) {
  const html = new Map();
  const page = (route) => {
    if (!html.has(route)) { const f = `${OUT}${route === "/" ? "/index" : route}.html`; html.set(route, existsSync(f) ? readFileSync(f, "utf8") : null); }
    return html.get(route);
  };
  const idCount = (h, id) => h.split(`id="${id}"`).length - 1;
  for (const t of C.topics) {
    const h = page(`/topic/${t.slug}`);
    ok(h, `/topic/${t.slug} is built`);
    if (!h) continue;
    pagesChecked++;
    const people = (t.profile?.people ?? []).flatMap((p) => [p.id, `${p.id}-name`]);
    for (const id of E.explanationAnchors(t.explanation ?? [], [...E.TOPIC_PAGE_IDS, ...people]).filter(Boolean)) ok(idCount(h, id) === 1, `/topic/${t.slug}#${id} exists exactly once`);
    const n = (t.explanation ?? []).length;
    if (t.core) {
      const open = h.slice(h.indexOf('id="explanation"'), h.indexOf("</section>", h.indexOf('id="explanation"')));
      ok(h.includes('id="explanation"') && (open.match(/<p[ >]/g) ?? []).length === t.core, `/topic/${t.slug}: ${t.core} paragraphs shown open`);
      ok((t.core < n) === h.includes('id="learn-more"'), `/topic/${t.slug}: Learn more holds the remaining ${n - t.core} paragraphs`);
      if (t.core < n) ok(h.indexOf('id="explanation"') < h.indexOf('id="learn-more"'), `/topic/${t.slug}: the open explanation comes before Learn more`);
    } else if (n) {
      ok(!h.includes('id="explanation"') && h.includes('id="learn-more"'), `/topic/${t.slug}: unchanged, everything under Learn more`);
    }
    const ls = t.support === "crisis" ? [] : S.lessonsForTopic(t.slug, 4, [t.title, ...(t.alsoKnownAs ?? [])]);
    ok(ls.length > 0 === h.includes('id="go-deeper"'), `/topic/${t.slug}: Go deeper shown only when there are lessons${t.support ? " (never on crisis-support pages)" : ""}`);
    for (const l of ls) ok(h.includes(`href="/learn/studies/${l.subject.slug}/${l.lesson.slug}"`) && page(`/learn/studies/${l.subject.slug}/${l.lesson.slug}`), `/topic/${t.slug}: Go deeper links to a built lesson (${l.lesson.slug})`);
  }
  // Every link anywhere in the built site that points into a topic lands on an existing id.
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : []; });
  for (const f of walk(OUT)) {
    for (const m of readFileSync(f, "utf8").matchAll(/href="(\/topic\/[a-z0-9-]+)#([^"]+)"/g)) {
      linksChecked++;
      const h = page(m[1]);
      ok(h && h.includes(`id="${decodeURIComponent(m[2])}"`), `${f.slice(OUT.length)} links to ${m[1]}#${m[2]}, which does not exist`);
    }
  }
} else {
  console.log("(out/ not built: built-page checks skipped; run npm run build first)");
}

console.log(problems.length ? problems.join("\n") : "Educational depth checks passed");
console.log(`${checks - problems.length}/${checks} educational depth checks passed (${withCore.length} topics with the teaching shown open, ${anchorCount} paragraph anchors, ${deeperTopics} topics with Go deeper, ${pagesChecked} topic pages and ${linksChecked} links into topics checked in the build)`);
if (problems.length) process.exit(1);
