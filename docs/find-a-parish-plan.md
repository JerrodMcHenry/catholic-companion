# Find a Parish: Implementation and Plan (2026-11-27)

Part A records what was built and verified after approval. Part B is the original research proposal, kept for its
provider comparison and sources; where Part A differs (Nominatim as the only production geocoder, map and list
built together), Part A governs. Part B's Geoapify recommendation is withdrawn (A14, finding 1).

# Part A. Implementation (2026-11-27)

Nothing is deployed, staged, committed, or pushed. All verification below was automated in a local production build
(`next start`) with headless Chrome; no human assistive-technology or real-device testing has occurred.

## A1. What was built

- **Route:** `/find-a-parish` ("Find a Parish": "Find a Catholic church near you and take the next step in your faith.").
  It is a prerendered page; searching, the results list, and the map run in the browser.
- **Search:** "Use my current location" (browser geolocation, requested only on press) or a city, ZIP, or postal
  code typed into one field. Ambiguous places ("San Ramon", "Westminster") show a "Which place did you mean?" list;
  counties, states, and countries are labelled and listed after towns and cities.
- **Results ("Catholic churches near you"):** nearest first by straight-line distance, up to 30, within 25 km, widened
  to 50 and then 100 km when fewer than 5 are found. Each result shows only fields present in the data:
  - name, classification and distance (km or miles; the default follows the browser locale, with a toggle);
  - street address;
  - Directions, with a menu for Apple Maps, Google Maps, or OpenStreetMap;
  - Website (http/https only) and Call;
  - "Show on map" and "Listing details on OpenStreetMap".

  One concise notice: "Church locations are sourced from OpenStreetMap. Please confirm Mass times and parish details
  before visiting. Some listings may be incomplete or outdated, and a church listed here is not necessarily a parish."
- **Map:** MapLibre GL JS 6.20.0 with OpenFreeMap Positron (light) and Dark styles.
  - Numbered markers match the list, and the selected church is highlighted both ways.
  - Zoom buttons, "Show all results", and the user's position (only when location was shared).
  - Cooperative gestures, so page scrolling is never trapped.
  - Attribution for the church data, OpenFreeMap, OpenMapTiles and OpenStreetMap.
  - Loaded with `next/dynamic` only after results exist. If the map code, WebGL, or the tiles fail, the map hides
    and the list carries on.
- **Mass times and more:** each church's website (where known), "Search MassTimes.org" (labelled as opening
  MassTimes.org's own search page, not a specific listing), U.S. dioceses (USCCB), and "How do I find a parish?".
  No schedules are shown.
- **About this information** (collapsed): source, ODbL notice with links to the dataset and method, map and
  geocoder attribution, a privacy summary, and how to correct listings in OpenStreetMap.

## A2. Architecture

```
Monthly, by hand or CI (tooling, never imported by the app):
  npm run parishes:build
    └ scripts/parishes/build.mjs ── POST SPARQL ──▶ QLever OSM endpoint (qlever.dev)
         filter · classify · merge duplicates · partition into 0.5° cells
         └▶ public/parishes/manifest.json + <version>/<lat>_<lon>.json + README.txt + query.sparql   (git-ignored)

In the browser, on /find-a-parish:
  location (in memory) ─▶ cellsAround(lat, lon, 25|50|100 km) ─▶ GET /parishes/<version>/<cell>.json (this site)
  typed place ─▶ (production: disabled, see A15) · Photon in `next dev` only ─▶ coordinates ─▶ same as above
  nearest() in the browser ─▶ list + MapLibre map (tiles from tiles.openfreemap.org)
  Directions ─▶ maps.apple.com / google.com/maps / openstreetmap.org with the church's coordinates only
```

- **Runtime code:**
  - `lib/parishes.ts`: pure helpers for cells, distance, labels, units, safe links and directions.
  - `lib/geocode.ts`: the geocoder adapter.
  - `components/parish-finder.tsx`: search, states, the list, and the notice.
  - `components/parish-map.tsx`: the map, lazily loaded.
  - `app/find-a-parish/page.tsx`: the page shell.
- **Tooling:** `scripts/parishes/build.mjs`. It imports only the pure helpers in `lib/parishes.ts`; the app never
  imports the tooling.
- **No server, database, accounts, analytics or cookies.** The static deployment model is unchanged.

## A3. Data generation and refresh

**Commands:**

```
npm run parishes:build                                   # fresh extract from QLever (about 40 s), then build
npm run parishes:build -- --input .parish-data/extract-YYYY-MM-DD.tsv   # rebuild exactly from a saved extract
```

- **Inclusion:** named `amenity=place_of_worship` entries whose `denomination` is Latin Catholic (`roman_catholic`,
  `catholic`, `latin`) or one of 16 Eastern Catholic values (Greek, Ukrainian Greek, Romanian Greek, Ruthenian,
  Byzantine, Maronite, Melkite, Chaldean, Syro-Malabar, Syro-Malankara, Armenian, Coptic, Syriac, Ethiopian and
  Eritrean Catholic). Names are never used to decide what is Catholic.
- **Exclusion:** wayside shrines, chapels and crosses, grottoes, holy wells, calvaries, mass rocks, ruins,
  memorials, and anything tagged `disused=yes`, `abandoned=yes`, or with an `end_date`. Places whose amenity tag
  carries a lifecycle prefix (for example `disused:amenity`) are never extracted. Unnamed places are not extracted.
- **Classification:**
  - Cathedral: `building=cathedral` or `place_of_worship=cathedral`.
  - Chapel: `building=chapel` or `place_of_worship=chapel`.
  - Monastery church: monastery tags.
  - Otherwise "Catholic church".
  - Eastern Catholic Churches are named ("Ukrainian Greek Catholic church").
  - **Parish status is never shown.** OpenStreetMap has no reliable tag for it, and `building=basilica` describes
    architecture, not the papal title, so it is not used.
- **Duplicates:** the same church mapped as a point and as a building outline under a similar name (normalised:
  accents, "Saint/St.", "church", "catholic", "parish" ignored) within 150 m is merged, keeping the richer record.
  Nodes, ways and relations are all included; ways and relations use their centroid.
- **Versioning:** the version is the extract date plus the extract's SHA-256 prefix (for example
  `2026-11-27-16bae1eb8856`).
  - Cells live under that version's folder, so they can be cached as immutable.
  - `manifest.json` points at the current version and lists every non-empty cell, so the page never requests an
    empty cell.
- **Failure recovery:**
  - The build writes to `public/parishes.tmp` and swaps it in only when complete.
  - It refuses to replace the dataset if fewer than 100,000 churches result.
  - Every fresh extract is saved in `.parish-data/` (git-ignored) for an exact rebuild.
  - If QLever is unavailable, rebuild from the last saved extract. The documented alternative is processing an OSM
    planet file (not scripted).
- **Git:** `public/parishes/` and `.parish-data/` are git-ignored. Generated data never enters Git history.

## A4. Measured dataset (version 2026-11-27-16bae1eb8856)

| Measure | Value |
|---|---|
| Rows extracted | 282,235 |
| Excluded | 4,209 (shrines, crosses and wayside chapels 2,774; ruins 530; holy wells and grottoes 594; disused, abandoned or end date 223; mass rocks and memorials 88) |
| Duplicates merged | 1,147 |
| Churches published | **276,879** (before merging: 237,478 churches, 38,751 chapels, 1,518 cathedrals, 279 monastery churches; 4,203 Eastern Catholic) |
| Files | 11,132 cells + manifest, README and query |
| Size | 29.7 MB raw, **10.9 MB gzipped** (about 62 MB on disk because of small-file block overhead) |
| Cell size (gzipped) | median 354 B, 90th percentile 2.4 KB, 99th percentile 9.0 KB, max 37.5 KB |
| Manifest | 133 KB raw, 37 KB gzipped (once per visit) |
| Saved extract | 43 MB TSV per refresh |

- **Partition size:** 0.5° was chosen over 1° and 2°. At 1° the densest cell holds 4,314 churches (about 4× the
  download); 0.25° doubles the file count to 23,224 with little benefit.
