import type { Metadata } from "next";
import Link from "next/link";
import { ArtHeader, SectionArtHeader } from "@/components/artwork";
import { CardLink, PdfGuide, ToSections, TopicList } from "@/components/cards";
import { Chooser } from "@/components/chooser";
import { artFor } from "@/content/art";
import { MASS_RESPONSES_GUIDE, massGuide, massSections, resourcesFor, topicsFor, type Topic } from "@/content";
import { momentKind, momentOccurs, momentResponse } from "@/content/topics/mass-moments";

// The Holy Mass (Phase 2, 2026-12-19): a primary destination after Today. It gathers what was on /category/mass (which
// now renders this page, as a compatibility alias) into six sections, and adds the guided Order of Mass: the 41 parts
// in order, grouped, each with its moment at a glance (content/topics/mass-moments.ts) and a link to its own page.
// The guided Order describes; it does not reproduce the Church's texts (review item 10.1). The opening lines, the
// moments and the section introductions are new wording awaiting qualified review (docs/review-packages.md, 4.20–4.23).

export const metadata: Metadata = {
  title: "The Holy Mass",
  description: "Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy.",
};

const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold";

const WAYS_IN = [
  { id: "first-time", title: "First time at Mass", text: "What to expect, and what to say and do" },
  { id: "follow", title: "Follow the Mass", text: "Every part, in order" },
  { id: "understand", title: "Understand the Mass", text: "The sacrifice, the Scriptures and Christ's presence" },
  { id: "communion", title: "Holy Communion", text: "Receiving, preparing and spiritual communion" },
  { id: "prepare", title: "Prepare for Mass", text: "Prayer, the readings and Confession" },
  { id: "find", title: "Find a Mass", text: "Catholic churches near you" },
];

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
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Use these pages to learn and prepare before you go. At Mass itself, set your phone aside if you can, and pray
          with the Church.
        </p>
      </ArtHeader>

      <nav id="sections" aria-label="Ways into the Holy Mass" className="mt-6 scroll-mt-6">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {WAYS_IN.map((w) => (
            <li key={w.id}>
              <a href={`#${w.id}`} className="group flex h-full min-h-11 flex-col rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint sm:p-4">
                <span className="leading-snug font-semibold text-ink group-hover:text-accent">{w.title}</span>
                <span className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{w.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="first-time" aria-labelledby="first-time-title" className="mt-12 scroll-mt-6">
        <h2 id="first-time-title" className="type-h2 text-ink">First Time at Mass</h2>
        <p className="mt-1 mb-5 text-ink-soft">
          Everyone is welcome at Mass. These pages explain what you will see, and what Catholics say and do.
        </p>
        <TopicList topics={topicsFor(["first-time-at-mass", "mass-responses", "mass-postures", "mass-gestures", "mass-etiquette", "non-catholics-at-mass", "inside-a-catholic-church"])} />
        <div className="mt-4 space-y-3">
          <PdfGuide resource={responses} />
          <PdfGuide resource={spanish} />
        </div>
        <p className="mt-4 rounded-xl bg-tint px-4 py-3 leading-relaxed text-ink">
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
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          This guide describes the Mass; it does not reproduce the prayers. For the words, use the missal in the pew or the
          printable guide above. Not every Mass has every part, and some change with the day or the season: each moment
          says when. Your parish may differ in its customs; follow the priest&rsquo;s or deacon&rsquo;s instructions.
        </p>
        <div className="mt-4">
          <CardLink
            href="/topic/what-happens-at-mass"
            eyebrow="Step by step"
            title="Follow the Mass from beginning to end"
            description="Every part of the Mass in order: what happens, what to say and do, and what it means."
          />
        </div>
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
                  <ul className="mt-4 space-y-3">
                    <li><CardLink href="/prayer/eucharist#after" title="Thanksgiving after Communion" description="Prayers for the minutes after Mass, among them the Soul of Christ." /></li>
                    <li><CardLink href="/topic/mass-recessional" title="The Recessional" description="How Mass ends, and what people customarily do as the ministers leave." /></li>
                    <li><CardLink href="/live" title="Live the Faith" description="Carry what you have celebrated into every season of your life." /></li>
                  </ul>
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
        <TopicList topics={topicsFor(["what-happens-at-mass", "mass-as-sacrifice", "real-presence", "what-is-the-eucharist", "mass-in-scripture", "why-go-to-mass-on-sunday", "how-the-mass-changes-through-the-year", "fathers-on-the-eucharist"])} />
        <ToSections />
      </section>

      <section id="communion" aria-labelledby="communion-title" className="mt-12 scroll-mt-6">
        <SectionArtHeader
          id="communion"
          title="Holy Communion"
          description="How Catholics receive Communion, how to prepare, and how to pray when you do not receive."
          art={artFor("subject", "eucharist-and-mass")}
        />
        <TopicList topics={topicsFor(["how-to-receive-communion", "who-can-receive-communion", "mass-communion"])} />
        <ul className="mt-3 space-y-3">
          <li><CardLink href="/prayer/eucharist#spiritual" title="Spiritual communion" description="A prayer for when you cannot receive Holy Communion." /></li>
          <li><CardLink href="/prayer/eucharist#after" title="Thanksgiving after Communion" description="Prayers for the moments after you receive." /></li>
        </ul>
        <ToSections />
      </section>

      <section id="prepare" aria-labelledby="prepare-title" className="mt-12 scroll-mt-6">
        <h2 id="prepare-title" className="type-h2 text-ink">Prepare for Mass</h2>
        <p className="mt-1 mb-5 text-ink-soft">Pray before you go, read the Scriptures you will hear, and seek God&rsquo;s mercy in Confession.</p>
        <ul className="space-y-3">
          <li><CardLink href="/prayer/eucharist#before" title="A prayer before Mass" description="Quiet your heart and unite your life with Christ's offering." /></li>
          <li><CardLink href="/bible-study#this-sunday" title="This Sunday's readings" description="Read and reflect on the Sunday readings before you hear them." /></li>
          <li><CardLink href="/today" title="Today's celebration and readings" description="The day in the Church's calendar, with links to its readings." /></li>
          <li><CardLink href="/topic/how-to-go-to-confession" title="How to go to Confession" description="The Sacrament of Penance, step by step." /></li>
          <li><CardLink href="/examination-of-conscience" title="Examination of Conscience" description="Prepare for Confession with a guided examination." /></li>
          <li><CardLink href="/topic/holy-days-of-obligation" title="Holy days of obligation" description="The days, besides Sundays, when Catholics go to Mass." /></li>
        </ul>
        <ToSections />
      </section>

      <section id="find" aria-labelledby="find-title" className="mt-12 scroll-mt-6">
        <h2 id="find-title" className="type-h2 text-ink">Find a Mass</h2>
        <p className="mt-1 mb-5 text-ink-soft">
          Find Catholic churches near you. Catholic Companion does not list Mass times: always confirm them with the parish.
        </p>
        <ul className="space-y-3">
          <li><CardLink href="/find-a-parish" title="Find a Parish" description="Catholic churches on a map, from OpenStreetMap." /></li>
          <li><CardLink href="https://masstimes.org/" external eyebrow="Mass Times Trust" title="MassTimes" description="A searchable directory of Catholic churches and worship times. Confirm times with the parish." /></li>
        </ul>
        <ToSections />
      </section>
    </div>
  );
}

/** One moment of the Mass at a glance; its anchor is the topic's slug, so /mass#mass-gloria opens it. */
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
      <dl className="mt-3 space-y-2 text-base leading-snug">
        <div>
          <dt className="inline font-semibold text-ink">{m.postureBasis === "gesture" ? "Gesture: " : "Posture: "}</dt>
          <dd className="inline text-ink">
            {m.postureBasis === "gesture" ? m.posture.replace(/^Gesture: /, "") : m.posture}
            {m.postureNote && <span className="text-ink-soft">. {m.postureNote}</span>}
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold text-ink">You: </dt>
          <dd className="inline text-ink">{m.people}</dd>
        </div>
        {m.occurs !== "every" && (
          <div>
            <dt className="inline font-semibold text-ink">When: </dt>
            <dd className="inline text-ink">{m.occursNote ?? momentOccurs[m.occurs]}</dd>
          </div>
        )}
        <div>
          <dt className="inline font-semibold text-ink">Response: </dt>
          <dd className="inline text-ink">
            {momentResponse[m.response]}
            {m.responseNote && <span className="text-ink-soft"> ({m.responseNote.replace(/\.$/, "")})</span>}
          </dd>
        </div>
      </dl>
      <details className="group mt-2">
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
    </li>
  );
}
