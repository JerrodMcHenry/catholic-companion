# Saint of the Day: revised plan (reduced scope, 2026-11-29)

**Status:** approved 2026-11-29 and implemented (DL4B and DL4C). Verification: `docs/evidence/dl4-verification.md`. Sources and links: `docs/evidence/saints.md` §8 and `docs/evidence/dl4-saint-links.json`.

**What this replaces:** the earlier DL4A plan (about 189 short biographies, about 40 reflection saints, 12 month pages, five content batches). The owner reduced the scope on 2026-11-29.

**Purpose:** Catholic Companion is not an encyclopedia of saints. Saint of the Day helps people come closer to Jesus Christ through the saints' example. It does this by reusing the liturgical calendar and the Saints & Martyrs collection we already have.

**Related documents:**
- `docs/saints-and-martyrs-plan.md` (Phase 6B; its rules on sources, safeguarding and artwork stay in force);
- `docs/evidence/saints.md`;
- `docs/liturgical-calendar.md`;
- `docs/f2-performance-proposal.md` (a separate workstream).

**Labels:**
- **Measured:** computed in this session.
- **Proposed:** a recommendation.
- **Estimate:** an approximate figure.

## 1. Scope

**In scope:**
- All 24 existing profiles (29 people), unchanged.
- **13 new full profiles** (§3), prioritizing married people, parents, workers, converts and laypeople. Young saints are already well covered: 10 of the 24 profiles.
- A compact Saint of the Day block in Today with Christ (*Walking with God*).
- External biography links for celebrated saints who have no profile (§5).
- Simple, deterministic selection rules (§6).

**Removed:**
- the about 189 short biographies;
- the about 40 extra reflection saints;
- the 12 month pages;
- the `/saint-of-the-day` route;
- any independent saint database;
- duplicate biographies;
- new images or dependencies;
- changes to the homepage Today card.

## 2. Architecture (proposed): reuse, with no new system

| Need | Existing piece reused | Change |
|---|---|---|
| Which saints are celebrated today | DL1 calendar (`public/liturgy/*.json`, `useDay`): principal celebration, optional memorials, ranks, provisional status | None |
| Official name and rank | The U.S. sanctoral table (`content/liturgy/sanctoral-us.ts`): official calendar titles | None |
| Calendar day to profile | `saintProfiles` in `content/today.ts` (15 entries now) | Add the new profiles that are on the calendar |
| Biography, introduction, lesson | Topic profiles in `content/topics/saints.ts` (`summary`, `profile.lessons`) | 13 new profiles in the same shape |
| Collections | `content/saints.ts` (7 collections) | Add the new profiles to the existing collections; possibly one collection (owner decision 3) |
| Prayers | `content/prayers.ts` | Add a saint's own prayer only where a public-domain text is read on the page (§3.1) |
| Search | Topic entries in `content/search-entries.ts` | New profiles are indexed automatically, about 13 entries. Add "saint of the day" as an alias of the Today entry |
| Saved | Topic bookmarks | None: profiles are already savable; nothing about viewing is stored |
| Selection logic | — | **New:** `lib/saint-of-the-day.ts`, one pure, unit-tested function |
| Display | `components/today.tsx` islands | **New:** a `TodaySaint` island, plus a "Saint of the day" sub-section on `/today` (anchor `#saint`) |
| Configuration | — | Three short lists in `content/today.ts`: `reflectionOrder` (profile slugs), `saintLinks` (about 20 verified link overrides, §5) and `saintPrayers` (profile → prayer id) |

**Size:**
- No new routes or global navigation.
- No per-date data: the island reads the calendar day already loaded for Today.
- No new fetches.

## 3. Proposed new profiles (13 profiles, 14 people)

Each profile follows the existing `Profile` shape and Phase 6B rules. In particular:
- status verified with the Dicastery for the Causes of Saints;
- no invented quotations, patronages or miracles;
- "what is known / what tradition adds" labelling.

