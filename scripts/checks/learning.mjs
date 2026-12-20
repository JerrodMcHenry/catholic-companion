// Educational Paths (E1) checks: every Foundations link resolves; the old /start#stage-1 … #stage-8 anchors still
// exist and lead somewhere real; Journey to Catholicism keeps its practical sections and anchors; Learn the Faith
// (and its /explore alias) is in place; search finds the paths; Advanced Studies links no unfinished lesson. Run after `npm run build`:
// npm run check:learning
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
// Every link on Learn the Faith at commit f0c8a36, before the 2026-12-16 redesign (a regression list: none may be lost).
// /category/mass became /mass, The Holy Mass, on 2026-12-19 (owner decision; the old address is its alias, tested by
// check:mass), so Learn now links /mass in its place.
const LEARN_BEFORE = ["/apologetics", "/apologetics#arguments", "/apologetics#traditions", "/apologetics/beliefs-through-history", "/apologetics/beliefs-through-history/eucharist-and-mass", "/apologetics/beliefs-through-history/mary", "/apologetics/beliefs-through-history/papacy-and-succession", "/bible-study", "/category/becoming-catholic", "/category/beliefs", "/category/bible", "/category/church", "/category/faith-and-reason", "/category/history", "/category/mary-and-the-saints", "/category/mary-and-the-saints#doctors", "/category/mary-and-the-saints#martyrs", "/category/mary-and-the-saints#mary", "/category/mary-and-the-saints#modern", "/category/mary-and-the-saints#understanding", "/category/mary-and-the-saints#young-saints", "/mass", "/category/sacraments", "/learn/bible", "/learn/bible/books", "/learn/bible/connections", "/learn/bible/covenants", "/learn/bible/people", "/learn/church-explorer", "/learn/church-explorer/apostles", "/learn/church-explorer/beliefs", "/learn/church-explorer/councils", "/learn/church-explorer/people", "/learn/church-explorer/popes", "/learn/church-history", "/learn/church-history#continuity", "/learn/church-history#difficult-chapters", "/learn/church-history#periods", "/learn/faith-journeys", "/learn/faith-journeys#baptism", "/learn/faith-journeys#church", "/learn/faith-journeys#confession", "/learn/faith-journeys#eucharist", "/learn/faith-journeys#jesus", "/learn/faith-journeys#mary", "/learn/faith-journeys#papacy", "/learn/faith-journeys#salvation", "/learn/faith-journeys#scripture-and-tradition", "/learn/faith-journeys#trinity", "/learn/foundations", "/learn/salvation-history", "/learn/salvation-history#eras", "/learn/scripture", "/learn/scripture#new-testament", "/learn/scripture#old-testament", "/learn/scripture/how-we-got-the-bible", "/learn/studies", "/learn/studies/church-history-councils", "/learn/studies/introduction", "/learn/studies/sacred-scripture", "/resources", "/sacred-art", "/start", "/start#growth", "/start#ocia", "/topic/catholic-bible-books", "/topic/council-of-nicaea", "/topic/early-church", "/topic/how-are-we-saved", "/topic/seven-sacraments", "/topic/what-do-catholics-believe", "/topic/what-happens-at-mass", "/topic/what-is-sacred-tradition", "/topic/what-is-the-eucharist", "/topic/what-is-the-trinity", "/topic/where-to-start-reading-the-bible", "/topic/who-are-the-church-fathers", "/topic/who-is-jesus"];
const C = await import(`${R}/content/index.ts`);
const { foundationsUnits, legacyStages } = await import(`${R}/content/learning.ts`);
const { studiesSubjects } = await import(`${R}/content/studies.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log(`✗ ${msg}`); } };
const APP = `${R}/.next/server/app`;
const built = existsSync(APP);
const page = (path) => {
  const f = `${APP}${path === "/" ? "/index" : path}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : null;
};
// An internal href resolves if its page was built and, for an anchor, the page has that id.
const resolves = (href) => {
  const [path, hash] = href.split("#");
  const html = page(path);
  return Boolean(html) && (!hash || html.includes(`id="${hash}"`));
};

