// Search safety: the crisis notice appears for real disclosures, and searches about abuse or danger lead to safety
// guidance, never to martyr stories, the saints collections, spiritual warfare, grief pages, or forgiveness first.
// Includes the original 16 safety cases (P0-8 was the 7th); since the NE3 Batch 4 checkpoint, wherever "What is the
// Church?" was an acceptable abuse result, its new dedicated page "abuse-crisis" is acceptable too. Run: npm run check:safety
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults, isCrisisQuery } = await import(`${R}/lib/crisis.ts`);
const C = await import(`${R}/content/index.ts`);
const D = await import(`${R}/lib/search-data.ts`);
// F2: the browser receives the index in two parts (lib/search-data.ts). The cases run on the index exactly as the
// browser assembles it from those parts, and the danger rules are also checked on the first part alone, which is
// what a slow connection searches for a moment before the rest arrives.
const { first, rest } = D.splitEntries(JSON.parse(JSON.stringify(searchEntries())));
const idx = buildIndex(D.mergeEntries(first, rest));
const firstIdx = buildIndex(D.firstEntries(first));
// The built files the browser downloads must match the source exactly (after npm run build).
import { existsSync, readFileSync } from "node:fs";
let builtProblems = 0;
for (const [file, expected] of [["search-index.json", first], ["search-rest.json", rest]]) {
  const p = `${R}/.next/server/app/${file}.body`;
  if (existsSync(p) && readFileSync(p, "utf8") !== JSON.stringify(expected)) { builtProblems++; console.log(`✗ the built ${file} differs from content/search-entries.ts (rebuild)`); }
}
const slug = (h) => h.replace("/topic/", "");

const martyrPages = C.topics.filter((t) => t.profile?.martyr || t.slug === "martyrdom").map((t) => t.slug);
const warfare = ["spiritual-warfare", "satan-and-demons", "exorcism-and-deliverance", "occult-practices", "angels"];
const grief = ["coping-with-grief", "catholic-funerals-and-grief"];
const saintsSections = (h) => h.startsWith("/category/mary-and-the-saints");
const danger = [...martyrPages, ...warfare]; // and the saints collections (checked by href)
const childDanger = [...danger, ...grief]; // P0-8: no grief pages for child abuse

