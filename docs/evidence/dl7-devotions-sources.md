# DL7 evidence: Novenas and Devotions (2026-11-30)

**Route:** `/novenas-and-devotions`, prerendered and `noindex` while in development.

**Content:**
- `content/devotions.ts`: the curated collection;
- `lib/devotions.ts`: when each novena falls.

**Check:** `npm run check:devotions` (484 checks).

Everything below comes from automated checks, scripted downloads and a scripted headless-Chrome audit. **No theological, pastoral, liturgical, copyright or human accessibility review has taken place.**

## 1. Audit of existing content (reused, not duplicated)

| Existing content | Used for |
|---|---|
| Prayer Companion: `/prayer/divine-mercy`, `/prayer/rosary`, `/prayer/stations-of-the-cross`, `/prayer/marian`, `/prayer/eucharist#adoration`, `/prayer/essential-prayers#mary-angels` (Come, Holy Spirit) and `#departed` (Eternal rest), `/prayer/seasons-of-life` (grief, anxiety, hardship, illness, family, forgiveness, guidance) | Every devotion that already has prayers there links to them; no prayer text is repeated |
| Topics: `joseph-husband-of-mary`, `monica`, `therese-of-lisieux`, `the-rosary`, `eucharistic-adoration`, `purgatory`, `why-honor-mary`, `real-presence`, `unanswered-prayer`, `coping-with-grief`, `money-worries-and-job-loss`, `anointing-of-the-sick`, `trusting-god-when-anxious`, `discernment`, `how-to-pray`, `how-to-go-to-confession`, `advent`, `lent`, `spiritual-warfare`, `forgiving-someone-who-hurt-you` | Related content and the circumstances |
| Faith & Life groups (`content/faith-and-life.ts`) | The 8 circumstances each map to an existing group (`/life#life-<group>`) |
| `/examination-of-conscience#peace` | Scrupulosity guidance |
| Registry: `directory-popular-piety`, `patris-corde`, `st-cdf-fatima-2000` | Church documents |
| The liturgical calendar (`public/liturgy`) | Movable novena dates (Pentecost, Divine Mercy Sunday, Sacred Heart) |
| `CrisisNotice` | The circumstances section |

**No new saints, illustrations, audio, video or prayers were created.**

## 2. Novenas: sources verified

Each link was opened on 2026-11-30, by curl or, for sites that refuse scripts, in Chrome. For each one I confirmed the publisher, that the text is complete and free with no account, and the number of days.

| Novena | Publisher (link) | Verified | Dates |
|---|---|---|---|
| Holy Spirit | Diocese of La Crosse, PDF, 9 pages | 9 days, Cardinal Mercier's prayer plus one gift of the Spirit a day. The PDF prints 2025 dates; the registry note says so | Friday after the Ascension to the eve of Pentecost (calendar). Directory 155 |
| Divine Mercy | Marian Fathers of the Immaculate Conception (thedivinemercy.org) | 9 days with the *Diary* intentions; © Marian Fathers | Good Friday to the eve of the Second Sunday of Easter (calendar). Directory 154 |
| Sacred Heart | USCCB, `usccb.org/novena-sacred-heart-jesus` | 9 days from the Litany; the page says to pray it "at any time"; the printable PDF returns 200 | The 9 days before the solemnity (calendar). The USCCB's June 3–11, 2026 matches |
| St. Joseph | USCCB, *Novena for the Solemnity of Saint Joseph* (2021, Divine Worship) | Composed by the USCCB for March 10–18; English PDF 200 (709 KB) | March 10–18, fixed |
| St. Monica | Archdiocese of Los Angeles (lacatholics.org) | 9 days, prayer and daily intention, English and Spanish; asks for "the grace to accept His will" | August 18–26, fixed |
| St. Thérèse | Society of the Little Flower (Carmelites), PDF, 12 pages | 9 daily prayers and sayings of St. Thérèse | September 22–30, fixed |
| St. Jude | National Shrine of St. Jude (Claretians) | Novena prayer and the solemn novenas; the Shrine's novena guide says a missed day needs no restart | October 19–27, fixed |
| Christmas | Catholic Culture | Fr. Charles Vachetta, C.M. (1721), Old Testament prophecies and Magnificat; with the USCCB's "O Antiphons" | December 16–24, fixed. Directory 103 |

**Alternatives considered and not used:**
- **Augustinians' St. Monica page:** its reflections speak of "breaking the generational curses", which is not Church teaching, so the Archdiocese of Los Angeles text was used instead.
- **Oblates of St. Joseph novena prayer:** usable, but the USCCB text is more authoritative.
- **Archdiocese of Baltimore's Holy Spirit PDF and EWTN:** good alternatives; one link per novena keeps the page simple.

