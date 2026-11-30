# Saint of the Day: DL4A research, coverage and architecture (2026-11-29)

**Status:** DL4A complete. This is a plan only: no saint content, route or interface was added. DL4B and DL4C wait for owner approval.

**Related documents:**
- `docs/saints-and-martyrs-plan.md` (Phase 6B; its rules on sources, safeguarding and artwork stay in force);
- `docs/evidence/saints.md` (verification of the 24 existing profiles);
- `docs/liturgical-calendar.md` (the DL1 calendar);
- `docs/f2-performance-proposal.md` (the separate F2 proposal).

**Labels:**
- **Measured:** computed from the repository in this session.
- **Proposed:** a recommendation.
- **Estimate:** an approximate figure.

## 1. Existing saint inventory (measured)

| Item | Count | Notes |
|---|---|---|
| Profile topics (`content/topics/saints.ts`) | 24 profiles covering 29 people | Shared profiles: Francisco and Jacinta Marto; Thomas More and John Fisher; Perpetua and Felicity; Uganda Martyrs (Charles Lwanga, Kizito); Korean Martyrs (Andrew Kim, Peter Yu); Paul Miki and Companions |
| Collections (`content/saints.ts`) | 7 | Young Saints & Martyrs (featured), Mary, Understanding the Saints, Christian Martyrs, Doctors, Throughout History, Modern |
| Foundational topics | 10 in the category | What is a saint?, canonization, martyrdom, Doctors, praying to saints, statues and images, the four Marian topics |
| Profiles on the U.S. calendar, linked from Today (`content/today.ts`) | 15 | Stephen, Polycarp, Perpetua and Felicity, Paul Miki, Thomas Aquinas, Catherine of Siena, Charles Lwanga (Uganda Martyrs), More and Fisher, Kolbe, Augustine, Teresa of Calcutta, Andrew Kim (Korean Martyrs), Thérèse, Francis of Assisi, Teresa of Ávila |
| Profiles **not** celebrated on the U.S. General Calendar | 9 | Carlo Acutis (Oct 12), Pier Giorgio Frassati (Jul 4), Dominic Savio (May 6), Francisco and Jacinta Marto (Feb 20), Chiara Badano (Blessed; Oct 29), Stanislaus Kostka (Aug 15 by the Dicastery; Nov 13 Jesuits), Bernadette (Apr 16), José Sánchez del Río (Feb 10), Pedro Calungsod (Apr 2). Their days come from the Dicastery or the Roman Martyrology, not the U.S. calendar |
| Quotations | 14 traced (`docs/evidence/saints.md` §4) | — |
| Prayers associated with saints in `content/prayers.ts` | 1 attributed by its source: St Alphonsus's Act of Spiritual Communion (Raccolta 1910) | The Anima Christi is deliberately not attributed |
| Safeguarding | §5 of the evidence | St Maria Goretti deferred to specialist review; young martyr note on four pages; crisis-search suppression of martyr and spiritual warfare content |
| Held recordings | 72 in total, including 8 martyrdom candidates | Never shown |

## 2. Calendar celebration coverage (measured, 1,432 verified dates, 2025 to 2 December 2028)

**Celebrations:**
- 227 distinct sanctoral celebrations appear: 73 obligatory memorials, 127 optional memorials, 21 feasts, 6 solemnities.
- Of these, **208 celebrate persons**, including 27 groups of martyrs or companions.
- 15 are Marian celebrations, and 4 are other observances (the Holy Name of Jesus, the Archangels, the Guardian Angels, the Dedication of the Basilicas of Peter and Paul). Marian days link to the existing Marian topics, and the angels to *Angels*.
- **Every** fixed-date person in the U.S. sanctoral table appears at least once in 2025–2028, as a celebration or an optional memorial.
- **Distinct persons, not dates:** John the Baptist, Joseph, Peter and Paul each have two celebrations, and groups count once. That makes about **204 saint entries**.
- **Already covered by a profile:** 15. **Needing new coverage: about 189** (estimate; groups and repeats to be settled while authoring).

**Days by type (2025–2031, all 2,556 supported dates):**
- **A saint celebrated today** (principal or optional memorial): 1,063 days.
- **Christ-centred high days** (Sundays, solemnities, feasts of the Lord, Ash Wednesday, Holy Week, the Triduum, the octaves): 550 days. No saint is featured on these.
- **Weekdays with no saint celebration:** 943 days.
  - A saint is celebrated within the next six days on 894 of them.
  - 49 have none within six days, mostly in Lent. A fallback is needed (§4).