- **Coverage near boundaries:** a search loads every cell its radius touches, verified at a corner point and across
  the antimeridian.

## A5. Measured network use per search (headless Chrome, cache cleared)

| Search | From this site: parish data | From this site: map code + CSS (first visit only) | OpenFreeMap: style, fonts, sprites + tiles |
|---|---|---|---|
| San Ramon, desktop | 44 KB (manifest + 4 cells) | 307 KB | 59 KB + 891 KB |
| Rome (dense), desktop | 77 KB | 307 KB | 59 KB + 2,119 KB |
| Rural West Virginia (widened to 50 km), desktop | 46 KB (13 cells) | 307 KB | 59 KB + 944 KB |
| San Ramon, phone | 44 KB | 307 KB | 59 KB + 409 KB |

- **Baseline:** the page itself weighs the same as other pages (974 KB uncached versus 974 KB for the homepage; JS
  484 KB versus 474 KB).
- **Bundle isolation:** MapLibre (301 KB gzipped JS plus a 71 KB stylesheet and a separate worker) is in its own
  chunk, referenced by no other page. The shared stylesheet grew by about 2 KB of marker and control styles.
- **Slow connection:** 400 ms latency at 50 KB/s; results appeared in 4.5 s (Manila, phone).

## A6. Operating costs (updated with measurements)

**Assumptions:**
- Half of searches type a place (one geocoding request each); half use location (no geocoding).
- 60% of searches are first visits that download the map code.
- Our hosting transfer is therefore about 0.25 MB per search: about 60 KB of data plus 0.6 × 307 KB.
- Tiles are served by OpenFreeMap at no charge to us, at 0.5–2.2 MB per search.

| Searches a month | Our hosting transfer | OpenFreeMap tile transfer (their cost) | Nominatim requests | Our monthly cost |
|---|---|---|---|---|
| 100 | 25 MB | 0.05–0.22 GB | 50 | $0 |
| 1,000 | 0.25 GB | 0.5–2.2 GB | 500 | $0 |
| 10,000 | 2.5 GB | 5–22 GB | 5,000 (about 170 a day) | $0 |
| 100,000 | 25 GB | 50–220 GB | 50,000 (about 1,700 a day; about 1 a minute) | $0, if the chosen free host has no charges at this transfer |
| 1,000,000 | 250 GB | 0.5–2.2 TB | 500,000 (about 16,700 a day; may exceed "moderate" use) | $0 in API charges; 250 GB exceeds GitHub Pages' soft 100 GB limit, so the host must be chosen accordingly; beyond moderate use Nominatim may refuse requests, so place search degrades while location search continues |

- **No component can bill.**
  - Nominatim has no accounts or billing.
  - OpenFreeMap has no accounts or billing.
  - QLever (the data build) is free.
  - GitHub Actions without a payment method is blocked, not charged, once its free allowance is used.
  - Hosting: GitHub Pages has no billing at all. Cloudflare Pages' and Vercel's free plans were checked only for file limits in this session; confirm their behavior at free limits when choosing a host (the release audit).
- **Not permanently free:** any of these services can change terms or end. When a free limit is reached, the
  affected feature degrades and nothing is charged.
- **If place search outgrows Nominatim's "moderate" use,** options needing your approval are:
  - a paid geocoder with a hard cap and opt-in overage (for example Stadia Maps, whose documentation says it hard
    limits by default "to protect you from unexpected bills");
  - self-hosting a geocoder.
- **Tile fallback:** self-host OpenFreeMap's weekly planet files (PMTiles) on object storage (estimate a few dollars a
  month; this would need approval).

## A7. Providers and licences (read 2026-11-27; not legal advice; no legal clearance is claimed)

| Component | Licence or terms | What we do |
|---|---|---|
| OpenStreetMap data | ODbL 1.0 | Our cells are a derivative database (intended for extraction), so they are offered publicly under ODbL (§4.2), with notices in every file, in `manifest.json`, and in `public/parishes/README.txt`. The full dataset and the method (`query.sparql`, the build script) are available free (§4.6). The page credits "OpenStreetMap" with a link to openstreetmap.org/copyright and states the ODbL with a link (§4.3 notice), on the map and in "About this information". No non-ODbL data is mixed into the database (share-alike satisfied). |
| OpenFreeMap tiles | Terms of Service (Hyperknot Software Kft., Hungary); commercial use allowed; no SLA; may end without notice; requests may pass through Cloudflare; attribution "OpenFreeMap © OpenMapTiles Data from OpenStreetMap" | Attribution added automatically by MapLibre from the style; we do not bulk-download tiles. |
| OpenMapTiles schema | Credited in the tile attribution | As above. |
| MapLibre GL JS 6.20.0 | BSD-3-Clause | License header kept in the bundle. Version 5.x was rejected: npm audit reports a critical XSS advisory for ≤6.4.0. |
| Nominatim (OSMF public instance, production geocoder) | OSMF Nominatim Usage Policy: end-user-triggered searches on websites are "ok, provided that your number of users is moderate"; absolute maximum 1 request per second; no autocomplete; valid Referer or User-Agent; attribution; the app must be able to switch service at OSMF's request; ODbL data | One request per submitted search (no autocomplete); at most one request per 1.1 s per browser; repeated text served from memory; browsers send the Referer; attribution "Place search: Nominatim (OpenStreetMap)"; switching is a build-time setting. No account, key, or billing exists. |
| Photon (development only) | "You can use the API for your project, but please be fair — extensive usage will be throttled"; no availability guarantee; komoot calls it a public demo server; Apache-2.0 software | Used only by `next dev`. A production build never calls it (verified: no third-party request when no geocoder is configured). |
| Geoapify | **Rejected (A14, finding 1):** free-plan limits are "soft", and its terms reserve "additional overage charges". | Removed from the code. |
| QLever OSM endpoint | Public research service (University of Freiburg) | Build-time only, one query a month, identified User-Agent. |
| Directions links | Apple Maps, Google Maps and OpenStreetMap URLs | Plain links; no API or key. |

**No licensing blocker was found.**

## A8. Privacy findings (verified by recording every network request, including MapLibre's worker)

- **Location request:** location is requested only after "Use my current location" is pressed. The page never asks
  on load (no prompt or request occurred in page-only tests).
- **Precise coordinates:** kept in React state only. They are not written to storage, cookies or URLs, and **no
  external request contained them** (checked for the San Ramon test coordinates).
- **What leaves the browser, and to whom:**
  - **This site's host** receives requests for the manifest and 1–13 cell files. The cell names reveal the user's
    approximate area (a 0.5° cell is about 55 × 40–55 km), with the IP address, in the host's access logs.
    Retention depends on the host chosen (not yet decided).
  - **OpenFreeMap** (through Cloudflare, per its terms) receives tile requests whose z/x/y numbers reveal the area
    being viewed, plus the IP address and browser details. Its privacy policy says access logs omit IP addresses,
    error logs may include IP and URL for 7 days, and IP logging may be enabled for up to 30 days during security
    incidents.
  - **The geocoder (Nominatim)** receives the typed text (for example "94583"), the IP address, the browser and the
    referring site. The OSMF privacy policy says it records IP address, browser and device, operating system, referring
    page, date and time, and pages accessed for services including Nominatim; it states no retention period for these
    records. Photon (development only) is operated by komoot, whose privacy policy does not mention Photon
    specifically.
  - **Directions:** the chosen maps service receives the church's coordinates (and name for Apple Maps). The user's
    own maps app may then use their location under its own policy.
- **Statement:** the page's privacy text says exactly this. It does not claim that location never leaves the
  browser, because area-level information does reach this site's host and OpenFreeMap.

## A9. International accuracy (tested through the page; brute-force checks against the whole dataset agree)

