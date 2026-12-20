"use client";

// The parts of the Daily Catholic Companion (/today, DL2; formerly Today with Christ) that depend on the date: small islands inside a page whose
// prayer and learning links are prerendered (app/today/page.tsx), so the page is useful before the calendar loads
// and without JavaScript. All islands share one date (useToday) and one annual file (useDay).

import Link from "next/link";
import type { ReactNode } from "react";
import {
  NOTES,
  RANK_LABEL,
  SEASON_LABEL,
  SUBDIVISION_LABEL,
  colorText,
  displayTitle,
  longDate,
  READINGS_CALENDAR_URL,
  sundayOnOrAfter,
  type CalendarDay,
  type Lookup,
} from "@/lib/liturgical-day";
import { NewTab, Readings, RegionalCard, StatusNotice, Swatch, Title, ext, obligationLine, penanceLine } from "@/components/liturgical-day-parts";
import { useDay, useToday } from "@/components/today-card";
import { saintOfTheDay, type SaintEntry } from "@/lib/saint-of-the-day";
import { rosaryFor } from "@/lib/rosary";
import { CardLink } from "@/components/cards";
import { celebrationTopics, notSaints, reflectionOrder, saintLinks, saintPrayers, saintProfiles, vaticanNewsLink } from "@/content/today";
import { ArtCaption, ArtFigure, ArtImage } from "@/components/art-image";
import type { Artwork } from "@/content/art-types";
import { Glyph } from "@/components/explorer-ui";
import { usePrayerTime } from "@/components/today-views";

const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const calendarLink = (date: string) => `/liturgical-calendar?date=${date}`;

function Fallback({ lookup, date }: { lookup: Lookup | null; date: string | null }) {
  if (!lookup) return <p role="status" className="text-ink-soft">{date ? "Loading today’s celebration…" : "Loading…"}</p>;
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <p className="font-semibold text-ink">
        {lookup.state === "unsupported" ? "The calendar covers 2025 to 2031." : "Today’s calendar is temporarily unavailable."}
      </p>
      <p className="mt-1 text-ink">
        The day&apos;s readings are always on the{" "}
        <a href={READINGS_CALENDAR_URL} {...ext} className="text-accent underline">USCCB readings calendar<NewTab /></a>.
      </p>
    </div>
  );
}

/** The season's key for its artwork and topics (Holy Week and the Triduum have their own). */
const seasonKey = (day: CalendarDay) => (day.season === "triduum" ? "triduum" : day.subdivision === "holy-week" ? "holy-week" : day.season);

/** The work of art for the season beside the day's title (2026-12-15): the same few works through each season. Its
 *  box keeps its size while the calendar loads, so nothing below moves. */
function SeasonArt({ art, day }: { art: Record<string, Artwork>; day: CalendarDay | null }) {
  const a = day ? art[seasonKey(day)] : undefined;
  return (
    <figure className="w-24 shrink-0 sm:w-32 md:w-44">
      <div className="aspect-[4/5] overflow-hidden rounded-xl border border-line bg-tint">
        {a && <ArtImage art={a} sizes="(min-width: 48rem) 11rem, 8rem" crop="portrait" priority />}
      </div>
      {a && <ArtCaption art={a} caption="none" className="text-[0.8125rem]" />}
    </figure>
  );
}

/** Today's date, celebration, season, colour, cycle, optional memorials, status, obligation and penance. With art,
 *  the season's work stands beside the date and title; actions (the day's first steps) come before the calendar link. */
