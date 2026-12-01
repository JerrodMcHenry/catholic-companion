# Privacy notice: draft (F5A, revised F5B; implemented as `/privacy` in F5C, 2026-12-01)

**F5C:** the notice is now the page `app/privacy/page.tsx`, linked from the footer of every page, written for the Stage A reviewer preview. **That page is the current text.** At Checkpoint 5 it was corrected:
- precise coordinates are distinguished from the approximate area that parish-data and map-tile requests reveal;
- no app analytics or logs, but providers keep their own records;
- the site cookie is distinguished from Cloudflare's separate sign-in session;
- the referrer statement is verified against `_headers`, the page metadata and the `rel` attributes, and the page
  adds that other sites may collect information independently;
- the P1-3 residual case of old `?q=` links is disclosed.

**Before any invitation,** the live page must be compared with the real network requests, cookies and headers
(`docs/deployment-runbook.md` §6 item 4). This draft remains the background, with the owner notes. The page contains no retention periods, and makes no legal-compliance claims, beyond what Cloudflare and OpenFreeMap publish. Its contact route is "the person who invited you", so no address is published.

**Status:** a draft, not published and not legal advice. It describes the behavior verified in F5B on the static
export (`docs/hosting-and-preview-plan.md` §3 and §8). Bracketed text is filled in at deployment, after the checks in
`docs/deployment-runbook.md` step 6. It supersedes the shorter draft in `docs/release-readiness.md` §9.

---

## Your privacy

**Catholic Companion** is a free, non-commercial website. It has no user accounts, advertising, analytics or
tracking. The website itself sets no cookies. Like every website, it is delivered by a web host that processes some
information about your visit, as explained below. [*Stages A and B:* This preview is open only to invited people,
through a sign-in run by our host.]

### What stays on your device

- **Saved topics.** Stored only in your browser on this device (local storage). We never receive them. Clearing your
  browser's site data removes them.
- **Searches.**
  - What you type is matched inside your browser.
  - It is **not** sent to us or anyone else, **not** put in the page address, and **not** stored.
  - Your search therefore does not appear in your browser history, in a shared link, or in our host's records.
  - Because nothing is kept, reloading the search page or returning to it clears the search.
- **Examination of Conscience.** Nothing you read or tick on that page is stored or sent anywhere.
- **Your location.** Find a Parish asks for it only when you press "Use my current location". Your browser then
  asks for permission. The location is used on your device to sort churches by distance. It is never stored, and it
  is never sent to us or to anyone else.

### What our web host processes: Cloudflare

The site is hosted by **Cloudflare, Inc.** (Cloudflare Pages).
- **Every request:** to deliver and protect the site, Cloudflare processes the technical information sent with each
  request for a page or file. That includes your IP address, the address requested, your browser and device type,
  and the time.
- **Find a Parish:** your browser also downloads church information for the surrounding area (about 50 km across)
  from our site. Cloudflare therefore receives a request that indicates that general area, but not your location.
- Cloudflare processes this under its own privacy policy (cloudflare.com/privacypolicy). [*Retention and any cookies
  Cloudflare sets for security, as checked on the live site: to be filled in.*]

### Signing in to the preview [*Stages A and B only*]

- **Who processes your email address:** Cloudflare Access, which controls entry. When you sign in, it emails a
  one-time code to your address. We added your address to the invitation list ourselves; it is not stored in the
  website's code or published anywhere.
- **The sign-in cookie:** after you sign in, Cloudflare sets a cookie, `CF_Authorization`, that keeps you signed in
  for up to [24 hours]. This cookie is strictly necessary for the protected preview and is not used for tracking.
- **What we can see:** Cloudflare records sign-in events (your email address, the time, and your IP address), and we
  can see them in Cloudflare's access logs.
- **How we use your address:** only to give you access and to contact you about the review or beta.
- **Leaving:** ask us at [contact] to remove your access, and we will delete your address from the list.

### Map images: OpenFreeMap

When Find a Parish shows a map, your browser downloads map images for the area you are viewing directly from
**OpenFreeMap**, operated by Hyperknot Software Kft.
- OpenFreeMap therefore receives your IP address and the map area viewed.
- Its policy says its access logs do not contain IP addresses. Its error logs may contain the IP address and the
  address requested, and are deleted after 7 days. IP logging is switched on only to investigate an attack, for at
  most 30 days.
- OpenFreeMap may use Cloudflare as its network. See openfreemap.org/privacy.
- Church locations come from OpenStreetMap (© OpenStreetMap contributors, ODbL).

### Other websites

Scripture, Church documents, videos, recordings, parish websites, directions and other resources open on their own
sites, under their own privacy policies.
- When you follow a link, that site receives your IP address. Almost all links send no referrer at all; the rest
  send at most our site's address, never the page you were reading or anything you searched. (Superseded by the
  wording on `/privacy`.)
- Directions open in the maps service you choose, with only the church's location.

### Things to know

- Anyone who uses your device can see your Saved topics and the pages you have visited, as with any website.
- Clearing your browser data removes Saved topics.
- Your browser and your network provider may keep their own records of the sites you visit.
- Catholic Companion does not ask anyone, including children, for personal information.

**Questions:** [contact address chosen by the owner]. **Last updated:** [date].

---

## Notes for the owner (not part of the notice)

- **Never publish "we collect no personal data."**
  - Cloudflare (hosting, and Access in Stages A and B) and OpenFreeMap process personal data such as IP addresses,
    and the email addresses of invited people. The notice says so.
- **Implemented behavior this draft relies on (F5B):**
  - **D3:** no search words in addresses, history, storage or requests. Checked by `check:safety` and
    `export:verify`, and in the browser.
  - **Referrer policy:** `strict-origin-when-cross-origin`.
  - **Storage:** only one local-storage key, for Saved.
  - **Location:** coordinates are never in requests (verified: the parish requests contain only cell numbers of about
    50 km).
- **Fill in before publishing, from the live site:**
  - the cookies Cloudflare actually sets, from the browser's storage panel;
  - the Access session length;
  - Cloudflare's retention for the plan;
  - the contact address.
- **Linking the notice from the footer** is a small change that needs approval (P0-4).
- **Legal advice:** a privacy professional should review the final wording before public release (Stage C). The law
  depends on where readers live, for example the GDPR for readers in the EU.
- **No analytics, tracking, advertising or unnecessary cookies** are to be added (`docs/feature-freeze.md`).
