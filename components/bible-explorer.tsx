"use client";

// The Bible Explorer's interactive parts (content/bible-explorer.ts): a timeline, a bookshelf, family diagrams and a
// directory, a covenant journey and a map of connections. Each mode pairs a picture to choose from with one panel that
// shows the selected item in words, so nothing depends on the picture alone. The selection is kept in the address
// (#genesis, #era-10, #eucharist-stop-3), so it can be shared, bookmarked and reached by Back.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import type { BookView, EraView, LinkKind, NextStep, Person, Stop } from "@/content/bible-explorer";
import {
  arrowKeys,
  BackToChooser,
  Block,
  ChipLinks,
  Connectors,
  Glyph,
  Hint,
  InlineLinks,
  LineSample,
  linkCls,
  MoreLink,
  NextSteps,
  Panel,
  PanelTitle,
  Passage,
  PrevNext,
  reveal,
  ScrollRow,
  useFade,
  useSelection,
  type Edge,
  type LineStyle,
} from "@/components/explorer-ui";
import { journeyHref, journeyOfTheme } from "@/content/faith-journeys";
import { ArtCaption, ArtImage } from "@/components/art-image";

/** A quiet card for one part of a panel (people, readings, events…). */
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
const short = (name: string) => name.replace(/ \(.*\)$/, "");

// ---------------------------------------------------------------------------------------------------------------
// Story of Salvation: the twelve eras on one line, the Old Testament, Christ at the center, and the Church.

const partLine = {
  old: "bg-gold",
  christ: "bg-feature-line",
  church: "bg-accent",
} as const;

