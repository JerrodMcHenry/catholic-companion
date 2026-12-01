# Privacy notice: draft (F5A, 2026-12-01)

**Status:** a draft based on the app's verified behavior (`docs/hosting-and-preview-plan.md` §3 and `docs/release-readiness.md` §9). It is not published or legal advice, and it waits for the owner's approval and the host details. Bracketed text is filled in at deployment. It replaces the shorter draft in `docs/release-readiness.md` §9.

---

## Your privacy

**Catholic Companion** is a free, non-commercial website. It has no accounts, no advertising and no analytics, and the website itself sets no cookies. [*Stage A only:* This reviewer preview is protected by a login run by our host; see "Signing in to the preview".]

**Saved topics.** When you save a topic, it is stored only in your browser on this device. Clearing your browser data removes it. We never receive it.

**Searching.** Your search is matched inside your browser, and we do not receive what you type. However, the search page shows your words in the page address (`/search?q=…`), so they are kept in your browser history. If you reload, bookmark or share a search link, that address, including the words, is sent to our web host like any other page request. [*If decision D3 is adopted, replace this paragraph accordingly.*]

**Examination of Conscience.** Nothing you read, tick or think about on that page is stored or sent anywhere.

**Find a Parish.**
- We ask for your location only when you press "Use my current location". Your location is used on your device to sort churches by distance, and it is never stored or sent to us.
- To show nearby churches, your browser downloads church information for the surrounding area (about 50 km across) from our site.
- Map images for the area you view come from **OpenFreeMap**, operated by Hyperknot Software Kft. (privacy policy: openfreemap.org/privacy). Its policy says its access logs do not contain IP addresses.
- Directions open in the maps app you choose, with only the church's location.
- Church locations come from OpenStreetMap (© OpenStreetMap contributors, ODbL).

**Our web host.** The site is hosted by **Cloudflare, Inc.** Like any web host, Cloudflare processes technical information about each request, including your IP address, the page requested, your browser type and the time, to deliver and protect the site, under its own privacy policy (cloudflare.com/privacypolicy). [*Retention as stated by Cloudflare for the plan used: to be filled in.*]

**Signing in to the preview** [*Stages A and B only*]. The preview is open only to invited people.
- When you sign in, Cloudflare Access sends a one-time code to your email address, and then sets a cookie (`CF_Authorization`) in your browser that keeps you signed in for the session. This cookie is strictly necessary for the protected preview.
- Cloudflare processes your email address and sign-in events, and we can see them in the access logs. We use your address only to give you access and to contact you about the review or beta.
- Your address is not stored in the website's code or published anywhere.
- Ask us at [contact] to remove your access.

**Links to other websites.** Scripture, Church documents, videos, parish websites and other resources open on their own sites, under their own privacy policies. They receive only our site's name, not the page you were reading.

**Children.** Catholic Companion is not designed to collect information from anyone, including children, and it does not ask for any.

**Questions.** [Contact address chosen by the owner.] Last updated: [date].

---

## Notes for the owner (not part of the notice)

- **Do not publish "we collect no personal data."** Cloudflare (hosting, and Access in Stages A and B) and OpenFreeMap process personal data such as IP addresses and the email addresses of invited people. The notice says so.
- **Verify on the deployed site:** check the cookies with the browser's storage panel, and update the "Our web host" and "Signing in" sections to match what is actually set and retained.
- **No analytics, tracking, advertising or unnecessary cookies** are to be added (`docs/feature-freeze.md`).
- **Decision D3** changes the "Searching" paragraph.
- **Legal advice:** a privacy professional should review the final wording before public release (Stage C). Laws differ by where readers live, for example the GDPR for readers in the EU.
