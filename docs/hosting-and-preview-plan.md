# Hosting and qualified-reviewer preview plan (F5A, 2026-12-01)

**Status:** research and planning only, for the owner's approval. No account has been created, no domain bought and nothing deployed. Provider terms were checked against current documentation on 2026-12-01 (sources at the end); recheck them before signing up, because providers change their terms.

## 1. Three release stages

| | **Stage A: qualified-reviewer preview** | **Stage B: restricted private beta** | **Stage C: public release** |
|---|---|---|---|
| **Purpose** | Evaluation by qualified reviewers, **not** ordinary reliance on unreviewed spiritual, pastoral or clinical guidance | Real-world use by a few invited people, to find problems | Open use |
| **Audience** | The named reviewers in `docs/review/` (role codes only in the repository), plus the owner. Well under 50 people | 10–15 invited testers (`docs/beta-testing-plan.md`) | Anyone |
| **Content** | The full frozen baseline, because reviewers must see what they review. **Held content stays held** (72 recordings; the youth examinations). Nothing is presented as reviewed | The minimal scope in `docs/review/gating-matrix.md` §H. Some content is restricted until reviewed | Everything that has passed its reviews and permissions; anything that has not is corrected, restricted or removed |
| **Copyright** | Short attributed quotations and links already in the app, shown to a closed group for review. The owner should confirm this with the copyright reviewer (workstream 11) before sending | As in Stage A, subject to the owner's decision after advice (gating matrix §F) | All permission rows resolved or the material removed (P0-3) |
| **Access** | Real access control on **every** hostname: production, the `*.pages.dev` address, every preview deployment, and any custom domain. Email one-time PIN; allow-list of individual addresses | The same mechanism, with the testers' addresses | Public; no access control |
| **Approval gates** | Access control verified (§5, step 8); preview privacy notice published; reviewer instructions sent with the package; owner approval. **No clinical sign-off is needed for reviewers to evaluate, but the crisis notices stay in place** | Stage A gates, plus **every item in gating matrix §H "Reviewed before anyone has access"** (including 7.12–7.14 and P0-8) with corrections done, the beta welcome message, and owner approval | All 19 release blockers (`docs/release-readiness.md`) and every public-blocking register item (112) resolved, with written outcomes |

**Labels and disclaimers are not reviews.** "Reviewer preview", "first edition" and "not yet reviewed" notices tell people the status. They do not replace a review or a permission.

## 2. Hosting assessment

The app is a static Next.js site. The export is **14,457 files and 165.8 MB**; the largest file is 2.6 MB. Parish-data cells are about 11,100 of those files.

| Provider | Fits the export? | Real access control | Cost for this project | Verdict |
|---|---|---|---|---|
| **Cloudflare Pages (Free)** | **Yes.** Free plan: 20,000 files per site (paid: 100,000), 25 MiB per file, 500 builds a month, 1 build at a time, 20-minute build timeout. Static requests and bandwidth are free and unlimited | **Cloudflare Access** (Zero Trust Free: $0 for up to 50 users). It can protect preview deployments, the `*.pages.dev` domain and a custom domain, **each configured explicitly** | $0, plus an optional domain | **Recommended** |
| Cloudflare Workers with static assets (Free) | Yes: 20,000 files per version (paid: 100,000); static asset requests free and unlimited | Cloudflare Access | $0 | Equivalent. Cloudflare's newer direction, but Pages' built-in preview protection is simpler for this project. Revisit only if needed |
| GitHub Pages | Yes, within 1 GB (soft limit of 100 GB bandwidth a month) | **Private publishing only for organization-owned private repositories on Enterprise Cloud** | Free sites are public | **Not suitable for Stages A and B** |
| Netlify | Probably | Site-wide password protection appears to be a paid feature (unconfirmed on the pricing page); the Free plan uses 300 monthly credits | Paid for protection | Not recommended |
| Vercel (Hobby) | Probably | Vercel Authentication requires each viewer to have a Vercel account, and Hobby allows **one** external user. Password protection is paid (Pro, plus a $150 a month add-on) | Paid for protection | Not suitable |

