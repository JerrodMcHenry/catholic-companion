# Navigation Architecture (updated 2026-12-19: The Holy Mass added)

Catholic Companion has nine primary destinations, the same on every screen size: **Home, Today, Mass, Learn, Defend,
Pray, Live, Spiritual Warfare and Parishes**. Parishes (Find a Parish) was added at the owner's request on 2026-12-14,
and The Holy Mass, after Today, on 2026-12-19 (The Holy Mass, Phase 2). NE1 first retired Today and Spiritual Warfare as tabs; after using it, the owner restored
both (2026-12-12) and set the rule that no destination or feature is removed, consolidated or diminished without their
explicit approval. Search and Saved are utilities in the header on every page. Evidence and measurements are in
`docs/evidence/ne1-navigation.md`; the planning audit is `docs/next-evolution-audit.md`.

| Destination | Route | Purpose |
|---|---|---|
| Home | `/` | Welcome, Scripture and search. Life's Greatest Questions (visible). The Daily Catholic Companion card. Find Your Catholic Community (the parish locator). Your Journey (Journey to Catholicism & OCIA, then Learn, Defend, Pray, Live) |
| Today | `/today` | The Daily Catholic Companion, unchanged from before NE1: the day's celebration, Mass readings, morning, daytime and evening prayer, the Rosary, the saint, the season and novenas, Sunday's Bible study, and living the faith. The Liturgical Calendar sits under it |
| Mass | `/mass` | The Holy Mass: first time at Mass, Follow the Mass (the guided Order of the 41 parts, with a "Go to a moment" index by liturgical section, Phase 4), understanding the Mass, Holy Communion, preparing for Mass, finding a Mass. All 53 Mass topics highlight it and return to it. `/category/mass` is its no-index compatibility alias |
| Learn | `/learn` | Journey to Catholicism & OCIA, Catholic Foundations, beliefs, Scripture & Tradition, the Mass & sacraments, Mary & the saints, Church history, Advanced Catholic Studies, Bible Study, Resources |
| Defend | `/apologetics` | All 41 objections (visible), common questions, biblical and historical foundations, faith & reason, other traditions and religions, apologetics resources |
| Pray | `/prayer` | The library of prayer: every prayer collection, novenas & devotions, Examination of Conscience, the Church's year, prayer in every season, spiritual protection. It links Today (a line under the title) but does not repeat its card: Today is the day, Pray is every prayer |
| Live | `/live` | Faith Through Every Season of Life (`/life`), the moral life & holiness, a link to Spiritual Warfare, Mass, Confession & parish, everyday Catholic life |
| Spiritual Warfare | `/category/spiritual-warfare` | Unchanged from before NE1, with its gold styling in the navigation; its page has no back link because it is a destination |
| Parishes | `/find-a-parish` | The existing parish locator, unchanged. A destination since 2026-12-14, so its page no longer has a back link to Live; Live still links it |

**Desktop (1024px and up):** wordmark (links Home), then the nine destinations as text links ("Warfare" since
2026-12-19, read out as "Spiritual Warfare"), then Search and Saved as icon buttons; one line from 1024px at the standard text size, wrapping with enlarged
text as before NE1. Hover underlines a destination's name; only the current destination has the filled pill. **Below 1024px:** wordmark with Search and Saved in the header; the nine destinations in a bottom
bar with icons and visible labels ("Warfare", read out as "Spiritual Warfare"). No tab is ever hidden, scrolled away,
truncated or shrunk. The bar has three states, chosen by container queries in rem, which follow the text size:
- **One row of nine** (31rem and wider): a fixed bar. From about 500px at the standard text size, and tablets.
- **Two rows of five** (17.25–31rem, the owner's choice, 2026-12-19): a fixed bar. Phones (320–430px) at the standard
  text size, or a wider screen with enlarged text. "Parishes" is the widest label.
- **In the page** (narrower than 17.25rem): when even two rows will not fit, for example a 320px phone at 125% text or a
  390px phone at 150%. A
  fixed bar would cover a third of the screen or more, so the same navigation is drawn under the header, wrapping as
  needed, and scrolls away with the page.

The navigation follows the header in the page at every width, so it is read and tabbed to in the same place. A spacer at
the end of the page keeps room for the fixed bar, and `scroll-padding-bottom` keeps scrolled-to and focused content
clear of it.

**Active state and back links:** `content/navigation.ts` is the single map.
- `routeDestination` gives each page route its destination.
- `categoryDestination` gives each topic category its destination.
- A topic belongs to its category's destination, which is also where the category page's back link returns.
- Search, Saved, Privacy and 404 highlight nothing.
- `npm run check:navigation` verifies all of this on the built pages.

| Destination | Routes | Categories |
|---|---|---|
| Today | `/today`, `/liturgical-calendar` | (none) |
| Learn | `/learn`, `/explore` (alias), `/start`, `/bible-study`, `/resources` | beliefs, Church, Bible, history, Mary & the saints, sacraments, Mass, becoming Catholic |
| Defend | `/apologetics/**` | objections, faith & reason |
| Pray | `/prayer/**`, `/novenas-and-devotions`, `/spiritual-journeys`, `/examination-of-conscience` | prayer, Church year |
| Live | `/live`, `/life` | morality, Catholic life, spiritual life, Faith & Life |
| Spiritual Warfare | `/category/spiritual-warfare` | spiritual warfare |
| Parishes | `/find-a-parish` | (none) |

**Preserved URLs:**
- Every route from before NE1 still exists.
- `/explore` (Discover until NE1) renders the Learn page, with its anchors `#start`, `#understand`, `#questions` and
  `#deeper`. It carries `noindex, follow` and needs no hosting redirect.
- Section anchors kept: `/#journey`, `/#questions`, `/#defend`, `/#seasons` (and `/#community` since 2026-12-14); `/apologetics#questions`, `#arguments`, `#traditions`, `#christians-title`; `/live#essentials`, `#grow`;
  `/prayer#g-…`; `/life#life-…`; and all of `/start`'s anchors.

**History:**
- 2026-11-26: Home, Discover, Faith & Life, Live the Faith, Spiritual Warfare.
- DL2: Today replaced Live the Faith as a tab.
- NE1 (2026-12-11): Today, Discover, Life and Warfare were retired as tabs, in favour of Learn, Defend, Pray and Live.
- 2026-12-12 (owner's correction): Today and Spiritual Warfare restored as destinations: Home, Today, Learn, Defend,
  Pray, Live, Warfare.
- 2026-12-19 (owner's decision, The Holy Mass Phase 2): Mass added after Today: Home, Today, Mass, Learn, Defend, Pray,
  Live, Warfare, Parishes. The header shows "Warfare"; the tab bar has two rows of five on phones.
