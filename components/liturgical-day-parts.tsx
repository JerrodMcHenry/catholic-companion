// Shared pieces for showing one liturgical day: used by the calendar page (components/liturgical-calendar.tsx) and
// the Daily Catholic Companion (components/today.tsx), so both present readings, obligations, penance and regional
// alternatives in exactly the same way. Data and standing notes come from lib/liturgical-day.ts.

import {
  NOTES,
  RANK_LABEL,
  READINGS_CALENDAR_URL,
  colorText,
  displayTitle,
  massReadingsUrl,
  readingRoles,
  readingsUrl,
  type CalendarDay,
  type Mass,
  type RegionalAlternative,
} from "@/lib/liturgical-day";

// Swatches only accompany a written colour name; they never carry meaning alone.
export const SWATCH: Record<string, string> = { white: "#ffffff", red: "#b3261e", green: "#2e7d32", violet: "#6a3d9a", rose: "#e7a1b7", black: "#1d1d1f" };
export const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;
export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Reading references with their roles when the pattern is unambiguous; otherwise the references as printed. */
export function References({ refs }: { refs: string | null }) {
  if (!refs) return <p className="text-ink-soft">References not yet available.</p>;
  const roles = readingRoles(refs);
  if (!roles) return <p className="text-ink">{refs.replaceAll("/", " · ")}</p>;
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
      {roles.map((r) => (
        <div key={r.role} className="contents">
          <dt className="text-ink-soft">{r.role}</dt>
          <dd className="text-ink">{r.ref}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Swatch({ color }: { color: string }) {
  return <span aria-hidden="true" className="inline-block size-4 shrink-0 rounded-full border border-line align-[-2px]" style={{ background: SWATCH[color] ?? "transparent" }} />;
}

export function Title({ raw, as: As = "span", className = "" }: { raw: string; as?: "span" | "h2" | "h3"; className?: string }) {
  const t = displayTitle(raw);
  return (
    <As className={className}>
      {t.title}
      {t.us && <span className="text-ink-soft"> (U.S.)</span>}
      {t.subtitle && <span className="block text-base font-normal text-ink-soft">{t.subtitle}</span>}
    </As>
  );
}

export const MASS_LABEL: Record<string, string> = {
  Vigil: "Vigil Mass, the evening before",
  Night: "Mass during the Night",
  Dawn: "Mass at Dawn",
  Day: "Mass during the Day",
  Morning: "Morning Mass",
  "Extended Vigil": "Extended Vigil",
  "Easter Vigil": "The Easter Vigil, after nightfall",
  "Chrism Mass": "Chrism Mass",
  "Evening Mass of the Lord's Supper": "Evening Mass of the Lord's Supper",
};

export function ReadingsNote() {
  return (
    <p className="text-base text-ink-soft">
      {NOTES.readings} If a page is not available, use the{" "}
      <a href={READINGS_CALENDAR_URL} {...ext} className="text-accent underline">USCCB readings calendar<NewTab /></a>.
    </p>
  );
}

export function Readings({ date, celebrationId, masses, provisional, note = true, primary = false }: { date: string; celebrationId: string; masses: Mass[]; provisional: boolean; note?: boolean; primary?: boolean }) {
  const ownPages = masses.some((m) => massReadingsUrl(date, celebrationId, m.label) !== readingsUrl(date));
  return (
    <div className="space-y-3">
      {provisional && (
        <p className="text-ink-soft">
          The reading assignments for this date are not yet published. The Lectionary numbers below are calculated and
          may change.
        </p>
      )}
      <ul className="space-y-3">
        {masses.map((m, i) => (
          <li key={i} className="rounded-xl border border-line bg-page p-3">
            {m.label && <p className="font-semibold text-ink">{MASS_LABEL[m.label] ?? m.label}</p>}
            <References refs={m.refs} />
            {m.lectionary.length > 0 && (
              <p className="text-base text-ink-soft">
                Lectionary {m.lectionary.length > 1 ? "nos." : "no."} {m.lectionary.join(", ")}
                {provisional && " (calculated)"}
              </p>
            )}
            {ownPages && (
              <a href={massReadingsUrl(date, celebrationId, m.label)} {...ext} className="mt-1 inline-flex min-h-11 items-center font-medium text-accent underline">
                Read these readings on the USCCB site<NewTab />
              </a>
            )}
          </li>
        ))}
      </ul>
      {!ownPages && (
        <p>
          {/* primary (Today, 2026-12-15): the day's first action, as a button. */}
          <a href={readingsUrl(date)} {...ext} className={primary ? "inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-strong" : "inline-flex min-h-11 items-center font-medium text-accent underline"}>
            Read the day&apos;s readings on the USCCB site<NewTab />
          </a>
          {provisional && <span className="block text-base text-ink-soft">The USCCB usually publishes a date&apos;s readings page closer to the time; it may not exist yet.</span>}
        </p>
      )}
      {masses.some((m) => readingRoles(m.refs)) && <p className="text-base text-ink-soft">The Responsorial Psalm and Gospel Acclamation are on the USCCB page.</p>}
      {note && <ReadingsNote />}
    </div>
  );
}

// Plain functions (not components) so a page can tell whether there is anything to say.
export function obligationLine(date: string, obligation: CalendarDay["obligation"], provisional: boolean) {
  const wd = new Date(`${date}T12:00:00Z`).getUTCDay();
  const expected = provisional ? "Expected: " : "";
  if (obligation.mass === "holy-day") return <p className="font-semibold text-ink">{expected}A holy day of obligation in the United States.</p>;
  if (obligation.mass === "sunday") return <p className="text-ink">{expected}Sunday: Catholics are obliged to take part in Mass.</p>;
  if (obligation.abrogated)
    return (
      <p className="text-ink">
        {expected}Not a holy day of obligation this year: in the United States the obligation is lifted when this
        solemnity falls on a {wd === 6 ? "Saturday" : "Monday"}.
      </p>
    );
  if (obligation.mass === "unresolved")
    return (
      <p className="text-ink">
        <span className="font-semibold">Obligation not established.</span> The celebration moves to this day because its
        own date falls on a Sunday of Advent. Whether the obligation to attend Mass moves with it has not been confirmed
        for this year. Ask your parish or diocese.
      </p>
    );
  return null;
}

export function penanceLine(day: CalendarDay, provisional: boolean) {
  const p = day.penance;
  const wd = new Date(`${day.date}T12:00:00Z`).getUTCDay();
  const expected = provisional ? "Expected: " : "";
  if (p.fast) return <p className="font-semibold text-ink">{expected}A day of fasting and abstinence from meat.</p>;
  if (p.abstinence === "required") return <p className="font-semibold text-ink">{expected}A Friday of Lent: a day of abstinence from meat.</p>;
  if (p.abstinence === "encouraged") return <p className="text-ink">Friday: a day of penance. Abstaining from meat is encouraged; another act of penance may be chosen instead.</p>;
  if (wd === 5 && day.celebration.rank === "solemnity") return <p className="text-ink">A solemnity: the usual Friday penance does not apply today.</p>;
  return null;
}

export function RegionalCard({ r, date, provisional }: { r: RegionalAlternative; date: string; provisional: boolean }) {
  const heading = r.provinces ? `Provinces of ${r.provinces.slice(0, -1).join(", ")} and ${r.provinces.at(-1)}` : "All other ecclesiastical provinces of the United States";
  return (
    <section aria-label={heading} className="rounded-2xl border border-line bg-card p-4">
      {/* F3C: a label, not a heading (the section is named by aria-label), so heading levels never skip. */}
      <p className="text-base font-semibold tracking-wide text-ink-soft uppercase">{heading}</p>
      <Title raw={r.celebration.title} as="h3" className="type-h3 mt-2 text-ink" />
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
        <span>{RANK_LABEL[r.celebration.rank]?.label ?? r.celebration.rank}</span>
        <span className="inline-flex items-center gap-1.5"><Swatch color={r.celebration.colors[0]} />{colorText(r.celebration.colors)}</span>
      </p>
      {(r.optional?.length ?? 0) > 0 && <p className="mt-2 text-ink-soft">Or the optional memorial of {r.optional!.map((o) => displayTitle(o.title).title).join("; ")}.</p>}
      <div className="mt-3">
        {obligationLine(date, r.obligation, provisional) ?? <p className="text-ink">{provisional ? "Expected: n" : "N"}ot a holy day of obligation in these provinces.</p>}
      </div>
      <div className="mt-3"><Readings date={date} celebrationId={r.celebration.id} masses={r.masses} provisional={provisional} note={false} /></div>
    </section>
  );
}


const check = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** The day's verification status in public language; never a claim of review or approval. */
export function StatusNotice({ status }: { status: CalendarDay["status"] }) {
  if (status === "provisional")
    return (
      <div className="rounded-2xl border border-feature-line bg-feature p-4">
        <p className="font-semibold text-ink">Provisional: calculated, not yet confirmed</p>
        <p className="mt-1 text-ink">
          The U.S. bishops have not yet published the official calendar for this date. What is shown is calculated from
          the Church&apos;s rules and may change when the official calendar appears. Readings and obligations are
          expected, not established.
        </p>
      </div>
    );
  if (status === "unresolved")
    return (
      <div className="rounded-2xl border border-feature-line bg-feature p-4">
        <p className="font-semibold text-ink">Part of this day&apos;s information is not settled</p>
        <p className="mt-1 text-ink">{NOTES.unresolved}</p>
      </div>
    );
  return (
    <p className="inline-flex max-w-full items-start gap-2 rounded-2xl border border-line bg-card px-3 py-1.5 text-base text-ink-soft">
      <svg {...check} className="mt-1 size-4 shrink-0 text-accent"><path d="M20 6 9 17l-5-5" /></svg>
      Checked automatically against the U.S. bishops&apos; published calendar (not reviewed by a liturgist)
    </p>
  );
}
