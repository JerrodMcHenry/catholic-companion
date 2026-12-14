// Church History (NE4D) and Catholic Beliefs Through History (NE4E) check. npm run check:history
// Content: the twelve periods in order, each complete, with sections marked as difficult chapters, other traditions and
// apostolic continuity; people, primary sources and links that resolve. The nine beliefs, each traced from Scripture
// through the earliest evidence and development to today, every dated item labelled with its kind of claim, with what
// was not there at first and how other Christians see it. No wording copied from existing app text. Search, bookmarks
// and crisis behaviour. With a build: every page, its sections, Save button and Draft label, and the links from Learn,
// Defend the Faith, the Church History category, Foundations, OCIA and the topic pages.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const C = await import(`${R}/content/index.ts`);
const CH = await import(`${R}/content/church-history/index.ts`);
const BL = await import(`${R}/content/beliefs/index.ts`);
const SH = await import(`${R}/content/salvation-history.ts`);
const SB = await import(`${R}/content/scripture/index.ts`);
const { howWeGot } = await import(`${R}/content/scripture/how-we-got.ts`);
const ST = await import(`${R}/content/studies.ts`);
const PR = await import(`${R}/content/prayers.ts`);
const HM = await import(`${R}/content/resources-history-media.ts`);
const CN = await import(`${R}/content/connections.ts`);
const byId = new Map(C.resources.map((r) => [r.id, r]));

