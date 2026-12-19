# Multimedia Record

Every video and audio resource in the app, with its verification level, plus candidates and rejections. Levels follow `docs/source-verification-plan.md`:

- **Level 1, supplementary:** source, title, presenter, channel, duration, and topic relevance verified from the publisher's own listing (YouTube watch page or publisher page). Content not reviewed. Shown as "Supplementary · content not yet reviewed".
- **Level 2, content-reviewed:** full transcript or recording reviewed (method stated).
- **Level 3, evidence source:** specific explanation checked against authoritative sources and used in answer text.

None of these levels is a statement of Church approval. Metadata checks: `scratchpad/tools/mediameta.py` (YouTube watch page fields `title`, `author`, `channelId`, `lengthSeconds`, `shortDescription`). Re-run before release; durations are rounded to the minute.

## Published (Level 1 unless marked; as of 2026-11-26)

### Reassessed existing items (Batch 1, 2026-11-26)

| Id | Title | Presenter · Channel | Channel verified | Topics | Notes |
|---|---|---|---|---|---|
| video-where-do-i-start | How to Become Catholic: Where Do I Start? | Catholic Central | Official Catholic Central channel | how-to-become-catholic | 10 min |
| video-mass-explained-arlington | The Mass Explained: All Parts | Fr. Noah Morey · Catholic Diocese of Arlington | Diocesan channel; presenter named in description | what-happens-at-mass, first-time-at-mass | 41 min, chaptered |
| video-mass-pitre | The Mass Explained | Dr. Brant Pitre · Catholic Productions | Pitre's own channel | what-happens-at-mass, mass-in-scripture | 6 min series introduction |
| video-barron-real-presence | The Real Presence of Jesus in the Eucharist | Bishop Robert Barron · Word on Fire | Official (UCcMjLgeWNwqL2LBGS-iPb1A) | what-is-the-eucharist, real-presence, mass-consecration | 73 min keynote |
| video-akin-white-sola-scriptura | Jimmy Akin vs. James White: Sola Scriptura | Jimmy Akin and James White | Akin's own channel | sola-scriptura | 1 hr 58 min debate; Batch 5 to consider a segment review |
| video-barron-oconnor-evil | Bishop Barron vs. Alex O'Connor | Premier Unbelievable? | Producer's official channel; clip of a longer episode | problem-of-evil | 10 min |
| video-why-jesus-had-to-die | Why Jesus Had to Die to Save Us | Dr. Edward Sri · Ascension Presents | Official; presenter named in description | why-did-jesus-die | 4 min |
| video-barron-resurrection | Bishop Barron on the Resurrection of Jesus | Bishop Robert Barron · Word on Fire | Official | resurrection | 9 min |
| video-aquinas101-faith-reason | St. Thomas Aquinas on Faith and Reason | Thomistic Institute (presenter not named) | Official | what-is-faith | 5 min |
| video-springfield-receiving-communion | The Do's and Don'ts of Receiving the Eucharist | Fr. Marty Smith · Diocese of Springfield in Illinois | Diocesan channel | how-to-receive-communion | 38 min |
| video-ascension-mortal-venial | Mortal vs. Venial Sin | Fr. Mike Schmitz · Ascension Presents | Official (UCVdGX3N-WIJ5nUvklBTNhAw) | mortal-and-venial-sin | 7 min |
| video-ascension-need-confession | Do I Need to Go to Confession? | Fr. Mike Schmitz · Ascension Presents | Official | confession, how-to-go-to-confession | 9 min |
| ascension-why-confess-to-a-priest | Why Confess My Sins to a Priest? | Fr. Mike Schmitz · Ascension | Ascension page; Fireside audio player | why-confess-to-a-priest | **Type corrected** from video to podcast (the page embeds audio) |
| ascension-bible-in-a-year | The Bible in a Year | Fr. Mike Schmitz · Ascension | Official app page | Bible topics | Podcast |
| ascension-purgatory | What You Should Know About Purgatory | Fr. Mike Schmitz · Ascension | Ascension page; Fireside audio player | purgatory | Podcast |
| video-broussard-baptism-saves | God Saves Through Baptism, Not Faith Alone | Karlo Broussard · Catholic Answers | catholic.com | baptism | Transcript read: **Level 2 since Batch 4** |
| video-staples-why-confess | Why Confess to a Priest When Jesus Already Paid the Price? | Tim Staples · Catholic Answers | catholic.com | why-confess-to-a-priest | Transcript read: **Level 2 since Batch 4** |
| video-akin-indulgences | How to Explain the Doctrine of Indulgences | Jimmy Akin · Catholic Answers | catholic.com | purgatory | Transcript read: **Level 2 since Batch 4** |
| podcast-akin-trial-son-of-man | Jesus Said This at His Trial… | Jimmy Akin · Catholic Answers | catholic.com | divinity-of-jesus | **Transcript on page**: Level 2 candidate (Batch 5) |

### Added in Batch 1 (2026-11-26)

| Id | YouTube id | Presenter · Channel | Topic | Basis for relevance |
|---|---|---|---|---|
| video-schmitz-why-god-loves-you | 52Vm3YTDQ0s | Fr. Mike Schmitz · Ascension Presents | who-is-god | Title and description |
| video-barron-scientism-god | 3ZkHv8iTJPo | Barron · Word on Fire | does-god-exist | Title; matches his 2012 essay read in full |
| video-ciy-36-trinity | BPR1mWKLkig | Schmitz · The Catechism in a Year | what-is-the-trinity | Title; description states USCCB conformity review |
| video-barron-trinity-sermon | ToOHfdixzok | Barron · Word on Fire | what-is-the-trinity | Title and description |
| video-ciy-97-holy-spirit | 1Bik8850Qho | Schmitz · The Catechism in a Year | who-is-the-holy-spirit | Title; USCCB conformity statement |
| video-barron-who-jesus-truly-is | UG77k-xLpz8 | Barron · Word on Fire | who-is-jesus | Title and description (commentary on T. J. White, The Incarnate Lord) |
| video-akin-did-jesus-exist | DkqIYtMqKU0 | Jimmy Akin · Catholic Answers Live | did-jesus-exist | Title and description; channel links catholic.com |
| video-barron-historical-jesus | CIVvpFojbzk | Barron · Word on Fire | did-jesus-exist | Title and description |
| video-barron-incarnation | AWKdmCXJPlw | Barron · Word on Fire | incarnation | Title and description |
| video-barron-why-jesus-die-way | CtcKV65-9uY | Barron · Word on Fire | why-did-jesus-die | Title ("Faith Clips" DVD excerpt) |
| video-ciy-1-know-and-love-god | tI-pOSv7tvg | Schmitz · The Catechism in a Year | why-did-god-create-us | Title; USCCB conformity statement |
| video-schmitz-faith-vs-works | ixHGR2wL7_o | Schmitz · Ascension Presents | how-are-we-saved | Title and description |
| video-ciy-262-grace | XOO7zxAbFxc | Schmitz · The Catechism in a Year | what-is-grace | Title; USCCB conformity statement |
| video-barron-why-suffering | 3-S_gOsm7CE | Barron · Word on Fire | problem-of-evil | Title and description |
| video-schmitz-why-god-allows-suffering | JJrn9rkOYH4 | Schmitz · Ascension Presents | problem-of-evil | Title and description (freedom) |
| video-sheen-pain-and-suffering | 2FLOvVJoaZc | Archbishop Fulton J. Sheen · Vision Video | problem-of-evil | Life Is Worth Living, episode 83. **Authorization not confirmed:** Vision Video is a long-standing Christian distributor credited with an earlier Sheen DVD, but its rights to this series were not verified. Remove if a rights problem is found. |
| video-barron-after-we-die | 6H_wqFdxdyY | Barron · Word on Fire | what-happens-when-we-die | Title; description is about the risen Christ (Luke 24) |
| video-schmitz-hell-is-real | 7-hTfkMrET0 | Schmitz · Ascension Presents | hell | Title and description |
| video-ti-what-is-truth | _dBKxG_kLWU | Fr. Gregory Pine, O.P., and Prof. Paul Gondreau · Thomistic Institute | what-is-truth | Title |

### Added in Batch 2 and the Batch 1 follow-up (2026-11-26)

