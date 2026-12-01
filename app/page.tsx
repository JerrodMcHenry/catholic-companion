import { SearchHandoffForm } from "@/components/search-handoff-form";
import Link from "next/link";
import { GuideCard, SectionTitle } from "@/components/cards";
import { QuestionGrid, type Question } from "@/components/question-grid";
import { TodayCard } from "@/components/today-card";
import { OpenOnHash } from "@/components/open-on-hash";
import { cite, commonArguments, getTopic, lifeGroups, resourcesFor } from "@/content";
import { bible, ccc } from "@/content/topics/refs";

// Life's greatest questions: a real answer when opened, with the sources and the topics that explain more.
// Scripture is explained in our own words (links go to the NABRE on the USCCB site); the opening verse is quoted
// from the public-domain Douay-Rheims. Catechism quotations follow the USCCB guidelines (notice in the footer).
// Watch & Learn: registry ids, in reading order (an introduction for newcomers first, deeper explanations last).
const questions: (Omit<Question, "deeper" | "answer" | "watch"> & { answer: string[]; deeper: string[]; watch: string[] })[] = [
  {
    id: "god",
    question: "Does God exist, and does he love me?",
    answer: [
      "The Church teaches that human reason, reflecting on the world and on our own longing for truth and goodness, can come to know with certainty that God exists (CCC 31–36). God has also revealed himself, and revelation tells us what reason alone could not: that God is love (1 John 4:8).",
      "He created you freely, “in a plan of sheer goodness,” to share his own life (CCC 1). His love is not something you earn: it came first, when Christ died for us while we were still sinners (Romans 5:8).",
    ],
    scripture: [{ label: "John 3:16–17", url: bible("john/3") }, { label: "Romans 5:8", url: bible("romans/5") }, { label: "1 John 4:8–19", url: bible("1john/4") }],
    catechism: [{ label: "1", url: ccc("__P2") }, { label: "27", url: ccc("__P9") }, { label: "31–35", url: ccc("__PA") }, { label: "36–38", url: ccc("__PB") }, { label: "218–221", url: ccc("__P16") }],
    deeper: ["does-god-exist", "who-is-god", "what-do-catholics-believe"],
    watch: ["video-barron-why-believe-in-god", "video-schmitz-why-god-loves-you", "video-ascension-prove-god-exists", "video-ti-five-ways"],
  },
  {
    id: "purpose",
    question: "Why am I here?",
    answer: [
      "God created you in his image, out of love, to know him, to love him, and to share his life forever (CCC 1, 356–357). “The desire for God is written in the human heart, because man is created by God and for God” (CCC 27).",
      "Your dignity comes from being made in God's image, not from wealth, success, or anyone's approval (CCC 357, 1700). Jesus sums up how to live: love God with all your heart, and love your neighbor as yourself (Matthew 22:37–39).",
    ],
    scripture: [{ label: "Genesis 1:26–27", url: bible("genesis/1") }, { label: "Matthew 22:37–39", url: bible("matthew/22") }],
    catechism: [{ label: "1", url: ccc("__P2") }, { label: "27", url: ccc("__P9") }, { label: "355–357", url: ccc("__P1B") }, { label: "1700", url: ccc("__P5F") }, { label: "1721", url: ccc("__P5K") }],
    deeper: ["why-did-god-create-us", "human-life-dignity", "salvation-history"],
    watch: ["video-ascension-whats-the-point", "video-barron-meaningful-life", "video-ciy-1-know-and-love-god", "video-ti-virtue-happiness"],
  },
  {
    id: "jesus",
    question: "Who is Jesus Christ?",
    answer: [
      "Jesus Christ is the eternal Son of God who became man: truly God and truly human (CCC 464–469; John 1:1, 14).",
      "He came to reveal the Father, to save us from sin, and to reconcile us with God through his death and resurrection (CCC 456–460; Romans 5:8–11). He called himself the way, the truth, and the life (John 14:6).",
    ],
    scripture: [{ label: "John 1:1–14", url: bible("john/1") }, { label: "John 14:6", url: bible("john/14") }, { label: "Romans 5:8–11", url: bible("romans/5") }],
    catechism: [{ label: "422–429", url: ccc("__P1D") }, { label: "456–469", url: ccc("__P1J") }],
    deeper: ["who-is-jesus", "divinity-of-jesus", "why-did-jesus-die", "resurrection"],
    watch: ["video-schmitz-which-jesus", "video-barron-who-jesus-truly-is", "video-schmitz-why-incarnation", "video-barron-resurrection", "video-pitre-did-jesus-claim-god"],
  },
  {
    id: "suffering",
    question: "Why is there suffering?",
    answer: [
      "God is good and is in no way the cause of moral evil. He permits it because he respects our freedom, and he can bring good out of it without making evil good (CCC 311–312). We live in a world wounded by sin, where suffering and death are real (CCC 400).",
      "The Church does not claim that every tragedy has a reason we can see, and suffering is not a sign of weak faith. In Jesus, God entered our suffering, and his resurrection gives hope: he is the resurrection and the life (John 11:25).",
    ],
    scripture: [{ label: "Romans 8:18–28", url: bible("romans/8") }, { label: "John 11:25–26", url: bible("john/11") }],
    catechism: [{ label: "309–314", url: ccc("__P19") }, { label: "385–412", url: ccc("__P1C") }],
    deeper: ["problem-of-evil", "catholic-funerals-and-grief"],
    // Recordings held until watched in full and given pastoral review (docs/multimedia-coverage-audit.md).
    watch: [],
  },
  {
    id: "saved",
    question: "How are we saved?",
    answer: [
      "Salvation is God's free gift of grace through Jesus Christ; no one can earn it (Ephesians 2:8–10; CCC 1996, 2010). We respond to his grace by faith, repentance, and Baptism (John 3:5; Romans 6:3–4), and by a life of love, since faith that does not act in love is dead (James 2:26).",
      "Christ gave his Church the sacraments to bring us his grace, and we pray for the grace to remain faithful to the end (CCC 1987–1992, 2016).",
    ],
    scripture: [{ label: "Ephesians 2:8–10", url: bible("ephesians/2") }, { label: "John 3:5", url: bible("john/3") }, { label: "Romans 6:3–4", url: bible("romans/6") }, { label: "James 2:14–26", url: bible("james/2") }],
    catechism: [{ label: "1987–1995", url: ccc("__P6Y") }, { label: "1996–2005", url: ccc("__P6Z") }, { label: "2006–2011", url: ccc("__P70") }, { label: "2012–2016", url: ccc("__P71") }],
    deeper: ["how-are-we-saved", "faith-and-works", "baptism"],
    watch: ["video-akin-have-you-been-saved", "video-schmitz-faith-vs-works", "video-barron-faith-alone", "video-ti-grace-justification"],
  },
  {
    id: "death",
    question: "What happens when I die?",
    answer: [
      "Death is not the end. Each person meets Christ in judgment at death (CCC 1021–1022; Hebrews 9:27). Those who die in God's grace go to heaven, at once or after purification in purgatory; those who freely and finally refuse God's love separate themselves from him in hell (CCC 1023–1037).",
      "At the end of time the dead will rise, Christ will judge all, and God will make all things new (CCC 988–1004, 1038–1050; Revelation 21:1–4). Our hope is eternal life with God: Jesus promised to prepare a place for us in his Father's house (John 14:2).",
    ],
    scripture: [{ label: "John 11:25–26", url: bible("john/11") }, { label: "John 14:1–3", url: bible("john/14") }, { label: "Hebrews 9:27", url: bible("hebrews/9") }, { label: "Revelation 21:1–4", url: bible("revelation/21") }],
    catechism: [{ label: "988–991", url: ccc("__P2G") }, { label: "992–1004", url: ccc("__P2H") }, { label: "1021–1022", url: ccc("__P2L") }, { label: "1023–1029", url: ccc("__P2M") }, { label: "1033–1037", url: ccc("__P2O") }, { label: "1038–1041", url: ccc("__P2P") }],
    deeper: ["what-happens-when-we-die", "heaven", "purgatory", "hell"],
    // Recordings held until watched in full and given pastoral review (docs/multimedia-coverage-audit.md).
    watch: [],
  },
  {
    id: "closer",
    question: "How can I grow closer to God?",
    answer: [
      "God takes the first step: “prayer is the encounter of God's thirst with ours” (CCC 2560). Start where you are: pray a few minutes each day, read a Gospel, turn away from sin, and love the people around you. As you are ready, take part in the Church's life and sacraments (Acts 2:42).",
      "You do not need to understand everything before you begin. Jesus invites everyone who is weary and weighed down to come to him and find rest (Matthew 11:28).",
    ],
    scripture: [{ label: "John 15:1–11", url: bible("john/15") }, { label: "Matthew 11:28–30", url: bible("matthew/11") }, { label: "Acts 2:42", url: bible("acts/2") }],
    catechism: [{ label: "2558–2565", url: ccc("__P8Z") }, { label: "1812–1829", url: ccc("__P66") }, { label: "2012–2016", url: ccc("__P71") }],
    deeper: ["how-to-pray", "virtues", "how-to-become-catholic", "how-to-go-to-confession"],
    watch: ["video-schmitz-prayer-beginners", "video-barron-on-prayer", "video-pine-virtues", "video-ascension-need-confession"],
  },
  {
    id: "truth",
    question: "What is truth?",
    answer: [
      "Truth is what is actually so: a thought or a statement is true when it matches reality. Catholics hold that truth is objective, not merely personal opinion, and that human beings can really come to know it through reason and experience, and more fully through what God has revealed (CCC 2467, 31–36).",
      "Faith and reason do not compete: the same God is the source of both, so truth cannot contradict truth (CCC 159). Christians believe that truth is finally a person: Jesus called himself the truth and said he came to bear witness to it (John 14:6; John 18:37). Anyone can investigate these claims honestly.",
    ],
    scripture: [{ label: "John 14:1–7", url: bible("john/14") }, { label: "John 18:33–38", url: bible("john/18") }],
    catechism: [{ label: "31–35", url: ccc("__PA") }, { label: "156–160", url: ccc("__PX") }, { label: "2465–2470", url: ccc("__P8I") }],
    deeper: ["what-is-truth", "what-is-faith", "does-god-exist"],
    watch: ["video-schmitz-real-truth", "video-horn-moral-relativism", "video-ti-non-contradiction", "video-ti-what-is-truth"],
  },
];

