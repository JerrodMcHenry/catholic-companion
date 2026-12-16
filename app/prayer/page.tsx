import type { Metadata } from "next";
import { CardLink, GuideCard, SectionTitle } from "@/components/cards";
import { Chips } from "@/components/topic-lists";
import Link from "next/link";
import { collectionLabel, getPrayerCollection, prayerHref } from "@/content/prayers";
import { novenas } from "@/content/devotions";
import { ArtHeader } from "@/components/artwork";

export const metadata: Metadata = {
  title: "Pray",
  description: "Begin praying now: prayers for the morning, the day and the evening, the Rosary, the Divine Mercy Chaplet, novenas and devotions, Confession, and every season of life.",
  // Development stage (DL3): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Pray (NE1, 2026-12-11; the Prayer Companion hub at the same route). The primary prayer destination: every prayer
// collection (content/prayers.ts), novenas and devotions, Confession, the Church's year and spiritual protection.
// Nothing here is new content; every card leads to an existing page. Today (/today) is its own destination with a
// different purpose, the day itself (2026-12-12), so Pray points to it rather than repeating its card.
const groups: { id: string; title: string; slugs: string[] }[] = [
  { id: "begin", title: "New to prayer? Begin here", slugs: ["learning-to-pray"] },
  { id: "day", title: "Through the day", slugs: ["morning", "through-the-day", "evening"] },
  { id: "church", title: "Prayers of the Church", slugs: ["essential-prayers", "rosary", "divine-mercy", "marian", "stations-of-the-cross", "liturgy-of-the-hours"] },
  { id: "sacraments", title: "With Scripture and the sacraments", slugs: ["scripture", "eucharist"] },
];
// NE2 (owner-approved): the twelve most-used prayers, each opening at its text (content/prayers.ts prayerHref).
const COMMON: [string, string][] = [
  ["sign-of-the-cross", "Sign of the Cross"], ["our-father", "Our Father"], ["hail-mary", "Hail Mary"], ["glory-be", "Glory Be"],
  ["apostles-creed", "Apostles' Creed"], ["act-of-contrition", "Act of Contrition"], ["memorare", "Memorare"], ["st-michael", "St Michael"],
  ["angelus", "Angelus"], ["morning-offering", "Morning Offering"], ["angel-of-god", "Guardian Angel"], ["eternal-rest", "Eternal Rest"],
];
// Where the existing pray-along recordings are, next to the praying.
const PRAY_ALONG: [string, string][] = [["/prayer/rosary#pray-along", "The Rosary"], ["/prayer/divine-mercy#how", "The Divine Mercy Chaplet"], ["/prayer/scripture#lectio", "Lectio divina"]];
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold";
const MENU: [string, string][] = [["prayers", "Prayers"], ["begin", "Begin"], ["day", "Through the day"], ["church", "Rosary & prayers"], ["devotions", "Novenas"], ["confession", "Confession"], ["year", "Church's year"], ["seasons", "Every season"]];
const icon = {
  novena: <path d="M12 3c1.5 2 2.5 3.3 2.5 4.8a2.5 2.5 0 0 1-5 0C9.5 6.3 10.5 5 12 3zM9.5 11h5v10h-5zM7 21h10" />,
  confession: (
    <>
      <circle cx="8" cy="16" r="4" />
      <path d="m11 13 8.5-8.5M16 8l2 2M14 10l2 2" />
    </>
  ),
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
};
const collection = (s: string) => {
  const c = getPrayerCollection(s)!;
  return { href: `/prayer/${s}`, title: c.title, description: c.short, eyebrow: collectionLabel[s] };
};

export default function PrayPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header>
        <ArtHeader at={["page", "pray"]}>
          <h1 className="type-h1 text-ink">Pray</h1>
          <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
            Prayer is a conversation with God, who always takes the first step. Choose prayers for every part of the day and
            the treasured prayers of the Church. Take what helps you; there is nothing to complete or keep track of.
          </p>
          <p className="mt-3 max-w-2xl text-ink-soft">
            For today&apos;s readings, saint and prayers, open{" "}
            <Link href="/today" className="font-medium text-accent underline">Today</Link>.
          </p>
        </ArtHeader>
        <nav aria-label="On this page" className="mt-5">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {MENU.map(([id, label]) => (
              <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <section id="prayers" aria-labelledby="g-prayers" className="scroll-mt-6">
        <SectionTitle id="g-prayers">Pray a prayer now</SectionTitle>
        <ul className="flex flex-wrap gap-2">
          {COMMON.map(([id, label]) => <li key={id}><Link href={prayerHref(id)} className={chip}>{label}</Link></li>)}
        </ul>
        <p className="mt-4 font-semibold text-ink">Pray along with a recording</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {PRAY_ALONG.map(([href, label]) => <li key={href}><Link href={href} className={chip}>{label}</Link></li>)}
        </ul>
      </section>

      {groups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`g-${g.slugs[0]}`} className="scroll-mt-6">
          {/* Heading ids as before NE1 (g-learning-to-pray, g-morning, g-essential-prayers, g-scripture), for old links. */}
          <SectionTitle id={`g-${g.slugs[0]}`}>{g.title}</SectionTitle>
          <ul className="grid gap-3 md:grid-cols-2">
            {g.slugs.map((s) => <li key={s}><CardLink {...collection(s)} /></li>)}
          </ul>
        </section>
      ))}

      <section id="devotions" aria-labelledby="g-devotions" className="scroll-mt-6">
        <SectionTitle id="g-devotions">Novenas and devotions</SectionTitle>
        <GuideCard
          href="/novenas-and-devotions"
          title="Novenas and Devotions"
          description="Established novenas and devotions, from the Holy Spirit and Divine Mercy to the Sacred Heart and St. Joseph, with trusted complete prayers."
          icon={icon.novena}
          links={novenas.map((n) => ({ href: `/novenas-and-devotions#novena-${n.id}`, label: n.name }))}
        />
      </section>

      <section id="confession" aria-labelledby="g-examination" className="scroll-mt-6">
        <SectionTitle id="g-examination">Examine your conscience and prepare for Confession</SectionTitle>
        <GuideCard
          href="/examination-of-conscience"
          title="Examination of Conscience"
          description="A short daily Examen, how to prepare for Confession, and trusted examinations for every stage of life."
          icon={icon.confession}
          links={[{ href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }, { href: "/prayer/evening", label: "Evening prayer and the Examen" }]}
        />
      </section>

      <section id="year" aria-labelledby="g-journeys" className="scroll-mt-6">
        <SectionTitle id="g-journeys">Through the Church&apos;s year</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li><CardLink href="/spiritual-journeys" title="Seasonal Spiritual Journeys" description="Prayers, Scripture, Bible studies and devotions for Advent, Christmas, Ordinary Time, Lent, Holy Week, Easter and Pentecost." /></li>
          <li><CardLink href="/bible-study" title="Liturgical Bible Study" description="Study each Sunday's readings with the Church: Years A, B and C." /></li>
          <li><CardLink href="/today" title="Daily Catholic Companion" description="Today's celebration and readings, and prayer for the morning, the day and the evening." /></li>
          <li><CardLink href="/liturgical-calendar" title="Liturgical Calendar" description="The seasons, feasts and saints of the Church's year." /></li>
          <li className="md:col-span-2"><CardLink href="/category/church-year" title="The Church Year" description="Advent, Christmas, Lent, Holy Week, Easter and Pentecost, and the holy days of obligation: what they mean." /></li>
        </ul>
      </section>

      <section id="seasons" aria-labelledby="g-seasons-of-life" className="scroll-mt-6">
        <SectionTitle id="g-seasons-of-life">In every season of life</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li><CardLink {...collection("seasons-of-life")} /></li>
          <li><CardLink {...collection("spiritual-protection")} /></li>
          <li><CardLink href="/life" title="Faith Through Every Season of Life" description="God's love, mercy and hope for whatever you are living through: grief, fear, hardship, family, work." /></li>
          <li>
            <GuideCard href="/category/spiritual-warfare" title="Spiritual Warfare" description="Christ's victory over evil: resisting temptation, growing in virtue, and the Church's teaching on spiritual protection." icon={icon.shield} />
          </li>
        </ul>
      </section>

      <section id="understand" aria-labelledby="g-understand" className="scroll-mt-6">
        <SectionTitle id="g-understand">Learn about prayer</SectionTitle>
        <Chips slugs={["what-is-prayer", "how-to-pray", "basic-catholic-prayers", "our-father", "hail-mary", "sign-of-the-cross", "the-rosary"]} more={[{ href: "/category/prayer", label: "All about prayer" }, { href: "/start#daily-life", label: "A simple daily rhythm for beginners" }]} />
      </section>
    </div>
  );
}
