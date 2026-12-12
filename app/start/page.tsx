import type { Metadata } from "next";
import Link from "next/link";
import { BackLink, GuideCard, PdfGuide, SectionTitle } from "@/components/cards";
import { MASS_RESPONSES_GUIDE, resourcesFor } from "@/content";
import { chip, Chips, NumberedTopics } from "@/components/topic-lists";
import { afterReceived, consideringPath, needToday, ociaGroups, ociaQuestions } from "@/content/journey";
import { legacyStages } from "@/content/learning";
import { OciaCompanion } from "@/components/ocia-companion";
import { OpenOnHash } from "@/components/open-on-hash";

export const metadata: Metadata = {
  title: "Journey to Catholicism",
  description: "Becoming Catholic, step by step: first questions, OCIA, and life after reception, with a guided path for learning the faith.",
};

// Journey to Catholicism: the practical path of becoming Catholic, OCIA and life after reception. The learning
// sequence moved to Foundations of the Catholic Faith (/learn/foundations). The route stays /start, and every old
// anchor still works: #curious, #becoming and #new-catholic, and #stage-1 … #stage-8, which now point to where that
// material lives (content/learning.ts).

function OciaList({ groups, plain }: { groups: typeof ociaGroups; plain?: boolean }) {
  return (
    <dl className={`divide-y divide-line ${plain ? "" : "rounded-2xl border border-line bg-card"}`}>
      {groups.map((g) => (
        <div key={g.title} className="grid gap-2 px-5 py-4 md:grid-cols-[13rem_1fr] md:gap-4">
          <dt className="font-semibold text-ink md:pt-2.5">{g.title}</dt>
          <dd>
            <Chips slugs={g.slugs} more={g.more} labels={g.labels} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StartCard({ href, title, description, icon: glyph, feature }: { href: string; title: string; description: string; icon: React.ReactNode; feature?: boolean }) {
  return (
    <Link
      href={href}
      className={`flex h-full items-center gap-3 rounded-2xl border p-3.5 transition-colors sm:gap-4 sm:p-5 ${
        feature ? "border-feature-line bg-feature hover:bg-feature-well" : "border-line bg-card hover:bg-tint"
      }`}
    >
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl sm:size-12 ${feature ? "bg-feature-well text-feature-ink" : "bg-well text-accent"}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="size-6 sm:size-7">
          {glyph}
        </svg>
      </span>
      <span className="flex-1">
        <span className="block font-semibold leading-snug text-ink sm:text-lg">{title}</span>
        <span className="mt-0.5 block text-base leading-snug text-ink-soft">{description}</span>
      </span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`size-5 shrink-0 ${feature ? "text-feature-ink" : "text-gold-ink"}`}>
        <path d="m9 6 6 6-6 6" />
      </svg>
    </Link>
  );
}

const icons = {
  curious: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </>
  ),
  considering: <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6M12 4V2M11 3h2" />,
  ocia: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
};

export default function JourneyPage() {
  const massGuide = resourcesFor([MASS_RESPONSES_GUIDE])[0];
  return (
    <div className="measure mx-auto max-w-4xl">
      <BackLink href="/learn" label="Learn the Faith" />
      <h1 className="type-h1 mt-3 text-ink sm:mt-4">Journey to Catholicism</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft sm:mt-3 sm:text-lg">
        Thinking about becoming Catholic, or already preparing in OCIA, the parish preparation for adults? Practical steps,
        a companion for your sessions, and what comes after. To learn the faith itself step by step, start with
        Foundations. There is nothing to sign up for.
      </p>

      <section aria-labelledby="where-title" className="mt-5 sm:mt-8">
        <h2 id="where-title" className="sr-only">
          Where are you right now?
        </h2>
        {/* Reflow (2026-12-12): three across only while each card has room at the current text size (the list 42rem
            wide, which is exactly 768px and up at the standard text size); with enlarged text they stack. */}
        <div className="@container">
        <ul className="grid gap-2.5 @min-[42rem]:grid-cols-3 @min-[42rem]:gap-3">
          <li>
            <StartCard href="/learn/foundations" title="I'm curious about Catholicism" description="Learn the faith step by step in Foundations. No commitment." icon={icons.curious} feature />
          </li>
          <li>
            <StartCard href="#considering" title="I'm considering becoming Catholic" description="Key questions and practical next steps." icon={icons.considering} />
          </li>
          <li>
            <StartCard href="#ocia" title="I'm currently in OCIA" description="Review and prepare between sessions." icon={icons.ocia} />
          </li>
        </ul>
        </div>
      </section>

      <section aria-labelledby="today-title" className="mt-6 rounded-2xl bg-tint px-5 py-4">
        <h2 id="today-title" className="mb-3 font-semibold text-ink">
          Need something today?
        </h2>
        <ul className="flex flex-wrap gap-2">
          {needToday.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className={chip}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="curious" aria-labelledby="journey-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="journey-title">Learn the faith step by step</SectionTitle>
        <GuideCard
          href="/learn/foundations"
          title="Foundations of the Catholic Faith"
          description="Ten short units, from God and Jesus to the Mass, prayer and the moral life, using the questions in this app. For anyone, whether or not you are thinking of becoming Catholic."
          icon={icons.ocia}
          feature
        />
        {/* The eight stages that used to be listed here keep their anchors, so old links still land somewhere useful.
            F3B: collapsed for new readers; browsers open a disclosure when a link targets an anchor inside it. */}
        <details className="mt-3 rounded-2xl border border-line bg-card">
          <summary className="flex min-h-11 cursor-pointer items-center px-5 py-3 font-semibold text-accent">Used the earlier eight-stage Journey? See where each stage is now</summary>
          <ol className="space-y-1 px-3 pt-2 pb-3">
            {legacyStages.map((st, i) => (
              <li key={st.id} id={st.id} className="scroll-mt-6 rounded-xl border border-transparent px-3 py-2 target:border-gold target:bg-tint">
                <span className="font-medium text-ink">
                  Stage {i + 1}: {st.title}
                </span>{" "}
                <span className="text-ink-soft">→</span>{" "}
                <Link href={st.href} className="font-medium text-accent underline underline-offset-2">
                  {st.label}
                </Link>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section id="considering" aria-labelledby="considering-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="considering-title">If you’re considering becoming Catholic</SectionTitle>
        <p className="-mt-2 mb-5 leading-relaxed text-ink-soft">
          Take your time. Many people start with a few honest questions, then talk with a parish when they are ready. Asking
          questions does not commit you to anything.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-card p-5">
            <h3 className="mb-3 text-lg font-semibold text-ink">Questions people often ask first</h3>
            <Chips slugs={consideringPath.questions} more={[{ href: "/apologetics", label: "More common questions" }]} />
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <h3 className="mb-3 text-lg font-semibold text-ink">Practical next steps</h3>
            <Chips slugs={consideringPath.steps} more={[{ href: "/category/becoming-catholic", label: "Becoming Catholic, step by step" }]} />
          </div>
        </div>
      </section>

      <section id="ocia" aria-labelledby="ocia-title" className="mt-12 scroll-mt-6">
        <span id="becoming" className="block scroll-mt-6" aria-hidden="true" />
        <SectionTitle id="ocia-title">OCIA companion</SectionTitle>
        <p className="-mt-2 mb-5 leading-relaxed text-ink-soft">
          OCIA (the Order of Christian Initiation of Adults) is the way a parish prepares adults to become Catholic. This
          companion is for reviewing between your OCIA sessions or looking into a question that came up. This guide supplements your
          parish’s formation; it does not replace it, and only your parish can help you discern when and how you will be
          received. Schedules differ: not everyone is received at the Easter Vigil, and baptized Christians follow a different
          path from those who have never been baptized.
        </p>
        {/* F3D: the companion by learning area (content/ocia.ts). The practical groups that were here follow it. */}
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          Seven areas, in the order many parishes follow; yours may differ. Before a session, open &ldquo;Start here&rdquo;;
          afterwards, look at the common questions, and go deeper only if you wish. Nothing here is required.
        </p>
        <OpenOnHash />
        <OciaCompanion />
        <h3 className="type-h3 mt-8 mb-3 text-ink">Practical help for OCIA</h3>
        <OciaList groups={ociaGroups} />
        <div className="mt-6">
          <PdfGuide resource={massGuide} />
        </div>

        <div className="mt-6 rounded-2xl border border-feature-line bg-feature p-5">
          <h3 className="type-h3 text-ink">Questions to bring to your priest or catechist</h3>
          <p className="mt-1 mb-3 text-ink-soft">Suggestions for conversation, not assignments or requirements.</p>
          <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-ink marker:text-feature-ink">
            {ociaQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="new-catholic" aria-labelledby="new-catholic-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="new-catholic-title">After you’re received</SectionTitle>
        <p className="-mt-2 mb-5 leading-relaxed text-ink-soft">
          Becoming Catholic is a beginning. These are the first habits of Catholic life; Live the Faith and Pray carry on
          from here.
        </p>
        <NumberedTopics slugs={afterReceived} />
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard href="/live" title="Live the Faith" description="Every season of life, the moral life, Mass, Confession and your parish." icon={icons.considering} />
          </li>
          <li>
            <GuideCard
              href="/prayer"
              title="Pray"
              description="The Rosary, novenas, and prayers for the morning, the day and the evening."
              icon={<path d="M12 2.5c1.6 1.5 1.6 3.2 0 4.5-1.6-1.3-1.6-3 0-4.5zM9 10h6v11H9zM6 21h12" />}
            />
          </li>
        </ul>
      </section>

    </div>
  );
}
