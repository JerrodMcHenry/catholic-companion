# Deployment runbook: Stage A reviewer preview on Cloudflare Pages (F5B, 2026-12-01)

**Status (F5C final, 2026-12-01):** the account, the project, Access and two harmless placeholders exist and are verified (§2–§4). The final logged-out check passed: 132 of 132 requests were blocked on all four addresses. **The application itself has not been uploaded.** By the owner's decision, the second-address tests (§4b) were skipped, and their scenarios are recorded as unverified. The upload (§5) waits only for the owner's approval. Each step
below is for the owner, after approval. Provider steps follow Cloudflare's documentation as read on 2026-12-01
(sources in `docs/hosting-and-preview-plan.md`). Dashboard labels change, so follow the meaning when a label differs.

**Stop rules:**
- If Cloudflare asks for a **payment method** at any step, stop. Do not enter one. Record where it was asked, and
  ask the owner. P0-6 requires hosting without financial exposure.
- If any check in step 7 shows content to a visitor who is not logged in, stop. Do not invite anyone.
- Cloudflare Access does **not** replace qualified review or copyright permission (`docs/review/gating-matrix.md`).

## 0. What gets uploaded

The upload is the static export in `out/`. No server, database or authentication code is involved:
- **Pages:** 547 routes, 544 HTML pages (including `/privacy`, added in F5C).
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
- Measured on 2026-12-01 (F5C Checkpoint 5): 14,464 files (72.3% of the 20,000 Free-plan limit), 168.2 MB, largest
  file 2.57 MB.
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

## 2. Create the project without exposing content (done in F5C, 2026-12-01)

Cloudflare protects `*.pages.dev` only once the project exists. The **first upload is therefore a placeholder** with no
content, so nothing real is ever reachable before Access is verified.

```bash
mkdir -p ~/cc-placeholder && printf '<!doctype html><title>Private</title><p>Private.</p>' > ~/cc-placeholder/index.html
npx wrangler@4 pages project create <project> --production-branch=main --force
npx wrangler@4 pages deploy ~/cc-placeholder --project-name=<project> --branch=main --commit-dirty=true
```

**Findings from F5C:**
- **`--force` is required once.**
  - Wrangler 4.170 sends `pages project create` to Cloudflare's newer Workers-based hosting. That fails with
    "Missing entry-point…" and creates nothing.
  - `--force` creates a classic Pages project, which is what the approved plan and the Access procedure assume.
  - Only the create command needs it. Later `pages deploy` commands work without it.
- **Run Wrangler outside the repository** when uploading anything other than `out/`. Otherwise it records the
  repository's current commit as the source of an unrelated upload.
- **A new deployment address takes about 90 seconds** to answer while its certificate is issued.
- **No 404 page in the placeholder:** unknown paths return `index.html`.
- **No branch alias for production:** production deployments get no `main.` alias (it returns 404, or the Access
  login once protected). Preview deployments get `<branch>.<project>.pages.dev`.

**Project as created:**
- **Project:** `catholic-companion`.
- **Production:** `https://catholic-companion.pages.dev`.
- **Deployments:**
  - placeholder `a95d0b03` (production);
  - placeholder `588f5781` (preview branch `access-test`, alias `https://access-test.catholic-companion.pages.dev`).
- **Zero Trust team:** `mute-violet-a165`.

## 3. Protect every hostname (as done in F5C; one application, two hostnames)

The dashboard labels differ from Cloudflare's older documentation. This is what worked:

1. *Workers & Pages* → the project → *Settings* → **Preview access** → **Restrict previews**. Cloudflare creates the
   Access application "**<project> - Cloudflare Pages**" for `*.<project>.pages.dev`. It has an Allow policy whose
   Include rule is the account owner's email, One-time PIN login, and 24-hour sessions. **This protects previews
   only.** The production address stays public; the dashboard says production is "managed separately in Zero
   Trust".
2. *Zero Trust* → *Access* → *Applications* → that application → **Edit** → **Add public hostname**: leave the
   subdomain empty, enter the domain `<project>.pages.dev`, and leave the path empty → **Save**.
   - The application now covers **both** `*.<project>.pages.dev` and `<project>.pages.dev`.
   - This avoids Cloudflare's documented alternative, which deletes the wildcard and re-enables preview access, and
     so briefly leaves previews unprotected.
3. **Check the application:**
   - exactly one Allow policy, with **Include → Emails** listing only invited addresses (never *Everyone* or a
     domain);
   - One-time PIN as the only login method ("Accept all available identity providers" off);
   - session duration as decided (§3a);
   - no path restriction.
4. **Never switch Preview access off** in the Pages settings. It manages this same application, and the production
   hostname now lives in it.
5. **Custom domain:** deferred. If one is added later, add it to the Pages project *before* protecting it, then add it
   as another hostname (or its own self-hosted application). Then repeat step 4 of this runbook for it.
