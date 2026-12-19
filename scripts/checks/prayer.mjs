// Prayer Companion regression check (DL3). npm run check:prayer
// Provenance: every prayer text has a recorded source; reproduced texts come only from the verified public-domain
// editions (with a page), short common formulas, or original prayers, which are labelled and never attributed.
// Restricted texts (the Divine Mercy Diary's Chaplet words, Leo XIII's St Michael prayer in modern English, the
// Roman Missal Creed, the Liturgy of the Hours) are linked, not reproduced. Safety: no exorcism or "binding"
// formulas; the seasons-of-life page shows crisis support; no outcome promises. Content: every topic, resource
// and collection exists, and no held recording appears. Search, Saved and Today reach the collections.
import { existsSync, readFileSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const P = await import(`${R}/content/prayers.ts`);
const C = await import(`${R}/content/index.ts`);
const held = new Set(JSON.parse(readFileSync(`${R}/docs/evidence/held-recordings.json`, "utf8")).recordings.map((h) => h.id));
const slugs = new Set(C.topics.map((t) => t.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const ALLOWED = new Set(["baltimore", "raccolta", "blessed", "common", "original"]);

// Provenance
for (const p of Object.values(P.prayers)) {
  ok(ALLOWED.has(p.source), `${p.id}: source ${p.source} is not a verified source`);
  ok(p.text.length > 0 && p.text.every((l) => l.trim().length), `${p.id}: empty text`);
  if (["baltimore", "raccolta", "blessed"].includes(p.source)) ok(!!p.page, `${p.id}: page in the source edition required`);
  if (p.source === "common") ok(p.text.join(" ").length < 400, `${p.id}: a "common formula" must be short`);
  if (p.source === "original") {
    ok(p.id.startsWith("orig-"), `${p.id}: original prayers use the orig- prefix`);
    ok(!/\b(St\.?|Saint|Pope|Blessed|Venerable)\s+[A-Z]/.test(p.title + p.text.join(" ")), `${p.id}: an original prayer must not be attributed to a saint or Church authority`);
  }
  const all = (p.title + " " + p.text.join(" ")).toLowerCase();
  ok(!/\b(i (bind|rebuke|command) (you|thee)|be gone|begone|i cast (you|thee)|in the name of jesus,? (leave|depart))\b/.test(all), `${p.id}: exorcism or binding formula`);
  ok(!/\b(guarantee|will surely|always heals|promise(s|d)? (you|healing|success))\b/.test(all), `${p.id}: promises an outcome`);
}
const text = JSON.stringify(P.prayers);
ok(!/Eternal Father, I offer you the Body and Blood|For the sake of His sorrowful Passion/i.test(text), "Divine Mercy Chaplet words (Diary translation) must not be reproduced");
ok(P.prayers["st-michael"]?.source === "blessed", "Leo XIII's St Michael prayer is reproduced only from the verified 1925 edition");
ok(!/Satan and all the evil spirits,? who prowl/i.test(text), "the modern English St Michael wording (rights unverified) must not be reproduced");
ok(P.prayers["orig-morning"].title.includes("written for Catholic Companion"), "the original morning offering is labelled in its title");
ok(!/I believe in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible/i.test(text), "the Roman Missal Nicene Creed must be linked, not reproduced");
ok(!/O God, come to my assistance; O Lord, make haste to help me\. Glory/i.test(text), "Liturgy of the Hours texts must not be reproduced");
for (const [id, s] of Object.entries(P.prayerSources)) ok(s.rights && s.edition, `source ${id}: rights and edition required`);

// Collections
const collectionSlugs = new Set(P.prayerCollections.map((c) => c.slug));
ok(P.prayerCollections.length === 14 && collectionSlugs.size === 14, `expected 14 collections, found ${P.prayerCollections.length}`);
for (const c of P.prayerCollections) {
  ok(c.title && c.short && c.intro.length && c.sections.length && c.keywords.length, `${c.slug}: incomplete`);
  for (const s of c.sections) for (const b of s.blocks) {
    if (b.kind === "prayers") for (const id of b.ids) ok(P.prayers[id], `${c.slug}: unknown prayer ${id}`);
    if (b.kind === "rosary-steps") for (const st of b.steps) for (const id of st.prayers ?? []) ok(P.prayers[id], `${c.slug}: unknown prayer ${id} in a step`);
    if (b.kind === "topics") for (const t of b.slugs) ok(slugs.has(t), `${c.slug}: unknown topic ${t}`);
    if (b.kind === "resources") for (const id of b.ids) { ok(resourceIds.has(id), `${c.slug}: unknown resource ${id}`); ok(!held.has(id), `${c.slug}: ${id} is held`); }
    if (b.kind === "external") for (const l of b.links) ok(/^https:\/\//.test(l.href) || collectionSlugs.has(l.href.replace("/prayer/", "")) || ["/today", "/examination-of-conscience", "/bible-study", "/mass#prepare"].includes(l.href) || (/^\/topic\/[a-z0-9-]+(#[a-z0-9-]+)?$/.test(l.href) && slugs.has(l.href.slice(7).split("#")[0])), `${c.slug}: unexpected link ${l.href}`);
  }
}
const used = new Set(P.prayerCollections.flatMap((c) => c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids : b.kind === "rosary-steps" ? b.steps.flatMap((x) => x.prayers ?? []) : [])))));
// F3C: the Rosary page prays first (today, then the steps), lists all four sets, and teaches last. Its steps use the
// existing public-domain texts in order, and each set has a source-verified (not content-reviewed) guided recording.
{
  const r = P.getPrayerCollection("rosary");
  ok(JSON.stringify(r.sections.map((s) => s.id)) === JSON.stringify(["today", "how", "mysteries", "understanding"]), `rosary sections: ${r.sections.map((s) => s.id)}`);
  const steps = r.sections.find((s) => s.id === "how").blocks.find((b) => b.kind === "rosary-steps").steps.flatMap((s) => s.prayers ?? []);
  ok(JSON.stringify(steps) === JSON.stringify(["sign-of-the-cross", "apostles-creed", "our-father", "hail-mary", "glory-be", "our-father", "hail-mary", "glory-be", "hail-holy-queen", "sign-of-the-cross"]), `rosary steps in order: ${steps}`);
  for (const m of P.mysteries) {
    const { watch, listen } = P.rosaryRecordings[m.set];
    const w = C.resources.find((x) => x.id === watch), l = C.resources.find((x) => x.id === listen);
    ok(w && w.type === "video" && w.review === "supplementary" && /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(w.url) && new RegExp(`\\(${m.set} Mysteries\\)`).test(w.title) && !held.has(watch), `rosary: ${m.set} video ${watch} is a registry video, labelled not yet reviewed, and not held`);
    ok(l && l.type === "podcast" && l.review === "supplementary" && /^https:\/\/creators\.spotify\.com\/pod\/profile\/rosary-bishop-barron\/episodes\//.test(l.url) && l.title.startsWith(`The ${m.set} Mysteries`) && !held.has(listen), `rosary: ${m.set} audio ${listen} is the publisher's podcast episode, labelled not yet reviewed, and not held`);
  }

}
const T = await import(`${R}/content/today.ts`);
for (const id of [T.todayPrayer.morning.inline, T.todayPrayer.evening.inline]) used.add(id);
for (const id of Object.keys(P.prayers)) ok(used.has(id), `prayer ${id} is not used anywhere`);
for (const list of Object.values(T.todayPrayer)) for (const s of list.collections) ok(collectionSlugs.has(s), `Today links to unknown collection ${s}`);
ok(P.getPrayerCollection("seasons-of-life").notice === "seasons", "seasons of life must show crisis support");
const page = readFileSync(`${R}/app/prayer/[slug]/page.tsx`, "utf8");
ok(/notice === "seasons" && <CrisisNotice/.test(page), "the collection page must render the crisis notice for seasons of life");
ok(P.stations.length === 14 && P.mysteries.length === 4 && P.mysteries.every((m) => m.items.length === 5), "fourteen stations and twenty mysteries");

// Privacy: the prayer pages store nothing.
for (const f of ["components/prayer.tsx", "components/prayer-today.tsx", "app/prayer/page.tsx", "app/prayer/[slug]/page.tsx"]) {
  const t = readFileSync(`${R}/${f}`, "utf8");
  ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|Notification|geolocation/.test(t), `${f} stores data or asks for a permission`);
}

// Saved, search, entry points
const saved = C.savableItems();
for (const c of P.prayerCollections) ok(saved[`prayer:${c.slug}`]?.href === `/prayer/${c.slug}`, `Saved: prayer:${c.slug}`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const index = buildIndex(searchEntries());
for (const [q, href] of [["morning prayer", "/prayer/morning"], ["evening prayer", "/prayer/evening"], ["night prayer", "/prayer/evening"], ["how to pray", "/prayer/learning-to-pray"], ["Catholic prayers", "/prayer/essential-prayers"], ["rosary mysteries", "/prayer/rosary"], ["Divine Mercy Chaplet", "/prayer/divine-mercy"], ["Angelus", "/prayer/through-the-day"], ["Regina Caeli", "/prayer/through-the-day"], ["Lectio Divina", "/prayer/scripture"], ["Liturgy of the Hours", "/prayer/liturgy-of-the-hours"], ["Stations of the Cross", "/prayer/stations-of-the-cross"], ["prayer for work", "/prayer/through-the-day"], ["prayer for financial hardship", "/prayer/seasons-of-life"], ["prayer for anxiety", "/prayer/seasons-of-life"], ["prayer for healing", "/prayer/seasons-of-life"], ["prayer for family", "/prayer/seasons-of-life"]])
  ok(search(index, q).slice(0, 3).some((r) => r.entry.href === href), `search "${q}" should reach ${href} in the top three`);
const live = readFileSync(`${R}/app/live/page.tsx`, "utf8");
ok(live.includes('href="/prayer"'), "Live the Faith links the Prayer Companion");
ok(readFileSync(`${R}/components/today-card.tsx`, "utf8").includes('href="/prayer/morning"'), "the homepage card's Morning prayer link opens the morning prayers");
ok(readFileSync(`${R}/app/life/page.tsx`, "utf8").includes("/prayer/seasons-of-life"), "Faith & Life links prayers for every season of life");

// NE2 (owner-approved, 2026-12-12): direct access to prayer texts, search by intent, the guided Rosary, the beginner's
// prayers, the novena directory, labels, Confession steps and the Divine Mercy link. Reads the built pages where it can.
{
  const APP = `${R}/.next/server/app`;
  const built = (route) => { const f = `${APP}${route === "/" ? "/index" : route}.html`; return existsSync(f) ? readFileSync(f, "utf8") : null; };
  const hasAnchor = (href) => { const [route, id] = href.split("#"); const h = built(route); return Boolean(h && id && h.includes(`id="${id}"`)); };
  const hub = built("/prayer");
  if (!hub) ok(false, "NE2: build the site first (npm run build)");
  else {
    // R1: the twelve common prayers, each linking to the prayer's text.
    const common = ["sign-of-the-cross", "our-father", "hail-mary", "glory-be", "apostles-creed", "act-of-contrition", "memorare", "st-michael", "angelus", "morning-offering", "angel-of-god", "eternal-rest"];
    for (const id of common) {
      const href = P.prayerHref(id);
      ok(hub.includes(`href="${href}"`), `Pray links ${id} directly (${href})`);
      ok(hasAnchor(href) && new RegExp(`<article id="prayer-${id}"`).test(built(href.split("#")[0])), `${href} lands on the prayer's text`);
    }
    // R5: Essential Prayers lists every prayer on the page, each landing on its text.
    const ess = built("/prayer/essential-prayers");
    const essIds = [...new Set(P.getPrayerCollection("essential-prayers").sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids : []))))];
    ok(essIds.length === 18, `Essential Prayers has 18 prayers (${essIds.length})`);
    const dir = ess.slice(ess.indexOf('id="directory-title"'), ess.indexOf("</nav>", ess.indexOf('id="directory-title"')));
    for (const id of essIds) ok(dir.includes(`href="#prayer-${id}"`) && ess.includes(`<article id="prayer-${id}"`), `Essential Prayers directory: ${id}`);
    ok(ess.indexOf('id="directory-title"') < ess.indexOf('<article id="prayer-'), "the directory comes before the first prayer");
    // R3: the Rosary's prayers are visible (no closed panels in the steps), the decades are guided, pray-along is beside them.
    const ros = built("/prayer/rosary");
    const how = ros.slice(ros.indexOf('id="how"'), ros.indexOf('id="mysteries"'));
    ok(!how.includes("<details"), "Rosary steps: no prayer behind a closed panel");
    for (const id of ["sign-of-the-cross", "apostles-creed", "our-father", "hail-mary", "glory-be", "hail-holy-queen"]) ok(how.includes(`<article id="prayer-${id}"`), `Rosary steps show ${id} in full`);
    ok(how.includes('id="decades"'), "Rosary: the decades step is the guided decades");
    const dec = readFileSync(`${R}/components/prayer-today.tsx`, "utf8");
    ok(/export function RosaryDecades/.test(dec) && /ten times/.test(dec) && /GuidedRecording/.test(dec) && /aria-pressed/.test(dec), "guided decades: mystery, prayers, set choice and the chosen set's recording");
    ok(how.includes('id="pray-along"') && how.indexOf('id="pray-along"') < how.indexOf("<article") && P.rosaryPrayAlong.every((id) => how.includes(C.resources.find((r) => r.id === id).url)), "Rosary: the pray-along recordings open the steps (prerendered)");
    ok(!/localStorage|sessionStorage|indexedDB|count|progress|streak/i.test(dec.slice(dec.indexOf("export function RosaryDecades"))), "guided decades: no counters, tracking or storage");
    ok(P.rosaryPrayAlong.every((id) => C.resources.some((r) => r.id === id && r.review === "supplementary")), "Rosary pray-along recordings exist and keep their review label");
    for (const m of P.mysteries) ok(ros.includes(`id="mysteries-${m.set.toLowerCase()}"`), `Rosary keeps the ${m.set} Mysteries`);
    ok(ros.includes('id="understanding"'), "Rosary keeps Understanding the Rosary");
    // NE3 Batch 7 amendment: the history and meaning are one clear link away, in the learning section after the praying.
    const hist = ros.indexOf('href="/topic/the-rosary#history-at-a-glance"');
    ok(hist > ros.indexOf('id="understanding"') && hist > ros.indexOf('id="mysteries"') && ros.indexOf('id="understanding"') > ros.indexOf('id="how"'), "Rosary: the history link sits in Understanding the Rosary, after the prayers and mysteries");
    // R7: three prayers on the beginner page, with their sources.
    const ltp = built("/prayer/learning-to-pray");
    for (const id of ["our-father", "hail-mary", "glory-be"]) ok(ltp.includes(`<article id="prayer-${id}"`), `Learning to Pray shows ${id}`);
    ok(ltp.indexOf('id="first-prayers"') < ltp.indexOf('id="forms"') && ltp.includes('id="begin"'), "Learning to Pray: the prayers follow How to begin, and the guidance stays");
    // R4: every novena and devotion in the directory near the top.
    const nov = built("/novenas-and-devotions");
    const D = await import(`${R}/content/devotions.ts`);
    const all = nov.slice(nov.indexOf('id="all"'), nov.indexOf('id="what"'));
    for (const n of D.novenas) ok(all.includes(`href="#novena-${n.id}"`) && nov.includes(`id="novena-${n.id}"`), `Novena directory: ${n.id}`);
    for (const d of D.devotions) ok(all.includes(`href="#devotion-${d.id}"`) && nov.includes(`id="devotion-${d.id}"`), `Devotion directory: ${d.id}`);
    ok(nov.indexOf('id="all"') < nov.indexOf('id="what"') && nov.indexOf('id="now"') < nov.indexOf('id="all"'), "the directory follows Now and comes before the explanations");
    // R6: prayers and learning are labelled.
    for (const c of P.prayerCollections) ok(["Prayers", "Guided prayer", "Begin here"].includes(P.collectionLabel[c.slug]), `${c.slug} has a label`);
    ok(/>Learn about prayer</.test(hub), "Pray: the teaching section is labelled Learn");
    // R8: pray-along links lead to existing anchors.
    for (const href of ["/prayer/rosary#how", "/prayer/divine-mercy#how", "/prayer/scripture#lectio"]) ok(hasAnchor(href), `pray-along target ${href}`);
    ok(hub.includes('href="/prayer/rosary#pray-along"'), "Pray links the Rosary's pray-along recordings");
    // R9: Confession in three steps, to existing anchors; the guidance is unchanged.
    const exam = built("/examination-of-conscience");
    for (const href of ["#choose", "#prayer-act-of-contrition"]) ok(exam.includes(`href="${href}"`) && exam.includes(`id="${href.slice(1)}"`), `Confession step ${href}`);
    ok(exam.includes('href="/topic/how-to-go-to-confession"'), "Confession step: how to go");
    // R10: Divine Mercy: the complete prayers (Marian Fathers) before the steps; the words are still not reproduced.
    const dm = P.getPrayerCollection("divine-mercy").sections[0].blocks;
    ok(dm.findIndex((b) => b.kind === "external") < dm.findIndex((b) => b.kind === "steps"), "Divine Mercy: the link to the complete prayers comes first");
  }
  // R2: search by intent. Exact prayer names open the text; questions reach the teaching.
  for (const [q, href] of [["Our Father", P.prayerHref("our-father")], ["Lord's Prayer", P.prayerHref("our-father")], ["Hail Mary", P.prayerHref("hail-mary")], ["Glory Be", P.prayerHref("glory-be")], ["Memorare", P.prayerHref("memorare")], ["Act of Contrition", P.prayerHref("act-of-contrition")], ["St Michael prayer", P.prayerHref("st-michael")], ["Hail Holy Queen", P.prayerHref("hail-holy-queen")], ["What does the Our Father mean?", "/topic/our-father"], ["Why do Catholics pray to Mary?", "/topic/why-honor-mary"], ["history of the Hail Mary", "/topic/hail-mary"], ["is the Hail Mary biblical", "/topic/hail-mary"], ["how to pray the rosary", "/prayer/rosary"]])
    ok(search(index, q)[0]?.entry.href === href, `search "${q}" opens ${href} first (got ${search(index, q)[0]?.entry.href})`);
  const textEntries = searchEntries().filter((x) => /#prayer-/.test(x.href) && x.href.startsWith("/prayer/"));
  ok(textEntries.length === Object.values(P.prayers).filter((p) => p.source !== "original").length, `one search entry per traditional prayer text (${textEntries.length})`);
  for (const e of textEntries) ok(e.safety === "avoid-in-crisis" && !/orig-/.test(e.href), `prayer entry ${e.href}: kept out of crisis results, traditional texts only`);
}

console.log(problems.length ? problems.join("\n") : "Prayer Companion checks passed");
console.log(`${checks - problems.length}/${checks} Prayer Companion checks passed (${Object.keys(P.prayers).length} prayers, ${P.prayerCollections.length} collections)`);
if (problems.length) process.exit(1);