| Location (how searched) | First results | Notes |
|---|---|---|
| San Ramon (location; ZIP 94583) | Saint Joan of Arc (0.9 mi), St. Isidore, St. Raymond | Matches the diocesan parish; brute force identical. |
| San Francisco ("San Francisco") | Saint Patrick, Old Saint Mary's Cathedral, Saint Boniface | **False positive:** "Saint Brigids" (closed 1994) is still tagged active in OSM. **Missing:** 8 parishes tagged only "Christian" (for example Our Lady of Fatima Byzantine Catholic) and St. Benedict Parish for the Deaf. Old Mission Dolores and the Basilica appear separately (two buildings). Old Saint Mary's shows "Catholic church", not "Cathedral" (no cathedral tag). |
| Rural West Virginia (Elkins; a point between towns) | Saint Brendan, Resurrection Catholic Mission, Holy Rosary | Widened to 50 km and 9 results. St. Brendan appears once (its "Christian"-only duplicate is excluded). St. Patrick (Coalton) and St. John Bosco (Huttonsville) are absent from OSM. |
| Mexico City ("Ciudad de México", accents) | Iglesia de la Resurección, Parroquia de la Purificación…, Iglesia de Los Reyes | Several parishes tagged only "Christian" remain hidden. "Capilla de Santo Domingo" shows "Catholic church" because it has no chapel tag (no name-based classification, by design). |
| Rome ("Roma") | Santa Maria in Aracoeli, San Giuseppe dei Falegnami, Santi Luca e Martina | Dense and well tagged. Most results are not parish seats, which is why the notice says a church listed is not necessarily a parish. Eastern Catholic churches labelled (Greek, Armenian, Ethiopian, Maronite, Ukrainian). |
| Manila ("Manila") | San Agustin Church, a Chapel, Manila Cathedral (labelled Cathedral) | The Episcopal St. Stephen's Parish is correctly absent. Catholic parishes tagged only "Christian" are hidden. |
| London ("Westminster"; "SW1P 1QW") | Westminster Cathedral (Cathedral), Sacred Heart, Holy Apostles | Ukrainian Catholic Cathedral labelled Ukrainian Greek Catholic. The Catholic Apostolic Church (not Catholic) is correctly absent. |
| Lagos ("Lagos Island") | St. Patrick, Holy Cross Cathedral (labelled Cathedral) | The first geocoder version picked the county centroid (about 10 km away). Fixed by listing counties, states and countries after places. |
| Other | São Paulo (accented; state demoted below the city); Fiji across the antimeridian; mid-Pacific shows the empty state; central Nevada widens to 100 km | Unknown text gives a clear "We couldn't find…". A nonsense postal code produced fuzzy foreign matches, but the user chooses from the list, so nothing is picked silently. |

**Unresolved classifications:**
- Chapels without chapel tags show as "Catholic church".
- Some cathedrals (Old Saint Mary's, St George's Southwark) lack cathedral tags.
- Parish status is unknown everywhere.

Corrections belong upstream in OpenStreetMap (an account would be needed; none was created).

## A10. Geocoder setup

Superseded by A15: production place search is disabled, and the `NEXT_PUBLIC_GEOCODER` setting has been removed.
Production offers "Use my current location" only.

## A11. Accessibility (automated; human assistive-technology testing has not occurred)

- **axe:** 0 violations on 17 Find a Parish states and 6 entry-point pages. States covered:
  - initial page, results and the place-choice list;
  - location denied, map failed and empty;
  - directions menu open;
  - light and dark, phone and desktop.
- **Layout:** no horizontal overflow and no clipped text at 320 px, 150% and 200% browser zoom, and 200% text size.
- **Touch targets:** all controls are 44 px or more except the 32 px map markers. Those meet WCAG 2.2's 24 px
  minimum and duplicate list items.
- **Keyboard:**
  - After a search, focus moves to "Catholic churches near you".
  - Tab then goes through the list's controls before the map (DOM order: list, then map; the map still appears first
    on phones by CSS order).
  - Directions use a native disclosure.
  - Map markers are pointer-only (`tabindex=-1`) because the list is the equivalent.
  - The map canvas supports keyboard panning when focused.
- **Screen readers:**
  - A polite live region announces progress and result counts; errors use `role="alert"`.
  - The search field has a label, and the unit toggle uses `aria-pressed`.
  - "(opens in a new tab)" is announced on external links.
  - The map is a labelled region.
- **Not verified:** VoiceOver, TalkBack, NVDA and JAWS; real-device geolocation prompts (which need HTTPS in
  production); real phones' scrolling with cooperative gestures.

## A12. Release blockers and limitations

1. **Place search** (A15): disabled in production until a compliant approach is approved; location search works.
2. **Hosting decision:**
   - The host must serve about 11,140 static files (check its per-deployment file limits).
   - It must provide about 0.25 MB per search of transfer.
   - It should set immutable caching for `/parishes/<version>/` and short caching for `manifest.json`.
   - Its access-log retention must be disclosed.
3. **Deployment step:** run `npm run parishes:build` (or `--input` with the saved extract) before `next build`. The
   dataset is not in Git.
4. **Source-data accuracy:** closed churches still tagged active (St. Brigid), parishes tagged only "Christian",
   missing missions and chapels, and no parish status. Improve upstream in OpenStreetMap.
5. **Third-party reliance:** OpenFreeMap (no SLA; sponsorship advisable at scale), QLever (build time) and
   geocoder caps.
6. **Not done:**
   - Legal review of ODbL compliance and of the provider terms.
   - Human accessibility and usability testing.
   - Testing on real devices over HTTPS.
7. **Mass Times Trust:** the inquiry is drafted (`docs/drafts/mass-times-trust-inquiry.md`) and not sent. Until a
   permitted arrangement exists, only a general MassTimes.org link is shown.

## A13. Decisions in Part B §17, as resolved

1. Architecture: the open-data design, approved.
2. Map and list built together, approved.
3. `maplibre-gl` approved (6.20.0).
4. Dataset: generated and git-ignored (A3).
5. Geocoder: Nominatim (no account or billing), opt-in at build time; Photon in development only; Geoapify rejected (A14).
6. Google comparison: not done, as instructed.
7. Homepage: a compact link below "Explore the Faith", approved.
8. Mass Times Trust: draft prepared.
9. Wording: as approved.

## A14. Financial safeguards and resilience (checked 2026-11-27)