**Research limitations: candidates not included.** These are internal notes, not shown to users (changed at the DL7 closeout). They record what this limited research could verify, not claims about what exists:
- **Mary, Undoer of Knots:** in this research I did not find a version published by a bishops' conference, diocese or shrine that I could verify. The text most widely circulated online is reported to date from 1997, and I could not establish its rights. A qualified reviewer, or a direct enquiry to a shrine, may find an authoritative version.
- **Our Lady of Perpetual Help:** I found several differing versions of the Redemptorists' perpetual novena (Baclaran revised its text in 2016). I did not locate a freely available official text on the Redemptorist sites I checked (Limerick: a devotion page only; Liguorian: an article). Other Redemptorist provinces were not searched.

Neither devotion was judged unsuitable; both can be reconsidered if a verified source is found.

## 3. Devotions and the Church's guidance

Every devotion cites the *Directory on Popular Piety and the Liturgy* (2001), with paragraph numbers checked in the vatican.va text:

| Devotion | Directory paragraphs |
|---|---|
| Divine Mercy | 154 |
| Pentecost novena | 155 |
| Christmas novena | 103 |
| Adoration | 164–165 |
| Sacred Heart | 166–173 |
| First Fridays | 171 |
| Immaculate Heart, First Saturdays | 174 |
| Precious Blood (feast of July 1, still kept in some places) | 175–179 (177) |
| Stations | 131–135 |
| Seven Sorrows and the Via Matris | 136–137, 145 |
| Marian months (May) | 190–191 |
| Rosary (October, from Leo XIII) | 197–203 |
| St. Joseph (Wednesdays) | 218–223 (222) |
| Prayer for the dead (novena before November 2, cemetery visits) | 256–260 (260) |

**Removed because no source was found:** "June as the month of the Sacred Heart", "March as St. Joseph's month", "July as the month of the Precious Blood" and "November as the month of the dead". They are widely held customs but are not in the Directory, so they were removed rather than asserted.

**Catechism paragraphs**, quoted or paraphrased after reading the vatican.va pages:

| Paragraphs | Subject |
|---|---|
| 67 | Private revelation |
| 956 | Intercession of the saints |
| 958, 1032 | Prayer for the dead |
| 1471, 1479 | Indulgences |
| 1674–1676 | Popular piety "extend[s] the liturgical life … but do[es] not replace it" |
| 2111 | Superstition: efficacy "to their mere external performance" |
| 2735–2737 | Prayer of petition |

**Indulgences:** no grant is listed. The page says that the conditions are set by the Church's current *Manual of Indulgences*, not by old prayer books.

**Private revelation** is labelled on Divine Mercy (novena and devotion), First Fridays and First Saturdays, citing CCC 67.

## 4. Permissions

| Material | Rights holder | Use |
|---|---|---|
| The 8 novena texts | Their publishers (USCCB; Diocese of La Crosse; Archdiocese of Los Angeles; Marian Fathers; Society of the Little Flower; Claretians; Catholic Culture) | **Linked only.** No text copied. The check confirms that opening lines of five texts are absent from the page and content |
| USCCB litanies of the Sacred Heart and St. Joseph; "O Antiphons" | USCCB | Linked only |
| *Dilexit Nos*, *Patris Corde*, the Directory, the CCC, *The Message of Fatima* | Libreria Editrice Vaticana | Linked; citations by paragraph |
| Original framing (about 1,570 words in `content/devotions.ts`, plus short page text) | Catholic Companion | Labelled on the page as written for Catholic Companion and awaiting theological review |

No public-domain claim is made for any novena text.

## 5. Timing (no independent calendar logic)

**Movable novenas** find their feast by celebration id in `public/liturgy` (`pentecost`, `easter-2`, `sacred-heart`). The novena is the 9 days before it.

**Fixed novenas** use their publishers' dates. They keep those dates in years when the celebration moves or is not kept:
- **2028:** St. Joseph is on March 20, and St. Monica's and St. Thérèse's days fall on Sundays.
- **2029:** Sts. Simon and Jude fall on a Sunday.

The labels therefore say "St. Thérèse's day (October 1)" rather than "the memorial". Whether the novena should follow a transferred solemnity is review item 4.11.

**DL7 closeout:** in such a year the hub now says so beside the dates. For example, for 2028: "This year the Church celebrates it on Monday, March 20, 2028; the novena keeps its traditional dates." Where a Sunday replaces the day, it says the day is not celebrated in the liturgy that year. `lib/devotions.ts` reports this from the calendar; it is tested in `lib/devotions.test.ts` and checked for every year in `check:devotions`.

**Checked for every year from 2025 to 2031:**
- 9 days for each novena;
- days 1 and 9 identified;
- the feast day itself is not a novena day;
- Divine Mercy begins on Good Friday;
- the Pentecost novena begins on a Friday.

**Privacy:** "Day 3 of 9" describes the calendar. Nothing about anyone's novena is stored.

