import type { Metadata } from "next";
import Link from "next/link";
import { ArtHeader, SectionArtHeader } from "@/components/artwork";
import { LinkRows, MomentFacts, PdfGuide, ToSections } from "@/components/cards";
import { Chooser } from "@/components/chooser";
import { artFor } from "@/content/art";
import { MASS_RESPONSES_GUIDE, massGuide, massSections, resourcesFor, topicsFor, type Topic } from "@/content";
import { momentKind, momentOccurs } from "@/content/topics/mass-moments";

// The Holy Mass (Phase 2, 2026-12-19): a primary destination after Today. It gathers what was on /category/mass (which
// now renders this page, as a compatibility alias) into six sections, and adds the guided Order of Mass: the 41 parts
// in order, grouped, each with its moment at a glance (content/topics/mass-moments.ts) and a link to its own page.
// The guided Order describes; it does not reproduce the Church's texts (review item 10.1). The opening lines, the
// moments and the section introductions are new wording awaiting qualified review (docs/review-packages.md, 4.20–4.23).
// Phase 3 (2026-12-19): the same six sections, made shorter on phones: First time and Follow lead the ways in, lists of
// pages are compact rows instead of cards, the printable guides are single rows, and the moments share MomentFacts
// with the "At this moment" strip on each part's page. Measurements: docs/evidence/mass-phase-2.md (Phase 3).

export const metadata: Metadata = {
  title: "The Holy Mass",
  description: "Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy.",
};

const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold";

// The first two ways in are the ones a newcomer needs at once, so they lead, with a line each; the other four follow
// as compact links to the sections further down.
const WAYS_IN = [
  { id: "first-time", title: "First time at Mass", text: "What to expect, and what to say and do" },
  { id: "follow", title: "Follow the Mass", text: "Every part, in order" },
  { id: "understand", title: "Understand the Mass", text: "The sacrifice, the Scriptures and Christ's presence" },
  { id: "communion", title: "Holy Communion", text: "Receiving, preparing and spiritual communion" },
  { id: "prepare", title: "Prepare for Mass", text: "Prayer, the readings and Confession" },
  { id: "find", title: "Find a Mass", text: "Catholic churches near you" },
];
const topicRows = (slugs: string[]) => topicsFor(slugs).map((t: Topic) => ({ href: `/topic/${t.slug}`, label: t.question }));

// Each part's place in the whole Order, for the numbers in the guided Order (1 to 41), the same as on its own page.
const order = new Map(massSections.flatMap((s) => s.topics).map((t, i) => [t.slug, i + 1]));