| # | Requirement | Finding | Evidence |
|---|---|---|---|
| 1 | Geocoder runs on a strictly free account without automatic overages | **Geoapify fails this, so it was replaced.** Its FAQ says limits are "soft" ("If your usage constantly goes over the quota we contact you and ask for an upgrade"), and its terms say "If usage limits are exceeded, Geoapify reserves the right to suspend the Services or apply additional overage charges." **Nominatim (OSMF) passes:** it has no accounts, keys, plans, or billing of any kind, so no charge is possible. | geoapify.com/pricing, /pricing-details, /terms-and-conditions; operations.osmfoundation.org/policies/nominatim |
| 2 | When the free allowance is exhausted, manual searches fail gracefully without charges | Nominatim refuses excess use (HTTP 429 or blocking) rather than billing. Tested with a simulated 429: the page says "Place search isn't available right now… or use your current location", and nothing else breaks. Courtesy limits keep usage within policy: one request per search, at most one per 1.1 s per browser, and no repeat lookups. | Browser test `nom-429`; `lib/geocode.ts` |
| 3 | Current-location searches work without the geocoding service | Location search never calls a geocoder. Tested with Nominatim, Photon, and OpenFreeMap all blocked: 30 results; the map hid itself and the list remained. | Browser tests `nokey-location-all-blocked`, `nom-429` |
| 4 | No silent fallback to the Photon demo server in production | **Fixed.** A production build without `NEXT_PUBLIC_GEOCODER=nominatim` has no place search and shows a clear note; Photon is used only by `next dev`. Verified: the production page contacted no third party. (Photon's code remains in the bundle but is unreachable in production.) | Browser test `nokey-page`; `lib/geocode.ts` |
| 5 | The monthly refresh can run automatically without paid infrastructure | **Yes, with a scheduled GitHub Actions workflow** (not yet created; it would be new infrastructure needing your approval). <ul><li>Public repositories run free.</li><li>Private repositories on GitHub Free include $12 of compute a month, and "if your account does not have a valid payment method on file, usage is blocked once you consume the included compute usage." A run takes a few minutes (about 40 s extract, 3 s build).</li><li>GitHub notes that scheduled workflows in public repositories are disabled after 60 days without repository activity.</li><li>Persistence without paid storage: publish each dataset as a GitHub Release asset (about 11 MB compressed; "no limit on the total size of a release, nor bandwidth usage"), and have deployments download the latest release.</li></ul> | docs.github.com: Actions billing, events that trigger workflows, about releases |
| 6 | About 11,132 data files will not cause deployment problems on common free hosts | **Within limits.** A full deployment is about 12,800 files (11,135 data, about 1,650 prerendered page files, 43 static chunks; 29.7 MB raw data).<ul><li>Cloudflare Pages free: 20,000 files per site, 25 MiB per file. About 36% headroom.</li><li>GitHub Pages: 1 GB published size; soft 100 GB a month of bandwidth.</li><li>Vercel: no limit on build output files; 15,000 files only for CLI source uploads (`--archive=tgz` avoids it); Hobby is non-commercial.</li><li>Netlify: limits page not retrievable in this session (unverified).</li></ul>Hosting for a Next.js app on purely static hosts (Cloudflare Pages, GitHub Pages) also requires static export compatibility, which belongs to the release audit. | developers.cloudflare.com/pages/platform/limits; docs.github.com Pages limits; vercel.com/docs/limits |
| 7 | Existing data remains if a refresh fails | **Yes, tested.** A missing input, a truncated extract (907 churches, refused below 100,000), and a simulated network outage each left the dataset byte-for-byte unchanged, with no temporary folder left. The build exits with an error, so an automated workflow would stop before publishing or deploying. In deployment, the previous release asset and the live site stay in place. | Fingerprint before and after each run |
| 8 | Missing or outdated information is clearly disclosed | **Yes.**<ul><li>The results notice: "…Please confirm Mass times and parish details before visiting. Some listings may be incomplete or outdated, and a church listed here is not necessarily a parish."</li><li>The empty state: "…OpenStreetMap doesn't list every church yet, and some listings are incomplete or outdated."</li><li>"About this information" explains the source, the lack of diocesan verification, and how to correct listings.</li></ul> | `components/parish-finder.tsx` |
| 9 | Map or geocoder outages do not affect the rest of Catholic Companion | **Yes.** With OpenFreeMap, Nominatim and Photon blocked, the homepage, a topic, Journey, Live the Faith and Search loaded normally, contacted only this site, and had 0 axe violations. MapLibre and the geocoder load only on `/find-a-parish`. | Browser tests `outage-*` |

**Financial requirements, summarised:**
- **No paid APIs:** none are used.
- **No automatic overages, required subscriptions, or uncapped usage-based billing:** no component has a billing relationship.
- **Graceful degradation:** verified for geocoder refusal, tile failure, map-code failure, and data failure.
- **Two deployment-time choices remain yours:** the host, and whether to add the scheduled refresh workflow.

## A15. Geocoding compliance correction (release audit, 2026-11-27)

The Nominatim policy limits each application to 1 request per second in total across all users ("the sum of
traffic by all your users should not exceed the limits") and asks for a proxy with caching. A per-browser throttle
in a static site cannot enforce that, so A14's Nominatim adoption (findings 1–4) is withdrawn.
- The Nominatim code and the `NEXT_PUBLIC_GEOCODER` setting were removed.
- Production builds have no typed place search and show "Searching by city or postal code isn't available on this
  site yet. Use your current location instead."
- Photon is used only by `next dev`.
- Options for a compliant approach are compared in `docs/release-readiness.md` ("Geocoding compliance").

# Part B. Research proposal (approved 2026-11-27)


Research and planning only. Nothing has been implemented, no account or API key was created, no billing was enabled, and no dependency was added.

**Two kinds of evidence:**
- **Tested:** results I measured myself this session.
- **Documentation:** taken from a provider's official pages, which were all read on 2026-11-27.

Google Places and Apple MapKit could not be tested, because both require an account and key. Every statement about their parish results is therefore documentation-based.

## 1. Executive summary

**No provider offers a verified, worldwide, machine-readable list of Catholic parishes that we may use.**
- **General map platforms:** Google, Apple and Mapbox know where churches are, but not their denomination.
- **Catholic directories:** MassTimes.org is the most complete for Mass times, but its data is copyrighted and needs written permission. Diocesan directories are authoritative but fragmented, and none offers a reuse licence or API.
- **OpenStreetMap:** the only open source that records denomination explicitly, including Eastern Catholic Churches, under a licence that permits reuse. Its coverage is uneven. In my tests it was excellent in Rome, good in San Francisco and London, and weak in rural West Virginia, Manila and Mexico City.

**Recommendation (best overall):** a static, privacy-first design.
- **Parish data:** a monthly build-time extract of Catholic places of worship from OpenStreetMap, served as small static files by our own site.
- **Map:** MapLibre GL (open source) with OpenFreeMap tiles (free, no key, no cookies).
- **Typed searches:** a metered geocoder with a free tier.
- **Directions:** link out to the user's own maps app.
- **Running cost:** about $0 up to roughly 100,000 searches a month, and about $100–110 a month at 1,000,000.
- **Location privacy:** the user's location never leaves the browser, apart from the map area implied by tile requests.
- **Accuracy:** every result is labelled as a Catholic church listed on OpenStreetMap, with a prompt to confirm details with the parish or diocese. Nothing is presented as verified.

**Lower-cost alternative:** the same data and search as a list only, without an interactive map. There is no map library (saving about 276KB of JavaScript), no tile provider, and each parish links to the user's maps app.

**Not recommended for now: Google Maps Platform.** It probably has better phone, website and closure data. But:
- It has no denomination field.
- Its terms forbid caching results and showing them on a non-Google map.
- The user's location goes to Google.
- It would cost about $315–340 a month at 10,000 searches and $30,000–42,000 at 1,000,000.

## 2. What each kind of provider does

These four layers are not interchangeable. A complete feature needs one of each, and only Google and Apple bundle all four (with weak parish data).

| Layer | Purpose | Options researched |
|---|---|---|
| Mapping library | Draws the interactive map in the browser | Google Maps JS, Apple MapKit JS, Mapbox GL JS, MapLibre GL JS (BSD-3), Leaflet (BSD-2) |
| Map tiles | The map imagery or vectors | Google, Apple, Mapbox, OpenStreetMap's own tile servers, OpenFreeMap, MapTiler, Stadia Maps, self-hosted Protomaps/PMTiles |
| Geocoding | Turns "San Ramon" or "94583" into coordinates | Google Geocoding, Apple, Mapbox, Nominatim (OSM), Photon (OSM, by komoot), Geoapify, LocationIQ |
| Parish data | Which places are Catholic parishes, and their details | Google Places, Apple, OpenStreetMap, MassTimes.org, GCatholic.org, CatholicMassTime.org, diocesan directories, national directories (such as the Italian bishops' ParrocchieMAP) |

## 3. Provider comparison

### 3.1 General map platforms

| | Google Maps Platform | Apple MapKit JS | Mapbox |
|---|---|---|---|
| Denomination | None. The place types include only "church" and "place_of_worship" (no Catholic type). | None. Its 80+ point-of-interest categories include no place-of-worship category at all. | No Catholic category; would need our own parish data. |
| Parish-finding method | Text Search for "Catholic church" near a point; relies on names and Google's category label (untested) | Free-text search only (untested) | Not suitable without our own data |
| Phone, website, hours, closure | Likely the strongest (business listings are kept up by owners); documented fields include `businessStatus`, `websiteUri`, `nationalPhoneNumber` and `regularOpeningHours` | Some (untested) | Limited |
| Caching | Forbidden beyond place IDs and some 30-day exceptions; results must be shown on a Google map | Apple Developer Program terms (not reviewed in full) | Temporary geocoding results may not be stored; permanent geocoding is a separate paid product |
| Free allowance | Per product each month: 10,000 Essentials (such as Dynamic Maps and Geocoding), 5,000 Pro (such as Text Search Pro), 1,000 Enterprise (such as Text Search Enterprise and Place Details Enterprise) | 250,000 map views and 25,000 service calls a day per Apple Developer Program membership ($99 a year) | 50,000 web map loads and 100,000 temporary geocodes a month |
| Paid rates (first tier, per 1,000) | Dynamic Maps $7; Geocoding $5; Text Search Pro $32; Text Search Enterprise $35; Place Details Enterprise $20 | Contact Apple for more | Map loads $5; temporary geocoding $0.75 |
| Spending controls | Quota limits cap usage; budgets only alert | Daily quota, then a capacity form | Not reviewed |
| Privacy | The user's location and IP go to Google | To Apple | To Mapbox |
| Lock-in | High (display and caching terms) | High | Medium |

### 3.2 Open and OpenStreetMap-based services

| | Role | Cost | Terms that matter |
|---|---|---|---|
| OpenStreetMap data | Parish data, explicit `denomination` tag | Free | ODbL: credit "© OpenStreetMap contributors"; a derived database must stay under ODbL |
| MapLibre GL JS | Map library (vector) | Free, BSD-3 | About 276KB gzipped (measured on v5.x) |
| Leaflet | Map library (raster) | Free, BSD-2 | About 42KB gzipped (v1.9.4); needs a raster tile provider |
| OpenFreeMap | Vector tiles | Free, no limits, no keys, no cookies, funded by donations | No SLA; weekly planet downloads allow self-hosting |
| OSM tile servers | Raster tiles | Free | No SLA, valid User-Agent and attribution required, access "may be withdrawn"; not suited to a production app |
| MapTiler | Tiles and geocoding | Free plan is non-commercial only; Flex $30 a month | Logo on the map |
| Stadia Maps | Tiles and geocoding | Free plan (200,000 credits) bars commercial use; Starter $20 a month | Credits system |
| Nominatim (public) | Geocoding | Free | 1 request per second for the whole app, no autocomplete (forbidden), switchable without an app update, proxy and cache encouraged; too limited at scale |
| Photon (public, komoot) | Geocoding | Free | "Please be fair; extensive usage will be throttled"; no availability guarantee |
| Geoapify | Geocoding (OSM-based) | Free 3,000 requests a day, commercial use allowed with attribution; $59 a month for 10,000 a day; $109 for 25,000 a day | Per-key referrer restrictions |
| LocationIQ | Geocoding (OSM-based) | Free 5,000 a day, commercial use allowed with a visible link; $100 a month for 25,000 a day | Referrer and IP restrictions |
| Overpass API (public) | Live OSM queries | Free | About 10,000 requests a day per user. **Tested:** at capacity and returning 502/504 for every attempt on 2026-11-27, and its status page says automated use should run its own instance. Not usable as a live backend. |
| QLever (University of Freiburg) | OSM query service | Free, public research service | **Tested:** answered every area query in 68–260 ms. Suitable for a monthly build-time extract, not for live user traffic. |

### 3.3 Catholic-specific sources

| Source | What it offers | Can we use it? |
|---|---|---|
| MassTimes.org (Mass Times Trust, a 501(c)(3) supported by the Diocese of Lansing) | The largest worldwide database of churches with Mass and Reconciliation times, kept current by dioceses, parishes and volunteers | Not without permission: "All church and service data herein are copyright Mass Times Trust and may not be used or downloaded without written permission." No public API found. **Linking to it is fine** (the app already does). |
| GCatholic.org | Worldwide church and diocese pages, run as a non-profit by one webmaster | No published reuse terms or API found. Treat as reference only; ask before any reuse. |
| CatholicMassTime.org | Mass times listings | Its terms forbid scraping and reproducing without written permission. |
| Diocesan directories (for example dwc.org, sfarch.org, parish.rcdow.org.uk) | Authoritative parish lists, often with Mass times | Authoritative but fragmented, with no common format, API or reuse licence. Best used as a link per diocese. |
| National directories (for example the Italian bishops' ParrocchieMAP, Milan's orarimesse.it) | Parish search, sometimes with Mass times | Country-specific; reuse not established. |
| USCCB | Diocese map and diocese list | No parish API or feed found. |

**Mass, Confession and Adoration times, OCIA and languages:**
- **Reliable sources exist only in MassTimes.org, diocesan sites and parish websites.** None is licensed for reuse.
- **OpenStreetMap is too sparse:** its `service_times` tag is present on about 4% of Catholic places worldwide (tested).
- **Recommendation:** show no schedules. Link each parish to its own website where known, and offer "Mass times on MassTimes.org" as a search link. Approaching the Mass Times Trust for permission is listed as a decision in §16.

## 4. Catholic parish accuracy

### 4.1 How each source classifies places

| Case | OpenStreetMap | Google / Apple / Mapbox |
|---|---|---|
| Roman Catholic | `denomination=roman_catholic` or `catholic` (about 311,000 places worldwide, tested) | Not distinguished |
| Eastern Catholic | Separate values: `ukrainian_greek_catholic` 2,198, `greek_catholic` 1,951, `maronite` 161, `armenian_catholic` 22, `byzantine_catholic` 11, `melkite` 4, `chaldean` 2 (tested). They can be labelled correctly, for example "Ukrainian Greek Catholic". | Not distinguished |
| Eastern Orthodox | `orthodox` and related values (26,065); excluded | Mixed in |
| Protestant | Own denomination values; excluded | Mixed in |
| Independent or Old Catholic | `old_catholic` (197) and others; excluded. **Tested:** London's "Catholic Apostolic Church" is correctly not tagged Catholic. | Mixed in, especially if "Catholic" is in the name |
| Catholic schools | Usually `amenity=school`, not places of worship; excluded | Separate type |
| Chapels | `place_of_worship=chapel` (784) or "Chapel" in the name; shown as "Chapel" | Not distinguished |
| Shrines and grottoes | `historic=wayside_shrine` (3,419), `lourdes_grotto` (418), `holy_well` (314), `cross` (271); excluded | Mixed in |
| Permanently closed | Lifecycle tags (`disused:` and `abandoned:`) when mappers update them. **Tested:** St. Brigid, San Francisco (closed 1994, sold 2005) is still tagged as an active Catholic church. | Google has `businessStatus` (CLOSED_PERMANENTLY); probably better (untested) |
| Parish or not | **No standard tag.** A Catholic church may be a parish seat, a mission, a shrine, a basilica, a rectory church or a chapel. | Not distinguished |

**Names cannot verify a parish (tested):**
- **"Parish" in the name:** St. Stephen's Parish in Manila is a parish of the Episcopal Church in the Philippines.
- **Catholic churches tagged only "Christian":** Our Lady of Fatima Byzantine Catholic Church in San Francisco; Nuestra Señora de la Soledad Parish in Manila.
- **Place names:** a "Saint/San" name heuristic flagged "San Francisco Chinese Alliance Church" and "San Ramon Valley Bible Church" as possibly Catholic.

The plan therefore uses only the explicit denomination tag, never the name.

### 4.2 Can official diocesan data improve accuracy without a large manual database?

Partly. Options in order of effort:
1. **Link, don't copy:** each result links to the parish website (when OSM has one). A "Find your diocese" link goes to the diocese's own parish finder. This gives authoritative information with no data to maintain.
2. **Improve OpenStreetMap upstream:** missing denomination tags and closed churches are corrected in OSM itself. The app offers a "Suggest a correction" link to the OSM note tool for that location. Fixes then flow into the next monthly extract. A human volunteer could spend an hour a week on priority regions; that is optional and outside the app.
3. **Wikidata cross-check (optional, later):** many churches have Wikidata items (261 of 275 in Rome's centre, tested), sometimes with diocese and parish status. It could add a "parish church" label where Wikidata states it. Not needed for version 1.
4. **Licensed data:** a written agreement with the Mass Times Trust or individual dioceses would give verified parish status and Mass times. This needs your decision and their permission.

**Labelling rules (all options):**
- Results are called "Catholic churches near you", not "verified parishes".
- Each result shows "Listed on OpenStreetMap", and Eastern Catholic results show their Church (for example "Ukrainian Greek Catholic").
- The page states plainly that details come from public map data and should be confirmed with the parish.

## 5. International coverage (tested)

Each test area is the administrative boundary a user would search, queried through QLever. Counts are places tagged `amenity=place_of_worship`.

| Area | Places of worship | Tagged Catholic | Christian, no denomination | Catholic entries with website / phone / street address / service times |
|---|---|---|---|---|
| San Ramon, California | 16 | 1 | 5 | 0% / 0% / 100% / 0% |
| San Francisco, California | 418 | 42 | 98 | 35% / 23% / 78% / 2% |
| Randolph County, West Virginia (rural) | 62 | 1 | 45 | 0% / 0% / 0% / 0% |
| Mexico City (Cuauhtémoc) | 113 | 57 (2 Eastern) | 33 | 3% / 7% / 56% / 1% |
| Rome (Municipio I) | 309 | 275 (8 Eastern) | 12 | 45% / 10% / 20% / 25% |
| Manila | 276 | 73 (17 chapels) | 63 | 2% / 2% / 65% / 1% |
| London (City of Westminster) | 132 | 20 (1 Eastern) | 8 | 45% / 5% / 85% / 10% |
| Lagos Island, Nigeria | 12 | 2 | 4 | 0% / 0% / 50% / 0% |
| **Worldwide** (Latin-rite tags) | — | about 311,000 | 357,046 | 7% / 5% / — / 4% |

### 5.1 Comparison with Catholic sources

- **San Ramon:**
  - OSM lists Saint Joan of Arc Church on San Ramon Valley Boulevard. This matches St. Joan of Arc parish (2601 San Ramon Valley Blvd), which GCatholic lists under the Diocese of Oakland.
  - There are no false positives.
  - OSM has no website or phone for it; the parish site is sjasr.org.
  - Third-party listings disagree on its phone number and one gives the wrong city, which shows why third-party directories are not authoritative.
- **San Francisco:** compared with the 44 San Francisco County parishes in Wikipedia's list of the Archdiocese's churches. This is a secondary source; the Archdiocese's own directory is a downloadable PDF.
  - 35 parishes are present and tagged Catholic.
  - 8 are present but tagged only "Christian": Epiphany, Visitacion, Corpus Christi, Our Lady of Lourdes, Nativity of Our Lord, Our Lady of Fatima (Byzantine Catholic), Notre Dame des Victoires and the St. John of God Newman Center.
  - 1 is missing: St. Benedict Parish for the Deaf.
  - Misleading entries: St. Brigid (closed 1994) is still tagged Catholic; Mission Dolores appears twice (mission and basilica); a rectory chapel is listed separately.
- **Randolph County, West Virginia:** compared with the Diocese of Wheeling-Charleston directory.
  - St. Brendan, Elkins, appears twice: once tagged Catholic and once only "Christian".
  - Not found in OSM: St. Patrick, Coalton (a mission of St. Brendan since 2018) and St. John Bosco, Huttonsville (suppressed as a parish in 2009, now a chapel).
  - 45 of the 62 places in the county have no denomination at all.
- **Manila:** 43 entries are named as a parish, cathedral or basilica, and 35 of them are tagged Catholic. The untagged ones include real Catholic parishes (for example San Pancracio Parish Church and Nuestra Señora de la Soledad Parish) and the Episcopal St. Stephen's Parish. Not compared with the Archdiocese of Manila's directory.
- **Mexico City:** of 23 entries named Parroquia, Catedral or Basílica, 16 are tagged Catholic. The untagged ones include Parroquia de San Miguel Arcángel and Parroquia de Santa Rosa de Lima. Not compared with the Archdiocese of Mexico's directory.
- **Rome:**
  - Denomination tagging is nearly complete (275 of 309) and 45% of entries have websites.
  - The problem is the reverse: most of the 275 are basilicas, rectory churches and chapels, not parish seats, and OSM cannot tell them apart.
  - A search near the Pantheon will list many historic churches that are open for Mass but are not parishes.
  - Not compared with the Vicariate of Rome's list.
- **London:** tagging is good. The Ukrainian Catholic Cathedral is correctly tagged Eastern Catholic, and the Catholic Apostolic Church is correctly not Catholic. Phone coverage is 5%. Not compared with the Diocese of Westminster's directory.
- **Lagos Island:** Holy Cross Cathedral and St. Patrick are tagged Catholic; 3 of the 4 places with no denomination are also unnamed. No accessible official list was found for comparison.

### 5.2 What this means for users

- **Strong:** Europe, and U.S. cities, where the nearest Catholic churches will almost always appear. Contact details are often missing, so the parish website link and the diocese finder carry the weight.
- **Weak:** the Philippines, Mexico and rural U.S. areas, where a real parish may be tagged only "Christian" and so be hidden. Including untagged churches would bring in Protestant churches, which we must not do.
- **Mitigations:**
  - The empty-results message and the result list always offer "Search MassTimes.org for this area" and "Find your diocese".
  - Coverage for those regions improves upstream over time.
- Google would probably show more of these parishes, but not distinguish them from other churches (untested; see decision 6).

## 6. Cost projections

**Assumptions:**
- One "parish search" means one page view that loads the map once and resolves one location.
  - Half of searches use "Use my location"; the other half type a place and need one geocoding request.
  - There is no autocomplete: one request per submitted search.
- Google designs:
  - A: Text Search Pro for the list, plus one Place Details Enterprise per search for phone and website.
  - B: Text Search Enterprise with phone and website in the list.
- Rates are from the official pricing pages on 2026-11-27, using tiered pricing and per-product free allowances.
- Excludes hosting, which is existing static hosting. The parish files add roughly 20–40KB per search: about 20–40GB a month at 1,000,000 searches.

| Searches a month | Google A | Google B | Mapbox maps + geocoding (OSM parish data) | **Recommended:** OpenFreeMap + Geoapify | OpenFreeMap + LocationIQ | Apple MapKit JS (OSM parish data) |
|---|---|---|---|---|---|---|
| 100 | $0 | $0 | $0 | **$0** | $0 | $8 ($99 a year) |
| 1,000 | $0 | $0 | $0 | **$0** | $0 | $8 |
| 10,000 | $340 | $315 | $0 | **$0** | $0 | $8 |
| 100,000 | $5,650 | $4,095 | $250 | **$0** | $0 | $8 |
| 1,000,000 | $42,230 | $30,135 | $3,350 | **$109** | $100 | $8 |

**Notes:**
- **Apple:** the cheapest map at scale, but it needs an Apple Developer account and Apple's map display, and still needs our parish data.
- **Photon:** using the free public Photon service would make the recommended design $0 at every volume, but with no availability guarantee. It is the best choice for the first release; switch to Geoapify if it throttles.
- **OpenFreeMap:** if it ever becomes unavailable, self-hosting the same tiles as a PMTiles file on object storage costs a few dollars a month. OpenFreeMap publishes weekly planet files.
- **Abuse:**
  - Static parish files cannot run up a bill.
  - Geocoder keys are restricted to our domain, with a hard daily cap. **Corrected in A14:** Geoapify's limits are soft and its terms allow overage charges; it was rejected.
  - Google would need per-API quota limits, because its budgets only alert and do not stop charges.

## 7. Privacy and security

- **Location is optional:** the browser's location prompt appears only after the user presses "Use my current location". Manual search is always available, and the page works without location.
- **HTTPS:** the browser Geolocation API works only in secure contexts. The site must be served over HTTPS (local development on localhost is treated as secure).
- **Accuracy and settings:**
  - `enableHighAccuracy: false`; city-level accuracy is enough for "nearby".
  - `timeout: 10s`; `maximumAge: 10 minutes`.
  - The coordinates stay in memory for distance sorting only. They are never stored (no localStorage, cookies or URL parameters) and never sent anywhere.
- **What third parties receive (recommended design):**
  - **Parish data:** none. The browser downloads one or two static files from our own site for the grid cell around the location; the cell reveals only an area of about 100 km.
  - **Map tiles:** OpenFreeMap receives tile requests for the visible map area and the user's IP address. This is unavoidable with any interactive map, and the list-only alternative avoids it. OpenFreeMap states it uses no cookies or user database.
  - **Typed searches:** the geocoder receives the typed text (for example "San Ramon") and the IP address. Coordinates from "Use my location" are never sent.
  - **Directions:** handed to the user's own maps app with only the parish's coordinates as the destination, never the user's location.
- **Logging and retention:** OpenFreeMap, Photon, Geoapify and LocationIQ privacy policies need a review before launch (listed in §15). Google and Apple keep request logs under their own policies.
- **Keys:** the only key is the geocoder's.
  - It is public by design in a static site and restricted by HTTP referrer to our domain, with a hard daily cap.
  - If a hidden key or server-side rate limiting is ever needed, see §8.
- **Not introduced:** no accounts, analytics, advertising, location history or tracking.

## 8. Architecture

### 8.1 Options compared

| Approach | Server needed? | Notes |
|---|---|---|
| **Static OSM index + client map + client geocoder (recommended)** | **No** | Parish data is generated at build time into static files. Everything else is client-side. Fits the current all-static Next.js deployment. |
| Client-side Google Maps JS + Places | No (key restricted by referrer) | Simple to build, but has the terms, cost and privacy issues above. |
| Minimal server API (Next.js route handler) proxying a geocoder or Places | Yes | Only needed to hide a key, cache Nominatim responses (as its policy asks), or add rate limiting. It would end the purely static deployment, so it is not recommended unless a provider requires it. |
| Live Overpass queries from the browser | No | **Tested** unreliable (public server at capacity); against Overpass's guidance for app use. |
| Catholic directory integration (MassTimes.org) | Depends on their terms | Only with written permission; could replace or enrich OSM data. |

### 8.2 The recommended pipeline

1. **Monthly extract:** `scripts/parishes/build.mjs` (run by hand or in CI) asks QLever for Catholic places of worship one region at a time, politely. It could instead process an OSM planet file with standard tools if QLever is unavailable.
2. **Filter:**
   - Keep the Catholic and Eastern Catholic denominations.
   - Exclude wayside shrines, grottoes, holy wells, crosses, and disused or abandoned entries.
   - Mark chapels.
   - Merge duplicates (same normalised name within 150 m).
3. **Write grid files:** `public/parishes/<lat>_<lon>.json`, one file per 1°×1° cell. Each record holds OSM id, name, latitude, longitude, denomination, website, phone and short address.
   - About 310,000 records, about 25–35MB uncompressed, about 6–9MB gzipped across a few thousand files.
   - A search downloads 1–4 small files.
   - The dataset is published under ODbL with attribution.
   - Decision 4 covers committing the files versus generating them at deploy time.
4. **Client:** the page computes distances in the browser, sorts, and shows the nearest 25 within 25 km, widening to 50 km if there are fewer than five.

**Existing static deployment:** unchanged. The new route is a normal prerendered page with a client component, so there is no server, database or environment secret (beyond an optional public geocoder key).

## 9. User experience

- **Page:** `/find-a-parish`, titled "Find a Parish".
  - The page title uses the hybrid display face; everything else is Inter.
  - It uses the existing neutral palette, Marian blue buttons and the soft-yellow notice surface for the data notice.
- **Search first, then results:** two equal paths, "Use my current location" (button) and a search field (city, ZIP or international postal code, then Enter).
- **List and map:**
  - Desktop shows the list (left) beside the map (right); phones show the list with a "Show map" toggle.
  - The list is complete and usable without the map: it is ordered by distance, and every action is available from it.
  - Choosing a list item highlights its marker and centres the map. Choosing a marker scrolls to and focuses the list item.
  - Markers are keyboard-focusable, and each has an accessible name: parish name and distance.
- **Each result shows:**
  - The name, with "Chapel" or the Eastern Church name where it applies.
  - Distance (miles in the U.S., kilometres elsewhere, from the browser's locale).
  - Address where known.
  - Buttons: Directions, which opens Apple Maps, Google Maps or OpenStreetMap through a small menu (Apple Maps preselected on Apple devices); Website, if known; Call, if known.
  - "Mass times on MassTimes.org" as a search link.
  - "Listed on OpenStreetMap · Suggest a correction".
- **States:**
  - Loading: skeleton list, with a polite live-region announcement of the result count.
  - Location permission denied: a calm message ("Location is off. Search by city or postal code instead.") with the search field focused.
  - Location unavailable or timed out: the same message, plus a retry button.
  - No results within 50 km: links to MassTimes.org and "Find your diocese".
  - Geocoder unavailable: "Search is unavailable right now"; location search still works.
  - Tiles or WebGL unavailable: the map hides itself and the list remains.
  - International: postal codes and city names worldwide through the geocoder, and Eastern Catholic labels.
- **Accessibility:**
  - 44px targets; visible focus.
  - The map is `aria-hidden` for screen readers, with the list as the equivalent; the map container is labelled "Map of the parishes listed".
  - No information only on the map.
  - Works at 200% zoom and text size.
  - Respects reduced motion (no fly-to animation).

## 10. Wireframes

Parish names and distances below are illustrative.

Desktop (1280 px):

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ✠ Catholic Companion   Home  Discover  Faith & Life  Live the Faith  Warfare 🔍 🔖│
├──────────────────────────────────────────────────────────────────────────────┤
│ ‹ Live the Faith                                                             │
│ Find a Parish                                                                │
│ Find a Catholic church near you for Mass, Confession, or to ask about OCIA.  │
│ [ ◎ Use my current location ]   [ City, ZIP or postal code        ][Search]  │
│ ┌ ⓘ Church details come from OpenStreetMap. Please confirm Mass times with ┐ │
│ └   the parish or your diocese.                                            ┘ │
│ ┌──────────── 12 Catholic churches ──────────┐ ┌──────────────────────────┐  │
│ │ 1  St. Joan of Arc               1.2 mi    │ │                          │  │
│ │    2601 San Ramon Valley Blvd               │ │        ●2      ●1        │  │
│ │    [Directions ▾] [Website] [Call]          │ │                          │  │
│ │    Mass times on MassTimes.org ›            │ │    ●3            ●4      │  │
│ │ 2  St. Isidore                   3.8 mi    │ │                          │  │
│ │    …                                        │ │ © OpenStreetMap · OpenFreeMap│
│ └─────────────────────────────────────────────┘ └──────────────────────────┘  │
│ Can't find your parish?  Search MassTimes.org ›  Find your diocese ›         │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile (390 px):

```
┌──────────────────────────────┐
│ ✠ Catholic Companion   🔍  🔖 │
├──────────────────────────────┤
│ ‹ Live the Faith             │
│ Find a Parish                │
│ [ ◎ Use my current location ]│
│ [ City or postal code   ][⌕] │
│ ⓘ Details from OpenStreetMap;│
│   confirm with the parish.   │
│ 12 churches · [Show map]     │
│ ┌──────────────────────────┐ │
│ │ St. Joan of Arc   1.2 mi │ │
│ │ 2601 San Ramon Valley Bl │ │
│ │ [Directions] [Website]   │ │
│ │ [Call]                   │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ St. Isidore       3.8 mi │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ Home Discover Life Practice Warfare│
└──────────────────────────────┘
```

## 11. Navigation entry points

- **No new navigation tab.** The page sits in Live the Faith, so that tab shows as active on `/find-a-parish`.
- **Contextual entry points:**
  - Live the Faith: a "Find a Parish" card at the top of the Becoming Catholic and Mass section.
  - Journey to Catholicism: the existing "Finding a parish" chip in "Need something today?" points to the page, and so does the OCIA companion's practical-life group.
  - The topic "How do I find a parish?": a card at the top ("Find a Catholic church near you") in the style of the Mass guide card, keeping the topic's guidance on what a parish is.
  - Topics on becoming Catholic, OCIA and first Mass: the same card under "Next step", using a small topic-page hook (no content changes).
  - Discover: one quick link, "Find a parish", on the Journey card.
  - Homepage: no new section. Optionally the Live the Faith destination card's description could mention finding a parish; that is decision 7.
  - Search: a search entry for `/find-a-parish` (keywords such as "find a parish", "Catholic church near me", "Mass near me" and "parish near me"). The existing topic still answers "how do I find a parish".

## 12. Required dependencies

- `maplibre-gl` (BSD-3-Clause; about 276KB gzipped, loaded only on this page and only when the map is shown). It is the only new dependency, and only for the map version. The list-only alternative needs none.
- No server packages, database or analytics.

## 13. Proposed files

| File | Purpose |
|---|---|
| `app/find-a-parish/page.tsx` | Prerendered page shell, title and data notice |
| `components/parish-finder.tsx` | Client component: location button, search, list, states |
| `components/parish-map.tsx` | Client component: lazily loaded MapLibre map, synced with the list |
| `lib/parishes.ts` and `lib/parishes.test.ts` | Grid-cell lookup, distance, sorting, labels (tested) |
| `scripts/parishes/build.mjs` | Monthly OSM extract, filter, deduplicate, write grid files and a coverage report |
| `public/parishes/*.json` | Generated parish grid (ODbL) |
| `public/parishes/LICENSE.txt` | ODbL notice and attribution |
| Edits | `app/live/page.tsx`, `content/journey.ts` (chip link), `app/topic/[slug]/page.tsx` (parish card hook), `content/search-entries.ts`, `components/nav.tsx` (active section), `docs/permissions-inventory.md` (ODbL, tiles, geocoder) |

## 14. Implementation milestones

1. **Data:**
   - Build the extract script.
   - Run it for the eight test areas and then worldwide.
   - Publish a coverage report (counts per country, missing-denomination share).
   - Agree the exclusion rules.
2. **List-only page:** location and typed search, sorted list, link-outs, all states, accessibility. This is complete and useful on its own, and is the lower-cost alternative.
3. **Map:** MapLibre with OpenFreeMap, lazily loaded, synced selection, attribution, and fallback when WebGL or tiles fail.
4. **Entry points and search** (§11).
5. **Verification:**
   - Re-run the eight scenarios through the real page, and compare with official directories where accessible.
   - Accessibility, zoom and text-size checks, and full regression.
6. **Review:** privacy-policy review of the tile and geocoder providers; permissions inventory update (ODbL); optional request to the Mass Times Trust.

## 15. Testing strategy

- **Unit:** cell selection at cell edges and the antimeridian; distance accuracy; sorting; labels for each Eastern Catholic denomination; exclusion rules (shrines, disused, non-Catholic, "Catholic" in the name but untagged).
- **Data:** the build script fails if the record count drops by more than 10% month to month, or if a Catholic cathedral sample (for example Westminster Cathedral or Holy Cross Lagos) disappears. It reports duplicates and closed-church tags.
- **Browser:**
  - Emulate geolocation for the eight locations.
  - Permission denied, timeout, geocoder down and tiles blocked.
  - Keyboard-only use, screen-reader names, 320–1536 px widths, 200% zoom and text, light and dark.
  - axe checks.
- **Accuracy review:**
  - For each test area, compare the top 10 results with the diocese's directory.
  - Record the share of real parishes, chapels and non-parish churches, plus missing parishes and closed listings.
  - Repeat after each monthly extract for two months.
- **Privacy checks:**
  - Inspect network traffic to confirm that coordinates from "Use my location" are never sent anywhere.
  - Confirm nothing is written to storage.

## 16. Risks and limitations

- **Coverage gaps:** real parishes are hidden where mappers tagged them only "Christian" (Manila, Mexico City, rural U.S.). This is mitigated by the MassTimes and diocese links, and improved upstream.
- **Parish versus church:** OSM cannot tell a parish from a non-parish church (Rome). Labelling says "Catholic churches", not "parishes".
- **Stale or closed listings** (St. Brigid): monthly refresh plus the "Suggest a correction" link; the parish website is the final authority.
- **No schedules:** Mass, Confession and Adoration times, OCIA and languages are not shown. Reliable data is licensed (MassTimes.org) or scattered across diocese and parish sites.
- **Free services without an SLA** (OpenFreeMap, Photon, QLever): fallbacks are self-hosted tiles, Geoapify or LocationIQ, and planet-file processing.
- **ODbL obligations:** attribution on the map and the page, and the derived dataset offered under ODbL. Not legal advice; include in the legal review.
- **Bundle size:** MapLibre adds about 276KB, but only on this page; the list works first.
- **Provider terms change:** pricing and terms were read on 2026-11-27 and should be re-checked before launch.
- **Google and Apple are untested** here; their parish quality is unknown, not shown to be worse.

## 17. Decisions requiring your approval

1. **Architecture:** the recommended static OpenStreetMap design (§8), or the Google-based design despite the cost, caching and privacy issues.
2. **Scope of the first release:** list-only first (milestone 2) with the map to follow, or list and map together.
3. **Dependency:** add `maplibre-gl` for the map version.
4. **Dataset hosting:** commit the generated parish files to the repository (simple, about 25–35MB), or generate them at deploy time (keeps the repository small, adds a build step).
5. **Geocoder:** start with the public Photon service, or create a free Geoapify or LocationIQ account now (account creation needs your approval, and theirs need attribution).
6. **Google comparison:** a small, free-tier-only comparison of Google Text Search results for the eight areas, using a key you create with a hard quota cap. It would show whether Google finds the parishes OSM misses (Manila, Mexico City, rural U.S.).
7. **Homepage:** leave unchanged (recommended), or mention finding a parish in the Live the Faith card.
8. **Mass Times Trust:** write to ask permission to show their schedules or verified parish status (they are a Catholic non-profit whose stated mission matches ours).
9. **Labels:** "Catholic churches near you" and "Listed on OpenStreetMap"; confirm the wording.

## Sources (read 2026-11-27)

- Google Maps Platform:
  - [pricing](https://developers.google.com/maps/billing-and-pricing/pricing)
  - [Nearby Search fields and SKUs](https://developers.google.com/maps/documentation/places/web-service/nearby-search)
  - [place types](https://developers.google.com/maps/documentation/places/web-service/place-types)
  - [Places policies](https://developers.google.com/maps/documentation/places/web-service/policies)
  - [Service Specific Terms](https://cloud.google.com/maps-platform/terms/maps-service-terms)
  - [manage costs](https://developers.google.com/maps/billing-and-pricing/manage-costs)
  - [API security](https://developers.google.com/maps/api-security-best-practices)
- Apple:
  - [MapKit JS](https://developer.apple.com/maps/web/)
  - [MapKit JS point-of-interest categories](https://developer.apple.com/documentation/mapkitjs/pointofinterestcategory)
- Map and geocoding services:
  - [Mapbox pricing](https://www.mapbox.com/pricing)
  - [OpenFreeMap](https://openfreemap.org/) and [terms](https://openfreemap.org/tos/)
  - [MapTiler pricing](https://www.maptiler.com/cloud/pricing/)
  - [Stadia Maps pricing](https://stadiamaps.com/pricing/)
  - [Geoapify pricing](https://www.geoapify.com/pricing/)
  - [LocationIQ pricing](https://locationiq.com/pricing)
  - [Photon](https://photon.komoot.io/)
- OpenStreetMap:
  - [copyright and ODbL](https://www.openstreetmap.org/copyright)
  - [tile usage policy](https://operations.osmfoundation.org/policies/tiles/)
  - [Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/)
  - [Overpass API commons](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html)
  - [denomination key](https://wiki.openstreetmap.org/wiki/Key:denomination)
  - QLever OSM endpoint (qlever.dev/api/osm-planet)
- Map libraries: [MapLibre](https://maplibre.org/), [Leaflet](https://leafletjs.com/)
- Browser geolocation: [MDN Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API), [getCurrentPosition](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition)
- Catholic directories:
  - [MassTimes.org about](https://masstimes.org/components/about/about.html)
  - [GCatholic about](https://gcatholic.org/about.htm)
  - [CatholicMassTime.org terms](https://catholicmasstime.org/legal/)
  - [Diocese of Wheeling-Charleston: St. Brendan](https://dwc.org/directory-listing/st-brendan-elkins/2080/)
  - [Wikipedia: churches of the Archdiocese of San Francisco](https://en.wikipedia.org/wiki/List_of_churches_in_the_Roman_Catholic_Archdiocese_of_San_Francisco)
  - [St. Brigid closure (FoundSF)](https://foundsf.org/Van_Ness_and_Broadway)
  - [St. Stephen's Parish, Manila](https://sspmanila.org/about)
- Test data: raw OSM extracts and the classification script are in the session scratchpad (`fap/osm/*.json`, `fap/classify.py`); the method is described in §5.
