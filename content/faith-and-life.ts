// Faith & Life: the existing topics, reached through what people are living through.
// Each prompt is worded to match what its topic actually answers. A concern with no topic
// that meaningfully answers it is left out until one is written (see docs/faith-and-life-plan.md).
// Phases 2 and 3 (2026-11-26) added the twelve Faith & Life topics; the rest are existing topics.
// Topics keep their own category, URL, and bookmarks; this file only lists them.
// F3C: the order welcomes joyful and difficult seasons alike (no category is featured above the others); the first two
// prompts of each group are shown on the page, the rest in a disclosure, so put the most representative first.

export type LifePrompt = { prompt: string; slug: string };
export type LifeGroup = { id: string; title: string; description: string; prompts: LifePrompt[] };

export const lifeGroups: LifeGroup[] = [
  {
    id: "purpose",
    title: "Purpose, Joy & Gratitude",
    description: "Why you are here, what your life is worth, and growing closer to Christ.",
    prompts: [
      { prompt: "I want to thank God for my blessings", slug: "thanking-god-for-blessings" },
      { prompt: "I don't know my purpose", slug: "why-did-god-create-us" },
      { prompt: "Does my life have value?", slug: "does-god-still-love-me" },
      { prompt: "I want to grow closer to Christ", slug: "daily-spiritual-life" },
      { prompt: "I don't know what God wants me to do", slug: "discovering-your-vocation" },
      { prompt: "How should I use what God has given me?", slug: "money-success-and-generosity" },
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
      { prompt: "Unwanted thoughts keep coming to me", slug: "temptation" },
      { prompt: "I feel low and can't tell whether it's spiritual", slug: "discernment" },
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
    id: "suffering",
    title: "Suffering & Hardship",
    description: "Pain, illness, and the seasons when God seems silent.",
    prompts: [
      { prompt: "Why does God allow suffering?", slug: "problem-of-evil" },
      { prompt: "I'm seriously ill", slug: "anointing-of-the-sick" },
      { prompt: "Why hasn't God answered my prayers?", slug: "unanswered-prayer" },
      { prompt: "Prayer feels empty right now", slug: "how-to-pray" },
    ],
  },
  {
    id: "family",
    title: "Love, Family & Relationships",
    description: "Marriage, children, and family, including when loved ones disagree.",
    prompts: [
      { prompt: "My family is against my faith", slug: "telling-family" },
      { prompt: "What does marriage mean to God?", slug: "marriage-sacrament" },
      { prompt: "I've been married before", slug: "married-before-ocia" },
      { prompt: "Should we baptize our baby?", slug: "infant-baptism" },
      { prompt: "How can I raise my children in faith?", slug: "raising-children-in-faith" },
    ],
  },
  {
    id: "work",
    title: "Finances, Work & Provision",
    description: "Work, money, and worth, in good times and hard ones.",
    prompts: [
      { prompt: "I'm struggling financially or lost my job", slug: "money-worries-and-job-loss" },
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
];