| # | Profile | Why it's needed | Calendar (U.S.) | Care needed |
|---|---|---|---|---|
| 1 | **St Joseph** | Husband, father, worker; no profile exists | Mar 19 solemnity; May 1 optional memorial | Biblical; Gospel accounts paraphrased; later tradition labelled |
| 2 | **St Monica** | Mother and wife in a difficult marriage; persevering prayer | Aug 27 memorial | Pairs with the Augustine profile; sources: Augustine's *Confessions* |
| 3 | **St Elizabeth Ann Seton** | Wife, widowed mother of five, convert, first U.S.-born saint | Jan 4 memorial | — |
| 4 | **Sts Louis and Zélie Martin** (shared profile) | Married couple, parents, workers (a watchmaker and a lacemaker), bereaved parents | **Not** on the U.S. calendar (reflection list only). The Dicastery lists Jul 29 and Aug 28; the Jul 12 first proposed here was not confirmed as their memorial | Links the Thérèse profile; the deaths of children treated gently |
| 5 | **St Gianna Beretta Molla** | Physician, wife, mother; holiness in a profession | Apr 28; not on the U.S. calendar | Pastoral and medical-ethics wording for her pregnancy and death |
| 6 | **St Isidore the Farmer** | Farm labourer, married, prayer within work | May 15 optional memorial | Little documented history; tradition labelled |
| 7 | **St Juan Diego Cuauhtlatoatzin** | Indigenous layman; Our Lady of Guadalupe | Dec 9 optional memorial | Historicity debated; labelled. Links the Guadalupe material |
| 8 | **St Kateri Tekakwitha** | Young laywoman, convert, Indigenous North American | Jul 14 memorial | Colonial context; young-reader care |
| 9 | **St Martin de Porres** | Lay brother of mixed race; manual work, care for the sick and poor | Nov 3 optional memorial | Racism described plainly, without sensationalism |
| 10 | **St Josephine Bakhita** | Convert; survivor of enslavement; forgiveness | Feb 8 optional memorial | **Safeguarding review**: abuse and enslavement described without detail |
| 11 | **St Teresa Benedicta of the Cross (Edith Stein)** | Convert from Judaism; philosopher; martyred at Auschwitz | Aug 9 optional memorial | Holocaust and Jewish–Catholic sensitivity; martyrdom rules (§7.1 of the saints plan) |
| 12 | **St John Henry Newman** | Convert, scholar, pastor; Doctor of the Church (2025) | Oct 9 optional memorial | Verify the 2025 doctorate and the current calendar status |
| 13 | **Blessed Frédéric Ozanam** | Layman, husband, father, professor; founded the Society of St Vincent de Paul | Sep 8 (verify); not on the U.S. calendar | Always "Blessed" (checked by `check:saints`) |

**Alternates if one fails verification or review:**
- St Frances Xavier Cabrini (immigrants; Nov 13, U.S. memorial);
- Sts Joachim and Anne (grandparents; Jul 26; tradition only).

**Coverage after the additions (proposed):**
- 37 profiles covering 43 people.
- Married people or parents: 6 profiles (Joseph, Monica, Seton, the Martins, Molla, Ozanam), up from 1 (Thomas More).
- Workers and laypeople: Isidore, Martin de Porres, Juan Diego and Ozanam join Frassati, Acutis, Badano and More.
- Converts: Seton, Kateri, Bakhita, Stein and Newman join Augustine.

### 3.1 Saint prayers (only where verified)

Prayers are shown only where a text is **written by the saint**, published before 1930, and read on the scanned page. Research candidates, all unverified until checked:
- **Newman:** "God has created me to do Him some definite service…", from *Meditations and Devotions* (1893);
- **Thérèse:** her Act of Oblation, in the 1912 English translation of *Story of a Soul*;
- **Francis of Assisi:** the *Canticle of the Sun*, in a pre-1930 translation.

**Otherwise no prayer is shown.** In particular:
- no novenas;
- no templated "prayer to St X";
- no original prayer attributed to a saint.

## 4. Existing content reused (measured)

- 24 profiles: 10 young saints, 9 martyr profiles, 3 Doctors, plus modern, medieval and early-Church saints.
- 15 calendar links (`saintProfiles`).
- 7 saint collections; the Doctors list (38); 10 foundational topics.
- The resource registry. The 72 held recordings stay excluded.
- Calendar data for 2025–2031.
- The Prayer Companion (48 prayers).
- Search, Saved and crisis-search rules.

## 5. External biographies (proposed)

**Main link: Vatican News, "Saint of the day"** (`https://www.vaticannews.va/en/saints/MM/DD.html`), the Holy See's Dicastery for Communication:
- Authoritative, free, and organized by date.
- The link is **built from the date**, so no per-saint URL list has to be maintained.
- **Measured on 2026-11-29:** 185 of the 208 person celebrations on the U.S. calendar are named on the Vatican News page for the same date.
- The 23 misses include U.S.-only celebrations and date differences:
  - Marianne Cope, Katharine Drexel, Damien, Junípero Serra, Elizabeth of Portugal, Camillus (Jul 18 in the U.S.; Jul 14 at Vatican News), Seelos, Durocher, Cabrini, Miguel Pro;
  - a few that need checking by hand (for example Matthew, Bartholomew, Anthony, Sharbel; likely parsing misses).