// 1. Foundations content: existing topics only, 10 numbered units plus the on-page unit 0, questions woven in.
ok(foundationsUnits.length === 10, `Foundations has ${foundationsUnits.length} numbered units (expected 10, plus unit 0 on the page)`);
for (const u of foundationsUnits) for (const s of [...u.essential, ...u.deeper, ...u.questions]) ok(Boolean(C.getTopic(s)), `${u.id}: topic ${s} exists`);
ok(foundationsUnits.filter((u) => u.questions.length).length >= 5, "common questions are woven into the units");
// Topics from the old /start stages that are not practical OCIA material must stay in Foundations (E1 closeout).
const inFoundations = new Set(foundationsUnits.flatMap((u) => [...u.essential, ...u.deeper, ...u.questions]));
for (const s of ["fathers-on-the-eucharist", "lent", "mass-etiquette", "mortal-and-venial-sin", "raising-children-in-faith", "sacramentals", "spiritual-warfare", "temptation"]) ok(inFoundations.has(s), `former Journey topic ${s} is still in Foundations`);
for (const u of foundationsUnits) for (const r of u.readAlongside) ok(/^https:\/\/(www\.vatican\.va\/archive\/ENG0015\/__P[0-9A-Z]+\.HTM|bible\.usccb\.org\/bible\/[a-z0-9]+\/\d+)$/.test(r.href), `${u.id}: read-alongside link ${r.href} has the expected form`);

