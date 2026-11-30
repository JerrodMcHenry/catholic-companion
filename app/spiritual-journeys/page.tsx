import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/cards";
import { JourneyNow, JourneyPanel, type MomentData } from "@/components/journeys";
import { SaveButton } from "@/components/save-button";
import { getTopic } from "@/content";
import { journeyPrinciples, journeys, type Invitation, type Journey, type Link_ } from "@/content/journeys";
import type { JourneyId } from "@/lib/journeys";

export const metadata: Metadata = {
  title: "Seasonal Spiritual Journeys",
  description: "Grow closer to Christ through the Church's year: guided collections of prayers, Scripture, Bible studies, devotions and teaching for Advent, Christmas, Ordinary Time, Lent, Holy Week, Easter and Pentecost.",
  // Development stage (DL8): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Seasonal Spiritual Journeys (DL8). Seven guided collections of existing resources, not a course: no daily steps,
// checklists or progress. The page is prerendered; "Now" and the opening of the current journey run in the browser
// from the calendar (components/journeys.tsx). Nothing is asked for, recorded or stored. Content: content/journeys.ts.
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "text-accent underline";
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const label = "mb-2 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const KIND: Record<Invitation["kind"], string> = { obligation: "Obligation", practice: "Optional practice", custom: "Popular custom", suggestion: "Suggestion" };

function Chips({ links }: { links: Link_[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.href}>
          {l.href.startsWith("https://") ? <a href={l.href} {...ext} className={chip}>{l.label}<span className="sr-only"> (opens in a new tab)</span></a> : <Link href={l.href} className={chip}>{l.label}</Link>}
        </li>
      ))}
    </ul>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className={label}>{title}</h4>
      {children}
    </section>
  );
}

function JourneyBody({ j }: { j: Journey }) {
  return (
    <>
      <div className="max-w-3xl space-y-2 text-ink">
        <p>{j.about} {j.significance}</p>
        <p className="text-base text-ink-soft">
          <span className="font-semibold">In the Church&apos;s calendar:</span> {j.classification}{" "}
          {j.cccRefs.map((r, i) => <span key={r.label}>{i > 0 && "; "}<a href={r.href} {...ext} className={link}>{r.label}</a></span>)}.
        </p>
      </div>
      {j.notice && (
        <p className="max-w-3xl rounded-xl border border-feature-line bg-feature p-3 text-ink">
          {j.notice.text} <Link href={j.notice.link.href} className={link}>{j.notice.link.label}</Link>.
        </p>
      )}
      <Block title="Scripture and Sunday Bible studies">
        <div className="space-y-3">
          <Chips links={[{ href: "/bible-study#this-sunday", label: "This Sunday's Bible study" }, ...j.scripture]} />
          <ul className="space-y-2 text-ink">
            {j.studies.map((s) => (
              <li key={s.label}>
                <span className="font-medium">{s.label}: </span>
                {typeof s.ids === "string"
                  ? <Link href={`/bible-study#study-${s.ids}`} className={link}>study</Link>
                  : s.ids.map((id, i) => <span key={id}>{i > 0 && " · "}<Link href={`/bible-study#study-${id}`} className={link}>Year {"ABC"[i]}</Link></span>)}
              </li>
            ))}
          </ul>
        </div>
      </Block>
      <Block title="Prayer"><Chips links={j.prayers} /></Block>
      <Block title="Novenas and devotions"><Chips links={j.devotions} /></Block>
      <Block title="Understanding the season">
        <Chips links={j.teaching.map((s) => ({ href: `/topic/${s}`, label: getTopic(s)!.title }))} />
      </Block>
      <Block title="The sacraments"><Chips links={j.sacraments} /></Block>
      <Block title="Living the season">
        <ul className="max-w-3xl space-y-2">
          {j.invitations.map((v) => (
            <li key={v.text} className="rounded-xl border border-line bg-page p-3 text-ink">
              <span className={`mr-2 inline-block rounded-full px-2.5 py-0.5 text-base font-medium ${v.kind === "obligation" ? "bg-accent text-on-accent" : "bg-feature text-feature-ink"}`}>{KIND[v.kind]}</span>
              {v.text}
              {v.link && <> <Link href={v.link.href} className={link}>{v.link.label}</Link></>}
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Questions to reflect on (optional)">
        <ul className="max-w-3xl list-disc space-y-1 pl-6 text-ink">{j.questions.map((q) => <li key={q}>{q}</li>)}</ul>
      </Block>
      {j.more && <Block title="More"><Chips links={j.more} /></Block>}
    </>
  );
}

export default function SpiritualJourneysPage() {
  const moments = Object.fromEntries(journeys.map((j) => [j.id, j.moments])) as Record<JourneyId, MomentData[]>;
  return (
    <div className="measure mx-auto max-w-5xl space-y-12">
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-h1 text-ink">Seasonal Spiritual Journeys</h1>
          <SaveButton kind="page" id="spiritual-journeys" title="Seasonal Spiritual Journeys" />
        </div>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Grow closer to Christ through the Church&apos;s year. Each journey gathers prayers, Scripture, Bible studies,
          devotions and teaching for one season or celebration, so you can choose what helps.
        </p>
        <nav aria-label="On this page" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            <li><a href="#now" className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">Now</a></li>
            {journeys.map((j) => (
              <li key={j.id}><a href={`#journey-${j.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">{j.title === "Holy Week and the Paschal Triduum" ? "Holy Week and Triduum" : j.title}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-labelledby="now" className="scroll-mt-6">
        <SectionTitle id="now">Now</SectionTitle>
        <JourneyNow moments={moments} />
      </section>

      <section aria-labelledby="how" className="scroll-mt-6">
        <SectionTitle id="how">How to use a journey</SectionTitle>
        <ul className="max-w-3xl list-disc space-y-2 pl-6 text-ink">
          {journeyPrinciples.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <p className="mt-3 max-w-3xl text-ink-soft">
          Items are marked as an <strong>Obligation</strong> (the Church&apos;s law), an <strong>Optional practice</strong>, a{" "}
          <strong>Popular custom</strong> or a <strong>Suggestion</strong>. The short introductions and suggestions were written for
          Catholic Companion and have not yet had theological review. Nothing on this page is recorded; saving it bookmarks the page only.
        </p>
      </section>

      <section aria-labelledby="journeys" className="scroll-mt-6">
        <SectionTitle id="journeys">The journeys</SectionTitle>
        <p className="-mt-2 mb-4 max-w-3xl text-ink-soft">The current journey opens automatically. Open any other at any time of year.</p>
        <div className="space-y-4">
          {journeys.map((j) => (
            <JourneyPanel key={j.id} id={j.id} title={j.title} theme={j.theme}>
              <JourneyBody j={j} />
            </JourneyPanel>
          ))}
        </div>
        <p className="mt-6"><Link href="/liturgical-calendar" className={link}>The liturgical calendar</Link> shows each day&apos;s celebration, readings and obligations.</p>
      </section>
    </div>
  );
}
