import type { Metadata } from "next";
import { CardLink, GuideCard, SectionTitle } from "@/components/cards";
import { Chips } from "@/components/topic-lists";
import Link from "next/link";
import { getPrayerCollection, prayerHref } from "@/content/prayers";
import { novenas } from "@/content/devotions";
import { ArtHeader } from "@/components/artwork";
import { ArtImage } from "@/components/art-image";
import { artFor } from "@/content/art";

export const metadata: Metadata = {
  title: "Pray",
  description: "Begin praying now: prayers for the morning, the day and the evening, the Rosary, the Divine Mercy Chaplet, novenas and devotions, Confession, and every season of life.",
  // Development stage (DL3): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Pray (NE1, 2026-12-11; reorganized around what people come to do, 2026-12-18). The primary prayer destination: every
// prayer collection (content/prayers.ts), novenas and devotions, Confession, the Church's year and spiritual
// protection. Nothing here is new content; every link leads to an existing page. The way in comes first (five ways to
// begin, then the most-used prayers), then: spending time with God through the day, the treasures of Catholic prayer,
// prayer in every season of life, the Church's year, and understanding prayer. Every section anchor and heading id
// from before is kept (#prayers, #begin, #day, #church, #sacraments, #devotions, #confession, #year, #seasons,
// #understand; g-learning-to-pray, g-morning, g-essential-prayers, g-scripture, g-devotions, g-examination,
// g-journeys, g-seasons-of-life, g-understand). Today (/today) is its own destination with a different purpose, the
// day itself (2026-12-12), so Pray points to it rather than repeating its card.

// NE2 (owner-approved): the twelve most-used prayers, each opening at its text (content/prayers.ts prayerHref).
const COMMON: [string, string][] = [
  ["sign-of-the-cross", "Sign of the Cross"], ["our-father", "Our Father"], ["hail-mary", "Hail Mary"], ["glory-be", "Glory Be"],
  ["apostles-creed", "Apostles' Creed"], ["act-of-contrition", "Act of Contrition"], ["memorare", "Memorare"], ["st-michael", "St Michael"],
  ["angelus", "Angelus"], ["morning-offering", "Morning Offering"], ["angel-of-god", "Guardian Angel"], ["eternal-rest", "Eternal Rest"],
];
// Where the existing pray-along recordings are, next to the praying.
const PRAY_ALONG: [string, string][] = [["/prayer/rosary#pray-along", "The Rosary"], ["/prayer/divine-mercy#how", "The Divine Mercy Chaplet"], ["/prayer/scripture#lectio", "Lectio divina"]];
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold";
// Sections of this page; the labels wrap (no hidden sideways scrolling). "Learn about prayer" names the teaching (NE2).
const MENU: [string, string][] = [["prayers", "Pray now"], ["day", "Through the day"], ["church", "Treasures of prayer"], ["seasons", "Seasons of life"], ["year", "Church's year"], ["understand", "Learn about prayer"]];
const svg = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const icon = {
  day: <path d="M12 3v2M12 19v2M5.6 5.6 7 7M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
  rosary: (
    <>
      {/* Beads in a loop, the centrepiece and a small cross below. */}
      <circle cx="10.4" cy="2.9" r="1.1" /> <circle cx="7.8" cy="4.7" r="1.1" /> <circle cx="6.8" cy="7.8" r="1.1" /> <circle cx="7.8" cy="10.9" r="1.1" /> <circle cx="10.4" cy="12.7" r="1.1" /> <circle cx="13.6" cy="12.7" r="1.1" /> <circle cx="16.2" cy="10.9" r="1.1" /> <circle cx="17.2" cy="7.8" r="1.1" /> <circle cx="16.2" cy="4.7" r="1.1" />
      <path d="M12 13v8.5M9.8 16.8h4.4" />
    </>
  ),
  book: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  seed: <path d="M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z" />,
  novena: <path d="M12 3c1.5 2 2.5 3.3 2.5 4.8a2.5 2.5 0 0 1-5 0C9.5 6.3 10.5 5 12 3zM9.5 11h5v10h-5zM7 21h10" />,
  confession: (
    <>
      <circle cx="8" cy="16" r="4" />
      <path d="m11 13 8.5-8.5M16 8l2 2M14 10l2 2" />
    </>
  ),
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
};
// Five ways in, near the top: daily prayer, the Rosary, the essential prayers, help in hard times, and beginning.
const START: { href: string; title: string; note: string; glyph: React.ReactNode }[] = [
  { href: "#day", title: "Daily prayer", note: "Morning, day, evening", glyph: icon.day },
  { href: "/prayer/rosary", title: "The Rosary", note: "Today's mysteries", glyph: icon.rosary },
  { href: "/prayer/essential-prayers", title: "Essential prayers", note: "Prayers to know by heart", glyph: icon.book },
  { href: "#seasons", title: "When life is hard", note: "Grief, fear, illness", glyph: icon.heart },
  { href: "/prayer/learning-to-pray", title: "Learning to pray", note: "New to prayer? Begin here", glyph: icon.seed },
];
const collection = (s: string) => {
  const c = getPrayerCollection(s)!;
  return { href: `/prayer/${s}`, title: c.title, description: c.short };
};
// The devotions given a work of art (content/art.ts, prayer), so the great devotions stand out among the treasures.
const FEATURED = ["rosary", "divine-mercy", "stations-of-the-cross", "eucharist"];
const OTHER_TREASURES = ["essential-prayers", "marian", "liturgy-of-the-hours"];
const seasons = getPrayerCollection("seasons-of-life")!;
// The Church's year: the existing destinations, as a compact list of links with a line each.
function YearLink({ href, title, note }: { href: string; title: string; note: string }) {
  return (
    <li className="border-t border-line">
      <Link href={href} className="group flex min-h-11 flex-col justify-center py-2.5">
        <span className="font-medium text-accent group-hover:underline">{title}</span>
        <span className="text-base leading-snug text-ink-soft">{note}</span>
      </Link>
    </li>
  );
}

export default function PrayPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header>
        <ArtHeader at={["page", "pray"]} compactPhone>
          <h1 className="type-h1 text-ink">Pray</h1>
          <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
            Prayer is a conversation with God, who always takes the first step. Take what helps you; there is nothing to
            complete or keep track of. For today&apos;s readings, saint and prayers, open{" "}
            <Link href="/today" className="font-medium text-accent underline">Today</Link>.
          </p>
        </ArtHeader>

        {/* Five ways to begin, one tap each. */}
        <nav aria-label="Ways to begin" className="mt-6">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {START.map((x, i) => (
              <li key={x.href} className={i === START.length - 1 ? "max-sm:col-span-2" : ""}>
                <Link href={x.href} className="flex h-full min-h-16 items-start gap-2.5 rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
                    <svg {...svg} className="size-5">{x.glyph}</svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block leading-snug font-semibold text-ink">{x.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{x.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav id="sections" aria-label="On this page" className="mt-5 scroll-mt-6">
          <ul className="flex flex-wrap gap-x-1 gap-y-0">
            {MENU.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full px-3 font-medium text-accent underline decoration-line underline-offset-4 hover:bg-tint hover:decoration-accent">{label}</a></li>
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

      <section id="day" aria-labelledby="g-morning" className="scroll-mt-6">
        {/* Heading ids as before NE1 (g-morning, g-learning-to-pray), for old links. */}
        <SectionTitle id="g-morning">Spend time with God</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          {["morning", "through-the-day", "evening"].map((s) => <li key={s}><CardLink {...collection(s)} /></li>)}
          <li id="begin" className="scroll-mt-6">
            <div id="g-learning-to-pray" className="scroll-mt-6">
              <CardLink {...collection("learning-to-pray")} eyebrow="New to prayer? Begin here" />
            </div>
          </li>
        </ul>
      </section>

      <section id="church" aria-labelledby="g-essential-prayers" className="scroll-mt-6">
        <SectionTitle id="g-essential-prayers">The treasures of Catholic prayer</SectionTitle>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FEATURED.map((s) => {
            const c = getPrayerCollection(s)!;
            const a = artFor("prayer", s);
            return (
              <li key={s}>
                <Link href={`/prayer/${s}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-gold hover:bg-tint">
                  {a && <ArtImage art={a} decorative sizes="(min-width: 64rem) 15rem, 50vw" crop="wide" />}
                  <span className="flex-1 p-3">
                    <span className="block leading-snug font-semibold text-ink group-hover:text-accent">{c.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft max-sm:hidden">{c.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[0.875rem] text-ink-soft">
          Art:{" "}
          {FEATURED.map((s, i) => {
            const a = artFor("prayer", s)!;
            return <span key={s}>{i > 0 && "; "}<Link href={`/sacred-art#${a.id}`} className="underline decoration-line underline-offset-4 hover:text-accent"><cite className="not-italic">{a.title}</cite>, {a.artist}</Link></span>;
          })}.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {OTHER_TREASURES.map((s) => <li key={s}><CardLink {...collection(s)} /></li>)}
          {/* #sacraments and g-scripture: the anchors of the former "With Scripture and the sacraments" group. */}
          <li id="sacraments" className="scroll-mt-6"><div id="g-scripture" className="scroll-mt-6"><CardLink {...collection("scripture")} /></div></li>
        </ul>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div id="devotions" className="scroll-mt-6">
            <GuideCard
              compact
              headingId="g-devotions"
              href="/novenas-and-devotions"
              title="Novenas and Devotions"
              description="Established novenas and devotions, from the Holy Spirit and Divine Mercy to the Sacred Heart and St. Joseph, with trusted complete prayers."
              icon={icon.novena}
              links={novenas.map((n) => ({ href: `/novenas-and-devotions#novena-${n.id}`, label: n.name }))}
            />
          </div>
          <div id="confession" className="scroll-mt-6">
            <GuideCard
              compact
              headingId="g-examination"
              href="/examination-of-conscience"
              title="Examination of Conscience and Confession"
              description="A short daily Examen, how to prepare for Confession, and trusted examinations for every stage of life."
              icon={icon.confession}
              links={[{ href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }, { href: "/prayer/evening", label: "Evening prayer and the Examen" }]}
            />
          </div>
        </div>
      </section>

      <section id="seasons" aria-labelledby="g-seasons-of-life" className="scroll-mt-6">
        <SectionTitle id="g-seasons-of-life">Prayer in every season of life</SectionTitle>
        <p className="mb-3 max-w-2xl text-ink">Whatever you are carrying, you can bring it to God. Choose what you are living through:</p>
        <ul className="flex flex-wrap gap-2">
          {seasons.sections.map((x) => <li key={x.id}><Link href={`/prayer/seasons-of-life#${x.id}`} className={chip}>{x.title}</Link></li>)}
        </ul>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          <li><CardLink {...collection("seasons-of-life")} /></li>
          <li><CardLink {...collection("spiritual-protection")} icon={icon.shield} /></li>
          <li><CardLink href="/life" title="Faith Through Every Season of Life" description="God's love, mercy and hope for whatever you are living through: grief, fear, hardship, family, work." /></li>
          <li>
            <GuideCard compact href="/category/spiritual-warfare" title="Spiritual Warfare" description="Christ's victory over evil: resisting temptation, growing in virtue, and the Church's teaching on spiritual protection." icon={icon.shield} />
          </li>
        </ul>
      </section>

      <section id="year" aria-labelledby="g-journeys" className="scroll-mt-6">
        <SectionTitle id="g-journeys">Prayer through the Church&apos;s year</SectionTitle>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          <YearLink href="/spiritual-journeys" title="Seasonal Spiritual Journeys" note="Prayers, Scripture, Bible studies and devotions for Advent, Christmas, Ordinary Time, Lent, Holy Week, Easter and Pentecost." />
          <YearLink href="/bible-study" title="Liturgical Bible Study" note="Study each Sunday's readings with the Church: Years A, B and C." />
          <YearLink href="/today" title="Daily Catholic Companion" note="Today's celebration and readings, and prayer for the morning, the day and the evening." />
          <YearLink href="/liturgical-calendar" title="Liturgical Calendar" note="The seasons, feasts and saints of the Church's year." />
          <YearLink href="/category/church-year" title="The Church Year" note="Advent, Christmas, Lent, Holy Week, Easter and Pentecost, and the holy days of obligation: what they mean." />
        </ul>
      </section>

      <section id="understand" aria-labelledby="g-understand" className="scroll-mt-6">
        <SectionTitle id="g-understand">Understanding Catholic prayer</SectionTitle>
        <Chips slugs={["what-is-prayer", "how-to-pray", "basic-catholic-prayers", "our-father", "hail-mary", "sign-of-the-cross", "the-rosary"]} more={[{ href: "/category/prayer", label: "All about prayer" }, { href: "/start#daily-life", label: "A simple daily rhythm for beginners" }]} />
      </section>
    </div>
  );
}
