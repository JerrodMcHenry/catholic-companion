// Mary, Saints & Martyrs (Phase 6B) checks: saint and individual searches and spellings, shared-profile anchors,
// collections, duplicates, status labels, the original Marian content, URLs and bookmarks, and the young-martyr note.
// Run after `npm run build` (the built-page checks are skipped without a build): npm run check:saints
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const on = () => true;
const index = buildIndex(searchEntries());
const top = (q, n) => search(index, q).slice(0, n).map((r) => r.entry.href);
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log(`✗ ${msg}`); } };

// 1. Searches: [batch, query, expected href (or prefix ending in #), within top n]
const searches = [
  ["A", "canonization", "/topic/canonization", 1],
  ["A", "how does someone become a saint", "/topic/canonization", 1],
  ["A", "beatification", "/topic/canonization", 1],
  ["A", "what is a venerable", "/topic/canonization", 1],
  ["A", "what is a martyr", "/topic/martyrdom", 1],
  ["A", "martyrdom", "/topic/martyrdom", 1],
  ["B", "martyrs", "/topic/martyrdom", 3],
  ["B", "Blessed Virgin Mary", "/topic/who-is-mary", 1],
  ["B", "modern saints", "/category/mary-and-the-saints#modern", 1],
  ["B", "saints for teens", "/category/mary-and-the-saints#young-saints", 1],
  ["B", "saints for kids", "/category/mary-and-the-saints#young-saints", 1], // restored in Phase 8: danger searches are filtered by crisisResults
  ["B", "my mother died", "/topic/catholic-funerals-and-grief", 3],
  ["B", "first Korean priest", "/topic/korean-martyrs#andrew-kim", 3],
  ["A", "Doctor of the Church", "/topic/doctors-of-the-church", 1],
  ["A", "doctors of the church", "/topic/doctors-of-the-church", 1],
  ["A", "what is a saint", "/topic/what-is-a-saint", 1],
  ["A", "can I be a saint", "/topic/what-is-a-saint", 1],
  ["A", "universal call to holiness", "/topic/what-is-a-saint", 1],
  // Existing Marian and saint content keeps its place.
  ["A", "Mary", "/topic/who-is-mary", 1],
  ["A", "who is Mary", "/topic/who-is-mary", 1],
  ["A", "Immaculate Conception", "/topic/immaculate-conception", 1],
  ["A", "Mother of God", "/topic/mother-of-god", 1],
  ["A", "do Catholics worship Mary", "/topic/why-honor-mary", 1],
  ["A", "why pray to saints", "/topic/praying-to-saints", 1],
  ["A", "statues", "/topic/statues-and-images", 1],
  ["A", "rosary", "/topic/the-rosary", 1],
  ["A", "saints", "/topic/what-is-a-saint", 1],
  // Young saints and individuals.
  ["B", "Carlo Acutis", "/topic/carlo-acutis", 1],
  ["B", "Carlo", "/topic/carlo-acutis", 1],
  ["B", "Acutis", "/topic/carlo-acutis", 1],
  ["B", "saint who used computers", "/topic/carlo-acutis", 1],
  ["B", "patron of the internet", "/topic/carlo-acutis", 1],
  ["B", "Dominic Savio", "/topic/dominic-savio", 1],
  ["B", "Domenico Savio", "/topic/dominic-savio", 1],
  ["B", "Francisco Marto", "/topic/francisco-and-jacinta-marto#francisco", 1],
  ["B", "Jacinta Marto", "/topic/francisco-and-jacinta-marto#jacinta", 1],
  ["B", "Jacinta", "/topic/francisco-and-jacinta-marto#jacinta", 1],
  ["B", "Fatima children", "/topic/francisco-and-jacinta-marto", 1],
  ["B", "Chiara Badano", "/topic/chiara-badano", 1],
  ["B", "Chiara Luce", "/topic/chiara-badano", 1],
  ["B", "Stanislaus Kostka", "/topic/stanislaus-kostka", 1],
  ["B", "Stanislas Kostka", "/topic/stanislaus-kostka", 1],
  ["B", "Jose Sanchez del Rio", "/topic/jose-sanchez-del-rio", 1],
  ["B", "Joselito", "/topic/jose-sanchez-del-rio", 1],
  ["B", "Pedro Calungsod", "/topic/pedro-calungsod", 1],
  ["B", "Peter Calungsod", "/topic/pedro-calungsod", 1],
  ["B", "Kizito", "/topic/uganda-martyrs#kizito", 1],
  ["B", "Kisito", "/topic/uganda-martyrs#kizito", 1],
  ["B", "Charles Lwanga", "/topic/uganda-martyrs#charles-lwanga", 1],
  ["B", "Uganda Martyrs", "/topic/uganda-martyrs", 1],
  ["B", "Peter Yu Tae-chol", "/topic/korean-martyrs#peter-yu", 1],
  ["B", "Peter Yu", "/topic/korean-martyrs#peter-yu", 1],
  ["B", "Andrew Kim Taegon", "/topic/korean-martyrs#andrew-kim", 1],
  ["B", "Andrew Kim Tae-gon", "/topic/korean-martyrs#andrew-kim", 1],
  ["B", "Korean martyrs", "/topic/korean-martyrs", 1],
  ["B", "Therese of Lisieux", "/topic/therese-of-lisieux", 1],
  ["B", "Little Flower", "/topic/therese-of-lisieux", 1],
  ["B", "little way", "/topic/therese-of-lisieux", 1],
  ["B", "Pier Giorgio Frassati", "/topic/pier-giorgio-frassati", 1],
  ["B", "Frassati", "/topic/pier-giorgio-frassati", 1],
  ["B", "Bernadette", "/topic/bernadette-soubirous", 1],
  ["B", "Lourdes", "/topic/bernadette-soubirous", 1],
  ["B", "young saints", "/category/mary-and-the-saints#young-saints", 1],
  ["B", "teen saint", "/category/mary-and-the-saints#young-saints", 1],
  ["B", "young martyr", "/category/mary-and-the-saints#young-saints", 1],
  // Martyrs.
  ["C", "St. Stephen", "/topic/stephen-first-martyr", 1],
  ["C", "first martyr", "/topic/stephen-first-martyr", 1],
  ["C", "protomartyr", "/topic/stephen-first-martyr", 1],
  ["C", "Polycarp", "/topic/polycarp-of-smyrna", 1],
  ["C", "Perpetua", "/topic/perpetua-and-felicity#perpetua", 1],
  ["C", "Felicity", "/topic/perpetua-and-felicity#felicity", 1],
  ["C", "Felicitas", "/topic/perpetua-and-felicity#felicity", 1],
  ["C", "Thomas More", "/topic/thomas-more-and-john-fisher#thomas-more", 1],
  ["C", "John Fisher", "/topic/thomas-more-and-john-fisher#john-fisher", 1],
  ["C", "patron of politicians", "/topic/thomas-more-and-john-fisher", 3],
  ["C", "Paul Miki", "/topic/paul-miki-and-companions", 1],
  ["C", "Japanese martyrs", "/topic/paul-miki-and-companions", 1],
  ["C", "Nagasaki martyrs", "/topic/paul-miki-and-companions", 1],
  ["C", "Maximilian Kolbe", "/topic/maximilian-kolbe", 1],
  ["C", "Kolbe", "/topic/maximilian-kolbe", 1],
  ["C", "Auschwitz", "/topic/maximilian-kolbe", 1],
  // Doctors and influential saints; doctrinal topics keep their place.
  ["D", "Augustine", "/topic/augustine-of-hippo", 1],
  ["D", "St. Augustine", "/topic/augustine-of-hippo", 1],
  ["D", "Thomas Aquinas", "/topic/thomas-aquinas", 1],
  ["D", "Aquinas", "/topic/thomas-aquinas", 1],
  ["D", "Teresa of Avila", "/topic/teresa-of-avila", 1],
  ["D", "Catherine of Siena", "/topic/catherine-of-siena", 1],
  ["D", "Francis of Assisi", "/topic/francis-of-assisi", 1],
  ["D", "Mother Teresa", "/topic/teresa-of-calcutta", 1],
  ["D", "Teresa of Calcutta", "/topic/teresa-of-calcutta", 1],

  // DL4: the thirteen profiles for married people, parents, workers, converts and lay people.
  ["E", "St. Joseph", "/topic/joseph-husband-of-mary", 1],
  ["E", "Joseph the Worker", "/topic/joseph-husband-of-mary", 1],
  ["E", "Monica", "/topic/monica", 1],
  ["E", "praying for my son", "/topic/monica", 3],
  ["E", "Elizabeth Ann Seton", "/topic/elizabeth-ann-seton", 1],
  ["E", "Mother Seton", "/topic/elizabeth-ann-seton", 1],
  ["E", "Louis Martin", "/topic/louis-and-zelie-martin#louis-martin", 1],
  ["E", "Zelie Martin", "/topic/louis-and-zelie-martin#zelie-martin", 1],
  ["E", "married saints", "/topic/louis-and-zelie-martin", 3],
  ["E", "Gianna Molla", "/topic/gianna-beretta-molla", 1],
  ["E", "Isidore the Farmer", "/topic/isidore-the-farmer", 1],
  ["E", "San Isidro", "/topic/isidore-the-farmer", 1],
  ["E", "Juan Diego", "/topic/juan-diego", 1],
  ["E", "Our Lady of Guadalupe", "/topic/juan-diego", 3],
  ["E", "Kateri Tekakwitha", "/topic/kateri-tekakwitha", 1],
  ["E", "Kateri", "/topic/kateri-tekakwitha", 1],
  ["E", "Martin de Porres", "/topic/martin-de-porres", 1],
  ["E", "Josephine Bakhita", "/topic/josephine-bakhita", 1],
  ["E", "Bakhita", "/topic/josephine-bakhita", 1],
  ["E", "Edith Stein", "/topic/teresa-benedicta-of-the-cross", 1],
  ["E", "Teresa Benedicta of the Cross", "/topic/teresa-benedicta-of-the-cross", 1],
  ["E", "John Henry Newman", "/topic/john-henry-newman", 1],
  ["E", "Cardinal Newman", "/topic/john-henry-newman", 1],
  ["E", "Frederic Ozanam", "/topic/frederic-ozanam", 1],
  ["E", "Ozanam", "/topic/frederic-ozanam", 1],

  ["D", "original sin", "/topic/original-sin", 1],
  ["D", "problem of evil", "/topic/problem-of-evil", 1],
  ["D", "faith and reason", "/category/faith-and-reason", 1], // unchanged from before Phase 6B
];
for (const [b, q, want, n] of searches) {
  if (!on(b)) continue;
  const got = top(q, n);
  const hit = want.endsWith("/") ? got.some((h) => h.startsWith(want)) : got.some((h) => h === want);
  ok(hit, `[${b}] search "${q}" → expected ${want} in top ${n}; got ${got.join(", ")}`);
}