if (built) {
  const f = page("/learn/foundations");
  ok(Boolean(f), "built /learn/foundations");
  for (const u of foundationsUnits) {
    ok(f.includes(`id="${u.id}"`), `/learn/foundations has #${u.id}`);
    for (const s of [...u.essential, ...u.deeper, ...u.questions]) ok(f.includes(`href="/topic/${s}"`) && resolves(`/topic/${s}`), `${u.id} links /topic/${s}`);
    for (const n of u.next ?? []) ok(f.includes(`href="${n.href}"`) && resolves(n.href), `${u.id} links ${n.href}`);
  }
  ok(f.includes('href="/learn/studies"') && f.includes('href="/start"'), "Foundations links Advanced Studies and the practical Journey");

  // 2. Legacy /start anchors, and the practical Journey kept intact.
  const st = page("/start");
  for (const s of legacyStages) {
    ok(st.includes(`id="${s.id}"`), `/start keeps #${s.id}`);
    ok(st.includes(`href="${s.href}"`) && resolves(s.href), `/start#${s.id} leads to ${s.href}`);
  }
  for (const id of ["curious", "considering", "ocia", "becoming", "new-catholic"]) ok(st.includes(`id="${id}"`), `/start keeps #${id}`);
  ok(st.includes("OCIA companion") && st.includes("Questions to bring to your priest or catechist") && st.includes("After you’re received"), "/start keeps the OCIA companion and after-reception sections");
  ok(st.includes('href="/learn/foundations"'), "/start links Foundations");
  ok(!/Eight stages, each with a few essential questions/.test(st), "/start no longer repeats the learning sequence");

  // 3. Learn the Faith (NE1, 2026-12-11; Discover before): the F3C intentions in order, now on /learn; three distinct
  // starting points, each leading to a different place (a first look, the Journey to Catholicism & OCIA, the
  // Foundations course), then the beliefs. /explore is a compatibility alias that renders the same page, so its old
  // anchors (#start, #understand, #questions, #deeper) still land on their sections.
  const d = page("/learn");
  // 2026-12-16: the Overview (the three ways to learn) now comes first and names some of these programs too, so the
  // order of the sections from before is read from the Start Here section on.
  const order = ["Start Here", "New here? Start here", "The OCIA Companion", "Catholic Foundations", "Understand the Catholic Faith", "What Catholics Believe", "Questions &amp; Objections", "Go Deeper"].map((t) => d.indexOf(`>${t}<`, d.indexOf('id="start"')));
  ok(order.every((i) => i > 0) && order.every((x, i) => i === 0 || order[i - 1] < x), `Learn: the sections and starting points in order (${order})`);
  const cardHref = (title) => d.match(new RegExp(`href="([^"]+)"[^>]*>(?:(?!</a>)[\\s\\S])*?>${title.replace(/[?]/g, "\\$&")}<`))?.[1];
  const starts = ["New here? Start here", "The OCIA Companion", "Catholic Foundations"].map(cardHref);
  ok(JSON.stringify(starts) === JSON.stringify(["/topic/what-do-catholics-believe", "/start", "/learn/foundations"]), `Learn: the three starting points lead to different places: ${starts}`);
  ok(!/>Educational Paths</.test(d) && !/>Discover the Faith</.test(d), "Learn: the old names are gone");
  for (const h of ["/start#ocia", "/learn/foundations", "/learn/studies", "/bible-study", "/resources", "/apologetics", "/category/becoming-catholic", "/category/sacraments", "/mass"]) ok(d.includes(`href="${h}"`) && resolves(h), `Learn links ${h}`);
  // Regression (2026-12-16). A redesign that hid Learn's content behind script-chosen views, sharing Today's view
  // state, could show Today's menu with no content after moving between the two pages, and left Catholic Foundations
  // and Advanced Catholic Studies a tab away. Learn is one page whose content always shows:
  ok(!/data-view=|data-tv|dataset\.tv/.test(d), "Learn: no script-chosen views (nothing on the page is hidden until a script runs)");
  ok(!readFileSync(`${R}/app/learn/page.tsx`, "utf8").includes("today-views"), "Learn: does not share Today's view components or state");
  // The Overview names the three ways to learn and each program by name, with a direct link, before anything else.
  {
    const ov = d.slice(d.indexOf('id="overview"'), d.indexOf('id="start"'));
    for (const t of ["Structured Learning", "Interactive Exploration", "Explore by Subject"]) ok(ov.includes(`>${t}<`), `Learn Overview: "${t}"`);
    for (const [t, h] of [["Catholic Foundations", "/learn/foundations"], ["The OCIA Companion", "/start"], ["Advanced Catholic Studies", "/learn/studies"], ["Bible Explorer", "/learn/bible"], ["Church History Explorer", "/learn/church-explorer"], ["Connected Faith Journeys", "/learn/faith-journeys"]])
      ok(new RegExp(`href="${h}"[^>]*>(?:(?!</a>)[\\s\\S])*?>${t}<`).test(ov), `Learn Overview: "${t}" is named and links to ${h}`);
    for (const h of ["/category/beliefs", "/category/sacraments", "/category/bible", "/learn/church-history", "/category/mary-and-the-saints", "/apologetics", "/resources"]) ok(ov.includes(`href="${h}"`), `Learn Overview: explore by subject links ${h}`);
    const { foundationsUnits } = await import(`${R}/content/learning.ts`);
    for (const u of foundationsUnits) ok(ov.includes(`href="/learn/foundations#${u.id}"`), `Learn Overview: Foundations ${u.id} is listed`);
    for (const x of studiesSubjects) ok(ov.includes(`href="/learn/studies/${x.slug}"`), `Learn Overview: Advanced Studies subject ${x.slug} is listed`);
  }
  // Every destination the Learn page linked before the 2026-12-16 redesign (commit f0c8a36) is still linked.
  for (const h of LEARN_BEFORE) ok(d.replace(/&amp;/g, "&").includes(`href="${h}"`), `Learn still links ${h}`);
  const alias = page("/explore");
  ok(Boolean(alias) && ["start", "understand", "questions", "deeper"].every((id) => alias.includes(`id="${id}"`)) && alias.includes(">Learn the Faith<"), "/explore still renders, as Learn the Faith, with its old anchors");
  // F1-06 (F3B): the Sunday obligation and Holy Communion topics are part of Foundations, Unit 7.
  {
    const { foundationsUnits } = await import(`${R}/content/learning.ts`);
    const u7 = foundationsUnits.find((u) => u.id === "unit-7");
    for (const s of ["why-go-to-mass-on-sunday", "who-can-receive-communion", "how-to-receive-communion"]) ok(u7.deeper.includes(s), `Foundations unit 7 includes ${s} (F1-06)`);
  }
  ok(/<summary[^>]*>Used the earlier eight-stage Journey\?/.test(st), "/start: the legacy stage map is a disclosure (F3B), with its anchors inside");

  // 4. Advanced Studies: published subjects are linked and have pages; subjects in preparation have neither.
  const a = page("/learn/studies");
  ok(Boolean(a), "built /learn/studies");
  for (const x of studiesSubjects) {
    ok(a.includes(x.title.replace(/&/g, "&amp;")), `/learn/studies lists ${x.title}`);
    const linked = a.includes(`href="/learn/studies/${x.slug}"`);
    ok(x.status === "published" ? linked && Boolean(page(`/learn/studies/${x.slug}`)) : !linked && !page(`/learn/studies/${x.slug}`),
      `${x.title}: ${x.status === "published" ? "linked, with a page" : "not linked and no page (in preparation)"}`);
  }
  ok(studiesSubjects.filter((x) => x.status === "published").map((x) => x.number).join() === "0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16", "all 17 subjects are published: 0–3 (E2), 5–8 (E3), 9–11 (E4), 12–13 (E5), 4 and 14–16 (E6)");
  ok((studiesSubjects.some((x) => x.status !== "published") ? /In preparation/.test(a) : !/In preparation/.test(a)) && /not a degree/.test(a) && /not yet been reviewed by qualified scholars/.test(a), "/learn/studies marks any subject still in preparation (none after E6), is not a degree, and states the review status");
  ok(Boolean(page("/learn")), "built /learn");

  // 5. Nothing lost: every topic page is still built.
  ok(C.topics.every((t) => page(`/topic/${t.slug}`)), `all ${C.topics.length} topic pages built`);
}

