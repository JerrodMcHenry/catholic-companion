// Search benchmark (final stabilization, 2026-12-19): the 107 queries of the product acceptance audit, with the page
// each one is meant to find (a pattern matched against result addresses), unchanged since the audit so results stay
// comparable. Each row records the rank at the audit and the rank accepted after the stabilization fixes (1 = first;
// null = not listed). The check fails if any query now ranks its page lower than accepted, and prints the accuracy.
// Expectations are never edited to improve the score; a deliberate ranking change updates "accepted" with a reason.
// npm run check:search-benchmark
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { searchEntries } = await import(`${R}/content/search-entries.ts`);

// [query, expected page (pattern), rank at the audit, accepted rank]
const QUERIES = [
  ["trinity", "/topic/trinity", 2, 2],
  ["what is the trinity", "/topic/trinity", 2, 2],
  ["who is jesus", "jesus", 1, 1],
  ["is jesus god", "jesus", 1, 1],
  ["incarnation", "incarnation", 1, 1],
  ["resurrection", "resurrection", 1, 1],
  ["holy spirit", "holy-spirit", 1, 1],
  ["the creed", "creed", 1, 1],
  ["nicene creed", "creed", 1, 1],
  ["apostles creed", "creed", 1, 1],
  ["ten commandments", "commandments", 1, 1],
  ["10 commandments", "commandments", 3, 1],
  ["beatitudes", "beatitudes", null, null],
  ["precepts of the church", "precepts", null, null],
  ["sunday obligation", "sunday", 1, 1],
  ["original sin", "original-sin", 1, 1],
  ["grace", "grace", 1, 1],
  ["heaven", "heaven", 1, 1],
  ["hell", "hell", 1, 1],
  ["purgatory", "purgatory", 1, 1],
  ["bible", "bible|scripture", 1, 1],
  ["how to read the bible", "bible", 1, 1],
  ["catholic bible vs protestant bible", "canon|deuterocanon", null, null],
  ["gospel of john", "john", 3, 3],
  ["psalms", "psalm", 2, 2],
  ["daily readings", "/today", 1, 1],
  ["todays readings", "/today", 1, 1],
  ["mass readings today", "/today", 1, 1],
  ["sacraments", "sacrament", 2, 2],
  ["baptism", "baptism", 1, 1],
  ["confirmation", "confirmation", 1, 1],
  ["eucharist", "eucharist", 1, 1],
  ["confession", "confession", 1, 1],
  ["how to go to confession", "confession", 1, 1],
  ["examination of conscience", "examination", 1, 1],
  ["anointing of the sick", "anointing", 1, 1],
  ["holy orders", "holy-orders|priest", 1, 1],
  ["marriage", "marriage", 1, 1],
  ["annulment", "annul", 2, 2],
  ["how to pray", "pray", 1, 1],
  ["rosary", "rosary", 1, 1],
  ["how to pray the rosary", "rosary", 1, 1],
  ["hail mary", "hail-mary", 1, 1],
  ["our father", "our-father|lords-prayer", 1, 1],
  ["divine mercy chaplet", "divine-mercy", 1, 1],
  ["stations of the cross", "stations", 1, 1],
  ["novena", "novena", 1, 1],
  ["liturgy of the hours", "hours", 1, 1],
  ["morning prayer", "pray|today", 1, 1],
  ["mass", "/mass", 1, 1],
  ["first time at mass", "first-time-at-mass", 1, 1],
  ["what to do at mass", "first-time-at-mass|what-happens-at-mass", 2, 2],
  ["can i receive communion", "receive-communion", 1, 1],
  ["can non catholics take communion", "non-catholics|who-can-receive", 1, 1],
  ["mass times", "parish|mass-times", 1, 1],
  ["holy days of obligation", "holy-day", 1, 1],
  ["why do catholics worship mary", "mary", 1, 1],
  ["do catholics worship statues", "statues", 1, 1],
  ["is the pope infallible", "infallib", 1, 1],
  ["sola scriptura", "sola-scriptura", 1, 1],
  ["faith alone", "faith-and-works|saved", 1, 1],
  ["call no man father", "father", 1, 1],
  ["why confess to a priest", "confess-to-a-priest", 1, 1],
  ["is purgatory in the bible", "purgatory", 1, 1],
  ["real presence", "real-presence", 1, 1],
  ["temptation", "temptation", 1, 1],
  ["i keep falling into the same sin", "temptation|confession|sin", 1, 1],
  ["pornography", "porn|chastity|lust", null, null],
  ["anger", "anger|capital", 2, 2],
  ["lust", "lust|capital|chastity", 1, 1],
  ["seven deadly sins", "capital-sins", 1, 1],
  ["spiritual warfare", "spiritual-warfare", 1, 1],
  ["demons", "demon", 1, 1],
  ["anxiety", "anx", 1, 1],
  ["grief", "grief|griev", 1, 1],
  ["doubt", "doubt", 7, 7],
  ["i feel far from god", "far|dryness|doubt|love", 1, 1],
  ["find a parish", "find-a-parish", 1, 1],
  ["catholic church near me", "find-a-parish", 1, 1],
  ["parish near me", "find-a-parish", 1, 1],
  ["becoming catholic", "start|ocia", 2, 2],
  ["rcia", "start|ocia", 1, 1],
  ["ocia", "start|ocia", 1, 1],
  ["returning to the church", "returning", 1, 1],
  ["how do i become catholic", "start|ocia", 4, 4],
  ["trinty", "trinity", 1, 1],
  ["purgatroy", "purgatory", 1, 1],
  ["eucharst", "eucharist", 1, 1],
  ["rossary", "rosary", 1, 1],
  ["confesion", "confession", 1, 1],
  ["baptsim", "baptism", 1, 1],
  ["comunion", "communion", 1, 1],
  ["misa", "misa", 1, 1],
  ["misa en español", "misa", 1, 1],
  ["rosario", "rosary", null, 1],
  ["confesión", "confession", 1, 1],
  ["padre nuestro", "our-father", null, 1],
  ["virgen maría", "mary", 3, 1],
  ["bautismo", "baptism", null, 1],
  ["saint francis", "francis", 1, 1],
  ["padre pio", "pio", null, null],
  ["saint of the day", "saint|/today", 1, 1],
  ["vocation", "vocation", 1, 1],
  ["virtue", "virtue", 1, 1],
  ["humility", "humility|virtue", null, 2],
  ["suffering", "suffering|evil", 1, 1],
  ["abortion", "abortion|life", 1, 1],
];