export function StoryExplorer({ eras }: { eras: EraView[] }) {
  const ids = useMemo(() => eras.map((e) => e.id), [eras]);
  const { selected, choose, panel } = useSelection(ids, "era-10");
  const era = eras.find((e) => e.id === selected) ?? eras[9];
  const fade = useFade(era.id);
  const names = Object.fromEntries(eras.map((e) => [e.id, e.mark.short]));
  const keys = arrowKeys(ids, selected, choose);
  const christ = era.number === 10;
  const partName = {
    old: "The Old Testament: Israel's story",
    christ: "Christ",
    church: "The Church",
  } as const;
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-card px-2 pt-4 pb-3 sm:px-4">
        <Hint className="mb-3 px-2">Select an era to discover what happened and how it connects to Jesus.</Hint>
        <div
          aria-hidden
          className="hidden gap-x-1 @min-[48rem]:grid-cols-[repeat(9,minmax(0,1fr))_minmax(0,1.3fr)_repeat(2,minmax(0,1fr))] text-center text-xs font-semibold tracking-wide uppercase @min-[48rem]:grid"
        >
          <span className="border-b-2 border-gold pb-1 text-ink-soft" style={{ gridColumn: "1 / span 9" }}>
            The Old Testament: Israel&apos;s story
          </span>
          <span className="border-b-2 border-feature-line pb-1 text-ink">Christ</span>
          <span className="border-b-2 border-accent pb-1 text-accent" style={{ gridColumn: "11 / span 2" }}>
            The Church
          </span>
        </div>
        {/* Down the page on a phone, across on a wider screen; the line's colour changes with the part of the story. */}
        <ol
          aria-label="The twelve eras, in the order of the story"
          onKeyDown={keys}
          className="mt-1 grid @min-[48rem]:grid-cols-[repeat(9,minmax(0,1fr))_minmax(0,1.3fr)_repeat(2,minmax(0,1fr))] @min-[48rem]:mt-2 @min-[48rem]:gap-x-1"
        >
          {eras.map((e, n) => {
            const on = e.id === selected;
            const isChrist = e.number === 10;
            const first = n === 0 || eras[n - 1].mark.part !== e.mark.part;
            return (
              <li key={e.id} className="relative flex flex-wrap items-center gap-x-2 @min-[48rem]:flex-col @min-[48rem]:flex-nowrap @min-[48rem]:items-center">
                {first && (
                  <span
                    aria-hidden
                    className={`w-full pt-2.5 pb-1 pl-[4.25rem] text-xs font-semibold tracking-wide uppercase @min-[48rem]:hidden ${isChrist ? "text-ink" : e.mark.part === "church" ? "text-accent" : "text-ink-soft"}`}
                  >
                    {partName[e.mark.part]}
                  </span>
                )}
                <span
                  aria-hidden
                  className={`absolute left-[1.95rem] w-1 rounded-full @min-[48rem]:hidden ${partLine[e.mark.part]} ${n === 0 ? "top-8" : "top-0"} ${n === eras.length - 1 ? "bottom-1/2" : "bottom-0"}`}
                />
                <span
                  aria-hidden
                  className={`absolute top-[1.65rem] hidden h-1 rounded-full @min-[48rem]:block ${partLine[e.mark.part]} ${n === 0 ? "left-1/2" : "left-0"} ${n === eras.length - 1 ? "right-1/2" : "right-0"}`}
                />
                <button
                  id={e.id}
                  type="button"
                  aria-pressed={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(e.id)}
                  className={`group relative flex min-w-0 flex-1 scroll-mt-24 items-center gap-3 rounded-xl py-1 pr-2 pl-1 text-left transition-colors @min-[48rem]:w-full @min-[48rem]:flex-none @min-[48rem]:flex-col @min-[48rem]:gap-1 @min-[48rem]:px-1 @min-[48rem]:pt-0.5 @min-[48rem]:pb-2 @min-[48rem]:text-center ${on ? "bg-well" : "hover:bg-tint"}`}
                >
                  <span
                    className={`grid shrink-0 place-items-center rounded-full border-2 ${isChrist ? "size-[3.75rem] @min-[48rem]:-mt-1" : "size-[3.25rem]"} ${
                      on && isChrist
                        ? "border-accent bg-feature-button text-on-feature-button ring-4 ring-accent"
                        : on
                          ? "border-accent bg-accent text-on-accent ring-4 ring-gold"
                          : isChrist
                            ? "border-feature-line bg-feature-button text-on-feature-button"
                            : "border-gold bg-card text-accent group-hover:border-accent"
                    }`}
                  >
                    <Glyph name={e.mark.symbol} className={isChrist ? "size-8" : "size-6"} />
                  </span>
                  <span className="min-w-0 @min-[48rem]:flex @min-[48rem]:flex-col @min-[48rem]:items-center @min-[48rem]:gap-1">
                    <span className="block text-[0.7rem] font-semibold text-ink-soft">
                      <span className="sr-only">Era </span>
                      <span aria-hidden className="@min-[48rem]:hidden">
                        Era{" "}
                      </span>
                      {e.number}
                    </span>
                    <span className={`block text-[0.95rem] leading-tight text-ink @min-[48rem]:text-sm ${on || isChrist ? "font-semibold" : "font-medium"}`}>
                      {e.mark.short}
                      <span className="sr-only">: {e.title}</span>
                    </span>
                    <span className="block text-sm leading-snug text-ink-soft @min-[48rem]:text-xs">{e.mark.glance}</span>
                  </span>
                </button>
                {e.covenants.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    title={`Covenant: ${c.title}`}
                    className="relative grid size-11 shrink-0 place-items-center rounded-full border-2 border-feature-line bg-feature-well text-accent hover:border-accent @min-[48rem]:mt-auto @min-[48rem]:size-10"
                  >
                    <Glyph name={c.symbol} className="size-5" />
                    <span className="sr-only">Covenant: {c.title}</span>
                  </Link>
                ))}
              </li>
            );
          })}
        </ol>
        <p className="mt-2 flex items-center gap-2 px-2 text-xs leading-snug text-ink-soft">
          <span aria-hidden className="size-3.5 shrink-0 rounded-full border-2 border-feature-line bg-feature-well" />
          <span>A gold circle marks a covenant and leads to God&apos;s Covenants. The order is the story&apos;s, not a dated chronology.</span>
        </p>
      </div>

      <Panel panel={panel} label="The selected era" className={christ ? "border-feature-line" : ""}>
        <div className={fade} key={era.id}>
          <PanelTitle eyebrow={`Era ${era.number} of 12${christ ? " · The center of the story" : ""}`} glyph={era.mark.symbol} christ={christ}>
            {era.title}
          </PanelTitle>
          {era.art && (
            <figure className="float-right mt-3 mb-2 ml-4 w-28 @min-[44rem]:w-44">
              <div className="overflow-hidden rounded-xl border border-line">
                <ArtImage art={era.art} sizes="11rem" className="aspect-[4/5] object-cover" />
              </div>
              <ArtCaption art={era.art} caption="none" className="text-[0.75rem]" />
            </figure>
          )}
          <p className="mt-3 text-lg leading-relaxed text-ink">{era.short}</p>
          <p className="mt-2 max-w-[48rem] leading-relaxed text-ink">{era.intro}</p>

          <section className="clear-both mt-4 rounded-xl border border-feature-line bg-feature-well px-4 py-3.5">
            <h3 className="flex items-center gap-2 font-semibold text-ink">
              <Glyph name="cross" className="size-5 text-accent" />
              {era.number === 10 ? "In the New Testament" : era.number > 10 ? "Toward Christ's return" : "Toward Christ, in the New Testament"}
            </h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed text-ink">
              {era.toward.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <div className="mt-3 grid items-start gap-3 @min-[44rem]:grid-cols-2">
            <div className="grid gap-3">
              {era.people.length > 0 && (
                <Part glyph="people" title="People">
                  <ChipLinks
                    items={era.people.map((p) => ({ href: p.href, label: p.name }))}
                    more={era.peopleCount > era.people.length ? { href: `/learn/bible/people#people-era-${era.number}`, label: `and ${era.peopleCount - era.people.length} more` } : undefined}
                  />
                </Part>
              )}
              <Part glyph="scroll" title="Events">
                <InlineLinks items={era.sections.map((s) => ({ href: s.href, label: s.title }))} />
              </Part>
              {era.covenants.map((c) => (
                <Part key={c.href} glyph={c.symbol} title="Covenant">
                  <Link href={c.href} className={`font-semibold ${linkCls}`}>
                    {c.title}
                  </Link>
                  <span className="text-ink-soft">: {c.promise}</span>
                </Part>
              ))}
            </div>
            <div className="grid gap-3">
              <Part glyph="book" title="Read it in the Bible">
                <ul className="space-y-1.5">
                  {era.readings.map((r) => (
                    <li key={r.passage}>
                      <Passage passage={r.passage} url={r.url} /> <span className="text-ink-soft">{r.why}</span>
                    </li>
                  ))}
                </ul>
              </Part>
              {era.books.length > 0 && (
                <Part glyph="book" title="Books">
                  <ChipLinks items={era.books.map((b) => ({ href: b.href, label: b.name }))} />
                </Part>
              )}
            </div>
          </div>

          {/* The longer explanations, one step further in. */}
          <div className="mt-4 divide-y divide-line rounded-xl border border-line">
            <details className="group px-4">
              <summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-ink">
                <Glyph name="search" className="size-5 text-accent" /> Where Scripture tells it, and what history can say
              </summary>
              <dl className="grid gap-3 pb-4 @min-[40rem]:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold text-ink-soft">Where Scripture tells it</dt>
                  <dd className="mt-0.5 leading-snug text-ink">{era.told}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink-soft">{era.number === 12 ? "When" : "When, and what history can say"}</dt>
                  <dd className="mt-0.5 leading-snug text-ink">{era.when}</dd>
                </div>
              </dl>
            </details>
            <details className="px-4">
              <summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-ink">
                <Glyph name="church" className="size-5 text-accent" /> In Catholic teaching and tradition
              </summary>
              <ul className="list-disc space-y-1 pb-4 pl-5 leading-relaxed text-ink">
                {era.tradition.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </details>
          </div>
          {era.deeper.length > 0 && (
            <Block title="Questions and teaching" glyph="search">
              <InlineLinks items={era.deeper} />
            </Block>
          )}
          {era.continues.length > 0 && (
            <Block title="The story continues in Church History" glyph="flame">
              <InlineLinks items={era.continues.map((c) => ({ href: c.href, label: c.title }))} />
            </Block>
          )}
          <NextSteps items={era.next} />
          <div className="mt-5">
            <MoreLink href={era.href}>Read the whole era</MoreLink>
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <PrevNext ids={ids} selected={selected} choose={choose} names={names} noun="eras" />
            <BackToChooser id={era.id} label="Back to the timeline" always />
          </div>
        </div>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Books of the Bible: the 73 books standing on their shelves, coloured by shelf, taller for more chapters.

type Shelf = {
  id: string;
  title: string;
  testament: "old" | "new";
  intro: string;
  books: string[];
};
const shelfColor: Record<string, string> = {
  pentateuch: "#a07a2c",
  historical: "#8a7146",
  wisdom: "#b08d3e",
  prophets: "#8c5f2c",
  gospels: "#2b5679",
  acts: "#3e7099",
  paul: "#4a6f8f",
  "catholic-letters": "#5f7f9c",
  revelation: "#24496a",
};
const deuteroLabel = (d: BookView["deutero"]) => (d === "parts" ? "has deuterocanonical parts" : "deuterocanonical");
const mix = (color: string, n: number, base = "var(--color-card)") => `color-mix(in oklab, ${color} ${n}%, ${base})`;
/** A book standing on its shelf: the shelf's colour on its spine and bands, a little taller for more chapters. */
function bookStyle(color: string, on: boolean, height?: string): CSSProperties {
  return {
    height,
    borderColor: on ? "var(--color-accent)" : mix(color, 55),
    background: on ? "var(--color-accent)" : mix(color, 14),
    boxShadow: on ? "inset 5px 0 0 var(--color-accent-strong), 0 4px 10px rgb(0 0 0 / 0.2)" : `inset 5px 0 0 ${mix(color, 75)}`,
  };
}
const bookCls = (on: boolean) =>
  `relative inline-flex min-w-[3.1rem] max-w-[6.75rem] flex-col items-center justify-end gap-0.5 rounded-t-[4px] rounded-b-[1px] border py-2.5 pr-[0.45rem] pl-[0.7rem] text-center text-[0.8125rem] leading-[1.15] transition-transform motion-reduce:transition-none ${on ? "-translate-y-[7px] font-bold text-on-accent" : "font-medium text-ink hover:-translate-y-[3px] hover:!border-accent"}`;
/** The two bands across a book's spine. */
function Bands({ color, on }: { color: string; on: boolean }) {
  const bg = on ? mix("var(--color-on-accent)", 45, "transparent") : mix(color, 50, "transparent");
  return (
    <>
      <span aria-hidden className="absolute top-[0.35rem] right-0 left-[5px] h-[2px]" style={{ background: bg }} />
      <span aria-hidden className="absolute right-0 bottom-[0.3rem] left-[5px] h-[2px]" style={{ background: bg }} />
    </>
  );
}

export function BookExplorer({ books, shelves, howWeGot }: { books: BookView[]; shelves: Shelf[]; howWeGot: string }) {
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
  const pick = (slug: string) => {
    setQuery("");
    choose(slug, false);
    document.getElementById(slug)?.focus({ preventScroll: true });
  };
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-7">
      <div>
        <Hint className="mb-3">Select a book from the shelves or search for its name.</Hint>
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
          const all = shelves.filter((s) => s.testament === t);
          const these = all.filter((s) => s.books.some((b) => shown.includes(b)));
          if (!these.length) return null;
          return (
            <section key={t} aria-labelledby={`${t}-shelves`} className="mt-6">
              <h2 id={`${t}-shelves`} className="type-h3 text-ink">
                {t === "old" ? "The Old Testament" : "The New Testament"} <span className="font-normal text-ink-soft">· {t === "old" ? 46 : 27} books</span>
              </h2>
              <div aria-hidden className="mt-2 flex h-2.5 overflow-hidden rounded-full">
                {all.map((s) => (
                  <span
                    key={s.id}
                    style={{
                      flexGrow: s.books.length,
                      background: shelfColor[s.id],
                    }}
                    className="border-r-2 border-card last:border-r-0"
                  />
                ))}
              </div>
              {these.map((s) => (
                <div key={s.id} className="mt-5">
                  <h3 id={`shelf-${s.id}`} className="flex items-center gap-2 font-semibold text-ink">
                    <span aria-hidden className="size-3 rounded-sm" style={{ background: shelfColor[s.id] }} />
                    {s.title}
                    <span className="text-sm font-normal text-ink-soft">{s.books.length}</span>
                  </h3>
                  <p className="mt-0.5 text-sm leading-snug text-ink-soft">{s.intro}</p>
                  <ul aria-labelledby={`shelf-${s.id}`} className="mt-3 flex flex-wrap items-end gap-y-4">
                    {s.books
                      .filter((b) => shown.includes(b))
                      .map((slug) => {
                        const b = bySlug[slug];
                        const on = slug === selected;
                        const color = shelfColor[s.id];
                        return (
                          <li
                            key={slug}
                            className={`flex items-end border-b-[0.55rem] px-[2px] ${slug === "hebrews" ? "mr-3" : ""}`}
                            style={{ borderBottomColor: mix("var(--color-ink-soft)", 30, "var(--color-tint)") }}
                          >
                            <button
                              id={slug}
                              type="button"
                              aria-pressed={on}
                              onClick={() => choose(slug)}
                              style={bookStyle(color, on, `${3.6 + (1.5 * Math.min(b.chapters, 50)) / 50}rem`)}
                              className={`${bookCls(on)} scroll-mt-24`}
                            >
                              <Bands color={color} on={on} />
                              <span>{b.name}</span>
                              {b.deutero && (
                                <span className={`text-[0.7rem] ${on ? "" : "text-gold-ink"}`} title={deuteroLabel(b.deutero)}>
                                  ◆<span className="sr-only"> ({deuteroLabel(b.deutero)})</span>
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
        <p className="mt-4 text-sm text-ink-soft">
          <span className="text-gold-ink">◆</span> Deuterocanonical: in Catholic and Orthodox Bibles, and not in most Protestant ones (Esther and Daniel have deuterocanonical parts). Taller books have
          more chapters.
        </p>
      </div>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto @min-[60rem]:rounded-2xl">
        <Panel panel={panel} label="The selected book">
          <div className={fade} key={book.slug}>
            <BackToChooser id={book.slug} label="Back to the shelves" />
            <PanelTitle eyebrow={`Book ${book.number} of 73 · ${shelf.title}`}>{book.name}</PanelTitle>
            {book.deutero && (
              <p className="mt-2 text-sm text-ink">
                <span className="text-gold-ink">◆</span> {book.deutero === "parts" ? "This book has deuterocanonical parts" : "A deuterocanonical book"}: see{" "}
                <Link href={howWeGot} className={linkCls}>
                  How We Got the Bible
                </Link>
                .
              </p>
            )}
            <p className="mt-3 text-lg leading-relaxed text-ink">{book.short}</p>
            <div className="mt-4 grid gap-3 @min-[28rem]:grid-cols-2">
              <div className="rounded-xl bg-tint px-4 py-3">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-soft">
                  <Glyph name="quill" className="size-4" /> Written
                </p>
                <p className="mt-0.5 leading-snug text-ink">{book.glance.date}</p>
              </div>
              <div className="rounded-xl bg-tint px-4 py-3">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-soft">
                  <Glyph name="scroll" className="size-4" /> Tells of
                </p>
                {book.eras.length ? (
                  <ul className="mt-0.5 flex flex-wrap gap-x-3">
                    {book.eras.map((e) => (
                      <li key={e.href}>
                        <Link href={`/learn/bible#era-${e.number}`} className={`inline-flex min-h-11 items-center gap-1.5 ${linkCls}`}>
                          <Glyph name={e.symbol} className="size-4" />
                          Era {e.number}, {e.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-0.5 leading-snug text-ink">Not tied to one era of the story</p>
                )}
              </div>
            </div>
            <p className="mt-1.5 text-sm text-ink-soft">When a book was written and the time it tells of are often far apart.</p>
            <dl className="mt-3 grid gap-x-4 gap-y-1 text-[0.95rem] @min-[30rem]:grid-cols-[auto_1fr]">
              <dt className="font-semibold text-ink-soft">Kind of writing</dt>
              <dd className="text-ink">{book.glance.genre}</dd>
              <dt className="font-semibold text-ink-soft">Author</dt>
              <dd className="text-ink">{book.glance.author}</dd>
              <dt className="font-semibold text-ink-soft">Chapters</dt>
              <dd className="text-ink">{book.chapters}</dd>
            </dl>
            <Block title="For Catholics" glyph="church">
              {book.catholic}
            </Block>
            <Block title="Key passages" glyph="book">
              <ul className="space-y-1.5">
                {book.keyPassages.map((k) => (
                  <li key={k.ref}>
                    <Passage passage={k.ref} url={k.url} /> <span className="text-ink-soft">{k.why}</span>
                  </li>
                ))}
              </ul>
            </Block>
            {book.people.length > 0 && (
              <Block title="People" glyph="people">
                <ChipLinks
                  items={book.people.map((p) => ({
                    href: `/learn/bible/people#${p.id}`,
                    label: p.name,
                  }))}
                />
              </Block>
            )}
            {book.related.length > 0 && (
              <Block title="Told in the same era">
                <ul className="flex flex-wrap items-end gap-1">
                  {book.related.map((r) => (
                    <li key={r.slug}>
                      <a
                        href={`#${r.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          pick(r.slug);
                        }}
                        style={bookStyle(shelfColor[bySlug[r.slug].group], false)}
                        className={`${bookCls(false)} min-h-[3.25rem]`}
                      >
                        <Bands color={shelfColor[bySlug[r.slug].group]} on={false} />
                        {names[r.slug]}
                      </a>
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            <div className="mt-5 divide-y divide-line rounded-xl border border-line">
              <details className="px-4">
                <summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-ink">
                  <Glyph name="quill" className="size-5 text-accent" /> Who wrote it
                </summary>
                <p className="pb-4 leading-relaxed text-ink">{book.authorship}</p>
              </details>
              <details className="px-4">
                <summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-ink">
                  <Glyph name="scroll" className="size-5 text-accent" /> Its setting in the story
                </summary>
                <p className="pb-4 leading-relaxed text-ink">{book.setting}</p>
              </details>
            </div>
            <NextSteps items={book.next} />
            <div className="mt-5">
              <MoreLink href={book.href}>The full introduction to {book.name}</MoreLink>
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <PrevNext
                ids={order}
                selected={book.slug}
                choose={(id, show) => {
                  setQuery("");
                  choose(id, show);
                }}
                names={names}
                noun="books"
              />
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Biblical People: small family diagrams, and the whole directory, era by era.

type EraName = { number: number; title: string; short: string; symbol: string };
export type RelationView = {
  other: string;
  name?: string;
  role: string;
  ref: string;
  url?: string;
  note?: string;
  basis: "scripture" | "tradition" | "uncertain";
  who?: string;
};
export type FamilyNode = { id: string; entry: string; name: string; at: number; sub: string };
type Basis = "scripture" | "tradition" | "uncertain";
export type FamilyView = {
  id: string;
  title: string;
  summary: string;
  lead: string;
  width: number;
  rows: FamilyNode[][];
  edges: Edge[];
  also: { entry: string; name: string }[];
  lines: { text: string; ref: string; url?: string; basis: Basis }[];
};
type CovenantLink = { title: string; href: string; symbol: string };

const lineLabel: Record<LineStyle, string> = {
  parent: "Parent and child",
  spouse: "Spouses",
  sibling: "Siblings",
  disciple: "Teacher and disciple",
  other: "Another relationship, named on the line",
  path: "",
};
const basisLabel: Record<Basis, string> = {
  scripture: "",
  tradition: "Catholic tradition",
  uncertain: "Exact relationship uncertain",
};
function BasisTag({ basis }: { basis: Basis }) {
  if (basis === "scripture") return null;
  return <span className="ml-1 inline-block max-w-full rounded-md border border-feature-line bg-feature-well px-1.5 text-xs leading-5 text-ink">{basisLabel[basis]}</span>;
}

/** Well-known people to start from, for someone who knows no names yet. */
const starters: [string, string][] = [
  ["abraham-abram-2", "Abraham"],
  ["moses", "Moses"],
  ["david-6", "David"],
  ["mary", "Mary"],
  ["jesus-christ", "Jesus"],
  ["peter", "Peter"],
  ["paul", "Paul"],
];

/** Relationships that share a passage and note ("one of the Twelve", Matthew 10:2–4), listed together. */
function groupSame(list: RelationView[]) {
  const out = new Map<string, RelationView[]>();
  for (const r of list) {
    const k = [r.ref, r.note, r.basis, r.who].join("|");
    out.set(k, [...(out.get(k) ?? []), r]);
  }
  return [...out.values()];
}

/** A family or circle: generations in rows, each member centred on its column, so a child stands under its parents. */
function FamilyDiagram({ family, selected, onPick }: { family: FamilyView; selected: string; onPick: (entry: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const styles = [...new Set(family.edges.map((e) => e.style))];
  const nodes = family.rows.flat();
  const active = nodes.filter((n) => n.entry === selected).map((n) => n.id);
  useEffect(() => {
    // On a narrow screen the diagram scrolls sideways: bring the selected person into view, without moving the page.
    const s = box.current?.parentElement,
      n = s?.querySelector<HTMLElement>(`[data-entry="${CSS.escape(selected)}"]`);
    if (s && n && s.scrollWidth > s.clientWidth) s.scrollLeft = n.offsetLeft - (s.clientWidth - n.offsetWidth) / 2;
  }, [selected, family.id]);
  return (
    <div>
      <ScrollRow className="-mx-1 overflow-x-auto pb-1">
        <div
          ref={box}
          className="relative mx-auto [--u:6.1rem] [--w:5.6rem] @min-[30rem]:[--u:6.6rem] @min-[30rem]:[--w:5.8rem]"
          style={{ width: `calc(var(--u) * ${family.width - 1} + var(--w))`, height: `calc(${family.rows.length} * 5rem + ${family.rows.length - 1} * 3.25rem + 2.5rem)` }}
        >
          <Connectors key={family.id} box={box} edges={family.edges} active={active} />
          <ol aria-label={`${family.title}, by generation`}>
            {family.rows.map((row, r) => (
              <li key={r}>
                <ul>
                  {row.map((n) => {
                    const on = n.entry === selected;
                    const christ = n.id === "jesus-christ";
                    return (
                      <li key={n.id} className="absolute" style={{ left: `calc(var(--u) * ${n.at})`, top: `calc(${r} * 8.25rem + 2rem)` }}>
                        <button
                          type="button"
                          data-node={n.id}
                          data-entry={n.entry}
                          aria-pressed={on}
                          onClick={() => onPick(n.entry)}
                          className={`relative flex h-[5rem] w-[var(--w)] flex-col items-center justify-center rounded-xl border-2 px-1 text-center leading-tight transition-colors ${
                            on && christ
                              ? "border-accent bg-feature-button text-on-feature-button ring-4 ring-accent/40"
                              : on
                                ? "border-accent bg-accent text-on-accent ring-4 ring-gold/60"
                                : christ
                                  ? "border-feature-line bg-feature-button text-on-feature-button"
                                  : "border-line bg-card text-ink hover:border-accent"
                          }`}
                        >
                          <span className="block text-[0.85rem] font-semibold @min-[30rem]:text-[0.9rem]">{n.name}</span>
                          {n.sub && <span className={`mt-0.5 block text-[0.66rem] leading-tight @min-[30rem]:text-[0.7rem] ${on || christ ? "" : "text-ink-soft"}`}>{n.sub}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </ScrollRow>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft" aria-label="What the lines mean">
        {styles.map((s) => (
          <li key={s} className="flex items-center gap-1.5">
            <LineSample style={s} /> {lineLabel[s]}
          </li>
        ))}
      </ul>
      {family.also.length > 0 && (
        <p className="mt-2 text-sm text-ink-soft">
          Also in this family, told in words below:{" "}
          {family.also.map((a, i) => (
            <span key={a.name}>
              {i > 0 && ", "}
              <button type="button" onClick={() => onPick(a.entry)} className={`min-h-11 ${linkCls}`}>
                {a.name}
              </button>
            </span>
          ))}
          .
        </p>
      )}
      <details className="mt-1">
        <summary className={`inline-flex min-h-11 cursor-pointer items-center ${linkCls}`}>The relationships in words, with Scripture</summary>
        <ul className="mt-1 space-y-1.5 text-[0.95rem] leading-snug text-ink">
          {family.lines.map((l) => (
            <li key={l.text}>
              {l.text} (<Passage passage={l.ref} url={l.url} />)
              <BasisTag basis={l.basis} />
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export function PeopleExplorer({
  people,
  eras,
  bookNames,
  relations,
  families,
  covenantsOf,
  nextOf,
}: {
  people: Person[];
  eras: EraName[];
  bookNames: Record<string, string>;
  relations: Record<string, RelationView[]>;
  families: FamilyView[];
  covenantsOf: Record<string, CovenantLink[]>;
  nextOf: Record<string, NextStep[]>;
}) {
  const ids = useMemo(() => people.map((p) => p.id), [people]);
  const { selected, choose, panel } = useSelection(ids, "jesus-christ");
  const [era, setEra] = useState<number | "old" | "new" | "all">("all");
  const [query, setQuery] = useState("");
  const [erasOpen, setErasOpen] = useState(false);
  // A family chosen by its button, or (null) the first family of the selected person, so the two always belong together.
  const [familyId, setFamilyId] = useState<string | null>(null);
  const diagram = useRef<HTMLDivElement>(null);
  const has = (f: FamilyView, id: string) => f.rows.flat().some((n) => n.entry === id);
  useEffect(() => {
    // "#people-era-3" (from the timeline) shows the people of one era; "#family-david" opens a diagram.
    const read = () => {
      const m = location.hash.match(/^#people-era-(\d+)$/);
      if (m) setEra(Number(m[1]));
      const f = location.hash.slice(1);
      if (families.some((x) => x.id === f)) {
        setFamilyId(f);
        diagram.current?.scrollIntoView({ block: "start" });
      } else if (f && !m) setFamilyId(null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [families]);
  const byId = useMemo(() => Object.fromEntries(people.map((p) => [p.id, p])), [people]);
  const person = byId[selected] ?? people[0];
  const fade = useFade(person.id);
  const family = families.find((f) => f.id === familyId) ?? families.find((f) => has(f, person.id)) ?? families[0];
  const inFamilies = families.filter((f) => has(f, person.id));
  const q = query.trim().toLowerCase();
  const inFilter = (p: Person) => (era === "all" || (typeof era === "number" ? p.mentions.some((m) => m.era === era) : p.testament === era)) && (!q || p.name.toLowerCase().includes(q));
  const groupsShown = eras
    .map((e) => ({
      ...e,
      people: people.filter((p) => (typeof era === "number" ? p.mentions.some((m) => m.era === era) : p.mentions[0].era === e.number) && inFilter(p)),
    }))
    .filter((g) => (typeof era === "number" ? g.number === era : g.people.length));
  const count = groupsShown.reduce((n, g) => n + g.people.length, 0);
  const chip = (on: boolean, christ = false) =>
    `inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm whitespace-nowrap transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : christ ? "border-feature-line bg-feature text-ink hover:border-accent" : "border-line bg-card text-ink hover:border-accent"}`;
  // In the filter box a chip may wrap its words, so large text never runs past a narrow screen.
  const filterChip = (on: boolean, christ = false) => chip(on, christ).replace("whitespace-nowrap", "max-w-full py-1 text-left");
  /** Choose a person; the diagram follows unless it already shows them. */
  const pick = (id: string, show = true) => {
    if (!has(family, id)) setFamilyId(null);
    choose(id, show);
  };
  const filtered = era !== "all" || Boolean(q);
  const clearFilters = () => {
    setEra("all");
    setQuery("");
    setErasOpen(false);
  };
  const showPerson = (id: string) => {
    setEra("all");
    setQuery("");
    pick(id);
  };
  /** Open a family; unless the selected person is in it, select the person at its heart, so picture and panel agree. */
  const openFamily = (id: string) => {
    const f = families.find((x) => x.id === id)!;
    setFamilyId(id);
    if (!has(f, person.id)) choose(f.lead, false);
    history.replaceState(null, "", `#${id}`);
  };
  const rels = relations[person.id] ?? [];
  const roles = [...new Set(rels.map((r) => r.role))];
  const christ = person.id === "jesus-christ";
  return (
    <div className="@min-[60rem]:grid @min-[60rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] @min-[60rem]:items-start @min-[60rem]:gap-6">
      <div>
        <section ref={diagram} aria-labelledby="families-title" className="scroll-mt-4 rounded-2xl border border-line bg-card px-4 py-4 sm:px-5">
          <h2 id="families-title" className="type-h3 flex items-center gap-2 text-ink">
            <Glyph name="people" className="size-6 text-accent" /> Families and circles
          </h2>
          <Hint className="mt-2">Select a family to explore its relationships, or choose a person to discover their story.</Hint>
          <p className="mt-1 text-sm leading-snug text-ink-soft">Each line is a relationship Scripture states.</p>
          {/* Every family in sight, wrapping (mobile section navigation, 2026-12-20). */}
          <div role="group" aria-label="Choose a family or circle" className="mt-3 flex flex-wrap gap-1.5 pb-1">
            {families.map((f) => (
              <button key={f.id} id={f.id} type="button" aria-pressed={f.id === family.id} onClick={() => openFamily(f.id)} className={filterChip(f.id === family.id, f.id === "family-twelve")}>
                {f.title}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[0.95rem] leading-snug text-ink">
            {family.summary} <span className="text-ink-soft @min-[36rem]:hidden">Swipe sideways to see the whole family.</span>
          </p>
          <div className="mt-2">
            <FamilyDiagram
              key={family.id}
              family={family}
              selected={person.id}
              onPick={(id) => {
                setFamilyId(family.id);
                choose(id);
              }}
            />
          </div>
        </section>

        <section aria-labelledby="directory-title" className="mt-7">
          <h2 id="directory-title" className="type-h3 text-ink">
            Everyone in the story
          </h2>
          <p className="mt-1 text-[0.95rem] text-ink-soft">All {people.length} people and groups in the story, era by era. No filters needed: choose anyone below.</p>
          <div className="mt-3">
            <p className="text-sm font-semibold text-ink">Start with someone well known</p>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {starters.map(([id, label]) => (
                <li key={id}>
                  <button type="button" aria-pressed={id === selected} onClick={() => showPerson(id)} className={chip(id === selected, id === "jesus-christ")}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <label className="mt-4 block">
            <span className="flex items-center gap-2 font-semibold text-ink">
              <Glyph name="search" className="size-5 text-accent" /> Find a person by name
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ruth, Elijah, Mary Magdalene…"
              className="mt-1 min-h-12 w-full rounded-xl border-2 border-line bg-card px-3 text-lg text-ink placeholder:text-ink-soft focus:border-accent"
            />
          </label>
          <div className="mt-4 rounded-xl border border-line bg-card px-3 py-3">
            <p id="testament-label" className="text-sm font-semibold text-ink">
              Narrow the list <span className="font-normal text-ink-soft">(optional)</span>
            </p>
            <div role="group" aria-labelledby="testament-label" className="mt-1.5 flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "Everyone"],
                  ["old", "Old Testament"],
                  ["new", "New Testament"],
                ] as const
              ).map(([v, l]) => (
                <button key={v} type="button" aria-pressed={era === v} onClick={() => setEra(v)} className={filterChip(era === v)}>
                  {l}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-sm text-ink-soft">The Old Testament tells the story before Jesus; the New Testament, Jesus and the first Christians.</p>
            <button
              type="button"
              aria-expanded={erasOpen || typeof era === "number"}
              aria-controls="era-filters"
              onClick={() => setErasOpen(!(erasOpen || typeof era === "number"))}
              className={`mt-2 inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-semibold ${linkCls}`}
            >
              <span aria-hidden>{erasOpen || typeof era === "number" ? "▾" : "▸"}</span> Or choose one era of the story
            </button>
            {(erasOpen || typeof era === "number") && (
              <div id="era-filters">
                <p className="text-sm text-ink-soft">The twelve eras are the parts of the Bible&apos;s story, told in the Story of Salvation.</p>
                <div role="group" aria-label="Eras" className="mt-1.5 flex flex-wrap gap-1.5">
                  {eras.map((e) => (
                    <button key={e.number} type="button" aria-pressed={era === e.number} onClick={() => setEra(e.number)} className={filterChip(era === e.number, e.number === 10)}>
                      <Glyph name={e.symbol} className="size-4" />
                      <span className="sr-only">Era {e.number}: </span>
                      {e.short}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1" aria-live="polite">
            <p className="text-[0.95rem] text-ink">
              <span className="font-semibold">
                Showing {count} of {people.length}
              </span>
              {filtered && (
                <span className="text-ink-soft">
                  {" "}
                  ·{" "}
                  {[era === "old" ? "Old Testament" : era === "new" ? "New Testament" : typeof era === "number" ? `Era ${era}, ${eras[era - 1].title}` : "", q ? `names with “${query.trim()}”` : ""]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              )}
            </p>
            {filtered && (
              <button type="button" onClick={clearFilters} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-accent px-3.5 text-sm font-semibold text-accent hover:bg-tint">
                <span aria-hidden>×</span> Clear filters
              </button>
            )}
          </div>
          {count === 0 && (
            <p className="mt-3 rounded-xl bg-tint px-4 py-3 text-ink">
              No one matches {q ? <>“{query.trim()}”</> : "this filter"}
              {era !== "all" ? " here" : ""}. Check the spelling, try part of the name, or{" "}
              <button type="button" onClick={clearFilters} className={`font-semibold ${linkCls}`}>
                clear the filters
              </button>
              .
            </p>
          )}
          {groupsShown.map((g) => (
            <div key={g.number} className="mt-4">
              <h3 id={`people-era-${g.number}`} className="flex scroll-mt-4 items-center gap-2 text-sm font-semibold tracking-wide text-ink-soft uppercase">
                <Glyph name={g.symbol} className="size-4 text-accent" />
                Era {g.number} · {g.title}
              </h3>
              <ul aria-labelledby={`people-era-${g.number}`} className="mt-1.5 flex flex-wrap gap-1.5">
                {g.people.map((p) => {
                  const on = p.id === selected;
                  return (
                    <li key={p.id}>
                      <button
                        id={p.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => pick(p.id)}
                        className={`min-h-11 scroll-mt-24 rounded-lg border px-2.5 text-left text-[0.95rem] transition-colors ${on ? "border-accent bg-accent font-semibold text-on-accent" : p.id === "jesus-christ" ? "border-feature-line bg-feature-button font-semibold text-on-feature-button" : "border-line bg-card text-ink hover:border-accent"}`}
                      >
                        {p.name}
                        {relations[p.id] && !on && (
                          <span aria-hidden title="Relationships shown" className="ml-1 text-accent">
                            •
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <p className="mt-4 text-sm text-ink-soft">
            <span className="text-accent">•</span> Scripture states this person&apos;s family or other relationships.
          </p>
        </section>
      </div>

      <div className="mt-6 @min-[60rem]:sticky @min-[60rem]:top-4 @min-[60rem]:mt-0 @min-[60rem]:max-h-[calc(100vh-2rem)] @min-[60rem]:overflow-y-auto @min-[60rem]:rounded-2xl">
        <Panel panel={panel} label="The selected person" className={christ ? "border-feature-line" : ""}>
          <div className={fade} key={person.id}>
            <BackToChooser id={person.id} label="Back to the list" />
            <PanelTitle
              eyebrow={`${person.testament === "old" ? "Old Testament" : "New Testament"} · Era ${person.mentions.map((m) => m.era).join(", ")}`}
              glyph={christ ? "cross" : "people"}
              christ={christ}
            >
              {person.name}
            </PanelTitle>
            {christ && <p className="mt-3 text-lg leading-relaxed text-ink">The center of the whole story: every era leads to him or flows from him.</p>}
            {/* Who they are first: their place in the story, era by era. */}
            <ol className="mt-3 space-y-3">
              {person.mentions.map((m, n) => {
                const e = eras[m.era - 1];
                return (
                  <li key={m.href}>
                    <p className={`leading-relaxed text-ink ${n === 0 && !christ ? "text-lg" : ""}`}>{m.line}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm">
                      <Link href={`/learn/bible#era-${m.era}`} className={`inline-flex min-h-11 items-center gap-1.5 ${linkCls}`}>
                        <Glyph name={e.symbol} className="size-4" />
                        Era {m.era}, {m.eraTitle}
                      </Link>
                      <Link href={m.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>
                        Read about {short(person.name)} in this era
                      </Link>
                    </p>
                  </li>
                );
              })}
            </ol>

            {rels.length > 0 && (
              <Block title="Family and relationships" glyph="people">
                <dl className="space-y-2">
                  {roles.map((role) => (
                    <div key={role} className="rounded-xl bg-tint px-3 py-2">
                      <dt className="text-sm font-semibold text-ink-soft">{role}</dt>
                      <dd>
                        <ul className="space-y-1">
                          {groupSame(rels.filter((r) => r.role === role)).map((same) => {
                            const r = same[0];
                            return (
                              <li key={r.other + (r.name ?? "") + r.ref}>
                                <span className="flex flex-wrap gap-x-3">
                                  {same.map((x) => (
                                    <button key={x.other + (x.name ?? "")} type="button" onClick={() => showPerson(x.other)} className={`min-h-11 text-left font-semibold ${linkCls}`}>
                                      {x.name ?? byId[x.other].name}
                                    </button>
                                  ))}
                                </span>
                                <span className="block text-sm leading-snug text-ink-soft">
                                  {r.who && <span className="font-semibold text-ink">{r.who}: </span>}
                                  {r.note && <>{r.note.charAt(0).toUpperCase() + r.note.slice(1)}. </>}
                                  <Passage passage={r.ref} url={r.url} />
                                  <BasisTag basis={r.basis} />
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
                {inFamilies.length > 0 && (
                  <p className="mt-1 text-sm">
                    In the diagram:{" "}
                    {inFamilies.map((f, i) => (
                      <span key={f.id}>
                        {i > 0 && ", "}
                        <button
                          type="button"
                          className={`min-h-11 ${linkCls}`}
                          onClick={() => {
                            openFamily(f.id);
                            diagram.current?.scrollIntoView({ block: "start" });
                          }}
                        >
                          {f.title}
                        </button>
                      </span>
                    ))}
                  </p>
                )}
              </Block>
            )}
            {covenantsOf[person.id] && (
              <Block title="Covenant" glyph={covenantsOf[person.id][0].symbol}>
                <InlineLinks items={covenantsOf[person.id].map((c) => ({ href: c.href, label: c.title }))} />
              </Block>
            )}
            {person.books.length > 0 && (
              <Block title="In the books" glyph="book">
                <ChipLinks items={person.books.map((b) => ({ href: `/learn/bible/books#${b}`, label: bookNames[b] }))} />
              </Block>
            )}
            <NextSteps items={nextOf[person.id] ?? []} />
            {person.topic && (
              <div className="mt-5">
                <MoreLink href={person.topic.href}>Read more: {person.topic.label}</MoreLink>
              </div>
            )}
            {person.with.length > 0 && (
              <details className="mt-5 border-t border-line pt-3">
                <summary className={`inline-flex min-h-11 cursor-pointer items-center font-semibold ${linkCls}`}>Named in the same part of the story ({person.with.length})</summary>
                <p className="mb-1 text-sm text-ink-soft">Appearing together is not a relationship; see each person for their own place in the story.</p>
                <ul className="flex flex-wrap gap-x-3">
                  {person.with.map((id) => (
                    <li key={id}>
                      <button type="button" onClick={() => showPerson(id)} className={`min-h-11 ${linkCls}`}>
                        {byId[id]?.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// God's Covenants: a journey of seven milestones, from Noah to God dwelling with his people, with Christ at its height.

type CovenantView = {
  id: string;
  title: string;
  passage: string;
  url?: string;
  text: string;
  kind: string;
  form: "named" | "promise" | "fulfillment";
  symbol: string;
  promise: string;
  era: number;
  eraTitle: string;
  href: string;
  people: { id: string; name: string }[];
  next: NextStep[];
};
const formRing = {
  named: "border-solid",
  promise: "border-dashed",
  fulfillment: "border-dotted",
} as const;
const formLabel = {
  named: "A covenant Scripture names",
  promise: "A promise",
  fulfillment: "Fulfillment imagery",
} as const;

export function CovenantExplorer({ covenants }: { covenants: CovenantView[] }) {
  const ids = useMemo(() => covenants.map((c) => c.id), [covenants]);
  const { selected, choose, panel } = useSelection(ids, ids[0]);
  const c = covenants.find((x) => x.id === selected) ?? covenants[0];
  const fade = useFade(c.id);
  const i = ids.indexOf(c.id);
  const names = Object.fromEntries(covenants.map((x) => [x.id, x.title]));
  const christOf = (x: CovenantView) => x.id === "covenant-new-covenant-in-christ";
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-card px-3 pt-4 pb-3 sm:px-5">
        <Hint className="mb-3 px-1">Follow God&apos;s promises through Scripture by selecting each milestone.</Hint>
        <ol
          aria-label="God's covenants, in the order of the story"
          onKeyDown={arrowKeys(ids, selected, choose)}
          className="grid gap-y-1 @min-[52rem]:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.35fr)_minmax(0,1fr)] @min-[52rem]:gap-x-1"
        >
          {covenants.map((x, n) => {
            const on = x.id === selected;
            const christ = christOf(x);
            return (
              <li key={x.id} className="relative">
                {/* The road between milestones: down the side on a phone, across on a wider screen. */}
                <span
                  aria-hidden
                  className={`absolute left-[2.45rem] w-1 rounded-full bg-gold @min-[52rem]:hidden ${n === 0 ? "top-1/2" : "top-0"} ${n === covenants.length - 1 ? "bottom-1/2" : "bottom-0"}`}
                />
                <span
                  aria-hidden
                  className={`absolute top-[2.4rem] hidden h-1 rounded-full bg-gold @min-[52rem]:block ${n === 0 ? "left-1/2" : "left-0"} ${n === covenants.length - 1 ? "right-1/2" : "right-0"}`}
                />
                <button
                  id={x.id}
                  type="button"
                  aria-pressed={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(x.id)}
                  className={`group relative flex w-full scroll-mt-24 items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors @min-[52rem]:flex-col @min-[52rem]:gap-1.5 @min-[52rem]:px-1 @min-[52rem]:pb-3 @min-[52rem]:text-center ${on ? "bg-well" : "hover:bg-tint"}`}
                >
                  <span
                    className={`grid shrink-0 place-items-center rounded-full border-[3px] ${formRing[x.form]} ${christ ? "size-[4.25rem] @min-[52rem]:-mt-2 @min-[52rem]:size-[5.25rem]" : "size-[4.25rem]"} ${
                      on && christ
                        ? "border-accent bg-feature-button text-on-feature-button shadow-md ring-4 ring-accent"
                        : on
                          ? "border-accent bg-accent text-on-accent ring-4 ring-gold"
                          : christ
                            ? "border-feature-line bg-feature-button text-on-feature-button shadow-md"
                            : "border-accent bg-card text-accent"
                    }`}
                  >
                    <Glyph name={x.symbol} className={christ ? "size-9 @min-[52rem]:size-11" : "size-8"} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-ink-soft">
                      {n + 1} · Era {x.era}
                    </span>
                    <span className={`block leading-snug text-ink ${christ ? "text-lg font-bold" : "font-semibold"}`}>{x.title}</span>
                    <span className="block text-sm leading-snug text-ink-soft">{x.promise}</span>
                    <span className="sr-only">. {formLabel[x.form]}.</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <ul aria-label="The kinds of milestone" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-line px-2 pt-3 text-sm text-ink-soft">
          {(Object.keys(formLabel) as (keyof typeof formLabel)[]).map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden className={`size-4 rounded-full border-[3px] border-accent ${formRing[f]}`} />
              {formLabel[f]}
            </li>
          ))}
        </ul>
      </div>

      <Panel panel={panel} label="The selected covenant" className={christOf(c) ? "border-feature-line" : ""}>
        <div className={fade} key={c.id}>
          <PanelTitle eyebrow={`${i + 1} of ${covenants.length} · ${c.kind}`} glyph={c.symbol} christ={christOf(c)}>
            {c.title}
          </PanelTitle>
          <p className="mt-3 text-lg font-semibold text-ink">{c.promise}</p>
          <p className="mt-1">
            <Passage passage={c.passage} url={c.url} />
          </p>
          <p className="mt-2 max-w-[48rem] text-lg leading-relaxed text-ink">{c.text}</p>
          <div className="mt-4 grid gap-3 @min-[40rem]:grid-cols-2">
            {c.people.length > 0 && (
              <Part glyph="people" title="People">
                <ChipLinks
                  items={c.people.map((p) => ({
                    href: `/learn/bible/people#${p.id}`,
                    label: p.name,
                  }))}
                />
              </Part>
            )}
            <Part glyph="scroll" title="In the story">
              <Link href={`/learn/bible#era-${c.era}`} className={linkCls}>
                Era {c.era}, {c.eraTitle}
              </Link>
              {i > 0 && (
                <p className="mt-1.5 text-sm text-ink-soft">
                  Comes after <span className="font-semibold text-ink">{covenants[i - 1].title}</span>
                  {i < covenants.length - 1 && (
                    <>
                      , and leads to <span className="font-semibold text-ink">{covenants[i + 1].title}</span>
                    </>
                  )}
                  .
                </p>
              )}
            </Part>
          </div>
          <NextSteps items={c.next} />
          <div className="mt-5">
            <MoreLink href={c.href}>Read it in Salvation History</MoreLink>
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <PrevNext ids={ids} selected={selected} choose={choose} names={names} noun="covenants" />
            <BackToChooser id={c.id} label="Back to the journey" always />
          </div>
        </div>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Biblical Connections: a theme as a journey in five stages, from the Old Testament to the Church's teaching.

type ThemeView = {
  id: string;
  title: string;
  intro: string;
  stops: Stop[];
  teaching: { href: string; label: string }[];
  objections: { href: string; label: string };
};
type KindView = {
  kind: LinkKind;
  label: string;
  short: string;
  description: string;
};

const kindGlyph: Record<LinkKind, string> = {
  scripture: "book",
  "nt-ot": "link",
  typology: "figure",
  catholic: "church",
  history: "quill",
};
const kindNode: Record<LinkKind, string> = {
  scripture: "border-accent bg-card",
  "nt-ot": "border-accent bg-well",
  typology: "border-dashed border-ink-soft bg-card",
  catholic: "border-feature-line bg-feature-well",
  history: "border-line bg-tint",
};
const stageOf = (s: Stop) => (s.kind === "history" ? "history" : s.testament!);
const stages = [
  { id: "old", title: "Old Testament", glyph: "scroll" },
  { id: "new", title: "New Testament", glyph: "cross" },
  { id: "history", title: "The early Church", glyph: "quill" },
  { id: "teaching", title: "Catholic teaching", glyph: "church" },
  { id: "deeper", title: "Go deeper", glyph: "search" },
] as const;

export function ConnectionsExplorer({ themes, kinds }: { themes: ThemeView[]; kinds: KindView[] }) {
  const [at, setAt] = useState({ theme: "eucharist", stop: 0 });
  const panel = useRef<HTMLDivElement>(null);
  const key = themes.map((t) => `${t.id}:${t.stops.length}`).join("|");
  useEffect(() => {
    // "#papacy" opens a theme at its first stop; "#papacy-stop-3" opens its third stop.
    const read = () => {
      const m = decodeURIComponent(location.hash.slice(1)).match(/^(.+?)(?:-stop-(\d+))?$/);
      const t = m && key.split("|").find((x) => x.startsWith(`${m[1]}:`));
      if (!m || !t) return;
      const n = Number(t.split(":")[1]);
      setAt({
        theme: m[1],
        stop: m[2] ? Math.min(Math.max(Number(m[2]) - 1, 0), n - 1) : 0,
      });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [key]);
  const theme = themes.find((t) => t.id === at.theme) ?? themes[0];
  const stop = Math.min(at.stop, theme.stops.length - 1);
  const s = theme.stops[stop];
  const fade = useFade(`${theme.id}-${stop}`);
  const kindOf = Object.fromEntries(kinds.map((k) => [k.kind, k])) as Record<LinkKind, KindView>;
  const stopId = (n: number) => `${theme.id}-stop-${n + 1}`;
  const pick = (n: number, show = true) => {
    setAt({ theme: theme.id, stop: n });
    history.replaceState(null, "", `#${stopId(n)}`);
    if (show) reveal(panel.current);
  };
  const chooseTheme = (id: string) => {
    setAt({ theme: id, stop: 0 });
    history.replaceState(null, "", `#${id}`);
  };
  const onKeys = (e: KeyboardEvent) => {
    const next = {
      ArrowDown: stop + 1,
      ArrowUp: stop - 1,
      ArrowRight: stop + 1,
      ArrowLeft: stop - 1,
      Home: 0,
      End: theme.stops.length - 1,
    }[e.key];
    if (next === undefined || next < 0 || next >= theme.stops.length) return;
    e.preventDefault();
    pick(next, false);
    document.getElementById(stopId(next))?.focus();
  };
  const counted = (id: string) => theme.stops.filter((x) => stageOf(x) === id).length;
  const journey = journeyOfTheme(theme.id);
  const deeper = [
    ...(journey ? [{ href: journeyHref(journey.id), label: `Connected Faith Journey: ${journey.title}, from Scripture to everyday life` }] : []),
    theme.objections,
    ...[
      ...new Map(
        theme.stops
          .filter((x) => x.kind === "history")
          .map((x) => [
            x.from.href.split("#")[0],
            {
              href: x.from.href.split("#")[0],
              label: `Beliefs Through History: ${x.from.label}`,
            },
          ]),
      ).values(),
    ],
    // The same beliefs, followed through the centuries in the Church History Explorer.
    ...[
      ...new Map(
        theme.stops
          .filter((x) => x.kind === "history" && x.from.href.startsWith("/apologetics/beliefs-through-history/"))
          .map((x) => {
            const slug = x.from.href.split("#")[0].split("/").pop();
            return [slug, { href: `/learn/church-explorer/beliefs#${slug}`, label: `Church History Explorer: ${x.from.label}` }];
          }),
      ).values(),
    ],
  ];
  const indexed = theme.stops.map((x, n) => ({ x, n }));
  const linkNode = "flex min-h-11 w-full items-center gap-2 rounded-xl border-2 border-line bg-card px-3 py-2 text-left leading-snug text-ink hover:border-accent";
  return (
    <div>
      <Hint className="mb-3">Choose a belief and follow its connections through Scripture and early Christianity.</Hint>
      {/* Every theme in sight, wrapping (mobile section navigation, 2026-12-20). */}
      <div role="group" aria-label="Choose a theme" className="flex flex-wrap gap-1.5 pb-2">
        {themes.map((t) => (
          <button
            key={t.id}
            id={t.id}
            type="button"
            aria-pressed={t.id === theme.id}
            onClick={() => chooseTheme(t.id)}
            className={`min-h-11 max-w-full scroll-mt-24 rounded-full border px-4 py-1 text-left text-sm transition-colors ${t.id === theme.id ? "border-accent bg-accent font-semibold text-on-accent" : t.id === "jesus" ? "border-feature-line bg-feature text-ink hover:border-accent" : "border-line bg-card text-ink hover:border-accent"}`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <section aria-labelledby="journey-title" className="mt-3 rounded-2xl border border-line bg-card px-3 py-4 sm:px-5">
        <h2 id="journey-title" className="type-h2 px-1 text-ink">
          {theme.title}
        </h2>
        <p className="mt-1 px-1 leading-relaxed text-ink">
          {theme.intro}{" "}
          <span className="text-ink-soft">
            {theme.stops.length} stops: {counted("old")} in the Old Testament, {counted("new")} in the New, {counted("history")} from the early Church; then the teaching and the questions.
          </span>
        </p>
        <ol aria-label={`The journey of ${theme.title}, in five stages`} onKeyDown={onKeys} className="mt-4 grid gap-5 @min-[64rem]:grid-cols-5 @min-[64rem]:gap-3">
          {stages.map((st, k) => (
            <li key={st.id} className="relative">
              {k < stages.length - 1 && (
                <span aria-hidden className="absolute top-3.5 -right-3 hidden text-lg text-accent @min-[64rem]:block">
                  →
                </span>
              )}
              <h3 className="flex items-center gap-2 border-b-2 border-gold pb-1.5 text-sm font-semibold tracking-wide text-ink uppercase">
                <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full ${st.id === "new" ? "bg-feature-button text-on-feature-button" : "bg-well text-accent"}`}>
                  <Glyph name={st.glyph} className="size-4" />
                </span>
                {st.title}
              </h3>
              {st.id === "teaching" || st.id === "deeper" ? (
                <ul className="mt-2.5 space-y-2">
                  {(st.id === "teaching" ? theme.teaching : deeper).map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkNode}>
                        <Glyph name={st.id === "teaching" ? "church" : "search"} className="size-4 text-accent" />
                        <span className="flex-1">{l.label}</span>
                        <span aria-hidden className="text-accent">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ol className="relative mt-2.5 space-y-2">
                  <span aria-hidden className="absolute top-2 bottom-2 left-[1.1rem] w-0.5 bg-gold" />
                  {indexed
                    .filter(({ x }) => stageOf(x) === st.id)
                    .map(({ x, n }) => {
                      const on = n === stop;
                      return (
                        <li key={n} className="relative">
                          <button
                            id={stopId(n)}
                            type="button"
                            aria-pressed={on}
                            tabIndex={on ? 0 : -1}
                            onClick={() => pick(n)}
                            className={`relative flex w-full scroll-mt-24 items-start gap-2.5 rounded-xl border-2 px-2.5 py-2 text-left transition-colors ${on ? "border-accent bg-accent text-on-accent" : `${kindNode[x.kind]} text-ink hover:border-accent`}`}
                          >
                            <span className={`grid size-5 shrink-0 place-items-center ${on ? "" : "text-accent"}`}>
                              <Glyph name={kindGlyph[x.kind]} className="size-[1.15rem]" />
                            </span>
                            <span className="min-w-0">
                              <span className={`block text-[0.7rem] font-semibold tracking-wide uppercase ${on ? "" : "text-ink-soft"}`}>{kindOf[x.kind].short}</span>
                              <span className="block leading-snug font-semibold">{x.title}</span>
                              <span className={`block text-sm ${on ? "" : "text-ink-soft"}`}>{x.passage ?? x.date}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                </ol>
              )}
            </li>
          ))}
        </ol>
        <ul aria-label="The kinds of connection" className="mt-5 grid gap-x-5 gap-y-2 border-t border-line px-1 pt-3 text-sm @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
          {kinds.map((k) => (
            <li key={k.kind} className="flex items-start gap-2">
              <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 text-accent ${kindNode[k.kind]}`}>
                <Glyph name={kindGlyph[k.kind]} className="size-4" />
              </span>
              <span>
                <span className="font-semibold text-ink">{k.label}.</span> <span className="text-ink-soft">{k.description}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div ref={panel} role="region" aria-label="The selected stop" className="mt-5 scroll-mt-4 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
        <div className={fade} key={`${theme.id}-${stop}`}>
          <button
            type="button"
            onClick={() => document.getElementById(stopId(stop))?.scrollIntoView({ block: "center" })}
            className={`mb-2 inline-flex min-h-11 items-center gap-1 text-sm ${linkCls} @min-[64rem]:hidden`}
          >
            <span aria-hidden>↑</span> Back to the journey
          </button>
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className={`grid size-7 place-items-center rounded-md border-2 text-accent ${kindNode[s.kind]}`}>
              <Glyph name={kindGlyph[s.kind]} className="size-4" />
            </span>
            {kindOf[s.kind].label}
            <span className="font-normal text-ink-soft">
              · {stages.find((x) => x.id === stageOf(s))!.title}, stop {stop + 1} of {theme.stops.length}
            </span>
          </p>
          <h2 data-panel-title tabIndex={-1} className="type-h2 mt-2 text-ink outline-none">
            {s.title}
          </h2>
          <p className="mt-1">{s.passage ? <Passage passage={s.passage} url={s.url} /> : <span className="font-semibold text-ink">{s.date}</span>}</p>
          <p className="mt-3 max-w-[48rem] text-lg leading-relaxed text-ink">{s.text}</p>
          <p className="mt-3 max-w-[48rem] rounded-xl bg-tint px-4 py-2.5 text-[0.95rem] text-ink">
            <span className="font-semibold">{kindOf[s.kind].label}:</span> {kindOf[s.kind].description}
          </p>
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
            <button type="button" disabled={stop === theme.stops.length - 1} onClick={() => pick(stop + 1, false)} className="inline-flex min-h-11 items-center gap-1 text-accent disabled:opacity-40">
              Next stop <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
