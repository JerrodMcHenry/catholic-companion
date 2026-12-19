# Spiritual warfare and deliverance review

**Package for:** A priest appointed to, or experienced in, authorized deliverance ministry (ideally with the clinical reviewer's input on the boundary between spiritual and mental-health language).
**Priority:** Highest (safety-critical). **Items:** 6 (Critical 3; Medium 3); 3 block a private beta. **Estimated time:** 2–4 hours (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.
**Content version:** the owner names the commit or date when sending this package; review that version (see `docs/review/feedback-process.md`).

## About Catholic Companion

**Catholic Companion** is a free, non-commercial website (not yet public) that explains the Catholic faith to newcomers and helps Catholics pray and live it: teaching topics, a Journey to Catholicism and OCIA companion, Faith & Life guidance for hard times, a Prayer Companion, the Daily Catholic Companion (formerly Today with Christ) (the day's liturgy and readings), a Liturgical Bible Study, novenas, seasonal journeys, an Examination of Conscience, Advanced Catholic Studies and a parish finder. It has no accounts, advertising or tracking. Much of the explanatory text was drafted with AI assistance and checked against cited sources by automated tools; **no qualified person has reviewed it yet**, and it claims no ecclesiastical approval. Your review is of the specific items listed below, not of the whole application.

## Purpose of this review

Confirm that the Spiritual Warfare section and related prayers reflect Church teaching and practice, avoid sensationalism and superstition, keep exorcism and deliverance prayers within their proper limits, and never present illness or distress as demonic.

**How to see each item:** the owner will give you either a private beta address or a local copy (`npm run build && npm start`, then `http://localhost:3000`). Each item lists its page route (for example `/topic/confession`) and, where useful, the source file in the project where the text lives. You do not need to read anything not listed.

## Background for this package

Start with `/category/spiritual-warfare`, `/prayer/spiritual-protection` (notice: lay Catholics do not use exorcism or deliverance prayers, address demons or try to "bind" spirits; anxiety, depression and illness are not signs of demonic activity), and the topics named in the items below. Held recordings for this area remain held (release item P1-8).

## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
| 9.1 | Critical | Yes / Yes | /category/spiritual-warfare (10 topics) | Whole section | Balanced, sober, faithful? |
| 9.2 | Critical | Yes / Yes | /topic/exorcism-and-deliverance, /topic/satan-and-demons, /topic/occult-practices (`content/topics/spiritual-warfare.ts`) | Terms (oppression, obsession, infestation); when to contact a priest; no self-diagnosis. Spiritual Warfare Phase 8B, 2026-12-19: /topic/exorcism-and-deliverance now says that unusual experiences "do not establish that demonic activity is occurring, and they should not be used to diagnose it" (SW-R2) | Accurate? Any instruction a layperson could misuse? |
| 9.6 | Critical | Yes / Yes | `/prayer/spiritual-protection` (DL3) | The lay protection prayers (Sign of the Cross, Our Father, the short St Michael antiphon, Leo XIII's prayer to St Michael in its 1925 text (DL3 closeout), Guardian Angel prayer, "Visit, we beseech Thee"), and the guidance that exorcism and deliverance formulas are reserved, and that anxiety or illness is not evidence of demonic activity | Is anything here inappropriate for lay use, or anything missing? |
| 9.3 | Medium | No / No (recommended) | /topic/sacramentals (`content/topics/spiritual-warfare.ts`) | No "charm" language; the Miraculous Medal and private revelation. Spiritual Warfare Phase 8B, 2026-12-19: the medal sentence was corrected; it now cites Directory on Popular Piety 206 only for the 1830 apparitions and "never to be regarded as a talisman", and CCC 67 for private revelation (SW-R4) | Is the corrected sentence accurate and well balanced? |
| 9.4 | Medium | No / No (recommended) | The teaching that replaced the passages formerly attributed to Fr. Chad Ripperger (/topic/spiritual-warfare, /topic/temptation), and the List of Virtues PDF on /topic/capital-sins (`content/topics/spiritual-warfare.ts`) | Until Spiritual Warfare Phase 6B (2026-12-18) this item covered two passages attributed to Fr. Ripperger. Phase 6B removed both; the replacement sentences rest on the Catechism (CCC 405, 1811, 2847). The only Ripperger item left is a link to his List of Virtues PDF, labelled as a supplementary study aid; the PDF itself has not been reviewed (SW-R5) | Is the replacement teaching sound, and is the PDF suitably framed? |
| 9.5 | Medium | No / No (recommended) | Held candidates: the devil (2), the occult (1), exorcism (2); rejected deliverance prayers | `docs/evidence/multimedia.md`, Phase 7 | Watch; suitable? Do you agree with the rejections? |

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

CCC 391–395, 1673, 2115–2117, 2850–2854; the Rite of Exorcism (De Exorcismis, 1999) as described, not reproduced; the sources cited in each topic.

## Known limitations

Some topics quote or link to contemporary authors whose permissions are also pending (package 10).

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

Unresolved, the Spiritual Warfare section should not be shown to beta testers who are distressed or vulnerable; it blocks public release.

*Generated from `docs/review/register.md` by `scripts/review/build-register.mjs`; item wording comes from `docs/review-packages.md`.*
