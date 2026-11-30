# Design System: Readability (2026-11-27)

Approved direction (2026-11-27): the hybrid. Cormorant Garamond for display type, Inter for everything people read at length or operate, on Concept A's neutral palette. Readability takes precedence over decoration. Tokens live in `app/globals.css`; components use the semantic names below, so dark mode only swaps values.

## Typography

Two families, both self-hosted by `next/font` (Latin subset):
- **Cormorant Garamond**, weights 600 and 700 only, so the hairline strokes of lighter weights never appear.
- **Inter** (variable).

**Cormorant Garamond** is used only for:
- the wordmark;
- the homepage headline and the homepage message about God's love;
- the featured Scripture quotation;
- page titles and major section headings.

**Inter** is used for everything else:
- article body text;
- navigation, search and buttons;
- question cards and card headings (including Journey stage names and Faith & Life group names);
- citations, resources and supporting explanations;
- all functional interface elements.

| Role | Utility | Family | Size (phone / ≥640px) | Weight | Line height |
|---|---|---|---|---|---|
| Wordmark | `type-wordmark` | Cormorant | 24 / 26px | 700 | 1.1 |
| Homepage headline | `type-display` | Cormorant | 48 / 64px | 700 | 1.05 |
| Homepage message | `type-lead` | Cormorant | 26 / 30px | 600 | 1.3 |
| Featured Scripture | `type-scripture` | Cormorant | 24 / 28px | 600 | 1.3 |
| Page title (h1) | `type-h1` | Cormorant | 40 / 48px | 700 | 1.1 |
| Major section (h2) | `type-h2` | Cormorant | 30 / 36px | 700 | 1.15 |
| Card and group heading (h3) | `type-h3` | Inter | 20px | 600 | 1.3 |
| Question card answer title | — | Inter | 24px | 600 | 1.25 |
| Article summary | — | Inter | 19 / 20px | 400 | 1.65 |
| Article body ("Learn more", homepage answers) | — | Inter | 18px | 400 | 1.7 |
| Interface text | — | Inter | 17 / 18px | 400–500 | 1.5 |
| Descriptions, captions, chips | — | Inter | 16px minimum | 400–500 | 1.375–1.5 |
| Uppercase labels | — | Inter | 13px | 600 | — |
| Footer copyright notice | — | Inter | 14px | 400 | 1.625 |

- Cormorant sizes are larger than Inter equivalents because its letters are smaller at the same point size.
- No italics, no weights below 400, no tight tracking on body text.
- Headings use `text-wrap: balance`.
- Topic articles are 44rem wide, about 70–75 characters per line at 18px.
- **Fonts on first load:** Inter 48.4KB plus Cormorant 37.8KB (one file covers both weights), 86.2KB in total. The Inter-only build loaded 48.4KB; the original design loaded both files plus a 500-weight Cormorant file on pages that used it.

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | #FAFAF9 | #121417 | Background (warm off-white / near-black) |
| `card` | #FFFFFF | #1C2128 | Cards, panels, inputs |
| `tint` | #F4F3F0 | #232A32 | Hover, quiet panels, selected tab |
| `line` | #E2E0DB | #313A45 | Borders and dividers |
| `ink` | #171A20 | #F5F5F5 | Headings and reading text |
| `ink-soft` | #48515D | #BFC7D1 | Secondary text |
| `accent` | #2B5679 | #A9CBE8 | Marian blue: links, icons, buttons, focus ring |
| `accent-strong` | #1F4462 | #C9DEF0 | Button hover |
| `well` | #EBF2F8 | #24303D | Faint Marian blue behind icons |
| `feature` | #FFF3C4 | #27241A | Soft-yellow featured surfaces (Spiritual Warfare, the first Journey starting point, the grief group, crisis notices) |
| `feature-ink` | #2B5679 | #FFF0B3 | Icons and small accents on featured surfaces (never headings) |

- Headings are never yellow.
- Chips and links on featured surfaces use Marian blue.
- Inline links are underlined, not marked by color alone.
- Chips and cards are marked by their border and shape.

## Measured contrast

The audit script (re-run after the hybrid typography) walks every visible text element on 19 pages, in light and dark mode, with all expandable sections open. It resolves the real background behind each element. Result: 32 distinct text/background pairs, 0 below WCAG AA.

| Pair | Light | Dark |
|---|---|---|
| Reading text on page | 16.7 | 16.9 |
| Reading text on cards | 17.4 | 14.8 |
| Reading text on tint | 15.7 | 13.3 |
| Reading text on yellow feature | 15.7 | 14.2 |
| Secondary text on page | 7.7 | 10.8 |
| Secondary text on cards | 8.0 | 9.5 |
| Secondary text on tint | 7.3 | 8.5 |
| Secondary text on yellow feature | 7.2 | 9.1 |
| Marian blue on page | 7.42 | 10.9 |
| Marian blue on cards | 7.8 | 9.6 |
| Marian blue on tint | 6.98 | 8.6 |
| Marian blue on icon well | 6.86 | 7.9 |
| Yellow accent on dark feature | — | 13.6 |