6. **Leave Cloudflare Web Analytics off** for the project.

### 3a. Session duration

- **Owner-only deployment:** 24 hours, as tested in F5C.
- **For the tester group (owner's decision):** 30 days, to reduce sign-in friction. Cloudflare allows up to one month.
- **With 30-day sessions, removing an address is not enough.** The user's session must also be revoked (§9),
  otherwise it continues for up to 30 days. This removal path was not tested with a second address (§4b).

**To change it to 30 days** (owner, in the dashboard; labels may differ slightly):
1. *Zero Trust* → *Access* → *Applications* → "catholic-companion - Cloudflare Pages" → **Edit** (or *Configure*).
2. Find **Session Duration** (on the application's basic settings or overview) and choose **1 month**. Save.
   - Change nothing else: not the hostnames, the policy, the login methods or the identity providers.
3. *Zero Trust* → *Settings* → *Authentication*: note the **global session timeout**, which is the sign-in session on
   `mute-violet-a165.cloudflareaccess.com`. Leave it as it is unless it is shorter than the application setting and
   testers are asked for codes too often. Record what it shows.
4. Run `check-access.mjs` (§4) on all four addresses afterwards. A session change must not open anything.
5. Update `/privacy`, which currently says "up to 24 hours", in the same change, and redeploy (§10). It must not
   promise a length that differs from the setting.

**The allow-list lives only in Cloudflare.** Reviewers' addresses are never written into the repository
(`docs/review/feedback-process.md` §6).

## 4. Verify protection (before any real upload, and after every change)

**Script check.** Run this from a machine **without** an Access session, against every known address:

```bash
node scripts/export/check-access.mjs https://<project>.pages.dev https://<prod-hash>.<project>.pages.dev https://<preview-hash>.<project>.pages.dev https://<branch>.<project>.pages.dev
```

For each address it makes 33 requests:
- pages and the 404 page;
- RSC payloads, the search index, parish data and cells, liturgical and Bible Study data, a script chunk and a font;
- `_headers` and `_redirects`;
- address variants: `index.html`, trailing slash, query string, encoded and doubled slashes, a traversal attempt;
- the HEAD and POST methods;
- a forged and an empty `CF_Authorization` cookie;
- plain HTTP.

Every request must be refused or redirected to `<team>.cloudflareaccess.com`. The only accepted exception is
`/cdn-cgi/trace`, Cloudflare's own connection diagnostic, which every Cloudflare site answers before Access. The
script checks that its body is that diagnostic and nothing else.

**Results in F5C:**
- *Before Access:* 128 of 132 requests were exposed, which confirms that the script detects exposure.
- *After step 1:* the previews were blocked and production was still exposed.
- *After step 2:* **all 132 requests were blocked.**

**Other hostnames** (check with `curl -s -o /dev/null -w "%{http_code} %{redirect_url}" https://<name>/`):
- an unknown deployment hash, an unknown branch, `www.`, `main.` and the uppercase project name → all redirected to
  the Access login;
- a two-level subdomain → no TLS connection, so nothing is served.

**Browser check.** In a private window:
- every address shows the Access login;
- after signing in with the one-time PIN, production and the preview alias show their pages, with no second code
  for the preview (the team session carries over);
- an address that is not on the list must not get in.

## 4b. Second-address Access tests (F5C Checkpoint 5; **skipped by owner decision**)

**Owner decision (2026-12-01):** these extended tests are not run. The website stays a closed evaluation site for the
owner's trusted group, under the existing Access protection.

**What was verified instead:**
- the final logged-out check: 132 of 132 requests blocked across production, the preview alias and both deployment
  addresses;
- the F5C browser check with the owner's address;
- the F5C finding that the user-level **Revoke session** ends a signed-in session and the application-level token
  revoke does not (§9; tested with the owner's own session).

**Scenarios that remain unverified** (risk accepted by the owner; see §9 and "Verification still open"):
1. An address that is not on the list receives no usable code.
2. A second, temporarily allowed address can sign in on production and preview with one code.
3. After removal from the policy *and* a user-level revoke, that address can no longer reach production, the preview
   alias or a deployment address, and cannot get a new code.
4. The owner's address keeps working after another user is removed.
5. Natural session expiry (24 hours now, 30 days later).

**Mitigation in place of the tests:** when removing anyone, always do both steps in §9, then check the *Users* list
shows the session as revoked. If anything suggests a removed tester still has access, use the emergency withdrawal in
§9. These steps can still be run at any time, as written below.

Use a second email address that the owner controls (written here as *second address*). It is authorized **only
temporarily** and is removed again in this procedure. Use a separate browser profile or private window for it, and
keep the owner's normal window signed in.

1. **Unauthorized address.**
   - In a private window, open `https://catholic-companion.pages.dev`. Enter the second address.
   - Expected: no usable code arrives. Cloudflare may still show the code-entry page, so as not to reveal who is on
     the list, but nothing is emailed.
   - Repeat on `https://access-test.catholic-companion.pages.dev`.
   - Record the result.
2. **Authorize temporarily.**
   - *Zero Trust* → *Access* → *Applications* → "catholic-companion - Cloudflare Pages" → *Policies* → the Allow
     policy → **Include → Emails**: add the second address. Change nothing else, and save.
3. **Sign in with it.**
   - In a fresh private window, open production and enter the second address. Use the code that arrives. Expected:
     the placeholder page.
   - Open the preview alias in the same window. Expected: the placeholder, without a second code.
4. **Remove it from the policy.** Same screen as step 2: delete the second address, so the list again holds only the
   owner's address, and save.
5. **Revoke its session.** *Zero Trust* → *My Team* (or *Team & Resources*) → *Users* → the second address →
   **Revoke session**.
6. **Confirm it no longer gets in.**
   - In the same private window, reload both production and the preview alias. Expected: the Access login.
   - Try to sign in again with the second address. Expected: no usable code.
   - Also try a deployment-hash address, for example `https://a95d0b03.catholic-companion.pages.dev`.
7. **Confirm the owner still gets in.**
   - In the owner's normal window, reload both addresses. Expected: the placeholder, or a new code if the owner's
     session has ended. The owner's address must still receive a code.
8. **Check the final state.**
   - The Allow policy lists **only the owner's address**.
   - The session duration is still **24 hours**.
   - Nothing else in the application changed.
   - Then run `check-access.mjs` (§4) once more on all four addresses.

**Record:** dates and times, pass or fail for each step, and any wording Cloudflare showed. Do not write the second
address in this repository; call it "the owner's second address".

**After the user-level revoke,** Cloudflare may keep the user record in *Users* (marked as revoked or inactive). That
is expected; it is not an authorization.

## 5. Upload the reviewed artifact (only with the owner's separate approval)

From the repository, with a clean, committed tree, after step 0 passes in full:

```bash
npx wrangler@4 whoami              # confirms the intended account; log in first if needed (see "Wrangler credentials")
npx wrangler@4 pages deploy out --project-name=catholic-companion --branch=main --commit-hash=$(git rev-parse HEAD) --commit-message="Stage A preview $(git rev-parse --short HEAD)"
npx wrangler@4 logout              # unless a Pages-only API token was used
```

- `--branch=main` makes it the production deployment, at `https://catholic-companion.pages.dev`.
- Wrangler prints the deployment's own address (`https://<hash>.catholic-companion.pages.dev`). Record it, because
  step 7 must check it too.
- Wrangler allows 20,000 files. The dashboard's drag-and-drop allows only 1,000, so do not use it.

### Wrangler credentials

- **OAuth login** (`npx wrangler@4 login`): the scopes shown in F5C were broad, including billing. Use it only for the
  session, then run `npx wrangler@4 logout`. Check with `npx wrangler@4 whoami` that it reports "not authenticated".
- **Preferred for routine uploads:** an API token limited to **Account → Cloudflare Pages → Edit**, for this account
  only.
  - Create it under *My Profile* → *API Tokens*.
  - Give it a short expiry (TTL) and, optionally, restrict it to the owner's IP address.
  - Keep it outside the repository and shell history. For example, enter it at a prompt with
    `read -s CLOUDFLARE_API_TOKEN && export CLOUDFLARE_API_TOKEN`, then `unset CLOUDFLARE_API_TOKEN` when done.
  - Revoke it when Stage A ends.
- **Never** commit `.wrangler/`, `.dev.vars`, `.env` files or tokens. Never paste a token into a chat or an issue.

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
4. **Privacy notice against reality.** Compare `/privacy` with what the browser shows, and correct the page (and
   redeploy) before any invitation if anything differs:
   - **Cookies** (*Application* → *Cookies*): on the site, `CF_Authorization` (and any other Cloudflare cookie:
     record name, domain, expiry, HttpOnly, Secure, SameSite); on `mute-violet-a165.cloudflareaccess.com`, the
     sign-in session cookie and its expiry. No cookie set by the application.
   - **Network** (*Network*, with "Preserve log", while using Search, Saved, Find a Parish and a few topics): requests
     go only to the site itself and, on Find a Parish, to `tiles.openfreemap.org`. Parish data requests name grid
     cells only, never coordinates. No request carries search words.
   - **Headers:** as in item 1, plus `Referrer-Policy: strict-origin-when-cross-origin` on documents.
   - **Local storage:** only `catholic-companion:saved:v1`, and only after saving something.
5. **Record the version:** the deployment ID and the commit go in `docs/review/tracker.md` against the review round.

## 7. Repeat the unauthorized-access check

Run step 4 again with the real artifact: the private window plus `check-access.mjs` on every hostname. **This is
required before every invitation round and after any change to Access, domains or the project.**

## 8. Invite (owner; outside this repository)

**Add an approved tester** (owner, in the dashboard; one person at a time, after §6 and §7 pass):
1. *Zero Trust* → *Access* → *Applications* → "catholic-companion - Cloudflare Pages" → *Policies* → the Allow
   policy → **Include → Emails**.
2. Add the tester's **individual** address. Never use *Everyone*, an email-domain rule, or a group you do not
   control. Save. Change nothing else.
3. Keep the list of testers in the dashboard and your own records only, never in this repository.
4. Optional: ask the tester to confirm that they could sign in, which is the check for §4b scenario 2.
5. Run `check-access.mjs` (§4) after changing the policy.

**Send each tester:**
- the address, `https://catholic-companion.pages.dev`;
- how to sign in: enter their own email address and type the one-time code Cloudflare emails them;
- the content version (`git rev-parse --short HEAD` at upload);
- this sentence: "This is a closed evaluation version. It has not had qualified review and is not for personal
  reliance; it does not replace your parish, a priest, or professional help."
- for qualified reviewers, also their package from `docs/review/packages/`.

**Remove a tester:** both steps in §9, every time.

## 9. Revoke, roll back, withdraw

- **Remove one reviewer or beta user.** Verified in F5C; both steps are required:
  1. On the Access application, **remove the address** from the Allow policy's Include rule and save.
  2. *Zero Trust* → *My Team* (or *Team & Resources*) → *Users* → that user → **Revoke session**. This signs the
     user out everywhere. The next visit requires a new one-time PIN, which a removed address cannot obtain.
  - **"Revoke existing tokens" on the application** (under *Additional settings* → *Application Audience (AUD) Tag*)
    is **not sufficient on its own.** In F5C, after using it, the signed-in browser kept access to both addresses
    without a new code, because the user's team session silently issued new application tokens. Use the user-level
    **Revoke session**.
  - Without step 2, an existing session lasts until it expires: 24 hours now, up to 30 days if §3a is adopted.
- **Roll back:** *Workers & Pages* → the project → *Deployments* → the last good production deployment → *…* →
  **Rollback to this deployment**. Rollback is instant. Cloudflare keeps the last 100 deployments, and anything newer
  than 30 days. Record the rollback in the tracker.
- **Emergency withdrawal, fastest first:**
  1. On the Access application, replace the policy with *Block → Everyone*, or delete the include rules. Then
     revoke every user's session (*My Team* → *Users*).
  2. Deploy the placeholder from step 2: `npx wrangler@4 pages deploy ~/cc-placeholder --project-name=<project>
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

## Verification still open (updated at F5C final)

1. **A non-allowed email address at sign-in** (§4b scenario 1): **not verified; skipped by owner decision.**
2. **Removal plus revoke** of a signed-in second address (§4b scenarios 2–4): **not verified; skipped by owner
   decision.** The user-level revoke was verified only on the owner's own session.
3. **Natural session expiry** (§4b scenario 5): not verified.
4. **The real security headers, network requests and cookies**, on the uploaded application (§6, items 1 and 4).
   Then update `/privacy` if anything differs from what it says. This includes the separate sign-in session on the
   team domain.
5. **`check-access.mjs` against the real application assets** on every hostname, after the upload (§7).
6. **Wrangler credentials:** the OAuth login has broad scopes, including billing. Run `npx wrangler@4 logout` after
   each session. A token limited to *Cloudflare Pages: Edit* is preferable for routine uploads.

**Session length:**
- 24 hours for the owner-only deployment.
- **Owner decision:** 30 days for the tester group (§3a). Items 1–3 above were not tested first, by owner decision. A
  longer session makes the user-level revoke in §9 essential.

## What can only be verified on the real deployment

| Item | Why it cannot be verified locally |
|---|---|
| Access blocks every hostname, asset and preview | It needs Cloudflare (steps 4 and 7) |
| HSTS and `upgrade-insecure-requests` | The local server is plain HTTP. `.pages.dev` is also on the browsers' HTTPS-only (HSTS preload) list |
| Cloudflare applying `_headers` exactly as `scripts/export/serve.mjs` does | The local server follows the documented rules; confirm in step 6 |
| Cookies set by Cloudflare (`CF_Authorization`, and any security cookies) | Check in the browser's storage panel; update the privacy notice to match |
| Access session expiry during in-app navigation | After the session expires, the next in-app navigation fails over to a full page load, which shows the Access login. This is expected; confirm it |
| Payment-method requirement for Zero Trust Free | Not stated in Cloudflare's documentation; seen only at sign-up |
