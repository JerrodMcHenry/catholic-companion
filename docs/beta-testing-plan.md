# Private beta plan (Phase 8, 2026-11-29)

**Status:** a plan only. No one has been invited. The site is not deployed, and no host account, access control or survey has been created. Each of those needs the owner's approval (decisions D1, D5 and D6 in `docs/release-readiness.md`).

## 1. Goals

- Find usability problems, confusing explanations and broken journeys with real people on real devices.
- Confirm that newcomers can find answers, that the Mass guide works in church, and that Find a Parish works where testers live.
- **Not** a substitute for the qualified reviews in `docs/review-packages.md`. Testers are not reviewers.

## 2. Entry criteria (all required before the first invitation)

| # | Criterion | Owner |
|---|---|---|
| E1 | Static export deployed to a host account with no payment method (P0-6), behind access control | Owner |
| E2 | `noindex` on every page and in `robots.txt` for the beta address | Developer |
| E3 | Privacy notice published and linked in the footer (P0-4) | Owner and developer |
| E4 | **Safeguarding sign-off of the safety search (P0-8)**, the crisis notice, and the young-martyr pages (package 8, items 8.1, 8.3 and 8.7) | Safeguarding professional |
| E5 | **Mental-health review of the Faith & Life pages and crisis detection** (package 7, items 7.1 and 7.2), or those pages are left out of the beta tasks, with testers told so | Mental-health professional |
| E6 | Feedback form and issue log ready (§8) | Owner |
| E7 | All regression checks pass on the deployed build (`npm test`, `npm run check`) | Developer |

If E4 or E5 cannot be met, the beta can still run with the **general cohort only**. Its tasks avoid grief, abuse, crisis, spiritual warfare and young martyrs, and the welcome message says those sections are not yet reviewed.

## 3. Participants (10–15)