const idx = buildIndex(searchEntries());
let fail = 0;
const now = QUERIES.map(([q, want, audit, accepted]) => {
  const results = search(idx, q);
  const i = results.findIndex((r) => new RegExp(want, "i").test(r.entry.href));
  const rank = i < 0 ? null : i + 1;
  const hrefs = results.map((r) => r.entry.href);
  if (accepted !== null && (rank === null || rank > accepted)) { fail++; console.log(`✗ "${q}": ${want} ranks ${rank ?? "nowhere"} (accepted: ${accepted})`); }
  if (hrefs.length !== new Set(hrefs).size) { fail++; console.log(`✗ "${q}": a page is listed twice`); }
  return { q, audit, rank, count: results.length, top: hrefs.slice(0, 3) };
});
const share = (key, n) => now.filter((r) => r[key] !== null && r[key] <= n).length;
const counts = now.map((r) => r.count).sort((a, b) => a - b);
console.log(`first result: ${share("audit", 1)} at the audit, ${share("rank", 1)} now; top three: ${share("audit", 3)} at the audit, ${share("rank", 3)} now (of ${now.length}); median results ${counts[counts.length >> 1]}`);
for (const r of now.filter((r) => r.rank === null || r.rank > 3)) console.log(`  not in the top three: "${r.q}" → ${r.top.join("  ") || "no results"}`);
console.log(`${now.length - fail}/${now.length} search benchmark queries hold their accepted rank`);
if (fail) process.exit(1);
