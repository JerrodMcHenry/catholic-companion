# Editorial review (Phase 8, 2026-11-29)

**What this is:**
- An automated and AI-assisted audit of the whole application, plus the corrections it led to.
- **It is not a theological, pastoral, historical or legal review**, and it substitutes for none of them.
- Every page still needs the qualified reviews in `docs/review-packages.md` before public release.
- No passage is marked human-reviewed anywhere in the project.

**Phase 8 definition:** this file, `docs/review-packages.md`, `docs/beta-testing-plan.md` and the Phase 8 section of `docs/release-readiness.md` follow the owner's Phase 8 brief: "Final Editorial Review and Release Readiness", 2026-11-29. That brief is the authoritative definition of Phase 8. Older references to "Phase 8" are superseded:
- The curriculum plan's "Phase 8 review requirements" in `docs/content-log.md` is now the qualified-review workstream inside this phase.
- The multimedia plan's final "before public release" step is now §4 of this phase.

## 1. Scope and method

| Area | Method | Result |
|---|---|---|
| Catechism references | `check-ccc` maps every cited paragraph to the vatican.va page that contains it | 629 references, 0 problems |
| Inline citations | `check-inline-cites` checks every CCC, Scripture and [cite:] link in topic text | 916 CCC, 583 Scripture and 67 expert links, 0 problems |
| Scripture quotations | `check-scripture` compares every “quoted” passage that has a reference with the NABRE chapter | 6 flagged. 1 real issue (a paraphrase shown in quotation marks), fixed; the others are a Mass text, a quotation from a teacher, and a translation of the Aramaic "Maranatha" |
| Outdated information | Scans for present-tense papal references, saint titles and relative time words | No current-pope or outdated-title errors. Sheen was beatified on 24 September 2026 (reported); the app calls him "Archbishop", which is still accurate |
| Private revelation | Every mention of Fátima, Lourdes, Guadalupe, the Miraculous Medal and apparitions | All are labelled as approved private revelation that need not be believed, except the Miraculous Medal on *Sacramentals*, now fixed |
| Doctrine and opinion labels | The authority labels on all 155 debate statements | 18 dogma, 72 doctrine, 62 apologetic argument, 2 pastoral reflection, 1 theological opinion. Every "dogma" label checked against a defining council or creed: Nicaea II, Trent, Vatican I, Florence and the Creed |
| Misattributed quotations | Scan for well-known misattributions | None presented as authentic; the pages that mention them say they are misattributed |
| Quotations without a reference | Paragraphs that quote but carry no citation | 101 paragraphs. Almost all name the source in the sentence: Church documents, liturgical texts, other traditions' own publications, or titles of linked pages. 5 named a speaker but gave no reference; references added |
| Repetition | Identical sentences of 14 words or more on different pages | 5. Each is a deliberate cross-page fact (for example the canon 919 exemption on both Mass pages); left as is |
| Technical language | The jargon scan of summaries | Specialist terms appear only on pages about those subjects (transubstantiation, infallibility, apostolic succession, indulgences) |
| Fairness to other traditions | Scan for pejorative terms; review of how each tradition is described | "Cult", "pagan", "heretic" and "apostate" appear only in historical quotations, in other authors' own words, or about ancient paganism. Tradition pages quote each tradition's own sources. Fairness still needs reviewers from those traditions (package 6) |
| Resource descriptions | Scan for overclaiming notes, plus the Phase 8 multimedia check (§4) | 1 misleading title fixed (below); the multimedia findings are in `docs/evidence/multimedia.md`, "Phase 8" |

## 2. Corrections made in Phase 8

