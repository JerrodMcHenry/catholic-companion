import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, MediaList, PdfGuide, ResourceList } from "@/components/cards";
import { PrayerTile, RosaryTile, SaintTile, SeasonTile, SundayTile, Tile, TodayHeader, TodayReadings, TodayReflection, TodayRosary, TodaySaint, TodaySeason, TodayStudy, type SaintCard } from "@/components/today";
import { PrayerTimes, TodayMenu, TodayViews } from "@/components/today-views";
import { TODAY_BOOT, TODAY_VIEWS } from "@/lib/today-views";
import { ReadingsNote } from "@/components/liturgical-day-parts";
import { ArtCaption, ArtImage } from "@/components/art-image";
import { Glyph } from "@/components/explorer-ui";
import { getTopic, resourcesFor } from "@/content";
import { celebrationTopics, dailyReflection, reflectionOrder, saintProfiles, seasonTopics, todayHold, todayPrayer, todaySections } from "@/content/today";
import { getPrayerCollection, mysteries, prayers, rosaryRecordings } from "@/content/prayers";
import { PrayerCard } from "@/components/prayer";
import { TodayJourney, TodayNovena } from "@/components/today-seasonal";
import { EXAMINATION_HREF, dailyExamen } from "@/content/examination";
import { artFor, artMap } from "@/content/art";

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
// 2026-12-15: one view at a time (components/today-views.tsx). The Overview names the day and offers every part in one
// tap; each part is its own view at its old anchor. Without JavaScript every view shows, in this order.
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
    return [slug, featured ? { title: t.title, intro: firstSentences(t.summary, 1), lesson: firstSentences(t.profile!.lessons[0], 2), art: artFor("topic", slug) } : { title: t.title }];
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

/** One view: its heading carries the section's anchor from before (#readings, #pray…). */
function Part({ id, view, title, children }: { id: string; view: string; title: string; children: React.ReactNode }) {
  return (
    <section data-view={view} aria-labelledby={id} className="pt-6 sm:pt-8">
      <h2 id={id} data-panel-title className="type-h2 mb-4 scroll-mt-24 text-ink outline-none">{title}</h2>
      <div className="space-y-4">{children}</div>
      <ViewEnd view={view} />
    </section>
  );
}
/** The end of a view: back to the Overview, or on to the next part of the day (only with JavaScript, when one view
 *  shows at a time; without it the next part simply follows). */
function ViewEnd({ view }: { view: string }) {
  const i = TODAY_VIEWS.findIndex((v) => v.id === view);
  const next = TODAY_VIEWS[i + 1];
  const cls = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-4 font-medium text-accent transition-colors hover:border-gold";
  return (
    <nav aria-label="More of today" className="today-js mt-8 flex flex-wrap justify-between gap-2 border-t border-line pt-4">
      <a href="#overview" className={cls}><span aria-hidden>←</span> Overview</a>
      {next && <a href={`#${next.id}`} className={cls}>Next: {next.label} <span aria-hidden>→</span></a>}
    </nav>
  );
}
/** A time of day inside "Pray today": its own heading and anchor (the F3B anchors #morning, #walking and #evening),
 *  with a small work of art beside the heading; the prayer itself comes first in the reading. */
