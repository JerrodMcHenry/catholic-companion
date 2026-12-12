# Navigation Architecture (updated 2026-12-12, NE1 with the owner's correction)

Catholic Companion has seven primary destinations, the same on every screen size: **Home, Today, Learn, Defend, Pray,
Live and Spiritual Warfare**. NE1 first retired Today and Spiritual Warfare as tabs; after using it, the owner restored
both (2026-12-12) and set the rule that no destination or feature is removed, consolidated or diminished without their
explicit approval. Search and Saved are utilities in the header on every page. Evidence and measurements are in
`docs/evidence/ne1-navigation.md`; the planning audit is `docs/next-evolution-audit.md`.

| Destination | Route | Purpose |
|---|---|---|
| Home | `/` | Welcome and search. Your Journey (Journey to Catholicism & OCIA, then Learn, Defend, Pray, Live). The Daily Catholic Companion card. Life's Greatest Questions (visible). Find a Parish |
| Today | `/today` | The Daily Catholic Companion, unchanged from before NE1: the day's celebration, Mass readings, morning, daytime and evening prayer, the Rosary, the saint, the season and novenas, Sunday's Bible study, and living the faith. The Liturgical Calendar sits under it |
| Learn | `/learn` | Journey to Catholicism & OCIA, Catholic Foundations, beliefs, Scripture & Tradition, the Mass & sacraments, Mary & the saints, Church history, Advanced Catholic Studies, Bible Study, Resources |
| Defend | `/apologetics` | All 41 objections (visible), common questions, biblical and historical foundations, faith & reason, other traditions and religions, apologetics resources |
| Pray | `/prayer` | The library of prayer: every prayer collection, novenas & devotions, Examination of Conscience, the Church's year, prayer in every season, spiritual protection. It links Today (a line under the title) but does not repeat its card: Today is the day, Pray is every prayer |
| Live | `/live` | Faith Through Every Season of Life (`/life`), the moral life & holiness, a link to Spiritual Warfare, Mass, Confession & parish, everyday Catholic life |
| Spiritual Warfare | `/category/spiritual-warfare` | Unchanged from before NE1, with its gold styling in the navigation; its page has no back link because it is a destination |

**Desktop (1024px and up):** wordmark (links Home), then the seven destinations as text links ("Spiritual Warfare" in
full), then Search and Saved as icon buttons; one line from 1024px at the standard text size, wrapping with enlarged
text as before NE1. **Below 1024px:** wordmark with Search and Saved in the header; the seven destinations in a bottom
bar with icons and visible labels ("Warfare", read out as "Spiritual Warfare"). No tab is ever hidden, scrolled away,
truncated or shrunk. The bar has three states, chosen by container queries in rem, which follow the text size:
- **One row** (22.25rem and wider): a fixed bar. Every phone from about 356px at the standard text size.
- **Two rows of four and three** (12.75–22.25rem): a fixed bar. For example 320px at the standard text size, or a phone
  with text at 125–150%.
- **In the page** (narrower than 12.75rem): when even two rows will not fit, for example a 390px phone at 200% text. A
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
| Live | `/live`, `/life`, `/find-a-parish` | morality, Catholic life, spiritual life, Faith & Life |
| Spiritual Warfare | `/category/spiritual-warfare` | spiritual warfare |

**Preserved URLs:**
- Every route from before NE1 still exists.
- `/explore` (Discover until NE1) renders the Learn page, with its anchors `#start`, `#understand`, `#questions` and
  `#deeper`. It carries `noindex, follow` and needs no hosting redirect.
- Section anchors kept: `/#defend`, `/#seasons`; `/apologetics#questions`, `#arguments`, `#traditions`, `#christians-title`; `/live#essentials`, `#grow`;
  `/prayer#g-…`; `/life#life-…`; and all of `/start`'s anchors.

**History:**
- 2026-11-26: Home, Discover, Faith & Life, Live the Faith, Spiritual Warfare.
- DL2: Today replaced Live the Faith as a tab.
- NE1 (2026-12-11): Today, Discover, Life and Warfare were retired as tabs, in favour of Learn, Defend, Pray and Live.
- 2026-12-12 (owner's correction): Today and Spiritual Warfare restored as destinations: Home, Today, Learn, Defend,
  Pray, Live, Warfare.
