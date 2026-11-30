import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, PdfGuide, ResourceList, SectionTitle } from "@/components/cards";
import { BrowseStudies, ThisSunday, type PrayLinks } from "@/components/bible-study";
import { SaveButton } from "@/components/save-button";
import { getTopic, resourcesFor } from "@/content";
import { getPrayerCollection } from "@/content/prayers";

export const metadata: Metadata = {
  title: "Liturgical Bible Study",
  description: "Study the Sunday readings with the Church: read, understand, explore, reflect, pray and live the Gospel, for Years A, B and C.",
  // Development stage (DL6C): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Liturgical Bible Study (DL6C). The page is prerendered; "This Sunday" and "Browse" are browser islands that read
// the calendar and the small study files in public/bible-study (components/bible-study.tsx). The study source
// (content/bible-study/) is never bundled. Nothing here stores or sends anything.
const lectio = resourcesFor(["guide-usccb-lectio-divina"])[0];
const scripture = getPrayerCollection("scripture")!;
const pray: PrayLinks = {
  lectio: { href: lectio.url, title: lectio.title, source: lectio.source },
  collection: { href: "/prayer/scripture", title: `Prayer Companion: ${scripture.title}` },
};
const steps = [
  ["Read", "the readings, from the official Lectionary references"],
  ["Understand", "a short theme, and a Catholic reflection on these readings"],
  ["Explore", "the Catechism, the Church Fathers, related topics and video"],
  ["Reflect", "one or two questions to think or talk about"],
  ["Pray", "with the Gospel, in the way of Lectio Divina"],
  ["Live", "one practical way to carry the Gospel into the week"],
];
const topics = ["how-to-read-the-bible", "where-to-start-reading-the-bible", "liturgical-year", "what-is-the-bible"];

export default function BibleStudyPage() {
  return (
    <div className="measure mx-auto max-w-5xl space-y-12">
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-h1 text-ink">Liturgical Bible Study</h1>
          <SaveButton kind="page" id="bible-study" title="Liturgical Bible Study" />
        </div>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Study the Sunday readings with the Church. Every Sunday has a study for each year of the three-year cycle of
          readings, built on the Church&apos;s own Lectionary and on trusted Catholic commentary.
        </p>
        <nav aria-label="On this page" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            {[["this-sunday", "This Sunday"], ["browse", "Browse the studies"], ["how", "How to use"], ["resources", "Resources"]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-labelledby="this-sunday" className="scroll-mt-6">
        <SectionTitle id="this-sunday">This Sunday</SectionTitle>
        <ThisSunday pray={pray} />
      </section>

      <section aria-labelledby="browse" className="scroll-mt-6">
        <SectionTitle id="browse">Browse the studies</SectionTitle>
        <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">
          Choose a season and a year. Year A reads mostly from Matthew, Year B from Mark and Year C from Luke; John is read
          in all three, especially in Lent and Easter Time.
        </p>
        <BrowseStudies pray={pray} />
      </section>

      <section aria-labelledby="how" className="scroll-mt-6">
        <SectionTitle id="how">How to use a study</SectionTitle>
        <div className="max-w-3xl space-y-4 text-ink">
          <p>Each study follows the same six steps. Take what helps; there is nothing to complete or keep track of.</p>
          <ol className="list-decimal space-y-1 pl-6">
            {steps.map(([s, d]) => <li key={s}><span className="font-semibold">{s}:</span> {d}.</li>)}
          </ol>
          <p>The same study works for different settings:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li><span className="font-semibold">Preparing for Sunday Mass:</span> read the readings and the theme, perhaps 10 minutes during the week.</li>
            <li><span className="font-semibold">Personal study:</span> follow all six steps and the commentary, perhaps 30–45 minutes.</li>
            <li><span className="font-semibold">With your family:</span> read the Gospel together and talk about one question.</li>
            <li><span className="font-semibold">In a parish group or OCIA:</span> read the readings aloud, discuss the questions, and pray together.</li>
          </ul>
          <p className="text-ink-soft">
            The themes, questions and invitations were written for Catholic Companion and have not yet had theological
            review. Reflections and videos are linked when we have checked that they are about these readings; we have not
            reviewed their content.
          </p>
        </div>
      </section>

      <section aria-labelledby="resources" className="scroll-mt-6">
        <SectionTitle id="resources">Resources</SectionTitle>
        <h3 className="type-h3 mb-3 text-ink">Reading Scripture with the Church</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {topics.map((s) => { const t = getTopic(s)!; return <li key={s}><CardLink href={`/topic/${s}`} title={t.question} description={t.summary.match(/^.*?[.?!](\s|$)/)?.[0].trim()} /></li>; })}
          <li><CardLink href="/learn/studies/sacred-scripture" eyebrow="Advanced Catholic Studies" title="Sacred Scripture" description="Inspiration, the canon, the senses of Scripture, the Gospels and Paul, in depth." /></li>
        </ul>
        <div className="mt-4"><PdfGuide resource={lectio} /></div>
        <h3 className="type-h3 mt-8 mb-1 text-ink">Free commentary and readings</h3>
        <p className="mb-3 text-base text-ink-soft">General archives: these are not matched to a particular Sunday. Each study links the specific reflection or sermon where we found one on its readings.</p>
        <ResourceList resources={resourcesFor(["usccb-daily-readings", "hahn-sunday-bible-reflections", "wof-sunday-sermons", "catena-aurea-isidore", "lectionary-overview"])} />
        <h3 className="type-h3 mt-8 mb-1 text-ink">Optional paid resources</h3>
        <p className="mb-3 text-base text-ink-soft">Not needed for any study here; listed for those who want more.</p>
        <ResourceList resources={resourcesFor(["catholic-productions-mass-readings-explained"])} />
        <p className="mt-6"><Link href="/prayer/scripture" className="inline-flex min-h-11 items-center font-medium text-accent underline">Pray with Scripture in the Prayer Companion</Link></p>
        <p><Link href="/spiritual-journeys" className="inline-flex min-h-11 items-center font-medium text-accent underline">Live the season: Seasonal Spiritual Journeys</Link></p>
      </section>
    </div>
  );
}