- **Label:** "Read about the saints of this date at Vatican News". It describes the date page, so it stays accurate even when that page also lists other saints.

**Overrides (`saintLinks`, about 20 entries):**
- Used where Vatican News does not name the U.S. saint on that date.
- Each entry is one authoritative page: a Vatican canonization or beatification homily, the Dicastery, or the saint's religious order or national shrine.
- Each is verified by hand during implementation. Where none is found, the block shows the official name and celebration only. No unofficial "saint of the day" sites.

**Profiled saints:** the link goes to our own profile, which already lists its sources.

**Link maintenance:**
- The existing link check covers the about 20 overrides.
- The Vatican News pattern is re-checked once a year, alongside the yearly calendar update.

## 6. Daily selection rules (proposed; deterministic)

The rules apply in order to the day loaded from the calendar:

| # | When | Shown | Label |
|---|---|---|---|
| 1 | **Sundays, solemnities and feasts of the Lord, Ash Wednesday, Holy Week, the Sacred Paschal Triduum, the Easter and Christmas octaves** | No saint. One line: "Today the Church keeps the Lord's day / this holy day", with a link to Saints & Martyrs | — |
| 2 | The day's celebration or an optional memorial is a **saint**, including saints' solemnities and feasts (Joseph, John the Baptist, Peter and Paul, the Apostles, All Saints) | Each saint named (official calendar title and rank). Where we have a profile: the introduction (profile summary), one lesson, a prayer if one is verified, and a link to the profile. Otherwise: the external link (§5) | "Celebrated today: memorial" / "Optional memorial today" / feast / solemnity |
| 3 | The celebration is **Marian** or of the **angels** (for example Our Lady of Lourdes, the Guardian Angels) | The celebration and a link to the existing Mary or angels topic; no reflection saint | As in rule 2 |
| 4 | **Weekday with no saint celebration** | A profile from `reflectionOrder`. The index is the number of days since 1 January 2025, modulo the list length, so the same date always gives the same saint, everywhere | "**Saint for reflection** (not today's liturgical celebration)" |
| 5 | **No calendar data** (load failure, or a date outside 2025–2031) | Rule 4 only, with no claim about the day's celebration | As in rule 4 |

**Details:**
- **Reflection list:** the 37 profiles in a fixed, mixed order (so the same kind of saint doesn't come up several days in a row). About 940 free weekdays across 2025–2031 means each saint returns about every five weeks. Repeats are expected.
- **Leap day:** 29 February is simply a weekday under rules 2 and 4.
- **Provisional years:** they keep the calendar's existing "provisional" notice.
- **Several saints on one day:** shown as a short list, profiles first.
- **Martyr profiles:** shown with their reviewed summaries (Phase 6B §7.1); no methods of death. Maria Goretti is still deferred.
- **Midnight:** the block uses Today's shared date store, so it changes with the rest of the page.

**Tests:** rules 1 to 5, Sundays, the Triduum, Lent, Christmas octave, optional memorials with several saints, Marian days, a provisional year, missing data, 29 February, and determinism (the same date gives the same result).

## 7. Implementation (replaces DL4B batches B1 to B5)

**DL4B, a single content expansion:**
- 13 profiles, in the order of §3, each verified and recorded in `docs/evidence/saints.md`;
- `saintProfiles`, `reflectionOrder`, `saintLinks` and `saintPrayers`;
- any verified saint prayers;
- `check:saints` extended (new profiles, the Blessed rule, sources, safeguarding, no held items).

**DL4C, integration:**
- `lib/saint-of-the-day.ts` with unit tests;
- the `TodaySaint` island and the "Saint of the day" sub-section;
- the search alias;
- `check:today` extended (every calendar saint either has a profile or gets a link; reflection and official labels; rule 1 days show no saint);
- automated accessibility checks, light and dark, mobile and desktop.

**Unchanged:** the homepage Today card.

## 8. Estimates (revised)

| Item | Earlier plan | Revised |
|---|---|---|
| New writing | about 69,000 words (189 entries + 36 profiles + 40 reflection entries) | about 13,000 words (13 profiles × about 1,000) |
| New pages | about 49 | 13 (profiles only) |
| Static export | about +300 files, +4 MB | about +40 files, about +0.6 MB (estimate; 14,279 → about 14,320) |
| Search entries | about +230 (+35–40 KB gzip) | about +13 (about +3–4 KB gzip); can proceed before F2 |
| Development | 5 content batches + integration | 1 content session (2 if verification is slow) + 1 integration session |
| Maintenance | a 200-entry database (status changes, links, dates) | Yearly: re-verify the status of the 37 profiles, the calendar update (DL1) and the Vatican News pattern. Routine: the link check of about 20 overrides |

## 9. Review requirements that remain

To be added to `docs/review-packages.md` when the content exists.

| Area | What |
|---|---|
| Theology | The 13 new profiles' lessons; any saint prayer and its attribution; the selection rules (that no saint displaces the Lord's days, and that a reflection saint is never presented as the liturgy) |
| Church history | Isidore, Juan Diego, Kateri, Martin de Porres, Joseph (tradition); colonial contexts |
| Canonization status | All 37 profiles against the Dicastery before release; Ozanam stays "Blessed"; Newman's doctorate |
| Liturgy | The calendar labels in the block (rank, optional memorial, provisional) |
| Pastoral | Molla (pregnancy and death); the Martins (child loss); Monica (a difficult marriage) |
| Safeguarding (specialist) | Bakhita (enslavement and abuse); Kateri (young person); Edith Stein (Holocaust, martyrdom); existing young-martyr profiles shown on Today |
| Interfaith sensitivity | Edith Stein (Jewish–Catholic relations) |
| Copyright | Each prayer text (pre-1930 edition read on the page); quotations in the profiles; no images |
| Accessibility | The Saint of the day block (assistive-technology test) |
| Multimedia | Any recording added to a new profile (review level shown; none of the 72 held) |

