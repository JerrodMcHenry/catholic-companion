"use client";

// Liturgical Bible Study hub (DL6C): "This Sunday" and "Browse" islands, and the study view they share. Study data
// comes only from public/bible-study (one small file per season, Ordinary Time by year), fetched when needed and
// cached like the calendar's year files. The calendar (useDay) decides which study a date uses (lib/bible-study.ts).
// Nothing is stored or sent: no answers, notes, progress or history.

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BROWSE_GROUPS, defaultOption, studyOptions, targetSunday, type BrowseGroup, type Cycle, type ScriptureLink, type StudyIndexEntry } from "@/lib/bible-study";
import { NOTES, READINGS_CALENDAR_URL, SEASON_LABEL, displayTitle, longDate, massReadingsUrl } from "@/lib/liturgical-day";
import { NewTab, References, StatusNotice, ext } from "@/components/liturgical-day-parts";
import { useDay, useToday } from "@/components/today-card";

type Link_ = { kind: "written" | "video"; title: string; source: string; href: string };
export type StudyRecord = StudyIndexEntry & {
  readings: string;
  verifiedOn: string | null;
  readingsSource?: { kind: "usccb-page" | "lectionary-table"; href: string };
  gospel: { book: string; chapter: number } | null;
  theme: string;
  question: string;
  live: string;
  catechism: { paragraphs: string; url: string }[];
  topics: { slug: string; title: string }[];
  commentary: Link_[];
  note?: string;
  scripture: ScriptureLink[];
  readingsPage: { date: string; href: string } | null;
  secondarySource: boolean;
  catena: { href: string; size: string } | null;
};
type Seasons = Record<string, { title: string; intro: string; questions: readonly string[] }>;
type IndexFile = { seasons: Seasons; studies: StudyIndexEntry[] };
/** Shared resources the server page passes in (from the registry), so the registry never enters this bundle. */
export type PrayLinks = { lectio: { href: string; title: string; source: string }; collection: { href: string; title: string } };

