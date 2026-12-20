# Catholic Companion: Release Readiness (V1 audit, 2026-11-27)

This audit was performed with AI assistance against the actual source code, production builds, an isolated static
export, and current official provider documentation.
- **Verified** means measured or tested in this session.
- **Assumption** means stated by documentation or inferred but not tested.
- **Human review** means a qualified person must still do it.

No human theological, pastoral, clinical, safeguarding, legal or assistive-technology review has occurred.
Automated checks do not establish complete security, accessibility or doctrinal accuracy.

## Phase 8: consolidated release inventory (authoritative, 2026-11-29)

**What this section is:** the current, actionable form of this document. It follows the owner's Phase 8 brief, "Final Editorial Review and Release Readiness", which is the authoritative definition of Phase 8. Where the dated sections below differ, this section prevails; the issue register further down is kept as history.

**Freeze (preserved):**
- 225 topics, 263 pages, 24 saint profiles covering 29 people.
- 365 visible recordings and 64 held; 41 objections, 41 Mass parts, 7 sacraments, 9 tradition pages, 4 printable guides.
- Journey and OCIA, Faith & Life, Spiritual Warfare, Find a Parish, Search and Saved.

### Readiness by stage

| Stage | Verdict | Conditions |
|---|---|---|
| **Internal development** | **Ready** | All checks pass (see "Phase 8 checks") |
| **Controlled private beta** (10–15 invited adults) | **Ready with conditions** | Meet entry criteria E1–E7 in `docs/beta-testing-plan.md`: static deploy behind access control with no payment method, `noindex`, privacy notice, safeguarding sign-off of the safety search and young-martyr pages (or those sections left out of the tasks), and testers told that content is unreviewed |
| **Public release** | **Not ready** | Every P0 below must be closed, above all the qualified reviews (P0-1, P0-2) and the permissions (P0-3) |

### P0: release blockers

| # | Item | Owner or reviewer | Required action | Acceptance criteria | Status |
|---|---|---|---|---|---|
| P0-1 | Theological, pastoral, liturgical, canonical, OCIA and historical review | Packages 1–6 (`docs/review-packages.md`) | Review every P0 item; apply corrections | Named, dated sign-off of each P0 item; corrections logged | **Not started** |
| P0-2 | Mental-health and safeguarding review | Packages 7 and 8 | Review crisis detection and filtering, Faith & Life, the young-martyr pages and the abuse guidance; decide on hotlines (D7) | Written sign-off; hotline decision | **Not started** |
| P0-3 | Permissions | Package 10; owner (sends inquiries) | Resolve rows 1, 2, 4, 5, 6, 7, 8 and 14 of the Phase 8 reconciliation in `docs/permissions-inventory.md` (drafts A–D ready) | Written outcomes, or the material removed | **Not started**: no inquiry sent |
| P0-4 | Privacy notice | Owner and developer | Finalize the draft in §9 with host details; link it from the footer; decide D3 (sensitive queries in the address bar) | Published; D3 implemented or disclosed | Draft ready; revised to the implemented behavior in F5B (`docs/privacy-notice-draft.md`); implemented as `/privacy` and linked from the footer in F5C (local build only; to be checked against the live Cloudflare cookies after upload). **Open** |
| P0-5 | Human accessibility testing | Owner and testers | Beta task T10 plus §20 A–C on iPhone, Android, Chrome and Safari with VoiceOver or TalkBack | Blocking issues fixed | **Not started**: automated checks only (see below) |
| P0-6 | Hosting without financial exposure | Owner | Create the free host account (Cloudflare Pages; Access for the beta) with no payment method; HTTPS; `_headers` with the §8 security headers; adopt `output: "export"` (D1) | Account verified free; headers verified in the browser | **Not started** (no account). F5B: static export (D1) and `_headers` implemented and verified locally; owner steps in `docs/deployment-runbook.md` |
| P0-7 | Parish dataset in deployment | Developer, after D4 | The deploy produces `/parishes/manifest.json` and cells; a failed refresh keeps the last-known-good data | Verified once in the real pipeline | Not started |
| P0-8 | Safety search regression | Safeguarding professional (package 8, item 8.1) | Sign off the Phase 8 behavior | Written sign-off | **Technically resolved; awaiting sign-off.** Original 16/16; extended 70/70 |
| P0-9 | Multimedia priority-A review before public recommendation | Package reviewers and owner (Phase 8 queue in `docs/evidence/multimedia.md`) | Watch or read the transcripts of the 25 homepage recordings, then the rest of queue tier B as listed | Each tier-B recording kept (Level 2 or 3) or removed | **Not started** |
| P0-10 | Links that refuse automated checks | Owner (a browser) | Open the 62 links listed in `docs/evidence/multimedia.md`, Phase 8 (usccb.org, Word on Fire, bulldogCatholic and others) | Each opens correctly, or is fixed | **Closed by the owner on 2026-11-29, for link availability only.** Evidence: `docs/evidence/p0-10-link-reconciliation.md` (all 553 Phase 8 non-YouTube links open). This does not imply content review, permissions clearance or academic approval. Links must still be checked periodically (§18) |

### P1: important before public release

| # | Item | Owner | Action | Acceptance | Status |
|---|---|---|---|---|---|
| P1-1 | Domain metadata (canonical, Open Graph, sitemap, robots) | Developer | Add once the domain is chosen | Validated | Not started |
| P1-2 | Place search (D2) | Owner | Keep location-only (recommended) or build the GeoNames index | Decision recorded | Open |
| P1-3 | Sensitive queries in the address bar (D3) | Owner | Decide: crisis queries only (recommended) or all searches | Implemented or disclosed | **Open.** Owner decided all searches (F5B); implemented and verified locally (search page, Home, Faith & Life; `check:safety` 7/7, `export:verify`, browser). **Still unresolved (F5C):** (1) verification on the deployed site (runbook §6 item 4); (2) a residual case, now disclosed on `/privacy`: an older or hand-made link containing `?q=` sends the words to the host in the request, and may be recorded in browser history, before the page strips them; (3) the owner's closing review |
| P1-4 | OCIA ritual and U.S. Missal verification | Liturgist (package 4) | Check against the ritual books | Signed off | Not started |
| P1-5 | Guided usability sessions | Owner | Beta tasks T1–T9 | Findings logged; blockers fixed | Not started |
| P1-6 | Upstream OpenStreetMap corrections | Someone with an OSM account | Report known parish errors | Reported | Not started |
| P1-7 | Search readiness on slow networks | Owner decision, then developer | Choose an option in "Performance" below; brotli hosting alone already helps | Measured improvement, with 303/303 search and the safety suites unchanged | **Improved in F2 (2026-11-30):** two-stage static index, owner-approved. Results: slow 4G 4.5 → 3.0 s; 3G 9.0 → 6.5 s (simulated). Final results identical; safety 70/70. The owner's targets of under 2 s / 4 s are not met for results; see `docs/f2-performance-proposal.md` §6. Real-device check pending (P0-5) |
| P1-8 | Held recordings | Packages 1, 7 and 9 | Review the 72 held recordings (64 at Phase 8; 72 since E2) by their stated conditions; restore only those approved | Each decided | Not started |
| P1-9 | Fairness review by members of other traditions | Package 6.7 | Readers from the traditions concerned | Signed off | Not started |

### P2: optional or post-launch

- Lockfile-only `typescript-eslint` 8.74.0 update (development-only advisory; compatible, verified in a copy).
- MapLibre development files copied into the build output (deploy size only).
- CSP `'unsafe-inline'`.
- Prefetch weight on Discover and Faith & Life.
- Journey page length on phones.
- "Faith & Life" duplicate title.
- Historical counts in older documents.
- `muhammad-and-the-quran` and `finding-a-parish` have no recordings.
- Optional Mass Times Trust inquiry.

### Daily Catholic Companion (DL1–DL9): consolidated status, blockers and roadmap (2026-11-30)

**Inventory after DL9:**
- **Pages:** 538.
- **Topics:** 242 (205 teaching topics and 37 saint profiles covering 43 people).
- **Advanced Catholic Studies:** 216 lessons in 17 subjects; 10 Foundations units.
- **Liturgical Bible Study:** 194 studies.
- **Prayer:** 48 prayers in 14 collections; 8 novenas; 12 devotions; 7 seasonal journeys.
- **Calendar:** 2025–2031 (2025–2028 verified against the USCCB, 2029–2031 provisional).
- **Media:** 72 held recordings.
- **Static export:** 14,418 files (167.8 MB).

Evidence: `docs/evidence/dl9-integration.md`.

**Release blockers added or confirmed by DL1–DL9.** These are all P0 unless marked; none is closed by automated checks.

| Area | Blocker | Review item |
|---|---|---|
| Theology | Every original text: prayers (DL3), examination guidance (DL5), 194 studies' framing (DL6B), devotions (DL7), journeys (DL8) and the 4 DL9 topics | 2.12–2.18 (package 2) |
| Pastoral | First Confession and scrupulosity guidance; group use of the studies; life-circumstance devotions; journey invitations | 1.10–1.13 |
| Liturgy | Calendar transcription and the provisional years 2029–2031 (4.6); Saint of the Day rules (4.8); reading-set identity and the **5 Lectionary-table sets (L83, L85–L88), pending the printed Lectionary** (4.10); novena timing (4.11); journey boundaries and obligation lines (4.12); the DL9 topics and the regional Ascension wording (4.13); OCIA and Missal (P1-4) | 4.6–4.13 |
| Canon law | Saint statuses and dates (5.6); obligation notes | 5.x |
| Jewish–Catholic sensitivity | Passion studies (6.9) and the Holy Week journey notice (6.10), with a Catholic–Jewish relations reader | 6.9–6.10 |
| Clinical | Saints who suffered (7.7), examination anxiety (7.8), grief studies (7.9), devotions (7.10), Lent (7.11) | 7.7–7.11 |
| Safeguarding | Young and martyr profiles (8.8); **the youth examinations held** (8.9; not linked, searchable or savable); devotions' safety lines (8.10) | 8.8–8.10 |
| Copyright | Examinations linked (10.14); Hahn, Barron and the *Catena* (10.15: the Oxford translation matched by phrase; reviewer confirmation pending); novena texts linked (10.16); no NABRE, Lectionary or ICEL text reproduced | 10.14–10.16 |
| Accessibility | Human and assistive-technology testing of every Daily feature (automated checks only) | 12.4–12.10; P0-5 |
| Media | 72 held recordings stay excluded; multimedia tier review (P0-9) | P1-8; P0-9 |

**Must be reviewed, restricted or excluded before an invite-only beta:**
- safeguarding sign-off of the safety search (P0-8) and of the young and martyr pages, or those pages kept out of the beta;
- the youth examinations stay held;
- the 72 held recordings stay excluded;
- the 5 Lectionary-table sets keep their "confirmation pending" label;
- years 2029–2031 keep "Expected:" and the provisional notice.

**Before public release:** every item above.

**Recommended feature freeze (from DL9).** No new features or content collections. Exceptions only for:
- verified errors;
- safety and safeguarding requirements;
- release blockers;
- changes the owner approves.

**F2 status (2026-11-30):** completed and awaiting the owner's approval. Search index delivery, Today's island code and the shared calendar hooks were optimized, and the parish cells were kept at 0.5° by the owner's decision. Static export: 14,420 files, 161.4 MB. Details: `docs/f2-performance-proposal.md` §6.

**F3A status (2026-11-30):** the usability, navigation and accessibility audit is complete and awaiting the owner's approval of the F3B scope (`docs/evidence/f3a-usability-audit.md`). It adds one search-safety item for the clinical reviewer: a visible crisis line for searches that mention suicide (audit P0-1, with P0-2). No application change was made in F3A.

**F3B status (2026-11-30):** the approved refinements are complete and awaiting the owner's approval (`docs/evidence/f3b-refinements.md`). They cover beginner wayfinding, F1-06, the Today menu, reading width, novena cards, search corrections, the two-level crisis support (provisional, review item 7.12; audit P0-1 stays open), parish messages, the map error, and the F1-13 Scripture link check (`npm run check:scripture`). Export: 14,420 files, 161.6 MB.

**F4A status (2026-11-30):** review and permissions preparation is complete and awaiting the owner's approval. Prepared: the consolidated register (166 review items and 19 release blockers, prioritized by risk: 25 Critical; 26 items block a private beta and 108 block public release), ten reviewer-ready packages, the owner tracker, a proposed gating matrix (`docs/review/`), and the permissions reconciliation with drafts A–F (`docs/permissions-inventory.md`). **No review has taken place, nothing has been sent, and no blocker is closed.**

**F3C update (2026-11-30):** item 7.14 (Faith & Life prompts that route emotional distress) was added to the clinical package, so the register now holds 167 items: 26 Critical; 27 block a private beta and 109 block public release. No prompt, destination or safety behavior was changed.

