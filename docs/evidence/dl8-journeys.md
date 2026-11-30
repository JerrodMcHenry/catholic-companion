# DL8 evidence: Seasonal Spiritual Journeys (2026-11-30)

**Route:** `/spiritual-journeys`, prerendered and `noindex` while in development.

**Content:**
- `content/journeys.ts`: seven journeys;
- `lib/journeys.ts`: which journey a calendar day belongs to;
- `components/journeys.tsx`: "Now", the journey panels and Today's line.

**Check:** `npm run check:journeys` (3,116 checks).

Everything below comes from automated checks and a scripted headless-Chrome audit. **No theological, pastoral, liturgical or human accessibility review has taken place.**

## DL7 closeout (done first)

1. **Excluded novenas:** the notes on Mary, Undoer of Knots, and Our Lady of Perpetual Help were removed from the hub and from `content/devotions.ts`. They are now recorded only in `docs/evidence/dl7-devotions-sources.md`, as **research limitations** ("this research did not find or verify …"), not as claims that no authoritative version exists. `check:devotions` confirms that neither name appears on the page.
2. **Traditional dates and transferred celebrations:** `lib/devotions.ts` now reports, from the calendar, when a fixed novena's celebration is moved or not kept that year. The hub states it beside the dates (for example, 2028: "This year the Church celebrates it on Monday, March 20, 2028; the novena keeps its traditional dates"). This is tested in `lib/devotions.test.ts` and checked every year in `check:devotions` (489 checks).

## 1. Audit of existing content (checkpoint 1)

| Area | Reused |
|---|---|
| Liturgical calendar | Season, subdivision, celebration, obligation and penance of each day (`public/liturgy`); `obligationLine`, `penanceLine`, `StatusNotice` and the notes on obligations, penance and the regional Ascension (`NOTES`) |
| Today with Christ | `useToday` and `useDay` (shared date store; updates at midnight) |
| Prayer Companion | Angelus and Regina Caeli, Rosary, Divine Mercy, Stations, Eucharist and Adoration, Scripture, Liturgy of the Hours, morning, through-the-day and evening prayer, seasons of life, Come, Holy Spirit |
| Liturgical Bible Study | 67 study links (each Sunday or celebration, by year where the readings change) and "This Sunday's Bible study" |
| Novenas and Devotions | Christmas, St. Joseph, Divine Mercy and Holy Spirit novenas; Stations, Seven Sorrows, Rosary, Sacred Heart, Adoration, Holy Souls and Divine Mercy |
| Examination of Conscience | Advent and Lent; scrupulosity help (`#peace`) |
| Topics | `advent`, `lent`, `holy-week`, `easter-vigil`, `liturgical-year`, `fasting-and-abstinence` (with the verified age, health and dispensation guidance), `incarnation`, `mother-of-god`, `who-is-mary`, `joseph-husband-of-mary`, `baptism`, `confirmation`, `confession`, `how-to-go-to-confession`, `why-did-jesus-die`, `was-jesus-crucified` (no collective blame, CCC 597; *Nostra Aetate* 4), `resurrection`, `heaven`, `what-is-grace`, `who-is-the-holy-spirit`, `what-is-the-church`, `virtues`, `daily-spiritual-life`, `what-is-catholic-social-teaching`, `discovering-your-vocation`, `why-go-to-mass-on-sunday`, `what-is-the-eucharist`, `raising-children-in-faith`, `purgatory` |
| Saints and Martyrs | Linked from Ordinary Time (category page); St. Joseph and Mary topics |

**Gaps found, and not filled by new pages:**
- There are no topic pages for Christmas, Epiphany, the Ascension or Pentecost. These journeys use the Incarnation, Mother of God, Baptism, Holy Spirit and Confirmation topics, the Catechism (CCC 525–528, 535–537, 731–732, 1830–1832) and the celebrations' own Bible studies.
- New topics are a possible later decision for the owner.

