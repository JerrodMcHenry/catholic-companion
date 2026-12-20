import type { Metadata } from "next";
import Link from "next/link";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { BackLink, CardLink, GuideCard, MediaList, PdfGuide, SectionTitle } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { Glyph } from "@/components/explorer-ui";
import { OciaCompanion } from "@/components/ocia-companion";
import { OciaJourney } from "@/components/ocia-journey";
import { OpenOnHash } from "@/components/open-on-hash";
import { chip, Chips, NumberedTopics } from "@/components/topic-lists";
import { getTopic, MASS_RESPONSES_GUIDE, resourcesFor } from "@/content";
import { artFor } from "@/content/art";
import { afterReceived, consideringPath, needToday, ociaGroups, ociaQuestions } from "@/content/journey";
import { legacyStages } from "@/content/learning";
import {
  afterLinks,
  dailyRhythm,
  growthGroups,
  massGroups,
  ociaPaths,
  ociaPeriods,
  practicalQuestions,
  precepts,
  sacramentsByPath,
  struggleKinds,
  strugglingSteps,
  struggleTruths,
  type CompanionLink,
  type CccRef,
} from "@/content/ocia-companion";

export const metadata: Metadata = {
  title: "The OCIA Companion: Becoming Catholic",
  description:
    "A companion for anyone discovering Catholicism or preparing in OCIA: the journey and its rites, the faith, spiritual growth, the Mass and the sacraments, daily prayer and life after you are received.",
};

// The OCIA Companion (2026-12-15), formerly Journey to Catholicism: the app's starting place for people discovering
// Catholicism, in OCIA, or newly received. Six areas bring existing pages together around the journey (content/
// ocia-companion.ts); nothing is stored, tracked or required. The route stays /start, and every earlier anchor still
// works: #curious, #considering, #ocia, #becoming, #new-catholic, #stage-1 … #stage-8, and each #ocia-<subject> and
// #ocia-area-<area> of the curriculum (content/ocia.ts). It supplements parish formation and never replaces it.

