// The Holy Mass regression check (Phase 2, 2026-12-19). Run after `npm run build`: npm run check:mass
// - The 53 Mass topics and the 41 parts, in their one order; every part has its moment at a glance (`atMass`), complete,
//   with an explicit posture, gesture or "No particular posture", and the variations the Phase 2 brief requires.
// - The guided Order: the groups and subgroups, in order, holding each of the 41 parts once; Before and After Mass marked
//   as outside the Order of Mass; the Eucharistic Prayer presented as one prayer.
// - Navigation: The Holy Mass is a destination, its 53 topics highlight it and return to it, /category/mass is its
//   no-index alias, and no internal link still prefers the old address.
// - The built page: its sections, the 41 anchors in order, the links between the guided Order and the topic pages, and
//   no reproduced people's responses in the guided Order (the permissions boundary, review item 10.1).
// - Search, the Spanish guide's placement, and the review requirements recorded for this phase.
// These are static assertions about the data and the prerendered HTML. They do not show that the liturgical content is
// correct (that needs the qualified review recorded in docs/review-packages.md) or how the page looks in a browser.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const APP = `${R}/.next/server/app`;
const C = await import(`${R}/content/index.ts`);
const N = await import(`${R}/content/navigation.ts`);
const M = await import(`${R}/content/topics/mass-moments.ts`);
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log(`✗ ${msg}`); } };

// 1. The topics and the parts.
const massTopics = C.topics.filter((t) => t.category === "mass");
const parts = C.massSections.flatMap((s) => s.topics);
const partSlugs = parts.map((t) => t.slug);
ok(massTopics.length === 53, `53 Mass topics (found ${massTopics.length})`);
ok(parts.length === 41 && new Set(partSlugs).size === 41, `41 Mass parts, each once (found ${parts.length})`);
ok(JSON.stringify(C.massSections.map((s) => [s.section, s.topics.length])) === JSON.stringify([["Before Mass", 4], ["Introductory Rites", 8], ["Liturgy of the Word", 8], ["Liturgy of the Eucharist", 11], ["Communion Rite", 7], ["Concluding Rites", 3]]), "the six sections of the Mass order keep their parts");
ok(partSlugs[0] === "mass-arriving" && partSlugs[40] === "mass-recessional", "the order runs from Arriving to the Recessional");
const others = massTopics.filter((t) => !partSlugs.includes(t.slug)).map((t) => t.slug);
ok(others.length === 12, `12 Mass topics besides the parts (found ${others.length})`);