// 3. Collections, status labels and duplicates.
const saints = C.topics.filter((t) => t.profile);
const expected = {
  B: { "carlo-acutis": ["Saint", false], "dominic-savio": ["Saint", false], "francisco-and-jacinta-marto": ["Saint", false], "chiara-badano": ["Blessed", false], "stanislaus-kostka": ["Saint", false], "therese-of-lisieux": ["Saint", false], "pier-giorgio-frassati": ["Saint", false], "bernadette-soubirous": ["Saint", false], "jose-sanchez-del-rio": ["Saint", true], "pedro-calungsod": ["Saint", true], "uganda-martyrs": ["Saint", true], "korean-martyrs": ["Saint", true] },
  C: { "stephen-first-martyr": ["Saint", true], "polycarp-of-smyrna": ["Saint", true], "perpetua-and-felicity": ["Saint", true], "thomas-more-and-john-fisher": ["Saint", true], "paul-miki-and-companions": ["Saint", true], "maximilian-kolbe": ["Saint", true] },
  E: { "joseph-husband-of-mary": ["Saint", false], "monica": ["Saint", false], "elizabeth-ann-seton": ["Saint", false], "louis-and-zelie-martin": ["Saint", false], "gianna-beretta-molla": ["Saint", false], "isidore-the-farmer": ["Saint", false], "juan-diego": ["Saint", false], "kateri-tekakwitha": ["Saint", false], "martin-de-porres": ["Saint", false], "josephine-bakhita": ["Saint", false], "teresa-benedicta-of-the-cross": ["Saint", true], "john-henry-newman": ["Saint", false], "frederic-ozanam": ["Blessed", false] },
  D: { "augustine-of-hippo": ["Saint", false], "thomas-aquinas": ["Saint", false], "catherine-of-siena": ["Saint", false], "teresa-of-avila": ["Saint", false], "francis-of-assisi": ["Saint", false], "teresa-of-calcutta": ["Saint", false] },
};
const want = Object.entries(expected).filter(([b]) => on(b)).flatMap(([, v]) => Object.entries(v));
ok(saints.length === want.length, `expected ${want.length} profiles, found ${saints.length}`);
for (const [slug, [status, martyr]] of want) {
  const t = C.getTopic(slug);
  ok(Boolean(t?.profile), `profile ${slug} exists`);
  if (!t?.profile) continue;
  ok(t.profile.status === status, `${slug}: status ${t.profile.status}, expected ${status}`);
  ok(Boolean(t.profile.martyr) === martyr, `${slug}: martyr flag`);
  ok(t.title.startsWith(status === "Blessed" ? "Bl. " : "St") || t.title.startsWith("The "), `${slug}: title "${t.title}" carries its status`);
  ok(!t.title.startsWith("St") || status === "Saint", `${slug}: only saints are titled St.`);
}
const doctors = { "augustine-of-hippo": "1298", "thomas-aquinas": "1567", "catherine-of-siena": "1970", "teresa-of-avila": "1970", "therese-of-lisieux": "1997", "john-henry-newman": "2025" };
for (const t of saints) ok((doctors[t.slug] ?? undefined) === t.profile.doctor, `${t.slug}: Doctor of the Church should be ${doctors[t.slug] ?? "no"}, is ${t.profile.doctor ?? "no"}`);
const coll = Object.fromEntries(C.saintCollections.map((c) => [c.id, C.collectionSlugs(c)]));
if (on("B")) {
  const young = coll["young-saints"];
  ok(young.length === 13, `Young Saints & Martyrs has ${young.length} entries, expected 13 (Kateri added in DL4)`);
  const youngMartyrs = young.filter((s) => C.getTopic(s).profile.martyr);
  ok(youngMartyrs.length === 4 && young.length - youngMartyrs.length === 9, `young collection balance: ${young.length - youngMartyrs.length} not martyrs, ${youngMartyrs.length} martyrs`);
  ok(!C.getTopic(young[0]).profile.martyr, "the young collection opens with a saint who was not a martyr");
  ok(C.saintCollections[0].id === "young-saints" && C.saintCollections[0].featured, "Young Saints & Martyrs is first and featured");
}
for (const slug of ["who-is-mary", "why-honor-mary", "mother-of-god", "immaculate-conception"]) ok(coll.mary.includes(slug), `Mary collection keeps ${slug}`);
for (const slug of ["what-is-a-saint", "praying-to-saints", "statues-and-images", "canonization", "martyrdom", "doctors-of-the-church"]) ok(coll.understanding.includes(slug), `Understanding the Saints has ${slug}`);
if (on("C")) ok(coll.martyrs.length === 11, `Christian Martyrs has ${coll.martyrs.length}, expected 11 (Edith Stein added in DL4)`);
if (on("D")) {
  ok(coll.doctors.length === 6, `Doctors has ${coll.doctors.length}, expected 6 (Newman added in DL4)`);
  for (const id of ["history", "modern"]) ok(coll[id].length > 0, `${id} collection is not empty`);
}
for (const t of C.topics.filter((t) => t.category === "mary-and-the-saints")) ok(Object.values(coll).some((s) => s.includes(t.slug)), `${t.slug} is in a collection`);
const names = saints.flatMap((t) => (t.profile.people ? t.profile.people.map((p) => p.name) : [t.title]));
ok(new Set(names).size === names.length, "no person has two profiles");
const routes = C.topics.map((t) => t.slug);
ok(new Set(routes).size === routes.length, "no duplicate routes");
for (const t of saints) for (const p of t.profile.people ?? []) ok(p.story.join(" ").split(/\s+/).length >= 80, `${t.slug}#${p.id} has a meaningful section (${p.story.join(" ").split(/\s+/).length} words)`);

