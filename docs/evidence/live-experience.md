# Live Experience (2026-12-18): matters for qualified review

Automated checks passed (see the report of this change). They are not theological, pastoral, clinical, safeguarding
or copyright review. The items below need that review before public release.

## Safeguarding

1. **Crisis notice on /live moved down, not removed.** The brief crisis line (`CrisisNotice variant="brief"`, unchanged
   wording, 988 and findahelpline.com) used to come straight after the page menu. It now follows the opening, the
   "What's on your heart?" search and the four ways in, so it is still in the first or second screen on phones and in
   the first screen on desktop. `check:navigation` still requires it on /live and /life. On /life it is unchanged.
   Crisis-search detection (`lib/crisis.ts`) is unchanged and `check:safety` passes.
2. **Two prompts retargeted.** "Unwanted thoughts keep coming to me" (previously the page on temptation) and "I feel
   low and can't tell whether it's spiritual" (previously the page on spiritual discernment) now lead to a new page,
   *What if I keep having unwanted thoughts, or I feel low and can't tell why?* (`unwanted-thoughts-and-low-mood`). It
   carries the crisis support flag, distinguishes unwanted thoughts from deliberate consent (CCC 1735, 1857–1859),
   names medical, psychological and pastoral help without diagnosing, and distinguishes spiritual dryness from
   depression without claiming to tell them apart. It recommends no recordings. **Needs clinical and pastoral
   review.**
3. **Search for "depression".** The established F3B correction (first result: *Are my feelings sinful?*) is kept; the
   new page does not carry the words "depression" or "depressed" in its search terms, so that correction stays first.
   Whether the new page should take that place is a decision for clinical review.
4. **New marriage page and safety.** *How do I live love, dating and marriage with God?* states that no one is required
   to remain in danger and that separation can be legitimate where there is abuse (CCC 2383).

## New topics (category faith-and-life)

`love-dating-and-marriage`, `welcoming-a-child`, `friendship`, `faith-at-work`, `rest-and-leisure`, `growing-older`,
`works-of-mercy`, `unwanted-thoughts-and-low-mood`, `feeling-far-from-god`. Each was written because no existing topic
answered the circumstance (for example, *infant-baptism* answers a question about Baptism but not about welcoming a
child). Catechism passages are paraphrased with their paragraph numbers; each paragraph cited was read on its
vatican.va page, and each link names the page that holds it. Scripture is explained in our own words; the short
Douay-Rheims quotations pass `check:scripture-quotations`. Practical paragraphs are marked as suggestions. All need
qualified pastoral and theological review.

## Resources

Two documents added after checking title, date and address on vatican.va: St. John Paul II, *Letter to the Elderly*
(1999) and *Letter to Families* (1994). Every recording linked from the new pages was already in the registry with
its existing review classification (source verified, content not reviewed); none was added.

## Art

Four verified works from the existing registry are placed on /live (placement kind `live`): *The Marriage Feast at
Cana* (Juan de Flandes), *Saint Joseph and the Christ Child* (Guido Reni), *Christus Consolator* (Carl Bloch) beside
"Finding hope", and *The Sermon on the Mount* (Carl Bloch). None is placed on a crisis-support topic page.

## Final visual and navigation refinement (2026-12-18), for qualified safeguarding review

- **Crisis line on the Live landing page: presentation changed.** The same wording and links (988 by phone or text;
  findahelpline.com) are now shown as a quiet line with a gold rule on the left (`CrisisNotice variant="quiet"`) instead
  of the filled yellow panel. It stays an `<aside aria-label="Support">`, it stays always visible (never folded away),
  and it stays where it was placed earlier: after the search and the four ways in, before the first season. On a 390px
  phone it starts at about y = 856px.
- **Unchanged:** crisis-search detection (lib/crisis.ts) and the full "You are not alone" notice shown above results for
  crisis searches; the brief yellow panel on `/life` and on every topic marked for support (for example
  /topic/unwanted-thoughts-and-low-mood, /topic/coping-with-grief); the "subject" notice for searches about suicide or
  self-harm.
- **Question for the reviewer:** is a quiet, always-visible line enough on a general landing page, or should it return
  to the filled panel, or move higher?
- **Circumstance articles:** on every circumstance page with "Pray about this", each labelled paragraph is now shown with its label
  as a heading, and paragraphs labelled as practical suggestions are shown as bulleted lists, split only at semicolons.
  No words were changed; the first letter after a label is capitalised for display. Welcoming a Child and Friendship now
  open two paragraphs instead of three, so the open explanation stays within the depth rules.