function OciaList({ groups }: { groups: typeof ociaGroups }) {
  return (
    <dl className="divide-y divide-line rounded-2xl border border-line bg-card">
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
      className={`flex h-full items-center gap-3 rounded-2xl border p-3.5 transition-colors sm:gap-4 sm:p-4 ${feature ? "border-feature-line bg-feature hover:bg-feature-well" : "border-line bg-card hover:bg-tint"}`}
    >
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl sm:size-12 ${feature ? "bg-feature-well text-feature-ink" : "bg-well text-accent"}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="size-6 sm:size-7">
          {glyph}
        </svg>
      </span>
      <span className="flex-1">
        <span className="block leading-snug font-semibold text-ink">{title}</span>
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
  received: <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />,
};

// The six areas, and the questions, as the page's own contents.
const areas: { id: string; title: string; text: string; glyph: string }[] = [
  { id: "your-journey", title: "Your Journey", text: "The periods and rites of becoming Catholic", glyph: "dawn" },
  { id: "understanding", title: "Understanding the Faith", text: "What Catholics believe, subject by subject", glyph: "book" },
  { id: "growth", title: "Spiritual Growth & Warfare", text: "Temptation, doubt, dryness and perseverance", glyph: "flame" },
  { id: "mass-and-sacraments", title: "Mass & the Sacraments", text: "The Mass, Communion, Baptism and Confession", glyph: "church" },
  { id: "daily-life", title: "Daily Life with Christ", text: "A simple, optional rhythm of prayer", glyph: "heart" },
  { id: "after-ocia", title: "Life After OCIA", text: "Mystagogy and the rest of your life", glyph: "link" },
  { id: "questions", title: "Your Questions", text: "Practical questions people actually ask", glyph: "search" },
];

const box = "rounded-2xl border border-line bg-card";
const linkClass = "inline-flex min-h-11 items-center leading-snug font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mt-1 size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-90">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

function Links({ links }: { links: CompanionLink[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.href}>
          {l.href.startsWith("http") ? (
            <a href={l.href} {...ext} className={chip}>
              {l.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <Link href={l.href} className={chip}>
              {l.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

function Catechism({ refs }: { refs?: CccRef[] }) {
  if (!refs?.length) return null;
  return (
    <p className="text-[0.9375rem] text-ink-soft">
      Catechism:{" "}
      {refs.map((r, i) => (
        <span key={r.paragraphs}>
          {i > 0 && ", "}
          <a href={r.url} {...ext} className="underline underline-offset-2 hover:text-accent">
            {r.paragraphs}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      ))}
    </p>
  );
}

/** A question that opens to its answer; its id is a stable anchor (opened on arrival by OpenOnHash). */
function Question({ id, question, children }: { id: string; question: string; children: React.ReactNode }) {
  return (
    <details id={id} className="group scroll-mt-6 border-t border-line first:border-t-0">
      <summary className="flex min-h-12 cursor-pointer items-start gap-3 px-4 py-3 hover:bg-tint sm:px-5">
        {chevron}
        <span className="font-semibold text-ink">{question}</span>
      </summary>
      <div className="space-y-3 px-4 pb-5 pl-12 sm:px-5 sm:pl-13">{children}</div>
    </details>
  );
}

/** The end of an area: back to the list of areas, or on to the next one (plain anchors, as the Explorers use). */
function AreaEnd({ next }: { next?: string }) {
  const n = areas.find((a) => a.id === next);
  return (
    <nav aria-label="Companion areas" className="clear-both mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line pt-3">
      <a href="#companion-areas" className={linkClass}>
        <span aria-hidden="true">↑&nbsp;</span>All areas of the companion
      </a>
      {n && (
        <a href={`#${n.id}`} className={linkClass}>
          Next: {n.title}
          <span aria-hidden="true">&nbsp;→</span>
        </a>
      )}
    </nav>
  );
}

function AreaArt({ id }: { id: string }) {
  const a = artFor("ocia", id);
  if (!a) return null;
  return (
    <figure className="float-right mb-3 ml-4 hidden w-40 sm:block md:w-48">
      <div className="overflow-hidden rounded-xl border border-line">
        <ArtImage art={a} sizes="12rem" className="aspect-[4/5] object-cover" />
      </div>
      <ArtCaption art={a} caption="short" className="text-[0.8125rem]" />
    </figure>
  );
}

export default function OciaCompanionPage() {
  const headerArt = artFor("page", "start");
  const massGuide = resourcesFor([MASS_RESPONSES_GUIDE])[0];
  const periods = ociaPeriods.map((p) => ({
    ...p,
    art: artFor("ocia", p.id),
    questions: p.questions.map((s) => ({ href: `/topic/${s}`, label: getTopic(s)!.question })),
  }));
  const massMedia = resourcesFor(["vid-schmitz-mass-101", "vid-barron-on-the-mass", "vid-dominicans-easter-vigil-guide", "vid-aquinas101-baptism-confirmation"]);
  const prayerMedia = resourcesFor(["vid-schmitz-tips-for-praying", "vid-schmitz-4-keys-prayer"]);
  return (
    <div className="measure mx-auto max-w-4xl">
      <OpenOnHash />
      <BackLink href="/learn" label="Learn the Faith" />
      {/* The welcome: the work floats beside the words, small on a phone, so the first choices come soon. */}
      <header className="@container mt-3 flow-root sm:mt-4">
        {headerArt && (
          <figure className="float-right mb-2 ml-3 w-28 sm:ml-6 sm:w-52 lg:w-60">
            <div className="overflow-hidden rounded-xl border border-line sm:rounded-2xl">
              <ArtImage art={headerArt} priority sizes="(min-width: 64rem) 15rem, (min-width: 40rem) 13rem, 7rem" className="aspect-[4/5] object-cover sm:aspect-auto sm:max-h-[22rem]" />
            </div>
            <ArtCaption art={headerArt} caption="short" className="text-[0.8125rem]" />
          </figure>
        )}
        <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Your Journey to Catholicism</p>
        {/* The title stays beside the work while its longest word fits there, and moves below it when not, as with
            enlarged text (a block that avoids the float, at least as wide as its longest word). In a column narrower than
            14rem it always goes below, where a word longer than the whole column may still break rather than overflow
            (final accessibility correction, 2026-12-19). */}
        <h1 className="type-h1 mt-1 flow-root text-ink [overflow-wrap:break-word] @max-[14rem]:clear-right @min-[14rem]:min-w-min">The OCIA Companion</h1>
        <p className="mt-3 leading-relaxed text-ink sm:text-lg">
          Welcome. Whether you are curious, preparing to become Catholic or newly received into the Church, this is your companion for
          the way. At its heart is not a course but a person: Jesus Christ, who is already seeking you.
        </p>
        <p className="mt-2 text-base leading-relaxed text-ink-soft">
          OCIA, the Order of Christian Initiation of Adults, is how a Catholic parish welcomes and prepares adults to become Catholic (
          <Link href="/topic/what-is-ocia" className="underline underline-offset-2 hover:text-accent">
            what is OCIA?
          </Link>
          ). It supports your parish, priest and sponsor, and does not replace them. Nothing to sign up for: your choices on this page
          are not saved, and bookmarks you save stay in this browser (
          <Link href="/privacy" className="underline underline-offset-2 hover:text-accent">
            privacy
          </Link>
          ).
        </p>
      </header>

      <section aria-labelledby="where-title" className="mt-6 sm:mt-8">
        <h2 id="where-title" className="mb-3 font-semibold text-ink">
          Where are you right now?
        </h2>
        <div className="@container">
          <ul className="grid gap-2.5 @min-[42rem]:grid-cols-2 @min-[42rem]:gap-3">
            <li>
              <StartCard href="/learn/foundations" title="I'm curious about Catholicism" description="Learn the faith step by step in Foundations. No commitment." icon={icons.curious} />
            </li>
            <li>
              <StartCard href="#considering" title="I'm considering becoming Catholic" description="Key questions and practical next steps." icon={icons.considering} />
            </li>
            <li>
              <StartCard href="#your-journey" title="I'm in OCIA" description="Where you are on the journey, and what comes next." icon={icons.ocia} feature />
            </li>
            <li>
              <StartCard href="#after-ocia" title="I've just been received" description="Mystagogy, and growing as a new Catholic." icon={icons.received} />
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="today-title" className="mt-5 rounded-2xl bg-tint px-5 py-4">
        <h2 id="today-title" className="mb-3 font-semibold text-ink">
          Need something today?
        </h2>
        <ul className="flex flex-wrap gap-2">
          {[...needToday, { href: "#growth-when-struggling", label: "I'm struggling spiritually" }, { href: "/today", label: "Today's readings and prayer" }].map((n) => (
            <li key={n.href}>
              <Link href={n.href} className={chip}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav id="companion-areas" aria-labelledby="areas-title" className="mt-8 scroll-mt-6">
        <h2 id="areas-title" className="mb-3 font-semibold text-ink">
          In this companion
        </h2>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} className="flex h-full min-h-14 items-start gap-3 rounded-2xl border border-line bg-card px-3.5 py-3 transition-colors hover:border-gold hover:bg-tint">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-gold bg-well text-accent">
                  <Glyph name={a.glyph} className="size-5" />
                </span>
                <span>
                  <span className="block leading-snug font-semibold text-ink">{a.title}</span>
                  <span className="block text-[0.9375rem] leading-snug text-ink-soft">{a.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 1. Your Journey */}
      <section id="your-journey" aria-labelledby="your-journey-title" className="mt-14 scroll-mt-6">
        <SectionTitle id="your-journey-title">Your Journey</SectionTitle>
        <p className="-mt-2 mb-5 leading-relaxed text-ink-soft">
          Becoming Catholic happens in stages, each with its own purpose, marked by rites celebrated with your parish. The path is not the same for everyone: it depends on whether you
          have been baptized, and your parish will shape it with you.
        </p>
        <OciaJourney periods={periods} paths={ociaPaths} />

        <div id="considering" className="mt-10 scroll-mt-6">
          <h3 className="type-h3 text-ink">If you’re considering becoming Catholic</h3>
          <p className="mt-1 mb-4 leading-relaxed text-ink-soft">
            Take your time. Many people start with a few honest questions, then talk with a parish when they are ready. Asking questions does not commit you to anything.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className={`${box} p-5`}>
              <h4 className="mb-3 text-lg font-semibold text-ink">Questions people often ask first</h4>
              <Chips slugs={consideringPath.questions} more={[{ href: "/apologetics", label: "More common questions" }]} />
            </div>
            <div className={`${box} p-5`}>
              <h4 className="mb-3 text-lg font-semibold text-ink">Practical next steps</h4>
              <Chips slugs={consideringPath.steps} more={[{ href: "/category/becoming-catholic", label: "Becoming Catholic, step by step" }]} />
            </div>
          </div>
        </div>
        <AreaEnd next="understanding" />
      </section>

      {/* 2. Understanding the Faith: the OCIA curriculum (content/ocia.ts). #ocia and #becoming are its earlier anchors. */}
      <section id="understanding" aria-labelledby="understanding-title" className="mt-14 scroll-mt-6">
        <span id="ocia" className="block scroll-mt-6" aria-hidden="true" />
        <span id="becoming" className="block scroll-mt-6" aria-hidden="true" />
        <SectionTitle id="understanding-title">Understanding the Faith</SectionTitle>
        <p className="-mt-2 mb-5 leading-relaxed text-ink-soft">
          Begin with Jesus Christ, then go subject by subject at your own pace. Each subject has one clear place to start; Scripture, history, common objections and deeper study are
          there when you want them.
        </p>
        <div id="curious" className="grid scroll-mt-6 gap-3 md:grid-cols-2">
          <CardLink href="/topic/who-is-jesus" eyebrow="Start here" title="Who is Jesus?" description="Everything in the Catholic faith begins and ends with him." />
          <GuideCard
            href="/learn/foundations"
            title="Foundations of the Catholic Faith"
            description="Ten short units, from God and Jesus to the Mass, prayer and the moral life."
            icon={icons.ocia}
            feature
          />
        </div>
        {/* The eight stages that used to be listed here keep their anchors, so old links still land somewhere useful. */}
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

        <h3 className="type-h3 mt-8 text-ink">The OCIA companion, subject by subject</h3>
        <p className="mt-1 mb-4 leading-relaxed text-ink-soft">
          Seven areas, in the order many parishes follow; yours may differ. Before a session, open &ldquo;Start here&rdquo;; afterwards, look at the common questions, and go deeper only
          if you wish. Nothing here is required.
        </p>
        <OciaCompanion />

        <h3 className="type-h3 mt-8 mb-3 text-ink">See how it all connects</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            { href: "/learn/faith-journeys", title: "Connected Faith Journeys", text: "Follow a belief from Scripture to today." },
            { href: "/learn/bible", title: "Bible Explorer", text: "The whole story of salvation, era by era." },
            { href: "/learn/church-explorer", title: "Church History Explorer", text: "The Church from the apostles to today." },
            { href: "/apologetics/beliefs-through-history", title: "Catholic Beliefs Through History", text: "Where each belief comes from." },
          ].map((x) => (
            <li key={x.href}>
              <CardLink href={x.href} title={x.title} description={x.text} />
            </li>
          ))}
        </ul>
        <AreaEnd next="growth" />
      </section>

      {/* 3. Spiritual Growth & Warfare */}
      <section id="growth" aria-labelledby="growth-title" className="mt-14 scroll-mt-6">
        <SectionTitle id="growth-title">Spiritual Growth &amp; Warfare</SectionTitle>
        <AreaArt id="growth" />
        <p className="-mt-2 leading-relaxed text-ink">
          Becoming Catholic is not only learning. It is a conversion of the heart, and conversion brings struggles as well as joys: temptation, old habits, doubt, dryness, discouragement.
          These are ordinary parts of the Christian life, and you do not face them alone. Christ has already won the victory, God&apos;s love is greater than any struggle, and his grace
          is given for each day.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          The answers below are short; each leads to fuller pages. They are general guidance, not advice for your particular situation: bring what weighs on you to your priest, OCIA
          director or sponsor.
        </p>

        <div id="growth-when-struggling" className="clear-both mt-7 scroll-mt-6 rounded-2xl border border-feature-line bg-feature p-4 sm:p-6">
          <h3 className="type-h3 text-ink">When You Are Struggling Spiritually</h3>
          <p className="mt-1 text-ink-soft">A simple way to respond with faith rather than fear.</p>
          <ol className="mt-4 space-y-3">
            {strugglingSteps.map((st, i) => (
              <li key={st.title} className="flex gap-3 rounded-xl border border-line bg-card px-4 py-4 sm:gap-4">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-gold bg-well font-semibold text-accent">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold text-ink">{st.title}</p>
                  <p className="mt-0.5 mb-3 leading-relaxed text-ink">{st.text}</p>
                  <Links links={st.links} />
                </div>
              </li>
            ))}
          </ol>
          <h4 className="mt-6 font-semibold text-ink">Worth remembering</h4>
          <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {struggleTruths.map((t) => (
              <li key={t} className="flex gap-2 leading-relaxed text-ink">
                <Glyph name="cross" className="mt-1 size-4 shrink-0 text-feature-ink" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {growthGroups.map((g) => (
          <div key={g.id} className="clear-both mt-7">
            <h3 className="type-h3 text-ink">{g.title}</h3>
            <p className="mt-1 mb-3 text-ink-soft">{g.intro}</p>
            <div className={box}>
              {g.questions.map((q) => (
                <Question key={q.id} id={q.id} question={q.question}>
                  {q.answer.map((a) => (
                    <p key={a.slice(0, 40)} className="leading-relaxed text-ink">
                      {a}
                    </p>
                  ))}
                  {q.status && (
                    <p className="rounded-xl bg-tint px-4 py-3 leading-relaxed text-ink">
                      <span className="font-semibold">Who this concerns: </span>
                      {q.status}
                    </p>
                  )}
                  <Catechism refs={q.ccc} />
                  <Links links={q.links} />
                </Question>
              ))}
            </div>
          </div>
        ))}

        <div id="growth-telling-apart" className="mt-8 scroll-mt-6">
          <h3 className="type-h3 text-ink">Telling struggles apart</h3>
          <p className="mt-1 mb-3 leading-relaxed text-ink-soft">
            Not every difficulty is spiritual, and not every spiritual difficulty is unusual. The Church itself insists that psychological illness is a matter for medical care (CCC 1673).
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {struggleKinds.map((k) => (
              <li key={k.title} className={`${box} px-4 py-4`}>
                <p className="font-semibold text-ink">{k.title}</p>
                <p className="mt-1 leading-relaxed text-ink">{k.text}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Help: </span>
                  {k.help}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-ink">
            Talk with your priest, OCIA director or sponsor about what you are going through. They have walked with many people before you. For health concerns, see a doctor or licensed
            counselor; faith and good care work together.
          </p>
          <CrisisNotice variant="brief" />
          <div className="mt-4">
            <Links
              links={[
                { href: "/category/spiritual-warfare", label: "Spiritual Warfare" },
                { href: "/prayer/spiritual-protection", label: "Prayers for spiritual protection" },
                { href: "/topic/sacramentals", label: "Sacramentals" },
                { href: "/live", label: "Faith through every season of life" },
              ]}
            />
          </div>
        </div>
        <AreaEnd next="mass-and-sacraments" />
      </section>

      {/* 4. Mass & Sacramental Preparation */}
      <section id="mass-and-sacraments" aria-labelledby="mass-title" className="mt-14 scroll-mt-6">
        <SectionTitle id="mass-title">Mass &amp; Sacramental Preparation</SectionTitle>
        <AreaArt id="mass-and-sacraments" />
        <p className="-mt-2 leading-relaxed text-ink">
          The Mass is the heart of Catholic life: Christ himself, present and offered for us. Everyone is welcome to attend; you will normally receive Communion when you are initiated or
          received. Start with what to expect, then go as deep as you like.
        </p>
        {/* The Holy Mass, Phase 3 (2026-12-19): the destination for the Mass itself, with every part in order. */}
        <p className="mt-2">
          <Link href="/mass" className={linkClass}>The Holy Mass: your first Mass, every part in order, and how to prepare</Link>
        </p>
        <h3 className="type-h3 clear-both mt-7 mb-3 text-ink">Which sacraments will I receive?</h3>
        <ul className="grid items-start gap-3 md:grid-cols-3">
          {ociaPaths.map((p) => (
            <li key={p.id} className={`${box} px-4 py-4`}>
              <p className="font-semibold text-ink">{p.label}</p>
              <p className="mt-1.5 leading-relaxed text-ink">{sacramentsByPath[p.id].receive}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Confession: </span>
                {sacramentsByPath[p.id].confession}
              </p>
              {sacramentsByPath[p.id].note && <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{sacramentsByPath[p.id].note}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          Every situation is a little different: your parish determines your preparation, which sacraments you receive and when. Until then, see{" "}
          <Link href="/topic/who-can-receive-communion" className="underline underline-offset-2 hover:text-accent">
            who can receive Communion
          </Link>
          , including the Church&apos;s limited exceptions.
        </p>

        <div className="mt-7 space-y-5">
          {massGroups.map((g) => (
            <div key={g.id}>
              <h3 className="mb-2 font-semibold text-ink">{g.title}</h3>
              <Chips slugs={g.slugs} />
            </div>
          ))}
        </div>
        <div className="mt-6">
          <PdfGuide resource={massGuide} />
        </div>
        <h3 className="type-h3 mt-8 mb-3 text-ink">Watch</h3>
        <MediaList resources={massMedia} grid />
        <h3 className="type-h3 mt-8 mb-3 text-ink">Practical help for OCIA</h3>
        <OciaList groups={ociaGroups} />
        <AreaEnd next="daily-life" />
      </section>

      {/* 5. Daily Life with Christ */}
      <section id="daily-life" aria-labelledby="daily-title" className="mt-14 scroll-mt-6">
        <SectionTitle id="daily-title">Daily Life with Christ</SectionTitle>
        <AreaArt id="daily-life" />
        <p className="-mt-2 leading-relaxed text-ink">
          A simple rhythm for beginners. Take what helps and leave the rest: there is nothing to keep up with, no streak to protect and nothing to feel guilty about. A few honest
          minutes with God are worth more than an ambitious plan.
        </p>
        <div className="clear-both mt-6">
          <CardLink
            href="/today"
            eyebrow="Come back every day"
            title="Daily Catholic Companion"
            description="Today's readings, the day's celebration and saint, and a prayer for the morning and the evening, every day of the Church's year."
          />
        </div>
        <ol className="mt-4 space-y-3">
          {dailyRhythm.map((r) => (
            <li key={r.id} id={r.id} className={`${box} scroll-mt-6 px-4 py-4 sm:px-5`}>
              <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{r.when}</p>
              <p className="text-lg font-semibold text-ink">{r.title}</p>
              <p className="mt-1 mb-3 leading-relaxed text-ink">{r.text}</p>
              <Links links={r.links} />
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-2xl border border-feature-line bg-feature px-5 py-4">
          <h3 className="font-semibold text-ink">Devotions and obligations</h3>
          <p className="mt-1 leading-relaxed text-ink">{precepts.intro}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-ink marker:text-feature-ink">
            {precepts.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="mt-2">
            <Catechism refs={[precepts.ccc]} />
          </div>
        </div>
        <h3 className="type-h3 mt-8 mb-3 text-ink">Learning to pray</h3>
        <MediaList resources={prayerMedia} grid />
        <AreaEnd next="after-ocia" />
      </section>

      {/* 6. Life After OCIA. #new-catholic is the earlier anchor. */}
      <section id="after-ocia" aria-labelledby="after-title" className="mt-14 scroll-mt-6">
        <span id="new-catholic" className="block scroll-mt-6" aria-hidden="true" />
        <SectionTitle id="after-title">Life After OCIA</SectionTitle>
        <AreaArt id="after-ocia" />
        <p className="-mt-2 leading-relaxed text-ink">
          Becoming Catholic is a beginning, not a finish line. The time after the sacraments is called mystagogy: being led ever deeper into the mysteries you have received. The
          Eucharist now nourishes you, Confession is there whenever you need it, and the parish is your family. Conversion continues for the rest of your life, and so does God&apos;s
          grace.
        </p>
        <h3 className="type-h3 clear-both mt-7 mb-3 text-ink">After you’re received</h3>
        <NumberedTopics slugs={afterReceived} />
        <h3 className="type-h3 mt-8 mb-3 text-ink">Keep growing</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {afterLinks.map((l) => (
            <li key={l.href}>
              <CardLink href={l.href} title={l.title} description={l.description} />
            </li>
          ))}
        </ul>
        <AreaEnd next="questions" />
      </section>

      {/* Questions people actually encounter. */}
      <section id="questions" aria-labelledby="questions-title" className="mt-14 scroll-mt-6">
        <SectionTitle id="questions-title">Your Questions</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          Short answers to the questions people ask most, each with where to read more. For anything about your own circumstances, especially marriage, ask your parish: only they can
          help you discern your situation.
        </p>
        <div className={box}>
          {practicalQuestions.map((q) => (
            <Question key={q.id} id={q.id} question={q.question}>
              <p className="leading-relaxed text-ink">{q.answer}</p>
              <Links links={q.links} />
            </Question>
          ))}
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
        <p className="mt-6">
          <Link href="/find-a-parish" className={linkClass}>
            Find a parish near you
          </Link>
        </p>
        <AreaEnd />
      </section>
    </div>
  );
}