// 2. Each part at a glance.
const KINDS = ["practice", "rite", "prayer", "element"], OCCURS = ["every", "conditional", "optional", "custom"];
const BASIS = ["prescribed", "custom", "gesture", "none"], RESPONSE = ["spoken", "sung-or-recited", "listen", "silent", "none", "varies"];
const SOURCE = /^(GIRM \d+|CCC \d+(–\d+)?|canon \d+)$/;
ok(Object.keys(M.massMoments).length === 41 && Object.keys(M.massMoments).every((s) => partSlugs.includes(s)), "atMass entries belong to the 41 parts and no other topic");
ok(C.topics.filter((t) => t.atMass).length === 41, "exactly 41 topics carry atMass");
for (const t of parts) {
  const m = t.atMass;
  ok(Boolean(m), `${t.slug}: has atMass`);
  if (!m) continue;
  ok(KINDS.includes(m.kind) && OCCURS.includes(m.occurs) && BASIS.includes(m.postureBasis) && RESPONSE.includes(m.response), `${t.slug}: atMass values are from their lists`);
  for (const f of ["posture", "happening", "people", "why"]) ok(typeof m[f] === "string" && m[f].trim().length >= 3, `${t.slug}: atMass.${f} is written`);
  ok(m.sources.length > 0 && m.sources.every((s) => SOURCE.test(s)), `${t.slug}: atMass.sources name GIRM, CCC or canon paragraphs (${m.sources})`);
  ok(m.occurs === "every" || Boolean(m.occursNote), `${t.slug}: a moment that is not at every Mass says when`);
  ok(m.postureBasis !== "gesture" || /^Gesture: /.test(m.posture), `${t.slug}: a gesture is named as a gesture`);
  ok(m.postureBasis !== "none" || m.posture === "No particular posture", `${t.slug}: no posture is said explicitly`);
  ok((m.kind === "practice") === ["Before Mass"].includes(C.massSections.find((s) => s.topics.includes(t)).section), `${t.slug}: only the moments before Mass are practices outside the Order`);
  ok(["listen", "silent", "none"].includes(m.response) || Boolean(m.responseNote), `${t.slug}: a response is described (responseNote)`);
}
const at = (slug) => C.getTopic(slug).atMass;
// The variations the Phase 2 brief requires (§3–§4, §10).
ok(at("mass-kyrie").occurs === "conditional" && /GIRM 52/.test(at("mass-kyrie").occursNote) && /does not settle/.test(at("mass-kyrie").occursNote), "Kyrie: conditional, GIRM 52, and the sprinkling-rite sequence left unsettled");
ok(at("mass-gloria").occurs === "conditional" && /Advent and Lent/.test(at("mass-gloria").occursNote), "Gloria: conditional (not in Advent and Lent)");
ok(at("mass-second-reading").occurs === "conditional" && at("mass-homily").occurs === "conditional" && at("mass-creed").occurs === "conditional", "Second reading, homily and Creed: conditional");
ok(at("mass-thanksgiving-after-communion").occurs === "optional" && /if appropriate/.test(at("mass-thanksgiving-after-communion").occursNote), "Silence after Communion: if appropriate (GIRM 88)");
ok(/if appropriate/.test(at("mass-sign-of-peace").occursNote), "Sign of peace: the exchange only if appropriate (GIRM 154)");
ok(/sprinkling/.test(at("mass-penitential-act").occursNote), "Penitential Act: the sprinkling rite may take its place");
ok(at("mass-recessional").postureBasis === "custom" && /customs, not rubrics/.test(at("mass-recessional").occursNote), "Recessional: the posture and song are customs, not universal requirements");
ok(/standing/.test(at("mass-communion").postureNote) && /kneeling/.test(at("mass-communion").postureNote) && at("mass-communion").sources.includes("GIRM 160"), "Communion: the U.S. norm of standing and the right to kneel (GIRM 160)");
ok(/invitation/.test(at("mass-prayer-over-the-offerings").occursNote) && /response/.test(at("mass-prayer-over-the-offerings").occursNote) && /Prayer over the Offerings/.test(at("mass-prayer-over-the-offerings").occursNote), "Pray, brethren: the invitation, the people's response and the Prayer over the Offerings are distinguished");
ok(/priest alone/.test(at("mass-great-amen").occursNote) && /people's acclamation/.test(at("mass-great-amen").occursNote), "Great Amen: the priest's doxology and the people's Amen are distinguished");
ok(at("mass-eucharistic-prayer").kind === "prayer" && /one prayer/i.test(at("mass-eucharistic-prayer").happening + at("mass-eucharistic-prayer").postureNote + at("mass-eucharistic-prayer").happening) && /GIRM 365/.test(at("mass-eucharistic-prayer").occursNote), "Eucharistic Prayer: one prayer, with its approved forms");
for (const s of ["mass-preface-dialogue", "mass-preface", "mass-sanctus", "mass-epiclesis", "mass-consecration", "mass-mystery-of-faith", "mass-intercessions", "mass-great-amen"]) ok(at(s).kind === "element", `${s}: an element within the Eucharistic Prayer`);
for (const s of ["mass-epiclesis", "mass-consecration", "mass-mystery-of-faith", "mass-intercessions"]) ok(/Kneel \(U\.S\.\)/.test(at(s).posture), `${s}: kneel (U.S.)`);
ok(/profound bow/.test(at("mass-consecration").postureNote) && /cannot kneel/.test(at("mass-eucharistic-prayer").postureNote), "the accommodation for those who do not kneel is kept");
for (const s of ["mass-gospel-acclamation", "mass-gospel", "mass-creed", "mass-universal-prayer", "mass-prayer-over-the-offerings"]) ok(at(s).posture === "Stand", `${s}: stand (GIRM 43)`);
for (const s of ["mass-first-reading", "mass-responsorial-psalm", "mass-second-reading", "mass-homily", "mass-preparation-of-the-gifts"]) ok(at(s).posture === "Sit", `${s}: sit (GIRM 43)`);

// Permissions boundary: the moments describe responses and never quote them (no new official wording, item 10.1).
const OFFICIAL = ["And with your spirit", "Thanks be to God", "not worthy", "Glory to you, O Lord", "Praise to you, Lord Jesus", "right and just", "lift them up", "May the Lord accept", "For the kingdom", "Lord God of hosts", "Hosanna", "We proclaim your Death", "you take away the sins", "Through him, and with him", "Lord, have mercy", "I confess to almighty God", "Glory to God in the highest", "I believe in one God", "Our Father, who art", "the Mass is ended", "The Lord be with you", "Lift up your hearts", "The word of the Lord", "The Gospel of the Lord", "Let us pray", "Peace be with you", "The Body of Christ", "Hear our prayer"];
const momentText = JSON.stringify(M.massMoments);
for (const p of OFFICIAL) ok(!momentText.toLowerCase().includes(p.toLowerCase()), `atMass quotes no people's or priest's text: "${p}"`);
const unquoted = momentText.replace(/\\"(Pray, brethren|if appropriate|Mass)\\"/g, "");
ok(!/[“”‘’]/.test(unquoted) && !unquoted.includes('\\"'), "atMass quotes nothing besides the rite's name (Pray, brethren), the GIRM's \"if appropriate\" and the word \"Mass\"");

// 3. The guided Order.
const G = C.massGuide;
ok(JSON.stringify(G.map((g) => g.id)) === JSON.stringify(["before-mass", "introductory-rites", "liturgy-of-the-word", "liturgy-of-the-eucharist", "concluding-rites", "after-mass"]), "guided Order groups, in order");
ok(G.filter((g) => g.outside).map((g) => g.id).join() === "before-mass,after-mass", "Before Mass and After Mass are marked outside the Order of Mass");
const euch = G.find((g) => g.id === "liturgy-of-the-eucharist");
ok(euch.parts.map((p) => p.id).join() === "preparation-of-the-gifts,eucharistic-prayer,communion-rite", "Liturgy of the Eucharist: Preparation of the Gifts, the Eucharistic Prayer, the Communion Rite");
const ep = euch.parts.find((p) => p.id === "eucharistic-prayer");
ok(ep.topics.length === 9 && ep.topics[0].slug === "mass-preface-dialogue" && ep.topics.at(-1).slug === "mass-great-amen" && ep.topics.every((t) => ["prayer", "element"].includes(t.atMass.kind)), "the Eucharistic Prayer runs from the Preface dialogue to the Great Amen, as one prayer");
ok(/One prayer/.test(ep.intro), "the Eucharistic Prayer is introduced as one prayer");
ok(JSON.stringify(G.flatMap((g) => g.parts.flatMap((p) => p.topics.map((t) => t.slug)))) === JSON.stringify(partSlugs), "the guided Order holds the 41 parts once each, in order");

// 4. Navigation data.
ok(N.destinationPage.mass?.href === "/mass" && N.destinationPage.mass?.label === "The Holy Mass", "The Holy Mass is a destination (/mass)");
ok(N.routeDestination.mass === "mass" && N.categoryDestination.mass === "mass", "/mass and the Mass category highlight Mass");

// 5. The built pages.
if (!existsSync(APP)) {
  console.log("(no build found: run `npm run build` first)");
  process.exit(1);
}
const pages = new Map();
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) pages.set(p.slice(APP.length, -5).replace(/^\/index$/, "/") || "/", readFileSync(p, "utf8"));
  }
})(APP);
const html = (r) => pages.get(r) ?? "";
const main = (r) => { const h = html(r); return h.slice(h.indexOf("<main"), h.indexOf("</main>")); };
const mass = main("/mass");
ok(mass.length > 0, "/mass was built");
ok(/<title>The Holy Mass/.test(html("/mass")) && /<h1[^>]*>The Holy Mass<\/h1>/.test(mass), "/mass: title and heading The Holy Mass");
ok(mass.includes("Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy."), "/mass: the approved introduction");
ok(/set your phone aside/.test(mass), "/mass: preparation and education, with attentive prayer at Mass");
ok(/not a picture of the Mass as it is celebrated today/.test(mass) && mass.includes("The Mass of Saint Giles"), "/mass: Saint Giles, credited and placed as a historical depiction");
for (const id of ["sections", "first-time", "follow", "understand", "communion", "prepare", "find"]) ok(mass.includes(`id="${id}"`), `/mass#${id}`);
const order = [...mass.matchAll(/<li id="(mass-[a-z-]+)"/g)].map((m) => m[1]);
ok(JSON.stringify(order) === JSON.stringify(partSlugs), `/mass: the 41 moments, in order (found ${order.length})`);
for (const s of partSlugs) ok(mass.includes(`href="/topic/${s}"`), `/mass links /topic/${s}`);
for (const s of others) ok(mass.includes(`href="/topic/${s}"`), `/mass links the Mass topic /topic/${s}`);
for (const g of G) ok(mass.includes(`data-choice="${g.id}"`), `/mass: the ${g.title} panel follows the address's anchor`);
ok(/<noscript><style>@layer base\{\[data-chooser\] \[role=tabpanel\]\[hidden\]\{display:block!important\}\}/.test(mass), "/mass: without JavaScript every group shows");
ok((mass.match(/Outside the Order of Mass\. /g) ?? []).length === 2, "/mass: Before and After Mass say they are outside the Order of Mass");
for (const label of Object.values(M.momentResponse)) ok(label === "Response varies" || mass.includes(`${label}`), `/mass shows the marker "${label}"`);
// The parts' existing titles are names, three of them the opening words of a text ("Lord, Have Mercy", "Lift Up Your
// Hearts", "Lord, I Am Not Worthy"); they were already the pages' titles and are flagged under review item 10.37.
const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/'/g, "&#x27;");
let follow = mass.slice(mass.indexOf('id="follow"'), mass.indexOf('id="understand"'));
for (const t of parts) follow = follow.split(escapeHtml(t.title)).join("");
for (const p of OFFICIAL) ok(!follow.toLowerCase().includes(p.toLowerCase()), `/mass guided Order reproduces no official text: "${p}"`);
ok(mass.includes("guide-mass-responses-grd") || mass.includes("Mass-Responses-Prayers-FAITHGR.pdf"), "/mass: the printable responses guide");
ok(mass.includes("Ordinario-de-la-Misa-8.5x11.pdf") && html("/topic/mass-responses").includes("Ordinario-de-la-Misa-8.5x11.pdf"), "the Spanish guide: on /mass and still on The People's Responses");
ok(/does not list Mass times/.test(mass) && mass.includes('href="/find-a-parish"') && mass.includes("https://masstimes.org/"), "/mass: Find a Mass, without claiming verified Mass times");
ok(mass.includes('href="/start#mass-and-sacraments"'), "/mass: the OCIA Companion note");