const topicSlugs = new Set(C.topics.map((t) => t.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const lessonPaths = new Set(ST.lessonSequence.map((e) => `/learn/studies/${e.subject.slug}/${e.lesson.slug}`));
const subjectPaths = new Set(ST.publishedSubjects.map((s) => `/learn/studies/${s.slug}`));
const eraBySlug = new Map(SH.publishedEras.map((e) => [e.slug, e]));
const linkOk = (href) => {
  const [path, hash] = href.split("#");
  if (path.startsWith("/topic/")) return !hash && topicSlugs.has(path.slice(7));
  if (path === SH.SH_HREF) return !hash;
  if (path.startsWith(`${SH.SH_HREF}/`)) { const e = eraBySlug.get(path.slice(SH.SH_HREF.length + 1)); return Boolean(e) && (!hash || e.sections.some((s) => s.id === hash)); }
  if (path === SB.SCRIPTURE_HREF) return !hash;
  if (path.startsWith(`${SB.SCRIPTURE_HREF}/`)) return !hash && (path === SB.HOW_WE_GOT_HREF || SB.books.some((b) => SB.bookHref(b) === path));
  if (path.startsWith("/learn/studies/")) return !hash && (lessonPaths.has(path) || subjectPaths.has(path));
  if (path === CH.CHURCH_HISTORY_HREF) return !hash || ["periods", "continuity", "difficult-chapters", "other-traditions"].includes(hash);
  if (path.startsWith(`${CH.CHURCH_HISTORY_HREF}/`)) { const p = CH.findPeriod(path.slice(CH.CHURCH_HISTORY_HREF.length + 1)); return Boolean(p) && (!hash || p.sections.some((s) => s.id === hash) || ["people", "sources"].includes(hash)); }
  if (path === BL.BELIEFS_HREF) return !hash;
  if (path.startsWith(`${BL.BELIEFS_HREF}/`)) return !hash && Boolean(BL.findBelief(path.slice(BL.BELIEFS_HREF.length + 1)));
  if (path.startsWith("/prayer/")) return !hash && PR.prayerCollections.some((c) => `/prayer/${c.slug}` === path);
  if (path === "/novenas-and-devotions" || path === "/apologetics") return !hash;
  return false;
};
const links = (text) => [...text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => m[2]);
const plain = (t) => t.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
const countWords = (t) => plain(t).split(/\s+/).filter(Boolean).length;
const KINDS = ["history", "difficult", "traditions", "continuity"];
const CLAIMS = ["apostolic", "evidence", "development", "discipline", "devotion"];

// 1. The twelve periods.
const ORDER = ["apostolic-church", "martyrs-and-apologists", "fathers-and-councils", "east-and-west", "christendom-and-schism", "friars-universities-crisis", "renaissance-and-reform", "protestant-reformation", "catholic-reformation", "revolution-and-renewal", "wars-and-vatican-ii", "the-church-today"];
ok(JSON.stringify(CH.periods.map((p) => p.slug)) === JSON.stringify(ORDER), "the twelve periods in order");
const periodText = (p) => [...p.intro, ...p.sections.flatMap((s) => s.paragraphs)];
for (const p of CH.periods) {
  const words = periodText(p).reduce((n, t) => n + countWords(t), 0);
  ok(words >= 1500 && words <= 3600, `${p.slug}: ${words} words (expected 1,500–3,600)`);
  ok(countWords(p.short) <= 34 && p.short.endsWith("."), `${p.slug}: one short sentence for the list`);
  ok(p.intro.length >= 1 && p.sections.length >= 5 && p.sections.length <= 10, `${p.slug}: an introduction and 5–10 sections`);
  ok(new Set(p.sections.map((s) => s.id)).size === p.sections.length && p.sections.every((s) => /^[a-z0-9-]+$/.test(s.id) && !["people", "sources", "go-deeper"].includes(s.id)), `${p.slug}: section ids are unique and do not clash with the page's own`);
  ok(p.sections.every((s) => KINDS.includes(s.kind) && s.paragraphs.length >= 1 && s.paragraphs.every((t) => t.trim().length > 60)), `${p.slug}: every section is written, with a known kind`);
  ok(p.sections.some((s) => s.kind === "continuity"), `${p.slug}: a section on the evidence for apostolic continuity`);
  ok(p.figures.length >= 5 && p.figures.length <= 12 && p.figures.every((f) => f.name && f.dates && f.why.length > 20), `${p.slug}: 5–12 people, each with dates and a sentence`);
  ok(p.figures.every((f) => !f.topic || topicSlugs.has(f.topic)), `${p.slug}: every person's profile exists (${p.figures.filter((f) => f.topic && !topicSlugs.has(f.topic)).map((f) => f.topic)})`);
  ok(p.sources.length >= 4 && p.sources.length <= 10, `${p.slug}: 4–10 primary sources`);
  for (const s of p.sources) ok((s.resource ? resourceIds.has(s.resource) : /^https:\/\//.test(s.url ?? "")) && s.author && s.date && s.why.length > 20, `${p.slug}: the source "${s.title}" links a registered resource or a web address`);
  ok(p.topics.every((t) => topicSlugs.has(t)), `${p.slug}: every topic exists (${p.topics.filter((t) => !topicSlugs.has(t))})`);
  ok(p.studies.every((s) => lessonPaths.has(s)), `${p.slug}: every Advanced Studies lesson exists (${p.studies.filter((s) => !lessonPaths.has(s))})`);
  ok(p.resources.every((r) => resourceIds.has(r)) && new Set(p.resources).size === p.resources.length, `${p.slug}: every resource exists, once (${p.resources.filter((r) => !resourceIds.has(r))})`);
  for (const t of [...periodText(p), ...p.figures.map((f) => f.why)]) for (const h of links(t)) ok(linkOk(h), `${p.slug}: the link ${h} resolves`);
  ok(!/New American Bible|NABRE/.test(periodText(p).join(" ")), `${p.slug}: no NABRE wording`);
}
// Difficult history told, and other traditions represented, across the periods.
ok(CH.periods.filter((p) => p.sections.some((s) => s.kind === "difficult")).length >= 9, `difficult chapters in at least nine periods (${CH.periods.filter((p) => !p.sections.some((s) => s.kind === "difficult")).map((p) => p.slug)} have none)`);
ok(["fathers-and-councils", "east-and-west", "christendom-and-schism", "protestant-reformation"].every((s) => CH.findPeriod(s).sections.some((x) => x.kind === "traditions")), "the Church of the East, the Oriental Orthodox, the Orthodox and the Protestant traditions each have a section");
const text = (slug) => periodText(CH.findPeriod(slug)).join(" ");
ok(/Clement/.test(text("apostolic-church")) && /Irenaeus/.test(text("martyrs-and-apologists")), "the earliest evidence for succession (Clement, Irenaeus) is presented");
ok(/1054/.test(text("christendom-and-schism")) && /1965/.test(text("christendom-and-schism") + text("wars-and-vatican-ii")), "1054 and its 1965 lifting are told");
ok(/Leo XIV/.test(text("the-church-today")) && /2025/.test(text("the-church-today")), "the present pontificate is named");
ok(/Holocaust|Shoah/.test(text("wars-and-vatican-ii")) && /Pius XII/.test(text("wars-and-vatican-ii")), "the Church and the Holocaust, and the Pius XII debate, are told");
ok(/abuse/i.test(text("the-church-today")), "the abuse crisis is told");
ok(CH.sectionsOfKind("continuity").length >= 12, "the overview lists the evidence for continuity from every period");

// 2. The nine beliefs.
const BORDER = ["trinity-and-christ", "scripture-and-tradition", "salvation-and-grace", "eucharist-and-mass", "sacraments", "papacy-and-succession", "mary", "saints-and-purgatory", "devotions-and-practices"];
ok(JSON.stringify(BL.beliefs.map((b) => b.slug)) === JSON.stringify(BORDER), "the nine beliefs, in order");
const beliefText = (b) => [...b.intro, ...b.scripture.paragraphs, ...b.scripture.passages.map((p) => p.why), ...b.earliest.map((e) => e.text), ...b.development.map((d) => d.text), ...(b.practices ?? []).flatMap((p) => p.paragraphs), ...b.today, ...b.notAtFirst, ...b.otherViews];
for (const b of BL.beliefs) {
  const words = beliefText(b).reduce((n, t) => n + countWords(t), 0);
  ok(words >= 1500 && words <= 3800, `${b.slug}: ${words} words (expected 1,500–3,800)`);
  ok(b.title && b.question.endsWith("?") && countWords(b.short) <= 34, `${b.slug}: a title, the reader's question and one short sentence`);
  ok(b.scripture.paragraphs.length >= 1 && b.scripture.passages.length >= 2, `${b.slug}: its biblical foundations and passages to read`);
  ok(b.earliest.length >= 4 && b.earliest.length <= 10, `${b.slug}: 4–10 items of early evidence`);
  ok(b.development.length >= 4 && b.development.length <= 12, `${b.slug}: 4–12 steps of development`);
  ok([...b.earliest, ...b.development, ...(b.practices ?? [])].every((x) => CLAIMS.includes(x.kind)), `${b.slug}: every dated item is labelled with its kind of claim`);
  ok(new Set([...b.earliest, ...b.development].map((x) => x.kind)).size >= 3, `${b.slug}: distinguishes at least three kinds of claim`);
  ok(b.development.some((d) => d.kind === "development"), `${b.slug}: names a doctrinal development`);
  ok(b.earliest.every((e) => e.date && e.source && e.text.length > 40 && (!e.resource || resourceIds.has(e.resource)) && (!e.url || /^https:\/\//.test(e.url))), `${b.slug}: each early source is dated and named, its link registered`);
  ok(b.today.length >= 1 && b.notAtFirst.length >= 1 && b.otherViews.length >= 1, `${b.slug}: today's teaching, what was not there at first, and other Christians' views`);
  ok(/CCC \d/.test(b.today.join(" ")), `${b.slug}: today's teaching cites the Catechism`);
  ok(b.topics.every((t) => topicSlugs.has(t)), `${b.slug}: every topic exists (${b.topics.filter((t) => !topicSlugs.has(t))})`);
  ok(b.studies.every((s) => lessonPaths.has(s)), `${b.slug}: every Advanced Studies lesson exists (${b.studies.filter((s) => !lessonPaths.has(s))})`);
  ok(b.resources.every((r) => resourceIds.has(r)) && new Set(b.resources).size === b.resources.length, `${b.slug}: every resource exists, once (${b.resources.filter((r) => !resourceIds.has(r))})`);
  for (const t of beliefText(b)) for (const h of links(t)) ok(linkOk(h), `${b.slug}: the link ${h} resolves`);
  ok(!/New American Bible|NABRE/.test(beliefText(b).join(" ")), `${b.slug}: no NABRE wording`);
}
const dev = BL.findBelief("devotions-and-practices");
ok((dev.practices ?? []).length >= 5 && dev.practices.some((p) => p.kind === "devotion") && dev.practices.some((p) => p.kind === "discipline"), "the practices are each labelled, devotion apart from discipline");
ok(/Luminous/.test(beliefText(dev).join(" ")) && /2002/.test(beliefText(dev).join(" ")), "the Rosary's later development (the Luminous Mysteries, 2002) is stated");
ok(/1854/.test(beliefText(BL.findBelief("mary")).join(" ")) && /1950/.test(beliefText(BL.findBelief("mary")).join(" ")), "the late definitions of the Marian dogmas are dated");
ok(Object.entries(BL.beliefTopics).every(([t, b]) => topicSlugs.has(t) && BL.findBelief(b)), "every topic card points to a real topic and belief");
ok(Object.entries(CH.historyTopics).every(([t, p]) => topicSlugs.has(t) && CH.findPeriod(p)) && CH.historyOverviewTopics.every((t) => topicSlugs.has(t)), "every topic card points to a real topic and period");

// 3. Nothing copied from existing app text: no run of 16 or more words shared with a topic, an era, a book, How We Got
// the Bible or an Advanced Studies lesson (quotations aside).
const shingles = new Set();
const words = (s) => s.replace(/“[^”]*”/g, " ").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const add = (p) => { const w = words(plain(p)); for (let i = 0; i + 12 <= w.length; i++) shingles.add(w.slice(i, i + 12).join(" ")); };
for (const t of C.topics) for (const p of t.explanation ?? []) add(p);
for (const e of SH.publishedEras) for (const s of e.sections) for (const p of s.paragraphs) add(p);
for (const b of SB.books) for (const f of ["authorship", "setting", "purpose", "genre", "story", "catholic"]) b[f].forEach(add);
for (const s of howWeGot.sections) s.paragraphs.forEach(add);
for (const e of ST.lessonSequence) [e.lesson.intro, e.lesson.why, e.lesson.teaching ?? ""].forEach(add);
const shares = (p) => { const w = words(plain(p)); let n = 0; for (let i = 0; i + 12 <= w.length; i++) if (shingles.has(w.slice(i, i + 12).join(" "))) n++; return n >= 5; };
for (const p of CH.periods) periodText(p).forEach((t, i) => ok(!shares(t), `${p.slug}: paragraph ${i + 1} repeats existing app wording`));
for (const b of BL.beliefs) beliefText(b).forEach((t, i) => ok(!shares(t), `${b.slug}: paragraph ${i + 1} repeats existing app wording`));
// Nor between the new pages themselves.
const own = new Map();
for (const [where, list] of [...CH.periods.map((p) => [p.slug, periodText(p)]), ...BL.beliefs.map((b) => [b.slug, beliefText(b)])]) {
  for (const t of list) { const w = words(plain(t)); for (let i = 0; i + 16 <= w.length; i++) { const k = w.slice(i, i + 16).join(" "); const seen = own.get(k); ok(!seen || seen === where, `${where} repeats 16 words of ${seen}: "${k}"`); own.set(k, where); } }
}

// 4. Bookmarks, search and crisis behaviour.
const saved = C.savableItems();
ok(saved["page:church-history"]?.href === CH.CHURCH_HISTORY_HREF && saved["page:beliefs-through-history"]?.href === BL.BELIEFS_HREF, "the two overviews can be saved");
for (const p of CH.periods) ok(saved[`page:church-history-${p.slug}`]?.href === CH.periodHref(p), `${p.slug} can be saved`);
for (const b of BL.beliefs) ok(saved[`page:beliefs-${b.slug}`]?.href === BL.beliefHref(b), `${b.slug} can be saved`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
const entries = searchEntries();
const si = buildIndex(entries);
const top = (q, n) => search(si, q).slice(0, n).map((r) => r.entry.href);
for (const href of [CH.CHURCH_HISTORY_HREF, ...CH.periods.map(CH.periodHref), BL.BELIEFS_HREF, ...BL.beliefs.map(BL.beliefHref)]) ok(entries.find((e) => e.href === href)?.safety === "avoid-in-crisis", `${href}: never offered under crisis guidance`);
// A period's title finds it; where the title is a common phrase ("The Apostolic Church") its topics may rightly come
// first, and adding "history" finds the period.
for (const p of CH.periods) ok(top(p.title, 5).includes(CH.periodHref(p)) || top(`${p.title} history`, 5).includes(CH.periodHref(p)), `search "${p.title}" finds the period in the top 5 (${top(p.title, 5)})`);
for (const [q, slug] of [["Crusades", "christendom-and-schism"], ["Inquisition", "friars-universities-crisis"], ["Great Schism", "christendom-and-schism"]]) ok(top(q, 6).includes(`${CH.CHURCH_HISTORY_HREF}/${slug}`), `search "${q}" finds ${slug} in the top 6 (${top(q, 6)})`);
for (const b of BL.beliefs) ok(top(`history of ${b.title}`, 3).includes(BL.beliefHref(b)), `search "history of ${b.title}" finds the page in the top 3 (${top(`history of ${b.title}`, 3)})`);
for (const q of ["Church history", "history of the Catholic Church"]) ok(top(q, 3).includes(CH.CHURCH_HISTORY_HREF), `search "${q}" finds Church History in the top 3 (${top(q, 3)})`);
for (const q of ["beliefs through history", "development of doctrine"]) ok(top(q, 5).includes(BL.BELIEFS_HREF), `search "${q}" finds Beliefs Through History in the top 5 (${top(q, 5)})`);
// A doctrinal question still opens its topic first.
for (const [q, slug] of [["Is purgatory in the Bible?", "purgatory"], ["What is the Real Presence?", "real-presence"], ["Was Peter the first pope?", "peter-the-rock"]]) ok(top(q, 1)[0] === `/topic/${slug}`, `search "${q}" still opens /topic/${slug} first (${top(q, 3)})`);
for (const q of ["I want to kill myself", "I want to die", "my husband hits me", "suicide", "I was abused by a priest"]) ok(!crisisResults(q, search(si, q)).some((r) => r.entry.href.startsWith(CH.CHURCH_HISTORY_HREF) || r.entry.href.startsWith(BL.BELIEFS_HREF)), `crisis search "${q}" offers no history page`);

// 5. The built pages (npm run build).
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
  const ov = pages.get(CH.CHURCH_HISTORY_HREF) ?? "";
  // Each page lists its videos and reading from the named presenters (content/resources-history-media.ts).
  const esc = (u) => u.replaceAll("&", "&amp;");
  for (const [key, ids] of Object.entries(HM.historyMediaFor)) {
    const href = key === "overview" ? CH.CHURCH_HISTORY_HREF : CH.periods.some((p) => p.slug === key) ? `${CH.CHURCH_HISTORY_HREF}/${key}` : `${BL.BELIEFS_HREF}/${key}`;
    const h = pages.get(href) ?? "";
    ok(ids.every((id) => { const r = byId.get(id); return r && h.includes(`href="${esc(r.url)}"`); }), `${href}: shows its ${ids.length} videos, articles or courses`);
    ok(ids.every((id) => byId.get(id)?.type !== "video" || byId.get(id)?.review === "supplementary"), `${key}: videos are marked supplementary`);
  }
  for (const p of CH.periods) ok(ov.includes(`href="${CH.periodHref(p)}"`), `Church History overview links ${p.slug}`);
  for (const { period, section } of [...CH.sectionsOfKind("difficult"), ...CH.sectionsOfKind("traditions"), ...CH.sectionsOfKind("continuity")]) ok(ov.includes(`href="${CH.periodHref(period)}#${section.id}"`), `Church History overview indexes ${period.slug}#${section.id}`);
  ok(["periods", "continuity", "difficult-chapters", "other-traditions"].every((id) => ov.includes(`id="${id}"`)) && /not yet been reviewed/.test(ov) && ov.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"church-history\\"`), "Church History overview: anchors, Save button and Draft label");
  for (const p of CH.periods) {
    const h = pages.get(CH.periodHref(p)) ?? "";
    ok(h.length > 0, `${p.slug}: page built`);
    for (const s of p.sections) ok(h.includes(`id="${s.id}"`) && h.includes(`href="#${s.id}"`), `${p.slug}#${s.id} is on the page and in its contents`);
    ok(["people", "sources", "go-deeper"].every((id) => h.includes(`id="${id}"`)), `${p.slug}: people, sources and Go deeper`);
    ok(h.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"church-history-${p.slug}\\"`) && /not yet been reviewed/.test(h), `${p.slug}: Save button and Draft label`);
    for (const s of p.sections.filter((x) => x.kind !== "history")) ok(h.split(`id="${s.id}"`)[1]?.slice(0, 600).includes(CH.kindLabel[s.kind]) || h.split(`id="${s.id}"`)[0].slice(-600).includes(CH.kindLabel[s.kind]), `${p.slug}#${s.id}: labelled "${CH.kindLabel[s.kind]}"`);
  }
  const bo = pages.get(BL.BELIEFS_HREF) ?? "";
  for (const b of BL.beliefs) ok(bo.includes(`href="${BL.beliefHref(b)}"`), `Beliefs overview links ${b.slug}`);
  ok(BL.claimKinds.every((k) => bo.includes(k.label)) && /not yet been reviewed/.test(bo) && bo.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"beliefs-through-history\\"`), "Beliefs overview: the five labels explained, Save button and Draft label");
  for (const b of BL.beliefs) {
    const h = pages.get(BL.beliefHref(b)) ?? "";
    ok(h.length > 0, `${b.slug}: page built`);
    for (const id of ["in-scripture", "earliest-evidence", "how-it-developed", "today", "not-at-first", "other-christians", "go-deeper", ...(b.practices?.length ? ["the-practices"] : [])]) ok(h.includes(`id="${id}"`) && h.includes(`href="#${id}"`), `${b.slug}#${id} is on the page and in its contents`);
    ok(h.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"beliefs-${b.slug}\\"`) && /not yet been reviewed/.test(h), `${b.slug}: Save button and Draft label`);
  }
  const learn = pages.get("/learn") ?? "";
  ok(learn.includes(`href="${CH.CHURCH_HISTORY_HREF}"`) && learn.includes(`href="${BL.BELIEFS_HREF}"`) && learn.includes('href="/category/history"'), "Learn links Church History and Beliefs Through History, and keeps the Church History category");
  const defend = (pages.get("/apologetics") ?? "").split('id="history"')[1]?.split('id="reason"')[0] ?? "";
  ok(defend.includes(`href="${BL.BELIEFS_HREF}"`) && defend.includes(`href="${CH.CHURCH_HISTORY_HREF}"`), "Defend the Faith's historical foundations link both");
  const cat = pages.get("/category/history") ?? "";
  ok(cat.includes(`href="${CH.CHURCH_HISTORY_HREF}"`) && cat.includes(`href="${BL.BELIEFS_HREF}"`), "the Church History category links both");
  const unit4 = (pages.get("/learn/foundations") ?? "").split('id="unit-4"')[1]?.split('id="unit-5"')[0] ?? "";
  ok(unit4.includes(`href="${CH.CHURCH_HISTORY_HREF}"`) && unit4.includes(`href="${BL.BELIEFS_HREF}"`), "Foundations unit 4 links both");
  const ocia = (pages.get("/start") ?? "").split('id="ocia-why-catholic"')[1]?.split("</article>")[0] ?? "";
  ok(ocia.includes(`href="${CH.CHURCH_HISTORY_HREF}"`) && ocia.includes(`href="${BL.BELIEFS_HREF}"`), "the OCIA subject on reasons to become Catholic links both");
  for (const [slug, b] of Object.entries(BL.beliefTopics)) ok((pages.get(`/topic/${slug}`) ?? "").includes(`href="${BL.BELIEFS_HREF}/${b}"`), `/topic/${slug} links ${b}`);
  for (const [slug, p] of Object.entries(CH.historyTopics)) ok((pages.get(`/topic/${slug}`) ?? "").includes(`href="${CH.CHURCH_HISTORY_HREF}/${p}"`), `/topic/${slug} links ${p}`);
  for (const slug of CH.historyOverviewTopics) ok((pages.get(`/topic/${slug}`) ?? "").includes(`href="${CH.CHURCH_HISTORY_HREF}"`), `/topic/${slug} links Church History`);

  // NE6 connections (content/connections.ts), checked in the built pages.
  const links = (h, list) => list.every((c) => h.includes(`href="${c.href.replaceAll("&", "&amp;")}"`));
  const lessonPaths = new Set([...CH.periods.flatMap((p) => p.studies), ...BL.beliefs.flatMap((b) => b.studies), ...SH.publishedEras.flatMap((e) => e.deeper.lessons.map((slug) => { const l = ST.findLesson(slug); return `/learn/studies/${l.subject.slug}/${l.lesson.slug}`; }))]);
  for (const path of lessonPaths) { const used = CN.learnPagesForLesson(path); ok(used.length > 0 && links(pages.get(path) ?? "", used) && (pages.get(path) ?? "").includes("Where this lesson fits in Learn"), `${path}: links back to the ${used.length} Learn pages that use it`); }
  for (const [subject, list] of Object.entries(CN.subjectIntroductions)) ok(links(pages.get(`/learn/studies/${subject}`) ?? "", list), `/learn/studies/${subject} offers its introduction`);
  for (const [n, list] of Object.entries(CN.eraContinues)) { const e = SH.publishedEras[Number(n) - 1]; ok(links(pages.get(`/learn/salvation-history/${e.slug}`) ?? "", list), `era ${n} continues into Church History`); }
  ok(links(pages.get("/learn/scripture/how-we-got-the-bible") ?? "", CN.bibleHistoryLinks), "How We Got the Bible links its Church History periods and belief");
  for (const [slug, list] of Object.entries(CN.traditionHistory)) ok(links(pages.get(`/apologetics/${slug}`) ?? "", list), `/apologetics/${slug} links its history`);
  const defendScripture = (pages.get("/apologetics") ?? "").split('id="scripture"')[1]?.split('id="history"')[0] ?? "";
  ok(defendScripture.includes('href="/learn/scripture/how-we-got-the-bible"'), "Defend's Scripture section links How We Got the Bible");
}

const pw = CH.periods.reduce((n, p) => n + periodText(p).reduce((m, t) => m + countWords(t), 0), 0);
const bw = BL.beliefs.reduce((n, b) => n + beliefText(b).reduce((m, t) => m + countWords(t), 0), 0);
console.log(`Church History: ${CH.periods.length} periods, ${pw} words, ${CH.periods.reduce((n, p) => n + p.sources.length, 0)} primary sources; Beliefs Through History: ${BL.beliefs.length} beliefs, ${bw} words`);
if (problems.length) { console.log(problems.slice(0, 60).join("\n")); console.log(`${checks - problems.length}/${checks} history checks passed`); process.exit(1); }
console.log(`${checks}/${checks} history checks passed`);