### Why Cloudflare Pages with Access
- It meets every requirement at $0: HTTPS by default, custom domains, the existing `_headers` security headers (up to 100 rules), instant rollback to any successful production deployment kept (the last 100, or anything newer than 30 days), and no server code.
- It needs no account system, database or backend in the app: Access sits in front of the static site.

### Limits to watch
- **File count:** 14,457 of 20,000 (about 72%). The parish data is most of it. If a future parish refresh pushed the export over 20,000, the options are the paid plan (100,000) or merging cells, as in the F2 proposal. That would need approval.
- **Builds:** deploy-on-push is not used (§5), so build minutes are not a concern.

### Constraints found in this repository
- `public/parishes/` is **excluded from Git** (`.gitignore`), so a Cloudflare build triggered from GitHub would ship **without the parish data**. Use **Direct Upload** (§5) of a locally built `out/` folder, or a GitHub Action that builds and uploads.
  - Note: a Direct Upload project **cannot later be switched** to Git integration.
  - Dashboard drag-and-drop is limited to 1,000 files, so **Wrangler** is required (it allows 20,000).
- `next.config.ts` does not yet produce a static export. Decision D1 (`output: "export"`) was approved in principle in Phase 8 and re-verified, but it is a code change that waits for approval. The export used in F3D was built in a scratch copy with that one setting.
- `public/_headers` does not exist yet. The recommended headers are in `docs/release-readiness.md` §8. Adding them is a deployment-configuration change that needs approval.

## 3. Privacy and data flows (verified behavior, F3D baseline)

| Flow | What happens | Who receives what |
|---|---|---|
| **Search** | The query is matched in the browser; no request contains it. **But** the search page writes it into the address bar (`/search?q=…`) | It stays in browser history. If the page is reloaded or the link shared, the address (with the words) reaches the host's access logs. Decision D3 is still open (P1-3) |
| **Saved items** | One `localStorage` key on the device | Nobody |
| **Examination of Conscience** | Nothing typed or chosen is stored or sent (`check:examination`) | Nobody |
| **Location** | Requested only when "Use my current location" is pressed. Coordinates stay in memory, never in URLs or requests | Nobody |
| **Parish data** | The browser downloads the data cell for the area (about 50 km) from this site | The host sees which cell was requested, as an ordinary page-request log |
| **Map tiles** | Requested from `tiles.openfreemap.org` for the viewed area | OpenFreeMap (Hyperknot Software Kft.), through Cloudflare's CDN. Its policy says access logs omit IP addresses; error logs may include the IP address and URL, deleted after 7 days; IP logging only during incidents, up to 30 days |
| **External links** | New tabs. `Referrer-Policy: strict-origin-when-cross-origin` | The linked site receives only this site's origin |
| **Fonts, scripts** | Self-hosted; no third-party scripts, analytics or advertising | — |
| **Hosting** | Every request passes through Cloudflare | Cloudflare processes IP addresses and request metadata under its own privacy policy |
| **Reviewer authentication (Stages A and B)** | Cloudflare Access emails a one-time PIN to allow-listed addresses, then sets a `CF_Authorization` cookie (a signed token) for the session | Cloudflare processes the email address, authentication events and IP address. The owner sees them in the Access logs. The allow-list lives in Cloudflare, **not in the repository** |
| **Cookies** | The app sets none. **Under Access, Cloudflare sets the `CF_Authorization` session cookie**, which is strictly necessary for the protected preview. Cloudflare may set other security cookies; check this on the deployed site with the browser's storage panel | — |

**Conclusion:** the app collects no personal data itself. **The hosting and access providers do process personal data** (IP addresses; reviewers' and testers' email addresses). The privacy notice must say so. The draft is in `docs/privacy-notice-draft.md`.

## 4. Reviewer-preview safeguards (proposed; nothing implemented)

