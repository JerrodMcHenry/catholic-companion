// Advanced Catholic Studies checks (batch E2 onward). Run after `npm run build`: npm run check:studies
// Content: every published lesson has a complete free path, resolvable references, and a recorded verification date
// (also enforced at build time by content/index.ts). Pages: every subject and lesson page is built; every resource and
// every internal link on them resolves; previous/next links form one chain; access, level and review labels are shown;
// nothing in preparation is linked. Search: lessons are findable, never outrank the matching topic, never appear under
// crisis guidance, and study resources are indexed by title only. Saved: every lesson is savable.
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const { lessonSequence, publishedSubjects, studiesSubjects } = await import(`${R}/content/studies.ts`);
const { accessLabel, levelLabel, perspectiveLabel } = await import(`${R}/content/types.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log(`✗ ${msg}`); } };
const APP = `${R}/.next/server/app`;
// React separates adjacent text with <!-- --> markers; remove them so text can be matched as displayed.
const page = (path) => { const f = `${APP}${path}.html`; return existsSync(f) ? readFileSync(f, "utf8").replaceAll("<!-- -->", "") : null; };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const byId = new Map(C.resources.map((r) => [r.id, r]));
const lessonHref = (l) => `/learn/studies/${l.subject.slug}/${l.lesson.slug}`;

// 1. Content.
ok(publishedSubjects.length === 4 && lessonSequence.length >= 40, `E2 publishes subjects 0–3 (${publishedSubjects.length}) with ${lessonSequence.length} lessons`);
for (const x of publishedSubjects) for (const m of x.modules) {
  const free = m.lessons.every((l) => l.resources.some((r) => r.role === "start") && l.resources.some((r) => ["core", "primary"].includes(r.role)));
  ok(free, `${x.slug}/${m.id}: every lesson has a free start and a free core or primary resource`);
}
for (const { lesson: l } of lessonSequence) {
  for (const ref of l.resources) {
    const r = byId.get(ref.id);
    ok(Boolean(r), `${l.slug}: resource ${ref.id} exists`);
    if (!r) continue;
    if (["start", "core", "primary"].includes(ref.role)) ok(!["paid", "subscription", "partial"].includes(r.access), `${l.slug}: ${ref.id} in the free path is free`);
  }
  for (const s of l.related ?? []) ok(Boolean(C.getTopic(s)), `${l.slug}: related topic ${s} exists`);
}
const study = C.resources.filter((r) => /^(st|bk)-/.test(r.id));
for (const r of study) {
  ok(/^\d{4}-\d{2}-\d{2}$/.test(r.verified ?? ""), `${r.id} records its verification date`);
  ok(/^https:\/\//.test(r.url) && !/[?&](tag|ref|affid|affiliate)=/i.test(r.url), `${r.id} has an https link with no affiliate code`);
  ok(!r.price || /^\d{4}-\d{2}-\d{2}$/.test(r.priceVerified ?? ""), `${r.id}: any price is dated`);
  if (r.type === "book") ok(Boolean(r.worldcat || r.freeEdition), `${r.id}: book has a library or free-edition link`);
}
ok(!study.some((r) => /archive\.org\/details\/.*(borrow|inlibrary)|isidore\.co/.test(r.url)), "no lending-library scans or texts with unconfirmed permissions");
// Commercial books are labelled as such and never counted as free; nothing held (including Open Yale PHIL 176) is used.
for (const r of study.filter((r) => r.type === "book" && r.id.startsWith("bk-"))) ok(r.access === "purchase" && r.rights === "commercial", `${r.id} is labelled a commercial book (buy or borrow)`);
for (const { lesson: l } of lessonSequence) for (const ref of l.resources) if (["start", "core", "primary"].includes(ref.role)) ok(byId.get(ref.id)?.access !== "purchase", `${l.slug}: no book in the free path (${ref.id})`);
ok(!C.resources.some((r) => /oyc\.yale\.edu\/philosophy\/phil-176/.test(r.url)), "Open Yale PHIL 176 is not in the registry (held, decision D10)");

// 2. Pages.
if (existsSync(APP)) {
  const hub = page("/learn/studies");
  for (const x of studiesSubjects) {
    const linked = hub.includes(`href="/learn/studies/${x.slug}"`);
    ok(x.status === "published" ? linked : !linked, `${x.slug} ${x.status === "published" ? "is" : "is not"} linked from /learn/studies`);
  }
  for (const x of publishedSubjects) {
    const sp = page(`/learn/studies/${x.slug}`);
    ok(Boolean(sp), `built /learn/studies/${x.slug}`);
    if (!sp) continue;
    for (const m of x.modules) {
      ok(sp.includes(`id="${m.id}"`), `${x.slug} has #${m.id}`);
      for (const l of m.lessons) ok(sp.includes(`href="/learn/studies/${x.slug}/${l.slug}"`), `${x.slug} links ${l.slug}`);
    }
  }
  lessonSequence.forEach((entry, i) => {
    const { subject, module, lesson } = entry;
    const html = page(lessonHref(entry));
    ok(Boolean(html), `built ${lessonHref(entry)}`);
    if (!html) return;
    ok(html.includes(`>${esc(lesson.title)}</h1>`), `${lesson.slug}: title shown`);
    ok(html.includes(`Level: ${levelLabel[lesson.level]}`), `${lesson.slug}: difficulty shown`);
    ok(html.includes(`href="/learn/studies/${subject.slug}#${module.id}"`), `${lesson.slug}: back link to its module`);
    for (const ref of lesson.resources) {
      const r = byId.get(ref.id);
      ok(html.includes(`href="${esc(r.url)}"`), `${lesson.slug}: links ${ref.id}`);
      if (r.access) ok(html.includes(accessLabel[r.access]), `${lesson.slug}: shows "${accessLabel[r.access]}" for ${ref.id}`);
      if (r.perspective) ok(html.includes(esc(perspectiveLabel[r.perspective])), `${lesson.slug}: shows the perspective of ${ref.id}`);
      if (r.worldcat) ok(html.includes(`href="${esc(r.worldcat)}"`), `${lesson.slug}: library link for ${ref.id}`);
      if (ref.reviewed) ok(html.includes("Relevant section reviewed"), `${lesson.slug}: shows that the section of ${ref.id} was reviewed`);
    }
    for (const s of lesson.related ?? []) ok(html.includes(`href="/topic/${s}"`) && Boolean(page(`/topic/${s}`)), `${lesson.slug}: related topic ${s} resolves`);
    const prev = lessonSequence[i - 1], next = lessonSequence[i + 1];
    ok(!prev || html.includes(`href="${lessonHref(prev)}"`), `${lesson.slug}: previous lesson link`);
    ok(!next || html.includes(`href="${lessonHref(next)}"`), `${lesson.slug}: next lesson link`);
    ok(/not yet been reviewed by qualified scholars/.test(html), `${lesson.slug}: states its review status`);
    // Every internal link on the page resolves to a built page (and its anchor, if any).
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)(?:#[^"]*)?"/g)) {
      if (href.startsWith("/_next") || /\.(ico|png|svg|webmanifest|pdf)$/.test(href)) continue;
      ok(Boolean(page(href === "/" ? "/index" : href)), `${lesson.slug}: internal link ${href} resolves`);
    }
  });
  ok(lessonSequence.every((l) => !/\b(quiz|grade|certificate|deadline|score|progress)\b/i.test(JSON.stringify(l.lesson))), "no school mechanics in lesson content");
}