// 6. Search: the paths are findable without displacing existing answers.
const idx = buildIndex(searchEntries());
const first = (q) => search(idx, q)[0]?.entry.href;
const inTop = (q, href, n = 3) => search(idx, q).slice(0, n).some((r) => r.entry.href === href);
for (const [q, href] of [
  ["Foundations of the Catholic Faith", "/learn/foundations"],
  ["Catholicism 101", "/learn/foundations"],
  ["Advanced Catholic Studies", "/learn/studies"],
  ["educational paths", "/learn"],
  ["Journey to Catholicism", "/start"],
  ["OCIA companion", "/start"], // 2026-12-15: the whole of /start is the OCIA Companion (NE1: /start#ocia)
  ["OCIA sessions", "/start#ocia"],
  ["scrutinies", "/start#growth-scrutinies"],
  ["minor exorcisms", "/start#growth-minor-exorcisms"],
  ["Learn the Faith", "/learn"],
  ["Discover the Faith", "/learn"], // the old name of the Learn destination
  ["how to become Catholic", "/topic/how-to-become-catholic"],
  ["who is God", "/topic/who-is-god"],
  ["Mary, Saints & Martyrs", "/category/mary-and-the-saints"],
]) ok(first(q) === href, `search "${q}" → ${href} first (got ${first(q)})`);
ok(inTop("study theology", "/learn/studies"), 'search "study theology" finds Advanced Catholic Studies in the top 3');
ok(inTop("Discovering God", "/learn/foundations#unit-1"), 'search "Discovering God" finds Foundations unit 1 in the top 3');

