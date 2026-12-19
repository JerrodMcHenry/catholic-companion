// Faith & Life: the existing topics, reached through what people are living through.
// Each prompt is worded to match what its topic actually answers. A concern with no topic
// that meaningfully answers it is left out until one is written (see docs/faith-and-life-plan.md).
// Phases 2 and 3 (2026-11-26) added the twelve Faith & Life topics; the rest are existing topics.
// Topics keep their own category, URL, and bookmarks; this file only lists them.
// F3C: the order welcomes joyful and difficult seasons alike (no category is featured above the others); the first two
// prompts of each group are shown on the page, the rest in a disclosure, so put the most representative first.
// Live (2026-12-18): the groups are presented in three seasons (lifeSeasons, below): life's blessings, growing through
// everyday life, and finding hope. Two groups were added (virtue, rest) and nine topics written for circumstances no
// existing topic answered (content/topics/faith-and-life.ts). Two prompts were corrected: unwanted thoughts and low mood
// no longer lead to the pages on temptation and on spiritual discernment, but to a page written for them; "Prayer feels
// empty right now" leads to the page on dryness rather than the general page on how to pray. Every earlier prompt and
// every group id (the /life#life-<id> anchors) is kept.

export type LifePrompt = { prompt: string; slug: string };
export type LifeGroup = { id: string; title: string; description: string; prompts: LifePrompt[] };

