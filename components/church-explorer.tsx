"use client";

// The Church History Explorer's interactive parts (content/church-explorer.ts): a timeline of the periods, a diagram of
// the apostles and those after them, the line of popes, the councils, a directory of people and the paths of beliefs
// through history. As in the Bible Explorer, each pairs something to choose from with one panel that says the choice
// in words, and the selection is kept in the address (#period-3, #peter, #pope-1, #nicaea-i, #augustine-of-hippo,
// #eucharist-and-mass-m-9), so it can be shared, bookmarked and reached by Back.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArtCaption, ArtImage } from "@/components/art-image";
import type { Artwork } from "@/content/art-types";
import {
  arrowKeys,
  BackToChooser,
  Block,
  ChipLinks,
  ext,
  Disclosure,
  Glyph,
  Hint,
  linkCls,
  MoreLink,
  NextSteps,
  Panel,
  PanelTitle,
  PrevNext,
  reveal,
  useFade,
  useSelection,
} from "@/components/explorer-ui";

export type Step = { href: string; label: string; note: string; glyph: string };
type Ref = { href: string; label: string };
type Ext = { title: string; url: string; note?: string };

/** A quiet card for one part of a panel. */
function Part({ glyph, title, children, className = "" }: { glyph: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-line bg-page px-4 py-3.5 ${className}`}>
      <h3 className="flex items-center gap-2 font-semibold text-ink">
        <Glyph name={glyph} className="size-5 text-accent" />
        {title}
      </h3>
      <div className="mt-2 leading-relaxed text-ink">{children}</div>
    </section>
  );
}
function ExtLinks({ items }: { items: Ext[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((s) => (
        <li key={s.url + s.title}>
          <a href={s.url} {...ext} className={`inline-flex min-h-11 items-center ${linkCls}`}>
            {s.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {s.note && <span className="block text-sm text-ink-soft">{s.note}</span>}
        </li>
      ))}
    </ul>
  );
}
const chip = (on: boolean, feature = false) =>
  `inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : feature ? "border-feature-line bg-feature text-ink hover:border-accent" : "border-line bg-card text-ink hover:border-accent"}`;
/** A chip in a filter box: it may wrap its words, so large text never runs past a narrow screen. */
const filterChip = (on: boolean, feature = false) => `${chip(on, feature)} max-w-full py-1 text-left`;
/** What a period filter's control says: the chosen period, or that none is (the filter is optional), and how many. */
function PeriodSummary({ periods, period }: { periods: { number: number; title: string }[]; period: number | null }) {
  const p = periods.find((x) => x.number === period);
  return (
    <>
      <span className="min-w-0 flex-[1_1_auto] text-ink">
        <span className="sr-only">Period: </span>
        {p ? `${p.number}. ${p.title}` : "Any period"}
      </span>
      <span className="shrink-0">All {periods.length}<span className="sr-only"> periods</span></span>
    </>
  );
}
const Tag = ({ children, tone = "soft" }: { children: ReactNode; tone?: "solid" | "well" | "soft" | "plain" }) => (
  <span
    className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[0.72rem] leading-4 font-semibold tracking-wide uppercase ${
      tone === "solid"
        ? "border-accent bg-accent text-on-accent"
        : tone === "well"
          ? "border-accent bg-well text-accent"
          : tone === "soft"
            ? "border-line bg-tint text-ink"
            : "border-line text-ink-soft"
    }`}
  >
    {children}
  </span>
);

/** The reader's way through a directory: a status line, a clear control and an empty state. */
function Status({ shown, total, active, clear, noun }: { shown: number; total: number; active: string[]; clear: () => void; noun: string }) {
  return (
    <>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1" aria-live="polite">
        <p className="text-[0.95rem] text-ink">
          <span className="font-semibold">
            Showing {shown} of {total}
          </span>
          {active.length > 0 && <span className="text-ink-soft"> · {active.join(" · ")}</span>}
        </p>
        {active.length > 0 && (
          <button type="button" onClick={clear} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-accent px-3.5 text-sm font-semibold text-accent hover:bg-tint">
            <span aria-hidden>×</span> Clear filters
          </button>
        )}
      </div>
      {shown === 0 && (
        <p className="mt-3 rounded-xl bg-tint px-4 py-3 text-ink">
          No {noun} match these filters. Check the spelling, try part of the name, or{" "}
          <button type="button" onClick={clear} className={`font-semibold ${linkCls}`}>
            clear the filters
          </button>
          .
        </p>
      )}
    </>
  );
}
function SearchBox({ label, value, set, placeholder }: { label: string; value: string; set: (v: string) => void; placeholder: string }) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 font-semibold text-ink">
        <Glyph name="search" className="size-5 text-accent" /> {label}
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
        className="mt-1 min-h-12 w-full rounded-xl border-2 border-line bg-card px-3 text-lg text-ink placeholder:text-ink-soft focus:border-accent"
      />
    </label>
  );
}
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// ---------------------------------------------------------------------------------------------------------------
// Story of the Church: twelve periods on one line, from Pentecost to today.

export type PeriodView = {
  art?: Artwork;
  number: number;
  id: string;
  title: string;
  dates: string;
  short: string;
  happened: string;
  matters?: string;
  glyph: string;
  href: string;
  people: Ref[];
  popes: Ref[];
  popeCount: number;
  popesHref: string;
  councils: (Ref & { note: string })[];
  milestones: (Ref & { note: string })[];
  events: (Ref & { kind?: string })[];
  sources: (Ext & { by: string })[];
  deeper: Ref[];
  next: Step[];
};