// F3D: the OCIA Companion (content/ocia.ts). Seven areas and 43 subjects; every link is an existing page or resource,
// no held recording; rite subjects say whom they concern; subjects the app does not yet cover say so to readers.
{
  const O = await import(`${R}/content/ocia.ts`);
  const B = await import(`${R}/content/bible-study/index.ts`);
  const studyIds = new Set(Object.values(B).find((v) => Array.isArray(v) && v[0]?.lectionary).map((x) => x.id));
  const held = new Set(JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings.map((h) => h.id));
  ok(O.ociaAreas.length === 7 && O.ociaSubjects.length === 43, `OCIA: 7 areas and 43 subjects (${O.ociaAreas.length}, ${O.ociaSubjects.length})`);
  ok(new Set(O.ociaSubjects.map((s) => s.id)).size === 43, "OCIA: subject ids are unique");
  for (const s of O.ociaSubjects) {
    ok(C.getTopic(s.start) && s.learn.length > 0 && s.learn.length <= 140, `OCIA ${s.id}: a start page and a short description`);
    for (const t of [...(s.foundations ?? []), ...(s.questions ?? [])]) ok(C.getTopic(t), `OCIA ${s.id}: topic ${t} exists`);
    if (s.watch) { const r = C.resources.find((x) => x.id === s.watch); ok(r && (r.type === "video" || r.type === "podcast") && !held.has(s.watch), `OCIA ${s.id}: ${s.watch} is a recording and not held`); }
    // A Bible Study link opens its study by script (#study-<id>), so it is checked against the study data instead.
    for (const l of [...(s.live ?? []), ...(s.deeper ?? [])]) ok(l.href.startsWith("/bible-study#study-") ? studyIds.has(l.href.slice(19)) : !built || resolves(l.href), `OCIA ${s.id}: ${l.href} resolves`);
    if (/rite|scrutin|baptism|initiation/i.test(s.title)) ok(s.applies, `OCIA ${s.id}: says whom the rite concerns`);
    if (s.coverage === "missing") ok(s.note, `OCIA ${s.id}: an uncovered subject says so`);
  }
  // The teaching groups that the companion replaced: every page they linked is still linked from it.
  const linked = new Set([...O.ociaSlugs, ...O.ociaSubjects.flatMap((s) => [...(s.live ?? []), ...(s.deeper ?? [])].map((l) => l.href.replace("/topic/", "")))]);
  for (const s of ["what-do-catholics-believe", "what-is-the-creed", "what-did-jesus-teach", "what-is-the-trinity", "how-are-we-saved", "what-is-the-church", "sola-scriptura", "faith-and-works", "why-honor-mary", "praying-to-saints", "purgatory", "where-to-start-reading-the-bible", "catholic-bible-books", "salvation-history", "early-church", "church-history-overview", "what-happens-at-mass", "first-time-at-mass", "mass-responses", "mass-postures", "seven-sacraments", "baptism", "confirmation", "what-is-the-eucharist", "confession", "marriage-sacrament", "after-becoming-catholic", "why-go-to-mass-on-sunday", "fasting-and-abstinence", "holy-days-of-obligation", "liturgical-year"]) ok(linked.has(s), `OCIA: ${s} is still linked from the companion`);
  if (built) {
    const st = page("/start");
    ok(O.ociaSubjects.every((s) => st.includes(`id="ocia-${s.id}"`)) && O.ociaAreas.every((a) => st.includes(`id="ocia-area-${a.id}"`)), "/start: every area and subject has its anchor");
    for (const id of ["ocia", "becoming", "considering", "new-catholic", "curious"]) ok(st.includes(`id="${id}"`), `/start keeps #${id}`);
    ok(/Practical help for OCIA/.test(st) && /Questions to bring to your priest or catechist/.test(st), "/start keeps the practical guides and the parish questions");
    ok(page("/").includes('href="/start#ocia"'), "the homepage links straight to the OCIA companion");
  }
  // Doctrine pages label related objections; seasonal, Faith & Life and saint pages do not (F3D).
  if (built) {
    const eu = page("/topic/what-is-the-eucharist"), sec = (h) => h.split('id="related-objections"')[1]?.split("</section>")[0] ?? "";
    ok(/href="\/topic\/real-presence"/.test(sec(eu)) && /href="\/topic\/mass-as-sacrifice"/.test(sec(eu)) && /Answers the objection/.test(sec(eu)), "the Eucharist page labels its objections");
    for (const s of ["advent", "coping-with-grief", "carlo-acutis"]) ok(!page(`/topic/${s}`).includes('id="related-objections"'), `/topic/${s} shows no objection list`);
    ok(!/covered up abuse/.test(page("/topic/what-do-catholics-believe")), "the abuse question is not added to doctrine pages automatically");
  }
  // F3D Checkpoint 4: the approved gaps are pages the companion starts from, each with Catechism and Church sources;
  // the stages page names every rite (with the Rite of Sending's source limitation stated); no subject is missing.
  const starts = Object.fromEntries(O.ociaSubjects.map((s) => [s.id, s.start]));
  for (const [id, slug] of [["sacred-spaces", "inside-a-catholic-church"], ["seasonal-liturgy", "how-the-mass-changes-through-the-year"], ["sponsors", "sponsors-and-godparents"], ["why-catholic", "why-become-catholic"], ["gifts", "gifts-of-the-holy-spirit"], ["service", "serving-in-your-parish"]]) {
    const tp = C.getTopic(slug);
    ok(starts[id] === slug && tp && tp.teaching.catechism?.length && tp.teaching.documents?.length && tp.explanation?.length, `OCIA ${id}: starts at the new page ${slug}, which cites the Catechism and Church documents`);
  }
  const stages = [C.getTopic("stages-of-ocia").summary, ...C.getTopic("stages-of-ocia").explanation].join(" ");
  for (const r of ["Rite of Acceptance", "Rite for Entrance", "Rite of Welcoming", "Rite of Sending", "Rite of Election", "Call to Continuing Conversion", "Scrutinies"]) ok(stages.includes(r), `stages-of-ocia names the ${r}`);
  ok(/has not been able to consult the ritual book/.test(stages), "stages-of-ocia states that the ritual book was not consulted for the Rite of Sending");
  ok(!O.ociaSubjects.some((s) => s.coverage === "missing"), "no OCIA subject is left without any coverage");
  ok(O.ociaSubjects.filter((s) => s.coverage === "partial").every((s) => /rite|scrutin/i.test(s.title)), "the subjects still partial are the rites, whose ritual book was not consulted");
  // Foundations: every unit lists common questions (F3D), and the Mass as sacrifice links back to the Eucharist.
  for (const u of foundationsUnits) ok(u.questions.length > 0, `${u.id} lists common questions`);
  ok(C.getTopic("mass-as-sacrifice").related.includes("what-is-the-eucharist"), "mass-as-sacrifice links back to the Eucharist");
}