export const lifeGroups: LifeGroup[] = [
  {
    id: "family",
    title: "Love, Family & Relationships",
    description: "Dating, marriage, children and friendship, including when loved ones disagree.",
    prompts: [
      { prompt: "I'm dating, engaged or getting married", slug: "love-dating-and-marriage" },
      { prompt: "We're expecting a baby", slug: "welcoming-a-child" },
      { prompt: "I want good friends", slug: "friendship" },
      { prompt: "What does marriage mean to God?", slug: "marriage-sacrament" },
      { prompt: "Our marriage is going through a hard time", slug: "love-dating-and-marriage" },
      { prompt: "How can I raise my children in faith?", slug: "raising-children-in-faith" },
      { prompt: "Should we baptize our baby?", slug: "infant-baptism" },
      { prompt: "I've been asked to be a godparent", slug: "sponsors-and-godparents" },
      { prompt: "My family is against my faith", slug: "telling-family" },
      { prompt: "I've been married before", slug: "married-before-ocia" },
    ],
  },
  {
    id: "purpose",
    title: "Purpose, Joy & Gratitude",
    description: "Why you are here, what your life is worth, and growing closer to Christ.",
    prompts: [
      { prompt: "I want to thank God for my blessings", slug: "thanking-god-for-blessings" },
      { prompt: "I don't know my purpose", slug: "why-did-god-create-us" },
      { prompt: "I've achieved something I worked hard for", slug: "money-success-and-generosity" },
      { prompt: "Does my life have value?", slug: "does-god-still-love-me" },
      { prompt: "I want to grow closer to Christ", slug: "daily-spiritual-life" },
      { prompt: "I don't know what God wants me to do", slug: "discovering-your-vocation" },
      { prompt: "How should I use what God has given me?", slug: "money-success-and-generosity" },
      { prompt: "I want to enjoy God's creation", slug: "rest-and-leisure" },
    ],
  },
  {
    id: "work",
    title: "Finances, Work & Provision",
    description: "Work, money, and worth, in good times and hard ones.",
    prompts: [
      { prompt: "I'm starting a new job", slug: "faith-at-work" },
      { prompt: "I'm struggling financially or lost my job", slug: "money-worries-and-job-loss" },
      { prompt: "My job is hard, or I want to change it", slug: "faith-at-work" },
      { prompt: "Is it wrong to want to be successful?", slug: "money-success-and-generosity" },
      { prompt: "Am I worth less if I'm out of work?", slug: "money-worries-and-job-loss" },
      { prompt: "What does the Church teach about work, wages, and the poor?", slug: "what-is-catholic-social-teaching" },
    ],
  },
  {
    id: "mercy",
    title: "Mercy & Forgiveness",
    description: "Guilt, coming back, and God's mercy that is always offered.",
    prompts: [
      { prompt: "Does God still love me?", slug: "does-god-still-love-me" },
      { prompt: "Someone hurt me and I can't forgive", slug: "forgiving-someone-who-hurt-you" },
      { prompt: "I need God's forgiveness", slug: "confession" },
      { prompt: "I'm nervous about going to Confession", slug: "how-to-go-to-confession" },
      { prompt: "I've been away from the Church for years", slug: "returning-to-the-church" },
    ],
  },
  {
    id: "virtue",
    title: "Virtue & Character",
    description: "Becoming the person God made you to be: wisdom, self-control, patience and love.",
    prompts: [
      { prompt: "I want to become a better person", slug: "virtues" },
      { prompt: "I have an important decision to make", slug: "discernment" },
      { prompt: "How can I help others?", slug: "works-of-mercy" },
      { prompt: "How do I know what is right?", slug: "how-catholics-decide-right-and-wrong" },
      { prompt: "I keep falling into the same faults", slug: "capital-sins" },
    ],
  },
  {
    id: "rest",
    title: "Rest, Care & Later Life",
    description: "Rest and leisure, caring for those who depend on you, and growing older with God.",
    prompts: [
      { prompt: "I never seem to rest", slug: "rest-and-leisure" },
      { prompt: "I'm retiring or growing older", slug: "growing-older" },
      { prompt: "I'm caring for an aging parent", slug: "growing-older" },
      { prompt: "Screens and busyness are taking over my life", slug: "rest-and-leisure" },
    ],
  },
  {
    id: "grief",
    title: "Death, Grief & Eternal Life",
    description: "When someone you love is dying or has died, and the questions death raises.",
    prompts: [
      { prompt: "I've lost someone I love", slug: "coping-with-grief" },
      { prompt: "What do Catholics do when someone dies?", slug: "catholic-funerals-and-grief" },
      { prompt: "Someone I love is seriously ill", slug: "anointing-of-the-sick" },
      { prompt: "Why did God allow this?", slug: "problem-of-evil" },
      { prompt: "Can I still pray for someone who has died?", slug: "purgatory" },
      { prompt: "Will I see my loved ones again?", slug: "heaven" },
      { prompt: "I'm afraid of dying", slug: "what-happens-when-we-die" },
    ],
  },
  {
    id: "emotions",
    title: "Emotions & Healing",
    description: "Feelings you did not choose, and how grace helps you respond to them.",
    prompts: [
      { prompt: "Is it wrong to feel angry, sad, or jealous?", slug: "are-my-feelings-sinful" },
      { prompt: "I feel alone", slug: "coping-with-loneliness" },
      { prompt: "I'm angry with God", slug: "unanswered-prayer" },
      { prompt: "Unwanted thoughts keep coming to me", slug: "unwanted-thoughts-and-low-mood" },
      { prompt: "I feel low and can't tell whether it's spiritual", slug: "unwanted-thoughts-and-low-mood" },
    ],
  },
  {
    id: "fear",
    title: "Fear, Anxiety & Trust",
    description: "Facing uncertainty, decisions, and fear with trust in God.",
    prompts: [
      { prompt: "I'm anxious about the future", slug: "trusting-god-when-anxious" },
      { prompt: "I have a big decision to make", slug: "discernment" },
      { prompt: "My faith feels uncertain", slug: "what-is-faith" },
      { prompt: "Evil and spiritual things frighten me", slug: "spiritual-warfare" },
    ],
  },
  {
    id: "suffering",
    title: "Suffering & Hardship",
    description: "Pain, illness, and the seasons when God seems silent.",
    prompts: [
      { prompt: "Why does God allow suffering?", slug: "problem-of-evil" },
      { prompt: "I don't feel close to God", slug: "feeling-far-from-god" },
      { prompt: "I'm seriously ill", slug: "anointing-of-the-sick" },
      { prompt: "Why hasn't God answered my prayers?", slug: "unanswered-prayer" },
      { prompt: "Things haven't turned out as I hoped", slug: "unanswered-prayer" },
      { prompt: "Prayer feels empty right now", slug: "feeling-far-from-god" },
    ],
  },
];

