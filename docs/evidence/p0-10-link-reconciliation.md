# P0-10: link-availability reconciliation (F1 closeout, 2026-11-29)

**Scope:** link availability only. Opening a page is not content review, permissions clearance or academic approval.

## The original Phase 8 list

`docs/evidence/multimedia.md` (Phase 8, 2026-11-29) reported that 62 of the 553 non-YouTube links in the general registry refused automated requests (403 or 406):
- usccb.org, including the Bible site (24);
- Word on Fire articles (8);
- bulldogCatholic and The Catholic Spirit (12);
- reference and other-tradition sites: Lausanne, Sefaria, Sunnah.com, Chabad, SeekersGuidance, Al-Islam.org, Britannica "and others".

It did not list the 62 individually.

## How the list was reconstructed

The general registry (`content/resources.ts`) was unchanged from Phase 8 until F1. At commit `3c6f597` it holds 891 entries, 553 of them non-YouTube, exactly the Phase 8 figures.

So the 62 are a subset of these 553 links. Two accountings follow:
1. every link on the named blocking hosts, item by item (72 links: a superset of the named categories);
2. all 553, so that the unnamed "others" are covered too.

## Result

**All 553 non-YouTube general-registry links open correctly as of 2026-11-29:**
- 503 by automated request (HTTP 200 with the expected title);
- 45 in an ordinary browser (Chrome), title checked;
- 4 on a slower automated recheck after rate limiting (oca.org, 429 then 200);
- 1 entry removed in F1 (`aquinas-five-ways`, a duplicate; its URL remains live under `aquinas-summa-i-q2`).

No link is unverified, so every one of the original 62 is verified.

In addition, all 68 USCCB Bible chapter pages in the studies registry were opened in a browser, and all 34 YouTube links that returned 401 to oEmbed were confirmed playable on their watch pages.

## Item-by-item accounting: links on the Phase 8 blocking hosts

