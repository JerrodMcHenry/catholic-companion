# NE4A A7 Step 1: Salvation History reading experience (2026-12-13)

**Baseline:** the committed `b0942ba` (the A7 assessment, on Batch A6 `fb7a358`). I confirmed it before starting:
`main` level with `origin/main`, a clean tree, nothing staged, the assessment and A6 both in the history. The baseline
export was saved before any change.

**Scope.** Step 1 only, as authorized:
- a shorter opening;
- a collapsible numbered contents list;
- a desktop contents column;
- section positions;
- "Next" and "Contents" links;
- collapsible source lists and deep-link compatibility;
- the A6 regression snapshot, checks and documents;
- the D9 correction.

**Not built:** Steps 2–4 (the Revelation 21:3 stop, the two threads, the Home link, the back-links, source corrections,
search terms), the "heart of this era" markers, and anything in NE4B onward.

**Presentation only.** No educational text was summarized, shortened, rewritten or removed (proved in §9). Every era
remains *Draft*. Nothing here is qualified, human or ecclesiastical review, and the browser checks are not evidence of
usability for real readers.

## 1. Implementation

One component changed: `app/learn/salvation-history/[era]/page.tsx`. No new route, dependency, client state, storage,
reading history or progress tracking. The only client code is the existing `components/open-on-hash.tsx` (already used
by topic pages, Start and the prayer pages), mounted once per era page.

**Opening.**
- The uppercase eyebrow, which held the era number and the whole "Told in …" list (up to 29 words, five lines in
  capitals on a phone), now reads only "Era 11 of 12".
- The books follow the title as a normal sentence in secondary text: "Told in the Acts of the Apostles; …".
- The leading "The" of the data value is shown in lower case mid-sentence. This is a rendering change only; the data
  is unchanged.
- The introduction, content note and "When" box are unchanged and stay before the story. The content notes are
  safeguarding material.

**Contents.**
- **The disclosure** replaces the chips: a native `<details id="in-this-era">`, closed by default. Its summary reads
  "In this era · 18 sections" and uses the topic page's existing "Learn more" style (min-h-14, chevron).
- **Inside it,** a `nav` named "In this era" holds two lists:
  - a numbered `<ol>` of every section, each item linking to the section's existing id;
  - a short list of the end matter (People in this era, Read it in the Bible, How the story continues, Go deeper).
- **Wide screens** show a sticky column to the left of the unchanged 44rem reading column instead, with the same links.
  The disclosure and the footers' "Contents" links are hidden there.
- **The choice is made by a container query** on the page's own width, at 68rem. A container query measures rem against
  the root font size, so with enlarged text the page falls back to the disclosure instead of squeezing the column. A
  media query would not do that.
- **One list at any width.** Only one of the two lists is ever displayed. The other is `display: none` (the column) or
  closed and hidden, so assistive technology meets one contents list.
- **The column comes before the article** in the reading order, as the chips did.

**Sections.**
- "Section 5 of 18" in the existing small-caps label style above each section title, inside the section. A direct link
  to a section therefore shows the reader's position.
- After each section, below its boxed note if it has one, a single row of plain text links: "Next: Witness and
  opposition ›" (omitted after the last section) and "Contents" (to `#in-this-era`, hidden where the column is shown).
- No buttons, percentages or progress.
- Note headings gained `scroll-mt-6`, so a link to a note no longer lands flush against the top.

