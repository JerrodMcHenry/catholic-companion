# Catholic Companion

A simple, mobile-first guide to the Catholic faith: learn what the Church teaches, explore questions and objections, live the faith, and find trustworthy resources.

## Technology

- Next.js (App Router), React, TypeScript, Tailwind CSS
- Static, typed content. No database, backend API, accounts, or external services.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck  # next typegen && tsc --noEmit
npm run build      # static export to out/ (output: "export"); needs the parish data in public/parishes/
npm run export:verify  # Cloudflare Pages limits, _headers, parish data, internal links and anchors, search privacy
npm start          # serves out/ like Cloudflare Pages (clean URLs, 404.html, _headers) at http://localhost:3200
```

The site is a static export with no Next.js server in production (`docs/deployment-runbook.md`). `public/parishes/`
is not in Git; build it with `npm run parishes:build` before `npm run build` on a fresh clone.

Use `npm run typecheck` rather than `tsc` alone: the layout uses `LayoutProps`, a type Next.js generates into the gitignored `.next/types` folder.

## Tests and content checks

The unit tests and content checks run TypeScript directly, which needs **Node.js 22.18 or newer** (type stripping is built in). They need no dependencies beyond `npm install`, and nothing in this section depends on any local or temporary folder, so they work the same after a fresh clone.

```bash
npm test               # unit tests: search, citations, bookmarks, crisis detection, held recordings (source files)
npm run build          # needed first for the generated-file parts of the checks below
npm run check          # all fifteen content checks, in order:
npm run check:safety   #   search safety: crisis support levels, abuse or danger searches never lead to martyr, warfare or grief pages, and search privacy (no query in the address)
npm run check:held     #   held recordings absent from the registry, pages, collections, search, Saved items and generated files
npm run check:saints   #   Mary, Saints & Martyrs: names, shared-profile anchors, collections, statuses, Marian content, URLs
npm run check:learning #   Foundations, Discover, Journey to Catholicism and the OCIA Companion, objection labels, formation searches
npm run check:studies  #   Advanced Catholic Studies: lessons, sources, levels and links
npm run check:liturgy  #   the liturgical calendar against the USCCB calendars, provisional and regional days
npm run check:today    #   the Daily Catholic Companion and the homepage card
npm run check:prayer   #   Prayer Companion texts, sources, collections and the Rosary
npm run check:examination # Examination of Conscience content and privacy
npm run check:bible-study # Liturgical Bible Study selection and sources
npm run check:devotions   # novenas and devotions, and their dates
npm run check:journeys    # spiritual journeys and their dates
npm run check:scripture   # Scripture links (structural)
npm run check:navigation  # the seven destinations, reflow rules, preserved anchors and crisis notices on the built pages
npm run check:depth       # NE3: the teaching shown open, paragraph anchors and links into topics, Go deeper lessons, Scripture notes, Batch 0–1 corrections
npm run check:search-benchmark # the 107 queries of the 2026-12-19 acceptance audit: none may rank its page lower than accepted
npm run review:register   # regenerate docs/review (register, packages) from docs/review-packages.md
```

### Browser checks

`npm run check:browser` checks the rendered pages in a real browser. It is separate from `npm run check`, because it
needs Chrome or Chromium, and it is required before accepting work on the pages it covers. From a clean checkout:

```bash
npm install
npm run parishes:build   # once, on a fresh clone (public/parishes is not in Git)
npm run build            # the checks use the static export in out/
npm run check:browser    # about 8 minutes
CHROME_PATH="/path/to/chrome" npm run check:browser   # if Chrome or Chromium is not found
```

- **Requirements:** Node.js 22 or newer (it uses Node's built-in WebSocket) and Google Chrome or Chromium. It looks for
  them in the standard places on macOS, Windows and Linux (`google-chrome`, `chromium` on the PATH); set `CHROME_PATH`
  otherwise. It adds no dependencies: it drives the browser through the Chrome DevTools Protocol.
- **What it does:** serves `out/` with `scripts/export/serve.mjs` on a free local port, then runs its own headless
  browser twice, with JavaScript on and then off, each with a new temporary profile. It never uses your own browser or
  profile. When it finishes or is interrupted, it stops only what it started and deletes its temporary profiles. It
  writes no screenshots or other files to the repository.
- **What it covers:**
  - the nine destinations, in order, at eight widths from 320 to 1440px, light and dark, with enlarged text and the
    keyboard;
  - section navigation on phones: the sticky menus' "All" control (every section within two taps, the menu's height
    unchanged), wrapped anchor lists and selectors, the Explorers' mode and long-selector controls, and the family tree's
    arrows, at 320, 390 and 430px, tablet and desktop, light and dark, normal and 200% text, by keyboard, with reduced
    motion and without JavaScript; on short portrait and landscape screens, with the tab bar shown or hidden, every
    option of an open menu is reached by a real tap at its centre (never the bar) and by Tab;
  - the Today card at enlarged text: the season's work moves below the date and title when they would be cramped beside
    it, with no word split, its image, description and attribution kept, and nothing scrolling sideways;
  - the mobile tab bar hiding as the page scrolls down and returning as it scrolls up: small movements, touch, focus,
    the top and end of the page, links, history, anchors, restored positions, short pages, reduced motion, 200% text,
    desktop, and the bar staying without JavaScript;
  - The Holy Mass: `/mass` and its alias, the six sections, the moment index, the guided Order, direct links, history
    and reload, and the 41 part pages and their strips;
  - the First Time at Mass journey;
  - the Spiritual Warfare virtue chooser, Defend's experiences and comparisons, and the OCIA journey;
  - the shared pages: overflow, landmarks, unique ids, console and hydration errors, focus rings, 200% text and anchors;
  - page titles under enlarged text: on the destinations and pages with header artwork, no title word is split across
    lines unless it alone is wider than the column, at four normal widths, at 200% browser zoom (emulated by its effect
    on layout), with 200% page text and with a 32px default font, and the header artwork stays;
  - Find a Parish, with emulated locations (allowed, refused, unavailable, timed out, no churches nearby), the church data failing
    and then retried, the map failing, marker and list selection, the keyboard, and the map's attribution clear of its
    controls at phone widths. The map's third-party style is answered by a local stand-in, so nothing is sent to an
    outside service and no test depends on one. These check the app's behavior, not any parish's information;
  - everything above again without JavaScript.
- **Results:** it prints a count per suite and each failure with what it found. It exits 1 when a check fails, when
  `out/`, Node or the browser is missing, or when no checks ran. It reports inert no-JavaScript controls separately;
  they are never counted as passes.
- **Limits:** these are automated checks. They are not a screen-reader test or a qualified accessibility review.

Each check prints a line per failure and exits with status 1 if anything fails. The held list is `docs/evidence/held-recordings.json`; the Marian baseline is `docs/evidence/marian-snapshot.json`. `scripts/checks/register.mjs` only lets Node resolve the app's extensionless imports and the `@/` alias.

## Curriculum maintenance

`docs/master-curriculum.md` is the plan for every topic. After adding topics or changing priorities or batches:

```bash
node scripts/curriculum.mjs          # check the inventory and print the counts
node scripts/curriculum.mjs --write  # also regenerate the counts and batch tables and the ✓ marks
```

The check fails if a slug is listed twice, a P1 topic is in no batch (or two), a batched topic is not P1, or a ✓ mark does not match the topics in `content/topics`. Verification and review status for each topic is recorded in `docs/content-log.md`.