// The alias.
const alias = html("/category/mass");
ok(/<meta name="robots" content="noindex, ?follow"/.test(alias), "/category/mass is not indexed");
const sameIds = (h) => h.replace(/_R_[A-Za-z0-9]+_/g, "_R_");
ok(sameIds(main("/category/mass")) === sameIds(mass), "/category/mass renders the same page as /mass (apart from generated element ids)");
ok(/c\.slug !== "mass"/.test(readFileSync(`${R}/app/category/[slug]/page.tsx`, "utf8")) && existsSync(`${R}/app/category/mass/page.tsx`), "/category/mass is generated once, by its alias route (the [slug] route leaves it out)");

// Topic pages: back to The Holy Mass; each part links its moment; the overview links the guided Order.
for (const t of massTopics) {
  const m = main(`/topic/${t.slug}`);
  const first = m.match(/<a [^>]*href="([^"]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?<\/svg>([^<]+)<\/a>/);
  ok(first?.[1] === "/mass" && first?.[2] === "The Holy Mass", `/topic/${t.slug}: back link ${first?.[1]} "${first?.[2]}"`);
}
for (const s of partSlugs) {
  const m = main(`/topic/${s}`);
  ok(m.includes(`href="/mass#${s}"`), `/topic/${s} links its moment in the guided Order`);
  ok(m.includes('id="follow"'), `/topic/${s} keeps #follow`);
}
ok(main("/topic/what-happens-at-mass").includes('id="steps"') && main("/topic/what-happens-at-mass").includes('href="/mass#follow"'), "/topic/what-happens-at-mass keeps #steps and links the guided Order");

