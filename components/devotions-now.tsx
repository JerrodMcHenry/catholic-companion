"use client";

// Novenas and Devotions (DL7): the two small calendar-aware islands. "Now" on the hub shows which novena's nine days
// include today (and which comes next) and this year's dates; Today shows one line only while a novena is under way.
// Both read the calendar year file Today already loads (lib/liturgical-day.ts caches it) and lib/devotions.ts. They
// describe the calendar, not anyone's prayer: nothing is stored, tracked or sent.

import Link from "next/link";
import { useEffect, useState } from "react";
import { nextNovena, novenaDates, novenasOn, rangeLabel, type NovenaDates } from "@/lib/devotions";
import { loadYear, longDate, type CalendarYear } from "@/lib/liturgical-day";
import { useToday } from "@/components/today-card";

const HUB = "/novenas-and-devotions";
const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";

function useYear(today: string | null) {
  const [state, setState] = useState<{ year: number; data: CalendarYear | null } | null>(null);
  const y = today ? Number(today.slice(0, 4)) : null;
  useEffect(() => {
    if (!y) return;
    let live = true;
    loadYear(y).then((data) => live && setState({ year: y, data }), () => live && setState({ year: y, data: null }));
    return () => { live = false; };
  }, [y]);
  return state && state.year === y ? state : null;
}

/** The hub's "Now": the novenas under way today, the next one, and this year's dates. */
export function DevotionsNow() {
  const today = useToday();
  const year = useYear(today);
  if (!today || !year) return <p role="status" className="text-ink-soft">Looking at the calendar…</p>;
  if (!year.data) {
    return (
      <p className="text-ink">
        The calendar for this year is not available here, so dates are not shown. Each novena below says when it is
        traditionally prayed, and any novena can be prayed at any time.
      </p>
    );
  }
  const now = novenasOn(year.data, today);
  const next = nextNovena(year.data, today);
  const all = novenaDates(year.data);
  return (
    <div className="space-y-4">
      {now.length > 0 ? (
        <ul className="space-y-3">
          {now.map((n) => (
            <li key={n.id} className="rounded-2xl border border-feature-line bg-feature p-4">
              <p className="font-semibold text-ink">Today is day {n.day} of the {n.name}</p>
              <p className="mt-1 text-ink-soft">Traditionally prayed {rangeLabel(n.start, n.end)}, before {n.feast}. Join on any day; there is no need to start over.<LiturgyNote n={n} /></p>
              <p className="mt-2"><a href={`#novena-${n.id}`} className={chip}>Pray the {n.name}</a></p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink">No novena on this page is in its traditional nine days today. Any novena can be prayed at any time.</p>
      )}
      {next && <p className="text-ink">Next: the <a href={`#novena-${next.id}`} className="text-accent underline">{next.name}</a>, {rangeLabel(next.start, next.end)}.</p>}
      <details className="rounded-2xl border border-line bg-card p-4">
        <summary className="min-h-11 cursor-pointer content-center font-medium text-accent">This year&apos;s novena dates ({year.year})</summary>
        <DatesTable rows={all} />
      </details>
    </div>
  );
}

/** The traditional novena dates stay the same; the liturgical celebration may move or give way to a Sunday. */
function LiturgyNote({ n }: { n: NovenaDates }) {
  if (!n.liturgy) return null;
  const text = n.liturgy.kind === "moved"
    ? `This year the Church celebrates it on ${longDate(n.liturgy.date)}; the novena keeps its traditional dates.`
    : "This year the day falls on a Sunday or a higher celebration, so it is not celebrated in the liturgy; the novena keeps its traditional dates.";
  return <span className="mt-1 block text-base text-ink-soft">{text}</span>;
}

function DatesTable({ rows }: { rows: NovenaDates[] }) {
  return (
    <table className="mt-3 w-full text-left text-base">
      <caption className="sr-only">The nine days of each novena this year</caption>
      <thead><tr className="border-b border-line text-ink-soft"><th scope="col" className="py-2 pr-3 font-semibold">Novena</th><th scope="col" className="py-2 font-semibold">Nine days</th></tr></thead>
      <tbody>
        {rows.map((n) => (
          <tr key={n.id} className="border-b border-line last:border-0">
            <th scope="row" className="py-2 pr-3 font-normal"><a href={`#novena-${n.id}`} className="text-accent underline">{n.name}</a></th>
            <td className="py-2 text-ink">{rangeLabel(n.start, n.end)}<LiturgyNote n={n} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Today: one line, only while a novena is under way. Renders nothing otherwise. */
export function TodayNovena() {
  const today = useToday();
  const year = useYear(today);
  if (!today || !year?.data) return null;
  const now = novenasOn(year.data, today);
  if (!now.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {now.map((n) => <li key={n.id}><Link href={`${HUB}#novena-${n.id}`} className={chip}>Day {n.day} of the {n.name}</Link></li>)}
    </ul>
  );
}