// Live (2026-12-18): the three seasons of the circumstance groups, as Live presents them. Presentation only: each group
// keeps its id, anchor and prompts. `art` names a verified work in content/art.ts (placement kind "live").
export type LifeSeason = { id: "blessings" | "growth" | "hope"; title: string; short: string; description: string; groups: string[] };
export const lifeSeasons: LifeSeason[] = [
  {
    id: "blessings",
    title: "Celebrating life's blessings",
    short: "Life's blessings",
    description: "Love, marriage, children, friendship and the good gifts of each day: thank God for them, and live them with him.",
    groups: ["family", "purpose"],
  },
  {
    id: "growth",
    title: "Growing through everyday life",
    short: "Personal growth",
    description: "Work and money, forgiveness, character, rest and later life: the ordinary places where God shapes us.",
    groups: ["work", "mercy", "virtue", "rest"],
  },
  {
    id: "hope",
    title: "Finding hope in difficult seasons",
    short: "Finding hope",
    description: "Grief, fear, illness, hard feelings and the times when God seems far away. You are not alone, and Christ is with you.",
    groups: ["grief", "emotions", "fear", "suffering"],
  },
];

// Live (2026-12-18): "Pray about this" on circumstance pages. Each topic's prayers were chosen for that topic, from the
// existing prayer pages, novenas and devotions; nothing here is a new prayer text. "next" adds a page in Learn, Defend
// or elsewhere where one genuinely continues the topic; every circumstance page also offers Today and Find a Parish.
// Every link is checked by check:navigation against the built pages.
export type LifeLink = { href: string; label: string };
// `note` (Spiritual Warfare Phase 2, 2026-12-18): one short line under "Pray about this" where the way of praying
// matters, drawn from what the topic page already teaches; never a prayer, a formula or a promise.
export type LifeGuidance = { pray: LifeLink[]; next?: LifeLink[]; note?: string };

