# Copyright and permissions review

**Package for:** A copyright attorney or experienced permissions professional; the rights holders themselves for inquiries (the owner sends them).
**Priority:** High (public release); not a beta blocker behind access control. **Items:** 37 (High (sacramental or obligation) 3; High 26; Medium 7; Low 1); 0 block a private beta. **Estimated time:** 10–20 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm what may be reproduced, what must stay linked only, and which permissions to request; review the draft inquiries.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Start with `docs/permissions-inventory.md` ("F4A reconciliation" and the drafts A–F). Nothing has been sent.

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 10.1 | High (sacramental or obligation) | No / Yes | Roman Missal people's responses (ICEL) (`content/topics/mass.ts`) | 41 Mass pages; /topic/mass-responses. Four longer quotations (flagged in The Holy Mass Phase 2, 2026-12-19): the reply to "Pray, brethren" (`mass-prayer-over-the-offerings`), "Lord, I am not worthy…" (`mass-invitation-to-communion`), the doxology after the Lord's Prayer (`mass-lords-prayer`) and the opening lines of the Sanctus (`mass-sanctus`) | Does our use fall within the policy, is the 2013 booklet still current, and is the footer acknowledgment sufficient? |
| 10.22 | High (sacramental or obligation) | No / Yes | New paraphrases and quotations (NE3 Batch 3 extension) | `mass-as-sacrifice`, `eucharistic-adoration`, `mass-consecration`, `/apologetics/oriental-orthodoxy`; `docs/evidence/ne3-batch-3.md`, Part II | Are the remaining quotations acceptable? Is any paraphrase too close to the NABRE or to ICEL texts? |
| 10.27 | High (sacramental or obligation) | No / Yes | New paraphrases and quotations (NE3 Batch 8) (`content/topics/sacraments.ts`) | `/topic/confession`, `/topic/why-confess-to-a-priest`, `/topic/mortal-and-venial-sin`; `docs/evidence/ne3-batch-8.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to the NABRE, to Sefaria's translations or to the 2011 Heidelberg translation? |
| 10.2 | High | No / Yes | Vatican and LEV texts: documents, papal quotations (including Phase 6B homilies), Compendium prayers (`content/topics/prayer.ts`) | Throughout; /topic/our-father, /topic/hail-mary | Is short attributed quotation acceptable? Draft A |
| 10.3 | High | No / Yes | Catechism quotations | Throughout | Does the notice meet the terms? |
| 10.4 | High | No / Yes | Scripture | Throughout | Spot-check 20 paraphrases for closeness |
| 10.5 | High | No / Yes | Archbishop Sheen's books (1936–1941) quoted and linked as Internet Archive scans; the held Vision Video recording | 6 pages; held list | Are they public domain? May we link the scans? |
| 10.6 | High | No / Yes | Contemporary authors (Barron, Schmitz, Akin, Heschmeyer, Scalia and others). Fr. Ripperger: link only since Spiritual Warfare Phase 6B (2026-12-18); the owner accepted the link-only use for the reproduction requirement on 2026-12-19 (Phase 8B, D3), which is not permission, legal advice or approval of the linked site (SW-R11) | Throughout | Is this fair use, or should we ask? Draft B |
| 10.9 | High | No / Yes | OpenStreetMap parish data (ODbL), OpenFreeMap and OpenMapTiles | /find-a-parish | Is our attribution and dataset notice compliant? |
| 10.11 | High | If the liturgical calendar is in the beta / Yes | Liturgical calendar facts (DL1B), as shown on `/liturgical-calendar`, `/today` and the homepage (DL2) | `content/liturgy/transcribed/`, `public/liturgy/` | Is the compilation acceptable as it is? Is the structure our own, rather than the USCCB's selection and arrangement? Should anything be removed (for example the votive-Mass phrases)? |
| 10.12 | High | If the Prayer Companion is in the beta / Yes | Prayer texts (DL3): `content/prayers.ts`; record `docs/evidence/dl3-prayer-permissions.md` | 26 texts from the Baltimore Catechism (1885/1921), the Raccolta (1910) and Blessed Be God (1925, added in the DL3 closeout); short formulas; the texts linked rather than reproduced | Is each public-domain conclusion sound? Is the treatment of the Divine Mercy, St Michael, Creed and Liturgy of the Hours texts right? |
| 10.17 | High | No / Yes | Material that stays quoted after the F5C corrections (Checkpoints 4–6) | `docs/evidence/f5c-permissions-corrections.md` (“What remains quoted” and the Checkpoint 6 section) | Is each retained item acceptable on the stated basis? Do any Bible Study themes still follow the NABRE too closely? Are our own translations of public-domain originals free to use? |
| 10.18 | High | No / Yes | New Scripture paraphrases and notes (NE3 Batch 1) | The six Batch 1 topics; `docs/evidence/ne3-batch-1.md` (“Permissions”) | Are any paraphrases too close to the NABRE? Are the remaining quotations acceptable? |
| 10.19 | High | No / Yes | New Scripture paraphrases and notes (NE3 Batch 2) | The five Batch 2 topics; `docs/evidence/ne3-batch-2.md` (“Permissions”) | Are any paraphrases too close to the NABRE? Are the remaining quotations acceptable? |
| 10.20 | High | No / Yes | New Scripture paraphrases and notes (NE3 Batch 2 extension) | `what-did-jesus-teach`, `divinity-of-jesus`, `ascension`, `understanding-the-four-gospels`; `docs/evidence/ne3-batch-2.md` (“Permissions”) | Are any paraphrases too close to the NABRE? Are the remaining quotations acceptable? |
| 10.21 | High | No / Yes | New Scripture paraphrases and notes (NE3 Batch 3) | The six Batch 3 topics; `docs/evidence/ne3-batch-3.md` ("Permissions") | Are any paraphrases too close to the NABRE? Are the remaining quotations acceptable? |
| 10.23 | High | No / Yes | New paraphrases and quotations (NE3 Batch 4) | The seven Batch 4 topics; `docs/evidence/ne3-batch-4.md` ("Permissions") | Are the remaining quotations acceptable? Is any paraphrase too close to the NABRE? |
| 10.24 | High | No / Yes | New paraphrases and quotations (NE3 Batch 5) | The seven Batch 5 topics and the hedge on `catholic-bible-books`; `docs/evidence/ne3-batch-5.md` ("Permissions") | Are the remaining quotations acceptable? Is any paraphrase too close to the NABRE? |
| 10.25 | High | No / Yes | New paraphrases and quotations (NE3 Batch 6) | The six Batch 6 topics; `docs/evidence/ne3-batch-6.md` ("Permissions") | Are the remaining quotations acceptable? Is any paraphrase too close to the NABRE? |
| 10.26 | High | No / Yes | New paraphrases and quotations (NE3 Batch 7) (`content/topics/prayer.ts`) | The Batch 7 topics, `/topic/the-rosary`, `/topic/hail-mary` and the `/prayer/rosary` link; `docs/evidence/ne3-batch-7.md` ("Permissions") | Are the remaining quotations acceptable? Is any paraphrase too close to the NABRE or to the Catholic Encyclopedia? |
| 10.28 | High | No / Yes | New paraphrases and quotations (NE3 Batch 9) (`content/topics/apologetics.ts`) | `/topic/problem-of-evil`; `docs/evidence/ne3-batch-9.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.29 | High | No / Yes | New paraphrases and quotations (NE4A Batch A1) | `/learn/salvation-history` and eras 1–2; `docs/evidence/ne4a-batch-a1.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.30 | High | No / Yes | New paraphrases and quotations (NE4A Batch A2) | Eras 3–4; `docs/evidence/ne4a-batch-a2.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.31 | High | No / Yes | New paraphrases and quotations (NE4A Batch A3) | Eras 5–6; `docs/evidence/ne4a-batch-a3.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.32 | High | No / Yes | New paraphrases and quotations (NE4A Batch A4) | Eras 7–8; `docs/evidence/ne4a-batch-a4.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.33 | High | No / Yes | New paraphrases and quotations (NE4A Batch A5) | Eras 9–10; `docs/evidence/ne4a-batch-a5.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.34 | High | No / Yes | New paraphrases and quotations (NE4A Batch A6) | Eras 11–12; `docs/evidence/ne4a-batch-a6.md` ("Permissions") | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.35 | High | No / Yes | New paraphrases and quotations (NE4B–NE4C) | `content/scripture/books-1.ts` to `books-6.ts`, `content/scripture/how-we-got.ts`, 89 new resources in `content/resources-scripture.ts` | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.36 | High | No / Yes | New paraphrases and quotations (NE4D–NE4E) | `content/church-history/periods-1.ts` to `periods-4.ts`, `content/beliefs/beliefs-1.ts` to `beliefs-3.ts`, 33 primary-source resources in `content/resources-history.ts` and 124 videos, articles and courses in `content/resources-history-media.ts` | Are the quotations within fair use or the public domain? Is any paraphrase too close to its source? |
| 10.7 | Medium | No / No (recommended) | Teresa of Calcutta's name and words (`content/topics/saints.ts`) | /topic/teresa-of-calcutta | Is this acceptable? Draft C |
| 10.8 | Medium | No / No (recommended) | Other traditions' texts (Qur'an translations, LDS, Watchtower, OCA and others) | Debate sections; tradition pages | Acceptable? |
| 10.10 | Medium | No / No (recommended) | Recordings and printable PDFs | 365 recordings; 4 guides | Confirm that linking needs no permission |
| 10.13 | Medium | No / No (recommended) | Saint profiles (DL4): quotations in the 13 new profiles (Augustine's *Confessions* IX.11, Pilkington translation, 1876; Newman, *Meditations and Devotions*, 1893) and the external biography links (`docs/evidence/dl4-saint-links.json`) |  | Is each quotation public domain, and is linking (not copying) Vatican News, the Dicastery and vatican.va appropriate? |
| 10.14 | Medium | No / No (recommended) | DL5 examinations: linked only (USCCB, Archdiocese of Washington and Diocese of Arlington brochure, Catholic Review, Jesuits); the public-domain Act of Contrition (Baltimore Catechism) reused |  | Is linking to each appropriate? |
| 10.15 | Medium | No / No (recommended) | DL6B: links to St. Paul Center (Hahn), Word on Fire (Barron) and Catholic Productions (paid); the *Catena Aurea* on isidore.co (the Matthew and Mark pages state the 1842 Oxford translation; the Luke and John pages state no edition, but DL6C phrase-matching found their text in the Oxford 1843 and 1845 scans: Luke 28/40, John 21/40, control 0/40; `docs/evidence/dl6c-verification.md`) |  | Is linking appropriate? Is the isidore.co text of Luke and John the public-domain Oxford translation? |
| 10.37 | Medium | No / No (recommended) | The Holy Mass (Phase 2, 2026-12-19): /mass and /category/mass (its alias) (`content/topics/mass.ts`) | The guided Order describes each response with a marker ("Spoken response", "Sung or recited together", "Listen attentively", "Silent prayer", "No congregational response", "Response varies") and reproduces no official text; `npm run check:mass` tests 28 phrases. Three existing part titles are the opening words of a text ("Lord, Have Mercy", "Lift Up Your Hearts", "Lord, I Am Not Worthy") and appear as names. The rite's name "Pray, brethren" is used once. The printed guides (Grand Rapids; the Spanish booklet of the Diocese of Fort Wayne-South Bend, inspected 2026-12-19: Misal Romano, tercera edición © 2014 USCCB–Conferencia Episcopal Mexicana) are linked, not copied. Phase 3 (2026-12-19): the Spanish guide is also on /topic/first-time-at-mass and in the Follow introduction ("en español", `lang="es"`), still linked only; the title was confirmed from the file itself. No official text was added to the "At this moment" strips. Phase 4 (2026-12-19): the "Go to a moment" index on /mass lists the 41 existing part titles only; no new response, quotation or official text was added anywhere, and the consolidated people's missal remains out of scope | Are the titles and the single rite name acceptable? Is linking the publishers' PDFs enough? |
| 10.16 | Low | No / No (recommended) | DL7: eight novena texts and the USCCB litanies and antiphons, linked only (USCCB; Diocese of La Crosse; Archdiocese of Los Angeles; Marian Fathers; Society of the Little Flower; Claretians; Catholic Culture); no text copied (checked) |  | Is linking appropriate? Is any linked copy unauthorized? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

Rights holders' published policies (USCCB NABRE and Catechism; ICEL; LEV); ODbL 1.0; U.S. public-domain rules by publication date and renewal.

## Known limitations

This project has no legal advice yet; nothing in the inventory is a legal conclusion.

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

Unresolved rows marked as blocking prevent public distribution; link-only or removal are fallbacks for most rows.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