function Time({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const art = artFor("today", id);
  return (
    <section data-period={id} aria-labelledby={id} className="scroll-mt-24 space-y-3">
      <div className="flex items-start justify-between gap-4">
        <h3 id={id} className="type-h3 scroll-mt-24 pt-1 text-ink">{title}</h3>
        {art && (
          <figure className="w-16 shrink-0 sm:w-20">
            <div className="overflow-hidden rounded-lg border border-line">
              <ArtImage art={art} crop="square" sizes="5rem" />
            </div>
            <ArtCaption art={art} caption="none" className="text-[0.75rem]" />
          </figure>
        )}
      </div>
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

const LIVE = [
  { href: "/mass", title: "The Holy Mass: understand, prepare and follow", glyph: "church" },
  { href: "/topic/what-happens-at-mass", title: "The Mass, step by step", glyph: "church" },
  { href: "/topic/how-to-go-to-confession", title: "How to go to Confession", glyph: "heart" },
  { href: EXAMINATION_HREF, title: "Examination of Conscience", glyph: "search" },
  { href: "/prayer", title: "Pray: every prayer and devotion", glyph: "flame" },
  { href: "/novenas-and-devotions", title: "Novenas and Devotions", glyph: "stars" },
  { href: "/spiritual-journeys", title: "Spiritual Journeys", glyph: "hills" },
  { href: "/liturgical-calendar", title: "Liturgical Calendar", glyph: "dawn" },
  { href: "/find-a-parish", title: "Find a parish", glyph: "city" },
  { href: "/life", title: "Faith through every season of life", glyph: "people" },
  { href: "/start", title: "The OCIA Companion: exploring the faith or becoming Catholic", glyph: "cross" },
];
const primaryBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-3.5 font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:px-5";
const secondaryBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent px-3.5 font-semibold text-accent transition-colors hover:bg-well sm:px-5";
const textLink = "inline-flex min-h-11 items-center font-medium text-accent underline";

export default function TodayPage() {
  const [lectioGuide, lectioVideo] = resourcesFor(todaySections.reflection.resources);
  const scriptureArt = artFor("today", "scripture");
  const liveArt = artFor("today", "live");
  return (
    <div className="measure mx-auto max-w-5xl">
      {/* Opens the view named in the address (or the Overview) before anything is drawn: components/today-views.tsx. */}
      <script dangerouslySetInnerHTML={{ __html: TODAY_BOOT }} />
      <header className="pb-3">
        <h1 className="type-h1 text-ink">Daily Catholic Companion</h1>
        <p className="mt-2 max-w-none text-ink-soft sm:text-lg">Jesus Christ is with you today. Listen to his word, pray, and take what helps you; there is nothing to complete.</p>
      </header>
      <TodayMenu />

      <TodayViews>
        {/* The Overview: the day, and every part of it one tap away. */}
        <div data-view="overview" id="overview" className="scroll-mt-24 space-y-5 pt-5">
          {/* On a wide screen the day's two first steps, Scripture and prayer, stand beside it. */}
          <div className="grid gap-3 lg:grid-cols-3">
            <section aria-label="Today's celebration" className="rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
              <TodayHeader
                art={artMap("season")}
                actions={
                  <>
                    <a href="#readings" className={primaryBtn}><Glyph name="book" className="size-5" />Read Scripture</a>
                    <a href="#pray" className={secondaryBtn}><Glyph name="flame" className="size-5" />Pray now</a>
                  </>
                }
              />
            </section>
            {/* On a phone the two buttons in the card above open the same views, so these tiles are left out there. */}
            <section aria-label="Scripture and prayer" className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <Tile
                  feature
                  href="#readings"
                  label="Today's Scripture"
                  title="The readings at Mass"
                  text="And Bishop Barron's reflection on the Gospel."
                  thumb={scriptureArt && <ArtImage art={scriptureArt} decorative crop="portrait" sizes="5rem" className="h-full" />}
                />
              </div>
              <div><PrayerTile art={artMap("today")} /></div>
            </section>
          </div>

          <section aria-label="More for today" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <RosaryTile sets={mysterySets} art={artMap("mystery")} />
            <SaintTile cards={saintCards} />
            <SeasonTile />
            <SundayTile />
          </section>

          {/* Growing in Faith (2026-12-15): for anyone on the way to the Church, or new to it, and for daily Catholic life. */}
          <section aria-labelledby="growing" className="grid scroll-mt-24 gap-3 rounded-2xl bg-tint px-4 py-4 sm:px-5 lg:grid-cols-3 lg:items-center">
            <div>
              <h2 id="growing" className="type-h3 text-ink">Growing in Faith</h2>
              <p className="mt-0.5 text-ink-soft">Wherever you are on your journey, take another step toward Christ today.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
              <li>
                <Tile href="/start" label="The OCIA Companion" title="Exploring the faith or becoming Catholic?" text="Your journey, step by step." thumb={<Glyph name="cross" className="size-7" />} />
              </li>
              <li>
                <Tile
                  href="#live"
                  label="Live the faith"
                  title="Mass, Confession, your parish and every season of life"
                  thumb={liveArt ? <ArtImage art={liveArt} decorative crop="square" sizes="4rem" className="h-full" /> : <Glyph name="heart" className="size-7" />}
                />
              </li>
            </ul>
          </section>
        </div>

        <Part id="readings" view="readings" title="Today's Scripture">
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <TodayReadings />
            <TodayReflection reflection={dailyReflection} art={scriptureArt} />
          </div>
          <More summary="About the readings and their sources">
            <ReadingsNote />
          </More>
          <More summary="How to pray and study with Scripture">
            <PdfGuide resource={lectioGuide} />
            <MediaList resources={[lectioVideo]} />
            <Links items={topicCards([...new Set([...todaySections.reflection.topics, ...todaySections.study.topics])])} />
            <ResourceList resources={resourcesFor(todaySections.study.resources)} />
          </More>
        </Part>

        <Part id="pray" view="pray" title="Pray today">
          <PrayerTimes />
          <Time id="morning" title="Morning with God">
            <PrayerCard prayer={prayers[todayPrayer.morning.inline]} />
            <Links items={[collection("morning", "More morning prayers"), collection("essential-prayers")]} />
          </Time>
          <Time id="walking" title="Throughout the day">
            <Links
              items={[
                { href: "/prayer/through-the-day#angelus", title: "The Angelus", description: "At morning, noon and evening; the Regina Caeli takes its place in Easter Time." },
                { href: "#rosary", title: "Today's Rosary", description: "Today's suggested mysteries, with Mary." },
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
              <p><Link href={EXAMINATION_HREF} className={textLink}>Examination of Conscience: the Examen and preparing for Confession</Link></p>
            </More>
            <Links items={todayPrayer.evening.collections.map((s) => collection(s, s === "evening" ? "More evening prayers" : undefined))} />
          </Time>
          <More summary="Growing in daily prayer and virtue">
            <Links items={topicCards([...todaySections.morning.topics, ...todaySections.walking.topics, ...todaySections.evening.topics])} />
            <MediaList resources={resourcesFor(todaySections.walking.resources)} />
          </More>
        </Part>

        <Part id="rosary" view="rosary" title="Today's Rosary">
          <TodayRosary sets={mysterySets} art={artMap("mystery")} />
        </Part>

        {/* The heading (#saint) is the island's own: Saint of the Day, or Saint for Reflection, as the calendar has it. */}
        <section data-view="saint" aria-labelledby="saint" className="pt-6 sm:pt-8">
          <TodaySaint cards={saintCards} />
          <ViewEnd view="saint" />
        </section>

        <Part id="season" view="season" title="This season">
          <TodaySeason seasons={seasons} art={artMap("season")} />
          <TodayJourney />
          <TodayNovena />
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href="/novenas-and-devotions" className={textLink}>Novenas and devotions</Link></li>
            <li><Link href="/liturgical-calendar" className={textLink}>The Liturgical Calendar</Link></li>
          </ul>
        </Part>

        <Part id="study" view="study" title="This Week's Bible Study">
          <TodayStudy art={artFor("today", "sunday")} />
        </Part>

        <Part id="live" view="live" title="Live the Faith">
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {LIVE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex h-full min-h-14 items-center gap-3 rounded-xl border border-line bg-card px-4 py-2.5 transition-colors hover:border-gold hover:bg-tint">
                  <Glyph name={l.glyph} className="size-6 text-accent" />
                  <span className="leading-snug font-medium text-ink">{l.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p><Link href="/live" className={textLink}>Live the Faith: every season of life, the moral life, Mass, Confession and your parish</Link></p>
        </Part>
      </TodayViews>
    </div>
  );
}
