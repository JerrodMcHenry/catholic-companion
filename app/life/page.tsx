import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { GuideCard, SectionTitle } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { getTopic, lifeGroups } from "@/content";

export const metadata: Metadata = {
  title: "Faith & Life",
  description: "Whatever you're experiencing, discover God's love, wisdom, and hope: grief, hardship, emotions, family, work, mercy, and purpose.",
};

// Faith & Life: existing topics reached through what people are living through (content/faith-and-life.ts).
// Nothing here is new teaching; every prompt opens a topic that answers it.

const line = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export default function LifePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="type-h1 text-ink">Faith Through Every Season of Life</h1>
      <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">Whatever you&rsquo;re experiencing, discover God&rsquo;s love, wisdom, and hope.</p>

      <Form action="/search" role="search" aria-label="Search Catholic Companion" className="relative mt-6 max-w-2xl">
        <label htmlFor="life-search" className="sr-only">
          What&rsquo;s on your heart? Search Catholic Companion
        </label>
        <svg {...line} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
          <circle cx="11" cy="11" r="7" />
          <path d="m20.5 20.5-4.5-4.5" />
        </svg>
        <input
          id="life-search"
          name="q"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="What’s on your heart?"
          className="min-h-15 w-full rounded-2xl border border-line bg-card pr-4 pl-13 text-lg text-ink shadow-sm transition-colors placeholder:text-ink-soft focus:border-gold-ink focus:outline-none"
        />
      </Form>

      <CrisisNotice variant="brief" />

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {lifeGroups.map((g) => (
          <li key={g.id} className={g.featured ? "md:col-span-2" : undefined}>
            <section
              aria-labelledby={`life-${g.id}`}
              className={`h-full rounded-2xl border p-4 sm:p-5 ${g.featured ? "border-feature-line bg-feature" : "border-line bg-card"}`}
            >
              <h2 id={`life-${g.id}`} className="type-h3 text-ink">
                {g.title}
              </h2>
              <p className="mt-1 text-base leading-snug text-ink-soft sm:text-base">{g.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.prompts.map((p) => (
                  <li key={p.prompt}>
                    <Link
                      href={`/topic/${p.slug}`}
                      title={getTopic(p.slug)!.question}
                      className={`inline-flex min-h-11 items-center rounded-full border bg-page px-3.5 py-1.5 text-left text-base font-medium transition-colors ${
                        g.featured ? "border-feature-line text-accent hover:border-accent" : "border-line text-accent hover:border-gold"
                      }`}
                    >
                      {p.prompt}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </li>
        ))}
      </ul>

      <p className="mt-10">
        <Link href="/prayer/seasons-of-life" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
          Prayers for every season of life: grief, anxiety, hardship, illness, family and more
        </Link>
      </p>
      <p className="mt-2">
        <Link href="/novenas-and-devotions#life" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
          Novenas and devotions for life&apos;s circumstances
        </Link>
      </p>

      <section aria-labelledby="more-help" className="mt-12">
        <SectionTitle id="more-help">Keep Exploring</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-3">
          <li>
            <GuideCard
              href="/explore"
              title="Questions about faith itself?"
              description="Discover what Catholics believe about God, Jesus, and the Church, and why."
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
              href="/category/spiritual-warfare"
              title="Struggling with temptation?"
              description="Spiritual Warfare: resist temptation and grow stronger in Christ."
              icon={<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />}
              feature
            />
          </li>
          <li>
            <GuideCard
              href="/live"
              title="Ready to pray and practice?"
              description="Live the Faith: prayer, the sacraments, and everyday discipleship."
              icon={<path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M4 21h16M10 21v-4.5a2 2 0 0 1 4 0V21" />}
            />
          </li>
        </ul>
      </section>
    </div>
  );
}