export function ChurchStoryExplorer({ periods }: { periods: PeriodView[] }) {
  const ids = useMemo(() => periods.map((p) => p.id), [periods]);
  const { selected, choose, panel } = useSelection(ids, "period-1");
  const p = periods.find((x) => x.id === selected) ?? periods[0];
  const fade = useFade(p.id);
  const names = Object.fromEntries(periods.map((x) => [x.id, x.title]));
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-card px-2 pt-4 pb-3 sm:px-4">
        <Hint className="mb-3 px-2">Select a period to discover what happened, who shaped it and why it matters.</Hint>
        <ol aria-label="The twelve periods, in order" onKeyDown={arrowKeys(ids, selected, choose)} className="grid @min-[56rem]:grid-cols-6 @min-[56rem]:gap-x-1 @min-[56rem]:gap-y-3">
          {periods.map((x, n) => {
            const on = x.id === selected;
            return (
              <li key={x.id} className="relative flex @min-[56rem]:flex-col @min-[56rem]:items-center">
                <span
                  aria-hidden
                  className={`absolute left-[1.95rem] w-1 rounded-full bg-accent @min-[56rem]:hidden ${n === 0 ? "top-8" : "top-0"} ${n === periods.length - 1 ? "bottom-1/2" : "bottom-0"}`}
                />
                <span aria-hidden className={`absolute top-[1.65rem] hidden h-1 bg-accent @min-[56rem]:block ${n % 6 === 0 ? "left-1/2" : "left-0"} ${n % 6 === 5 ? "right-1/2" : "right-0"}`} />
                <button
                  id={x.id}
                  type="button"
                  aria-pressed={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(x.id)}
                  className={`group relative flex min-w-0 flex-1 scroll-mt-24 items-center gap-3 rounded-xl py-1 pr-2 pl-1 text-left transition-colors @min-[56rem]:w-full @min-[56rem]:flex-none @min-[56rem]:flex-col @min-[56rem]:gap-1 @min-[56rem]:px-0.5 @min-[56rem]:pt-0.5 @min-[56rem]:pb-2 @min-[56rem]:text-center ${on ? "bg-well" : "hover:bg-tint"}`}
                >
                  <span
                    className={`grid size-[3.25rem] shrink-0 place-items-center rounded-full border-2 ${on ? "border-accent bg-accent text-on-accent ring-4 ring-gold" : "border-gold bg-card text-accent group-hover:border-accent"}`}
                  >
                    <Glyph name={x.glyph} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-ink-soft">
                      <span className="sr-only">Period </span>
                      {x.number} · {x.dates}
                    </span>
                    <span className={`block leading-tight ${on ? "font-semibold text-ink" : "text-ink"} @min-[56rem]:text-[0.9rem]`}>{x.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 px-2 text-xs text-ink-soft">Dates are the periods&apos; own; the periods overlap where the story does (the Reformations of the sixteenth century).</p>
      </div>

      <Panel panel={panel} label="The selected period" className={fade}>
        <BackToChooser id={p.id} label="Back to the timeline" />
        <PanelTitle eyebrow={`Period ${p.number} of 12 · ${p.dates}`} glyph={p.glyph}>
          {p.title}
        </PanelTitle>
        {p.art && (
          <figure className="float-right mt-3 mb-2 ml-4 w-28 @min-[44rem]:w-44">
            <div className="overflow-hidden rounded-xl border border-line">
              <ArtImage art={p.art} sizes="11rem" className="aspect-[4/5] object-cover" />
            </div>
            <ArtCaption art={p.art} caption="none" className="text-[0.75rem]" />
          </figure>
        )}
        <p className="mt-3 text-lg leading-relaxed text-ink">{p.short}</p>
        <Block title="What happened" glyph="scroll">
          <p>{p.happened}</p>
        </Block>
        {p.matters && (
          <Block title="Why it matters" glyph="link">
            <p>{p.matters}</p>
          </Block>
        )}
        <div className="clear-both mt-5 grid gap-3 @min-[44rem]:grid-cols-2">
          <Part glyph="people" title="Important people">
            <ChipLinks items={p.people} />
          </Part>
          <Part glyph="crown" title="Popes">
            <p className="text-[0.95rem] text-ink-soft">
              {p.popeCount} {p.popeCount === 1 ? "pope" : "popes"} began their pontificate in this period.
            </p>
            {p.popes.length > 0 && (
              <div className="mt-2">
                <ChipLinks items={p.popes} />
              </div>
            )}
            <Link href={p.popesHref} className={`mt-1 inline-flex min-h-11 items-center ${linkCls}`}>
              All the popes of this period
            </Link>
          </Part>
          {p.councils.length > 0 && (
            <Part glyph="church" title="Councils">
              <ul className="space-y-1">
                {p.councils.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={`inline-flex min-h-11 items-center font-semibold ${linkCls}`}>
                      {c.label}
                    </Link>
                    <span className="block text-sm text-ink-soft">{c.note}</span>
                  </li>
                ))}
              </ul>
            </Part>
          )}
          {p.milestones.length > 0 && (
            <Part glyph="link" title="Beliefs in this period">
              <ul className="space-y-1">
                {p.milestones.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                      {m.label}
                    </Link>
                    <span className="block text-sm text-ink-soft">{m.note}</span>
                  </li>
                ))}
              </ul>
            </Part>
          )}
        </div>
        <details className="mt-5 rounded-xl border border-line px-4 py-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Events and turning points</summary>
          <ul className="mb-2 space-y-1">
            {p.events.map((e) => (
              <li key={e.href} className="flex flex-wrap items-center gap-2">
                <Link href={e.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                  {e.label}
                </Link>
                {e.kind && <Tag tone="plain">{e.kind}</Tag>}
              </li>
            ))}
          </ul>
        </details>
        <details className="mt-2 rounded-xl border border-line px-4 py-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Read the sources</summary>
          <ul className="mb-2 space-y-2">
            {p.sources.map((s) => (
              <li key={s.url + s.title}>
                <a href={s.url} {...ext} className={`font-semibold ${linkCls}`}>
                  {s.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="block text-sm text-ink-soft">{s.by}</span>
                {s.note && <span className="block text-sm text-ink">{s.note}</span>}
              </li>
            ))}
          </ul>
        </details>
        {p.deeper.length > 0 && (
          <details className="mt-2 rounded-xl border border-line px-4 py-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Go deeper</summary>
            <div className="mb-2">
              <ChipLinks items={p.deeper} />
            </div>
          </details>
        )}
        <NextSteps items={p.next} />
        <div className="mt-5">
          <MoreLink href={p.href}>Read the whole period</MoreLink>
        </div>
        <div className="mt-5 border-t border-line pt-4">
          <PrevNext ids={ids} selected={p.id} choose={choose} names={names} noun="periods" />
        </div>
        <BackToChooser id={p.id} label="Back to the timeline" always />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Apostles and Succession: who was sent, and how the mission was handed on, every line with its evidence.

export type EvidenceId = "scripture" | "early" | "tradition" | "uncertain";
export type ApostleView = {
  id: string;
  name: string;
  row: number;
  role: string;
  summary: string;
  facts: { text: string; evidence: EvidenceId; source: string }[];
  links: { other: string; name: string; label: string; evidence: EvidenceId; source: string }[];
  more: Ref[];
};
const evidenceBorder: Record<EvidenceId, string> = {
  scripture: "border-accent border-solid",
  early: "border-accent border-dashed",
  tradition: "border-accent border-dotted",
  uncertain: "border-ink-soft border-dotted",
};
const evidenceTone: Record<EvidenceId, "solid" | "well" | "soft" | "plain"> = { scripture: "solid", early: "well", tradition: "soft", uncertain: "plain" };
const rowNames = ["Jesus Christ", "The Twelve", "Matthias, Paul and their companions", "Bishops and teachers after the apostles", "The next generation"];

export function ApostlesExplorer({
  people,
  edges,
  evidence,
}: {
  people: ApostleView[];
  edges: { from: string; to: string; evidence: EvidenceId }[];
  evidence: { id: EvidenceId; label: string; description: string }[];
}) {
  const ids = useMemo(() => people.map((p) => p.id), [people]);
  const { selected, choose, panel } = useSelection(ids, "peter");
  const p = people.find((x) => x.id === selected) ?? people[1];
  const fade = useFade(p.id);
  const label = Object.fromEntries(evidence.map((e) => [e.id, e.label])) as Record<EvidenceId, string>;
  const rows = [0, 1, 2, 3, 4].map((r) => people.filter((x) => x.row === r));
  // The selected person's relations are outlined in the style of their strongest evidence (lines drawn across the rows
  // crossed other names and confused more than they showed); the panel lists every relationship in words.
  const rank: EvidenceId[] = ["scripture", "early", "tradition", "uncertain"];
  const related = new Map<string, EvidenceId>();
  for (const e of edges) {
    const other = e.from === p.id ? e.to : e.to === p.id ? e.from : null;
    if (other && (!related.has(other) || rank.indexOf(e.evidence) < rank.indexOf(related.get(other)!))) related.set(other, e.evidence);
  }
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <section aria-labelledby="sent-title" className="rounded-2xl border border-line bg-card px-3 py-4 sm:px-5">
        <h2 id="sent-title" className="type-h3 flex items-center gap-2 text-ink">
          <Glyph name="people" className="size-6 text-accent" /> Those Jesus sent, and those after them
        </h2>
        <Hint className="mt-2">Select an apostle or bishop to see what Scripture and early writers say, and how each link is known.</Hint>
        <div className="mt-4 space-y-5">
          {rows.map((row, r) => (
            <div key={r}>
              <p className="mb-1.5 text-center text-[0.7rem] font-semibold tracking-wide text-ink-soft uppercase">{rowNames[r]}</p>
              <ul className="flex flex-wrap justify-center gap-x-2 gap-y-3">
                {row.map((x) => {
                  const on = x.id === p.id;
                  const near = related.get(x.id);
                  const christ = x.id === "jesus-christ";
                  return (
                    <li key={x.id}>
                      <button
                        id={x.id}
                        data-node={x.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(x.id)}
                        className={`relative flex min-h-14 w-[6.6rem] scroll-mt-24 flex-col items-center justify-center rounded-xl border-2 px-1 py-1 text-center leading-tight transition-colors @min-[30rem]:w-[7.2rem] ${
                          on
                            ? christ
                              ? "border-accent bg-feature-button text-on-feature-button ring-4 ring-accent"
                              : "border-accent bg-accent text-on-accent ring-4 ring-gold"
                            : christ
                              ? "border-feature-line bg-feature-button text-on-feature-button"
                              : near
                                ? `${evidenceBorder[near]} bg-well text-ink`
                                : "border-line bg-card text-ink hover:border-accent"
                        }`}
                      >
                        <span className="text-[0.85rem] font-semibold">{x.name}</span>
                        {near && <span className="sr-only"> (related: {label[near]})</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink">
          Names related to <span className="font-semibold">{p.name}</span> are highlighted. Their outline shows how the link is known:
        </p>
        <ul aria-label="What the outlines mean" className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-soft">
          {evidence.map((e) => (
            <li key={e.id} className="flex items-center gap-1.5">
              <span aria-hidden className={`h-5 w-8 rounded-md border-2 bg-well ${evidenceBorder[e.id]}`} /> {e.label}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto">
        <Panel panel={panel} label="The selected person" className={fade}>
          <BackToChooser id={p.id} label="Back to the diagram" />
          <PanelTitle eyebrow={p.role} glyph={p.id === "jesus-christ" ? "cross" : "people"} christ={p.id === "jesus-christ"}>
            {p.name}
          </PanelTitle>
          <p className="mt-3 leading-relaxed text-ink">{p.summary}</p>
          <Block title="What the sources say" glyph="scroll">
            <ul className="space-y-3">
              {p.facts.map((f) => (
                <li key={f.text}>
                  <Tag tone={evidenceTone[f.evidence]}>{label[f.evidence]}</Tag>
                  <p className="mt-1">{f.text}</p>
                  <p className="text-sm text-ink-soft">{f.source}</p>
                </li>
              ))}
            </ul>
          </Block>
          {p.links.length > 0 && (
            <Block title="Relationships" glyph="link">
              <ul className="space-y-2.5">
                {p.links.map((l) => (
                  <li key={l.other + l.label}>
                    <button type="button" onClick={() => choose(l.other, false)} className={`inline-flex min-h-11 items-center text-left font-semibold ${linkCls}`}>
                      {l.name}
                    </button>
                    <span className="text-ink">: {l.label}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                      <Tag tone={evidenceTone[l.evidence]}>{label[l.evidence]}</Tag> {l.source}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {p.more.length > 0 && (
            <Block title="Explore further" glyph="next">
              <ChipLinks items={p.more} />
            </Block>
          )}
          <BackToChooser id={p.id} label="Back to the diagram" always />
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// The Popes: all 267, by period, with search.

export type PopeView = {
  n: number;
  id: string;
  name: string;
  title: string;
  years: string;
  period: number;
  saint: boolean;
  profile?: string;
  current?: { source: string; evidence: string };
  councils: Ref[];
  milestones: (Ref & { note: string })[];
  more: Ref[];
  next: Step[];
};
const titleWord: Record<string, string> = { "St.": "Saint", "Bl.": "Blessed", "Ven.": "Venerable", SG: "Servant of God" };
const popeStarters = [1, 45, 64, 157, 176, 255, 264, 267];

export function PopesExplorer({ popes, periods }: { popes: PopeView[]; periods: { number: number; title: string; dates: string }[] }) {
  const ids = useMemo(() => popes.map((p) => p.id), [popes]);
  const { selected, choose, panel } = useSelection(ids, "pope-1");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [saints, setSaints] = useState(false);
  const [profiled, setProfiled] = useState(false);
  useEffect(() => {
    // "#period-5" (from the Story of the Church) opens the popes of that period.
    const read = () => {
      const m = location.hash.match(/^#period-(\d+)$/);
      if (m) setPeriod(Number(m[1]));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const p = popes.find((x) => x.id === selected) ?? popes[0];
  const fade = useFade(p.id);
  const q = fold(query.trim());
  const shown = popes.filter((x) => (!q || fold(x.name).includes(q) || String(x.n) === q) && (period === null || x.period === period) && (!saints || x.saint) && (!profiled || x.profile));
  const active = [period !== null ? `Period ${period}, ${periods[period - 1].title}` : "", q ? `names with “${query.trim()}”` : "", saints ? "saints" : "", profiled ? "with more to read" : ""].filter(
    Boolean,
  );
  const clear = () => {
    setQuery("");
    setPeriod(null);
    setSaints(false);
    setProfiled(false);
  };
  const names = Object.fromEntries(popes.map((x) => [x.id, `${x.n}. ${x.name}`]));
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <section aria-labelledby="line-title">
        <h2 id="line-title" className="type-h3 text-ink">
          The line of popes
        </h2>
        <Hint className="mt-2">Select a pope to see his place in the Church&apos;s history, or search for a name.</Hint>
        <div className="mt-3">
          <p className="text-sm font-semibold text-ink">Start with a well-known pope</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {popeStarters.map((n) => {
              const x = popes[n - 1];
              return (
                <li key={n}>
                  <button type="button" aria-pressed={x.id === p.id} onClick={() => choose(x.id)} className={chip(x.id === p.id)}>
                    {x.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-4">
          <SearchBox label="Find a pope by name or number" value={query} set={setQuery} placeholder="Gregory, Pius, 264…" />
        </div>
        <div className="mt-4 rounded-xl border border-line bg-card px-3 py-3">
          <p id="pope-period-label" className="text-sm font-semibold text-ink">
            When he became pope <span className="font-normal text-ink-soft">(optional)</span>
          </p>
          {/* Twelve long names: on a narrow screen a labelled control shows the choice and opens them all; wider, and
              without script, they wrap in sight as before (mobile section navigation, 2026-12-20). */}
          <Disclosure wide="48" className="mt-1.5" summary={<PeriodSummary periods={periods} period={period} />}>
            <div role="group" aria-labelledby="pope-period-label" className="flex flex-wrap gap-1.5 pb-1">
              {periods.map((x) => (
                <button
                  key={x.number}
                  type="button"
                  aria-pressed={period === x.number}
                  onClick={() => setPeriod(period === x.number ? null : x.number)}
                  className={`${filterChip(period === x.number)} relative`}
                >
                  <span className="sr-only">Period </span>
                  {x.number}. {x.title}
                </button>
              ))}
            </div>
          </Disclosure>
          <button
            type="button"
            aria-expanded={more || saints || profiled}
            aria-controls="pope-more"
            onClick={() => setMore(!(more || saints || profiled))}
            className={`mt-2 inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-semibold ${linkCls}`}
          >
            <span aria-hidden>{more || saints || profiled ? "▾" : "▸"}</span> More filters
          </button>
          {(more || saints || profiled) && (
            <div id="pope-more" className="flex flex-wrap gap-1.5">
              <button type="button" aria-pressed={saints} onClick={() => setSaints(!saints)} className={filterChip(saints)}>
                Honored as saints
              </button>
              <button type="button" aria-pressed={profiled} onClick={() => setProfiled(!profiled)} className={filterChip(profiled)}>
                With more to read here
              </button>
            </div>
          )}
        </div>
        <Status shown={shown.length} total={popes.length} active={active} clear={clear} noun="popes" />
        {periods
          .filter((x) => shown.some((y) => y.period === x.number))
          .map((x) => (
            <div key={x.number} className="mt-4">
              <h3 id={`popes-period-${x.number}`} className="text-sm font-semibold tracking-wide text-ink-soft uppercase">
                {x.number}. {x.title} · {x.dates}
              </h3>
              <ul aria-labelledby={`popes-period-${x.number}`} className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-1.5">
                {shown
                  .filter((y) => y.period === x.number)
                  .map((y) => {
                    const on = y.id === p.id;
                    return (
                      <li key={y.id}>
                        <button
                          id={y.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => choose(y.id)}
                          className={`flex min-h-11 w-full scroll-mt-24 items-center gap-2 rounded-lg border px-2.5 py-1 text-left text-[0.95rem] transition-colors ${on ? "border-accent bg-accent text-on-accent ring-2 ring-gold" : y.profile ? "border-accent/50 bg-well text-ink hover:border-accent" : "border-line bg-card text-ink hover:border-accent"}`}
                        >
                          <span className={`w-8 shrink-0 text-right text-xs tabular-nums ${on ? "" : "text-ink-soft"}`}>{y.n}</span>
                          <span className="min-w-0">
                            <span className="block leading-tight font-semibold">
                              {y.title && y.title !== "SG" ? `${y.title} ` : ""}
                              {y.name}
                            </span>
                            <span className={`block text-xs ${on ? "" : "text-ink-soft"}`}>{y.years}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        <p className="mt-3 text-sm text-ink-soft">Highlighted popes have more to read here.</p>
      </section>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto">
        <Panel panel={panel} label="The selected pope" className={fade}>
          <BackToChooser id={p.id} label="Back to the list" />
          <PanelTitle eyebrow={`${p.n === 267 ? "The reigning pope" : `Pope ${p.n} of 267`} · ${p.years}`} glyph="crown">
            {p.name}
          </PanelTitle>
          {p.title && <p className="mt-2 text-sm font-semibold text-gold-ink">{titleWord[p.title]}</p>}
          {p.profile ? (
            <p className="mt-3 leading-relaxed text-ink">{p.profile}</p>
          ) : (
            <p className="mt-3 leading-relaxed text-ink-soft">The succession records his name and the years of his pontificate; this explorer has nothing more to add about him yet.</p>
          )}
          {p.current && (
            <p className="mt-3 rounded-xl bg-tint px-4 py-3 text-[0.95rem] text-ink">
              Verified on the Holy See&apos;s website:{" "}
              <a href={p.current.source} {...ext} className={linkCls}>
                {p.current.evidence}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          )}
          <Block title="In the story" glyph="scroll">
            <Link href={`/learn/church-explorer#period-${p.period}`} className={`inline-flex min-h-11 items-center ${linkCls}`}>
              Period {p.period}: {periods[p.period - 1].title}
            </Link>
          </Block>
          {p.councils.length > 0 && (
            <Block title="Councils in his pontificate" glyph="church">
              <ChipLinks items={p.councils} />
            </Block>
          )}
          {p.milestones.length > 0 && (
            <Block title="In the history of beliefs" glyph="link">
              <ul className="space-y-1">
                {p.milestones.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                      {m.label}
                    </Link>
                    <span className="block text-sm text-ink-soft">{m.note}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {p.more.length > 0 && (
            <Block title="Explore further" glyph="next">
              <ChipLinks items={p.more} />
            </Block>
          )}
          <NextSteps items={p.next} />
          <div className="mt-5 border-t border-line pt-4">
            <PrevNext ids={ids} selected={p.id} choose={choose} names={names} noun="popes" />
          </div>
          <BackToChooser id={p.id} label="Back to the list" always />
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Church Councils: the twenty-one, with who recognizes them.

export type CouncilView = {
  id: string;
  number: number;
  name: string;
  short: string;
  place: string;
  dates: string;
  calledBy: string;
  question: string;
  decisions: { kind: "defined" | "teaching" | "discipline" | "history"; text: string }[];
  today: string;
  recognition: string;
  terms: { term: string; meaning: string }[];
  popes: Ref[];
  people: Ref[];
  beliefs: Ref[];
  milestones: (Ref & { note: string })[];
  documents: Ext[];
  deeper: Ref[];
  media: Ext[];
  period: Ref;
  next: Step[];
};
const decisionLabel = { defined: "Defined teaching", teaching: "Teaching", discipline: "Discipline", history: "What happened" } as const;
const decisionTone = { defined: "solid", teaching: "well", discipline: "soft", history: "plain" } as const;
/** Who recognizes a council, by its number: the first three, the first seven, or the Catholic Church. */
const band = (n: number) => (n <= 3 ? "c" : n <= 7 ? "b" : "a");

export function CouncilsExplorer({ councils }: { councils: CouncilView[] }) {
  const ids = useMemo(() => councils.map((c) => c.id), [councils]);
  const { selected, choose, panel } = useSelection(ids, "nicaea-i");
  const c = councils.find((x) => x.id === selected) ?? councils[0];
  const fade = useFade(c.id);
  const names = Object.fromEntries(councils.map((x) => [x.id, x.name]));
  const ring = { c: "border-gold bg-feature text-ink", b: "border-gold bg-card text-ink", a: "border-line bg-card text-ink" } as const;
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-card px-3 pt-4 pb-3 sm:px-4">
        <Hint className="mb-3">Select a council to learn why it met, what it taught and why it still matters.</Hint>
        {[
          { title: "The first millennium", from: 1, to: 8 },
          { title: "The second millennium", from: 9, to: 21 },
        ].map((g) => (
          <div key={g.title} className="mt-2">
            <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">{g.title}</p>
            <ol onKeyDown={arrowKeys(ids, selected, choose)} className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))] gap-1.5">
              {councils
                .filter((x) => x.number >= g.from && x.number <= g.to)
                .map((x) => {
                  const on = x.id === c.id;
                  return (
                    <li key={x.id}>
                      <button
                        id={x.id}
                        type="button"
                        aria-pressed={on}
                        tabIndex={on ? 0 : -1}
                        onClick={() => choose(x.id)}
                        className={`flex min-h-[4.5rem] w-full scroll-mt-24 flex-col justify-center rounded-xl border-2 px-2.5 py-1.5 text-left leading-tight transition-colors ${on ? "border-accent bg-accent text-on-accent ring-4 ring-gold" : `${ring[band(x.number)]} hover:border-accent`}`}
                      >
                        <span className={`text-xs font-semibold ${on ? "" : "text-ink-soft"}`}>
                          {x.number} · {x.dates}
                        </span>
                        <span className="text-[0.9rem] font-semibold">{x.name.replace(/^Council of /, "")}</span>
                        <span className={`text-xs ${on ? "" : "text-ink-soft"}`}>{x.short}</span>
                      </button>
                    </li>
                  );
                })}
            </ol>
          </div>
        ))}
        <ul aria-label="Who recognizes them" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-4 rounded border-2 border-gold bg-feature" /> 1–3: also the Oriental Orthodox Churches
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-4 rounded border-2 border-gold bg-card" /> 1–7: also the Orthodox Churches
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-4 rounded border-2 border-line bg-card" /> 8–21: the Catholic Church
          </li>
        </ul>
      </div>

      <Panel panel={panel} label="The selected council" className={fade}>
        <BackToChooser id={c.id} label="Back to the councils" />
        <PanelTitle eyebrow={`Council ${c.number} of 21 · ${c.dates}`} glyph="church">
          {c.name}
        </PanelTitle>
        <p className="mt-2 text-ink-soft">
          {c.place}. Called by {c.calledBy}.
        </p>
        <Block title="Why it met" glyph="scroll">
          <p>{c.question}</p>
        </Block>
        {c.terms.length > 0 && (
          <dl className="mt-3 rounded-xl bg-tint px-4 py-3 text-[0.95rem]">
            {c.terms.map((t) => (
              <div key={t.term}>
                <dt className="inline font-semibold">{t.term}: </dt>
                <dd className="inline">{t.meaning}</dd>
              </div>
            ))}
          </dl>
        )}
        <Block title="What it taught and decided" glyph="tablets">
          <ul className="space-y-3">
            {c.decisions.map((d) => (
              <li key={d.text}>
                <Tag tone={decisionTone[d.kind]}>{decisionLabel[d.kind]}</Tag>
                <p className="mt-1">{d.text}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Why it matters today" glyph="link">
          <p>{c.today}</p>
        </Block>
        <div className="mt-5 grid gap-3 @min-[44rem]:grid-cols-2">
          <Part glyph="crown" title="Popes">
            <ChipLinks items={c.popes} />
          </Part>
          {c.people.length > 0 && (
            <Part glyph="people" title="People">
              <ChipLinks items={c.people} />
            </Part>
          )}
          {c.beliefs.length > 0 && (
            <Part glyph="link" title="Beliefs it shaped">
              <ChipLinks items={c.beliefs} />
            </Part>
          )}
          <Part glyph="people" title="Who recognizes it">
            <p className="text-[0.95rem]">{c.recognition}</p>
          </Part>
        </div>
        {c.milestones.length > 0 && (
          <Block title="In the history of beliefs" glyph="scroll">
            <ul className="space-y-1">
              {c.milestones.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                    {m.label}
                  </Link>
                  <span className="block text-sm text-ink-soft">{m.note}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}
        <details className="mt-5 rounded-xl border border-line px-4 py-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Read its documents</summary>
          <div className="mb-2">
            <ExtLinks items={c.documents} />
          </div>
        </details>
        {(c.deeper.length > 0 || c.media.length > 0) && (
          <details className="mt-2 rounded-xl border border-line px-4 py-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Go deeper</summary>
            <div className="mb-2 space-y-2">
              {c.deeper.length > 0 && <ChipLinks items={c.deeper} />}
              {c.media.length > 0 && <ExtLinks items={c.media} />}
            </div>
          </details>
        )}
        <NextSteps items={c.next} />
        <div className="mt-5 border-t border-line pt-4">
          <PrevNext ids={ids} selected={c.id} choose={choose} names={names} noun="councils" />
        </div>
        <BackToChooser id={c.id} label="Back to the councils" always />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Saints, Martyrs and Fathers: a directory by period, with groups that overlap.

export type PersonView = {
  id: string;
  name: string;
  dates: string;
  why: string;
  period: number;
  categories: string[];
  line?: string;
  profile?: Ref;
  writings: Ext[];
  councils: Ref[];
  milestones: (Ref & { note: string })[];
  more: Ref[];
  next: Step[];
};
const peopleStarters = [
  "peter",
  "paul",
  "ignatius-of-antioch",
  "augustine-of-hippo",
  "benedict-of-nursia",
  "francis-of-assisi",
  "thomas-aquinas",
  "teresa-of-avila",
  "therese-of-lisieux",
  "john-paul-ii",
];

export function ChurchPeopleExplorer({
  people,
  periods,
  categories,
}: {
  people: PersonView[];
  periods: { number: number; title: string; dates: string }[];
  categories: { id: string; label: string; explain: string }[];
}) {
  const ids = useMemo(() => people.map((p) => p.id), [people]);
  const { selected, choose, panel } = useSelection(ids, "peter");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<number | null>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const p = people.find((x) => x.id === selected) ?? people[0];
  const fade = useFade(p.id);
  const q = fold(query.trim());
  const shown = people.filter((x) => (!q || fold(x.name).includes(q)) && (period === null || x.period === period) && (!group || x.categories.includes(group)));
  const cat = Object.fromEntries(categories.map((c) => [c.id, c]));
  const active = [period !== null ? `Period ${period}, ${periods[period - 1].title}` : "", group ? cat[group].label : "", q ? `names with “${query.trim()}”` : ""].filter(Boolean);
  const clear = () => {
    setQuery("");
    setPeriod(null);
    setGroup(null);
    setGroupsOpen(false);
  };
  const open = groupsOpen || group !== null;
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <section aria-labelledby="directory-title">
        <h2 id="directory-title" className="type-h3 text-ink">
          The people of the Church&apos;s story
        </h2>
        <p className="mt-1 text-[0.95rem] text-ink-soft">All {people.length}, period by period. No filters needed: choose anyone below.</p>
        <Hint className="mt-2">Choose someone well known, search for a name, or narrow the list by period or group.</Hint>
        <div className="mt-3">
          <p className="text-sm font-semibold text-ink">Start with someone well known</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {peopleStarters.map((id) => {
              const x = people.find((y) => y.id === id);
              if (!x) return null;
              return (
                <li key={id}>
                  <button type="button" aria-pressed={id === p.id} onClick={() => choose(id)} className={chip(id === p.id)}>
                    {x.name.replace(/ of .*$/, "")}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-4">
          <SearchBox label="Find a person by name" value={query} set={setQuery} placeholder="Augustine, Catherine, Kolbe…" />
        </div>
        <div className="mt-4 rounded-xl border border-line bg-card px-3 py-3">
          <p id="people-period-label" className="text-sm font-semibold text-ink">
            When they lived <span className="font-normal text-ink-soft">(optional)</span>
          </p>
          {/* Twelve long names: on a narrow screen a labelled control shows the choice and opens them all; wider, and
              without script, they wrap in sight as before (mobile section navigation, 2026-12-20). */}
          <Disclosure wide="48" className="mt-1.5" summary={<PeriodSummary periods={periods} period={period} />}>
            <div role="group" aria-labelledby="people-period-label" className="flex flex-wrap gap-1.5 pb-1">
              {periods.map((x) => (
                <button
                  key={x.number}
                  type="button"
                  aria-pressed={period === x.number}
                  onClick={() => setPeriod(period === x.number ? null : x.number)}
                  className={`${filterChip(period === x.number)} relative`}
                >
                  <span className="sr-only">Period </span>
                  {x.number}. {x.title}
                </button>
              ))}
            </div>
          </Disclosure>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="people-groups"
            onClick={() => setGroupsOpen(!open)}
            className={`mt-2 inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-semibold ${linkCls}`}
          >
            <span aria-hidden>{open ? "▾" : "▸"}</span> Or choose a group: martyrs, Fathers, Doctors…
          </button>
          {open && (
            <div id="people-groups">
              <p className="text-sm text-ink-soft">The groups overlap: Augustine is a Church Father, a Doctor of the Church and a theologian.</p>
              <div role="group" aria-label="Groups" className="mt-1.5 flex flex-wrap gap-1.5">
                {categories.map((x) => (
                  <button key={x.id} type="button" aria-pressed={group === x.id} onClick={() => setGroup(group === x.id ? null : x.id)} className={filterChip(group === x.id)}>
                    {x.label}
                  </button>
                ))}
              </div>
              {group && <p className="mt-2 rounded-lg bg-tint px-3 py-2 text-[0.95rem] text-ink">{cat[group].explain}</p>}
            </div>
          )}
        </div>
        <Status shown={shown.length} total={people.length} active={active} clear={clear} noun="people" />
        {periods
          .filter((x) => shown.some((y) => y.period === x.number))
          .map((x) => (
            <div key={x.number} className="mt-4">
              <h3 id={`people-period-${x.number}`} className="text-sm font-semibold tracking-wide text-ink-soft uppercase">
                {x.number}. {x.title} · {x.dates}
              </h3>
              <ul aria-labelledby={`people-period-${x.number}`} className="mt-1.5 flex flex-wrap gap-1.5">
                {shown
                  .filter((y) => y.period === x.number)
                  .map((y) => {
                    const on = y.id === p.id;
                    return (
                      <li key={y.id}>
                        <button
                          id={y.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => choose(y.id)}
                          className={`inline-flex min-h-11 max-w-full scroll-mt-24 items-center rounded-full border px-3.5 py-1 text-left text-[0.95rem] transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent ring-2 ring-gold" : "border-line bg-card text-ink hover:border-accent"}`}
                        >
                          {y.name}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
      </section>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto">
        <Panel panel={panel} label="The selected person" className={fade}>
          <BackToChooser id={p.id} label="Back to the list" />
          <PanelTitle eyebrow={`${p.dates} · Period ${p.period}`} glyph="people">
            {p.name}
          </PanelTitle>
          {p.line && <p className="mt-2 text-sm font-semibold text-gold-ink">{p.line}</p>}
          <ul aria-label="Groups" className="mt-3 flex flex-wrap gap-1.5">
            {p.categories.map((id) => (
              <li key={id}>
                <Tag tone="soft">{cat[id].label}</Tag>
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-ink">{p.why}</p>
          {p.profile && (
            <div className="mt-4">
              <MoreLink href={p.profile.href}>{p.profile.label}</MoreLink>
            </div>
          )}
          {p.writings.length > 0 && (
            <Block title="Their own words" glyph="quill">
              <ExtLinks items={p.writings} />
            </Block>
          )}
          {p.councils.length > 0 && (
            <Block title="Councils" glyph="church">
              <ChipLinks items={p.councils} />
            </Block>
          )}
          {p.milestones.length > 0 && (
            <Block title="In the history of beliefs" glyph="link">
              <ul className="space-y-1">
                {p.milestones.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                      {m.label}
                    </Link>
                    <span className="block text-sm text-ink-soft">{m.note}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {p.more.length > 0 && (
            <Block title="Explore further" glyph="next">
              <ChipLinks items={p.more} />
            </Block>
          )}
          <NextSteps items={p.next} />
          <BackToChooser id={p.id} label="Back to the list" always />
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Beliefs Through History: a belief's milestones as a path, from Scripture to today's teaching.

export type MilestoneView = { id: string; stage: string; date: string; title: string; text: string; kind: string; kindLabel: string; defined: boolean; link?: Ext };
export type BeliefView = { slug: string; title: string; question: string; short: string; milestones: MilestoneView[]; bible: Ref[]; journeys: Ref[]; councils: Ref[]; page: string; next: Step[] };

export function BeliefsExplorer({
  beliefs,
  stages,
  subjects,
  kinds,
}: {
  beliefs: BeliefView[];
  stages: { id: string; label: string; short: string }[];
  subjects: { label: string; belief: string }[];
  kinds: { kind: string; label: string; description: string }[];
}) {
  const [at, setAt] = useState({ belief: beliefs[3].slug, stop: 0 });
  const panel = useRef<HTMLDivElement>(null);
  const key = beliefs.map((b) => `${b.slug}:${b.milestones.length}`).join("|");
  useEffect(() => {
    // "#mary" opens a belief at its first milestone; "#mary-m-9" opens its ninth.
    const read = () => {
      const m = decodeURIComponent(location.hash.slice(1)).match(/^(.+?)(?:-m-(\d+))?$/);
      const t = m && key.split("|").find((x) => x.startsWith(`${m[1]}:`));
      if (!m || !t) return;
      const n = Number(t.split(":")[1]);
      setAt({ belief: m[1], stop: m[2] ? Math.min(Math.max(Number(m[2]) - 1, 0), n - 1) : 0 });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [key]);
  const b = beliefs.find((x) => x.slug === at.belief) ?? beliefs[0];
  const stop = Math.min(at.stop, b.milestones.length - 1);
  const m = b.milestones[stop];
  const fade = useFade(m.id);
  const pick = (n: number, show = true) => {
    setAt({ belief: b.slug, stop: n });
    history.replaceState(null, "", `#${b.milestones[n].id}`);
    if (show) reveal(panel.current);
  };
  const chooseBelief = (slug: string) => {
    setAt({ belief: slug, stop: 0 });
    history.replaceState(null, "", `#${slug}`);
  };
  const onKeys = (e: KeyboardEvent) => {
    const next = { ArrowDown: stop + 1, ArrowUp: stop - 1, Home: 0, End: b.milestones.length - 1 }[e.key];
    if (next === undefined || next < 0 || next >= b.milestones.length) return;
    e.preventDefault();
    pick(next, false);
    document.getElementById(b.milestones[next].id)?.focus();
  };
  const stageName = Object.fromEntries(stages.map((s) => [s.id, s.label]));
  const indexed = b.milestones.map((x, n) => ({ x, n }));
  return (
    <div>
      <Hint className="mb-3">Choose a belief, then follow its milestones from Scripture to the Church&apos;s teaching today.</Hint>
      {/* Nine long names: on a narrow screen a labelled control shows the belief and opens them all; wider, and without
          script, they wrap in sight as before (mobile section navigation, 2026-12-20). */}
      <Disclosure
        wide="48"
        summary={
          <>
            <span className="min-w-0 flex-[1_1_auto]">
              <span className="block text-sm text-ink-soft">Choose a belief<span className="sr-only">; chosen:</span></span>
              <span className="block font-semibold text-ink">{b.title}</span>
            </span>
            <span className="shrink-0">All {beliefs.length}<span className="sr-only"> beliefs</span></span>
          </>
        }
      >
        <div role="group" aria-label="Choose a belief" className="flex flex-wrap gap-1.5 pb-2">
          {beliefs.map((x) => (
            <button key={x.slug} id={x.slug} type="button" aria-pressed={x.slug === b.slug} onClick={() => chooseBelief(x.slug)} className={`${filterChip(x.slug === b.slug)} scroll-mt-24`}>
              {x.title}
            </button>
          ))}
        </div>
      </Disclosure>
      <details className="mt-1">
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-[0.95rem] text-accent underline underline-offset-2">
          Looking for a subject? The Rosary, purgatory, Confession…
        </summary>
        <ul className="mt-1 mb-2 flex flex-wrap gap-1.5">
          {subjects.map((s) => (
            <li key={s.label}>
              <button type="button" onClick={() => chooseBelief(s.belief)} className={filterChip(false)}>
                {s.label} <span className="text-ink-soft">→ {beliefs.find((x) => x.slug === s.belief)!.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-4 @min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
        <section aria-labelledby="path-title" className="rounded-2xl border border-line bg-card px-4 py-4">
          <h2 id="path-title" className="font-serif text-2xl text-ink">
            {b.title}
          </h2>
          <p className="mt-1 leading-relaxed text-ink">{b.question}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {b.milestones.length} milestones. A later definition does not mean a belief was invented then, and an early witness need not contain every detail of the later teaching: each milestone says
            what kind of evidence it is.
          </p>
          <div onKeyDown={onKeys}>
            {stages
              .filter((s) => b.milestones.some((x) => x.stage === s.id))
              .map((s) => (
                <div key={s.id} className="mt-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-soft uppercase">
                    <span aria-hidden className="h-0.5 w-4 bg-gold" /> {s.label}
                  </h3>
                  <ol className="mt-1.5 space-y-1.5 border-l-2 border-gold pl-3">
                    {indexed
                      .filter(({ x }) => x.stage === s.id)
                      .map(({ x, n }) => {
                        const on = n === stop;
                        return (
                          <li key={x.id}>
                            <button
                              id={x.id}
                              type="button"
                              aria-pressed={on}
                              tabIndex={on ? 0 : -1}
                              onClick={() => pick(n)}
                              className={`flex min-h-11 w-full scroll-mt-24 flex-col rounded-xl border-2 px-3 py-1.5 text-left leading-snug transition-colors ${on ? "border-accent bg-accent text-on-accent" : x.defined ? "border-accent/60 bg-well text-ink hover:border-accent" : "border-line bg-card text-ink hover:border-accent"}`}
                            >
                              {(x.date !== "Scripture" || x.defined) && (
                                <span className={`text-xs font-semibold ${on ? "" : "text-ink-soft"}`}>
                                  {x.date !== "Scripture" ? x.date : ""}
                                  {x.defined ? " · Defined" : ""}
                                </span>
                              )}
                              <span className="font-semibold">{x.title}</span>
                            </button>
                          </li>
                        );
                      })}
                  </ol>
                </div>
              ))}
          </div>
        </section>

        <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto">
          <Panel panel={panel} label="The selected milestone" className={fade}>
            <BackToChooser id={m.id} label="Back to the path" />
            <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">
              {stageName[m.stage]}
              {m.date !== m.kindLabel && m.date !== "Scripture" ? ` · ${m.date}` : ""}
            </p>
            <h2 data-panel-title tabIndex={-1} className="type-h2 mt-0.5 text-ink outline-none">
              {m.title}
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Tag tone="well">{m.kindLabel}</Tag>
              {m.defined && <Tag tone="solid">Defined as dogma</Tag>}
            </div>
            <div className="mt-3 space-y-3 leading-relaxed text-ink">
              {m.text.split("\n\n").map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
            </div>
            {m.link && (
              <p className="mt-3">
                <a href={m.link.url} {...ext} className={`inline-flex min-h-11 items-center font-semibold ${linkCls}`}>
                  {m.link.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
            {m.defined && <p className="mt-2 text-sm text-ink-soft">Defined as dogma: the Church holds this as revealed by God, solemnly taught by a council or a pope (CCC 88).</p>}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              <button
                type="button"
                disabled={stop === 0}
                onClick={() => pick(stop - 1, false)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-4 text-ink hover:border-accent disabled:opacity-40"
              >
                <span aria-hidden>←</span> Earlier
              </button>
              <span className="text-sm text-ink-soft">
                {stop + 1} of {b.milestones.length}
              </span>
              <button
                type="button"
                disabled={stop === b.milestones.length - 1}
                onClick={() => pick(stop + 1, false)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-4 text-ink hover:border-accent disabled:opacity-40"
              >
                Later <span aria-hidden>→</span>
              </button>
            </div>
            {b.journeys.length > 0 && (
              <Block title="From Scripture to everyday life" glyph="heart">
                <ChipLinks items={b.journeys} />
              </Block>
            )}
            {b.bible.length > 0 && (
              <Block title="In the Bible Explorer" glyph="book">
                <ChipLinks items={b.bible} />
              </Block>
            )}
            {b.councils.length > 0 && (
              <Block title="Councils" glyph="church">
                <ChipLinks items={b.councils} />
              </Block>
            )}
            <NextSteps items={b.next} />
            <BackToChooser id={m.id} label="Back to the path" always />
          </Panel>
          <details className="mt-3 rounded-xl border border-line bg-card px-4 py-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">What the labels mean</summary>
            <dl className="mb-2 space-y-1.5 text-[0.95rem]">
              {kinds.map((k) => (
                <div key={k.kind}>
                  <dt className="inline font-semibold">{k.label}: </dt>
                  <dd className="inline">{k.description}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </div>
  );
}