## 3. Status distinctions found (measured from the sanctoral table)

| Status | On the U.S. calendar | Handling |
|---|---|---|
| Saints (canonized, or pre-congregation) | Nearly all | Title "St." / "Saints" |
| Blesseds | Francis Xavier Seelos, Marie Rose Durocher, Miguel Agustín Pro (U.S. proper); Chiara Badano among the profiles | Always "Blessed"; checked by `check:saints` |
| Biblical saints | Apostles, evangelists, Stephen, Barnabas, Mary Magdalene, Martha, Mary and Lazarus, Joachim and Anne, the Holy Innocents | Scripture paraphrased; tradition labelled |
| Traditional saints with uncertain history | For example George, Christopher (not U.S.), Cecilia, Agnes, Lucy, Catherine of Alexandria, Blaise, Denis, Cosmas and Damian, Januarius, Nereus and Achilleus, Pancras | "What is known, and what tradition adds" (the Phase 6B rule); no legend presented as fact |
| Venerables, Servants of God | None on the calendar | Not featured as saints; may appear only as clearly labelled examples in DL4B, if approved |

**Status must be verified on the Dicastery's site before each entry is published.** Recent changes include Frassati and Acutis (canonized 2025), Newman (Doctor, 2025) and Teresa of Calcutta (General Roman Calendar 2025).

## 4. Proposed daily strategy (deterministic, no random selection)

**Two separate things on every supported day:**
1. **Today's liturgical celebration**, always from the DL1 calendar, exactly as it stands (principal and optional memorials, transfers, regional alternatives, status notices).
2. **A saint for reflection**, chosen by these rules, in order:

| Rule | When | Label shown | Example |
|---|---|---|---|
| A. The day's own saint | A saint is the celebration or an optional memorial today | "Celebrated today" (memorial, feast, solemnity) or "Optional memorial today" | 28 January: St Thomas Aquinas |
| B. No saint on Christ-centred days | Sundays, solemnities, feasts of the Lord, Ash Wednesday, Holy Week, the Triduum, the octaves | Nothing is featured. A quiet line says the Church keeps today for the Lord, and links the saints calendar | Easter Sunday |
| C. A curated saint for reflection | A free weekday whose month and day match the reflection list (§5.3: saints not on the U.S. calendar, such as Carlo Acutis on 12 October) | "Saint for reflection: not on the U.S. calendar today" | 12 October 2027 (a free weekday) |
| D. This week's saint | Other free weekdays: the next saint celebrated within six days | "This week the Church remembers St X (on Thursday)" | A Tuesday before St Francis de Sales |
| E. Fallback | No saint within six days (49 days in 2025–2031, mostly in Lent) | The most recent saint within six days; otherwise a seasonal saint from the profiles (for example, in Lent, a profile chosen for repentance) | — |

**Properties of this design:**
- The schedule repeats annually by month and day, and follows the calendar automatically when liturgical days move, are transferred or are omitted.
- Leap day: 29 February appears only as a weekday, so rules A, D and E apply. No entry depends on that date.
- Provisional and unsupported dates: rules C to E still work from the sanctoral table, labelled "calculated". With no calendar data at all, rule C (and a profile-based seasonal choice) can still offer a clearly labelled saint for reflection, without claiming any celebration.
- The calculation runs in the browser from data already loaded.

## 5. Proposed content

### 5.1 Comparison of approaches

| Approach | Work | Value | Risk | Verdict |
|---|---|---|---|---|
| 365 full biographies | Very high (about 365,000 words) | High | Thin or unverified content; review backlog | **No** |
| Full profiles only for existing and priority saints | Moderate | High where it matters | — | **Yes**, about 36 new |
| **Concise verified entries** (150–200 words) for every calendar saint, each with authoritative external biographies | Moderate (about 189 × 175 words ≈ 33,000 words) | Every celebrated saint gets meaningful content | Must not become a second biography system | **Yes**: one short data shape, no separate pages per saint |
| Brief introduction plus external link only | Low | Weak in the app | Depends on outside sites | Fallback for traditional saints with little reliable history |
| Curated recurring reflection list | Low (about 40 entries) | Fills free weekdays with a diverse range of saints | — | **Yes** (§5.3) |

