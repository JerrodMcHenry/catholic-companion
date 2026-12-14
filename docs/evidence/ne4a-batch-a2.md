# NE4A Batch A2: Salvation History: Passover, Exodus, Sinai and covenant worship (2026-12-13)

Baseline: the committed `5e860ff` (NE4A Batch A1, approved by the owner). I confirmed it before starting: a clean tree,
`main` level with `origin/main`, and nothing staged. The baseline export was saved before any change.

Everything added is *Draft*. Nothing here has had qualified, human or ecclesiastical review. Matching a text against
its source is not review, and neither are the automated checks. No review item was closed or downgraded.

## 1. Scope

**Built, as authorized:**
- Era 3, "Passover and the Exodus" (`/learn/salvation-history/passover-and-the-exodus`, Exodus 1–18);
- Era 4, "Sinai: Covenant, Law and Worship" (`/learn/salvation-history/sinai`, Exodus 19–40, Leviticus, Numbers,
  Deuteronomy);
- their integration into the overview, previous/next navigation, search and bookmarks;
- the educational connections the approved plan assigns to A2 (plan §10): one `next` link from Foundations unit 3 and
  one `deeper` link from the OCIA subject "Sacred Scripture", both to the overview;
- the check updates and these documents.

**Not built:**
- A3 and later batches; NE4B, NE4C, NE4D, NE4E, NE5 and NE6;
- no route beyond the two era pages; no navigation tab; no change to Today;
- no resource alias mechanism (the duplicate PBC 2001 resource stays deferred);
- no dependency, account, database or backend.

The A1 architecture is reused unchanged: the two future-era entries became `PublishedEra` objects in
`content/salvation-history.ts`, and the overview, the era page, search, Saved and the Learn card pick them up through
`publishedEras`. No page or component file changed. Eras 1–2 are byte-for-byte as approved: the check compares them with
`docs/evidence/salvation-history-a1-snapshot.json`, taken from `5e860ff`. Era 2 needed no edit. Its last line already
leads into Exodus 1:8, and its "Next era" control became a link automatically.

The overview now shows four available eras and eight "in preparation". The covenant thread's Sinai stop now links
`sinai#the-covenant-sealed`.

## 2. Era 3: Passover and the Exodus

**Sections (stable ids):**
- `a-new-king`;
- `shiphrah-and-puah`;
- `the-birth-of-moses`;
- `moses-in-midian`;
- `the-burning-bush`;
- `moses-objects`;
- `moses-and-pharaoh`;
- `the-plagues`, with the note "The hardening of Pharaoh's heart";
- `the-passover`, with the note "Passover then and now";
- `the-firstborn`;
- `the-sea`;
- `the-song-of-the-sea`;
- `manna-and-water`;
- `amalek-and-jethro`, with the note "What history can say".

**Coverage:** Israel in Egypt after Joseph; forced labor; the order to kill newborn boys. Shiphrah and Puah, with the
ambiguity of "Hebrew midwives" and the Talmud's identification of them with Jochebed and Miriam. The rescue of Moses,
with five women named as its agents and *tevah* also used for Noah's ark. Moses' upbringing, the killing and his flight.
Zipporah and Jethro. The burning bush and the divine name, with the practice of writing "the LORD" (CCC 206–209).
Moses' objections, the obscure Exodus 4:24–26 (which is called obscure), and Aaron. "Let my people go" as freedom to
worship. The plagues, with Psalms 78 and 105 and no naturalistic theory. The Passover's institution, memorial,
children's question, the "mixed multitude" and the meaning of *pesach*. The firstborn. The sea, *yam suph*, and no site
proposed. The Song of Moses and of Miriam. Marah, manna and quail, the Sabbath, and the water from the rock. Amalek
(first mention of Joshua; no model for violence; later Amalek commands left to a later era). Jethro's sacrifice and
advice, and the arrival at Sinai.