export function TodayHeader({ art, actions }: { art?: Record<string, Artwork>; actions?: ReactNode } = {}) {
  const today = useToday();
  const { lookup, retry } = useDay(today);
  if (lookup?.state !== "ok") {
    // F3D: while the calendar loads, keep the height of a plain weekday so the page below does not jump (layout shift).
    return (
      <div className={`space-y-3 ${lookup ? "" : art ? "min-h-[17rem] sm:min-h-[15rem]" : "min-h-[18.75rem] sm:min-h-[16.75rem]"}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-[1_1_10rem]"><Fallback lookup={lookup} date={today} /></div>
          {art && <SeasonArt art={art} day={null} />}
        </div>
        {lookup?.state === "unavailable" && <button type="button" onClick={retry} className={chip}>Try again</button>}
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    );
  }
  const day = lookup.day;
  const provisional = day.status === "provisional";
  const c = day.celebration;
  const obligation = day.regional ? null : obligationLine(day.date, day.obligation, provisional);
  const penance = penanceLine(day, provisional);
  const rank = c.id === "all-souls" ? "Commemoration" : RANK_LABEL[c.rank]?.label;
  const season = `${SEASON_LABEL[day.season]}${day.subdivision && day.season !== "triduum" ? `, ${SUBDIVISION_LABEL[day.subdivision]}` : ""}`;
  const title = (
    <div className="min-w-0 flex-1">
      <p className="text-lg text-ink-soft">{longDate(day.date)}</p>
      {day.regional ? (
        <h2 className="type-h2 mt-1 text-ink">Today&apos;s celebration depends on your province</h2>
      ) : (
        <>
          <Title raw={c.title} as="h2" className="type-h2 mt-1 text-ink" />
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-soft">
            {rank && c.rank !== "weekday" && <span>{rank}</span>}
            <span className="inline-flex items-center gap-1.5"><Swatch color={c.colors[0]} />{colorText(c.colors, c.colorChoice)}</span>
            <span>{season}</span>
          </p>
        </>
      )}
    </div>
  );
  const rest = (
    <>
      {day.regional ? (
        <>
          <p className="text-ink">Today the Ascension of the Lord is kept in some U.S. provinces and not in others. Both are shown; your diocese&apos;s province decides.</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {["ascension-thursday", "ascension-sunday"].map((id) => day.regional!.find((r) => r.region === id)!).map((r) => (
              <RegionalCard key={r.region} r={r} date={day.date} provisional={provisional} />
            ))}
          </div>
          <p className="text-base text-ink-soft">{NOTES.regional}</p>
        </>
      ) : (
        <>
          {day.optional.length > 0 && (
            <p className="text-ink">
              Or the optional memorial of {day.optional.map((o) => displayTitle(o.title).title).join("; ")}.
            </p>
          )}
          {day.transferredFrom && <p className="text-ink">Moved to today from {longDate(day.transferredFrom)}.</p>}
        </>
      )}
      {day.status !== "matched" && <StatusNotice status={day.status} />}
      {(obligation || penance) && (
        <div className="space-y-1">
          {obligation}
          {penance}
          <details className="rounded-xl border border-line bg-page p-3">
            <summary className="min-h-11 cursor-pointer font-semibold text-accent">About obligations and penance</summary>
            <p className="mt-2 text-ink">{NOTES.obligation}</p>
            <p className="mt-2 text-ink">{NOTES.penance}</p>
          </details>
        </div>
      )}
      {/* F3C: the ordinary source details, one tap away; provisional and unresolved days keep their notice above. */}
      <details className="rounded-xl border border-line bg-page px-3 py-0.5">
        <summary className="min-h-11 cursor-pointer content-center font-semibold text-accent">About today&apos;s calendar</summary>
        <div className="mt-2 space-y-2">
          {day.status === "matched" && <StatusNotice status={day.status} />}
          <p className="text-ink">Sunday readings Year {day.sundayCycle}{day.weekdayCycle && `; weekday readings Year ${day.weekdayCycle}`}.</p>
        </div>
      </details>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        <Link href={calendarLink(day.date)} className={actions ? "inline-flex min-h-11 items-center px-1 font-medium text-accent underline underline-offset-2" : chip}>See today in the Liturgical Calendar</Link>
      </div>
    </>
  );
  // With art (2026-12-15): the work stands beside the date and title on a phone, and beside everything on a wider
  // screen, in one grid, so the card is no taller than its words. Where the words would have less than 8.5rem beside the
  // work (enlarged text: 200% on a phone; 2026-12-20), the work moves below the title, whole and at the same size, its
  // attribution with it. The card is the @container, measured in rem, so the text's own size decides, not the screen's.
  if (!art) return <div className="space-y-4">{title}{rest}</div>;
  return (
    <div className="@container">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 [grid-template-areas:'title_art'_'rest_rest'] md:gap-x-6 md:[grid-template-areas:'title_art'_'rest_art'] @max-[15.5rem]:grid-cols-1 @max-[15.5rem]:[grid-template-areas:'title'_'art'_'rest'] sm:@max-[18rem]:grid-cols-1 sm:@max-[18rem]:[grid-template-areas:'title'_'art'_'rest'] md:@max-[22.5rem]:grid-cols-1 md:@max-[22.5rem]:[grid-template-areas:'title'_'art'_'rest']">
        <div className="[grid-area:title]">{title}</div>
        <div className="self-start [grid-area:art] @max-[15.5rem]:mt-4 sm:@max-[18rem]:mt-4 md:@max-[22.5rem]:mt-4"><SeasonArt art={art} day={day} /></div>
        <div className="mt-4 space-y-4 [grid-area:rest]">{rest}</div>
      </div>
    </div>
  );
}

/** Today's Mass readings: references, Lectionary numbers and the USCCB links (regional cards carry their own). */
export function TodayReadings() {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") {
    // While loading, reserve roughly the height of the readings list (F3D: layout stability); the link works meanwhile.
    return (
      <p className={lookup ? "" : "min-h-[11rem]"}>
        <a href={READINGS_CALENDAR_URL} {...ext} className={chip}>Today&apos;s readings on the USCCB site<NewTab /></a>
      </p>
    );
  }
  const day = lookup.day;
  if (day.regional) return <p className="text-ink">The readings for each province are shown with today&apos;s celebration above.</p>;
  return <Readings date={day.date} celebrationId={day.celebration.id} masses={day.masses} provisional={day.status === "provisional"} note={false} primary />;
}

/** A Gospel reflection for today's date only. Word on Fire's page shows the current day's reflection. With art
 *  (2026-12-15), a work showing Christ teaching stands beside it, credited, outside the link. */
export function TodayReflection({ reflection, art }: { reflection: { url: string; title: string; source: string }; art?: Artwork }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-line bg-card p-4 sm:p-5">
      {art && (
        <figure className="w-20 shrink-0 sm:w-28">
          <div className="overflow-hidden rounded-lg border border-line">
            <ArtImage art={art} sizes="7rem" crop="portrait" />
          </div>
          <ArtCaption art={art} caption="none" className="text-[0.8125rem]" />
        </figure>
      )}
      <div className="min-w-0 flex-1">
        <span className={eyebrow}>The Gospel today</span>
        <h3 className="type-h3 text-ink">{reflection.title}</h3>
        <p className="mt-1 text-ink-soft">{reflection.source}. A short reflection on the current day&apos;s Gospel.</p>
        <p className="mt-3">
          <a href={reflection.url} {...ext} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent px-4 font-semibold text-accent transition-colors hover:bg-well">
            Read the reflection<NewTab />
          </a>
        </p>
        <p className="mt-2 text-[0.9375rem] leading-snug text-ink-soft">
          Check that the date at the top of their page is {longDate(lookup.day.date)}. An outside site, not reviewed by
          Catholic Companion.
        </p>
      </div>
    </div>
  );
}

/** This season (F3C): the season's name and meaning (the opening sentence of its existing topic), linking to it. */
export function TodaySeason({ seasons, art = {} }: { seasons: Record<string, { slug: string; label: string; meaning?: string }[]>; art?: Record<string, Artwork> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  const day: CalendarDay = lookup.day;
  const key = seasonKey(day);
  const [first, ...rest] = seasons[key] ?? [];
  if (!first) return null;
  const c = day.regional ? null : day.celebration;
  return (
    <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,13rem)_1fr]">
      {/* A work of art for the season (the same few works through the season, not one per day), beside its meaning. */}
      {art[key] && <ArtFigure art={art[key]} crop="portrait" caption="short" sizes="(min-width: 40rem) 13rem, 100vw" className="max-sm:max-w-40" />}
      <div className="space-y-3">
        {c && (
          <p className="flex flex-wrap items-center gap-x-2 text-ink-soft">
            <Swatch color={c.colors[0]} />
            The colour of the day: {colorText(c.colors, c.colorChoice)}
          </p>
        )}
        <CardLink href={`/topic/${first.slug}`} eyebrow={SEASON_LABEL[day.season]} title={first.label} description={first.meaning} />
        {rest.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {rest.map((s) => <li key={s.slug}><Link href={`/topic/${s.slug}`} className={chip}>{s.label}</Link></li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

export type SaintCard = { title: string; intro?: string; lesson?: string; art?: Artwork }; // intro, lesson and art only when not held for review
const eyebrow = "mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const config = { profiles: saintProfiles, topics: celebrationTopics, notSaints, links: saintLinks, vaticanNews: vaticanNewsLink, reflection: reflectionOrder };

function ProfileBody({ slug, card }: { slug: string; card: SaintCard }) {
  const prayer = card.intro ? saintPrayers[slug] : undefined;
  return (
    <>
      {card.art && (
        <figure className="float-right mb-2 ml-4 w-28 sm:w-40">
          <div className="overflow-hidden rounded-lg border border-line">
            <ArtImage art={card.art} sizes="10rem" className="aspect-[4/5] object-cover" />
          </div>
          <ArtCaption art={card.art} caption="none" className="text-[0.75rem]" />
        </figure>
      )}
      {card.intro && <p className="mt-1 text-ink">{card.intro}</p>}
      {card.lesson && <p className="mt-2 text-ink"><span className="font-semibold">For today: </span>{card.lesson}</p>}
      <ul className="clear-both mt-3 flex flex-wrap gap-2 pt-1">
        <li><Link href={`/topic/${slug}`} className={chip}>Read about {card.title}</Link></li>
        {prayer && <li><Link href={prayer.href} className={chip}>{prayer.label}</Link></li>}
      </ul>
    </>
  );
}

function Saint({ s, cards }: { s: SaintEntry; cards: Record<string, SaintCard> }) {
  const label = s.role === "optional" ? "Optional memorial today" : `Celebrated today: ${RANK_LABEL[s.rank]?.label.toLowerCase() ?? s.rank}`;
  return (
    <li className="rounded-xl border border-line bg-card p-4">
      <span className={eyebrow}>{label}</span>
      <h3 className="font-semibold text-ink">{s.title}</h3>
      {s.profile ? (
        <ProfileBody slug={s.profile} card={cards[s.profile]} />
      ) : s.link ? (
        <p className="mt-2">
          <a href={s.link.href} {...ext} className="inline-flex min-h-11 items-center text-accent underline">
            Read about this saint ({s.link.label})<NewTab />
          </a>
        </p>
      ) : (
        <p className="mt-1 text-ink-soft">No verified biography is linked for this celebration yet.</p>
      )}
    </li>
  );
}

/** Saint of the Day (DL4): today's saints from the calendar, or on a free weekday a saint for reflection, clearly
 *  labelled as not today's celebration. Profiles awaiting specialist review are named and linked, never featured. */
/** The view's heading says what it holds (2026-12-15): the Saint (or Saints) of the Day only when the calendar
 *  celebrates them, a Saint for Reflection otherwise, and Today's Celebration on the Lord's days. */
function SaintHeading({ children }: { children: ReactNode }) {
  return <h2 id="saint" data-panel-title className="type-h2 mb-4 scroll-mt-24 text-ink outline-none">{children}</h2>;
}
export function TodaySaint({ cards }: { cards: Record<string, SaintCard> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (!today || !lookup)
    return (
      <>
        <SaintHeading>Saint of the Day</SaintHeading>
        <p role="status" className="text-ink-soft">Loading today&apos;s saints…</p>
      </>
    );
  const day = lookup.state === "ok" ? lookup.day : null;
  const r = saintOfTheDay(day, today, config);
  const heading = r.kind === "saints" ? (r.saints.length > 1 ? "Saints of the Day" : "Saint of the Day") : r.kind === "reflection" ? "Saint for Reflection" : "Today\u2019s Celebration";
  return (
    <div className="space-y-3">
      <SaintHeading>{heading}</SaintHeading>
      {r.kind === "saints" && (
        <>
          {r.before && <p className="text-ink">{r.before} comes first today. The Church may also remember:</p>}
          <ul className="space-y-3">{r.saints.map((s) => <Saint key={s.id} s={s} cards={cards} />)}</ul>
        </>
      )}
      {r.kind === "lord" && (
        <p className="text-ink">
          Today the Church keeps the day of the Lord: {r.title}. On the Lord&apos;s days, no saint is featured here.
        </p>
      )}
      {r.kind === "topic" && (
        <ul className="space-y-3">
          {r.items.map((i) => (
            <li key={i.id} className="rounded-xl border border-line bg-card p-4">
              <span className={eyebrow}>{i.rank === "optional" ? "Optional memorial today" : `Celebrated today: ${RANK_LABEL[i.rank]?.label.toLowerCase() ?? i.rank}`}</span>
              <h3 className="font-semibold text-ink">{i.title}</h3>
              <p className="mt-3"><Link href={`/topic/${i.slug}`} className={chip}>Learn more: {cards[i.slug]?.title ?? "related topic"}</Link></p>
            </li>
          ))}
        </ul>
      )}
      {r.kind === "reflection" && (
        <div className="rounded-xl border border-line bg-card p-4">
          <p className="text-base text-ink-soft">
            {r.calendar
              ? "Not today\u2019s liturgical celebration: no saint is celebrated today, so here is a saint from our collection to reflect on."
              : "Today\u2019s calendar is not available, so no celebration is shown. Here is a saint from our collection to reflect on."}
          </p>
          <h3 className="mt-2 font-semibold text-ink">{cards[r.slug].title}</h3>
          <ProfileBody slug={r.slug} card={cards[r.slug]} />
        </div>
      )}
      <p><Link href="/category/mary-and-the-saints" className="inline-flex min-h-11 items-center font-medium text-accent underline">All Saints &amp; Martyrs</Link></p>
    </div>
  );
}

/** The six steps of every Liturgical Bible Study (app/bible-study/page.tsx), named so the reader knows what to expect. */
const STUDY_STEPS = ["Read", "Understand", "Explore", "Reflect", "Pray", "Live"];

/** This week's Bible study (F3C): the coming Sunday and its celebration, and the way into the Liturgical Bible Study,
 *  which holds the readings and the guide (so Today no longer repeats the reading table). With art (2026-12-15), a work
 *  of the Mass beside it. */
export function TodayStudy({ art }: { art?: Artwork } = {}) {
  const today = useToday();
  const sunday = today ? sundayOnOrAfter(today) : null;
  const { lookup } = useDay(sunday);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const r = day?.regional?.find((x) => x.region === "ascension-sunday");
  const title = day ? displayTitle((r?.celebration ?? day.celebration).title).title : null;
  return (
    <div className={art ? "grid items-start gap-4 sm:grid-cols-[minmax(0,13rem)_1fr]" : ""}>
      {art && <ArtFigure art={art} crop="portrait" caption="short" sizes="(min-width: 40rem) 13rem, 100vw" className="max-sm:max-w-40" />}
      <div className="space-y-4">
        <p className="min-h-[4.5rem] text-ink" aria-live="polite">
          {sunday && (
            <>
              <span className="block text-ink-soft">{sunday === today ? "Today, the Lord’s Day" : `Prepare for ${longDate(sunday)}`}</span>
              {title && <span className="type-h3 block text-ink">{title}</span>}
              {r && <span className="block text-base text-ink-soft">In provinces that keep the Ascension on Sunday</span>}
            </>
          )}
        </p>
        <ol aria-label="Each study's six steps" className="flex flex-wrap gap-x-1.5 gap-y-2">
          {STUDY_STEPS.map((step, i) => (
            <li key={step} className="inline-flex items-center gap-1.5 rounded-full bg-well py-1 pr-3 pl-1 text-[0.9375rem] font-medium text-ink">
              <span aria-hidden className="grid size-6 place-items-center rounded-full bg-card text-sm text-gold-ink">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <CardLink
          href="/bible-study#this-sunday"
          eyebrow="Liturgical Bible Study"
          title="Study this Sunday's readings"
          description="Prepare for Sunday during the week: read, understand, reflect, pray and live the Scripture of the coming Mass."
        />
        {/* The Holy Mass, Phase 3 (2026-12-19): preparing for Sunday Mass itself, and following it on the day. */}
        <p className="flex flex-wrap gap-x-4 text-base">
          <Link href="/mass#prepare" className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold">Prepare for Sunday Mass</Link>
          <Link href="/mass#follow" className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold">Follow the Mass, part by part</Link>
        </p>
      </div>
    </div>
  );
}

const MYSTERY_ICON = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Today's Rosary (F3C): the set customarily suggested for the weekday (Rosarium Virginis Mariae 38), its five
 *  mysteries, and the way to pray it. A custom, never an obligation. Before the date is known, a plain link. */
export function TodayRosary({ sets, art = {} }: { sets: { set: string; days: string; titles: readonly string[]; recording?: { watch: string; listen?: string; duration?: string } }[]; art?: Record<string, Artwork> }) {
  const today = useToday();
  const r = today ? rosaryFor(today) : null;
  const s = r && sets.find((x) => x.set === r.set);
  return (
    <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
      {s && r ? (
        <>
          <span className={eyebrow}>Today is {r.weekday}</span>
          <h3 className="type-h3 text-ink">The {s.set} Mysteries</h3>
          {/* 2026-12-15: each mystery with its work of art (the Rosary page's own works), in a row on wider screens. */}
          <ol className="mt-4 grid gap-3 sm:grid-cols-5">
            {s.titles.map((m, i) => (
              <li key={m} className="flex items-start gap-3 sm:flex-col sm:gap-1.5">
                {art[m] && (
                  <figure className="w-16 shrink-0 sm:w-full">
                    <div className="overflow-hidden rounded-lg border border-line">
                      <ArtImage art={art[m]} sizes="(min-width: 40rem) 9rem, 4rem" crop="portrait" />
                    </div>
                    <ArtCaption art={art[m]} caption="none" className="mt-0.5 text-[0.75rem]" />
                  </figure>
                )}
                <span className="pt-1 leading-snug text-ink sm:pt-0">
                  <span aria-hidden className="text-gold-ink">{i + 1}.</span> {m}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-base text-ink-soft">
            Customarily prayed on {s.days}. This is a custom, not a rule: any mysteries may be prayed on any day.
          </p>
        </>
      ) : (
        <p className="text-ink-soft">The Rosary: five mysteries of Christ&apos;s life, with Mary.</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/prayer/rosary#today" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
          Pray the Rosary
          <svg {...MYSTERY_ICON} strokeWidth={2} className="size-5"><path d="m9 6 6 6-6 6" /></svg>
        </Link>
        {s?.recording && (
          <a href={s.recording.watch} {...ext} className={chip}>
            Watch with Bishop Barron{s.recording.duration ? ` (${s.recording.duration})` : ""}<NewTab />
          </a>
        )}
        {s?.recording?.listen && (
          <a href={s.recording.listen} {...ext} className={chip}>Listen (audio)<NewTab /></a>
        )}
        <Link href="/prayer/rosary#how" className={chip}>How to pray it</Link>
        <Link href="/prayer/rosary#mysteries" className={chip}>All the mysteries</Link>
      </div>
      {s?.recording && <p className="mt-3 text-base text-ink-soft">The guided recordings (video and audio) are published by Word on Fire. Their source is verified; their content has not yet been reviewed by Catholic Companion.</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// The Overview (2026-12-15): one tile for each part of the day, each opening its view (or page) in one tap. The tiles'
// words come from the same calendar and rules as the views they open; before the calendar loads they name the part.

const chevron = <svg {...MYSTERY_ICON} strokeWidth={2} className="size-5 shrink-0 self-center text-gold-ink"><path d="m9 6 6 6-6 6" /></svg>;

/** A tile: a small picture or symbol, what it is, and today's particular (the saint's name, the mysteries…). A feature
 *  tile (Scripture, prayer) is larger. Narrow tiles (two to a row on a phone, or with large text) stack their parts. */
export function Tile({ href, label, title, text, thumb, feature = false }: { href: string; label: string; title: ReactNode; text?: ReactNode; thumb?: ReactNode; feature?: boolean }) {
  const cls = `@container group block h-full rounded-2xl border border-line bg-card transition-colors hover:border-gold hover:bg-tint ${feature ? "p-4 sm:p-5" : "p-3"}`;
  const body = (
    <span className={`flex h-full gap-3 ${feature ? "items-center" : "flex-col @min-[13rem]:flex-row @min-[13rem]:items-center"}`}>
      {thumb && (
        <span aria-hidden className={`grid shrink-0 place-items-center overflow-hidden bg-well text-accent ${feature ? "aspect-[4/5] w-16 rounded-xl @max-[13rem]:hidden sm:w-20" : "size-12 rounded-lg"}`}>
          {thumb}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className={`${eyebrow} mb-0.5`}>{label}</span>
        <span className={feature ? "type-h3 block text-ink" : "block leading-snug font-semibold text-ink"}>{title}</span>
        {text && <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{text}</span>}
      </span>
      {feature && chevron}
    </span>
  );
  // Links to a view are plain links (the view opens in place); links to other pages are app links.
  return href.startsWith("#") ? <a href={href} className={cls}>{body}</a> : <Link href={href} className={cls}>{body}</Link>;
}
const thumbArt = (a: Artwork | undefined) => (a ? <ArtImage art={a} decorative crop="portrait" sizes="5rem" className="h-full" /> : null);

const PRAYER_TIME: Record<string, string> = { morning: "Morning with God", walking: "Throughout the day", evening: "Evening with God" };
/** Prayer: the time of day the device's clock suggests (the same as the Prayer view opens at). */
export function PrayerTile({ art }: { art: Record<string, Artwork> }) {
  const tp = usePrayerTime();
  return (
    <Tile
      feature
      href={tp ? `#${tp}` : "#pray"}
      label="Pray now"
      title={tp ? PRAYER_TIME[tp] : "Pray today"}
      text="Morning, daytime and evening prayer, and an Examen."
      thumb={thumbArt(tp ? art[tp] : undefined) ?? <Glyph name="flame" className="size-8" />}
    />
  );
}

/** Today's Rosary: the suggested set and the work for its first mystery. */
export function RosaryTile({ sets, art }: { sets: { set: string; titles: readonly string[] }[]; art: Record<string, Artwork> }) {
  const today = useToday();
  const r = today ? rosaryFor(today) : null;
  const s = r && sets.find((x) => x.set === r.set);
  return (
    <Tile
      href="#rosary"
      label="Today’s Rosary"
      title={s ? `The ${s.set} Mysteries` : "The Rosary"}
      text={r ? `Suggested for ${r.weekday}` : "Five mysteries with Mary"}
      thumb={thumbArt(s ? art[s.titles[0]] : undefined) ?? <Glyph name="cross" className="size-7" />}
    />
  );
}

/** The saint: named as the calendar has it, or as a saint for reflection, never as a celebration it is not. */
export function SaintTile({ cards }: { cards: Record<string, SaintCard> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  const r = today && lookup ? saintOfTheDay(lookup.state === "ok" ? lookup.day : null, today, config) : null;
  let label = "Saint of the Day";
  let title = "Saints and martyrs";
  let art: Artwork | undefined;
  if (r?.kind === "saints") {
    const first = r.saints[0];
    label = r.saints.length > 1 ? "Saints of the Day" : r.saints[0].role === "optional" ? "Optional memorial today" : "Saint of the Day";
    title = r.saints.map((s) => s.title).join("; ");
    art = first.profile ? cards[first.profile]?.art : undefined;
  } else if (r?.kind === "reflection") {
    label = "Saint for Reflection";
    title = cards[r.slug].title;
    art = cards[r.slug].art;
  } else if (r?.kind === "lord") {
    label = "Today’s Celebration";
    title = r.title;
  } else if (r?.kind === "topic") {
    label = "Today’s Celebration";
    title = r.items.map((i) => i.title).join("; ");
  }
  return <Tile href="#saint" label={label} title={title} thumb={thumbArt(art) ?? <Glyph name="people" className="size-7" />} />;
}

/** The season and the colour of the day. */
export function SeasonTile() {
  const today = useToday();
  const { lookup } = useDay(today);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const c = day && !day.regional ? day.celebration : null;
  return (
    <Tile
      href="#season"
      label="The season"
      title={day ? SEASON_LABEL[day.season] : "The Church’s year"}
      text={c ? `Colour: ${colorText(c.colors, c.colorChoice)}` : "Its meaning, journey and devotions"}
      thumb={c ? <span className="scale-[1.75]"><Swatch color={c.colors[0]} /></span> : <Glyph name="stars" className="size-7" />}
    />
  );
}

/** The coming Sunday (today, on a Sunday) and its celebration. */
export function SundayTile() {
  const today = useToday();
  const sunday = today ? sundayOnOrAfter(today) : null;
  const { lookup } = useDay(sunday);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const r = day?.regional?.find((x) => x.region === "ascension-sunday");
  const title = day ? displayTitle((r?.celebration ?? day.celebration).title).title : null;
  return (
    <Tile
      href="#study"
      label={sunday && sunday === today ? "Today is Sunday" : "Prepare for Sunday"}
      title={title ?? "This Sunday’s readings"}
      text={sunday && sunday !== today ? longDate(sunday) : "The week’s Bible study"}
      thumb={<Glyph name="church" className="size-7" />}
    />
  );
}