// Internal links: none to the old address, and every link into /mass names an anchor that exists.
for (const [route, h] of pages) {
  if (route.startsWith("/_")) continue;
  ok(!h.includes('href="/category/mass"'), `${route}: links /mass, not /category/mass`);
  for (const [, id] of h.matchAll(/href="\/mass#([^"]+)"/g)) ok(mass.includes(`id="${id}"`), `${route}: /mass#${id} exists`);
}
for (const r of ["/", "/today", "/live", "/learn", "/sacred-art"]) ok(main(r).includes('href="/mass'), `${r} links The Holy Mass`);

// 6. Search.
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const D = await import(`${R}/lib/search-data.ts`);
const { first, rest } = D.splitEntries(JSON.parse(JSON.stringify(searchEntries())));
const idx = buildIndex(D.mergeEntries(first, rest));
const rank = (q, href) => search(idx, q).findIndex((r) => r.entry.href === href) + 1;
for (const [q, most] of [["Holy Mass", 1], ["Order of Mass", 1], ["Follow the Mass", 1], ["Mass guide", 1], ["Mass", 2], ["First time at Mass", 3], ["Mass responses", 2], ["Mass postures", 2]]) {
  const r = rank(q, "/mass");
  ok(r > 0 && r <= most, `search "${q}": /mass ranks ${r || "nowhere"} (at most ${most})`);
}
for (const [q, href] of [["First time at Mass", "/topic/first-time-at-mass"], ["Mass responses", "/topic/mass-responses"], ["Mass postures", "/topic/mass-postures"], ["Mass", "/topic/what-happens-at-mass"], ["communion", "/topic/who-can-receive-communion"], ["mass near me", "/find-a-parish"]])
  ok(rank(q, href) === 1, `search "${q}": ${href} stays first`);
ok(!searchEntries().some((e) => e.href === "/category/mass"), "search lists /mass, not /category/mass");

// 7. Review requirements recorded for this phase.
const review = readFileSync(`${R}/docs/review-packages.md`, "utf8");
for (const id of ["4.1", "4.2", "10.1", "4.20", "4.21", "4.22", "4.23", "10.37", "12.24"]) ok(new RegExp(`^\\| ${id.replace(".", "\\.")} \\|`, "m").test(review), `review item ${id} is recorded`);
ok(/\| 4\.20 \|[^\n]*atMass/.test(review) && /\| 10\.37 \|[^\n]*\/mass/.test(review) && /\| 12\.24 \|[^\n]*\/mass/.test(review), "the new items name the atMass data, /mass and its accessibility testing");

console.log(fail ? `${pass}/${pass + fail} Holy Mass checks passed` : `${pass}/${pass} Holy Mass checks passed`);
if (fail) process.exit(1);
