// Salvation History regression check (NE4A). npm run check:salvation-history
// Content: the twelve approved eras in order; only written eras are published (A1: eras 1–2; A2: eras 3–4; A3: eras 5–6; A4: eras 7–8); every
// section id, person, reading, topic link, anchor, lesson and resource resolves; no page or link exists for a future era;
// the approved A1, A2 and A3 eras are unchanged. Dating: no calendar dates (BC numbers, "years ago") in the narrated eras; from
// Exodus on, BC dates only inside the boxed notes that weigh historical evidence. Safeguards: content notes, the hard passages framed,
// non-replacement wording, no explanation copied from a topic, Draft labels, never offered under crisis guidance.
// Integration (needs `npm run build`): routes, anchors, previous/next, Learn card, topic link, bookmarks, search.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const problems = [];
let checks = 0;
const ok = (cond, m) => { checks++; if (!cond) problems.push(m); };
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

const C = await import(`${R}/content/index.ts`);
const SH = await import(`${R}/content/salvation-history.ts`);
const S = await import(`${R}/content/studies.ts`);
const E = await import(`${R}/lib/explanation.ts`);
const P = await import(`${R}/content/prayers.ts`);

// 1. The approved twelve eras, in order; A1 published eras 1 and 2, A2 eras 3 and 4, A3 eras 5 and 6, A4 eras 7 and 8, A5 eras 9 and 10, A6 publishes eras 11 and 12.
const TITLES = ["In the Beginning", "Abraham and the Patriarchs", "Passover and the Exodus", "Sinai: Covenant, Law and Worship", "The Promised Land and the Judges", "David and the Kingdom", "The Divided Kingdom and the Prophets", "Exile and Restoration", "The Second Temple World", "Jesus Christ and the New Covenant", "Pentecost and the Apostolic Church", "The Fulfillment of God's Plan"];
ok(JSON.stringify(SH.eras.map((e) => e.title)) === JSON.stringify(TITLES), "the twelve approved era titles, in order");
ok(SH.eras.every((e, i) => e.number === i + 1), "eras are numbered 1–12");
ok(new Set(SH.eras.map((e) => e.slug)).size === 12 && SH.eras.every((e) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)), "era slugs are unique and URL-safe");
ok(JSON.stringify(SH.publishedEras.map((e) => e.slug)) === JSON.stringify(["in-the-beginning", "abraham-and-the-patriarchs", "passover-and-the-exodus", "sinai", "the-promised-land-and-the-judges", "david-and-the-kingdom", "the-divided-kingdom-and-the-prophets", "exile-and-restoration", "the-second-temple-world", "jesus-christ-and-the-new-covenant", "pentecost-and-the-apostolic-church", "the-fulfillment-of-gods-plan"]), "Batches A1–A6 publish all twelve eras");
// NE4A A7 source corrections (approved by the owner, 2026-12-14): the only changes allowed to the approved eras since their
// snapshots. Each is applied to the snapshot before comparing, so any other change still fails.
const CORRECTIONS = {
  "exile-and-restoration": [[`"st-yale-ot-19","st-yale-ot-20",`, `"st-yale-ot-19","st-yale-ot-20","ce-tenebrae",`]],
  "the-second-temple-world": [
    ["Christian writers set them beside the martyrs of the Church; the Roman calendar remembered the seven brothers and their mother for many centuries.", "Christian writers set them beside the martyrs of the Church, and the Church has long honored them."],
    [`"bibleodyssey-macdonald-high-priest",`, `"bibleodyssey-macdonald-high-priest","wilson-coin-hyrcanus",`],
  ],
  "jesus-christ-and-the-new-covenant": [[`"bibleodyssey-swenson-mary-magdalene",`, `"bibleodyssey-swenson-mary-magdalene","holy-see-mary-magdalene-2016",`]],
  "pentecost-and-the-apostolic-church": [
    ["Herod Agrippa I, who ruled Judea from AD 41 to 44 (Acts 12:2).", "Herod Agrippa I, who ruled all Judea from about AD 41 to 44 (Acts 12:2; Josephus, Antiquities 19.5.1; 19.8.2)."],
    ["ordered Jews out of the city.", "ordered Jews out of the city (Acts 18:2)."],
  ],
  "the-fulfillment-of-gods-plan": [[`"augustine-city-of-god-22","spe-salvi",`, `"augustine-city-of-god-22","spe-salvi","chabad-thirteen-principles","mjl-amidah",`]],
};
// The Catholic Scripture translation standard (owner, 2026-12-14): the King James quotations replaced with verified
// Douay-Rheims wording, recorded string by string (docs/evidence/salvation-history-douay-rheims-corrections.json) and
// applied after the A7 corrections; the snapshots themselves stay as approved.
const DOUAY_RHEIMS = JSON.parse(read("docs/evidence/salvation-history-douay-rheims-corrections.json")).corrections;
const corrected = (e) => {
  let s = JSON.stringify(e);
  for (const [from, to] of CORRECTIONS[e.slug] ?? []) { ok(s.split(from).length === 2, `${e.slug}: the correction "${from.slice(0, 40)}…" applies exactly once`); s = s.replace(from, to); }
  for (const [from, to] of DOUAY_RHEIMS[e.slug] ?? []) {
    const a = JSON.stringify(from).slice(1, -1), b = JSON.stringify(to).slice(1, -1);
    ok(s.split(`"${a}"`).length === 2, `${e.slug}: the Douay-Rheims correction "${from.slice(0, 40)}…" applies exactly once`);
    s = s.replace(`"${a}"`, () => `"${b}"`);
  }
  return s;
};
// The approved A1 eras stay exactly as approved (docs/evidence/salvation-history-a1-snapshot.json, from commit 5e860ff).
const snap = JSON.parse(read("docs/evidence/salvation-history-a1-snapshot.json"));
for (const [i, e] of snap.eras.entries()) ok(JSON.stringify(SH.publishedEras[i]) === corrected(e), `${e.slug}: unchanged since its approval in Batch A1 (except the Douay-Rheims standard)`);
// The approved A2 eras stay exactly as approved (docs/evidence/salvation-history-a2-snapshot.json, from commit 3b16a2d).
const snap2 = JSON.parse(read("docs/evidence/salvation-history-a2-snapshot.json"));
ok(JSON.stringify(snap2.eras.map((e) => e.slug)) === JSON.stringify(["passover-and-the-exodus", "sinai"]), "the A2 snapshot holds eras 3 and 4");
for (const e of snap2.eras) ok(JSON.stringify(SH.findEra(e.slug)) === corrected(e), `${e.slug}: unchanged since its approval in Batch A2 (except the Douay-Rheims standard)`);
// The approved A3 eras stay exactly as approved (docs/evidence/salvation-history-a3-snapshot.json, from commit c49bf4f).
const snap3 = JSON.parse(read("docs/evidence/salvation-history-a3-snapshot.json"));
ok(JSON.stringify(snap3.eras.map((e) => e.slug)) === JSON.stringify(["the-promised-land-and-the-judges", "david-and-the-kingdom"]), "the A3 snapshot holds eras 5 and 6");
for (const e of snap3.eras) ok(JSON.stringify(SH.findEra(e.slug)) === corrected(e), `${e.slug}: unchanged since its approval in Batch A3 (except the Douay-Rheims standard)`);
// The approved A4 eras stay exactly as approved (docs/evidence/salvation-history-a4-snapshot.json, from commit 584e015).
const snap4 = JSON.parse(read("docs/evidence/salvation-history-a4-snapshot.json"));
ok(JSON.stringify(snap4.eras.map((e) => e.slug)) === JSON.stringify(["the-divided-kingdom-and-the-prophets", "exile-and-restoration"]), "the A4 snapshot holds eras 7 and 8");
for (const e of snap4.eras) ok(JSON.stringify(SH.findEra(e.slug)) === corrected(e), `${e.slug}: unchanged since its approval in Batch A4 (except the approved A7 source corrections and the Douay-Rheims standard)`);
// The approved A5 eras stay exactly as approved (docs/evidence/salvation-history-a5-snapshot.json, from commit be6f58e).
const snap5 = JSON.parse(read("docs/evidence/salvation-history-a5-snapshot.json"));
ok(JSON.stringify(snap5.eras.map((e) => e.slug)) === JSON.stringify(["the-second-temple-world", "jesus-christ-and-the-new-covenant"]), "the A5 snapshot holds eras 9 and 10");
for (const e of snap5.eras) ok(JSON.stringify(SH.findEra(e.slug)) === corrected(e), `${e.slug}: unchanged since its approval in Batch A5 (except the approved A7 source corrections and the Douay-Rheims standard)`);
// The approved A6 eras stay exactly as approved (docs/evidence/salvation-history-a6-snapshot.json, from commit fb7a358).
const snap6 = JSON.parse(read("docs/evidence/salvation-history-a6-snapshot.json"));
ok(JSON.stringify(snap6.eras.map((e) => e.slug)) === JSON.stringify(["pentecost-and-the-apostolic-church", "the-fulfillment-of-gods-plan"]), "the A6 snapshot holds eras 11 and 12");
for (const e of snap6.eras) ok(JSON.stringify(SH.findEra(e.slug)) === corrected(e), `${e.slug}: unchanged since its approval in Batch A6 (except the approved A7 source corrections and the Douay-Rheims standard)`);
const future = SH.eras.filter((e) => e.status === "future");
ok(future.length === 0, "A6: with all twelve eras published, no future-era placeholder remains");
ok(future.every((e) => Object.keys(e).sort().join() === "number,short,slug,status,title"), "future eras carry only a title and one line (no empty pages)");

