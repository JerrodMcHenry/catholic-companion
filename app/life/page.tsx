import type { Metadata } from "next";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import { BackLink, GuideCard, SectionTitle } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { lifeGroups } from "@/content";
import { LifeGroupCard } from "@/components/life-groups";

export const metadata: Metadata = {
  title: "Faith Through Every Season of Life",
  description: "Whatever you're experiencing, discover God's love, wisdom, and hope: grief, hardship, emotions, family, work, mercy, and purpose.",
};

// Faith & Life: existing topics reached through what people are living through (content/faith-and-life.ts).
// Nothing here is new teaching; every prompt opens a topic that answers it.

const line = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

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

      {/* F3C: equal categories (none featured above the others), in the order of Live's three seasons since 2026-12-18.
          Each shows two questions as rows and the rest in a native disclosure (components/life-groups.tsx). */}
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {lifeGroups.map((g) => <li key={g.id}><LifeGroupCard group={g} /></li>)}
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