| # | Host | Resource id | URL | 2026-11-29 automated status | Verified by |
|---|---|---|---|---|---|
| 1 | al-islam.org | `almizan-2-62` | https://al-islam.org/al-mizan-exegesis-quran-volume-1-sayyid-muhammad-husayn-tabatabai/surah-al-baqarah-verse-62 | 403 | browser (2026-11-29) |
| 2 | bible.usccb.org | `usccb-daily-readings` | https://bible.usccb.org/daily-bible-reading | 403 | browser (2026-11-29) |
| 3 | britannica.com | `britannica-east-west-schism` | https://www.britannica.com/event/East-West-Schism-1054 | 403 | browser (2026-11-29) |
| 4 | britannica.com | `britannica-nicaea` | https://www.britannica.com/event/First-Council-of-Nicaea-325 | 403 | browser (2026-11-29) |
| 5 | britannica.com | `britannica-reformation` | https://www.britannica.com/event/Reformation | 403 | browser (2026-11-29) |
| 6 | bulldogcatholic.org | `schmitz-forgiveness-sets-free` | https://bulldogcatholic.org/forgiveness-might-not-erase-pain-but-it-sets-you-free/ | 200 | automated request 200 (2026-11-29) |
| 7 | bulldogcatholic.org | `schmitz-generous` | https://bulldogcatholic.org/how-do-i-get-better-at-being-generous/ | 200 | automated request 200 (2026-11-29) |
| 8 | bulldogcatholic.org | `schmitz-grieve-as-christian` | https://bulldogcatholic.org/how-do-i-grieve-as-a-christian/ | 200 | automated request 200 (2026-11-29) |
| 9 | bulldogcatholic.org | `schmitz-kids-faith` | https://bulldogcatholic.org/what-can-i-do-for-my-kids-who-dont-practice-the-faith/ | 200 | automated request 200 (2026-11-29) |
| 10 | bulldogcatholic.org | `schmitz-prayers-dont-do-anything` | https://bulldogcatholic.org/when-it-feels-like-my-prayers-dont-do-anything/ | 200 | automated request 200 (2026-11-29) |
| 11 | bulldogcatholic.org | `schmitz-receive-gift` | https://bulldogcatholic.org/how-do-i-receive-a-gift-well/ | 200 | automated request 200 (2026-11-29) |
| 12 | bulldogcatholic.org | `schmitz-struggling-to-believe` | https://bulldogcatholic.org/struggling-to-believe-is-not-the-same-thing-as-doubting/ | 200 | automated request 200 (2026-11-29) |
| 13 | bulldogcatholic.org | `schmitz-unbreakable-habit` | https://bulldogcatholic.org/an-unbreakable-habit-of-sin/ | 200 | automated request 200 (2026-11-29) |
| 14 | bulldogcatholic.org | `schmitz-worry-anxiety` | https://bulldogcatholic.org/dont-worry-be-happy-prayer-action-help-ease-anxiety/ | 200 | automated request 200 (2026-11-29) |
| 15 | caritas.org | `caritas-internationalis` | https://www.caritas.org/where-we-work/ | 520 | browser (2026-11-29) |
| 16 | chabad.org | `chabad-thirteen-principles` | https://www.chabad.org/library/article_cdo/aid/332555/jewish/Maimonides-13-Principles-of-Faith.htm | 403 | browser (2026-11-29) |
| 17 | huffpost.com | `ehrman-did-jesus-exist` | https://www.huffpost.com/entry/did-jesus-exist_b_1349544 | 406 | browser (2026-11-29) |
| 18 | lausanne.org | `lausanne-covenant` | https://lausanne.org/statement/lausanne-covenant | 200 | automated request 200 (2026-11-29) |
| 19 | library.oapen.org | `shoemaker-dormition` | https://library.oapen.org/handle/20.500.12657/85761 | 403 | browser (2026-11-29) |
| 20 | seekersguidance.org | `seekers-4-157` | https://seekersguidance.org/answers/islamic-belief/what-does-the-quran-say-about-the-crucifixion-of-jesus/ | 200 | automated request 200 (2026-11-29) |
| 21 | seekersguidance.org | `seekers-quran-2-62` | https://seekersguidance.org/answers/islamic-belief/does-the-quran-affirm-the-validity-of-practicing-judaism-and-christianity/ | 200 | automated request 200 (2026-11-29) |
| 22 | sefaria.org | `sefaria-mt-foundations-1-7` | https://www.sefaria.org/Mishneh_Torah%2C_Foundations_of_the_Torah.1.7?lang=en | 200 | automated request 200 (2026-11-29) |
| 23 | sefaria.org | `sefaria-mt-images` | https://www.sefaria.org/Mishneh_Torah,_Foreign_Worship_and_Customs_of_the_Nations.3.10 | 200 | automated request 200 (2026-11-29) |
| 24 | sefaria.org | `sefaria-mt-kings-8-11` | https://www.sefaria.org/Mishneh_Torah,_Kings_and_Wars.8.11 | 200 | automated request 200 (2026-11-29) |
| 25 | sunnah.com | `bukhari-3225` | https://sunnah.com/bukhari:3225 | 403 | browser (2026-11-29) |
| 26 | thecatholicspirit.com | `schmitz-apologize-burden` | https://www.thecatholicspirit.com/faith/focus-on-faith/ask-father-mike/should-i-apologize-when-i-feel-like-a-burden-to-people/ | 200 | automated request 200 (2026-11-29) |
| 27 | thecatholicspirit.com | `schmitz-death-tests-faith` | https://www.thecatholicspirit.com/faith/focus-on-faith/ask-father-mike/when-a-loved-ones-death-tests-our-faith/ | 200 | automated request 200 (2026-11-29) |
| 28 | thecatholicspirit.com | `schmitz-need-friends` | https://www.thecatholicspirit.com/faith/focus-on-faith/ask-father-mike/people-say-i-need-friends-is-that-true/ | 200 | automated request 200 (2026-11-29) |
| 29 | usccb.org | `girm` | https://www.usccb.org/prayer-and-worship/the-mass/general-instruction-of-the-roman-missal | 403 | browser (2026-11-29) |
| 30 | usccb.org | `guide-usccb-lectio-divina` | https://www.usccb.org/resources/lectio-divina.pdf | 200 | automated request 200 (2026-11-29) |
| 31 | usccb.org | `guide-usccb-postures` | https://www.usccb.org/resources/praying-with-body-mind-and-voice.pdf | 200 | automated request 200 (2026-11-29) |
| 32 | usccb.org | `hahn-eucharist-new-testament` | https://www.usccb.org/resources/catsun-2011-doc-hahn.pdf | 200 | automated request 200 (2026-11-29) |
| 33 | usccb.org | `pitre-jewish-roots-mass` | https://www.usccb.org/resources/catsun-2011-doc-pitre-roots.pdf | 200 | automated request 200 (2026-11-29) |
| 34 | usccb.org | `usccb-abortion-healing` | https://www.usccb.org/prolife/abortion-healing | 403 | browser (2026-11-29) |
| 35 | usccb.org | `usccb-advent` | https://www.usccb.org/prayer-worship/liturgical-year/advent | 403 | browser (2026-11-29) |
| 36 | usccb.org | `usccb-annulment-faq` | https://www.usccb.org/topics/marriage-and-family-life-ministries/annulment | 403 | browser (2026-11-29) |
| 37 | usccb.org | `usccb-anointing-of-the-sick` | https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/anointing-of-the-sick | 403 | browser (2026-11-29) |
| 38 | usccb.org | `usccb-bereavement-and-funerals` | https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/bereavement-and-funerals | 403 | browser (2026-11-29) |
| 39 | usccb.org | `usccb-communion-guidelines` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-eucharist/guidelines-for-the-reception-of-communion | 403 | browser (2026-11-29) |
| 40 | usccb.org | `usccb-concluding-rites` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/concluding-rites | 403 | browser (2026-11-29) |
| 41 | usccb.org | `usccb-corporal-works-of-mercy` | https://www.usccb.org/beliefs-and-teachings/how-we-teach/new-evangelization/jubilee-of-mercy/the-corporal-works-of-mercy | 403 | browser (2026-11-29) |
| 42 | usccb.org | `usccb-examinations-of-conscience` | https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/penance/examinations-of-conscience | 403 | browser (2026-11-29) |
| 43 | usccb.org | `usccb-fast-abstinence` | https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/catholic-information-on-lenten-fast-and-abstinence | 403 | browser (2026-11-29) |
| 44 | usccb.org | `usccb-happy-are-those` | https://www.usccb.org/about/doctrine/publications/upload/statement-happy-are-those-who-are-called-to-his-supper-2006-11-14.pdf | 200 | automated request 200 (2026-11-29) |
| 45 | usccb.org | `usccb-holy-days` | https://www.usccb.org/beliefs-and-teachings/what-we-believe/canon-law/complementary-norms/canon-1246 | 403 | browser (2026-11-29) |
| 46 | usccb.org | `usccb-how-to-report-abuse` | https://www.usccb.org/committees/protection-children-young-people/how-report-abuse | 403 | browser (2026-11-29) |
| 47 | usccb.org | `usccb-introductory-rites` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/introductory-rites | 403 | browser (2026-11-29) |
| 48 | usccb.org | `usccb-lent` | https://www.usccb.org/prayer-worship/liturgical-year/lent | 403 | browser (2026-11-29) |
| 49 | usccb.org | `usccb-liturgical-year` | https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar | 403 | browser (2026-11-29) |
| 50 | usccb.org | `usccb-liturgy-of-the-eucharist` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-eucharist | 403 | browser (2026-11-29) |
| 51 | usccb.org | `usccb-liturgy-of-the-word` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-word | 403 | browser (2026-11-29) |
| 52 | usccb.org | `usccb-nscia` | https://usccb.org/resources/USCCB%20NSCIA%20Canon%208%20Promulgated%20Decree%20English%20Text%20FINAL%2004252024.pdf | 200 | automated request 200 (2026-11-29) |
| 53 | usccb.org | `usccb-ocia` | https://www.usccb.org/committees/evangelization-catechesis/ocia | 403 | browser (2026-11-29) |
| 54 | usccb.org | `usccb-order-of-mass` | https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass | 403 | browser (2026-11-29) |
| 55 | usccb.org | `usccb-parts-of-the-mass` | https://www.usccb.org/resources/parts-of-the-mass.pdf | 200 | automated request 200 (2026-11-29) |
| 56 | usccb.org | `usccb-penance-abstinence` | https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/us-bishops-pastoral-statement-on-penance-and-abstinence | 403 | browser (2026-11-29) |
| 57 | usccb.org | `usccb-praying-body-mind-voice` | https://www.usccb.org/resources/praying-body-mind-and-voice | 403 | browser (2026-11-29) |
| 58 | usccb.org | `usccb-real-presence` | https://www.usccb.org/resources/real-presence-jesus-christ-sacrament-eucharist | 403 | browser (2026-11-29) |
| 59 | usccb.org | `usccb-rosary` | https://www.usccb.org/how-to-pray-the-rosary | 403 | browser (2026-11-29) |
| 60 | usccb.org | `usccb-seven-themes` | https://www.usccb.org/beliefs-and-teachings/what-we-believe/catholic-social-teaching/seven-themes-of-catholic-social-teaching | 403 | browser (2026-11-29) |
| 61 | usccb.org | `usccb-spiritual-works-of-mercy` | https://www.usccb.org/beliefs-and-teachings/how-we-teach/new-evangelization/jubilee-of-mercy/the-spiritual-works-of-mercy | 403 | browser (2026-11-29) |
| 62 | usccb.org | `usccb-victim-assistance` | https://www.usccb.org/offices/child-and-youth-protection/victim-assistance | 403 | browser (2026-11-29) |
| 63 | usccb.org | `usccb-why-ashes` | https://www.usccb.org/resources/Why%20Ashes.pdf | 200 | automated request 200 (2026-11-29) |
| 64 | wordonfire.org | `barron-argument-from-desire` | https://www.wordonfire.org/articles/barron/revisiting-the-argument-from-desire/ | 403 | browser (2026-11-29) |
| 65 | wordonfire.org | `barron-reflection-jesus-person-of-god` | https://www.wordonfire.org/reflections/a-ordinary-wk15-wednesday/ | 200 | automated request 200 (2026-11-29) |
| 66 | wordonfire.org | `barron-sciences-never-disprove-god` | https://www.wordonfire.org/articles/barron/why-the-sciences-will-never-disprove-the-existence-of-god/ | 403 | browser (2026-11-29) |
| 67 | wordonfire.org | `barron-should-suffering-shake-our-faith` | https://www.wordonfire.org/articles/barron/should-suffering-shake-our-faith/ | 403 | browser (2026-11-29) |
| 68 | wordonfire.org | `barron-startlingly-good-news-resurrection` | https://www.wordonfire.org/articles/barron/the-startlingly-good-news-of-the-resurrection/ | 403 | browser (2026-11-29) |
| 69 | wordonfire.org | `scalia-god-more-vulnerable` | https://www.wordonfire.org/articles/fellows/god-consents-to-being-more-vulnerable-than-we-ever-do/ | 403 | browser (2026-11-29) |
| 70 | wordonfire.org | `wof-come-back-to-mass` | https://www.wordonfire.org/articles/barron/come-back-to-mass/ | 403 | browser (2026-11-29) |
| 71 | wordonfire.org | `wof-i-believe` | https://www.wordonfire.org/articles/barron/the-eloquent-ambiguity-of-i-believe/ | 403 | browser (2026-11-29) |
| 72 | wordonfire.org | `wof-what-is-happening-at-mass` | https://www.wordonfire.org/articles/barron/what-is-happening-at-mass/ | 403 | browser (2026-11-29) |

## Recommendation

**Close P0-10 (link availability) on the owner's approval.**

This does not affect P0-9 (multimedia content review), P0-3 (permissions) or any academic or pastoral review.

Links can break later. A periodic availability check remains part of maintenance (`docs/release-readiness.md` §18), and the sites that block automated requests will always need a browser.