// 2. Every link in a published era resolves.
const lessonSlugs = new Set(S.lessonSequence.map((l) => l.lesson.slug));
const resourceIds = new Set(C.resources.map((r) => r.id));
const topicLink = (href, where) => {
  const [path, hash] = href.split("#");
  if (path.startsWith("/prayer/")) {
    // A3: the Psalms link the existing prayer pages (a collection, and optionally one of its sections).
    const c = P.getPrayerCollection(path.slice(8));
    ok(c && (!hash || c.sections.some((s) => s.id === hash)), `${where}: prayer page ${href}`);
    return;
  }
  if (path.startsWith("/topic/")) {
    const t = C.getTopic(path.slice(7));
    ok(t, `${where}: topic ${path}`);
    if (t && hash) ok(E.explanationAnchors(t.explanation ?? []).includes(hash), `${where}: anchor ${href}`);
    return;
  }
  if (SITE_ROUTES.has(path)) {
    // A6: era 12 closes with existing next steps (Foundations, OCIA, prayer, Bible study, studies); only those routes, and only #ocia on /start.
    ok(!hash || (path === "/start" && hash === "ocia"), `${where}: ${href} is an existing page`);
    return;
  }
  const era = SH.findEra(path.replace(`${SH.SH_HREF}/`, ""));
  ok(path === SH.SH_HREF || (era && (!hash || era.sections.some((s) => s.id === hash))), `${where}: ${href} is a published page or section`);
};
const SITE_ROUTES = new Set(["/learn/foundations", "/start", "/prayer", "/bible-study", "/learn/studies"]);
const BOOK = { Genesis: "genesis", Exodus: "exodus", Leviticus: "leviticus", Numbers: "numbers", Deuteronomy: "deuteronomy", Joshua: "joshua", Judges: "judges", Ruth: "ruth", "1 Samuel": "1samuel", "2 Samuel": "2samuel", "1 Kings": "1kings", "2 Kings": "2kings", "2 Chronicles": "2chronicles", Ezra: "ezra", Nehemiah: "nehemiah", Tobit: "tobit", Psalm: "psalms", Proverbs: "proverbs", Ecclesiastes: "ecclesiastes", Wisdom: "wisdom", Sirach: "sirach", Isaiah: "isaiah", Jeremiah: "jeremiah", Lamentations: "lamentations", Baruch: "baruch", Ezekiel: "ezekiel", Daniel: "daniel", Hosea: "hosea", Amos: "amos", Jonah: "jonah", Micah: "micah", Habakkuk: "habakkuk", Zephaniah: "zephaniah", Haggai: "haggai", Zechariah: "zechariah", Malachi: "malachi", "1 Maccabees": "1maccabees", "2 Maccabees": "2maccabees", Judith: "judith", Esther: "esther", Matthew: "matthew", Mark: "mark", Luke: "luke", John: "john", Acts: "acts", Romans: "romans", "1 Corinthians": "1corinthians", Galatians: "galatians", "1 Thessalonians": "1thessalonians", Philemon: "philemon", Hebrews: "hebrews", James: "james", "2 Peter": "2peter", Joel: "joel", Revelation: "revelation" };
const allText = (era) => [...era.intro, era.when, era.contentNote ?? "", era.description, ...era.sections.flatMap((s) => [s.title, ...s.paragraphs, ...(s.note ? [s.note.title, ...s.note.paragraphs] : [])]), ...era.people.map((p) => p.line), ...era.readings.map((r) => r.why), ...era.leads.nt, ...era.leads.tradition, ...era.leads.jewish];
for (const era of SH.publishedEras) {
  const ids = era.sections.map((s) => s.id);
  ok(new Set(ids).size === ids.length && ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)), `${era.slug}: section ids are unique and URL-safe`);
  ok(ids.every((id) => !["people", "read", "how-the-story-continues", "go-deeper"].includes(id)), `${era.slug}: section ids do not collide with the page's own ids`);
  for (const p of era.people) ok(ids.includes(p.section), `${era.slug}: ${p.name} links to a section of this era`);
  for (const r of era.readings) {
    const [, book, ch] = r.passage.match(/^([1-3]? ?[A-Z][a-z]+) (\d+)/) ?? [];
    ok(r.url === `https://bible.usccb.org/bible/${BOOK[book] ?? "?"}/${ch}`, `${era.slug}: ${r.passage} links its own first chapter (${r.url})`);
  }
  for (const l of era.deeper.lessons) ok(lessonSlugs.has(l), `${era.slug}: lesson ${l}`);
  for (const id of era.deeper.resources) ok(resourceIds.has(id), `${era.slug}: resource ${id}`);
  for (const t of era.deeper.topics) topicLink(t.href, `${era.slug} go deeper`);
  for (const text of allText(era)) for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) topicLink(m[1], `${era.slug} inline`);
  ok(era.contentNote, `${era.slug}: a content note`);
}

// 3. Nothing links to an unpublished era.
const futureLink = future.length ? new RegExp(`${SH.SH_HREF}/(${future.map((e) => e.slug).join("|")})\\b`) : /(?!)/; // A6: none remain
const sources = ["content/learning.ts", "content/ocia.ts", "content/salvation-history.ts", "app/learn/salvation-history/page.tsx", "app/learn/salvation-history/[era]/page.tsx", "app/learn/page.tsx", "app/topic/[slug]/page.tsx", "content/index.ts", "content/search-entries.ts"];
for (const f of sources) ok(!futureLink.test(read(f)), `${f} links no future era`);
for (const c of SH.covenantThread) {
  const era = SH.eras.find((e) => e.number === c.era);
  ok(era && (c.section ? era.status === "published" && era.sections.some((s) => s.id === c.section) : true), `covenant thread: ${c.title} links only a published section`);
}

// NE4A A7 integration: the Revelation 21:3 stop, two more threads, story back-links from nine topics, search terms.
const COVENANT_A6 = ["Noah", "Abraham", "Sinai", "David", "A new covenant promised", "The New Covenant in Christ"];
ok(JSON.stringify(SH.covenantThread.slice(0, 6).map((c) => c.title)) === JSON.stringify(COVENANT_A6) && SH.covenantThread.length === 7, "covenant thread: the six earlier stops, then one more");
const last = SH.covenantThread[6];
ok(last.era === 12 && last.section === "the-new-jerusalem" && JSON.stringify(SH.findEra("the-fulfillment-of-gods-plan").sections.find((s) => s.id === "the-new-jerusalem")).includes("Revelation 21:3"), "covenant thread: the last stop links the new Jerusalem, which quotes Revelation 21:3");
ok(/does not use the word “covenant”/.test(last.text) && /never been revoked/.test(last.text) && /Douay-Rheims\)/.test(last.text), "covenant thread: the last stop says the verse does not use the word, keeps the non-replacement safeguard and labels its quotation");
ok(JSON.stringify(SH.threads.map((x) => x.id)) === JSON.stringify(["presence", "king-and-messiah"]), "two more threads: God's presence, and the King and the Messiah");
for (const th of SH.threads) {
  for (const s of th.stops) {
    const era = SH.publishedEras.find((e) => e.number === s.era);
    ok(era?.sections.some((x) => x.id === s.section), `${th.id}: ${s.title} links a published section (${s.era}#${s.section})`);
    ok(!/“/.test(s.text) || /Douay-Rheims\)/.test(s.text), `${th.id}: ${s.title} labels its quotation`);
  }
  ok(th.stops.every((s, i) => i === 0 || s.era >= th.stops[i - 1].era), `${th.id}: stops in the order of the story`);
}
ok(/never been revoked \(CCC 121\)/.test(SH.threads[0].note) && !/Shekhinah/i.test(JSON.stringify(SH.threads)), "presence thread: the non-replacement note, and no unsourced claim about the Shekhinah");
ok(/CCC 840/.test(SH.threads[1].note) && /Nothing in this thread says that Jewish hope was mistaken/.test(SH.threads[1].note), "King and Messiah thread: Jewish hope kept intact (CCC 840)");
const STORY = ["original-sin", "mass-in-scripture", "ten-commandments", "what-is-the-bible", "ascension", "pentecost", "peter-the-rock", "stephen-first-martyr", "early-church"];
ok(JSON.stringify(Object.keys(SH.storyTopics).sort()) === JSON.stringify([...STORY].sort()), "story back-links: exactly the nine approved topics (no pastoral, crisis or last-things topics)");
for (const [slug, { era: n, section }] of Object.entries(SH.storyTopics)) {
  ok(C.topics.some((x) => x.slug === slug), `story back-link: topic ${slug} exists`);
  ok(SH.publishedEras.find((e) => e.number === n)?.sections.some((s) => s.id === section), `story back-link: ${slug} → era ${n}#${section} exists`);
}
ok(Object.keys(SH.eraSearchTerms).length === 12 && !/rapture/i.test(Object.values(SH.eraSearchTerms).join(" ")), "search terms for every era, never “rapture”");