// 3. Search.
const entries = searchEntries();
const idx = buildIndex(entries);
const top = (q, n = 5) => search(idx, q).slice(0, n).map((r) => r.entry.href);
for (const [q, slug] of [
  ["act and potency", "act-and-potency"],
  ["hylomorphism", "matter-and-form"],
  ["essence and existence", "essence-and-existence"],
  ["ontological argument", "the-ontological-argument"],
  ["what is philosophy", "what-is-philosophy"],
  ["syllogism", "the-syllogism"],
  ["natural law debates", "natural-law-debates"],
  ["divine simplicity", "divine-attributes"],
  ["Thomism", "thomism-today"],
  ["dogma doctrine theological opinion", "levels-of-church-teaching"],
]) ok(top(q).some((h) => h.endsWith(`/${slug}`)), `search "${q}" finds the lesson in the top 5 (got ${top(q).join(", ")})`);
for (const [q, href] of [["does God exist", "/topic/does-god-exist"], ["what is the Trinity", "/topic/what-is-the-trinity"], ["problem of evil", "/topic/problem-of-evil"], ["what is truth", "/topic/what-is-truth"]])
  ok(top(q, 1)[0] === href, `search "${q}" still puts ${href} first (got ${top(q, 1)[0]})`);
for (const q of ["I want to die", "I want to kill myself", "my dad hits me", "I feel hopeless"])
  ok(!crisisResults(q, search(idx, q)).some((r) => r.entry.href.startsWith("/learn/studies")), `crisis search "${q}" lists no Advanced Studies page`);
const studyEntries = entries.filter((e) => e.kind === "resource" && study.some((r) => r.url === e.href && r.title === e.title));
ok(studyEntries.length > 0 && studyEntries.every((e) => e.fields.length === 1 && !e.description), "study resources are indexed by title only");

// 4. Saved.
const saved = C.savableItems();
for (const l of lessonSequence) ok(saved[`lesson:${l.lesson.slug}`]?.href === lessonHref(l), `lesson ${l.lesson.slug} is savable and links to its page`);

console.log(`${pass}/${pass + fail} studies checks passed`);
if (fail) process.exit(1);