// F3D: the homepage states the app's purposes in order. Your Journey (learning paths, with Journey to Catholicism &
// OCIA first), the Daily Catholic Companion, Understand & Defend Your Faith, Faith & Life, Life's Greatest Questions
// and Find a Parish. Every card leads straight to an existing page.
const icons = {
  journey: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  learn: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" />,
  question: <path d="M3.5 4.5h11v8H8l-4.5 3.5zM14.5 8.5h6v8.5L17 14.5h-5V12.5" />,
  bible: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  studies: <path d="M4 4h4v16H4zM10 4h4v16h-4zM15.6 4.8l3.8-1 3.4 15.4-3.8 1z" />,
  heart: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  parish: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
};

// Your Journey in the Catholic Faith: the learning paths, each with its own purpose.
const paths = [
  { href: "/learn/foundations", title: "Catholic Foundations", description: "Ten short units in order: what Catholics believe, and how they worship, pray and live.", icon: icons.learn },
  { href: "/apologetics", title: "Catholic Apologetics", description: "Common questions and objections, answered from Scripture, Tradition, history and reason.", icon: icons.question },
  { href: "/learn/studies", title: "Advanced Catholic Studies", description: "College-level philosophy and theology, lesson by lesson.", icon: icons.studies },
  { href: "/bible-study", title: "Liturgical Bible Study", description: "Prepare for Sunday by studying its readings during the week.", icon: icons.bible },
];

