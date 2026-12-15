# Scripture translation standard: King James quotations replaced with the Douay-Rheims (2026-12-14)

**What the owner asked for.** Reproduced English Scripture is quoted from the Douay-Rheims (Challoner revision). The
NABRE stays linked. A non-Catholic version is named only where a page compares translations. The standard is recorded
in `CLAUDE.md`.

## Source

- **Edition.** Project Gutenberg eBook #1581, *The Bible, Douay-Rheims, Complete*. The title page reads "The Whole
  Revised and Diligently Compared with the Latin Vulgate by Bishop Richard Challoner A.D. 1749-1752".
- **Gutenberg release.** Released 1 December 1998 and most recently updated 23 September 2023. The file used was
  `pg1581.txt`, 5,880,580 bytes, with SHA-256 `7d10da78d8ec97db53b4e2bd8719cc01e16106b44937a673ba34aa534a04c007`.
- **Status.** The text is public domain (an eighteenth-century text), released by Project Gutenberg.
- **Parse.** 73 books and 35,778 verses. Challoner's notes were left out. Psalms 115 and 147 begin at verses 10 and 12,
  which is the Douay-Rheims convention.
- **Second source.** Twelve verses were compared with drbo.org. All matched word for word; the only differences were
  punctuation and capitalization.
- **In the repository.** Only the 471 verses the site quotes are kept, in `scripts/checks/data/douay-rheims.json`, built
  by `scripts/scripture/build-douay-rheims-fixture.mjs`. They are used by checks only and are never part of the app.

## What changed

- **Quotations replaced.** About 490 King James labels and quotations across 25 content files now carry the
  Douay-Rheims wording of the same passage:
  - Salvation History: about 340.
  - The 73 book introductions: about 85.
  - Beliefs Through History, Church History, topic answers and the Examination of Conscience: about 80. These include
    about 30 unlabelled quotations, some of them in modern wording.
- **Labels.** Each quotation is labelled `(Ref, Douay-Rheims)`, or `(Ref; DR ref in the Douay-Rheims)` where the
  numbering differs (most Psalms, Samuel/Kings and some verse shifts).
- **Verification.** `check:scripture-quotations` verifies 522 quotations word for word, ignoring case and punctuation.
- **Approved eras.** The approved Salvation History snapshots are unchanged. The 262 changed strings are recorded in
  `docs/evidence/salvation-history-douay-rheims-corrections.json` and applied by `check:salvation-history` before
  comparison.
- **Where the Douay-Rheims reads differently.** Where it follows the Latin with a different sense, the quotation gives
  its wording and the prose was adjusted minimally. Examples:
  - Genesis 6:11 has "iniquity", and the Hebrew *hamas* is still explained.
  - Exodus 3:14 has "I AM WHO AM".
  - Genesis 17:16 has the son who "shall become nations".
  - Romans 1:17 has "The just man liveth by faith".
  - Romans 16:7 has "Junias".
  - Matthew 6:7 has "speak not much", in a translation comparison.
- **Paraphrased instead.** Where a quotation no longer supported the sentence, it became our own words without quotation
  marks:
  - Joshua 13:1.
  - Song of Songs 1:1.
  - Amos 5:24, in two places.
  - Isaiah 22:15.
  - Jeremiah 31:31, in one place.
  - "blood of the covenant" (Mark 14:24) in two topic notes.

## Kept (translation comparisons)

- Chapter and verse numbering notes: Joel, Micah, Nahum, Malachi, Daniel 6 and 2 Corinthians 13.
- How We Got the Bible (Tyndale and the 1611 King James Version), and the search terms for the translations topic.
- The 1 John 5:7 Comma: a textual note and an objection.
- Hosea 6:7 ("like men").
- Haggai 2:7 ("the desire of all nations").
- Hebrews 4:8 ("Jesus" for Joshua).
- Titus 2:13.
- The "ordinances" of 1 Corinthians 11:2.
- Matthew 6:7.

`check:scripture-quotations` fails on any other mention of the King James Version.

## Left as they are

- Church documents and the Catechism, which keep the Scripture wording they quote.
- The Fathers and attributed sayings.
- Liturgical texts: the Ash Wednesday formulas, the Sanctus and the Mass dialogues.
- Prayers from the Baltimore Catechism and the Raccolta.
- The Shema as Jews pray it (`content/traditions.ts`).
- Short terms and names: "the queen of heaven", "beloved of the LORD" (the meaning of Jedidiah), and similar.

## Not verified automatically

- **Unlabelled quotations.** The check verifies labelled quotations only. A Scripture quotation added without a label
  is not detected. The audit searched for quotations of four or more words followed by a reference, or near one.
- **Fit of each replacement.** The replacements were chosen by reading each passage, and the check confirms only the
  wording. Whether each replacement is apt has not been reviewed by a person.