**Invention:** no motive, dialogue or detail is invented. Where the text is silent (Moses' motives in Exodus 2; the
reason for Exodus 4:24–26; why only Miriam is punished in Numbers 12; Nadab and Abihu's offense) the page says so.

**People (10):** Shiphrah and Puah, Jochebed, Pharaoh's daughter, Moses, Miriam, Aaron, Zipporah, Jethro, Pharaoh (not
identifiable), Joshua. Each line links a section. None is a biography; the narrative is not treated as established
biography.

**Readings (9):** Exodus 1:8–2:10, 3:1–15, 12:1–28, 14:10–31, 15:1–21, 16; Psalm 105:23–45; Wisdom 10:15–21 (marked
"a much later reflection, written in Greek"); 1 Corinthians 10:1–13 (marked "a New Testament reading").

## 3. Era 4: Sinai: Covenant, Law and Worship

**Sections (stable ids):**
- `at-the-mountain`;
- `the-ten-commandments`;
- `the-covenant-sealed`, with the note "Reading the hard laws";
- `the-golden-calf`;
- `mercy-and-renewal`;
- `the-tabernacle`;
- `priests-and-levites`;
- `offerings-and-sacrifice`;
- `holiness-and-purity`;
- `the-day-of-atonement`;
- `the-feasts`;
- `the-wilderness`;
- `the-spies`;
- `the-bronze-serpent`;
- `balaam`;
- `the-daughters-of-zelophehad`;
- `deuteronomy`, titled "Deuteronomy and the Shema", with the note "The Law, grace and mercy";
- `the-death-of-moses`, with the note "What history can say";
- `sinai-in-the-light-of-christ`.

**Selection, not reproduction:** the era picks the laws that matter for the covenant (the Decalogue, the Book of the
Covenant in outline, the offerings, purity, the Day of Atonement, the feasts, the Holiness Code, Deuteronomy's care for
the vulnerable) and does not list the rest.

**Covenant:** God's initiative first (Exodus 19:4–6; CCC 2061); the people's response; the ceremony of Exodus 24;
treaty comparisons presented as illuminating the form without reducing the covenant to a contract; the language of
belonging (Leviticus 26:12); the golden calf, intercession (CCC 2577) and renewal with Exodus 34:6–7 (CCC 210), traced
through Numbers, the Psalms, Joel and Jonah; Deuteronomy's "because the LORD loved you"; the stranger, the orphan and
the widow; "choose life". The Shema has its own section paragraph, its Jewish practice (Mishnah Berakhot 2:2) and the
links to the two existing topic sections on it. Scripture's covenant language is kept apart from later frameworks (the
A1 overview's covenant note already does this; nothing new was needed).

**People (12):** Moses, Aaron, Miriam, Nadab and Abihu, Bezalel and Oholiab, Joshua, Caleb, Korah, Eleazar, Balaam,
Phinehas, the daughters of Zelophehad (named).

**Readings (10):** Exodus 19:1–8 and 20:1–17, 24:1–11, 32:1–14 and 34:1–9; Leviticus 16 and 19; Numbers 21:4–9;
Deuteronomy 6:1–9, 30:11–20 and 34; Psalm 95; Hebrews 9:1–14 (marked "a New Testament reading").

## 4. The distinctions, carried in prose

- **Setting and composition** are kept apart in both "What history can say" notes; the era texts give no dates.
  `check:salvation-history` enforces this: from Exodus on, a BC date may appear only inside a boxed note.