// 4. Dating rules: no calendar dates and no age of the earth in the narrated eras. From Exodus on (A2), BC dates
// appear only inside the boxed notes that weigh the historical evidence, never in the story or the "When" line.
const outsideNotes = (era) => allText({ ...era, sections: era.sections.map((s) => ({ ...s, note: undefined })) });
for (const era of SH.publishedEras) {
  const text = (era.number <= 2 ? allText(era) : outsideNotes(era)).join("\n");
  if (era.number > 2) ok(!/\b(BC|BCE|B\.C\.|B\.C\.E\.)(?![\w.])/.test(text) && !/\b(in|about|around) (1[0-9]{3}|[1-9][0-9]{2})\b/.test(text) && !/centur(y|ies) (BC|B\.C\.)/.test(text), `${era.slug}: dates only in the notes on historical evidence`);
  ok(!/\b\d[\d,]*\s*(BC|BCE|B\.C\.|B\.C\.E\.)\b/.test(text), `${era.slug}: no BC dates`);
  ok(!/\b\d[\d,.]*\s*(thousand|million|billion)?\s*years (ago|old)\b/i.test(text), `${era.slug}: no age of the earth or of humanity`);
  ok(!/\bcirca\b|\bc\. \d/.test(text), `${era.slug}: no approximate dates`);
}