**F3C status (2026-11-30, Checkpoint 5 complete; awaiting the owner's approval):** user-experience refinement of Home, Today, Discover, Faith & Life and the Rosary is complete (`docs/evidence/f3c-ux-audit.md`). Technical checks are clean: lint, typecheck, 103/103 unit tests, all 13 check suites, the build (540 routes), the static export (14,420 files, 162.0 MB) and automated accessibility (56 page views across 14 pages, light and dark, phone and desktop, clean; the regional Ascension heading issue fixed). The register adds 1.14 (the Rosary steps and the guided recordings) and 12.12 (human accessibility testing of the F3C changes): 169 items. **This is technical readiness only.** No theological, pastoral, clinical, liturgical, legal or human accessibility review has taken place; the eight guided Rosary recordings are source-verified, not content-reviewed; every P0 and P1 blocker above remains open.

**F3D status (2026-12-01, Checkpoint 5 complete; awaiting the owner's approval; proposed feature-freeze baseline):**
- **Done:** mission alignment, the homepage, the Daily Catholic Companion rename, the OCIA Companion (7 areas, 43 subjects), apologetics integration and the approved curriculum gaps (6 new topics).
- **Technical results:**
  - lint and typecheck clean; 103 of 103 unit tests; all 13 check suites pass;
  - 546 routes; a 14,457-file, 165.8 MB static export within hosting limits;
  - axe clean on 80 page views (20 pages);
  - all 67 dynamic Bible Study anchors verified in the browser;
  - a Daily Catholic Companion layout-shift defect fixed (CLS 0.27 → 0.004 on a slow phone);
  - search corrections made for grief, the church building and *Why become Catholic?*.
- **The register now holds 176 items:** new items include 2.19 *Why become Catholic?* (P0), 3.8 the OCIA rites (P0), 7.14 Faith & Life routing (P0-beta), 1.15, 2.20, 4.14, 3.6, 3.7 and 12.12.
- **Technical readiness only.** No theological, pastoral, clinical, liturgical, canonical, legal or human accessibility review has taken place; every P0 and P1 blocker remains open. Evidence: `docs/evidence/f3d-checkpoint1.md` (Checkpoint 5).

**F3D final closeout and feature freeze (2026-12-01; awaiting the owner's approval):**
- **Crisis detection:** now covers first-person wishes not to be alive ("I wish I had died" and similar), with positive and negative regression cases. Keyword limits are documented, and **unresolved crisis-support concerns are private-beta blockers**.
- **Search:** "Why do Catholics pray to Mary?" leads to the explanation.
- **Documentation:** `docs/master-curriculum.md` is reconciled with the app.
- **Freeze:** the baseline is in `docs/feature-freeze.md`; feature development is frozen.
- **Unchanged:** no blocker was closed or downgraded.

**F4B status (2026-12-01; qualified-review execution plan, awaiting the owner's approval):**
- **Plan:** 13 review workstreams, reviewer qualifications, estimates and a sequence (`docs/review/README.md`).
- **First parish review:** a proposed package for an OCIA director and a parish priest (`docs/review/parish-review-package.md`).
- **Process:** feedback and correction (`docs/review/feedback-process.md`).
- **Package forms** now record the content version, the scope, the limits of approval, referrals and re-review.
- **Beta scope:** a proposed minimal private-beta scope (`docs/review/gating-matrix.md` §H).
- **No reviewer has been contacted**, no review has taken place, and no item or blocker was closed or downgraded.

**F5A status (2026-12-01; hosting and reviewer-preview planning, awaiting the owner's approval):**
- **Release stages:** reviewer preview, private beta and public release are defined, with their gates (`docs/hosting-and-preview-plan.md`).
- **Recommended hosting:** Cloudflare Pages Free with Access (one-time PIN), deployed by Direct Upload, because `public/parishes/` is not in Git. Expected cost: $0, plus an optional domain. Limits were checked on 2026-12-01; the export uses 72% of the 20,000-file cap.
- **Privacy:** the data flows are documented, and the privacy notice draft now discloses the host and Access processing (`docs/privacy-notice-draft.md`).
- **Review-process corrections:**
  - 7.13 raised to P0-beta (28 items now block a beta; 112 block public release);
  - labels and disclaimers never replace reviews or permissions;
  - reviewer identities and correspondence are kept outside the repository (role codes only).
- **Unchanged:** nothing deployed, no account created, and P0-4 and P0-6 remain open.

**F5B status (2026-12-01; secure hosting preparation, local only, awaiting the owner's approval):**
- **D1:** static export (`output: "export"`). `npm run build` writes `out/`: 546 routes, 14,458 files (72.3% of the Pages Free limit), 165.8 MB, largest file 2.57 MB.
- **D2:** `public/_headers` (CSP, HSTS, nosniff, frame protection, Referrer-Policy, Permissions-Policy, COOP, caching). Verified locally with no CSP violations (`docs/hosting-and-preview-plan.md` §8).
- **D3:** search words are kept out of the address, history, storage and requests, for all searches. There are regression checks in `check:safety` and `export:verify`.
- **New tools:**
  - `export:verify`: limits, headers, parish data, 13,437 internal links and 2,366 anchors, search privacy;
  - `npm start`: a Pages-like local server;
  - `scripts/export/check-access.mjs`: the unauthorized-access check for the deployment.
- **Owner runbook:** `docs/deployment-runbook.md`. The privacy notice draft is revised.
- **Unchanged:** nothing deployed, and no account created. P0-4, P0-6 and P1-3 remain open.

**F5C status (2026-12-01; Cloudflare setup, Checkpoints 1–3; the application is not uploaded):**
- **Account:** the Cloudflare account exists, with Workers & Pages Free and Zero Trust Free ($0, 50 seats; team `mute-violet-a165`). **No payment method was requested or added.**
- **Project:** Pages project `catholic-companion`, created with `wrangler pages project create --force` (see the runbook §2). It holds only two placeholder pages.
- **Access:** one application covering `catholic-companion.pages.dev` and `*.catholic-companion.pages.dev`, allowing only the owner's email, by one-time PIN, with 24-hour sessions.
- **Verified:**
  - 132 of 132 unauthenticated requests were blocked across production, both deployment addresses and a branch alias;
  - unknown hashes, branches and `www.` were blocked;
  - the owner's sign-in worked;
  - the user-level session revoke signed the owner out. The application-level "Revoke existing tokens" did **not** end the browser's access (runbook §9).
- **P0-6 remains open** until the application itself is deployed and verified.

**F5C Checkpoint 4 (local only; not uploaded):**
- **Footer:** an "About this version" notice on every page, and a Privacy link. Wording as revised by the owner at Checkpoint 5: an independent project currently undergoing qualified review; an evaluation version available to invited reviewers; not an official publication of, or endorsed by, the Catholic Church; designed to complement parish instruction, the guidance of clergy and spiritual directors, and professional care.
- **Privacy page:** the new `/privacy` (547 routes).
- **Permissions:** assessment for the reviewer deployment in `docs/permissions-inventory.md` (F5C). The Sheen scan links are recommended for correction, and rows 4, 6, 8, 9 and 10 need the owner's acceptance. Nothing is closed.
- **Checks:** lint, type check, 106 tests, 13 check suites, build, `export:verify` and the browser checks all pass.

**F5C Checkpoint 5: corrections and deployment readiness (2026-12-01; local only; not uploaded):**

*Corrections (owner's conditional approval of Checkpoint 4):*
- **Footer notice:** the owner's revised wording, in the same place and style. It is on all 544 pages.
- **`/privacy`:**
  - Precise coordinates are distinguished from the approximate area that parish-data and map-tile requests reveal.
    The map is centred on the user's area at up to zoom 14, so OpenFreeMap can infer a location within a few
    kilometres.
  - It says that we keep no analytics or application logs, while Cloudflare and OpenFreeMap keep their own records.
  - The `CF_Authorization` cookie (this site; the session length, now 24 hours) is separated from Cloudflare's own
    sign-in session on `cloudflareaccess.com`.
  - The link statement is verified:
    - `Referrer-Policy: strict-origin-when-cross-origin` (in `_headers` and the page metadata);
    - 7,160 of 7,161 external links in `out/` carry `rel="noreferrer"`, and the remaining one, the USCCB readings
      calendar, sends at most the origin;
    - other sites may collect information independently.
  - It discloses the P1-3 residual case of old `?q=` links.
- **Permissions** (`docs/evidence/f5c-permissions-corrections.md`): 204 edits in 29 content files.
  - **Changed:**
    - uncertain LEV, canon-law (CLSA), contemporary-author, Sheen and Ripperger quotations are now attributed
      paraphrases, with every reference and citation link kept;
    - quotations that the Catechism itself carries now quote the Catechism's text, checked word for word on
      vatican.va;
    - the Act of Contrition now uses the 1885 Baltimore Catechism text;
    - the three Sheen scan links now point to WorldCat.
  - **Not changed:** no lesson, topic, author or resource was removed, and every row remains open.
  - **New finding:** about 98 short Scripture phrases in the Bible Study themes appear to use Lectionary/NABRE
    wording. This needs an owner decision.

*Regression (after the corrections):*
- lint 0; type check 0; 106/106 tests; build 547/547.
- All 13 check suites pass:
  - safety 75/75, levels 18/18, privacy 7/7;
  - held 0 problems in 18,495 generated files;
  - saints 1,098/1,098.
- `docs/evidence/marian-snapshot.json` was updated with exactly the same eight logged edits, because the
  preservation check compares the Marian topics to it.
- `export:verify` passes: 14,464 files (72.3%), 168.2 MB, 13,995 links.
- The browser run passes 76 checks, apart from the two known test artifacts.

*Readiness by stage* (`docs/hosting-and-preview-plan.md` and `docs/review/gating-matrix.md`). Nothing below closes
a blocker.

| Stage | What it is | Must be done first | Open blockers that apply |
|---|---|---|---|
| **0. Owner-only technical deployment** | The real `out/` uploaded behind Access, with only the owner's address allowed, to verify headers, cookies, requests and Access on the real files | Owner's separate approval of the upload; the second-address Access tests (runbook §4b); a clean committed tree; step 0 of the runbook in full | None of the content blockers, because no third party can see it. P0-6 stays open until §6 and §7 pass on it |
| **A. Qualified-reviewer access** | Named reviewers added to the Access list, with their packages | Stage 0 verified (runbook §6 items 1–4, §7); `/privacy` corrected if live cookies or requests differ (P0-4); owner decisions on the Bible Study phrases and the saints' "In their own words" items; the copyright reviewer's view on showing the remaining short quotations to a closed group (hosting plan §6 item 8); reviewer instructions and tracker ready; the owner's approval of each invitation | P0-4 (live check), P0-6 (verified hosting); P0-3 open, with Stage A exposure judged by the owner after advice. P0-1 and P0-2 are what reviewers carry out; they do not block their access |
| **B. Private beta** | Invited testers, who are not reviewers | Everything for Stage A, plus gating matrix §H "Reviewed before anyone has access" (including 7.12–7.14 and P0-8) with corrections done; any restrictions implemented as removal from the build; the beta welcome message; the 30-day session only after the revocation tests pass | P0-1 and P0-2 (at least the §A beta-blocking items), P0-3 (the owner's decision after advice), P0-8 sign-off, P0-9 (tier A), P0-5 (human accessibility testing, as planned in the beta tasks), P1-3 closure, P1-8 for any restored recordings |
| **C. Public launch** | Open to everyone | Every release blocker and public-blocking register item resolved, with written outcomes | All 19 release blockers (P0 and P1), including P0-3 in full (permissions resolved or material removed), P0-7 (parish data in the real pipeline), P1-1 (domain metadata), legal review of the privacy notice |

**Remaining for the Stage 0 decision:** the owner runs the second-address Access tests (runbook §4b) and then
approves, or does not approve, the upload.

**F5C Checkpoint 6: final targeted corrections (2026-12-01; local only; not uploaded):**

- **Bible Study:** 92 edits turn the quoted Lectionary/NABRE phrases, and a few close unquoted echoes, into original
  paraphrases. Reading sets, references and links are unchanged, and `public/bible-study/*.json` was regenerated.
- **Saints' sayings:**
  - 6 sayings whose English came from recent Vatican texts are now attributed paraphrases in the profiles;
  - 5 now use our own translation of the public-domain French or Latin original, with the original given;
  - Polycarp, Perpetua and Newman are unchanged (public domain);
  - the same Augustine line on three other pages was aligned.
- **Review:** the new paraphrases are added to the existing packages as items 2.21–2.23 and 10.17, and the register
  is regenerated (176 → 180 items). This is not review: no qualified person has seen them.
- **Marian snapshot:** verified field by field against the pre-F5C version (commit 37a8140). Five fields differ;
  replaying the eight logged, authorized Checkpoint 4 edits reproduces the current file exactly, and each changed
  field matches `content/topics/mary-and-saints.ts` word for word. Nothing changed in this round.
- **The two browser-script quirks are not application defects.** A separate check passes 8/8 against the export,
  and the original suite is unchanged:
  - `/does-not-exist`: Chrome logs "Failed to load resource … 404" for any page served with status 404. The
    document is meant to return 404 (Cloudflare Pages behavior). The custom page renders with the notice and a link
    home; all 33 of its assets load; and an existing page logs nothing.
  - **Saved:** the script clicks the first `button[aria-label^="Save"]`. On `/topic/what-is-prayer` that is the
    Compendium resource card, not the topic (the topic's own button has visible text, not an aria-label). Saved
    lists the Compendium correctly. Clicking the topic's own button saves and lists "What is prayer?", and it
    survives a reload.
- **Regression:**
  - lint 0, type check 0, 106/106 tests, build 547/547;
  - all 13 check suites pass (safety 75/75, levels 18/18, privacy 7/7, held 0 problems, saints 1,098/1,098, Bible
    Study 6,425/6,425);
  - `export:verify` passes: 14,464 files (72.3%), 168.2 MB, 13,995 links;
  - the notice is on 544/544 pages;
  - browser: 76 ✓, plus the 2 explained above.
- **Effect on the stage table above:** the owner's decisions on the Bible Study phrases and the saints' sayings are
  now made and carried out. Stage A still needs the copyright reviewer's view (item 10.17 and hosting plan §6
  item 8). Stage 0 now depends only on the second-address Access tests and the owner's upload approval.

**F5C final: simplified deployment (owner's decision, 2026-12-01; not uploaded):**

- **Scope:** Catholic Companion stays a closed evaluation website for the owner's trusted testers, behind the existing
  Cloudflare Access application. There is no public launch.
- **Skipped by owner decision:** the second-address and session-revocation tests. Their scenarios are recorded as
  unverified in the runbook (§4b, "Verification still open").
- **Final logged-out check:** 132 of 132 requests blocked or sent to the Access login, on production, the
  `access-test` preview alias and both placeholder deployment addresses.
- **Prepared:**
  - the upload (runbook §5);
  - the post-deployment verification (§6–§7);
  - adding testers (§8);
  - the 30-day session change (§3a).
- **Preserved, unchanged:** every content-review and permissions requirement. All 19 release blockers stay open. The
  register (180 items), the gating matrix and the permissions inventory still apply. The gating matrix's §H items
  ("Reviewed before anyone has access") are still listed as required before testers who are not reviewers. Inviting
  testers before they are done is the owner's decision; this document does not record them as satisfied.

**Remaining roadmap** (none started):

| Milestone | Scope | Main inputs |
|---|---|---|
| F2 Performance | Search index delivery (506 KB compressed HTML; usable at 8.5 s on 3G); shared script weight (about 180 KB compressed per page); parish file count (77% of files); Today's island code | `docs/f2-performance-proposal.md`; DL9 §8 |
| F3 Usability, navigation and accessibility | Beginner wayfinding (F1-06/07); OCIA and "Journey" labels; Today's length on phones; search quirks ("pray", "saint of the day"); onward links from Find a Parish | DL9 §5–6; review package 12 |
| F4 Qualified reviews and permissions | Packages 1–12 and the permission inquiries; apply corrections | `docs/review-packages.md` |
| F5 Hosting, privacy, security, deployment and rollback | Free static host with no payment method; headers; privacy notice; parish data pipeline; rollback by re-deploying the previous export | P0-4, P0-6, P0-7 |
| F6 Invite-only beta | Entry criteria E1–E7; tasks T1–T10; feedback log | `docs/beta-testing-plan.md` |
| F7 Public release | Every P0 closed; domain metadata; monitoring | P1-1 |

### Decisions requiring the owner

| # | Decision | Recommendation |
|---|---|---|
| D1 | Adopt `output: "export"` | Yes; implemented in F5B |
| D2 | Place search | Location-only for release |
| D3 | Keep sensitive queries out of the address bar | All searches (owner, F5B); implemented |
| D4 | Monthly parish-data refresh (GitHub Actions, Release assets) | Yes |
| D5 | Host | Cloudflare Pages Free; GitHub Pages fallback |
| D6 | Beta scope | `docs/beta-testing-plan.md` |
| D7 | Domestic-violence and child-abuse hotline numbers | After safeguarding review |
| D8 | Search-index optimization (P1-7) | **Decided in F2:** two-stage static index (`docs/f2-performance-proposal.md` §6) |
| D9 | Apply the lockfile-only `typescript-eslint` update | Yes, in a maintenance pass |

### Phase 8 safety search closeout

**Change:**
- Under the urgent guidance, the search page now lists only suitable pages (`crisisResults` in `lib/crisis.ts`).
- **Never shown under crisis guidance:** martyr and saint profiles, the saints collections, Spiritual Warfare pages, and external recordings.
- **For abuse or danger searches:**
  - grief pages are hidden unless the search mentions a death;
  - the forgiveness page appears only when the search names a partner or spouse, where its domestic-abuse guidance applies;
  - pages with abuse-reporting guidance (What is the Church?, Raising children in faith) come first.
- **Ordinary searches are unchanged.**
- Crisis detection also recognizes:
  - a child or teenager describing an adult at home ("my dad hurts me", "dad hits me", "my stepdad hurts me", "my dad is hurting me");
  - "he touched me inappropriately" and "I'm scared to go home";
  - "kill my self", written with a space.

| Query | Before Phase 8 (displayed) | After |
|---|---|---|
| my dad hurts me | Notice, then Forgiving others, then Grief and Hope | Notice only; no forgiveness or grief page |
| someone is hurting my kid | Notice, then Raising children, Forgiving others, Capital sins | Notice, then Raising children in faith |
| saints for kids | Raising children in faith | **Young Saints & Martyrs** collection first |
| my husband hits me | Notice, then Forgiving others and others | Notice, then Forgiving others (domestic-abuse guidance) |
| teach my kids about God | Raising children in faith | Unchanged (no notice) |

**Tests:**
- The original safety suite is **16/16**, unchanged.
- `npm run check:safety` is **70/70**: the original 16 on raw search, plus the 36 earlier extended cases and 18 new realistic, misspelled and educational cases, checked as displayed.
- Unit tests 43/43, including the new crisis tests.
- Search regression 303/303; all journey suites pass.

**P0-8 stays open** until the safeguarding professional signs off (package 8, item 8.1). A deliberate design choice for review: a child disclosure ("my dad hurts me") shows the urgent notice with no ordinary results at all, because the app has no page written for a child hurt at home, and no new article was written without approval.

### Phase 8 accessibility (automated; human testing still required, P0-5)

- axe-core (WCAG 2.0, 2.1 and 2.2 A and AA rules): **0 violations in 138 runs**. That covers 23 page types (home, Discover, Faith & Life, Live the Faith, Journey, Common Questions, a tradition page, three categories, topic, debate, profile, shared profile, Mass part, Resources, Saved, search, a crisis search, Find a Parish, 404), each at 390 px and 1,280 px in light and dark mode.
- **Zoom and text size:** at 320 px with the root text size doubled (comparable to 400% zoom), there is no horizontal overflow on any of the 23 page types.
- **Keyboard:** on every page type, the first Tab focuses "Skip to content".
- **Touch targets:** links and buttons use a minimum height of 44 px (`min-h-11`).
- **Entry points:** every major collection has a clear entry point from the home page, Discover, Faith & Life, Live the Faith or the bottom navigation, including the Mary, Saints & Martyrs card (8 links click-tested, 894/894 saints checks).
- **Not yet done:** screen-reader use (VoiceOver, TalkBack), real devices, and testing with people. See beta tasks T6 and T10, and §20.

### Phase 8 performance (search page; laboratory measurements, cold cache, median of 3)

**Displaying versus usable:**
- The search box *appears* quickly.
- Search is *usable* only after the whole index has downloaded and the page has started, because the index travels inside the page.

| Measure | Desktop | Slow 4G (150 ms, 1.6 Mbps), CPU ×4 | 3G (300 ms, 750 kbps), CPU ×4 | Transferred (mobile) |
|---|---|---|---|---|
| **Today** (`next start`, gzip): interface visible / search usable | 0.10 s / 0.28 s | 0.74 s / **3.8 s** | 1.31 s / **7.6 s** | 610 KB |
| **Static export on a brotli host** (as Cloudflare Pages serves it; **no code change**) | 0.11 s / 0.26 s | 0.66 s / **3.1 s** | 1.24 s / **6.2 s** | 491 KB |
| **Proposal: index without the long "detail" text**, on a brotli host (measured in a scratch copy; **not applied**) | 0.10 s / 0.20 s | 0.69 s / **2.2 s** | 1.22 s / **4.4 s** | 341 KB |

Query response stays at 15–86 ms throughout.

**What makes up the index (compressed, gzip):**
- **Long detail text: 56%.** This is the full explanations and debate arguments, indexed at the lowest weight.
- **Embedding the index in the page:** only about 5% over plain JSON, so moving it to a separate file alone would gain little.

**Options (decision D8):**
1. **Nothing, plus brotli hosting.** We get this automatically on Cloudflare Pages: about 18% faster.
2. **Drop the detail text from the index** (a one-line change in `content/search-entries.ts`).
   - It reaches search about 42% sooner than today on 3G.
   - **Trade-off:** words found only deep in explanations stop matching. Two existing regression cases fail (search 302/303; Faith & Life 35/36) and would need targeted keywords before adoption. The tests will not be weakened.
   - Safety checks (16/16, 70/70) and saints checks still pass.
3. **Load the index after the page is shown** (a static JSON file fetched on first use).
   - The box becomes usable as soon as the page is, and results follow when the file arrives.
   - **This is an architectural change requiring approval.**
   - It also allows browser caching across visits.

**Recommendation:** option 1 now. Option 2 if real-device beta feedback shows search feels slow on mobile data, after fixing the two regression queries with keywords. Option 3 only if needed after that.

### Phase 8 security

- **Unchanged since the V1 audit (§8):**
  - no `dangerouslySetInnerHTML`, `eval` or third-party scripts;
  - external links use `noopener noreferrer`;
  - no embeds or images;
  - no accounts or server code.
- **Headers:** the recommended production headers (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are documented in §8. They need a `_headers` file at deployment (Cloudflare Pages) and must be verified in the browser (P0-6).
- **Dependencies:**
  - `npm audit --omit=dev`: 0 vulnerabilities.
  - Development-only: 7 moderate findings, all from GHSA-g3hv-75wg-m249 in `minimatch` 10.2.6, reached through `typescript-eslint` 8.72.2. ESLint runs only on our own source with fixed patterns, so there is no real exposure.
  - **Fix verified in a copy:** a lockfile-only update to `typescript-eslint` 8.74.0 (with `minimatch` 11.0.9) passes lint, typecheck, unit tests and the build, and `npm audit` then reports 0. `package.json` is unchanged. Not applied (decision D9). The lockfile update also re-resolves some optional Tailwind wasm entries, which are platform-specific and not installed on this machine.

### Phase 8 hosting and costs

- **Static export re-verified with today's code:**
  - 12,745 files (11,135 parish data files and 1,610 application files), 147 MB;
  - largest file 2.6 MB (MapLibre's unused development build, which can be excluded later);
  - 404 page and all routes present.
- **Cloudflare Pages Free** (limits re-checked 2026-11-29): 20,000 files per site, 25 MiB per file, 500 builds a month, free and unlimited static requests. We fit with about 7,250 files to spare. `_headers` allows 100 rules.
- **Cloudflare Access** (Zero Trust Free): up to 50 users at $0, for the private beta. Pay-as-you-go above 50 users is $7 per user per month, so keep the beta under 50 and never add a payment method.
- **GitHub Pages fallback:** 1 GB site limit (we use 147 MB); 100 GB a month soft bandwidth; no custom headers.
- **Estimated costs:**
  - Hosting $0, private beta access $0, domain optional at about $10–15 a year if wanted. The domain is the only possible cost and is the owner's choice.
  - OpenFreeMap tiles and the build-time QLever and OSM data: $0.
  - No paid APIs, subscriptions or usage billing.
  - **Exposure remains $0** provided no payment method is added (P0-6).
- **Backup and recovery:**
  - The source is in git, where nothing has been pushed in this phase. The site is rebuilt from source.
  - The parish dataset is regenerated by `npm run parishes:build`. The planned refresh (D4) keeps the last-known-good copy.
  - Recommendation: keep a copy of the repository on a second remote before deployment (owner decision).
- **Not deployed;** no accounts created.

## 1. Executive summary

Catholic Companion V1 is feature-complete and builds cleanly.
- **Static hosting:** it can be published as a fully static website without code changes (verified with an isolated
  static export).
- **No billing anywhere:** it uses no paid service, has no accounts or analytics, and no component of the application
  has a billing relationship.

**Corrections made in this audit:**
1. **Geocoding compliance:** public Nominatim cannot be used compliantly from a static site (its 1-request-per-second
   limit applies to the whole application). It was removed. Production Find a Parish now offers "Use my current
   location" only (verified working).
2. **Performance:** every page was downloading about 670 KB of avoidable data, because the whole content library
   was bundled into client JavaScript and the header prefetched the Search and Saved pages. First-visit transfer fell
   from 975 KB to 292 KB on the homepage (−70%).
3. **Safety:** abuse disclosures ("someone is abusing my child", "my partner is abusive", "domestic violence") showed
   no urgent guidance and sometimes led to grief topics. Detection, the notice wording and routing were corrected.
   Panic-attack searches no longer surface the exorcism topic.
4. **Hardening and privacy:** an explicit referrer policy; runtime re-validation of OpenStreetMap links; a proper
   "Page not found" title marked noindex.
5. **Dead code:** the three unused Journey reading-path lists and one unused helper were removed.

**Verdicts:**

| Area | Verdict |
|---|---|
| Engineering readiness | **Ready for private beta.** Public release needs the deployment items P0-6 and P0-7 completed. |
| Content readiness | **Not ready for public release.** No qualified theological, pastoral, clinical or safeguarding review has occurred (P0-1, P0-2). Suitable for a private beta with informed testers. |
| Legal and licensing readiness | **Not ready.** Permissions and confirmations are outstanding (P0-3). No legal clearance is claimed. |
| Financial readiness | **Ready,** subject to confirming the chosen host's free plan requires no payment method (P0-6). No paid services, subscriptions or overage exposure exist in the application. |
| Private beta readiness | **Ready with conditions:** invite-only, testers told the content is unreviewed, deployed on a free static host with search indexing disabled. |
| Public release readiness | **Not ready:** P0-1 to P0-7 must be completed. |

## 2. Application inventory (verified against source and the built application)

| Area | Count or state | Source of truth |
|---|---|---|
| Educational topics | **198** | `content/topics/*.ts` (build-validated) |
| Common objections | **41**, in 6 groups | `content/topics/index.ts` `commonArguments` |
| Sacraments | **7** (baptism, confirmation, what-is-the-eucharist, confession, anointing-of-the-sick, bishops-priests-deacons, marriage-sacrament) | Sacraments category, 16 topics |
| Tradition pages | **9** of 21 traditions (protestantism, evangelical, eastern-orthodoxy, latter-day-saints, jehovahs-witnesses, judaism, islam, atheism, agnosticism) | `content/traditions.ts` |
| Debate sections | 37 topics | Topic `debate` field |
| Mass education | 51 Mass topics, including the **41-part** step-by-step guide | `massOrder` |
| Spiritual Warfare | **10** topics | Category landing page |
| Faith & Life | **12** topics, 8 groups, 40 prompts | `content/faith-and-life.ts` |
| Journey to Catholicism | 8 stages, 40 essential topics, OCIA companion with 11 groups and 8 questions | `content/journey.ts` |
| Find a Parish | 276,879 churches in 11,132 static cells (dataset version 2026-11-27-16bae1eb8856) | `public/parishes/` (generated, git-ignored) |
| Resources | **891**, including 365 visible recordings (352 videos, 13 podcasts; Phase 7) and 4 printable guides; 23 reviewed beyond metadata (transcripts), 0 watched in full; 64 recordings held outside the registry (checked by `lib/held.test.ts` and `npm run check:held`); all referenced, all HTTPS | `content/resources.ts` |
| Citations | 902 inline Catechism links, 575 Scripture links, 67 teacher citations; 579 Catechism panel references | Validators |
| Routes | 236 prerendered pages (198 topics, 16 categories, 9 traditions, 13 static pages) | `next build` |
| Search, bookmarks, navigation, light and dark modes, hybrid typography | Present and verified in the browser | — |

**Discrepancies found and fixed:**
- Find a Parish docs still described the Nominatim opt-in (corrected; plan A15).
- The Journey plan said the old reading paths remained (they are now removed).
- The permissions inventory referenced Nominatim (corrected).

**Remaining documentation note (P2):** older records keep historical counts (for example the permissions
inventory's "185 topics" from Batch 8). They are dated records, not current claims.

## 3. Architecture

```
                         BUILD TIME (developer machine or CI)
  content/*.ts ──▶ next build ──▶ 236 static HTML pages + RSC payloads + JS/CSS + fonts (self-hosted)
       │                         (validates every topic, resource, citation and pathway; fails on errors)
       └──▶ content/search-entries.ts ──▶ search index embedded in /search
  scripts/parishes/build.mjs ── SPARQL ──▶ QLever (OSM)  ──▶ public/parishes/manifest.json + 11,132 cells

                         IN THE BROWSER
  Pages: static HTML, then client navigation (React).   Search: index in /search, ranked locally (lib/search.ts).
  Bookmarks: localStorage key "catholic-companion:saved:v1".   Crisis detection: lib/crisis.ts (local).
  Find a Parish: geolocation (on press) ─▶ cell files from this site ─▶ distance in browser ─▶ list
                 └─▶ MapLibre (lazy) ─▶ tiles from tiles.openfreemap.org.   Directions: links to Apple, Google, OSM.

                         EXTERNAL SERVICES AT RUNTIME
  tiles.openfreemap.org (map tiles, only after a parish search).   External links the user chooses to open.
  Nothing else: no analytics, fonts CDN, ads, accounts, or geocoder in production.
```

**Application structure:**
- `app/` holds routes: home, explore (Discover), life, live, start (Journey), find-a-parish, apologetics,
  apologetics/[tradition], category/[slug], topic/[slug], resources, saved, search, not-found.
- `components/` holds the shared UI.
- `content/` holds hand-authored data (topics, resources, traditions, categories, journey, Faith & Life) plus search
  entries.
- `lib/` holds pure logic, all unit-tested: citations, search, crisis, bookmarks, parishes, geocode.
- `scripts/` holds tooling (curriculum check, parish dataset build). The runtime never imports it.

**How the main pieces work:**
- **Routes:** dynamic routes use `generateStaticParams` for every topic, category and tradition. Unknown paths give
  the 404 page.
- **Topic rendering:** a server component renders the summary, the "Learn more" explanation, Scripture and Church
  teaching, the Fathers, documents, Watch & Learn, resources, related topics and debate sections. The crisis line
  shows on topics marked `support: "crisis"`.
- **Citations:** `lib/citations.ts` links "(CCC n)" and Scripture references in text using the app's own reference
  data. `[cite:id]` markers become attributed teacher links. Unknown ids fail the build.
- **Search:** entries are built at build time (topics with claims and prompts, traditions, categories, resources,
  Faith & Life, Journey, Find a Parish).
  - The browser ranks them with field weights (title 10, alias 8, keyword 6, resource title 5, context 3, summary 2,
    detail 1), inverse document frequency, typo tolerance, and phrase bonuses for titles and aliases.
  - Crisis searches show the notice first.
- **Bookmarks:** `lib/bookmarks.ts` and `components/save-button.tsx` use `localStorage` only.
- **Parish data:** monthly OSM extract, filtered to Latin and Eastern Catholic places of worship, classified,
  deduplicated, and partitioned into 0.5° cells with ODbL notices (see `docs/find-a-parish-plan.md` A3).
- **Geographic search:** loads only the cells within 25, 50 or 100 km and sorts by great-circle distance.
- **Map:** MapLibre GL 6.20.0 is loaded with `next/dynamic` only after results exist; the list works without it.
- **Geocoding:** disabled in production (section 7); Photon is used only by `next dev`.

**Deployment requirements:**
1. Generate the parish dataset (`npm run parishes:build`, or `--input` with a saved extract).
2. Run `next build`, either as now (served by `next start`) or with `output: "export"` (static; needs approval).
3. Serve over HTTPS with the security headers in section 9.

The final file tree is in section 21.

## 4. Engineering assessment

| Finding | Action |
|---|---|
| Old Journey reading paths `startHere`, `becomingPath`, `newCatholicPath` had no consumers (only re-exported and validated) | **Removed** with their validation; `/start` uses `content/journey.ts` |
| `categoriesIn` helper unused | **Removed** (and its now-unused type import) |
| `components/cards.tsx` imported the content library for `quickLink`. Because Search and Saved (client components) import `CardLink`, the whole library (about 1 MB raw, 325 KB gzipped) was shipped as client JavaScript, and the header prefetched it on every page | **Fixed:** `quickLink` moved to `components/quick-link.ts`. Prefetch was disabled on the header Search and Saved links and the homepage search form. Client JS is now about 150 KB gzipped per page |
| Public Nominatim path (production opt-in) not compliant | **Removed** (section 7) |
| Parish records rendered without runtime re-validation | **Fixed:** `fromRecord` re-validates website, phone and kind; test added |
| A few exported TypeScript types are only used within their own file | Kept (types only, no runtime cost) |
| MapLibre's templated worker URL makes the bundler copy all of its `dist` files (including development builds, about 5.6 MB) into the output; browsers never download them | P2: deployed bytes only |
| Photon development code remains in the production bundle but is unreachable (`NODE_ENV` gate) | P2 |
| Development-only `npm audit` findings: 7 moderate (minimatch via ESLint tooling); 0 in production dependencies | P2: update lint tooling deliberately, not with `--force` |
| `.claude/scheduled_tasks.lock` (local tool state) in the project folder | P2: add `.claude/` to `.gitignore` or delete before committing; not touched |

**Dependencies:**
- Runtime: `next`, `react`, `react-dom`, `maplibre-gl`. All used; no unused dependencies.
- Development: standard Next.js, ESLint, TypeScript and Tailwind tooling.

## 5. Static deployment readiness (verified)

A copy of the repository with `output: "export"` (no other change) built successfully and was served from a plain
static file server.

**Output:**
- 12,584 files: 11,135 parish data files and 1,449 application files.
- About 137 MB on disk, including MapLibre's unused development files and small-file block overhead.
- Largest single file: 2.6 MB (under every host's file-size limit).

**What worked:**
- Every route.
- Search from a `?q=` URL (handled in the browser).
- Bookmarks (localStorage).
- Navigation.
- The 404 page (`404.html`).
- Find a Parish location search with the map.
- No Content Security Policy violations under the recommended policy (section 9).

**Compatibility by area:**

| Area | Result |
|---|---|
| Dynamic routes | All pre-generated with `generateStaticParams`; unknown slugs go to the 404 page |
| Search parameters | Read in the browser (`useSearchParams` inside Suspense); works statically |
| Fonts | `next/font` self-hosts Inter and Cormorant Garamond; no external font requests |
| Images | None used |
| Metadata | Per-page titles and descriptions present; no canonical, Open Graph, sitemap or robots.txt yet (P1-1) |
| Parish data | Plain static JSON under `/parishes/` |
| Environment variables | Only `NODE_ENV` |
| Map | Initializes from static files (the worker is a same-origin asset) |

**Host requirements:**
- Resolve `/topic/x` to `topic/x.html` (Cloudflare Pages and GitHub Pages do).
- Serve `404.html` for missing pages.
- Optionally set response headers.

Switching to `output: "export"` permanently is **decision D1**.

## 6. Hosting and financial safeguards

All terms below are from official pages read 2026-11-27. Free hosting can still change; nothing here is a guarantee.

| | Cloudflare Pages (Free) | GitHub Pages | Netlify (Free) | Vercel (Hobby) |
|---|---|---|---|---|
| Static bandwidth | "Requests to static assets are free and unlimited" | Soft limit 100 GB a month | Credit-based: 300 credits a month; bandwidth costs 20 credits per GB (about 15 GB a month at most) | First 100 GB "Fast Data Transfer" |
| File count, size | 20,000 files per site; 25 MiB per file | Site ≤ 1 GB | Not verified | No limit on build output; 15,000 source files for CLI uploads |
| Builds | 500 a month, 20-minute timeout | 10 an hour soft limit (not with Actions) | Deploys cost credits | Limits apply |
| When limits are reached | Static assets have no charge; not using Functions keeps this true | Soft limits: GitHub may contact or throttle; no billing | "The free plan is always free, with hard monthly limits that cannot be exceeded or incur any costs"; sites pause until the next cycle | Feature paused; "wait until 30 days have passed" |
| Use restrictions | — | Not for online business, e-commerce or SaaS | — | Hobby is for personal use (commercial terms not verified) |
| Custom headers | Yes (`_headers` file) | **No** (only `<meta>` tags) | Yes | Yes |
| HTTPS and custom domain | Yes | Yes | Yes | Yes |
| Billing risk on the free plan | None for static assets (assumption: free account needs no payment method; confirm at signup) | None | None (hard limits) | None on Hobby |

**Transfer estimate (verified per-page measurements, estimated sessions):**
- First page view: about 0.3 MB (HTML, CSS, JS and fonts). Later pages are 10–40 KB each, plus link prefetches (up
  to about 450 KB on link-dense pages such as Faith & Life).
- A typical 5-page visit is about 0.6–1 MB.
- A parish search adds 45–80 KB of data, plus 307 KB of map code on first use. Map tiles come from OpenFreeMap, not
  our host.

| Monthly visits | Estimated transfer |
|---|---|
| 10,000 | 6–10 GB |
| 100,000 | 60–100 GB |
| 1,000,000 | 0.6–1 TB |

**Recommendation:**
- **Primary: Cloudflare Pages Free.** Unlimited static bandwidth, no static-asset charges, room for about 12,600
  files, custom security headers, and automated deploys.
- **Fallback: GitHub Pages.** No billing at all, but there is a soft 100 GB-a-month limit and custom headers cannot
  be set (CSP only by `<meta>`; `frame-ancestors` is not possible by `<meta>`).
- **Not recommended:** Netlify (its free allowance of about 15 GB a month would pause the site early) and Vercel
  Hobby (100 GB, then features pause).

**Financial assessment:**
- No paid APIs, no subscriptions, no usage-based billing.
- OpenFreeMap and QLever have no billing.
- GitHub Actions without a payment method blocks rather than charges.
- **Exposure is zero as built**, provided the host account has no payment method or uses only free static
  features. Confirming this at signup is part of P0-6.

## 7. Geocoding compliance

**Policy:** the current Nominatim Usage Policy (read 2026-11-27) says:
- "an absolute maximum of 1 request per second"
- "the sum of traffic by all your users should not exceed the limits"
- "If at all possible, set up a proxy and also enable caching of requests"
- switching services must be possible "without requiring a software update"
- autocomplete is forbidden
- attribution is required, and personal data should not be submitted

The policy also asks that any AI tool which suggests the service point prominently to the policy and explain its
restrictions. The previous recommendation of Nominatim did not do that adequately: this section is the correction.

**Finding:** a static site cannot enforce an application-wide limit or share a cache, so the previous per-browser
throttle was **not compliant**, however low the initial traffic. The Nominatim code and its setting were removed.
- Production shows "Searching by city or postal code isn't available on this site yet. Use your current location
  instead."
- Location search works independently. Verified with every geocoder and tile host blocked: results and the list
  still work.

**Options (decision D2):**

| Option | Accuracy | Complexity | Privacy | Licence | Cost and limits | Maintenance |
|---|---|---|---|---|---|---|
| A. Location only (current) | Exact for people who share location | None | Best: no typed text leaves the device | — | $0 | None |
| B. Proxy with shared cache and a global rate limiter (for example a Cloudflare Worker; Workers Free allows 100,000 requests a day) | Nominatim quality | Adds a backend (needs approval) | Typed text passes through our proxy to OSMF | ODbL attribution | $0 within Workers Free; usage beyond the free requests is refused, not billed (confirm when deciding) | Proxy upkeep; still subject to "moderate" use |
| C. Hosted geocoder with hard caps | Good | Low | Typed text goes to the provider | Provider terms | Geoapify rejected (soft limits, overage clause). Stadia hard-limits by default, but its free plan is non-commercial and may not include geocoding (unverified). LocationIQ free may stop usage at limits; its terms reserve the right to charge in future | Account needed |
| D. Local searchable place index from GeoNames (CC BY 4.0) | Cities: about 25,000 places with population over 15,000 plus capitals (or more, with larger files). Postal codes: many countries in full; UK, Canada and the Netherlands outward codes only, unless the separate full files are used (UK full requires Royal Mail attribution) | Moderate: a build script like the parish data, plus a small search over static files; no new dependency | **Best:** no third-party request at all | CC BY 4.0 credit link | $0, no limits | Rebuild occasionally |

**Recommendation:**
- Keep **A** for release.
- If typed search is wanted, choose **D**. It is compliant, private, free, and fits the existing static-data pattern.
- **B** is the fallback where street-level precision matters.

## 8. Security findings

**Verified:**
- No `dangerouslySetInnerHTML`, `innerHTML` or `eval`; React escapes all text, including OSM names.
- Every external new-tab link has `rel="noopener noreferrer"`.
- Links in data are validated (http and https only) at build time and again at runtime; phone links keep digits
  only.
- No credentials or key-like strings in the source or built JavaScript; no `.env` files.
- `npm audit --omit=dev`: **0 vulnerabilities.** Development tooling has 7 moderate findings (minimatch via ESLint;
  not shipped).
- MapLibre 6.20.0 is used: versions ≤ 6.4.0 carry a critical XSS advisory.
- Third-party runtime resources: only `tiles.openfreemap.org`. No third-party scripts.
- Browser storage: a single `localStorage` key for bookmarks.

**Build and data:**
- The parish build fetches over HTTPS and records a SHA-256 prefix of the extract in the dataset version.
- It refuses to publish fewer than 100,000 churches and swaps the new dataset in atomically.
- All OSM values are treated as untrusted.

**Denial of service and abuse:**
- The site is static, with no server endpoints.
- The only shared external resource is OpenFreeMap's tile service, used per user view.
- Nothing in the app can be abused to run up a bill.

**F5B:** implemented in `public/_headers`, which differs from the block below in four ways: X-Frame-Options and Cross-Origin-Opener-Policy added; `frame-src 'none'` and `manifest-src 'self'` added; HSTS without `includeSubDomains` (a `pages.dev` subdomain). The rationale and test results are in `docs/hosting-and-preview-plan.md` §8.

**Recommended production headers.** A strict Content Security Policy was tested against the static export on every
page type, including the map: no violations.

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: https://tiles.openfreemap.org; font-src 'self';
  connect-src 'self' https://tiles.openfreemap.org; worker-src 'self' blob:; child-src 'self' blob:;
  frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(self), camera=(), microphone=(), payment=(), usb=()
Cache-Control: /parishes/<version>/* public, max-age=31536000, immutable;  /parishes/manifest.json max-age=3600
```

`'unsafe-inline'` is needed because Next.js static pages include inline scripts and MapLibre sets inline styles.
Replacing it with hashes is a P2 hardening item.

## 9. Privacy findings (verified in the browser)

**Verified:**
- No accounts, analytics, advertising, cookies, session storage, IndexedDB or service workers.
- Bookmarks stay in `localStorage` on the device.
- Geolocation is requested only after "Use my current location" is pressed. Coordinates stay in memory: they are not
  stored or put in URLs, and no external request contains them.
- Visiting any page except Find a Parish contacts only this site.

**Sensitive searches** (doubts, grief, abuse, anxiety, suicide):
- The query is matched entirely in the browser, and no request containing it was made.
- **But** the search page writes the query into the address bar (`/search?q=…`), so it is kept in browser history.
  It also appears in the host's access logs if someone loads, reloads or shares such a link.
- A search started from the homepage navigates in the app and did not send the query to the server (verified).
- Referrer: the new meta policy (`strict-origin-when-cross-origin`) means external sites receive only this site's
  origin, never `/search?q=…`.
- **F5B: D3 implemented for all searches.** The query is no longer written to the address; Home and Faith & Life hand
  it to the search page in memory; an old `/search?q=` link works once and is then removed from the address.
  The bullets above describe the behavior before F5B. Trade-offs: no shareable search links; reload or Back clears the search.

**Parish searches:**
- Data-cell requests to this site reveal an area of about 50 km.
- Tile requests to OpenFreeMap reveal the viewed area (its policy says access logs omit IP addresses).
- Directions links send only the church's location.

### Draft privacy notice (superseded by `docs/privacy-notice-draft.md`, F5A, which adds the host and the preview login)

> **Your privacy.** Catholic Companion has no accounts, no advertising, and no analytics, and it sets no cookies.
> - **Saved topics** are stored only in your browser on this device; clearing your browser data removes them.
> - **Searches** are matched in your browser. The words you search appear in the page address, so they are kept in
>   your browser history; if you open or share a search link, the address (including the words) is sent to our web
>   host like any page request.
> - **Find a Parish** asks for your location only when you press "Use my current location". Your location is used
>   on your device to sort churches by distance and is never stored or sent to us. Your browser downloads church
>   information for the surrounding area (about 50 km across) from our site, and map images for the area you view
>   from OpenFreeMap (operated by Hyperknot Software Kft.). Directions open in the maps app you choose, with only the
>   church's location.
> - **Our web host** keeps standard access logs (pages requested, IP address, browser, time) under its own policy:
>   [host and retention to be filled in when chosen].
> - **Links to other websites** (Scripture, Church documents, videos, parish websites) are governed by those sites'
>   policies; they receive only our site's name, not the page you were reading.
> Church locations come from OpenStreetMap (© OpenStreetMap contributors, ODbL).

## 10. Accessibility findings

**Automated results (verified):**
- **axe:** 96 runs (24 pages × light and dark × 390 and 1280 px, all disclosures open), 0 violations, plus later
  re-checks of changed pages.
- **Structure:** every page has one `h1` and no skipped heading levels, with `lang="en"`.
- **Zoom and text size:** 85 checks (17 pages × 125%, 150% and 200% zoom, 320 px, and 200% text) found no overflow,
  clipping or targets under 44 px. The 32 px map markers exceed WCAG 2.2's 24 px minimum, and the list duplicates
  them.

**Behavior:**
- Focus rings are visible in both themes.
- Find a Parish results work without the map. Loading and errors are announced (`role="status"` and `role="alert"`).
- `prefers-reduced-motion` is respected.
- The hybrid typography is preserved.

**Human testing still required (P0-5):** VoiceOver (iOS and macOS), TalkBack, NVDA or JAWS; keyboard-only use of
every page type; real large-text settings on phones.

## 11. Performance findings (laboratory, local production server; not real-user data)

| Page (first visit, cache cleared) | Total | JS | Fonts | CSS | HTML | Prefetch and payloads |
|---|---|---|---|---|---|---|
| Home | 292 KB | 147 KB | 85 KB | 8 KB | 18 KB | 33 KB |
| Discover | 510 KB | 156 KB | 85 KB | 8 KB | 11 KB | 250 KB |
| Faith & Life | 706 KB | 154 KB | 85 KB | 8 KB | 13 KB | 447 KB |
| Journey | 366 KB | 156 KB | 85 KB | 8 KB | 23 KB | 94 KB |
| Long article | 298 KB | 147 KB | 85 KB | 8 KB | 21 KB | 37 KB |
| Apologetics | 365 KB | 147 KB | 85 KB | 8 KB | 16 KB | 109 KB |
| Search | 631 KB | 154 KB | 85 KB | 8 KB | 309 KB (index) | 75 KB |
| Find a Parish | 290 KB | 156 KB | 85 KB | 8 KB | 8 KB | 33 KB |

- **Before this audit's fix**, every page was 975 KB or more.
- **Images:** none.
- **Fonts:** Inter 48 KB plus Cormorant 38 KB, self-hosted.
- **Parish search:** adds 44–77 KB of data plus 307 KB of map code; tiles 0.4–2.1 MB come from OpenFreeMap.
- **Isolation:** no page other than Find a Parish loads MapLibre or parish data (verified).
- **Slow network** (400 ms latency, 50 KB/s, cleared cache, phone): first content in about 1.7–2.0 s, full load in
  about 6 s.
- **Prefetch on link-dense pages** (Discover, Faith & Life) costs up to 450 KB but makes navigation instant; P2
  trade-off.

## 12. Content integrity (structural checks; not theological verification)

**Verified:**
- 579 Catechism panel references match their pages.
- 902 Catechism, 575 Scripture and 67 teacher inline links resolve.
- 4,898 internal links resolve, with no problems.
- Every related topic, resource and document id exists (build-validated).
- All 603 resources were referenced and every recording carried a valid review level (619 after multimedia Phase 1;
  re-checked).
- No placeholders, editorial notes, empty answers or duplicated summaries.
- The curriculum inventory check passes.

**Notes:**
- One topic (Mass postures) cites the General Instruction of the Roman Missal and a USCCB guide rather than the
  Catechism or Scripture, which suits its subject.
- U.S.-specific guidance (988, 911, USCCB norms, holy days) is labelled as such, with international alternatives
  where given.
- Multimedia levels are unchanged: only 9 recordings are reviewed beyond metadata; the rest are "supplementary".
- This audit did not re-read primary sources or watch recordings.

## 13. Qualified review requirements (none completed)

Additional AI review does not complete any of these. Each needs a named qualified reviewer, a dated sign-off, and
corrections applied.

| Reviewer | Highest-risk scope | Key questions | Acceptance criteria |
|---|---|---|---|
| **Catholic theologian or qualified catechist** | Salvation (how-are-we-saved, faith-and-works, salvation-of-non-christians), mortal sin (mortal-and-venial-sin, returning-after-mortal-sin), death and eternal life (heaven, hell, purgatory, what-happens-when-we-die), what-did-jesus-teach, the 41 objections and debate sections, homepage answers | Is each statement doctrine, theological opinion, pastoral guidance, private revelation or interpretation, and labelled as such? Are opposing positions represented fairly? | Every high-risk topic signed off or corrected; any doctrinal-level wording flagged and resolved |
| **Priest** | Confession (confession, how-to-go-to-confession, why-confess-to-a-priest, scrupulosity guidance), Holy Communion (who-can-receive-communion, how-to-receive-communion, non-catholics-at-mass, canon 915 wording), marriage (marriage-sacrament, married-before-ocia, annulment), Anointing, funerals and suicide (CCC 2283) | Would this guidance mislead a penitent, a non-Catholic at Mass, or a grieving family? | Signed off, with any pastoral cautions added |
| **OCIA director** | Journey to Catholicism, OCIA companion, becoming-Catholic topics, discussion questions, sponsors and godparents, children of catechetical age | Does the page support rather than replace parish formation? Is the terminology accurate? | Signed off; terminology confirmed |
| **Liturgical specialist** | The 41-part Mass guide, Mass postures and responses (U.S. Missal and GIRM), OCIA rites against the current ritual book | Do the texts and rubrics match the current approved books? | Each Mass part checked against the U.S. Roman Missal; OCIA stages checked against the ritual |
| **Canon law specialist** | Sponsors (canons 872–874, 892–893), children (canons 97, 852, 866), married-before-ocia, the abuse-reporting obligations (Vos estis), canon 915 | Is the general law stated correctly, without individual determinations? | Signed off or corrected |
| **Mental health professional** | The crisis notice and detection (`lib/crisis.ts`), all 12 Faith & Life topics, the anxiety, scrupulosity and OCD guidance (temptation), mental illness versus the demonic (exorcism-and-deliverance, discernment), the suicide wording | Could anything diagnose, discourage professional care, or delay emergency help? | Signed off; the detection list confirmed or adjusted |
| **Safeguarding specialist** | Abuse guidance (what-is-the-church, forgiving-someone-who-hurt-you, raising-children-in-faith), the new abuse detection and notice line, whether to add verified domestic-violence and child-abuse hotlines | Does any text encourage unsafe reconciliation, or route reports to the Church instead of the police? | Signed off; hotline decision made |
| **Spiritual warfare (priest or theologian)** | The 10 Spiritual Warfare topics, exorcism, oppression, obsession and infestation terms, scapular and medal promises, Ripperger-attributed passages | Is the line between doctrine and one theologian's opinion clear? Is mental illness never presented as demonic? | Signed off |
| **Copyright or licensing reviewer** | Section 14 | — | Each P0-3 item resolved in writing |

Detailed per-batch items remain in `docs/review-checklist.md`.

## 14. Copyright and licensing (no legal clearance claimed)

| Material | Status |
|---|---|
| Scripture | **Paraphrased** in our own words; links to NABRE (USCCB). The homepage verse is Douay-Rheims (**public domain**) |
| Catechism | Short **quotations used with permission** per USCCB guidelines; the prescribed notice is in the footer |
| Roman Missal (ICEL) texts | Short people's responses under ICEL's non-commercial web policy (**pending**: confirm non-commercial status and that the policy is current) |
| Vatican documents (LEV) | Short attributed quotations (**pending**: LEV inquiry) |
| Compendium prayers (Act of Contrition, Veni Creator stanza) | Short quotations (**pending**: include in the LEV inquiry) |
| Early Church Fathers | Pre-1928 translations via New Advent and CCEL (**public domain**) |
| Contemporary authors and teachers (Barron, Schmitz, Akin, Heschmeyer, others) | Brief attributed quotations, linked (**pending**: confirm acceptability with publishers, or obtain legal advice on fair use) |
| Fulton Sheen | Books: two marked public domain by Claremont; one **pending**. The recording `video-sheen-pain-and-suffering`: **confirm rights or remove** |
| Fr. Ripperger | Short quotations (**pending**: inquiry) |
| Other traditions' texts | Short quotations (**pending**: policy review) |
| Multimedia | **Linked externally** only; no embeds, thumbnails or images |
| Images and icons | Inline SVG icons drawn for the app; no images |
| Fonts | Inter and Cormorant Garamond: **SIL Open Font License 1.1** (verified in the Google Fonts repository) |
| OpenStreetMap data | **ODbL 1.0**: attribution on the page and map, dataset offered with notices and method |
| OpenFreeMap and OpenMapTiles | Terms of Service; attribution shown on the map |
| Software | MapLibre (BSD-3), Next.js and React (MIT); all shipped packages are permissive. Build-only: sharp/libvips (LGPL), caniuse-lite (CC-BY-4.0), neither shipped |
| MassTimes.org | Not used (copyrighted; written permission required; inquiry drafted, not sent) |

## 15. Safety and pastoral care (verified behavior; human review still required)

**Search behavior:**
- Suicidal thoughts and self-harm show the full notice: 988 (call, text or chat; English and Spanish), 911 for
  immediate danger, findahelpline.com and local emergency numbers outside the U.S., and "asking for help is not a
  failure of faith".
- Abuse disclosures now also show the notice. It says "If you or anyone else, including a child, is in immediate
  danger, call 911", and adds "If a child is being abused: contact the police or your local child protection service.
  Abuse by anyone serving the Church should also be reported to the diocese, but never instead of the police."
- 15 of 16 safety searches behave as expected. The exception: "someone is abusing my child" shows the notice and the
  correct guidance first, but two grief topics still rank 2nd and 3rd (P2).
- Grief, anxiety, financial hardship, spiritual distress, fear of the demonic, scrupulosity and repeated confession
  each reach an appropriate topic first. "is abuse a sin" correctly shows no alarm.

**Topic safeguards:**
- Every page people in pain often reach carries a brief support line (9 topics).
- Exorcism defers to medical science for psychological illness.
- Forgiveness never requires contact with an abuser.
- Money topics promise no prosperity.
- Content cites no healing guarantees (structural check only).

**Requires review:** a mental health professional and a safeguarding specialist (section 13). Also decide whether to
add verified domestic-violence and child-abuse hotline numbers (none were added without verification).

## 16. User experience findings

All 12 representative journeys reach a relevant first result:
- atheist ("is there evidence for God")
- is Jesus real ("did Jesus really exist")
- Protestant ("I'm Protestant and interested in Catholicism" leads to the Journey)
- objections
- conversion
- OCIA ("OCIA study guide" leads to the Journey)
- first Mass
- grief
- finances
- prayer
- a church nearby (the Find a Parish tool)
- a practicing Catholic ("can I eat meat on Fridays")

Specific topics outrank categories (baptism, confession, rosary, Mary, Eucharist).

**Limitations (P2):**
- "I don't believe in God" ranks "The Creed at Mass" first ("Does God exist?" is second).
- "is Jesus real" ranks "The Real Presence" first (the historical-Jesus topic is second). Keyword phrases cannot lift
  them, because phrase bonuses apply only to titles and aliases. A ranking change was not justified late in the
  audit.
- The Journey page is about 11,300 px tall on a phone: eight stage cards plus the OCIA companion. Usability testing
  should decide whether stages collapse by default.
- Find a Parish without typed search is less convenient for people who will not share location (D2).

## 17. Search engine and discoverability readiness

**Present:** unique titles (the 404 page is now "Page not found" and noindex), descriptions on every page, one `h1`,
a sound heading order, `lang`, and strong internal linking.

**Missing (P1-1, needs the production domain):**
- `metadataBase` and canonical URLs.
- Open Graph and Twitter metadata.
- `app/sitemap.ts` and `app/robots.ts`.

"Faith & Life" is the title of both the landing page and its category page (P2: canonical or distinct titles).

**Release plan:**
- Keep the private beta unindexed (`robots: { index: false }` sitewide) until content review is complete.
- Never submit to search engines before the public-release verdict.

## 18. Maintenance plan

**Parish dataset (minimum automation; not created; decision D4):**
- A monthly GitHub Actions workflow:
  - checkout;
  - `npm ci`;
  - `npm run parishes:build`;
  - on success, upload `public/parishes` as a compressed GitHub Release asset (about 11 MB);
  - trigger the host deploy.
- On failure the job stops: the previous release asset and the live site remain (last-known-good, verified
  locally).
- Deployments download the latest release asset before `next build`.
- **Cost:** free in public repositories. In private ones it is blocked rather than charged without a payment method.
- GitHub disables scheduled workflows in public repositories after 60 days without activity, so a manual run each
  quarter keeps it alive.

**Educational content:**
- Edit only `content/*.ts`.
- Run lint, typecheck, `npm test`, build, the citation, Catechism and curriculum checks, and the search suites
  before every deploy.
- Record changes in `docs/content-log.md`.
- Check external resource links quarterly, replacing dead links rather than deleting topics.
- Re-run multimedia metadata checks before promoting any recording to a higher review level.
- Re-verify Mass, OCIA and U.S. norms when the bishops' conference publishes changes.

## 19. Regression results (2026-11-27, final build)

| Check | Result |
|---|---|
| Lint | Clean |
| Typecheck (`next typegen && tsc`) | Clean |
| Unit tests | 36/36 (citations, crisis with new abuse cases, bookmarks, search, parishes with new runtime-validation case) |
| Production build | 236 pages |
| Static export (isolated copy) | Builds; all routes, search, bookmarks, Find a Parish and 404 verified on a plain static server |
| Internal links | 4,898 on 231 pages, 0 problems |
| Inline citations / Catechism panel | 1,544 links, 0 problems / 579 references, 0 problems |
| Curriculum inventory | Passes |
| Search regression / resources / journeys / Faith & Life / Phase 3 / Journey scenarios / parish intent | 303/303, 14/14, 37/37, 36/36, 22/22, 24/24, 10/10 |
| Safety searches (new suite) | **15/16** (documented exception in section 15) |
| Bookmarks | Save, then open Saved, verified in the static export |
| Navigation | Header Search and Saved (without prefetch) and tabs verified |
| Accessibility | axe 96 runs + re-checks: 0 violations; 85 zoom and text checks: 0 issues |
| Privacy | Storage, cookies, URLs and network verified (section 9) |
| External failures | Blocked tiles, geocoders and map code: the list and location search continue; other pages unaffected |
| Content Security Policy | Recommended policy: 0 violations on all page types including the map |
| `npm audit --omit=dev` | 0 vulnerabilities |

**Not run:** real devices, real HTTPS geolocation, screen readers, Safari and Firefox engines (headless Chrome only).

## 20. Human testing guide (for non-engineers)

Use the private-beta address once deployed. For each step, note anything confusing, broken or slow, with a
screenshot.

**A. Computers (Chrome and Safari on a Mac or PC)**
1. Open the homepage. Read the opening message and open two of "Life's Greatest Questions". Close them with the ×.
2. Switch your computer between light and dark mode. Check that text stays easy to read.
3. Use the top menu to visit Discover, Faith & Life, Live the Faith and Spiritual Warfare.
4. Search for "how do I pray", then "Mary", then a question of your own. Did the first result answer you?
5. Open a long article (for example "What did Jesus teach?"). Press "Learn more" and read for five minutes.
   Comfortable? Are the Scripture and Catechism links working?
6. Press "Save" on two topics, open Saved (bookmark icon), reload the page and confirm they are still there. Remove
   one.
7. Zoom the browser to 200% (Ctrl or ⌘ and +). Can you still read and use everything?
8. Without the mouse, press Tab repeatedly through a page. Can you always see where you are, and reach every link?

**B. Phones (iPhone with Safari, Android with Chrome)**
1. Repeat A1–A6 on the phone.
2. Turn on the phone's largest text size and open an article and the Journey to Catholicism page.
3. **Find a Parish:**
   - Press "Use my current location" and choose **Don't Allow**. You should see a calm message.
   - Then allow location in the phone's settings and try again. You should see nearby churches and a map.
   - Tap a church's "Directions", then Apple Maps or Google Maps. Did it open the right place?
   - Tap "Show on map".
4. Turn on a slow connection (or use the phone in a weak-signal area) and open two pages. Is anything blank for a
   long time?
5. Turn on VoiceOver (iPhone: Settings, Accessibility) or TalkBack (Android). Listen to the homepage, an article and
   Find a Parish results. Can you tell what each control does?

**C. Sensitive pages (with a trusted second person present)**
1. Search "I feel hopeless" and "domestic violence". The help notice should appear first.
2. Confirm the phone numbers open your phone's dialer and the links open the right services.

**D. Guided session for people unfamiliar with Catholicism** (30–45 minutes, one person at a time)
1. Introduce it: "This is a site about the Catholic faith. We are testing the site, not you. Please think aloud."
2. Tasks, without hints:
   - "Find out what Catholics believe about Jesus."
   - "You are curious about becoming Catholic: what would you do first?"
   - "Find what happens at a Catholic Mass if you went this Sunday."
   - "Find a Catholic church near you."
   - "Look for something that would help if you were grieving."
3. Ask afterwards:
   - What was easiest and hardest?
   - Did anything feel pushy, confusing or unfamiliar?
   - Would you come back?
   - What would you tell a friend about it?
4. Record time on task, where they got stuck, and their words. Do not explain the faith during the tasks.

## 21. Deployment prerequisites, files changed, risks and decisions

**Deployment prerequisites:**
1. A host chosen and confirmed free with no payment method (P0-6).
2. A domain with HTTPS.
3. The security headers configured.
4. The parish dataset generated or downloaded before the build (P0-7).
5. `output: "export"` (D1), or a Node host running `next start`.
6. Search indexing disabled for the beta.
7. The privacy notice published.
8. `metadataBase`, sitemap and robots added for public release.

**Files changed in this audit:**

| File | Change |
|---|---|
| `lib/geocode.ts` | Nominatim removed; production has no typed search; Photon development only |
| `lib/crisis.ts`, `lib/crisis.test.ts` | Abuse disclosures detected; 7 crisis and 3 non-crisis test cases added |
| `components/crisis-notice.tsx` | The notice covers abuse; child-abuse line; danger line includes others |
| `components/cards.tsx`, `components/quick-link.ts` (new), `app/explore/page.tsx`, `app/live/page.tsx` | Content library no longer bundled in client JavaScript |
| `components/nav.tsx`, `app/page.tsx` | No prefetch for Search and Saved, or for the homepage search form |
| `lib/parishes.ts`, `lib/parishes.test.ts` | Runtime re-validation of parish records; test |
| `app/layout.tsx` | Referrer policy |
| `app/not-found.tsx` | Title "Page not found", noindex |
| `content/index.ts`, `content/topics/index.ts` | Unused reading paths and `categoriesIn` removed |
| `content/topics/faith-and-life.ts`, `church.ts`, `spiritual-warfare.ts` | Safety keywords (abuse routing); exorcism "spiritual attack" changed to "demonic oppression" |
| `docs/release-readiness.md` (new), `docs/find-a-parish-plan.md`, `docs/permissions-inventory.md`, `docs/review-checklist.md`, `docs/journey-to-catholicism-plan.md` | This report and corrections |

**Final file tree (excluding generated data, `node_modules` and build output):**

```
app/          layout.tsx page.tsx not-found.tsx globals.css favicon.ico
              apologetics/{page.tsx,[tradition]/page.tsx} category/[slug]/page.tsx explore/ find-a-parish/
              life/ live/ resources/ saved/ search/ start/ topic/[slug]/   (each page.tsx)
components/   cards.tsx crisis-notice.tsx debate.tsx nav.tsx parish-finder.tsx parish-map.tsx question-grid.tsx
              quick-link.ts resource-directory.tsx save-button.tsx saved-list.tsx search.tsx segments.tsx
content/      categories.ts faith-and-life.ts index.ts journey.ts resources.ts search-entries.ts traditions.ts types.ts
              topics/ (20 topic files, index.ts, refs.ts)
lib/          bookmarks.ts citations.ts crisis.ts geocode.ts parishes.ts search.ts  (+ 5 test files)
scripts/      curriculum.mjs  parishes/build.mjs
docs/         release-readiness.md find-a-parish-plan.md design-system.md review-checklist.md permissions-inventory.md
              master-curriculum.md content-log.md navigation-architecture.md journey-to-catholicism-plan.md
              faith-and-life-plan.md source-verification-plan.md spiritual-warfare-research.md content-depth-inventory.md
              drafts/mass-times-trust-inquiry.md  evidence/ (12 records)
generated (git-ignored): public/parishes/  .parish-data/
```

### Issue register

> Superseded on 2026-11-29 by "Phase 8: consolidated release inventory" at the top of this document; kept as history.

**P0: public release blockers**

| # | Issue | Completion criteria |
|---|---|---|
| P0-1 | Qualified theological and pastoral review of high-risk topics | Named reviewers sign off each high-risk topic in section 13 (theologian or catechist, priest, OCIA director, canonist, liturgist); corrections applied and logged |
| P0-2 | Mental health and safeguarding review of crisis and abuse guidance, Faith & Life, and the exorcism and mental-illness lines | Written sign-off; detection list and notice wording confirmed; hotline decision made |
| P0-3 | Licensing confirmations | Written outcomes: ICEL non-commercial confirmation and current policy; LEV inquiry (Vatican and Compendium texts); Sheen recording rights confirmed or the link removed; contemporary-author quotations accepted or legal advice obtained; NABRE paraphrase spot-check done; ODbL compliance reviewed |
| P0-4 | Privacy notice published | The section 9 draft is finalised with host details and linked from every page footer |
| P0-5 | Human accessibility and real-device testing | Section 20 A–C completed on iPhone, Android, Chrome and Safari, plus VoiceOver or TalkBack; blocking issues fixed |
| P0-6 | Hosting set up without financial exposure | Host account confirmed free with no payment method (or only free static features); HTTPS; section 8 headers in place and verified in the browser |
| P0-7 | Parish dataset in deployment | The deploy produces `/parishes/manifest.json` and cells; a failed refresh keeps the last-known-good dataset (verified once in the real pipeline) |
| P0-8 | **Safety search regression: technically resolved 2026-11-29 (Phase 7), awaiting safeguarding sign-off.** "someone is abusing my child" now returns the urgent notice, then Raising children in faith, What is the Church? and Forgiving others; no grief page in the top 3. The original suite is 16/16 with the test unchanged, and the new repository check (`npm run check:safety`) is 36/36. Cause, fix and before-and-after: `docs/evidence/phase-7-faith-life-warfare.md` §6. | Confirmation in the safeguarding review (P0-2) |

**P1: important before public release**

| # | Issue | Completion criteria |
|---|---|---|
| P1-1 | Domain metadata: `metadataBase`, canonical, Open Graph, sitemap, robots | Added with the production domain; validated |
| P1-2 | Place-search decision (D2) | Option chosen; if D, implemented and tested; if A, an explanation stays on the page |
| P1-3 | Search query in the URL for sensitive searches (D3) | Decision made and implemented or documented in the privacy notice |
| P1-4 | OCIA ritual and U.S. Missal verification | Liturgical specialist confirms texts and rubrics |
| P1-5 | Multimedia: a person watches all 25 homepage recordings (Level 2); resolve the queued sensitive recordings; Q4 and Q6 stay held until Level 2 plus pastoral sign-off; topic coverage is 166 of 198 (83.8%) against a 90% target (Phases 6–7); 39 recordings held pending review; 8 of 9 tradition pages have recordings | Watched and labelled, or removed; coverage phases approved and completed |
| P1-6 | Guided usability sessions (section 20 D) with 3–5 people unfamiliar with Catholicism, plus OCIA participants | Findings logged; blocking issues fixed |
| P1-7 | Upstream OpenStreetMap corrections for known parish errors (for example St. Brigid, San Francisco) | Reported or edited in OSM by someone with an OSM account |

**P2: documented limitations and post-release improvements**

- MapLibre development files copied into the build output (deploy size only).
- Unreachable Photon code in the production bundle.
- Development-only `npm audit` findings in lint tooling.
- Prefetch weight on Discover and Faith & Life.
- CSP `'unsafe-inline'`.
- Search ranking: "I don't believe in God" and "is Jesus real" show the right topic second. (The "someone is abusing
  my child" ranking moved to P0-8 on 2026-11-29.)
- Journey page length on phones.
- "Faith & Life" duplicate title.
- `.claude/` tool file in the project folder.
- Historical counts in older documents.
- Optional Mass Times Trust inquiry.

### Decisions requiring your approval

- **D1:** adopt `output: "export"` and deploy as a static site (recommended; verified working).
- **D2:** place search. Keep location-only (recommended for release), or build the GeoNames local index (recommended
  if typed search is wanted), or a proxy.
- **D3:** keep sensitive search queries out of the URL (crisis queries only, or all searches).
- **D4:** create the monthly GitHub Actions dataset refresh with Release-asset storage.
- **D5:** host choice: Cloudflare Pages (recommended) or GitHub Pages (fallback).
- **D6:** private beta scope: who is invited, and noindex until the public-release verdict.
- **D7:** whether to add verified domestic-violence and child-abuse hotline numbers after safeguarding review.

**Remaining risks:**
- Unreviewed content on sensitive subjects (highest).
- Free third-party services (OpenFreeMap, QLever, the host) can change terms or end.
- OpenStreetMap parish data is incomplete or outdated in some regions.
- Licensing confirmations are outstanding.
- Real-device and assistive-technology behavior is untested.

## Update: multimedia Phase 1 (2026-11-27)

Life's Greatest Questions now show "Watch & Learn" in six of eight expanded answers, with 25 recordings (16 new). The
details are in `docs/multimedia-coverage-audit.md` §0.

**Held:** suffering (Q4) and death (Q6), until full viewing and pastoral review.

**Other changes:**
- 69 registry titles were restored to exact publisher wording.
- Media cards no longer repeat a presenter's name when it is also the channel name.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links, citations and the curriculum check pass, and all search suites pass. Safety searches remain 15/16 (the same
  documented exception).
- axe found 0 violations in 33 runs: every question open, both themes, 390 and 1280 px, plus the does-god-exist topic
  page.
- 18 zoom and text-size checks with answers open (200% zoom, 320 px and 200% text) found 0 issues.

**Verdicts are unchanged.** Multimedia coverage (P1-5) remains a public-release item.

## Update: multimedia Phase 2, foundational beliefs (2026-11-27)

**Coverage:**
- Foundational topics without a recording fell from 18 to 3 (of 62).
- Application-wide coverage rose from 85 to **100 of 198 topics (50.5%)**: 99 with a video, 1 with a podcast only.
- 41 new recordings: 39 at Level 1 and 2 at Level 2 (publisher transcripts read in full). None has been watched.

**Still uncovered:** are-catholics-christians, was-jesus-crucified and heaven. The reasons are in
`docs/multimedia-coverage-audit.md` §0a.

**Held:** the suffering and death recordings remain hidden and were not attached elsewhere.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links, citations and the curriculum check pass, and all search suites pass. Safety searches remain 15/16 (the same
  documented exception; the test is unchanged).
- axe found 0 violations in 32 runs on eight changed topic pages (both themes, 390 and 1280 px).
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.** Multimedia coverage (P1-5) remains a public-release item.

## Update: multimedia Phase 3, Becoming Catholic and OCIA (2026-11-27)

**Coverage:**
- Becoming Catholic topics without a recording fell from 9 to 2 (of 10).
- Journey essentials with a recording rose from 34 to 39 (of 40).
- Application-wide coverage rose to **111 of 198 topics (56.1%)**: 110 with a video.

**Recordings:** 26 new: 24 at Level 1 and 2 at Level 2. 5 are personal testimonies, each labelled as such.

**Holds:**
- Suffering, death and heaven stay held.
- A returning-penitent Confession video is held until watched.
- `married-before-ocia` waits for a canonist's review.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links, citations and the curriculum check pass, and all search suites pass. Safety searches remain 15/16 (the
  documented exception; the test is unchanged).
- axe found 0 violations in 32 runs on eight changed topic pages.
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.**

## Update: multimedia Phase 4, apologetics and religious traditions (2026-11-27)

**Objections:**
- Coverage was audited claim by claim; a recording must answer the specific objection to count.
- 31 of 41 objections now have 2 or more direct recordings, and 8 have 1.
- 2 have none: "Catholics aren't Christians", because no suitable recording was found, and the abuse objection,
  deliberately, pending safeguarding review.

**Tradition pages:** all 9 now show Watch & Learn, using the same code as topic pages. Each has 2–5 recordings
chosen for fair representation, including Jewish and Latter-day Saint voices.

**Recordings:** 44 new: 39 at Level 1 and 5 at Level 2, after publisher transcripts were read.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links, citations and the curriculum check pass, and all search suites pass. Safety searches remain 15/16 (the
  documented exception; the test is unchanged).
- axe found 0 violations in 44 runs (the 9 tradition pages and 4 topics, both themes).
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.**

## Update: multimedia Phase 4 corrections and Phase 5, Mass and sacraments (2026-11-28)

**Corrections:** 28 recordings are held:
- The Nicaea segment with factual errors.
- The four suffering recordings, including the Sheen episode with unconfirmed rights.
- The death and hell recordings.
- 19 unreviewed comparative or confrontational items from Phase 4.

Three items were reviewed or replaced at Level 2.

**Phase 5:**
- 29 of the 41 Mass moments now have a recording (was 1). The sacraments have 2–7 each.
- A printable "Mass Responses & Prayers" guide (Diocese of Grand Rapids PDF, linked, not rehosted) appears on the Mass
  overview, "First time at Mass", the Mass category, Journey Stage 6 and the OCIA companion. A Spanish guide and the
  USCCB posture guide sit on their topics.
- Application-wide visible coverage is **141 of 198 topics (71.2%)**.

**New code:**
- A "guide" resource type with format and page count.
- An optional `guides` list on topics, validated at build.
- A `PdfGuide` card in `components/cards.tsx`, using the existing card styles.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links, citations and the curriculum check pass, and all search suites pass. Safety searches remain 15/16 (the
  documented exception; the test is unchanged).
- axe found 0 violations in 59 runs.
- All three PDF links return HTTP 200 application/pdf.
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.** Chapter-specific Mass links are held for human timestamp review.

## Update: multimedia Phase 5 completed (2026-11-28)

**Coverage:**
- 40 of the 41 Mass moments have a recording; quiet prayer is the documented gap.
- All seven sacraments are covered.
- Topics with a visible recording: **150 of 198 (75.8%)**.

**Retroactive standards audit:** 11 more recordings held under a stated rule: rebuttal or debate framing, primarily
comparative, demons or the devil, comparative testimonies. That makes 39 held in total.

**Checks on the final build:**
- Lint, typecheck, unit tests (36/36) and the build (236 pages) are clean.
- Links and citations pass.
- Journey, Faith & Life, Phase 3 and parish search suites pass. Search regression is 303/303.
- **Resource search is now 12/14.** The two failing checks expect recordings that are now held. Search behaves
  correctly, the tests were not changed, and updating their expected targets needs the owner's approval.
- Safety searches remain 15/16 (the documented exception; the test is unchanged).
- axe found 0 violations in 16 runs on changed and emptied pages.
- All three PDF links return HTTP 200, and the card appears on all approved pages.
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.**

## Update: multimedia Phase 6 (2026-11-29)

**Added:** 37 Level 1 recordings, 2 Level 2 episodes (39 in total) and the USCCB Lectio Divina guide.

**Coverage:** **166 of 198 topics (83.8%)**. The Eastern Orthodoxy page now has a recording.

**Tests:**
- The held-recordings test (`lib/held.test.ts`) is new; unit tests now run 39/39.
- Resource search was corrected to 14/14 (owner-approved).
- Safety remains 15/16, unchanged.

**Checks:**
- The build produces all 236 pages.
- Links and citations pass; search 303/303.
- Journey, Faith & Life, Phase 3 and parish suites pass.
- axe: 0 violations in 22 runs.
- All four PDF guides return HTTP 200.
- No held recording appears in the registry, search, Saved items or built pages.
- `npm audit --omit=dev`: 0 vulnerabilities.

**Verdicts are unchanged.**

## Update: Phase 6B, Mary, Saints & Martyrs, Release 1 (2026-11-29)

**Added:**
- The category is renamed **Mary, Saints & Martyrs**; its slug, `/category/mary-and-the-saints`, and every existing URL and bookmark are unchanged. It has seven collections, with **Young Saints & Martyrs** first and featured.
- **24 saint and martyr profiles** covering **29 named people** (five shared profiles), **3 foundational topics** (canonization, martyrdom, Doctors of the Church) and an expanded *What is a saint?*. Details and verification: `docs/evidence/saints.md`.
- 50 source documents and primary texts (Vatican, Dicastery for the Causes of Saints, public-domain texts) and 18 Level 1 recordings. Martyrdom recordings are held for qualified review.

**Coverage, reported separately:**
- Original curriculum (frozen 198-topic baseline): **166/198 (83.8%)**, unchanged.
- New foundational topics: 2/3.
- Saint and martyr profiles: 12/24 (50%).
- Application-wide: 180/225 topics (80.0%).

**Checks:**
- Lint, typecheck and unit tests 39/39 pass; the build produces **263 pages** (236 + 27).
- Links (5,506 on 258 pages), Catechism (629) and inline citations: 0 problems.
- Search 303/303; resource search 14/14; journeys 37/37, 24/24, 36/36, 22/22, 10/10.
- New Phase 6B suite: **877/877**. It covers individual names and spellings, shared-profile anchors, collections, duplicates, status labels, Marian content, URLs and bookmarks, the young martyr note and search safety.
- Held recordings: 0 problems in 1,571 built files.
- axe: **0 violations in 64 runs**, mobile in light and dark plus desktop, with no horizontal overflow.
- `npm audit --omit=dev`: 0 vulnerabilities. A newly published advisory in `minimatch` affects only development tooling (`@typescript-eslint`, 7 moderate); dependencies were not changed.

**Still open:**
- **P0-8 remains a pre-beta blocker:** safety is 15/16, unchanged and not weakened.
- Every Phase 6B page needs the qualified reviews listed in `docs/evidence/saints.md` §6 before public release.

**Size:** search data grew from about 1.20 MB to 1.35 MB raw (+12%; the search page is 376 KB gzip). The plan's estimate of 3–5% was too low. Topic pages are 74–84 KB, in line with existing topics. No new dependencies or client components.

**Verdicts are unchanged.**

## Update: Phase 6B closeout and Phase 7, Faith & Life and Spiritual Warfare (2026-11-29)

**Phase 6B closeout:**
- The saints, held-recording and search-safety checks are now in the repository: `npm run check` (see `README.md`).
- The Pedro Calungsod flee-or-stay sentence is held.
- 8 martyrdom candidates were added to the held list (47 unique).

**Phase 7:**
- 19 new recordings and 2 reused; 17 more sensitive candidates held (**64 unique**).
- Baseline coverage **178/198 (89.9%)**; Faith & Life 7/12; Spiritual Warfare 7/10; application 192/225.
- The homepage suffering and death questions remain held; their new candidates are held too.

**P0-8:** technically resolved: safety 16/16 with the test unchanged, and 36/36 in the wider check. It awaits safeguarding sign-off.

**Search engine change:**
- "-ing" words of seven or more letters now match their base word ("abusing" → "abuse"), with a unit test.
- Keywords were added to Raising children in faith, Forgiving others and Grief and Hope.
- The saint collections no longer use "kids" or "children" as search words.

**Checks:**
- Lint, typecheck and unit tests **40/40** pass; the build produces 263 pages.
- Links (5,518), Catechism (629) and inline citations: 0 problems.
- Search 303/303; resource search 14/14; journeys 37/37, 24/24, 36/36, 22/22, 10/10.
- Safety 16/16; `check:safety` 36/36; `check:held` 0 problems in 1,979 files; `check:saints` 872/872; curriculum passes.
- axe: 0 violations in 24 runs.
- `npm audit --omit=dev`: 0.

**Performance (laboratory):** the search page is usable after 0.24 s on desktop, 3.7 s on Slow 4G with a 4× slower CPU, and 7.5 s on 3G. Queries return in 11–69 ms. No architectural change; noted for Phase 8.

**Dependencies:** 7 moderate development-only advisories, all from one `minimatch` issue reached through `typescript-eslint` 8.72.2. Lint only, not shipped. A lockfile-only fix to 8.74.0 is available and was not applied.

**Verdicts are unchanged.**

## Update: Educational Paths & Catholic Studies, batch E1 (2026-11-28)

The plan is approved (`docs/educational-paths-plan.md`, with decisions). E1 is implemented and awaiting approval. **All earlier findings, P0 blockers and V1 closeout requirements remain open and unchanged.**

**New release blockers for the curriculum:**

| ID | Item | Owner | Closes when | Status |
|---|---|---|---|---|
| P0-11 | Advanced Catholic Studies complete | Owner | Batches E2–E6 implemented and approved; no subject published without its lessons (decision 7) | **Not started** (framework only; all 17 subjects "in preparation") |
| P0-12 | Qualified academic review | Owner, academic reviewers (not contacted) | Each published subject reviewed by a qualified theologian or philosopher; Church history by a historian; sensitive lessons (bioethics, sexual ethics) by pastoral and safeguarding reviewers (plan §15) | **Not started** |
| P0-13 | Curriculum resource verification | Claude, then the owner | Every resource has the full record (plan, "Further requirements"); all links checked; prices dated; no unauthorized copies | **Not started** |

- **Superseded status (noted 2026-12-19):** "framework only" above was the state at E1. Batches E2–E6 have since been
  implemented: all 17 subjects and 216 lessons are written (see the E6 update below and the Phase 8 inventory, which
  prevails). Their qualified academic review (P0-12) has still not started, so no subject is approved.
- **Review packages** for E2–E6 will be prepared with each batch (plan §15); none has been sent.
- **Foundations (E1)** adds no new article text. Its unit descriptions and "read alongside" choices join review package 1 (pastoral) and package 3 (OCIA director). The OCIA director should also confirm the Journey and Foundations split.
- **A controlled private beta** may include E1 before E2–E6 if its existing release conditions are met (decision 7).

**E1 verification (automated; human testing still required, P0-5):**
- **Build:** 266 static pages (+3: `/learn`, `/learn/foundations`, `/learn/studies`); typecheck and lint clean.
- **Unit tests:** 43/43.
- **`npm run check`:**
  - safety searches 70/70;
  - held recordings 64 with 0 problems (1,189 search entries);
  - saints 895/895;
  - **new `check:learning` 315/315**. It checks every Foundations topic link and next-step link, all eight `/start#stage-n` anchors and their targets, the kept Journey anchors and OCIA sections, the Discover card order, that no unfinished Advanced subject is linked, that all 225 topic pages are still built, and 11 search expectations.
- **Other suites:**
  - search regression 303/303;
  - journey 37/37 and 24/24;
  - parish 10/10;
  - Faith & Life 36/36;
  - Phase 3 22/22;
  - resource search 14/14;
  - Catechism references 629, 0 problems;
  - internal links 5,415 on 258 pages, 0 problems.
- **Accessibility (automated DOM audit, 390px):** on `/learn`, `/learn/foundations`, `/learn/studies`, `/start` and `/explore`:
  - one h1 per page, no skipped heading levels, no duplicate ids;
  - no tap target under 24px;
  - all links named. The 32 links the audit flagged on `/start` sit inside the collapsed OCIA section and do have text.
  - Checked in light and dark mode, desktop and 390px mobile; no horizontal overflow.
- **Size:**
  - `/learn/foundations` 160 KB (19 KB gzipped);
  - `/start` 121 KB (18 KB gzipped);
  - search data +7 KB (about 0.5%); no new client JavaScript.

## Update: Advanced Catholic Studies, batch E2: subjects 0–3 (2026-11-28)

E1 approved and committed (`350bed9`). E2 is implemented and awaiting approval. **All earlier findings, P0 blockers and V1 closeout requirements remain open and unchanged.**

**Blocker status:**
- **P0-11 (curriculum complete before public launch):** in progress. Subjects 0–3 are published; 4–16 are in preparation, with no pages or links.
- **P0-12 (qualified academic review):** not started. Review package 11 has been prepared, covering 50 lessons; reviewers have not been contacted.
- **P0-13 (resource verification):** done for E2 resources at the availability level. All 253 lesson resources have dated records; 259 URLs were checked on 2026-11-28 (the podcast site with a slower re-check). This is availability checking only; content review is part of P0-12.

**New items:**
- **D10 (owner decision):** may Open Yale PHIL 176 (Kagan) be linked for its lectures on dualism and physicalism? Its course description includes the permissibility of suicide. It is excluded until a decision and safeguarding review.
- **D11 (owner decision):** E2 recommends no paid course, because none could be verified as adding value with confirmed access and price. Keep it that way for philosophy, or research candidates in E3+?
- **P1-10:** biblical and classical languages have no verified free grammar. Find one or leave the topic out.

**E2 verification (automated; human testing still required, P0-5):**
- **Build and code checks:** 320 static pages (+54); typecheck and lint clean; unit tests 44/44 (+1: lesson bookmarks).
- **`npm run check`:**
  - safety searches 70/70;
  - held recordings 64, with 0 problems (1,472 search entries);
  - saints 895/895; learning 355/355;
  - **new `check:studies` passes.** It checks every lesson's free path, references, dated records and absence of affiliate codes; every built subject and lesson page; every resource link and access, perspective and library label; every internal link; the previous/next chain; search findability and topic precedence; no study page under crisis guidance; title-only indexing; Saved.
- **Other suites:** search regression 303/303; journeys 37/37 and 24/24; parish 10/10; Faith & Life 36/36; Phase 3 22/22; resource search 14/14; Catechism references 629 and inline citations, 0 problems.
- **Accessibility (automated DOM audit, 390px):** studies hub, two subject pages and three lessons. One h1 per page, no skipped heading levels, no duplicate ids, no non-inline target under 44px, all links named, no horizontal overflow; Discover marked in the navigation.
- **Browsers:** checked in light and dark mode, desktop and mobile. A real Save click on a lesson appeared on Saved under "Advanced Catholic Studies lessons", then was removed.
- **Size:** search data +8.0% (1,476,558 bytes); lesson pages about 79–83 KB (13–14 KB gzipped); no new client JavaScript; no new dependencies.

## Update: E2 closeout (2026-11-28)

E2 is conditionally approved and the closeout is complete. **All earlier blockers remain open.**

- **D10:** resolved as *hold*. The course page and seven candidate lectures are on the held list (72 entries); `check:held` and `check:studies` enforce it. Publication conditions are in `docs/evidence/studies.md`.
- **D11:** continuing. Paid courses will be researched through E3–E6, with no quota.
- **P1-10 (Latin and Greek):** kept open for the Scripture and primary-source subjects.
- **P0-13 (resource verification), corrected:**
  - Access, reconciled: 253 resources = 231 free (229 with no sign-up, 2 with registration) + 22 commercial books.
  - Verification levels: availability verified for all 253; relevant section reviewed for 18 references in 7 lessons; no substantive or academic review.
  - The earlier "251 free" figure was wrong.
- **Representative review:** 5 lessons. Corrections are recorded in `docs/evidence/studies.md`.
- **Search on slow networks:** unchanged from Phase 8.
  - Slow 4G: usable in 3.87 s.
  - 3G: 7.77 s.
  - 630 KB transferred; 398 KB gzipped search page.
  - Queries: 10–71 ms.
- **Verification after corrections:**
  - build: 320 pages;
  - unit tests: 44/44;
  - `npm run check`: safety 70/70, held 72 with 0 problems, saints 895/895, learning 355/355, studies 3,587/3,587;
  - all other suites unchanged.

## Update: Advanced Catholic Studies, batch E3: subjects 5–8 (2026-11-28)

E2 approved and committed (`e89b41a`). E3 is implemented and awaiting approval. **All earlier findings and blockers remain open and unchanged.**

**Blocker status:**
- **P0-11 (curriculum complete):** in progress. Subjects 0–3 and 5–8 are published; 4 and 9–16 are in preparation.
- **P0-12 (academic review):** not started. Package 11 extended to subjects 5–8, with a Scripture scholar, a Church historian and a patristics scholar recommended.
- **P0-13 (resource verification):**
  - Availability verified for all 459 resources. The 23 Bible links were verified in a browser, because the USCCB site blocks automated checks.
  - Relevant section reviewed: 113 references.
  - Limitation recorded: no video transcripts could be reviewed.
- **P1-10 (ancient languages):** partly closed. There are now free tools for Hebrew, Greek and Latin and public-domain grammars for Greek, ecclesiastical Latin and Hebrew. No free modern classical Latin grammar was verified.
- **D11 (paid courses):** continuing. None recommended in E3.

**Permissions additions (package 10):** the hosting basis of the papalencyclicals.net council translations (already flagged for earlier councils); USCCB NABRE linking; Open Yale (CC BY-NC-SA); Internet Archive public-domain grammars.

**Safeguarding additions (package 8):** martyr accounts describe violence; two Yale Old Testament lectures mention rape in academic discussion. All study pages are excluded from crisis search (tested). Held entries: 72, unchanged.

**E3 verification:**
- **Build and code checks:** 366 pages; typecheck and lint clean; unit tests 44/44.
- **`npm run check`:**
  - safety 70/70;
  - held 72, with 0 problems;
  - saints 895/895;
  - learning 355/355;
  - studies 6,679/6,679 (adds E3 search expectations, topic precedence for Nicaea, the Bible, sola scriptura and infallibility, and the rule that no YouTube video may be marked reviewed).
- **Other suites:** search regression 303/303 and all other suites unchanged.
- **Accessibility (automated, 390px):** seven E3 pages clean (one h1, no skipped levels, no duplicate ids, no target under 44px, no overflow).
- **Performance:** slow 4G usable in 3.96 s; 3G in 7.99 s. One slow-4G run failed to detect results (a harness timing failure) and was re-run.
- **Static export:** about 12,960 files against 20,000.

## Update: E3 closeout (2026-11-28)

E3 is conditionally approved and the closeout is complete. **All earlier blockers remain open.**

**Search defect, fixed:**
- **The defect:** on slow connections, text typed into the static fallback search box before the interactive search mounted (about 260 ms after the load event) was discarded. In 32 cold loads on slow 4G and 3G, all 32 lost the typed text.
- **The fix:** one change in `components/search.tsx`; the interactive search starts from the fallback box's text.
- **After the fix:** 32 of 32 runs succeed. Results ready: slow 4G median 3.87 s (worst 3.88 s); 3G median 7.83 s (worst 7.85 s). Subsequent queries: 6–8 ms.
- **Still open:** real-device testing (P0-5) and decision D8 (brotli hosting; possibly a lighter index), because 3G remains slow.

**Permissions (package 10), unresolved:**
- papalencyclicals.net council texts are "taken from *Decrees of the Ecumenical Councils*, ed. Norman P. Tanner" (copyrighted). E3's early-council lessons now use the public-domain NPNF translation; the registry's existing Tanner links (used by topic pages) and the Lateran IV, Florence, Trent and Unam Sanctam pages remain to be confirmed.
- The 1995 Vatican clarification on the filioque is linked from EWTN, a third-party copy (no vatican.va copy found).
- No substantial copyrighted passages are reproduced.

**Safeguarding (package 8):** content notes added to the martyrdom lessons; Yale lecture notes added. Crisis-search exclusion and the 72 held entries are unchanged.

**Filioque:** one new lesson (Subject 8). The theology of the procession is reserved for Subject 9 and the dialogue for Subject 14.

**Verification:** 367 pages; all checks pass (see the closeout report).

## Update: Advanced Catholic Studies, batch E4: subjects 9–11 (2026-11-28)

E4 is implemented and awaiting the owner's approval. **All earlier blockers remain open.** Nothing was deployed or purchased, no account was created, and no reviewer was contacted.

**Content:** 38 lessons in 12 modules (subjects 9–11), with a complete free path in every module, enforced at build time. One optional paid course and 17 optional books.

**Verification:**
- **Code:** lint and typecheck clean; 408 pages build; 44 unit tests pass.
- **Content checks:** studies 10,386 checks; learning 355; saints 895; search safety 70/70.
- **Held items:** 72 held items with 0 problems.
- **Search and links:** search regression 303/303; internal links 0 problems.
- **Dependencies:** production audit clean; no new dependencies.
- **Layout:** all 41 E4 pages checked at 390 px and 1280 px, in light and dark mode (164 page views): no control under 44 px, no horizontal overflow, no console errors.

**Held protection:** the held-resource check caught a held recording ("Angels and Demons", Aquinas 101) that had been added under a new ID during E4. It was removed; all 72 remain held.

**Search performance (laboratory):**
- **Runs:** 32 of 32 cold loads succeed, including all 16 that type before the interactive search loads.
- **Slow 4G:** results ready in a median 3.98 s (worst 3.99 s).
- **3G:** median 8.04 s (worst 8.08 s).
- **Queries:** 6–8 ms.
- **Payload:** the search page is 432 KB gzipped.
- **Still open:** real-device testing (P0-5) and the search-size decision (D8).

**Permissions (package 10), unresolved and added:**
- *Benedictus Deus* and the Vatican I and *Ineffabilis Deus* texts on Papal Encyclicals: translators not credited.
- The Orange canons on Fordham: translation not credited.
- BookOfConcord.org: edition and rights to confirm.
- The existing Tanner and EWTN flags remain.

No substantial copyrighted passage is reproduced.

**Review:** items 11.18–11.24 added. A systematic theologian, with Orthodox and Lutheran or Reformed readers, should review subjects 9–11 before release. Package 8: an optional pastoral note on the hell lesson.

**Known limitations:**
- The Joint Declaration PDF cannot be examined automatically.
- OAPEN's bot protection prevented re-checking one optional open-access book.
- Video captions are unavailable, so videos stay at availability level.

## Update: E4 closeout (2026-11-28)

E4 is conditionally approved and the theological coverage closeout is complete. **All earlier blockers remain open.** Nothing was deployed or purchased, no account was created, and no reviewer was contacted.

**Content:** three lessons were added (Mysteries of Christ's Life; Resurrection; Predestination, Grace and Human Freedom). The curriculum now has 134 lessons, 735 resources and 362 section-reviewed references, with a complete free path in every module.

**Pastoral notes:** approved wording on the hell and predestination lessons, using a new optional `pastoralNote` field, enforced by a check. Pastoral and safeguarding review (packages 1 and 8) is still required.

**Paid courses:** two further optional Notre Dame STEP courses (Ecclesiology; Creation), $99 each, verified 2026-11-28. Two others were not added, because their pages name no instructor.

**Coverage commitments:** Palamas and the essence–energies distinction, laity and religious life, the Eastern Catholic Churches, and liberation and feminist theologies are placed in Subjects 12–15 (E5–E6). They must be completed before final curriculum approval.

**Verification:**
- **Code:** lint and typecheck clean; 411 pages build; unit tests pass.
- **Content checks:** all regression checks pass; 72 held items with 0 problems; crisis search unchanged.
- **Search:** 12/12 cold loads succeed (slow 4G median 4.00 s; 3G median 8.08 s).
- **Layout:** no problems found in the layout audit.

**Limitation resolved:** OAPEN was confirmed in a browser.

**Limitations remaining:**
- The Joint Declaration PDF cannot be examined automatically.
- Video captions are unavailable.
- Two STEP course pages name no instructor.

## Update: Advanced Catholic Studies, batch E5: subjects 12–13 (2026-11-28)

E5 is implemented and awaiting the owner's approval. **All earlier blockers remain open.** Nothing was deployed or purchased, no account was created, and no reviewer was contacted.

**Content:** 36 lessons in 10 modules (subjects 12–13), with a complete free path in every module. The curriculum now has 170 lessons and 932 resources.

**Pastoral and safeguarding:**
- **Notes:** seven pastoral notes and three content notices. The end-of-life notice includes 988 and findahelpline.com. Checks keep them all in place.
- **Abuse reporting:** the spiritual-direction lesson links abuse reporting and states that abuse goes to civil authorities and the diocese.
- **Review required:** the bioethics and sexual-ethics lessons need pastoral review (packages 1 and 8) before release.
- **Unchanged:** crisis-search exclusion and the 72 held recordings.

**Current law:** Traditionis Custodes was checked as current on 2026-11-28. Liturgical law can change, so this needs re-checking before release.

**Verification:**
- **Code:** lint and typecheck clean; 449 pages build; unit tests pass.
- **Content checks:** all regression checks pass.
- **Layout:** 152 page views, with no problems found.
- **Search:** 32/32 cold loads succeed (slow 4G median 4.10 s; 3G median 8.27 s; queries 6–8 ms).
- **Payload:** 453 KB gzipped.

The 3G time now exceeds 8 seconds, which strengthens the case for decision D8.

**Permissions (package 10), added:**
- the Peers translations on CCEL;
- Quo Primum on Papal Encyclicals;
- the Catholic Culture copy of the 1996 Eastern instruction.

**Limitations:**
- No authorized free Eastern Catholic catechism was confirmed (a pirated copy was rejected).
- Video captions are unavailable.

## Update: Advanced Catholic Studies, batch E6: subjects 4 and 14–16 (2026-11-29)

E6 is implemented and awaiting the owner's approval. **All 17 subjects are now written, but none has had qualified academic review. The curriculum is not approved, and the site is not ready for public release. All earlier blockers remain open.** Nothing was deployed or purchased, no account was created, and no reviewer was contacted.

**Content:** 46 lessons in 18 modules (subjects 4 and 14–16), with a complete free path in every module. The curriculum now has 216 lessons in 77 modules and uses 1,066 resources.

**Pastoral and safeguarding:**
- **Notes:** three pastoral notes (doubt; suffering; AI companionship, with 988 and findahelpline.com) and one content notice (the Shoah). Checks keep them in place.
- **Unchanged:** crisis-search exclusion of all study pages and the 72 held recordings.
- **Review required:** the comparative-religion lessons need review by readers from those traditions (package 11, items 11.37–11.38).

**Current documents:** *Antiqua et Nova* (2025), *Magnifica Humanitas* (2026), and the 2026 DDF notes *A Journey of Hope* and *Venite ad me* were checked on vatican.va on 2026-11-29. AI teaching may develop, so this needs re-checking before release.

**Verification:**
- **Code:** lint and typecheck clean; unit tests pass (44/44); 499 pages build.
- **Content checks:** safety 70/70, held 72/72, saints 895/895, learning 355/355, studies 17,610/17,610.
- **Links:** 248/248 E6 links live (two confirmed in a browser).
- **Layout:** 208 page views at 390 and 1280 px, light and dark, with no problems found.
- **Search:** 32/32 cold loads succeed (slow 4G median 4.25 s; 3G median 8.59 s; queries 6–10 ms).
- **Payload:** 478 KB gzipped.

**Fresh static export** (a scratch copy with `output: "export"` only):
- 14,161 files: 11,135 parish data files and 3,026 application files;
- 154.9 MB (213 MB on disk);
- largest file 2.6 MB;
- about 29% under Cloudflare Pages' 20,000-file limit.

The application file count has roughly doubled since Phase 8, because pages now also emit segment files. The 3G search time (8.6 s) and the export file count both belong to final technical optimization (D8, D1), which has not begun.

**Permissions (package 10), added:** the Galileo letter on Fordham; the Maritain Center's online books; the St Andrews articles; the CCEL *Pensées* and *Orthodoxy*.

**Limitations:**
- No free translation of *On Free Choice of the Will* or the *Itinerarium*, and no free Gilson, Congar or Palamas texts.
- No openable Pentecostal statement of faith.
- Video captions remain unavailable.

## Update: F1, Final Curriculum Reconciliation (2026-11-29)

F1 is complete and awaiting the owner's approval. Full report: `docs/final-curriculum-reconciliation.md`. **All P0 release blockers remain open.** Nothing was deployed or purchased, and no reviewer or rights holder was contacted.

**Totals recalculated from the repository:**
- 225 topics;
- 17 subjects, 77 modules, 216 lessons;
- 1,065 unique lesson resources (one duplicate merged): 882 created for Advanced Studies and 183 reused;
- 1,559 lesson–resource references, of which 699 are section-reviewed;
- 72 held recordings;
- 499 pages;
- 5 optional paid courses.

**New findings (none release-blocking):**
- capital punishment is not covered anywhere (P1);
- `reading-bonaventure` has no primary text; the CCEL candidate needs a rights check (P1);
- the Pentecostal tradition is a name only (P1);
- the Joint Declaration quotations need human verification (P1);
- the `miracles` lesson has no Catholic source in its free path (P1);
- Foundations omits the Sunday and Communion practice topics (P1, F3);
- beginners face several similarly named entry points (P1, F3).

**Corrections made:**
- one duplicate resource merged;
- "eleven units" corrected to ten in five places;
- a patristic citation that linked to a non-existent Bible chapter corrected.

**P0-10 evidence:** every registry link that refuses automated requests was opened in a browser on 2026-11-29 (112 pages, including all 68 Bible chapters in the registry). All open correctly. The owner should compare these with the Phase 8 list before closing P0-10.

**Verification:** lint and typecheck clean; tests 44/44; build 499/499; safety 70/70; held 72/72; saints 895/895; learning 355/355; studies 17,610/17,610.

## Update: F1 closeout (2026-11-29)

These are the owner-approved limited corrections; record in `docs/final-curriculum-reconciliation.md` §21. **All P0 blockers remain open except P0-10, which is recommended for closure** (link availability only; evidence in `docs/evidence/p0-10-link-reconciliation.md`).

**Content:**
- capital punishment added to `/topic/human-life-dignity` and Subject 13 (CCC 2267, 2018; CDF letter and rescript; *Evangelium Vitae* 56; *Fratelli Tutti* 263–270; *Dignitas Infinita* 34; Aquinas as a historical position);
- a Pentecostal tradition page from the official Assemblies of God and Church of God statements;
- Catholic primary sources in the miracles lesson (*Dei Filius* ch. 3; Summa I q. 105 a. 7).

**Permissions:**
- The Boas *Itinerarium* (renewed 1981) and Gilson's *Reason and Revelation* (renewed 1965) are in copyright, so neither is linked; a check forbids it.
- The Joint Declaration quotations match two readable copies; human verification against the official PDF is retained.

**Review plan:** consolidated assignments adopted, with package 12 (accessibility and usability) added. 117 items.

**Counts:**
- 225 topics; 216 lessons;
- 1,070 unique lesson resources (887 created for Advanced Studies);
- 1,570 references, 710 section-reviewed;
- 500 pages; 72 held; 5 paid courses.

**Deferred:** F3 (Foundations practice topics; a beginner starting point; Discover terminology; the three paths) and F2 (a Bible-citation regression check, D8, D1). Proposed: **BS0, Liturgical Bible Study research and planning** (not started).

**Verification:** lint and typecheck clean; tests 44/44; build 500/500; safety 70/70; held 72/72 (2,308 search entries, 3,678 files); saints 895/895; learning 355/355; studies 17,695/17,695; layout of the changed pages 24 views with no issues.

## Update: DL0, Daily Catholic Companion research and planning (2026-11-29)

**P0-10 closed** by the owner for link availability only (row above). **All other P0 blockers remain open.**

**DL0** (research and planning only; nothing implemented or published): see `docs/daily-catholic-companion-plan.md` and `docs/evidence/dl0-research-log.md`.

**Proposed:** the Daily Catholic Companion as the flagship initiative before public launch, in milestones DL1–DL9. Recommended order:
1. Calendar;
2. Today and Readings;
3. Prayer Companion;
4. Saints;
5. Examination of Conscience;
6. Bible Study;
7. Novenas;
8. Journeys;
9. Integration.

**Findings with release implications:**
- **Mass readings:** the full text cannot be reproduced without a CCD licence. References plus links to USCCB are proposed.
- **Examination of conscience:** needs priest, clinical, safeguarding and moral-theology review before any beta.
- **Export headroom:** the planned content would take the export from 14,161 to about 15,300 files (of 20,000), so F2's D1 and D8 should be scheduled no later than DL9.
- **Roadmap gap:** the F4–F7 release roadmap is not recorded in project documents.

## Update: DL0 closeout, owner decisions and release roadmap (2026-11-29)

**DL0 approved** with the decisions in `docs/daily-catholic-companion-plan.md` §26:
- order DL1–DL9, with DL6 split into A, B and C;
- the Today card plus `/today`, and the Practice tab renamed "Today" (to validate);
- a static-first calendar, subject to verification;
- references and links for the readings (no licence; no contact with CCD);
- all three Bible-study cycles before launch;
- comprehensive saint coverage;
- no novena tracking;
- reviewed external examinations for children and teenagers.

**Formal release roadmap (after DL):**

| Milestone | Scope |
|---|---|
| F2 | Technical optimisation: search payload, export file count, Bible-citation regression protection, reliability and performance verification. Parts may run in parallel with DL4–DL6 |
| F3 | UX and accessibility: beginner entry points, Discover terminology and navigation, Foundations additions, daily-experience integration, human usability and accessibility testing |
| F4 | Qualified review and permissions: theological, Scripture, liturgical, pastoral, clinical, safeguarding, copyright, multimedia. Reviews may begin earlier when authorised |
| F5 | Hosting and deployment readiness: limits, privacy notice, security headers, HTTPS, access controls, data refresh, rollback, financial safeguards |
| F6 | Private beta: approved invite-only testing, representative users, feedback, actual access controls, content restrictions |
| F7 | Public launch: blockers resolved, final production verification, owner approval, a sustainable maintenance plan |

**Baselines before DL1** (2026-11-29; code identical to `d44062c`):
- 500 pages;
- static export 14,167 files (11,135 parish and 3,032 application files), 155.3 MB;
- search 2,308 entries, 1.97 MB raw, search page 481 KB gzipped;
- 32/32 search runs (slow 4G median 4.26 s; 3G median 8.61 s).

**Projection after DL (expected):** about 15,760 files (79% of 20,000) and about 2,570 search entries. Re-measured after DL1, DL2, DL4, each DL6 phase and DL9.

**All P0 blockers remain open except P0-10** (closed for link availability only).

## Update: DL1A, calendar research and verification (2026-11-29)

**Research only:** `docs/evidence/dl1-calendar-verification.md`. No application change. All P0 blockers remain open except P0-10 (link availability only).

**New review items proposed for DL1B:**
- a liturgical specialist reviews the calendar data and rules;
- a copyright reviewer confirms that calendar facts (dates, ranks, titles, Lectionary references) may be compiled from the USCCB calendars without reproducing their text.

## Update: DL1B, calendar implementation and data verification (2026-11-29)

**What changed:**
- a calendar data foundation only: no route, interface or navigation change;
- `public/liturgy/2025.json` … `2031.json` (7 static files, 1.43 MB raw, about 116 KB gzip in total).

**What it was checked against:**
- an automated comparison with the USCCB calendars: 1,432 dates matched;
- a reconciliation with 0 unexplained differences;
- `npm run check:liturgy` (part of `npm run check`).

**Baselines kept:** 500 pages; 2,308 search entries; JavaScript unchanged; export 14,174 files (70.9% of the 20,000-file limit).

**Release blockers:**
- All earlier P0 blockers stay open, except P0-10 (link availability only).
- New: **4.6**, a liturgical specialist reviews the calendar data. P0 before any page shows the calendar publicly.
- New: **10.11**, a copyright reviewer confirms that compiling the calendar facts is acceptable. P0; the copyright review blocker stays open.
- The 17 transcription corrections await visual confirmation on the PDF pages (part of 4.6).

## Update: DL1C, calendar page (2026-11-29)

**The page:**
- `/liturgical-calendar` exists but is not linked from navigation or the homepage, and it asks search engines not to index it (`noindex`).
- It is **not private**: anyone with the address can open it.
- Linking it, or showing calendar data anywhere public, waits for review items 4.6 (liturgist), 10.11 (copyright) and the new **12.4** (assistive-technology test of the calendar page, P0 before the calendar is linked).

**Baselines:**
- 501 pages (500 plus the calendar);
- 2,308 search entries, with the search payload unchanged;
- export 14,181 files (70.9% of the Cloudflare limit);
- JavaScript +27.5 KB, the calendar page only.

**Release blockers:** all earlier blockers stay open, except P0-10 (link availability only).

## Update: DL2, Today with Christ (2026-11-29, development only)

**What changed:**
- `/today` (`noindex`) and a homepage card that reads the calendar.
- Navigation now offers Today in place of Live the Faith; `/live` and every deep link remain.
- **The homepage now shows calendar information.** The calendar's release blockers therefore apply to the homepage before any public release: 4.6 (liturgist), 10.11 (copyright) and 12.4 (assistive technology, now covering `/today` and the homepage card).
- `noindex` and unlinked routes are not access control. Do not deploy until the owner decides.

**Baselines:** 502 pages; 2,310 search entries; export 14,188 files (70.9%); homepage JavaScript +4.1 KB gzip.

**Accessibility:** the DL1C header overflow at 200% text is fixed. The homepage "Explore the Faith" grid overflows by 52 px at 1280 px with 200% text; this is recorded for F3.

**Release blockers:** all earlier P0 blockers remain open, except P0-10 (link availability only).

## Update: DL3, Prayer Companion (2026-11-29, development only)

**What changed:**
- `/prayer` and 14 collections (`noindex`; not access control).
- The Today page and homepage card now show and link prayers.

**New review blockers before the Prayer Companion is public:**
- 2.12: theological and pastoral review of the 20 original prayers and the explanations;
- 7.6: clinical review of the seasons-of-life and protection wording;
- 9.6: deliverance-ministry review of Spiritual Protection;
- 10.12: copyright confirmation of the public-domain prayer texts;
- 4.7: liturgical review (P1);
- 12.5: assistive-technology test (P1).

**Baselines:** 517 pages; 2,325 search entries; export 14,279 files (71.4% of the limit); homepage JavaScript unchanged.

**Release blockers:** all earlier blockers remain open, except P0-10 (link availability only). The calendar blockers (4.6, 10.11, 12.4) continue to apply to the homepage and Today.

## Update: DL3 closeout and DL4A (2026-11-29)

**DL3 closeout:** 5 prayers added from *Blessed Be God* (Kenedy, 1925, public domain, read on the page), making 48 prayers. Item 10.12 now covers 26 public-domain texts. The original morning prayer on Today is titled "written for Catholic Companion".

**DL4A:** a plan only (`docs/saint-of-the-day-plan.md`). New review needs for DL4B content are listed there (§9; scope reduced on 2026-11-29) and will be added to the review packages when that content exists.

**Release blockers:** all remain open, except P0-10 (link availability only).

## Update: DL4 Saint of the Day (2026-11-29)

**New review items:** 2.13, 4.8, 5.6, 6.8, 7.7, 8.8, 10.13 and 12.6.

**Not featured on Today until their review is done:** young saints, martyrs, Molla, Monica and Bakhita (P0, item 8.8).

**Release blockers:** none closed. All remain open, except P0-10 (link availability only).

**F2:** search grew by 15.9 KB gzip.

## Update: DL5 Examination of Conscience (2026-11-30)

**New review items:** 1.10, 2.14, 4.9, 7.8, 8.9, 10.14 and 12.7.

**Children's and teenagers' examinations:** listed with a note, but they need safeguarding review before public recommendation (P0, item 8.9).

**Release blockers:** all remain open, except P0-10 (link availability only).
