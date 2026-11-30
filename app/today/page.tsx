import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, GuideCard, MediaList, PdfGuide, ResourceList, SectionTitle } from "@/components/cards";
import { TodayHeader, TodayReadings, TodayReflection, TodaySaint, TodaySeason, TodayStudy, type SaintCard } from "@/components/today";
import { getTopic, resourcesFor } from "@/content";
import { celebrationTopics, dailyReflection, reflectionOrder, saintProfiles, seasonTopics, todayHold, todayPrayer, todaySections } from "@/content/today";
import { getPrayerCollection, prayers } from "@/content/prayers";
import { PrayerCard } from "@/components/prayer";
import { TodayJourney, TodayNovena } from "@/components/today-seasonal";
import { quickLink as topic } from "@/components/quick-link";
import { EXAMINATION_HREF, dailyExamen } from "@/content/examination";

export const metadata: Metadata = {
  title: "Today with Christ",
  description: "Today's celebration, Mass readings and prayer: something for the morning, the day and the evening.",
  // Development stage (DL2): not offered to search engines until the calendar's reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Today with Christ. The prayer and learning links are existing content, prerendered here (content/today.ts);
// the date-dependent parts are small browser islands (components/today.tsx) reading the shared calendar files.
const topicCards = (slugs: string[]) =>
  slugs.map((s) => {
    const t = getTopic(s)!;
    return { href: `/topic/${s}`, title: t.question, description: t.summary.match(/^.*?[.?!](\s|$)/)?.[0].trim() ?? t.summary };
  });
// Saint of the Day: the few words Today shows for each profile it may present (the first sentence of the summary
// and the opening of the first lesson). Profiles held for specialist review carry their title only.
// Abbreviations such as "St." and "Sts." do not end a sentence.
const firstSentences = (s: string, n: number) =>
  (s.replace(/\b(Sts?|Bl|Fr|Mt|Jn|Lk|Mk)\./g, "$1\u0000").match(/[^.?!]+[.?!]+(?:[”"’)]+)?(\s|$)/g) ?? [s]).slice(0, n).join("").trim().replace(/\u0000/g, ".");
const saintCards: Record<string, SaintCard> = Object.fromEntries(
  [...new Set([...Object.values(saintProfiles), ...reflectionOrder, ...Object.values(celebrationTopics)])].map((slug) => {
    const t = getTopic(slug)!;
    const featured = t.profile && !todayHold.includes(slug);
    return [slug, featured ? { title: t.title, intro: firstSentences(t.summary, 1), lesson: firstSentences(t.profile!.lessons[0], 2) } : { title: t.title }];
  }),
);

function Part({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6">
      <SectionTitle id={id}>{title}</SectionTitle>
      <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">{intro}</p>
      <div className="space-y-6">{children}</div>
    </section>
  );
}
function Sub({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 id={id} className="type-h3 mb-3 scroll-mt-6 text-ink">{title}</h3>
      {children}
    </div>
  );
}
function PrayerLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {slugs.map((s) => {
        const c = getPrayerCollection(s)!;
        return <li key={s}><CardLink href={`/prayer/${s}`} eyebrow="Prayer Companion" title={c.title} description={c.short} /></li>;
      })}
    </ul>
  );
}
function Cards({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {topicCards(slugs).map((c) => <li key={c.href}><CardLink {...c} /></li>)}
    </ul>
  );
}

export default function TodayPage() {
  const [lectioGuide, lectioVideo] = resourcesFor(todaySections.reflection.resources);
  return (
    <div className="measure mx-auto max-w-5xl space-y-12">
      <header>
        <h1 className="type-h1 text-ink">Today with Christ</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Something for your day: the Church&apos;s celebration and readings, and simple ways to pray in the morning,
          through the day and in the evening. Take what helps you; there is nothing to complete.
        </p>
        {/* F3B: a compact in-page menu, one scrollable row on phones (no script; plain anchors to existing sections). */}
        <nav aria-label="On this page" className="mt-5">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {[["morning", "Morning"], ["readings", "Scripture"], ["walking", "Through the day"], ["evening", "Evening"], ["study", "Bible study"], ["live", "Sacraments"]].map(([id, label]) => (
              <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-label="Today's celebration" className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <TodayHeader />
      </section>

      <Part id="morning" title="Morning with God" intro="Begin the day with God: offer it to him, and hear his word.">
        <Sub title="Morning prayer">
          <div className="space-y-3">
            <PrayerCard prayer={prayers[todayPrayer.morning.inline]} />
            <PrayerLinks slugs={todayPrayer.morning.collections} />
            <Cards slugs={todaySections.morning.topics} />
          </div>
        </Sub>
        <Sub title="Today's Mass readings" id="readings">
          <TodayReadings />
        </Sub>
        <Sub title="Reflecting on the Gospel">
          <div className="space-y-3">
            <TodayReflection reflection={dailyReflection} />
            <PdfGuide resource={lectioGuide} />
            <MediaList resources={[lectioVideo]} />
            <Cards slugs={todaySections.reflection.topics} />
          </div>
        </Sub>
      </Part>

      <Part id="walking" title="Walking with God" intro="Carry your faith into the day: in the Church's season, in prayer, and in love for others.">
        <Sub title="This season">
          <TodaySeason seasons={seasonTopics} />
          <div className="mt-3"><TodayJourney /></div>
        </Sub>
        <section aria-labelledby="saint" className="scroll-mt-6">
          <h3 id="saint" className="type-h3 mb-3 text-ink">Saint of the day</h3>
          <TodaySaint cards={saintCards} />
        </section>
        <Sub title="Prayer and virtue through the day">
          <div className="space-y-3">
            <PrayerLinks slugs={todayPrayer.walking.collections} />
            <TodayNovena />
            <p><Link href="/novenas-and-devotions" className="inline-flex min-h-11 items-center font-medium text-accent underline">Novenas and devotions</Link></p>
            <Cards slugs={todaySections.walking.topics} />
          </div>
          <div className="mt-3"><MediaList resources={resourcesFor(todaySections.walking.resources)} /></div>
        </Sub>
      </Part>

      <Part id="evening" title="Evening with God" intro="End the day with gratitude, and rest in God's mercy.">
        <PrayerCard prayer={prayers[todayPrayer.evening.inline]} />
        <Sub title="Look back with God">
          <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
            <p className="text-ink-soft">A short Examen, if it helps tonight. On a hard day, simply thank God and rest.</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-ink">
              {dailyExamen.map((s) => <li key={s.title}><span className="font-semibold">{s.title}.</span> {s.text}</li>)}
            </ol>
            <p className="mt-4">
              <Link href={EXAMINATION_HREF} className="inline-flex min-h-11 items-center font-medium text-accent underline">Examination of Conscience: the Examen and preparing for Confession</Link>
            </p>
          </div>
        </Sub>
        <PrayerLinks slugs={todayPrayer.evening.collections} />
        <Cards slugs={todaySections.evening.topics} />
      </Part>

      <Part id="study" title="This Week's Bible Study" intro="Prepare for Sunday by reading its Scripture during the week.">
        <CardLink href="/bible-study#this-sunday" eyebrow="Liturgical Bible Study" title="Study this Sunday's readings" description="Read, understand, explore, reflect, pray and live: a short guide to the coming Sunday, for personal study, family or group." />
        <TodayStudy />
        <Cards slugs={todaySections.study.topics} />
        <ResourceList resources={resourcesFor(todaySections.study.resources)} />
      </Part>

      <section aria-labelledby="live">
        <SectionTitle id="live">Live the Faith</SectionTitle>
        <GuideCard
          href="/live"
          title="Live the Catholic Faith"
          description="Mass, Confession, the sacraments, prayer and becoming Catholic: every guide in one place."
          icon={<path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M4 21h16M10 21v-4.5a2 2 0 0 1 4 0V21" />}
          links={[
            topic("what-happens-at-mass", "The Mass, step by step"),
            topic("how-to-go-to-confession", "How to go to Confession"),
            topic("how-to-pray", "How to pray"),
            { href: "/prayer", label: "Prayer Companion" },
            { href: "/find-a-parish", label: "Find a parish" },
          ]}
        />
        <p className="mt-4">
          <Link href="/liturgical-calendar" className="inline-flex min-h-11 items-center font-medium text-accent underline">Open the Liturgical Calendar</Link>
        </p>
      </section>
    </div>
  );
}
