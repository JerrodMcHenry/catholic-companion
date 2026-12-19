// The OCIA Companion (/start, 2026-12-15): its data is complete and its links resolve, every rite says whom it applies
// to, the safeguarding distinctions stay in place, no recording sits beside spiritual-warfare or pastoral answers, and
// the built page keeps every anchor old links and bookmarks use. Run after `npm run build`: npm run check:ocia
import { existsSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const C = await import(`${R}/content/index.ts`);
const O = await import(`${R}/content/ocia-companion.ts`);
const { ociaSubjects, ociaAreas } = await import(`${R}/content/ocia.ts`);
const { legacyStages } = await import(`${R}/content/learning.ts`);
const { artFor } = await import(`${R}/content/art.ts`);
const { lentTriduum } = await import(
  `${R}/content/bible-study/lent-triduum.ts`
);
const studyIds = new Set(lentTriduum.map((s) => s.id));

let pass = 0,
  fail = 0;
const ok = (cond, msg) => (cond ? pass++ : (fail++, console.log(`✗ ${msg}`)));

const html = (route) => {
  const f = `${R}/.next/server/app${route}.html`;
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const st = html("/start");
const built = Boolean(st);
const anchors = new Set([...st.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const resolves = (href) => {
  if (href.startsWith("#")) return !built || anchors.has(href.slice(1));
  if (href.startsWith("https://"))
    return href.startsWith("https://bible.usccb.org/bible/");
  const [path, hash] = href.split("#");
  if (path.startsWith("/topic/")) return Boolean(C.getTopic(path.slice(7)));
  // Bible Study cards are rendered in the browser from the week's data; their anchor is the study's id.
  if (path === "/bible-study" && hash?.startsWith("study-"))
    return studyIds.has(hash.slice(6));
  if (!built) return true;
  const page = html(path === "/" ? "/index" : path);
  return Boolean(page) && (!hash || page.includes(`id="${hash}"`));
};

// 1. The journey: five periods, each with purpose, growth, preparation, questions and art, and rites for every path.
const paths = O.ociaPaths.map((p) => p.id);
ok(O.ociaPeriods.length === 5, "five milestones of initiation");
// Four periods, with the celebration of the sacraments as the step between the third and the fourth (not a period).
ok(
  JSON.stringify(O.ociaPeriods.map((p) => p.stage)) ===
    JSON.stringify([
      "Period 1 of 4",
      "Period 2 of 4",
      "Period 3 of 4",
      "The step between periods 3 and 4",
      "Period 4 of 4",
    ]),
  "the catechumenate is four periods; the celebration of the sacraments is a step",
);
ok(
  JSON.stringify(O.ociaPeriods.map((p) => [p.title, p.tagline])) ===
    JSON.stringify([
      ["Inquiry", "Discover Jesus Christ"],
      ["Catechumenate", "Learn and grow in faith"],
      ["Purification and Enlightenment", "Prepare your heart"],
      ["Celebration of the Sacraments of Initiation", "Enter sacramental life"],
      ["Mystagogy", "Continue growing in Christ"],
    ]),
  "the five milestones keep their full names and purposes",
);
ok(
  !/\u00ad|\u00AD/.test(JSON.stringify(O.ociaPeriods)),
  "no soft hyphens in milestone names",
);
for (const p of O.ociaPeriods) {
  ok(
    p.purpose && p.growth && p.when && p.prepare.length >= 2,
    `${p.id}: purpose, growth, timing and preparation`,
  );
  ok(
    p.questions.length >= 3 && p.questions.every((s) => C.getTopic(s)),
    `${p.id}: common questions are real topics`,
  );
  ok(Boolean(artFor("ocia", p.id)), `${p.id}: has its artwork`);
  for (const path of paths)
    ok(
      p.rites.some((r) => r.for.includes(path)),
      `${p.id}: something applies to ${path}`,
    );
  for (const r of p.rites)
    ok(
      r.for.length > 0 && r.for.every((f) => paths.includes(f)),
      `${p.id} / ${r.name}: says whom it applies to`,
    );
}
// Accuracy guards: catechumens do not confess before Baptism; the Scrutinies and the minor exorcisms are for the
// unbaptized; baptized Christians are not rebaptized.
const rite = (name) =>
  O.ociaPeriods.flatMap((p) => p.rites).find((r) => r.name === name);
ok(
  JSON.stringify(rite("The Scrutinies")?.for) === '["unbaptized"]',
  "the Scrutinies are for the elect only",
);
ok(
  JSON.stringify(rite("Minor exorcisms and blessings")?.for) ===
    '["unbaptized"]',
  "the minor exorcisms are for catechumens only",
);
ok(
  !rite("The Sacrament of Penance")?.for.includes("unbaptized"),
  "Confession before reception is for the baptized only",
);
ok(
  /not before Baptism/i.test(O.sacramentsByPath.unbaptized.confession),
  "the unbaptized are told they do not confess before Baptism",
);
ok(
  /not repeated/.test(O.sacramentsByPath["baptized-christian"].receive),
  "baptized Christians: Baptism is not repeated",
);

// 2. Spiritual growth: the fifteen questions, grounded in the Catechism, with the safeguarding distinctions.
const growth = O.growthGroups.flatMap((g) => g.questions);
ok(
  growth.length === 15 && new Set(growth.map((q) => q.id)).size === 15,
  `fifteen growth questions (${growth.length})`,
);
const cited = new Set(
  growth.flatMap((q) => q.ccc ?? []).map((c) => c.paragraphs),
);
for (const p of ["1426", "1237", "2846–2849", "2729–2731", "2742–2745"])
  ok(
    [...cited].some((c) => c.includes(p.split("–")[0])),
    `growth cites CCC ${p}`,
  );
for (const q of growth) {
  ok(
    q.answer.length > 0 &&
      q.links.length > 0 &&
      q.links.every((l) => resolves(l.href)),
    `${q.id}: answered, with links that resolve`,
  );
  for (const c of q.ccc ?? [])
    ok(
      /^https:\/\/www\.vatican\.va\/archive\/ENG0015\/__P[0-9A-Z]+\.HTM$/.test(
        c.url,
      ),
      `${q.id}: CCC ${c.paragraphs} links the Vatican text`,
    );
}
const all = JSON.stringify(O.growthGroups) + JSON.stringify(O.struggleKinds);
ok(
  /solemn or major exorcism/.test(all) &&
    /bishop's express permission/.test(all),
  "minor exorcisms are distinguished from solemn exorcism",
);
ok(
  /rare, and nothing about OCIA makes them likely/.test(all),
  "extraordinary demonic activity is not presented as common in OCIA",
);
ok(
  /not evidence of demonic activity/.test(all) &&
    /Do not stop or change treatment/.test(all) &&
    !/do not come from demons|are caused by|is caused by/.test(all),
  "psychological symptoms are not evidence of demonic activity, with no categorical claims about causes",
);
ok(/Do not diagnose yourself or others/.test(all), "no self-diagnosis");
ok(O.struggleKinds.length === 4, "four kinds of struggle told apart");
// When You Are Struggling Spiritually: five steps, each with links; the eight distinctions.
ok(
  JSON.stringify(O.strugglingSteps.map((s) => s.title)) ===
    JSON.stringify([
      "Remember God's love",
      "Turn to Scripture",
      "Turn to prayer",
      "Seek guidance",
      "Continue walking with Christ",
    ]),
  "five steps when struggling",
);
for (const st of O.strugglingSteps)
  ok(
    st.links.length > 0 && st.links.every((l) => resolves(l.href)),
    `${st.title}: links resolve`,
  );
ok(
  /Matthew 4:1–11/.test(JSON.stringify(O.strugglingSteps)),
  "the steps begin Scripture with Matthew 4:1–11",
);
ok(
  O.struggleTruths.length === 8 &&
    O.struggleTruths.some((t) => /not solemn exorcisms/.test(t)) &&
    O.struggleTruths.some((t) => /Temptation is not itself sin/.test(t)),
  "the eight distinctions",
);
// Sacraments by background: First Communion is not assumed missing; Eastern Christians are distinguished.
// Confirmation and First Communion are never assumed missing for the baptized (CCC 1304: Confirmation is given only once).
ok(
  /Confirmation if you have not yet been confirmed/.test(
    O.sacramentsByPath["baptized-catholic"].receive,
  ) &&
    /First Communion if you have not yet received the Eucharist/.test(
      O.sacramentsByPath["baptized-catholic"].receive,
    ),
  "baptized Catholics: Confirmation and First Communion only if not yet received",
);
ok(
  /unless you have already been validly confirmed/.test(
    O.sacramentsByPath["baptized-christian"].receive,
  ) &&
    /unless you have already received the Eucharist/.test(
      O.sacramentsByPath["baptized-christian"].receive,
    ),
  "baptized candidates: Confirmation and First Communion only if not yet received",
);
ok(
  !/are confirmed and receive your First Communion|Confirmation and First Communion\./.test(
    JSON.stringify([
      O.ociaPaths.filter((p) => p.id !== "unbaptized"),
      O.sacramentsByPath["baptized-christian"],
      O.sacramentsByPath["baptized-catholic"],
    ]),
  ),
  "no unconditional Confirmation and First Communion for the baptized",
);
ok(
  /Eastern/.test(O.sacramentsByPath["baptized-christian"].note ?? "") &&
    /canon 35/.test(O.sacramentsByPath["baptized-christian"].note ?? ""),
  "Eastern Christians are distinguished",
);
ok(
  /limited exceptions/.test(
    O.practicalQuestions.find((q) => q.id === "q-communion").answer,
  ),
  "Communion during OCIA notes the limited exceptions",
);
ok(
  !/\b(bind|rebuke|command)\b[^.]*\b(demon|spirit)s?\b/i.test(all),
  "no deliverance formulas for lay people",
);

// 3. Practical questions: fifteen, each with links; individual situations are sent to the parish.
ok(
  O.practicalQuestions.length === 15 &&
    new Set(O.practicalQuestions.map((q) => q.id)).size === 15,
  "fifteen practical questions",
);
for (const q of O.practicalQuestions)
  ok(
    q.answer && q.links.length && q.links.every((l) => resolves(l.href)),
    `${q.id}: answered, with links that resolve`,
  );
for (const id of ["q-married", "q-living-together"])
  ok(
    /parish|priest/.test(O.practicalQuestions.find((q) => q.id === id).answer),
    `${id}: sends the situation to the parish`,
  );

// 4. Mass, daily life and after: every link resolves; the rhythm is optional and the precepts are distinct.
for (const g of O.massGroups)
  ok(
    g.slugs.every((s) => C.getTopic(s)),
    `Mass group ${g.id}: real topics`,
  );
for (const r of O.dailyRhythm)
  ok(
    r.links.every((l) => resolves(l.href)),
    `rhythm ${r.id}: links resolve`,
  );
ok(
  O.precepts.items.length === 5 && /not yet bound/.test(O.precepts.intro),
  "the precepts, and that catechumens are not yet bound",
);
for (const l of O.afterLinks)
  ok(resolves(l.href), `after OCIA: ${l.href} resolves`);
ok(
  O.companionSlugs.every((s) => C.getTopic(s)),
  "every topic the companion names exists",
);

// 5. The built page.
if (built) {
  // Static checks only: the five milestone panels are in the HTML and the no-JavaScript rule is layered so it can win
  // over the preflight's [hidden] rule (rendered visibility needs a browser).
  ok((st.match(/id="period-[a-z-]+-panel"/g) ?? []).length === 5, "/start: all five milestone panels are in the static HTML");
  ok(st.includes("@layer base{[data-ocia-periods] [hidden]{display:block!important}}"), "/start: the no-JavaScript rule for the milestones is in the base layer");
  for (const id of [
    "your-journey",
    "understanding",
    "growth",
    "growth-telling-apart",
    "mass-and-sacraments",
    "daily-life",
    "after-ocia",
    "questions",
  ])
    ok(anchors.has(id), `/start#${id}`);
  for (const id of [
    "curious",
    "considering",
    "ocia",
    "becoming",
    "new-catholic",
    ...legacyStages.map((s) => s.id),
  ])
    ok(anchors.has(id), `/start keeps #${id}`);
  ok(
    ociaSubjects.every((s) => anchors.has(`ocia-${s.id}`)) &&
      ociaAreas.every((a) => anchors.has(`ocia-area-${a.id}`)),
    "/start keeps every curriculum anchor",
  );
  for (const p of O.ociaPeriods)
    ok(
      anchors.has(p.id) && st.includes(`id="${p.id}-title"`),
      `/start: period ${p.id} is selectable and in the HTML`,
    );
  for (const q of [...growth, ...O.practicalQuestions])
    ok(anchors.has(q.id), `/start#${q.id}`);
  ok(
    /<h1[^>]*>The OCIA Companion<\/h1>/.test(st),
    "/start is titled The OCIA Companion",
  );
  ok(
    st.includes("988"),
    "/start carries the crisis line beside the growth questions",
  );
  // No recording inside the growth area: from #growth to #mass-and-sacraments there is no YouTube link.
  const g = st.slice(
    st.indexOf('id="growth"'),
    st.indexOf('id="mass-and-sacraments"'),
  );
  ok(
    g.length > 1000 && !/youtube\.com|youtu\.be/.test(g),
    "no recordings beside the spiritual growth answers",
  );
  const q = st.slice(
    st.indexOf('id="questions"'),
    st.indexOf("Questions to bring to your priest or catechist"),
  );
  ok(
    !/youtube\.com|youtu\.be/.test(q),
    "no recordings beside the practical (pastoral) questions",
  );
  // Entry points: Home, Learn, Mass, Sacraments, Spiritual Warfare, Prayer, Live, Faith Through Every Season, Parishes.
  for (const [route, href] of [
    ["/index", "/start#your-journey"],
    ["/index", "/start"],
    ["/today", "/start"],
    ["/learn", "/start#growth"],
    ["/category/mass", "/start#mass-and-sacraments"],
    ["/mass", "/start#mass-and-sacraments"],
    ["/category/sacraments", "/start#mass-and-sacraments"],
    ["/category/spiritual-warfare", "/start#growth"],
    ["/category/becoming-catholic", "/start"],
    ["/prayer", "/start#daily-life"],
    ["/live", "/start#after-ocia"],
    ["/life", "/start#growth"],
    ["/find-a-parish", "/start"],
  ])
    ok(html(route).includes(`href="${href}"`), `${route} links ${href}`);
  // The homepage entry sits right after the welcome, before Life's Greatest Questions; Today offers Growing in Faith.
  const home = html("/index");
  const entry = home.indexOf('id="ocia-entry"');
  ok(
    entry > 0 &&
      entry < home.indexOf('id="questions"') &&
      home.slice(entry, entry + 3000).includes("Explore your journey"),
    "homepage: the OCIA entry before Life's Greatest Questions",
  );
  const today = html("/today");
  ok(
    today.includes('id="growing"') &&
      />Growing in Faith</.test(today) &&
      today.indexOf('id="growing"') < today.indexOf('id="readings"'),
    "Today: Growing in Faith",
  );
  ok(st.includes('href="/today"'), "/start links Today");
  ok(
    st.includes('id="growth-when-struggling"') &&
      st.includes("When You Are Struggling Spiritually"),
    "/start: When You Are Struggling Spiritually",
  );
  ok(
    st.includes(
      "At its heart is not a course but a person: Jesus Christ, who is already seeking you.",
    ),
    "/start keeps the welcome's sentence",
  );
  ok(
    !/nothing saved about you/.test(st),
    "/start does not claim nothing is saved",
  );
  ok(
    st.includes('id="companion-areas"') &&
      (st.match(/href="#companion-areas"/g) ?? []).length >= 7,
    "/start: every area leads back to the list of areas",
  );
}

console.log(
  `OCIA Companion: ${pass}/${pass + fail} checks passed${built ? "" : " (data only: run after npm run build for the page)"}`,
);
if (fail) process.exit(1);