// 5. Safeguards and distinctions in the text.
const [e1, e2, e3, e4] = SH.publishedEras;
const [t1, t2, t3, t4] = [e1, e2, e3, e4].map((e) => allText(e).join("\n"));
ok(/CCC 337/.test(t1) && /age of the earth/.test(t1) && /Dei Verbum 12/.test(t1), "era 1: the six days, no required age of the earth, literary forms");
ok(/do not count against its inspiration/.test(t1), "era 1: ancient Near Eastern parallels are not presented as disproving inspiration");
ok(/curse of Ham/.test(t1) && /CCC 1935/.test(t1) && /CCC 2414/.test(t1), "era 1: the misuse of Genesis 9 to defend slavery is named and rejected");
ok(/not personal guilt|not a personal guilt/.test(t1) && /primeval event/.test(t1), "era 1: original sin taught accurately (figurative language, real event, not personal guilt)");
ok(/not an example to imitate/.test(t2) && /No one should ever harm a child/.test(t2) && /condemned it outright/.test(t2), "era 2: the binding of Isaac is never presented as a model to imitate");
ok(/does not present that offer as right/.test(t2) && /does not approve the massacre/.test(t2) && /does not excuse the deception/.test(t2), "era 2: wrongs in the narrative are not presented as approved");
ok(/injustice done to Hagar/.test(t2) && /allegory, his own word/.test(t2), "era 2: Hagar's story is told with its injustice; Galatians 4 is labelled allegory");
ok(/do not know whether Abraham existed/.test(t2) && /Archaeology has not proved or disproved/.test(t2) && /not tied faith to any one historical reconstruction/.test(t2), "era 2: the limits of historical evidence are stated, with no archaeological proof claimed");
ok(/midrash/.test(t2) && /not part of the biblical text/.test(t2), "era 2: the midrash is labelled as later tradition");
// Era 3: the Exodus, the Passover and the hard passages.
ok(/Shiphrah and Puah/.test(t3) && /five women/.test(t3) && /Zipporah/.test(t3) && /first woman the Bible calls a prophet/.test(t3), "era 3: the women of the Exodus are given their place");
ok(/CCC 311/.test(t3) && /not taught as God forcing/.test(t3) && /Origen/.test(t3), "era 3: the hardening of Pharaoh's heart is framed (God is not the cause of moral evil)");
ok(/hardest passages in Scripture/.test(t3) && /Verbum Domini 42/.test(t3) && /Megillah 10b/.test(t3), "era 3: the death of the firstborn is not softened, explained away or read with triumph");
ok(/not the later Seder/.test(t3) && /Mishnah Pesachim 10:4–5/.test(t3) && /about A\.D\. 200/.test(t3), "era 3: the later Seder is not read back into the Exodus or the Last Supper");
ok(/remains one of the great feasts of the Jewish people/.test(t3) && /does not make the Jewish celebration a dead letter/.test(t3) && /CCC 121/.test(t3), "era 3: Passover is not presented as obsolete");
ok(/speculative and find no support in Egyptian records/.test(t3) && /proposed sites are guesses/.test(t3), "era 3: no naturalistic plague theory or speculative crossing site is adopted");
ok(/do not establish particular events/.test(t3) && /does not show that nothing happened/.test(t3) && /does not require belief in any date/.test(t3) && /Merneptah/.test(t3), "era 3: evidence for the setting is kept apart from evidence for events; no proof or disproof claimed");
ok(/The Greek word is exodos/.test(t3) && /Christ our pasch is sacrificed/.test(t3) && /1 Corinthians 10:1–13/.test(t3), "era 3: the explicit New Testament readings (Luke 9:31, 1 Corinthians 5:7 and 10)");
// Era 4: covenant, law and worship.
ok(/God loved his people first/.test(t4) && /The Law begins with a gift/.test(t4), "era 4: the covenant begins with God's initiative");
ok(/Reading the Law as a way to earn God's love misreads it/.test(t4) && /not a claim that Judaism lacks grace, mercy or forgiveness/.test(t4) && /CCC 1964/.test(t4), "era 4: the Law is not presented legalistically, and Judaism is not presented as lacking grace");
ok(/Regulating slavery is not approving it/.test(t4) && /CCC 2414/.test(t4), "era 4: the slavery laws are framed with the Church's teaching");
ok(/CCC 2267/.test(t4) && /inadmissible/.test(t4), "era 4: the Torah's death penalties are set beside the Church's teaching today");
ok(/CCC 1610/.test(t4) && /CCC 369/.test(t4) && /do not teach that women or their bodies are sinful/.test(t4), "era 4: laws about women are framed");
ok(/they give no person or group warrant to punish others in God's name/.test(t4) && /not commands to anyone today/.test(t4) && /CCC 2106/.test(t4), "era 4: violence in God's name is never a model");
ok(/ritually unclean was usually not a sin/.test(t4), "era 4: ritual impurity is not presented as sin");
ok(/not chiefly about punishment/.test(t4) && /Offerings were gifts/.test(t4), "era 4: sacrifice is not reduced to punishment");
ok(/does not repeat it but makes the one sacrifice of the Cross present/.test(t4) && /CCC 1366–1367/.test(t4) && /Israel's sacrifices were not the Mass/.test(t4), "era 4: the Mass is not a repetition of Christ's sacrifice, and Israel's sacrifices are not the Mass");
ok(/not a verdict on Jewish worship today/.test(t4) && /Israel's institutions are not simply the same as the Church's/.test(t4), "era 4: Hebrews is read in its setting; Israel's institutions are not equated with the Church's");
ok(/This is typology/.test(t4) && /New Testament does not state it outright/.test(t4), "era 4: the ark and Mary is labelled typology");
ok(/Yom Kippur, remains the holiest of the year/.test(t4) && /Mishnah Berakhot 2:2/.test(t4), "era 4: the Shema and Yom Kippur in living Jewish practice");
ok(/does not require any one theory of how the Torah was composed/.test(t4) && /No one knows where Mount Sinai was/.test(t4), "era 4: the limits of evidence and the composition of the Torah are stated");
ok(/Hebrews 9/.test(e4.readings.map((r) => r.passage).join()) && /Wisdom 10/.test(e3.readings.map((r) => r.passage).join()) && e3.readings.concat(e4.readings).filter((r) => /^(Wisdom|1 Corinthians|Hebrews)/.test(r.passage)).every((r) => /later|New Testament reading/.test(r.why)), "eras 3–4: later and New Testament readings are marked as such");
// Era 5 (A3): the land, the judges and Ruth.
const [e5, e6] = [SH.findEra("the-promised-land-and-the-judges"), SH.findEra("david-and-the-kingdom")];
const [t5, t6] = [e5, e6].map((e) => allText(e).join("\n"));
ok(/paragraph 127/.test(t5) && /condemned without reservation/.test(t5) && /How far this explains the commands themselves is disputed/.test(t5) && /none of them takes away the difficulty/.test(t5), "era 5: the herem texts are explained with the Biblical Commission, disputed explanations marked, the difficulty not dissolved");
ok(/CCC 2313/.test(t5) && /CCC 2314/.test(t5) && /give no person, people or state warrant for violence against anyone today/.test(t5), "era 5: genocide and religious violence condemned with the Church's teaching; no warrant today");
ok(/does not present the vow or its fulfillment as right/.test(t5) && /Leviticus Rabbah 37:4/.test(t5) && /CCC 2102/.test(t5), "era 5: Jephthah's vow is not presented as right");
ok(/nothing in these chapters is presented as right/.test(t5) && /The woman's suffering is not her fault/.test(t5) && /CCC 2356/.test(t5), "era 5: the end of Judges is framed; sexual violence condemned, the victim not blamed");
ok(/Achsah/.test(t5) && /Jael/.test(t5) && /only judge described as settling disputes/.test(t5) && /to remember her/.test(t5), "era 5: the women of Joshua and Judges are given their place");
ok(/hesed/.test(t5) && /go'el/.test(t5) && /Yevamot 47b/.test(t5) && /not a pattern for anyone's marriage or finances/.test(t5) && /Matthew 1:3–6/.test(t5), "era 5: Ruth as a book in its own right, in Jewish tradition and in Matthew; no personal advice");
ok(/does not show that the conquest happened as the first half of Joshua tells it/.test(t5) && /Kenyon/.test(t5) && /Merneptah/.test(t5) && /None of these is settled/.test(t5) && /does not depend on any one reconstruction/.test(t5) && /Deuteronomistic History/.test(t5), "era 5: the evidence for the settlement, its limits and the composition of the books are stated");
ok(/does not address modern political questions/.test(t5), "era 5: no modern political claims drawn from the land");
// Era 6 (A3): David and the kingdom.
ok(/every decision in the story is David's/.test(t6) && /nothing in the text supports blaming her/.test(t6) && /Scripture places the responsibility on David/.test(t6) && /CCC 2235/.test(t6), "era 6: Bathsheba is not blamed; David's abuse of power is named");
ok(/does not suggest that forgiveness cancels a person's responsibility/.test(t6) && /owe anything to the one who harmed them/.test(t6) && /Tamar's suffering is not her fault/.test(t6), "era 6: repentance does not remove accountability or bind those harmed");
ok(/It is not evidence for the particular events of his life/.test(t6) && /most read “house of David”/.test(t6) && /lower chronology/.test(t6) && /remains disputed/.test(t6), "era 6: the Tel Dan stele and the size of the kingdom, without over-claiming");
ok(/no trace of Solomon's Temple has been found/i.test(t6) && /do not verify the biblical account in its details/.test(t6), "era 6: no archaeological claim for Solomon's Temple");
ok(/73 of the 150 psalms/.test(t6) && /does not depend on any one view of who wrote each psalm/.test(t6) && /City of God 17\.14/.test(t6), "era 6: Davidic attribution of the Psalms is distinguished from history");
ok(/2 Samuel 7 does not use the word “covenant”/.test(t6) && /Psalm 132/.test(t6) && /not Church doctrine/.test(t6), "era 6: the covenant with David, with its wording and the status of covenant schemes");
ok(/That is later typology, not something the New Testament states/.test(t6) && /Isaiah 22/.test(t6) && /Not every institution of Israel's monarchy foreshadows something in the Church/.test(t6), "era 6: the queen mother and Marian typology are labelled; Isaiah 22 is reserved");
ok(/The Church has not defined who wrote these books/.test(t6), "era 6: Solomon's link with the wisdom books is not presented as authorship");
ok(/Jewish hopes took many forms/.test(t6) && /without taking that history away from Israel/.test(t6) && /CCC 439/.test(t6) && /Jews still pray facing Jerusalem/.test(t6), "era 6: messianic hopes not presented as uniform; the promise not taken from Israel; Jewish prayer today");
for (const [name, text] of [["era 5", t5], ["era 6", t6]]) {
  ok(!/\b(obsolete|Gaza|West Bank|Zionis\w*|Palestin\w*|State of Israel)\b/i.test(text), `${name}: no claim that Jewish worship is obsolete, and no modern political commentary`);
}
// Era 7 (A4): the divided kingdom and the prophets.
const [e7, e8] = [SH.findEra("the-divided-kingdom-and-the-prophets"), SH.findEra("exile-and-restoration")];
const [t7, t8] = [e7, e8].map((e) => allText(e).join("\n"));
ok(/foretelling is not the heart of their task/.test(t7) && /CCC 2581/.test(t7) && /the historical prophet and the book bearing his name are not exactly the same thing/.test(t7), "era 7: what a prophet is; prophecy is not mere prediction; the prophet distinguished from the book");
ok(/CCC 2100/.test(t7) && /Amos does not oppose worship as such/.test(t7) && /Micah 6:8/.test(t7) && /Hosea 6:6/.test(t7) && /Isaiah 1:17/.test(t7), "era 7: justice and worship are not opposed (Amos 5, Hosea 6, Isaiah 1, Micah 6)");
ok(/This history does not address any modern state, border or political question/.test(t7) && /the northern kingdom/.test(t7), "era 7: the northern kingdom distinguished from the wider name Israel; no modern political claims");
ok(/it is not a model/.test(t7) && /CCC 2106/.test(t7) && /Telling them is not approving them/.test(e7.contentNote), "era 7: the violence at Carmel and elsewhere is not presented as a model");
ok(/it is not a pattern for marriage/.test(t7) && /control, shame or harm a spouse/.test(t7) && /CCC 1611/.test(t7), "era 7: Hosea's marriage metaphor is framed; no warrant for abuse");
ok(/royal propaganda/.test(t7) && /It does not verify the details of the stories that follow/.test(t7) && /cannot be checked by historical evidence/.test(t7) && /that reading is debated/.test(t7), "era 7: the Mesha Stela, Assyrian records and Sennacherib's campaign, without over-claiming");
ok(/the Church has not defined how the book of Isaiah was composed/.test(t7) && /tapestry/.test(t7) && /chapters 40–66 belong to the next era/.test(t7), "era 7: the composition of Isaiah without making one theory doctrine");
ok(/Rashi on Isaiah 7:14/.test(t7) && /not a refusal to see/.test(t7) && /CCC 497/.test(t7) && /retrospective perception/.test(t7) && /\/topic\/who-is-mary#a-virgin-shall-conceive/.test(t7), "era 7: Isaiah 7:14 read in four ways; the Jewish reading respected; the topic linked");
ok(/It is not a prediction of Peter or of the papacy/.test(t7) && /does not by itself prove the Catholic teaching on Peter/.test(t7) && /\/topic\/peter-the-rock#isaiah-22-in-its-setting/.test(t7) && /CCC 553/.test(t7), "era 7: Isaiah 22 in its setting first; the Petrine reading is an interpretation, not a proof");
ok(/Not a warrant for hatred/.test(t7) && /Megillah 31a/.test(t7), "era 7: Nahum read alongside Jonah; Jonah in Jewish practice");
// Era 8 (A4): exile and restoration.
ok(/nothing here explains anyone's suffering, then or now, as a punishment for their own sins/.test(e8.contentNote) && /not a teaching that every suffering is caused by the sufferer's own sins/.test(t8), "era 8: suffering is not tied to personal sin");
ok(/house of Israel, and with the house of Juda\b/.test(t8) && /Jeremiah 31:35–37/.test(t8) && /CCC 121/.test(t8) && /Nostra Aetate 4/.test(t8) && /New does not mean replacement/.test(t8), "era 8: the new covenant addressed to Israel and Judah; God's faithfulness to Israel; no replacement");
ok(/\/topic\/mass-as-sacrifice#the-last-supper-and-the-new-covenant/.test(t8) && /CCC 1965/.test(t8), "era 8: the new covenant linked to the Eucharist and the New Law, without repeating the topic");
ok(/Rashi on Isaiah 53/.test(t8) && /Catholics are asked to respect it/.test(t8) && /CCC 601/.test(t8) && /\/topic\/why-did-jesus-die#the-suffering-servant-in-context/.test(t8), "era 8: Isaiah 53 in four ways; the Jewish reading respected");
ok(/give no permission to shame, control or harm/.test(t8) && /Ezekiel 16:60–63/.test(t8), "era 8: Ezekiel 16 and 23 framed; no warrant for abuse");
ok(/not a prophecy of the bodily resurrection of individuals/.test(t8) && /Sanhedrin 92b/.test(t8) && /That connection is a reading in the light of Christ/.test(t8), "era 8: the dry bones and Ezekiel 36 first in their own setting");
ok(/does not use Daniel to calculate the date of the end of the world/.test(t8) && /Antiochus IV/.test(t8) && /Susanna/.test(t8) && /Prayer of Azariah/.test(t8), "era 8: Daniel's setting and composition; the Greek additions; no end-times calculations");
ok(/does not claim that the synagogue began in the exile/.test(t8) && /not an incomplete Christianity/.test(t8) && /Megillah 29a/.test(t8), "era 8: Jewish life in exile in its own right; synagogue origins left uncertain");
ok(/It does not name Jerusalem, Judah or the God of Israel, and it does not verify the decree in Ezra 1/.test(t8) && /The return was not a single event/.test(t8), "era 8: the Cyrus Cylinder without over-claiming; the return as a process");
ok(/587 or 586 BC/.test(t8) && /516 or 515 BC/.test(t8) && /scholars do not agree on the order/.test(t8) && /the idea that Judah was left empty is not accurate/.test(t8), "era 8: disputed dates and the order of Ezra and Nehemiah acknowledged");
ok(/not a teaching about race or ethnicity/.test(t8) && /paragraphs 128–130/.test(t8), "era 8: the Ezra–Nehemiah marriages and Psalm 137 are framed");
ok(SH.covenantThread.some((c) => c.passage === "Jeremiah 31:31–34" && c.era === 8 && c.section === "a-new-covenant"), "the covenant thread links Jeremiah's new covenant in era 8");
for (const [name, text] of [["era 7", t7], ["era 8", t8]]) {
  ok(!/\b(obsolete|Gaza|West Bank|Zionis\w*|Palestin\w*|State of Israel)\b/i.test(text), `${name}: no claim that Jewish worship is obsolete, and no modern political commentary`);
  ok(!/\b(rapture|antichrist|the end will come in|date of the end is)\b/i.test(text), `${name}: no end-times calculations`);
}
ok(e7.readings.concat(e8.readings).filter((r) => /^(Luke|Matthew|Mark|John|Acts|Hebrews)/.test(r.passage)).every((r) => /New Testament reading/.test(r.why)), "eras 7–8: New Testament readings are marked as such");
// Era 9 (A5): the Second Temple world.
const [e9, e10] = [SH.findEra("the-second-temple-world"), SH.findEra("jesus-christ-and-the-new-covenant")];
const [t9, t10] = [e9, e10].map((e) => allText(e).join("\n"));
ok(/two independent works/.test(t9) && /not a first and second volume/.test(t9), "era 9: 1 and 2 Maccabees are distinct works, not a sequel");
ok(/Shabbat 21b/.test(t9) && /It is not in 1 or 2 Maccabees/.test(t9) && /John 10:22/.test(t9) && /remains a living Jewish festival/.test(t9), "era 9: Hanukkah in Maccabees, in the Talmud and in John; a living Jewish feast");
ok(/give no person or group warrant for violence in the name of religion today/.test(t9) && /CCC 2106/.test(t9) && /Dignitatis Humanae 2/.test(t9) && /nothing here gives warrant for violence in the name of religion/.test(e9.contentNote), "era 9: the Maccabean wars are not a model; no warrant for religious violence");
ok(/not a call to seek suffering/.test(t9) && /CCC 992/.test(t9) && /CCC 1032/.test(t9) && /\/topic\/purgatory#praying-for-the-dead/.test(t9) && /In its own setting this is a story/.test(t9), "era 9: martyrdom not glorified; 2 Maccabees 7 and 12 first in their setting, then the Church's reading");
ok(/Letter of Aristeas/.test(t9) && /not made all at once or by one group/.test(t9) && /no single fixed list/.test(t9) && /\/topic\/catholic-bible-books#what-catholics-believe/.test(t9) && /left to a later part of this course/.test(t9), "era 9: the Septuagint without the legend as history; canon history reserved");
ok(/indispensable but not neutral/.test(t9), "era 9: Josephus is not a neutral source");
ok(/not a fair name for a hypocrite/.test(t9) && /not a religion of empty legalism/.test(t9) && /CCC 575/.test(t9) && /arguments within Judaism/.test(t9), "era 9: Pharisees and Judaism are not caricatured");
ok(/the Zealots as an organized party belong to the war against Rome/.test(t9) && /widely accepted but not certain/.test(t9), "era 9: the Zealots dated correctly; the Essene link to the Scrolls not stated as fact");
ok(/Their hopes took many forms/.test(t9) && /Others had no particular expectation/.test(t9) && /CCC 840/.test(t9) && /That is a confession of faith/.test(t9), "era 9: messianic hopes diverse; Jewish hope in its own right; Christian fulfillment as confession");
ok(/cannot simply be assumed that later rabbinic customs/.test(t9) && /when a story is set and when it was written/.test(t9) && /historical fiction/.test(t9), "era 9: rabbinic custom not projected back; setting and composition distinguished");
// Era 10 (A5): Jesus Christ and the new covenant.
ok(/Nostra Aetate 4, quoted in CCC 597/.test(t10) && /CCC 598/.test(t10) && /may not be blamed for the death of Jesus/.test(t10) && /\/topic\/was-jesus-crucified#no-collective-blame/.test(t10), "era 10: no collective Jewish blame (Nostra Aetate 4; CCC 597–598)");
ok(/suffering is not good in itself/.test(e10.contentNote) && /It does not mean that suffering is good in itself/.test(t10) && /without dwelling on his suffering/.test(t10), "era 10: the Passion without graphic detail; suffering not good in itself");
ok(/CCC 1340/.test(t10) && /cannot simply be read back into the Last Supper/.test(t10) && /does not repeat that sacrifice/.test(t10) && /CCC 1366–1367/.test(t10) && /Exodus 24:8/.test(t10) && /Jeremiah 31:31–34/.test(t10), "era 10: the Last Supper with Sinai and Jeremiah, the dating question, no later Seder, the Mass not a repetition");
ok(/This page does not merge them/.test(t10) && /has not silently merged/.test(t10) && /Dei Verbum 19/.test(t10) && /are not merged here into one account/.test(t10), "era 10: the Gospels' differences are not silently harmonized");
ok(/year of Jesus' birth is not known/.test(t10) && /Quirinius/.test(t10) && /no date is certain/.test(t10), "era 10: the birth and death dates are uncertain");
ok(/CCC 640/.test(t10) && /transcends history/.test(t10) && /not a return to ordinary life/.test(t10) && /cannot settle the claims of faith/.test(t10) && /not evidence for the particular events of his life/.test(t10), "era 10: the Resurrection as history and confession; archaeology does not prove faith");
ok(/The Gospels never call her a prostitute/.test(t10) && /belongs to the next era/.test(t10), "era 10: Mary Magdalene without legend; Pentecost reserved for era 11");
ok(/never been revoked/.test(t10) && /CCC 121/.test(t10) && /typology, not something the New Testament states/.test(t10), "era 10: the connections to earlier eras without replacement, typology labelled");
ok(SH.covenantThread.some((c) => c.passage === "Luke 22:20; 1 Corinthians 11:25" && c.era === 10 && c.section === "the-last-supper"), "the covenant thread links the new covenant in Christ to era 10's Last Supper");
for (const [name, text] of [["era 9", t9], ["era 10", t10]]) {
  ok(!/\b(obsolete|Gaza|West Bank|Zionis\w*|Palestin\w*|State of Israel)\b/i.test(text), `${name}: no claim that Jewish worship is obsolete, and no modern political commentary`);
  ok(!/\b(rapture|antichrist|the end will come in|date of the end is)\b/i.test(text), `${name}: no end-times calculations`);
}
ok(e9.readings.concat(e10.readings).filter((r) => /^(Luke|Matthew|Mark|John|Acts|Hebrews|1 Corinthians)/.test(r.passage)).every((r) => /New Testament reading/.test(r.why)), "eras 9–10: New Testament readings are marked as such");
ok(e5.readings.concat(e6.readings).filter((r) => /^(Psalm 78|Proverbs|Ecclesiastes|Wisdom|Sirach|Luke|Hebrews)/.test(r.passage)).every((r) => /later|New Testament reading/.test(r.why)), "eras 5–6: later and New Testament readings are marked as such");
// Era 11 (A6): Pentecost and the apostolic Church.
const [e11, e12] = [SH.findEra("pentecost-and-the-apostolic-church"), SH.findEra("the-fulfillment-of-gods-plan")];
const [t11, t12] = [e11, e12].map((e) => allText(e).join("\n"));
ok(/does not link it with the giving of the law at Sinai/.test(t11) && /Shabbat 86b/.test(t11) && /Pesachim 68b/.test(t11) && /later Christian readings, not statements of Acts/.test(t11) && /Shavuot remains a living feast of the Jewish people/.test(t11), "era 11: Pentecost and Shavuot; the explicit link (Joel) kept apart from later Sinai and Babel readings; Shavuot not erased");
ok(/did not yet have church buildings, a written New Testament/.test(t11) && /Luke does not hide failure/.test(t11) && /\/topic\/early-church#continuity-and-interpretation/.test(t11) && /belongs to a later part of this course/.test(t11), "era 11: the first community without anachronism; failure shown; continuity and development, detail left to later units");
ok(/Acts does not describe Peter governing the whole Church/.test(t11) && /not as if Acts alone proved the later office/.test(t11) && /\/topic\/peter-the-rock#the-orthodox-view/.test(t11) && /\/topic\/apostolic-succession#how-christians-differ/.test(t11), "era 11: Peter's role, the Catholic reading and other Christians' views kept distinct");
ok(/It is not the act of the Jewish people/.test(t11) && /not for his suffering/.test(t11) && /does not ask anyone to seek persecution/.test(t11) && /\/topic\/stephen-first-martyr#his-death/.test(t11) && /stay in an abusive situation/.test(e11.contentNote), "era 11: Stephen without glorifying suffering or collective blame; the existing profile reused");
ok(/cannot be laid on the Jewish people as a whole/.test(t11) && /Nostra Aetate 4/.test(t11) && /CCC 597/.test(t11), "era 11: no collective blame for the persecution of the first Christians");
ok(/Paul did not stop being a Jew/.test(t11) && /Acts tells the Damascus story three times/.test(t11) && /The New Testament does not narrate the deaths of Peter or Paul/.test(t11) && /mentioned only in Acts, and historians debate it/.test(t11), "era 11: Paul's Jewish identity; Acts and the letters distinguished; later traditions of his death marked");
ok(/Galatians 2:1–10/.test(t11) && /The accounts differ/.test(t11) && /does not say that the law of Moses is worthless/.test(t11) && /does not mean that every feature of later councils/.test(t11), "era 11: Acts 15 and Galatians 2 compared; no disparagement of the law; no equation with later councils");
ok(/almost all scholars accept seven letters/.test(t11) && /authorship and inspiration are different questions/.test(t11) && /Origen said that only God knows/.test(t11), "era 11: traditional authorship and scholarly judgment distinguished");
ok(/Lucius Junius Gallio/.test(t11) && /about AD 51–52/.test(t11) && /do not by themselves establish what Paul said or did/.test(t11) && /whether they are the same man is uncertain/.test(t11), "era 11: the Gallio inscription and the limits of the evidence");
ok(/Junia is a woman's name/.test(t11) && /Homilies on Romans 31/.test(t11) && /scholars debate it/.test(t11) && /this page does not argue that question/.test(t11), "era 11: women co-workers presented accurately, without settling questions of office");
ok(/There was no single moment when Christians and Jews parted/.test(t11) && /never been revoked/.test(t11) && /rejected or accursed by God/.test(t11), "era 11: no single parting of the ways; no replacement");
// Era 12 (A6): the fulfillment of God's plan.
ok(/This era has no dates/.test(e12.when) && /It is not for you to know the times or moments/.test(e12.when) && /CCC 673/.test(t12) && !/\b(in|by|before|after|around|about|until|year) (AD )?\d{3,4}\b/.test(t12.replace("about AD 180", "")), "era 12: no dates or speculative chronology for the end");
ok(/not a coded timetable of the future/.test(t12) && /Domitian/.test(t12) && /plausible but not certain/.test(t12) && /scholarly readings of the book's first setting, not certainties/.test(t12), "era 12: Revelation in its genre and setting; authorship and date questions acknowledged");
ok(/does not identify any person, nation, institution or event of any time with the figures of Revelation/.test(t12) && /refused to pronounce on the name of the Antichrist/.test(t12) && /all such predictions have failed/.test(t12), "era 12: no identification of contemporary figures and no Antichrist or date predictions");
ok(/Resurrection is not reincarnation/.test(t12) && /CCC 1013/.test(t12) && /Daniel 12:2/.test(t12) && /2 Maccabees 7/.test(t12) && /John 5:28–29/.test(t12) && /John 11:25/.test(t12) && /Romans 8:22/.test(t12) && /1 Corinthians 15:20/.test(t12) && /1 Thessalonians 4:13/.test(t12) && /Revelation 21:4/.test(t12), "era 12: the resurrection passages; resurrection is not reincarnation");
ok(/CCC 988–1060/.test(t12) && /What the Church teaches:/.test(t12) && /What is image:/.test(t12) && /What is not known:/.test(t12) && /God predestines no one to hell/.test(t12) && /never pronounces that any particular person has been lost/.test(t12) && /CCC 1861/.test(t12), "era 12: defined teaching, imagery and speculation distinguished; no judgment of anyone's destiny");
ok(/not a sign of weak faith/.test(t12) && /scrupulosity/.test(t12) && /\/topic\/trusting-god-when-anxious#when-anxiety-does-not-lift/.test(t12) && /not a sign of failure in faith/.test(e12.contentNote) && !/\b(terrifying|be afraid|you will burn|eternal torment|lake of fire|turn or burn)\b/i.test(t12), "era 12: hope without fear; distress is not spiritual failure; pastoral links");
ok(SH.publishedEras.filter((e) => e.number < 12).every((e) => t12.includes(`(${SH.eraHref(e)}#`)) && /Made explicitly in the New Testament/.test(t12) && /Made by later Christian reading/.test(t12) && /never been revoked/.test(t12), "era 12: links into every earlier era; explicit links and later readings distinguished");
ok(["/learn/foundations", "/start", "/start#ocia", "/prayer", "/bible-study", "/learn/studies", "/topic/who-is-jesus", "/topic/what-is-the-church", "/topic/what-happens-at-mass"].every((h) => t12.includes(`](${h})`)) && /There is no pressure/.test(t12), "era 12: the conclusion offers the existing next steps, without pressure");
// "the desert road from Jerusalem to Gaza" (Acts 8:26) is the biblical road, not modern commentary.
for (const [name, text] of [["era 11", t11.replace("road from Jerusalem to Gaza", "road")], ["era 12", t12]]) {
  ok(!/\b(obsolete|Gaza|West Bank|Zionis\w*|Palestin\w*|State of Israel)\b/i.test(text), `${name}: no claim that Jewish worship is obsolete, and no modern political commentary`);
  ok(!/\b(rapture|the end will come in|date of the end is|mark of the beast is|the antichrist is)\b/i.test(text), `${name}: no end-times calculations or identifications`);
}
ok(e11.readings.concat(e12.readings).filter((r) => /^(Luke|Matthew|Mark|John|Acts|Romans|Galatians|Philemon|James|Hebrews|[12] Corinthians|[12] Thessalonians|[12] Peter|Revelation)\b/.test(r.passage)).every((r) => /New Testament reading/.test(r.why)), "eras 11–12: New Testament readings are marked as such");
for (const [name, text] of [["era 1", t1], ["era 2", t2], ["era 3", t3], ["era 4", t4], ["era 5", t5], ["era 6", t6], ["era 7", t7], ["era 8", t8], ["era 9", t9], ["era 10", t10], ["era 11", t11], ["era 12", t12], ["overview", JSON.stringify(SH.overview) + SH.covenantNote]]) {
  ok(!/\b(replaced|superseded|rejected by God|Christ-?killers|deicide|perfidious)\b/i.test(text.replace("rejected or accursed by God", "")), `${name}: no replacement or anti-Jewish language`);
  ok(!/\b(proves?|proven|confirms?|verif(y|ies|ied)) (that )?(the Bible|Genesis|Abraham|the patriarchs|the Flood|the Exodus|Moses|the plagues|Sinai|the events|Joshua|the conquest|Jericho|David|Solomon|the Temple|the monarchy|the kingdom|Kings|Elijah|Hezekiah|Isaiah|the exile|Daniel|Cyrus|Ezra|the return|the Maccabees|Hanukkah|Herod|the Septuagint|Jesus|the Gospels|the Incarnation|the virginal conception|the Resurrection|the empty tomb)\b/i.test(text), `${name}: no claim that evidence proves the narrative`);
  ok(!/\byou should\b|\bif you are (being|in)\b/i.test(text), `${name}: no individual pastoral advice`);
  ok(!/New American Bible|NABRE/.test(text), `${name}: Scripture is not quoted from the NABRE (it is linked)`);
}
ok(/never been revoked/.test(JSON.stringify(SH.overview)) && /Nostra Aetate 4/.test(JSON.stringify(SH.overview)), "overview: the Old Covenant never revoked; Nostra Aetate 4");
ok(SH.publishedEras.every((e) => e.leads.jewish.length > 0), "every era presents Jewish tradition in its own right");
// Quotations are from the Douay-Rheims (the Catholic standard, CLAUDE.md), labelled; check:scripture-quotations verifies
// the wording. No King James quotation remains.
for (const [name, text] of [["era 1", t1], ["era 2", t2], ["era 3", t3], ["era 4", t4], ["era 5", t5], ["era 6", t6], ["era 7", t7], ["era 8", t8], ["era 9", t9], ["era 10", t10], ["era 11", t11], ["era 12", t12]]) {
  const dr = [...text.matchAll(/(?:, Douay-Rheims| in the Douay-Rheims)\)/g)].length;
  ok(dr >= 5, `${name}: Douay-Rheims quotations are labelled (found ${dr})`);
  ok(!/, King James Version\)/.test(text), `${name}: no King James quotation`);
}

// 6. No explanation copied from a topic: no 12-word run shared with any topic paragraph.
const shingles = new Set();
// Quotations (of the Catechism or Scripture) are sources, not copied explanation, and are left out on both sides.
const words = (s) => s.replace(/“[^”]*”/g, " ").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
for (const t of C.topics) for (const p of t.explanation ?? []) { const w = words(p); for (let i = 0; i + 12 <= w.length; i++) shingles.add(w.slice(i, i + 12).join(" ")); }
for (const era of SH.publishedEras) for (const s of era.sections) for (const p of s.paragraphs) {
  const w = words(SH.plainText(p));
  let shared = false;
  for (let i = 0; i + 12 <= w.length && !shared; i++) shared = shingles.has(w.slice(i, i + 12).join(" "));
  ok(!shared, `${era.slug}#${s.id}: a paragraph repeats a topic's wording instead of linking it`);
}

// 7. Bookmarks, search and crisis behaviour.
const saved = C.savableItems();
ok(saved["page:salvation-history"]?.href === SH.SH_HREF, "the overview can be saved");
for (const era of SH.publishedEras) ok(saved[`page:salvation-history-${era.slug}`]?.href === SH.eraHref(era), `${era.slug} can be saved`);
ok(!Object.keys(saved).some((k) => future.some((e) => k === `page:salvation-history-${e.slug}`)), "future eras cannot be saved");
const { searchEntries } = await import(`${R}/content/search-entries.ts`);
const entries = searchEntries();
const shEntries = entries.filter((e) => e.href.startsWith(SH.SH_HREF));
ok(shEntries.length === 1 + SH.publishedEras.length, `one search entry for the overview and each published era (found ${shEntries.length})`);
ok(shEntries.every((e) => e.safety === "avoid-in-crisis"), "Salvation History is never offered under crisis guidance");
const { buildIndex, search } = await import(`${R}/lib/search.ts`);
const { crisisResults } = await import(`${R}/lib/crisis.ts`);
const si = buildIndex(entries);
const top = (q, n) => search(si, q).slice(0, n).map((r) => r.entry.href);
for (const q of ["salvation history", "story of the bible", "bible timeline"]) ok(top(q, 3).includes(SH.SH_HREF), `search "${q}" finds the overview in the top 3 (${top(q, 3)})`);
for (const [q, href] of [["Noah", SH.eraHref(e1)], ["Tower of Babel", SH.eraHref(e1)], ["Joseph in Egypt", SH.eraHref(e2)], ["patriarchs", SH.eraHref(e2)], ["Hagar", SH.eraHref(e2)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Exodus", SH.eraHref(e3)], ["Passover", SH.eraHref(e3)], ["burning bush", SH.eraHref(e3)], ["Red Sea", SH.eraHref(e3)], ["plagues of Egypt", SH.eraHref(e3)], ["Sinai", SH.eraHref(e4)], ["golden calf", SH.eraHref(e4)], ["Tabernacle", SH.eraHref(e4)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Jericho", SH.eraHref(e5)], ["Rahab", SH.eraHref(e5)], ["Judges", SH.eraHref(e5)], ["Deborah", SH.eraHref(e5)], ["Gideon", SH.eraHref(e5)], ["Jephthah", SH.eraHref(e5)], ["Samson", SH.eraHref(e5)], ["Ruth", SH.eraHref(e5)], ["Naomi", SH.eraHref(e5)], ["promised land", SH.eraHref(e5)], ["King David", SH.eraHref(e6)], ["Saul", SH.eraHref(e6)], ["Goliath", SH.eraHref(e6)], ["Jonathan", SH.eraHref(e6)], ["Bathsheba", SH.eraHref(e6)], ["Nathan", SH.eraHref(e6)], ["Absalom", SH.eraHref(e6)], ["Solomon", SH.eraHref(e6)], ["Davidic covenant", SH.eraHref(e6)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Elijah", SH.eraHref(e7)], ["Elisha", SH.eraHref(e7)], ["Amos", SH.eraHref(e7)], ["Hosea", SH.eraHref(e7)], ["Micah", SH.eraHref(e7)], ["Naboth", SH.eraHref(e7)], ["Jezebel", SH.eraHref(e7)], ["Ahab", SH.eraHref(e7)], ["Hezekiah", SH.eraHref(e7)], ["Josiah", SH.eraHref(e7)], ["divided kingdom", SH.eraHref(e7)], ["Samaria", SH.eraHref(e7)], ["Jonah", SH.eraHref(e7)], ["Immanuel", SH.eraHref(e7)], ["exile", SH.eraHref(e8)], ["Babylonian exile", SH.eraHref(e8)], ["Lamentations", SH.eraHref(e8)], ["Cyrus", SH.eraHref(e8)], ["Ezra", SH.eraHref(e8)], ["Zerubbabel", SH.eraHref(e8)], ["dry bones", SH.eraHref(e8)], ["Second Temple", SH.eraHref(e8)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
// Doctrine stays with its topic: these find the era, but the topic that explains the teaching still ranks above it.
for (const [q, href] of [["Moses", SH.eraHref(e3)], ["Day of Atonement", SH.eraHref(e4)], ["Ten Commandments", SH.eraHref(e4)], ["Shema", SH.eraHref(e4)], ["Joshua", SH.eraHref(e5)], ["Hannah", SH.eraHref(e6)], ["David", SH.eraHref(e6)], ["Temple", SH.eraHref(e6)], ["Jeremiah", SH.eraHref(e8)], ["Ezekiel", SH.eraHref(e8)], ["Nehemiah", SH.eraHref(e8)], ["new covenant", SH.eraHref(e8)], ["suffering servant", SH.eraHref(e8)], ["Malachi", SH.eraHref(e8)], ["Tobit", SH.eraHref(e8)]]) ok(top(q, 15).includes(href), `search "${q}" finds ${href} in the top 15 (${top(q, 15)})`);
for (const [q, href] of [["Hanukkah", SH.eraHref(e9)], ["Judas Maccabeus", SH.eraHref(e9)], ["Pharisees", SH.eraHref(e9)], ["Sadducees", SH.eraHref(e9)], ["Essenes", SH.eraHref(e9)], ["Dead Sea Scrolls", SH.eraHref(e9)], ["Herod the Great", SH.eraHref(e9)], ["Hasmoneans", SH.eraHref(e9)], ["Alexander the Great", SH.eraHref(e9)], ["Second Temple", SH.eraHref(e9)], ["Annunciation", SH.eraHref(e10)], ["Pontius Pilate", SH.eraHref(e10)], ["Mary Magdalene", SH.eraHref(e10)], ["Zacchaeus", SH.eraHref(e10)], ["Caiaphas", SH.eraHref(e10)], ["Transfiguration", SH.eraHref(e10)], ["Sermon on the Mount", SH.eraHref(e10)], ["Herod the Great", SH.eraHref(e10)]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Maccabees", SH.eraHref(e9)], ["Messiah", SH.eraHref(e9)], ["Judith", SH.eraHref(e9)], ["Sirach", SH.eraHref(e9)], ["Last Supper", SH.eraHref(e10)], ["Crucifixion", SH.eraHref(e10)], ["John the Baptist", SH.eraHref(e10)], ["birth of Jesus", SH.eraHref(e10)], ["new covenant", SH.eraHref(e10)], ["magi", SH.eraHref(e10)]]) ok(top(q, 15).includes(href), `search "${q}" finds ${href} in the top 15 (${top(q, 15)})`);
for (const [q, href] of [["original sin", "/topic/original-sin"], ["creation", "/topic/creation"], ["evolution", "/topic/creation-and-evolution"], ["salvation", "/topic/how-are-we-saved"], ["ten commandments", "/topic/ten-commandments"], ["confession", "/topic/confession"], ["psalms", "/prayer/scripture"], ["Isaiah 22", "/topic/peter-the-rock"], ["keys of the kingdom", "/topic/peter-the-rock"], ["Eucharist", "/topic/what-is-the-eucharist"], ["resurrection", "/topic/resurrection"], ["Holy Spirit", "/topic/who-is-the-holy-spirit"], ["Ascension", "/topic/ascension"], ["Last Supper", "/topic/what-is-the-eucharist"], ["Crucifixion", "/topic/was-jesus-crucified"], ["Pilate", "/topic/was-jesus-crucified"], ["purgatory", "/topic/purgatory"], ["Septuagint", "/topic/what-is-the-bible"], ["Messiah", "/topic/who-is-jesus"], ["Beatitudes", "/topic/what-did-jesus-teach"]]) ok(top(q, 1)[0] === href, `search "${q}" still opens ${href} first (${top(q, 1)})`);
// A6: eras 11 and 12. Names and themes in the top 5; broad book titles, which many resources share, in the top 10.
const [h11, h12] = [SH.eraHref(e11), SH.eraHref(e12)];
for (const [q, href] of [["Shavuot", h11], ["Lydia", h11], ["Phoebe", h11], ["Junia", h11], ["Gallio", h11], ["Cornelius", h11], ["Barnabas", h11], ["Priscilla and Aquila", h11], ["Matthias", h11], ["Paul journeys", h11], ["Patmos", h12], ["second coming", h12], ["last judgment", h12]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Acts of the Apostles", h11], ["Council of Jerusalem", h11], ["Ethiopian eunuch", h11], ["Pentecost", h11], ["Book of Revelation", h12], ["end times", h12]]) ok(top(q, 10).includes(href), `search "${q}" finds ${href} in the top 10 (${top(q, 10)})`);
// Doctrine stays with its topic: the topic that explains the teaching ranks above the era.
const rank = (q, href) => search(si, q).findIndex((r) => r.entry.href === href);
for (const [q, topic, href] of [["Pentecost", "/topic/pentecost", h11], ["Stephen", "/topic/stephen-first-martyr", h11], ["hell", "/topic/hell", h12], ["last judgment", "/topic/what-happens-when-we-die", h12]]) ok(rank(q, topic) >= 0 && rank(q, topic) < rank(q, href), `search "${q}": ${topic} ranks above the era`);
for (const q of ["I am afraid of hell and want to die", "end it all"]) ok(!crisisResults(q, search(si, q)).some((r) => r.entry.href.startsWith(SH.SH_HREF)), `crisis search "${q}" offers no Salvation History page`);
// A7 search terms: book, place and period queries find their era; doctrine still opens its topic first.
for (const [q, href] of [["Moses", SH.eraHref(e3)], ["Book of Acts", h11], ["conversion of Paul", h11], ["Saint Paul", h11], ["Gentiles", h11], ["Persian period", SH.eraHref(e8)], ["Hellenistic", SH.eraHref(e9)], ["Leviticus", SH.eraHref(e4)], ["Shema", SH.eraHref(e4)], ["Psalms", SH.eraHref(e6)], ["new Jerusalem", h12], ["antichrist", h12], ["millennium", h12], ["666", h12]]) ok(top(q, 5).includes(href), `search "${q}" finds ${href} in the top 5 (${top(q, 5)})`);
for (const [q, href] of [["Antioch", h11], ["Genesis", SH.eraHref(e1)], ["Isaiah", SH.eraHref(e7)], ["Jeremiah", SH.eraHref(e8)], ["Daniel", SH.eraHref(e8)], ["Revelation", h12], ["seven churches", h12], ["Paul", h11], ["heaven", h12], ["purgatory", h12]]) ok(top(q, 10).includes(href), `search "${q}" finds ${href} in the top 10 (${top(q, 10)})`);
for (const [q, topic] of [["heaven", "/topic/heaven"], ["purgatory", "/topic/purgatory"], ["Holy Spirit", "/topic/who-is-the-holy-spirit"], ["Eucharist", "/topic/what-is-the-eucharist"], ["Trinity", "/topic/what-is-the-trinity"], ["Revelation", "/topic/divine-revelation"], ["Peter", "/topic/peter-the-rock"]]) ok(top(q, 1)[0] === topic, `search "${q}" still opens ${topic} first (${top(q, 1)})`);
ok(!search(si, "rapture").some((r) => r.entry.href.startsWith(SH.SH_HREF)), "search \"rapture\" offers no era (the page does not discuss it)");
for (const q of ["I want to kill myself", "I want to die", "my husband hits me", "suicide"]) ok(!crisisResults(q, search(si, q)).some((r) => r.entry.href.startsWith(SH.SH_HREF)), `crisis search "${q}" offers no Salvation History page`);

// 8. Housekeeping (D12): the objection count on Learn is derived from the data.
const learnSrc = read("app/learn/page.tsx");
// 2026-12-16: "All 47 objections" linked to a page answering 185. Both numbers are now derived, and labelled apart.
ok(!/All 41 objections/.test(learnSrc) && /All \$\{objectionTotal\} objections answered/.test(learnSrc) && /\$\{objectionCount\} common objections in everyday words/.test(learnSrc), "Learn derives the objection counts from the data");

// 9. The built pages (npm run build).
const APP = `${R}/.next/server/app`;
if (!existsSync(APP)) problems.push("(no build found: run `npm run build` first)");
else {
  const pages = new Map();
  (function walk(dir) {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".html")) pages.set(p.slice(APP.length, -5), readFileSync(p, "utf8"));
    }
  })(APP);
  const built = [...pages.keys()].filter((k) => k.startsWith(SH.SH_HREF));
  ok(JSON.stringify(built.sort()) === JSON.stringify([SH.SH_HREF, ...SH.publishedEras.map(SH.eraHref)].sort()), `exactly the overview and the published eras are built (${built})`);
  const all = [...pages.values()].join("\n");
  ok(!futureLink.test(all), "no built page links a future era");
  const ov = pages.get(SH.SH_HREF) ?? "";
  ok(future.every((e) => ov.includes(e.title.replace("'", "&#x27;")) || ov.includes(e.title)) && (ov.match(/In preparation<\/span>/g) ?? []).length === future.length, "the overview lists every future era as in preparation");
  ok(future.length > 0 || (/All twelve eras are written/.test(ov) && !/of 12 eras are written so far/.test(ov) && !/in preparation/i.test(ov)), "A6: the overview no longer speaks of eras in preparation");
  ok(ov.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"salvation-history\\"`), "overview: the Save button uses the registered bookmark id");
  ok(/kind="page"|Save/.test(ov) && /not yet been reviewed/.test(ov) && /Draft/.test(ov), "overview: save button and Draft label");
  for (const era of SH.publishedEras) {
    const h = pages.get(SH.eraHref(era)) ?? "";
    for (const s of era.sections) ok(h.includes(`id="${s.id}"`), `${era.slug}#${s.id} is on the page`);
    for (const id of ["people", "read", "how-the-story-continues", "go-deeper"]) ok(h.includes(`id="${id}"`), `${era.slug}#${id} is on the page`);
    ok(/Content note: /.test(h) && /Draft/.test(h) && /not yet been reviewed/.test(h), `${era.slug}: content note and Draft label`);
    ok(h.includes(`\\"kind\\":\\"page\\",\\"id\\":\\"salvation-history-${era.slug}\\"`), `${era.slug}: the Save button uses the registered bookmark id`);
    const { prev, next, upcoming } = SH.eraNeighbors(era);
    ok(prev ? h.includes(`href="${SH.eraHref(prev)}"`) : h.includes("‹ Overview"), `${era.slug}: previous link`);
    ok(next ? h.includes(`href="${SH.eraHref(next)}"`) : upcoming ? h.includes("Next era, in preparation") : h.includes("Overview ›") && h.includes(`href="${SH.SH_HREF}"`), `${era.slug}: next link, the next era shown unlinked, or (last era) the overview`);
    ok(!h.includes("Next era, in preparation") || Boolean(upcoming), `${era.slug}: no stale "in preparation" card`);
    // A7 Step 1 (docs/evidence/ne4a-batch-a7-step-1.md): presentation only; the text is protected by the snapshots above.
    const t = h.replace(/<!-- -->/g, "");
    const hrefs = (s) => [...s.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    const ids = era.sections.map((s) => s.id);
    const end = ["people", "read", "how-the-story-continues", "go-deeper"];
    const contents = t.split('<details id="in-this-era"')[1]?.split("</details>")[0] ?? "";
    ok(/^[^>]*class="[^"]*group/.test(contents) && !/^[^>]*\sopen/.test(contents) && contents.includes(`· ${ids.length} sections`), `${era.slug}: the contents are a closed disclosure naming ${ids.length} sections`);
    ok(JSON.stringify(hrefs(contents.split("</ol>")[0])) === JSON.stringify(ids) && JSON.stringify(hrefs(contents.split("</ol>")[1] ?? "")) === JSON.stringify(end), `${era.slug}: the contents link every section in order, then the end matter`);
    ok(contents.includes('<nav aria-label="In this era"'), `${era.slug}: the contents are a named navigation list`);
    const side = t.split('<nav aria-label="In this era" class="hidden')[1]?.split("</nav>")[0] ?? "";
    ok(JSON.stringify(hrefs(side)) === JSON.stringify([...ids, ...end]), `${era.slug}: the wide-screen contents column lists the same links`);
    ok(t.indexOf('<nav aria-label="In this era" class="hidden') < t.indexOf("<h1"), `${era.slug}: the contents column comes before the article in reading order`);
    era.sections.forEach((s, i) => {
      const sec = t.split(`<section id="${s.id}"`)[1]?.split("</section>")[0] ?? "";
      ok(sec.indexOf(`Section ${i + 1} of ${ids.length}`) >= 0 && sec.indexOf(`Section ${i + 1} of ${ids.length}`) < sec.indexOf(`id="${s.id}-title"`), `${era.slug}#${s.id}: "Section ${i + 1} of ${ids.length}" above its title`);
      const foot = sec.slice(sec.lastIndexOf("<p "));
      ok(JSON.stringify(hrefs(foot)) === JSON.stringify(ids[i + 1] ? [ids[i + 1], "in-this-era"] : ["in-this-era"]) && (!ids[i + 1] || foot.includes(`Next: ${s === era.sections[i] ? era.sections[i + 1].title.replace(/'/g, "&#x27;") : ""}`)), `${era.slug}#${s.id}: ends with ${ids[i + 1] ? "Next and " : ""}Contents`);
      if (s.note) ok(sec.includes(`id="${s.id}-note"`) && /<aside/.test(sec), `${era.slug}#${s.id}: its boxed note is in the section, open`);
    });
    ok(!/<details[^>]*>(?:(?!<\/details>)[\s\S])*<aside/.test(t), `${era.slug}: no boxed note is inside a disclosure`);
    const sources = t.split('<details id="sources"')[1]?.split("</details>")[0] ?? "";
    const res = C.resourcesFor(era.deeper.resources);
    ok(!/^[^>]*\sopen/.test(sources) && sources.includes(`Show all ${res.length} sources`), `${era.slug}: the sources are a closed disclosure naming all ${res.length}`);
    ok(res.every((r) => sources.includes(`href="${r.url.replace(/&/g, "&amp;")}"`)), `${era.slug}: every source of the era is inside the panel`);
    ok(t.includes(`Era ${era.number} of 12</p>`) && t.includes(`Told in ${era.told.replace(/^The /, "the ")}`.replace(/'/g, "&#x27;")), `${era.slug}: the era number and the books it is told in`);
  }
  ok((pages.get("/learn") ?? "").includes(`href="${SH.SH_HREF}"`), "Learn links the overview");
  ok((pages.get("/topic/salvation-history") ?? "").includes(`href="${SH.SH_HREF}"`), "the salvation-history topic links the overview");
  // A7: the overview's threads, the Home link and the story back-links.
  for (const c of SH.covenantThread) ok(ov.includes(`href="${SH.eraHref(SH.publishedEras[c.era - 1])}#${c.section}"`), `overview: the covenant stop "${c.title}" links its section`);
  for (const th of SH.threads) {
    ok(ov.includes(`id="${th.id}"`), `overview: the ${th.id} thread is on the page`);
    for (const s of th.stops) ok(ov.includes(`href="${SH.eraHref(SH.publishedEras[s.era - 1])}#${s.section}"`), `overview: ${th.id} stop "${s.title}" links its section`);
  }
  const home = pages.get("/index") ?? "";
  ok(home.includes(`href="${SH.SH_HREF}"`) && home.includes("The Story of Salvation"), "Home: the Learn the Faith card links the overview");
  for (const [slug, { era: n, section }] of Object.entries(SH.storyTopics)) ok((pages.get(`/topic/${slug}`) ?? "").includes(`href="${SH.eraHref(SH.publishedEras[n - 1])}#${section}"`), `/topic/${slug} links its era section`);
  for (const slug of ["coping-with-grief", "catholic-funerals-and-grief", "trusting-god-when-anxious", "abuse-crisis", "heaven", "hell", "purgatory", "confession"]) ok(pages.has(`/topic/${slug}`) && !(pages.get(`/topic/${slug}`) ?? "").includes(">Read it in the story<"), `/topic/${slug} exists and has no story back-link`);
  // A2 (plan §10): Foundations unit 3 and the OCIA subject "Sacred Scripture" each link the overview once.
  const unit3 = (pages.get("/learn/foundations") ?? "").split('id="unit-3"')[1]?.split('id="unit-4"')[0] ?? "";
  ok(unit3.includes(`href="${SH.SH_HREF}"`), "Foundations unit 3 links the overview");
  const ocia = (pages.get("/start") ?? "").split('id="ocia-scripture"')[1]?.split("</article>")[0] ?? "";
  ok(ocia.includes(`href="${SH.SH_HREF}"`), "the OCIA subject Sacred Scripture links the overview");
  // "All N objections" is the total answered on topic pages (as Defend the Faith counts them); the curated list is
  // labelled as common objections in everyday words, so the two numbers are not confused (2026-12-16).
  const n = C.commonArguments.reduce((a, g) => a + g.items.length, 0);
  const total = C.debateTopics.reduce((a, t) => a + t.debate.perspectives.reduce((k, p) => k + p.arguments.length, 0), 0);
  const learnHtml = (pages.get("/learn") ?? "").replace(/<!-- -->/g, "");
  ok(learnHtml.includes(`All ${total} objections answered`) && learnHtml.includes(`${n} common objections in everyday words`), `Learn shows the real objection counts (${total} in all, ${n} common)`);
}

console.log(`Salvation History: ${SH.publishedEras.length} of ${SH.eras.length} eras published; ${SH.publishedEras.reduce((a, e) => a + e.sections.length, 0)} sections`);
if (problems.length) { console.log(problems.slice(0, 40).join("\n")); console.log(`${checks - problems.length}/${checks} salvation-history checks passed`); process.exit(1); }
console.log(`${checks}/${checks} salvation-history checks passed`);