// 4. Existing Marian content is preserved (snapshot taken before any profile was added).
const snap = JSON.parse(readFileSync(`${R}/docs/evidence/marian-snapshot.json`, "utf8"));
for (const [slug, s] of Object.entries(snap)) {
  const t = C.getTopic(slug);
  ok(t && t.category === "mary-and-the-saints", `${slug} still in Mary, Saints & Martyrs`);
  ok(t && t.summary === s.summary, `${slug}: summary unchanged`);
  ok(t && s.explanation.every((p) => t.explanation.includes(p)), `${slug}: original Learn more paragraphs kept`);
  ok(t && s.resources.every((r) => t.resources.includes(r)), `${slug}: original resources kept`);
  ok(t && s.scripture.every((p) => t.teaching.scripture.some((x) => x.passage === p)), `${slug}: original Scripture kept`);
}

// 5. URLs and bookmarks: every baseline topic, the category, and every profile is saved and built.
const baseline = JSON.parse(readFileSync(`${R}/docs/evidence/curriculum-baseline.json`, "utf8"));
const slugs = baseline.topics ?? baseline.slugs ?? baseline;
const saved = C.savableItems();
for (const s of slugs) ok(Boolean(saved[`topic:${s}`]), `bookmark topic:${s} resolves`);
for (const t of saints) ok(saved[`topic:${t.slug}`]?.href === `/topic/${t.slug}`, `bookmark for profile ${t.slug}`);
ok(saved["topic:who-is-mary"].label === "Mary, Saints & Martyrs", "saved Marian topics carry the new category name");
const built = `${R}/.next/server/app`;
if (existsSync(built)) {
  ok(existsSync(`${built}/category/mary-and-the-saints.html`), "built /category/mary-and-the-saints");
  for (const s of [...slugs, ...saints.map((t) => t.slug), "canonization", "martyrdom", "doctors-of-the-church"]) ok(existsSync(`${built}/topic/${s}.html`), `built /topic/${s}`);
  const cat = readFileSync(`${built}/category/mary-and-the-saints.html`, "utf8");
  for (const t of saints) ok(cat.includes(`/topic/${t.slug}"`), `category page links ${t.slug}`);
  for (const t of saints) {
    const html = readFileSync(`${built}/topic/${t.slug}.html`, "utf8");
    for (const p of t.profile.people ?? []) ok(html.includes(`id="${p.id}"`), `${t.slug} page has anchor #${p.id}`);
    ok(html.includes("History and tradition"), `${t.slug} shows the fact panel`);
    ok(html.includes("A note for young readers") === Boolean(t.profile.young && t.profile.martyr), `${t.slug}: young martyr note shown only on young martyrs' pages`);
  }
}
// Discover page (/explore): the Mary, Saints & Martyrs card sits between What Catholics Believe and Common Questions,
// and every link on it reaches the category or one of its collection sections.
if (existsSync(`${R}/.next/server/app/explore.html`)) {
  const explore = readFileSync(`${R}/.next/server/app/explore.html`, "utf8");
  // Read from the #understand section on (2026-12-16): the Overview above it lists Catholic Foundations' units, and
  // unit 6 has the same name as the card.
  const order = ["What Catholics Believe", "Mary, Saints &amp; Martyrs", "Common Questions &amp; Objections"].map((t) => explore.indexOf(`>${t}<`, explore.indexOf('id="understand"')));
  ok(order.every((i) => i > 0) && order[0] < order[1] && order[1] < order[2], "Discover: the saints card sits between What Catholics Believe and Common Questions");
  const links = [...explore.matchAll(/href="(\/category\/mary-and-the-saints(?:#[a-z-]+)?)"/g)].map((m) => m[1]);
  const ids = new Set(C.saintCollections.map((c) => c.id));
  for (const id of ["mary", "young-saints", "martyrs", "understanding", "doctors", "modern"]) ok(links.includes(`/category/mary-and-the-saints#${id}`) && ids.has(id), `Discover links to the ${id} collection`);
  for (const l of links) ok(!l.includes("#") || ids.has(l.split("#")[1]), `Discover link ${l} leads to an existing section`);
  const cat = readFileSync(`${R}/.next/server/app/category/mary-and-the-saints.html`, "utf8");
  for (const id of ids) ok(cat.includes(`id="${id}"`), `category page has the #${id} section`);
}

