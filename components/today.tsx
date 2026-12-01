"use client";

// The parts of the Daily Catholic Companion (/today, DL2; formerly Today with Christ) that depend on the date: small islands inside a page whose
// prayer and learning links are prerendered (app/today/page.tsx), so the page is useful before the calendar loads
// and without JavaScript. All islands share one date (useToday) and one annual file (useDay).

import Link from "next/link";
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

/** Today's date, celebration, season, colour, cycle, optional memorials, status, obligation and penance. */
export function TodayHeader() {
  const today = useToday();
  const { lookup, retry } = useDay(today);
  if (lookup?.state !== "ok") {
    // F3D: while the calendar loads, keep the height of a plain weekday so the page below does not jump (layout shift).
    return (
      <div className={`space-y-3 ${lookup ? "" : "min-h-[18.75rem] sm:min-h-[16.75rem]"}`}>
        <Fallback lookup={lookup} date={today} />
        {lookup?.state === "unavailable" && <button type="button" onClick={retry} className={chip}>Try again</button>}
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
  return (
    <div className="space-y-4">
      <p className="text-lg text-ink-soft">{longDate(day.date)}</p>
      {day.regional ? (
        <>
          <h2 className="type-h2 text-ink">Today&apos;s celebration depends on your province</h2>
          <p className="text-ink">Today the Ascension of the Lord is kept in some U.S. provinces and not in others. Both are shown; your diocese&apos;s province decides.</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {["ascension-thursday", "ascension-sunday"].map((id) => day.regional!.find((r) => r.region === id)!).map((r) => (
              <RegionalCard key={r.region} r={r} date={day.date} provisional={provisional} />
            ))}
          </div>
          <p className="text-base text-ink-soft">{NOTES.regional}</p>
        </>
      ) : (
        <div>
          <Title raw={c.title} as="h2" className="type-h2 text-ink" />
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-soft">
            {rank && c.rank !== "weekday" && <span>{rank}</span>}
            <span className="inline-flex items-center gap-1.5"><Swatch color={c.colors[0]} />{colorText(c.colors, c.colorChoice)}</span>
            <span>{season}</span>
          </p>
          {day.optional.length > 0 && (
            <p className="mt-2 text-ink">
              Or the optional memorial of {day.optional.map((o) => displayTitle(o.title).title).join("; ")}.
            </p>
          )}
          {day.transferredFrom && <p className="mt-2 text-ink">Moved to today from {longDate(day.transferredFrom)}.</p>}
        </div>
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
      <details className="rounded-xl border border-line bg-page p-3">
        <summary className="min-h-11 cursor-pointer content-center font-semibold text-accent">About today&apos;s calendar</summary>
        <div className="mt-2 space-y-2">
          {day.status === "matched" && <StatusNotice status={day.status} />}
          <p className="text-ink">Sunday readings Year {day.sundayCycle}{day.weekdayCycle && `; weekday readings Year ${day.weekdayCycle}`}.</p>
        </div>
      </details>
      <p><Link href={calendarLink(day.date)} className={chip}>See today in the Liturgical Calendar</Link></p>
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
  return <Readings date={day.date} celebrationId={day.celebration.id} masses={day.masses} provisional={day.status === "provisional"} />;
}

/** A Gospel reflection for today's date only. Word on Fire's page shows the current day's reflection. */
export function TodayReflection({ reflection }: { reflection: { url: string; title: string; source: string } }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  return (
    <a href={reflection.url} {...ext} className="block rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-gold hover:bg-tint">
      <span className="block font-medium text-ink">{reflection.title}</span>
      <span className="mt-0.5 block text-base text-ink-soft">
        {reflection.source}. A short reflection on the current day&apos;s Gospel; check that the date at the top of their page
        is {longDate(lookup.day.date)}. An outside site, not reviewed by Catholic Companion.
      </span>
      <NewTab />
    </a>
  );
}

/** This season (F3C): the season's name and meaning (the opening sentence of its existing topic), linking to it. */
export function TodaySeason({ seasons }: { seasons: Record<string, { slug: string; label: string; meaning?: string }[]> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (lookup?.state !== "ok") return null;
  const day: CalendarDay = lookup.day;
  const key = day.season === "triduum" ? "triduum" : day.subdivision === "holy-week" ? "holy-week" : day.season;
  const [first, ...rest] = seasons[key] ?? [];
  if (!first) return null;
  return (
    <div className="space-y-3">
      <CardLink href={`/topic/${first.slug}`} eyebrow={SEASON_LABEL[day.season]} title={first.label} description={first.meaning} />
      {rest.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {rest.map((s) => <li key={s.slug}><Link href={`/topic/${s.slug}`} className={chip}>{s.label}</Link></li>)}
        </ul>
      )}
    </div>
  );
}

export type SaintCard = { title: string; intro?: string; lesson?: string }; // intro and lesson only when not held for review
const eyebrow = "mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";
const config = { profiles: saintProfiles, topics: celebrationTopics, notSaints, links: saintLinks, vaticanNews: vaticanNewsLink, reflection: reflectionOrder };

function ProfileBody({ slug, card }: { slug: string; card: SaintCard }) {
  const prayer = card.intro ? saintPrayers[slug] : undefined;
  return (
    <>
      {card.intro && <p className="mt-1 text-ink">{card.intro}</p>}
      {card.lesson && <p className="mt-2 text-ink"><span className="font-semibold">For today: </span>{card.lesson}</p>}
      <ul className="mt-3 flex flex-wrap gap-2">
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
export function TodaySaint({ cards }: { cards: Record<string, SaintCard> }) {
  const today = useToday();
  const { lookup } = useDay(today);
  if (!today || !lookup) return <p role="status" className="text-ink-soft">Loading today&apos;s saints…</p>;
  const day = lookup.state === "ok" ? lookup.day : null;
  const r = saintOfTheDay(day, today, config);
  return (
    <div className="space-y-3">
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
          <span className={eyebrow}>Saint for reflection</span>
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

/** This week's Bible study (F3C): the coming Sunday and its celebration, and the way into the Liturgical Bible Study,
 *  which holds the readings and the guide (so Today no longer repeats the reading table). */
export function TodayStudy() {
  const today = useToday();
  const sunday = today ? sundayOnOrAfter(today) : null;
  const { lookup } = useDay(sunday);
  const day = lookup?.state === "ok" ? lookup.day : null;
  const r = day?.regional?.find((x) => x.region === "ascension-sunday");
  const title = day ? displayTitle((r?.celebration ?? day.celebration).title).title : null;
  return (
    <div className="space-y-3">
      {sunday && (
        <p className="text-ink" aria-live="polite">
          <span className="font-semibold">{sunday === today ? "Today" : longDate(sunday)}{title ? ":" : ""}</span> {title}
          {r && " (in provinces that keep the Ascension on Sunday)"}
        </p>
      )}
      <CardLink
        href="/bible-study#this-sunday"
        eyebrow="Liturgical Bible Study"
        title="Study this Sunday's readings"
        description="Prepare for Sunday during the week: read, understand, reflect, pray and live the Scripture of the coming Mass."
      />
    </div>
  );
}

const MYSTERY_ICON = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Today's Rosary (F3C): the set customarily suggested for the weekday (Rosarium Virginis Mariae 38), its five
 *  mysteries, and the way to pray it. A custom, never an obligation. Before the date is known, a plain link. */
export function TodayRosary({ sets }: { sets: { set: string; days: string; titles: readonly string[]; recording?: { watch: string; listen?: string; duration?: string } }[] }) {
  const today = useToday();
  const r = today ? rosaryFor(today) : null;
  const s = r && sets.find((x) => x.set === r.set);
  return (
    <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
      {s && r ? (
        <>
          <span className={eyebrow}>Today is {r.weekday}</span>
          <h3 className="type-h3 text-ink">The {s.set} Mysteries</h3>
          <ol className="mt-3 list-decimal space-y-1 pl-6 text-ink">
            {s.titles.map((m) => <li key={m}>{m}</li>)}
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
