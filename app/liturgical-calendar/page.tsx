import type { Metadata } from "next";
import Link from "next/link";
import { LiturgicalCalendar } from "@/components/liturgical-calendar";

export const metadata: Metadata = {
  title: "Liturgical Calendar",
  description: "The Church's calendar for the dioceses of the United States: each day's celebration, colour, readings, holy days and days of penance.",
  // Under review (DL1C): reachable by its address but not linked or offered to search engines until the
  // liturgical and copyright reviews are complete. Not private: anyone with the address can open it.
  robots: { index: false, follow: false },
};

// The liturgical calendar. The page shell is prerendered; the calendar itself runs in the browser from the static
// annual files in public/liturgy/ (components/liturgical-calendar.tsx; data: docs/liturgical-calendar.md).
export default function LiturgicalCalendarPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="type-h1 text-ink">Liturgical Calendar</h1>
      <p className="mt-2 max-w-2xl text-ink-soft sm:text-lg">
        The Church&apos;s year in the dioceses of the United States: each day&apos;s celebration, colour and readings, with holy
        days and days of penance.
      </p>
      <LiturgicalCalendar />
      <p className="mt-8 text-ink">
        Live the season with prayers, Scripture, Bible studies and devotions:{" "}
        <Link href="/spiritual-journeys" className="text-accent underline">Seasonal Spiritual Journeys</Link>.
      </p>
      <noscript>
        <p className="mt-6 text-ink">
          The calendar needs JavaScript. The daily readings are on the{" "}
          <a href="https://bible.usccb.org/readings/calendar" className="text-accent underline">USCCB readings calendar</a>.
        </p>
      </noscript>
    </div>
  );
}
