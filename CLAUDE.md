# Instructions for Claude (Catholic Companion)

Read `AGENTS.md` first (Next.js version notes).

## Git ownership (owner rule, non-negotiable)

The owner has exclusive control over Git. Never run a Git command that changes the index, the history, branches or
the working tree's recorded state:

- no `git add`, `git rm` (including `--cached`), `git mv`, `git restore --staged`, `git commit`, `git push`;
- no `git reset`, `git stash`, `git clean`, `git checkout`/`git switch` of branches, `git rebase`, `git merge`,
  `git cherry-pick`, `git tag`, or anything that rewrites history.

Read-only commands (`git status`, `git diff`, `git log`, `git show`) are fine. To move or delete a file, use ordinary
file operations; Git will show the change in the working tree for the owner to stage. At the end of each milestone,
give the owner the exact commands to run, and confirm that nothing is staged (`git diff --cached --name-only` is empty).

Deviation on record: during DL6B a file deletion was staged with `git rm --cached` and immediately unstaged; see
`docs/evidence/dl6b-bible-study.md` (process deviations). It must not recur.

## Working method

- Work is phase-gated: do only the milestone the owner has approved, and stop for approval at its end.
- Verify at each implementation checkpoint the owner names, not only at the end; report honestly if a step was combined.
- Never describe automated checks as qualified, human or ecclesiastical review.

## Product principle: people discovering the faith (owner, 2026-12-15)

Catholic Companion prioritizes people discovering Catholicism, participating in OCIA and newly entering the Church.
Design new experiences around their spiritual, intellectual, liturgical and practical needs while preserving the full
depth and functionality available to practicing Catholics and advanced learners. The application complements parish
formation, priests, sponsors and the sacramental life of the Church. It does not replace them. Our purpose is not merely
to teach Catholicism but to help people discover God's love, encounter Jesus Christ and grow in holiness throughout
their lives.

The OCIA Companion (`/start`, `content/ocia-companion.ts`) is the home of this principle. Its route and every earlier
anchor stay stable; `npm run check:ocia` guards them.

## Scripture translation standard (owner, 2026-12-14)

- **Quote Scripture from the Douay-Rheims Bible (Challoner revision, 1749–1752).** It is the default and only source for
  reproduced English Scripture. The verified source is the public-domain Project Gutenberg eBook #1581; its SHA-256 is
  recorded in `scripts/scripture/build-douay-rheims-fixture.mjs`.
- **Label every quotation with the modern reference first.** Use `(Exodus 12:14, Douay-Rheims)`. Where the
  Douay-Rheims numbers the verse differently, use `(Psalm 22:1; Psalm 21:2 in the Douay-Rheims)`. This applies to most
  Psalms, to 1–2 Samuel (1–2 Kings in the Douay-Rheims), to 1–2 Kings (3–4 Kings) and to some verse shifts. Copy the
  wording exactly, including the old spellings (Melchisedech, Sion). You may shorten a quotation or omit words with "…".
- **Link to the NABRE (bible.usccb.org) for reading.** Never reproduce NABRE wording or notes, or any other modern
  copyrighted translation, beyond what its owner permits.
- **Name the King James or another non-Catholic version only when the page compares translations.** That means
  comparative apologetics, textual or numbering comparison, or translation history. Always name it there.
- **Keep paraphrase visibly different from quotation.** Explanations in our own words carry no quotation marks.
  Church documents, the Fathers and other attributed texts keep the wording of the translation they cite.
- **Verify before finishing.** Run `npm run check:scripture-quotations`. It verifies every Douay-Rheims label word for
  word against `scripts/checks/data/douay-rheims.json`. When a new quotation cites a verse the fixture lacks, download
  pg1581.txt outside the repository and run `node scripts/scripture/build-douay-rheims-fixture.mjs <path>`. The full
  Bible text is never added to the repository or the app.

## Visual experience standard (owner, 2026-12-15)

Catholic Companion must not feel like a static textbook, encyclopedia or bibliography. It applies to every destination
(Home, Today, Learn, Defend, Pray, Live, Warfare, Parishes) and to all future work.

- **Choose the best presentation for each purpose.** Not every page needs to be interactive. Where it helps, use:
  - authentic sacred art, historical paintings and icons;
  - interactive timelines and selectable milestones;
  - relationship diagrams, and argument and evidence maps;
  - connected journeys, interactive directories and comparative panels;
  - multimedia cards and guided prayer.
- **Interaction must earn its place.** It has to improve understanding, discovery, navigation or participation. That
  means no decorative animation, no gamification, and nothing that hides essential information. Give useful defaults,
  clear selection states, accessible controls, stable links, and brief guidance where an interaction isn't obvious.
- **Images and media are authentic and verified.** Prefer appropriately licensed authentic artwork over generic
  AI-generated religious imagery. Verify attribution, reproduction rights and historical context, and distinguish an
  artistic depiction from historical documentation. Multimedia shows verified titles and creators, thumbnails where
  permitted, durations where known, direct links and its existing review classification.
- **Keep the visual identity.** Keep the typography, Marian blue, restrained gold, light and dark themes, Catholic
  symbolism and accessibility standards. Reuse the Explorer components and patterns. Build a new component only for a
  genuine recurring need. Add no new dependencies or competing styles, and avoid piling up cards, pills or nested
  panels.
- **Write for first-time users without losing depth.** Organize around what people want to do, keep theological
  accuracy and source integrity, and connect knowledge to prayer, worship and daily life. Keep mobile use,
  accessibility and performance excellent.
- **Preserve everything.** Never remove, diminish, consolidate or bury a feature, route, anchor, bookmark or content
  without explicit approval. Solve density problems by design.
- **Improve selectively.** Do not start an app-wide redesign because of this standard. Improve existing experiences
  where presentation or navigation is genuinely weak, prefer meaningful changes to cosmetic ones, and verify the
  rendered pages on desktop and mobile.