// DL4: the V1 ceiling, sensitive wording kept, and every new profile cites at least one registry source.
ok(saints.length === 37, `V1 scope: 37 profiles, found ${saints.length}`);
for (const s of Object.keys(expected.E)) { const t = C.getTopic(s); ok((t.resources.length + (t.teaching.documents ?? []).length) > 0, `${s} cites an official or registry source`); }
ok(/does not teach that every mother/.test(C.getTopic("gianna-beretta-molla").profile.history), "Gianna Molla: the medical-decision note is kept");
ok(/never asks anyone to stay where they or their children are in danger/.test(C.getTopic("monica").profile.lessons.join(" ")), "Monica: the safety line on difficult marriages is kept");
ok(/does not describe what was done to her/.test(C.getTopic("josephine-bakhita").profile.history), "Bakhita: no description of the abuse she suffered");
ok(/Shoah/.test(C.getTopic("teresa-benedicta-of-the-cross").profile.history) && /murdered as a Jew/.test(C.getTopic("teresa-benedicta-of-the-cross").profile.history), "Edith Stein: Jewish–Catholic note kept");
ok(/not something to imitate/.test(C.getTopic("kateri-tekakwitha").profile.history) && /colonization/.test(C.getTopic("kateri-tekakwitha").profile.history), "Kateri: penance and Indigenous-history notes kept");

// 6. Held for review: no profile says a child should stay in danger; deferred profiles stay unpublished.
const allText = JSON.stringify(saints);
ok(!/could have fled/.test(allText), "the Pedro Calungsod flee-or-stay sentence stays held until safeguarding review");
for (const slug of ["maria-goretti", "laura-vicuna", "karolina-kozka", "albertina-berkenbrock"]) ok(!C.getTopic(slug) && !/Goretti|Vicuña|Kózka|Berkenbrock/.test(allText), `deferred profile ${slug} is unpublished`);

console.log(`${pass}/${pass + fail} saints checks passed`);
if (fail) process.exit(1);