// F3D Checkpoint 5: search quality for the formation and hardship questions people actually type.
for (const [q, href, n] of [["Why should I become Catholic?", "/topic/why-become-catholic", 1], ["What is the Rite of Sending?", "/topic/stages-of-ocia", 1], ["What is the difference between a sponsor and a godparent?", "/topic/sponsors-and-godparents", 1], ["What are the gifts of the Holy Spirit?", "/topic/gifts-of-the-holy-spirit", 1], ["What is a tabernacle?", "/topic/inside-a-catholic-church", 1], ["How do I go to Confession?", "/topic/how-to-go-to-confession", 1], ["What happens at OCIA?", "/topic/what-is-ocia", 3], ["Why do Catholics pray to Mary?", "/topic/why-honor-mary", 1], ["do Catholics pray to Mary", "/topic/why-honor-mary", 1], ["praying to Mary", "/topic/why-honor-mary", 1], ["Why do Catholics pray to Mary?", "/prayer/marian", 3], ["Marian prayers", "/prayer/marian", 1], ["prayers to Mary", "/prayer/marian", 1], ["My mom just died.", "/topic/coping-with-grief", 1], ["my dad passed away", "/topic/coping-with-grief", 1], ["I lost my job.", "/topic/money-worries-and-job-loss", 1], ["sola scriptura", "/topic/sola-scriptura", 1], ["faith alone", "/topic/faith-and-works", 1], ["Is the pope in the Bible?", "/topic/peter-the-rock", 1], ["Is purgatory biblical?", "/topic/purgatory", 1], ["Does the Mass sacrifice Jesus again?", "/topic/mass-as-sacrifice", 1], ["Is the Eucharist just a symbol?", "/topic/real-presence", 1]]) ok(inTop(q, href, n), `search "${q}" finds ${href} in the top ${n}`);