### 5.2 Concise entry (proposed shape; one file, `content/saint-days.ts`)

```text
{ id: "<calendar celebration id>", name, title, status, lived?, region?, vocation?,
  intro (2–3 sentences, verified), lesson (1–2 sentences), practice (one act of discipleship),
  uncertainty? (what is tradition or unknown), profile? (existing topic slug), prayer? (content/prayers.ts id),
  sources: [{ label, url }] (Dicastery, Vatican, order or diocese, Catholic Encyclopedia labelled historical),
  tags?: ["young", "married", "parent", "worker", "convert", "missionary", "doctor", "martyr", "charity", "eastern", "us"] }
```

No quotations or patronages appear unless traced (the Phase 6B rules). Martyr entries follow §7.1 of the saints plan: no methods of death, no romanticizing, and the young-reader note where relevant.

### 5.3 Priority full profiles and the reflection list (DL4B; about 36 profiles, about 40 reflection entries)

**Full profiles:**

| Need | Candidates (status to re-verify) |
|---|---|
| Married and parents | Louis and Zélie Martin (Jul 12); Gianna Beretta Molla (Apr 28); Elizabeth Ann Seton (Jan 4, U.S.); Joachim and Anne |
| Workers and laity | Isidore the Farmer (May 15, U.S.); Joseph the Worker (in a Joseph profile); Martin de Porres; Frédéric Ozanam (Blessed, as a labelled example) |
| Converts and returners | Teresa Benedicta of the Cross (Edith Stein); John Henry Newman; Elizabeth Ann Seton; Augustine (exists); Ignatius of Loyola; Camillus de Lellis |
| Young | Kateri Tekakwitha (U.S. memorial); Josephine Bakhita (enslaved as a child; safeguarding care); Agnes (tradition-heavy; gated as in the saints plan §7.2). Maria Goretti stays deferred |
| United States | Katharine Drexel, Frances Xavier Cabrini, John Neumann, Damien de Veuster, Marianne Cope, Juan Diego, Junípero Serra (contested history: historian review) |
| Charity and service | Vincent de Paul, Peter Claver, Martin de Porres, Louise de Marillac (not U.S. calendar; reflection list) |
| Doctors | Francis de Sales, John of the Cross, Bernard, Gregory the Great, Hildegard, Newman |
| Eastern Catholic | Sharbel Makhlūf, Gregory of Narek, Ephrem, Josaphat, John Damascene |
| Africa, Asia, Latin America | Josephine Bakhita, Lorenzo Ruiz, Andrew Dũng-Lạc, Rose of Lima, Turibius, Óscar Romero (reflection list, Mar 24) |

**Reflection list (rule C):** saints and blesseds honored on dates that are free on the U.S. calendar:
- the 9 existing profiles not on the U.S. calendar;
- Louis and Zélie Martin;
- Gianna Molla where her date is free;
- Charles de Foucauld (Dec 1);
- Óscar Romero;
- Louise de Marillac;
- others chosen for diversity.

Each is labelled "not on the U.S. calendar".

## 6. Source hierarchy and verification (proposed; extends the saints plan §5)

