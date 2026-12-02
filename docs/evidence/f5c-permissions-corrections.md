# F5C: permissions corrections before the reviewer deployment (2026-12-01)

**Status:** content corrections made locally under the owner's Checkpoint 4 instructions. Not uploaded. This is
not legal advice, and no permissions row is closed: every row stays open in `docs/permissions-inventory.md` until the
copyright reviewer (workstream 11) or the rights holders confirm.

## Rules applied (from the owner's instructions)

1. **Retain** material with a documented basis:
   - Catechism quotations: USCCB permission, notice on every page.
   - Roman Missal people's parts: ICEL web policy, notice on every page.
   - Pre-1930 publications and translations: the Council of Trent (Waterworth, 1848), the Fathers (ANF/NPNF),
     Newman (1845, 1893), the Baltimore Catechism (1885).
   - Short technical terms and the names of ideas or documents.
2. **Paraphrase where permission is uncertain**, keeping the author, the reference (document and paragraph) and any
   `[cite:…]` link. This applied to the following, and no lesson, topic, author or resource was removed:
   - LEV: papal, conciliar and curial texts in vatican.va translations;
   - the Code of Canon Law in its CLSA English translation;
   - contemporary authors;
   - Fulton Sheen;
   - Fr. Ripperger.
3. **Where exact wording matters,** use a permitted version:
   - **The Catechism's own quotation of the same passage, cited as such:** Dei Verbum 10, 11 and 19; Dei Filius 2;
     Gaudium et Spes 16; Unitatis Redintegratio 3; Sacrosanctum Concilium 10; Ineffabilis Deus; and the Assumption
     (CCC 966).
   - **A public-domain text:** the Act of Contrition from the Baltimore Catechism (1885), already in the prayer
     library.
   - **Otherwise a close paraphrase with the source linked:** Ordinatio Sacerdotalis 4, and the Veni Creator, whose
     Compendium English is linked rather than quoted.
4. **Sheen scan links:** the three Internet Archive scans (1933–1941) were replaced with WorldCat catalog searches,
   marked "Buy or borrow from a library".

**Catechism wording used in place of vatican.va translations:** checked word for word against the Catechism's
English text on vatican.va (`ENG0015`), the same text the site links to, on 2026-12-01: CCC 36, 86, 105, 106, 107,
126, 491, 816, 966, 1074, 1776 and 2267. Three were corrected during that check:
- CCC 126 reads "what Jesus, the Son of God, while he lived among men, really did and taught";
- CCC 491 spells "Saviour";
- the Assumption now quotes CCC 966 rather than CCC 974.

## What remains quoted and why (still open)

- **Saints' "In their own words"** (resolved at Checkpoint 6, see below): only sayings with a public-domain source
  remain, either in a pre-1930 translation or in our own literal translation of the original, with the original
  words given in the source line. Sayings whose English came from recent Vatican homilies or audiences, by saints
  whose own words are still in copyright (Carlo Acutis, Chiara Badano, Teresa of Calcutta), are now attributed
  paraphrases in the profile text, and so is Frassati's second saying, whose original wording could not be verified.
  St. Teresa of Ávila's "bookmark" prayer, a longer translated text, was moved into a paraphrase in her lessons. A
  public-domain translation (Longfellow) could not be verified, because Project Gutenberg was down.
- **Short terms and titles** are retained as names of ideas, not as substantive quotation. Examples:
  - "hermeneutic of reform", "theology of the body", "the saints next door", "Co-redemptrix";
  - "integral ecology", "dictatorship of relativism", "domestic church", "maternal mediation".
- **Outside this correction's scope** (unchanged, still open in the inventory):
  - USCCB statements: fasting rules, the 1966 pastoral statement, National Statutes, Project Rachel, the Lent
    definition;
  - other traditions' own texts (OCA, Hindu American Foundation, Qur'an translations);
  - the de Sales translation on CCEL, whose date is unconfirmed;
  - New Advent's editorial revisions.
- **Bible Study themes** (found at Checkpoint 5, paraphrased at Checkpoint 6; see below). The quoted
  Lectionary/NABRE phrases in `content/bible-study/*.ts` are now original paraphrases. What stays quoted there is
  listed in the Checkpoint 6 section.

## Verification

- **The rewrites:** every one was applied by script with an exact, single-match check (no silent partial edits).
- **Scans after the edits:**
  - the attribution scan;
  - the citation scan (every quotation followed by a Vatican or canon-law citation not routed through the
    Catechism);
  - the contemporary-author scan.

  They find no remaining uncertain quotations in the five categories, apart from the PD and Catechism items listed
  above.
- **The paraphrases still need qualified review.** They change wording in theological content and are new text that
  has not yet been reviewed. They belong in the theological reviewer's sample: release-readiness 10.4 (paraphrase
  spot-check) is extended to these passages.
- Regression results: see `docs/release-readiness.md` (F5C Checkpoint 5).

## Before-and-after inventory

"Before" shows the quoted wording that was removed; "After" shows the replacement text as published. Grouped by the
inventory category.

| Category | Edits |
|---|---|
| Fulton Sheen (scan link) | 3 |
| Fulton Sheen | 5 |
| Fr. Ripperger | 2 |
| Contemporary authors | 29 |
| LEV prayers (Compendium) | 4 |
| LEV: papal, conciliar and curial texts | 132 |
| LEV/liturgical documents (modern translations) | 22 |
| Post-1929 translation (Code of Canon Law, CLSA) | 7 |
| **Total** | **204** |

### Fulton Sheen (scan link)

| File | Before (removed wording) | After |
|---|---|---|
| `resources.ts` |     url: "https://archive.org/details/thesevenlastwords", note: "Short meditations on Christ's words from the Cross (free scan on the Internet Archive).", |     url: "https://search.worldcat.org/search?q=ti%3ASeven+last+words+au%3ASheen", access: "purchase", note: "Short meditations on Christ's words from the Cross. The link finds library copies through WorldCat.", |
| `resources.ts` |     url: "https://archive.org/details/20200311themoraluniterse", note: "Short chapters on conscience, freedom, sin, judgment, and hell (free scan on the Internet Archive).", |     url: "https://search.worldcat.org/search?q=ti%3AMoral+universe+au%3ASheen", access: "purchase", note: "Short chapters on conscience, freedom, sin, judgment, and hell. The link finds library copies through WorldCat.", |
| `resources.ts` |     url: "https://archive.org/details/declarationofdep00shee", note: "Wartime talks on providence, judgment, and why human rights depend on God (free scan on the Internet Archive).", |     url: "https://search.worldcat.org/search?q=ti%3ADeclaration+of+dependence+au%3ASheen", access: "purchase", note: "Wartime talks on providence, judgment, and why human rights depend on God. The link finds library copies through WorldCat.", |

### Fulton Sheen

| File | Before (removed wording) | After |
|---|---|---|
| `topics/sacraments.ts` | “In the language of love there are only two thoughts: you alone and always.” … “it is not love which makes them marry, but consent” | Archbishop Fulton Sheen observed that love itself speaks in terms of permanence: lovers think of one person only, and of forever. He also noted that it is consent, not love, that actually makes a marriage: love makes a couple want to marry, but it is their vow that binds them [cite:sheen-moral-universe]. |
| `topics/apologetics.ts` | “why” … “No longer can men say that God does not know what a heart suffers in abandonment, for now Thou art abandoned” | Archbishop Fulton Sheen wrote that here God asked a “why” of God, and that no one can now say God does not know what an abandoned heart suffers, because Christ himself was abandoned [cite:sheen-seven-last-words]. |
| `topics/salvation.ts` | “Love forgives everything except one thing, and that is the refusal to love” | but not a final refusal to love in return: the one thing love cannot forgive is the refusal to love [cite:sheen-moral-universe]. |
| `topics/salvation.ts` | “love without suffering is heaven; suffering without love is hell; and suffering with love is purgatory.” | Archbishop Fulton Sheen summed it up by contrasting three states: heaven is love without suffering, hell is suffering without love, and purgatory is suffering with love. |
| `topics/creation.ts` | “Each person has a value because God made him, not because the State recognizes him” | Sheen put it simply: each person's worth comes from being made by God, not from being recognized by the State [cite:sheen-declaration-of-dependence]. |

### Fr. Ripperger

| File | Before (removed wording) | After |
|---|---|---|
| `topics/spiritual-warfare.ts` | “darkness of the intellect,” … “disordered appetites,” … “a proclivity to evil.” | Fr. Chad Ripperger, a priest and Thomistic philosopher, offers his own summary of these wounds: a darkened intellect, disordered appetites, and an inclination toward evil. |
| `topics/spiritual-warfare.ts` | “rejoice, not in the sin but in the fact that we have discovered a problem and can now work on it,” | Fr. Chad Ripperger encourages anyone who discovers a serious problem with a sin to be glad, not about the sin, but that the problem has come to light and can now be worked on, and names |

### Contemporary authors

