import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, PdfGuide, ResourceList, SectionTitle, ToSections } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { DevotionsNow } from "@/components/devotions-now";
import { SaveButton } from "@/components/save-button";
import { saveRow, saveRowMain } from "@/components/save-row";
import { resourcesFor } from "@/content";
import { circumstances, devotions, novenas, safeguards, seasonal, type Link_ } from "@/content/devotions";
import type { Resource } from "@/content/types";
import { whenLabel } from "@/lib/devotions";

export const metadata: Metadata = {
  title: "Novenas and Devotions",
  description: "Established Catholic novenas and devotions, explained simply, with trusted complete texts: the Holy Spirit, Divine Mercy, the Sacred Heart, St. Joseph, the Rosary, Adoration and more.",
  // Development stage (DL7): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Novenas and Devotions (DL7). A curated introduction, not a prayer library: each novena links to one publisher's
// complete text, and prayers already in the Prayer Companion are linked, not repeated. The page is prerendered;
// only "Now" (today's novena, from the calendar) and Save run in the browser. Nothing here asks for, records or
// stores anything: no start dates, progress, reminders or intentions. Content: content/devotions.ts.
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "text-accent underline";
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const label = "mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const novenaName = new Map(novenas.map((n) => [n.id, n.name]));
const devotionName = new Map(devotions.map((d) => [d.id, d.name]));

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6">
      <SectionTitle id={id}>{title}</SectionTitle>
      {children}
      {/* Pray (2026-12-18): a long page; the way back to its sections. */}
      <ToSections />
    </section>
  );
}

function Guide({ r }: { r: Resource }) {
  if (r.format === "PDF") return <PdfGuide resource={r} />;
  return (
    <div className={saveRow}>
      <div className={saveRowMain}><CardLink href={r.url} external eyebrow={`Web page · ${r.source}`} title={r.title} description={r.note} /></div>
      <SaveButton kind="resource" id={r.id} title={r.title} compact />
    </div>
  );
}

function Chips({ links }: { links: Link_[] }) {
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => <li key={l.href}>{l.href.startsWith("/") ? <Link href={l.href} className={chip}>{l.label}</Link> : <a href={l.href} className={chip}>{l.label}</a>}</li>)}
    </ul>
  );
}

function Sources({ refs }: { refs: { label: string; href: string }[] }) {
  if (!refs.length) return null;
  return (
    <p className="text-base text-ink-soft">
      The Church&apos;s guidance:{" "}
      {refs.map((r, i) => <span key={r.label}>{i > 0 && "; "}<a href={r.href} {...ext} className={link}>{r.label}</a></span>)}.
    </p>
  );
}

/** A native disclosure for the secondary details of a card (F3B). Opens when a link targets something inside it. */
function More({ label: text, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-xl border border-line bg-page">
      <summary className="flex min-h-11 cursor-pointer items-center px-4 py-2 font-medium text-accent">{text}</summary>
      <div className="space-y-3 px-4 pt-1 pb-4">{children}</div>
    </details>
  );
}

const PrivateRevelation = () => (
  <p className="rounded-xl border border-line bg-page p-3 text-base text-ink">
    <span className="font-semibold">Approved private revelation.</span> The Church has judged it worthy of belief, but it is not
    part of the deposit of faith, and no Catholic is bound to accept it (CCC 67). It is a help to live the Gospel, never an addition to it.
  </p>
);