## 6. Verification by checkpoint

| # | Checkpoint | Verified | Result |
|---|---|---|---|
| 1 | Source research and curation | Sources above; `check:devotions` sections 1–4 (registry, held, internal links, Faith & Life groups, safeguards, private-revelation labels, no promises, timing 2025–2031, privacy) | 444/444 |
| 2 | Hub | Typecheck, lint, build; browser audit: "Now" on 9 pinned dates, the unsupported year, axe in 4 views, 200% text, keyboard, payloads | All correct, 0 console errors |
| 3 | Calendar, navigation, search and Saved | Section 5 of the check (Today, Prayer Companion, Faith & Life, Live the Faith, topics, homepage and navigation unchanged, Saved, one search entry with 12 test queries plus 6 existing results kept first, crisis exclusion, no copied text); Today in the browser on 9 dates | 484/484 |
| 4 | Final regression and export | All suites, 88 unit tests, typecheck, lint, build, static export, final audit | Below |

**Defects and corrections found while working:**
- Registry web pages were typed `guide`, which requires a PDF page count; they are now `article`.
- Five month customs had no source and were removed.
- Feast labels were corrected for years when a memorial is not celebrated.
- Saint-name searches ("St Therese") had moved below the hub; the saint-novena aliases were lowered so the saint's own page stays first.

**Combined steps:** at checkpoint 2 the full `npm run check` was not re-run (typecheck, lint, build, `check:devotions` and the audit were). It was run at checkpoints 3 and 4.

## 7. Final regression

| Suite | Before (DL6C) | DL7 |
|---|---|---|
| Unit tests | 84 | 88 |
| Safety searches | 70/70 | 70/70 |
| Held recordings | 0 problems (2,372 entries) | 0 problems (2,385 entries: 1 hub entry plus 12 new registry resources) |
| Saints, learning, studies, Today, prayer, examination | pass | unchanged, pass |
| Calendar | 33,900 | 33,903 (it counts registry links) |
| Bible Study | 9,055 | 9,059 (it counts registry links) |
| Devotions | — | 484 |
| Pages | 532 | 533 |

## 8. Accessibility (automated)

| View | axe (WCAG 2.2 AA) | Targets under 44 px | Overflow at 200% | Heading skips | Duplicate ids |
|---|---|---|---|---|---|
| Hub 390 light / dark | 0 / 0 | 0 | 0 | 0 | none |
| Hub 1280 light / dark | 0 / 0 | 0 | 0 | 0 | none |
| Today 390 and 1280, light and dark | 0 in all 4 | — | — | — | — |

**Native controls only:** links, `<details>`, and a table with a caption and header cells. No form fields.

**Keyboard:** the details summary opens with Enter; Tab moves through the novena links with a visible focus ring; the in-page menu moves to its section.

**Error states:** for an unsupported year (2032), the hub explains that dates are unavailable and Today shows nothing.

Testing with VoiceOver, TalkBack and real zoom is review item 12.9.

**Screenshots** (session scratchpad, not committed):
- `devotions-390-light.jpg`, `devotions-390-dark.jpg`, `devotions-1280-light.jpg`, `devotions-1280-dark.jpg`;
- `today-devotions-390-light.png`, `today-devotions-390-dark.png`.

## 9. Performance and hosting

**Cold load of the hub** on a 390 px mobile viewport, with the cache disabled and the CPU slowed 4×; Chrome network emulation, 4 runs each:

| Profile | First contentful paint | "Now" shown |
|---|---|---|
| Slow 4G | 636–660 ms | 1.95–1.99 s |
| 3G | 1.18–1.35 s | 4.04–4.17 s |

**What the hub transfers:** HTML 33.7 KB; scripts 148 KB (shared); data is only the calendar year (21.6 KB, shared with Today). The hub needs no data files of its own.

**Static export,** compared with DL6C built the same way:

| Measure | DL6C | DL7 | Change |
|---|---|---|---|
| Files | 14,380 | 14,387 | +7 (6 route files plus 1 script chunk); 71.9% of 20,000 |
| Bytes | 165,495,386 | 166,278,312 | +0.78 MB |
| Homepage HTML and scripts (gzip) | 24,041 and 188,510 | 24,044 and 188,510 | Content identical; only the shared stylesheet's file name changed (new utility classes) |
| `/today` HTML and scripts (gzip) | 18,098 and 191,535 | 18,200 and 192,822 | +102 B and +1.3 KB (the novena line) |
| `search.html` (gzip) | 501,241 | 502,919 | +1.7 KB (13 entries) |
| `/novenas-and-devotions` (gzip) | — | HTML 33,463; scripts 186,182 (shared) | New |

The devotions content is not loaded on the homepage, Today or Search; only the timing helper (about 1 KB) is on Today.