- **AAA (7:1) or better:** all reading and secondary text in both themes, and Marian blue links on the page and on cards.
- **Just under AAA (6.86–6.98:1, still AA):** light-mode Marian blue on the tint, the icon wells and the yellow surface. It is used there only for icons, stage numbers, chip labels on hover, the selected tab, and the 988 crisis link, which is bold and underlined.

## Layout

- Cards are 56px minimum height (was 64), with 12px vertical padding.
- Icons sit in 40px tiles (was 48) with 24px glyphs.
- Guide cards have 16px padding.
- Touch targets stay at 44px or more.
- Expandable sections use a bordered row, a semibold Marian-blue label, a chevron, a hover tint, and a divider above the opened content.
- The header wraps onto a second row at very large text sizes, so Search and Saved stay reachable.


## Find a Parish (2026-11-27)

**Type and colour:**
- Page title in Cormorant (`type-h1`); results heading in Cormorant (`type-h2`); everything else in Inter.
- Primary action ("Use my current location") in Marian blue.
- The data notice on the soft-yellow surface.
- Result cards on `card`, with a 32 px Marian-blue number badge.

**Map markers:**
- Numbered 32 px Marian-blue circles with a card-coloured ring.
- The selected marker grows to 40 px and turns soft yellow.
- The user's position is a blue dot, shown only after location is shared.

**Map controls and gestures:**
- MapLibre's controls use the palette: card background, inverted icons in dark mode, 44 px buttons.
- Attribution in 13 px Inter.
- OpenFreeMap Positron (light) and Dark styles.
- Cooperative gestures, so the map never traps page scrolling.

**Layout:**
- Desktop: the list on the left and a sticky 36 rem map on the right.
- Phones: a compact 13 rem map above the list (the list comes first in the DOM for keyboard order).
- The list works alone if the map fails.


## Today with Christ and navigation (DL2, 2026-11-29)

**Navigation:**
- Mobile: Home · Today · Discover · Life · Warfare. Desktop: Home · Today · Discover · Faith & Life · Spiritual Warfare.
- Today (a sun icon) replaces Live the Faith ("Practice"). `/live` stays, linked from Today and the homepage.
- Today is marked current on `/today`, `/liturgical-calendar`, `/live`, Find a Parish, and the Mass, sacraments and becoming-Catholic pages.
- **Header at large text sizes:** the desktop navigation and the Search and Saved utilities wrap onto further lines instead of overflowing (200% text at 1280 px: from 313 px of overflow to 0). Labels, targets and focus are unchanged.

**Homepage card:**
- Right below the hero and search. On `card`, a Cormorant h2 "Today with Christ", the date in secondary text, then the celebration (20 px Inter, semibold), season with a colour swatch, and the cycle.
- Three pill links (Mass readings, Morning prayer, Liturgical calendar) and one Marian-blue primary button, "Open Today with Christ".
- A reserved height keeps the layout steady while the day loads.

**`/today`:**
- A card with the day: celebration in Cormorant h2, rank, colour in words with a swatch, season, cycle, status line, obligation and penance with a disclosure.
- Then four Cormorant h2 parts: Morning with God, Walking with God, Evening with God, This Week's Bible Study. Their cards are the existing topic and resource cards.
- A closing Live the Faith guide card.
- Provisional and unresolved notices use the soft-yellow feature surface, as on the calendar page.


## Prayer Companion (DL3, 2026-11-29)

**Prayer cards:**
- On `card`, with an Inter 20 px semibold title and an optional "when" line in secondary text.
- The prayer itself in 19 px Inter at 1.75 line height, with no italics, so it is comfortable to read while praying.
- ℣ and ℟ in Marian blue, announced as "Leader" and "All".
- A thin divider, then the source in 15 px secondary text. Original prayers say "Written for Catholic Companion: not a traditional or official text of the Church."

**Collection pages:**
- Cormorant h1 and h2 section titles, with "On this page" chips (44 px).
- Steps as a numbered list with Marian-blue numerals.
- Mysteries and stations as cards with Scripture links; stations from tradition are labelled in words.
- "About these texts" gives each source once.
- The crisis notice (soft yellow) appears on Prayer in Every Season of Life.
- The calendar-aware note sits in a `tint` box.
- No decorative images and no new tokens.

## Saint of the day (DL4, 2026-11-29)

