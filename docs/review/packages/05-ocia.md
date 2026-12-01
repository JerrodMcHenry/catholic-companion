# OCIA and conversion review

**Package for:** A parish or diocesan OCIA director.
**Priority:** High (sacramental). **Items:** 8 (High (sacramental or obligation) 5; Medium 3); 0 block a private beta. **Estimated time:** 2–4 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm that the Journey to Catholicism and OCIA companion describe the process accurately for U.S. parishes (unbaptized and baptized candidates, marriage situations, the Easter Vigil and other times of reception) and never suggest the app replaces parish formation.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Main route: `/start` (with `#ocia`, `#considering`, `#new-catholic`), the Becoming Catholic category and the topics named below.

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 3.1 | High (sacramental or obligation) | No / Yes | /start (Journey to Catholicism and the OCIA companion) | All stages, discussion questions and "bring to your catechist" prompts | Does anything contradict typical parish practice? |
| 3.2 | High (sacramental or obligation) | No / Yes | /topic/how-to-become-catholic, /topic/what-is-ocia, /topic/stages-of-ocia (`content/topics/becoming-catholic.ts`) | Terminology and the sequence of rites | Are the terms and stages correct? |
| 3.3 | High (sacramental or obligation) | No / Yes | /topic/catechumen-or-candidate, /topic/already-baptized (`content/topics/becoming-catholic.ts`) | The distinction for baptized Christians (they are not "converts") | Correct and respectful? |
| 3.4 | High (sacramental or obligation) | No / Yes | /topic/married-before-ocia, /topic/telling-family, /topic/after-becoming-catholic (`content/topics/becoming-catholic.ts, content/topics/index.ts`) | Sensitive situations and obligations after reception | Pastorally right, and does it point to the parish? |
| 3.8 | High (sacramental or obligation) | No / Yes | `/topic/sponsors-and-godparents`, `/topic/stages-of-ocia` (F3D) (`content/topics/becoming-catholic.ts`) | The practical role of sponsors and godparents; the canonical requirements (canons 872–874, 892–893); the Rite of Sending paragraph (the ritual book was not consulted); the name “Rite for Entrance into the Order of Catechumens”; the refined 43 OCIA descriptions and “Who this concerns” lines | Are the rite descriptions and terms correct for the current U.S. ritual book? Should the Rite of Sending be described more fully from the ritual book? |
| 3.5 | Medium | No / No (recommended) | Journey recordings (video-where-do-i-start and others on the becoming-catholic pages) | Basic-level recordings | Watch the priority-A items (Phase 8 queue); keep or remove? |
| 3.6 | Medium | No / No (recommended) | `/start#ocia` OCIA Companion (F3D; `content/ocia.ts`) | Seven learning areas and 43 subjects modelled on one parish's 2026–2027 curriculum; the 43 one-line descriptions; the "Who this concerns" lines on rite subjects (catechumens, baptized candidates); the reader notes on the 10 subjects not yet fully covered; the choice of starting page, video and objections for each subject | Is the structure suitable beyond one parish? Are the descriptions and the rite lines accurate? Is each starting page and objection the right one for a catechumen or candidate? |
| 3.7 | Medium | No / No (recommended) | Doctrine pages: "Common questions and objections" (F3D) | 85 doctrine pages (117 links) now list their related apologetics pages under that label, each with the objection it answers (from the Common Questions list); not on Faith & Life, crisis-support, saint or seasonal pages; the abuse question is not added automatically | Is each pairing relevant and pastorally suitable, and fairly worded toward other Christians? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

Order of Christian Initiation of Adults (current U.S. edition) as described; National Statutes for the Catechumenate; CCC 1229–1233, 1247–1249.

## Known limitations

Ritual text is not reproduced; descriptions are paraphrased. **The current approved U.S. ritual book (Order of Christian Initiation of Adults) was not consulted** when the rite descriptions were written (F3D); the Rite of Sending, Rite of Acceptance (Entrance), Rite of Election and Scrutinies are described briefly and marked as limited. Please check them against the ritual book.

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

Unresolved, newcomers could be misled about reception; blocks public release.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
