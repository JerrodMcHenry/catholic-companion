// NE3 educational-depth check (Batch 0). npm run check:depth
// Structure only; this is not theological, historical or pastoral review.
// - Presentation: `core` (paragraphs shown open) is set only where allowed, within the explanation, and short enough
//   not to lengthen pages needlessly. Pastoral and crisis pages keep their earlier presentation.
// - Anchors: every labelled paragraph has a unique, meaningful id on its built page, and every link in the built site
//   that points into a topic (/topic/x#id) lands on an id that exists.
// - Go deeper: at most four Advanced Catholic Studies lessons, each a real lesson page; none on crisis-support pages.
// - Related topics and references: no duplicates, no self-links; `salvation-history` is linked from other topics.
// - The Batch 0 corrections (docs/evidence/ne3-batch-0.md §4) do not regress.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };

const C = await import(`${R}/content/index.ts`);
const S = await import(`${R}/content/studies.ts`);
const E = await import(`${R}/lib/explanation.ts`);
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const topic = (slug) => C.getTopic(slug);

// Pages whose presentation Batch 0 leaves exactly as it was: crisis-support pages, the pastoral model pages, the
// Confession and sin pages (pastoral review first, Batch 8), and the Church overview (D5: reorganisation needs
// safeguarding and pastoral review first).
const KEEP = ["how-to-go-to-confession", "returning-after-mortal-sin", "unanswered-prayer", "coping-with-grief", "problem-of-evil", "confession", "why-confess-to-a-priest", "mortal-and-venial-sin", "what-is-sin", "what-is-the-church"];
const MAX_OPEN_WORDS = 250;

// Presentation
const withCore = C.topics.filter((t) => t.core !== undefined);
for (const t of withCore) {
  const n = (t.explanation ?? []).length;
  ok(Number.isInteger(t.core) && t.core >= 1 && t.core <= n, `${t.slug}: core ${t.core} must be 1–${n}`);
  ok(!t.support && !KEEP.includes(t.slug), `${t.slug}: core is not set on crisis-support or pastoral pages in Batch 0`);
  const open = (t.explanation ?? []).slice(0, t.core).join(" ");
  ok(words(open) <= MAX_OPEN_WORDS, `${t.slug}: the open explanation is ${words(open)} words (at most ${MAX_OPEN_WORDS})`);
}
ok(withCore.length >= 50, `core is set on the priority doctrinal topics (${withCore.length})`);

// Anchors (content side)
let anchorCount = 0;
for (const t of C.topics) {
  const ids = E.explanationAnchors(t.explanation ?? []).filter(Boolean);
  anchorCount += ids.length;
  ok(new Set(ids).size === ids.length, `${t.slug}: explanation anchors are unique`);
  for (const id of ids) ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && !E.TOPIC_PAGE_IDS.includes(id), `${t.slug}#${id}: anchor is a clean slug and not a page section id`);
}

// Go deeper
const lessonSlugs = new Set(S.lessonSequence.map((x) => x.lesson.slug));
let deeperTopics = 0;
for (const t of C.topics) {
  const ls = S.lessonsForTopic(t.slug, 4, [t.title, ...(t.alsoKnownAs ?? [])]);
  ok(ls.length <= 4, `${t.slug}: at most four Go deeper lessons`);
  for (const l of ls) ok(lessonSlugs.has(l.lesson.slug) && (l.lesson.related ?? []).includes(t.slug), `${t.slug}: Go deeper lesson ${l.lesson.slug} names this topic`);
  if (ls.length && !t.support) deeperTopics++;
}

// Related topics and references
for (const t of C.topics) {
  const rel = t.related ?? [];
  ok(!rel.includes(t.slug), `${t.slug}: related links to itself`);
  ok(new Set(rel).size === rel.length, `${t.slug}: duplicate related topic`);
  const sc = (t.teaching.scripture ?? []).map((x) => x.passage);
  ok(new Set(sc).size === sc.length, `${t.slug}: duplicate Scripture reference`);
  const docs = t.teaching.documents ?? [];
  ok(new Set(docs).size === docs.length, `${t.slug}: duplicate Church document`);
}
ok(C.topics.some((t) => (t.related ?? []).includes("salvation-history")), "salvation-history is linked from other topics");

// Text of a topic (summary and explanation), and of every topic, for the correction checks below.
const all = (slug) => [topic(slug).summary, ...(topic(slug).explanation ?? [])].join(" ");
const site = JSON.stringify(C.topics);

// Scripture notes (NE3 D2, from Batch 1): optional, written one by one, short, never on the pastoral pages until
// pastoral review, and each gives its passage a unique anchor on the page.
const MAX_NOTE_WORDS = 70;
let noteCount = 0;
for (const t of C.topics) {
  const refs = t.teaching.scripture ?? [];
  const noted = refs.filter((r) => r.note !== undefined);
  noteCount += noted.length;
  if (noted.length) ok(!t.support && !KEEP.includes(t.slug), `${t.slug}: no Scripture notes on crisis-support or pastoral pages`);
  for (const r of noted) {
    ok(r.note.trim().length > 0 && words(r.note) <= MAX_NOTE_WORDS, `${t.slug}: the note on ${r.passage} is 1–${MAX_NOTE_WORDS} words (${words(r.note)})`);
    ok(!r.note.includes(r.passage + ":"), `${t.slug}: the note on ${r.passage} does not just repeat its reference`);
  }
  const ids = noted.map((r) => `scripture-${E.slugify(r.passage)}`);
  const labels = E.explanationAnchors(t.explanation ?? []).filter(Boolean);
  ok(new Set(ids).size === ids.length && ids.every((id) => !labels.includes(id) && !E.TOPIC_PAGE_IDS.includes(id)), `${t.slug}: Scripture note anchors are unique on the page`);
}

// Batch 1 (God and the Trinity). Each item is documented with its source in docs/evidence/ne3-batch-1.md.
const BATCH1 = ["does-god-exist", "who-is-god", "what-is-the-trinity", "who-is-the-holy-spirit", "divine-revelation", "trinity-in-scripture"];
for (const slug of BATCH1) {
  const t = topic(slug);
  ok((t.teaching.scripture ?? []).some((r) => r.note), `${slug}: Batch 1 topic has Scripture notes`);
}
ok(/essentially ordered series/.test(all("does-god-exist")) && /q\. 46, a\. 2/.test(all("does-god-exist")), "does-god-exist: the First Way distinguishes essentially ordered series from series in time (Aquinas, ST I q. 46 a. 2)");
ok(!/Aquinas[^.]*argues that everything (has|needs) a cause/.test(all("does-god-exist")), "does-god-exist: Aquinas is not said to argue that everything has a cause");
ok(/Wisdom 13 in context: /.test(all("does-god-exist")) && /Romans 1 in context: /.test(all("does-god-exist")), "does-god-exist: Wisdom 13 and Romans 1 are read in context");
ok(!/one name for three/.test(all("trinity-in-scripture")) && /“not in their names,”/.test(all("trinity-in-scripture")), "trinity-in-scripture: the single “name” is the Catechism's reading (CCC 233), not a grammatical proof");
ok(/do not describe a second divine person/.test(all("trinity-in-scripture")) && /not the original sense/.test(all("trinity-in-scripture")), "trinity-in-scripture: Old Testament Word, Wisdom and Spirit are read in their own setting first");
ok(!/the Lord, the giver of life/.test(site), "CCC 245 is quoted as “the Lord and giver of life”");
ok(/Not three gods: /.test(all("what-is-the-trinity")) && /Not three roles: /.test(all("what-is-the-trinity")) && /Not parts, and not a lesser God: /.test(all("what-is-the-trinity")), "what-is-the-trinity: tritheism, modalism, partialism and subordinationism are answered");
ok(/Pneumatomachi/.test(all("who-is-the-holy-spirit")) && /\(381\)/.test(all("who-is-the-holy-spirit")), "who-is-the-holy-spirit: the Council of Constantinople (381) is explained");

