# Historical and interreligious review

**Package for:** A Church historian; a reader experienced in Catholic–Jewish relations (Passion and Holy Week items); readers from the traditions described (fairness, release item P1-9).
**Priority:** High. **Items:** 17 (High 8; Medium 9); 1 block a private beta. **Estimated time:** 4–8 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm historical claims and uncertainty labels (saints, councils, Church history), fair representation of other Christian traditions and religions, and Jewish–Catholic sensitivity in Passion-related studies and journeys.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Jewish–Catholic items: 6.9 (Passion studies: Palm Sunday A/B/C, Good Friday, Lent 3–5, readings about the Pharisees, the Temple and Israel) and 6.10 (Holy Week journey notice: the Passion must never be read as blaming the Jewish people, then or now; CCC 597–598; Nostra Aetate 4).

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 6.1 | High | No / Yes | /topic/church-history-overview, /topic/early-church, /topic/council-of-nicaea, /topic/great-schism, /topic/protestant-reformation, /topic/who-are-the-church-fathers (`content/topics/history.ts, content/topics/index.ts`) | Historical summaries | Accurate, balanced, current scholarship? |
| 6.2 | High | Yes / Yes | /topic/jose-sanchez-del-rio (`content/topics/saints.ts`) | The Cristero conflict | Fair and accurate? |
| 6.3 | High | No / Yes | /topic/thomas-more-and-john-fisher (`content/topics/saints.ts`) | The English Reformation | Fair to all Christians? |
| 6.4 | High | No / Yes | /topic/paul-miki-and-companions, /topic/korean-martyrs, /topic/uganda-martyrs, /topic/pedro-calungsod (`content/topics/saints.ts`) | Persecution contexts | Accurate and fair? |
| 6.6 | High | No / Yes | /topic/maximilian-kolbe (`content/topics/saints.ts`) | The Holocaust context and the note on 1930s publications; **with a reviewer experienced in Catholic–Jewish relations** | Is the page respectful and accurate? |
| 6.7 | High | No / Yes | /apologetics and the 9 tradition pages | How each tradition is described | Would a member recognize the description of their own faith? |
| 6.8 | High | No / Yes | The 13 DL4 profiles (`content/topics/saints.ts`, `everydayLife`) | Historical claims and uncertainty labels; especially Isidore (legends), Juan Diego (historicity debated; the Nican Mopohua), Kateri (Jesuit sources; colonization), Martin de Porres (racism in colonial Lima), Joseph (Gospels and later apocrypha), Edith Stein (Jewish–Catholic relations, with a Jewish reader if possible) | Is each claim accurate and each uncertainty fairly stated? Would Indigenous and Jewish readers find their history respected? |
| 6.9 | High | If the Bible Study is in the beta / Yes | DL6B studies on the Passion (Palm Sunday A, B, C; Good Friday), Lent 3–5, and Ordinary Time readings about the Pharisees, the Temple and Israel | Jewish–Catholic sensitivity: the studies cite CCC 597–598 (no collective Jewish responsibility for Christ's death) and avoid hostile framing | Is every theme free of anti-Jewish framing? |
| 6.5 | Medium | No / No (recommended) | /topic/polycarp-of-smyrna, /topic/perpetua-and-felicity, /topic/stephen-first-martyr (`content/topics/saints.ts`) | Dating and use of primary sources | Are the uncertainties stated correctly? |
| 6.10 | Medium | No / No (recommended) | `/spiritual-journeys`, Holy Week and the Paschal Triduum (DL8) | The notice that the Passion must never be read as blaming the Jewish people (CCC 597–598), and the Passion links | Is the safeguard adequate? |
| 6.11 | Medium | No / No (recommended) | `/topic/did-jesus-exist`, `/topic/faith-and-works`, `/topic/real-presence`, `/topic/council-of-nicaea` (NE3 Batch 0) (`content/topics/jesus.ts, content/topics/salvation.ts, content/topics/sacraments.ts, content/topics/index.ts`) | Tacitus now quoted in the Loeb translation the pages cite; the Joint Declaration's later associations (World Methodist Council 2006, Anglican Consultative Council 2016, World Communion of Reformed Churches 2017); the term transubstantiation dated to Lateran IV (1215); Socrates' account of the bishops at Nicaea checked and unchanged | Accurate and current? Is the Anglican act described correctly (“welcomed and affirmed its substance”)? |
| 6.12 | Medium | No / No (recommended) | `/topic/what-is-the-trinity`, `/topic/who-is-the-holy-spirit`, `/topic/trinity-in-scripture`, `/topic/does-god-exist` (NE3 Batch 1) (`content/topics/god.ts, content/topics/index.ts`) | Historical claims: Ignatius (about 110), Justin (about 155) and Irenaeus (about 180) as witnesses, with the debate about Justin's “second place” stated; Arius's letter (Theodoret 1.4); the Arian use of Proverbs 8:22 and Athanasius's answer; Nicaea (325) and Constantinople (381), canon 1 and the Pneumatomachi; Basil (about 375) and Gregory of Nazianzus (380); the Book of Wisdom's language, place and date (NABRE introduction: about fifty years before Christ; earlier dates in older scholarship); Isaiah 40–55 and the exile (NABRE introduction) | Accurate and current? Are the dates and the scholarly debates stated as current scholarship would state them? |
| 6.13 | Medium | No / No (recommended) | `/topic/who-is-the-holy-spirit`, `/topic/trinity-in-scripture` (NE3 Batch 1); with Orthodox and Jewish readers where possible (`content/topics/god.ts, content/topics/index.ts`) | The Orthodox position on the filioque, paraphrased from the Orthodox Church in America; the 2003 North American Orthodox–Catholic agreed statement: history (Toledo 589, Leo III, 1014) and two recommendations, verified from the official text and presented as a recommendation, not a binding decision (final source verification, `docs/evidence/ne3-batch-1.md` §10); Rashi's reading of Genesis 1:26, paraphrased | Would an Orthodox or Jewish reader recognize their position as stated? |
| 6.14 | Medium | No / No (recommended) | `/topic/did-jesus-exist`, `/topic/resurrection`, `/topic/incarnation` (NE3 Batch 2) (`content/topics/jesus.ts`) | Historical claims: Josephus, *Antiquities* 18.3.3 (Whiston) with the authenticity debate as summarised by Lawrence Mykytiuk (BAS), 18.5.2 and 20.9.1; Pliny, *Letters* 10.96 (about 112); Tacitus (unchanged); Luke 3:1–2 and first-century setting; Gospel dates from the NABRE introductions (Mark around 70; Luke 80–90; John the 90s); 1 Corinthians 15:3–7 as an older formula (NABRE note); the "What history can and cannot show" paragraph; the arguments and counter-arguments on the empty tomb and the appearances; the dates of the councils (325, 431, 451, 681) | Accurate and current? Is any consensus overstated, or any skeptical argument weakened? |
| 6.15 | Medium | No / No (recommended) | `/topic/incarnation`, `/topic/why-did-jesus-die`, `/topic/who-is-jesus` (NE3 Batch 2); with Oriental Orthodox, Assyrian, Reformed and Jewish readers where possible (`content/topics/jesus.ts`) | The Oriental Orthodox and Assyrian Churches, with the 1973 Paul VI–Shenouda III and 1994 John Paul II–Mar Dinkha IV declarations (read in the official vatican.va texts); penal substitution stated from the Westminster Confession 8.4–8.5 (perspective filed under Protestantism, naming the Reformed and evangelical traditions); Rashi on Isaiah 52:13–53 and Maimonides, *Kings and Wars* 11, paraphrased | Would a Coptic, Assyrian, Reformed or Jewish reader recognise their position as stated? |
| 6.16 | Medium | No / No (recommended) | `/topic/understanding-the-four-gospels` (new page, NE3 Batch 2 extension) (`content/topics/index.ts`) | The formation of the Gospels (CCC 126; Dei Verbum 18–19; Luke 1:1–4); the distinction between Church teaching (apostolic origin, historical character) and scholarly questions; each Gospel's traditional attribution, the NABRE introductions' majority views on authorship, date, place and audience, and the alternatives; Papias (via Eusebius), Irenaeus, Justin, Clement (via Eusebius), the Muratorian Fragment; the Synoptic problem (two-source, Farrer, Matthean priority, Griesbach) with none presented as doctrine; John's differences; genealogies, the Temple incident, the Passover date, the Our Father and the Resurrection accounts; Codex Sinaiticus; the Gospel of Thomas (Britannica); "Evidence, judgment and faith" | Is each scholarly position accurately described and fairly weighted? Is any traditional attribution or modern majority view presented as settled? Are the plausible explanations distinguished from unresolved difficulties? |
| 6.17 | Medium | No / No (recommended) | `/topic/what-did-jesus-teach`, `/topic/understanding-the-four-gospels`, `/topic/divinity-of-jesus` (NE3 Batch 2 extension); with Jewish readers where possible (`content/topics/jesus.ts, content/topics/index.ts`) | Jesus' teaching as rooted in Israel's Scriptures; his disputes as arguments within Judaism; the NABRE note that no Old Testament commandment demands hatred of an enemy; John's language about "the Jews" (with CCC 597); the Jewish reading of the Sabbath (NABRE note on John 5:17) | Would a Jewish reader recognise Judaism as described, and is anything implied that the Church does not teach? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

Nostra Aetate 4; CCC 597–598; Commission for Religious Relations with the Jews, Notes (1985) and "The Gifts and the Calling of God" (2015); the traditions' own official statements cited per item.

## Known limitations

Other traditions' sources are quoted briefly; their own readers have not reviewed them.

**How to record your review** (the full process is in `docs/review/feedback-process.md`; a reply by email or in a document is fine, and the owner transfers it):

1. **You:** name, qualification relevant to this package, and any limits on what you can judge.
2. **What you reviewed:** the package, the item IDs you covered (and any you did not), the content version (the commit or date the owner gave you), and the date of your review.
3. **Item by item:**

| Item ID | Decision (Approved / Approved with corrections / Not approved / Needs discussion / Outside my competence) | Finding (quote the passage) | Required correction (exact replacement text where possible) | Recommended improvement (optional) | Needs another specialist? Which? | Re-review needed after correction? |
|---|---|---|---|---|---|---|
| | | | | | | |

4. **Limits of your approval:** anything your approval does not cover.

"Approved with corrections" means the item may be used once the corrections are made exactly as written. Your review covers only the items and version you name; it is not an approval of the whole application.

## If these items stay unresolved

Unresolved, the app could misrepresent history or other faiths; blocks public release.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
