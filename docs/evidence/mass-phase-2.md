# The Holy Mass, Phase 2: source verification (2026-12-19)

This is the record of what was read to write the moments at a glance (`content/topics/mass-moments.ts`) and the new
wording on `/mass`. It is AI-assisted source verification. It is not qualified theological, liturgical, canonical or
pastoral approval, and it does not replace review items 4.1, 4.2, 4.20–4.23, 10.1, 10.37 and 12.24
(`docs/review-packages.md`).

## Sources read

**General Instruction of the Roman Missal, USCCB web edition** (usccb.org, read in Chrome, 2026-12-19). These
paragraphs were read in full or at the passage cited:

- **Chapter II:**
  - 28 (one act of worship);
  - 43 (postures, with the U.S. adaptations);
  - 45 (silence);
  - 46, 47, 49, 50 (the Introductory Rites);
  - 51 (the Penitential Act and the sprinkling rite);
  - 52 (the Kyrie);
  - 53 (the Gloria);
  - 54 (the Collect);
  - 59, 61, 62 (the readings, the psalm and the acclamation);
  - 63, 64 (one reading before the Gospel; the Sequence);
  - 66 (the homily);
  - 67, 68 (the Creed);
  - 69 (the Universal Prayer);
  - 72, 73, 76, 77 (the Preparation of the Gifts and the Prayer over the Offerings);
  - 78, 79 (the Eucharistic Prayer and its elements, a to h);
  - 81, 82, 83, 84, 85, 86, 88, 89 (the Communion Rite);
  - 90 (the Concluding Rites).
- **Chapter IV:**
  - 137 (the bow at the Incarnation in the Creed);
  - 146 (the invitation to pray and the people's response);
  - 151 (the memorial acclamation and the doxology, which the priest alone says);
  - 154 (the Rite of Peace, "if appropriate");
  - 160 (receiving standing as the U.S. norm, and kneeling at the communicant's wish);
  - 169, 170 (the Concluding Rites, and their omission when another liturgical action follows);
  - 274 (the genuflection).
- **Chapter VII:**
  - 364 (the Prefaces);
  - 365, a (the Roman Canon). The rest of 365 (b–d) was not read.

**USCCB Committee on Divine Worship Newsletter, April–May 2015.** It lists the Eucharistic Prayers of the Missal:

- I–IV;
- Reconciliation I and II;
- the four forms for Various Needs.

It does not address what follows the sprinkling rite.

**Spanish guide, *Ordinario de la Misa: Respuestas y textos para participar*** (Diocese of Fort Wayne-South Bend). The
PDF itself was read, 2 pages, on 2026-12-19:

- It prints the people's parts from the Sign of the Cross to the dismissal, for Spanish-language Masses in the United
  States.
- Its notice reads: *Misal Romano, tercera edición* © 2014 United States Conference of Catholic Bishops – Conferencia
  Episcopal Mexicana.
- It is suitable to link. It is linked, not copied, translated or rehosted. It now also appears on `/mass`, beside the
  English guide.

## Open question (recorded, not resolved)

**The Kyrie after the sprinkling rite.** GIRM 51 says the sprinkling rite may replace the Penitential Act, and GIRM 52
says the Kyrie is begun unless it was already part of the Penitential Act. Neither paragraph says what follows the
sprinkling rite.

The rubric in the Missal's Appendix II was not inspected. Forum discussion (forum.musicasacra.com, discussion 7242) and
a secondary article (adoremus.org, "The Asperges Rite", 2020) are not authoritative.

The moment says: "This guide does not settle what happens when the sprinkling rite replaces the Penitential Act; follow
what your parish does." Review item 4.21 asks this question.

## Decisions made with conservative wording

- **Postures and gestures:**
  - Postures follow GIRM 43 with its U.S. adaptations. Anything customary is marked "custom": quiet prayer before Mass,
    the gesture at the Lord's Prayer, and remaining standing during the recessional.
  - The accommodations are kept: the profound bow for those who do not kneel, and kneeling to receive Communion at the
    communicant's wish.
- **No new official wording:**
  - The moments describe each response and never quote it. `npm run check:mass` tests 28 phrases.
  - The four longer quotations already on the topic pages are unchanged and flagged under item 10.1.
- **The Eucharistic Prayer:**
  - It is presented as one prayer, from the dialogue to the Amen.
  - Its elements are shown in the order of Eucharistic Prayers II–IV, which `massOrder` already used.
  - The Roman Canon's different arrangement is noted on the epiclesis and intercessions moments.
- **"After Mass"** is an educational group outside the Order of Mass. It holds no part, because the recessional's kiss
  and bow belong to the Concluding Rites (GIRM 90). It links prayer after Mass and the recessional's own page.
- **The Saint Giles painting** is labelled a historical depiction, not today's Mass.