// Batch 2 (Jesus Christ). Each item is documented with its source in docs/evidence/ne3-batch-2.md.
const BATCH2 = ["who-is-jesus", "did-jesus-exist", "incarnation", "why-did-jesus-die", "resurrection"];
for (const slug of BATCH2) ok((topic(slug).teaching.scripture ?? []).some((r) => r.note), `${slug}: Batch 2 topic has Scripture notes`);
const KEEP2 = { "who-is-jesus": ["true-god-and-true-man", "the-son-of-the-father", "what-set-him-apart", "where-god-chose-to-be-found", "why-he-came", "what-it-means-for-you"], "incarnation": ["he-came-to-save-us"], "why-did-jesus-die": ["the-cross-reveals-gods-love", "christs-sacrifice-is-unique", "an-early-witness"], "resurrection": ["the-new-testament-gives-two-kinds-of-evidence", "for-christians-easter-changes-everything"] };
for (const [slug, ids] of Object.entries(KEEP2)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 2 is kept`); }
ok(!/earliest Christian creed/.test(site) && /older creedal formulas/.test(all("did-jesus-exist")), "1 Corinthians 15:3 is not called “the earliest Christian creed”; the older formula is attributed to the NABRE notes");
ok(/Antiquities 18\.3\.3/.test(all("did-jesus-exist")) && /overwhelming majority of scholars/.test(all("did-jesus-exist")) && /Christian copyists/.test(all("did-jesus-exist")), "did-jesus-exist: Josephus's longer passage is given with its authenticity debate");
ok(/three stages in their formation/.test(all("did-jesus-exist")) && /This paragraph summarizes historical arguments, not Church teaching\./.test(all("did-jesus-exist")), "did-jesus-exist: the Gospels' formation (CCC 126) and the limits of history are explained");
ok(/Protoevangelium/.test(all("who-is-jesus")) && /in its first setting the promise to David concerned his son Solomon/.test(all("who-is-jesus")) && /Maimonides/.test(all("who-is-jesus")), "who-is-jesus: Old Testament promises are read in their own setting first, with the Jewish reading");
ok(/Docetism/.test(all("incarnation")) && /Apollinarius/.test(all("incarnation")) && /Nestorius/.test(all("incarnation")) && /Eutyches/.test(all("incarnation")) && /Chalcedon \(451\)/.test(all("incarnation")), "incarnation: the Christological controversies are explained");
ok(/Shenouda III/.test(all("incarnation")) && /Mar Dinkha IV/.test(all("incarnation")), "incarnation: the Oriental Orthodox and Assyrian Churches are presented with the modern common declarations");
ok(/identified with Israel \(Isaiah 49:3\) and yet distinguished from it/.test(all("why-did-jesus-die")) && /Rashi/.test(all("why-did-jesus-die")), "why-did-jesus-die: Isaiah 53 is read in context with the Jewish reading");
ok(/no single picture says everything/.test(all("why-did-jesus-die")) && /did not experience reprobation/.test(JSON.stringify(topic("why-did-jesus-die"))), "why-did-jesus-die: several complementary models; the Father is not set against the Son");
ok(topic("why-did-jesus-die").debate?.perspectives.some((p) => p.tradition === "protestantism" && /penal substitution/.test(p.position)), "why-did-jesus-die: penal substitution is stated fairly in a debate section");
ok(/Weighing the explanations: it helps to keep four things apart\./.test(all("resurrection")) && /“in itself … is not a direct proof of Resurrection” \(CCC 640\)/.test(all("resurrection")), "resurrection: testimony, arguments, philosophy and faith are distinguished");

// Batch 2 extension (the teaching, divinity and Ascension of Jesus; the four Gospels). Sources: docs/evidence/ne3-batch-2.md.
const BATCH2X = ["what-did-jesus-teach", "divinity-of-jesus", "ascension", "understanding-the-four-gospels"];
for (const slug of BATCH2X) ok((topic(slug)?.teaching.scripture ?? []).some((r) => r.note), `${slug}: Batch 2 extension topic has Scripture notes`);
const KEEP2X = {
  "what-did-jesus-teach": ["the-kingdom-has-begun", "turn-back-to-god", "love-god-love-your-neighbor", "the-beatitudes", "the-rest-of-the-sermon", "mercy-humility-and-service", "parables-and-miracles", "the-cost-and-joy-of-discipleship", "the-apostles-and-the-church", "eternal-life", "more-than-a-moral-teacher"],
  "divinity-of-jesus": ["a-cumulative-case", "jesus-claim-at-his-trial", "not-only-in-john", "old-testament-passages-about-the-lord-applied-to-jesus", "the-earliest-worship", "follow-up-questions"],
  "ascension": ["its-meaning", "not-an-absence", "when", "preparing-for-pentecost"],
};
for (const [slug, ids] of Object.entries(KEEP2X)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before the Batch 2 extension is kept`); }
ok(topic("ascension").core === 4, "ascension: the four paragraphs shown before the extension (including when it is celebrated) stay open");
ok(/Rooted in Israel's Scriptures: /.test(all("what-did-jesus-teach")) && /not a contest between a religion of law and a religion of love/.test(all("what-did-jesus-teach")) && /no Old Testament commandment demands hatred of an enemy/.test(all("what-did-jesus-teach")), "what-did-jesus-teach: the Old Testament roots and the fulfilment of the Law are explained without disparaging Judaism");
ok(["Fulfilling the Law: ", "Love of enemies and forgiveness: ", "Prayer and trust: ", "Wealth, generosity and the poor: "].every((l) => all("what-did-jesus-teach").includes(l)) && /John 13:1–17/.test(all("what-did-jesus-teach")), "what-did-jesus-teach: the Law, enemies, prayer, wealth and the washing of the feet are covered");
ok(["The eternal Word: ", "The Son and the Father: ", "Lord of the Sabbath: ", "Power over wind and sea: ", "Titles: ", "In so many words: ", "He prayed to the Father: ", "Before and after Nicaea: "].every((l) => all("divinity-of-jesus").includes(l)), "divinity-of-jesus: the eternal Word, the Father, the Sabbath, titles and the main objections are covered");
ok(/The Greek allows either reading/.test(JSON.stringify(topic("divinity-of-jesus"))) && /an allusion the text invites, not an explicit statement/.test(all("divinity-of-jesus")), "divinity-of-jesus: debated and allusive texts are not overstated");
ok(["Psalm 110 in its setting: ", "Daniel 7 in its setting: ", "Up and the right hand: ", "Priest and intercessor: ", "He will come again: "].every((l) => all("ascension").includes(l)) && /not a journey through space/.test(all("ascension")), "ascension: Psalm 110 and Daniel 7 are read in context, and the right hand is not pictured physically");
const G = all("understanding-the-four-gospels");
ok(["Good news: ", "The heart of the Scriptures: ", "From Jesus to the written Gospels: ", "What the Church teaches and what scholars debate: ", "Matthew: ", "Mark: ", "Luke: ", "John: ", "The Synoptic Gospels: ", "Explaining the similarities: ", "Why John is different: ", "Why the accounts differ: ", "Some examples: ", "The Resurrection accounts: ", "Trusting the Gospels: ", "Evidence, judgment and faith: ", "Manuscripts: ", "Why these four: ", "Gospels outside the Bible: ", "Where to begin: "].every((l) => G.includes(l)), "understanding-the-four-gospels: every authorized section is present");
ok(/None of these hypotheses is Church teaching\./.test(G) && /Neither the traditional answers nor the modern ones are articles of faith\./.test(G), "understanding-the-four-gospels: scholarly hypotheses and traditional attributions are not presented as doctrine");
ok(/The Council of Nicaea in 325 did not choose the Gospels/.test(G) && /survive only in quotations by later writers/.test(G), "understanding-the-four-gospels: Nicaea did not choose the Gospels; Papias survives only in later quotations");
ok(/Where to begin: there is no required order\./.test(G), "understanding-the-four-gospels: a starting point is suggested without a required order");

// Batch 3 (the Eucharist and the Mass). Sources: docs/evidence/ne3-batch-3.md.
const BATCH3 = ["what-is-the-eucharist", "mass-in-scripture", "real-presence", "fathers-on-the-eucharist", "what-happens-at-mass", "why-go-to-mass-on-sunday"];
for (const slug of BATCH3) ok((topic(slug)?.teaching.scripture ?? []).some((r) => r.note), `${slug}: Batch 3 topic has Scripture notes`);
const KEEP3 = {
  "what-is-the-eucharist": ["the-names", "christ-is-truly-present", "a-sacrifice", "a-meal-of-communion", "it-completes-christian-initiation"],
  "mass-in-scripture": ["old-testament-roots", "the-last-supper", "the-shape-of-the-mass", "heavens-worship"],
  "real-presence": ["jesus-is-present-to-his-church-in-many-ways", "the-blood-of-the-covenant", "the-jewish-roots", "john-6-in-context", "the-belief-and-the-word"],
  "fathers-on-the-eucharist": ["ignatius-of-antioch-about-110", "justin-martyr-about-155", "irenaeus-about-180", "augustine-early-fifth-century", "belief-and-later-terms"],
  "what-happens-at-mass": ["the-introductory-rites-gather-the-people"],
  "why-go-to-mass-on-sunday": ["sunday-is-also-a-day-of-rest"],
};
for (const [slug, ids] of Object.entries(KEEP3)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 3 is kept`); }
const RP = all("real-presence");
ok(["What changes: ", "Why Catholics believe it: ", "Substance and appearances: ", "Not a physical change: ", "Why the appearances remain: ", "Whole and entire: ", "Doctrine and explanation: ", "Believing and eating: ", "Not one word alone: ", "Who walked away, and why: ", "Medieval debates: ", "Thomas Aquinas: ", "The Reformation and Trent: ", "Other Christians: "].every((l) => RP.includes(l)), "real-presence: substance and appearances, John 6, history and other Christians are covered");
ok(/not a change that a microscope or a laboratory test could detect/.test(RP) && /A single word does not settle the question either way\./.test(RP) && /not the doctrine itself/.test(RP), "real-presence: no physical or lexical overstatement; Aquinas is not made the doctrine");
ok(/Not all Protestants, then, regard the Eucharist as merely symbolic\./.test(RP) && /do not use the word “consubstantiation,”/.test(JSON.stringify(topic("real-presence"))), "real-presence: Protestants are not treated as uniform, and Lutherans are not labelled with consubstantiation");
ok((topic("real-presence").debate?.perspectives ?? []).some((p) => p.tradition === "eastern-orthodoxy"), "real-presence: the Orthodox view is given in its own words");
const MS = all("mass-in-scripture");
ok(["How to read these passages: ", "Melchizedek and a priest for ever: ", "The Passover: ", "The Last Supper and the Passover: ", "The manna: ", "The blood of the covenant: ", "Thanksgiving sacrifice: ", "The bread of the Presence: ", "The Day of Atonement: ", "Malachi's pure offering: ", "Hebrews: once for all: ", "Paul in Corinth: "].every((l) => MS.includes(l)), "mass-in-scripture: the Old Testament foundations and the New Testament passages are covered");
ok(/None of them is presented here as a direct prediction of the Mass\./.test(MS) && /Jewish families today keep Passover/.test(MS) && /and none is settled/.test(MS), "mass-in-scripture: typology is not presented as prediction; Passover is described respectfully; John's chronology is acknowledged");
ok(/read that verse as referring to Christ's sacrifice/.test(JSON.stringify(topic("mass-in-scripture"))), "mass-in-scripture: Hebrews 13:10 is not overstated");
const FA = all("fathers-on-the-eucharist");
ok(["The Didache (late first or early second century): ", "More from Ignatius: ", "Tertullian (early third century): ", "Cyprian of Carthage (mid-third century): ", "Ambrose of Milan (late fourth century): ", "Augustine on signs: ", "Sign and reality: ", "Sacrifice in the early Church: "].every((l) => FA.includes(l)), "fathers-on-the-eucharist: the Didache, Ambrose and the figurative texts are covered");
ok(/scholars debate whether they describe the Eucharist itself/.test(FA) && /the figure of my body/.test(FA) && /it is therefore a figure/.test(FA), "fathers-on-the-eucharist: difficult and figurative evidence is addressed, not omitted");
ok(/sacrifice/.test(all("what-happens-at-mass")) && /Rites and customs: /.test(all("what-happens-at-mass")), "what-happens-at-mass: the sacrifice is named, and universal teaching is distinguished from Roman Rite practice and local custom");
ok(/The Sabbath and the Lord's Day: /.test(all("why-go-to-mass-on-sunday")) && /The Sabbath remains holy to the Jewish people\./.test(all("why-go-to-mass-on-sunday")), "why-go-to-mass-on-sunday: Sunday is explained through the Sabbath and the eighth day, respectfully");
ok(all("why-go-to-mass-on-sunday").includes("Grave matter is not the same as mortal sin. Missing Mass without a serious reason is grave matter. It is a mortal sin only when it is also done with full knowledge and deliberate consent (CCC 1857–1859)."), "why-go-to-mass-on-sunday: the pastoral paragraph on grave matter is unchanged");
ok(/What did the early Christians believe about the Eucharist\?/.test(all("what-is-the-eucharist")) && /Committed to the poor: /.test(all("what-is-the-eucharist")), "what-is-the-eucharist: the hub links to the Fathers and connects the Eucharist to charity");

// Batch 3 extension (the sacrifice of the Mass, adoration, the consecration, Oriental Orthodoxy).
// Sources: docs/evidence/ne3-batch-3.md, Part II.
for (const slug of ["mass-as-sacrifice", "eucharistic-adoration", "mass-consecration"]) ok((topic(slug)?.teaching.scripture ?? []).every((r) => r.note), `${slug}: every Scripture reference has a note`);
const KEEP3X = {
  "mass-as-sacrifice": ["once-for-all", "made-present-not-repeated", "one-victim-one-priest", "a-memorial-that-makes-present", "the-churchs-offering", "early-witness", "where-christians-differ", "a-witness-from-the-reformation"],
  "eucharistic-adoration": ["why-catholics-adore-the-eucharist", "in-scripture", "how-it-developed", "what-to-expect", "how-to-pray", "if-you-are-not-catholic"],
  "mass-consecration": ["what-the-church-believes", "christ-himself-acts", "a-sacrifice", "what-the-people-do"],
};
for (const [slug, ids] of Object.entries(KEEP3X)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before the Batch 3 extension is kept`); }
const MAS = all("mass-as-sacrifice");
ok(["What sacrifice meant: ", "Passover and covenant: ", "Not one word alone: ", "The Last Supper and the new covenant: ", "Hebrews in its own setting: ", "Christ's priesthood continues: ", "How Catholics read Hebrews: ", "Priests and the one High Priest: ", "Thanksgiving, worship and communion: ", "Other early writers: ", "The Council of Trent: "].every((l) => MAS.includes(l)), "mass-as-sacrifice: Hebrews, memorial, priesthood and the Fathers are explained");
ok(/Catholic teaching does not stand or fall with the meaning of one word\./.test(MAS) && /does not mean that the Mass wins a new forgiveness apart from the Cross/.test(MAS) && /Christ is not crucified again/.test(MAS), "mass-as-sacrifice: no lexical overstatement; no repetition of the Cross; propitiation explained");
ok((topic("mass-as-sacrifice").debate?.perspectives?.[0]?.arguments ?? []).length >= 6, "mass-as-sacrifice: the six common objections are answered");
const ADO = all("eucharistic-adoration");
ok(/Catholics do not worship bread\./.test(ADO) && /not an obligation for Catholics/.test(ADO) && /The apostolic Church had no monstrances, exposition or Benediction/.test(ADO) && /The Church promises no particular feelings or results/.test(ADO), "eucharistic-adoration: Christ, not bread; optional, not required; no anachronism; no promised outcomes");
ok(["Kinds of teaching: ", "Why the Eucharist is reserved: ", "The tabernacle: ", "The monstrance: ", "Exposition and Benediction: ", "Adoration and the Mass: ", "How Eucharistic devotion developed: "].every((l) => ADO.includes(l)), "eucharistic-adoration: doctrine, law, liturgy and devotion are distinguished");
const CON = all("mass-consecration");
ok(/This page does not try to settle the moment of the change in every tradition/.test(CON) && /Addai and Mari: /.test(CON) && /Not a magic formula: /.test(CON) && /What the people do: kneel/.test(CON), "mass-consecration: Eastern traditions are not forced into Latin terms; the practical guidance is kept");
const OO = C.traditions.find((t) => t.slug === "oriental-orthodoxy");
ok(Boolean(OO?.overview?.length) && ["Armenian", "Coptic", "Ethiopian", "Eritrean", "Syriac", "Malankara"].every((c) => OO.overview.join(" ").includes(c)), "oriental-orthodoxy: the tradition page exists and names all six Churches");
ok(/They reject the label “Monophysite” as inaccurate/.test(OO.overview.join(" ")) && /have not restored full communion/.test(OO.overview.join(" ")) && /distinct from the Eastern Orthodox Churches/.test(OO.overview.join(" ")), "oriental-orthodoxy: no Monophysite label, no claim of full communion, not confused with Eastern Orthodoxy");
ok(!/spotless Victim but also learn to offer themselves/.test(site), "GIRM 79 is quoted in the USCCB edition the site cites");

