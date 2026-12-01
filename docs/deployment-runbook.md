# Deployment runbook: Stage A reviewer preview on Cloudflare Pages (F5B, 2026-12-01)

**Status:** prepared and verified locally. **Nothing has been deployed, and no account has been created.** Each step
below is for the owner, after approval. Provider steps follow Cloudflare's documentation as read on 2026-12-01
(sources in `docs/hosting-and-preview-plan.md`). Dashboard labels change, so follow the meaning when a label differs.

**Stop rules:**
- If Cloudflare asks for a **payment method** at any step, stop. Do not enter one. Record where it was asked, and
  ask the owner. P0-6 requires hosting without financial exposure.
- If any check in step 7 shows content to a visitor who is not logged in, stop. Do not invite anyone.
- Cloudflare Access does **not** replace qualified review or copyright permission (`docs/review/gating-matrix.md`).

## 0. What gets uploaded

The upload is the static export in `out/`. No server, database or authentication code is involved:
- **Pages:** 546 routes, 543 HTML pages.
- **Data and assets:** the search index, liturgical and Bible Study data, parish data, scripts, fonts, and `_headers`.

**Build it on the owner's machine, from a clean, committed tree:**

```bash
git status --short                 # must be empty: the preview is identified by its commit
npm ci
npm run lint && npm run typecheck && npm test
ls public/parishes/manifest.json   # parish data is not in Git; if missing: npm run parishes:build
npm run build                      # writes out/
npm run check                      # 13 suites, including held recordings in out/ and search privacy
npm run export:verify              # limits, _headers, parish data, links and anchors, no query fields
git rev-parse --short HEAD         # the content version to give reviewers
```

`export:verify` must end with "Export verified."
- Measured on 2026-12-01: 14,458 files (72.3% of the 20,000 Free-plan limit), 165.8 MB, largest file 2.57 MB.
- The limit is 25 MiB per file.

## 1. Accounts (owner)

1. **Create a Cloudflare account** at dash.cloudflare.com with the owner's own email address. Choose nothing paid.
2. **Confirm the Workers & Pages plan:** under *Workers & Pages* → *Plans*, the account should show **Free**. Pages
   Free: 20,000 files per site, 25 MiB per file, 500 builds a month (unused here), unlimited static requests and
   bandwidth.
3. **Create the Zero Trust organization:**
   - Open *Zero Trust*, choose a **team name** (this becomes `<team>.cloudflareaccess.com`) and select the **Free**
     plan (up to 50 users).
   - **If a card is requested here, stop** (see the stop rules).
   - Afterwards, *Zero Trust* → *Settings* → *Account* should show the Free plan.
4. **Login method:** *Zero Trust* → *Settings* → *Authentication* → *Login methods* → add **One-time PIN**.
   - Add no other identity provider. That keeps reviewers from needing any account.
5. **Install Wrangler on demand.** `npx wrangler` runs it without adding it to the project.
   - Run `npx wrangler login`. It opens the browser to authorize this machine.
   - Alternatively, use an API token limited to *Cloudflare Pages: Edit*. Keep it outside the repository, as
     `CLOUDFLARE_API_TOKEN` in the shell only.

## 2. Create the project without exposing content

Cloudflare protects `*.pages.dev` only once the project exists. The **first upload is therefore a placeholder** with no
content, so nothing real is ever reachable before Access is verified.

```bash
mkdir -p /tmp/cc-placeholder && printf '<!doctype html><title>Private</title><p>Private.</p>' > /tmp/cc-placeholder/index.html
npx wrangler pages project create <project> --production-branch=main
npx wrangler pages deploy /tmp/cc-placeholder --project-name=<project> --branch=main
```

Choose a neutral `<project>` name. It becomes `https://<project>.pages.dev`, which anyone can guess, so the name
should not matter.

## 3. Protect every hostname (Cloudflare's documented procedure)

Enabling the access policy in Pages protects **preview deployments only**. Production needs the additional steps
below, and **two Access applications must exist**.

1. *Workers & Pages* → the project → *Settings* → **Enable access policy**. This creates an Access application for
   `*.<project>.pages.dev`: every deployment-specific address (`<hash>.<project>.pages.dev`) and every branch alias.
2. Select **Manage** on that policy. Under *Access* → *Applications*, select the project, then **Configure**.
3. Under *Public hostname*, in **Subdomain**, delete the wildcard `*` and **Save**. If an error appears, change the
   application name, for example to "Catholic Companion production". **The application now protects
   `<project>.pages.dev`.**
4. Back in the project, *Settings* → *General* → select **Enable access policy** again. This recreates the
   preview-wildcard application.
5. In *Zero Trust* → *Access* → *Applications*, **confirm that there are two applications**:
   - `<project>.pages.dev`;
   - `*.<project>.pages.dev`.
6. **On each of the two applications:**
   - **Policy:** one *Allow* policy named "Reviewers", **Include → Emails →** each invited address, typed
     individually. Never use *Everyone*, an email domain, or "Emails ending in".
   - **Remove any other include rule** that the automatic setup added, unless it is the owner's own email.
   - **Login methods:** One-time PIN only.
   - **Session duration:** 24 hours (shorter is fine).
   - Leave every other setting at its default.
7. **Custom domain:** deferred. If one is ever added, follow Cloudflare's steps:
   - Add the domain to the Pages project first. Cloudflare cannot add it while Access is already enabled on it.
   - Then create a **separate** *Self-hosted* Access application for that hostname, with the same policy.
   - Without it, the login page appears but does not work. Then repeat step 7 of this runbook for the domain.