The existing theological, historical, pastoral, copyright, safeguarding and accessibility requirements remain unchanged.

## 10. Decisions for the owner

1. Approve the 13 profiles, or swap in the alternates (Cabrini; Joachim and Anne).
2. Approve Vatican News date pages as the main external link, with about 20 verified overrides.
3. Collections: add the new profiles to the existing collections only (recommended), or also add one collection, "Holiness in everyday life" (married people, parents, workers).
4. Lessons on Today: show one lesson from the profile (the same text already published on profile pages, recommended), or show only the introduction until theological review.
5. Saint prayers: verify the three candidates in §3.1 (recommended), or show none in DL4.

## Appendix: DL4A measurements kept for reference

**Calendar (2025 to 2 December 2028, 1,432 verified dates):**
- 227 sanctoral celebrations: 208 persons, 15 Marian, 4 other.

**All 2,556 dates (2025–2031):**
- 1,063 days with a saint celebration;
- 550 Christ-centred days;
- 943 weekdays with no saint.

**Image-rights sampling:** Commons "public domain" labels on modern photographs are unreliable. DL4 stays text-only.

## Implementation record (2026-11-29)

**Owner decisions:**
- All 13 profiles approved.
- Vatican News is the primary external link, with verified overrides.
- Existing collections only.
- One lesson on Today, subject to review.
- The three saint prayers are deferred; the existing Prayer Companion is reused.
- The homepage is unchanged.
- No route or month pages.
- 37 profiles is the V1 ceiling.

**What was built:**
- **Profiles:** in `content/topics/saints.ts` (`everydayLife`), added to the existing collections:
  - Kateri in Young Saints;
  - Edith Stein in Martyrs;
  - Newman in Doctors;
  - the others in History or Modern.
- **Lists in `content/today.ts`:**
  - `saintProfiles` now has 26 calendar ids;
  - `todayHold`;
  - `reflectionOrder` (14 profiles);
  - `celebrationTopics`;
  - `notSaints`;
  - `saintLinks` (17 verified overrides);
  - `saintPrayers` (9 links to existing Prayer Companion sections).
- **Selection:** `lib/saint-of-the-day.ts`, with tests.
- **Display:** the `TodaySaint` island and the "Saint of the day" section in *Walking with God*. `TodaySeason` no longer lists saints.

**Refinements made while implementing:**
- **Held profiles:** young saints, martyrs, Molla, Monica and Bakhita are named and linked on their own feast days but never featured, and never chosen for reflection, until the specialist review they need (review items 7.7 and 8.8).
- **Rule 2:** saints' feasts within the Christmas octave (Stephen, John, the Holy Innocents) are shown as the day's celebration. Optional memorials on a day of the Lord are shown after a line saying that day comes first.
- **Rule 3:** All Saints points to *What is a saint?*.
- **Unverified links:** an override can be `null`, so the section shows the official celebration only. None is needed today.
- **External links:** 164 saints link to their Vatican News date page, each checked to name the saint. 17 use an override; 26 have profiles.

**Measured impact:** export +78 files and +3.64 MB; search +15.9 KB gzip. The search figure is above the estimate in §8 and is explained in the verification record. The homepage is unchanged.