// Batch 4 (the Church and the papacy). Sources: docs/evidence/ne3-batch-4.md.
// The abuse material (owner-authorized reorganization, NE3 Batch 4 final checkpoint). The four original paragraphs of
// "What is the Church?" on the abuse crisis, accountability, help and reporting, and the Church's holiness and its
// members' conduct, as they were at beca4e3, now open the dedicated page word for word, with "If you have been harmed"
// first and shown open. The overview keeps its presentation (no `core`, no Scripture notes), keeps every old anchor
// and "The Church's claims and its members' conduct" word for word, and links to the dedicated page where it is
// always visible (checked in the built pages below).
const { createHash } = await import("node:crypto");
const sha = (t) => createHash("sha256").update(t).digest("hex");
const ORIGINAL = { crisis: "4f66d96046dc25ee795a3d10aacff5cb86b97f4de1911db1c05f7eded09f2ee3", accountability: "59a2dde2fcf4dcccba0fcd3cdc710591be0fe8676951de8ea4c5631877351d40", harmed: "4477fe7cf53bfef41c120c7723740632e34f5948dc13871de78c44a2f1962535", claims: "02be898a73f72a3c789fc63206522987f3bf8a158cfe9d1d873e5791c4c7cb5b" };
const REPORTING = ["usccb-how-to-report-abuse", "usccb-victim-assistance", "catholic-bishop-abuse-reporting"];
const abuse = topic("abuse-crisis");
const church = topic("what-is-the-church");
ok(abuse && JSON.stringify((abuse.explanation ?? []).slice(0, 4).map(sha)) === JSON.stringify([ORIGINAL.harmed, ORIGINAL.crisis, ORIGINAL.accountability, ORIGINAL.claims]), "abuse-crisis: the four original abuse paragraphs open the page word for word, help and reporting first");
ok(abuse?.core === 1 && !abuse.support, "abuse-crisis: \"If you have been harmed\" is shown open, not only under Learn more");
ok(REPORTING.every((id) => (abuse?.resources ?? []).includes(id)) && ["vos-estis-lux-mundi", "letter-to-the-people-of-god"].every((id) => abuse.teaching.documents.includes(id)), "abuse-crisis: the reporting resources and documents are kept");
ok(/If you have been harmed, or someone is in danger, start with the first paragraph below/.test(abuse?.summary ?? ""), "abuse-crisis: the short answer points to help first");
ok(church.core === undefined && !(church.teaching.scripture ?? []).some((r) => r.note), "what-is-the-church: presentation unchanged (no core, no Scripture notes)");
ok((church.explanation ?? []).map(sha).includes(ORIGINAL.claims), "what-is-the-church: \"The Church's claims and its members' conduct\" is kept word for word");
ok(REPORTING.every((id) => (church.resources ?? []).includes(id)) && ["vos-estis-lux-mundi", "letter-to-the-people-of-god"].every((id) => church.teaching.documents.includes(id)), "what-is-the-church: the reporting resources and documents are kept");
ok(church.related[0] === "abuse-crisis" && (topic("marks-of-the-church").related ?? []).includes("abuse-crisis"), "the dedicated page is the first related topic of the overview and is linked from the marks page");
ok(/is the first thing on “How should Catholics respond to the Church's abuse scandals\?”/.test(all("what-is-the-church")) && /Justice for survivors, accountability and lasting reform are owed/.test(all("what-is-the-church")) && /That belief is no excuse for abuse or for protecting abusers/.test(all("what-is-the-church")), "what-is-the-church: sin, failure, justice and accountability are acknowledged, and help is one step away");
ok(C.topics.length && (await import(`${R}/content/topics/index.ts`)).commonArguments.flatMap((g) => g.items).some((x) => x.slug === "abuse-crisis"), "Apologetics: the cover-up objection leads to the dedicated page");
const BATCH4 = ["marks-of-the-church", "what-does-catholic-mean", "what-is-the-magisterium", "apostolic-succession", "peter-the-rock", "papal-infallibility"];
for (const slug of BATCH4) ok((topic(slug)?.teaching.scripture ?? []).every((r) => r.note), `${slug}: every Scripture reference has a note`);
const KEEP4 = {
  "what-is-the-church": ["the-abuse-crisis", "accountability-and-repentance", "if-you-have-been-harmed", "the-churchs-claims-and-its-members-conduct", "a-personal-relationship-and-the-church"],
  "what-is-the-magisterium": ["who", "a-servant-of-the-word", "why", "different-levels", "scripture-tradition-magisterium"],
  "apostolic-succession": ["in-the-new-testament", "why-it-matters", "early-witnesses", "succession-and-teaching-go-together", "registers-of-bishops"],
  "peter-the-rock": ["the-key-passages", "the-keys", "what-is-explicit-and-what-is-inferred", "peter-among-the-apostles", "successors", "the-orthodox-view"],
  "papal-infallibility": ["the-definition", "what-it-is-not", "part-of-a-larger-gift", "examples", "scripture", "other-christians"],
};
for (const [slug, ids] of Object.entries(KEEP4)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 4 is kept`); }
for (const slug of ["what-does-catholic-mean", "what-is-the-magisterium", "apostolic-succession", "peter-the-rock", "papal-infallibility"]) ok(topic(slug).core === C.topics.find((t) => t.slug === slug).core && [4, 3, 2, 2, 2][["what-does-catholic-mean", "what-is-the-magisterium", "apostolic-succession", "peter-the-rock", "papal-infallibility"].indexOf(slug)] === topic(slug).core, `${slug}: the paragraphs shown open before Batch 4 stay open`);
const CH = all("what-is-the-church");
ok(["The assembly at Sinai: ", "Moses shares his authority: ", "Priests, kings and the Twelve: ", "The Church and the Kingdom: ", "What Jesus gave his community: ", "Body, people, temple and bride: ", "Visible and spiritual: ", "Is the true Church invisible: ", "Why the Catholic Church: ", "Living in the Church: "].every((l) => CH.includes(l)), "what-is-the-church: Israel, the Kingdom, the images, the visible Church and the Catholic claim are covered");
ok(/not a people that replaces Israel/.test(CH) && /a pattern, not a proof/.test(CH) && /are not simply the same thing/.test(CH), "what-is-the-church: Israel is not replaced; Old Testament patterns are not proofs; Church and Kingdom are distinguished");
const MK = all("marks-of-the-church");
ok(["One: ", "Division without denial: ", "Subsists in: ", "Holy: ", "Holiness and sin: ", "Catholic: ", "Apostolic: ", "Why the four belong together: ", "How other Christians read the Creed: ", "Living the marks: "].every((l) => MK.includes(l)), "marks-of-the-church: each mark, the divisions, subsists in, the other Christians and the four together are covered");
ok(/does not deny that other Christians believe in Christ/.test(MK) && /never excuses them/.test(MK) && /How should Catholics respond to the Church's abuse scandals\?/.test(MK) && /the Church does not teach that Israel has been discarded/.test(MK), "marks-of-the-church: faith outside the Church is acknowledged; abuse is not minimized and points to the overview; Israel is respected");
ok(/Ignatius in context: /.test(all("what-does-catholic-mean")) && /not using the name of a denomination/.test(all("what-does-catholic-mean")), "what-does-catholic-mean: Ignatius is read in context, and the term is distinguished from the name");
const MG = all("what-is-the-magisterium");
ok(["Extraordinary and ordinary: ", "Three kinds of response: ", "Prudential judgment: ", "Limits: ", "In the early Church: "].every((l) => MG.includes(l)) && /might not be free from all deficiencies/.test(MG), "what-is-the-magisterium: levels of teaching, prudential judgment and limits are explained");
const AS = all("apostolic-succession");
ok(["Apostles and successors: ", "Matthias: ", "Presbyters and overseers: ", "Timothy and Titus: ", "One bishop in each church: ", "More than a chain of ordinations: ", "How Christians differ: "].every((l) => AS.includes(l)) && /describe the same people/.test(AS) && /this page makes none/.test(AS), "apostolic-succession: fluid terms, the unique apostles, more than ordinations, other Christians, no new validity judgments");
ok(!/threefold ministry was recognized in the early second century/.test(JSON.stringify(topic("apostolic-succession"))), "apostolic-succession: the unsourced claim about the threefold ministry is replaced by the evidence of Ignatius");
ok(!/Most historians accept|Many interpreters, Protestant as well as Catholic|No early tradition places|no early tradition places|no longer takes part/.test(JSON.stringify(topic("peter-the-rock"))) && !/the day before his death|late in his reign/.test(JSON.stringify(topic("papal-infallibility"))) && !/regard the historic episcopate as part of the Church's order/.test(all("apostolic-succession")), "Batch 4 checkpoint: the unsupported generalisations are replaced");
ok(/begun in 1939/.test(all("peter-the-rock")) && /At Chieti \(2016\) every Orthodox Church except the Patriarchate of Bulgaria/.test(all("peter-the-rock")) && /winter of 1331–32/.test(all("papal-infallibility")) && /Porvoo/.test(all("apostolic-succession")) && /Chicago–Lambeth Quadrilateral/.test(all("apostolic-succession")), "Batch 4 checkpoint: the verified wording is in place");
const PR = all("peter-the-rock");
ok(["Isaiah 22 in its setting: ", "Jewish readings: ", "From Isaiah to Matthew: ", "Rock in Aramaic and Greek: ", "Peter's failures: ", "Peter in Acts: ", "Peter in Rome: ", "The excavations: ", "A cumulative case: ", "Rome in the first centuries: ", "Cyprian and Stephen: ", "Leo and Chalcedon: ", "Gregory and the universal bishop: ", "The second millennium: ", "Evidence, exercise, interpretation, definition: ", "Terms that matter: ", "Dialogue documents: ", "Other ancient Churches: "].every((l) => PR.includes(l)), "peter-the-rock: Isaiah 22, Peter in Rome, the early testimony, the history and the dialogues are covered");
ok(/not a prediction of the papacy/.test(PR) && /does not settle the question of the papacy either way/.test(PR) && /They are not binding doctrine for either side/.test(PR) && /was not exercised in the same way in every century/.test(PR), "peter-the-rock: no prophecy of the papacy, no word-study proof, dialogue texts are not doctrine, no uniform exercise claimed");
ok((topic("peter-the-rock").debate?.perspectives.find((p) => p.tradition === "protestantism")?.arguments ?? []).length >= 10, "peter-the-rock: the common Protestant objections are answered");
const PI = all("papal-infallibility");
ok(["The conditions: ", "Not impeccability: ", "Common misunderstandings: ", "Honorius: ", "How Catholics answer the case of Honorius: ", "John XXII: ", "Liberius: ", "Teaching and explanation: "].every((l) => PI.includes(l)) && /These explanations are theological arguments, not definitions of the Church\./.test(PI), "papal-infallibility: conditions, misconceptions and the hard cases, with apologetic explanation kept distinct");
ok(!/reliance on Rome to settle disputes/.test(JSON.stringify(topic("papal-infallibility"))), "papal-infallibility: the uncited claim about reliance on Rome is replaced by cited examples");

// Batch 5 (Sacred Scripture and Tradition). Sources: docs/evidence/ne3-batch-5.md.
const BATCH5 = ["inerrancy", "inspiration-of-scripture", "how-to-read-the-bible", "what-is-the-bible", "what-is-sacred-tradition", "sola-scriptura", "salvation-history"];
for (const slug of BATCH5) ok((topic(slug)?.teaching.scripture ?? []).every((r) => r.note), `${slug}: every Scripture reference has a note`);
const KEEP5 = {
  "what-is-sacred-tradition": ["one-source-two-ways-of-handing-it-on", "early-witnesses", "where-other-christians-differ"],
  "sola-scriptura": ["common-ground", "the-canon-question", "faith-before-the-new-testament-was-complete", "the-churchs-role", "reading-2-timothy-3-in-context", "the-bereans"],
  "what-is-the-bible": ["gods-word-in-human-words", "two-testaments", "the-gospels", "scripture-and-tradition", "for-everyone"],
  "inspiration-of-scripture": ["god-and-human-authors-together", "not-dictation", "in-scripture-itself", "without-error", "living-and-active", "apparent-errors-and-contradictions"],
  "how-to-read-the-bible": ["the-human-authors-meaning", "three-guides-from-the-church", "the-senses-of-scripture", "not-alone", "pray-it"],
  "salvation-history": ["creation-and-the-fall", "covenants", "the-prophets-and-a-new-covenant", "jesus-christ", "death-resurrection-pentecost-and-the-church", "the-end-of-the-story", "how-the-testaments-fit-together", "where-salvation-fits"],
  "catholic-bible-books": ["what-catholics-believe", "early-witnesses", "the-early-doubts-honestly-told", "where-protestants-differ", "why-it-matters", "before-trent"],
};
for (const [slug, ids] of Object.entries(KEEP5)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 5 is kept`); }
for (const [slug, core] of [["what-is-sacred-tradition", 2], ["sola-scriptura", 2], ["what-is-the-bible", 2], ["inspiration-of-scripture", 3], ["how-to-read-the-bible", 2], ["salvation-history", 2], ["inerrancy", 2]]) ok(topic(slug)?.core === core, `${slug}: ${core} paragraphs shown open`);
const IN = all("inerrancy");
ok(topic("inerrancy")?.category === "bible" && topic("inerrancy")?.question === "Can the Bible contain errors?", "inerrancy: the authorized topic exists in the Bible category");
ok(["What the Church teaches: ", "Why the kind of writing matters: ", "The wording of Dei Verbum 11: ", "How far it reaches: ", "Not dictation: ", "Science and nature: ", "History and the Gospels: ", "Kinds of writing: ", "Hard passages: ", "Copies and translations: ", "Other Christians: "].every((l) => IN.includes(l)), "inerrancy: teaching, genre, the wording of Dei Verbum 11, dictation, science, history, genre, hard passages and other Christians are covered");
ok(/not an official declaration of the Church's Magisterium/.test(IN) && /remains a theological discussion/.test(IN) && /This is the Church's doctrine/.test(IN), "inerrancy: doctrine is distinguished from a study document and from theological discussion");
const HR = all("how-to-read-the-bible");
ok(["The literal sense is not literalism: ", "One event, four senses: ", "Responsible, not arbitrary: ", "Scholarship and faith: ", "Few verses are defined: ", "Reading the Old Testament: ", "With the Church's prayer: "].every((l) => HR.includes(l)) && /indispensable method/.test(HR) && /a possible one/.test(HR), "how-to-read-the-bible: literal sense, senses, scholarship, defined texts and the Jewish reading are covered");
const WB = all("what-is-the-bible");
ok(["A library of many kinds: ", "The Old Testament in its own right: ", "Scripture in Israel's life: ", "In the liturgy and in prayer: ", "What the canon is: ", "How Israel's Scriptures were gathered: ", "How the New Testament was recognized: ", "Councils and popes: ", "Not Nicaea: ", "Canons today: "].every((l) => WB.includes(l)), "what-is-the-bible: genres, Israel, liturgy and the history of the canon are covered");
ok(/no evidence at all/.test(WB) && /not ecumenical councils/.test(WB) && /None of its twenty canons/.test(WB) && /Peshitta/.test(WB) && /First Book of Enoch/.test(WB) && /never been revoked/.test(WB), "what-is-the-bible: no Jamnia or Nicaea myth, regional councils labelled, canons not uniform, the Old Covenant not revoked");
ok(!/Septuagint, which contained these books/.test(JSON.stringify(topic("catholic-bible-books"))), "catholic-bible-books: the unhedged claim about the Septuagint's contents is replaced");
const TR = all("what-is-sacred-tradition");
ok(["In the Old Testament: ", "Handing on, in the New Testament: ", "Jesus and the tradition of the elders: ", "Not every old practice is apostolic: ", "In the early Church: ", "Evidence Protestants cite: ", "Scripture, Tradition and the Magisterium: ", "How doctrine develops: ", "Development or invention: ", "Other traditions: "].every((l) => TR.includes(l)), "what-is-sacred-tradition: Israel, the New Testament, Mark 7, traditions, the Fathers, the Magisterium and development are covered");
ok(/not the same thing as the apostolic Tradition/.test(TR) && /not defined Church teaching/.test(TR) && /not a source of new revelation/.test(TR) && /Papias had misunderstood/.test(TR), "what-is-sacred-tradition: Jewish tradition is not equated with apostolic Tradition; Newman is theology; the Magisterium is not a source; difficult evidence is included");
const SS = all("sola-scriptura");
ok(["What the Reformers meant: ", "Sola, not solo: ", "Scripture's own claims: ", "Inspiration and authority: ", "Who interprets: ", "Tradition and the word: "].every((l) => SS.includes(l)) && /not something one verse settles/.test(SS), "sola-scriptura: the confessions, sola and solo, and the main questions are covered, with no single-verse proof");
ok(["protestantism", "eastern-orthodoxy"].every((x) => (topic("sola-scriptura").debate?.perspectives ?? []).some((p) => p.tradition === x)) && ["westminster-confession", "formula-of-concord", "anglican-articles-of-religion", "second-london-confession", "baptist-faith-message"].every((id) => topic("sola-scriptura").debate.perspectives[0].sources.includes(id)), "sola-scriptura: Protestant confessions and the Orthodox view are cited from their own sources");
const SH = all("salvation-history");
ok(["Israel's worship remembers: ", "The prophets and the wisdom books: ", "Figures of Christ, sorted: ", "Not a story of replacement: "].every((l) => SH.includes(l)) && /Explicit in the New Testament/.test(SH) && /Traditional readings developed later/.test(SH), "salvation-history: liturgy, prophets, wisdom, labelled typology and no replacement theology");