| Page or file | Before | After | Why |
|---|---|---|---|
| who-is-jesus | Jesus sets his word beside the Law with “You have heard it said, but I say” (Matthew 5:21–22) | …contrasting what his hearers had been told with what he now tells them (Matthew 5:21–22) | A paraphrase shown as a quotation; the policy is paraphrase, not NABRE wording |
| resurrection | St. Paul wrote that faith would be in vain “if Christ has not been raised.” | …that if Christ had not been raised, faith would be in vain (1 Corinthians 15:14) | NABRE wording quoted without a reference |
| sacramentals | The Miraculous Medal goes back to the apparitions of Our Lady to St. Catherine Labouré | …the apparitions reported by St. Catherine Labouré…, an approved private revelation, which Catholics are free but not required to believe | Private revelation was stated as fact |
| what-does-catholic-mean | Ignatius quotation without a source | Adds "(Letter to the Smyrnaeans 8)" | Missing citation |
| what-is-faith | “can neither deceive nor be deceived” | Adds "(CCC 156)" | Missing citation |
| bishops-priests-deacons | “not unto the priesthood, but unto the ministry” | Adds "(CCC 1569)" | Missing citation |
| real-presence | “most especially” | Adds "(CCC 1373)" | Missing citation |
| Resource `ds-chiara-badano` | "Bl. Chiara Badano: life, beatification and canonization" | "…life and beatification", with a note that she has not been canonized | Misleading: she is Blessed |
| Search | Danger searches could list martyr, saint, grief or forgiveness pages under the safety notice | They are filtered (`lib/crisis.ts`, `crisisResults`); see `docs/release-readiness.md`, Phase 8 | Safety (§5 of the brief) |
| Crisis detection | Missed "my dad hurts me" variants without "my", "my dad is hurting me", "he touched me inappropriately", "scared to go home" and "kill my self" | Detected; unit tests added | Safety |

## 3. Editorial findings for reviewers (not changed)

These need a qualified reader's judgment. Each is also an item in `docs/review-packages.md`.

1. **Contemporary quotations under copyright.** Archbishop Sheen's books of 1936–1941 are quoted on 6 pages and linked as free Internet Archive scans. Their U.S. copyright status depends on renewal records. Package 10.
2. **Apologetics sources in debates** (62 statements labelled "apologetic argument") rest on named Catholic apologists. They are clearly labelled, but a theologian should confirm that none is presented as Church teaching. Package 2.
3. **Saint profiles:** the historical uncertainties are listed in `docs/evidence/saints.md` §3. The Cristero, Reformation, Uganda and Kolbe passages need a historian and the reviewers named there. Packages 6 and 8.
4. **The single "theological opinion" label** (on debated questions such as hell's population) and the 2 "pastoral reflection" labels should be confirmed as correctly classified. Package 2.
5. **U.S.-specific practice** (holy days, fasting, postures, Communion norms) is labelled U.S. in the text. A liturgist should confirm the labels and the dates. Package 4.
6. **Faith & Life and Spiritual Warfare** were written to avoid diagnosing, discouraging treatment or sensationalism; this is not verified by a clinician or an experienced priest. Packages 7 and 9.

## 4. Distinctions kept throughout the app

| Kind | How the app marks it |
|---|---|
| Defined doctrine (dogma) | "dogma" label on debate statements, with the council or creed cited |
| Church teaching | "doctrine" label; Catechism paragraph links |
| Theological opinion and apologetic argument | Labelled; attributed to a named teacher |
| Historical tradition | Saint profiles: a "History and tradition" line; "according to early biographers"; "traditional" |
| Private revelation | "an approved private revelation, which Catholics are not required to believe (CCC 67)" |
| Pastoral guidance | Faith & Life pages; "not personal pastoral, medical or legal advice" lines on moral topics |

## 5. Limits of this review

- Automated checks prove links, paragraph numbers and word-for-word matches. They cannot prove that an explanation is correct, fair or pastorally wise.
- No passage was read by a qualified human reviewer in Phase 8.
- No recording was watched in full; 23 have had their transcripts read.
- Some official sources (usccb.org, parts of bible.usccb.org) refuse automated requests. Those links are verified by structure, not content (§4 of `docs/evidence/multimedia.md`, Phase 8).