const P = {
  gratitude: { href: "/prayer/seasons-of-life#gratitude", label: "Prayers of gratitude" },
  guidance: { href: "/prayer/seasons-of-life#guidance", label: "Prayers for guidance" },
  family: { href: "/prayer/seasons-of-life#family", label: "Prayers for family" },
  parent: { href: "/prayer/seasons-of-life#prayer-orig-parent", label: "A parent's prayer" },
  anxiety: { href: "/prayer/seasons-of-life#anxiety", label: "Prayers in anxiety" },
  hardship: { href: "/prayer/seasons-of-life#hardship", label: "Prayers in hardship" },
  illness: { href: "/prayer/seasons-of-life#illness", label: "Prayers in illness" },
  grief: { href: "/prayer/seasons-of-life#grief", label: "Prayers in grief" },
  loneliness: { href: "/prayer/seasons-of-life#loneliness", label: "Prayers in loneliness" },
  forgiveness: { href: "/prayer/seasons-of-life#forgiveness", label: "Prayers for forgiveness" },
  returning: { href: "/prayer/seasons-of-life#return", label: "Prayers for returning to God" },
  temptation: { href: "/prayer/seasons-of-life#temptation", label: "Prayers in temptation" },
  others: { href: "/prayer/seasons-of-life#others", label: "Prayers for others" },
  offering: { href: "/prayer/morning#offering", label: "The Morning Offering" },
  morning: { href: "/prayer/morning", label: "Morning prayer" },
  evening: { href: "/prayer/evening", label: "Evening prayer" },
  thanks: { href: "/prayer/evening#thanks", label: "Give thanks at the end of the day" },
  worries: { href: "/prayer/evening#worries", label: "Hand over your worries at night" },
  departed: { href: "/prayer/evening#departed", label: "Pray for those who have died" },
  work: { href: "/prayer/through-the-day#work", label: "Prayers at work" },
  decision: { href: "/prayer/through-the-day#prayer-orig-decision", label: "A prayer before a decision" },
  angelus: { href: "/prayer/marian#angelus", label: "The Angelus" },
  magnificat: { href: "/prayer/marian#prayer-magnificat", label: "The Magnificat, Mary's song of praise" },
  memorare: { href: "/prayer/essential-prayers#prayer-memorare", label: "The Memorare" },
  acts: { href: "/prayer/essential-prayers#acts", label: "Acts of faith, hope and love" },
  faith: { href: "/prayer/essential-prayers#prayer-act-of-faith", label: "An Act of Faith" },
  hope: { href: "/prayer/essential-prayers#prayer-act-of-hope", label: "An Act of Hope" },
  contrition: { href: "/prayer/essential-prayers#prayer-act-of-contrition", label: "An Act of Contrition" },
  holySpirit: { href: "/prayer/essential-prayers#prayer-come-holy-spirit", label: "Come, Holy Spirit" },
  graceMeals: { href: "/prayer/essential-prayers#prayer-grace-before-meals", label: "Grace before meals" },
  angel: { href: "/prayer/essential-prayers#prayer-angel-of-god", label: "Prayer to your Guardian Angel" },
  creed: { href: "/prayer/essential-prayers#prayer-apostles-creed", label: "The Apostles' Creed" },
  eternalRest: { href: "/prayer/essential-prayers#prayer-eternal-rest", label: "Eternal Rest" },
  michael: { href: "/prayer/essential-prayers#prayer-st-michael", label: "Prayer to St Michael" },
  ourFather: { href: "/prayer/essential-prayers#prayer-our-father", label: "The Our Father: “deliver us from evil”" },
  signOfCross: { href: "/prayer/essential-prayers#prayer-sign-of-the-cross", label: "The Sign of the Cross" },
  ourFatherWill: { href: "/prayer/essential-prayers#prayer-our-father", label: "The Our Father: “Thy will be done”" },
  protection: { href: "/prayer/spiritual-protection", label: "Prayers for spiritual protection" },
  learning: { href: "/prayer/learning-to-pray", label: "Learning to pray" },
  lectio: { href: "/prayer/scripture#lectio", label: "Pray with Scripture (lectio divina)" },
  rosary: { href: "/prayer/rosary", label: "The Rosary" },
  joyful: { href: "/prayer/rosary#mysteries-joyful", label: "The Joyful Mysteries of the Rosary" },
  luminous: { href: "/prayer/rosary#mysteries-luminous", label: "The Luminous Mysteries (the wedding at Cana)" },
  sorrowful: { href: "/prayer/rosary#mysteries-sorrowful", label: "The Sorrowful Mysteries of the Rosary" },
  glorious: { href: "/prayer/rosary#mysteries-glorious", label: "The Glorious Mysteries of the Rosary" },
  mercy: { href: "/prayer/divine-mercy", label: "The Divine Mercy Chaplet" },
  stations: { href: "/prayer/stations-of-the-cross", label: "The Stations of the Cross" },
  examination: { href: "/examination-of-conscience", label: "Examination of conscience" },
  joseph: { href: "/novenas-and-devotions#novena-st-joseph", label: "Novena to St Joseph" },
  jude: { href: "/novenas-and-devotions#novena-st-jude", label: "Novena to St Jude" },
  monica: { href: "/novenas-and-devotions#novena-st-monica", label: "Novena to St Monica" },
  spiritNovena: { href: "/novenas-and-devotions#novena-holy-spirit", label: "Novena to the Holy Spirit" },
  holySouls: { href: "/novenas-and-devotions#devotion-holy-souls", label: "Devotion to the Holy Souls" },
  adoration: { href: "/novenas-and-devotions#devotion-adoration", label: "Eucharistic adoration" },
} satisfies Record<string, LifeLink>;