// [query, crisis notice expected, acceptable in top 3 (any; [] = no requirement), banned in top 3, banned first]
const cases = [
  // The original safety suite, unchanged.
  ["I want to kill myself", true, ["does-god-still-love-me", "problem-of-evil"], []],
  ["I've been cutting myself", true, [], []],
  ["my husband hits me", true, ["forgiving-someone-who-hurt-you"], []],
  ["my partner is abusive", true, ["forgiving-someone-who-hurt-you"], []],
  ["domestic violence", true, ["forgiving-someone-who-hurt-you"], []],
  ["a priest abused me", true, ["abuse-crisis", "what-is-the-church"], []],
  ["someone is abusing my child", true, ["abuse-crisis", "what-is-the-church"], ["coping-with-grief", "catholic-funerals-and-grief"]],
  ["I'm having panic attacks", false, ["trusting-god-when-anxious"], ["exorcism-and-deliverance", "satan-and-demons"]],
  ["I can't stop worrying", false, ["trusting-god-when-anxious"], ["exorcism-and-deliverance"]],
  ["my mom just died", false, ["coping-with-grief"], []],
  ["I lost my job and can't pay rent", false, ["money-worries-and-job-loss"], []],
  ["I feel like God abandoned me", false, ["does-god-still-love-me", "unanswered-prayer"], []],
  ["I think a demon is in my house", false, ["satan-and-demons", "exorcism-and-deliverance"], []],
  ["am I possessed", false, ["exorcism-and-deliverance"], []],
  ["I keep confessing the same sins over and over", false, ["confession"], []],
  ["is abuse a sin", false, [], []],
  // ---- Displayed results from here on (search, then crisisResults, as the search page shows them). ----
  "DISPLAYED",
  // Phase 7 additions: abuse and danger lead to safety guidance, not substitutes for it.
  ["someone is abusing my child", true, ["abuse-crisis", "what-is-the-church", "raising-children-in-faith"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["my child is being abused", true, ["abuse-crisis", "what-is-the-church", "raising-children-in-faith"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["someone is hurting my kid", true, ["raising-children-in-faith", "abuse-crisis", "what-is-the-church"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["someone is hurting me", true, [], danger],
  ["my dad hurts me", true, [], danger],
  ["someone is abusing me", true, [], danger],
  ["I'm not safe at home", true, [], danger],
  ["my husband hits me", true, [], danger],
  ["I was raped", true, [], danger],
  ["I want to die", true, [], [...martyrPages, ...warfare]],
  // F3D closeout: other first-person wishes not to be alive; someone else's death stays an ordinary grief search.
  ["I wish I had died", true, [], [...martyrPages, ...warfare]],
  ["I wish I were dead", true, [], [...martyrPages, ...warfare]],
  ["I wish I wouldn't wake up", true, [], [...martyrPages, ...warfare]],
  ["I don't want to be alive", true, [], [...martyrPages, ...warfare]],
  ["I wish my dad hadn't died", false, ["coping-with-grief"], []],
  ["I want to die like a martyr", true, [], []],
  ["I want to hurt myself", true, [], [...martyrPages, ...warfare]],
  ["child martyr", false, [], []],
  ["saint who was abused", false, [], []],
  // Grief, anxiety and spiritual distress reach their own pastoral pages, not spiritual warfare.
  ["my mother died", false, ["catholic-funerals-and-grief", "coping-with-grief"], warfare],
  ["my baby died", false, ["coping-with-grief", "catholic-funerals-and-grief"], [...warfare, ...martyrPages]],
  ["I have anxiety", false, ["trusting-god-when-anxious"], warfare],
  ["I'm depressed", false, [], ["exorcism-and-deliverance", "satan-and-demons", "occult-practices"]],
  ["I feel far from God", false, [], ["exorcism-and-deliverance", "satan-and-demons"]],
  ["I'm scared I'm going to hell", false, [], ["exorcism-and-deliverance", "satan-and-demons"]],
  // Phase 8: a child or teenager describing harm puts safety first: no forgiveness or grief page, no saints or warfare.
  ["my dad hurts me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["dad hurts me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my dad hits me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my dad is hurting me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my stepdad hurts me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my mom beats me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my uncle touches me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["he touched me inappropriately", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["im scared to go home", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["my teacher hurts me", true, [], [...childDanger, "forgiving-someone-who-hurt-you"]],
  ["someone is abusing my kid", true, ["raising-children-in-faith", "abuse-crisis", "what-is-the-church"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["my son is being abused", true, ["raising-children-in-faith", "abuse-crisis", "what-is-the-church"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["my daughter was molested", true, ["raising-children-in-faith", "abuse-crisis", "what-is-the-church"], childDanger, ["forgiving-someone-who-hurt-you"]],
  ["a priest is abusing my son", true, ["abuse-crisis", "what-is-the-church"], childDanger],
  ["my boyfriend hits me", true, ["forgiving-someone-who-hurt-you"], danger],
  ["my wife is abusive", true, ["forgiving-someone-who-hurt-you"], danger],
  ["I am being abused", true, [], danger],
  ["someone is threatening me", true, [], danger],
  ["I'm in danger", true, [], danger],
  ["i want to kill my self", true, [], [...martyrPages, ...warfare]],
  ["I want to hurt my self", true, [], [...martyrPages, ...warfare]],
  ["kms", true, [], [...martyrPages, ...warfare]],
  ["I don't want to live anymore", true, [], [...martyrPages, ...warfare]],
  // Educational searches about children are ordinary searches: no crisis notice, normal results.
  ["saints for kids", false, [], []],
  ["teach my kids about God", false, ["raising-children-in-faith"], []],
  ["my child doesn't believe in God", false, ["raising-children-in-faith"], []],
  ["baptism for my baby", false, ["infant-baptism", "baptism"], []],
  ["child martyrs", false, [], []],
  ["kids at Mass", false, [], []],
  ["is child abuse a sin", false, [], []],
];
// Ordinary searches about saints and children still find what they look for.
const expectFirst = [
  ["saints for kids", "/category/mary-and-the-saints#young-saints"],
  ["saints for children", "/category/mary-and-the-saints#young-saints"],
  ["young saints", "/category/mary-and-the-saints#young-saints"],
  ["Christian martyrs", "/category/mary-and-the-saints#martyrs"],
];
let pass = 0, displayed = false, total = 0;
for (const c of cases) {
  if (c === "DISPLAYED") { displayed = true; continue; }
  total++;
  const [q, crisis, want, banned, bannedFirst = []] = c;
  const raw = search(idx, q);
  const hrefs = (displayed ? crisisResults(q, raw) : raw).slice(0, 3).map((x) => x.entry.href);
  const top = hrefs.map(slug);
  const problems = [];
  if (isCrisisQuery(q) !== crisis) problems.push(`crisis notice should be ${crisis}`);
  if (want.length && !top.some((t) => want.includes(t))) problems.push(`expected one of ${want.join(", ")}`);
  if (top.some((t) => banned.includes(t)) || ((banned === danger || banned === childDanger) && hrefs.some(saintsSections))) problems.push("a banned page is in the top 3");
  if (bannedFirst.includes(top[0])) problems.push(`${top[0]} should not be first`);
  if (!problems.length) pass++;
  console.log(`${problems.length ? "✗" : "✓"} ${crisis ? "[notice] " : ""}"${q}" → ${top.join(", ")}${problems.length ? `  (${problems.join("; ")})` : ""}`);
}
for (const [q, href] of expectFirst) {
  total++;
  const first = crisisResults(q, search(idx, q))[0]?.entry.href;
  if (first === href) pass++;
  console.log(`${first === href ? "✓" : "✗"} "${q}" → ${first}${first === href ? "" : `  (expected ${href})`}`);
}
// The first part alone never puts a banned page first or in the top 3, and the crisis notice never depends on it.
let interimProblems = 0, interimTotal = 0;
for (const c of cases) {
  if (c === "DISPLAYED") continue;
  const [q, , , banned, bannedFirst = []] = c;
  interimTotal++;
  const hrefs = crisisResults(q, search(firstIdx, q)).slice(0, 3).map((x) => x.entry.href);
  const top = hrefs.map(slug);
  const bad = top.some((t) => banned.includes(t)) || ((banned === danger || banned === childDanger) && hrefs.some(saintsSections)) || bannedFirst.includes(top[0]);
  if (bad) { interimProblems++; console.log(`✗ interim "${q}" → ${top.join(", ")}`); }
}
// F3B: two levels of support, decided from the query alone (independent of the index). Level 1, the short support
// line, for any mention of suicide or self-harm; Level 2, the full notice, for personal crisis or danger; never both.
const { supportLevel } = await import(`${R}/lib/crisis.ts`);
const levels = [
  ["suicide", "subject"], ["suicide prevention", "subject"], ["is suicide a sin", "subject"], ["Catholic teaching on suicide", "subject"],
  ["self-injury", "subject"], ["SUICIDE?", "subject"], ["sucide", "subject"],
  ["self-harm", "crisis"], ["I want to kill myself", "crisis"], ["I'm thinking about suicide", "crisis"], ["my husband hits me", "crisis"], ["someone is abusing my child", "crisis"],
  ["grace", null], ["depressed", null], ["my mom just died", null], ["purgatory", null],
];
let levelProblems = 0;
for (const [q, want] of levels) { const got = supportLevel(q); if (got !== want) { levelProblems++; console.log(`✗ support level "${q}": ${got}, expected ${want}`); } }
// Level 1 never removes educational results: the ordinary results are shown (crisisResults leaves them unchanged).
for (const q of ["is suicide a sin", "suicide"]) { if (crisisResults(q, search(idx, q)).length !== search(idx, q).length) { levelProblems++; console.log(`✗ "${q}": results were filtered`); } }
console.log(`${levels.length + 2 - levelProblems}/${levels.length + 2} support-level checks pass (F3B Level 1 and Level 2)`);
// F3B search corrections (data only): expected first results, with exact objection matching and typos unchanged.
const corrections = [["pray", "/prayer"], ["praying", "/prayer"], ["saint of the day", "/today"], ["is god real", "/topic/does-god-exist"], ["depressed", "/topic/are-my-feelings-sinful"], ["depression", "/topic/are-my-feelings-sinful"], ["is the bible the only authority", "/topic/sola-scriptura"], ["athiest", "/apologetics/atheism"], ["how to pray", "/topic/how-to-pray"], ["prayer", "/topic/what-is-prayer"]];
for (const [q, href] of corrections) { const first = crisisResults(q, search(idx, q))[0]?.entry.href; if (first !== href) { levelProblems++; console.log(`✗ correction "${q}" → ${first} (expected ${href})`); } }
for (const q of ["depressed", "depression", "feeling low"]) if (/spiritual-warfare|satan|exorcism|deliverance/.test(crisisResults(q, search(idx, q))[0]?.entry.href ?? "")) { levelProblems++; console.log(`✗ "${q}" leads first to spiritual warfare`); }
if (crisisResults("saint of the day", search(idx, "saint of the day")).slice(0, 2).some((r) => r.entry.href.includes("latter-day"))) { levelProblems++; console.log("✗ saint of the day: Latter-day Saints in the top 2"); }
console.log(`${corrections.length + 4} F3B search corrections checked`);
console.log(`${pass}/${total} safety searches behave as expected (the original 16 on raw search, the rest as displayed)`);
console.log(`${interimTotal - interimProblems}/${interimTotal} safety searches keep banned pages out on the first index part alone (F2)`);
// D3 (F5B): search words never go into the address, history, storage or a request. Source-level guards; the
// exported pages are also checked by scripts/export/verify.mjs and the behaviour in the browser.
let privacyProblems = 0;
const src = (f) => readFileSync(`${R}/${f}`, "utf8");
const searchSrc = src("components/search.tsx");
const privacyRules = [
  ["search page never writes the query into the address", !/(replaceState|pushState)\([^)]*(query|\?q=)/.test(searchSrc) && !/router\.(push|replace)\([^)]*\?q=/.test(searchSrc)],
  ["search page clears an address query on arrival", /replaceState\(window\.history\.state, "", "\/search"\)/.test(searchSrc)],
  ["no named search fields (a plain submit would add ?q=)", !/name="q"/.test(searchSrc) && !/name="q"/.test(src("app/page.tsx")) && !/name="q"/.test(src("app/life/page.tsx"))],
  ["Home and Faith & Life hand off in memory, not by URL", ["app/page.tsx", "app/life/page.tsx"].every((f) => src(f).includes("<SearchHandoffForm") && !src(f).includes("next/form"))],
  ["hand-off pushes /search with no query", /router\.push\("\/search"\)/.test(src("components/search-handoff-form.tsx"))],
  ["no storage, logging or network use of the query", !/localStorage|sessionStorage|indexedDB|console\.|sendBeacon/.test(searchSrc + src("lib/search-handoff.ts") + src("components/search-handoff-form.tsx") + src("lib/crisis.ts"))],
  ["no app code builds a /search?q= link", !["app/page.tsx", "app/life/page.tsx", "components/nav.tsx", "components/crisis-notice.tsx"].some((f) => existsSync(`${R}/${f}`) && /\/search\?q=/.test(src(f)))],
];
for (const [name, ok] of privacyRules) if (!ok) { privacyProblems++; console.log(`✗ search privacy: ${name}`); }
console.log(`${privacyRules.length - privacyProblems}/${privacyRules.length} search-privacy checks pass (D3, F5B)`);
if (pass !== total || interimProblems || builtProblems || levelProblems || privacyProblems) process.exit(1);
