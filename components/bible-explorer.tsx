"use client";

// The Bible Explorer's interactive parts (content/bible-explorer.ts). Each mode is a chooser (a timeline, a bookshelf,
// a list of names, a chain of covenants, a path of stops) and one panel that shows the selected item in words, so
// nothing depends on the picture alone. The selection is kept in the address (#genesis, #era-10), so it can be shared,
// bookmarked and reached by Back; every chooser button carries that id, so the links resolve without the script too.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import type { BookView, EraView, LinkKind, Person, Stop } from "@/content/bible-explorer";

// ---------------------------------------------------------------------------------------------------------------
// Shared

/** The panel fades in when the reader changes the selection, not on arrival (and never with reduced motion). */
function useFade(key: string) {
  const [first] = useState(key);
  return key === first ? "" : "explorer-fade";
}

function useSelection(ids: string[], initial: string) {
  const [selected, setSelected] = useState(initial);
  const panel = useRef<HTMLDivElement>(null);
  const key = ids.join("|");
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (key.split("|").includes(h)) setSelected(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [key]);
  /** Select an item; when the panel is out of sight (a phone, below a long chooser), bring it into view. */
  const choose = useCallback((id: string, reveal = true) => {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
    if (!reveal) return;
    requestAnimationFrame(() => {
      const el = panel.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6 || top < 0) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
        el.querySelector<HTMLElement>("[data-panel-title]")?.focus({ preventScroll: true });
      }
    });
  }, []);
  return { selected, choose, panel };
}

