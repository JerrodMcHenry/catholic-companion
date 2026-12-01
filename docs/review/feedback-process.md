# Review feedback and correction process (F4B, 2026-12-01)

A simple, document-based process for qualified human review. There is no dashboard, database or account. **AI-generated findings, including Claude's, are never recorded as a reviewer's approval.**

## 1. Before sending a package (owner)

1. Choose the package (`docs/review/packages/` or `docs/review/parish-review-package.md`) and confirm the reviewer's qualification against the package's "Package for" line.
2. Record the **content version**: the commit (`git rev-parse --short HEAD`) and its date. Tell the reviewer which version to look at. For a hosted preview, use the same version.
3. Note in `docs/review/tracker.md` the reviewer's **role code** (for example "C1, licensed clinician"; see §6), the date sent and the version.
4. Ask for the review in the package's "How to record your review" form. Email or a shared document is fine.

## 2. What the reviewer returns

The form at the end of every package asks for:
- **Identity and qualification:** name, the qualification relevant to this package, and any limits on what they can judge.
- **Scope:** the package, the item IDs covered (and any not covered), the content version and the date.
- **Item by item:**
  - the decision: Approved / Approved with corrections / Not approved / Needs discussion / Outside my competence;
  - the finding, with the passage quoted;
  - the required correction, with replacement text where possible;
  - any recommended improvement;
  - whether another specialist is needed;
  - whether re-review is needed after correction.
- **Limits of the approval.**

## 3. Recording the outcome (owner)

1. **Keep the reviewer's full reply, unchanged, in the owner's private storage, outside this repository** (§6). Quote it; do not paraphrase a decision.
2. **In the repository**, record only the non-sensitive outcome in `docs/review/outcomes/<date>-<package>-<role-code>.md` (create the folder when the first outcome arrives):
   - the role code and qualification category;
   - the date;
   - the scope (package and item IDs) and the content version;
   - each item's decision;
   - the required corrections (the replacement text, without personal or sensitive commentary);
   - the limits of the approval, referrals, and whether re-review is needed.
3. **Update the item's Status column** in `docs/review-packages.md`, the source of truth:
   - *Approved*;
   - *Approved with corrections (pending)*, then *(done)* once corrected;
   - *Not approved*;
   - *Needs discussion*;
   - *Referred to <specialist>*.

   Then run `npm run review:register` to regenerate the register and packages.
4. **Update `docs/review/tracker.md`:** review status, corrections required, follow-up, final disposition.
5. **Release blockers** in `docs/release-readiness.md` change only when every item they depend on has a recorded outcome. The owner closes them, never automatically.

## 4. Corrections

1. Each required correction becomes a small change against the item: the exact text, as written by the reviewer. Corrections are permitted under the feature freeze (`docs/feature-freeze.md`).
2. **After correcting:** run the full verification (`npm run typecheck`, `npm test`, `npm run build`, `npm run check`, `npm run review:register`), and record the commit that contains the correction next to the outcome.
3. **Re-review:**
   - required when the reviewer asked for it;
   - required when the correction changes meaning beyond the reviewer's exact wording;
   - required for any **safety-critical** item (crisis, safeguarding, scrupulosity, deliverance);
   - otherwise, the owner confirms that the correction matches the reviewer's text and records that.
4. **Referrals:** an item marked "needs another specialist" stays open until that specialist reviews it.

## 5. Rules

- A review covers only the items and version named. Nobody approves "the application".
- Content changed after a review, other than by that review's own corrections, needs re-review for the affected items.
- Automated checks (tests, check suites, accessibility tools) are recorded as automated evidence, never as qualified review.
- Reviewers are not contacted, and no review is requested, without the owner's decision. The owner controls all external communication.

## 6. Confidentiality (F5A)

**Never in this repository** (it may be shared or made public), unless the person consents and access is controlled:
- reviewers' names, contact details and correspondence;
- the full text of their replies;
- sensitive feedback, such as clinical case examples or personal or pastoral details.

**Where to keep them:** in the owner's private storage, for example a private folder or mailbox.

**In the repository:** a **role code** per reviewer (C1 clinician, S1 safeguarding, P1 priest, O1 OCIA director, L1 liturgist, K1 canonist, T1 theologian, H1 historian, F1 fairness reader, A1 academic, X1 accessibility, R1 rights or legal), plus non-sensitive decisions, the version reviewed, and correction records. A name may be added to a public acknowledgement only with the reviewer's written consent.

**Review previews:** invitations go only to the reviewer's own email address, which is held in the hosting provider's access policy (`docs/hosting-and-preview-plan.md`), not in the repository.