- **Biblical instruction, ancient practice, Second Temple development and later Jewish tradition** are the four
  labelled layers of "Passover then and now". The Seder is not projected onto the Exodus or the Last Supper ("not the
  later Seder"). The Mishnah is dated "about A.D. 200". CCC 1340 ("in the course of the Passover meal") is kept and
  reconciled with Carol Meyers's point that the Seder's order came later.
- **Explicit New Testament readings and typology** are separated in the "How the story continues" columns and in
  "Sinai in the light of Christ", which states the method: setting, then the New Testament, then tradition. Each of
  its six connections (covenant and Last Supper; priesthood, sacrifice and Day of Atonement; Tabernacle and presence;
  ark and Mary; the Decalogue; the wilderness) ends with a link to the topic that already explains it. The
  ark-and-Mary paragraph says "This is typology" and that the New Testament does not state it outright.
- **Narration, ancient regulation, theological interpretation and current Catholic moral teaching** are separated in
  the note "Reading the hard laws" (section 9).

## 5. Historical evidence

Kept apart: evidence for the general setting (Semitic presence in the Delta; thirteenth-century building projects;
Pi-Ramesses as the probable Raamses; the Egyptian form of the name Moses) and evidence for specific events (none; no
Egyptian record of the Exodus, the plagues or Moses; no trace of the wilderness journey; Sinai's location unknown). The
Merneptah stele is described as showing Israel in Canaan by the late thirteenth century BC and nothing about its
origins. The fifteenth- and thirteenth-century proposals, the symbolic reading of 1 Kings 6:1's 480 years, the "smaller
group" reconstruction and the minimal view are all set out, and none is endorsed. Both directions are refused: "The
silence of Egyptian records does not show that nothing happened, and the evidence for the setting does not show that
it did." No chronology is presented as required belief (CCC 62; *Dei Verbum* 11–12). Composition: the legal
collections, Deuteronomy and Josiah, exilic or post-exilic final form, and Hittite and Assyrian treaty comparisons, all
attributed to "most scholars" or "many", with the Pontifical Biblical Commission (1993) on the historical-critical
method and no theory required. Deir Alla is in the note, dated and limited ("It does not date the events of Numbers").

Not adopted: naturalistic explanations of the plagues or the sea, any crossing site, any Sinai site, and any
identification of the pharaoh. Hayes's description of Ramesses II as "Eighteenth Dynasty" (a slip; he was Nineteenth)
is not repeated, and no dynasty is named.

## 6. Sources and verification (opened and read, 2026-12-13)

**Scripture.** Every King James quotation was checked word for word against the Project Gutenberg KJV text (Exodus 1:8,
2:22, 3:5, 3:14–15, 4:22, 5:1, 6:6–7, 7:5, 12:14, 12:26–27, 12:38, 14:13, 14:30, 15:2, 15:20–21, 16:15, 19:4–8, 20:2,
22:21, 24:8, 25:8, 31:18, 32:32, 33:11, 34:6, 34:28, 40:34; Leviticus 16:29–30, 19:2, 19:18, 19:34, 25:10, 26:12;
Numbers 6:24–26, 11:29, 12:13, 15:41, 24:17, 27:7; Deuteronomy 6:4–5, 7:7–8, 8:3, 10:18–19, 18:15, 30:19, 34:9–10;
Psalm 78:24–25; Hosea 11:1; John 1:14, 1:29, 3:14; Luke 9:31; 1 Corinthians 5:7; Revelation 15:3). Luke 9:31's Greek
*exodos* and Wisdom 16:6–7 and 19 were read in the Greek on New Advent; the Book of Wisdom is paraphrased, not quoted.
The Catholic Encyclopedia's "Book of Wisdom" supports "written in Greek". No NABRE wording is reproduced.

**Catechism.** Paragraph text read for CCC 62, 121, 130, 206–211, 311, 369, 582, 613–614, 1093–1094, 1151, 1221,
1339–1340, 1363, 1366–1367, 1539–1541, 1610, 1963–1964, 1967, 1972, 2057, 2061, 2070, 2072, 2100, 2106, 2130, 2170,
2267, 2414, 2575–2577 and 2676. Every quotation was matched to the paragraph text. *Dei Verbum* 11–15 and *Lumen
Gentium* 9 were read on vatican.va.

**Fathers (New Advent, public domain):**
- Origen, *On First Principles* 3.1.10–11: the sun that melts wax and hardens mud;
- Origen, *Against Celsus* 1.60: Balaam's star and the Magi;
- Justin Martyr, *Dialogue with Trypho* 90: Moses' outstretched hands as the Cross;
- Augustine, Letter 55.16.29: the fifty days and the finger of God.

**Scholarship:**
- Christine Hayes, Yale RLST 145, lectures 7–11 (transcripts read): Pi-Ramesses, Semitic labor, the Merneptah stele,
  the 480 years, the name Moses, treaty forms, Milgrom and Klawans on ritual and moral impurity, and Deuteronomy on the
  plains of Moab;
- Bible Odyssey articles (Society of Biblical Literature), each read in full:
  - Egypt (John Kaltner);
  - Pharaoh (Scott B. Noegel);
  - Passover (Carol Meyers);
  - Sacrifice in Ancient Israel (William K. Gilders);
  - Day of Atonement (Marc Zvi Brettler);
  - The Plagues of Egypt (John Huddlestun);
  - Red Sea (Philip Yoo);
  - Sinai (Benjamin Sommer);
  - Miriam (Hanna Tervanotko);
  - The Shema (Shawna Dolansky);
  - Tablets and Treaties (Bruce Wells);
  - The Worship of the Golden Calf (Baruch J. Schwartz);
  - The Story of Balaam (Jo Ann Hackett).

  Brettler's description of Hebrews as "supersessionist" is his view. The era instead reads Hebrews "in its own
  setting" and links the existing topic section of that name.

**Jewish sources (Sefaria API; the default English, the William Davidson Edition, CC-BY-NC; Onkelos in the Metsudah
translation):**
- Mishnah: Pesachim 10:4–5; Berakhot 1:5 and 2:2; Yoma 8:9; Makkot 1:10 (both the seven-year and the seventy-year
  opinion);
- Talmud:
  - Sotah 11b;
  - Megillah 10b;
  - Megillah 31a (the last day of Passover reads Exodus 13:17–15:26; Shavuot reads "In the third month"; Yom Kippur
    reads Leviticus 16);
  - Rosh Hashanah 17b;
  - Berakhot 26b (the opinion that the prayers correspond to the offerings, one of two views);
  - Pesachim 68b;
  - Taanit 9a;
- Targum Onkelos on Numbers 24:17.

All are described, not quoted.

**Not used:**
- Josephus on the Passover lamb count: the downloaded Gutenberg file did not contain the passage, so it is not cited.
- The Congregation for Divine Worship's 2008 letter on the divine name was not fetched; the era relies on CCC 209
  instead.
- Britannica returned a bot challenge, and drbo.org a missing page.

## 7. Reuse and teaching connections

**Links into existing topics (41 anchored links checked in the build; no topic text changed):**
- `who-is-god#the-name-god-gave`, `#the-shema-in-its-setting`;
- `why-did-jesus-die#passover-and-the-lamb`, `#sacrifice-and-the-day-of-atonement`;
- `mass-in-scripture#the-passover`, `#the-last-supper-and-the-passover`, `#the-manna`, `#the-blood-of-the-covenant`;
- `mass-as-sacrifice#what-sacrifice-meant`, `#passover-and-covenant`, `#hebrews-in-its-own-setting`,
  `#made-present-not-repeated`;
- `real-presence#john-6-in-context`, `#the-jewish-roots`;
- `ten-commandments` (and `#ten-words`, `#why-the-numbering-differs`, `#still-binding`);
- `how-catholics-decide-right-and-wrong#a-law-revealed`;
- `confession#mercy-in-israel-then-and-now`;
- `bishops-priests-deacons#old-testament-priesthood`;
- `trinity-in-scripture#the-shema-and-jesus`;
- `why-go-to-mass-on-sunday#the-sabbath-and-the-lords-day`;
- `immaculate-conception#the-ark-of-the-covenant`, `#what-typology-shows-and-what-it-does-not`;
- `eucharistic-adoration#the-tabernacle`;
- `what-is-the-church#the-assembly-at-sinai`;
- `easter-vigil#the-readings`;
- `salvation-history#israels-worship-remembers`, `#not-a-story-of-replacement`.

The 12-word duplicate check passes: no era paragraph repeats a topic's wording.

**Lessons:** `typology`, `christian-and-jewish-readings`, `eucharistic-sacrifice`, `covenant-and-law`,
`new-law-of-the-gospel`, `church-and-jewish-people`.

**Resources reused:**
- `st-yale-ot-8`, `st-yale-ot-10`;
- `justin-dialogue-trypho-100`;
- `sefaria-pesachim-10`, `sefaria-mishnah-yoma-8-9`;
- `video-barron-who-is-god` (the burning bush);
- `video-pitre-passover-last-supper`;
- `video-barron-sacrifice-covenant-banquet`;
- `video-broussard-re-crucify` (the Mass makes present, does not repeat);
- `pbc-jewish-people-2001`, `pbc-interpretation-1993`.

**Resources added (20; 2,064 in all):**
- `yale-rlst145-lecture-7`, `-9` and `-11` (general resources, as in A1, since study resources must belong to a lesson);
- ten Bible Odyssey articles;
- `origen-first-principles-3-1`, `augustine-letter-55`;
- five Sefaria texts.

**Educational connections:** Foundations unit 3 gains `next: The Story of Salvation, era by era`; the OCIA subject
"Sacred Scripture" gains the same `deeper` link (plan §10). Both are checked in the built pages.

## 8. Search, bookmarks and navigation

**Search:** two new entries (title, books and people, section titles, description), both `avoid-in-crisis`. Measured
ranks:
- top 3: "burning bush" 1; "Passover", "Sinai", "golden calf", "Miriam", "manna", "plagues of Egypt" 2; "Exodus" 3;
- lower: "Red Sea" 4; "Tabernacle" 5; "Moses" 6; "Day of Atonement" 7; "Ten Commandments" 7; "Shema" 12.

The topics that explain the doctrine stay first: "ten commandments" still opens `/topic/ten-commandments`, and the
existing topic-first tests are unchanged. Two section titles were chosen with search in mind: "The crossing of the Red
Sea" (the Catechism's usage) and "Deuteronomy and the Shema". The search code is unchanged.

**Bookmarks:** `page:salvation-history-passover-and-the-exodus` and `page:salvation-history-sinai` come from
`publishedEras`. In the browser all five pages were saved and listed on Saved.

**Previous/next:** Era 2 → 3 → 4 are links. Era 4's next is Era 5, shown "in preparation" and unlinked. No source
file or built page links a future era.

**Navigation:** both routes highlight Learn (`check:navigation`).

## 9. Safeguards and difficult passages

**Content notes** open both eras:
- Era 3: slavery, the killing of newborn boys, the plagues, the firstborn, the drowning;
- Era 4: laws permitting slavery and death, the golden calf killings, wilderness deaths, war;

each with "not a model for harming anyone".

**Framing in the text:**
- **The hardened heart:** all three Exodus formulations, Romans 9; Origen; and CCC 311 ("not taught as God forcing a
  person to sin").
- **The firstborn:** "one of the hardest passages in Scripture"; not softened, not explained away (*Verbum Domini*
  42); the Talmud's teaching against rejoicing (Megillah 10b).
- **The plagues and the sea:** judgment on oppression and on Egypt's gods, as the text presents them; no natural
  explanation.
- **Amalek and the wilderness battles:** not a pattern for violence today.
- **The golden calf killings, Korah, and Peor and Phinehas:** narrated as ancient judgment on covenant betrayal, with
  "no person or group warrant to punish others in God's name".

**"Reading the hard laws"** (note):
- *Dei Verbum* 15 on what is "incomplete and temporary";
- slavery regulated, not approved (CCC 2414);
- the death penalty, with the Mishnah's restraint and CCC 2267;
- laws about women (Numbers 30; Deuteronomy 24; Matthew 19:8; CCC 1610, 369);
- violence in God's name (CCC 2106);
- the ritual and civil law and the New Law (CCC 1972), and the moral law that still binds (CCC 2070, 2072).

**Other passages:**
- Purity: ritual impurity is "usually not a sin". Women's purity laws "do not teach that women or their bodies are
  sinful".
- Sacrifice is "not chiefly about punishment".
- Suffering is never presented as proof of sin.

**Language checks** cover all four eras: no "you should", no "if you are being or in", no pastoral, clinical, medical or
legal guidance. No crisis safeguard was changed; the four crisis queries offer no Salvation History page.

**Narrowed:** the conquest and the commands against Amalek and the Canaanites are left to A3. The note says only that
they "belong to a later era of the story".

## 10. The liturgy check difference (33916 → 33919), investigated

`scripts/checks/liturgy.mjs` (unchanged since DL2, `b20f794`) has no date-dependent logic. Its count varies in two
places:
- Part 6 makes one assertion for each `.ts`, `.tsx` or `.mjs` source file under `app/` and `components/` (that no page
  imports calendar build data).
- It also makes one assertion for each built client chunk (the chunk count is 24 in the Batch 9 baseline, in the A1
  export and now).

Between `f818a40` (Batch 9) and `5e860ff` (A1), `git diff --name-status` shows exactly three new files in those folders:
- `app/learn/salvation-history/page.tsx`;
- `app/learn/salvation-history/[era]/page.tsx`;
- `components/linked-text.tsx`.

**Explanation:** 33916 + 3 = 33919, so the difference is fully explained by those three files. It is not a change in
liturgy data or behavior. A2 adds no file in those folders, and the count stays 33919. No liturgy code or data was
touched.

## 11. Verification (against the baseline `5e860ff`)

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run check` | Exit 0 |
| Within it: safety, support levels, privacy, held recordings | 75/75 and 71/71; 18/18; 7/7; 72 held recordings, 0 problems |
| Within it: saints, learning, studies | 1100; 800 (798 + the unit 3 link and its build check); 18802 |
| Within it: liturgy | 33919 (unchanged; see §10) |
| Within it: Today, prayer, examination, Bible study, devotions, journeys | 9041; 753; 125; 6432; 489; 3137 |
| Within it: Scripture links, navigation | 4794 (4782 + the new reading links); 13315 (556 pages; the two routes highlight Learn) |
| Within it: depth | 8771 (8730 + 41: one per anchored topic link on the two new pages); Marian, Confession and suffering snapshots unchanged |
| Within it: **salvation-history** | **637/637** (291 at A1) |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run build`, `npm run export:verify` | Pass; 556 pages; 17,355 internal links and 2,658 anchors checked |
| `npm run review:register` | 253 items, 19 release blockers |

**New checks in `check:salvation-history`:**
- eras 1–2 identical to the approved snapshot;
- readings link their own first chapter for any book;
- from Exodus on, dates only in the evidence notes;
- 22 content safeguards for eras 3–4 (the women, the hardened heart, the firstborn, the Seder, Passover not obsolete,
  no speculative theories, evidence limits, explicit New Testament readings, God's initiative, no legalism, slavery,
  the death penalty, women, violence, purity, sacrifice, the Mass not repeated, Hebrews in its setting, the ark labelled
  typology, living Jewish practice, the Torah's composition, later and New Testament readings marked);
- the no-proof wording extended to the Exodus, Moses, the plagues and Sinai;
- every era presents Jewish tradition;
- King James labels counted for all eras;
- new search tests (top 5 for nine queries, top 15 for four whose doctrine lives in a topic, and "ten commandments"
  still opening its topic);
- the Foundations and OCIA links in the build.

**Export compared with the A1 baseline:**
- Routes 554 → 556, none missing; element ids 8,862 → 8,954, none missing.
- Crisis-notice pages 13 → 13.
- Main content changed on seven pages:
  - `/learn` and `/explore`: two more era links;
  - the overview: "4 of 12", two eras now available, and the covenant thread's Sinai link;
  - Era 2: only "Next era ›" is now a link;
  - `/learn/foundations` and `/start`: the new links;
  - `/resources`.
- 25 new external links: the 20 resources and the new chapter links.
- The one missing internal target is a renamed CSS chunk (a build hash).

**Browser (headless Chrome, production export):**
- 91 views of 13 pages: all four eras, the overview, Learn, `/topic/salvation-history`, `creation`, `original-sin`,
  `ten-commandments`, `mass-in-scripture`, Saved and Search.
- 7 settings: 320 and 390 wide, desktop, dark mode, and 200% text.
- No horizontal overflow; axe-core found 0 violations.
- All 70 era section and page anchors land in view.
- Bookmarks: five pages saved and listed on Saved.
- Full-page screenshots of both new eras and the overview were reviewed by eye: the boxed notes show their bold labels,
  and the chips, people list and previous/next render as in A1.

## 12. Permissions

- **Scripture:** quoted only from the King James Version, named, or as quoted by Church documents. The Book of Wisdom
  is paraphrased.
- **Church documents:** short quotations from vatican.va.
- **New Advent:** Fathers' texts in the public domain.
- **Yale lecture transcripts (CC BY-NC-SA) and Bible Odyssey:** paraphrased and attributed, not quoted.
- **Sefaria:** described, not quoted (Davidson texts CC-BY-NC).
- **Charts and timelines:** none reproduced.

## 13. Limitations and review requirements

**Review rows added (all "Not started"):**
- 1.24 (hard passages and laws);
- 2.38 (doctrinal weighting, including the Mass, the Law and the ark);
- 6.27 (Jewish readers; Passover and Yom Kippur as living feasts; evidence);
- 7.19 (content notes);
- 8.15 (children, slavery, women, religious violence);
- 10.30 (permissions);
- 11.47 (a biblical scholar, an Egyptologist or archaeologist, and a scholar of Second Temple and rabbinic Judaism);
- 12.14 (accessibility of the long pages).

**Points for qualified reviewers in particular:**
- the hard-laws note: whether "Regulating slavery is not approving it" and the death-penalty paragraph are weighted
  rightly;
- "Christians are not bound by the Torah's ritual and civil laws": CCC 1972 speaks of ritual and juridical
  observances;
- Exodus 4:24–26 and Numbers 12 left unexplained;
- "many scholars" on the age of Exodus 15;
- the Shavuot–Sinai link (Pesachim 68b; Augustine);
- the claim that the Priestly Blessing is used by Jews and Christians;
- the length of the two pages (14 and 19 sections).

**Not done:**
- the conquest and the Amalek commands (A3);
- the CDW 2008 letter;
- Josephus;
- any video beyond the verified registry.

## 14. Multimedia (NE5 gaps)

No new video was added. The eras reuse verified registry items:
- Barron on the burning bush;
- Pitre on Passover and the Last Supper;
- Barron on sacrifice, covenant and banquet;
- Broussard on the Mass not repeating Calvary;
- the Yale lectures.

**Still wanted from the priority publishers:**
- a Catholic introduction to Exodus and Passover (Cavins or Hahn);
- Pitre on the manna and the new Moses;
- an Aquinas 101 treatment of the Decalogue and natural law;
- a Catholic talk on Leviticus, sacrifice and holiness;
- a Jewish teacher on the Seder and on Yom Kippur;
- an Egyptologist's lecture on the Exodus evidence.

No sensitive recordings were added.

## 15. Files changed

- `content/salvation-history.ts`: eras 3 and 4 published; the covenant thread's Sinai section; the header notes.
- `content/resources.ts`: the "NE4A Batch A2" block (20 resources).
- `content/learning.ts`: Foundations unit 3 `next`.
- `content/ocia.ts`: "Sacred Scripture" `deeper`.
- `scripts/checks/salvation-history.mjs`: A2 checks (§11).
- `scripts/checks/navigation.mjs`: the two routes.
- `docs/evidence/ne4a-batch-a2.md` (new) and `docs/evidence/salvation-history-a1-snapshot.json` (new: the approved A1
  eras).
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md`.
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/*.md`.
