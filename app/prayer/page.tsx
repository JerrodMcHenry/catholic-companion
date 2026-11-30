import type { Metadata } from "next";
import { CardLink, SectionTitle } from "@/components/cards";
import { getPrayerCollection } from "@/content/prayers";

export const metadata: Metadata = {
  title: "Prayer Companion",
  description: "Learn to pray and find prayers for the morning, the day and the evening, the Rosary, the Divine Mercy Chaplet, Scripture, the Eucharist and every season of life.",
  // Development stage (DL3): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Prayer Companion: the hub of the prayer collections (content/prayers.ts). Each collection has its own page.
const groups: { title: string; slugs: string[] }[] = [
  { title: "Begin here", slugs: ["learning-to-pray"] },
  { title: "Through the day", slugs: ["morning", "through-the-day", "evening"] },
  { title: "Prayers of the Church", slugs: ["essential-prayers", "rosary", "divine-mercy", "marian", "stations-of-the-cross", "liturgy-of-the-hours"] },
  { title: "With Scripture and the sacraments", slugs: ["scripture", "eucharist"] },
  { title: "In every season of life", slugs: ["seasons-of-life", "spiritual-protection"] },
];

export default function PrayerPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header>
        <h1 className="type-h1 text-ink">Prayer Companion</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Prayer is a conversation with God, who always takes the first step. Here are ways to begin, prayers for every
          part of the day, and the treasured prayers of the Church. Take what helps you; there is nothing to complete or
          keep track of.
        </p>
      </header>
      {groups.map((g) => (
        <section key={g.title} aria-labelledby={`g-${g.slugs[0]}`}>
          <SectionTitle id={`g-${g.slugs[0]}`}>{g.title}</SectionTitle>
          <ul className="grid gap-3 md:grid-cols-2">
            {g.slugs.map((s) => {
              const c = getPrayerCollection(s)!;
              return <li key={s}><CardLink href={`/prayer/${s}`} title={c.title} description={c.short} /></li>;
            })}
          </ul>
        </section>
      ))}
      <section aria-labelledby="g-journeys">
        <SectionTitle id="g-journeys">Through the Church&apos;s year</SectionTitle>
        <div className="space-y-3">
          <CardLink href="/spiritual-journeys" title="Seasonal Spiritual Journeys" description="Prayers, Scripture, Bible studies and devotions for Advent, Christmas, Ordinary Time, Lent, Holy Week, Easter and Pentecost." />
          <CardLink href="/bible-study" title="Liturgical Bible Study" description="Study each Sunday's readings with the Church: Years A, B and C." />
        </div>
      </section>
      <section aria-labelledby="g-devotions">
        <SectionTitle id="g-devotions">Novenas and devotions</SectionTitle>
        <CardLink href="/novenas-and-devotions" title="Novenas and Devotions" description="Established novenas and devotions, from the Holy Spirit and Divine Mercy to the Sacred Heart and St. Joseph, with trusted complete prayers." />
      </section>
      <section aria-labelledby="g-examination">
        <SectionTitle id="g-examination">Examine your conscience</SectionTitle>
        <CardLink href="/examination-of-conscience" title="Examination of Conscience" description="A short daily Examen, how to prepare for Confession, and trusted examinations for every stage of life." />
      </section>
    </div>
  );
}
