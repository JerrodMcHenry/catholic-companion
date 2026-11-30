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
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const byId = new Map(C.resources.map((r) => [r.id, r]));
const lessonHref = (l) => `/learn/studies/${l.subject.slug}/${l.lesson.slug}`;

// 1. Content.
ok(publishedSubjects.map((x) => x.number).join() === "0,1,2,3,5,6,7,9,10,11,8,12,13,4,14,15,16" && publishedSubjects.length === studiesSubjects.length && lessonSequence.length >= 210, `E2–E6 publish all 17 subjects in study order (${publishedSubjects.map((x) => x.number)}) with ${lessonSequence.length} lessons`);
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
// F1 closeout: capital punishment, miracles and Pentecostal coverage stay in place; texts renewed for copyright stay unlinked.
{ const t = C.getTopic("human-life-dignity"); ok(Boolean(t?.explanation?.some((p) => p.includes("CCC 2267") && p.includes("inadmissible"))), "human-life-dignity explains the death penalty (CCC 2267, revised 2018)"); }
{ const l = lessonSequence.find((x) => x.lesson.slug === "politics-war-peace")?.lesson; ok(Boolean(l?.teaching?.includes("2267") && l.resources.some((r) => r.id === "st-cdf-2267-letter-2018")), "politics-war-peace teaches Catechism 2267 with the CDF letter"); }
{ const l = lessonSequence.find((x) => x.lesson.slug === "miracles")?.lesson; ok(Boolean(l && ["vatican-i-dei-filius", "st-summa-i-q105"].every((id) => l.resources.some((r) => r.id === id && r.role === "primary"))), "miracles has Catholic primary sources (Dei Filius ch. 3; Summa I q. 105 a. 7)"); }
{ const tr = C.getTradition("pentecostal"); ok(Boolean(tr?.overview?.length && ["st-ag-fundamental-truths", "st-cog-declaration-faith"].every((id) => tr.sources?.includes(id))), "the Pentecostal tradition has an overview from its own statements of faith"); }
ok(!C.resources.some((r) => /mindsroad|minds-road-to-god|ReasonAndRevelationInTheMiddleAges/i.test(r.url)), "renewed translations (Boas, 1953; Gilson, 1938) are not linked");
// E3 closeout: the early-council lessons use the public-domain NPNF texts, not the modern (Tanner) translation.
for (const slug of ["nicaea-and-constantinople", "ephesus-and-chalcedon", "the-filioque"]) {
  const l = lessonSequence.find((x) => x.lesson.slug === slug)?.lesson;
  ok(Boolean(l) && l.resources.some((r) => r.id.startsWith("st-npnf-")) && !l.resources.some((r) => /papalencyclicals\.net\/councils\/ecum0[1-4]/.test(byId.get(r.id)?.url ?? "")), `${slug}: early-council texts come from the public-domain NPNF translation`);
}
// E4: the Joint Declaration PDF could not be examined, so no lesson may mark it as reviewed; every E4 subject keeps its
// subject-level overview and prerequisites; paid courses carry a dated price.
ok(lessonSequence.every((l) => l.lesson.resources.every((r) => r.id !== "st-jddj" || !r.reviewed)), "the unreadable Joint Declaration PDF is never marked reviewed");
// E5: sensitive lessons keep their pastoral notes, the end-of-life lesson shows crisis lines, and the abuse notice stays.
for (const slug of ["conscience-and-its-formation", "sin-responsibility-mercy", "beginning-of-life", "end-of-life", "questions-in-sexual-ethics", "growth-in-holiness", "carmelite-spirituality"]) ok(Boolean(lessonSequence.find((l) => l.lesson.slug === slug)?.lesson.pastoralNote), `${slug} carries its pastoral note`);
{ const eol = lessonSequence.find((l) => l.lesson.slug === "end-of-life")?.lesson; ok(Boolean(eol?.contentNote?.includes("988") && eol.contentNote.includes("findahelpline.com")), "the end-of-life lesson shows crisis lines in its content note"); }
ok(Boolean(lessonSequence.find((l) => l.lesson.slug === "discernment-and-direction")?.lesson.resources.some((r) => r.id === "catholic-bishop-abuse-reporting")), "the spiritual-direction lesson links abuse reporting");
// E4 closeout: the approved pastoral notes stay on the lessons where doctrines can cause fear or scrupulosity.
for (const slug of ["purgatory-hell-and-hope", "predestination-grace-freedom"]) ok(Boolean(lessonSequence.find((l) => l.lesson.slug === slug)?.lesson.pastoralNote), `${slug} carries its pastoral note`);
// E6: the four final subjects keep their approved modules; sensitive lessons keep their notes; the AI lesson shows crisis lines.
for (const [n, k] of [[4, 5], [14, 5], [15, 4], [16, 4]]) { const x = publishedSubjects.find((s) => s.number === n); ok(Boolean(x?.overview && x?.prerequisites && x.modules?.length === k), `subject ${n} is published with an overview, prerequisites and ${k} modules`); }
for (const slug of ["atheism-agnosticism-epistemology", "evil-suffering-hope", "antiqua-et-nova"]) ok(Boolean(lessonSequence.find((l) => l.lesson.slug === slug)?.lesson.pastoralNote), `${slug} carries its pastoral note`);
{ const j = lessonSequence.find((l) => l.lesson.slug === "church-and-jewish-people")?.lesson; ok(Boolean(j?.contentNote?.includes("Shoah")), "the lesson on the Jewish people keeps its content note on the Shoah"); }
{ const ai = lessonSequence.find((l) => l.lesson.slug === "antiqua-et-nova")?.lesson; ok(Boolean(ai?.pastoralNote?.includes("988") && ai.pastoralNote.includes("findahelpline.com")), "the AI lesson's pastoral note shows crisis lines"); }
// E6: deferred commitments are kept: Palamas and theosis, the Eastern Catholic Churches (ecclesial), feminist theology.
for (const slug of ["palamas-and-theosis", "eastern-catholic-churches-ecclesial", "feminist-theology"]) ok(lessonSequence.some((l) => l.lesson.slug === slug), `the deferred lesson ${slug} is published`);
for (const n of [9, 10, 11]) { const x = publishedSubjects.find((s) => s.number === n); ok(Boolean(x?.overview && x?.prerequisites && x.modules?.length === 4), `subject ${n} is published with an overview, prerequisites and four modules`); }
// YouTube transcripts cannot be retrieved for review, so no YouTube recording may be marked as section-reviewed.
for (const { lesson: l } of lessonSequence) for (const ref of l.resources) if (ref.reviewed) ok(!/youtube\.com|youtu\.be/.test(byId.get(ref.id)?.url ?? ""), `${l.slug}: ${ref.id} is a YouTube recording and cannot be marked reviewed`);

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
      if (ref.reviewed) ok(/Relevant (transcript )?section reviewed/.test(html), `${lesson.slug}: shows that the section of ${ref.id} was reviewed`);
    }
    for (const s of lesson.related ?? []) ok(html.includes(`href="/topic/${s}"`) && Boolean(page(`/topic/${s}`)), `${lesson.slug}: related topic ${s} resolves`);
    const prev = lessonSequence[i - 1], next = lessonSequence[i + 1];
    ok(!prev || html.includes(`href="${lessonHref(prev)}"`), `${lesson.slug}: previous lesson link`);
    ok(!next || html.includes(`href="${lessonHref(next)}"`), `${lesson.slug}: next lesson link`);
    ok(/not yet been reviewed by qualified scholars/.test(html), `${lesson.slug}: states its review status`);
    if (lesson.contentNote) ok(html.includes("Content note:") && html.includes(esc(lesson.contentNote.slice(0, 40))), `${lesson.slug}: shows its content note`);
    if (lesson.pastoralNote) ok(html.includes("Pastoral note:") && html.includes(esc(lesson.pastoralNote.slice(0, 40))), `${lesson.slug}: shows its pastoral note`);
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
  ["development of doctrine", "development-of-doctrine"],
  ["typology", "typology"],
  ["apostolic fathers", "apostolic-fathers"],
  ["Origen", "origen"],
  ["sense of the faithful", "sensus-fidei"],
  ["Council of Chalcedon", "ephesus-and-chalcedon"],
  ["historical Jesus", "the-historical-jesus"],
  ["biblical Greek Hebrew Latin", "biblical-languages-and-tools"],
  ["Council of Trent", "council-of-trent"],
  ["filioque", "the-filioque"],
  ["hypostatic union", "the-hypostatic-union"],
  ["Monothelitism two wills of Christ", "christs-mind-and-will"],
  ["procession of the Holy Spirit", "theology-of-the-procession"],
  ["ousia hypostasis Cappadocians", "ousia-and-hypostasis"],
  ["creation from nothing", "creation-from-nothing"],
  ["Pelagius", "augustine-and-pelagius"],
  ["nature and grace", "nature-and-grace"],
  ["Molina Báñez grace", "nature-and-grace"],
  ["theories of the atonement", "theories-of-the-atonement"],
  ["Anselm Cur Deus Homo", "why-god-became-man"],
  ["subsists in Lumen Gentium", "the-church-as-mystery"],
  ["collegiality synodality", "collegiality-and-synodality"],
  ["private revelation apparitions", "private-revelation"],
  ["Co-redemptrix", "mary-in-the-church"],
  ["canonization infallible", "saints-and-canonization"],
  ["resurrection of Jesus glorified body", "the-resurrection-of-christ"],
  ["mysteries of Christ's life", "the-mysteries-of-christs-life"],
  ["predestination", "predestination-grace-freedom"],
  ["ex opere operato sacramental character", "signs-of-grace"],
  ["transubstantiation", "real-presence"],
  ["Eastern Catholic liturgical traditions", "eastern-catholic-liturgies"],
  ["Traditionis Custodes", "development-of-the-liturgy"],
  ["Liturgy of the Hours", "liturgical-year-and-hours"],
  ["Carmelite spirituality", "carmelite-spirituality"],
  ["Spiritual Exercises Ignatius", "ignatian-spirituality"],
  ["consecrated life laity", "states-of-life"],
  ["double effect", "double-effect-and-cooperation"],
  ["conscience formation", "conscience-and-its-formation"],
  ["subsidiarity solidarity", "principles-of-cst"],
  ["liberation theology", "liberation-theology"],
  ["euthanasia palliative care", "end-of-life"],
  ["theology of the body", "marriage-and-sexuality"],
  ["Augustine's Confessions", "augustine-confessions"],
  ["City of God two cities", "augustine-city-of-god"],
  ["Grammar of Assent", "newman-grammar-of-assent"],
  ["de Lubac Congar ressourcement", "ressourcement-de-lubac-congar"],
  ["Palamas essence energies", "palamas-and-theosis"],
  ["Unitatis Redintegratio ecumenism", "catholic-principles-of-ecumenism"],
  ["Nostra Aetate", "interreligious-dialogue"],
  ["feminist theology", "feminist-theology"],
  ["religious pluralism", "religious-pluralism"],
  ["Galileo", "the-galileo-case"],
  ["Antiqua et Nova artificial intelligence", "antiqua-et-nova"],
  ["transhumanism", "transhumanism-and-enhancement"],
]) ok(top(q).some((h) => h.endsWith(`/${slug}`)), `search "${q}" finds the lesson in the top 5 (got ${top(q).join(", ")})`);
for (const [q, href] of [["does God exist", "/topic/does-god-exist"], ["what is the Trinity", "/topic/what-is-the-trinity"], ["problem of evil", "/topic/problem-of-evil"], ["what is truth", "/topic/what-is-truth"], ["Council of Nicaea", "/topic/council-of-nicaea"], ["what is the Bible", "/topic/what-is-the-bible"], ["sola scriptura", "/topic/sola-scriptura"], ["papal infallibility", "/topic/papal-infallibility"], ["death penalty", "/topic/human-life-dignity"]])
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