| Safeguard | Proposal | Implementation needed? |
|---|---|---|
| Invite-only | An Access policy that allows a list of individual email addresses (no domains, no "everyone"), with one-time PIN login and a session length of, for example, 24 hours | Cloudflare settings only |
| Every hostname protected | Production `*.pages.dev`, every preview deployment (`*.<project>.pages.dev`) and any custom domain, each with its own Access application, as Cloudflare documents | Cloudflare settings only |
| Not-for-reliance notice | (a) In the invitation and package: "This is a reviewer preview for evaluation; it has not had qualified review and is not for personal reliance." (b) Optionally, a small "Reviewer preview, not yet reviewed" line on every page, shown only in preview builds | (a) none; (b) **a small code change needing approval** |
| Reviewer instructions | The package (`docs/review/packages/…` or `parish-review-package.md`), plus `feedback-process.md` and the content version | None |
| Content restrictions | None for Stage A beyond held content; restrictions for Stage B as in gating matrix §H | Stage B restrictions need approval |
| Held content | Unchanged (`check:held`) | None |
| Copyright | Closed group only; nothing reproduced beyond the app's existing short quotations; confirm with the copyright reviewer | None |
| Preventing public access | Access on every hostname, then the verification in §5 step 8. `robots.txt`, `noindex` and unlinked pages are **not** access control | Settings, then verification |
| Version identification | Deploy a commit, record it in `docs/review/tracker.md`, and tell the reviewer. Cloudflare lists each deployment's ID; pass `--commit-hash` to `wrangler pages deploy` so it shows the commit too | None (an optional on-page version line would need approval) |
| Revoking access | Remove the address from the Access policy. Optionally revoke active sessions in Zero Trust | Settings |
| Rollback | Cloudflare Pages "Rollback" to any kept production deployment | Settings |
| Emergency withdrawal | Delete the Access allow-list (nobody can enter), or pause or delete the project | Settings |

## 5. Deployment plan (for later; requires the owner's approval at each marked step)

1. **Decisions first (owner):**
   - adopt D1 (`output: "export"`);
   - add `public/_headers` with the §8 headers;
   - choose a domain (optional for Stage A: the `*.pages.dev` address is enough);
   - decide D3 (search queries in the address bar).

   *The code and configuration changes need explicit approval.*
2. **Accounts (owner):** a Cloudflare account, then the Zero Trust organization on the **Free plan**.
   - **Open question:** Cloudflare's billing documentation says a payment method is required to *purchase* products, and does not say whether one is required to activate Zero Trust Free. If a card is requested, that conflicts with P0-6's "no payment method" condition. That is an owner decision (§7).
3. **Build (owner or developer):**
   - Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build` (with D1 the build writes `out/`) and `npm run check`.
   - Confirm that `out/` has fewer than 20,000 files and that `out/_headers` and `out/parishes/manifest.json` exist.
4. **Create the Pages project by Direct Upload.** Run `npx wrangler pages project create <name>`, then `npx wrangler pages deploy out --project-name=<name>`. Wrangler asks for a browser login, or uses `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, kept outside the repository.
5. **Access, before sharing any address:**
   1. Pages project → Settings → *Enable access policy*, which protects the preview deployments.
   2. Follow Cloudflare's "Enable Access on your `*.pages.dev` domain" steps, which protect production. Confirm that **two** Access applications exist.
   3. If using a custom domain: add it, then create a **separate** Access application for it. Cloudflare warns that without one, authentication renders but does not work.
   4. Login method: One-time PIN. Policy: *Include → Emails →* the reviewers' addresses.
6. **Security headers:** confirm in the browser that the `_headers` values are served (CSP, HSTS, `nosniff`, Referrer-Policy, Permissions-Policy) and that the map still works under the CSP.
7. **Privacy notice:** publish the Stage A version of `docs/privacy-notice-draft.md`, with the host details, and link it from the footer. *Linking it needs approval.*
8. **Verify that unauthorized access is blocked.** From a browser that is not logged in, and with `curl -sI`, check each of these. Each must return an Access redirect (`302` to `<team>.cloudflareaccess.com`) or `403`, **never content**:
   - the production `*.pages.dev` address;
   - a specific preview deployment address (`<hash>.<project>.pages.dev`);
   - the custom domain;
   - static assets directly: `/_next/static/…js`, `/search-index.json`, `/parishes/manifest.json` and one parish cell;
   - a deep page such as `/topic/why-become-catholic`.
