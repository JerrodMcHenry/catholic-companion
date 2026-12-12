import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, MediaList, PdfGuide, ResourceList, SectionTitle } from "@/components/cards";
import { TodayHeader, TodayReadings, TodayReflection, TodayRosary, TodaySaint, TodaySeason, TodayStudy, type SaintCard } from "@/components/today";
import { getTopic, resourcesFor } from "@/content";
import { celebrationTopics, dailyReflection, reflectionOrder, saintProfiles, seasonTopics, todayHold, todayPrayer, todaySections } from "@/content/today";
import { getPrayerCollection, mysteries, prayers, rosaryRecordings } from "@/content/prayers";
import { PrayerCard } from "@/components/prayer";
import { TodayJourney, TodayNovena } from "@/components/today-seasonal";
import { EXAMINATION_HREF, dailyExamen } from "@/content/examination";

export const metadata: Metadata = {
  title: "Daily Catholic Companion",
  description: "Today's celebration, Mass readings and prayer: something for the morning, the day and the evening.",
  // Development stage (DL2): not offered to search engines until the calendar's reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// The Daily Catholic Companion (F3D; called Today with Christ before, at the same route /today). The prayer and learning links are existing content, prerendered here (content/today.ts);
// the date-dependent parts are small browser islands (components/today.tsx) reading the shared calendar files.
// F3C: arranged around what someone wants from the day: the celebration, Scripture, prayer in the morning, through
// the day and in the evening, the Rosary, the saint, the season, Sunday, and the practice of the faith. Recurring
// guides (how to read Scripture, Lectio Divina, the virtues) sit in closed disclosures, so the daily parts come first.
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

const firstSentence = (s: string) => s.match(/^.*?[.?!](\s|$)/)?.[0].trim() ?? s;
// This season: each season's first topic with its opening sentence (existing text), then any further topics.
const seasons = Object.fromEntries(
  Object.entries(seasonTopics).map(([k, list]) => [k, list.map((s, i) => ({ ...s, meaning: i === 0 ? firstSentence(getTopic(s.slug)!.summary) : undefined }))]),
);
// The five mysteries of each set, for Today's Rosary (titles only; the Rosary page has their Scripture), with the
// set's source-verified guided recording.
const mysterySets = mysteries.map((m) => {
  const [w, l] = resourcesFor([rosaryRecordings[m.set].watch, rosaryRecordings[m.set].listen]);
  return { set: m.set, days: m.days, titles: m.items.map((i) => i[0]), recording: w && { watch: w.url, listen: l?.url, duration: w.duration } };
});

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6">
      <SectionTitle id={id}>{title}</SectionTitle>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
/** A time of day inside "Pray today": its own heading and anchor (the F3B anchors #morning, #walking and #evening). */
function Time({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6 space-y-3">
      <h3 id={id} className="type-h3 text-ink">{title}</h3>
      {children}
    </section>
  );
}
/** A closed disclosure for recurring guides, so they are one tap away without being scrolled past every day. */
function More({ summary, children }: { summary: string; children: React.ReactNode }) {
  return (
    <details className="rounded-xl border border-line bg-card p-3 sm:p-4">
      <summary className="min-h-11 cursor-pointer content-center font-semibold text-accent">{summary}</summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}
const collection = (s: string, title?: string) => {
  const c = getPrayerCollection(s)!;
  return { href: `/prayer/${s}`, title: title ?? c.title, description: c.short };
};
function Links({ items, cols = true }: { items: { href: string; title: string; description?: string; eyebrow?: string }[]; cols?: boolean }) {
  return (
    <ul className={`grid gap-3 ${cols ? "md:grid-cols-2" : ""}`}>
      {items.map((c) => <li key={c.href}><CardLink {...c} /></li>)}
    </ul>
  );
}

const MENU = [["readings", "Scripture"], ["pray", "Pray"], ["rosary", "Rosary"], ["saint", "Saint"], ["season", "Season"], ["study", "Sunday"], ["live", "Live the faith"]];

export default function TodayPage() {
  const [lectioGuide, lectioVideo] = resourcesFor(todaySections.reflection.resources);
  return (
    <div className="measure mx-auto max-w-5xl space-y-12">
      <header>
        <h1 className="type-h1 text-ink">Daily Catholic Companion</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Something for your day: the Church&apos;s celebration and readings, and simple ways to pray in the morning,
          through the day and in the evening. Take what helps you; there is nothing to complete.
        </p>
        {/* F3B: a compact in-page menu, one scrollable row on phones (no script; plain anchors to existing sections). */}
        <nav aria-label="On this page" className="mt-5">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {MENU.map(([id, label]) => (
              <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-label="Today's celebration" className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <TodayHeader />
      </section>

      <Part id="readings" title="Today's Scripture">
        <TodayReadings />
        <TodayReflection reflection={dailyReflection} />
        <More summary="How to pray and study with Scripture">
          <PdfGuide resource={lectioGuide} />
          <MediaList resources={[lectioVideo]} />
          <Links items={topicCards([...new Set([...todaySections.reflection.topics, ...todaySections.study.topics])])} />
          <ResourceList resources={resourcesFor(todaySections.study.resources)} />
        </More>
      </Part>

      <Part id="pray" title="Pray today">
        <Time id="morning" title="Morning with God">
          <PrayerCard prayer={prayers[todayPrayer.morning.inline]} />
          <Links items={[collection("morning", "More morning prayers"), collection("essential-prayers")]} />
        </Time>
        <Time id="walking" title="Throughout the day">
          <Links
            items={[
              { href: "/prayer/through-the-day#angelus", title: "The Angelus", description: "At morning, noon and evening; the Regina Caeli takes its place in Easter Time." },
              { href: "#rosary", title: "Today's Rosary", description: "Today's suggested mysteries, below." },
              { href: "/prayer/divine-mercy", title: "The Divine Mercy Chaplet", description: getPrayerCollection("divine-mercy")!.short },
              { href: "/prayer/through-the-day#short", title: "Short prayers", description: "A few words to turn to God at any moment." },
              collection("through-the-day", "More prayers through the day"),
              { href: "/prayer", title: "Pray", description: "Every prayer and devotion in one place." },
            ]}
          />
        </Time>
        <Time id="evening" title="Evening with God">
          <PrayerCard prayer={prayers[todayPrayer.evening.inline]} />
          <More summary="Look back with God: a short Examen">
            <p className="text-ink-soft">A short Examen, if it helps tonight. On a hard day, simply thank God and rest.</p>
            <ol className="list-decimal space-y-1.5 pl-6 text-ink">
              {dailyExamen.map((s) => <li key={s.title}><span className="font-semibold">{s.title}.</span> {s.text}</li>)}
            </ol>
            <p><Link href={EXAMINATION_HREF} className="inline-flex min-h-11 items-center font-medium text-accent underline">Examination of Conscience: the Examen and preparing for Confession</Link></p>
          </More>
          <Links items={todayPrayer.evening.collections.map((s) => collection(s, s === "evening" ? "More evening prayers" : undefined))} />
        </Time>
        <More summary="Growing in daily prayer and virtue">
          <Links items={topicCards([...todaySections.morning.topics, ...todaySections.walking.topics, ...todaySections.evening.topics])} />
          <MediaList resources={resourcesFor(todaySections.walking.resources)} />
        </More>
      </Part>

      <Part id="rosary" title="Today's Rosary">
        <TodayRosary sets={mysterySets} />
      </Part>

      <Part id="saint" title="Saint of the day">
        <TodaySaint cards={saintCards} />
      </Part>

      <Part id="season" title="This season">
        <TodaySeason seasons={seasons} />
        <TodayJourney />
        <TodayNovena />
        <p><Link href="/novenas-and-devotions" className="inline-flex min-h-11 items-center font-medium text-accent underline">Novenas and devotions</Link></p>
      </Part>

      <Part id="study" title="This Week's Bible Study">
        <TodayStudy />
      </Part>

      <Part id="live" title="Live the Faith">
        <Links
          items={[
            { href: "/topic/what-happens-at-mass", title: "The Mass, step by step" },
            { href: "/topic/how-to-go-to-confession", title: "How to go to Confession" },
            { href: EXAMINATION_HREF, title: "Examination of Conscience" },
            { href: "/prayer", title: "Pray: every prayer and devotion" },
            { href: "/novenas-and-devotions", title: "Novenas and Devotions" },
            { href: "/spiritual-journeys", title: "Spiritual Journeys" },
            { href: "/liturgical-calendar", title: "Liturgical Calendar" },
            { href: "/find-a-parish", title: "Find a parish" },
          ]}
        />
        <p><Link href="/live" className="inline-flex min-h-11 items-center font-medium text-accent underline">Live the Faith: every season of life, the moral life, Mass, Confession and your parish</Link></p>
      </Part>
    </div>
  );
}
