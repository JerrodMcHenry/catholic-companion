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
