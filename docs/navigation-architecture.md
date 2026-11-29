# Navigation Architecture (2026-11-26)

Catholic Companion has five primary destinations (Home, Discover, Faith & Life, Live the Faith, Spiritual Warfare; Faith & Life added 2026-11-26 at `/life`). Search and Saved are utilities in the header on every page.

| Destination | Route | Notes |
|---|---|---|
| Home | `/` | The invitation: opening message, search, the eight questions, and three "Explore the Faith" cards. |
| Discover | `/explore` | Existing route, repurposed (was "Learn the Faith"). Its first card is the featured Journey to Catholicism (`/start`). |
| Live the Faith | `/live` | **The only new route.** No existing page grouped becoming Catholic, the Mass, the sacraments, prayer, and moral life. |
| Spiritual Warfare | `/category/spiritual-warfare` | Existing category route, now a landing page with four groups. |
| Search, Saved | `/search`, `/saved` | Unchanged. Header icons on phones; labeled links on desktop. |

Unchanged routes: every `/topic/*`, `/category/*`, `/apologetics`, `/apologetics/*`, `/start`, `/resources`, `/search`, `/saved`. No redirects were needed. Old `/explore#section` anchors still load `/explore` (the anchor no longer matches a section, so the page opens at the top).

**Desktop (1024px and up):** wordmark (links Home), Discover, Live the Faith, Spiritual Warfare (shield in soft-yellow accent), then Search and Saved.
**Below 1024px:** header has the wordmark plus Search and Saved icons; a bottom bar has Home, Discover, Life, Practice, Warfare (screen readers hear "Faith & Life", "Practice (Live the Faith)", and "Spiritual Warfare"). **From 1024px:** the header lists all five destinations as text links, with Search and Saved as icon buttons, so the row fits on one line.

**Active state:** a topic or category is marked under the destination its own category belongs to (below). Journey to Catholicism (`/start`, formerly "Where to begin") is marked under Discover (2026-11-26). Find a Parish (`/find-a-parish`, 2026-11-27) is marked under Live the Faith. Search and Saved mark no destination.

## Category mapping

| Category (topics) | Destination | Main path |
|---|---|---|
| beliefs (29) | Discover | Discover → What Catholics Believe (11 quick links) |
| church (12) | Discover | Discover → "The Church" quick link |
| mary-and-the-saints (7) | Discover | Discover → Mary / Saints quick links → back link to the category |
| bible (8) | Discover | Discover → The Bible & Sacred Tradition |
| history (7) | Discover | Discover → The Early Church & Church History |
| faith-and-reason (4) | Discover | Discover → Faith & Reason |
| objections (5) | Discover | Discover → Common Questions & Objections (`/apologetics`) |
| becoming-catholic (10) | Live the Faith | Essential Guides → Becoming Catholic |
| mass (51) | Live the Faith | Essential Guides → Understanding the Mass (and step by step) |
| sacraments (16) | Live the Faith | Grow → The Seven Sacraments; Confession is an Essential Guide |
| prayer (7) | Live the Faith | Essential Guides → How to Pray; Grow → Prayer & Devotion |
| morality (9) | Live the Faith | Grow → Living a Moral Life |
| church-year (7) | Live the Faith | Grow → The Catholic Calendar |
| catholic-life (3) | Live the Faith | Grow → Life as a Catholic |
| spiritual-warfare (10) | Spiritual Warfare | Four groups on the landing page |
| spiritual-life (0) | (none) | Empty category; its page still exists but, as before, is not linked. |

Other destinations: Common Questions & Objections (`/apologetics`, all 41 objections), tradition pages (`/apologetics/*`), Trusted Resources (`/resources`), and Where to begin (`/start`, three paths) are linked from Discover; the becoming and new-Catholic paths are also linked from Live the Faith.

Topics linked from more than one destination use their one canonical URL (for example `virtues`, `how-to-pray`, and `how-to-go-to-confession` appear on both Live the Faith and Spiritual Warfare).

## Reachability (built site, rendered links only, search and saved pages not followed)

- All 185 topics reachable from Home: 25 in one click, 79 in two, 81 in three; none deeper.
- All 15 non-empty categories, all 9 tradition pages, all 41 objections (38 topics), all 10 Spiritual Warfare topics, and all seven sacraments reachable.
- All 415 resource links appear on reachable pages.
- `/start`, `/resources`, `/apologetics`: two clicks from Home.

## User journeys (clicks counted from the home page, starting with the tab)

| Journey | Start | Each target |
|---|---|---|
| Curious non-Catholic: Jesus, God's existence, Mary and the saints, Scripture and Tradition, early Church, objections | Discover | 2 clicks each |
| Considering conversion: becoming Catholic, OCIA, finding a parish, the Mass, who can receive Communion | Live the Faith | 2 clicks each |
| New Catholic: Confession, the Rosary, Mass responses, virtues, holy days | Live the Faith | 2 clicks each |
| Struggling spiritually: temptation, capital sins, discernment, daily spiritual life, prayer, Confession, sacramentals | Spiritual Warfare | 2 clicks each |
| Returning user: Saved; Trusted Resources | Header; Discover | 1 click; 2 clicks |


## Find a Parish (2026-11-27)

One new route, `/find-a-parish`, with no new navigation tab. Entry points, one per page:
- **Homepage:** a single text link under "Explore the Faith".
- **Discover:** a chip on the Journey to Catholicism card.
- **Journey to Catholicism:** the "Need something today?" chip, which now opens the finder rather than the topic.
- **OCIA companion:** in "OCIA stages and terms".
- **Live the Faith:** a full-width card above "I'm in OCIA".
- **The topic "How do I find a parish?":** a card under the short answer.
- **Search:** an entry for "near me" phrasing.

The topic still answers "how do I find a parish". See `docs/find-a-parish-plan.md`.