1. **Status and dates:** Dicastery for the Causes of Saints (causesanti.va), Vatican canonization and beatification acts, homilies and audiences.
2. **Liturgical dates:** the USCCB calendars (DL1) and the U.S. sanctoral table; the Roman Martyrology only where legitimately accessible (no rehosted copies).
3. **Life and teaching:** papal general audiences (Benedict XVI's catecheses cover many Fathers, Doctors and medieval saints), official religious-order and diocesan or shrine sites, authenticated primary writings (New Advent, CCEL, public-domain editions read on the page).
4. **Historical background:** credible scholarship. The Catholic Encyclopedia (1907–1912) is public domain but dated, so it is labelled "historical" and never the only source for a claim.
5. **Never:** saint-of-the-day apps, quote websites, social media, or uncited devotional sites.

**For each entry, verify:**
- status;
- dates and their uncertainty;
- what is documented versus tradition;
- any quotation, traced to its source;
- any patronage, only if declared by the Church.

**Uncertainty labels:** "according to tradition", "dates uncertain", "sources differ".

## 7. Image rights (researched; text-first recommended)

**Commons samples checked on 2026-11-29 show why each image needs its own evidence:**

| Candidate | Commons label | Finding |
|---|---|---|
| Fra Angelico, *St Dominic Adoring the Crucifixion* (1441–1445, fresco) | Public domain | The work is public domain. One file's credit is a Google thumbnail (unusable provenance); the Web Gallery of Art versions are better. U.S. law (*Bridgeman v. Corel*) treats faithful photographs of public-domain 2D art as unprotected, but other countries differ |
| Zurbarán, *St Francis* (National Gallery, London; Museum of Fine Arts, Boston) | Public domain; one file CC BY-SA 4.0 ("own work" photograph) | Public-domain paintings. The CC BY-SA file would need attribution and share-alike; prefer museum open-access files |
| Photographs of St Thérèse by her sister Céline Martin (1896) | Public domain | **Uncertain**: Céline died in 1959, the U.S. publication history is not established on the file page, and EU protection may run to 2029. Do not use until verified |
| Photographs of Pier Giorgio Frassati, dated 2014 and credited to Luciana Frassati | Public domain | **Doubtful**: the public-domain claim is unsupported. Do not use |

**Recommendation:**
1. Keep DL4 **text-first**.
2. If images are approved later, use only museum open-access programs with explicit CC0 or public-domain statements (for example the Metropolitan Museum's Open Access and the National Gallery of Art's open images), one artwork per saint, each recorded with artist, title, date, source, rights evidence and attribution.
3. No photographs of modern saints unless the rights holder's license is documented.
4. No AI-generated likenesses.
5. Images need separate owner approval and new infrastructure (an `<img>` policy, sizes, alt text). None is proposed now.

## 8. Prayer Companion integration (proposed)

**Four kinds of saint prayer, always labelled:**
1. Prayers written by a saint, where authorship is documented and a public-domain text is read on the page. Research candidates for DL4B, all unverified until read on the page: Ignatius's *Suscipe* (*Spiritual Exercises*, a pre-1930 translation); St Patrick's *Breastplate* (19th-century translation; the attribution is traditional and must be labelled); Teresa of Ávila's "Let nothing disturb you" (H. W. Longfellow's translation, 19th century); prayers in the 1910 Raccolta with named authors.
2. Traditional prayers addressed to a saint (Raccolta 1910 or *Blessed Be God* 1925, read on the page).
3. Prayers inspired by a saint's spirituality (original, labelled).
4. Original Catholic Companion prayers, labelled and never attributed.

**How it is stored:**
- Prayers live in `content/prayers.ts` (new collection blocks only if needed).
- Entries point to them by id.
- No novenas (DL7).

## 9. Today integration (proposed for DL4C)

**Walking with God** gets a "Saint of the Day" card:
- the celebration, from the calendar;
- the saint, by rule A, C, D or E, with its label;
- the intro, lesson and practice;
- links to the profile or entry, a prayer and the saints collection.

On rule-B days, the card shows the quiet line instead.

**Loading:** the card loads only one month's saint file, plus the next month near a month's end. No library loads on Today.

**Homepage:** no change recommended. The card already shows the celebration's name, which is the saint on rule-A days. A "saint for reflection" line on the homepage would compete with the readings and search (owner decision 5).

## 10. Routes and files (proposed)

| Item | Proposal | Reason |
|---|---|---|
| `/saint-of-the-day` | One route: today's celebration and saint (client island) plus a link to each month | Daily reference without a route per date |
| `/saint-of-the-day/[month]` | 12 prerendered pages listing that month's entries, with anchors (`/saint-of-the-day/january#john-bosco`) | Deep links for search and Saved; works without JavaScript; about 20 KB of HTML each |
| `content/saint-days.ts` | The concise entries and the reflection list | One data file; profiles stay topics (no second biography system) |
| `scripts/saints/build-days.mjs` and `public/saints/<MM>.json` | 12 small monthly files for Today and the daily page | Today never bundles the library |
| `components/saint-of-the-day.tsx` | The card and daily island | Reuses `useToday` and `useDay` |
| `scripts/checks/saints.mjs` (extended) | Status and Blessed rules, sources, safeguarding, no held items, search cases, every calendar person covered | No parallel framework |
| Saved | A "saint" bookmark kind pointing at the month anchor | Only what you choose to save; nothing about viewing |

## 11. Estimated volume and impact (estimates)

