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