export default function MassPage() {
  const [responses, spanish] = resourcesFor([MASS_RESPONSES_GUIDE, "guide-ordinario-misa-fwsb"]);
  return (
    <div className="mx-auto max-w-3xl">
      <ArtHeader
        at={["page", "mass"]}
        compactPhone
        note="A painting of about 1500, showing a Mass of its own time as the artist imagined a legend; not a picture of the Mass as it is celebrated today."
      >
        <h1 className="type-h1 text-ink">The Holy Mass</h1>
        <p className="mt-3 text-ink-soft sm:text-lg">
          Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy.
        </p>
        <p className="mt-3 leading-relaxed text-ink">
          At every Mass the Church gives thanks to the Father and offers the one sacrifice of Christ, made present on the
          altar. Christ speaks in the Scriptures and gives himself in the Eucharist, truly present, Body and Blood, soul
          and divinity, to be adored and received.
        </p>
      </ArtHeader>

      <nav id="sections" aria-label="Ways into the Holy Mass" className="mt-6 scroll-mt-6">
        <ul className="grid grid-cols-2 gap-3">
          {WAYS_IN.slice(0, 2).map((w) => (
            <li key={w.id}>
              <a href={`#${w.id}`} className="group flex h-full min-h-11 flex-col rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint sm:p-4">
                <span className="leading-snug font-semibold text-ink group-hover:text-accent">{w.title}</span>
                <span className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{w.text}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {WAYS_IN.slice(2).map((w) => (
            <li key={w.id}>
              <a href={`#${w.id}`} title={w.text} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 text-[0.95rem] font-medium text-accent transition-colors hover:border-gold">
                {w.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="first-time" aria-labelledby="first-time-title" className="mt-12 scroll-mt-6">
        <h2 id="first-time-title" className="type-h2 text-ink">First Time at Mass</h2>
        <p className="mt-1 mb-3 text-ink-soft">
          Everyone is welcome at Mass. These pages explain what you will see, and what Catholics say and do.
        </p>
        <LinkRows links={topicRows(["first-time-at-mass", "mass-responses", "mass-postures", "mass-gestures", "mass-etiquette", "non-catholics-at-mass", "inside-a-catholic-church"])} />
        <h3 className="mt-5 mb-2 font-semibold text-ink">Printable responses to bring to Mass</h3>
        <div className="space-y-2">
          <PdfGuide resource={responses} compact />
          <PdfGuide resource={spanish} compact />
        </div>
        <p className="mt-2 text-base leading-relaxed text-ink-soft">
          The second guide is in Spanish (<span lang="es">en español</span>), for taking part in a Mass celebrated in
          Spanish. To find one, ask parishes near you: see <a href="#find" className={textLink}>Find a Mass</a>.
        </p>
        <p className="mt-3 leading-relaxed text-ink">
          <Link href="/start#mass-and-sacraments" className={textLink}>
            Preparing to become Catholic? See the Mass and the sacraments, step by step, in the OCIA Companion.
          </Link>
        </p>
        <ToSections />
      </section>

      <section id="follow" aria-labelledby="follow-title" className="mt-12 scroll-mt-6">
        <h2 id="follow-title" className="type-h2 text-ink">Follow the Mass</h2>
        <p className="mt-1 text-ink-soft">
          Every part of the Mass in order: what is happening, what the people do, and why it matters. Choose a part of
          the Mass, then open a moment to learn more.
        </p>
        <p className="mt-2 text-base leading-relaxed text-ink-soft">
          This guide describes the Mass and does not reproduce its prayers: for the words, use the missal in the pew or a
          printable guide, <a href={responses.url} target="_blank" rel="noopener noreferrer" className={textLink}>in English<span className="sr-only"> (opens the PDF in a new tab)</span></a> or{" "}
          <a href={spanish.url} target="_blank" rel="noopener noreferrer" lang="es" className={textLink}>en español<span lang="en" className="sr-only"> (Spanish; opens the PDF in a new tab)</span></a>.
          Not every Mass has every part, and each moment says when; follow your parish&rsquo;s customs and the priest&rsquo;s
          or deacon&rsquo;s instructions. Learn before you go; at Mass itself, set your phone aside if you can, and pray
          with the Church. Prefer a page for each part?{" "}
          <Link href="/topic/what-happens-at-mass" className={textLink}>The Mass, step by step</Link>.
        </p>
        {/* Phase 4 (2026-12-19): every moment one tap away, by liturgical section, from the same guided Order (massGuide).
            The links are the moments' own anchors, so the Chooser's followHash shows the group and focuses the moment;
            without JavaScript every group is open and the browser follows the anchor. Closed by default. */}
        <details className="group mt-4 rounded-xl border border-line bg-card">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 font-medium text-accent hover:bg-tint">
            <span>Go to a moment<span className="font-normal text-ink-soft"> ({order.size} in order)</span></span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-90"><path d="m9 6 6 6-6 6" /></svg>
          </summary>
          <nav aria-label="Moments of the Mass" className="@container space-y-3 border-t border-line px-4 pt-3 pb-4">
            {massGuide.filter((g) => g.parts.some((p) => p.topics.length)).map((g) => (
              <div key={g.id}>
                <p className="text-[0.9375rem] font-semibold text-ink">{g.title}</p>
                {g.parts.map((p) => (
                  <div key={p.id}>
                    {p.title && g.parts.length > 1 && <p className="mt-1 text-[0.875rem] text-ink-soft">{p.title}</p>}
                    <ol className="grid gap-x-4 @min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-3">
                      {p.topics.map((t) => (
                        <li key={t.slug}>
                          <a href={`#${t.slug}`} className="group/m flex min-h-11 items-baseline gap-1.5 py-2.5 text-base text-accent">
                            <span className="text-ink-soft tabular-nums">{order.get(t.slug)}.</span>
                            <span className="underline decoration-line underline-offset-4 group-hover/m:decoration-gold">{t.title}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </details>
        <Chooser
          label="Parts of the Mass"
          followHash
          className="mt-5"
          panelClassName="mt-3"
          items={massGuide.map((g) => ({
            id: g.id,
            tab: g.title,
            panel: (
              <div>
                <h3 id={`${g.id}-title`} className="type-h3 text-ink">{g.title}</h3>
                <p className="mt-1 text-ink-soft">
                  {g.outside && <span className="font-medium text-ink">Outside the Order of Mass. </span>}
                  {g.intro}
                </p>
                {g.parts.map((p) => (
                  <div key={p.id} className="mt-5">
                    {p.title && <h4 id={p.id} className="scroll-mt-6 text-lg font-semibold text-ink">{p.title}</h4>}
                    {p.intro && <p className="mt-1 text-base text-ink-soft">{p.intro}</p>}
                    <ol className="mt-3 space-y-3">
                      {p.topics.map((t) => <Moment key={t.slug} topic={t} heading={p.title ? "h5" : "h4"} />)}
                    </ol>
                  </div>
                ))}
                {g.id === "before-mass" && (
                  <p className="mt-4 text-base text-ink-soft">
                    A prayer to begin: <Link href="/prayer/eucharist#before" className={textLink}>Preparing for Mass</Link>.
                  </p>
                )}
                {g.id === "after-mass" && (
                  <div className="mt-4">
                    <LinkRows
                      links={[
                        { href: "/prayer/eucharist#after", label: "Thanksgiving after Communion", note: "Prayers for the minutes after Mass, among them the Soul of Christ." },
                        { href: "/topic/mass-recessional", label: "The Recessional", note: "How Mass ends, and what people customarily do as the ministers leave." },
                        { href: "/live", label: "Live the Faith", note: "Carry what you have celebrated into every season of your life." },
                      ]}
                    />
                  </div>
                )}
              </div>
            ),
          }))}
        />
        <ToSections />
      </section>

      <section id="understand" aria-labelledby="understand-title" className="mt-12 scroll-mt-6">
        <SectionArtHeader
          id="understand"
          title="Understand the Mass"
          description="Why the Mass is the center of Catholic life: thanksgiving, Christ's sacrifice, the word of God and the Eucharist."
          art={artFor("page", "faith-journeys")}
        />
        <LinkRows links={topicRows(["what-happens-at-mass", "mass-as-sacrifice", "real-presence", "what-is-the-eucharist", "mass-in-scripture", "why-go-to-mass-on-sunday", "how-the-mass-changes-through-the-year", "fathers-on-the-eucharist"])} />
        <ToSections />
      </section>

      <section id="communion" aria-labelledby="communion-title" className="mt-12 scroll-mt-6">
        <SectionArtHeader
          id="communion"
          title="Holy Communion"
          description="How Catholics receive Communion, how to prepare, and how to pray when you do not receive."
          art={artFor("subject", "eucharist-and-mass")}
        />
        <LinkRows
          links={[
            ...topicRows(["how-to-receive-communion", "who-can-receive-communion", "mass-communion"]),
            { href: "/prayer/eucharist#spiritual", label: "Spiritual communion", note: "A prayer for when you cannot receive Holy Communion." },
            { href: "/prayer/eucharist#after", label: "Thanksgiving after Communion", note: "Prayers for the moments after you receive." },
          ]}
        />
        <ToSections />
      </section>

      <section id="prepare" aria-labelledby="prepare-title" className="mt-12 scroll-mt-6">
        <h2 id="prepare-title" className="type-h2 text-ink">Prepare for Mass</h2>
        <p className="mt-1 mb-3 text-ink-soft">Pray before you go, read the Scriptures you will hear, and seek God&rsquo;s mercy in Confession.</p>
        <LinkRows
          links={[
            { href: "/prayer/eucharist#before", label: "A prayer before Mass", note: "Quiet your heart and unite your life with Christ's offering." },
            { href: "/bible-study#this-sunday", label: "This Sunday's readings", note: "Read and reflect on the Sunday readings before you hear them." },
            { href: "/today", label: "Today's celebration and readings", note: "The day in the Church's calendar, with links to its readings." },
            { href: "/topic/how-to-go-to-confession", label: "How to go to Confession", note: "The Sacrament of Penance, step by step." },
            { href: "/examination-of-conscience", label: "Examination of Conscience", note: "Prepare for Confession with a guided examination." },
            { href: "/topic/holy-days-of-obligation", label: "Holy days of obligation", note: "The days, besides Sundays, when Catholics go to Mass." },
          ]}
        />
        <ToSections />
      </section>

      <section id="find" aria-labelledby="find-title" className="mt-12 scroll-mt-6">
        <h2 id="find-title" className="type-h2 text-ink">Find a Mass</h2>
        <p className="mt-1 mb-3 text-ink-soft">
          Find Catholic churches near you. Catholic Companion does not list Mass times, or the languages Masses are
          celebrated in: always confirm them with the parish, which can also tell you about Masses in Spanish or another
          language.
        </p>
        <LinkRows
          links={[
            { href: "/find-a-parish", label: "Find a Parish", note: "Catholic churches on a map, from OpenStreetMap." },
            { href: "https://masstimes.org/", external: true, label: "MassTimes", note: "Mass Times Trust: a searchable directory of Catholic churches and worship times. Confirm times with the parish." },
          ]}
        />
        <ToSections />
      </section>
    </div>
  );
}

/** One moment of the Mass at a glance; its anchor is the topic's slug, so /mass#mass-gloria opens it. The facts are the
 *  shared MomentFacts, the same as the "At this moment" strip on the part's own page. */
function Moment({ topic: t, heading: H }: { topic: Topic; heading: "h4" | "h5" }) {
  const m = t.atMass!;
  const kind = momentKind[m.kind];
  return (
    <li id={t.slug} tabIndex={-1} className="scroll-mt-6 rounded-xl border border-line bg-card p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink">
      <H className="font-semibold leading-snug text-ink">
        <span className="text-ink-soft tabular-nums">{order.get(t.slug)}.</span> {t.title}
      </H>
      <p className="mt-0.5 text-[0.875rem] text-ink-soft">{[kind, momentOccurs[m.occurs]].filter(Boolean).join(" · ")}</p>
      <p className="mt-2 leading-relaxed text-ink">{m.happening}</p>
      <div className="mt-3"><MomentFacts moment={m} /></div>
      {/* Phase 3: "Why it matters" and the link to the part's page share one row while the details are closed. */}
      <div className="mt-1 flex flex-wrap items-start gap-x-5">
        <details className="group open:basis-full">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-accent">Why it matters</summary>
          <div className="space-y-2 pb-1 text-base leading-relaxed text-ink">
            <p>{m.why}</p>
            {m.minister && <p><span className="font-semibold">The priest or minister: </span>{m.minister}</p>}
            {m.occurs === "every" && m.occursNote && <p><span className="font-semibold">Variations: </span>{m.occursNote}</p>}
            <p className="text-[0.875rem] text-ink-soft">Based on {m.sources.join("; ")}.</p>
          </div>
        </details>
        <p>
          <Link href={`/topic/${t.slug}`} className={`inline-flex min-h-11 items-center ${textLink}`}>
            More about {t.title}
          </Link>
        </p>
      </div>
    </li>
  );
}