export default function NovenasAndDevotionsPage() {
  return (
    <div className="measure mx-auto max-w-5xl space-y-12">
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-h1 text-ink">Novenas and Devotions</h1>
          <SaveButton kind="page" id="novenas-and-devotions" title="Novenas and Devotions" />
        </div>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          The Church&apos;s treasury of prayer, explained simply: established novenas and devotions that help us draw
          closer to Jesus Christ, with links to complete prayers from trusted Catholic sources.
        </p>
        <nav id="sections" aria-label="On this page" className="mt-5 scroll-mt-6">
          <ul className="flex flex-wrap gap-2">
            {[["now", "Now"], ["all", "All novenas and devotions"], ["what", "What they are"], ["life", "For life's circumstances"], ["year", "Through the year"], ["novenas", "Novenas"], ["devotions", "Devotions"]].map(([id, l]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">{l}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <Part id="now" title="Now">
        <DevotionsNow />
      </Part>

      {/* NE2 (owner-approved): every novena and devotion near the top, each opening at its own entry below. The
          explanations and guidance that follow are unchanged. */}
      <Part id="all" title="All novenas and devotions">
        <div className="space-y-4">
          <div>
            <p className={label}>Novenas</p>
            <Chips links={novenas.map((n) => ({ href: `#novena-${n.id}`, label: n.name }))} />
          </div>
          <div>
            <p className={label}>Devotions</p>
            <Chips links={devotions.map((d) => ({ href: `#devotion-${d.id}`, label: d.name }))} />
          </div>
        </div>
      </Part>

      <Part id="what" title="What novenas and devotions are">
        <div className="max-w-3xl space-y-4 text-ink">
          <p>
            A <strong>novena</strong> is nine days of prayer, often before a feast or for a particular need. It follows the
            apostles, who prayed with Mary for nine days between the Ascension and Pentecost (Acts 1:14). A <strong>devotion</strong>{" "}
            is a traditional way of prayer that helps us love Christ, Mary and the saints, such as the Rosary or the Stations of the Cross.
          </p>
          <p>
            <strong>To begin a novena:</strong> choose one, open its prayers, and pray a few minutes each day for nine days.
            Bring your intention to God simply, and leave the outcome to him. There is nothing to sign up for or keep track of.
          </p>
          <h3 className="type-h3 pt-2">What the Church teaches about them</h3>
          <ul className="space-y-3">
            {safeguards.map((s) => (
              <li key={s.text} className="rounded-xl border border-line bg-card p-3">
                <p>{s.text}</p>
                {s.refs.length > 0 && <p className="mt-1 text-base text-ink-soft">{s.refs.map((r, i) => <span key={r.label}>{i > 0 && "; "}<a href={r.href} {...ext} className={link}>{r.label}</a></span>)}</p>}
              </li>
            ))}
          </ul>
          <p className="text-ink-soft">
            Nothing on this page is recorded. Saving it bookmarks the page only, on this device. The explanations were
            written for Catholic Companion and have not yet had theological review; the prayers themselves are on their
            publishers&apos; sites.
          </p>
        </div>
      </Part>

      <Part id="life" title="For life's circumstances">
        <p className="mb-4 max-w-3xl text-ink">
          These are ways the Church prays in different situations, not promises of a particular result. God hears every
          prayer. Suffering, illness, poverty or an unanswered prayer is never a sign that someone did not pray enough.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {circumstances.map((c) => (
            <li key={c.id} className="space-y-3 rounded-2xl border border-line bg-card p-5">
              <h3 className="type-h3 text-ink">{c.title}</h3>
              <p className="text-ink">{c.text}</p>
              <Chips links={[
                ...c.novenas.map((id) => ({ href: `#novena-${id}`, label: novenaName.get(id)! })),
                ...c.devotions.map((id) => ({ href: `#devotion-${id}`, label: devotionName.get(id)! })),
                ...c.links,
                { href: `/life#life-${c.lifeGroup}`, label: "More in Faith & Life" },
              ]} />
            </li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl space-y-3 rounded-2xl border border-line bg-card p-5 text-ink">
          <h3 className="type-h3">Prayer and practical help belong together</h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>Devotions never replace a doctor, a counselor, financial or legal advice, or emergency services. Use them, and pray.</li>
            <li>If you are in danger or being abused, your safety comes first: contact the police or a helpline. See <Link href="/topic/forgiving-someone-who-hurt-you" className={link}>Forgiving Others</Link> for the Church&apos;s guidance.</li>
            <li>If prayer has become anxious or compulsive, see <Link href="/examination-of-conscience#peace" className={link}>help with scrupulosity</Link> and talk with a priest.</li>
            <li>For fears about evil or the spiritual life, see <Link href="/topic/spiritual-warfare" className={link}>the Church&apos;s guidance on spiritual warfare</Link>.</li>
          </ul>
        </div>
        <CrisisNotice variant="brief" />
      </Part>

      <Part id="year" title="Through the year">
        <p className="mb-4 max-w-3xl text-ink">
          The liturgy comes first; devotions follow its seasons. Below, <strong>In the liturgy</strong> marks the Church&apos;s own
          celebrations, and <strong>Custom</strong> marks traditional practices, which are optional.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {seasonal.map((s) => (
            <li key={s.id} className="space-y-2 rounded-2xl border border-line bg-card p-5">
              <h3 className="type-h3 text-ink">{s.season}</h3>
              <p><span className={label}>In the liturgy</span>{s.liturgy.join("; ")}.</p>
              <p><span className={label}>Custom</span>{s.custom.join("; ")}.</p>
              <Chips links={[...s.novenas.map((id) => ({ href: `#novena-${id}`, label: novenaName.get(id)! })), ...s.devotions.map((id) => ({ href: `#devotion-${id}`, label: devotionName.get(id)! }))]} />
            </li>
          ))}
        </ul>
        <p className="mt-4"><Link href="/liturgical-calendar" className={link}>The liturgical calendar</Link> shows each day&apos;s celebration, and the <Link href="/spiritual-journeys" className={link}>Seasonal Spiritual Journeys</Link> gather prayers, Scripture and devotions for each season.</p>
      </Part>

      <Part id="novenas" title="Novenas">
        <p className="mb-4 max-w-3xl text-ink">
          Eight established novenas, each with complete prayers from the bishops, a diocese, the religious community that
          promotes it, or a trusted Catholic publisher. They open on the publisher&apos;s site.
        </p>
        <div className="space-y-6">
          {novenas.map((n) => {
            const [main, ...more] = resourcesFor([n.resource, ...(n.more ?? [])]);
            return (
              <article key={n.id} id={`novena-${n.id}`} aria-labelledby={`novena-${n.id}-title`} className="scroll-mt-6 space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
                <h3 id={`novena-${n.id}-title`} className="type-h3 text-ink">{n.name}</h3>
                {/* F3B: name, purpose, timing and the prayers stay in view; the rest is one tap away. */}
                <dl className="space-y-2 text-ink">
                  <div><dt className="font-semibold">Why pray it</dt><dd>{n.purpose}</dd></div>
                  <div><dt className="font-semibold">When</dt><dd>{whenLabel(n.id)}. It can also be prayed at any time.</dd></div>
                </dl>
                {n.privateRevelation && <PrivateRevelation />}
                <Guide r={main} />
                <More label={`About this novena and how to begin`}>
                  <p className="text-ink">{n.about}</p>
                  <p className="text-ink"><span className="font-semibold">How to begin: </span>{n.begin}</p>
                  {more.length > 0 && <ResourceList resources={more} />}
                  <Chips links={n.related} />
                  <Sources refs={n.sources} />
                </More>
              </article>
            );
          })}
        </div>
      </Part>

      <Part id="devotions" title="Traditional devotions">
        <div className="grid gap-4 md:grid-cols-2">
          {devotions.map((d) => (
            <article key={d.id} id={`devotion-${d.id}`} aria-labelledby={`devotion-${d.id}-title`} className="scroll-mt-6 space-y-3 rounded-2xl border border-line bg-card p-5">
              <h3 id={`devotion-${d.id}-title`} className="type-h3 text-ink">{d.name}</h3>
              <p className="text-ink">{d.about}</p>
              {d.privateRevelation && <PrivateRevelation />}
              <Chips links={d.links} />
              <More label="How to practice it, and sources">
                <p className="text-ink"><span className="font-semibold">How: </span>{d.practice}</p>
                {d.liturgy && <p className="text-ink"><span className={label}>In the liturgy</span>{d.liturgy}</p>}
                {d.custom && <p className="text-ink"><span className={label}>Custom</span>{d.custom}</p>}
                {d.resources && <ResourceList resources={resourcesFor(d.resources)} />}
                <Sources refs={d.sources} />
              </More>
            </article>
          ))}
        </div>
      </Part>
    </div>
  );
}
