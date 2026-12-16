import type { Metadata } from "next";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import Link from "next/link";
import { BackLink, GuideCard, SectionTitle } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { getTopic, lifeGroups } from "@/content";

export const metadata: Metadata = {
  title: "Faith Through Every Season of Life",
  description: "Whatever you're experiencing, discover God's love, wisdom, and hope: grief, hardship, emotions, family, work, mercy, and purpose.",
};

// Faith & Life: existing topics reached through what people are living through (content/faith-and-life.ts).
// Nothing here is new teaching; every prompt opens a topic that answers it.

const line = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// One line icon per category (24×24, drawn in the accent colour like the rest of the site).
const icons: Record<string, React.ReactNode> = {
  purpose: <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />,
  emotions: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  fear: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v13M8.5 10.5h7M5 14a7 7 0 0 0 14 0" />
    </>
  ),
  grief: <path d="M12 2.5v4M10 4.5h4M7 21v-8.5a5 5 0 0 1 10 0V21M5 21h14" />,
  suffering: <path d="M12 3v18M7.5 8h9M8 21h8" />,
  family: (
    <>
      <circle cx="8" cy="7.5" r="2.5" />
      <circle cx="16" cy="7.5" r="2.5" />
      <path d="M3.5 19v-1.5a4.5 4.5 0 0 1 9 0V19M11.5 19v-1.5a4.5 4.5 0 0 1 9 0V19" />
    </>
  ),
  work: <path d="M4 8.5h16v10.5H4zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M4 13h16" />,
  mercy: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7M12 9.5v5M9.5 12h5" />,
};

// Prayer and spiritual support (F3C): existing pages, offered as next steps.
const support = [
  {
    href: "/prayer/seasons-of-life",
    title: "Prayers for every season of life",
    description: "For grief, anxiety, hardship, illness, family, forgiveness and gratitude.",
    icon: <path d="M12 3c1.5 2 2.5 3.3 2.5 4.8a2.5 2.5 0 0 1-5 0C9.5 6.3 10.5 5 12 3zM9.5 11h5v10h-5zM7 21h10" />,
  },
  {
    href: "/novenas-and-devotions#life",
    title: "Novenas and devotions for life's circumstances",
    description: "Nine days of prayer, and devotions the Church has loved, for a particular need.",
    icon: (
      <>
        <circle cx="12" cy="8" r="5" strokeDasharray="1.5 2.2" />
        <path d="M12 13v3M10 18h4M12 16v5" />
      </>
    ),
  },
  {
    href: "/start#growth",
    title: "New to the faith",
    description: "In OCIA or newly received: temptation, doubt, dryness and perseverance, for people becoming Catholic.",
    icon: <path d="M12 3v18M7 8h10" />,
  },
  {
    href: "/spiritual-journeys",
    title: "Spiritual journeys",
    description: "Walk through the Church's seasons with God, a short step each day.",
    icon: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  },
  {
    href: "/find-a-parish",
    title: "A priest and a parish near you",
    description: "For the sacraments, counsel and a community. A priest can listen, pray with you and help you find further support.",
    icon: (
      <>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.3" />
      </>
    ),
  },
];