| Item | Estimate |
|---|---|
| New full profiles | about 36 (about 1,000 words each) |
| Concise entries | about 189 (about 175 words each) |
| Reflection-list entries | about 40 (concise) |
| New pages | about 49: 36 profiles, 1 daily page and 12 month pages |
| Static export | about +300 files (to about 14,580, 72.9% of the limit) and about +4 MB |
| Search entries | about +230 (36 profiles; concise entries as small entries with names and alternative spellings): about 2,555 in total, **about +35–40 KB gzip** in the search payload |
| Monthly saint files | 12 × about 15–25 KB raw (about 5 KB gzip each) |

**Search impact:** the search payload is already the largest load issue (DL0: 481 KB gzip search page, 4.26 s on slow 4G). DL4C's search additions should wait for, or be measured against, F2 (owner decision 6).

## 12. Qualified review requirements (new; to add to `docs/review-packages.md` when DL4B content exists)

| Area | What |
|---|---|
| Theology | Lessons and practices; prayer attributions; the reflection rules (that featured saints never displace Christ-centred days) |
| Church history | The concise entries (historicity labels); contested histories (Junípero Serra, the colonial missions, Josaphat, the Reformation) |
| Liturgy | The celebration labels (rule A); the U.S. calendar wording |
| Canonization status | Every status and date, against the Dicastery, just before publication |
| Pastoral | Saints of suffering and illness; converts; family situations |
| Children and teenagers; martyrdom | Every young and martyr entry (safeguarding professional), as in the saints plan §7 |
| Copyright | Quotations; prayer texts; any image |
| Multimedia | Any new recording (review level shown; none of the 72 held) |
| Accessibility | The daily card and month pages (assistive-technology test) |

## 13. Proposed batches (DL4B)

| Batch | Content |
|---|---|
| B1 | Concise entries for the 73 obligatory memorials and 21 feasts, persons only (minus existing profiles) |
| B2 | Concise entries for the 127 optional memorials (persons; tradition-heavy entries flagged) |
| B3 | 12 priority full profiles (married, workers, converts, U.S.) |
| B4 | 12 full profiles (charity, Doctors, Eastern, Africa, Asia, Latin America) |
| B5 | 12 full profiles plus the reflection list (about 40), including the young and the safeguarding-gated ones |

Each batch is verified (sources read), checked, and recorded in `docs/evidence/saints.md`, with a stop for review between batches if the owner wants.

## 14. Acceptance criteria

**DL4B:**
- Every person celebrated on the U.S. calendar (about 204 entries) has a profile or a concise entry, each with status, at least one authoritative source, and uncertainty labels where needed.
- About 36 new profiles and about 40 reflection entries, by batch.
- No invented quotation, patronage, miracle, prayer or date. Blessed is never called saint (enforced).
- Safeguarding rules on every young and martyr entry; Maria Goretti still deferred; no held recording.
- Prayer texts only from editions read on the page, or labelled original.
- `check:saints` extended; all existing checks pass.

**DL4C:**
- The daily card on Today and `/saint-of-the-day` follow rules A to E exactly, tested on representative dates: Sundays, the Triduum, Lent, optional-memorial days, transfers, regional days, a provisional year, missing data, 29 February, and local midnight.
- Month pages, Saved and search pass (names, spellings, groups, young, married, parents, work, Doctors, "saint of the day", saint prayers), with crisis suppression unchanged.
- Payload: Today loads one monthly file; no library is bundled.
- Accessibility automated checks: 0 violations.
- Export and search sizes are measured against the DL3 baseline and the F2 targets.

## 15. Decisions for the owner

1. Approve the two-part daily design (the calendar celebration, plus a saint for reflection by rules A to E), including **no featured saint on Christ-centred days**.
2. Approve concise entries in one data file, with 12 month pages and one daily route, instead of a page per saint.
3. Approve the about 36 priority full profiles, and their order (§5.3, §13).
4. Approve the reflection list of saints not on the U.S. calendar (labelled as such).
5. Homepage: leave the Today card as is (recommended), or add one saint line.
6. Search: add the about 230 saint entries in DL4C, or wait until F2 has reduced the search payload.
7. Images: stay text-only for now (recommended); any museum open-access pilot needs separate approval.
8. Venerables and Servants of God: exclude (recommended), or allow as clearly labelled examples.