// Batch 6 (Salvation and Grace). Sources: docs/evidence/ne3-batch-6.md. "What is sin?" stays on the KEEP list (no
// `core`, no Scripture notes); only theological paragraphs were added there, under pastoral review.
const BATCH6 = ["how-are-we-saved", "what-is-grace", "faith-and-works", "original-sin", "salvation-of-non-christians"];
for (const slug of BATCH6) ok((topic(slug)?.teaching.scripture ?? []).every((r) => r.note), `${slug}: every Scripture reference has a note`);
const KEEP6 = {
  "how-are-we-saved": ["gods-initiative", "through-christ", "more-than-a-verdict", "a-response-of-love", "where-protestants-differ-among-themselves", "reading-the-key-passages", "confidence-without-presumption"],
  "what-is-grace": ["gods-own-life", "kinds-of-grace", "always-first", "the-state-of-grace", "merit-is-grace-too"],
  "faith-and-works": ["not-by-works", "faith-working-through-love", "paul-and-james", "what-trent-condemned", "growth-and-merit", "common-ground", "an-early-witness"],
  "original-sin": ["the-first-sin", "passed-on-to-all", "not-personal-guilt", "the-remedy", "settled-teaching-and-open-questions", "the-beginning", "what-genesis-teaches", "adam-and-christ", "contracted-not-committed", "effects-of-the-fall"],
  "salvation-of-non-christians": ["all-salvation-comes-through-christ", "those-who-do-not-know", "still-by-grace", "mission-remains"],
  "what-is-sin": ["what-sin-is", "against-god", "kinds-of-sin", "sin-is-never-only-private", "mercy"],
};
for (const [slug, ids] of Object.entries(KEEP6)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 6 is kept`); }
for (const [slug, core] of [["how-are-we-saved", 5], ["what-is-grace", 3], ["faith-and-works", 2], ["original-sin", 4], ["salvation-of-non-christians", 3]]) ok(topic(slug)?.core === core, `${slug}: ${core} paragraphs shown open`);
ok(/^The heart of the Gospel: salvation begins with God's love/.test(topic("how-are-we-saved")?.explanation[0] ?? ""), "how-are-we-saved: the Gospel of God's love comes first and is shown open");
const HS = all("how-are-we-saved");
ok(["Why we need saving: ", "Prepared in Israel: ", "Promises of a new heart: ", "How the New Testament reads them: ", "What Christ did: ", "Many images, one mystery: ", "Through the sacraments: ", "Assurance and the traditions: ", "Promises and warnings together: ", "Hope, presumption and despair: ", "Eternal life: ", "For your life: "].every((l) => HS.includes(l)), "how-are-we-saved: Israel, Christ, the images of salvation, the sacraments, assurance, hope and eternal life are covered");
ok(/not a religion of earning God's favor/.test(HS) && /has never been revoked/.test(HS) && /traditional typology/.test(HS) && /the Father and the Son are never set against each other/.test(HS) && /not magic/.test(HS), "how-are-we-saved: no caricature of Israel; layers of reading distinguished; Father and Son not opposed; sacraments not mechanical");
ok(/does not say whether any particular person is saved/.test(HS) && /If examining your conscience makes you anxious/.test(HS) && /are no measure of God's love/.test(HS), "how-are-we-saved: no judgment of individuals; the existing scrupulosity guidance is pointed to; suffering is not a sign of lacking grace");
const GR = all("what-is-grace");
ok(["Grace in Scripture: ", "Not a thing or a currency: ", "Cooperation, not competition: ", "Sharing in God's life: ", "Augustine and Pelagius: ", "Orange and the beginning of faith: ", "Freedom and predestination: ", "Two schools, one faith: "].every((l) => GR.includes(l)), "what-is-grace: Scripture, cooperation, deification, Pelagius, Orange, predestination and the schools are covered");
ok(/not by nature, but by the gift of grace/.test(GR) && /God predestines no one to go to hell/.test(GR) && /not doctrines Catholics must hold/.test(GR) && /not an independent contribution/.test(GR) && /a regional synod at Orange/.test(GR), "what-is-grace: theosis is not becoming God by nature; no predestination to hell; schools are not doctrine; cooperation is not a rival contribution; Orange is labelled regional");
ok(["protestantism", "eastern-orthodoxy"].every((x) => (topic("what-is-grace").debate?.perspectives ?? []).some((p) => p.tradition === x)) && ["westminster-confession", "formula-of-concord-ep11", "methodist-articles-of-religion"].every((id) => topic("what-is-grace").debate.perspectives[0].sources.includes(id)), "what-is-grace: Reformed, Lutheran, Methodist and Orthodox views are cited from their own sources");
const FW = all("faith-and-works");
ok(["The Protestant reading, stated fairly: ", "Works of the law: ", "Reading James in context: ", "Reading Ephesians 2 whole: ", "Merit rightly understood: ", "Judgment and works: "].every((l) => FW.includes(l)), "faith-and-works: the Protestant reading first, the works of the law, James, Ephesians 2, merit and judgment are covered");
ok(/do not answer by claiming that Paul rejected only circumcision and food laws/.test(FW) && /James is not teaching salvation apart from grace/.test(FW) && /He is crowning His own gifts, not your deservings/.test(FW) && /not a scale on which good deeds are weighed/.test(FW), "faith-and-works: no 'ceremonial works only' argument; James read with grace; Augustine quoted accurately; merit is not transactional");
ok(["anglican-articles-of-religion", "methodist-articles-of-religion", "formula-of-concord-ep3"].every((id) => topic("faith-and-works").debate?.perspectives[0].sources.includes(id)), "faith-and-works: Anglican, Methodist and Lutheran texts are cited in their own words");
const OS = all("original-sin");
ok(["Made good first: ", "Reading Genesis 3: ", "Doctrine and interpretation: ", "How Christians differ: "].every((l) => OS.includes(l)) && /has not been totally corrupted/.test(OS) && /does not imply that the act of conception is sinful/.test(JSON.stringify(topic("original-sin").teaching.scripture)) && /remains a question for theologians/.test(OS), "original-sin: goodness and dignity kept, no personal guilt of infants, doctrine distinguished from interpretation, other Christians from their sources");
const NC = all("salvation-of-non-christians");
ok(["Where the saying comes from: ", "Strong medieval statements: ", "Invincible ignorance: ", "The Second Vatican Council: ", "Other Christians: ", "Holding both truths: "].every((l) => NC.includes(l)), "salvation-of-non-christians: the history of the saying, from Cyprian to Dominus Iesus, is covered");
ok(/does not pronounce on any individual's eternal destiny/.test(NC) && /Membership guarantees nothing by itself/.test(NC) && /non-Catholics are not all condemned/.test(NC) && /religions are not all equal/.test(NC) && /does not hide them/.test(NC), "salvation-of-non-christians: no individual judgments; membership guarantees nothing; not all condemned; not all equal; hard texts not hidden");
const SN = all("what-is-sin");
ok(topic("what-is-sin").core === undefined && !(topic("what-is-sin").teaching.scripture ?? []).some((r) => r.note) && ["In the light of God's love: ", "David and Nathan: ", "Grace greater than sin: "].every((l) => SN.includes(l)), "what-is-sin: presentation unchanged; only theological paragraphs added");
ok(!/grave matter/i.test(JSON.stringify(topic("what-is-sin").explanation.slice(-1))) && !/mortal sin/i.test(SN.slice(SN.indexOf("In the light of God's love: "), SN.indexOf("In the light of God's love: ") + 600)), "what-is-sin: the new paragraphs deepen theology and hope, not lists of grave matter");

// NE3 Batch 7 (the Blessed Virgin Mary, with the history and meaning of the Rosary): docs/evidence/ne3-batch-7.md.
// The Marian snapshot (check:saints) keeps every earlier Marian paragraph word for word; here only what Batch 7 added.
const BATCH7 = ["who-is-mary", "why-honor-mary", "mother-of-god", "immaculate-conception", "perpetual-virginity", "assumption", "praying-to-saints", "the-rosary"];
for (const slug of BATCH7) ok((topic(slug)?.teaching.scripture ?? []).every((r) => r.note), `${slug}: every Scripture reference has a note`);
const KEEP7 = {
  "who-is-mary": ["in-the-gospels", "what-the-church-teaches-about-her", "model-and-mother", "two-early-explanations", "the-assumption"],
  "why-honor-mary": ["honor-not-adoration", "why-honor-her", "praying-with-mary", "she-points-to-jesus", "queen-of-heaven", "other-christians"],
  "mother-of-god": ["a-title-about-jesus", "not-the-source-of-god", "why-it-was-defined", "mothers-bear-persons", "before-ephesus"],
  "immaculate-conception": ["the-definition", "mary-needed-a-savior", "why", "not-the-virgin-birth", "east-and-west", "the-new-eve", "the-ark-of-the-covenant", "what-typology-shows-and-what-it-does-not", "a-debated-doctrine-that-developed"],
  "praying-to-saints": ["asking-for-prayer", "why-the-saints-can-pray-for-us", "imitation-and-friendship", "what-it-is-not", "more-from-scripture-and-the-early-church"],
  "the-rosary": ["the-mysteries", "which-day", "contemplation-not-mere-repetition", "local-customs", "devotions-like-this-are-recommended-not-required"],
  "hail-mary": ["the-traditional-text", "from-scripture", "mother-of-god", "pray-for-us-sinners", "centered-on-christ"],
};
for (const [slug, ids] of Object.entries(KEEP7)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: an anchor from before Batch 7 is kept`); }
for (const [slug, core] of [["who-is-mary", 3], ["why-honor-mary", 2], ["mother-of-god", 2], ["immaculate-conception", 3], ["praying-to-saints", 2], ["perpetual-virginity", 2], ["assumption", 2]]) ok(topic(slug)?.core === core, `${slug}: ${core} paragraphs shown open`);
ok(topic("the-rosary")?.core === undefined && topic("hail-mary")?.core === undefined && /^How to pray it/.test(topic("the-rosary").explanation[0]), "the-rosary and hail-mary: presentation unchanged; the how-to comes first");
// The two authorized topics.
ok(topic("perpetual-virginity")?.category === "mary-and-the-saints" && topic("perpetual-virginity")?.question === "Was Mary always a virgin?", "perpetual-virginity: the authorized topic exists among the Marian topics");
ok(topic("assumption")?.category === "mary-and-the-saints" && topic("assumption")?.question === "What is the Assumption?", "assumption: the authorized topic exists among the Marian topics");
const PV7 = all("perpetual-virginity");
ok(["What the Church teaches: ", "Not a judgment on marriage: ", "The brothers and sisters of Jesus: ", "Three ancient explanations: ", "Until and firstborn: ", "Mother and disciple at the cross: ", "Honest about the evidence: ", "Early witnesses: "].every((l) => PV7.includes(l)), "perpetual-virginity: the brothers, “until,” “firstborn,” John 19, the evidence and the early witnesses are covered");
ok(/no argument from language settles the question/.test(PV7) && /does not imply that married intimacy is impure or sinful/.test(PV7) && /an inference, not a proof/.test(PV7) && /has not defined which explanation/.test(PV7) && /Tertullian wrote that Mary was a virgin as regards a husband but not as regards childbirth/.test(PV7), "perpetual-virginity: no single linguistic proof; marriage not disparaged; inferences labelled; evidence that does not fit is shown");
const AS7 = all("assumption");
ok(["What was defined: ", "Whether Mary died: ", "What Scripture says and does not say: ", "The early record: ", "Legends and the faith: ", "The feast in East and West: ", "Tombs and relics: "].every((l) => AS7.includes(l)), "assumption: the definition, death, Scripture, the early record, the apocrypha, the liturgy and relics are covered");
ok(/having completed the course of her earthly life/.test(AS7) && /Catholics may hold either view/.test(AS7) && /Scripture does not narrate the Assumption/.test(AS7) && /Their details are legendary/.test(AS7) && /neither a tomb nor the absence of relics can prove it/.test(AS7) && /“rather free”/.test(AS7), "assumption: death left open; Scripture's silence, the legends and the limits of relics stated; texts not presented as proofs");
ok(["protestantism", "eastern-orthodoxy"].every((x) => (topic("assumption").debate?.perspectives ?? []).some((p) => p.tradition === x)), "assumption: Protestant and Orthodox views are set out");
// Biblical setting, typology and the Jewish reading.
const WM7 = all("who-is-mary");
ok(["A woman of Israel: ", "What Scripture tells us, and what it does not: ", "A disciple, not a passive instrument: ", "Reading the Old Testament with Mary in view: ", "The woman and her offspring: ", "A virgin shall conceive: ", "Daughter of Zion: ", "The woman clothed with the sun: "].every((l) => WM7.includes(l)), "who-is-mary: Mary in Israel, Scripture's limits, discipleship and the Old Testament readings are covered");
ok(/are not historical record/.test(WM7) && /not facts/.test(WM7) && /does not by itself specify virginity/.test(WM7) && /“a possible one”/.test(WM7) && /not a replacement for it/.test(WM7) && /not on the Vulgate's pronoun/.test(WM7), "who-is-mary: legend and estimate labelled; 'almah and parthenos explained; the Jewish reading respected; no replacement theology");
// Mater Populi Fidelis (2025) and the titles.
const WH7 = all("why-honor-mary");
ok(/“it is always inappropriate to use the title ‘Co-redemptrix’ to define Mary's cooperation,”/.test(WH7) && /“special prudence”/.test(WH7) && /only in a subordinate sense/.test(WH7) && /not a priestly mediation/.test(WH7) && /Mary, the first of the redeemed, could not have been the mediatrix of the grace she herself received/.test(WH7), "why-honor-mary: Co-redemptrix, Mediatrix and Mediatrix of All Graces follow Mater Populi Fidelis");
const titles = (topic("why-honor-mary").debate?.perspectives ?? []).flatMap((p) => p.arguments).find((a) => /Mediatrix/.test(a.claim));
ok(titles && /Mater Populi Fidelis 22, 24–25/.test(titles.response) && !/^The Church uses these titles but/.test(titles.response), "why-honor-mary: the debate answer on Mary's titles is corrected to Mater Populi Fidelis");
ok(C.topics.filter((t) => /Co-?redemptrix/i.test(JSON.stringify(t))).every((t) => t.slug === "why-honor-mary"), "no topic but why-honor-mary names the title Co-redemptrix, and that one explains why it is not used");
ok(/do not become objects of faith/.test(WH7) && /no Catholic is required to believe an apparition/.test(WH7) && /does not rest|not a review of particular prayers/.test(WH7), "why-honor-mary: apparitions are not required belief (CCC 67; 2024 Norms); the note is not presented as a review of prayers");
// The divine motherhood, the Immaculate Conception and intercession.
const MG7 = all("mother-of-god");
ok(/“recognize the legitimacy and rightness of these expressions of the same faith”/.test(MG7) && /Its date is disputed/.test(MG7) && /cannot be relied on as evidence from before Ephesus/.test(MG7) && /Historians still debate how far Nestorius himself held/.test(MG7), "mother-of-god: the Assyrian Church is not called Nestorian; Sub tuum's date is uncertain; Nestorius treated fairly");
const IC7 = all("immaculate-conception");
ok(/The word does not by itself prove the dogma/.test(IC7) && /He was speaking of personal sins/.test(IC7) && /“since up to this time there has been no decision/.test(IC7), "immaculate-conception: kecharitōmenē not a proof; Augustine in context; the debate before 1854 stated");
const PS7 = all("praying-to-saints");
ok(/not all-knowing or present everywhere/.test(PS7) && /such explanations are theology, not doctrine/.test(PS7) && /does not say that these witnesses pray for us/.test(PS7) && /Jesus is reluctant or distant/.test(PS7), "praying-to-saints: no omniscience; speculation is not doctrine; Hebrews 12 not overstated; Jesus is not reluctant");
// The Rosary amendment: history behind the teaching page, kept apart from the praying.
const RO7 = all("the-rosary");
ok(["History at a glance: ", "Rooted in Scripture: ", "Why each part is there: ", "Centered on Christ: ", "Counting prayers: ", "The psalter of the unlettered: ", "The Hail Mary grows: ", "Meditating on the mysteries: ", "Saint Dominic and the tradition: ", "Alan de la Roche and the confraternities: ", "Lepanto and the feast: ", "Leo XIII and the modern Rosary: ", "Paul VI and John Paul II: ", "The Rosary today: ", "No guarantees: ", "A later development: ", "Not instead of Jesus: "].every((l) => RO7.includes(l)), "the-rosary: its history, structure, meaning and the common objections are covered");
ok(/was not given all at once/.test(RO7) && /“are not to be regarded as historical/.test(RO7) && /Catholics are free to weigh the historical question/.test(RO7) && /are not Church teaching/.test(RO7) && /the apostles did not pray the Rosary/.test(RO7) && /not hostility toward any people/.test(RO7), "the-rosary: not presented as fully formed in the thirteenth century; tradition and history kept apart; no guarantees; no hostility");
ok(/Its history and its place in the Rosary/.test(all("hail-mary")), "hail-mary: its history is told and linked");

// Batch 8 (Confession and Reconciliation). Sources: docs/evidence/ne3-batch-8.md. The Confession and sin pages stay
// on the KEEP list (no `core`, no Scripture notes) until qualified pastoral review; only paragraphs were added. The
// snapshot (docs/evidence/confession-snapshot.json, from 1c78465) protects what was there: the two model pages are
// unchanged in every field, and the other three keep their summary, every earlier paragraph in order, their Scripture
// passages, Catechism references, documents, resources and related topics.
const snap8 = JSON.parse(readFileSync(`${R}/docs/evidence/confession-snapshot.json`, "utf8")).topics;
for (const [slug, was] of Object.entries(snap8)) {
  const t = topic(slug);
  const now = { summary: t.summary, explanation: t.explanation, scripture: t.teaching.scripture.map((r) => r.passage), catechism: t.teaching.catechism.map((r) => r.paragraphs), documents: t.teaching.documents ?? [], resources: t.resources, related: t.related, debate: t.debate ? JSON.stringify(t.debate) : null };
  ok(KEEP.includes(slug) && t.core === undefined && (t.teaching.scripture ?? []).every((r) => r.note === undefined), `${slug}: stays on the pastoral KEEP list (no core, no Scripture notes)`);
  if (["how-to-go-to-confession", "returning-after-mortal-sin"].includes(slug)) { ok(JSON.stringify(now) === JSON.stringify(was), `${slug}: the model page is unchanged`); continue; }
  ok(now.summary === was.summary, `${slug}: the summary is unchanged`);
  let i = 0; for (const para of now.explanation) if (para === was.explanation[i]) i++;
  ok(i === was.explanation.length, `${slug}: every earlier paragraph is kept word for word and in order`);
  for (const k of ["scripture", "catechism", "documents", "resources", "related"]) ok(was[k].every((x) => now[k].includes(x)), `${slug}: earlier ${k} kept`);
}
const CF8 = topic("confession").explanation.join(" "), WC8 = topic("why-confess-to-a-priest").explanation.join(" "), MV8 = topic("mortal-and-venial-sin").explanation.join(" ");
ok(/^God's mercy comes first: /.test(topic("confession").explanation[0]) && /No one has to become perfect before coming back/.test(CF8), "confession: God's mercy comes first, with no demand of perfection");
const L8 = { "confession": ["gods-mercy-comes-first", "sin-and-reconciliation", "mercy-in-the-gospels", "confessing-sin-in-the-law", "the-day-of-atonement", "david-and-nathan", "the-prophets-call", "mercy-in-israel-then-and-now", "from-israel-to-the-church", "contrition", "absolution", "penance-does-not-buy-forgiveness", "history-at-a-glance", "the-didache", "public-penance-was-not-public-confession", "the-fourth-lateran-council-1215", "the-council-of-trent-1551", "today", "the-seal-explained", "the-seal-and-abuse"], "why-confess-to-a-priest": ["ask-god-directly-always", "reading-mark-2-closely", "john-20-in-context", "binding-and-loosing", "james-and-john", "why-say-sins-aloud", "is-it-explicit-in-scripture", "did-it-exist-before-the-middle-ages", "other-christians"], "mortal-and-venial-sin": ["how-the-distinction-developed"] };
for (const [slug, ids] of Object.entries(L8)) { const have = E.explanationAnchors(topic(slug).explanation ?? []); for (const id of ids) ok(have.includes(id), `${slug}#${id}: Batch 8 anchor`); }
ok(/missing from the earliest manuscripts/.test(CF8) && /does not describe a rite of private confession/.test(CF8) && /did not invent confession/.test(CF8) && /Historians describe the early centuries more variously/.test(CF8) && /summarize historical evidence, not Church teaching/.test(CF8), "confession: textual history, the limits of the evidence, Lateran IV and Trent stated honestly");
ok(/does not read these passages as showing that Israel lacked God's mercy/.test(CF8) && /not a claim that the two are the same/.test(CF8), "confession: the Old Testament without replacement or identity claims");
ok(/It is not a price/.test(CF8) && /not as “a kind of vengeance inflicted by God from without”/.test(CF8), "confession: penance does not buy forgiveness");
ok(/nothing in the seal forbids anyone who has been harmed from speaking/.test(CF8) && /Reporting abuse is not done through Confession/.test(CF8) && (topic("confession").related ?? []).includes("abuse-crisis"), "confession: the seal does not silence victims, and points to the abuse page");
ok(!/\b(civil law|mandatory report|mandated report|state law)/i.test(CF8), "confession: no jurisdiction-specific legal claims about reporting");
ok(/no forgiving power of his own/.test(WC8) && /No single verse sets out every feature/.test(WC8) && /Not all Protestants reject confession to another person/.test(WC8), "why-confess-to-a-priest: no independent priestly power, no single-verse proof, Protestants not lumped together");
ok(["protestantism", "eastern-orthodoxy"].every((x) => (topic("why-confess-to-a-priest").debate?.perspectives ?? []).some((p) => p.tradition === x)), "why-confess-to-a-priest: Protestant and Eastern Orthodox perspectives");
ok(/may also be left out of confession without fault/.test(MV8), "mortal-and-venial-sin: the one added paragraph is reassuring history, not a list");
// Pastoral rule (standard §2.6): nothing added on these pages lists grave matter, counts sins or judges anyone's state.
for (const slug of ["confession", "why-confess-to-a-priest", "mortal-and-venial-sin"]) {
  const added = topic(slug).explanation.filter((p) => !snap8[slug].explanation.includes(p)).join(" ");
  ok(!/\b(is a mortal sin|are mortal sins|grave matter includes|examples of grave|you are in mortal sin|you are not in a state of grace|must confess again|confess it again)\b/i.test(added), `${slug}: no lists of grave matter, judgments of persons or repeat-confession instructions in Batch 8 text`);
}

// Batch 9 (Suffering, Evil and Christian Hope). Sources: docs/evidence/ne3-batch-9.md. The problem-of-evil page is a
// crisis-support page and stays on the KEEP list (no `core`, no Scripture notes) until qualified pastoral review; only
// paragraphs, references, resources, related topics, one debate argument and two Fathers were added. The snapshot
// (docs/evidence/suffering-snapshot.json, from a61b4a0) protects what was there: the two model pages (unanswered prayer,
// grief) are unchanged in every field, and problem-of-evil keeps its summary, crisis support, search keywords, every
// earlier paragraph in order, Scripture, Catechism, documents, resources, related topics and earlier debate arguments.
const snap9 = JSON.parse(readFileSync(`${R}/docs/evidence/suffering-snapshot.json`, "utf8")).topics;
for (const [slug, was] of Object.entries(snap9)) {
  const t = topic(slug);
  const now = { summary: t.summary, explanation: t.explanation, scripture: t.teaching.scripture.map((r) => r.passage), catechism: t.teaching.catechism.map((r) => r.paragraphs), documents: t.teaching.documents ?? [], resources: t.resources, related: t.related, debate: t.debate ? JSON.stringify(t.debate) : null, support: t.support ?? null, keywords: t.keywords };
  ok(KEEP.includes(slug) && t.core === undefined && (t.teaching.scripture ?? []).every((r) => r.note === undefined), `${slug}: stays on the pastoral KEEP list (no core, no Scripture notes)`);
  ok(now.support === "crisis", `${slug}: keeps its always-visible crisis guidance`);
  if (slug !== "problem-of-evil") { ok(JSON.stringify(now) === JSON.stringify(was), `${slug}: the model page is unchanged`); continue; }
  ok(now.summary === was.summary && JSON.stringify(now.keywords) === JSON.stringify(was.keywords), `${slug}: the summary and search keywords are unchanged`);
  let i = 0; for (const para of now.explanation) if (para === was.explanation[i]) i++;
  ok(i === was.explanation.length, `${slug}: every earlier paragraph is kept word for word and in order`);
  ok(now.explanation.at(-1) === was.explanation.at(-1), `${slug}: “If you are suffering now”, with the 988 line, is still the last paragraph`);
  for (const k of ["scripture", "catechism", "documents", "resources", "related"]) ok(was[k].every((x) => now[k].includes(x)), `${slug}: earlier ${k} kept`);
  const claims = (d) => (d ? JSON.parse(d).perspectives.flatMap((p) => p.arguments.map((a) => a.claim + "|" + a.response)) : []);
  ok(claims(was.debate).every((c) => claims(now.debate).includes(c)) && JSON.parse(was.debate).catholicPosition.summary === t.debate.catholicPosition.summary, `${slug}: earlier debate arguments and the Catholic position are kept`);
}
const PE9 = topic("problem-of-evil").explanation.join(" ");
const added9 = topic("problem-of-evil").explanation.filter((p) => !snap9["problem-of-evil"].explanation.includes(p)).join(" ");
const L9 = ["the-strongest-case", "defense-and-theodicy", "what-evil-is", "a-good-creation", "what-free-will-does-not-explain", "providence-works-through-creatures", "all-things-for-good", "jobs-friends", "the-prayer-of-lament", "israels-suffering-and-hope", "jesus-and-those-who-suffer", "suffering-joined-to-christ-rightly-understood", "answering-suffering-with-love", "the-hope-of-resurrection", "witnesses-across-the-centuries", "other-voices"];
{ const have = E.explanationAnchors(topic("problem-of-evil").explanation); for (const id of L9) ok(have.includes(id), `problem-of-evil#${id}: Batch 9 anchor`); }
ok(/This does not make evil unreal or suffering small/.test(PE9) && /not a rival power equal to God/.test(PE9), "problem-of-evil: privation explained without making suffering unreal, and evil is no rival to God");
ok(/summarize philosophical arguments, not Church teaching/.test(PE9) && /None of these is Church doctrine, and none has persuaded everyone/.test(PE9) && /doubting God because of suffering is not a moral failing/.test(PE9) && /the evidential form remains debated/.test(PE9), "problem-of-evil: philosophy kept apart from doctrine, skeptics treated fairly, nothing claimed as settled");
ok(/does not by itself explain cancer, earthquakes or the suffering of animals/.test(PE9) && /nothing here suggests that people bring illness or disaster on themselves/.test(PE9), "problem-of-evil: the limits of the free-will answer are stated");
ok(/does not mean that God arranges each tragedy to teach someone a lesson/.test(PE9) && /Providence never excuses wrongdoing/.test(PE9) && /not a claim that every hardship has a benefit we will see in this life/.test(PE9), "problem-of-evil: providence is no lesson plan, no excuse, and no promise of earthly benefit");
ok(/Explanations that blame the sufferer are the ones the Bible itself rejects/.test(PE9), "problem-of-evil: Job's friends' explanations are rejected");
ok(/does not read Jewish suffering, then or since, as punishment/.test(PE9) && /Nostra Aetate 4/.test(PE9) && /many Jewish interpreters, such as Rashi, as speaking of Israel itself/.test(PE9), "problem-of-evil: no Jewish suffering as punishment, and Isaiah 53's Jewish reading stated");
ok(/nothing is missing from it/.test(PE9) && /Suffering is not good in itself/.test(PE9) && /does not ask anyone to seek it, to refuse treatment, to stay in danger or to put up with abuse/.test(PE9) && /not for a general rule/.test(PE9), "problem-of-evil: redemptive suffering with its safeguards (Christ's sacrifice complete; never seek suffering, refuse care, stay in danger or tolerate abuse)");
ok(/it never replaces it/.test(PE9) && /Hope does not mean that grief shows weak faith/.test(PE9) && /Nor does the Church claim to know the eternal destiny of any particular person/.test(PE9) && /Faith in him does not remove suffering in this life/.test(PE9), "problem-of-evil: prayer never replaces care; grief is not weak faith; no claims about any person's destiny; faith does not remove suffering");
// Pastoral rule (standard §2.6, brief §15): nothing added diagnoses, blames, promises outcomes or instructs individuals.
ok(!/\b(you are being punished|God is punishing you|because of your sins?|offer it up|stop (taking )?(your )?(medication|treatment)|demonic (cause|oppression|attack)|will heal you|guarantee[sd]? (that )?(you|your|healing|recovery)|sign of weak faith|lack of faith)\b/i.test(added9), "problem-of-evil: no blame, spiritual diagnosis, promised outcome or individual instruction in Batch 9 text");
ok((topic("problem-of-evil").debate?.perspectives ?? []).find((p) => p.tradition === "atheism")?.arguments.some((a) => /not natural evil/.test(a.response)), "problem-of-evil: the natural-evil objection is granted where it is fair");

// Corrections (Batch 0). Each is documented with its source in docs/evidence/ne3-batch-0.md.
const tacitus = "“Christus, the founder of the name, had undergone the death penalty in the reign of Tiberius, by sentence of the procurator Pontius Pilatus”";
ok(all("did-jesus-exist").includes(tacitus) && all("was-jesus-crucified").includes(tacitus), "Tacitus is quoted in the Loeb translation the pages cite (LacusCurtius)");
ok(!site.includes("suffered the extreme penalty"), "no second Tacitus translation credited to the same source");
ok(!/separate topic on inerrancy/.test(site), "no promise of a topic that does not exist (inerrancy)");
ok(!/Council of Trent named this change/.test(all("real-presence")) && /Fourth Lateran Council in 1215/.test(all("real-presence")), "real-presence: the term is not said to originate at Trent");
ok(/World Methodist Council \(2006\)/.test(all("faith-and-works")) && /World Communion of Reformed Churches \(2017\)/.test(all("faith-and-works")), "faith-and-works: the Joint Declaration's later associations are stated");
ok(!/center and summit of the Mass/.test(site), "the Eucharistic Prayer is the “center and high point” (GIRM 78), not “center and summit”");
ok(!/with priests as co-workers, are “authentic teachers”/.test(site), "CCC 888: “authentic teachers” describes bishops");
ok(/First Apology 65–67/.test(all("what-happens-at-mass")), "what-happens-at-mass cites Justin Martyr");
ok(/a kind of waking vision/.test(all("praying-to-saints")), "praying-to-saints: 2 Maccabees 15 is presented as Judas's vision");
ok(/as St\. Augustine wrote, “we are only collaborating with God who works/.test(all("what-is-grace")), "what-is-grace: Augustine's words are attributed");

// Built pages
const OUT = `${R}/out`;
let pagesChecked = 0, linksChecked = 0;
if (existsSync(`${OUT}/topic`)) {
  const html = new Map();
  const page = (route) => {
    if (!html.has(route)) { const f = `${OUT}${route === "/" ? "/index" : route}.html`; html.set(route, existsSync(f) ? readFileSync(f, "utf8") : null); }
    return html.get(route);
  };
  const idCount = (h, id) => h.split(`id="${id}"`).length - 1;
  for (const t of C.topics) {
    const h = page(`/topic/${t.slug}`);
    ok(h, `/topic/${t.slug} is built`);
    if (!h) continue;
    pagesChecked++;
    const people = (t.profile?.people ?? []).flatMap((p) => [p.id, `${p.id}-name`]);
    for (const id of E.explanationAnchors(t.explanation ?? [], [...E.TOPIC_PAGE_IDS, ...people]).filter(Boolean)) ok(idCount(h, id) === 1, `/topic/${t.slug}#${id} exists exactly once`);
    for (const r of (t.teaching.scripture ?? []).filter((x) => x.note)) ok(idCount(h, `scripture-${E.slugify(r.passage)}`) === 1, `/topic/${t.slug}: the note on ${r.passage} is shown, with its anchor`);
    const n = (t.explanation ?? []).length;
    if (t.core) {
      const open = h.slice(h.indexOf('id="explanation"'), h.indexOf("</section>", h.indexOf('id="explanation"')));
      ok(h.includes('id="explanation"') && (open.match(/<p[ >]/g) ?? []).length === t.core, `/topic/${t.slug}: ${t.core} paragraphs shown open`);
      ok((t.core < n) === h.includes('id="learn-more"'), `/topic/${t.slug}: Learn more holds the remaining ${n - t.core} paragraphs`);
      if (t.core < n) ok(h.indexOf('id="explanation"') < h.indexOf('id="learn-more"'), `/topic/${t.slug}: the open explanation comes before Learn more`);
    } else if (n) {
      ok(!h.includes('id="explanation"') && h.includes('id="learn-more"'), `/topic/${t.slug}: unchanged, everything under Learn more`);
    }
    const ls = t.support === "crisis" ? [] : S.lessonsForTopic(t.slug, 4, [t.title, ...(t.alsoKnownAs ?? [])]);
    ok(ls.length > 0 === h.includes('id="go-deeper"'), `/topic/${t.slug}: Go deeper shown only when there are lessons${t.support ? " (never on crisis-support pages)" : ""}`);
    for (const l of ls) ok(h.includes(`href="/learn/studies/${l.subject.slug}/${l.lesson.slug}"`) && page(`/learn/studies/${l.subject.slug}/${l.lesson.slug}`), `/topic/${t.slug}: Go deeper links to a built lesson (${l.lesson.slug})`);
  }
  // The abuse material (Batch 4 checkpoint): help is reachable without opening anything.
  const ch = page("/topic/what-is-the-church"), ab = page("/topic/abuse-crisis");
  if (ch && ab) {
    const card = ch.indexOf('href="/topic/abuse-crisis"');
    ok(card > 0 && card < ch.indexOf('id="learn-more"'), "/topic/what-is-the-church: the link to help and reporting is outside Learn more, before it");
    const harmedAt = ab.indexOf('id="if-you-have-been-harmed"');
    ok(harmedAt > 0 && harmedAt > ab.indexOf('id="explanation"') && harmedAt < ab.indexOf('id="learn-more"'), "/topic/abuse-crisis: \"If you have been harmed\" is open, before Learn more");
    for (const r of C.resourcesFor(REPORTING)) ok(r && ab.includes(`href="${r.url}"`) && ch.includes(`href="${r.url}"`), `the reporting resource ${r?.id} is linked on both pages`);
    for (const id of ["the-abuse-crisis", "accountability-and-repentance", "if-you-have-been-harmed", "the-churchs-claims-and-its-members-conduct"]) ok(idCount(ch, id) === 1 && idCount(ab, id) === 1, `#${id} exists on both pages`);
  }
  // Every link anywhere in the built site that points into a topic lands on an existing id.
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : []; });
  for (const f of walk(OUT)) {
    for (const m of readFileSync(f, "utf8").matchAll(/href="(\/topic\/[a-z0-9-]+)#([^"]+)"/g)) {
      linksChecked++;
      const h = page(m[1]);
      ok(h && h.includes(`id="${decodeURIComponent(m[2])}"`), `${f.slice(OUT.length)} links to ${m[1]}#${m[2]}, which does not exist`);
    }
  }
} else {
  console.log("(out/ not built: built-page checks skipped; run npm run build first)");
}

console.log(problems.length ? problems.join("\n") : "Educational depth checks passed");
console.log(`${checks - problems.length}/${checks} educational depth checks passed (${withCore.length} topics with the teaching shown open, ${anchorCount} paragraph anchors, ${noteCount} Scripture notes, ${deeperTopics} topics with Go deeper, ${pagesChecked} topic pages and ${linksChecked} links into topics checked in the build)`);
if (problems.length) process.exit(1);
