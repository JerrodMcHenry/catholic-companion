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
npm run build
```

Use `npm run typecheck` rather than `tsc` alone: the layout uses `LayoutProps`, a type Next.js generates into the gitignored `.next/types` folder.

## Tests and content checks

The unit tests and content checks run TypeScript directly, which needs **Node.js 22.18 or newer** (type stripping is built in). They need no dependencies beyond `npm install`, and nothing in this section depends on any local or temporary folder, so they work the same after a fresh clone.

```bash
npm test               # unit tests: search, citations, bookmarks, crisis detection, held recordings (source files)
npm run build          # needed first for the generated-file parts of the checks below
npm run check          # all four content checks, in order:
npm run check:safety   #   search safety: crisis notice, and abuse or danger searches never lead to martyr, warfare or grief pages
npm run check:held     #   held recordings absent from the registry, pages, collections, search, Saved items and generated files
npm run check:saints   #   Mary, Saints & Martyrs: names and spellings, shared-profile anchors, collections, statuses, Marian content, URLs
npm run check:learning #   Educational Paths: Foundations links, legacy /start#stage-n anchors, Discover card, no unfinished Advanced lessons
```

Each check prints a line per failure and exits with status 1 if anything fails. The held list is `docs/evidence/held-recordings.json`; the Marian baseline is `docs/evidence/marian-snapshot.json`. `scripts/checks/register.mjs` only lets Node resolve the app's extensionless imports and the `@/` alias.

## Curriculum maintenance

`docs/master-curriculum.md` is the plan for every topic. After adding topics or changing priorities or batches:

```bash
node scripts/curriculum.mjs          # check the inventory and print the counts
node scripts/curriculum.mjs --write  # also regenerate the counts and batch tables and the ✓ marks
```

The check fails if a slug is listed twice, a P1 topic is in no batch (or two), a batched topic is not P1, or a ✓ mark does not match the topics in `content/topics`. Verification and review status for each topic is recorded in `docs/content-log.md`.