/** A group's questions as rows: the prompt, and a chevron. The full topic question is the link's title. */
function Prompts({ prompts }: { prompts: { prompt: string; slug: string }[] }) {
  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {prompts.map((p) => (
        <li key={p.prompt}>
          <Link href={`/topic/${p.slug}`} title={getTopic(p.slug)!.question} className="flex min-h-12 items-center gap-3 py-2 text-ink transition-colors hover:text-accent">
            <span className="flex-1">{p.prompt}</span>
            <svg {...line} strokeWidth={2} className="size-5 shrink-0 text-gold-ink"><path d="m9 6 6 6-6 6" /></svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LifePage() {
  return (
    <div className="mx-auto max-w-5xl">
      {/* NE1: part of Live the Faith (the "Life" tab before). */}
      <BackLink href="/live" label="Live the Faith" />
      <h1 className="type-h1 mt-4 text-ink">Faith Through Every Season of Life</h1>
      <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">Whatever you&rsquo;re experiencing, discover God&rsquo;s love, wisdom, and hope.</p>

      <SearchHandoffForm role="search" aria-label="Search Catholic Companion" className="relative mt-6 max-w-2xl">
        <label htmlFor="life-search" className="sr-only">
          What&rsquo;s on your heart? Search Catholic Companion
        </label>
        <svg {...line} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
          <circle cx="11" cy="11" r="7" />
          <path d="m20.5 20.5-4.5-4.5" />
        </svg>
        <input
          id="life-search"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="What’s on your heart?"
          className="min-h-15 w-full rounded-2xl border border-line bg-card pr-4 pl-13 text-lg text-ink shadow-sm transition-colors placeholder:text-ink-soft focus:border-gold-ink focus:outline-none"
        />
      </SearchHandoffForm>

      <CrisisNotice variant="brief" />

      {/* F3C: eight equal categories (none featured above the others). Each shows two questions as rows and the rest in
          a native disclosure, so every question stays on the page, in the same order, with no script. */}
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {lifeGroups.map((g) => {
          const [shown, rest] = [g.prompts.slice(0, 2), g.prompts.slice(2)];
          return (
            <li key={g.id}>
              <section aria-labelledby={`life-${g.id}`} className="h-full rounded-2xl border border-line bg-card p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
                    <svg {...line} className="size-6">{icons[g.id]}</svg>
                  </span>
                  <div className="min-w-0">
                    <h2 id={`life-${g.id}`} className="type-h3 text-ink">{g.title}</h2>
                    <p className="mt-1 text-base leading-snug text-ink-soft">{g.description}</p>
                  </div>
                </div>
                <Prompts prompts={shown} />
                {rest.length > 0 && (
                  <details className="group mt-1">
                    <summary className="flex min-h-11 cursor-pointer items-center gap-1.5 font-medium text-accent">
                      <svg {...line} strokeWidth={2} className="size-5 transition-transform group-open:rotate-90"><path d="m9 6 6 6-6 6" /></svg>
                      <span className="group-open:hidden">{rest.length} more {rest.length === 1 ? "question" : "questions"}</span>
                      <span className="hidden group-open:inline">Fewer questions</span>
                    </summary>
                    <Prompts prompts={rest} />
                  </details>
                )}
              </section>
            </li>
          );
        })}
      </ul>

      {/* F3C: prayer and support as next steps, in the same cards as the rest of the site. */}
      <section aria-labelledby="support" className="mt-12">
        <SectionTitle id="support">Pray and find support</SectionTitle>
        <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">You do not have to carry this alone. Pray with the Church, and let others walk with you.</p>
        {/* Columns follow the text size (2026-12-12, reflow): 45rem is exactly 768px and up at the standard text size. */}
        <div className="@container">
        <ul className="grid gap-3 @min-[45rem]:grid-cols-2">
          {support.map((s) => <li key={s.href}><GuideCard {...s} /></li>)}
        </ul>
        </div>
      </section>

      <section aria-labelledby="more-help" className="mt-12">
        <SectionTitle id="more-help">Keep Exploring</SectionTitle>
        <div className="@container">
        <ul className="grid gap-3 @min-[45rem]:grid-cols-3">
          <li>
            <GuideCard
              href="/learn"
              title="Questions about faith itself?"
              description="Learn the Faith: what Catholics believe about God, Jesus, and the Church, and why."
              icon={
                <>
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="m15.5 8.5-2 5-5 2 2-5z" />
                </>
              }
            />
          </li>
          <li>
            <GuideCard
              href="/prayer"
              title="Ready to pray?"
              description="Pray: the Rosary, novenas, and prayers for every part of the day."
              icon={<path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M4 21h16M10 21v-4.5a2 2 0 0 1 4 0V21" />}
            />
          </li>
          <li>
            {/* Kept, without the yellow feature styling, so it is not the visual answer to distress (F3C). */}
            <GuideCard
              href="/category/spiritual-warfare"
              title="Struggling with temptation?"
              description="Spiritual Warfare: resist temptation and grow stronger in Christ."
              icon={<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />}
            />
          </li>
        </ul>
        </div>
      </section>
    </div>
  );
}