const files = new Map<string, Promise<unknown>>();
function loadJson<T>(name: string): Promise<T> {
  if (!files.has(name)) {
    const p = fetch(`/bible-study/${name}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((d) => (d && Array.isArray((d as { studies?: unknown }).studies) ? d : Promise.reject(new Error("invalid data"))));
    p.catch(() => files.delete(name)); // A failure is not cached, so "Try again" can succeed.
    files.set(name, p);
  }
  return files.get(name) as Promise<T>;
}
function useIndex() {
  const [state, setState] = useState<{ data: IndexFile | null; error: boolean }>({ data: null, error: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    loadJson<IndexFile>("index").then((data) => live && setState({ data, error: false }), () => live && setState({ data: null, error: true }));
    return () => { live = false; };
  }, [attempt]);
  return { ...state, retry: () => { setState({ data: null, error: false }); setAttempt((n) => n + 1); } };
}
async function loadStudy(entry: StudyIndexEntry): Promise<StudyRecord | null> {
  const file = await loadJson<{ studies: StudyRecord[] }>(entry.file);
  return file.studies.find((s) => s.id === entry.id) ?? null;
}

const chip = "inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
const link = "text-accent underline";
const label = "mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase";

function Problem({ text, retry }: { text: string; retry?: () => void }) {
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <p className="text-ink">{text}</p>
      <p className="text-ink">
        The readings are always on the{" "}
        <a href={READINGS_CALENDAR_URL} {...ext} className={link}>USCCB readings calendar<NewTab /></a>.
      </p>
      {retry && <button type="button" onClick={retry} className={chip}>Try again</button>}
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-4">
      <h4 className="type-h3 text-ink"><span aria-hidden="true" className="mr-2 text-gold-ink">{n}</span>{title}</h4>
      <div className="mt-2 space-y-3 text-ink">{children}</div>
    </section>
  );
}

/** One study in the six-part structure. `context` is the calendar date when shown as "This Sunday". */
export function StudyView({ study, seasons, today, context, pray, headingRef }: {
  study: StudyRecord;
  seasons: Seasons;
  today: string | null;
  context: { date: string; celebrationId: string; massLabel: string | null } | null;
  pray: PrayLinks;
  headingRef?: React.Ref<HTMLHeadingElement>;
}) {
  const season = seasons[study.season];
  const written = study.commentary.filter((c) => c.kind === "written");
  const videos = study.commentary.filter((c) => c.kind === "video");
  const pastPage = !context && study.readingsPage && today && study.readingsPage.date <= today ? study.readingsPage : null;
  const headingId = `study-${study.id}-title`;
  return (
    <article aria-labelledby={headingId} className="space-y-5 rounded-2xl border border-line bg-card p-5 sm:p-6">
      <header>
        <span className={label}>{season?.title ?? study.season}{study.cycle ? ` · Year ${study.cycle}` : ""}</span>
        <h3 id={headingId} ref={headingRef} tabIndex={-1} className="type-h2 text-ink focus:outline-none">{study.title}</h3>
        <p className="mt-1 text-base text-ink-soft">Lectionary {study.lectionary}{study.cycle ? `, Year ${study.cycle}` : ""}</p>
      </header>

      <Step n={1} title="Read">
        <References refs={study.readings} />
        {study.note && <p className="rounded-xl border border-feature-line bg-feature p-3 text-base">{study.note}</p>}
        {context ? (
          <p><a href={massReadingsUrl(context.date, context.celebrationId, context.massLabel)} {...ext} className={chip}>Readings, audio and reflection video for {longDate(context.date)} (USCCB)<NewTab /></a></p>
        ) : pastPage ? (
          <p><a href={pastPage.href} {...ext} className={chip}>The readings as published for {longDate(pastPage.date)} (USCCB)<NewTab /></a></p>
        ) : null}
        {study.secondarySource && (
          <p className="text-base text-ink-soft">
            These references come from published tables of the U.S. Lectionary (Fr. Felix Just, S.J.), because this Sunday has not
            fallen on a date the USCCB&apos;s online readings cover. Confirmation against the official printed Lectionary is still pending.
          </p>
        )}
        {study.readingsSource?.kind === "usccb-page" && !context && (
          <p className="text-base text-ink-soft">References as the USCCB published them for {longDate(study.verifiedOn!)}, a year when this Sunday was celebrated.</p>
        )}
        <div>
          <p className="text-base text-ink-soft">Read each passage, with its notes, in the New American Bible (USCCB):</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {study.scripture.map((s) => <li key={s.href}><a href={s.href} {...ext} className={chip}>{s.label}<NewTab /></a></li>)}
          </ul>
        </div>
      </Step>

      <Step n={2} title="Understand">
        <p>{study.theme}</p>
        <p className="text-base text-ink-soft">A short introduction written for Catholic Companion. It has not yet had theological review.</p>
        {written.length > 0 && (
          <ul className="space-y-2">
            {written.map((c) => (
              <li key={c.href}>
                <a href={c.href} {...ext} className="block rounded-xl border border-line bg-page px-4 py-3 transition-colors hover:border-gold">
                  <span className={label}>Reflection on these readings</span>
                  <span className="block font-medium text-ink">{c.title}</span>
                  <span className="block text-base text-ink-soft">{c.source}. We checked that it comments on these readings; we have not reviewed its content.</span>
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Step>

      <Step n={3} title="Explore">
        {study.catechism.length > 0 && (
          <p>
            <span className="font-semibold">Catechism of the Catholic Church: </span>
            {study.catechism.map((c, i) => (
              <span key={c.paragraphs}>{i > 0 && ", "}<a href={c.url} {...ext} className={link}>{c.paragraphs}<NewTab /></a></span>
            ))}
          </p>
        )}
        {study.catena && study.gospel && (
          <p>
            <span className="font-semibold">The Church Fathers: </span>
            <a href={study.catena.href} {...ext} className={link}>St. Thomas Aquinas, Catena Aurea on this Gospel chapter<NewTab /></a>{" "}
            <span className="text-base text-ink-soft">(Oxford translation, 1841–45; a very large page, {study.catena.size}).</span>
          </p>
        )}
        {study.topics.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {study.topics.map((t) => <li key={t.slug}><Link href={`/topic/${t.slug}`} className={chip}>{t.title}</Link></li>)}
          </ul>
        )}
        {videos.map((c) => (
          <a key={c.href} href={c.href} {...ext} className="block rounded-xl border border-line bg-page px-4 py-3 transition-colors hover:border-gold">
            <span className={label}>Video on these readings</span>
            <span className="block font-medium text-ink">{c.title}</span>
            <span className="block text-base text-ink-soft">{c.source}. Its Gospel and celebration match; we have not reviewed its content.</span>
            <NewTab />
          </a>
        ))}
      </Step>

      <Step n={4} title="Reflect">
        <ul className="list-disc space-y-1 pl-6">
          <li>{study.question}</li>
          {season?.questions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </Step>

      <Step n={5} title="Pray">
        <p>Pray with the Gospel slowly, in the way of Lectio Divina: read, meditate, pray and rest in God.</p>
        <ul className="flex flex-wrap gap-2">
          <li><a href={pray.lectio.href} {...ext} className={chip}>{pray.lectio.title} (PDF, {pray.lectio.source})<NewTab /></a></li>
          <li><Link href={pray.collection.href} className={chip}>{pray.collection.title}</Link></li>
        </ul>
      </Step>

      <Step n={6} title="Live">
        <p>{study.live}</p>
      </Step>
    </article>
  );
}

/** This Sunday: today if it is Sunday, otherwise the coming Sunday; and today's own study on the Triduum and
 *  other celebrations with a study. Mass, regional and scrutiny choices appear only when the calendar offers them. */
export function ThisSunday({ pray }: { pray: PrayLinks }) {
  const today = useToday();
  const target = today ? targetSunday(today) : null;
  const { lookup, retry } = useDay(target);
  const todayLookup = useDay(today && today !== target ? today : null).lookup;
  const index = useIndex();
  const [choice, setChoice] = useState<string | null>(null);
  const [showToday, setShowToday] = useState(false);
  const [record, setRecord] = useState<{ id: string; study: StudyRecord | null; error: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);

  const day = showToday ? (todayLookup?.state === "ok" ? todayLookup.day : null) : lookup?.state === "ok" ? lookup.day : null;
  const options = day && index.data ? studyOptions(day, index.data.studies).filter((o) => o.studyId) : [];
  const selected = options.find((o) => o.key === choice) ?? defaultOption(options);
  const entry = selected && index.data?.studies.find((s) => s.id === selected.studyId);
  const todayOptions = todayLookup?.state === "ok" && index.data ? studyOptions(todayLookup.day, index.data.studies).filter((o) => o.studyId) : [];

  useEffect(() => {
    if (!entry) return;
    let live = true;
    loadStudy(entry).then((study) => live && setRecord({ id: entry.id, study, error: !study }), () => live && setRecord({ id: entry.id, study: null, error: true }));
    return () => { live = false; };
  }, [entry, attempt]);

  if (!today || !lookup || (!index.data && !index.error)) return <p role="status" className="text-ink-soft">Loading this Sunday&apos;s Bible study…</p>;
  if (index.error) return <Problem text="The Bible studies could not be loaded." retry={index.retry} />;
  if (lookup.state === "unsupported") return <Problem text="The liturgical calendar covers 2025 to 2031, so this Sunday's study cannot be chosen. You can still browse every study below." />;
  if (lookup.state === "unavailable") return <Problem text="Today's calendar is temporarily unavailable." retry={retry} />;
  if (!day || !selected) return <Problem text="No study is available for this day. You can browse every study below." />;

  const c = selected.celebrationTitle;
  return (
    <div className="space-y-4">
      {todayOptions.length > 0 && (
        <p>
          <button type="button" aria-pressed={showToday} onClick={() => { setShowToday((v) => !v); setChoice(null); }} className={chip}>
            {showToday ? "Back to this Sunday's study" : `Today: ${displayTitle(todayOptions[0].celebrationTitle).title}`}
          </button>
        </p>
      )}
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <p className="text-lg text-ink-soft">{longDate(day.date)}{day.date === today ? " (today)" : ""}</p>
        <p className="type-h3 mt-1 text-ink">{displayTitle(c).title}</p>
        <p className="mt-1 text-ink-soft">{SEASON_LABEL[day.season]} · Sunday readings Year {day.sundayCycle}</p>
        <div className="mt-3"><StatusNotice status={day.status} /></div>
        {options.length > 1 && (
          <fieldset className="mt-4">
            <legend className="font-semibold text-ink">Which readings?</legend>
            <div className="mt-2 space-y-2">
              {options.map((o) => (
                <label key={o.key} className="flex min-h-11 items-center gap-3 rounded-xl border border-line bg-page px-3">
                  <input type="radio" name="sunday-readings" value={o.key} checked={o.key === selected.key} onChange={() => setChoice(o.key)} className="size-5 accent-[var(--color-accent)]" />
                  <span className="text-ink">{o.label}</span>
                </label>
              ))}
            </div>
            {options.some((o) => o.kind === "region") && <p className="mt-2 text-base text-ink-soft">{NOTES.regional}</p>}
            {options.some((o) => o.kind === "scrutiny") && (
              <p className="mt-2 text-base text-ink-soft">
                Parishes celebrating the scrutinies with those preparing for Baptism use the Year A readings; others may too. Ask your
                parish which readings it uses.
              </p>
            )}
          </fieldset>
        )}
      </div>
      {record?.id === entry?.id && record?.study ? (
        <StudyView study={record.study} seasons={index.data!.seasons} today={today} pray={pray} context={{ date: day.date, celebrationId: selected.celebrationId, massLabel: selected.massLabel }} />
      ) : record?.id === entry?.id && record?.error ? (
        <Problem text="This study could not be loaded." retry={() => { setRecord(null); setAttempt((n) => n + 1); }} />
      ) : (
        <p role="status" className="text-ink-soft">Loading the study…</p>
      )}
    </div>
  );
}

// A link to /bible-study#study-L148 opens that study (read through the URL, never stored).
const subscribeHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };
const hashStudy = () => window.location.hash.match(/^#study-(L\d+(?:-[ABC])?)$/)?.[1] ?? null;

/** Browse by season and year; the chosen study opens below the list, and focus moves to it. */
export function BrowseStudies({ pray }: { pray: PrayLinks }) {
  const today = useToday();
  const index = useIndex();
  // The open study is the one named in the address, so links, choices and Back all agree.
  const fromHash = useSyncExternalStore(subscribeHash, hashStudy, () => null);
  const hashEntry = fromHash ? index.data?.studies.find((s) => s.id === fromHash) : null;
  const open = hashEntry?.id ?? null;
  const [groupChoice, setGroup] = useState<BrowseGroup | null>(null);
  const group = groupChoice ?? hashEntry?.group ?? "advent";
  // The year filter starts at the current liturgical year (or the linked study's year), so a season lists at most
  // about 40 studies; "All years" remains one choice away.
  const [cycleChoice, setCycle] = useState<Cycle | "all" | null>(null);
  const todayDay = useDay(today).lookup; // the calendar's own Sunday cycle (DL9: no separate cycle arithmetic)
  const cycle = cycleChoice ?? (hashEntry ? hashEntry.cycle ?? "all" : todayDay?.state === "ok" ? todayDay.day.sundayCycle : "all");
  const [record, setRecord] = useState<{ id: string; study: StudyRecord | null; error: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(true); // Only takes effect when a study opens, from a link or a choice.

  const entry = open ? index.data?.studies.find((s) => s.id === open) : null;
  useEffect(() => {
    if (!entry) return;
    let live = true;
    loadStudy(entry).then((study) => live && setRecord({ id: entry.id, study, error: !study }), () => live && setRecord({ id: entry.id, study: null, error: true }));
    return () => { live = false; };
  }, [entry, attempt]);
  useEffect(() => {
    if (record?.study && focusNext.current) { heading.current?.focus(); heading.current?.scrollIntoView({ block: "start" }); focusNext.current = false; }
  }, [record]);
  useEffect(() => { focusNext.current = true; }, [fromHash]); // A new link moves focus to its study.

  if (index.error) return <Problem text="The Bible studies could not be loaded." retry={index.retry} />;
  if (!index.data) return <p role="status" className="text-ink-soft">Loading the list of studies…</p>;
  const list = index.data.studies.filter((s) => s.group === group && (cycle === "all" || !s.cycle || s.cycle === cycle));
  const choose = (id: string) => {
    focusNext.current = true;
    window.history.replaceState(null, "", `#study-${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  return (
    <div className="space-y-4">
      {/* Reflow (2026-12-12): a select is as wide as its longest option; on a narrow screen it may be narrower. */}
      <div className="flex flex-wrap gap-4">
        <label className="flex min-w-0 max-w-full flex-col gap-1">
          <span className="font-semibold text-ink">Season</span>
          <select value={group} onChange={(e) => setGroup(e.target.value as BrowseGroup)} className="min-h-11 max-w-full rounded-xl border border-line bg-card px-3 text-ink">
            {BROWSE_GROUPS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          </select>
        </label>
        <label className="flex min-w-0 max-w-full flex-col gap-1">
          <span className="font-semibold text-ink">Sunday cycle</span>
          <select value={cycle} onChange={(e) => setCycle(e.target.value as Cycle | "all")} className="min-h-11 rounded-xl border border-line bg-card px-3 text-ink">
            <option value="all">All years</option>
            <option value="A">Year A</option>
            <option value="B">Year B</option>
            <option value="C">Year C</option>
          </select>
        </label>
      </div>
      <p role="status" className="text-base text-ink-soft">{list.length} {list.length === 1 ? "study" : "studies"}</p>
      <ul className="grid gap-2 md:grid-cols-2">
        {list.map((s) => (
          <li key={s.id}>
            <button type="button" aria-current={s.id === open ? "true" : undefined} onClick={() => choose(s.id)}
              className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-2 text-left transition-colors hover:border-gold ${s.id === open ? "border-accent bg-tint" : "border-line bg-card"}`}>
              <span className="text-ink">{s.title}{s.mass && !s.title.includes(":") ? ` (${s.mass})` : ""}</span>
              <span className="shrink-0 text-base text-ink-soft">{s.cycle ? `Year ${s.cycle}` : "Every year"}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && (record?.id === open && record.study ? (
        <StudyView study={record.study} seasons={index.data.seasons} today={today} pray={pray} context={null} headingRef={heading} />
      ) : record?.id === open && record.error ? (
        <Problem text="This study could not be loaded." retry={() => { setRecord(null); setAttempt((n) => n + 1); }} />
      ) : (
        <p role="status" className="text-ink-soft">Loading the study…</p>
      ))}
    </div>
  );
}