9. **Deployment verification (after logging in):** run the production smoke checks: the home page, the Daily Catholic Companion page, `/start#ocia`, search including a crisis query, Find a Parish with the map, and the Rosary. Record the commit and deployment ID in the tracker.
10. **Rollback:** Pages → Deployments → *Rollback* on the last good deployment. For an emergency, empty the Access policy.
11. **Maintenance:**
    - *Liturgical calendar:* the yearly verification against the USCCB calendar as each year is published (2028 is partly provisional and 2029–2031 are provisional), using the existing calendar scripts and `check:liturgy`.
    - *Parish data:* refresh with the existing pipeline (P0-7), check the file count, redeploy.
    - *Dependencies:* `npm audit` and updates within the feature freeze.
    - *Each deployment:* the full verification first.

## 6. Recurring costs (estimates)

| Item | Cost |
|---|---|
| Cloudflare Pages Free | $0 |
| Cloudflare Zero Trust Free (up to 50 users) | $0 |
| OpenFreeMap | $0 (public instance) |
| Domain (optional) | The registrar's annual price for the chosen name. Not verified here; check at purchase |
| Paid fallbacks, only if ever needed | Zero Trust pay-as-you-go is $7 per user a month (annual) for more than 50 users; a paid Cloudflare plan for more than 20,000 files |

**Expected recurring cost for Stages A and B: $0, plus an optional domain.**

## 7. Risks and owner decisions

1. **Payment method:** if Cloudflare requires a card to activate Zero Trust Free, decide whether to accept that (free plan, no charges expected) or to look for another access mechanism.
2. **D1 and the `_headers` file:** approve these code and configuration changes before the first deployment.
3. **D3:** keep search queries in the address bar, or remove them (all searches, or crisis searches only).
4. **The preview-notice line on pages:** whether to add it, which is a small code change.
5. **Domain:** use `*.pages.dev` for Stage A, or buy a domain now.
6. **The file-count ceiling (72% used):** accept for now; revisit at the next parish refresh.
7. **Access mistakes are the main exposure risk.** A forgotten hostname, such as a preview deployment or a custom domain, would be public. Step 8 is mandatory before every invitation round, and after any change to domains or Access.
8. **Copyright for Stage A:** confirm with the copyright reviewer that showing the app's existing short quotations to a closed review group is acceptable.

## Sources (checked 2026-12-01)

**Cloudflare:**
- Pages limits: developers.cloudflare.com/pages/platform/limits/
- Pages known issues: developers.cloudflare.com/pages/platform/known-issues/ (Access on `*.pages.dev` and custom domains)
- Preview deployments: developers.cloudflare.com/pages/configuration/preview-deployments/
- Direct Upload: developers.cloudflare.com/pages/get-started/direct-upload/
- Direct Upload with CI: developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/
- Rollbacks: developers.cloudflare.com/pages/configuration/rollbacks/
- Headers: developers.cloudflare.com/pages/configuration/headers/
- Pages Functions pricing (static requests free): developers.cloudflare.com/pages/functions/pricing/
- Workers static assets billing and limits: developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Zero Trust plans: cloudflare.com/plans/sase-zero-trust/
- One-time PIN: developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- Authorization cookie: developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/

**Other providers:**
- GitHub Pages limits: docs.github.com/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Pages private publishing: docs.github.com (Enterprise Cloud)
- Vercel Authentication and Password Protection: vercel.com/docs/deployment-protection
- Netlify pricing: netlify.com/pricing
- OpenFreeMap privacy policy: openfreemap.org/privacy/
