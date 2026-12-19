// Spiritual Warfare (Phases 1–8B, 2026-12-18 to 2026-12-19): the hub, the Providence and Repentance topics, the
// curated Church documents and resources, "From vice to virtue" and the pastoral safeguards stay in place. Data and
// built HTML only: npm run check:warfare (after npm run build for the page checks).
//
// What this does NOT cover: keyboard use of the tabs, focus movement ("Back to the seven sins"), panel switching,
// scrolling to anchors, back and forward navigation, layout, focus rings and tap-target sizes. Those need a browser;
// the scripted browser runs are recorded in docs/evidence/phase-7-faith-life-warfare.md §13. Passing this check is not
// theological, pastoral, clinical or accessibility review.
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const W = await import(`${R}/content/topics/spiritual-warfare.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);

let pass = 0, fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));
const html = (route) => {
  const f = `${R}/.next/server/app${route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const built = Boolean(html("/category/spiritual-warfare"));
const topic = (slug) => C.getTopic(slug);
const text = (slug) => JSON.stringify(topic(slug));

// 1. The hub (Phases 1–4): its ten topics, four groups and the Ordinary Path keep their places and anchors.
const warfareTopics = ["spiritual-warfare", "angels", "satan-and-demons", "temptation", "capital-sins", "discernment", "sacramentals", "daily-spiritual-life", "occult-practices", "exorcism-and-deliverance"];
const inCategory = C.topicsIn("spiritual-warfare").map((t) => t.slug);
ok(warfareTopics.every((s) => inCategory.includes(s)), `the ten Spiritual Warfare topics are in the category (${inCategory.length})`);
if (built) {
  const hub = html("/category/spiritual-warfare");
  for (const id of ["spiritual-world", "temptation", "strengthen", "further", "ordinary-path"]) ok(hub.includes(`id="${id}"`), `hub: #${id}`);
  for (const s of [...warfareTopics.filter((s) => s !== "spiritual-warfare"), "divine-providence", "repentance-and-conversion"]) ok(hub.includes(`href="/topic/${s}"`), `hub links /topic/${s}`);
  ok(hub.includes("the virtues that oppose them") && !hub.includes("the virtues that heal them"), "hub: the capital-sins line speaks of opposing virtues (8B)");
}

// 2. Phase 5: Divine Providence and Repentance and Conversion, their anchors, cross-links and safeguards.
const p5 = {
  "divine-providence": ["god-cares-for-everything", "moral-evil-and-suffering", "suffering-is-not-a-verdict", "providence-and-spiritual-warfare"],
  "repentance-and-conversion": ["jesus-calls-us-to-turn-back", "contrition", "what-the-church-asks-and-what-we-choose", "penance-never-buys-forgiveness", "gentle-not-harsh"],
  "spiritual-warfare": ["christs-victory-first", "the-first-promise", "the-end-of-the-story", "the-wounds-we-carry"],
  "fasting-and-abstinence": ["why-catholics-fast", "the-rules-in-the-united-states", "who-is-excused", "health-first"],
};
for (const slug of Object.keys(p5)) ok(Boolean(topic(slug)), `/topic/${slug} exists`);
ok(topic("divine-providence")?.related?.includes("satan-and-demons") && /Providence and spiritual warfare: /.test(text("divine-providence")), "Providence links to Is Satan real? and keeps its spiritual-warfare paragraph");
ok(topic("divine-providence")?.related?.includes("trusting-god-when-anxious"), "Providence links to Trusting God when anxious");
ok(topic("satan-and-demons")?.related?.includes("divine-providence"), "Is Satan real? links to Providence");
ok(text("repentance-and-conversion").includes("confession"), "Repentance links to Confession");
if (built) for (const [slug, ids] of Object.entries(p5)) {
  const h = html(`/topic/${slug}`);
  for (const id of ids) ok(h.includes(`id="${id}"`), `/topic/${slug}#${id}`);
}
const idx = buildIndex(JSON.parse(JSON.stringify(searchEntries())));
for (const [q, want] of [["providence", "divine-providence"], ["everything happens for a reason", "divine-providence"], ["how do I repent", "repentance-and-conversion"], ["conversion", "repentance-and-conversion"], ["why do Catholics fast", "fasting-and-abstinence"], ["protoevangelium", "spiritual-warfare"], ["seven deadly sins", "capital-sins"], ["fear of demons", "satan-and-demons"], ["intrusive thoughts", "unwanted-thoughts-and-low-mood"]]) {
  const rank = search(idx, q).slice(0, 5).findIndex((r) => r.entry.href === `/topic/${want}`);
  ok(rank >= 0, `search "${q}" finds /topic/${want} in the top five`);
}

// 3. Phase 6: the curated Church documents and resources, the removed ones, the direct Virtues PDF, no duplicates,
//    and no recording beside the specialized pages.
const GE = "gaudete-et-exsultate", DIR = "vers-direttorio_en.html";
const p6 = {
  "spiritual-warfare": { has: [GE, DIR, "summa/1114.htm", "desales/devout_life"], gone: ["sensustraditionis", "PhilManPastoral"] },
  temptation: { has: ["20240103-udienza-generale.html", "desales/devout_life"], gone: ["sensustraditionis.org/texts-online", "12-4-99"] },
  "capital-sins": { has: ["20231227-udienza-generale.html", "wp-content/uploads/2026/07/Virtues.pdf", "fathers/350705.htm"], gone: ["sensustraditionis.org/texts-online"] },
  "satan-and-demons": { has: [DIR, "summa/1057.htm"], gone: ["QiJL024zpmc", "J_xIChMDYGI"] },
  sacramentals: { has: [DIR, "cathen/10115a.htm"], gone: [] },
  "divine-providence": { has: ["fathers/1302.htm", "summa/1022.htm"], gone: ["Ha3Hsi15CQs", "n_HrUHPMcjk"] },
  "repentance-and-conversion": { has: ["reconciliatio-et-paenitentia", "paenitemini", "summa/4085.htm"], gone: ["5iBovbP21Ew", "JMlJQTvW4bY"] },
};
const urlsOf = (slug) => C.resourcesFor(topic(slug)?.resources ?? []).map((r) => r?.url ?? "");
for (const [slug, e] of Object.entries(p6)) {
  const urls = urlsOf(slug);
  ok(urls.every(Boolean), `${slug}: every resource id resolves`);
  ok(urls.length === new Set(urls).size, `${slug}: no resource listed twice`);
  if (built) {
    const h = html(`/topic/${slug}`);
    for (const f of e.has) ok(h.includes(f), `${slug}: ${f} on the page`);
    for (const f of e.gone) ok(!h.includes(f), `${slug}: ${f} not on the page`);
    ok((h.match(new RegExp(DIR.replace(/\./g, "\\."), "g")) ?? []).length <= 2, `${slug}: the Directory on Popular Piety is listed once`);
  }
}
const pdf = C.resourcesFor(["ripperger-virtues"])[0];
ok(pdf?.url === "https://sensustraditionis.org/wp-content/uploads/2026/07/Virtues.pdf" && /supplementary/i.test(pdf.note), "the Virtues PDF is a direct link, labelled supplementary");
const app = ["content/topics/spiritual-warfare.ts", "content/topics/morality.ts"].map((f) => readFileSync(`${R}/${f}`, "utf8")).join("\n");
ok(!/“[^”]*”[^.]{0,40}Ripperger|Ripperger (writes|says|teaches|offers)/.test(app), "no passage is attributed to Fr. Ripperger (link only, Phase 6B)");
for (const slug of ["satan-and-demons", "exorcism-and-deliverance", "occult-practices"]) ok(!(topic(slug)?.videos?.length), `${slug}: no recording attached (held)`);

// 4. Phase 7 and 8B: From vice to virtue.
const pairs = { pride: "Humility", greed: "Generosity and detachment", lust: "Chastity", envy: "Charity and kindness", gluttony: "Temperance", anger: "Meekness and patience", sloth: "Diligence and zeal for God" };
const items = W.viceToVirtue.items;
ok(items.length === 7 && items.every((i) => pairs[i.id] === i.virtues), "the seven panels carry the approved pairings");
ok(W.viceToVirtue.intro === "Explore the capital sins and the virtues that oppose them.", "the introduction speaks of opposing virtues");
ok(/grace/.test(W.viceToVirtue.grace) && /cooperation/.test(W.viceToVirtue.grace), "growth in virtue comes through grace and our cooperation");
ok(!/heals? it/.test(W.viceToVirtue.hint), "the hint does not promise healing by a virtue");
const sloth = items.find((i) => i.id === "sloth");
ok(/not the same as clinical depression/.test(sloth.notThis) && /not themselves moral faults/.test(sloth.notThis) && /can coexist/.test(sloth.notThis) && /healthcare professional/.test(sloth.notThis), "sloth: acedia is not clinical depression; seek guidance (8B)");
ok(/can grow again/.test(sloth.virtuePart) && !/grows again/.test(sloth.virtuePart), "sloth: hope, not a promise");
ok(/charity/i.test(items.find((i) => i.id === "envy").virtuePart) && /kindness/.test(items.find((i) => i.id === "envy").virtuePart) && /CCC 2554/.test(items.find((i) => i.id === "envy").virtuePart), "envy: charity, kindness and CCC 2554");
ok(/never means accepting abuse/.test(items.find((i) => i.id === "anger").notThis), "anger: no acceptance of abuse");
ok(/doctor/.test(items.find((i) => i.id === "gluttony").notThis), "gluttony: medical help");
const cs = text("capital-sins"), virtues = text("virtues");
ok(/opposing virtues/.test(cs) && !/one opposing virtue/.test(cs), "capital-sins: no single opposing virtue (8B)");
ok(/charity and kindness against envy/.test(virtues) && /meekness and patience against anger/.test(virtues) && /generosity and detachment against greed/.test(virtues) && /diligence and zeal for God against sloth/.test(virtues), "Virtues: the same pairings (8B)");
if (built) {
  const h = html("/topic/capital-sins");
  ok(h.includes('id="from-vice-to-virtue"') && (h.match(/role="tabpanel"/g) ?? []).length === 7, "all seven panels are in the static HTML");
  for (const i of items) ok(h.includes(i.scripture.passage), `static HTML: ${i.id} panel (${i.scripture.passage})`);
  ok(h.indexOf('id="from-vice-to-virtue"') < h.indexOf('id="learn-more"'), "the section comes before Learn more");
  ok(h.includes("Back to the seven sins") && h.includes("[data-chooser] [data-back]{display:none}") && h.includes("@layer base{[data-chooser] [role=tabpanel][hidden]{display:block!important}}"), "Back to the seven sins hidden, and every panel shown, without JavaScript (the rule in the base layer)");
  for (const id of ["envy-and-kindness", "pride-the-root-and-humility", "sloth-and-diligence", "anger-and-patience", "greed-and-generosity", "pray-about-this", "continue-growing"]) ok(h.includes(`id="${id}"`), `capital-sins#${id} kept`);
  ok(html("/topic/virtues").includes('href="/topic/capital-sins#from-vice-to-virtue"'), "Virtues links to From vice to virtue");
}

// 5. Phase 8B safeguards and citations.
const sw = text("spiritual-warfare"), tm = text("temptation"), ex = text("exorcism-and-deliverance"), sc = text("sacramentals");
for (const [slug, want] of [["temptation", ["unwanted-thoughts-and-low-mood"]], ["satan-and-demons", ["unwanted-thoughts-and-low-mood", "trusting-god-when-anxious"]], ["spiritual-warfare", ["unwanted-thoughts-and-low-mood", "trusting-god-when-anxious"]]])
  for (const w of want) ok(topic(slug)?.related?.includes(w) && Boolean(topic(w)), `${slug} lists ${w}`);
ok(/neither personal sin nor demonic influence/.test(tm) && !/of anything spiritual/.test(tm), "temptation: unwanted thoughts are not sin or demonic influence");
ok(/do not establish that demonic activity is occurring/.test(ex) && /should not be used to diagnose it/.test(ex), "exorcism: unusual experiences do not establish demonic activity");
ok(/never to be regarded as a talisman/.test(sc) && /CCC 67/.test(sc) && !/an approved private revelation, which Catholics are free/.test(sc), "sacramentals: the medal sentence cites only what DPP 206 says");
ok(/the devil, the Evil One who opposes God's plan of salvation \(CCC 2851\)/.test(sw), "spiritual-warfare: CCC 2851 cited for the devil only");
ok((sw.match(/was won once for all at the Hour/g) ?? []).length === 1, "spiritual-warfare: CCC 2853 quoted once");
ok((tm.match(/Confession/g) ?? []).length >= 1 && !/to Confession, not to anxious/.test(tm), "temptation: one passage on Confession after a fall");
ok(/\[cite:usccb-lent\]/.test(text("fasting-and-abstinence")) && /pregnant or nursing/.test(text("fasting-and-abstinence")), "fasting: the excused list is cited to its USCCB source");

console.log(`Spiritual Warfare: ${pass}/${pass + fail} checks passed${built ? "" : " (data only: run after npm run build for the pages)"}`);
if (fail) process.exit(1);
