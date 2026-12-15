// Defend the Faith (2026-12-14): the subjects, the pathway and the resources link only to what exists; every objection
// stays reachable in two steps; and the owner's acceptance scenarios hold in the built
// pages. Run after `npm run build`: npm run check:apologetics
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const A = await import(`${R}/content/apologetics.ts`);
const BL = await import(`${R}/content/beliefs/index.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const page = (route) => {
  const f = `${R}/.next/server/app${route === "/" ? "/index" : route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const links = (h, href) => h.includes(`href="${href.replaceAll("&", "&amp;")}"`);

// 1. Data: every reference resolves.
const objections = C.commonArguments.flatMap((g) => g.items);
for (const s of A.apologeticsSubjects) {
  ok(s.key.length > 0, `${s.slug}: has quick answers`);
  for (const slug of [...s.key, ...s.more]) ok(Boolean(C.getTopic(slug)), `${s.slug}: topic ${slug} exists`);
  ok(new Set([...s.key, ...s.more]).size === s.key.length + s.more.length, `${s.slug}: a topic is listed twice`);
  for (const b of s.beliefs) ok(Boolean(BL.findBelief(b)), `${s.slug}: belief ${b} exists`);
  for (const l of s.lessons) { let found = true; try { A.studiesLesson(l); } catch { found = false; } ok(found, `${s.slug}: lesson ${l} exists`); }
  let unit = true; try { A.foundationsUnit(s.unit); } catch { unit = false; } ok(unit, `${s.slug}: Foundations unit ${s.unit} exists`);
}
ok(A.apologeticsSubjects.length === 12 && new Set(A.apologeticsSubjects.map((s) => s.slug)).size === 12, "twelve subjects, each with its own slug");
for (const o of objections) ok(A.apologeticsSubjects.some((s) => [...s.key, ...s.more].includes(o.slug)), `objection "${o.claim}" belongs to no subject`);
ok(A.pathway.length === 9, "the pathway has nine steps");
for (const step of A.pathway) for (const l of step.links) {
  if (typeof l !== "string") continue;
  const [kind, value] = [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1)];
  if (kind === "topic") ok(Boolean(C.getTopic(value)), `pathway: topic ${value} exists`);
  else if (kind === "lesson") { let found = true; try { A.studiesLesson(value); } catch { found = false; } ok(found, `pathway: lesson ${value} exists`); }
  else if (kind === "unit") { let found = true; try { A.foundationsUnit(Number(value)); } catch { found = false; } ok(found, `pathway: unit ${value} exists`); }
  else ok(false, `pathway: unknown link "${l}"`);
}
const byId = new Map(C.resources.map((r) => [r.id, r]));
for (const g of A.apologeticsResources) for (const id of g.ids) {
  const r = byId.get(id);
  ok(Boolean(r), `resources: ${id} is in the registry`);
  if (r) ok(["video", "podcast"].includes(r.type) && Boolean(r.review), `resources: ${id} is a recording with a review label`);
}

// 2. The built landing page.
const defend = page("/apologetics");
ok(defend.length > 0, "/apologetics was built");
for (const id of ["subjects", "traditions", "christians-title", "case", "history", "scripture", "reason", "pathway", "arguments", "questions", "more", "resources", ...C.commonArguments.map((_, i) => `objections-${i + 1}`)]) ok(defend.includes(`id="${id}"`), `/apologetics#${id} exists`);
for (const s of A.apologeticsSubjects) ok(links(defend, A.subjectHref(s)), `/apologetics links the ${s.slug} subject`);
for (const t of C.traditions.filter((t) => C.hasPage(t))) ok(links(defend, `/apologetics/${t.slug}`), `/apologetics links /apologetics/${t.slug}`);
for (const o of objections) ok(links(defend, C.objectionHref(o)), `/apologetics lists the objection "${o.claim}"`);
ok(/id="defend-search"/.test(defend) && /role="search"/.test(defend), "/apologetics has its search");
// No standalone abuse callouts on the landing page (owner, 2026-12-14): the abuse page is linked once, as the answer to
// its objection in the "Church history and credibility" group.
ok((defend.match(/href="\/topic\/abuse-crisis"/g) ?? []).length === 1 && !/Help, reporting and accountability|Troubled by abuse/.test(defend), "/apologetics: no standalone abuse callouts");
ok((defend.match(/<details/g) ?? []).length >= C.commonArguments.length, "/apologetics: objection groups are labelled disclosures");

// 3. Subject pages: two steps from Defend to every objection's answer.
for (const s of A.apologeticsSubjects) {
  const h = page(A.subjectHref(s));
  ok(h.length > 0, `${A.subjectHref(s)} was built`);
  for (const o of objections.filter((o) => [...s.key, ...s.more].includes(o.slug))) ok(links(h, C.objectionHref(o)), `${s.slug}: links the answer to "${o.claim}"`);
  for (const slug of s.key) ok(links(h, `/topic/${slug}`), `${s.slug}: quick answer ${slug}`);
  for (const b of s.beliefs) ok(links(h, BL.beliefHref(BL.findBelief(b))), `${s.slug}: links belief ${b}`);
  ok(links(h, "/apologetics#subjects"), `${s.slug}: back link to Defend`);
}

// 4. Tradition pages: their objections and the Catholic responses, on the page.
for (const t of C.traditions.filter((t) => C.hasPage(t))) {
  const h = page(`/apologetics/${t.slug}`);
  const qs = C.debatesFor(t.slug);
  if (!qs.length) continue;
  ok(h.includes('id="objections"') && h.includes("Catholic response"), `/apologetics/${t.slug}: objections and Catholic responses shown`);
  for (const q of qs) ok(links(h, `/topic/${q.slug}`), `/apologetics/${t.slug}: links ${q.slug}`);
}

// 5. Topic pages that answer objections: the way into each part of the answer.
for (const t of C.debateTopics) {
  const h = page(`/topic/${t.slug}`);
  ok(h.includes('aria-label="In this answer"') && links(h, "#objections"), `/topic/${t.slug}: the answer's contents`);
  if (t.debate.fathers?.length) ok(h.includes('id="from-the-fathers"') && links(h, "#from-the-fathers"), `/topic/${t.slug}: early witnesses linked`);
}

// 6. The owner's acceptance scenarios (2026-12-14), as they appear in the built pages.
const sub = (slug) => page(A.subjectHref(A.findSubject(slug)));
ok(links(sub("mary-and-the-saints"), "/topic/praying-to-saints") && sub("mary-and-the-saints").includes("Key Scripture"), "scenario: praying to Mary, with Scripture and Catholic responses");
ok(links(page("/apologetics/protestantism"), "/topic/faith-and-works") && page("/apologetics/protestantism").includes("Catholic response") && links(sub("salvation-and-grace"), "/topic/faith-and-works"), "scenario: salvation with a Protestant");
ok(links(sub("jesus-christ"), "/topic/divinity-of-jesus") && links(sub("jesus-christ"), "/topic/resurrection"), "scenario: Jesus' divinity and the Resurrection");
ok(links(defend, "/apologetics/islam") && page("/apologetics/islam").includes('id="objections"'), "scenario: a conversation with a Muslim");
ok(links(sub("church-and-papacy"), "/topic/peter-the-rock") && links(sub("church-and-papacy"), BL.beliefHref(BL.findBelief("papacy-and-succession"))), "scenario: the biblical and historical case for the papacy");
ok((defend.split('id="pathway"')[1] ?? "").split('id="arguments"')[0].match(/<li /g)?.length >= 9, "scenario: a structured preparation pathway");
// Someone questioning the Church's credibility because of abuse: the objection is in its group on Defend and on the
// Church & Papacy subject, and its answer page opens with help and reporting (checked in depth.mjs).
const credibility = defend.split(`id="objections-${C.commonArguments.findIndex((g) => g.items.some((i) => i.slug === "abuse-crisis")) + 1}"`)[1]?.split("</details>")[0] ?? "";
ok(links(credibility, "/topic/abuse-crisis") && links(sub("church-and-papacy"), "/topic/abuse-crisis"), "scenario: the abuse question and its guidance, two steps from Defend");

console.log(fail ? `${pass}/${pass + fail} apologetics checks passed` : `${pass}/${pass} apologetics checks passed`);
if (fail) process.exit(1);