Level 2 (transcript reviewed: the publisher's page text was read in full; the recording was not listened to):

| Id | Title | Presenter · Publisher | Topic | Review notes |
|---|---|---|---|---|
| heschmeyer-seven-verses-sola-scriptura | 7 Bible Verses That Don't Prove Sola Scriptura | Joe Heschmeyer · Shameless Popery (Catholic Answers) | sola-scriptura | Page transcript is machine-generated (names misspelled, e.g. "Orland" for Ortlund); read in full. His arguments on 2 Timothy 3:14–17 and Acts 17:11 are used in answer text (Level 3 for those two points). The same episode is on YouTube (w9lTYg4gS6Y); only the Catholic Answers page is linked. |
| akin-continuing-papacy | A Continuing Papacy | Jimmy Akin · Daily Defense (Catholic Answers) | peter-the-rock | Short episode; full text on page. Isaiah 22 succession argument and his F. F. Bruce citation used in answer text (Level 3). Bruce's words are cited as Akin quotes them (Hard Sayings of the Bible); the book itself was not checked. |
| akin-jerome-deuterocanonicals | Jerome and the Deuterocanonicals | Jimmy Akin · Daily Defense (Catholic Answers) | catholic-bible-books | Full text on page. Checked against Jerome's prefaces (NPNF 2.6), Against Rufinus 2.33 (New Advent), and the preface to Judith (PL 29:37–39, tertullian.org translation). Akin's summary of Against Rufinus 2.33 is narrower in the source than a quick reading suggests: Jerome's "judgment of the churches" there concerns which version of Daniel the churches read; the answer text says so (Level 3). |

Level 1 (supplementary; publisher's own channel; title, presenter, duration, and description checked with `mediameta.py`):

| Id | YouTube id | Presenter · Channel | Topic | Basis for relevance |
|---|---|---|---|---|
| video-horn-sola-scriptura-verses | xLPOQQGFN7Y | Trent Horn · The Counsel of Trent (UCvySGkfy1W8fda287KMj2CA) | sola-scriptura | Title and description |
| video-akin-deuterocanon-canonized | LKfJJVZ5o7I | Jimmy Akin · Jimmy Akin (UCX430kXiW2whSzf5BG3hLpQ) | catholic-bible-books | Title (no description) |
| video-ascension-scripture-and-tradition | mTBud-9Vlzo | Presenter not named · Ascension Presents | what-is-sacred-tradition | Title and description (2 Thessalonians 2:15) |
| video-pitre-papacy-keys | PWkmMNvr_to | Dr. Brant Pitre · Catholic Productions | peter-the-rock | Title and description |
| video-ray-peter-rock-keys-chair | faIB-sOBDKk | Steve Ray · The Coming Home Network International | peter-the-rock | Title and description (Deep in History) |
| video-hahn-pope-in-bible | yC_hz7IXKiA | Dr. Scott Hahn · St. Paul Center | what-is-the-pope | Title and description (course excerpt) |
| video-barron-church-built-on-rock | vPr8YRmfgeo | Bishop Robert Barron · official channel | what-is-the-pope | Title and description (sermon) |
| video-akin-infallibility-scripture | WgwULXvnSwE | Jimmy Akin · Catholic Answers Live | papal-infallibility | Title and description |
| video-pitre-apostolic-succession-acts-14 | jvpqs27iHHs | Dr. Brant Pitre · Catholic Productions | apostolic-succession | Title and description |
| video-staples-apostolic-succession | WBCn6sntVPg | Tim Staples · Catholic Answers Live | apostolic-succession | Title and description |
| video-horn-heschmeyer-bishop-of-rome | dAmrHtdezqA | Trent Horn and Joe Heschmeyer · The Counsel of Trent | early-church | Title and description; addresses a real scholarly dispute, which suits the topic's continuity paragraph |
| video-schmitz-straight-to-jesus | EyxoEhVh2iw | Fr. Mike Schmitz · Ascension Presents | what-is-the-church | Title and description |
| video-schmitz-why-be-catholic | jJCbCs-y1_k | Fr. Mike Schmitz · Ascension Presents | did-jesus-found-a-church | Title and description |

### Added in Batch 3 (2026-11-26)

Level 2 (transcript or full text read; recording not watched or heard):

| Id | Title | Presenter · Publisher | Topic | Review notes |
|---|---|---|---|---|
| horn-mother-of-god-rebutted | "Mary Is Not the Mother of God" Rebutted | Trent Horn · Counsel of Trent (Catholic Answers) | mother-of-god | Machine transcript read in full. His "mothers bear persons" argument is used in answer text (Level 3 for that point). His history (earliest unambiguous "Theotokos" in Alexander of Alexandria) was checked against Alexander's letter; his Zwingli, Luther, and Geisler quotations were not checked and are not used. |
| akin-fathers-perpetual-virginity | How Did the Church Fathers Explain the Perpetual Virginity of Mary? | Jimmy Akin · Catholic Answers (catholic.com video page) | who-is-mary | Page transcript read in full; used in answer text (Level 3 for the two early explanations). He dates Jerome's dispute to "the early 400s"; Against Helvidius is about 383, and the app uses that date. |
| akin-jesus-brothers | Jesus' Brothers | Jimmy Akin · Daily Defense (Catholic Answers) | who-is-mary | Full text read; resource only. |

Level 1 (official channels; metadata checked with `mediameta.py`):

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-pitre-new-eve-immaculate-conception | xg8kMPCGhz8 | Dr. Brant Pitre · Catholic Productions | immaculate-conception |
| video-schmitz-immaculate-conception | zUppdkbtW3k | Fr. Mike Schmitz · Ascension Presents | immaculate-conception |
| video-barron-why-mary-matters | EIXbOqMRLYg | Bishop Robert Barron · official channel | who-is-mary |
| video-ciy-71-marys-virginity | wdnxUyX1nqs | Fr. Mike Schmitz · The Catechism in a Year | who-is-mary |
| video-akin-jesus-brothers | R42XkFs6OxY | Jimmy Akin · Catholic Answers Live | who-is-mary |
| video-horn-perpetual-virginity-objections | NfALS3RZLcw | Trent Horn · The Counsel of Trent | who-is-mary |
| video-akin-assumption-early-belief | ei-SLvqlRp4 | Jimmy Akin · Catholic Answers Live | who-is-mary |
| video-ciy-133-devotion-to-mary | dlGKomDiRQs | Fr. Mike Schmitz · The Catechism in a Year | why-honor-mary |
| video-pitre-queen-mother | 8TpjIoec7zQ | Dr. Brant Pitre · Catholic Productions | why-honor-mary |
| video-barron-queenship-of-mary | i0dk8F0KYxY | Bishop Robert Barron · official channel | why-honor-mary |
| video-ascension-why-pray-to-saints | WFGV_gzzgQw | Br. Ignatius Pio and Fr. Mark-Mary Ames · Ascension Presents | praying-to-saints |
| video-schmitz-worship-saints | 3K9yGNPaIcA | Fr. Mike Schmitz · Ascension Presents | statues-and-images |
| video-heschmeyer-kneeling-statues | eBld90C-CdE | Joe Heschmeyer · Shameless Popery | statues-and-images |
| video-schmitz-canonization | 0VfXo16Fvt4 | Fr. Mike Schmitz · Ascension Presents | what-is-a-saint |

### Added or upgraded in Batch 4 (2026-11-26)

Upgraded to Level 2 (catholic.com page transcript read in full; recording not watched); each is also cited in answer text (Level 3 for the point used):

| Id | Presenter | Topic | Point used |
|---|---|---|---|
| video-broussard-baptism-saves | Karlo Broussard | baptism | John 3:5 read against Ezekiel 36:25–27 (Protestant readings noted) |
| video-staples-why-confess | Tim Staples | why-confess-to-a-priest | 1 John 1:7–9; 2 Corinthians 5:18; dependence on Christ's one sacrifice. His reading of 2 Corinthians 2:10 ("in the person of Christ") is not used, since translations differ |
| video-akin-indulgences | Jimmy Akin | purgatory | The parental analogy for temporal consequences and the power of the keys |

Level 1 (official channels; metadata checked with `mediameta.py`):

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-barron-really-truly-present | _ZMw7CejKUY | Bishop Robert Barron · official channel | real-presence |
| video-akin-john-6-63 | PucLuJsfekA | Jimmy Akin · Catholic Answers Live | real-presence |
| video-godsplaining-eucharist-doctrine | XGzHqkUT7gs | Fr. Gregory Pine, O.P., and Fr. Jacob Bertrand Janczyk, O.P. · Godsplaining | real-presence |
| video-barron-sacrifice-covenant-banquet | -QbIQRK4_vA | Bishop Robert Barron · official channel | mass-as-sacrifice |
| video-hahn-mass-in-scripture | a-Hc_CNqUNc | Dr. Scott Hahn · St. Paul Center | mass-in-scripture |
| video-akin-have-you-been-saved | D8Gtd06Zrk0 | Jimmy Akin · Catholic Answers Live | how-are-we-saved |
| video-ciy-261-justification | 7wI8VAchhG8 | Fr. Mike Schmitz · The Catechism in a Year | faith-and-works |
| video-ascension-what-is-purgatory | Lg9YbZVPqa4 | Presenter not named · Ascension Presents | purgatory |
| video-ciy-140-purgatory-hell | O0mrlrA9Iks | Fr. Mike Schmitz · The Catechism in a Year | purgatory |
| video-ascension-how-to-go-to-confession | a0sNNXaHwVY | Fr. David Michael Moses · Ascension Presents | how-to-go-to-confession |
| video-schmitz-infant-baptism | Z_Af34Fjtq0 | Fr. Mike Schmitz · Ascension Presents | infant-baptism |
| video-ascension-confirmation-effects | -CjqBia4yRQ | Presenter not named · Ascension Presents | confirmation |
| video-ascension-marriage-covenant | qcnBS9JNXH4 | Presenter not named · Ascension Presents | marriage-sacrament |
| video-ciy-207-anointing | nMVqM8j_OYI | Fr. Mike Schmitz · The Catechism in a Year | anointing-of-the-sick |
| video-pitre-priesthood-biblical | aP1oxGv8nps | Dr. Brant Pitre · Catholic Productions | bishops-priests-deacons |

Practical videos (Confession step by step) are from a U.S. Ascension priest; whether every detail matches the app's U.S. Roman Rite guidance has not been checked by viewing.

### Added in Batch 5 (2026-11-26)

Level 1 (official channels; metadata checked with `mediameta.py`):

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-broussard-ten-commandments | d0Bi5xrsE-s | Karlo Broussard · Catholic Answers Live | ten-commandments |
| video-horn-intercession-objections | leG6G2PUg8w | Trent Horn · The Counsel of Trent | praying-directly-to-god |
| video-akin-one-mediator | fzHuMdVEzS0 | Jimmy Akin · Catholic Answers Live | praying-directly-to-god |
| video-schmitz-heaven-only-catholics | UMFFBrptJv0 | Fr. Mike Schmitz · Ascension Presents | salvation-of-non-christians |
| video-ascension-repetition-prayer | GBKRuNjWTXw | Presenter not named · Ascension Presents | the-rosary |
| video-akin-rosary-vain-repetition | NlegxTFTyWY | Jimmy Akin · his channel | the-rosary |
| video-barron-development-of-doctrine | 4MYMMcSI4MY | Bishop Robert Barron · official channel | what-is-dogma |
| video-akin-catholic-not-orthodox | 0okhsTvMC34 | Jimmy Akin · his channel (no description) | catholic-and-orthodox-differences |
| video-barron-meaning-of-trinity | 5l-Lv9tGQwI | Bishop Robert Barron · official channel | trinity-in-scripture |
| video-barron-science-opposed-faith | RPLlVA2h0gk | Bishop Robert Barron · official channel | faith-and-science |
| video-barron-why-your-religion | 04pYd0X6c4Q | Bishop Robert Barron · official channel | do-all-religions-lead-to-god |
| video-ti-natural-law | XjlmnqcJuO8 | Fr. Gregory Pine, O.P. · The Thomistic Institute | how-catholics-decide-right-and-wrong |

Trent Horn's resources remain attributed to the publishers that issued them; public reports in November 2026 say he has left Catholic Answers, which does not affect the attribution of earlier work.

Level 2 status: `podcast-akin-trial-son-of-man` stays Level 1; its catholic.com page carries an episode summary, not a transcript (Batch 5 check).

### Added in Batch 6 (2026-11-26): ordinary teaching only

Level 1 (official channels; metadata checked with `mediameta.py`). Only ordinary teaching on angels, the devil as Church doctrine, temptation, pride, discernment, and the powers of the soul. No recording on possession, exorcism, deliverance, curses, the occult, or mental health was added.

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-ti-angels-and-demons | J_xIChMDYGI | Presenter not named · The Thomistic Institute | angels |
| video-schmitz-guardian-angels | aVhQ1DaAuOU | Fr. Mike Schmitz · Ascension Presents | angels |
| video-ciy-47-angels | pFzMpNowGuY | Fr. Mike Schmitz · The Catechism in a Year | angels |
| video-barron-on-the-devil | IED3S-vJ5AU | Bishop Robert Barron · official channel | satan-and-demons |
| video-schmitz-face-temptation | RCG-1LwNs5E | Fr. Mike Schmitz · Ascension Presents | temptation |
| video-schmitz-same-sins | PL-F1YOortw | Fr. Mike Schmitz · Ascension Presents | temptation |
| video-ti-powers-of-soul | R2_t7nW6MZQ | Presenter not named · The Thomistic Institute | temptation |
| video-barron-pride-game | ZAsqvLY15ds | Bishop Robert Barron · official channel | capital-sins |
| video-gallagher-discernment-intro | 13JTc5XP6M0 | Fr. Timothy Gallagher · Discerning Hearts (his series' publisher) | discernment |
| video-godsplaining-gallagher-discernment | jIMitkElkf0 | Fr. Timothy Gallagher with Fr. Gregory Pine · Godsplaining | discernment |

"The Catechism in a Year" channel (UCy2TimXWYLGzUYhlJlmaCaQ) is Ascension's; each episode description states that it "has been found to be in conformity with the Catechism by the Institute on the Catechism, under the Subcommittee on the Catechism, USCCB." That is the USCCB's review, not Catholic Companion's.

### Added in Batch 7 (2026-11-26): practical Catholic life

Level 1 (official channels; metadata checked with `mediameta.py`). Practical, beginner-level teaching on prayer, adoration, Scripture, the Rosary, faith questions, virtue, and Sunday Mass. None is used as a source for norms: the app's own text, checked against the GIRM, canon law, and USCCB pages, governs every practical detail.

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-schmitz-distracted-prayer | PCCBBmGxA30 | Fr. Mike Schmitz · Ascension Presents | how-to-pray |
| video-schmitz-dryness-prayer | fpYm6uEbemc | Fr. Mike Schmitz · Ascension Presents | how-to-pray |
| video-johnson-adoration | mbyMeNPddBs | Fr. Josh Johnson · Ascension Presents | eucharistic-adoration |
| video-ames-holy-hour | kv4f5one0o4 | Fr. Mark-Mary Ames · Ascension Presents | eucharistic-adoration |
| video-schmitz-start-bible | 5lf-6pJoHp8 | Fr. Mike Schmitz · Ascension Presents | where-to-start-reading-the-bible |
| video-schmitz-pray-bible | Fthhy59rxWo | Fr. Mike Schmitz · Ascension Presents | how-to-read-the-bible |
| video-barron-how-to-pray-rosary | HXcWknfC0vI | Bishop Robert Barron · official channel | the-rosary |
| video-schmitz-question-faith | lHhucN1JIZo | Fr. Mike Schmitz · Ascension Presents | what-is-faith |
| video-pine-virtues | lxWRg10Qx5A | Fr. Gregory Pine, O.P. · Ascension Presents | virtues |
| video-schmitz-sunday-obligation | gHNOaJMR_BA | Fr. Mike Schmitz · Ascension Presents | why-go-to-mass-on-sunday |

Not added, although found: Ascension's "Going to Confession for the First Time in a Long Time" (iWxp5BNgmVY) stays in the review queue (item 9); it was briefly attached during drafting and removed before verification. Fr. Columba Jordan's "Little by Little" videos (Called to More channel) were not added because the channel's relationship to him was not confirmed this batch.

### Batch 8 audit (2026-11-26)

Whole inventory checked by script against the registry: 118 recordings (109 videos, 9 podcasts). Every item has a title, channel or publisher, an https URL, a review level, and at least one topic. Levels: 109 Level 1 ("supplementary": source, title, presenter where named, and relevance verified from the publisher's listing; not watched), 9 Level 2 ("transcript": the publisher's full transcript or text read; not listened to), 0 Level 3. No recording has been watched or listened to in full by a human reviewer. Presenter: named in 109; the remaining 9 have no presenter in the publisher's listing, and their notes say so. Correction: the ten Batch 7 items carried the presenter inside the channel field; it now sits in the presenter field, so the card reads "Video · presenter · channel" like the rest. No recording was added in Batch 8.

### Added in Faith & Life Phase 2 (2026-11-26)

Level 1, ordinary subjects only (metadata checked; not watched; nothing attributed from them):

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-schmitz-emotions-virtue | p9xZ4qw3Rv4 | Fr. Mike Schmitz · Ascension Presents | are-my-feelings-sinful |
| video-ti-passions | opFDXRIiu_Q | Presenter not named · The Thomistic Institute | are-my-feelings-sinful |
| video-schmitz-steward | vXcqR89dneo | Fr. Mike Schmitz · Ascension Presents | money-success-and-generosity |
| video-barron-prosperity-gospel | 1ip4Jx92F94 | Bishop Robert Barron · official channel | money-success-and-generosity |

Not added: Fr. Mark-Mary Ames, "What Catholics Should Do With Their Money" (Ln6UkJdeB3k), because it recommends personal-finance books, outside the app's no-financial-advice boundary. No recording was attached to the grief, anxiety, forgiveness, loneliness, or "Does God still love me?" topics; candidates stay in queue item 18 pending Level 2 review.

### Added in Faith & Life Phase 3 (2026-11-26)

Level 1, ordinary subjects only (metadata checked; not watched; nothing attributed from them):

| Id | YouTube id | Presenter · Channel | Topic |
|---|---|---|---|
| video-schmitz-giving-thanks | rjgsV2UUjG8 | Fr. Mike Schmitz · Ascension Presents | thanking-god-for-blessings |
| video-schmitz-vocation-mistake | kHbjqY6haJE | Fr. Mike Schmitz · Ascension Presents | discovering-your-vocation |
| video-schmitz-no-clear-vocation | wuZ4-P37Uh0 | Fr. Mike Schmitz · Ascension Presents | discovering-your-vocation |
| video-barron-answering-gods-call | P93qQh2KV0Y | Bishop Robert Barron · official channel | discovering-your-vocation |
| video-angels-kids-mass | 10sYdosq_Jw | Jackie and Bobby (surnames not in the listing) · Ascension Presents | raising-children-in-faith |
| video-schmitz-parents-not-perfect | p3VKJJi3Bkk | Fr. Mike Schmitz · Ascension Presents | raising-children-in-faith |

## Withheld and rejected

| Item | Decision | Reason |
|---|---|---|
| video-dominicast-communion (aSz8FR3qfok, "How to Give and Receive Holy Communion") | Withheld 2026-11-26; removed from the registry | Produced by the Friars of St Francis (Australia) on a channel whose relationship to them is unclear; Communion norms vary by country. The Springfield diocese video covers the same topic. |
| "thecatechism in a year1" channel uploads (e.g. gUPEGfEIW-8) | Rejected | Copy of the official Catechism in a Year channel |
| "Fulton Sheen Legacy", "Divine Mercy Sheen" uploads | Rejected | Unaffiliated channels with sensational titles; authenticity of content not established |
| CatholicClips, Big Music Enterprises, JMJ PAX, Catholic Universe, Sacred Heart Publications Sheen uploads | Not used | Reposts; authorization not established |
| "The Faith Bulwark" Shamoun clip (OKUoef81RiQ) | Rejected | Third-party clip channel, not Shamoun's own |
| Bishop Barron on whether hell is crowded or empty (dmsa0sg4Od4) | Not used; queue | Concerns a debated theological opinion ("dare we hope"); sensitive, needs content review before recommendation |
| Happy Scribe and similar Catechism in a Year transcripts | Not used as evidence | Unofficial automated transcripts |
| Sam Shamoun videos on Peter and the papacy ("Shamounian Explains", "SamShamounClips", "The Faith Bulwark", "Sam Shamoun Archive", "More Sam Shamoun", "The Redeemer Route") | Not used (Batch 2) | No channel could be confirmed as Shamoun's own; several are clip channels with sensational titles. Revisit if an official channel is identified. |
| Matt Fradd, Gospel Simplicity, Cordial Catholic, Keith Nester, and other interview channels featuring network teachers | Not used (Batch 2) | Legitimate hosts, but the teachers' own or publisher channels were preferred for direct answers |
| Pitre, "How to Read the Old Testament as a Catholic" (OcqU2z5Fif8) | Not used | Mainly a book introduction |
| Steve Ray, "Why the Bereans Rejected Sola Scriptura" (Catholic Answers Magazine, 1997) | Read; not used in answer text | Contains factual slips (calls sola scriptura a fifteenth-century invention; places Berea in Asia Minor rather than Macedonia). Heschmeyer's version of the same argument was used instead. |
| Fulton Sheen, *Three to Get Married* (1951), *The Priest Is Not His Own* (1963), *Calvary and the Mass* (1936) | Not used (Batch 4) | Only lending-library scans on archive.org (access-restricted). *The Moral Universe* (1936), already used, has chapters on purgatory and marriage that were used instead. |
| Pitre, *Jesus and the Jewish Roots of the Eucharist*; Hahn, *The Lamb's Supper* | Books not used | Not legitimately accessible. Their own short essays published by the USCCB (Catechetical Sunday 2011) were used instead. |
| Ascension Presents, "The Truth About Annulments" (TKslRnWjRj4) and "Going to Confession for the First Time in a Long Time" (iWxp5BNgmVY) | Held for review (Batch 4) | Sensitive pastoral subjects (divorce and nullity; returning after a long absence); require substantive content review before recommendation |
| Fr. Chad Ripperger recordings (Batch 6) | Held for review | Sensus Fidelium uploads (Holiness Conference series; "Spiritual Warfare Conference: Temptation, Oppression, Obsession & Possession"; "Your Guardian Angel Is Real"; others): the channel is a third party whose authorization by Fr. Ripperger or the event organizers was not confirmed, and several concern extraordinary demonic activity. Gabi After Hours / TrueFaith.tv interview "The Spiritual Life w/ Fr. Ripperger" (nnYopNgQlo0, 57 min): an authorized appearance on the interviewer's channel, but its content could not be reviewed and may extend to extraordinary matters. Radio Immaculata clip "When Do Impure Thoughts Become Mortal Sin?" (L1w4jM4Dv1Q): touches scrupulosity; needs review. |
| Exorcism, deliverance, and occult recordings (Batch 6) | Held for review | Fr. Vincent Lampert (Matt Fradd interviews; Franciscan Friars series), Msgr. Stephen Rossetti (St. Michael Center prayer videos, including "Lifting All Curses" and "Are You Being Harassed by Demons?"), and Ouija-board explanations from the Diocese of Springfield and others: sensitive subjects requiring substantive content review; the curse and harassment titles conflict with the app's safeguards against self-diagnosis |
| Fr. Chad Ripperger recordings (Batch 7 search) | Held for review | Ordinary topics found only on Sensus Fidelium (authorization unconfirmed): "Spiritual Theology Series: The Virtues" (https://www.youtube.com/watch?v=q8VnnRUhyNg, 78 min), "Fr. Ripperger on Fortitude: The Third Cardinal Virtue" (https://www.youtube.com/watch?v=zYGXZVatmYA, 48 min), "How to Find the Mean in Virtue, Part 1" (https://www.youtube.com/watch?v=OpNibAZ-bYQ, 47 min). An event organizer's own upload exists, "Voices in Virtue Lectures: Fr. Chad Ripperger" (TLM4Columbia, recorded at Our Lady of the Lake, Chapin, S.C., March 9, 2023; https://www.youtube.com/watch?v=A4Aq7WGIhzA, 103 min), but its subject is "Demonology Function & Psychology": sensitive, so held for substantive review. |
| Sam Shamoun (Batch 5) | Not used | A channel titled "SHAMOUNIAN: SAM'S ONLY OFFICIAL YT CHANNEL" (@shamounian) exists, but no independent confirmation was found and its uploads could not be listed by script; the Trinity and Eucharist results were clip or compilation channels; the Pints with Aquinas interview (2020) concerns his conversion. His Answering Islam article "Jesus as the Son of God" was read and not used (contested claim that *monogenēs* means only "unique"). The project owner could confirm the official channel; then individual videos can be reviewed. |
| Sam Shamoun (Batch 4 search) | None found | No written Catholic material or catholic.com appearance found for salvation or the sacraments |
| Fulton Sheen, *The World's First Love* (1952) | Not used (Batch 3) | The only online copy found is an individual's edited upload on archive.org; the book is in copyright and the upload's authorization is not established. Needs a lawfully obtained copy. |
| Scott Hahn, *Hail, Holy Queen* (2001) | Not used | The only online copy found is a PDF upload on archive.org that appears unauthorized. Staples quotes Hahn (p. 78) in a Catholic Answers article; that quotation is secondary and is not attributed to Hahn in the app. |
| Brant Pitre, *Jesus and the Jewish Roots of Mary* (2018) | Not used | No legitimately accessible text; third-party podcast transcripts not used. His Catholic Productions videos are listed at Level 1. |
| Sam Shamoun, written Marian material | None found | His Answering Islam index (about 500 articles, mostly written before he became Catholic) contains nothing on Mary, the saints, or intercession. |
| William Albrecht (Mary debates and interviews) | Not used | Only long debates and third-party interviews found; no publisher transcript or short direct answer. |
| Steve Ray, "Mary, the Ark of the New Covenant" (Catholic Answers) | Read; not used in text | Adds little to the app's existing ark paragraph and includes a speculative step ("would he not make her flawless?"); the Catechism (CCC 697, 2676) was cited instead. |
| Fulton Sheen on Mary (video) | None found on an established channel | Search returned no *Life Is Worth Living* Marian episode on a verifiable channel. |
| Steve Kellmeyer, "Counting the Canon" (Catholic Answers Magazine, 1998) | Read; not used | Contains claims that could not be verified (for example, that over 300 of about 350 New Testament Old Testament references follow the Septuagint) |

## Manual review queue (priority order)

Earlier queue items remain in `docs/content-log.md` ("Multimedia: human-review queue"). New items:

1. Sheen, Life Is Worth Living episodes (Vision Video channel): confirm the channel's distribution rights; then review episode 83 content.
2. Bishop Barron, "Bishop Barron on Whether Hell is Crowded or Empty" (https://www.youtube.com/watch?v=dmsa0sg4Od4): watch in full; decide whether its presentation of a theological opinion is clear enough for `hell`.
3. Catholic Answers transcript items: Broussard, Staples, and Akin (indulgences) done in Batch 4; the Akin trial podcast page has only a summary (Batch 5), so it needs a listener for Level 2.
4. Gary Michuta: his own channel (Apocrypha Apocalypse) and his books are the strongest sources on the deuterocanon; no short, direct video or readable article of his was found this batch. A human could select one episode for `catholic-bible-books`.
5. Sam Shamoun: identify an official channel (or written Catholic material) before any of his Catholic apologetics is recommended.
6. Scott Hahn on the keys and the royal steward: the St. Paul Center course excerpt (`video-hahn-pope-in-bible`) should be watched before any of his argument is cited in text.
7. Pitre's Catholic Productions videos on Mary as the new Eve, the ark, and the queen mother: watch before any of his argument is cited in text.
8. Scott Hahn, *Hail, Holy Queen*, and Sheen, *The World's First Love*: if the owner supplies lawful copies, read the chapters on the queen mother and on Mary's place in salvation history.
9. Ascension Presents, "The Truth About Annulments" and "Going to Confession for the First Time in a Long Time": watch in full before recommending (pastoral sensitivity).
10. Confession and Communion practice videos: confirm that details match U.S. Roman Rite norms as given in the app.
11. Fr. Ripperger, "The Spiritual Life" (Gabi After Hours, nnYopNgQlo0): highest Ripperger priority; listen in full; if confined to ordinary spiritual life, add to `daily-spiritual-life` and consider citing.
12. Fr. Ripperger, Holiness Conference (5 parts) and "Laziness vs Sloth vs Workaholism" (Sensus Fidelium): confirm upload authorization with Sensus Traditionis; then review for `capital-sins` and `temptation`.
13. Fr. Vincent Lampert and Msgr. Stephen Rossetti interviews: a priest or qualified reviewer should judge whether any one is suitable for `exorcism-and-deliverance` (pastoral sensitivity).
14. Fr. Ripperger's books (*Dominion*; *Introduction to the Science of Mental Health*; *Deliverance Prayers for Use by the Laity*): not accessible; reading by a qualified reviewer needed before any attribution.
15. Fr. Ripperger virtue recordings (Sensus Fidelium: q8VnnRUhyNg, zYGXZVatmYA, OpNibAZ-bYQ): ordinary subject matter suited to `virtues` and `capital-sins`; confirm upload authorization with Sensus Traditionis, then listen in full.
16. Fr. Ripperger, "Voices in Virtue Lectures" (TLM4Columbia, A4Aq7WGIhzA): the organizer's own recording, so authorization is likely, but the subject (demonology and psychology) needs a qualified reviewer before any use.
17. Batch 7 practical videos: a priest or catechist could watch the ten Level 1 items and promote any to Level 2; the Sunday-obligation and adoration videos in particular contain practical guidance that should match the app's U.S. text.
18. Faith & Life candidates (sensitive pastoral; Level 2 review needed before publication), all Ascension Presents unless noted: "Facing the Death of Those You Love" (eV1izHgoks0), "The Christian Response to Grief" (hxA41cTI7NY), "Coping With Major Losses" (LihpH7M2_kE), "Forgiveness is Not the Same as Reconciliation" (im2hU2yg3Eo), "What Forgiveness Is NOT" (JEIN1TTgco0), "Why Is It So Hard to Forgive Yourself?" (OCADixWiPt4), "Hopeless?" (agaREyE41ew), "Hope in the Face of Suicide" (pQzjvqXg0ak; highest sensitivity), "Is It Normal to Feel Lonely?" (BOVCf0WDwyo), "What to Do with My Loneliness" (V1RlCzLMdqs); Bishop Robert Barron, "Joy for the Brokenhearted" (CzAAZbdvteg). Metadata only; not watched.
19. Fr. Mike Schmitz, "The Reason God Hasn't Answered Your Prayer Yet" (Ascension Presents, CYgrk6GfAW0): candidate for `unanswered-prayer`; needs Level 2 review because its theme (God's timing) is sensitive for people whose prayers for a dying loved one were not granted.


### Added with Journey to Catholicism (2026-11-26)

Level 1 (metadata checked; not watched; nothing attributed), all on `what-did-jesus-teach`: The Catechism in a Year, "Day 233: The Beatitudes" (Fr. Mike Schmitz, 6sZgZGjZzUs; the publisher's description states USCCB conformity review of the episode); Bishop Barron, "The Key to Happiness" (m6245-7y9vo); Bishop Barron, "What Is The Kingdom of God?" (bC9yepedQb8). Not added: the Word on Fire Show "The Greatest Sermon Ever Preached" (podcast; summary page only) and Bible in a Year Day 259 (long reading episode). No recording was added to the four amended topics.

20. Journey to Catholicism: a catechist could watch the three Level 1 items on `what-did-jesus-teach` and promote any to Level 2.

### Added with Life's Greatest Questions, Phase 1 (2026-11-27)

**What was checked:**
- **Level 1 only.** Title, channel, channel id, length and availability were checked on each video's YouTube watch
  page (2026-11-27). The presenter comes from the title or the publisher's description, and so do the notes.
- **Not watched, no transcript read, nothing attributed in answer text.** No Level 1 recording is evidence for any
  doctrinal claim.
- All homepage recordings need full human viewing before public release.

| Id | YouTube id | Presenter · Channel | Length | Homepage question | Topic |
|---|---|---|---|---|---|
| video-barron-why-believe-in-god | qP2rLgrBtTI | Bishop Robert Barron · Bishop Robert Barron | 6:22 | God | does-god-exist |
| video-ascension-prove-god-exists | zWSDkN9_jj8 | Fr. Gregory Pine, O.P. (in title) · Ascension Presents | 9:59 | God | does-god-exist |
| video-ti-five-ways | 42Eg6UUBqqo | not named · The Thomistic Institute | 8:53 | God | does-god-exist |
| video-ascension-whats-the-point | 7AWR601Kth0 | Bobby and Jackie Angel (description) · Ascension Presents | 10:44 | Purpose | why-did-god-create-us |
| video-barron-meaningful-life | iSFJE87rgdA | Bishop Robert Barron · Bishop Robert Barron | 10:02 | Purpose | why-did-god-create-us |
| video-ti-virtue-happiness | uGQBVkcM42Y | not named · The Thomistic Institute | 10:06 | Purpose | virtues |
| video-schmitz-which-jesus | xznBDpzdoOM | Fr. Mike Schmitz (description) · Ascension Presents | 9:15 | Jesus | who-is-jesus |
| video-schmitz-why-incarnation | r3J5cKve9Qo | Fr. Mike Schmitz (description) · Ascension Presents | 8:12 | Jesus | incarnation |
| video-pitre-did-jesus-claim-god | YfQ-OKjl1ZQ | Dr. Brant Pitre · Catholic Productions | 16:42 | Jesus | divinity-of-jesus |
| video-barron-faith-alone | BHGGYqXrLT8 | Bishop Robert Barron · Bishop Robert Barron | 13:39 | Saved | faith-and-works |
| video-ti-grace-justification | I7a4w-FdhzE | not named · The Thomistic Institute | 7:18 | Saved | what-is-grace |
| video-schmitz-prayer-beginners | BO3YJHZVdxs | Fr. Mike Schmitz · Ascension Presents | 6:17 | Closer | how-to-pray |
| video-barron-on-prayer | aR6J1pPiRQo | Bishop Robert Barron · Bishop Robert Barron | 13:00 | Closer | what-is-prayer |
| video-schmitz-real-truth | KZC6RzkCxno | Fr. Mike Schmitz (description) · Ascension Presents | 9:52 | Truth | what-is-truth |
| video-horn-moral-relativism | vnxGWlciHI4 | Trent Horn (description) · Catholic Answers Live | 6:58 | Truth | what-is-truth |
| video-ti-non-contradiction | YLl7TRF_l2w | not named · The Thomistic Institute | 4:55 | Truth | what-is-truth |

**Existing recordings also shown on the homepage:** video-schmitz-why-god-loves-you, video-ciy-1-know-and-love-god,
video-barron-who-jesus-truly-is, video-barron-resurrection, video-akin-have-you-been-saved,
video-schmitz-faith-vs-works, video-pine-virtues, video-ascension-need-confession and video-ti-what-is-truth.

**Held:**
- All recordings for "Why is there suffering?" and "What happens when I die?" (candidates in
  `docs/multimedia-coverage-audit.md` §5). They need a full viewing (Level 2) and pastoral sign-off before display.

**Not used:**
- "The Best Way to Get Closer to God" (we1_fexiL9M). The publisher's description shows its argument, about being and
  doing, is less direct than its title; it could not be judged without viewing.
- The "Catholic Answers" re-upload of the Horn clip (lTiid-agV8w): the older Catholic Answers Live original was used.

**Titles:** all 69 YouTube registry titles that differed from the publisher's current title were restored to the
exact publisher wording, checked against the watch pages on 2026-11-27.

21. Life's Greatest Questions: a person should watch all 25 homepage recordings in full (16 new, 9 existing) before
    public release, and record Level 2 reviews here.


### Added with Foundational Beliefs, Phase 2 (2026-11-27)

**How each recording was checked:**
- **Level 1:** exact title, channel, channel id, length and availability were checked on each video's own YouTube
  watch page (2026-11-27, one request every few seconds). The presenter comes from the title or the publisher's
  description; where neither names one, it is "not named". Notes are drawn only from titles and publishers'
  descriptions.
- **Level 2 (transcript):** the publisher's full transcript was read on catholic.com (notes below).
- No recording was watched or listened to.
- No recording is used as evidence for any statement in the app's answers.

| Id | YouTube id or page | Presenter · Channel | Length | Topics | Level |
|---|---|---|---|---|---|
| video-bith-catholicism-10-min | JmwZhRTOmOc | not named · Breaking In The Habit | 9:38 | what-do-catholics-believe | 1 |
| video-ciy-3-what-we-believe | lChGowdD7ZQ | Fr. Mike Schmitz and Jeff Cavins · The Catechism in a Year (with Fr. Mike Schmitz) | 48:09 | what-do-catholics-believe | 1 |
| video-ciy-117-church-catholic | 3enRAXivMvU | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 22:19 | what-does-catholic-mean | 1 |
| video-bith-nicene-creed | aBaiMWrX9v4 | not named · Breaking In The Habit | 11:58 | what-is-the-creed | 1 |
| video-ciy-27-gift-of-creed | y9FnljV4bKg | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 11:32 | what-is-the-creed | 1 |
| video-bible-in-10-minutes | Jm3b4Q98Vx8 | Fr. Mike Schmitz · The Bible in a Year & More: Fr. Mike & Jeff Cavins | 10:27 | salvation-history, what-is-the-bible | 1 |
| video-barron-story-of-salvation | DKeD7CEozqo | Bishop Robert Barron · Bishop Robert Barron | 41:44 | salvation-history | 1 |
| video-spi-divine-revelation | lCuyyYSMlxQ | not named · St. Philip Institute | 5:53 | divine-revelation | 1 |
| video-ciy-9-fullness-revelation | v14auCZgM90 | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 18:37 | divine-revelation | 1 |
| video-ciy-11-sources-revelation | g-3CYNZNkVc | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 19:41 | divine-revelation | 1 |
| video-ti-bible-and-catechism | zUAtDzwudf8 | Fr. Ambrose Little · The Thomistic Institute | 6:54 | what-is-the-catechism | 1 |
| video-ciy-2-how-catechism-works | lSyMNeL7Fz0 | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 15:05 | what-is-the-catechism | 1 |
| video-barron-misreading-genesis | UVsbVAVSssc | Bishop Robert Barron · Bishop Robert Barron | 7:41 | creation | 1 |
| video-ti-genesis-creation-accounts | d2Ik1ea8yUI | Fr. Jordan Schmidt · The Thomistic Institute | 11:05 | creation | 1 |
| video-ti-creation-isnt | 4o8mGHN9t10 | Fr. Dominic Legge · The Thomistic Institute | 8:32 | creation | 1 |
| video-broussard-born-sinners | 5BxmxlJag-8 | Karlo Broussard · Catholic Answers Live | 5:00 | original-sin | 1 |
| video-ti-original-sin | T5pSrlr1rJI | not named · The Thomistic Institute | 5:36 | original-sin | 1 |
| video-ciy-56-first-sin | Berbij6n1Sk | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 21:13 | original-sin | 1 |
| video-ti-adam-and-eve | ppbXsyTE3TI | Fr. Dominic Legge · The Thomistic Institute | 7:09 | original-sin, creation-and-evolution | 1 |
| video-ti-evolution-creation-man | lmeaLhq7rXs | Fr. Dominic Legge · The Thomistic Institute | 9:48 | creation-and-evolution | 1 |
| video-wofi-evolution-theology | J-Yjj9ABAd4 | Daniel Kuebler · Word on Fire Institute | 41:53 | creation-and-evolution | 1 |
| ca-who-decides-what-catholics-believe | catholic.com/video/who-decides-what-catholics-believe | Joe Heschmeyer · Catholic Answers Live Clips | 6:25 | what-is-the-magisterium | **2 (transcript)** |
| ca-know-gods-truth-without-church | catholic.com/video/can-we-know-gods-truth-without-the-church | Karlo Broussard · Catholic Answers Live | 2:20 | what-is-the-magisterium | **2 (transcript)** |
| video-schmitz-all-churches-same | Q5G_6I4DIIE | Fr. Mike Schmitz · Ascension Presents | 6:55 | catholic-and-protestant-differences | 1 |
| video-ewtn-islam-catholics | G5tTac9aZQ4 | Fr. Mitch and Prof. Gabriel Reynolds · EWTN | 55:48 | catholics-and-muslims | 1 |
| video-pitre-biblical-inerrancy | 7XzV5_PZ40s | Dr. Brant Pitre · Catholic Productions | 2:50 | inspiration-of-scripture | 1 |
| video-ciy-14-eternal-word | RupRbJjkP6c | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 17:24 | inspiration-of-scripture | 1 |
| video-akin-which-translation | hc5SHRSc4IU | Jimmy Akin · Catholic Answers Live | 6:15 | which-bible-translation | 1 |
| video-horn-best-translation | 7sfBYECVwB8 | Trent Horn · The Counsel of Trent | 21:42 | which-bible-translation | 1 |
| video-schmitz-what-is-sin | s3iOar7VIeU | Fr. Mike Schmitz · Ascension Presents | 6:00 | what-is-sin | 1 |
| video-barron-what-is-sin | 19CuqgFvjxo | Bishop Robert Barron · Bishop Robert Barron | 14:12 | what-is-sin | 1 |
| video-ti-vice-and-sin | iak1LdRl_0g | not named · The Thomistic Institute | 6:04 | what-is-sin | 1 |
| video-barron-who-is-god | GbmiXwh6rsg | Bishop Robert Barron · Bishop Robert Barron | 15:41 | who-is-god | 1 |
| video-pitre-empty-tomb | Emyz5FV-S0k | Dr. Brant Pitre · Catholic Productions | 5:20 | resurrection | 1 |
| video-pitre-1-corinthians-15 | LoM6YE3E2PI | Dr. Brant Pitre · Catholic Productions | 10:40 | resurrection | 1 |
| video-schmitz-holy-spirit-does | RTD8BNd-Nek | Fr. Mike Schmitz · Ascension Presents | 8:55 | who-is-the-holy-spirit | 1 |
| video-ciy-107-origin-church | ciQomgy4GfY | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 20:42 | what-is-the-church | 1 |
| video-ciy-scripture-tradition-cavins | xHxAU3FqQQ8 | Fr. Mike Schmitz and Jeff Cavins · The Catechism in a Year (with Fr. Mike Schmitz) | 37:19 | what-is-sacred-tradition | 1 |
| video-ascension-who-are-saints | DkWVy1qzHZ0 | Br. Lawrence and Fr. Mark-Mary Ames · Ascension Presents | 7:53 | what-is-a-saint | 1 |
| video-ciy-12-receiving-dogmas | 7YeNZPlVhfQ | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 15:46 | what-is-dogma | 1 |
| video-ti-faith-science-wisdom | vzYENPVhLlI | not named · The Thomistic Institute | 7:14 | faith-and-science | 1 |

**Transcript reviews (Level 2, publisher transcripts on catholic.com, read in full 2026-11-27):**

- **ca-who-decides-what-catholics-believe** (Joe Heschmeyer with Cy Kellett; Catholic Answers Live clip OzOf59TcQV4,
  6:25).
  - **Content:** the Magisterium is the Church's teaching authority (from *magister*, teacher). It is treated in the
    Catechism from paragraph 888. It teaches "doctrine by doctrine", not verse by verse. Its sources are ecumenical
    councils, papal definitions, and the bishops in union with the Pope. The Catechism is the practical first place
    to look. The Magisterium has not spoken on every question; bioethics, including embryo adoption, is given as an
    open area.
  - **Concerns:** none doctrinal. The publisher's transcript labels two of the caller's lines as "Joe". It ends with
    book recommendations.
  - **Audience:** Protestants and inquirers.
- **ca-know-gods-truth-without-church** (Karlo Broussard; Catholic Answers Live 0X6c26-514E, 2:20).
  - **Content:** answers the use of 1 John 2:27 against a teaching authority, pointing to 1 John 4:6 and the context
    of false teachers (2:19).
  - **Concerns:** framed as a reply to "Protestants" in general, with the exclamation "Absolutely not!". The sentence
    "union with God is contingent on obedience to the teaching authority" is a strong reading of 1 John 4:6, which a
    theologian should check. It is placed second, as the deeper item.
- **Read but not used:** Joe Heschmeyer, "The Real Problem with Asking 'Are Catholics Christian?'" (Shameless Popery,
  VAdTZ51lgb0, 57:48; transcript on catholic.com).
  - **Content:** it answers yes, and counsels a charitable, non-defensive response. Its statements of Catholic
    teaching match the sources it cites: CCC 1471 on indulgences, and the Second Vatican Council's "separated
    brethren".
  - **Why not used:** it is 58 minutes long and aimed at Catholics being challenged. A long section rebuts a named
    evangelical leader's article. It describes Protestant positions as a "heretical system" (it says descriptively)
    and argues at length against Protestant justification. That is too polemical for the introductory
    `are-catholics-christians` topic. It could be reconsidered for Phase 4 (apologetics).

**Rejected or not used:**
- **"Documents of Vatican II: Nostra Aetate"** (Diocese of Phoenix, kpjXWchrYJA): the publisher's description is
  for a different document (Orientalium Ecclesiarum), so the content cannot be determined from the listing.
- **"How Not to Think About Heaven"** (Barron, Rbexen7qs90): the description shows it is a sermon on the parable of
  the vineyard workers (Matthew 20), not on heaven.
- **"Bishop Barron on the Scandalous Cross of Jesus"** (43qbMJ2TG4E): about atonement theory, not whether the
  crucifixion happened.
- **"Dan McClellan & Jesus' Crucifixion | The Jimmy Akin Podcast"** (_gbTtPPrRUY): directly on whether the
  crucifixion happened, but framed as a rebuttal of a YouTuber; not suitable for an introductory topic.
- **"Do Christians and Muslims Worship the Same God? (My Take)"** (Trent Horn): the EWTN conversation with a Notre
  Dame scholar of Islam serves the topic better; the Horn video links to his "Why I'm Not Muslim" video.
- **Sam Shamoun:** no official channel could be identified (queue item 5 still open). His published material is
  largely polemical, which does not suit the introductory, respectful `catholics-and-muslims` topic.
- **"thecatechism in a year1"** (JWoKrFyRKG0): an unofficial re-upload of a Catechism in a Year episode; the official
  channel was used.
- **Heaven:** the suitable candidates are the ones held with the homepage death question. They were not attached to
  `heaven`, so the hold is not bypassed.

22. **Foundational beliefs: qualified review needed:**
    - A theologian should review the `catholics-and-muslims` recording for fair presentation of Islam, and the
      `original-sin` and `creation-and-evolution` recordings for the line between doctrine and open scientific
      questions.
    - A theologian should also check the Broussard reading of 1 John 4:6.
    - Any reviewer may watch the Level 1 items and promote them to Level 2.


### Added with Becoming Catholic and OCIA, Phase 3 (2026-11-27)

**How each recording was checked:** the same method as Phase 2.
- Exact title, channel, length, publication date and availability were checked on each video's own watch page.
- The presenter comes from the title or the publisher's description, otherwise "not named".
- **Level 2:** the publisher's full transcript was read on catholic.com.
- No recording was watched.
- None is used as evidence for any statement in the app's answers.

| Id | YouTube id or page | Presenter · Channel | Length | Published | Kind | Topics | Level |
|---|---|---|---|---|---|---|---|
| video-cc-become-catholic-unbaptized | 7E26xLUFRGY | not named · Catholic Central | 12:02 | 2025-09-30 | Teaching / guide | stages-of-ocia, catechumen-or-candidate | 1 |
| video-cc-become-catholic-already-baptized | 11AQcWLAcEA | not named · Catholic Central | 8:54 | 2025-09-23 | Teaching / guide | catechumen-or-candidate, already-baptized | 1 |
| video-cc-become-catholic-faq | cpSv3EeS5hQ | not named · Catholic Central | 6:51 | 2025-10-14 | Teaching / guide | how-to-become-catholic, returning-to-the-church | 1 |
| video-cc-become-catholic-older-child | cGeLgqNGDXQ | not named · Catholic Central | 9:23 | 2025-10-07 | Teaching / guide | what-is-ocia | 1 |
| video-bith-how-become-catholic | 3vuYCjfO_w4 | not named · Breaking In The Habit | 6:10 | 2017-09-10 | Teaching / guide | what-is-ocia | 1 |
| video-schmitz-why-be-catholic-rules | xzZz6B4y4s0 | Fr. Mike Schmitz · Ascension Presents | 11:33 | 2026-05-27 | Teaching / guide | how-to-become-catholic, after-becoming-catholic | 1 |
| video-springfield-confirmation-sponsor | 46zGZ3tx9H8 | Fr. Marty Smith · Diocese of Springfield in Illinois | 4:47 | 2024-04-16 | Teaching / guide | how-to-become-catholic | 1 |
| video-helena-catechumens-candidates | V8agQGaW7EI | Bishop Vetter · Diocese of Helena | 2:50 | 2024-03-15 | Teaching / guide | catechumen-or-candidate | 1 |
| video-san-antonio-scrutinies | -tA4FiQKgfA | not named · Archdiocese of San Antonio | 3:34 | 2025-03-06 | Teaching / guide | stages-of-ocia | 1 |
| video-usccb-easter-vigil | 0SG1oseWDCM | Bishop Michael Sis · United States Conference of Catholic Bishops | 3:16 | 2026-04-01 | Teaching / guide | easter-vigil | 1 |
| video-springfield-easter-vigil | 9hPqw85OlIo | not named · Diocese of Springfield in Illinois | 5:40 | 2021-03-31 | Teaching / guide | easter-vigil | 1 |
| video-ciy-151-seven-sacraments | 34pSVZxRW8M | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 14:52 | 2023-05-30 | Teaching / guide | seven-sacraments | 1 |
| video-ai-seven-sacraments | PY-ugeRgNzQ | Chris Stefanick and Dr. Elizabeth Klein · Augustine Institute | 7:50 | 2020-10-23 | Teaching / guide | seven-sacraments | 1 |
| video-risen-christ-first-mass | 4w_SSRtCdUw | Fr. Scott · Risen Christ Catholic Parish Denver | 5:55 | 2025-03-03 | Teaching / guide | first-time-at-mass, non-catholics-at-mass | 1 |
| video-schmitz-non-catholics-communion | 8jxwGIXfoOo | Fr. Mike Schmitz · Ascension Presents | 8:48 | 2018-06-13 | Teaching / guide | who-can-receive-communion, non-catholics-at-mass | 1 |
| ca-sharing-faith-with-parents | catholic.com/video/sharing-the-faith-with-ones-parents | Jimmy Akin · Catholic Answers Live | 4:30 | 2017-09-12 | Teaching / guide | telling-family | **2** |
| video-cal-tell-parents | qC30HfgQB-o | not named · Catholic Answers Live Clips | 7:27 | 2026-07-26 | Teaching / guide | telling-family | 1 |
| video-fradd-converts-families | 7IB4lUHTnvk | Matt Fradd with three converts · Matt Fradd | 5:33 | 2021-03-05 | Testimony | telling-family | 1 |
| video-mercedarian-coming-back | 0b2wMBRK4nM | Fr. Scottston Brentwood, O. de M. · Mercedarian Friars USA | 1:48 | 2023-06-20 | Teaching / guide | returning-to-the-church | 1 |
| video-schmitz-journey-back | YvPXQ4VKo68 | Fr. Mike Schmitz · More Pints With Aquinas | 12:16 | 2025-11-06 | Testimony | returning-to-the-church | 1 |
| ca-focus-first-year-catholic | catholic.com/audio/caf/surviving-your-first-year-as-a-catholic | Keith Nester with Cy Kellett · Catholic Answers Focus | — | — | Teaching / guide | after-becoming-catholic | **2** |
| video-schmitz-master-basics | AR6T4qOrdDc | Fr. Mike Schmitz · Ascension Presents | 9:40 | 2020-04-15 | Teaching / guide | after-becoming-catholic | 1 |
| video-akin-baptized-twice | yDK9TymUxvI | Jimmy Akin · Catholic Answers Live | 2:56 | 2016-09-22 | Teaching / guide | already-baptized | 1 |
| video-chn-akin-journey-home | 4dEa1kNHLOU | Jimmy Akin · The Coming Home Network International | 56:16 | 2014-07-09 | Testimony | already-baptized | 1 |
| video-catholictv-fulwiler | Rb7ewzd9XOA | Jennifer Fulwiler · The CatholicTV Network | 6:45 | 2014-08-29 | Testimony | how-to-become-catholic | 1 |
| video-cts-atheist-to-nun | ijNqDEGCgow | Sr Carino · Catholic Truth Society | 5:10 | 2025-08-28 | Testimony | how-to-become-catholic | 1 |

**Testimonies:**
- Each testimony's note begins "Personal testimony:", so readers can tell testimony from Church teaching.
- They sit on existing topic pages, without a new section: how-to-become-catholic (former atheist; raised without
  religion), already-baptized (former Presbyterian), returning-to-the-church (a priest's own return) and
  telling-family (converts on their families' reactions).
- From the Journey page, the Stage 7 and 8 essentials (how-to-become-catholic, after-becoming-catholic) and the
  "Considering" path lead to these pages, so the testimonies are reachable without any change to the Journey page.
- None was selected from material that disparages former traditions, as far as the publishers' descriptions show.
  None has been watched.

**Terminology and dates (procedural accuracy):**
- "RCIA" was the English name until the new translation of the ritual book ("OCIA").
- Older items are kept, with notes:
  - Breaking In The Habit, "How Does Someone Become Catholic?" (2017): its note says it uses "RCIA".
  - Jimmy Akin, "Can You Be Baptized Twice?" (2016) and "Sharing the Faith with One's Parents" (2017).
  - The Coming Home Network's Journey Home interview with Jimmy Akin (2014).
  - Jennifer Fulwiler on CatholicTV (2014).
  - Matt Fradd's converts clip (2021).
- These items describe Baptism and family situations, not current rite details. Procedural explanations come from
  2024–2026 diocesan, USCCB and Catholic Central sources:
  - Catholic Central's "How to Become Catholic" series (2025).
  - The Diocese of Helena (2024).
  - The Archdiocese of San Antonio (2025).
  - The USCCB (2026).
- The Helena video mentions welcoming candidates at the Easter Vigil. The app's own pages say there is "no single
  length for everyone" and that the diocesan bishop sets norms for receiving baptized Christians (National Statutes,
  Norm 17). They do not say that reception happens only at the Easter Vigil, and the recordings should not be read
  as saying so either.
- The Catholic Central videos and the sponsor video say the parish will guide each person, which matches the app's
  statement that the companion supplements parish formation.

**Transcript reviews (Level 2, catholic.com, read in full 2026-11-27):**

- **ca-sharing-faith-with-parents** (Jimmy Akin, Catholic Answers Live, oJ2yReF3aSI, 4:30).
  - **Content:** a caller entering the Church at Easter asks how to "evangelize" parents who strongly oppose his decision.
    Akin distinguishes evangelizing from helping already-Christian parents understand and accept the decision, and
    says the latter is the first goal. He advises being a loving son, answering questions without fighting, small
    tangible kindnesses, and making clear he remains a committed Christian.
  - **Concerns:** none. It is pastoral, non-polemical and respectful of the parents.
- **ca-focus-first-year-catholic** (Keith Nester with Cy Kellett, Catholic Answers Focus podcast, transcript of about
  5,900 words).
  - **Content:** a former Protestant pastor on converts' first year:
    - Realistic expectations of fellow Catholics.
    - Unfamiliar culture and vocabulary ("prayer intentions", quiet before Mass, children at Mass).
    - Explaining "the why behind the what".
    - Finding a parish whose priest will help.
    - Attending Mass before you can receive Communion.
    - Reading the Catechism.
    - Not being overloaded with devotions.
  - **Concerns:**
    - His liturgical preferences (the Latin Mass) are personal, and the host criticises some parishes' liturgy.
    - A passing remark that scandals "happen in every type of church" is not safeguarding guidance.
    - He describes his own private instruction instead of OCIA, which is not the usual path.
  - **Audience:** new Catholics, especially former Protestants. Type: podcast (no length on the publisher's page).

**Rejected, held or deferred:**
- **EWTN "Holly Ordway"** (pDQ-FpfkaEM): about Tolkien, not her conversion.
- **"Scott Hahn: Mystagogy"** (9oEE2zgFaZQ): a talk at a conference for priests, deacons and seminarians; the wrong
  audience for new Catholics.
- **Diocese of Davenport, "The Rite of Election"** (Hos-3hqOGYs): no description; it could be a recording of the rite
  rather than an explanation.
- **Saint Thomas More, Irvine, "OCIA | Rite of Acceptance"** (UAzohIqalcY): a recording of an actual rite with
  identifiable participants; an explanation is preferable.
- **CTK Parish, "Entering into Full Communion with the Catholic Church"** (b0bjrg5CQhw): a parish priest's personal
  journey; unclear fit.
- **"Going to Confession for the First Time in a Long Time"** (St. Patrick's Seminary, HEV0DYYx-Hw): **held**, under
  the existing rule (queue item 9) that Confession guidance for returning penitents is watched in full first.
- **Deferred to Phase 4** (atheism and agnosticism tradition pages): Leah Libresco Sargeant (Chris Stefanick, Real
  Life Catholic, 3PfvQsmL9-c), Ken Reiman (EWTN, Journey Home, XFMVPyyTqP4) and Fr. John Bartunek (EWTN,
  EfFmCCyyLoo).
- **Not used:** individual creators without an established Catholic institution behind them, for procedural OCIA
  topics. Examples: "SMARTGUY®", "The Cozy Catechist", "Rachel Seeks the Truth", "St Joseph's Corner". Their videos
  include long synthetic-style session series, and procedural material should come from dioceses, the USCCB or
  established catechetical publishers.

**Still uncovered:**
- `married-before-ocia`: annulment and prior-marriage questions need a canonist's or experienced pastor's review
  before any recording. Candidates found: Catholic Central's FAQ episode, which mentions complex marriages, and a
  parish OCIA orientation on marriage and annulments (Harrison Catholic, TJ_0z9FdzIo). Neither is attached.
- `finding-a-parish`: no diocesan or institutional recording found. The app's Find a Parish tool and topic text
  serve this need.

23. **Becoming Catholic: qualified review needed:**
    - **OCIA director or catechist:** the Catholic Central series, the scrutinies video and the Easter Vigil videos,
      against the current OCIA ritual and local practice.
    - **Canonist:** the sponsor video (requirements vary by diocese; canons 872–874).
    - **Priest:** "Why Non-Catholics Can't Receive Communion" on `non-catholics-at-mass` and
      `who-can-receive-communion`.
    - **Pastoral reviewer:** the three testimonies on family and return.
    - **Hold:** the returning-penitent Confession video stays held until watched.

**Terminology in notes:** recording notes avoid calling baptized Christians "converts", following the app's own
guidance (National Statutes, Norm 18). Publishers' titles are kept exactly as published.


### Added with Apologetics and Religious Traditions, Phase 4 (2026-11-27)

**How each recording was checked:**
- Each video's own watch page was checked one at a time for its exact title, channel, length, date and availability.
- The presenter comes from the title or the publisher's description, otherwise "not named".
- **Level 2:** the publisher's full transcript was read on catholic.com. No recording was watched.
- Level 1 items are recommended for their source and relevance only. None is evidence for any doctrinal or historical
  claim in the app.
- Notes label testimonies ("Personal testimony"), dialogues and advanced items, and testimonies say they are one
  person's story.
- The tradition pages now show recordings in a "Watch & Learn" section with review labels, using the same code as
  topic pages.

| Id | YouTube id or page | Presenter · Channel | Length | Kind | Placed on | Level |
|---|---|---|---|---|---|---|
| video-staples-ten-commandments | 8l9NQSV8CzM | Tim Staples · Catholic Answers Live | 5:16 | Explanation | ten-commandments | 1 |
| video-bith-pope-infallible | kVfHT0i3Q_4 | not named · Breaking In The Habit | 8:42 | Introductory | papal-infallibility | 1 |
| video-hahn-infallibility | 5crScs1uWtg | Dr. Scott Hahn · Catholic Answers Live | 4:40 | Explanation | papal-infallibility | 1 |
| video-broussard-worship-mary | jYdZIxFt93E | Karlo Broussard · Catholic Answers Live | 7:16 | Explanation | why-honor-mary | 1 |
| video-cal-once-saved | EkX7La9eT5Y | not named · Catholic Answers Live Clips | 9:59 | Explanation | how-are-we-saved, tradition: evangelical | 1 |
| video-pitre-purgatory-bible | YesD9TjrUes | Dr. Brant Pitre · Catholic Productions | 14:13 | Explanation | purgatory | 1 |
| video-bith-made-up-purgatory | SJ0apfTk7qg | not named · Breaking In The Habit | 9:25 | Introductory | purgatory | 1 |
| video-akin-christ-paid-indulgences | A6HV8FXaECQ | Jimmy Akin · Jimmy Akin | 16:07 | Explanation | purgatory | 1 |
| video-ciy-118-non-christians | 0kGYUsciaO0 | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 23:03 | Explanation | salvation-of-non-christians, do-all-religions-lead-to-god, tradition: judaism, tradition: islam | 1 |
| video-broussard-re-crucify | Vn9Z2QUYESw | Karlo Broussard · Catholic Answers Live | 5:42 | Explanation | mass-as-sacrifice | 1 |
| video-staples-infant-baptism | YX9prB5tNg8 | Tim Staples · Catholic Answers Live | 7:04 | Explanation | infant-baptism | 1 |
| video-broussard-immersion | riOvgJVVBS4 | Karlo Broussard · Catholic Answers Live | 3:02 | Explanation | baptism | 1 |
| video-schmitz-call-priests-father | Fe2URpdKFKg | Fr. Mike Schmitz · Ascension Presents | 7:18 | Introductory | bishops-priests-deacons | 1 |
| video-pitre-call-no-man-father | 5sbl7ZarBEQ | Dr. Brant Pitre · Catholic Productions | 22:31 | Explanation | bishops-priests-deacons | 1 |
| video-heschmeyer-early-church-catholic | mMASBV7bNrQ | Joe Heschmeyer · Shameless Popery | 23:59 | Advanced | early-church | 1 |
| video-horn-constantine | XeK1tbMXeNk | Trent Horn · Catholic Answers Live | 6:26 | Explanation | early-church | 1 |
| ca-akin-constantine | catholic.com/audio/ddp/constantine-and-the-catholic-church | Jimmy Akin · Catholic Answers (Daily Defense) | — | Explanation | early-church | **2** |
| video-horn-wacky-theories-nicaea | SSoNjmaaZF8 | Trent Horn · The Counsel of Trent | 27:03 | Advanced | council-of-nicaea | **2** |
| video-barron-orthodox-nicaea | Ah_3odBDtJ0 | Bishop Robert Barron · Bishop Robert Barron | 21:26 | Dialogue | council-of-nicaea, tradition: eastern-orthodoxy | 1 |
| video-lofton-catholic-not-orthodox | 6tu1KW72kJk | Michael Lofton · Catholic Answers Live | 2:26 | Explanation | catholic-and-orthodox-differences, tradition: eastern-orthodoxy | 1 |
| video-fradd-lofton-orthodoxy | 4rGTQnWZ93o | Michael Lofton · Matt Fradd | 10:44 | Testimony | tradition: eastern-orthodoxy | 1 |
| video-akin-trinity-scripture | 6D_qghBPrNM | Jimmy Akin · Catholic Answers Live | 4:28 | Explanation | trinity-in-scripture | 1 |
| video-cal-trinity-objections | MkWD3K-BXLQ | not named · Catholic Answers Live Clips | 8:35 | Explanation | trinity-in-scripture | 1 |
| video-schmitz-christianity-different | x9Y6_W_sEH8 | Fr. Mike Schmitz · Ascension Presents | 12:52 | Explanation | do-all-religions-lead-to-god | 1 |
| video-barron-modernity-morality | s0sspv5npis | Bishop Robert Barron · Bishop Robert Barron | 11:01 | Explanation | how-catholics-decide-right-and-wrong | 1 |
| ca-horn-four-things-protestants | catholic.com/audio/cot/4-things-catholics-need-to-stop-saying-to-protestants | Trent Horn · The Counsel of Trent | 18:48 | Explanation | tradition: protestantism | **2** |
| video-barron-martin-luther | EXQDqjR8HGw | Bishop Robert Barron · Bishop Robert Barron | 8:25 | Explanation | tradition: protestantism | 1 |
| video-ewtn-hines-journey-home | 0qn-B4AANRk | Garrett Hines · EWTN On Air | 56:10 | Testimony | tradition: evangelical | 1 |
| video-pitre-jewish-roots-eucharist | NFmgYbC3OYw | Dr. Brant Pitre · Catholic Productions | 3:17 | Explanation | tradition: judaism | 1 |
| video-ajc-nostra-aetate | WcqJ-RRuzwg | not named · American Jewish Committee | 4:21 | Explanation | tradition: judaism | 1 |
| video-pbs-marans-nostra-aetate | HmO0AQ4yPhg | Rabbi Noam Marans · Religion & Ethics NewsWeekly | 1:11 | Explanation | tradition: judaism | 1 |
| ca-broussard-muslims-same-god | catholic.com/video/do-christians-and-muslims-worship-the-same-god | Karlo Broussard · Catholic Answers Live | 3:46 | Explanation | catholics-and-muslims, tradition: islam | **2** |
| ca-horn-heschmeyer-fair-mormonism | catholic.com/audio/cot/how-to-fairly-critique-mormonism-with-joe-heschmeyer | Trent Horn and Joe Heschmeyer · The Counsel of Trent | 46:12 | Advanced | tradition: latter-day-saints | **2** |
| video-horn-hansen-lds | vrwTpIM0A04 | Trent Horn and Jacob Hansen · Thoughtful Faith | 118:18 | Dialogue | tradition: latter-day-saints | 1 |
| video-horn-jw-christian | M_XxsQlnG3k | Trent Horn · Catholic Answers Live | 5:16 | Explanation | tradition: jehovahs-witnesses | 1 |
| video-horn-jw-divinity | cHFXkahhY_Y | Trent Horn · Catholic Answers Live | 3:39 | Explanation | tradition: jehovahs-witnesses | 1 |
| video-horn-engage-jw | R995EtlyqOQ | Trent Horn · Catholic Answers Live | 2:29 | Explanation | tradition: jehovahs-witnesses | 1 |
| video-barron-new-atheists | Xe5kVw9JsYI | Bishop Robert Barron · Bishop Robert Barron | 7:01 | Introductory | tradition: atheism | 1 |
| video-unbelievable-barron-oconnor | aC9tKeJCJtM | Bishop Robert Barron and Alex O'Connor · Premier Unbelievable? | 92:05 | Dialogue | tradition: atheism | 1 |
| video-barron-struggle-believe | CZspe5iIn6U | Bishop Robert Barron · Bishop Robert Barron | 14:24 | Explanation | tradition: agnosticism | 1 |
| video-barron-faith-is-isnt | m_4PSgFjtvI | Bishop Robert Barron · Bishop Robert Barron | 11:01 | Explanation | tradition: agnosticism | 1 |
| video-stefanick-libresco | 3PfvQsmL9-c | Leah Libresco Sargeant · Chris Stefanick | Real Life Catholic | 48:52 | Testimony | tradition: atheism | 1 |
| video-ewtn-bartunek | EfFmCCyyLoo | Fr. John Bartunek · EWTN | 51:46 | Testimony | tradition: atheism | 1 |
| video-ewtn-reiman | XFMVPyyTqP4 | Ken Reiman · EWTN On Air | 57:10 | Testimony | tradition: agnosticism | 1 |

**Transcript reviews (Level 2, catholic.com, read in full 2026-11-27):**

- **ca-akin-constantine** (Jimmy Akin, Daily Defense, Day 237).
  - **Content:** the Edict of Milan (313) granted toleration, not establishment. Ignatius of Antioch used "Catholic
    Church" around A.D. 110 (Smyrneans 8). It cites J.N.D. Kelly on the term's early meaning, and treats Nicaea as
    affirming earlier belief.
  - **Concerns:** none. "No doctrinal changes were introduced" is an apologetic summary, not a historian's finding.
- **video-horn-wacky-theories-nicaea** (Trent Horn, Counsel of Trent, SSoNjmaaZF8). Only the segment from 6:07 to
  13:48, the Da Vinci Code claims about Constantine and Nicaea, is recommended.
  - **Content:** only two bishops at Nicaea abstained; belief in Christ's divinity predates Constantine (the
    Alexamenos graffito and a Roman governor's letter).
  - **Concerns:**
    - The letter is attributed to "Pliny the Elder"; it was Pliny the Younger (Letters 10.96).
    - "Homoiousios" is said where Nicaea's term is *homoousios*.
    - The tone is light and sometimes mocking (Deepak Chopra, the "mushroom" theory).
  - The note flags the Pliny slip. Its "faked death" section addresses a fringe 1960s theory, so it is **not** used
    for `was-jesus-crucified`.
- **ca-horn-four-things-protestants** (Trent Horn).
  - **Content:** four Catholic caricatures to drop:
    - That Protestant churches are ugly.
    - The "33,000 denominations" figure: it traces the number to the World Christian Encyclopedia's definition
      (country-level counting that includes Catholic bodies).
    - Unfounded rumours about Calvin and Luther, giving sources and refutations.
    - That Protestants ignore repentance and history.
  - **Concerns:** a short moral-theology example names a living influencer. Otherwise charitable and well sourced.
- **ca-broussard-muslims-same-god** (Karlo Broussard, Catholic Answers Live).
  - **Content:** explains CCC 841: Muslims' philosophical knowledge of God as Creator is enough for their worship to
    be directed to the same reality, despite real errors about God's nature. It points to Edward Feser's article.
  - **Concerns:** the caller's remark that "Allah deals in deception" is not directly corrected. The answer itself
    is respectful.
- **ca-horn-heschmeyer-fair-mormonism** (Trent Horn and Joe Heschmeyer; transcript of about 8,600 words).
  - **Content:**
    - Charitable engagement (1 Peter 3:15–16) and avoiding mockery.
    - It explains temple garments from an LDS handbook quotation, and finds common ground on priesthood, authority
      and the Great Apostasy question.
    - It sets out the differences on the Trinity, creation from nothing and God's nature, and cites Ladaria (2001)
      on LDS baptism.
    - It separates official LDS teaching from statements by individual leaders, and advises asking rather than
      asserting.
  - **Checked against LDS sources:**
    - Doctrine and Covenants 93:29 is quoted exactly as on churchofjesuschrist.org.
    - The garment quotation matches the current General Handbook (27.2) in substance but not word for word; it is
      presumably from an earlier edition.
  - **Concerns:**
    - The opening minutes are off-topic chatter about debates and online figures.
    - Joseph Smith is called an "alleged prophet".
    - Some characterisations (an "infinite regress" of gods, limits on omnipotence) are the speakers' inferences,
      which they flag as not official LDS teaching.

**Transcripts read but not used:**
- **"How to Evangelize Mormons (When They Evangelize You)"** (Heschmeyer): it begins with respectful common ground,
  then calls the LDS policy on abortion a "hypocrisy" and frames the exchange as a "plan of attack". Not suitable for
  a page meant to describe another tradition fairly.
- **"Do Christians and Muslims Worship the Same God? (My Take)"** (Horn): mainly an intra-Christian dispute with
  named Orthodox and Protestant online apologists over Lumen Gentium 16. Its natural/supernatural worship distinction
  is careful, but it calls the Qur'an "an uninspired distortion… delivered by a false prophet", language the Church's
  own documents avoid. Not used on the Islam page.
- **"The Real Problem with Asking 'Are Catholics Christian?'"** (Heschmeyer, Phase 2): reconsidered for the objection
  "Catholics aren't Christians", which is shown on the same introductory topic page. Not used, for the Phase 2
  reasons: polemical framing and a long rebuttal of a named person.

**Sam Shamoun:**
- Every channel found carrying his material is a clip or fan account ("More Sam Shamoun", "Sam Shamoun Answers",
  "Shamounian Explains", "Shamounian Archive"), and none can be verified as his or authorised.
- The only appearance on an established publisher's channel found is Pints With Aquinas, "Will Sam Shamoun Become
  Catholic? | Ep. 215" (Matt Fradd, 2020, 1 hr 34 min). It is about his own path, not a specific objection.
- None of his material is used. A reviewer could revisit authorised appearances if a specific objection needs his
  biblical arguments.

**Michael Lofton:** two appearances on established channels are used: Catholic Answers Live (a 2-minute answer) and
Pints With Aquinas (a 10-minute testimony).

**Rejected or not used:**
- "Shamounian Archive: What is Papal Infallibility?" (unofficial upload).
- Tim Staples, "How to Talk to Jehovah's Witnesses | 1-on-1" (72 minutes, framed as strategies; the three short Horn
  answers serve the page better).
- Trent Horn, "Failed Jehovah's Witness Prophecies" (confrontational).
- Joe Heschmeyer, "What Do Mormons Believe about the Trinity, the Father... And His Wife?" (not reviewed; the
  provocative title needs content review first).
- Titles promising to "debunk", "destroy" or "refute" were not chosen for that reason. Where a "refutes" title was
  kept (the Once Saved, Always Saved clip), it was chosen because it addresses the objection directly.

**Fairness choices:**
- **Judaism:** two of the four recordings give Jewish voices (the American Jewish Committee; Rabbi Noam Marans).
  - No conversion testimony from Judaism was added: the page already cites "The Gifts and Calling of God Are
    Irrevocable" (2015) on the Church's stance toward evangelising Jews.
  - A Coming Home Network testimony (Bob Fishman) was found but not used for the same reason.
- **Latter-day Saints:** one of the two recordings is hosted on a Latter-day Saint's channel (Thoughtful Faith,
  Jacob Hansen). Both are long; no shorter fair introduction from an established publisher was found.
- **Atheism:** the Barron–O'Connor dialogue presents the atheist case by an atheist. It includes discussion of
  suffering, so it falls under the stricter review list.

**Sensitive objection:** "How can I trust a Church whose leaders covered up abuse?" gets **no** apologetics recording.
Abuse is a safeguarding matter, not an argument to rebut. Any recording there needs a safeguarding specialist's
approval first.

24. **Apologetics and traditions: qualified review needed:**
    - **Theologian:** the Islam, Judaism, Latter-day Saint and Jehovah's Witness selections, for fair representation.
      Check the Judaism selection against "The Gifts and Calling of God Are Irrevocable".
    - **Theologian:** the Nicaea segment, including its factual slips.
    - **Pastoral reviewer:** the Barron–O'Connor dialogue, because it discusses suffering.
    - **Safeguarding specialist:** before anything is added to the abuse objection.
    - Any reviewer may watch the Level 1 items.


### Phase 4 corrections (2026-11-28)

**Held recordings.** 28 recordings were removed from the registry and from every placement. A held recording is
not listed, searchable or visible anywhere in the app. Each will return only when its stated condition is met. Full
details:

| Id | Title | Presenter · Channel | URL | Level when held | Reason and condition |
|---|---|---|---|---|---|
| video-horn-wacky-theories-nicaea | 5 wacky, modern theories about Jesus | Trent Horn · The Counsel of Trent | https://www.youtube.com/watch?v=SSoNjmaaZF8&t=367 | transcript | Factual errors in the recommended segment ("Pliny the Elder" for Pliny the Younger; "homoiousios" for homoousios). Held at the owner's direction; replaced on council-of-nicaea by explanatory recordings. |
| video-barron-oconnor-evil | Bishop Barron vs Alex O’Connor: God, evil and the Covid pandemic | Bishop Robert Barron and Alex O'Connor · Premier Unbelievable? | https://www.youtube.com/watch?v=3v853kYz5ZY | supplementary | Suffering: held with the homepage suffering question until watched in full (Level 2) and given pastoral sign-off. |
| video-barron-why-suffering | Why Does God Allow Suffering? — Bishop Barron’s Sunday Sermon | Bishop Robert Barron · Word on Fire | https://www.youtube.com/watch?v=3-S_gOsm7CE | supplementary | Suffering: held with the homepage suffering question until watched in full and given pastoral sign-off. |
| video-schmitz-why-god-allows-suffering | The Real Answer to Why God Allows Suffering | Fr. Mike Schmitz · Ascension Presents | https://www.youtube.com/watch?v=JJrn9rkOYH4 | supplementary | Suffering: held with the homepage suffering question until watched in full and given pastoral sign-off. |
| video-sheen-pain-and-suffering | Life is Worth Living | Episode 83 | Pain and Suffering | Fulton Sheen | Archbishop Fulton J. Sheen · Vision Video | https://www.youtube.com/watch?v=2FLOvVJoaZc | supplementary | Suffering; and the distributor's (Vision Video) rights to Life Is Worth Living are unconfirmed. Held until rights are established and pastoral review is complete. |
| video-unbelievable-barron-oconnor | Bishop Robert Barron & Alex O'Connor (Cosmic Skeptic) • Christianity or Atheism? | Bishop Robert Barron and Alex O'Connor · Premier Unbelievable? | https://www.youtube.com/watch?v=aC9tKeJCJtM | supplementary | Comparative dialogue not substantively reviewed; includes discussion of suffering. |
| video-barron-after-we-die | What Happens After We Die? - Bishop Barron's Sunday Sermon | Bishop Robert Barron · Word on Fire | https://www.youtube.com/watch?v=6H_wqFdxdyY | supplementary | Death: a candidate for the held homepage death question. Held on its topic page too, for consistency, until watched in full and given pastoral sign-off. |
| video-schmitz-hell-is-real | Hell Is for Real | Fr. Mike Schmitz · Ascension Presents | https://www.youtube.com/watch?v=7-hTfkMrET0 | supplementary | Hell: same sensitive group as the held homepage death question. Held until watched in full and given pastoral sign-off. |
| video-ciy-140-purgatory-hell | Day 140: Purgatory and Hell — The Catechism in a Year (with Fr. Mike Schmitz) | Fr. Mike Schmitz · The Catechism in a Year | https://www.youtube.com/watch?v=O0mrlrA9Iks | supplementary | Covers hell: same sensitive group. Held until watched in full and given pastoral sign-off. |
| video-cal-once-saved | How The Bible Refutes "Once Saved, Always Saved" | not named · Catholic Answers Live Clips | https://www.youtube.com/watch?v=EkX7La9eT5Y | supplementary | Confrontational title ("Refutes") with no publisher transcript; replaced by a transcript-reviewed Catholic Answers answer on the same objection. |
| video-heschmeyer-early-church-catholic | More Proof that the Early Church was Catholic | Joe Heschmeyer · Shameless Popery | https://www.youtube.com/watch?v=mMASBV7bNrQ | supplementary | Confrontational framing ("More Proof"); the publisher's transcript is garbled and was not substantively reviewed. |
| video-horn-constantine | Did Constantine START the Catholic Church? | Trent Horn | Trent Horn · Catholic Answers Live | https://www.youtube.com/watch?v=XeK1tbMXeNk | supplementary | Confrontational objection answer with no publisher transcript; the objection keeps Jimmy Akin's transcript-reviewed Daily Defense. |
| video-lofton-catholic-not-orthodox | 3 Reasons to be Catholic (and not Orthodox) | Michael Lofton · Catholic Answers Live | https://www.youtube.com/watch?v=6tu1KW72kJk | supplementary | Comparative (Catholic versus Orthodox) with no substantive review. |
| video-fradd-lofton-orthodoxy | The Question I Had Before I Left Eastern Orthodoxy w/ Michael Lofton | Michael Lofton · Matt Fradd | https://www.youtube.com/watch?v=4rGTQnWZ93o | supplementary | Comparative testimony about a former tradition with no substantive review. |
| video-barron-orthodox-nicaea | A Catholic-Orthodox Dialogue on Nicaea | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=Ah_3odBDtJ0 | supplementary | Comparative dialogue with no substantive review. |
| video-barron-martin-luther | Bishop Barron on Martin Luther | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=EXQDqjR8HGw | supplementary | Comparative commentary on Protestantism with no substantive review. |
| video-horn-hansen-lds | Trent Horn: The Important Differences (and Similarities) between Catholics and Mormons | Trent Horn and Jacob Hansen · Thoughtful Faith | https://www.youtube.com/watch?v=vrwTpIM0A04 | supplementary | Comparative dialogue (Catholic and Latter-day Saint) with no substantive review. |
| video-horn-jw-christian | Are Jehovah’s Witnesses Christian? | Trent Horn · Catholic Answers Live | https://www.youtube.com/watch?v=M_XxsQlnG3k | supplementary | Comparative (Jehovah's Witnesses) with no publisher transcript. |
| video-horn-jw-divinity | Trent Horn - Why do Jehovah's Witnesses deny Christ's divinity? | Trent Horn · Catholic Answers Live | https://www.youtube.com/watch?v=cHFXkahhY_Y | supplementary | Comparative (Jehovah's Witnesses) with no publisher transcript. |
| video-horn-engage-jw | Trent Horn - How to engage Jehovah's Witnesses on the divinity of Christ | Trent Horn · Catholic Answers Live | https://www.youtube.com/watch?v=R995EtlyqOQ | supplementary | Comparative (Jehovah's Witnesses) with no publisher transcript. |
| video-ajc-nostra-aetate | 50th Anniversary: AJC and Nostra Aetate | not named · American Jewish Committee | https://www.youtube.com/watch?v=WcqJ-RRuzwg | supplementary | Represents Jewish perspectives on Catholic–Jewish relations; no substantive review. |
| video-pbs-marans-nostra-aetate | Rabbi Noam Marans on Jewish Reaction to Nostra Aetate | Rabbi Noam Marans · Religion & Ethics NewsWeekly | https://www.youtube.com/watch?v=HmO0AQ4yPhg | supplementary | Represents a Jewish perspective on Catholic–Jewish relations; no substantive review. |
| video-ewtn-islam-catholics | ISLAM: WHAT CATHOLICS SHOULD KNOW | Fr. Mitch and Prof. Gabriel Reynolds · EWTN | https://www.youtube.com/watch?v=G5tTac9aZQ4 | supplementary | Comparative (Islam) with no substantive review (added in Phase 2 at Level 1). |
| video-barron-new-atheists | Bishop Barron on The New Atheists | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=Xe5kVw9JsYI | supplementary | Comparative commentary on atheism with no substantive review. |
| video-ewtn-hines-journey-home | Garrett Hines - Former Evangelical Missionary | The Journey Home | EWTN | Garrett Hines · EWTN On Air | https://www.youtube.com/watch?v=0qn-B4AANRk | supplementary | Testimony about a former tradition (evangelical) placed on a tradition page; no substantive review. |
| video-stefanick-libresco | How An Atheist Reasoned Her Way to God | Leah Libresco Sargeant | Leah Libresco Sargeant · Chris Stefanick | Real Life Catholic | https://www.youtube.com/watch?v=3PfvQsmL9-c | supplementary | Testimony about a former worldview (atheism) placed on a tradition page; no substantive review. |
| video-ewtn-bartunek | Fr. John Bartunek: A Former Atheist Who Became A Catholic Priest - The Journey Home (3-21-2005) | Fr. John Bartunek · EWTN | https://www.youtube.com/watch?v=EfFmCCyyLoo | supplementary | Testimony about a former worldview (atheism) placed on a tradition page; no substantive review. |
| video-ewtn-reiman | Ken Reiman - Former Atheist | The Journey Home | EWTN | Ken Reiman · EWTN On Air | https://www.youtube.com/watch?v=XFMVPyyTqP4 | supplementary | Testimony about former worldviews placed on a tradition page; no substantive review. |

**What changed:**
- **Replacements and upgrades:**
  - `ca-broussard-once-saved` (Karlo Broussard, "Does the Bible Disprove 'Once Saved, Always Saved?'", catholic.com;
    YouTube kGyFBs6ijKY, 5:36) replaces the held "Refutes" clip. Its transcript was read in full: salvation as past,
    present and future (Ephesians 2:8–10; 1 Corinthians 1:18; Matthew 10:22), and 1 Corinthians 4:3–4 and 9:27
    against eternal security. Concern: he says to "attack" the slogan. Level 2.
  - `video-broussard-worship-mary`: transcript read in full on catholic.com, so moved to Level 2. Marian consecration
    is "entrustment" to Mary as spiritual mother (John Paul II; Revelation 12:17), not worship. Concern: the caller's
    framing of Protestant worship goes unchallenged.
  - `video-cal-trinity-objections`: transcript read in full on catholic.com, so moved to Level 2. Joe Heschmeyer
    answers a caller with non-Trinitarian views from Psalm 110, Matthew 22 and John 5:18. Concern: one phrasing slip
    ("we don't think that Jesus is a human", meaning not a human person).
- **Nicaea:** `video-ewtn-nicene-creed-1700` (EWTN News, "The Nicene Creed: 1,700th Anniversary | EWTN Vaticano",
  JxKYmycmadM, 7:18; scholars Giulio Maspero and Ilaria Vigorelli; Level 1) and the existing Breaking In The Habit
  "The Nicene Creed Explained" now serve `council-of-nicaea` ("What happened at the Council of Nicaea?").
- **Nicaea replacement not used:** Catholic Answers Focus, "Understanding Church Councils" (Paul Senz). Its
  transcript (about 5,900 words) was read; it discusses councils in general and does not address the claim about
  Nicaea.
- **Orthodoxy page:** the Phase 4 placement of the older `video-akin-catholic-not-orthodox` was removed. It remains on
  its original topic, flagged below.

**Scope note: older recordings not re-audited this time** (decision needed):
- Several Level 1 recordings added before Phase 4 are comparative or confrontational and would not pass today's
  review rule. Examples:
  - video-akin-catholic-not-orthodox.
  - video-akin-white-sola-scriptura (a debate).
  - video-horn-sola-scriptura-verses and video-horn-perpetual-virginity-objections ("REBUTTED").
  - video-horn-intercession-objections, video-heschmeyer-kneeling-statues, video-akin-john-6-63 and
    video-horn-heschmeyer-bishop-of-rome.
- The 10 Spiritual Warfare recordings (Batch 6, "ordinary teaching only") are visible, and Spiritual Warfare is on the
  stricter-review list.
- These were not held now because the correction covered recordings newly added in Phase 4. Each needs the same
  decision.

### Added with Mass and Sacraments, Phase 5 (2026-11-28)

**How each recording was checked:**
- Level 1: each video's own watch page was checked one at a time for title, channel, length, date and availability.
- The presenter comes from the publisher's description (for example, Archbishop Mark Coleridge for the Brisbane
  series; Fr. Joseph Fessio for the Ignatius Press episodes), otherwise "not named".
- Not watched, and no transcript read.
- None is used as evidence for any liturgical or doctrinal statement in the app.
- A recording is attached to a Mass moment only when its title or description names that moment.

| Id | YouTube id | Presenter · Channel | Length | Published | Topics | Level |
|---|---|---|---|---|---|---|
| video-brisbane-mass-greeting | fmBl3dPThmw | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:39 | 2017-08-01 | mass-greeting | 1 |
| video-brisbane-mass-penitential-gloria | vjx7Rso4FeA | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:35 | 2017-08-08 | mass-penitential-act, mass-gloria | 1 |
| video-brisbane-mass-opening-prayer | BQaglW9o4fc | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:08 | 2017-08-16 | mass-collect | 1 |
| video-brisbane-mass-readings | tDcx40lvI6k | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:03 | 2017-08-22 | mass-first-reading, mass-second-reading, mass-gospel | 1 |
| video-brisbane-mass-homily | OliH0TrNh5g | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:09 | 2017-08-29 | mass-homily | 1 |
| video-brisbane-mass-creed | jIbVzxVQ8Ug | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:19 | 2017-09-05 | mass-creed | 1 |
| video-brisbane-mass-prayers-faithful | qqdoSvX_Hd0 | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:33 | 2017-09-13 | mass-universal-prayer | 1 |
| video-brisbane-mass-offertory | 6xXOT5Oq8TA | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:43 | 2017-09-19 | mass-preparation-of-the-gifts | 1 |
| video-brisbane-mass-preface | qzqRM5izbI0 | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:28 | 2017-09-26 | mass-preface | 1 |
| video-brisbane-mass-eucharistic-prayer-1 | anLI2jy7gNw | Archbishop Mark Coleridge · Archdiocese of Brisbane | 5:02 | 2017-10-03 | mass-eucharistic-prayer | 1 |
| video-brisbane-mass-eucharistic-prayer-2 | bG4MuRSB9Iw | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:46 | 2017-10-10 | mass-eucharistic-prayer | 1 |
| video-brisbane-mass-lords-prayer | jIcuY9brnZo | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:29 | 2017-10-17 | mass-lords-prayer | 1 |
| video-brisbane-mass-rite-of-peace | L3cUu7tMhR0 | Archbishop Mark Coleridge · Archdiocese of Brisbane | 2:22 | 2017-10-24 | mass-sign-of-peace | 1 |
| video-brisbane-mass-fraction | VaQ-zuxIM_0 | Archbishop Mark Coleridge · Archdiocese of Brisbane | 4:19 | 2017-10-31 | mass-lamb-of-god | 1 |
| video-brisbane-mass-communion | g4Vxr0fASxA | Archbishop Mark Coleridge · Archdiocese of Brisbane | 4:23 | 2017-11-07 | mass-communion | 1 |
| video-brisbane-mass-concluding-rites | X1ChhNKMy-4 | Archbishop Mark Coleridge · Archdiocese of Brisbane | 3:46 | 2017-11-14 | mass-final-blessing, mass-dismissal | 1 |
| video-fessio-kyrie | zvPJ4uOuwSM | Fr. Joseph Fessio · Ignatius Press | 6:56 | 2026-02-13 | mass-kyrie | 1 |
| video-fessio-gloria | MbftGDNlP0k | Fr. Joseph Fessio · Ignatius Press | 5:07 | 2026-10-30 | mass-gloria | 1 |
| video-fessio-collect | Q6Azx7AFePc | Fr. Joseph Fessio · Ignatius Press | 5:19 | 2026-03-06 | mass-collect | 1 |
| video-fessio-first-reading-gospel | 7Y1xO3d-Hbc | Fr. Joseph Fessio · Ignatius Press | 5:12 | 2026-04-03 | mass-first-reading, mass-gospel | 1 |
| video-fessio-responsorial-psalm | XH6pFWj-w-o | Fr. Joseph Fessio · Ignatius Press | 6:51 | 2026-04-17 | mass-responsorial-psalm | 1 |
| video-fessio-offertory-prayers | jqNQMIdYAKM | Fr. Joseph Fessio · Ignatius Press | 5:39 | 2026-07-24 | mass-preparation-of-the-gifts | 1 |
| video-fessio-preface | CPy0NJAbk-I | Fr. Joseph Fessio · Ignatius Press | 6:02 | 2026-10-02 | mass-preface | 1 |
| video-fessio-kiss-altar | -lz6jhXE0q4 | Fr. Joseph Fessio · Ignatius Press | 3:42 | 2025-12-26 | mass-reverence-to-the-altar | 1 |
| video-fessio-consecration | J2GrO1pOhuU | Fr. Joseph Fessio · Ignatius Press | 4:40 | 2026-11-20 | mass-consecration | 1 |
| video-fessio-why-mass | Cgt6eTRr5DE | Fr. Joseph Fessio · Ignatius Press | 6:38 | 2025-12-12 | mass-dismissal | 1 |
| video-bith-preparation-gifts | ENg2ZSLhrZk | not named · Breaking In The Habit | 6:54 | 2019-03-01 | mass-preparation-of-the-gifts | 1 |
| video-bith-homily-creed-intercessions | 3JJwkRcBimU | not named · Breaking In The Habit | 5:24 | 2019-02-22 | mass-homily, mass-creed, mass-universal-prayer | 1 |
| video-bith-eucharistic-prayer-communion | cd_o_xXMXWs | not named · Breaking In The Habit | 13:37 | 2019-03-08 | mass-eucharistic-prayer, mass-communion | 1 |
| video-bith-before-mass | JxtmkqIAcLk | not named · Breaking In The Habit | 10:02 | 2023-04-05 | mass-etiquette | 1 |
| video-bith-mass-from-scripture | 1ecF7ea-6TA | not named · Breaking In The Habit | 8:29 | 2024-02-23 | mass-in-scripture | 1 |
| video-bith-real-presence | BBZPv_ImH9w | not named · Breaking In The Habit | 7:58 | 2019-01-28 | real-presence | 1 |
| video-bith-sacrament-orders | 2t5g8o0PuFY | not named · Breaking In The Habit | 7:05 | 2018-03-11 | bishops-priests-deacons | 1 |
| video-schmitz-genuflect | 8uNnxKSYobw | Fr. Mike Schmitz · Ascension Presents | 5:25 | 2016-08-03 | mass-genuflection | 1 |
| video-houma-genuflect | _7R7laye2e0 | Fr. Brice · Diocese of Houma-Thibodaux | 3:26 | 2017-10-27 | mass-genuflection | 1 |
| video-sentinel-genuflect-bow | AzRJNRqUryo | Jesson Mata · Catholic Sentinel | 2:10 | 2015-12-17 | mass-gestures | 1 |
| video-marian-holy-water | C_FN86DhzqE | Fr. Andy Davy, MIC · Divine Mercy | 8:13 | 2025-11-06 | mass-holy-water | 1 |
| video-cc-sign-of-cross | 9nIZJJphQr4 | not named · Catholic Central | 3:51 | 2024-01-19 | mass-sign-of-the-cross, sign-of-the-cross | 1 |
| video-ciy-150-epiclesis | tRJmAzjdpwY | Fr. Mike Schmitz · The Catechism in a Year (with Fr. Mike Schmitz) | 13:12 | 2023-05-29 | mass-epiclesis | 1 |
| video-bryan-great-amen | GIJF4Ncvw4I | Fr. Brian · St. Joseph Catholic Church Bryan, TX | 3:35 | 2025-04-06 | mass-great-amen | 1 |
| video-veym-memorial-acclamation | h63lTsIOvQg | not named · Official VEYM USA | 3:43 | 2023-09-21 | mass-mystery-of-faith | 1 |
| video-cc-the-mass | 171gq0g13Ks | not named · Catholic Central | 9:18 | 2024-11-22 | what-happens-at-mass | 1 |
| video-cc-baptism | hZlUZ3ub4mg | not named · Catholic Central | 7:27 | 2025-01-31 | baptism | 1 |
| video-cc-confirmation | zUn4e4xmo1k | not named · Catholic Central | 6:21 | 2024-04-26 | confirmation | 1 |
| video-cc-eucharist-101 | s0IYL0IYTHA | not named · Catholic Central | 7:23 | 2026-04-24 | what-is-the-eucharist | 1 |
| video-cc-real-presence | JwIQqekoauE | not named · Catholic Central | 6:55 | 2024-05-24 | real-presence | 1 |
| video-cc-reconciliation | hIg7CHRnuh8 | not named · Catholic Central | 6:52 | 2026-03-27 | confession | 1 |
| video-cc-anointing | n9Ujmdo8Aio | not named · Catholic Central | 4:47 | 2018-07-30 | anointing-of-the-sick | 1 |
| video-cc-holy-orders | haNWKejaB3o | not named · Catholic Central | 7:02 | 2025-06-06 | bishops-priests-deacons | 1 |
| video-cc-marriage | ZoSJ93FCVjw | not named · Catholic Central | 5:55 | 2025-08-29 | marriage-sacrament | 1 |
| video-pitre-john-6 | lWBQvUPabvY | Dr. Brant Pitre · Catholic Productions | 9:31 | 2017-06-13 | what-is-the-eucharist, real-presence | 1 |
| video-pitre-passover-last-supper | V2v5fkL9c_Y | Dr. Brant Pitre · Catholic Productions | 9:50 | 2019-10-03 | what-is-the-eucharist, mass-as-sacrifice | 1 |
| video-ti-anointing | m1FTEzmlxOc | not named · The Thomistic Institute | 6:47 | 2025-06-03 | anointing-of-the-sick | 1 |
| video-ti-sacramental-causality | -BR0dLEGiQw | not named · The Thomistic Institute | 8:08 | 2022-12-13 | what-is-a-sacrament | 1 |

**Liturgical notes for the reviewer:**
- **Archdiocese of Brisbane series (Australia, 2017):** the same Roman Rite and English Missal translation as the
  U.S. Australian bishops' posture choices differ in places from U.S. practice, and every note says so. Nothing in
  the app's U.S. posture guidance was changed because of a video.
- **Fr. Joseph Fessio, Ignatius Press (2025–2026):** several episodes compare the current Missal with the older Latin
  rite (the offertory prayers, the history of the Collect and the Responsorial Psalm). These are explanations of
  history and meaning, not instructions; notes flag the older-rite comparison where the description shows it.
  "What is the Secret Prayer at Mass?" was **not** used: its description does not say whether it means the Prayer
  over the Offerings or the priest's private prayers.
- **Parish and lay-organisation items:** Fr. Brian (St. Joseph, Bryan, Texas) on the doxology and Great Amen;
  Vietnamese Eucharistic Youth Movement USA on the Memorial Acclamation. Each describes a universal part of the Mass,
  not a local custom.

**Chapter-specific links (requirement 6):** none were added.
- **Diocese of Arlington, "The Mass Explained | All Parts (4K)":** publishes only five section chapters
  (Introduction 0:00, Introductory Rites 9:33, Liturgy of the Word 20:51, Liturgy of the Eucharist 26:50, Concluding
  Rites 40:16). These do not identify individual moments.
- **Ascension, "Catholic Mass 101" (Fr. Mike Schmitz) and Risen Christ Parish, "A Step-by-Step Guide to the
  Catholic Mass":** publish no chapters.
- **Captions:** the caption tracks of all three could not be read (YouTube's caption service now requires a browser
  token, which was not worked around), so no segment could be reviewed.
- **Held for human review:** a person should watch the Arlington video and note start and end times for each moment
  before any chapter link is added.

**Not used:**
- Individual creator channels with no established Catholic institution behind them, for liturgical explanation (for
  example "Everyday Can Be A Sunday", "Jesus Speaks", "Stella Maris Academy").
- Music recordings found under liturgical titles (Lamb of God, Great Amen, Memorial Acclamation settings).
- The Catholic Company (a retailer) on holy water.
- Older or duplicate Catholic Central uploads where a newer official upload exists (for example "Marriage", 2018,
  versus 2025).
- Catholic Central transcripts: the descriptions point to transcripts on catholiccentral.com, but none could be loaded
  for Reconciliation, Anointing or Real Presence, so these stay at Level 1.

**Printable Mass guides** (type "guide"; linked, not rehosted; each file read on 2026-11-28):

| Id | Title | Publisher | Pages | Verified contents | URL (HTTP 200, application/pdf) |
|---|---|---|---|---|---|
| guide-mass-responses-grd | Mass Responses & Prayers (publisher's heading: "Mass Responses and Prayers — The Roman Missal, Third Edition") | FAITH Catholic, Diocese of Grand Rapids | 2 | Greeting; Penitential Act forms A (Confiteor) and B; Gloria; response after the readings; Gospel dialogue; Nicene and Apostles' Creeds; "Pray, brethren"; Preface dialogue; Holy, Holy; three Mystery of Faith acclamations; Lord's Prayer doxology; Sign of Peace; "Lord, I am not worthy"; dismissals. **Not included:** the Kyrie as a separate text, "Praise to you, Lord Jesus Christ", the Great Amen, and the Lamb of God. ICEL © 2011 notice; published with the approval of the USCCB Committee on Divine Worship. | https://grdiocese.org/wp-content/uploads/2018/11/Mass-Responses-Prayers-FAITHGR.pdf |
| guide-ordinario-misa-fwsb | Ordinario de la Misa: Respuestas y textos para participar | Diocese of Fort Wayne-South Bend | 2 | Spanish people's parts for the whole Mass, including the Kyrie, responses to the readings and Gospel, Credo, doxology and Amen, Padre Nuestro, Cordero de Dios and dismissal. © 2014 USCCB–Conferencia Episcopal Mexicana notice. | https://diocesefwsb.org/wp-content/uploads/2021/11/Ordinario-de-la-Misa-8.5x11.pdf |
| guide-usccb-postures | Praying with Body, Mind, and Voice | USCCB | 2 | Standing, kneeling, sitting, processions, the Sign of the Cross and bowing, including the U.S. bishops' choices (kneeling for the whole Eucharistic Prayer; standing to receive Communion). © 2010 USCCB, gratis permission for nonprofit educational use. | https://www.usccb.org/resources/praying-with-body-mind-and-voice.pdf |

**Guides searched for but not added:**
- **Bilingual English–Spanish:** no publisher-hosted sheet from the USCCB or a diocese was found. Results were
  commercial booklets and Scribd uploads, which are not acceptable.
- **Complete Order of Mass:**
  - The USCCB's "Order of Mass" page is an outline of the parts, not the texts.
  - The Spanish version was behind a bot check, which was not bypassed.
  - The Diocese of Fort Wayne–South Bend's English "Order of Mass" pew card covers about the same ground as the Grand
    Rapids sheet (it also omits the Lamb of God and the Great Amen), so it was not added.

25. **Mass and sacraments: qualified review needed:**
    - **Priest or liturgical specialist:**
      - The Brisbane series, for Australian postures and local practice.
      - The Fessio episodes, for older-rite comparisons.
      - The Grand Rapids and Spanish guides, for current accuracy.
      - Any chapter links proposed after a person watches the Arlington video.
    - **Priest:** the Reconciliation, Anointing of the Sick and Marriage episodes, and the Communion-eligibility
      recordings.
    - **Canonist:** the Marriage episode, if it touches on annulment or remarriage.


### Final Phase 5 pass (2026-11-28)

**Remaining Mass moments.** 11 of the 12 are now covered, 10 of them by the Vietnamese Eucharistic Youth Movement in
the USA's official 52-episode "Wonders of the Mass" series. Each episode is dedicated to one moment, and its
description confirms the subject. All are Level 1; none was watched.

| YouTube id | Title | Channel | Length | Published |
|---|---|---|---|---|
| magjKQCd3y0 | Wonders of the Mass (Episode 01): Entering the Church | Official VEYM USA | 2:55 | 2023-01-02 |
| XixH92wzIiQ | 4 Things Catholics Should Do Before Mass | Ascension Presents | 6:26 | 2024-04-22 |
| DlljWmmIkE0 | Wonders of the Mass (Episode 03): The Entrance Procession | Official VEYM USA | 4:16 | 2023-01-16 |
| -qdPCBnwu0M | Wonders of the Mass (Episode 05): The Entrance Song | Official VEYM USA | 2:54 | 2023-01-30 |
| _qtJo2m1z9I | Wonders of the Mass (Episode 19): Alleluia | Official VEYM USA | 2:41 | 2023-05-08 |
| LUd9rRHasZg | Wonders of the Mass (Episode 31): Prayer Over the Offerings | Official VEYM USA | 2:50 | 2023-07-31 |
| zvvYbxns8aQ | Wonders of the Mass (Episode 32): The Preface (People's Diaglogue) | Official VEYM USA | 3:43 | 2023-08-07 |
| oRnN7V2XzTs | Wonders of the Mass (Episode 34): The Sanctus (Holy, Holy, Holy) | Official VEYM USA | 3:41 | 2023-08-22 |
| SBHGn0OIMag | Wonders of the Mass (Episode 39): Eucharistic Prayer Offering & Intercession | Official VEYM USA | 2:18 | 2023-09-28 |
| 88uimxvEkWs | Wonders of the Mass (Episode 45): Invitation to the Eucharist | Official VEYM USA | 3:48 | 2023-11-11 |
| lGNUiRckThI | Wonders of the Mass (Episode 49): Prayer & Silence After Holy Communion | Official VEYM USA | 3:25 | 2023-12-11 |
| BA4XrQHPRi0 | Wonders of the Mass (Episode 50): Prayer After Holy Communion | Official VEYM USA | 4:21 | 2023-12-18 |
| WdLb1f4hMLY | Wonders of the Mass (Episode 52): The Dismissal & Exit Procession | Official VEYM USA | 6:09 | 2023-12-30 |
| jaBPfB0MG-0 | Wonders of the Mass (Episode 48): How to Reverently Receive Holy Communion | Official VEYM USA | 4:40 | 2023-12-01 |

**Placements:**
- Episode 01 is about holy water at the church door, so it went to `mass-holy-water` rather than arriving.
- Ascension's "4 Things Catholics Should Do Before Mass" (Fr. Mark-Mary Ames and Br. Michelangelo) went to
  `mass-arriving`.
- Episode 48 (receiving Communion reverently) went to `how-to-receive-communion`, flagged for a priest's review.

**Still uncovered: `mass-quiet-prayer`.** No dedicated recording was found.
- **Candidate segment for human verification:** Ascension, "4 Things Catholics Should Do Before Mass"
  (XixH92wzIiQ). The publisher's own chapter "2. Prayer" runs from 2:29 to 3:57.
- The chapter boundaries come from the publisher, but the segment's content has not been reviewed, so no chapter
  link was added.

**Other segment candidates held for human verification (not attached):**
- Diocese of Arlington, "The Mass Explained | All Parts (4K)": section chapters only.
- Breaking In The Habit, "The Introductory Rites", "The Liturgy of the Word" and "Concluding Rites" (Understanding
  the Mass): section videos; no per-moment chapters.

**Printable guides: final search, none added.**
- **Diocese of Raleigh, "The People's Parts of the Mass"** (OrderofMassCard-FullSize.pdf; 2 pages; ICEL © 2010; USCCB
  approval). Checked page by page: it adds chant notation but, like the Grand Rapids sheet, omits the Lamb of God and
  other texts. It is not the complete English guide sought.
- **Bilingual English–Spanish:** candidates were event-specific worship aids (a Grand Rapids Chrism Mass, 2025; a
  Virginia parish's full-communion rite, 2022), a parish booklet from outside the U.S. (Cuenca, Ecuador), or sites
  whose publisher could not be established (massineverylanguage.com; rejoiceinfaith.org; Scribd). None is an
  authoritative, general guide.
- **Result:** the three existing guides are retained.

**Retroactive standards audit.** Every visible recording was screened by script for debate or rebuttal titles,
comparative subjects, Spiritual Warfare placement, testimonies, Faith & Life placement and sensitive words. Each flag
was then judged against one rule. An unreviewed (Level 1) recording is held if it:
- (a) uses debate or rebuttal framing;
- (b) primarily describes or evaluates another religion, tradition or movement;
- (c) concerns demons or the devil (the sensitive core of Spiritual Warfare); or
- (d) is a testimony making claims about a former religion or worldview.

Ordinary Level 1 teaching was kept. Level 2 items were kept: their transcripts were read, for example "'Mary Is Not
the Mother of God' Rebutted".

**11 recordings newly held:**

| Id | Title | Presenter · Channel | URL | Level when held | Reason and condition |
|---|---|---|---|---|---|
| video-akin-white-sola-scriptura | Jimmy Akin vs James White: Sola Scriptura | Jimmy Akin and James White · Jimmy Akin (YouTube) | https://www.youtube.com/watch?v=5Cl9n5tqFcc | supplementary | Retroactive audit (a): a formal two-hour debate, not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-horn-sola-scriptura-verses | “Bible verses that teach Sola Scriptura” (REBUTTED) | Trent Horn · The Counsel of Trent | https://www.youtube.com/watch?v=xLPOQQGFN7Y | supplementary | Retroactive audit (a): rebuttal framing ("REBUTTED"), not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-horn-perpetual-virginity-objections | Top Objections to Mary's Perpetual Virginity [REBUTTED] | Trent Horn · The Counsel of Trent | https://www.youtube.com/watch?v=NfALS3RZLcw | supplementary | Retroactive audit (a): rebuttal framing ("REBUTTED"), not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-akin-catholic-not-orthodox | Why Catholic, Not Eastern Orthodox? The Case for One Leader | Jimmy Akin · Jimmy Akin | https://www.youtube.com/watch?v=0okhsTvMC34 | supplementary | Retroactive audit (b): primarily compares Catholicism with Eastern Orthodoxy; not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-barron-why-your-religion | Why is Your Religion the Right One? | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=04pYd0X6c4Q | supplementary | Retroactive audit (b): compares religions; not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-barron-prosperity-gospel | Bishop Barron on The Prosperity Gospel | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=1ip4Jx92F94 | supplementary | Retroactive audit (b): evaluates another Christian movement's teaching; not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-barron-on-the-devil | Bishop Barron on The Devil | Bishop Robert Barron · Bishop Robert Barron | https://www.youtube.com/watch?v=IED3S-vJ5AU | supplementary | Retroactive audit (c): Spiritual Warfare (the devil). Condition: qualified review (priest or theologian) after full viewing. |
| video-ti-angels-and-demons | Angels and Demons (Aquinas 101) | not named · The Thomistic Institute | https://www.youtube.com/watch?v=J_xIChMDYGI | supplementary | Retroactive audit (c): Spiritual Warfare (demons). Condition: qualified review (priest or theologian) after full viewing. |
| video-chn-akin-journey-home | Jimmy Akin: Former Presbyterian - The Journey Home Program | Jimmy Akin · The Coming Home Network International | https://www.youtube.com/watch?v=4dEa1kNHLOU | supplementary | Retroactive audit (d): testimony including claims about a former tradition (Presbyterian); not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-catholictv-fulwiler | atheist to Catholic | Jennifer Fulwiler | Jennifer Fulwiler · The CatholicTV Network | https://www.youtube.com/watch?v=Rb7ewzd9XOA | supplementary | Retroactive audit (d): testimony including claims about atheism; not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |
| video-cts-atheist-to-nun | From Atheist to Catholic Nun | A Catholic Conversion Story | New Atheism, Ayaan Hirsi Ali & Faith | Sr Carino · Catholic Truth Society | https://www.youtube.com/watch?v=ijNqDEGCgow | supplementary | Retroactive audit (d): testimony including claims about the New Atheism; not substantively reviewed. Condition: substantive content review (publisher transcript read in full, or watched in full) confirming fair representation and suitable tone. |

**Kept, with flags:**
- **Neutral objection answers:** for example "Answering a Protestant Objection to the Eucharist (John 6:63)",
  "Answering Objections to the Intercession of the Saints", and "Was there a first century bishop of Rome?".
- **Explanations of Catholic belief that mention other Christians:** Fr. Mike Schmitz, "Why Be Catholic and Not Just
  Christian?" and "Aren't All Churches the Same?".
- **Ordinary Spiritual Warfare teaching:** angels, temptation, capital sins and discernment.
- **The Faith & Life recordings:** emotions, stewardship, gratitude, vocation and parenting.
- **Procedural sacramental guidance:** Catholic Central, the sponsor video, the scrutinies, and Communion and
  Confession how-to. These stay subject to the priest, OCIA director or canonist review already listed.
- **Fr. Mike Schmitz's own return story, and the family-reactions clip:** pastoral, and making no claims about another
  religion.

**Held in total: 39** (28 from the Phase 4 corrections and 11 from this audit), plus the homepage Q4/Q6 candidates
that were never added.

**Nicaea reconciliation:**
- The objection "The Council of Nicaea invented the divinity of Jesus" has **no direct recording**.
- The two recordings on `council-of-nicaea` explain the Council in general:
  - EWTN's documentary report on the origins of the Creed through Nicaea and Constantinople.
  - Breaking In The Habit's "The Nicene Creed Explained".
- Their descriptions do not say they answer the claim that the Council invented Christ's divinity, so they count as
  topic coverage, not objection coverage.
- The only directly relevant recording found (the Trent Horn segment) is held for its factual errors.

**Regression note (not changed):** the resource-search suite now passes 12 of 14. Two checks expect specific
recordings that are now held:
- "Jimmy Akin" expects the Akin–White debate (5Cl9n5tqFcc).
- "Counsel of Trent" expects Horn's "Bible verses that teach Sola Scriptura" (xLPOQQGFN7Y).

Search itself behaves correctly: a Counsel of Trent video and Akin's articles rank first. The tests were left
unchanged. Their expected targets need the owner's approval to update.


## Multimedia Phase 6: prayer, Church year, history and morality (2026-11-29)

### Approved Phase 5 decisions carried out

**Resource search tests:** the two expectations that pointed to held recordings were moved to visible recordings by
the same presenter and channel. The intent is unchanged: a presenter or channel name finds its recording in the top 5.
- "Jimmy Akin": Akin–White debate (held) → "When Were the Deuterocanonical Books Officially Canonized?" (LKfJJVZ5o7I).
- "Counsel of Trent": "Bible verses that teach Sola Scriptura" (held) → "Was there a first century bishop of Rome? (with
  Joe Heschmeyer)" (dAmrHtdezqA).
- Result: 14/14. No other test was changed. Safety stays 15/16 with its test unchanged.

**Held recordings record and tests:**
- `docs/evidence/held-recordings.json` lists all 39 held recordings, each with its reason and condition for return.
- `lib/held.test.ts` (3 tests, run by `npm test`) fails if any held id or held YouTube video appears in content, pages
  or components.
- A mutation check confirmed it fails when a held id is re-inserted.
- A runtime check also confirms that no held recording reaches the registry, the search index, Saved items, or any
  built page: 0 problems across 1,409 built files.

### Recordings added (Level 1: details checked on each watch page; none watched)

| Topic | Exact title | Presenter | Publisher | URL | Length | Published | Purpose | Level |
|---|---|---|---|---|---|---|---|---|
| our-father | What It Really Means to Pray “Our Father…” | Lent 2020 | Br. Malachy | Ascension Presents | https://www.youtube.com/watch?v=QstnmA3KoAE | 7:54 | 2020-03-06 | instructional | 1 |
| our-father | What Is the Lord’s Prayer About? - Bishop Barron's Sunday Sermon | Bishop Robert Barron | Bishop Robert Barron | https://www.youtube.com/watch?v=w2ysPSuz7_U | 14:35 | 2022-07-23 | instructional | 1 |
| our-father | The Our Father Explained: Lead Us Not into Temptation | Dr. Brant Pitre | Dr. Brant Pitre | Catholic Productions | https://www.youtube.com/watch?v=BEArq_ogftQ | 5:36 | 2019-07-22 | instructional | 1 |
| hail-mary | Why Catholics Repeat the Hail Mary | Dr. Edward Sri | Ascension Presents | https://www.youtube.com/watch?v=RNX0kJ5BLQk | 17:41 | 2026-09-08 | instructional | 1 |
| hail-mary | Is the Hail Mary in the Bible? #AskFrJosh | Fr. Josh Johnson | Ascension Presents | https://www.youtube.com/watch?v=lZec0u54scM | 8:23 | 2022-12-13 | instructional | 1 |
| basic-catholic-prayers | The Angelus Prayer Explained 🙏 (feat. Br. Lawrence) | Fr. Mark-Mary Ames and Br. Lawrence | Ascension Presents | https://www.youtube.com/watch?v=BehBMHuiOD0 | 7:07 | 2024-05-13 | instructional | 1 |
| basic-catholic-prayers | Pray with Us: The Chaplet of Divine Mercy | Fr. Mark-Mary Ames and Fr. Pierre Toussaint | Ascension Presents | https://www.youtube.com/watch?v=MsN612nNjig | 7:42 | 2020-04-17 | guided | 1 |
| the-rosary | The Rosary | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=FT94AvzqdTc | 6:01 | 2025-09-26 | instructional | 1 |
| the-rosary | Pray with Us: The Holy Rosary | Fr. Mark-Mary Ames and Br. Malachy | Ascension Presents | https://www.youtube.com/watch?v=JgtJ-sFzWww | 19:41 | 2019-10-25 | guided | 1 |
| what-is-prayer | Prayer | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=AY3OBHJ-QNY | 4:32 | 2025-07-18 | instructional | 1 |
| what-is-prayer | The Liturgy of the Hours Explained (w/ Fr. Mike Schmitz) | Fr. Mike Schmitz | Ascension Presents | https://www.youtube.com/watch?v=tYwVeGeTrao | 11:03 | 2025-10-07 | instructional | 1 |
| how-to-pray | How to Do Lectio Divina (feat. Br. Lawrence) + Catholic 101 | Fr. Mark-Mary Ames and Br. Lawrence | Ascension Presents | https://www.youtube.com/watch?v=qcERMKqFQvM | 5:00 | 2024-07-15 | instructional | 1 |
| praying-to-saints | How to Pray a Novena (the Right Way) | — | Ascension Presents | https://www.youtube.com/watch?v=ZSeAYRzrKms | 7:25 | 2022-10-19 | instructional | 1 |
| conscience | Formation of Conscience | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=buCf4EskMUg | 6:53 | 2026-06-05 | instructional | 1 |
| conscience | A Guided Examination of Conscience | Fr. Mark-Mary Ames | Ascension Presents | https://www.youtube.com/watch?v=Br4kAN5LbH8 | 8:24 | 2020-10-23 | guided | 1 |
| liturgical-year | The Liturgical Year | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=FFh2vemurik | 7:15 | 2024-11-08 | instructional | 1 |
| liturgical-year | What is the Liturgical Calendar? | Ask A Marian | Fr. Matthew Tomeny, MIC | Divine Mercy (Marian Fathers of the Immaculate Conception) | https://www.youtube.com/watch?v=5_V5ONzjZ5M | 5:02 | 2024-11-21 | instructional | 1 |
| liturgical-year | Popular Catholic Feast Days | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=rtJwHPN-sHI | 5:21 | 2026-10-30 | instructional | 1 |
| advent | The True Meaning of Advent | — | Ascension Presents | https://www.youtube.com/watch?v=WD357YYDk1A | 8:27 | 2019-12-04 | instructional | 1 |
| advent | Three Dimensions of Advent - Bishop Barron's Sunday Sermon | Bishop Robert Barron | Bishop Robert Barron | https://www.youtube.com/watch?v=5Kn4hqU5eiU | 14:04 | 2024-11-30 | instructional | 1 |
| lent | Lent | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=aoX802FWWJ8 | 7:31 | 2026-02-13 | instructional | 1 |
| ash-wednesday | Ash Wednesday | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=t9rM5VOqndg | 4:21 | 2024-02-02 | instructional | 1 |
| ash-wednesday | Why Do Catholics Have Ashes On Their Heads? | Ash Wednesday | — | Diocese of Wichita | https://www.youtube.com/watch?v=HTPw409aHE0 | 2:12 | 2024-02-08 | instructional | 1 |
| holy-week | Welcome to Holy Week | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=cIUCDUcVhPM | 1:00 | 2023-04-03 | instructional | 1 |
| holy-week | Triduum Explained | "Three Days" | — | Diocese of Wichita | https://www.youtube.com/watch?v=LsS2TmzqfNI | 4:27 | 2024-03-25 | instructional | 1 |
| holy-week | Holy Week Explained: From Palm Sunday to Easter | — | Formed | https://www.youtube.com/watch?v=yJjlBh6tzsM | 11:42 | 2026-03-26 | instructional | 1 |
| holy-week | Good Friday | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=AccxTIoRbyM | 2:55 | 2024-03-15 | instructional | 1 |
| church-history-overview | History of the Church in 5 Moments | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=WyItwf1K-6U | 7:55 | 2026-04-10 | instructional | 1 |
| church-history-overview | Church History in (About) 15 minutes | — | Breaking In The Habit | https://www.youtube.com/watch?v=kV6Ao0hAogk | 19:13 | 2023-01-26 | instructional | 1 |
| church-history-overview | Vatican II | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=owKOUfokSq0 | 7:13 | 2023-03-24 | instructional | 1 |
| who-are-the-church-fathers | Who Were the Early Church Fathers? | — | Catholic Answers | https://www.youtube.com/watch?v=Ar_XC5D2jPQ | 2:23 | 2024-06-26 | instructional | 1 |
| who-are-the-church-fathers | Church Fathers 101 (Part 1 of 3) | Bishop Robert Barron | Bishop Robert Barron | https://www.youtube.com/watch?v=Xx5Ly8k8wXo | 29:31 | 2019-12-16 | instructional | 1 |
| fathers-on-the-eucharist | Did Early Christians Believe in the Eucharist? | — | Ascension Presents | https://www.youtube.com/watch?v=riMdK_htKdk | 8:54 | 2022-06-14 | instructional | 1 |
| what-is-catholic-social-teaching | Social Teaching | Catholic Central | — | Catholic Central | https://www.youtube.com/watch?v=_2ufhPStuZI | 6:57 | 2024-08-30 | instructional | 1 |
| what-is-catholic-social-teaching | The One Thing Connecting All of Catholic Social Teaching (feat. Fr. Josh, Mari, and Chika) | Fr. Josh Johnson, Mari, and Chika | Ascension Presents | https://www.youtube.com/watch?v=0X2locWX-h4 | 8:21 | 2021-05-25 | instructional | 1 |
| what-is-catholic-social-teaching | Introduction to Catholic Social Teaching | Fr. Gregory Pine & Fr. Patrick Briscoe | Fr. Gregory Pine and Fr. Patrick Briscoe | Godsplaining | https://www.youtube.com/watch?v=Mof1taec8H4 | 33:21 | 2025-05-22 | instructional | 1 |
| protestant-reformation | Bishop Robert Barron on The Council of Trent | Bishop Robert Barron | Bishop Robert Barron | https://www.youtube.com/watch?v=VRZK92T8k28 | 12:53 | 2013-12-09 | instructional | 1 |

### Transcript reviewed in full (Level 2)

**"Catholics, Stop Saying THIS About Martin Luther"**
- Trent Horn, Catholic Answers (The Counsel of Trent). Published 2026-10-07; video 12:13 (VALHpTT4Ib8).
- https://www.catholic.com/audio/cot/catholics-stop-saying-this-about-martin-luther
- Placed on `protestant-reformation`.
- **Review:** the whole transcript was read. Horn corrects three common Catholic claims about Luther:
  - that he removed books (he moved the deuterocanonical books to an appendix);
  - that he invented "faith alone" in Romans 3:28 (earlier sources use the phrase, including Aquinas);
  - that "sin boldly" endorses sin (he explains its context).
- He warns against polemical anti-Luther sources, while acknowledging Luther's real faults.
- **Tone:** fair and corrective. It meets the condition for comparative material: fair representation, suitable tone.
- **Scholarly views attributed in it:** Fitzmyer's list of pre-Luther sources, and Benedict XVI on "faith alone".
  These are reported as Horn presents them; they are not used as the app's evidence.

**"Understanding Eastern Orthodoxy (with Fr. Deacon Dozier)"**
- Trent Horn with Fr. Deacon Daniel Dozier, a Byzantine Catholic deacon. Catholic Answers podcast, 2020; audio only,
  about 46 minutes (estimated from the 44.7 MB file; transcript timestamps reach 45:48).
- https://www.catholic.com/audio/cot/understanding-eastern-orthodoxy-with-fr-deacon-dozier
- Placed on `great-schism`, `catholic-and-orthodox-differences` and the Eastern Orthodoxy tradition page.
- **Review:** the whole transcript was read. It is irenic:
  - What Catholics and Orthodox share: apostolic succession, valid sacraments, a common faith on almost every
    essential point.
  - The separation described as gradual (1054 called symbolic), with linguistic, cultural, political and
    theological causes.
  - The papacy named as the main remaining question.
  - It counsels humility, listening and charity, and warns against triumphalism.
- **One opinion to note:** Horn's view that Orthodox churches have become nationalist and struggle to hold councils.
  It is presented as his perspective, and the note marks the episode as a Catholic perspective.
- **Transcript quality:** auto-generated, with errors (for example "Mary priesthood" for "married priesthood").
- **Objection count:** not counted as a direct answer to objection #34; it is not a rebuttal.

### Printable guide added

**"Ever Ancient, Ever New: The Art and Practice of Lectio Divina"**
- USCCB, https://www.usccb.org/resources/lectio-divina.pdf. 2 pages, HTTP 200.
- **Notice on page 2:** "Copyright © 2009, United States Conference of Catholic Bishops … Permission is hereby granted
  to duplicate this work without adaptation for noncommercial use." Adapted from an article by Sr. Antoine Lawlor, IHM.
- **Placement:** on `how-to-pray` as a PDF guide card. Linked only, not rehosted.

### Printable guides considered and not added

| Candidate | Reason |
|---|---|
| USCCB "Prayers of the Rosary" (usccb.org/prayer/pdf/33330/en) | Auto-generated 2-page print of prayer texts only, with no mysteries, instructions or publisher notice. Redundant with the USCCB "How to Pray the Rosary" page already linked on `the-rosary`. |
| USCCB "How to Pray the Chaplet of Divine Mercy" PDF; USCCB "Rosary for Life" PDF | The server returned 403 to automated requests. Not bypassed, so not verified. |
| Divine Mercy Chaplet PDFs | Those found are hosted by dioceses or other groups (Rockville Centre, Fall River, Life Teen); none is on the Marian Fathers' own site. Not added. |
| Liturgical calendar PDFs | Issued yearly, so they go out of date. Not suitable as a lasting guide. |

### Candidates not added

- **Catholic Central, "Pentecost":** no Pentecost topic, and `liturgical-year` already has three introductions.
- **USCCB, "CST 101: Life and Dignity"; Bishop Barron, "Dignitas Infinita":** `human-life-dignity` covers euthanasia
  and assisted suicide, which need the stricter review.
- **Holy days of obligation, fasting and abstinence:** the recordings found were from parishes, individuals or other
  countries. They risk presenting local or outdated norms as universal. Documented as gaps.
- **Abortion, sexuality, returning after mortal sin, funerals and grief:** sensitive subjects; no unreviewed
  recordings attached.
- **Not used:**
  - Independent channels (for example Redeemed Zoomer, Faultline History): individual creators, not Catholic
    institutions.
  - General-history channels (for example CrashCourse, Kings and Generals): legitimate publishers, but their
    treatment of disputed Reformation and Schism questions would need substantive review first.

### Phase 6 count reconciliation (2026-11-29)

The Phase 6 report said 41 recordings were added (39 Level 1 and 2 Level 2). That was wrong.

| Step | Count |
|---|---|
| Candidates verified | 39 |
| Not added | 2 (Catholic Central "Pentecost"; USCCB "CST 101: Life and Dignity") |
| Level 1 added | **37** (the table above has 37 rows) |
| Level 2 added | **2** |
| **Total added** | **39** |

This matches the visible total, which rose from 289 to 328 (+39): Level 1 from 269 to 306 (+37) and Level 2 from 20 to
22 (+2). No recording was removed or hidden.

### Phase 6 closeout: sensitive morality review queue (2026-11-29; not published)

These are **candidates for qualified review only**. None is in the registry or on any page.
- They were found by YouTube search listing; their watch-page details are not yet verified (below Level 1).
- Each needs Level 2 review (transcript or full viewing) plus sign-off from the reviewer named before it can be placed.

| Topic | Candidate | Publisher (as listed) | Length | Reviewer needed |
|---|---|---|---|---|
| human-life-dignity | "CST 101: Life and Dignity" (ufIywz_bnAs; details verified; Level 1) | USCCB with Catholic Relief Services | 3:28 | Moral theologian; pastoral review for the euthanasia and suicide content |
| human-life-dignity | "Dignitas Infinita" (PRf0QIsAD5k) | Bishop Robert Barron | 8:33 | Moral theologian |
| human-life-dignity | "Being Human \| Catholic Central" (Vzm6IpDWKTk) | Catholic Central | 7:00 | Moral theologian |
| abortion | "Day 295: The Wound of Abortion — The Catechism in a Year" (sSICY76enAY) | Ascension (Catechism in a Year) | 16:54 | Moral theologian; pastoral review (post-abortion healing; Project Rachel referral) |
| sexuality | None suitable found in this pass (two searches returned nothing). To be researched with a reviewer. | — | — | Moral theologian; safeguarding |
| returning-after-mortal-sin | "Praying in a State of Mortal Sin" (G6KDiOh_Pn8) | Ascension Presents | 9:15 | Priest; avoids individual judgments |
| returning-after-mortal-sin | "If you commit a mortal sin do you go to hell?" (wWq_dNnnKVA) | Mercedarian Friars USA | 5:10 | Priest; hell is a sensitive subject |
| catholic-funerals-and-grief | "Life After Life \| Catholic Central" (pXQ1NdjMVQw) | Catholic Central | 7:13 | Priest; grief pastoral review |
| catholic-funerals-and-grief | "Catholic Funeral Mass: What to Expect" (9LJD_WjLEo4) | Risen Christ Catholic Parish | 8:14 | Liturgist; priest (parish source: local practice) |

**Accepted gaps (owner decision, 2026-11-29):** holy days of obligation, and fasting and abstinence.

**Curriculum baseline:** frozen at 198 topics in `docs/evidence/curriculum-baseline.json`, so that Phase 6B profiles
do not change the 90% coverage measure.

## Phase 6B: Mary, Saints & Martyrs (2026-11-29)

**Method:** YouTube search listing, then Level 1 metadata from each video's own page via `mediameta.py`, with these fields read from the publisher's listing: title, channel, duration, publication date and description. No transcript was read and nothing was watched. Channels were limited to established Catholic publishers already used in the registry, plus Focolare Media (the movement's own channel) and the Centre for Ignatian Spirituality and Research (a Jesuit institute).

### Added at Level 1 (18)

| Id | Video | Channel | Length | Page | Note |
|---|---|---|---|---|---|
| video-ascension-carlo-acutis | B5De_HlG4Rg | Ascension Presents (Bobby Angel) | 5:44 | carlo-acutis | Calls him a patron of digital technology, a popular title; flagged in the note |
| video-focus-carlo-acutis | v56eE5kDRf4 | FOCUS Catholic | 10:32 | carlo-acutis | Sponsor message, noted |
| video-ewtn-carlo-acutis-documentary | dUpqQneSOFM | EWTN | 58:00 | carlo-acutis | Made when he was Blessed, noted |
| video-focus-frassati | -KUZr1kpSFc | FOCUS Catholic | 9:39 | pier-giorgio-frassati | Sponsor message, noted |
| video-ascension-frassati | seZBEzHY8io | Ascension Presents | 2:54 | pier-giorgio-frassati | 2022, when he was Blessed, noted |
| video-focolare-chiara-badano | TMqzG5C_6fk | Focolare Media | 4:27 | chiara-badano | Labelled "Personal testimony" |
| video-ascension-therese-little-way | KHYO4qW47x0 | Ascension Presents (Fr. Mike Schmitz) | 9:37 | therese-of-lisieux | |
| video-stpaul-bernadette | nZFR_JIpV08 | St. Paul Center | 4:50 | bernadette-soubirous | Private revelation noted |
| video-cisr-stanislaus-kostka | XkVBO4xIMU0 | Centre for Ignatian Spirituality and Research | 5:30 | stanislaus-kostka | |
| video-bith-augustine | DNFpcUp5nBw | Breaking In The Habit | 9:32 | augustine-of-hippo | |
| video-barron-augustine-pivotal | 4mU4dwUVNOs | Bishop Robert Barron | 59:11 | augustine-of-hippo | Pivotal Players episode |
| video-aquinas101-who-is-aquinas | V_FuJXZOy90 | Thomistic Institute | 3:03 | thomas-aquinas | |
| video-ascension-teresa-prayer | jUtfFSQVfwo | Ascension Presents (Dr. Edward Sri) | 19:37 | teresa-of-avila | |
| video-barron-catherine-pivotal | Ni_hj_oQZsU | Bishop Robert Barron | 57:49 | catherine-of-siena | Pivotal Players episode |
| video-barron-francis-pivotal | M8VMI81JxMs | Bishop Robert Barron | 2:22 | francis-of-assisi | A preview |
| video-mercy-teresa-calcutta | G5phG3p0kUI | Divine Mercy (Marian Fathers) | 27:36 | teresa-of-calcutta | The title and description name different priests, so no presenter is given |
| video-ewtn-canonization-process | uxlcLVqdmvY | EWTN News | 6:41 | canonization | With Cardinal Semeraro and Archbishop Fabene |
| video-barron-doctors-of-the-church | DJ5BmW4G-yY | Bishop Robert Barron | 1:15 | doctors-of-the-church | |

The existing `video-aquinas101-faith-reason` was also linked from the Aquinas profile.

### Held for qualified review (not published)

The subject of each of these is a martyrdom. Under the stricter review rule for death and suffering, and the young-martyr safeguarding rules, each needs a Level 2 or content review first.

| Candidate | Channel | Profile | Reason |
|---|---|---|---|
| mr3fwyohZx0, "Young Saints: St. José Sánchez del Río" (6:25) | Diocese of Trenton | jose-sanchez-del-rio | Young martyr; safeguarding review for violence |
| W1MRI_KpcnU, Pedro Calungsod canonization report (2:03) | Rome Reports | pedro-calungsod | Young martyr |
| QkahHfhTGZQ, film on Andrew Kim premieres (2:41) | Rome Reports | korean-martyrs | Young-martyr profile; film content unknown |
| GtkZGD4_SQY, "St. Maximilian Kolbe's Legacy Lives On" (5:59) | EWTN News | maximilian-kolbe | Death at Auschwitz; Catholic–Jewish review |
| NsiVIFkh-Cs, Living Divine Mercy, Kolbe (27:48) | Divine Mercy (Marian Fathers) | maximilian-kolbe | As above |
| rpFLz8HcvP4, "Reflections on St. Thomas More" (3:13), and Q4GgN6D8mGI (6:51) | Bishop Robert Barron | thomas-more-and-john-fisher | Execution; Reformation fairness |
| prdM5QXfQ3Q, St. Paul Miki (3:41) | Aleteia | paul-miki-and-companions | Execution of a group that included boys |

### Not added

- **Readings of the *Martyrdom of Polycarp* and the *Passion of Perpetua and Felicity*** (Catholic Culture): the texts describe the deaths in detail. The texts themselves are linked as reading, with a note saying so.
- **Gaps** (no recording from an established publisher found): Dominic Savio, the Marto children, the Uganda Martyrs, Stephen, Polycarp, Perpetua and Felicity, and the martyrdom topic. The Salesian, Fátima and Namugongo channels were searched; what turned up was anonymous or children's-story channels, which were not used.
- **Maria Goretti** (EWTN, zZaR7aT37T4): held by default, since she is deferred.
- **EWTN News, Chiara Badano (2010)**: its framing of suffering needs pastoral review; the Focolare testimony was used instead.

### Count reconciliation

| Measure | Before 6B | Added | After |
|---|---|---|---|
| Resources | 804 | 50 sources and texts + 18 recordings | **872** |
| Visible recordings | 328 | 18 | **346** |
| Level 1 | 306 | 18 | 324 |
| Level 2 | 22 | 0 | 22 |
| Held | 39 | 0 (candidates above are unpublished, not registered) | 39 |
| Topics | 198 | 3 foundational + 24 profiles | 225 |
| Static pages | 236 | 27 | 263 |

## Phase 7: Faith & Life, Spiritual Warfare and remaining gaps (2026-11-29)

**Method:**
- YouTube search listings, then each video's own page through `mediameta.py`. Title, channel, length, publication date and description were read from the publisher's listing (Level 1).
- One Catholic Answers transcript was read in full (Level 2).
- Only publishers' own channels were used; no reuploads.
- Audit, rejections, P0-8 and performance: `docs/evidence/phase-7-faith-life-warfare.md`.

### Added (19 new recordings, 2 reused)

| Id | Video or page | Publisher (presenter) | Length | Published | Page | Level |
|---|---|---|---|---|---|---|
| video-houma-stand-sit-kneel | twPgQ14qkQo | Diocese of Houma-Thibodaux (Fr. Brice Higginbotham) | 3:54 | 2018-09-21 | mass-postures | 1 |
| video-catholictv-sit-stand-kneel | l-NaDeYiaKo | The CatholicTV Network (Bishop Coyne) | 4:40 | 2014-11-21 | mass-postures | 1 |
| video-stpatricks-sacramentals | XmgTjjwkPlM | St. Patrick's Cathedral NYC (Fr. Enrique Salvo) | 6:52 | 2022-08-28 | sacramentals | 1 |
| video-schmitz-praying-busy | XN8L5at3j3I | Ascension Presents (Fr. Mike Schmitz) | 6:50 | 2025-07-16 | daily-spiritual-life | 1 |
| video-gallagher-examen-intro | qD1Bs6l-agw | Discerning Hearts (Fr. Timothy Gallagher) | 27:23 | 2017-02-21 | daily-spiritual-life | 1 |
| video-schmitz-prayer-is-a-battle | lRnYE00FRdk | Ascension Presents (Fr. Mike Schmitz) | 8:14 | 2023-10-11 | spiritual-warfare | 1 |
| video-ciy-58-spiritual-battle | 5O48kn2gosM | The Catechism in a Year (Fr. Mike Schmitz); USCCB conformity stated | 22:15 | 2023-02-26 | spiritual-warfare | 1 |
| video-schmitz-god-loves-you | Uz5j3W1DM8A | Ascension Presents (Fr. Mike Schmitz) | 6:31 | 2018-10-24 | does-god-still-love-me | 1 |
| video-schmitz-deserve-gods-love | 4j-P5E9kZkI | Ascension Presents (Fr. Mike Schmitz) | 6:29 | 2016-10-26 | does-god-still-love-me | 1 |
| video-schmitz-reasons-fasting | TUwBQEdmew4 | Ascension Presents (Fr. Mike Schmitz) | 8:47 | 2016-02-17 | fasting-and-abstinence | 1 |
| video-gopher-holy-days | PYjWDhEWXg4 | Gopher Catholic (Fr. Jake) | 7:50 | 2025-06-06 | holy-days-of-obligation | 1 |
| video-setonhall-with-your-spirit | swnqe1T52bY | Seton Hall University (Msgr. Gerard McCarren, John Nowik) | 6:48 | 2012-03-15 | mass-responses | 1 |
| video-barron-dire-straits | eKZHmYjVPJE | Bishop Robert Barron | 13:46 | 2024-11-09 | money-worries-and-job-loss | 1 |
| video-ewtn-joseph-worker | DDHF5uO7jRI | EWTN (EWTN News Nightly) | 2:48 | 2025-09-01 | money-worries-and-job-loss | 1 |
| video-schmitz-career-advice | v0ULaU1OC-o | Ascension Presents (Fr. Mike Schmitz) | 8:07 | 2017-12-13 | money-success-and-generosity | 1 |
| video-schmitz-faithful-not-successful | 61xR91Sbt2U | Ascension Presents (Fr. Mike Schmitz) | 7:39 | 2025-11-26 | money-success-and-generosity | 1 |
| video-ames-catholics-money | Ln6UkJdeB3k | Ascension Presents (Fr. Mark-Mary Ames) | 10:37 | 2022-10-07 | money-success-and-generosity | 1 |
| video-johnson-root-of-sin | Vgsj6NN8nek | Sundays with Ascension (Fr. Josh Johnson) | 7:43 | 2021-12-12 | capital-sins | 1 |
| ca-horn-new-evidence-jesus | catholic.com/audio/cot/new-evidence-for-jesus-from-outside-the-bible (YouTube fxjqG5qDR0s, 13:55) | Catholic Answers, The Counsel of Trent (Trent Horn) | 13:55 | 2025-07-14 | was-jesus-crucified | **2** (transcript, about 2,500 words, read in full) |
| *reused* video-schmitz-why-be-catholic | jJCbCs-y1_k | Ascension Presents | 8:59 | — | are-catholics-christians | 1 |
| *reused* video-ascension-before-mass | XixH92wzIiQ | Ascension Presents (Fr. Mark-Mary Ames, Br. Michelangelo) | 6:26 | — | mass-quiet-prayer | 1. The whole video is linked; by the publisher's chapters, 2:29–3:57 is on prayer. No segment link. |

**Notes on Level 2 (Trent Horn):**
- It covers the 3rd-century "God Jesus Christ" inscription, crucifixion-era tombs and the remains of a crucified man buried in a tomb, and a defense of Josephus's passage on Jesus, which says Pilate condemned him to the cross.
- It argues for the fuller authenticity of the Josephus passage, which scholars debate; the note says so. Its tone toward the atheist critic it answers is fair.

### Held candidates (17 new; never published; in `held-recordings.json`)

| Subject | Candidates |
|---|---|
| Grief | eV1izHgoks0, hxA41cTI7NY, LihpH7M2_kE, 0sJ9KDxV8BQ (Ascension, Fr. Mike Schmitz) |
| Homepage death and suffering | qIMOGKsbrUg (FOCUS, Fr. Mike Schmitz, 34:56); ny7KpierFJE (Augustine Institute, 10:18) |
| Anxiety | anM1Dd3MYBE (Madison Diocese, Fr. Jacques Philippe, 1:17:18); 2egh6V3Bhms (Ascension, Fr. Mark-Mary Ames) |
| Loneliness | BOVCf0WDwyo, V1RlCzLMdqs (Ascension, Fr. Mike Schmitz) |
| Forgiveness after harm | im2hU2yg3Eo (Ascension) |
| Unanswered prayer | DrY_344Vc1M, CYgrk6GfAW0 (Ascension) |
| The devil | wOpbFPEEgbA (Bishop Barron); IED3S-vJ5AU was already held |
| Occult | _5LW4WMzubc (Diocese of Springfield in Illinois, Fr. Marty Smith) |
| Exorcism | dKWVF2ksKKA (EWTN, Fr. Vincent Lampert); EQ1nHAkry-g (Divine Mercy, Msgr. Stephen Rossetti) |

### Rejected

| Item | Reason |
|---|---|
| Jimmy Akin, "Unanswered Prayer" (catholic.com/audio/ddp/unanswered-prayer; full text read) | Pastoral harm on that page (dispositions affect outcomes) |
| St. Michael Center for Spiritual Renewal, "Pray With Me" deliverance and curse-lifting prayers (JGl7o6ljuwQ, JDYIqLRDtM0); "Are You Being Harassed by Demons?" (94REjxI1vtw) | Prayers for lay people to pray over themselves or a home, and self-diagnosis |
| Capturing Christianity, "He Crawled Up the Wall Like a Spider"; long podcast interviews with exorcists; ChurchPOP Ouija clip | Sensational |
| "Sheen Eternal Wisdom"; Vision Video Sheen episodes; Sensus Fidelium Ripperger uploads | Unauthorized or unconfirmed distribution |
| "Prayer for a Financial Breakthrough", "Prayer For Financial Miracle", "God wants you to lose your job" | Prosperity framing; not Catholic publishers |
| Catholic Answers Live Islam call-ins; EWTN "Islam: What Catholics Should Know" | Comparative fairness not reviewed; muhammad-and-the-quran remains a gap |
| Ascension "How Do Catholics Fast?" (kfN1aCTzAeQ) | Includes health and diet fasting; Fr. Mike's video on spiritual fasting was used instead |

### Count reconciliation

| Measure | After 6B | Phase 7 | Now |
|---|---|---|---|
| Resources | 872 | +19 | 891 |
| Visible recordings | 346 | +19 | **365** (352 videos, 13 podcasts) |
| Level 1 | 324 | +18 | 342 |
| Level 2 | 22 | +1 | 23 |
| Held (unique) | 39 listed; plus 8 Phase 6B candidates added in the closeout = 47 | +17 (18 found, 1 already held) | **64** |
| Baseline topics with a recording | 166 | +12 | **178 of 198 (89.9%)** |

## Phase 8: reconciliation, availability and the review queue (2026-11-29)

**Totals:** 365 visible recordings (352 videos, 13 podcasts): 342 Level 1 (publisher listing checked), 23 Level 2 (transcript read) and 0 watched in full. 64 unique held recordings (`held-recordings.json`; `npm run check:held` confirms none is reachable). The registry holds 891 resources in all.

**Availability and identity (checked 2026-11-29 by automated requests):**
- **YouTube recordings:**
  - Each was checked through YouTube's public oEmbed endpoint, which returns the current title and channel.
  - 33 returned 401, which means the publisher has disabled embedding. Their watch pages were then read, and all 33 are available (Catechism in a Year, the Fessio Mass series and others).
  - **All 365 recordings are available.**
  - Titles match the registry. The only channel difference is naming: 13 Bishop Barron videos are on his "Bishop Robert Barron" channel, which the registry lists under his ministry, Word on Fire. Same publisher; no change needed.
  - Nothing was watched.
- **Other links (553 non-YouTube resources):**
  - 491 returned 200.
  - 62 refused automated requests (403 or 406). These are usccb.org (24, including the Bible site), Word on Fire articles (8), bulldogCatholic and The Catholic Spirit (12), and several reference and other-tradition sites (Lausanne, Sefaria, Sunnah.com, Chabad, SeekersGuidance, Al-Islam.org, Britannica and others).
  - A refusal of automated requests is not evidence of a broken link. **They need a check in an ordinary browser before release** (P0-10).
- **Authorization:** every recording links to its publisher's own channel or site. No reuploads were added in any phase, and unauthorized channels were rejected (Phases 6B and 7).

**Risk tiers:**

| Tier | Meaning | Count |
|---|---|---|
| **A: ordinary supplementary** | A non-sensitive subject from an established Catholic publisher. It may stay at Level 1 for beta and release with the "Supplementary · content not yet reviewed" label and periodic availability checks. Watching is optional (catechist sampling) | 243 |
| **B: substantive review before public recommendation** | The homepage, Journey and OCIA, sacramental practice, saint profiles, Faith & Life, Spiritual Warfare and other sensitive-adjacent pages, and comparative or apologetics material. Watch in full or read a transcript before public release; may appear in a private beta with the label | 122 (9 already Level 2) |
| **C: qualified review required** | Grief, suicide, mental illness, abuse, serious illness, children and safeguarding, possession, exorcism and the occult | **All held** (64); none visible |

**Prioritized human viewing and transcript queue (tier B, in order).** Prefer a transcript where the publisher provides one (Catholic Answers); otherwise a reviewer watches in full and records the outcome in `docs/review-checklist.md`.

**1. Life's Greatest Questions (homepage): 25 recordings.** Action: Watch in full (Level 3) or read a transcript (Level 2) before public recommendation.

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| video-akin-have-you-been-saved | Have You Been Saved? - Jimmy Akin | Catholic Answers Live | 3 min | 1 | how-are-we-saved, tradition:evangelical |
| video-ascension-need-confession | Do I Need to Go to Confession? | Ascension Presents | 9 min | 1 | confession, how-to-go-to-confession |
| video-ascension-prove-god-exists | Can We Prove That God Exists? (feat. Fr. Gregory Pine, O.P.) | Ascension Presents | 10 min | 1 | does-god-exist |
| video-ascension-whats-the-point | What's the Point? (Man's Search for Meaning) | Ascension Presents | 11 min | 1 | why-did-god-create-us |
| video-barron-faith-alone | Are We Saved by Faith Alone? - Bishop Barron's Sunday Sermon | Bishop Robert Barron | 14 min | 1 | faith-and-works |
| video-barron-meaningful-life | How to Live a Meaningful Life | Bishop Robert Barron | 10 min | 1 | why-did-god-create-us |
| video-barron-on-prayer | Bishop Barron on Prayer | Bishop Robert Barron | 13 min | 1 | what-is-prayer |
| video-barron-resurrection | Bishop Barron on the Resurrection of Jesus | Word on Fire | 9 min | 1 | resurrection |
| video-barron-who-jesus-truly-is | Bishop Barron on Who Jesus Truly Is | Word on Fire | 10 min | 1 | who-is-jesus |
| video-barron-why-believe-in-god | Bishop Barron on Why Do We Believe in God? | Bishop Robert Barron | 6 min | 1 | does-god-exist, tradition:atheism |
| video-ciy-1-know-and-love-god | Day 1: To Know and Love God — The Catechism in a Year (with Fr. Mike Schmitz) | The Catechism in a Year, Ascension | 17 min | 1 | why-did-god-create-us |
| video-horn-moral-relativism | Why Moral Relativism Is Dangerous [And Disproves Itself!] | Catholic Answers Live | 7 min | 1 | what-is-truth |
| video-pine-virtues | Focus on These Virtues If You Want to Grow Closer to Christ (feat. Fr. Gregory Pine, O.P.) | Ascension Presents | 7 min | 1 | virtues |
| video-pitre-did-jesus-claim-god | The Case for Jesus: Did Jesus Claim to Be God? / Dr. Brant Pitre | Catholic Productions | 17 min | 1 | divinity-of-jesus |
| video-schmitz-faith-vs-works | What You Need to Be Saved (Faith vs. Works) | Ascension Presents | 12 min | 1 | how-are-we-saved |
| video-schmitz-prayer-beginners | Fr. Mike’s Prayer for Beginners | Ascension Presents | 6 min | 1 | how-to-pray |
| video-schmitz-real-truth | What Is Real Truth? | Ascension Presents | 10 min | 1 | what-is-truth |
| video-schmitz-which-jesus | Which Jesus Is the Real Jesus? | Ascension Presents | 9 min | 1 | who-is-jesus |
| video-schmitz-why-god-loves-you | Why God Loves You | Ascension Presents | 4 min | 1 | who-is-god |
| video-schmitz-why-incarnation | Why Did God Take On Our Humanity? | Ascension Presents | 8 min | 1 | incarnation |
| video-ti-five-ways | Five Ways to Prove God Exists (Aquinas 101) | The Thomistic Institute | 9 min | 1 | does-god-exist |
| video-ti-grace-justification | Grace: Causes, Justification, and Merit (Aquinas 101) | The Thomistic Institute | 7 min | 1 | what-is-grace |
| video-ti-non-contradiction | The Principle of Non-Contradiction (Aquinas 101) | The Thomistic Institute | 5 min | 1 | what-is-truth |
| video-ti-virtue-happiness | Virtue and Happiness (Aquinas 101) | The Thomistic Institute | 10 min | 1 | virtues |
| video-ti-what-is-truth | What is Truth? w/ Fr. Gregory Pine, O.P. & Prof. Paul Gondreau | Thomistic Institute | 42 min | 1 | what-is-truth |

**2. Journey to Catholicism and OCIA: 18 recordings.** Action: Watch in full, ideally by the OCIA director (package 3).

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| video-akin-baptized-twice | Can You Be Baptized Twice? | Catholic Answers Live | 3 min | 1 | already-baptized |
| video-bith-how-become-catholic | How Does Someone Become Catholic? | Breaking In The Habit | 6 min | 1 | what-is-ocia |
| video-cal-tell-parents | Should I Tell My Parents I'm Becoming Catholic? | Catholic Answers Live Clips | 7 min | 1 | telling-family |
| video-cc-become-catholic-already-baptized | How to Become Catholic: Already Baptized | Catholic Central | 9 min | 1 | catechumen-or-candidate, already-baptized |
| video-cc-become-catholic-faq | How to Become Catholic: Frequently Asked Questions | Catholic Central | 7 min | 1 | how-to-become-catholic, returning-to-the-church |
| video-cc-become-catholic-older-child | How to Become Catholic: If You Are an Older Child | Catholic Central | 9 min | 1 | what-is-ocia |
| video-cc-become-catholic-unbaptized | How to Become Catholic: If You Are Unbaptized | Catholic Central | 12 min | 1 | stages-of-ocia, catechumen-or-candidate |
| video-fradd-converts-families | Converts on How Their Families Reacted When They Became Catholic | Matt Fradd | 6 min | 1 | telling-family |
| video-helena-catechumens-candidates | Bishop Vetter's Friday Message / Catechumens & Candidates | Diocese of Helena | 3 min | 1 | catechumen-or-candidate |
| video-mercedarian-coming-back | What does a non-practicing catholic have to do to come back to the church? | Mercedarian Friars USA | 2 min | 1 | returning-to-the-church |
| video-san-antonio-scrutinies | OCIA and the Scrutinies | Archdiocese of San Antonio | 4 min | 1 | stages-of-ocia |
| video-schmitz-journey-back | My Journey Back to the Church (Fr. Mike Schmitz) | More Pints With Aquinas | 12 min | 1 | returning-to-the-church |
| video-schmitz-master-basics | Have You Mastered the Basics of Your Faith? | Ascension Presents | 10 min | 1 | after-becoming-catholic |
| video-schmitz-why-be-catholic-rules | Why Be Catholic? (w/ Fr. Mike Schmitz) | Ascension Presents | 12 min | 1 | how-to-become-catholic, after-becoming-catholic |
| video-springfield-confirmation-sponsor | Hey, Father! Can anyone be a Confirmation sponsor? | Diocese of Springfield in Illinois | 5 min | 1 | how-to-become-catholic |
| video-where-do-i-start | How to Become Catholic: Where Do I Start? | Catholic Central | 10 min | 1 | how-to-become-catholic, what-is-ocia |
| ca-focus-first-year-catholic | Surviving Your First Year as a Catholic | Catholic Answers Focus |  | 2 | after-becoming-catholic |
| ca-sharing-faith-with-parents | Sharing the Faith with One’s Parents | Catholic Answers | 5 min | 2 | telling-family |

**3. Sacramental practice (receiving Communion, Confession): 6 recordings.** Action: Watch in full; a priest confirms the practice matches U.S. norms (package 1).

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| video-ascension-how-to-go-to-confession | How to Go to Confession (COMPLETE Step-by-Step Catholic Guide) | Ascension Presents | 6 min | 1 | how-to-go-to-confession |
| video-cc-reconciliation | Reconciliation / Catholic Central | Catholic Central | 7 min | 1 | confession |
| video-risen-christ-first-mass | A Friendly Guide to the Catholic Mass for First-time Visitors | Risen Christ Catholic Parish Denver | 6 min | 1 | first-time-at-mass, non-catholics-at-mass |
| video-schmitz-non-catholics-communion | Why Non-Catholics Can't Receive Communion | Ascension Presents | 9 min | 1 | who-can-receive-communion, non-catholics-at-mass |
| video-springfield-receiving-communion | The Do's and Don'ts of Receiving the Eucharist | Diocese of Springfield in Illinois | 38 min | 1 | how-to-receive-communion |
| video-veym-receive-communion | Wonders of the Mass (Episode 48): How to Reverently Receive Holy Communion | Official VEYM USA | 5 min | 1 | how-to-receive-communion |

**4. Saint profiles (including Young Saints & Martyrs): 17 recordings.** Action: Watch in full; check the status statements (several were made before a canonization) and how death and illness are presented.

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| video-aquinas101-faith-reason | St. Thomas Aquinas on Faith and Reason (Aquinas 101) | Thomistic Institute (Aquinas 101) | 5 min | 1 | what-is-faith, thomas-aquinas |
| video-aquinas101-who-is-aquinas | Who is St. Thomas Aquinas? (Aquinas 101) | Thomistic Institute | 3 min | 1 | thomas-aquinas |
| video-ascension-carlo-acutis | New Catholic Saint!! Carlo Acutis (w/ Bobby Angel) | Ascension Presents | 6 min | 1 | carlo-acutis |
| video-ascension-frassati | Bl. Pier Giorgio Frassati (Animated Short Film) | Ascension Presents | 3 min | 1 | pier-giorgio-frassati |
| video-ascension-teresa-prayer | St. Teresa of Ávila's Wisdom on Prayer | Ascension Presents | 20 min | 1 | teresa-of-avila |
| video-ascension-therese-little-way | Why St. Thérèse and Her “Little Way” Will Change Your Life | Ascension Presents | 10 min | 1 | therese-of-lisieux |
| video-barron-augustine-pivotal | A Life of Heroic Sanctity: Augustine of Hippo | Bishop Robert Barron, Word on Fire | 59 min | 1 | augustine-of-hippo |
| video-barron-catherine-pivotal | The Apostle of the Blood of Christ: St. Catherine of Siena | Bishop Robert Barron, Word on Fire | 58 min | 1 | catherine-of-siena |
| video-barron-francis-pivotal | St. Francis of Assisi (CATHOLICISM: The Pivotal Players, preview) | Bishop Robert Barron, Word on Fire | 2 min | 1 | francis-of-assisi |
| video-bith-augustine | Saint You Should Know: Augustine of Hippo | Breaking In The Habit | 10 min | 1 | augustine-of-hippo |
| video-cisr-stanislaus-kostka | St. Stanislaus Kostka: Jesuit Saints and Blesseds | Centre for Ignatian Spirituality and Research (Jesuit) | 6 min | 1 | stanislaus-kostka |
| video-ewtn-carlo-acutis-documentary | I Am With You: A Documentary on Carlo Acutis | EWTN | 58 min | 1 | carlo-acutis |
| video-focolare-chiara-badano | Namesake / Blessed Chiara Luce Badano | Focolare Media | 4 min | 1 | chiara-badano |
| video-focus-carlo-acutis | This 15-Year Old Gamer is Now a Saint? The Story of St. Carlo Acutis | FOCUS Catholic | 11 min | 1 | carlo-acutis |
| video-focus-frassati | Meet the Newest Saint: St. Pier Giorgio Frassati | FOCUS Catholic | 10 min | 1 | pier-giorgio-frassati |
| video-mercy-teresa-calcutta | Mother Teresa: Living Divine Mercy (EWTN), Ep. 156 | Divine Mercy (Marian Fathers of the Immaculate Conception) | 28 min | 1 | teresa-of-calcutta |
| video-stpaul-bernadette | The Unlikely Story of St. Bernadette | St. Paul Center | 5 min | 1 | bernadette-soubirous |

**5. Faith & Life, Spiritual Warfare and sensitive-adjacent pages: 39 recordings.** Action: Watch in full; pastoral reviewer (packages 1, 7, 9).

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| ascension-purgatory | What You Should Know About Purgatory | Ascension |  | 1 | purgatory |
| video-akin-christ-paid-indulgences | If Christ Paid It All, Why Do Catholics Need Indulgences? | Jimmy Akin | 16 min | 1 | purgatory |
| video-ames-catholics-money | What Catholics Should Do With Their Money | Ascension Presents | 11 min | 1 | money-success-and-generosity |
| video-angels-kids-mass | Passing the Faith On to Your Kids | Ascension Presents | 7 min | 1 | raising-children-in-faith |
| video-ascension-what-is-purgatory | What is Purgatory? | Ascension Presents | 6 min | 1 | purgatory |
| video-barron-answering-gods-call | Answering God’s Call - Bishop Barron's Sunday Sermon | Bishop Robert Barron | 15 min | 1 | discovering-your-vocation |
| video-barron-dire-straits | Trusting God in Dire Straits | Bishop Robert Barron, Word on Fire | 14 min | 1 | money-worries-and-job-loss |
| video-barron-pride-game | Don’t Play the Pride Game - Bishop Barron’s Sunday Sermon | Bishop Robert Barron | 14 min | 1 | capital-sins |
| video-bith-made-up-purgatory | Did Catholics Make Up Purgatory? | Breaking In The Habit | 9 min | 1 | purgatory |
| video-cc-anointing | Anointing of the Sick / Catholic Central | Catholic Central | 5 min | 1 | anointing-of-the-sick |
| video-ciy-207-anointing | Day 207: Celebrating the Anointing of the Sick — The Catechism in a Year (with Fr. Mike Schmitz) | The Catechism in a Year | 11 min | 1 | anointing-of-the-sick |
| video-ciy-47-angels | Day 47: The Angels — The Catechism in a Year (with Fr. Mike Schmitz) | The Catechism in a Year | 18 min | 1 | angels |
| video-ciy-58-spiritual-battle | Day 58: Man's Spiritual Battle — The Catechism in a Year (with Fr. Mike Schmitz) | The Catechism in a Year | 22 min | 1 | spiritual-warfare |
| video-ewtn-joseph-worker | St. Joseph the Worker, An Example of Hard Work & Dedication | EWTN (EWTN News Nightly) | 3 min | 1 | money-worries-and-job-loss |
| video-gallagher-discernment-intro | #01 Introduction - The Discernment of Spirits /w Fr. Timothy Gallagher, OMV | Discerning Hearts | 28 min | 1 | discernment |
| video-gallagher-examen-intro | What is an Examen? (The Daily Prayer of Discernment, episode 1) | Discerning Hearts | 27 min | 1 | daily-spiritual-life |
| video-godsplaining-gallagher-discernment | Guestsplaining: Fr. Timothy Gallagher, O.M.V. on Discernment / Fr. Gregory Pine | Godsplaining (Dominican Friars) | 32 min | 1 | discernment |
| video-johnson-root-of-sin | What Is the Root of Your Sin? | Sundays with Ascension | 8 min | 1 | capital-sins |
| video-pitre-purgatory-bible | Where Is Purgatory in the Bible? / Dr. Brant Pitre | Catholic Productions | 14 min | 1 | purgatory |
| video-schmitz-career-advice | Straightforward Career and Job Advice | Ascension Presents | 8 min | 1 | money-success-and-generosity |
| video-schmitz-deserve-gods-love | Do We Deserve God's Love? | Ascension Presents | 6 min | 1 | does-god-still-love-me |
| video-schmitz-emotions-virtue | Sin, Emotions and Virtue Explained (w/ Fr. Mike Schmitz) | Ascension Presents | 7 min | 1 | are-my-feelings-sinful |
| video-schmitz-face-temptation | How to Face Temptation | Ascension Presents | 7 min | 1 | temptation |
| video-schmitz-faithful-not-successful | God's Not Asking You to Be Successful | Ascension Presents | 8 min | 1 | money-success-and-generosity |
| video-schmitz-giving-thanks | Giving Thanks is Necessary | Ascension Presents | 7 min | 1 | thanking-god-for-blessings |
| video-schmitz-god-loves-you | Reminder: God Loves You | Ascension Presents | 7 min | 1 | does-god-still-love-me |
| video-schmitz-guardian-angels | How Guardian Angels Actually Work | Ascension Presents | 6 min | 1 | angels |
| video-schmitz-no-clear-vocation | For Those Without a Clear Vocation | Ascension Presents | 10 min | 1 | discovering-your-vocation |
| video-schmitz-parents-not-perfect | Attn: Moms and Dads: You Don't Need to be Perfect to Get Your Kids to Heaven | Ascension Presents | 8 min | 1 | raising-children-in-faith |
| video-schmitz-prayer-is-a-battle | Prayer is a Battle: Strategies for Victory | Ascension Presents | 8 min | 1 | spiritual-warfare |
| video-schmitz-praying-busy | Fr. Mike's Tips for Praying as a Busy Person | Ascension Presents | 7 min | 1 | daily-spiritual-life |
| video-schmitz-same-sins | Are Your Sins the Same Story Again and Again? Rewrite the Script. | Ascension Presents | 10 min | 1 | temptation |
| video-schmitz-steward | How to Be a Steward | Ascension Presents | 7 min | 1 | money-success-and-generosity |
| video-schmitz-vocation-mistake | The #1 Mistake People Make When Discerning Their Vocation | Ascension Presents | 8 min | 1 | discovering-your-vocation |
| video-stpatricks-sacramentals | Why Should We Have Sacramentals? | St. Patrick's Cathedral (New York) | 7 min | 1 | sacramentals |
| video-ti-anointing | What Is Anointing of the Sick? (Aquinas 101) | The Thomistic Institute | 7 min | 1 | anointing-of-the-sick |
| video-ti-passions | The Passions in General (Aquinas 101) | The Thomistic Institute | 7 min | 1 | are-my-feelings-sinful |
| video-ti-powers-of-soul | Powers of the Soul: A First Look (Aquinas 101) | The Thomistic Institute | 3 min | 1 | temptation |
| video-akin-indulgences | How to Explain the Doctrine of Indulgences | Catholic Answers |  | 2 | purgatory |

**6. Comparative religion and apologetics: 17 recordings.** Action: Watch or read a transcript; check fairness to the other tradition (package 6).

| Id | Title | Publisher | Length | Level | Pages |
|---|---|---|---|---|---|
| podcast-akin-trial-son-of-man | Jesus Said This at His Trial. The High Priest Called It Blasphemy | Jimmy Akin Podcast, Catholic Answers |  | 1 | divinity-of-jesus |
| ca-broussard-once-saved | Does the Bible Disprove “Once Saved, Always Saved?” | Catholic Answers | 6 min | 2 | how-are-we-saved, tradition:evangelical |
| video-akin-one-mediator | 1 Timothy 2:5 Explained: One Mediator Between God and Man | Catholic Answers Live | 8 min | 1 | praying-directly-to-god |
| video-barron-faith-is-isnt | Bishop Barron on What Faith Is and What Faith Isn't | Bishop Robert Barron | 11 min | 1 | tradition:agnosticism |
| video-barron-struggle-believe | Do You Struggle to Believe? - Bishop Barron's Sunday Sermon | Bishop Robert Barron | 14 min | 1 | tradition:agnosticism |
| video-ciy-118-non-christians | Day 118: The Church and Non-Christians — The Catechism in a Year (with Fr. Mike Schmitz) | The Catechism in a Year (with Fr. Mike Schmitz) | 23 min | 1 | salvation-of-non-christians, do-all-religions-lead-to-god, tradition:judaism |
| video-horn-intercession-objections | Answering Objections to the Intercession of the Saints | The Counsel of Trent | 17 min | 1 | praying-directly-to-god |
| video-pitre-jewish-roots-eucharist | Jesus and the Jewish Roots of the Eucharist / Dr. Brant Pitre | Catholic Productions | 3 min | 1 | tradition:judaism |
| video-schmitz-all-churches-same | Aren't All Churches the Same? | Ascension Presents | 7 min | 1 | catholic-and-protestant-differences, tradition:protestantism |
| video-schmitz-question-faith | How to Question Your Faith Well | Ascension Presents | 10 min | 1 | what-is-faith, tradition:agnosticism |
| video-schmitz-straight-to-jesus | Can't I Go Straight to Jesus? Do I Need the Catholic Church? [Fr. Mike Weighs In] | Ascension Presents | 9 min | 1 | what-is-the-church, tradition:evangelical |
| video-schmitz-why-be-catholic | Why Be Catholic and Not Just Christian? | Ascension Presents | 9 min | 1 | are-catholics-christians, catholic-and-protestant-differences, did-jesus-found-a-church |
| ca-broussard-muslims-same-god | Do Christians and Muslims Worship the Same God? | Catholic Answers | 4 min | 2 | catholics-and-muslims, tradition:islam |
| ca-horn-dozier-orthodoxy | Understanding Eastern Orthodoxy (with Fr. Deacon Dozier) | Catholic Answers (The Counsel of Trent) | 46 min | 2 | catholic-and-orthodox-differences, great-schism, tradition:eastern-orthodoxy |
| ca-horn-four-things-protestants | 4 Things Catholics Need to STOP Saying to Protestants | Catholic Answers (The Counsel of Trent) | 19 min | 2 | tradition:protestantism |
| ca-horn-heschmeyer-fair-mormonism | How to Fairly Critique Mormonism (with Joe Heschmeyer) | Catholic Answers (The Counsel of Trent) | 46 min | 2 | tradition:latter-day-saints |
| heschmeyer-seven-verses-sola-scriptura | 7 Bible Verses That Don't Prove Sola Scriptura | Shameless Popery, Catholic Answers |  | 2 | sola-scriptura |

## NE5: multimedia review and gaps (2026-12-14)

**Audit of recordings added since Phase 8.** The NE4B (Scripture) and NE4D–NE4E (Church History and Beliefs) recordings
had not been screened against the retroactive standards rule. Screened by title, then judged one by one:

- **19 held** (in `held-recordings.json`, never content-reviewed): 16 for rule (a) or (b), rebuttal framing or a
  subject that is mainly another tradition (Protestant, Orthodox, Luther and the Reformation, sola scriptura and sola
  fide); "Why Remain Catholic? (With So Much Scandal)" (abuse, tier C); "Why Did Saint Paul Convert from Judaism to
  Christianity?" (Catholic–Jewish relations review); and Bishop Barron's "Why Is Life So Full of Suffering?", placed
  on Job in NE4B (suffering, held with the homepage suffering question). The Church History and Beliefs pages refill
  from the verified candidates, so a few pages now show fewer recordings (the Protestant Reformation period shows 2).
- **Guard:** `npm run check:held` now screens every visible Level 1 title for the four rules and fails unless the
  recording is held or listed in the check as judged and kept (eight older recordings, kept in earlier audits). It
  also fails if any recording lacks a review label (`wof-sunday-sermons` had none and is now Supplementary).

**Labels.** Recordings listed with other resources (Salvation History eras, the Books of the Bible, How We Got the
Bible, `/resources`, prayer pages) showed no review label, so readers could not tell source-verified from
content-reviewed recordings. Every recording, in every list, now shows its review label, and where it is clear, its
depth: "Introductory" (12 minutes or less, or a lesson level of foundational) or "In depth" (45 minutes or more, or
an advanced or scholarly lesson level). Depth is a description of format and length, not of content.

**Gaps filled (45 placements on 35 topics; 11 new recordings, 34 already verified).** New, each checked on its watch
page (official channel, title, length, description); content not reviewed:

| Id | Title | Presenter · Channel | Length | Topic |
|---|---|---|---|---|
| video-barron-christmas-god-became-a-baby | God Became a Baby | Bishop Robert Barron | 12 min | christmas |
| video-ascension-real-meaning-christmas | The Real Meaning of Christmas | Jackie and Bobby Angel · Ascension Presents | 6 min | christmas |
| video-barron-epiphany-attentive | Be Attentive to Epiphanies | Bishop Robert Barron | 14 min | epiphany |
| video-barron-why-jesus-ascended | Why Did Jesus Ascend to Heaven? | Bishop Robert Barron | 13 min | ascension |
| video-barron-ascension-matters | Bishop Barron on Why the Ascension of Jesus Matters | Bishop Robert Barron | 8 min | ascension |
| video-barron-pentecost-tongues-of-fire | Tongues of Fire | Bishop Robert Barron | 15 min | pentecost |
| video-ciy-103-pentecost | Day 103: The Power of Pentecost | Fr. Mike Schmitz · The Catechism in a Year | 15 min | pentecost |
| video-barron-go-to-joseph | Go to Joseph | Bishop Robert Barron | 15 min | joseph-husband-of-mary |
| video-ascension-joseph-ideal-man | What Makes Joseph the Ideal Man | Bobby Angel · Ascension Presents | 10 min | joseph-husband-of-mary |
| video-barron-guadalupe-juan-diego | Homily for the Feast of Our Lady of Guadalupe | Bishop Robert Barron | 10 min | juan-diego |
| video-ascension-guadalupe | What People Forget About Our Lady of Guadalupe | Ascension Presents (presenter not named) | 9 min | juan-diego |

Reused (already verified in NE4B or NE4D, now also on their topics): Barron on Newman, the Church Fathers (two),
Arianism, the Nicene Creed, the earliest Church, Thomas Aquinas, St. Francis, St. Thérèse and the Sacrament of
Reconciliation; Aquinas 101 on the papacy, apostolic succession, Christ true God and true man, and the Mass as
sacrifice; Fr. Mike Schmitz (Catechism in a Year) on the pope, the apostolic tradition, the communion of saints, the
canon, adoration, and fasting and abstinence; Brant Pitre on the Assumption, Mary as the Ark, Paul and tradition,
infant baptism, confession, the Trinity, the intercession of the saints, the canon, the four Gospels and their
reliability; Scott Hahn and John Bergsma on Baptism; Fr. Mark-Mary Ames on St. Teresa of Ávila; Barron on faith.
Unofficial re-upload channels found in the searches ("Bishop Barron Sunday Sermon", "God's Word Today Sermon",
"Barron Sermon Archive") were rejected.

**Not forced.** 44 topics still have no recording. Almost all are held or sensitive subjects (death, heaven and hell,
grief, anxiety, loneliness, unanswered prayer, forgiveness after harm, abuse, abortion and sexuality, the devil,
occult practices, exorcism, martyrdom and the young martyrs, Islam) where recordings wait for content and pastoral
review, or subjects where a recording adds little (finding a parish). The 45 Mass-part pages keep Dr. Brant Pitre
and the Diocese of Arlington, whose series follow the Mass step by step. Saint profiles and sacramental practice
remain tier B: watch in full before public release.

## Apologetics Excellence, Phase 1 (2026-12-16)

Level 1 (supplementary; title, presenter, date and description checked on the publisher's page):

| Id | Title | Presenter · Channel | Topic | Note |
|---|---|---|---|---|
| horn-best-moral-argument | What is the Best Moral Argument for God's Existence? | Trent Horn (with Matt Fradd) · The Counsel of Trent (Catholic Answers) | does-god-exist | Page transcript read in part (about the first 40,000 characters), not in full. Two points used in answer text come from that part: he presents the argument both deductively and as an inference to the best explanation, and answers the view that moral truths are brute facts by saying they still need explaining. |
| horn-craig-mistake | Fixing William Lane Craig's Biggest Mistake | Trent Horn · The Counsel of Trent (Catholic Answers) | does-god-exist | Page transcript read for the two points used in answer text: the scientific (Borde–Guth–Vilenkin) defense of a finite past is speculative, and the problem with an infinite past lies in the contradictions it would make possible. Not reviewed in full; Level 1. |

Considered and not added: "REBUTTING Atheist Objections to the Fine-Tuning Argument" (no transcript on the page) and
"DEBATE: God's Existence - Trent Horn Vs. Alex O'Connor" (transcript read only in part). Both have debate or rebuttal
titles, which the review rule holds at Level 1; both wait for a full content review.

## Spiritual Warfare resources (Phase 6B, 2026-12-18)

Research in Phase 6A; owner's decisions carried out in Phase 6B. Every link below was opened on 2026-12-18. "Read"
means the text was read by an AI-assisted process, not by a qualified reviewer; none of this is theological, pastoral
or ecclesiastical review, and no item has Church approval because of it. Levels used here: **link** (the URL resolves
to the named work), **metadata** (title, author, publisher, date checked on the publisher's page), **content** (the
named sections were read). Qualified theological or pastoral review: none yet.

### Written resources added or re-described (all external links; nothing reproduced or hosted)

| Id | Work · type | URL | Verified | Sections read | Page and purpose | Rights |
|---|---|---|---|---|---|---|
| gaudete-et-exsultate (reused) | Pope Francis, apostolic exhortation (2018) | https://www.vatican.va/content/francesco/en/apost_exhortations/documents/papa-francesco_esortazione-ap_20180319_gaudete-et-exsultate.html | content | Ch. 5, nos. 158–175 | spiritual-warfare (combat, vigilance; no. 163: growth in the good is the counterweight to evil); discernment (nos. 166–175). Note now names ch. 3 and ch. 5 | © Libreria Editrice Vaticana; link only |
| francis-audience-2024-01-03 (new) | Pope Francis, general audience, "The spiritual striving" | https://www.vatican.va/content/francesco/en/audiences/2024/documents/20240103-udienza-generale.html | content (whole talk) | All | temptation: everyone is tempted; mercy greater than sin. Labelled as ordinary papal teaching, not a definition | © LEV; link only |
| francis-audience-2023-12-27 (new) | Pope Francis, general audience, "Safeguarding the heart" | https://www.vatican.va/content/francesco/en/audiences/2023/documents/20231227-udienza-generale.html | content (whole talk; Phase 6A had only skimmed it) | All | capital-sins: series introduction; pride as the beginning of evil; evil grows when entertained in thought; guard the heart. Pastoral note: the talk speaks of nursing evil in the imagination, i.e. dwelling on it, not of unwanted thoughts; the description says "dwell on" | © LEV; link only |
| reconciliatio-et-paenitentia (reused) | St. John Paul II, apostolic exhortation (1984) | https://www.vatican.va/content/john-paul-ii/en/apost_exhortations/documents/hf_jp-ii_exh_02121984_reconciliatio-et-paenitentia.html | content (named sections) | Nos. 5–6 ("A Parable of Reconciliation": the prodigal son, the elder brother); nos. 23–31 (promoting penance: catechesis and the sacraments; ch. 2, the sacrament of Penance) | repentance-and-conversion. Note now names nos. 5–6, 17 and 23–31 | © LEV; link only |
| st-augustine-confessions-8 (reused study entry) | St. Augustine, *Confessions* VIII, J. G. Pilkington tr. (NPNF I/1, 1887), New Advent | https://www.newadvent.org/fathers/110108.htm | content (garden scene); translator from the page's source line | Book VIII | repentance-and-conversion. Note: his story is his own; conversion does not follow the same path for everyone | 1887 translation, public domain in the US; New Advent's edition is linked, not copied |
| augustine-enchiridion (reused) | St. Augustine, *Enchiridion*, J. F. Shaw tr. (NPNF I/3, 1887) | https://www.newadvent.org/fathers/1302.htm | content (ch. 11) | Ch. 11 | divine-providence. No chapter anchors on the page (chapters are untargeted headings), so the note names chapter 11. Existing note unchanged: God permits evil only because he can bring good out of it | as above |
| st-summa-i-q22 (reused study entry) | St. Thomas Aquinas, *Summa* I q. 22, English Dominican tr. (1920), New Advent | https://www.newadvent.org/summa/1022.htm | content (arts. 2–4 titles; art. 3 reply) | Arts. 2–3 (everything is subject to providence; God governs through intermediaries), art. 4 | divine-providence (advanced) | 1920 translation, public domain in the US |
| aquinas-summa-iii-q85 (new) | *Summa* III q. 85, Penance as a virtue | https://www.newadvent.org/summa/4085.htm | content (art. 1 reply; article titles) | Art. 1 | repentance-and-conversion (advanced); distinguishes the virtue from penitential practices and the sacrament (q. 84, title and art. 1 checked) | as above |
| aquinas-summa-ii-ii-q147 (new) | *Summa* II–II q. 147, Fasting | https://www.newadvent.org/summa/3147.htm | content (art. 1 reply; article titles) | Art. 1 (three purposes) | fasting-and-abstinence (advanced); note says the later articles describe the discipline of Aquinas's time and today's obligations come from current Church law | as above |

### Changed or removed (Fr. Chad Ripperger)

- **ripperger-virtues, kept** on capital-sins as a supplementary study aid. The URL now points to the PDF itself
  (https://sensustraditionis.org/wp-content/uploads/2026/07/Virtues.pdf): HTTP 200, application/pdf, 6 pages,
  byte-identical to the copy read in Phase 6A; the author's site lists it as "List of Virtues", and each page carries
  "Copyright© Fr. Chad Ripperger 2023". Read in full: the virtues and opposing vices in St. Thomas's classification;
  nothing contrary to the app's safeguards (divination is listed as a vice). Title corrected to "List of Virtues"; the
  note says it is not Church teaching. Linked, not hosted.
- **ripperger-philosophy-of-man and ripperger-detachment-conference, removed** from spiritual-warfare and temptation
  and deleted from the registry (no other reference in content, pages, components, tests or checks). Editorial reasons:
  both are conference texts addressed to particular audiences (priests; a day of recollection), not introductions for
  first-time readers; both were linked through the author's general texts page rather than the documents themselves;
  and the 1999 text characterizes scrupulosity in moral terms, which the app leaves to its deferred, clinically
  reviewed treatment. This is a judgment about suitability for this audience, not about the author's other work.
- The two sentences that cited them were rewritten on Catechism text read on vatican.va: "The wounds we carry"
  (CCC 405 on the persisting wound and the spiritual battle; CCC 1811 on grace, the sacraments and the virtues) and
  "After a fall" (CCC 2847: "a certain usefulness to temptation", which teaches us to know ourselves). The author's own
  formulations (three sources of self-knowledge; disordered appetites as the first thing to overcome) were dropped, not
  re-attributed to the Catechism.

### Other corrections

- **directory-popular-piety**: listed under both Recommended resources and Church documents on spiritual-warfare and
  angels; now under Church documents only. Its other placements are unchanged.
- **ce-miraculous-medal** (Catholic Encyclopedia, 1911, J. Glass): note rewritten. Checked against the article: the
  1830 apparitions reported by St. Catherine Labouré; the Archbishop of Paris's approval and the first medals in 1832;
  Leo XIII's feast (1894). Supporting teaching read on vatican.va: CCC 67 (private revelations, even recognized ones,
  do not belong to the deposit of faith), CCC 1670 and 1674 (sacramentals and medals among forms of piety), CCC 2111
  (superstition). The note keeps the devotion optional and denies only magical efficacy, not prayer for protection.

### Deferred (not attached; recorded so they can be reconsidered)

Recordings, metadata-verified on each watch page on 2026-12-18 (title, channel, length, date, captions; not watched;
transcripts not retrievable). Five were added to `held-recordings.json` so the checks keep them off every page; the
sixth was already held.

| Id | Title · channel · length | URL | Captions | Status |
|---|---|---|---|---|
| video-ciy-44-scandal-of-evil | Day 44: The Scandal of Evil · The Catechism in a Year · 18:01 | https://www.youtube.com/watch?v=Ha3Hsi15CQs | automatic only | held (new) |
| video-ti-random-events-free-choices | How God Can Guide Random Events & Free Choices · Thomistic Institute · 5:57 (Fr. Dominic Legge, O.P., per description) | https://www.youtube.com/watch?v=n_HrUHPMcjk | human-made English | held (new) |
| video-ciy-196-conversion-baptized | Day 196: Conversion of the Baptized · The Catechism in a Year · 18:43 | https://www.youtube.com/watch?v=5iBovbP21Ew | automatic only | held (new) |
| video-ciy-197-forms-of-penance | Day 197: Forms of Penance · The Catechism in a Year · 19:10 | https://www.youtube.com/watch?v=JMlJQTvW4bY | automatic only | held (new) |
| video-ciy-55-fall-of-the-angels | Day 55: The Fall of the Angels · The Catechism in a Year · 18:59 | https://www.youtube.com/watch?v=QiJL024zpmc | automatic only | held (new) |
| video-ti-angels-and-demons | Angels and Demons (Aquinas 101) · Thomistic Institute · 11:25 | https://www.youtube.com/watch?v=J_xIChMDYGI | human-made English | already held since 2026-11-28 (retroactive audit (c)); Phase 6A missed this |

The Catechism in a Year descriptions state conformity review by the USCCB's Institute on the Catechism. That is the
publisher's statement, recorded as evidence; it is not this project's review of any episode, and no claim is made
that the USCCB reviewed a particular video.

Written works deferred: Paul VI, general audience of 15 November 1972 (official text in Italian and Spanish only;
EWTN's English has no stated translator); Athanasius, *Life of Antony* (needs framing; includes a racialized depiction
of the devil, ch. 6); de Caussade, *Abandonment to Divine Providence* (authorship and edition unverified; needs care
with suffering and trauma); *The Way of Perfection* and *Spiritual Combat* (editions unverified); Cassian,
*Conference* 7 (its subject includes possession); *Summa* II–II q. 92 (optional, not needed). These are decisions about
verification and context, not judgments of the authors.

### USCCB links: manual browser check needed

Automated requests receive HTTP 403 from usccb.org and bible.usccb.org, which is not evidence of a broken link. The
URLs are unchanged, and the United States fasting wording is unchanged.

| URL | Expected title | Topic | Why it matters | Status |
|---|---|---|---|---|
| https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/catholic-information-on-lenten-fast-and-abstinence | Catholic Information on Lenten Fast and Abstinence | fasting-and-abstinence | The current US rules | 403 to scripts; verified in Chrome 2026-12-19 (see below) |
| https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/us-bishops-pastoral-statement-on-penance-and-abstinence | Pastoral Statement on Penance and Abstinence | fasting-and-abstinence | US Friday penance (1966) | 403 to scripts; verified in Chrome 2026-12-19 (see below) |
| https://www.usccb.org/beliefs-and-teachings/how-we-teach/new-evangelization/jubilee-of-mercy/the-spiritual-works-of-mercy | The Spiritual Works of Mercy | virtues | Works of mercy | 403 to scripts; verified in Chrome 2026-12-19 (see below) |
| https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/penance/examinations-of-conscience | Examinations of Conscience | how-to-go-to-confession | Preparing for Confession | 403 to scripts; verified in Chrome 2026-12-19 (see below) |
| https://www.usccb.org/resources/real-presence-jesus-christ-sacrament-eucharist | The Real Presence of Jesus Christ in the Sacrament of the Eucharist: Basic Questions and Answers | what-is-the-eucharist | Eucharistic teaching | 403 to scripts; verified in Chrome 2026-12-19 (see below) |
| https://bible.usccb.org/daily-bible-reading | Daily Bible Readings | how-to-pray | The day's readings | 403 to scripts; verified in Chrome 2026-12-19 (see below) |

**Browser verification (Spiritual Warfare Phase 8A and 8B, 2026-12-19).** The six links above refuse automated
requests (HTTP 403), which is not evidence of a broken link. Each was opened in an ordinary Chrome session (Claude in
Chrome), and the page title and address were read after the page had loaded. This confirms availability and the
destination only; it is not a review of the pages' content.

| Link | Destination after loading | Page title |
|---|---|---|
| …/lent/catholic-information-on-lenten-fast-and-abstinence | Same address | Fast & Abstinence |
| …/lent/us-bishops-pastoral-statement-on-penance-and-abstinence | Same address | Pastoral Statement on Penance and Abstinence |
| …/jubilee-of-mercy/the-spiritual-works-of-mercy | Same address | The Spiritual Works of Mercy |
| …/penance/examinations-of-conscience | Same address | Examinations of Conscience |
| …/resources/real-presence-jesus-christ-sacrament-eucharist | Same address | The Real Presence of Jesus Christ in the Sacrament of the Eucharist: Basic Questions and Answers (2001) |
| https://bible.usccb.org/daily-bible-reading | Same address, after a short "Checking connection" page that cleared by itself (nothing was done to pass it; rechecked in Phase 8B) | Daily Bible Reading - (the day's date) |

Content checked against the source, beyond availability: on `/topic/fasting-and-abstinence`, the quotations from
"Fast & Abstinence" (the paschal fast) and from the Pastoral Statement (§§22, 24) match word for word (Phase 8A).
In Phase 8B the "Who is excused" list on that page was traced to the USCCB "What is Lent?" page
(https://www.usccb.org/prayer-worship/liturgical-year/lent, the FAQ "Are there exemptions other than for age…"; the
older `…/lent/questions-and-answers-about-lent` address redirects there; the longer
`…/questions-and-answers-about-lent-and-lenten-practices` address returns "Page not found") and is now cited to it.
No other USCCB page was marked verified.

### Review still needed (queue)

26. **Spiritual Warfare resources (Phase 6B):** a theologian or priest to confirm the replacement sentences on
    spiritual-warfare and temptation and the Miraculous Medal note; the owner or any reviewer to check the six USCCB
    links in a browser (done in Chrome, 2026-12-19: availability and titles only, see above); Level 2 review (watched in full) of the five newly held recordings before any is attached;
    the Paul VI audience, *Life of Antony* and de Caussade only with qualified framing.
27. **"From vice to virtue" (Spiritual Warfare Phase 7, 2026-12-19):** a theologian or priest to review the seven
    panels on capital-sins, especially the pairings and the "What it is not" lines; a pastoral or clinical reviewer
    for the gluttony, anger and sloth safeguards. The deliverance and spiritual warfare review package
    (`docs/review/packages/02-deliverance-and-spiritual-warfare.md`, item 9.4 and gating-matrix row 10) needs updating:
    its Ripperger attributions are out of date. Sources are in `docs/evidence/phase-7-faith-life-warfare.md` §12.
    *Phase 8B (2026-12-19): the package, item 9.4 and gating-matrix row 10 were updated; the panels were corrected and
    are now review items 2.49 and 7.24 (index SW-R6 and SW-R7 in `docs/review-packages.md`).*