| Group | Number | Why |
|---|---|---|
| Unfamiliar with Christianity | 2 | Plain language; first impressions |
| Considering Catholicism | 2 | Journey to Catholicism |
| OCIA participant (with their director's agreement) | 2 | OCIA companion |
| Practicing Catholics | 2–3 | Accuracy spotted by ordinary readers; the Mass guide in church |
| Older adult (65+) | 1–2 | Text size, contrast, navigation |
| Someone using a screen reader or magnification | 1 | Assistive technology (P0-5) |
| A parent or teacher | 1 | Young Saints & Martyrs |

**Selection rules:**
- Adults (18+) only.
- Recruited personally by the owner, from people who know the owner.
- **Exclude anyone currently in crisis, recently bereaved, or known to be in an unsafe situation.** The pages for those situations are not yet reviewed.
- No minors, even for the Young Saints pages; a parent or teacher reviews those.

## 4. Access controls (recommended, not set up)

- **Primary:** Cloudflare Pages (Free) with Cloudflare Access (Zero Trust Free, up to 50 users at no cost). Access is a one-time PIN sent to each invited email address. Verify that both plans can be used without a payment method before setting up (P0-6).
- **Fallback:** an unlisted preview address plus `noindex`, if Access is not used. This is weaker: anyone with the link can view.
- No accounts inside the app. Saved items stay in each tester's browser.

## 5. Welcome message (draft, not sent)

> Thank you for agreeing to try **Catholic Companion**, a free guide to the Catholic faith that I am preparing.
>
> **What it is:** short answers to questions about what Catholics believe, the Mass, prayer, the saints, and life's hard questions, with links to trusted sources.
>
> **What it is not yet:** the content has been carefully checked against Church documents, but **it has not yet been reviewed by priests, theologians, or other qualified reviewers**, and some videos have not been watched in full. Please don't rely on it for important decisions about the sacraments, your health, or your safety. Ask a priest or professional.
>
> **Please avoid for now:** the sections on grief, abuse, spiritual warfare, and young martyrs are awaiting specialist review. *[Remove this line only if E4 and E5 are met.]*
>
> **If you are struggling:** if you are in danger or thinking of harming yourself, call or text 988 in the U.S., or your local emergency number, right away.
>
> **What I'm asking:** about 45 minutes over the next two weeks, on your phone and/or computer, following the tasks below and answering a short questionnaire. The link: *[beta address]*. You'll be asked for your email to receive a one-time code.
>
> **Privacy:** the site has no ads, accounts, or tracking. Searches and saved items stay on your device. If you use Find a Parish with your location, it is used only on your device to find nearby churches. Your feedback goes only to me, and I won't share it with your name.

## 6. Tasks (representative journeys)

Each tester gets 4–6 tasks matched to their group. Note the time taken, where they hesitated, and whether they found the answer.

| # | Persona | Task | Success looks like |
|---|---|---|---|
| T1 | Unfamiliar with Christianity | "What do Catholics believe about Jesus?" Find out from the home page | Reaches Who is Jesus? in 3 taps or fewer; can say the answer in their own words |
| T2 | Considering Catholicism | "How would I become Catholic, and what happens first?" | Finds Journey to Catholicism and What is OCIA? |
| T3 | OCIA participant | Use the OCIA companion to prepare questions for your next session | Finds the stage they are in and the questions to bring |
| T4 | Practicing Catholic | Check whether the Mass guide's words match what is said at your parish (at Mass, or afterwards) | Reports any mismatch |
| T5 | First time at Mass | "I'm going to Mass for the first time on Sunday. What should I expect?" | Finds First time at Mass; feels prepared |
| T6 | Older adult | Make the text bigger; find the Rosary; save it; find it again later | Uses Saved; text remains readable at 200% |
| T7 | Looking for a parish | Find a Catholic church near you and get directions | Finds a real nearby parish (or reports a wrong or missing one) |
| T8 | Exploring saints | From Discover, find a young saint and read their story | Uses the Mary, Saints & Martyrs card; reaches Young Saints & Martyrs |
| T9 | Seeking comfort (**only if E4 and E5 are met**) | "I've been feeling far from God." Find something helpful | Finds Does God still love me? or Why doesn't God answer my prayers?; feels respected |
| T10 | Screen-reader user | Search for "confession" and follow the steps | Every control is announced; nothing is unreachable by keyboard or gestures |

## 7. Questionnaire (after the tasks)

1. Which device and browser did you use? Did you use larger text, a screen reader or dark mode?
2. For each task: did you find what you were looking for? (Yes / Partly / No) What got in the way?
3. Was anything confusing, too technical, or too long? Please name the page.
4. Did anything seem inaccurate or unfair, about Catholic teaching or about other beliefs? Which page?
5. Did anything make you uncomfortable or seem unsafe? Which page?
6. How easy was it to move around the app? (1–5)
7. How readable was the text? (1–5)
8. Would you recommend it to someone curious about the Catholic faith? Why or why not?
9. Anything else?

## 8. Reporting issues

- **One channel:** a reply email to the owner, or a simple form chosen by the owner. No public issue tracker.
- **Each report includes:** the page address, the device, what happened, and what was expected. Screenshots are welcome; testers should not include personal details.
- **Triage within 2 days:**
  - S1 safety or serious inaccuracy: fix or hide the page immediately.
  - S2 broken journey.
  - S3 confusing wording.
  - S4 suggestion.
- Logged in `docs/review-checklist.md` ("Beta findings"), with no tester names.

## 9. Privacy expectations

- The app collects nothing: no analytics, cookies, accounts or server-side search logs. This was verified in the browser (`docs/release-readiness.md` §9).
- Cloudflare Access records the email address and access time of each login, which is the host's standard logging. Mention this in the privacy notice.
- **Search queries:** a search updates the page address (`/search?q=…`) on the tester's own device, which can appear in their browser history. Decision D3 (keeping sensitive queries out of the address) should be made before the beta; tell testers if it is not.
- Feedback is kept privately by the owner and deleted after the beta, unless the tester agrees otherwise.

## 10. Pause criteria (stop and fix before continuing)

- Any S1 report: a safety problem, harmful advice, or a serious doctrinal error.
- A tester in distress after using the app. Reach out personally and pause the affected section.
- The crisis notice failing to appear for a real disclosure, or a danger search leading to unsuitable content.
- Access control failing (the site reachable without a code) or the site being indexed by a search engine.
- Any unexpected charge or billing notice from the host.

## 11. Completion criteria

- At least 10 testers completed their tasks across at least 3 phone models and 2 desktop browsers, including 1 assistive-technology user.
- Every S1 and S2 issue fixed and re-tested; S3 issues fixed or logged.
- At least 80% of tasks rated "Yes, found it".
- No unresolved safety reports.
- A written beta summary added to `docs/release-readiness.md`.
- Beta completion does **not** make the app ready for public release; the P0 reviews and permissions still apply.


## Addendum: F3A testing plan (2026-11-30)

The F3A audit adds participant groups and tasks: newcomers, Protestants, OCIA participants, practicing Catholics, older adults, VoiceOver, TalkBack, low vision and extended reading. Each has a pass criterion. See `docs/evidence/f3a-usability-audit.md` §7. Safety tasks remain reviewer-led only.

## Addendum: F3B tasks (2026-11-30)

Tasks for the approved refinements. Participants are not to be recruited or contacted until the owner approves the beta. Safety-related testing stays reviewer-led (package 8).

| # | Task | Start | Pass criterion |
|---|---|---|---|
| F3-1 | "Find where to begin learning about the Catholic faith." | Home | Reaches Foundations through "New here? Start here" in ≤ 2 taps, without help |
| F3-2 | "Prepare for Mass this Sunday." | Home or Today | Finds this Sunday's Bible study, or Your First Mass, in ≤ 3 taps |
| F3-3 | "Pray in the morning, then find tonight's Examen." | Today | Uses the in-page menu (Morning, Evening) and finds both without long scrolling |
| F3-4 | "Find a Bible study you could use with a group." | Discover or Today | Reaches the Bible Study hub and its "How to use a study" |
| F3-5 | "Find a novena to pray before Christmas." | Home | Reaches the Christmas Novena and opens its prayers; says it was clear which link holds the prayers |
| F3-6 | "Prepare for Confession after a long time away." | Home | Reaches the Examination of Conscience ("First Confession, or coming back") or How to Go to Confession |
| F3-7 | "Find what the Church teaches about grace." | Home | Uses search or Discover; reaches the topic |
| F3-8 | Repeat F3-3 and F3-5 with the largest system text size (phone) and at 200% browser zoom (desktop) | — | No horizontal scrolling; no clipped text; targets easy to tap |
| F3-9 | Keyboard only (desktop): reach and use the Today menu, a novena's "About" disclosure, and Search | — | Focus always visible; every control operable |
| F3-10 | VoiceOver (iPhone) and TalkBack (Android): Today menu, a novena card, search results (including "more results loading…") | — | Landmarks and headings make sense; disclosure states and status messages are announced |

**Questions for testing** (deferred P3; not established defects):
- Is the phone tab label "Warfare" understood?
- Are the 12 px navigation labels and 13 px uppercase labels legible for older adults?
- Do people find "Learn the Faith" and "Journey to Catholicism" clearly different?