**Not created:** new prayers, Bible studies, saint profiles, daily reflections, courses, assignments, checklists, progress or storage.

## 2. The journeys

Each journey includes:
- how the Church classifies the time;
- an explanation and its significance, with Catechism references;
- Scripture (USCCB NABRE chapter links) and Sunday or celebration studies;
- prayers, novenas and devotions;
- topics and sacramental guidance;
- invitations, each labelled Obligation, Optional practice, Popular custom or Suggestion;
- one to three optional questions;
- guidance for particular days ("moments", matched by the calendar's celebration id or subdivision).

| Journey | Selected (calendar) | Notes |
|---|---|---|
| Advent | `season` advent | Candle names (hope, peace, joy, love) labelled "a popular custom, not part of the liturgy"; Gaudete; Immaculate Conception; late Advent (from December 17) with the Christmas Novena |
| Christmas | `season` christmas | "The Church keeps Christmas as a season … after the civil holiday is over"; Holy Family, Mary Mother of God, Epiphany, Baptism of the Lord |
| Ordinary Time | `season` ordinary | No weekly journeys; links every Sunday study (Browse) and This Sunday; Trinity, Corpus Christi, Sacred Heart, All Saints and All Souls, Christ the King |
| Lent | `season` lent, before Palm Sunday | Obligations linked to the verified fasting topic ("Ages, health and other exceptions apply"); annual Confession and Easter Communion (CCC 2042); health and scrupulosity notice |
| Holy Week and the Paschal Triduum | `subdivision` holy-week or `season` triduum | Classification: Holy Week is the end of Lent until Holy Thursday evening; the Triduum is its own time. Jewish–Catholic notice (CCC 597–598); Triduum liturgies described as not holy days of obligation |
| Easter | `season` easter, outside the Pentecost days | Octave, Divine Mercy Sunday, Ascension (regional practice stated); Easter Communion |
| Pentecost | The Holy Spirit novena days (`lib/devotions.ts`, from the calendar's Pentecost) and Pentecost Sunday | Classification: "Not a separate season: Pentecost Sunday concludes Easter Time" |

**Original writing:** about 1,520 words in `content/journeys.ts` (counted by the check), plus short page text. Labelled on the page: "written for Catholic Companion and have not yet had theological review".

**Facts checked against the Church's documents:**
- **Season boundaries:** Universal Norms on the Liturgical Year 19, 22, 24, 28, 33, as quoted in existing topics.
- **Catechism references** (each page already mapped in the app): 524; 525–528; 535–537; 540; 597–598; 638–655; 731–732; 849; 1163–1173; 1168–1169; 1434–1438; 1830–1832; 2013; 2042.
- **Wording corrected during the work:** the Easter octave "celebrated as solemnities of the Lord" (not "as one feast"); Christmas Time "from Evening Prayer on Christmas Eve".

## 3. Seasonal selection (no independent calendar logic)

`journeyFor(day, year)` reads only the calendar day's `season`, `subdivision` and celebration id, and, for Pentecost, the Holy Spirit novena dates from `lib/devotions.ts`, which come from the calendar's Pentecost.

**Checked on every date from 2025 to 2031 (2,556 dates):**

| Journey | Dates |
|---|---|
| Advent | 172 |
| Christmas | 124 |
| Ordinary Time | 1,588 |
| Lent | 273 |
| Holy Week and Triduum | 49 |
| Easter | 280 |
| Pentecost | 70 |

**Fixed points:**
- Palm Sunday begins Holy Week.
- Easter Sunday begins Easter.
- Pentecost Sunday is in the Pentecost journey.
- The Baptism of the Lord ends Christmas.

**Regional Ascension:**
- Ascension Thursday (some provinces) stays in the Easter journey.
- The novena begins on Friday.
- The Ascension Sunday (most provinces) falls in the Pentecost journey.
- The hub shows the calendar's regional note and the Ascension guidance on both days.

## 4. Verification by checkpoint (what was run)

| # | Checkpoint | Checks run | Result |
|---|---|---|---|
| 1 | Audit and definitions | `check:journeys` sections 1–3; typecheck | 3,086/3,086 |
| 2 | Hub and seasonal selection | Typecheck, lint, build; browser audit of 23 pinned dates, the hash link, axe in 4 views (with journeys closed and open), 200% text, keyboard, payloads | All dates correct, 0 console errors. Fixed: a lower-cased theme ("christ"), a heading-level skip (summary titles are now `h3`), and Ascension guidance missing on the regional Sunday (guidance is now looked up across journeys). |
| 3 | Today, calendar, search and Saved | `check:journeys` section 4; the full `npm run check`; `npm test`; lint, typecheck, build; Today on the 23 dates | 3,116/3,116; all suites pass; 89 tests |
| 4 | Final regression and export | All suites, 93 unit tests, lint, typecheck, build, static export, browser audit, and timing by page observer | Below |

**Combined steps:** at checkpoint 2 the full `npm run check` and `npm test` were not run. They were run at checkpoints 3 and 4.

## 5. Accessibility (automated)

| View | axe (WCAG 2.2 AA, journeys closed and open) | Targets under 44 px | Overflow at 200% | Heading skips |
|---|---|---|---|---|
| Hub 390 light / dark | 0 / 0 | 0 | 0 | 0 |
| Hub 1280 light / dark | 0 / 0 | 0 | 0 | 0 |
| Today 390 and 1280, light and dark | 0 in all 4 | — | — | — |

**Native disclosures:** each journey is a `<details>` with an `h3` in its summary. The current journey opens itself; a `#journey-…` link opens and scrolls to its journey; the others stay closed.

**Keyboard:** Tab reaches each summary with a visible focus ring, and Enter opens it.

**States:**
- Loading: "Finding today in the Church's year…".
- Calendar unavailable: a message, the USCCB link and Try again.
- Unsupported year (2032): a message; every journey can still be browsed.
- Provisional year (2030): the calendar's status notice and "Expected:" obligations.

Testing with VoiceOver, TalkBack and real zoom is review item 12.10.

**Screenshots** (session scratchpad, not committed):
- `journeys-390-light.jpg`, `journeys-390-dark.jpg`, `journeys-1280-light.jpg`, `journeys-1280-dark.jpg`;
- `today-journey-390-light.png`, `today-journey-390-dark.png`.

## 6. Performance and hosting

**Cold loads** on a 390 px mobile viewport, with the cache disabled and the CPU slowed 4×; Chrome network emulation, 4 runs each. "Now shown" was measured by a MutationObserver installed before the page loads; the audit's polling loop, used at first, over-reported it by about 1 s.

| Profile | First contentful paint | "Now" shown | Novenas hub, same method |
|---|---|---|---|
| Slow 4G | 648–652 ms | 1.97–2.14 s | 1.95 s |
| 3G | 1.18–1.20 s | 4.06–4.08 s | 4.06 s |

**What the hub transfers:** HTML 26.5 KB; scripts 183 KB (shared); data is only the calendar year (21.6 KB, shared with Today).

**Static export,** compared with DL7 built the same way:

| Measure | DL7 | DL8 | Change |
|---|---|---|---|
| Files | 14,387 | 14,394 | +7 (6 route files plus 1 script chunk); 72.0% of 20,000 |
| Bytes | 166,278,312 | 166,931,123 | +0.65 MB |
| Homepage HTML and scripts (gzip) | 24,044 and 188,510 | 24,039 and 188,510 | Content identical (only the stylesheet file name and build id differ) |
| `/today` HTML and scripts (gzip) | 18,200 and 192,822 | 18,229 and 195,594 | +29 B and +2.8 KB (the journey line, from the shared journeys module) |
| `search.html` (gzip) | 502,919 | 503,117 | +0.2 KB (one entry) |
| `/spiritual-journeys` (gzip) | — | HTML 26,232; scripts 189,958 (shared) | New |

No F2 work was done.