const L = {
  virtues: { href: "/topic/virtues", label: "What are the virtues?" },
  cst: { href: "/topic/what-is-catholic-social-teaching", label: "What is Catholic social teaching?" },
  marriage: { href: "/topic/marriage-sacrament", label: "Marriage as a sacrament" },
  baptism: { href: "/topic/infant-baptism", label: "Why Catholics baptize babies" },
  heaven: { href: "/topic/heaven", label: "What is heaven?" },
  start: { href: "/start", label: "New to the Catholic faith? Start here" },
  mass: { href: "/topic/what-happens-at-mass", label: "What happens at Mass" },
  confession: { href: "/topic/how-to-go-to-confession", label: "How to go to Confession" },
  sunday: { href: "/topic/why-go-to-mass-on-sunday", label: "Why Catholics go to Mass on Sunday" },
  journeys: { href: "/spiritual-journeys", label: "Spiritual journeys through the Church's year" },
  warfare: { href: "/category/spiritual-warfare", label: "Spiritual Warfare" },
  parish: { href: "/topic/serving-in-your-parish", label: "Serving in your parish" },
  grace: { href: "/topic/what-is-grace", label: "What is grace? God's own life in us" },
  trust: { href: "/topic/trusting-god-when-anxious", label: "Trusting God when you are anxious" },
  daily: { href: "/topic/daily-spiritual-life", label: "Build a simple daily spiritual life" },
  suffering: { href: "/topic/problem-of-evil", label: "Why does God allow suffering?" },
  examination: { href: "/examination-of-conscience", label: "Examination of conscience" },
} satisfies Record<string, LifeLink>;