**Sources.**
- "Sources and further reading" keeps its heading and its explanatory note, both visible.
- The list itself is in `<details id="sources">`, closed, with the summary "Show all 49 sources" ("Hide the 49
  sources" when open).
- Every resource, its label, attribution, link and Save button is unchanged inside the panel.
- `OpenOnHash` opens the panel when the address points at it or into it: on arrival, on an in-page link, and on back
  and forward.
- The topic and lesson links in "Go deeper" are not collapsed.

**Unchanged:**
- every boxed note, open and in place (the 19 safeguarding notes and all others);
- content notes; people; readings; "How the story continues"; previous and next era; the Draft notice; the Save button
  and its bookmark id;
- the overview page.

## 2. Architectural decisions

| Decision | Why |
|---|---|
| One continuous page; native `<details>` | Option A+ as approved. Disclosures work without JavaScript, are keyboard and screen-reader accessible by default, and keep every id in the HTML |
| Reuse `OpenOnHash`, not a new script | It already does exactly this elsewhere in the site. Chrome, at least, does not open a closed `<details>` by itself when the address points into it (§5) |
| Container query for the column | Keeps the 44rem column centred and unchanged; enlarged text falls back to the disclosure, with no overflow (checked at 1280 px with doubled text) |
| No current-section highlighting | It would need scroll tracking; the brief excludes it unless testing asks for it |
| End matter listed in the contents | The sources were previously reachable only by scrolling to the end; four plain links make them one tap away |
| A footer row of text links, not buttons | Repeated on every section; text links keep the visual weight low (the brief asks for no repeated large buttons) |

## 3. Before-and-after measurements

Headless Chrome on the production export: before = the `b0942ba` export, after = this build, same script. "First
section" is the distance from the top of the page to the first narrative section. Heights are in CSS pixels.
"200% text" doubles the root text size, which approximates but is not the same as browser zoom or Dynamic Type.

| Era | First section, 390 px | 320 px | 390 px, 200% text | 1280 px | 1280 px, 200% text |
|---|---|---|---|---|---|
| 1 | 1,385 → 1,127 (−19%) | 1,650 → 1,314 | 5,648 → 4,780 | 997 → 759 | 2,502 → 2,084 |
| 2 | 1,805 → 1,279 (−29%) | 2,097 → 1,519 | 7,008 → 5,341 | 1,185 → 843 | 2,775 → 2,253 |
| 3 | 2,081 → 1,441 (−31%) | 2,346 → 1,680 | 7,995 → 6,048 | 1,293 → 899 | 3,197 → 2,363 |
| 4 | 2,458 → 1,570 (−36%) | 2,813 → 1,864 | 9,401 → 7,077 | 1,429 → 983 | 3,680 → 2,638 |
| 5 | 2,312 → 1,734 (−25%) | 2,836 → 2,125 | 9,860 → 7,997 | 1,436 → 1,094 | 3,589 → 2,963 |
| 6 | 2,538 → 1,702 (−33%) | 3,105 → 2,097 | 10,104 → 7,609 | 1,562 → 1,064 | 3,621 → 2,791 |
| 7 | 2,372 → 1,695 (−29%) | 2,869 → 2,106 | 9,979 → 7,808 | 1,554 → 1,110 | 3,772 → 2,838 |
| 8 | 2,405 → 1,782 (−26%) | 2,947 → 2,219 | 10,282 → 8,466 | 1,452 → 1,112 | 3,609 → 2,887 |
| 9 | 2,846 → 2,008 (−29%) | 3,328 → 2,428 | 11,614 → 9,279 | 1,658 → 1,216 | 4,142 → 3,108 |
| 10 | 2,652 → 1,747 (−34%) | 3,068 → 2,105 | 10,325 → 8,012 | 1,498 → 1,054 | 3,662 → 2,831 |
| 11 | 2,927 → 2,016 (−31%) | 3,446 → 2,514 | 11,948 → 9,469 | 1,716 → 1,200 | 4,313 → 3,278 |
| 12 | 2,741 → 1,940 (−29%) | 3,143 → 2,335 | 10,737 → 8,745 | 1,563 → 1,171 | 3,934 → 2,960 |

| Era | Page height, 390 px | With sources open | 320 px | 1280 px | Controls in the page (links, buttons, summaries) |
|---|---|---|---|---|---|
| 1 | 20,288 → 18,526 | 21,049 | 24,890 → 22,383 | 12,918 → 11,985 | 63 → 93 |
| 2 | 27,073 → 26,412 | 28,380 | 32,997 → 31,825 | 17,353 → 17,310 | 71 → 122 |
| 3 | 32,298 → 30,090 | 33,762 | 39,570 → 36,418 | 19,959 → 19,040 | 83 → 134 |
| 4 | 43,067 → 40,248 | 44,725 | 53,120 → 49,327 | 25,929 → 24,956 | 113 → 179 |
| 5 | 39,762 → 36,196 | 41,321 | 49,372 → 44,387 | 24,521 → 22,961 | 95 → 152 |
| 6 | 49,810 → 46,175 | 51,893 | 61,414 → 56,132 | 30,466 → 29,028 | 129 → 201 |
| 7 | 50,859 → 46,552 | 52,616 | 62,764 → 56,980 | 31,799 → 29,554 | 128 → 188 |
| 8 | 50,552 → 45,284 | 51,984 | 62,141 → 55,205 | 31,293 → 28,695 | 133 → 184 |
| 9 | 57,331 → 51,518 | 59,195 | 70,602 → 62,974 | 34,957 → 31,802 | 140 → 200 |
| 10 | 59,531 → 54,621 | 61,335 | 73,015 → 66,549 | 36,461 → 34,154 | 196 → 262 |
| 11 | 64,603 → 55,295 | 66,706 | 79,294 → 67,217 | 39,243 → 34,076 | 221 → 284 |
| 12 | 38,912 → 35,599 | 40,446 | 47,934 → 43,577 | 23,991 → 22,451 | 170 → 227 |

**Controls introduced.** Per era:
- **Added:**
  - the contents disclosure's summary;
  - the contents links (sections plus 4), in both the disclosure and the column, though only one copy is ever
    displayed;
  - one "Next" link per section but the last, and one "Contents" link per section;
  - the sources summary.
- **Removed:** the chips.

For Era 11 that is +63 in the page (221 → 284). A reader meets fewer at once, because one contents list is hidden at
any width. "Section N of M" is text, not a control.

**Keyboard.** Measured with real Tab key presses from the top of the page, including the skip link and the site
navigation, to the first focusable element of the story:

| | Era 1 | Era 4 | Era 11 | Era 12 |
|---|---|---|---|---|
| 390 px, before → after | 20 → 14 | 32 → 14 | 31 → 14 | 29 → 14 |
| 1280 px, before → after | 20 → 24 | 32 → 36 | 31 → 35 | 29 → 33 |

- On a phone the story is now a fixed 14 Tab presses away in every era. The contents summary is one of them, and Enter
  opens it.
- On a wide screen it is 4 more than before, because the column adds the four end-matter links to the section links
  the chips had. If the owner prefers, those four can be dropped from the column only (a one-line change).

**Does this materially improve access to the narrative?** Partly, and measurably:
- The story starts 19–36% sooner on a phone (258–911 px), 23–32% sooner on desktop, and 15–25% sooner at 200% text.
- A reader can reach any section, and the end matter, from the contents without scrolling. After every section they
  are one link from the next section or the contents. A direct link now shows where the reader is ("Section 12 of
  18").
- Default pages are 2–14% shorter, mostly from the sources panel. With the sources open, pages are 3–5% taller than
  before, because of the position lines and footer rows.

**What it does not do.** On a phone the story still starts 1,127–2,016 px down, 1.3–2.4 screens. What remains above it
is approved material: the introduction (106–214 words), the content note (safeguarding, 33–99 words) and the "When"
box (28–67 words). Moving or shortening any of those would change approved presentation or teaching. That is outside
Step 1 and is left for the owner's decision (§11).

## 4. Screenshots

Representative captures from the final build, in `docs/evidence/ne4a-a7-step-1/` (JPEG):

| File | What it shows |
|---|---|
| `before-e11-390.jpg`, `before-e4-390.jpg` | The first phone screen before Step 1 (uppercase "told in" eyebrow) |
| `after-e1-390.jpg`, `after-e4-390.jpg`, `after-e11-390.jpg`, `after-e12-390.jpg` | The first phone screen after |
| `after-e12-390-firstsection.jpg` | Era 12 scrolled to its first section: the position line and title |
| `after-e1-1280.jpg`, `after-e4-1280.jpg`, `after-e11-1280.jpg`, `after-e12-1280.jpg` | Desktop: the contents column beside the unchanged reading column |
| `after-e11-1280-scrolled.jpg` | Desktop, mid-page: the column stays in view, "Section 8 of 18" |
| `after-e11-390-contents-open.jpg` | The opening and the contents opened on a phone |
| `after-e11-390-section-footer.jpg` | A boxed note, then "Next: Peter among the apostles ›" and "Contents" |
| `after-e11-390-deeplink.jpg` | Arriving at `#the-meeting-in-jerusalem`: "Section 12 of 18" in view |
| `after-e11-390-sources-link.jpg` | Arriving at `#sources`: the panel open ("Hide the 49 sources") |
| `after-e11-390-dark.jpg`, `after-e11-1280-dark.jpg` | Dark mode |
| `after-e11-390-text200-contents.jpg` | 200% text: the contents summary wraps without clipping |

The full-resolution PNGs and the measurement scripts are in the session's scratch directory, outside the repository.

## 5. Contents, section navigation and source-panel behaviour

**Checked by script in headless Chrome, all twelve eras: 75/75 passed.**
- **Structure:**
  - the contents are closed on arrival, and their links equal the section ids in page order;
  - every section shows the right "Section N of M";
  - every footer links the next section (none after the last) and the contents;
  - the sources are closed on arrival;
  - no boxed note is inside any disclosure.
- **Initial fragment:** opening `…#sources` opens the panel with it in view (12 eras).
- **In-page link:** following a link to `#sources` within the page opens the panel (12 eras).
- **Back and forward:** with the panel closed after visiting `#sources`, going to `#people` and then Back reopens it in
  view; Forward returns to `#people` (12 eras).
- **From another page:** going from the overview to Era 11 `#sources` opens the panel.
- **Contents and footer links:**
  - contents link 5 lands on section 5 at the top;
  - a footer "Contents" opens the contents and shows them;
  - a footer "Next" lands on the next section.
- **Keyboard, 390 px:**
  - Tab reaches the contents summary;
  - Enter opens it;
  - Tab reaches contents link 1;
  - Enter on link 8 moves to section 8;
  - the next Tab continues inside or after that section, not back in the contents.
- **1280 px:**
  - the column replaces the disclosure and the footer "Contents" links;
  - it stays in view while reading and does not overlap the text;
  - side-column link 14 lands on its section.
- **1280 px with doubled text:** the disclosure is shown instead of the column, with no overflow.
- **JavaScript disabled:** all 49 sources and all 18 contents links are in the page, and tapping the contents summary
  opens it (native).

**Two edge cases, each falling back safely:**
- **JavaScript disabled, arriving at `#sources`:** Chrome does not open the panel by itself. The page lands with the
  panel's summary ("Show all 49 sources") at the top of the screen, and one tap opens it.
- **"Contents" clicked again when the address already ends in `#in-this-era`:** the browser fires no hash change, so
  `OpenOnHash` cannot reopen the contents if the reader closed them in between. The page scrolls to the closed summary,
  in view, and one tap opens it. Fixing this would mean changing the shared `OpenOnHash` component, which other pages
  use, so I left it.

**Find in page: not verified.** Chrome's DevTools protocol cannot drive the browser's own find bar. Current Chrome is
documented to open a closed `<details>` when find-in-page matches inside it, but I did not observe it. Recorded for
human testing (row 12.19).

## 6. Deep-link compatibility

**All ids kept.** Every existing section id and `#people`, `#read`, `#how-the-story-continues` and `#go-deeper` on
every era are kept (built-page check). Compared with the baseline export, element ids went from 9,379 to 9,403 with
none missing. The 24 new ids are `#in-this-era` and `#sources` on each era.

**Every anchor checked in the browser.** The browser pass opened 342 anchors at 390 px, every one in view and, where
inside a disclosure, open:
- 192 sections;
- 78 note headings;
- `#sources` and `#in-this-era` on each era.

**Unchanged destinations:**
- the covenant-thread stops, the cross-era links and the links from topics land on the same ids as before;
- search opens era pages at the top, as before;
- bookmarks are page-level with unchanged ids. Saving and the Saved list were checked for all thirteen pages; no
  migration is needed.

## 7. Accessibility

- **axe-core:** 0 violations in 147 page views. The views cover all twelve eras, the overview and seven other pages, at
  320, 320 at 200% text, 390 dark at 200% text, 1024 at 200% text, 1280, 1280 dark and 390, with every disclosure
  opened before scanning.
- **Layout:** no horizontal overflow at any setting.
- **Semantics:**
  - the contents are a named `nav` with an ordered list;
  - the disclosures are native, announced as expandable, with visible text in the summary;
  - "Section N of M" is plain text before each heading;
  - the footer links are plain links in a paragraph, not extra landmarks.
- **Headings:** heading order is unchanged. The column's "In this era" label is a paragraph, not a heading, so no `h2`
  comes before the page's `h1`.
- **Touch targets:** at least 44 px (`min-h-11`) for links, 56 px for the summaries.
- **Dark mode:** uses the existing tokens. Checked by screenshot and axe.
- **Enlarged text:** the contents summary wraps without clipping (screenshot). At 200% text the site header and bottom
  navigation fill the first screen on every page of the site; that is the existing NE6 finding and is not changed here.
- **Not established:** that these pages are accessible for all users. Screen readers, real zoom, Dynamic Type and
  switch access need people (row 12.19).

**Browser coverage:**
- **Chromium (Google Chrome, headless):** everything above.
- **WebKit (Safari):** not tested. Safari is installed, but its WebDriver refused a session ("You must enable 'Allow
  remote automation' in the Developer section of Safari Settings"). That is a browser security setting, and I did not
  change it. The `safaridriver` process I started was stopped.
- **Firefox (Gecko):** not tested; not installed. No dependency was installed to add coverage.

## 8. Regression protection

- **New snapshot:** `docs/evidence/salvation-history-a6-snapshot.json` (eras 11–12). It was generated from the
  committed A6 source (`git show fb7a358:content/salvation-history.ts`) and is identical to the live content. It sits
  beside the A1–A5 snapshots, which are unchanged.
- **`check:salvation-history` (2,610 → 3,183):**
  - the A6 snapshot;
  - for every era in the built HTML:
    - the contents are a closed disclosure naming the section count;
    - its numbered list links every section in order, then the end matter;
    - it is a named navigation list;
    - the column lists the same links and comes before the article;
  - for every section:
    - "Section N of M" above its title;
    - a footer with Next (where applicable) and Contents;
    - its boxed note present, open and inside the section;
  - no boxed note inside any disclosure;
  - the sources are a closed disclosure naming every resource, and every resource link of the era is inside it;
  - "Era N of 12" and "Told in …" shown.
- **`check:scripture` (correction to the check, not a weakening):**
  - **The cause:** Next.js splits a page's inline data into several `self.__next_f.push(…)` scripts. The longer pages
    moved a split point into the middle of two USCCB addresses (Era 1, Genesis 11; Era 10), and the check read the two
    halves as broken links.
  - **The fix:** the check now joins the pieces before scanning. Both the HTML and the joined data are still scanned.
  - **The result:** the pass count is the same as at A6 (4,938/4,938). The two fragments are gone (531 chapter links,
    not 533).

## 9. Verification

| Check | Result |
|---|---|
| `npx next typegen`, `npx tsc --noEmit`, `npm run lint` | Clean |
| `npm test` | 111/111 |
| `npm run build`, `npm run export:verify` | Pass; 564 pages; export verified |
| `npm run check` (exit 0) | safety and crisis search (every crisis query unchanged), held recordings (0 problems), saints 1,100, learning 800, studies 18,802, liturgy 33,919, Today 9,041, prayer 753, examination 125, Bible Study 6,432, devotions 489, journeys 3,137, Scripture links 4,938, navigation 13,523 (564 pages), educational depth 8,973 (including the Marian, Confession and suffering snapshots), **salvation-history 3,183** |
| `node scripts/curriculum.mjs` | Inventory checks passed |
| `npm run review:register` | 286 items, 19 release blockers, none closed |
| Browser pass (147 views, 7 settings) | axe 0 violations; no overflow; 342 anchors in view; bookmarks saved and listed for 13 pages |
| Behaviour checks (§5) | 75/75 |

**Export compared with the baseline (`b0942ba`):**
- routes 564 → 564, none missing;
- element ids 9,379 → 9,403, none missing;
- distinct external links 2,758 → 2,758, none missing or new;
- external link occurrences 9,683 → 9,683;
- Save controls 3,796 → 3,796;
- pages with a crisis notice 13 → 13;
- main content changed only on the twelve era pages;
- the one changed internal file is the hashed stylesheet name, which carries the new layout classes.

**Educational text unchanged.** Every text fragment of the twelve baseline era pages (4,604 fragments) is present in
the new pages. The only exception is the old eyebrow line "Era N of 12 · Told in …", which is now two elements with the
same words. The era data is compared with the A1–A6 snapshots by `check:salvation-history`.

## 10. D9 correction

- **The error:** `docs/evidence/ne4a-batch-a6.md` gave chip counts of 8 to 22 (Era 11 "19", Era 12 "17"), one too high
  for every era.
- **The cause:** the script counted `main a.rounded-full`, which matched the chips and also the "‹ Salvation History"
  back link, which has the same rounded style.
- **A further correction:** the A7 assessment, and the Step 1 brief after it, attributed the extra count to the Save
  control. Checking the A6 export shows it was the back link (the Save control is a button and was not matched).
- **The corrected counts:** 7 to 21, Era 11 18, Era 12 16. They were recounted from the data (one chip per section) and
  from the built pages.
- **The edit:** the A6 document's "Chips" finding and the inventory column are corrected in place, with a dated
  correction note after §14 that records the error, the method and the corrected counts. No other figure changed. The
  correction does not represent any change to approved educational content.
- **The same error elsewhere:** the "Mobile length" lines of `docs/evidence/ne4a-batch-a3.md`, `ne4a-batch-a4.md` and
  `ne4a-batch-a5.md`, and review row 12.17 ("18 and 20 chips"; the right figures are 17 and 19). Corrected in the
  closeout with the owner's approval (§12a).

## 11. Remaining A7 decisions reconciled with D1–D10

| Assessment decision | Status now | Scope still ambiguous? |
|---|---|---|
| D1 Option A+ | Approved; implemented in Step 1 | — |
| D2 Step 1 scope | Implemented | — |
| D3 "Heart of this era" | Not implemented, by instruction; lists kept in the assessment | — |
| D4 Contents open by default for short eras | Not adopted: every era's contents are closed by default, Era 1 included | Resolved by the owner: Era 1 stays closed (§12a) |
| D5 Collapsing evidential notes; note landmarks; current-section highlighting | Deferred; nothing changed (each note is still a named landmark) | Awaits human testing |
| D6 Revelation 21:3 stop; two threads; Home link; nine back-links | Approved in principle for later steps; not built | **Yes, two points:** (a) the "God dwelling with his people" thread note's Shekhinah sentence still needs a source, or should be omitted; (b) whether the nine topics are exactly those listed in the assessment (ten-commandments, pentecost, peter-the-rock, stephen-first-martyr, ascension, original-sin, mass-in-scripture, early-church, what-is-the-bible) |
| D7 Targeted search terms | Approved in principle; not built | **Yes:** whether Era 12 should be found for "antichrist", "666" and "millennium" (the assessment recommends it as a safeguard). "Rapture" stays excluded |
| D8 Verified source corrections | Approved in principle; not built | **Yes:** "verified source corrections" clearly covers items 1–2 (wording) and 3, 4 and 6 (adding resources). For items 7–9 (the Maccabean feast, the Hasmonean coins, Lamentations in Holy Week) it is not clear whether to verify and cite, or to apply the qualified wording |
| D9 Chip-count correction | Done (§10), including the correction of its cause; the A3–A5 reports and row 12.17 corrected in the closeout (§12a) | — |
| D10 Steps as separate batches | Followed | — |

## 12. Outstanding limitations

- **Browser coverage:** Chromium only; WebKit and Gecko untested (§7). Find-in-page was not observed (§5).
- **Measurement:** "200% text" is an emulation, not real zoom or Dynamic Type. All measurements are automated, not
  human usability evidence.
- **Distance to the story:** the story still begins 1.3–2.4 phone screens down, because of the approved introduction,
  the content note and the "When" box (§3).
- **The two disclosure edge cases** in §5.
- **Qualified review:** no review item closed or downgraded. Row 12.19 added for the new presentation. All P0
  requirements and release blockers stand. Crisis detection and crisis-search exclusions unchanged.

## 12a. Owner decisions after review (closeout, 2026-12-13)

Recorded after the owner approved and committed Step 1 (`687b176`). No code or content changed with them.

- **Era 1's contents stay closed by default,** like every other era (resolves D4 in §11).
- **The wide-screen contents column keeps its four end-matter links** (People, Read it in the Bible, How the story
  continues, Go deeper). The four extra Tab stops on desktop (§3) are accepted.
- **Accepted for now:**
  - **The JavaScript-off fallback for the sources panel:** a direct link to `#sources` shows the closed panel in view,
    and one tap opens it.
  - **The repeated "Contents" link:** clicking "Contents" again after closing the contents leaves them closed (the
    browser fires no hash change). Recorded as a minor usability limitation for future evaluation, in review row 12.19.
- **No additional JavaScript or architecture** is to be added to resolve these limitations at this stage.
- **The screenshots are optional evidence** and were not required for documentation completeness. The owner committed
  them with Step 1.
- **The D9 follow-up:**
  - the same chip-count error is corrected in the A3, A4 and A5 evidence reports and in review row 12.17, each with a
    dated correction note;
  - each count was checked in the exports saved from the historical builds;
  - every recorded count was exactly one too high, because of the back link, not the Save button.

## 13. Changed files

- `app/learn/salvation-history/[era]/page.tsx`: the reading experience (§1).
- `scripts/checks/salvation-history.mjs`: the A6 snapshot and the built-page structure checks.
- `scripts/checks/scripture-links.mjs`: joins split inline data before scanning (§8).
- `docs/evidence/salvation-history-a6-snapshot.json` (new).
- `docs/evidence/ne4a-batch-a7-step-1.md` (new) and `docs/evidence/ne4a-a7-step-1/` (new, 19 screenshots, about
  2.8 MB; optional to commit).
- `docs/evidence/ne4a-batch-a6.md`: the D9 correction.
- `docs/content-log.md`, `docs/educational-vision.md`, `docs/feature-freeze.md`, `docs/ne4a-salvation-history-plan.md`,
  `docs/review-packages.md` (row 12.19).
- Regenerated: `docs/review/register.csv`, `docs/review/register.md`, `docs/review/packages/10-accessibility-and-usability.md`.

## 14. Git commands (for the owner)

```
git add "app/learn/salvation-history/[era]/page.tsx" scripts/checks/salvation-history.mjs scripts/checks/scripture-links.mjs docs/evidence/salvation-history-a6-snapshot.json docs/evidence/ne4a-batch-a7-step-1.md docs/evidence/ne4a-batch-a6.md docs/content-log.md docs/educational-vision.md docs/feature-freeze.md docs/ne4a-salvation-history-plan.md docs/review-packages.md docs/review/register.csv docs/review/register.md docs/review/packages
git add docs/evidence/ne4a-a7-step-1   # optional: the screenshots
git commit -m "feat: NE4A A7 Step 1 - Salvation History reading experience"
git push
```