/** Left and Right (or Up and Down) move along a row of choices, Home and End go to either end. */
function arrowKeys(ids: string[], selected: string, choose: (id: string, reveal?: boolean) => void, vertical = false) {
  return (e: KeyboardEvent) => {
    const i = ids.indexOf(selected);
    const next = { [vertical ? "ArrowDown" : "ArrowRight"]: i + 1, [vertical ? "ArrowUp" : "ArrowLeft"]: i - 1, Home: 0, End: ids.length - 1 }[e.key];
    if (next === undefined || next < 0 || next >= ids.length) return;
    e.preventDefault();
    choose(ids[next], false);
    document.getElementById(ids[next])?.focus();
  };
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkCls = "text-accent underline underline-offset-2 hover:decoration-2";

function Panel({ panel, label, children }: { panel: RefObject<HTMLDivElement | null>; label: string; children: ReactNode }) {
  return (
    <div ref={panel} role="region" aria-label={label} className="explorer-panel scroll-mt-4 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
      {children}
    </div>
  );
}
function PanelTitle({ eyebrow, children }: { eyebrow?: ReactNode; children: ReactNode }) {
  return (
    <div>
      {eyebrow && <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">{eyebrow}</p>}
      <h2 data-panel-title tabIndex={-1} className="type-h2 mt-1 text-ink outline-none">
        {children}
      </h2>
    </div>
  );
}
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <div className="mt-1.5 leading-relaxed text-ink">{children}</div>
    </div>
  );
}
function Passage({ passage, url }: { passage: string; url?: string }) {
  return url ? (
    <a href={url} {...ext} className={`font-semibold ${linkCls}`}>
      {passage}
      <span className="sr-only"> (opens the New American Bible on the USCCB site)</span>
    </a>
  ) : (
    <span className="font-semibold">{passage}</span>
  );
}
function InlineLinks({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {items.map((l) => (
        <li key={l.href + l.label}>
          <Link href={l.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-1 rounded-full border border-accent px-4 font-semibold text-accent hover:bg-well">
      {children} <span aria-hidden>→</span>
    </Link>
  );
}
function PrevNext({ ids, selected, choose, names }: { ids: string[]; selected: string; choose: (id: string, reveal?: boolean) => void; names: Record<string, string> }) {
  const i = ids.indexOf(selected);
  const btn = "inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-card px-4 text-ink hover:border-gold disabled:opacity-40 disabled:hover:border-line";
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <button type="button" className={btn} disabled={i <= 0} onClick={() => choose(ids[i - 1], false)} aria-label={i > 0 ? `Previous: ${names[ids[i - 1]]}` : "Previous"}>
        <span aria-hidden>←</span> Previous
      </button>
      <span className="text-sm text-ink-soft @max-[22rem]:hidden" aria-hidden>
        {i + 1} of {ids.length}
      </span>
      <button type="button" className={btn} disabled={i >= ids.length - 1} onClick={() => choose(ids[i + 1], false)} aria-label={i < ids.length - 1 ? `Next: ${names[ids[i + 1]]}` : "Next"}>
        Next <span aria-hidden>→</span>
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Story of Salvation: the twelve eras as a timeline, with Christ at its center.

export function StoryExplorer({ eras }: { eras: EraView[] }) {
  const ids = useMemo(() => eras.map((e) => e.id), [eras]);
  const { selected, choose, panel } = useSelection(ids, "era-10");
  const era = eras.find((e) => e.id === selected) ?? eras[9];
  const fade = useFade(era.id);
  const names = Object.fromEntries(eras.map((e) => [e.id, `Era ${e.number}, ${e.title}`]));
  const keys = arrowKeys(ids, selected, choose);
  // On a phone the timeline scrolls sideways: keep the selected era in view within it (without moving the page).
  const line = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = line.current;
    const b = document.getElementById(selected);
    if (!ol || !b || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollLeft = b.offsetLeft - ol.offsetLeft - (ol.clientWidth - b.offsetWidth) / 2;
  }, [selected]);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-card px-3 pt-3 pb-2 sm:px-4">
        <div aria-hidden className="hidden grid-cols-12 gap-1.5 text-center text-xs font-semibold tracking-wide text-ink-soft uppercase @min-[40rem]:grid">
          <span className="col-span-9 border-b-2 border-gold pb-1">Israel&apos;s story: the Old Testament</span>
          <span className="border-b-2 border-feature-line pb-1 text-gold-ink">Christ</span>
          <span className="col-span-2 border-b-2 border-gold pb-1">The Church</span>
        </div>
        <ol ref={line} aria-label="The twelve eras, in the order of the story" className="timeline relative mt-2 flex gap-1.5 overflow-x-auto pb-1 @min-[40rem]:grid @min-[40rem]:grid-cols-12 @min-[40rem]:overflow-visible" onKeyDown={keys}>
          {eras.map((e) => {
            const on = e.id === selected;
            const christ = e.number === 10;
            return (
              <li key={e.id} className="w-[5.75rem] shrink-0 @min-[40rem]:w-auto">
                <button
                  id={e.id}
                  type="button"
                  aria-pressed={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(e.id)}
                  className={`group flex min-h-16 w-full flex-col items-center justify-start gap-1 rounded-xl px-0.5 pt-1.5 pb-1 text-center transition-colors scroll-mt-24 ${on ? "bg-accent text-on-accent" : christ ? "bg-feature text-ink hover:bg-feature-well" : "text-ink hover:bg-tint"}`}
                >
                  <span className={`grid size-8 place-items-center rounded-full border-2 text-sm font-bold ${on ? "border-on-accent" : christ ? "border-feature-line bg-feature-button" : "border-line bg-page"}`}>{christ ? "✝" : e.number}</span>
                  <span className={`text-[0.7rem] leading-tight ${christ ? "font-semibold" : ""}`}>
                    <span className="sr-only">Era {e.number}: </span>
                    {christ ? "Jesus Christ" : e.title.replace(/^The /, "")}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-1 px-1 text-xs leading-snug text-ink-soft">The order of the story, not a dated chronology.<span className="@min-[40rem]:hidden"> Swipe along the line for every era.</span></p>
      </div>

      <PrevNext ids={ids} selected={selected} choose={choose} names={names} />

      <Panel panel={panel} label="The selected era">
        <div className={fade} key={era.id}>
          <PanelTitle eyebrow={`Era ${era.number} of 12${era.number === 10 ? " · The center of the story" : ""}`}>{era.title}</PanelTitle>
          <p className="mt-2 text-lg leading-relaxed text-ink">{era.short}</p>
          <p className="mt-3 leading-relaxed text-ink">{era.intro}</p>
          <dl className="mt-4 grid gap-3 rounded-xl bg-tint px-4 py-3 @min-[40rem]:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-ink-soft">Where Scripture tells it</dt>
              <dd className="mt-0.5 leading-snug text-ink">{era.told}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-ink-soft">{era.number === 12 ? "When" : "When, and what history can say"}</dt>
              <dd className="mt-0.5 leading-snug text-ink">{era.when}</dd>
            </div>
          </dl>
          <div className="@min-[44rem]:grid @min-[44rem]:grid-cols-3 @min-[44rem]:gap-x-8">
            {era.people.length > 0 && (
              <Block title="People">
                <p>
                  {era.people.map((p, i) => (
                    <span key={p.href + p.name}>
                      {i > 0 && ", "}
                      <Link href={p.href} className={linkCls}>
                        {p.name}
                      </Link>
                    </span>
                  ))}
                  {era.peopleCount > era.people.length && (
                    <>
                      {" "}
                      and{" "}
                      <Link href={`/learn/bible/people#people-era-${era.number}`} className={linkCls}>
                        {era.peopleCount - era.people.length} more
                      </Link>
                    </>
                  )}
                </p>
              </Block>
            )}
            {era.covenants.length > 0 && (
              <Block title="Covenant">
                <InlineLinks items={era.covenants.map((c) => ({ href: c.href, label: c.title }))} />
              </Block>
            )}
            {era.books.length > 0 && (
              <Block title="Books">
                <p>
                  {era.books.map((b, i) => (
                    <span key={b.href}>
                      {i > 0 && ", "}
                      <Link href={b.href} className={linkCls}>
                        {b.name}
                      </Link>
                    </span>
                  ))}
                </p>
              </Block>
            )}
          </div>
          <Block title="Events and themes">
            <ul className="gap-x-8 space-y-0.5 @min-[36rem]:columns-2 @min-[56rem]:columns-3">
              {era.sections.map((s) => (
                <li key={s.href} className="break-inside-avoid">
                  <Link href={s.href} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Read it in the Bible">
            <ul className="space-y-1.5">
              {era.readings.map((r) => (
                <li key={r.passage}>
                  <Passage passage={r.passage} url={r.url} /> <span className="text-ink-soft">{r.why}</span>
                </li>
              ))}
            </ul>
          </Block>
          <div className="mt-5 rounded-xl border-l-4 border-gold bg-well px-4 py-3">
            <h3 className="font-semibold text-ink">{era.number === 10 ? "In the New Testament" : era.number > 10 ? "Toward Christ's return" : "Toward Christ, in the New Testament"}</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed text-ink">
              {era.toward.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-3 font-semibold text-ink">In Catholic teaching and tradition</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed text-ink">
              {era.tradition.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {era.deeper.length > 0 && (
            <Block title="Questions and teaching">
              <InlineLinks items={era.deeper} />
            </Block>
          )}
          {era.continues.length > 0 && (
            <Block title="The story continues in Church History">
              <InlineLinks items={era.continues.map((c) => ({ href: c.href, label: c.title }))} />
            </Block>
          )}
          <MoreLink href={era.href}>Read the whole era</MoreLink>
        </div>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Books of the Bible: the 73 books on their shelves.

type Shelf = { id: string; title: string; testament: "old" | "new"; intro: string; books: string[] };

export function BookExplorer({ books, shelves }: { books: BookView[]; shelves: Shelf[] }) {
  const order = useMemo(() => shelves.flatMap((s) => s.books), [shelves]);
  const { selected, choose, panel } = useSelection(order, "genesis");
  const [query, setQuery] = useState("");
  const bySlug = useMemo(() => Object.fromEntries(books.map((b) => [b.slug, b])), [books]);
  const book = bySlug[selected] ?? books[0];
  const fade = useFade(book.slug);
  const q = query.trim().toLowerCase();
  const matches = (b: BookView) => !q || b.name.toLowerCase().includes(q) || (b.alsoCalled ?? []).some((a) => a.toLowerCase().includes(q));
  const shown = order.filter((s) => matches(bySlug[s]));
  const names = Object.fromEntries(books.map((b) => [b.slug, b.name]));
  const shelf = shelves.find((s) => s.books.includes(book.slug))!;
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <div>
        <label className="block">
          <span className="font-semibold text-ink">Find a book</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Genesis, Sirach, Romans…"
            className="mt-1 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-ink placeholder:text-ink-soft"
          />
        </label>
        <p className="sr-only" aria-live="polite">
          {q ? `${shown.length} ${shown.length === 1 ? "book" : "books"} found` : ""}
        </p>
        {(["old", "new"] as const).map((t) => {
          const these = shelves.filter((s) => s.testament === t && s.books.some((b) => shown.includes(b)));
          if (!these.length) return null;
          return (
            <section key={t} aria-labelledby={`${t}-shelves`} className="mt-5">
              <h2 id={`${t}-shelves`} className="text-lg font-semibold text-ink">
                {t === "old" ? "The Old Testament · 46 books" : "The New Testament · 27 books"}
              </h2>
              {these.map((s) => (
                <div key={s.id} className="mt-3">
                  <h3 id={`shelf-${s.id}`} className="text-sm font-semibold tracking-wide text-ink-soft uppercase">
                    {s.title}
                  </h3>
                  <ul aria-labelledby={`shelf-${s.id}`} className={`shelf mt-1.5 flex flex-wrap gap-1.5 border-b-4 pb-1.5 ${t === "old" ? "border-gold" : "border-feature-line"}`}>
                    {s.books
                      .filter((b) => shown.includes(b))
                      .map((slug) => {
                        const b = bySlug[slug];
                        const on = slug === selected;
                        return (
                          <li key={slug}>
                            <button
                              id={slug}
                              type="button"
                              aria-pressed={on}
                              onClick={() => choose(slug)}
                              className={`spine min-h-11 scroll-mt-24 rounded-md border px-2.5 text-sm transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : t === "old" ? "border-line bg-well text-ink hover:border-gold" : "border-feature-line bg-feature-well text-ink hover:border-gold"}`}
                            >
                              {b.name}
                              {b.deutero && (
                                <span aria-label={b.deutero === "parts" ? " (deuterocanonical parts)" : " (deuterocanonical)"} className={on ? "" : "text-gold-ink"}>
                                  {" "}
                                  ◆
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
        {!shown.length && <p className="mt-4 text-ink-soft">No book by that name. Try another spelling, such as Ecclesiasticus for Sirach.</p>}
        <p className="mt-3 text-sm text-ink-soft">◆ Deuterocanonical: in Catholic and Orthodox Bibles, and not in most Protestant ones.</p>
      </div>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0">
        <Panel panel={panel} label="The selected book">
          <div className={fade} key={book.slug}>
            <PanelTitle eyebrow={`Book ${book.number} of 73 · ${shelf.title}`}>{book.name}</PanelTitle>
            <p className="mt-2 text-lg leading-relaxed text-ink">{book.short}</p>
            <dl className="mt-4 grid gap-x-4 gap-y-2 rounded-xl bg-tint px-4 py-3 text-[0.95rem] @min-[30rem]:grid-cols-[auto_1fr]">
              <dt className="font-semibold text-ink-soft">Kind of writing</dt>
              <dd className="text-ink">{book.glance.genre}</dd>
              <dt className="font-semibold text-ink-soft">Author</dt>
              <dd className="text-ink">{book.glance.author}</dd>
              <dt className="font-semibold text-ink-soft">Written</dt>
              <dd className="text-ink">{book.glance.date}</dd>
              <dt className="font-semibold text-ink-soft">Tells of</dt>
              <dd className="text-ink">
                {book.eras.length ? (
                  book.eras.map((e, i) => (
                    <span key={e.href}>
                      {i > 0 && "; "}
                      <Link href={`/learn/bible#era-${e.number}`} className={linkCls}>
                        Era {e.number}, {e.title}
                      </Link>
                    </span>
                  ))
                ) : (
                  <span>Not tied to one era of the story</span>
                )}
              </dd>
            </dl>
            <p className="mt-1.5 text-sm text-ink-soft">When a book was written and the time it tells of are often far apart.</p>
            <Block title="Who wrote it">{book.authorship}</Block>
            <Block title="Its setting">{book.setting}</Block>
            <Block title="For Catholics">{book.catholic}</Block>
            <Block title="Key passages">
              <ul className="space-y-1.5">
                {book.keyPassages.map((k) => (
                  <li key={k.ref}>
                    <Passage passage={k.ref} url={k.url} /> <span className="text-ink-soft">{k.why}</span>
                  </li>
                ))}
              </ul>
            </Block>
            {book.people.length > 0 && (
              <Block title="People">
                <p>
                  {book.people.map((p, i) => (
                    <span key={p.id}>
                      {i > 0 && ", "}
                      <Link href={`/learn/bible/people#${p.id}`} className={linkCls}>
                        {p.name}
                      </Link>
                    </span>
                  ))}
                </p>
              </Block>
            )}
            {book.related.length > 0 && (
              <Block title="Told in the same era">
                <ul className="flex flex-wrap gap-x-4">
                  {book.related.map((r) => (
                    <li key={r.slug}>
                      <a
                        href={`#${r.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setQuery("");
                          choose(r.slug, false);
                          document.getElementById(r.slug)?.focus({ preventScroll: true });
                        }}
                        className={`inline-flex min-h-11 items-center ${linkCls}`}
                      >
                        {names[r.slug]}
                      </a>
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            <MoreLink href={book.href}>The full introduction to {book.name}</MoreLink>
          </div>
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Biblical People: everyone the eras name, filtered by era or testament.

type EraName = { number: number; title: string };

export function PeopleExplorer({ people, eras, bookNames }: { people: Person[]; eras: EraName[]; bookNames: Record<string, string> }) {
  const ids = useMemo(() => people.map((p) => p.id), [people]);
  const { selected, choose, panel } = useSelection(ids, "jesus-christ");
  const [era, setEra] = useState<number | "old" | "new" | "all">("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    // "#people-era-3" (from the timeline) shows the people of one era.
    const read = () => {
      const m = location.hash.match(/^#people-era-(\d+)$/);
      if (m) setEra(Number(m[1]));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const byId = useMemo(() => Object.fromEntries(people.map((p) => [p.id, p])), [people]);
  const person = byId[selected] ?? people[0];
  const fade = useFade(person.id);
  const q = query.trim().toLowerCase();
  const inFilter = (p: Person) =>
    (era === "all" || (typeof era === "number" ? p.mentions.some((m) => m.era === era) : p.testament === era)) && (!q || p.name.toLowerCase().includes(q));
  const groupsShown = eras
    .map((e) => ({ ...e, people: people.filter((p) => p.mentions[0].era === e.number && inFilter(p)) }))
    .map((g) => (typeof era === "number" ? { ...g, people: people.filter((p) => p.mentions.some((m) => m.era === era) && inFilter(p)) } : g))
    .filter((g) => (typeof era === "number" ? g.number === era : g.people.length));
  const count = groupsShown.reduce((n, g) => n + g.people.length, 0);
  const filters: { value: typeof era; label: string }[] = [
    { value: "all", label: "Everyone" },
    { value: "old", label: "Old Testament" },
    { value: "new", label: "New Testament" },
  ];
  const chip = (on: boolean) => `min-h-11 rounded-full border px-3.5 text-sm transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-card text-ink hover:border-gold"}`;
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <div>
        <fieldset>
          <legend className="font-semibold text-ink">Show</legend>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button key={String(f.value)} type="button" aria-pressed={era === f.value} onClick={() => setEra(f.value)} className={chip(era === f.value)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-6 gap-1 @min-[30rem]:grid-cols-12" role="group" aria-label="Or one era">
            {eras.map((e) => (
              <button key={e.number} type="button" aria-pressed={era === e.number} onClick={() => setEra(e.number)} title={e.title} className={`min-h-11 rounded-lg border text-sm ${era === e.number ? "border-accent bg-accent font-semibold text-on-accent" : e.number === 10 ? "border-feature-line bg-feature text-ink" : "border-line bg-card text-ink hover:border-gold"}`}>
                <span className="sr-only">Era </span>
                {e.number}
                <span className="sr-only">: {e.title}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-3 block">
          <span className="sr-only">Find a person by name</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a name…" className="min-h-11 w-full rounded-xl border border-line bg-card px-3 text-ink placeholder:text-ink-soft" />
        </label>
        <p className="mt-2 text-sm text-ink-soft" aria-live="polite">
          {count} {count === 1 ? "person or group" : "people and groups"}
          {typeof era === "number" ? ` in era ${era}, ${eras[era - 1].title}` : ""}
        </p>
        <div className="mt-1">
          {groupsShown.map((g) => (
            <div key={g.number} className="mt-3">
              <h2 id={`people-era-${g.number}`} className="text-sm font-semibold tracking-wide text-ink-soft uppercase">
                Era {g.number} · {g.title}
              </h2>
              <ul aria-labelledby={`people-era-${g.number}`} className="mt-1 flex flex-wrap gap-x-1 gap-y-0.5">
                {g.people.map((p) => {
                  const on = p.id === selected;
                  return (
                    <li key={p.id}>
                      <button
                        id={p.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(p.id)}
                        className={`min-h-11 scroll-mt-24 rounded-lg px-2 text-left ${on ? "bg-accent font-semibold text-on-accent" : p.id === "jesus-christ" ? "bg-feature font-semibold text-ink" : "text-accent hover:bg-tint"}`}
                      >
                        {p.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0">
        <Panel panel={panel} label="The selected person">
          <div className={fade} key={person.id}>
            <PanelTitle eyebrow={person.testament === "old" ? "Old Testament" : "New Testament"}>{person.name}</PanelTitle>
            {person.id === "jesus-christ" && <p className="mt-2 leading-relaxed text-ink">The center of the whole story: every era leads to him or flows from him.</p>}
            <ol className="mt-4 space-y-3 border-l-2 border-gold pl-4">
              {person.mentions.map((m) => (
                <li key={m.href}>
                  <p className="text-sm font-semibold text-ink-soft">
                    <Link href={`/learn/bible#era-${m.era}`} className={linkCls}>
                      Era {m.era}, {m.eraTitle}
                    </Link>
                  </p>
                  <p className="mt-0.5 leading-relaxed text-ink">{m.line}</p>
                  <Link href={m.href} className={`inline-flex min-h-11 items-center text-sm ${linkCls}`}>
                    Read about {person.name.split(" (")[0]} in this era
                  </Link>
                </li>
              ))}
            </ol>
            {person.books.length > 0 && (
              <Block title="In the books">
                <p>
                  {person.books.map((b, i) => (
                    <span key={b}>
                      {i > 0 && ", "}
                      <Link href={`/learn/bible/books#${b}`} className={linkCls}>
                        {bookNames[b]}
                      </Link>
                    </span>
                  ))}
                </p>
              </Block>
            )}
            {person.with.length > 0 && (
              <Block title="Named alongside">
                <ul className="flex flex-wrap gap-x-3">
                  {person.with.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => {
                          setEra("all");
                          setQuery("");
                          choose(id, false);
                        }}
                        className={`min-h-11 ${linkCls}`}
                      >
                        {byId[id]?.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            {person.topic && <MoreLink href={person.topic.href}>Read more: {person.topic.label}</MoreLink>}
          </div>
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// God's Covenants: a chain of seven stops, from Noah to the new creation.

type CovenantView = { id: string; title: string; passage: string; url?: string; text: string; kind: string; era: number; eraTitle: string; href: string; people: { id: string; name: string }[] };

export function CovenantExplorer({ covenants }: { covenants: CovenantView[] }) {
  const ids = useMemo(() => covenants.map((c) => c.id), [covenants]);
  const { selected, choose, panel } = useSelection(ids, ids[0]);
  const c = covenants.find((x) => x.id === selected) ?? covenants[0];
  const fade = useFade(c.id);
  const i = ids.indexOf(c.id);
  const names = Object.fromEntries(covenants.map((x) => [x.id, x.title]));
  return (
    <div className="@min-[52rem]:grid @min-[52rem]:grid-cols-[17rem_minmax(0,1fr)] @min-[52rem]:items-start @min-[52rem]:gap-6">
      <ol aria-label="The covenants, in the order of the story" className="chain relative space-y-1" onKeyDown={arrowKeys(ids, selected, choose, true)}>
        {covenants.map((x, n) => {
          const on = x.id === selected;
          const christ = x.id === "covenant-new-covenant-in-christ";
          return (
            <li key={x.id} className="relative pl-12">
              {n < covenants.length - 1 && <span aria-hidden className="absolute top-8 bottom-[-0.75rem] left-[1.2rem] w-0.5 bg-gold" />}
              <button id={x.id} type="button" aria-pressed={on} tabIndex={on ? 0 : -1} onClick={() => choose(x.id)} className={`flex min-h-14 w-full scroll-mt-24 items-center rounded-xl px-3 py-2 text-left transition-colors ${on ? "bg-accent text-on-accent" : christ ? "bg-feature text-ink hover:bg-feature-well" : "text-ink hover:bg-tint"}`}>
                <span aria-hidden className={`absolute left-0 grid size-10 place-items-center rounded-full border-2 text-sm font-bold ${on ? "border-accent bg-accent text-on-accent" : christ ? "border-feature-line bg-feature-button text-on-feature-button" : "border-gold bg-card text-ink"}`}>
                  {christ ? "✝" : n + 1}
                </span>
                <span>
                  <span className="block font-semibold leading-snug">{x.title}</span>
                  <span className={`block text-sm ${on ? "" : "text-ink-soft"}`}>{x.passage}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 space-y-4 @min-[52rem]:mt-0">
        <Panel panel={panel} label="The selected covenant">
          <div className={fade} key={c.id}>
            <PanelTitle eyebrow={`${i + 1} of ${covenants.length} · ${c.kind}`}>{c.title}</PanelTitle>
            <p className="mt-3">
              <Passage passage={c.passage} url={c.url} />
            </p>
            <p className="mt-2 text-lg leading-relaxed text-ink">{c.text}</p>
            {c.people.length > 0 && (
              <Block title="People">
                <p>
                  {c.people.map((p, n) => (
                    <span key={p.id}>
                      {n > 0 && ", "}
                      <Link href={`/learn/bible/people#${p.id}`} className={linkCls}>
                        {p.name}
                      </Link>
                    </span>
                  ))}
                </p>
              </Block>
            )}
            <Block title="In the story">
              <Link href={`/learn/bible#era-${c.era}`} className={linkCls}>
                Era {c.era}, {c.eraTitle}
              </Link>
            </Block>
            {i > 0 && (
              <p className="mt-5 text-sm text-ink-soft">
                Comes after <span className="font-semibold text-ink">{covenants[i - 1].title}</span>
                {i < covenants.length - 1 && (
                  <>
                    , and leads to <span className="font-semibold text-ink">{covenants[i + 1].title}</span>
                  </>
                )}
                .
              </p>
            )}
            <MoreLink href={c.href}>Read it in Salvation History</MoreLink>
          </div>
        </Panel>
        <PrevNext ids={ids} selected={selected} choose={choose} names={names} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Biblical Connections: a theme followed stop by stop, each stop labelled with the kind of connection it makes.

type ThemeView = { id: string; title: string; intro: string; stops: Stop[]; teaching: { href: string; label: string }[]; objections: { href: string; label: string } };
type KindView = { kind: LinkKind; label: string; description: string };

const kindStyle: Record<LinkKind, { mark: string; cls: string }> = {
  scripture: { mark: "S", cls: "bg-accent text-on-accent border-accent" },
  "nt-ot": { mark: "N", cls: "bg-well text-accent border-accent" },
  typology: { mark: "T", cls: "bg-card text-ink border-dashed border-ink-soft" },
  catholic: { mark: "C", cls: "bg-feature text-ink border-feature-line" },
  history: { mark: "H", cls: "bg-tint text-ink border-line" },
};
function KindMark({ kind, label }: { kind: LinkKind; label?: string }) {
  return (
    <span aria-hidden={!label} className={`inline-grid size-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${kindStyle[kind].cls}`}>
      {kindStyle[kind].mark}
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

export function ConnectionsExplorer({ themes, kinds }: { themes: ThemeView[]; kinds: KindView[] }) {
  const themeIds = useMemo(() => themes.map((t) => t.id), [themes]);
  const { selected: themeId, choose: chooseTheme } = useSelection(themeIds, "eucharist");
  const theme = themes.find((t) => t.id === themeId) ?? themes[0];
  // The stop belongs to its theme: choosing another theme starts at its first stop.
  const [at, setAt] = useState({ theme: themeId, stop: 0 });
  const stop = at.theme === themeId ? at.stop : 0;
  const setStop = (n: number) => setAt({ theme: themeId, stop: n });
  const panel = useRef<HTMLDivElement>(null);
  const s = theme.stops[Math.min(stop, theme.stops.length - 1)];
  const fade = useFade(`${theme.id}-${stop}`);
  const kindOf = Object.fromEntries(kinds.map((k) => [k.kind, k]));
  const pick = (n: number, reveal = true) => {
    setStop(n);
    if (!reveal) return;
    requestAnimationFrame(() => {
      const el = panel.current;
      if (el && el.getBoundingClientRect().top > window.innerHeight * 0.6) {
        el.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        el.querySelector<HTMLElement>("[data-panel-title]")?.focus({ preventScroll: true });
      }
    });
  };
  const stopIds = theme.stops.map((_, n) => `${theme.id}-stop-${n + 1}`);
  const onKeys = (e: KeyboardEvent) => {
    const next = { ArrowDown: stop + 1, ArrowUp: stop - 1, ArrowRight: stop + 1, ArrowLeft: stop - 1, Home: 0, End: theme.stops.length - 1 }[e.key];
    if (next === undefined || next < 0 || next >= theme.stops.length) return;
    e.preventDefault();
    setStop(next);
    document.getElementById(stopIds[next])?.focus();
  };
  const phase = (x: Stop) => (x.kind === "history" ? "history" : x.testament);
  const phaseLabel = { old: "Old Testament", new: "New Testament", history: "The early Church" } as const;
  return (
    <div>
      <div role="group" aria-label="Choose a theme" className="flex gap-1.5 overflow-x-auto pb-2 @min-[48rem]:flex-wrap @min-[48rem]:overflow-visible">
        {themes.map((t) => (
          <button key={t.id} id={t.id} type="button" aria-pressed={t.id === themeId} onClick={() => chooseTheme(t.id, false)} className={`min-h-11 shrink-0 scroll-mt-24 rounded-full border px-4 text-sm whitespace-nowrap transition-colors ${t.id === themeId ? "border-accent bg-accent font-semibold text-on-accent" : t.id === "jesus" ? "border-feature-line bg-feature text-ink hover:border-gold" : "border-line bg-card text-ink hover:border-gold"}`}>
            {t.title}
          </button>
        ))}
      </div>
      <p className="mt-3 text-lg leading-relaxed text-ink">
        <span className="font-semibold">{theme.title}:</span> {theme.intro}
      </p>

      <div className="mt-4 @min-[56rem]:grid @min-[56rem]:grid-cols-[19rem_minmax(0,1fr)] @min-[56rem]:items-start @min-[56rem]:gap-6">
        <ol aria-label={`The path of ${theme.title}`} className="relative" onKeyDown={onKeys}>
          {theme.stops.map((x, n) => {
            const on = n === stop;
            const newPhase = n === 0 || phase(theme.stops[n - 1]) !== phase(x);
            return (
              <li key={stopIds[n]} className="relative">
                {newPhase && <p className={`text-xs font-semibold tracking-wide text-ink-soft uppercase ${n ? "mt-3" : ""} mb-1 pl-10`}>{phaseLabel[phase(x)!]}</p>}
                {n < theme.stops.length - 1 && <span aria-hidden className="absolute top-7 bottom-0 left-[0.82rem] w-0.5 bg-line" />}
                <button id={stopIds[n]} type="button" aria-pressed={on} tabIndex={on ? 0 : -1} onClick={() => pick(n)} className={`relative flex min-h-11 w-full items-start gap-3 rounded-xl py-1.5 pr-2 text-left transition-colors ${on ? "bg-well" : "hover:bg-tint"}`}>
                  <KindMark kind={x.kind} />
                  <span className="pt-0.5">
                    <span className={`block leading-snug ${on ? "font-semibold text-ink" : "text-ink"}`}>{x.title}</span>
                    <span className="block text-sm text-ink-soft">
                      {x.passage ?? x.date}
                      <span className="sr-only">. {kindOf[x.kind].label}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 space-y-4 @min-[56rem]:sticky @min-[56rem]:top-4 @min-[56rem]:mt-0">
          <div ref={panel} role="region" aria-label="The selected stop" className="scroll-mt-4 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
            <div className={fade} key={`${theme.id}-${stop}`}>
              <p className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
                <KindMark kind={s.kind} />
                {kindOf[s.kind].label}
              </p>
              <h2 data-panel-title tabIndex={-1} className="type-h2 mt-2 text-ink outline-none">
                {s.title}
              </h2>
              <p className="mt-1">{s.passage ? <Passage passage={s.passage} url={s.url} /> : <span className="font-semibold text-ink">{s.date}</span>}</p>
              <p className="mt-3 leading-relaxed text-ink">{s.text}</p>
              <p className="mt-3 text-sm text-ink-soft">{kindOf[s.kind].description}</p>
              <p className="mt-3 text-sm">
                From{" "}
                <Link href={s.from.href} className={linkCls}>
                  {s.from.label}
                </Link>
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                <button type="button" disabled={stop === 0} onClick={() => pick(stop - 1, false)} className="inline-flex min-h-11 items-center gap-1 text-accent disabled:opacity-40">
                  <span aria-hidden>←</span> Previous stop
                </button>
                <span className="text-sm text-ink-soft">
                  {stop + 1} of {theme.stops.length}
                </span>
                <button type="button" disabled={stop === theme.stops.length - 1} onClick={() => pick(stop + 1, false)} className="inline-flex min-h-11 items-center gap-1 text-accent disabled:opacity-40">
                  Next stop <span aria-hidden>→</span>
                </button>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-tint px-5 py-4">
            <h3 className="font-semibold text-ink">From the Bible to the teaching</h3>
            <p className="mt-1 text-sm text-ink-soft">The Church&apos;s teaching on {theme.title === "Jesus Christ" ? "Christ" : `${theme.title.replace(/^The /, "the ")}`}, and common objections with Catholic answers.</p>
            <InlineLinks items={[...theme.teaching, theme.objections]} />
          </div>
        </div>
      </div>

      <details className="mt-6 rounded-2xl border border-line bg-card">
        <summary className="flex min-h-11 cursor-pointer items-center px-5 font-semibold text-ink">What the letters mean</summary>
        <ul className="space-y-2 px-5 pb-4">
          {kinds.map((k) => (
            <li key={k.kind} className="flex items-start gap-3">
              <KindMark kind={k.kind} />
              <span>
                <span className="font-semibold text-ink">{k.label}.</span> <span className="text-ink-soft">{k.description}</span>
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