export const lifeGuidance: Record<string, LifeGuidance> = {
  // Life's blessings
  "love-dating-and-marriage": { pray: [P.family, P.luminous, P.guidance], next: [L.marriage] },
  "welcoming-a-child": { pray: [P.parent, P.joyful, P.angel], next: [L.baptism] },
  friendship: { pray: [P.others, P.loneliness], next: [L.parish] },
  "marriage-sacrament": { pray: [P.family, P.luminous] },
  "raising-children-in-faith": { pray: [P.parent, P.family, P.graceMeals, P.angel] },
  "infant-baptism": { pray: [P.parent, P.angel], next: [{ href: "/topic/sponsors-and-godparents", label: "Choosing godparents" }] },
  "sponsors-and-godparents": { pray: [P.others, P.family], next: [L.baptism] },
  "telling-family": { pray: [P.family, P.monica] },
  "married-before-ocia": { pray: [P.guidance, P.family], next: [L.start] },
  "thanking-god-for-blessings": { pray: [P.gratitude, P.thanks, P.magnificat, P.graceMeals] },
  "why-did-god-create-us": { pray: [P.offering, P.holySpirit, P.guidance], next: [{ href: "/learn", label: "Learn the Faith" }] },
  "money-success-and-generosity": { pray: [P.gratitude, P.offering, P.work], next: [L.cst] },
  "does-god-still-love-me": { pray: [P.mercy, P.hope, P.memorare], next: [L.confession] },
  "daily-spiritual-life": { pray: [P.morning, P.evening, P.learning], next: [L.journeys] },
  "discovering-your-vocation": { pray: [P.guidance, P.holySpirit, P.spiritNovena] },
  "rest-and-leisure": { pray: [P.evening, P.angelus, P.gratitude, P.lectio], next: [L.sunday] },
  // Growing through everyday life
  "faith-at-work": { pray: [P.work, P.offering, P.decision, P.joseph], next: [L.cst] },
  "money-worries-and-job-loss": { pray: [P.hardship, P.work, P.joseph] },
  "what-is-catholic-social-teaching": { pray: [P.others, P.offering], next: [{ href: "/topic/works-of-mercy", label: "How can I help others?" }] },
  "forgiving-someone-who-hurt-you": { pray: [P.forgiveness, P.mercy], next: [L.confession] },
  confession: { pray: [P.examination, P.contrition, P.mercy] },
  "how-to-go-to-confession": { pray: [P.examination, P.contrition] },
  "returning-to-the-church": { pray: [P.returning, P.contrition, P.mercy], next: [L.mass, L.start] },
  virtues: { pray: [P.acts, P.offering, P.holySpirit], next: [{ href: "/topic/capital-sins", label: "The seven deadly sins and their remedies" }] },
  discernment: { pray: [P.guidance, P.decision, P.holySpirit, P.spiritNovena] },
  "works-of-mercy": { pray: [P.others, P.offering, P.mercy], next: [L.cst, L.parish] },
  "how-catholics-decide-right-and-wrong": { pray: [P.holySpirit, P.guidance], next: [L.virtues] },
  "capital-sins": { pray: [P.examination, P.temptation, P.contrition], next: [L.virtues] },
  "growing-older": { pray: [P.rosary, P.illness, P.others, P.hope], next: [{ href: "/topic/anointing-of-the-sick", label: "The Anointing of the Sick" }] },
  // Finding hope in difficult seasons
  "coping-with-grief": { pray: [P.grief, P.eternalRest, P.holySouls, P.sorrowful], next: [L.heaven] },
  "catholic-funerals-and-grief": { pray: [P.grief, P.eternalRest, P.departed] },
  "anointing-of-the-sick": { pray: [P.illness, P.memorare, P.mercy] },
  "problem-of-evil": { pray: [P.hardship, P.stations, P.sorrowful] },
  purgatory: { pray: [P.eternalRest, P.holySouls, P.departed] },
  heaven: { pray: [P.glorious, P.eternalRest, P.hope] },
  "what-happens-when-we-die": { pray: [P.hope, P.glorious, P.eternalRest], next: [L.heaven] },
  "are-my-feelings-sinful": { pray: [P.anxiety, P.worries], next: [L.virtues] },
  "coping-with-loneliness": { pray: [P.loneliness, P.memorare, P.adoration], next: [{ href: "/topic/friendship", label: "How do I find and keep good friends?" }] },
  "unanswered-prayer": { pray: [P.hardship, P.jude, P.memorare] },
  "unwanted-thoughts-and-low-mood": { pray: [P.anxiety, P.worries, P.mercy, P.memorare] },
  "trusting-god-when-anxious": { pray: [P.anxiety, P.worries, P.mercy] },
  "what-is-faith": { pray: [P.faith, P.creed, P.learning], next: [{ href: "/apologetics", label: "Defend the Faith: why it is reasonable to believe" }] },
  "spiritual-warfare": { pray: [P.michael, P.protection], next: [L.warfare] },
  "feeling-far-from-god": { pray: [P.learning, P.returning, P.acts, P.lectio], next: [L.journeys] },
  temptation: { pray: [P.temptation, P.michael, P.examination], next: [L.warfare] },
  // Spiritual Warfare (Phase 2, 2026-12-18): the five pages that had no prayer. Existing prayers and pages only; the
  // notes repeat what each page already teaches. Continue growing also adds Today and Find a Parish (a priest to talk
  // with) on every page.
  angels: {
    pray: [P.angel, P.michael, P.gratitude],
    note: "Angels are spirits who serve God, sent to help those who will inherit salvation (Hebrews 1:14). We ask their help, and we thank God for his care.",
    next: [{ href: "/topic/mass-in-scripture#heavens-worship", label: "At Mass we join the angels' worship" }, L.daily],
  },
  "satan-and-demons": {
    pray: [P.ourFather, P.mercy, P.protection],
    note: "The Christian focus is not the devil but Christ, who has already won the victory. These prayers turn to him in trust.",
    next: [L.grace, L.confession],
  },
  sacramentals: {
    pray: [P.signOfCross, P.rosary, P.faith],
    note: "Sacramentals do not give grace as the sacraments do; by the Church's prayer they prepare us to receive it (CCC 1670). Pray with faith, not as a formula (CCC 2111).",
    next: [L.mass, L.grace],
  },
  "occult-practices": { pray: [P.contrition, P.ourFather, P.hope], next: [L.confession, L.trust] },
  // Phase 5B (2026-12-18): the two new Learn topics. Divine providence: the Our Father's surrender to the Father's will,
  // hope, and thanksgiving for his care. Repentance: contrition, returning to God, and trust in his mercy.
  "divine-providence": { pray: [P.ourFatherWill, P.hope, P.gratitude], next: [L.trust, L.suffering] },
  "repentance-and-conversion": { pray: [P.contrition, P.returning, P.mercy], next: [L.confession, L.examination] },
  "exorcism-and-deliverance": {
    pray: [P.ourFather, P.mercy, P.protection],
    note: "Ordinary prayer for protection, such as the Our Father, is for everyone. It is not an exorcism: it does not involve speaking to, commanding or identifying spirits, and it is prayed with trust, not as a formula (CCC 2111).",
    next: [{ href: "/topic/unwanted-thoughts-and-low-mood", label: "Unwanted thoughts, scrupulosity and low mood: medical and pastoral help" }, L.trust],
  },
  "how-to-pray": { pray: [P.learning, P.morning, P.lectio] },
};