// Final stabilization (2026-12-19): all seven sacraments on the Sacraments page (Holy Orders stays a Church topic),
// unique Learn anchors, the Creed's way to prayer, and search listing each page once.
{
  const SEVEN = ["baptism", "confirmation", "what-is-the-eucharist", "confession", "anointing-of-the-sick", "bishops-priests-deacons", "marriage-sacrament"];
  ok(C.getTopic("bishops-priests-deacons").category === "church", "Holy Orders (bishops-priests-deacons) keeps its Church category");
  if (built) {
    const sac = page("/category/sacraments");
    const at = SEVEN.map((s) => sac.indexOf(`href="/topic/${s}"`));
    ok(at.every((i) => i > 0) && at.every((i, k) => k === 0 || i > at[k - 1]), "/category/sacraments lists all seven sacraments, in the Catechism's order", at);
    ok(/Holy Orders/.test(sac.slice(at[5] - 600, at[5] + 600)), "/category/sacraments names Holy Orders on its card");
    const learn = page("/learn");
    const ids = [...learn.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    ok(ids.length === new Set(ids).size, "/learn: every id is unique", ids.filter((x, i) => ids.indexOf(x) !== i));
    const levels = [...learn.split("<main")[1].matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    ok(levels.every((l, i) => i === 0 || l <= levels[i - 1] + 1), "/learn: no heading level is skipped", levels.join(""));
    ok(page("/learn/faith-journeys").includes('href="/learn#faith-journeys-title"') && resolves("/learn#faith-journeys-title"), "/learn/faith-journeys leads back to the journeys on Learn");
    const creed = page("/topic/what-is-the-creed");
    ok(creed.includes('href="/prayer/essential-prayers#prayer-apostles-creed"') && resolves("/prayer/essential-prayers#prayer-apostles-creed"), "the Creed links to the Apostles' Creed to pray");
    ok(creed.includes('href="/topic/mass-creed"'), "the Creed links to the Creed at Mass");
  }
  const idx = buildIndex(searchEntries());
  for (const q of ["spiritual warfare", "becoming catholic", "mass", "learn", "live the faith", "rosary", "bible", "who is jesus"]) {
    const hrefs = search(idx, q).map((r) => r.entry.href);
    ok(hrefs.length === new Set(hrefs).size, `search "${q}": each page is listed once`);
  }
  const first = (q) => search(idx, q)[0]?.entry.href;
  for (const [q, href] of [["10 commandments", "/topic/ten-commandments"], ["Holy Orders", "/topic/bishops-priests-deacons"], ["Rosario", "/prayer/rosary"], ["Padre Nuestro", "/prayer/essential-prayers#prayer-our-father"], ["Bautismo", "/topic/baptism"], ["Virgen María", "/topic/who-is-mary"], ["Catholic vs Protestant Bible", "/topic/catholic-bible-books"]]) {
    ok(first(q) === href, `search "${q}": ${href} first`, first(q));
  }
  ok(search(idx, "Misa").slice(0, 2).some((r) => r.entry.href === "/mass"), 'search "Misa": finds /mass (the Spanish guide stays first; see check:mass)');
  const top3 = (q) => search(idx, q).slice(0, 3).map((r) => r.entry.href);
  ok(top3("humility").includes("/topic/virtues"), 'search "humility": the virtues page in the top three');
}

console.log(`${pass}/${pass + fail} learning checks passed`);
if (fail) process.exit(1);