// Understand & Defend Your Faith: six existing apologetics pages, one for each area people most often ask about.
const defend = [
  { slug: "sola-scriptura", area: "Scripture and Tradition" },
  { slug: "why-honor-mary", area: "Mary and the saints" },
  { slug: "faith-and-works", area: "Salvation" },
  { slug: "why-confess-to-a-priest", area: "Confession" },
  { slug: "apostolic-succession", area: "Church authority" },
  { slug: "real-presence", area: "The Eucharist" },
];
const objectionCount = commonArguments.reduce((n, g) => n + g.items.length, 0);

const lineIcon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export default function HomePage() {
  const grid = questions.map((q) => ({
    ...q,
    answer: q.answer.map(cite),
    deeper: q.deeper.map((slug) => ({ href: `/topic/${slug}`, title: getTopic(slug)!.question })),
    watch: q.watch.map((id) => {
      const [r] = resourcesFor([id]);
      if (r?.type !== "video" && r?.type !== "podcast") throw new Error(`Content error: question "${q.id}" lists "${id}", which is not a recording`);
      return r;
    }),
  }));
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="type-display text-ink">Discover the Catholic Faith</h1>
        <p className="type-lead mx-auto mt-4 max-w-2xl text-ink">
          You are loved by God, created with purpose, and invited into eternal life with him through Jesus Christ.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft sm:text-lg">
          Discover what Catholics believe, why they believe it, and how to live the faith.
        </p>
        <figure className="mx-auto mt-5 max-w-xl">
          <blockquote className="type-scripture text-accent">
            “Let us therefore love God, because God first hath loved us.”
          </blockquote>
          <figcaption className="text-base text-ink-soft">
            <a href={bible("1john/4")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-accent">
              1 John 4:19 (Douay-Rheims)
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </figcaption>
        </figure>

        {/* A real search field: type here, press Enter, and land on the results. */}
        <SearchHandoffForm prefetch={false} role="search" aria-label="Search Catholic Companion" className="relative mx-auto mt-4 max-w-xl">
          <label htmlFor="home-search" className="sr-only">
            Search Catholic Companion
          </label>
          <svg {...lineIcon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
            <circle cx="11" cy="11" r="7" />
            <path d="m20.5 20.5-4.5-4.5" />
          </svg>
          <input
            id="home-search"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder="Search a question or topic"
            className="min-h-15 w-full rounded-2xl border border-line bg-card pr-16 pl-13 text-lg sm:pr-28 text-ink shadow-sm transition-colors placeholder:text-ink-soft hover:border-gold focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="absolute top-1/2 right-2 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:px-5"
          >
            <svg {...lineIcon} strokeWidth={2.2} className="size-5 sm:hidden">
              <circle cx="11" cy="11" r="7" />
              <path d="m20.5 20.5-4.5-4.5" />
            </svg>
            <span className="sr-only sm:not-sr-only">Search</span>
          </button>
        </SearchHandoffForm>
      </section>

      <section aria-labelledby="journey">
        <SectionTitle id="journey">Your Journey in the Catholic Faith</SectionTitle>
        <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">
          Whether you&rsquo;re exploring Catholicism, preparing to enter the Church, or seeking to deepen your understanding of
          the faith, find guidance for every step of your journey.
        </p>
        <GuideCard
          href="/start"
          title="Journey to Catholicism & OCIA"
          description="Considering becoming Catholic, or preparing in OCIA? Practical steps, a companion for your parish sessions, and what comes after."
          icon={icons.journey}
          feature
          links={[
            { href: "/start#ocia", label: "OCIA companion" },
            { href: "/start#considering", label: "Considering becoming Catholic" },
          ]}
        />
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {paths.map((d) => (
            <li key={d.href}>
              <GuideCard {...d} />
            </li>
          ))}
        </ul>
      </section>

      {/* The Daily Catholic Companion (formerly Today with Christ): a compact card; the hero and search never wait for it. */}
      <TodayCard />

      <section aria-labelledby="defend">
        <SectionTitle id="defend">Understand &amp; Defend Your Faith</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {defend.map(({ slug, area }) => (
            <li key={slug}>
              <GuideCard href={`/topic/${slug}`} title={getTopic(slug)!.question} description={area} icon={icons.question} />
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/apologetics#arguments" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
            All {objectionCount} common questions and objections
          </Link>
        </p>
      </section>

      <section aria-labelledby="seasons">
        <SectionTitle id="seasons">Faith Through Every Season of Life</SectionTitle>
        <GuideCard
          href="/life"
          title="What’s on your heart?"
          description="God's love, mercy and hope in joy and in sorrow: comfort, guidance and gratitude for whatever you are living through."
          icon={icons.heart}
          links={lifeGroups.map((g) => ({ href: `/life#life-${g.id}`, label: g.title }))}
        />
      </section>

      {/* All eight questions and their answers, in one disclosure (F3D); a link to an answer opens it. */}
      <section aria-labelledby="questions">
        <OpenOnHash />
        <details className="group rounded-2xl border border-line bg-card">
          <summary className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl p-4 hover:bg-tint sm:gap-4 sm:p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
              <svg {...lineIcon} className="size-6">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.5M12 16.5h.01" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <h2 id="questions" className="type-h3 text-ink">Life&rsquo;s Greatest Questions</h2>
              <span className="block text-base leading-snug text-ink-soft">God, purpose, Jesus, suffering, salvation, death and truth: eight short answers.</span>
            </span>
            <svg {...lineIcon} strokeWidth={2} className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-90">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </summary>
          <div className="px-3 pb-4 sm:px-5 sm:pb-5">
            <QuestionGrid questions={grid} />
          </div>
        </details>
      </section>

      <GuideCard href="/find-a-parish" title="Find a Parish" description="Catholic churches near you, for Mass, Confession and OCIA." icon={icons.parish} level={2} />
    </div>
  );
}