8. **Leave Cloudflare Web Analytics off** for the project (*Metrics*). It would inject a beacon script. The CSP would
   block it anyway, but we do not use analytics at all.

**The allow-list lives only in Cloudflare.** Reviewers' addresses are never written into the repository
(`docs/review/feedback-process.md` §6).

## 4. Verify the placeholder is protected (before any real upload)

From a browser with **no** Cloudflare session (a private window), open each of these:
- `https://<project>.pages.dev`;
- the deployment-specific address that Wrangler printed;
- `https://main.<project>.pages.dev`.

Each must show the Cloudflare Access login page, not "Private."

Then, from the repository, run:

```bash
npm run build   # if out/ is not current
node scripts/export/check-access.mjs https://<project>.pages.dev https://<hash>.<project>.pages.dev https://main.<project>.pages.dev
```

The script requests 20 paths per hostname, without cookies:
- pages, the 404 page, and RSC payloads;
- the search index;
- parish data and a parish cell;
- liturgical and Bible Study data;
- a script chunk and a font;
- `_headers`.

Every path must be **refused (401/403) or redirected to `<team>.cloudflareaccess.com`**. It must end with "Every
request was blocked". (Run against the unprotected local server, it reports all 20 paths as EXPOSED, which shows that
it detects exposure.)

## 5. Upload the reviewed artifact

```bash
npx wrangler pages deploy out --project-name=<project> --branch=main --commit-hash=$(git rev-parse HEAD) --commit-message="Stage A preview $(git rev-parse --short HEAD)"
```

Wrangler allows 20,000 files. The dashboard's drag-and-drop allows only 1,000, so do not use it.

## 6. Verify the deployment (logged in as the owner)

1. **Headers:** in the browser developer tools, open *Network* and select the document. Check that it has:
   - Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy,
     Permissions-Policy and Cross-Origin-Opener-Policy;
   - on `/_next/static/…`, `Cache-Control: public, max-age=31536000, immutable`.
2. **Console:** no CSP violations on these pages:
   - Home, `/today`, `/search` (type a crisis phrase: the support notice appears);
   - `/find-a-parish`: allow location, and the list and map with tiles appear;
   - `/start#ocia`, `/prayer/rosary`, `/liturgical-calendar`, `/saved`.
3. **Search privacy:** after searching from the Home box, the address must read exactly `…/search`.
4. **Record the version:** the deployment ID and the commit go in `docs/review/tracker.md` against the review round.

## 7. Repeat the unauthorized-access check

Run step 4 again with the real artifact: the private window plus `check-access.mjs` on every hostname. **This is
required before every invitation round and after any change to Access, domains or the project.**

## 8. Invite (owner; outside this repository)

Send each reviewer:
- the address;
- their package;
- the content version;
- this sentence: "This is a reviewer preview for evaluation. It has not had qualified review and is not for personal
  reliance."

Sign-in is a one-time code sent to their own address.

## 9. Revoke, roll back, withdraw

- **Revoke one reviewer:**
  1. On **both** Access applications, remove the address from the Reviewers policy.
  2. Then *Zero Trust* → *Access* → *Applications* → the application → **Revoke existing tokens**, or *My Team* →
     *Users* → the user → **Revoke session**.
  3. Without step 2, an existing session lasts until it expires (at most 24 hours).
- **Roll back:** *Workers & Pages* → the project → *Deployments* → the last good production deployment → *…* →
  **Rollback to this deployment**. Rollback is instant. Cloudflare keeps the last 100 deployments, and anything newer
  than 30 days. Record the rollback in the tracker.
- **Emergency withdrawal, fastest first:**
  1. On both Access applications, replace the policy with *Block → Everyone*, or delete the include rules, then
     revoke tokens.
  2. Deploy the placeholder from step 2: `npx wrangler pages deploy /tmp/cc-placeholder --project-name=<project>
     --branch=main`.
  3. Delete the project: *Settings* → *Delete project*. Cloudflare asks to delete deployments first when there are
     many.

## 10. Maintenance

- **Every update:**
  1. Run step 0 in full.
  2. Run step 5.
  3. Run step 7.
  4. Record the version.
- **Liturgical calendar:** each year, verify against the USCCB calendar when it is published (2028 is partly
  provisional; 2029–2031 are provisional) with the existing `liturgy:*` scripts and `check:liturgy`, then redeploy.
- **Parish data:**
  1. Run `npm run parishes:build` (P0-7).
  2. Check `export:verify`: the file count must stay under 20,000, and parish cells are about 77% of it.
  3. Redeploy.
- **Dependencies:** `npm audit --omit=dev` before each deployment. Updates stay within the feature freeze.

## What can only be verified on the real deployment

| Item | Why it cannot be verified locally |
|---|---|
| Access blocks every hostname, asset and preview | It needs Cloudflare (steps 4 and 7) |
| HSTS and `upgrade-insecure-requests` | The local server is plain HTTP. `.pages.dev` is also on the browsers' HTTPS-only (HSTS preload) list |
| Cloudflare applying `_headers` exactly as `scripts/export/serve.mjs` does | The local server follows the documented rules; confirm in step 6 |
| Cookies set by Cloudflare (`CF_Authorization`, and any security cookies) | Check in the browser's storage panel; update the privacy notice to match |
| Access session expiry during in-app navigation | After the session expires, the next in-app navigation fails over to a full page load, which shows the Access login. This is expected; confirm it |
| Payment-method requirement for Zero Trust Free | Not stated in Cloudflare's documentation; seen only at sign-up |