| File | Before (removed wording) | After |
|---|---|---|
| `topics/faith-and-life.ts` | “There are no ‘correct’ emotions.” … “We grieve because we love,” … “and still miss the people we love” | Fr. Mike Schmitz reassured them that there is no single right way to feel. Sadness, anger, numbness, and relief can all be part of grief. We grieve because we love, he wrote, and we can be completely confident that God has conquered death while still missing the people we love [cite:schmitz-grieve-as-christian]. |
| `topics/faith-and-life.ts` | “that there was someone in your life who loved you and whom you loved, even if imperfectly” | letting each tear be a reminder that someone loved you and was loved by you, however imperfectly [cite:schmitz-grieve-as-christian]. |
| `topics/faith-and-life.ts` | “isn’t the one to blame for our suffering; he is the one who has embraced our suffering and redeemed it” | Fr. Mike writes that God is not to blame for our suffering: he has taken our suffering on himself and redeemed it [cite:schmitz-death-tests-faith]. |
| `topics/faith-and-life.ts` | “To experience fear or anger or sadness in the face of death is neither right nor wrong. It just is.” … “Our emotions do not reveal the truth about reality, but they do reveal the truth about the state of our hearts” | Fr. Mike Schmitz explained that feeling fear, anger, or sadness when facing death is in itself neither right nor wrong. He also passed on a friend's insight: our emotions do not tell us the truth about reality, but they do tell us the truth about the state of our hearts [cite:schmitz-grieve-as-christian]. |
| `topics/faith-and-life.ts` | “the presence of worry does not always represent some tremendous moral failing” | and that worrying is not necessarily a sign of some great moral failure [cite:schmitz-worry-anxiety]. |
| `topics/faith-and-life.ts` | “Worry changes nothing. We gain nothing from worry. We gain more from action. We gain all from trust” | prayer is the first of those actions. Worry itself achieves nothing, he notes; acting achieves more, and trusting God achieves everything [cite:schmitz-worry-anxiety]. |
| `topics/faith-and-life.ts` | “Forgiveness is not excusing what a person has done or pretending that it never happened,” … “back into your confidence without them first demonstrating that they have earned your trust again” | Fr. Mike Schmitz explains that forgiving someone does not mean excusing what they did or pretending it never happened, and it does not mean trusting again someone who has proven untrustworthy before they have shown that they deserve that trust [cite:schmitz-forgiveness-sets-free]. |
| `topics/faith-and-life.ts` | “forgiveness is a decision. Hurting is often a feeling” … “I can choose to release a person from what they owe me, and still experience the sting of what they took from me” | As Fr. Mike explains, forgiving is a decision, while hurting is often a feeling: you can choose to release someone from what they owe you and still feel the pain of what they took [cite:schmitz-forgiveness-sets-free]. |
| `topics/faith-and-life.ts` | “there are bills that need to be paid, mouths that need to be fed and pain that cannot simply be wished away,” | Fr. Mike Schmitz acknowledges that bills still have to be paid, families fed, and pain faced, and that one remedy for worry is taking the right action [cite:schmitz-worry-anxiety]. |
| `topics/faith-and-life.ts` | “as an owner or as a steward” … “It is his money. They are his gifts,” … “should lead us to incredible gratitude and generosity” | Fr. Mike Schmitz contrasts seeing our lives as owners with seeing them as stewards: in the parable of the talents, he notes, the master asks what was done with his money. Everything we have is God's gift, and recognizing this should make us deeply grateful and generous [cite:schmitz-generous]. |
| `topics/faith-and-life.ts` | “It is good that you exist” | Fr. Mike Schmitz answered simply that their existence is good [cite:schmitz-apologize-burden]. |
| `topics/faith-and-life.ts` | “We always focus on the son's penitence. We miss the mercy—the hugs and kisses that actively precede his confession” | The Catholic writer Elizabeth Scalia observes that we usually focus on the son's repentance and overlook the father's mercy: the embrace comes before the confession [cite:scalia-god-more-vulnerable]. |
| `topics/faith-and-life.ts` | “It is asked for, it is offered, it is accepted,” … “the best way we can live forgiven is to live gratitude” | Fr. Mike describes forgiveness in three movements: it is asked for, offered, and accepted. The best way to live as someone forgiven, he adds, is to live gratefully [cite:schmitz-apologize-burden]. |
| `topics/faith-and-life.ts` | “be just as specific with your praise as you are with your pain” | keep praying honestly, and to be as specific in praising God as in telling him what hurts [cite:schmitz-angry-with-god]. |
| `topics/faith-and-life.ts` | “all of life is a gift,” … “the single best way to receive a gift” | Fr. Mike writes that the whole of life is a gift, and describes four parts of receiving any gift: noticing it, appreciating its value, expressing gratitude, and using it, which he considers the best way of all to receive a gift [cite:schmitz-receive-gift]. |
| `topics/faith-and-life.ts` | “God does not merely want our praise; he wants our pain as well” | which shows that God wants not only our praise but also our pain [cite:schmitz-angry-with-god]. |
| `topics/faith-and-life.ts` | “he can say ‘no’ because he knows what we need better than we do,” … “because he knows us better and loves us better than we know and love ourselves” | Fr. Mike adds that because God is a good Father who knows what we need better than we do, he can say no, and that we can trust him even when it is hard, because he knows and loves us better than we know and love ourselves [cite:schmitz-prayers-dont-do-anything]. |
| `topics/faith-and-life.ts` | “there is almost nothing more powerful than the witness of an authentic Catholic life,” … “you do not have to be perfect” | Fr. Mike Schmitz writes that few things are more powerful than the witness of a genuinely Catholic life, and adds that parents need not be perfect: when children |
| `topics/faith-and-life.ts` | “God knows you better than you know yourself” … “God loves you better than you love yourself.” … “If you are saying yes to God's will in these little things, you are training yourself to say yes to God in big things” | beginning from two truths: God knows you better than you know yourself, and he loves you better than you love yourself. He suggests treating today's duties as God's will for today, because saying yes to God in small things trains you to say yes to him in large ones [cite:schmitz-find-vocation]. |
| `topics/sacraments.ts` | “Do not avoid Confession simply because you aren’t perfect,” … “I am guilty of…” … “working on” | Fr. Mike Schmitz tells someone who keeps confessing the same sins not to stay away from Confession just because they are not yet perfect, and suggests naming sins plainly, as things you are guilty of, rather than describing what you are working on |
| `topics/sacraments.ts` | “the main thing we bring to Confession is an intention to turn to God and away from sin” | and that what matters most in Confession is the intention to turn toward God and away from sin [cite:schmitz-do-we-need-confession]. |
| `topics/sacraments.ts` | “is a sign that you haven't given up on Jesus,” | Fr. Mike Schmitz writes that going to Confession shows that you have not given up on Jesus, and that |
| `topics/church.ts` | “warning people against inaccurately attributing fatherhood—or a particular kind or degree of fatherhood—to those who do not have it” | and argues that Jesus was warning people not to credit anyone with a fatherhood, or a kind or degree of fatherhood, that they do not really have [cite:ca-call-no-man-father]; |
| `topics/faith-and-reason.ts` | “conflict model” … “shallow and partisan reading of the historical record” | now regard that “conflict model” as a superficial and one-sided reading of the history (Stanford Encyclopedia of Philosophy). |
| `topics/prayer.ts` | “You do not have to pray in a certain way; you just need to pray” | Fr. Mike Schmitz advises choosing one way to pray and staying with it for a season: there is no single required method; what matters is that you pray [cite:schmitz-prayer-feels-like-work]. |
| `topics/mary-and-saints.ts` | “I am not saying that she remained immortal. But neither am I saying that she died” | could find no authoritative tradition about how Mary's life ended: he would say neither that she remained immortal nor that she died (Panarion 78.11.4, as discussed by Stephen Shoemaker). |
| `topics/becoming-catholic.ts` | “This isn't an argument to be won; it's a dialog with a person you are called to love deeply.” | A Coming Home Network guide for converts makes the point that this is not an argument to win but a conversation with someone you are called to love deeply. |
| `topics/foundations.ts` | “Doubt is a decision. A difficulty is a dilemma.” … “doubt” | Fr. Mike Schmitz puts the difference simply: doubt is a decision, while a difficulty is a dilemma. (By “doubt” he means |
| `topics/spiritual-warfare.ts` | “for a certain season,” … “You do not have to pray in a certain way; you just need to pray” | sticking with it for a season, then evaluating it: there is no single required way to pray; what matters is that you pray [cite:schmitz-prayer-feels-like-work]. |

### LEV prayers (Compendium)

| File | Before (removed wording) | After |
|---|---|---|
| `topics/prayer.ts` | “O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love. I firmly resolve with the help of Thy grace to sin no more and to avoid the near occasion of sin. Amen.” | A traditional form, from the Baltimore Catechism (1885): “O my God! I am heartily sorry for having offended Thee, and I detest all my sins, because I dread the loss of heaven and the pains of hell; but most of all because they offend Thee, my God, who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to confess my sins, to do penance, and to amend my life.” T … |
| `topics/prayer.ts` | “Come, Creator Spirit” … “Come, Holy Spirit, Creator come, From your bright heavenly throne! Come, take possession of our souls, And make them all your own.” | The Compendium also gives the ancient hymn Veni Creator (“Come, Creator Spirit”), which asks the Creator Spirit to come down from heaven, take possession of our souls, and make them entirely God's own; its English text is in the Compendium of the Catechism, Appendix A (linked below). Prayed |
| `topics/prayer.ts` | deliver us from evil.” (Compendium of the Catechism, Appendix A). | deliver us from evil.” (the traditional English text, as in the Baltimore Catechism, 1885, and the Compendium of the Catechism, Appendix A). |
| `topics/prayer.ts` | at the hour of our death. Amen.” (Compendium of the Catechism, Appendix A). | at the hour of our death. Amen.” (the traditional English text, as in the Baltimore Catechism, 1885, which has the older “amongst women”, and the Compendium of the Catechism, Appendix A). |

### LEV: papal, conciliar and curial texts

| File | Before (removed wording) | After |
|---|---|---|
| `topics/faith-and-life.ts` | “work is a good thing for man” … “corresponds to man's dignity” … “work is for man, not man for work,” … “everyone should be able to draw from work the means of providing for his life and that of his family” | St. John Paul II taught that work is good for us because it fits our dignity as human persons (Laborem Exercens 9). But “work is for man, not man for work,” and “everyone should be able to draw from work the means of providing for his life and that of his family” (CCC 2428). |
| `topics/faith-and-life.ts` | “It is not wrong to want to live better; what is wrong is a style of life which is presumed to be better when it is directed towards ‘having’ rather than ‘being’” | St. John Paul II taught that wanting to live better is not wrong; what is wrong is a way of life that counts itself better because it is aimed at having more rather than at being more (Centesimus Annus 36). |
| `topics/faith-and-life.ts` | “the legitimate role of profit” | the Church acknowledges that profit has a legitimate role in business, |
| `topics/faith-and-life.ts` | “friendlessness in the midst of all of this,” … “is growing, not shrinking.” … “virtuous friendship,” | are without real friends, and that this loneliness is increasing. Drawing on Aristotle, he describes friendships of pleasure and of usefulness, and a deeper friendship of virtue, in which |
| `topics/faith-and-life.ts` | “the primary and principal educators” … “is parental love” | The Second Vatican Council taught that parents are the first and most important educators of their children (Gravissimum Educationis 3), and St. John Paul II wrote that the most basic element of that role is a parent's love (Familiaris Consortio 36). |
| `topics/faith-and-life.ts` | “It is essential that children actually see that, for their parents, prayer is something truly important” | Pope Francis wrote that children need to see for themselves that prayer truly matters to their parents (Amoris Laetitia 288). |
| `topics/faith-and-life.ts` | “it is best to encourage their own experience of faith,” … “spiritual experience is not imposed but freely proposed” | so it is better to encourage their own experience of faith, because a spiritual life cannot be imposed, only freely offered (Amoris Laetitia 288). |
| `topics/faith-and-life.ts` | “no guarantee that they would embrace the love of God in their lives,” … “the trap of self-condemnation,” | could not guarantee that a child would embrace God's love, and warns parents against falling into self-condemnation, urging them |
| `topics/faith-and-life.ts` | “continue to pray, like Saint Monica, for their children who have strayed from Christ” | Pope Francis gave thanks for mothers who, like St. Monica, keep praying for children who have drifted away from Christ (Amoris Laetitia 288). |
| `topics/saints.ts` | “naturally integrating prayer, sport, study and charity” | Pope Leo XIV described how Carlo naturally wove prayer, sport, study and charity together in his everyday life. |
| `topics/saints.ts` | “through simple acts, available to everyone” | grew in love for God and others through simple things that anyone can do: |
| `topics/saints.ts` | “insistent prayers for sinners” | as their constant prayers for sinners showed. |
| `topics/saints.ts` | “little way of trust and love” | Benedict XVI described this as her little way of trust and love. |
| `topics/saints.ts` | “with his joy of living and of being a Christian in prayer, friendship and charity” | saying that his joy in living and in being a Christian, shown in prayer, friendship and charity, bore witness to God. |
| `topics/saints.ts` | “example and courageous witness” | praying that his example and brave witness would inspire |
| `topics/saints.ts` | “unique in the history of the Church” | St. John Paul II pointed out that this first community had no parallel in the Church's history, because it was founded entirely by lay people. |
| `topics/saints.ts` | “from the thirteen-year-old Peter Yu to the seventy-two-year-old Mark Chong” | St. John Paul II noted that they ranged in age from Peter Yu, aged thirteen, to Mark Chong, aged seventy-two. |
| `topics/saints.ts` | “the primacy of truth over power” | as a witness that truth must come before power. |
| `topics/saints.ts` | “as also happens to many young people today” | drifted away from the faith as a young man, as many young people do today. |
| `topics/saints.ts` | “generous dispenser of divine mercy” | describing her as someone who gave out God's mercy generously. |
| `topics/saints.ts` | “in the shadows” | Pope Francis describes him as a father who stayed in the background: love that serves without seeking attention. |
| `topics/saints.ts` |       words: [ { text: "Let nothing disturb you, let nothing frighten you, all things are passing away: God never changes. Patience obtains all things. Whoever has God lacks nothing; God alone |  |
| `topics/saints.ts` |         "Holiness with a sense of humor. Teresa was practical, warm and funny. A holy person is a fully alive person.",  |         "Holiness with a sense of humor. Teresa was practical, warm and funny. A holy person is a fully alive person.", "God alone is enough. A short prayer found among her papers tells the soul not to be disturbed or afraid, because everything passes, God does not change, patience wins everything, and whoever has God lacks nothing (quoted by Benedict XVI, general audience, 2 February 2011 … |
| `topics/sacraments.ts` | “The Mass makes present the sacrifice of the Cross; it does not add to that sacrifice nor does it multiply it.” | St. John Paul II put it plainly: the Mass makes the sacrifice of the Cross present; it neither adds to that sacrifice nor multiplies it. What is repeated |
| `topics/sacraments.ts` | “The Mass makes present the sacrifice of the Cross; it does not add to that sacrifice nor does it multiply it” | The Mass does not repeat or add to it: it makes the sacrifice of the Cross present, without adding to it or multiplying it (Ecclesia de Eucharistia 12). |
| `topics/sacraments.ts` | “no one eats that flesh without first adoring it” | St. Augustine taught that no one should eat that flesh without first adoring it (cited in Sacramentum Caritatis 66). |
| `topics/sacraments.ts` | “The act of adoration outside Mass prolongs and intensifies all that takes place during the liturgical celebration itself” | it flows from it, extending and deepening what happens in the liturgy itself (Sacramentum Caritatis 66). |
| `topics/sacraments.ts` | “It is pleasant to spend time with him, to lie close to his breast like the Beloved Disciple (cf. Jn 13:25) and to feel the infinite love present in his heart” | Pope John Paul II wrote of the joy of spending time with Jesus, resting close to him like the Beloved Disciple at the Last Supper (John 13:25) and sensing the infinite love in his heart (Ecclesia de Eucharistia 25). |
| `topics/sacraments.ts` | “Send forth, O Lord, your Holy Spirit, the Paraclete” | the ancient Roman prayer for blessing the oil of the sick, which begins by asking the Lord to send the Holy Spirit, the Paraclete (Sacram unctionem infirmorum, 1972). |
| `topics/apologetics.ts` | “have God as their author” | its books “have God as their author” (Dei Verbum 11, quoted in CCC 105); |
| `topics/apologetics.ts` | “is not above the word of God, but serves it” | its teaching office “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10). |
| `topics/apologetics.ts` | “is not above the word of God, but serves it” | The Church teaches that its teaching office “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10), relying |
| `topics/apologetics.ts` | “Knowledge does not equal causality” | does not make God the cause of it, since knowing is not causing, and that |
| `topics/apologetics.ts` | “unreservedly linked to the moral order, based on justice alone” | Job shows that the meaning of suffering cannot be explained entirely by the moral order, as if it were only a matter of justice and punishment (Salvifici Doloris 11). |
| `topics/apologetics.ts` | “always remains a mystery: we are conscious of the insufficiency and inadequacy of our explanations” | Pope John Paul II admitted that suffering always remains a mystery, and that our explanations of it are never fully adequate (Salvifici Doloris 13). |
| `topics/apologetics.ts` | “patient and fraternal dialogue” | St. John Paul II invited other Christians into a patient dialogue, as brothers and sisters, on how the primacy is exercised (Ut Unum Sint 95–96). |
| `topics/apologetics.ts` | “was already understood in different ways in the first millennium” | the bishop of Rome's prerogatives, which was already understood in different ways during the first thousand years (Ravenna 41). |
| `topics/apologetics.ts` | “to find a way of exercising the primacy which, while in no way renouncing what is essential to its mission, is nonetheless open to a new situation” | committed himself to seeking a way of exercising the primacy that gives up nothing essential to its mission yet is open to a new situation (Ut Unum Sint 95). |
| `topics/apologetics.ts` | “of themselves, and not from the consent of the Church” | definitions are irreformable of themselves, not because the Church consents to them (Lumen Gentium 25, following the First Vatican Council). |
| `topics/apologetics.ts` | “regards with esteem also the Moslems,” … “adore the one God … who has spoken to men” | "Catholic teaching: the Second Vatican Council expressed the Church's esteem for Muslims, who worship the one God who has spoken to humanity (Nostra Aetate 3); with Christians, they “adore the one, merciful God, mankind's judge on the last day” (CCC 841). |
| `topics/church.ts` | “ignored, kept quiet or silenced,” | their suffering was for a long time ignored, hushed up, or silenced, as Pope Francis wrote. |
| `topics/church.ts` | “With shame and repentance, we acknowledge as an ecclesial community that we were not where we should have been, that we did not act in a timely manner, realizing the magnitude and the gravity of the damage done to so many lives. We showed no care for the little ones; we abandoned them” | In 2018 the pope acknowledged, with shame and repentance on behalf of the whole Church, that the Church was not where it should have been, did not act in time, and failed to grasp how gravely so many lives had been harmed; the little ones were not cared for, but abandoned (Letter to the People of God, 1). |
| `topics/church.ts` | “zero tolerance” … “making all those who perpetrate or cover up these crimes accountable,” … “We have delayed in applying these actions and sanctions.” | the same letter calls for zero tolerance and for holding accountable everyone who commits or covers up these crimes, and it admits that the Church was slow to apply these measures and penalties. |
| `topics/church.ts` | “is not above the word of God, but serves it” | It “is not superior to the Word of God, but is its servant” (CCC 86, drawing on Dei Verbum 10). |
| `topics/church.ts` | “the Church has no authority whatsoever to confer priestly ordination on women and that this judgment is to be definitively held by all the Church's faithful” | Pope John Paul II declared that the Church has no authority at all to ordain women as priests, and that all the Church's faithful are to hold this judgment definitively (Ordinatio Sacerdotalis 4; the full text is linked below). |
| `topics/church.ts` | “a consensus in basic truths of the doctrine of justification” | and declared that they agree on basic truths of the doctrine of justification (Joint Declaration 15, 40). |
| `topics/church.ts` | “to oblivion,” | regretted the mutual excommunications of 1054 and resolved that they should be consigned to oblivion, and |
| `topics/church.ts` | “regards with esteem also the Moslems. They adore the one God, living and subsisting in Himself; merciful and all-powerful, the Creator of heaven and earth, who has spoken to men” | "Catholic teaching: the Second Vatican Council said that the Church regards Muslims with esteem: they worship the one God, living and self-subsistent, merciful and all-powerful, Creator of heaven and earth, who has spoken to humanity (Nostra Aetate 3). |
| `topics/church.ts` | “though they do not acknowledge Jesus as God, they revere Him as a prophet. They also honor Mary, His virgin Mother” … “value the moral life and worship God especially through prayer, almsgiving and fasting” | Muslims link their faith to Abraham; they do not accept that Jesus is God, but they revere him as a prophet and honor his virgin mother, Mary (Nostra Aetate 3). They await the day of judgment, and they value the moral life and worship God above all through prayer, almsgiving, and fasting (Nostra Aetate 3). |
| `topics/church.ts` | “not a few quarrels and hostilities have arisen between Christians and Moslems,” … “to forget the past and to work sincerely for mutual understanding” | noting that there have been many quarrels and hostilities between Christians and Muslims over the centuries, the Council urged everyone to leave the past behind, to work sincerely for mutual understanding, and to promote |
| `topics/church-year.ts` | “a universal day of fast,” | on Ash Wednesday, a day of fasting throughout the Church, ashes are distributed |
| `topics/salvation.ts` | “by grace alone, in faith in Christ's saving work and not because of any merit on our part.” | In 1999 Catholics and Lutherans declared together that God accepts us by grace alone, through faith in what Christ has done to save us, and not because of anything we have earned (Joint Declaration 15). |
| `topics/salvation.ts` | “a consensus in basic truths of the doctrine of justification” … “by grace alone, in faith in Christ's saving work and not because of any merit on our part, we are accepted by God” | the Catholic Church and the Lutheran World Federation declared that they agree on basic truths of the doctrine of justification (Joint Declaration 40), confessing together that God accepts us by grace alone, through faith in Christ's saving work, and not because of any merit of ours (15). |
| `topics/salvation.ts` | “justification and renewal are joined in Christ” | also confesses that in Christ justification and renewal belong together (26), |
| `topics/salvation.ts` | “not to contest the character of those works as gifts or far less to deny that justification always remains the unmerited gift of grace” | speaking of merit is meant to stress responsibility for one's actions, not to deny that good works are gifts, and still less to deny that justification always remains a gift of grace that no one earns (38). |
| `topics/salvation.ts` | “the Giver more than His gifts,” | the goal of life is to love God for his own sake, loving the Giver more than his gifts, and |
| `topics/salvation.ts` | “through an undeniably painful transformation” | whose gaze heals us through a transformation that is truly painful (Spe Salvi 47). |
| `topics/salvation.ts` | “a blessed pain” | and Spe Salvi describes the encounter with Christ as a pain that is also blessed (47). |
| `topics/salvation.ts` | “theologically unquestionable,” … “is and remains an unfathomable divine mystery.” | says that Jews' share in God's salvation is beyond theological doubt, but that how this is possible without explicitly confessing Christ remains a divine mystery we cannot fathom. |
| `topics/faith-and-reason.ts` | “faith and reason are like two wings on which the human spirit rises to the contemplation of truth” | Pope John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio, opening). |
| `topics/faith-and-reason.ts` | “faith and reason are like two wings on which the human spirit rises to the contemplation of truth” | St. John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio, opening). |
| `topics/faith-and-reason.ts` | “faith and reason are like two wings on which the human spirit rises to the contemplation of truth” | St. John Paul II compared faith and reason to two wings that together lift the human spirit to contemplate the truth (Fides et Ratio). |
| `topics/faith-and-reason.ts` | “a dictatorship of relativism that does not recognize anything as definitive and whose ultimate goal consists solely of one's own ego and desires” | the future Pope Benedict XVI warned against a “dictatorship of relativism”, in which nothing is recognized as certain and the only final measure is the self and its desires (Homily at the Mass for the Election of the Roman Pontiff). |
| `topics/faith-and-reason.ts` | “can be known with certainty from the consideration of created things, by the natural power of human reason” | the First Vatican Council taught that God “can be known with certainty from the created world by the natural light of human reason” (CCC 36, drawing on Dei Filius 2). |
| `topics/faith-and-reason.ts` | “does not forbid” … “in as far as it inquires into the origin of the human body as coming from pre-existent and living matter—for the Catholic faith obliges us to hold that souls are immediately created by God” … “it is indeed remarkable that this theory has been progressively accepted by researchers, following a series of discoveries in various fields of knowledge.” | in 1950 Pius XII taught that the Church permits research and discussion on evolution insofar as it concerns the origin of the human body from earlier living matter, while the Catholic faith requires us to hold that each soul is created directly by God (Humani Generis 36). In 1996 St. John Paul II observed that it was remarkable how researchers had come to accept the theory more and more, following … |
| `topics/faith-and-reason.ts` | “a mere epiphenomenon” … “incompatible with the truth about man,” … “an ontological difference, an ontological leap” | St. John Paul II taught that theories which treat the mind as a mere by-product of matter cannot be reconciled with the truth about the human person, in whom there is a difference, a leap, in the very order of being. |
| `topics/faith-and-reason.ts` | “it is in no way apparent” | because there was no apparent way to reconcile it with that doctrine (37). |
| `topics/faith-and-reason.ts` | “several theories of evolution,” … “materialist, reductionist and spiritualist interpretations” | St. John Paul II noted that there are several theories of evolution, interpreted in materialist, reductionist, and spiritualist ways; materialism |
| `topics/faith-and-reason.ts` | “an ontological difference, an ontological leap” | St. John Paul II spoke of a difference, a leap, in the very order of being in the human person |
| `topics/prayer.ts` | “Marian character is not opposed to its Christological character, but that it actually emphasizes and increases it” | St. John Paul II wrote that the Hail Mary's focus on Mary does not compete with its focus on Christ but actually strengthens it (Rosarium Virginis Mariae 33). |
| `topics/prayer.ts` | “left to the freedom of individuals and communities” | St. John Paul II proposed the Luminous mysteries in 2002, leaving their use to the free choice of individuals and communities (Rosarium Virginis Mariae 19, 21). |
| `topics/prayer.ts` | “is not intended to limit a rightful freedom in personal and community prayer” | adding that this is not meant to restrict the rightful freedom of personal and community prayer (Rosarium Virginis Mariae 38). |
| `topics/prayer.ts` | “With the Rosary, the Christian people sits at the school of Mary and is led to contemplate the beauty on the face of Christ and to experience the depths of his love” | St. John Paul II described the Rosary as a school of Mary, in which Christians learn to contemplate the beauty of Christ's face and to experience the depth of his love (Rosarium Virginis Mariae 1). |
| `topics/mary-and-saints.ts` | “having completed the course of her earthly life, was assumed body and soul into heavenly glory” | in 1950 Pope Pius XII defined that Mary, “when the course of her earthly life was finished, was taken up body and soul into heavenly glory” (CCC 966, quoting the Second Vatican Council's restatement of the definition, Munificentissimus Deus 44). |
| `topics/mary-and-saints.ts` | “all gross exaggerations” … “petty narrow-mindedness,” … “always look to Christ, the source of all truth, sanctity and piety” | asked theologians and preachers to avoid both exaggeration about Mary and narrow-mindedness, and to show how all her privileges point to Christ, the source of all truth, holiness, and devotion (Lumen Gentium 67). |
| `topics/mary-and-saints.ts` | “in the full and strict meaning of the term, only Jesus Christ, the God-Man, is King,” … “in a limited and analogous way” | Pope Pius XII taught that, in the full and strict sense, only Jesus Christ, God and man, is King, and that Mary shares in his royal dignity in a limited way, by analogy (Ad Caeli Reginam 39). |
| `topics/mary-and-saints.ts` | “the most Blessed Virgin Mary, in the first instance of her conception, by a singular grace and privilege granted by Almighty God, in view of the merits of Jesus Christ, the Savior of the human race, was preserved free from all stain of original sin” | in 1854 Pope Pius IX declared that “the most Blessed Virgin Mary was, from the first moment of her conception, by a singular grace and privilege of almighty God and by virtue of the merits of Jesus Christ, Saviour of the human race, preserved immune from all stain of original sin” (Ineffabilis Deus, as quoted in CCC 491). |
| `topics/mary-and-saints.ts` | “in view of the merits of Jesus Christ” | Mary was preserved “by virtue of the merits of Jesus Christ” (Ineffabilis Deus, as quoted in CCC 491), |
| `topics/mary-and-saints.ts` | “an exceptional gift and … the fullest proof of love” | the Second Vatican Council calls martyrdom an exceptional gift and the greatest proof of love, in which |
| `topics/bible.ts` | “as the supreme rule of faith” | The Church reads Scripture together with Sacred Tradition, and holds the two together as the supreme rule of faith (Dei Verbum 21). |
| `topics/bible.ts` | “in their entirety, with all their parts,” … “have God as their author.” … “made use of their powers and abilities,” … “as true authors” … “everything and only those things which He wanted” | the Second Vatican Council taught that the books of both Testaments, “whole and entire, with all their parts,” are sacred because they were written under the inspiration of the Holy Spirit and “have God as their author” (CCC 105, quoting Dei Verbum 11). God chose human writers who used their own abilities, so that, “as true authors”, they wrote everything God wanted written, and nothing more (CCC  … |
| `topics/bible.ts` | “solidly, faithfully and without error that truth which God wanted put into sacred writings for the sake of salvation” | the books of Scripture teach “firmly, faithfully, and without error” the truth that God wanted them to contain “for the sake of our salvation” (CCC 107, quoting Dei Verbum 11). |
| `topics/bible.ts` | “solidly, faithfully and without error that truth which God wanted put into sacred writings for the sake of salvation.” | Dei Verbum 11 teaches that Scripture teaches “firmly, faithfully, and without error” the truth God wished it to contain “for the sake of our salvation” (CCC 107). Interpreters disagree about that last phrase. |
| `topics/bible.ts` | “absolutely wrong and forbidden, either to narrow inspiration to certain parts only of Holy Scripture, or to admit that the sacred writer has erred” | Pope Leo XIII taught that it is entirely wrong, and not permitted, either to limit inspiration to certain parts of Scripture or to admit that the sacred writer erred (Providentissimus Deus 20). |
| `topics/bible.ts` | “in their entirety, with all their parts” | the books are inspired “whole and entire, with all their parts” and that |
| `topics/bible.ts` | “Truth is set forth and expressed differently in texts which are variously historical, prophetic, poetic, or of other forms of discourse” | much depends on the kind of writing. Truth is expressed in different ways in history, prophecy, poetry, and other forms of writing (Dei Verbum 12; CCC 110). |
| `topics/bible.ts` | “suitable and correct translations,” | The Council asked for suitable, accurate translations, especially from the original languages, |
| `topics/spiritual-warfare.ts` | “in the struggle against evil” | asks the archangel's protection in the battle against evil; |
| `topics/spiritual-warfare.ts` | “demons are questioned directly and their identity sought to be known.” | may not lead gatherings in which demons are questioned directly or asked to identify themselves. |
| `topics/morality.ts` | “man is not exhaustively defined by that same culture” | but wrote that no one is completely defined by that culture; |
| `topics/morality.ts` | “Conscience is the most secret core and sanctuary of a man. There he is alone with God, Whose voice echoes in his depths” | "A sanctuary: “Conscience is man's most secret core and his sanctuary. There he is alone with God whose voice echoes in his depths” (CCC 1776, quoting Gaudium et Spes 16). |
| `topics/morality.ts` | “Every human person possesses an infinite dignity, inalienably grounded in his or her very being, which prevails in and beyond every circumstance, state, or situation the person may ever encounter” | "An infinite dignity: every human person has an infinite dignity, rooted in his or her very being, which can never be lost and which remains in every circumstance, condition, or situation the person may face (Dignitas Infinita 1). |
| `topics/morality.ts` | “very rare, if not practically non-existent” | St. John Paul II taught that cases in which it is absolutely necessary to defend society are very rare, if they exist at all in practice (Evangelium Vitae 56). |
| `topics/morality.ts` | “an authentic development of doctrine that is not in contradiction with the prior teachings of the Magisterium” | explained the revision as a genuine development of doctrine that does not contradict earlier teaching of the Magisterium [cite:st-cdf-2267-letter-2018]. |
| `topics/morality.ts` | “Certainly what happened was and remains terribly wrong. But do not give in to discouragement and do not lose hope… The Father of mercies is ready to give you his forgiveness and his peace in the Sacrament of Reconciliation” | St. John Paul II wrote with honesty and tenderness: what happened was, and remains, gravely wrong, but they should not give in to discouragement or lose hope, because the Father of mercies is ready to give them his forgiveness and peace in the Sacrament of Reconciliation (Evangelium Vitae 99). |
| `topics/morality.ts` | “the very heart of Catholic social teaching” | and solidarity the core principles of Catholic social teaching (Compendium 160). |
| `topics/becoming-catholic.ts` | “the all-embracing means of salvation,” | it is through Christ's Catholic Church, “the universal help toward salvation,” that the fullness |
| `topics/becoming-catholic.ts` | can be received (Unitatis Redintegratio 3). | can be received (CCC 816, quoting Unitatis Redintegratio 3). |
| `topics/foundations.ts` | “by grace alone, in faith in Christ's saving work and not because of any merit on our part, we are accepted by God” | Catholics and Lutherans confessed together that God accepts us by grace alone, through faith in Christ's saving work, and not because of any merit of ours (Joint Declaration 15). |
| `topics/foundations.ts` | “under the pretext or in the name of a more profound understanding” | must never be abandoned on the pretext of understanding it more deeply (Dei Filius, ch. 4). |
| `topics/catholic-life.ts` | “insistently recommends” | the Church strongly recommends that the bodies of the dead be buried |
| `topics/catholic-life.ts` | “still retains all its validity.” | confirmed that this norm remains fully in force. It also allowed |
| `topics/catholic-life.ts` | “a minimal part of the ashes” … “pantheistic, naturalistic, or nihilistic misunderstanding” | to keep a very small part of the ashes in a place significant to the person's life, provided the remains are kept in a sacred place and any pantheistic, naturalistic, or nihilistic misunderstanding is ruled out. |
| `topics/jesus.ts` | “speaks and acts consistently in the very person of God.” | yet he consistently speaks and acts as God himself. |
| `topics/jesus.ts` | “faithfully hand on what Jesus Christ … really did and taught” | The Church holds that the Gospels “faithfully hand on what Jesus, the Son of God, while he lived among men, really did and taught” (CCC 126, quoting Dei Verbum 19). |
| `topics/jesus.ts` | “a sort of self-portrait of Christ, and for this very reason… invitations to discipleship and to communion of life with Christ” … “The Beatitudes are like a Christian's identity card” | St. John Paul II described them as a kind of self-portrait of Christ, and so as invitations to follow him and share his life (Veritatis Splendor 16). Pope Francis compared the Beatitudes to a Christian's identity card (Gaudete et Exsultate 63). |
| `topics/jesus.ts` | “himself becomes a living and personal Law, who invites people to follow him; through the Spirit, he gives the grace to share his own life and love” | St. John Paul II wrote that Jesus himself becomes a living, personal Law who invites people to follow him, and through the Spirit gives them the grace to share his own life and love (Veritatis Splendor 15). |
| `topics/history.ts` | “the offensive words, the reproaches without foundation, and the reprehensible gestures which, on both sides,” … “to oblivion” … “is not sufficient to end both old and more recent differences.” | regretted the offensive words, unfounded accusations, and blameworthy actions on both sides that marked those events, and consigned the excommunications to oblivion (Joint Declaration, 1965). They also acknowledged that this gesture alone could not end the differences, old and new. |
| `topics/history.ts` | “to find a way of exercising the primacy which, while in no way renouncing what is essential to its mission, is nonetheless open to a new situation” | St. John Paul II acknowledged the request to find a way of exercising the primacy that gives up nothing essential to its mission yet is open to a new situation (Ut Unum Sint 95), |
| `topics/creation.ts` | “God loves you better than you love yourself,” | God knows why you are alive, and he loves you better than you love yourself, so |
| `topics/mass-parts.ts` | “not only through the hands of the priest, but also with him,” | the faithful offer the spotless Victim not only through the priest's hands but together with him, and so |
| `topics/mass.ts` | “fully conscious, and active participation” | asked that all the faithful be led to take part in the liturgy fully, consciously, and actively (Sacrosanctum Concilium 14). |
| `curriculum/creation-grace-salvation.ts` | “fully reveals man to man himself.” | Vatican II added that Christ fully reveals to human beings what it means to be human (Gaudium et Spes 22). |
| `curriculum/creation-grace-salvation.ts` | “in no way apparent” | Humani Generis 37 said that there was no apparent way in which polygenism |
| `curriculum/creation-grace-salvation.ts` | can be reconciled with the doctrine of original sin; | could be reconciled with the doctrine of original sin; |
| `curriculum/introduction.ts` | “has no philosophy of her own” | The Church also states that she does not have a philosophy of her own (Fides et Ratio 49) |
| `curriculum/moral-theology-social-teaching.ts` | “the most secret core and sanctuary” | Vatican II described conscience as a person's “most secret core” and “sanctuary” (CCC 1776, quoting Gaudium et Spes 16), |
| `curriculum/moral-theology-social-teaching.ts` | “has no models to present” | John Paul II wrote that the Church does not offer models of economic systems of her own (Centesimus Annus 43). |
| `curriculum/moral-theology-social-teaching.ts` | “a firm and persevering determination to commit oneself to the common good” | John Paul II described solidarity not as vague compassion but as a firm, lasting commitment to the common good (Sollicitudo Rei Socialis 38). |
| `curriculum/moral-theology-social-teaching.ts` | “very rare, if not practically non-existent” … “inadmissible because it is an attack on the inviolability and dignity of the person” | John Paul II judged that such cases are very rare, if they exist at all in practice (Evangelium Vitae 56). In 2018 Pope Francis approved a revision of Catechism 2267: the death penalty is “inadmissible because it is an attack on the inviolability and dignity of the person” (CCC 2267). |
| `curriculum/moral-theology-social-teaching.ts` | “of each man and of the whole man” | Paul VI taught that true development must be the development of every person and of the whole person (Populorum Progressio 14). |
| `curriculum/church-mary-saints.ts` | “after the manner of a college,” | Jesus formed the apostles as a college, a stable group, with Peter at its head (CCC 880). |
| `curriculum/sacraments-liturgy-spirituality.ts` | “to be definitively held” | a judgment that all the faithful are to hold definitively. |
| `curriculum/sacraments-liturgy-spirituality.ts` | “the Church draws her life from the Eucharist” | John Paul II taught that the Church lives from the Eucharist (Ecclesia de Eucharistia 1). |
| `curriculum/sacraments-liturgy-spirituality.ts` | “the summit toward which the activity of the Church is directed” … “the font from which all her power flows” | Vatican II's Sacrosanctum Concilium called the liturgy “the summit toward which the activity of the Church is directed” and “the font from which all her power flows” (CCC 1074, quoting Sacrosanctum Concilium 10), |
| `curriculum/sacraments-liturgy-spirituality.ts` | “fully conscious, and active participation” | and asked that the faithful take part fully, consciously, and actively. |
| `curriculum/sacraments-liturgy-spirituality.ts` | “the unique expression of the lex orandi of the Roman Rite” | Francis's Traditionis Custodes (2021) declared the reformed books to be the only expression of the Roman Rite's lex orandi (its rule of prayer) and |
| `traditions.ts` | “cannot be charged against all the Jews, without distinction, then alive, nor against the Jews of today,” … “hatred, persecutions, displays of anti-Semitism, directed against Jews at any time and by anyone” | The Second Vatican Council taught that what happened in Christ's passion cannot be blamed on all the Jews then living, without distinction, nor on the Jews of today, and it condemned hatred, persecution, and every display of antisemitism directed against Jews at any time and by anyone (Nostra Aetate 4; CCC 597). |
| `resources-studies.ts` | “an authentic development of doctrine” | note: "Explains the revision as a genuine development of doctrine in continuity |
| `topics/church.ts` | “rejects nothing that is true and holy in these religions” … “sincere reverence,” … “often reflect a ray of that Truth which enlightens all men.” … “she proclaims, and ever must proclaim Christ ‘the way, the truth, and the life’” | "Respect: the Church rejects nothing that is true and holy in these religions and regards their teachings and ways of life with sincere respect, since they often reflect a ray of the Truth that enlightens everyone. Yet she proclaims, and must always proclaim, Christ, who is “the way and the truth and the life” (Nostra Aetate 2; John 14:6). |
| `topics/church.ts` | “it would be contrary to the faith to consider the Church as one way of salvation alongside those constituted by the other religions” … “refers to the equal personal dignity of the parties in dialogue, not to doctrinal content” | "Not equal ways: it would be contrary to the faith to regard the Church as one way of salvation alongside others formed by the other religions (Dominus Iesus 21). The equality that dialogue presupposes is the equal personal dignity of those taking part, not an equality of their teachings (Dominus Iesus 22). |
| `topics/bible.ts` | “the Father who is in heaven meets His children with great love and speaks with them” | and in it the Father in heaven comes lovingly to meet his children and speaks with them (Dei Verbum 21). |

### LEV/liturgical documents (modern translations)

| File | Before (removed wording) | After |
|---|---|---|
| `topics/church-year.ts` | “the Easter triduum of the passion and resurrection of Christ is the culmination of the entire liturgical year” | "Easter at the center: the Easter Triduum of Christ's passion and resurrection is the high point of the whole liturgical year (Universal Norms on the Liturgical Year 18). |
| `topics/church-year.ts` | “devoted to the mystery of Christ in all its aspects” | and Ordinary Time is given to the mystery of Christ in all its aspects (Universal Norms 19, 22, 27, 32, 39, 43). |
| `topics/church-year.ts` | “Advent has a twofold character: as a season to prepare for Christmas when Christ's first coming to us is remembered; as a season when that remembrance directs the mind and heart to await Christ's Second Coming at the end of time. Advent is thus a period for devout and joyful expectation” | "Two comings: Advent has two sides. It prepares for Christmas, when we remember Christ's first coming, and that memory turns our minds and hearts to await his Second Coming at the end of time. It is therefore a season of devout and joyful expectation (Universal Norms on the Liturgical Year 39). |
| `topics/church-year.ts` | “from Ash Wednesday until the Mass of the Lord's Supper exclusive” | Liturgically, it runs from Ash Wednesday up to, but not including, the Mass of the Lord's Supper (Universal Norms on the Liturgical Year 28). |
| `topics/church-year.ts` | “catechumens, through the several stages of Christian initiation; the faithful, through reminders of their own baptism and through penitential practices” | Lent prepares catechumens through the stages of Christian initiation, and the faithful through reminders of their own Baptism and through penance (Universal Norms 27). |
| `topics/church-year.ts` | “fragility and mortality, and the need to be redeemed by the mercy of God” | they come from an ancient rite of public penance and stand for our frailty and mortality, and our need to be redeemed by God's mercy (Directory on Popular Piety 125). |
| `topics/church-year.ts` | “The Easter triduum begins with the evening Mass of the Lord's Supper, reaches its high point in the Easter Vigil, and closes with Evening Prayer on Easter Sunday” | "The Triduum: the Easter Triduum begins with the evening Mass of the Lord's Supper, reaches its high point at the Easter Vigil, and ends with Evening Prayer on Easter Sunday (Universal Norms 19). |
| `topics/church-year.ts` | “the institution of the Eucharist, the institution of the priesthood, and Christ's command of brotherly love” | the evening Mass recalls Christ's gift of the Eucharist and of the priesthood, and his command to love one another (Paschale Solemnitatis 45; John 13:1–15). |
| `topics/church-year.ts` | “The entire celebration of the Easter Vigil takes place at night. It should not begin before nightfall; it should end before daybreak on Sunday” | The whole Vigil is celebrated at night: it should begin after nightfall and end before dawn on Sunday (Paschale Solemnitatis 78). |
| `topics/church-year.ts` | “holds most sacred the memorial of Christ's birth and early manifestations” | after Easter, the Church holds nothing more sacred than the memorial of Christ's birth and his first manifestations (Universal Norms on the Liturgical Year 32). |
| `topics/church-year.ts` | “are a preparation for the coming of the Holy Spirit” | until the Saturday before Pentecost prepare for the coming of the Holy Spirit (Universal Norms 26), |
| `topics/church-year.ts` | “The period of fifty sacred days ends on Pentecost Sunday” | "The end of Easter Time: the fifty days of Easter end on Pentecost Sunday (Universal Norms on the Liturgical Year 23). |
| `topics/prayer.ts` | “essentially a contemplative prayer” | the Rosary is at heart a contemplative prayer (Directory on Popular Piety 197); |
| `topics/spiritual-warfare.ts` | “protect us and help us in the struggle against evil” … “legitimate and good,” … “all setbacks to the Devil and all success to the Guardian Angels,” … “the practice of assigning names to the Holy Angels should be discouraged, except in the cases of Gabriel, Raphael and Michael whose names are contained in Holy Scripture” | to ask St. Michael to protect us and help us in the fight against evil (Holy See Press Office, September 29, 2018; the prayer's text is linked below). The Church calls devotion to the angels legitimate and good, but warns against blaming every setback on the Devil and crediting every success to the guardian angels, and discourages giving the angels names other than those found in Scripture: Gabrie … |
| `topics/church-year.ts` | “especially in the Germanic countries and in North America” | is a widespread home custom, especially in German-speaking countries and North America (Directory on Popular Piety 98). |
| `topics/church-year.ts` | “that attitude of internal penance to which all the baptized are called during Lent” | the ashes point to the inner penance to which all the baptized are called during Lent (Directory on Popular Piety 125). |
| `topics/church-year.ts` | “joins the foretelling of Christ's regal triumph and the proclamation of the passion” | which unites the foretelling of Christ's royal triumph with the proclamation of his passion (Paschale Solemnitatis 28; Mark 11:1–10). |
| `topics/church-year.ts` | “celebrates the sacraments of Christian initiation” | in the Vigil the Church celebrates the sacraments of Christian initiation (Paschale Solemnitatis 77). |
| `topics/spiritual-warfare.ts` | “incessant battle between good and evil spirits” … “all setbacks to the Devil and all success to the Guardian Angels” … “requires moral commitment, a fundamental option for the Gospel, humility and prayer” | The Church warns against reading life as a constant battle between good and evil spirits in which we are helpless, or blaming every setback on the Devil and crediting every success to the guardian angels; the real Gospel struggle calls for moral commitment, a basic choice for the Gospel, humility, and prayer (Directory on Popular Piety and the Liturgy, 217). |
| `topics/spiritual-warfare.ts` | “all setbacks to the Devil” | The Church warns against blaming every setback on the Devil (Directory on Popular Piety, 217). |
| `topics/spiritual-warfare.ts` | “schematically or simplistically… so as to ascribe all setbacks to the Devil and all success to the Guardian Angels” | The Church warns against reading daily events in an oversimplified way that blames every setback on the Devil and credits every success to the guardian angels (Directory on Popular Piety, 217). |
| `topics/spiritual-warfare.ts` | “they help to remind the faithful of the love of God, and to increase trust in the Blessed Virgin Mary,” … “a coherent witness of life” | the Church blesses medals because they can remind the faithful of God's love and increase their trust in the Blessed Virgin Mary, while insisting that devotion must be matched by a consistent Christian life (Directory on Popular Piety, 206). |

### Post-1929 translation (Code of Canon Law, CLSA)

| File | Before (removed wording) | After |
|---|---|---|
| `topics/sacraments.ts` | “in the first few weeks,” … “as soon as possible after the birth or even before it” | Church law asks parents to have infants baptized within the first few weeks, and to approach the pastor soon after the birth, or even before it, to request the sacrament |
| `topics/sacraments.ts` | “begins to be in danger due to sickness or old age” | a Catholic who has reached the use of reason and who is beginning to be in danger because of illness or old age (canon 1004). |
| `topics/church.ts` | “institutions or offices that are easily accessible to the public for the submission of reports” | Church law requires dioceses, individually or together, to provide offices or systems where the public can easily submit reports (Vos estis lux mundi, 2023 version, art. 2). |
| `topics/church-year.ts` | “either on the feast day itself or in the evening of the preceding day” | "Vigil Masses: Mass celebrated on the feast day itself, or on the evening before, satisfies the obligation (canon 1248 §1). |
| `topics/spiritual-warfare.ts` | “No one can perform exorcisms legitimately upon the possessed unless he has obtained special and express permission from the local ordinary,” … “only to a presbyter who has piety, knowledge, prudence, and integrity of life” | Church law states that no one may lawfully perform an exorcism on a possessed person without the special, explicit permission of the local bishop, who may give it only to a priest known for piety, knowledge, prudence, and integrity of life (canon 1172). |
| `topics/becoming-catholic.ts` | “joined to the Church in a special way” | They are already joined to the Church in a special way (canon 206) and, |
| `topics/catholic-life.ts` | “the solace of hope to the living” | The Church's funeral rites are meant to bring the comfort of hope to the living (canon 1176 §2), |


## Checkpoint 6: final targeted corrections (owner's Checkpoint 5 conditional approval)

**Status:** made locally; not uploaded; every permissions row stays open.

### 1. Bible Study (92 edits in `content/bible-study/*.ts`)

- **What changed:**
  - every quoted Scripture phrase in a theme, question or invitation that followed the Lectionary/NABRE wording is
    now an original paraphrase;
  - a few close but unquoted echoes were also rewritten, for example "stand erect and raise their heads", "the
    prayer of the lowly pierces the clouds", "stir into flame", "a tiny whispering sound" and "can do all things in
    him who strengthens".
- **What was kept:** the reading sets (`readings`), the Gospel reference, the Catechism and topic links and the
  commentary links are unchanged. Where a theme named a verse, the reference is now given inline (for example John
  3:16, Romans 8:32, Isaiah 53:5, Mark 10:45, John 14:6).
- **Retained in quotation marks (18) and why:**
  - **single words or terms:** "valley", "mountain", "exodus", "stranger", "widow";
  - **an Aramaic word:** "Ephphatha!";
  - **traditional prayers and Mass titles used as prayers:** "Come, Holy Spirit" (twice), "Lamb of God", "Lord, I am
    not worthy", "Jesus, I trust in you", "Lord, increase my faith" / "Increase my faith", and "Lord, what is your
    will for me today?" (our own wording);
  - **wording identical in the public-domain Douay-Rheims or King James Bible:**
    - "Abba, Father" (twice; Romans 8:15, Galatians 4:6);
    - "God is love" (1 John 4:8, King James; also CCC 221);
    - "Vanity of vanities!" (Ecclesiastes 1:2).
- **Commentary titles:** quotation marks inside third-party commentary titles are bibliographic and unchanged.
- **Unquoted echoes:** whole-theme searches were by reading, not by machine comparison with the NABRE (which is not in
  the project). The copyright reviewer should still spot-check the themes against the NABRE.
- **Regenerated:** the generated study data in `public/bible-study/*.json` (`npm run bible-study:build`).

### 2. Saints' sayings (15 edits in `content/topics/saints.ts`)

| Saint | Before | Now | Basis |
|---|---|---|---|
| Carlo Acutis (3) | Sayings quoted in the English of the 2025 canonization homily and the Dicastery biography | Attributed paraphrases in his profile history, naming the homily and the biography | His words (d. 2006) and the translations are in copyright |
| Chiara Badano (1) | Last words, in the English of the 2010 Angelus | Attributed paraphrase in her profile, naming the Angelus | In copyright |
| Pier Giorgio Frassati | "Upwards." | Kept: our translation of "Verso l'alto" | His writings (d. 1925) are in the public domain; our translation |
| Pier Giorgio Frassati | Saying from the 2025 homily | Attributed paraphrase in his profile history | The Italian original could not be verified |
| Teresa of Calcutta (1) | Saying from the 2016 homily | Attributed paraphrase in her profile history; no quotation of her remains | Her words are protected |
| Thérèse of Lisieux (2) | English from Divini Amoris Scientia | Kept: our translations of "Je ne meurs pas, j'entre dans la vie" and "Mon Dieu, je vous aime", with the French | Public domain (d. 1897); our translation |
| Thomas Aquinas | "Nothing but Yourself, Lord!" (Vatican audience English) | "Nothing but you, Lord.": our translation of "Non nisi te, Domine" | Public-domain Latin |
| Augustine | New Advent wording (Kevin Knight's revision of Pilkington) | Our translation of the Latin of Confessions I.1 | Public-domain Latin; New Advent's revisions are not assumed free |
| Monica | New Advent wording (stated as Pilkington 1876) | Our translation of the Latin of Confessions IX.11 | As above |
| Polycarp, Perpetua, Newman | Ante-Nicene Fathers; Newman 1893 | Unchanged | Public domain |

The same Augustine line on `/topic/why-did-god-create-us` (`content/topics/creation.ts`) and
`/topic/discovering-your-vocation` (`content/topics/faith-and-life.ts`), and a resource note (`content/resources.ts`),
were aligned with the new translation.

### 3. Retained terminology

Ordinary theological terms, document titles and bibliographic references are unchanged, for example "the hidden
Jesus", "the call within the call", "heart speaks to heart", the titles of commentaries and the "Peace Prayer".

### 4. Review

These rewrites are new theological text written with AI assistance and checked only by automated tools. They have
been added to the existing qualified-review packages as items 2.21–2.23 and 10.17 in `docs/review-packages.md`,
regenerated into `docs/review/register.*` and `docs/review/packages/`. No separate review system was created.

### Checkpoint 6 before-and-after inventory

"Before" shows the removed wording, "After" the replacement as published.

| Category | Edits |
|---|---|
| Bible Study themes, questions and invitations | 92 |
| Saints: sayings and profile text | 15 |
| Augustine, Confessions I.1 (other pages) | 3 |
| **Total** | **110** |

#### Bible Study themes, questions and invitations

| File | Before | After |
|---|---|---|
| `bible-study/advent-christmas.ts` | Isaiah's cry, “Oh, that you would rend the heavens and come down,” becomes our prayer. | Isaiah's cry that God would tear the heavens open and come down to us becomes our prayer. |
| `bible-study/advent-christmas.ts` | not to cower but to stand erect and raise their heads, because redemption is near. | not to shrink back in fear but to stand up and lift their heads, because redemption is near. |
| `bible-study/advent-christmas.ts` | “Comfort, give comfort to my people.” Mark begins | God tells Isaiah to bring comfort to his people. Mark begins |
| `bible-study/advent-christmas.ts` | From prison John asks, “Are you the one?” Jesus answers | From prison John asks whether Jesus is the one who is to come. Jesus answers |
| `bible-study/advent-christmas.ts` | When the crowds ask John, “What should we do?”, he answers | When the crowds ask John what they should do, he answers |
| `bible-study/advent-christmas.ts` | If I asked John “What should I do?”, what would he say to me? | If I asked John what I should do, what would he say to me? |
| `bible-study/advent-christmas.ts` | and Mary answers, “May it be done to me according to your word.” | and Mary gives her consent: let it happen to her as God has said. |
| `bible-study/advent-christmas.ts` | and John leaps for joy: “Blessed are you who believed.” | and John leaps for joy. Elizabeth calls Mary blessed because she believed God's promise. |
| `bible-study/advent-christmas.ts` | “The people who walked in darkness have seen a great light.” In the night | A people living in darkness sees a great light, as Isaiah foretold. In the night |
| `bible-study/advent-christmas.ts` | “The Word became flesh and made his dwelling among us.” The eternal Word | The Word took on our flesh and came to live among us. The eternal Word |
| `bible-study/advent-christmas.ts` | and the Father declares, “This is my beloved Son.” | and the Father declares that Jesus is his beloved Son. |
| `bible-study/advent-christmas.ts` | Where do I need God to “tear open the heavens” in my life? | Where do I need God to break open the heavens in my life? |
| `bible-study/lent-triduum.ts` | then begins preaching: “Repent, and believe in the gospel.” | then begins preaching: turn back to God and believe the good news. |
| `bible-study/lent-triduum.ts` | What does “repent and believe” mean for me this week? | What does Jesus' call to repent and believe mean for me this week? |
| `bible-study/lent-triduum.ts` | and hear the Father say, “Listen to him,” before he goes | and hear the Father tell them to listen to his Son, before he goes |
| `bible-study/lent-triduum.ts` | points to the Father, who “did not spare his own Son.” | points to the Father, who did not hold back even his own Son (Romans 8:32). |
| `bible-study/lent-triduum.ts` | who comes step by step to faith: “I do believe, Lord.” | who comes step by step to faith and finally confesses his belief in Jesus as Lord. |
| `bible-study/lent-triduum.ts` | “God so loved the world that he gave his only Son”: we are saved | God loved the world so much that he gave his only Son (John 3:16): we are saved |
| `bible-study/lent-triduum.ts` | then calls him out: “I am the resurrection and the life.” | then calls him out. Jesus reveals that he himself is the resurrection and the life. |
| `bible-study/lent-triduum.ts` | God says, “See, I am doing something new.” Paul forgets | God announces that he is doing something new. Paul forgets |
| `bible-study/lent-triduum.ts` | At his death a centurion confesses, “Truly this man was the Son of God!” | At his death a centurion confesses that this man truly was the Son of God. |
| `bible-study/lent-triduum.ts` | and washes his disciples' feet: “As I have done for you, you should also do.” | and washes his disciples' feet, telling them to do for one another what he has done for them. |
| `bible-study/lent-triduum.ts` | The suffering servant “was pierced for our offenses,” and Jesus | The suffering servant is wounded for our sins (Isaiah 53:5), and Jesus |
| `bible-study/lent-triduum.ts` | In Matthew, the angel announces to the women, “He has been raised.” | In Matthew, the angel announces to the women that Jesus has been raised. |
| `bible-study/lent-triduum.ts` | In Mark, the women find the tomb empty and are told, “He has been raised; he is not here.” | In Mark, the women find the tomb empty and are told that Jesus has been raised and is no longer there. |
| `bible-study/lent-triduum.ts` | In Luke, the angels ask the women, “Why do you seek the living one among the dead?” | In Luke, the angels ask the women why they look for the living among the dead. |
| `bible-study/easter.ts` (each occurrence) | At the empty tomb the beloved disciple “saw and believed.” | At the empty tomb the beloved disciple sees, and believes. |
| `bible-study/easter.ts` | and Thomas confesses, “My Lord and my God!” This is | and Thomas confesses Jesus as his Lord and his God. This is |
| `bible-study/easter.ts` | The believers are “of one heart and mind” and share everything. | The believers are united in heart and soul and share everything. |
| `bible-study/easter.ts` | and asks Peter three times, “Do you love me?” before saying, “Follow me.” | and asks Peter three times whether he loves him, before calling him to follow. |
| `bible-study/easter.ts` | How would I answer if Jesus asked me, “Do you love me?” | How would I answer if Jesus asked me whether I love him? |
| `bible-study/easter.ts` | At Pentecost the crowd is “cut to the heart” and three thousand | At Pentecost the crowd is deeply stirred and three thousand |
| `bible-study/easter.ts` | Jesus says, “I am the way and the truth and the life.” | Jesus reveals that he is the way, the truth and the life (John 14:6). |
| `bible-study/easter.ts` | John urges love “in deed and truth.” | John urges a love shown in action and in truth. |
| `bible-study/easter.ts` | Jesus gives a new commandment: “Love one another as I have loved you.” | Jesus gives a new commandment: love one another as he has loved us. |
| `bible-study/easter.ts` | Jesus ascends to the Father and sends his apostles to make disciples of all nations, promising, “I am with you always, until the end of the age.” | Jesus ascends to the Father and sends his apostles to make disciples of all nations, promising to be with them always, to the end of time. |
| `bible-study/ordinary-time.ts` | John the Baptist points to Jesus: “Behold, the Lamb of God, who takes away the sin of the world.” | John the Baptist points to Jesus as the Lamb of God, who takes away the world's sin. |
| `bible-study/ordinary-time.ts` | The boy Samuel learns to answer, “Speak, Lord, for your servant is listening.” Two disciples follow Jesus, who asks, “What are you looking for?” and invites them, “Come, and you will see.” | The boy Samuel learns to tell the Lord that his servant is ready to listen. Two disciples follow Jesus, who asks what they are seeking and invites them to come and see. |
| `bible-study/ordinary-time.ts` | What would change if I did “whatever he tells you,” as Mary said? | What would change if I did whatever Jesus asks of me, as Mary told the servants to do? |
| `bible-study/ordinary-time.ts` | The people who walked in darkness have seen a great light. Jesus begins preaching in Galilee and calls fishermen: “Come after me, and I will make you fishers of men.” Paul pleads for unity. | A people in darkness sees a great light. Jesus begins preaching in Galilee and calls fishermen to follow him, promising to make them fishers of people. Paul pleads for unity. |
| `bible-study/ordinary-time.ts` | Jesus proclaims, “The kingdom of God is at hand. Repent, and believe in the gospel,” and the first disciples | Jesus proclaims that the kingdom of God has come near and calls people to repent and believe the good news, and the first disciples |
| `bible-study/ordinary-time.ts` | In Nazareth Jesus reads Isaiah and says, “Today this Scripture passage is fulfilled in your hearing.” | In Nazareth Jesus reads Isaiah and announces that this Scripture is fulfilled that very day, as they listen. |
| `bible-study/ordinary-time.ts` | Share your bread with the hungry, and your light will rise in the darkness. Paul preaches Christ crucified, not with clever words. Jesus says, “You are the salt of the earth … the light of the world.” | Feed the hungry, and your light will shine out in the dark. Paul preaches Christ crucified, not with clever words. Jesus tells his disciples that they are the salt of the earth and the light of the world. |
| `bible-study/ordinary-time.ts` | Isaiah sees the Lord's glory and says, “Here I am, send me.” After the great catch of fish, Peter falls at Jesus' knees, and Jesus tells him, “Do not be afraid; from now on you will be catching men.” | Isaiah sees the Lord's glory and offers himself to be sent. After the great catch of fish, Peter falls at Jesus' knees, and Jesus tells him not to be afraid: from now on he will catch people. |
| `bible-study/ordinary-time.ts` | Paul says, “Do everything for the glory of God.” | Paul tells us to do everything for God's glory. |
| `bible-study/ordinary-time.ts` | Who is “outside the camp” in my world, and how can I reach them? | Who is kept outside the camp in my world, and how can I reach them? |
| `bible-study/ordinary-time.ts` | “Be holy, for I, the Lord, am holy,” and love your neighbor as yourself. | God calls his people to be holy because he is holy, and to love their neighbor as themselves. |
| `bible-study/ordinary-time.ts` | Jesus says, “Love your enemies,” and, “Be merciful, just as your Father is merciful.” | Jesus tells us to love our enemies and to be merciful as our Father is merciful. |
| `bible-study/ordinary-time.ts` | “Can a mother forget her infant?” God will never forget us. | Even if a mother could forget her child, God will never forget us. |
| `bible-study/ordinary-time.ts` | “It is love that I desire, not sacrifice.” Jesus calls | God wants faithful love more than sacrifice. Jesus calls |
| `bible-study/ordinary-time.ts` | rebukes the wind and asks, “Why are you terrified? Do you not yet have faith?” | rebukes the wind and asks the disciples why they are so afraid, and whether they still have no faith. |
| `bible-study/ordinary-time.ts` | and raises the daughter of Jairus: “Do not be afraid; just have faith.” | and raises the daughter of Jairus, telling him not to fear but only to believe. |
| `bible-study/ordinary-time.ts` | Where do I need to hear Jesus say, “Do not be afraid; just have faith”? | Where do I need to hear Jesus tell me not to fear, but only to believe? |
| `bible-study/ordinary-time.ts` | and invites, “Come to me, all you who labor … and I will give you rest.” | and invites all who are weary and burdened to come to him for rest. |
| `bible-study/ordinary-time.ts` | Choose “the better part”: set aside time | Choose the better part, as Mary did: set aside time |
| `bible-study/ordinary-time.ts` | “All you who are thirsty, come to the water.” Nothing can separate | Isaiah invites everyone who is thirsty to come to the water. Nothing can separate |
| `bible-study/ordinary-time.ts` | Jesus tells the crowd to work for food that endures, and says, “I am the bread of life.” | Jesus tells the crowd to work for food that endures, and reveals that he is the bread of life. |
| `bible-study/ordinary-time.ts` | Jesus says, “I am the living bread that came down from heaven.” | Jesus calls himself the living bread come down from heaven. |
| `bible-study/ordinary-time.ts` | Jesus says, “Whoever eats my flesh and drinks my blood has eternal life.” | Jesus promises eternal life to whoever eats his flesh and drinks his blood. |
| `bible-study/ordinary-time.ts` | and Jesus gives him the keys of the kingdom: “Upon this rock I will build my church.” | and Jesus gives him the keys of the kingdom, promising to build his Church on this rock. |
| `bible-study/ordinary-time.ts` | but Peter answers, “Master, to whom shall we go? You have the words of eternal life.” | but Peter answers that there is no one else to go to: Jesus has the words of eternal life. |
| `bible-study/ordinary-time.ts` | Jesus urges, “Strive to enter through the narrow gate.” | Jesus urges us to strive to enter by the narrow door. |
| `bible-study/ordinary-time.ts` | “Be strong, fear not! Here is your God.” James warns | Isaiah tells the fearful to take courage, for their God is coming. James warns |
| `bible-study/ordinary-time.ts` | Jesus says, “You cannot serve both God and mammon.” | Jesus teaches that no one can serve both God and money. |
| `bible-study/ordinary-time.ts` | Paul says, “Have no anxiety,” and think on what is true and good. | Paul tells us not to be anxious, and to think about what is true and good. |
| `bible-study/ordinary-time.ts` | “The just one, because of his faith, shall live.” Paul urges Timothy to stir into flame the gift of God. The apostles ask, “Increase our faith,” and Jesus | Habakkuk learns that the righteous will live by faith. Paul urges Timothy to rekindle the gift God gave him. The apostles ask Jesus to increase their faith, and he |
| `bible-study/ordinary-time.ts` | Jesus says, “Repay to Caesar what belongs to Caesar and to God what belongs to God.” | Jesus tells them to give Caesar what is Caesar's, and God what is God's. |
| `bible-study/ordinary-time.ts` | Jesus came to serve and “to give his life as a ransom for many.” | Jesus came to serve and to give his life as a ransom for many (Mark 10:45). |
| `bible-study/ordinary-time.ts` | What would I answer if Jesus asked me, “What do you want me to do for you?” | What would I answer if Jesus asked me what I want him to do for me? |
| `bible-study/ordinary-time.ts` | Pray the Jesus Prayer, “Jesus, Son of David, have pity on me,” each day. | Each day, pray as Bartimaeus did, calling on Jesus, Son of David, for mercy. |
| `bible-study/ordinary-time.ts` | The prayer of the lowly pierces the clouds. Paul has finished the race and kept the faith. Jesus tells of the Pharisee and the tax collector who prays, “O God, be merciful to me a sinner.” | The prayer of the humble reaches all the way to God. Paul has run his race to the end and stayed faithful. Jesus tells of the Pharisee and the tax collector, who asks God to have mercy on him, a sinner. |
| `bible-study/ordinary-time.ts` | “Hear, O Israel! … You shall love the Lord your God with all your heart.” Jesus names the two great commandments, and the scribe is “not far from the kingdom.” | Moses calls Israel to listen and to love the Lord their God with all their heart. Jesus names the two great commandments, and tells the scribe that he is close to the kingdom of God. |
| `bible-study/ordinary-time.ts` | who comes to his house: “The Son of Man has come to seek and to save what was lost.” | who comes to his house. The Son of Man came to seek out and save the lost. |
| `bible-study/ordinary-time.ts` | Where is Jesus asking to “stay at my house” today? | Where is Jesus asking to stay with me today? |
| `bible-study/ordinary-time.ts` | Jesus tells of the wise and foolish virgins and says, “Stay awake.” | Jesus tells of the wise and foolish virgins and tells us to keep watch. |
| `bible-study/ordinary-time.ts` | Jesus foretells persecution and promises, “By your perseverance you will secure your lives.” | Jesus foretells persecution and promises that those who endure will save their lives. |
| `bible-study/ordinary-time.ts` | At the last judgment the King says, “Whatever you did for one of these least brothers of mine, you did for me.” | At the last judgment the King says that whatever was done for the least of his brothers and sisters was done for him. |
| `bible-study/ordinary-time.ts` | Jesus tells Pilate, “My kingdom does not belong to this world,” and that he came | Jesus tells Pilate that his kingdom is not from this world, and that he came |
| `bible-study/ordinary-time.ts` | On the Cross, Jesus promises the repentant thief, “Today you will be with me in Paradise.” | On the Cross, Jesus promises the repentant thief that he will be with him in Paradise that very day. |
| `bible-study/ordinary-time.ts` | in the name of the Father, Son and Spirit. “God so loved the world that he gave his only Son.” | in the name of the Father, Son and Spirit. God loved the world so much that he gave his only Son (John 3:16). |
| `bible-study/ordinary-time.ts` | Jesus says, “My flesh is true food, and my blood is true drink.” | Jesus says that his flesh is real food and his blood real drink. |
| `bible-study/ordinary-time.ts` | At the Last Supper Jesus says, “This is my blood of the covenant.” | At the Last Supper Jesus gives his blood as the blood of the covenant. |
| `bible-study/ordinary-time.ts` | The risen Jesus asks Peter, “Do you love me?” and tells him, “Feed my sheep.” | The risen Jesus asks Peter whether he loves him, and entrusts his sheep to his care. |
| `bible-study/ordinary-time.ts` (each occurrence) | and the Father says, “Listen to him.” | and the Father tells the disciples to listen to his Son. |
| `bible-study/ordinary-time.ts` | Jesus says, “Blessed are those who hear the word of God and observe it.” | Jesus calls blessed those who hear God's word and keep it. |
| `bible-study/ordinary-time.ts` | Paul says, “You are God's temple.” Jesus | Paul reminds us that we are God's temple. Jesus |
| `bible-study/ordinary-time.ts` | An angel frees Peter from prison. Paul has finished the race and kept the faith. | An angel frees Peter from prison. Paul has run his race to the end and stayed faithful. |
| `bible-study/ordinary-time.ts` | Elijah meets God not in the wind or fire but in a tiny whispering sound. | Elijah meets God not in the wind or fire but in a quiet, gentle sound. |
| `bible-study/ordinary-time.ts` | Paul can do all things in him who strengthens him. | Paul finds strength for everything in Christ. |
| `bible-study/ordinary-time.ts` | Blessed is the one who trusts in the Lord, like a tree planted beside the waters. | Whoever trusts in the Lord is blessed, like a tree growing by a stream. |
| `bible-study/ordinary-time.ts` | Humble yourself, and you will find favor with God. | Sirach teaches that the humble find favor with God. |
| `bible-study/ordinary-time.ts` | Forgive your neighbor's injustice, and your own sins will be forgiven. | Sirach teaches that if we forgive the wrongs done to us, God will forgive our sins. |

#### Saints: sayings and profile text

| File | Before | After |
|---|---|---|
| `topics/saints.ts` | Many sayings attributed to him online cannot be traced; the words quoted here come from the Vatican. He is sometimes | Many sayings attributed to him online cannot be traced. In the canonization homily (7 September 2025), Pope Leo XIV recalled two of his sayings: that time spent before the Eucharist makes us saints as surely as time in the sun gives us a tan, and that his life should point not to himself but to God. … |
| `topics/saints.ts` |       ], words: [ { text: "In front of the sun, you get a tan. In front of the Eucharist, you become a saint!", source: "Quoted by Pope Leo XIV in the canonization homily, 7 September 2025" }, { text: "Not I, but God.", source: "Quoted by Pope Leo XIV in the c … |       ],  |
| `topics/saints.ts` | the Church permits her public veneration in particular places while her cause continues. | the Church permits her public veneration in particular places while her cause continues. Pope Benedict XVI recalled (Angelus, 26 September 2010) that her last words to her mother were a goodbye that asked her to be happy, because Chiara was happy. |
| `topics/saints.ts` |       ], words: [{ text: "Bye Mum. Be happy because I am.", source: "Her last words to her mother, quoted by Pope Benedict XVI, Angelus, 26 September 2010" }],  |       ],  |
| `topics/saints.ts` | { text: "I am not dying; I am entering life.", source: "Letter to Fr. Bellière (Letters 244), quoted by St. John Paul II, Divini Amoris Scientia 5" }, | { text: "I am not dying; I am entering into life.", source: "Letter to Fr. Bellière, 9 June 1897 (Letters 244; French: “Je ne meurs pas, j'entre dans la vie”), our translation; cited by St. John Paul II, Divini Amoris Scientia 5" }, |
| `topics/saints.ts` | { text: "My God, I love you.", source: "Her last words, recorded by her sisters; Divini Amoris Scientia 5" }, | { text: "My God, I love you.", source: "Her last words, recorded by her sisters (French: “Mon Dieu, je vous aime”), our translation; cited in Divini Amoris Scientia 5" }, |
| `topics/saints.ts` | { text: "Upwards.", source: "Written on his last photograph, of a climb in the Val di Lanzo (“Verso l'alto”); quoted by Pope Leo XIV, 7 September 2025" }, { text: "Around the poor and the sick, I see a light that we do not have.", source: "Quoted by Pope Leo X … | { text: "Upwards.", source: "Written on his last photograph, of a climb in the Val di Lanzo (Italian: “Verso l'alto”), our translation; recalled by Pope Leo XIV, 7 September 2025" }, |
| `topics/saints.ts` | he wrote it on a photograph of a climb shortly before his death. | he wrote it on a photograph of a climb shortly before his death. In the canonization homily (7 September 2025), Pope Leo XIV also recalled his remark that he saw around the poor and the sick a light that the rest of us do not have. |
| `topics/saints.ts` | { text: "You have made us for Yourself, and our hearts are restless until they rest in You.", source: "Confessions 1.1 (New Advent translation)" }, | { text: "You made us for yourself, and our heart is restless until it rests in you.", source: "Confessions I.1 (Latin: “fecisti nos ad te et inquietum est cor nostrum, donec requiescat in te”), our translation" }, |
| `topics/saints.ts` | { text: "Nothing but Yourself, Lord!", source: "His answer when, according to his early biographers, Christ asked what reward he wanted; recounted by Benedict XVI, general audience, 2 June 2010 (traditional)" }, | { text: "Nothing but you, Lord.", source: "His answer when, according to his early biographers, Christ asked what reward he wanted (Latin: “Non nisi te, Domine”), our translation; recounted by Benedict XVI, general audience, 2 June 2010" }, |
| `topics/saints.ts` | Many sayings attributed to her online cannot be traced to her, and her words and image are protected; this page quotes only words a Pope cited. | Many sayings attributed to her online cannot be traced to her, and her words and image are protected, so this page does not quote her. In the canonization homily (4 September 2016), Pope Francis recalled her remark that even when she could not speak people's language, she could still smile at them. |
| `topics/saints.ts` |       ], words: [{ text: "Perhaps I don't speak their language, but I can smile.", source: "Quoted by Pope Francis in the canonization homily, 4 September 2016" }],  |       ],  |
| `topics/saints.ts` | { text: "Lay this body anywhere, let not the care for it trouble you at all. This only I ask, that you will remember me at the Lord's altar, wherever you be.", source: "Her words before her death, as recorded by St. Augustine, Confessions IX.11 (translated by  … | { text: "Lay this body anywhere; do not let any care for it trouble you. This only I ask of you: that you remember me at the altar of the Lord, wherever you may be.", source: "Her words before her death, as recorded by St. Augustine, Confessions IX.11 (Latin: “ponite hoc corpus ubicumque … ut ad dom … |
| `topics/saints.ts` |  Pope Benedict XVI recalled (Angelus, 26 September 2010) that her last words to her mother were a goodbye that asked her to be happy, because Chiara was happy. |  |
| `topics/saints.ts` | Pope Benedict XVI recalled her last words to her mother: “Bye Mum. Be happy because I am.” | Pope Benedict XVI recalled (Angelus, 26 September 2010) that her last words to her mother were a goodbye that asked her to be happy, because Chiara was happy. |

#### Augustine, Confessions I.1 (other pages)

| File | Before | After |
|---|---|---|
| `topics/creation.ts` | St. Augustine prayed, “You have made us for Yourself, and our hearts are restless until they rest in You” (Confessions 1.1). | St. Augustine prayed, “You made us for yourself, and our heart is restless until it rests in you” (Confessions I.1, translated from the Latin). |
| `topics/faith-and-life.ts` | St. Augustine prayed, “You have made us for Yourself, and our hearts are restless until they rest in You” (Confessions I.1). | St. Augustine prayed, “You made us for yourself, and our heart is restless until it rests in you” (Confessions I.1, translated from the Latin). |
| `resources.ts` | Opens with “our hearts are restless until they rest in You.” | Opens with Augustine's prayer that our heart is restless until it rests in God. |

