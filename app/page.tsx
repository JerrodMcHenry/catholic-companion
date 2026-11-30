import Link from "next/link";
import Form from "next/form";
import { GuideCard, SectionTitle } from "@/components/cards";
import { QuestionGrid, type Question } from "@/components/question-grid";
import { TodayCard } from "@/components/today-card";
import { cite, getTopic, resourcesFor } from "@/content";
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

// The four destinations, offered once below the questions. The pages themselves hold the detail.
const destinations = [
  {
    href: "/explore",
    title: "Discover",
    description: "Understand what Catholics believe and why.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </>
    ),
  },
  {
    href: "/life",
    title: "Faith & Life",
    description: "Find hope and guidance for whatever you are going through.",
    icon: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  },
  {
    href: "/live",
    title: "Live the Faith",
    description: "Learn to practice your faith and grow closer to God.",
    icon: <path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M4 21h16M10 21v-4.5a2 2 0 0 1 4 0V21" />,
  },
  {
    href: "/category/spiritual-warfare",
    title: "Spiritual Warfare",
    description: "Resist temptation and grow stronger in Christ.",
    icon: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
    feature: true,
  },
];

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
        <Form action="/search" prefetch={false} role="search" aria-label="Search Catholic Companion" className="relative mx-auto mt-4 max-w-xl">
          <label htmlFor="home-search" className="sr-only">
            Search Catholic Companion
          </label>
          <svg {...lineIcon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
            <circle cx="11" cy="11" r="7" />
            <path d="m20.5 20.5-4.5-4.5" />
          </svg>
          <input
            id="home-search"
            name="q"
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
        </Form>
      </section>

      {/* Today with Christ: a compact card; the hero and search above never wait for it. */}
      <TodayCard />

      <section aria-labelledby="questions">
        <SectionTitle id="questions">Life&rsquo;s Greatest Questions</SectionTitle>
        <QuestionGrid questions={grid} />
      </section>

      <section aria-labelledby="explore-faith">
        <SectionTitle id="explore-faith">Explore the Faith</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {destinations.map((d) => (
            <li key={d.href}>
              <GuideCard {...d} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center">
          <Link href="/find-a-parish" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
            Looking for a Catholic church? Find a parish near you
          </Link>
        </p>
      </section>
    </div>
  );
}