The section is an `h3` in *Walking with God* on `/today` (anchor `#saint`). It uses the same card, chip and eyebrow styles as Today. Each saint is a card with:
- an eyebrow label: "Celebrated today: memorial/feast/solemnity", "Optional memorial today" or "Saint for reflection";
- the calendar's official title as an `h4`;
- for featured profiles, the first sentence of the summary and "For today:" with the opening of the first lesson;
- chip links to the profile and, where listed, a Prayer Companion section.

**Other cases:**
- **Saints without a profile:** one underlined external link that opens in a new tab.
- **The Lord's days:** one plain sentence.

There is no new colour, icon or image. The homepage card does not change.


## Examination of Conscience (DL5, 2026-11-30)

**The page:** one long page with an in-page chip menu.

**Examinations:**
- PDFs use the existing PDF guide card. Its eyebrow reads "PDF · 1 page · USCCB" and the button reads "Open PDF guide".
- Web examinations use the standard external card. Its eyebrow reads "Web page · publisher".
- Each examination group shows "For:" with its audience.

**Daily Examen:** five numbered steps, in cards on the page and as a plain numbered list inside a card on Today ("Look back with God").

**Not used:** form controls of any kind (enforced).

**Saved:** a new "Guides" group for saved pages.

## Liturgical Bible Study (DL6C, 2026-11-30)

**The page:** one hub with an in-page chip menu.

**This Sunday:** a card with the date, celebration, season, year and calendar status. A "Which readings?" radio group appears only when there is a real choice; each option is a 44 px row.

**Browse:** two native selects (season, year), a count in a `role=status` line, and study buttons in a two-column grid on desktop. The open study is marked with `aria-current` and the accent border.

**Study:** a card with an eyebrow (season and year), an `h3` title that receives focus, and six numbered `h4` steps. The step numbers are decorative (`aria-hidden`).
- Reading links are chips.
- Matched commentary and videos are bordered cards with an eyebrow ("Reflection on these readings", "Video on these readings") and a "not reviewed" line.

**Errors:** a card with the USCCB readings calendar link and a Try again button.

**Not used:** text inputs, forms or storage (enforced).

## Novenas and Devotions (DL7, 2026-11-30)

**The page:** one hub with an in-page chip menu.

**Now:** a feature-colored card for each novena under way ("Today is day N of …"), a "Next" line, and this year's dates in a `<details>` disclosure, as a table with a caption.

**Novenas:** cards with a `dl` (Why pray it, When, How to begin), the publisher's text (the PDF guide card, or a web card with "Web page · publisher"), related chips and a "The Church's guidance" line. Private revelation appears as a bordered note.

**Devotions and seasons:** cards with gold eyebrow labels "In the liturgy" and "Custom", kept apart.

**Today:** one chip ("Day N of the …"), only during a novena, and a plain link.

**Not used:** form fields, storage, counters or progress (enforced).

## Seasonal Spiritual Journeys (DL8, 2026-11-30)

**The page:** one hub, with an in-page chip menu (Now plus the seven journeys).

**Now:** a card with the date, season, celebration, the calendar's obligation and penance lines with their notes, and the regional note; "Your journey now" with an accent button; feature-colored "Today" and "This Sunday" guidance.

**Journeys:** each is a `<details>` card with an `h3` title in the summary and a "Now" badge when current. Inside, gold eyebrow labels (Scripture and Sunday Bible studies, Prayer, Novenas and devotions, Understanding the season, The sacraments, Living the season, Questions to reflect on (optional)). Studies that vary by year are links "Year A · Year B · Year C".

**Invitations:** each carries a pill: "Obligation" (accent) or "Optional practice", "Popular custom" or "Suggestion" (feature).

**Today:** one chip in "This season" ("Spiritual journey: Lent").

**Not used:** checklists, progress, form fields or storage (enforced).

## DL9 corrections (2026-11-30)

- **`GuideCard`:** the text column has `min-w-0 break-words`, so long titles wrap at large text sizes instead of pushing the arrow off-screen.
- **Calendar day details:** the `dl` uses a container query (`@container` / `@md:grid-cols-…`), so it has two columns only when its own box is at least 28rem wide.
- **Regional days:** the celebration is named as "A or B, depending on your province" wherever one title is shown.

## F3B refinements (2026-11-30)

- **Start here:** Discover's single highlighted card (feature style) is "New here? Start here" → Foundations. The other cards are plain.
- **In-page menus:** Today uses the same chip menu as other hubs, in one sideways-scrolling row on phones (`overflow-x-auto`, wrapping from `sm`). `SectionTitle` has `scroll-mt-6`.
- **Reading measure:** `.measure` on a page root caps `p`, `li`, `dd` and `blockquote` at 70ch.
- **Secondary detail:** native `<details>` inside cards (rounded, bordered, `min-h-11` summary in accent).
- **Search support line:** `CrisisNotice variant="subject"` (feature colors, `aside` labelled "Support"), shown above the results.
