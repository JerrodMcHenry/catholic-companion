"use client";

// The OCIA Companion's journey (2026-12-15): five milestones of Christian initiation as a selectable path, with the
// rites that apply to the reader's situation. The catechumenate has four periods; the celebration of the sacraments
// is the liturgical step between the third and the fourth, shown as its own milestone for clarity.
//
// One list serves every width. On a wide container the milestones form a timeline in one row and the selected
// milestone's panel spans the row beneath (CSS grid); on a narrow one, or with large text, they stack, and the
// selected panel opens directly below its milestone, so no one scrolls past the list to reach it. The background
// chosen (never baptized, baptized in another church, baptized Catholic) only filters what is shown: it is not stored,
// sent or put in the address. Every panel is in the page's HTML (all show without JavaScript) and can be found by the
// browser's search. The selected milestone is kept in the address (#period-catechumenate), as in the Explorers.

import Link from "next/link";
import { Fragment, useRef, useState } from "react";
import { ArtCaption, ArtImage } from "@/components/art-image";
import {
  Glyph,
  Hint,
  reveal,
  useFade,
  useSelection,
} from "@/components/explorer-ui";
import type { Artwork } from "@/content/art-types";
import type { CompanionLink, OciaPath, Period } from "@/content/ocia-companion";

export type PeriodView = Omit<Period, "questions"> & {
  art?: Artwork;
  questions: CompanionLink[];
};
type PathView = { id: OciaPath; label: string; short: string; who: string };

const glyphs = ["search", "book", "cross", "waves", "flame"];
const pathName: Record<OciaPath, string> = {
  unbaptized: "Never baptized",
  "baptized-christian": "Baptized in another church",
  "baptized-catholic": "Baptized Catholic",
};
const chip =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-left font-medium transition-colors";

export function OciaJourney({
  periods,
  paths,
}: {
  periods: PeriodView[];
  paths: PathView[];
}) {
  const ids = periods.map((p) => p.id);
  const { selected, choose } = useSelection(ids, ids[0]);
  const [path, setPath] = useState<OciaPath | "all">("all");
  const fade = useFade(selected);
  const group = useRef<HTMLDivElement>(null);
  const shown = path === "all" ? null : paths.find((p) => p.id === path)!;

  // On the timeline the panel sits below the row: bring it into view if it is far down. Stacked, keep the chosen
  // milestone near the top, since the panel that closes above it may have moved it.
  const select = (id: string, focus = false) => {
    choose(id, false);
    requestAnimationFrame(() => {
      const button = document.getElementById(id);
      if (focus) button?.focus({ preventScroll: true });
      const stacked =
        group.current &&
        getComputedStyle(group.current).gridTemplateColumns.split(" ").length <
          2;
      if (stacked) {
        const top = button?.getBoundingClientRect().top ?? 0;
        if (top < 0 || top > window.innerHeight * 0.5)
          button?.scrollIntoView({ block: "start" });
      } else reveal(document.getElementById(`${id}-panel`));
    });
  };
  const keys = (e: React.KeyboardEvent) => {
    if (!(e.target as HTMLElement).closest("[data-milestone]")) return;
    const i = ids.indexOf(selected);
    const next = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: ids.length - 1,
    }[e.key];
    if (next === undefined || next < 0 || next >= ids.length) return;
    e.preventDefault();
    select(ids[next], true);
  };

  return (
    <div className="@container space-y-4">
      <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
        <p id="ocia-path-label" className="font-semibold text-ink">
          Which describes you?
        </p>
        <p className="text-base text-ink-soft">
          The rites and sacraments differ. Your choice only changes what is
          shown here; it is not saved or sent anywhere.
        </p>
        <ul
          className="mt-3 flex flex-wrap gap-2"
          aria-labelledby="ocia-path-label"
        >
          {[{ id: "all" as const, label: "Show every path" }, ...paths].map(
            (p) => {
              const on = path === p.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPath(p.id)}
                    className={`${chip} ${on ? "border-accent bg-accent text-on-accent" : "border-line bg-page text-accent hover:border-gold"}`}
                  >
                    {p.label}
                  </button>
                </li>
              );
            },
          )}
        </ul>
        <p className="mt-3 text-base text-ink" aria-live="polite">
          {shown
            ? shown.who
            : "Not sure whether you were baptized, or whether it was valid? Your parish will help you find out."}
        </p>
        <p className="mt-3 border-t border-line pt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          The milestones below follow the catechumenate, the Church&apos;s
          normal path for adults who have never been baptized: four periods,
          with the celebration of the sacraments as the step between the third
          and the fourth. Baptized candidates are prepared in a way adapted to
          them: some rites do not apply, formation may be shorter, and they may
          be received at another time of year.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-card px-2 py-4 sm:px-4">
        <Hint className="px-2">
          Select a milestone to see what happens in it.
        </Hint>
        {/* Without JavaScript every milestone shows: the [hidden] rule sits in Tailwind's base layer, because an !important rule there outranks an unlayered one and the preflight's `[hidden]{display:none!important}` would otherwise win (see components/chooser.tsx). */}
        <noscript>
          <style>
            {
              "[data-ocia-periods]{display:block!important}@layer base{[data-ocia-periods] [hidden]{display:block!important}}"
            }
          </style>
        </noscript>
        <div
          ref={group}
          role="group"
          aria-label="The journey of becoming Catholic, in five milestones"
          onKeyDown={keys}
          data-ocia-periods
          className="mt-3 grid grid-cols-1 gap-2 @min-[46rem]:grid-cols-5 @min-[46rem]:gap-x-1 @min-[46rem]:gap-y-4"
        >
          {periods.map((p, i) => {
            const on = p.id === selected;
            const rites = p.rites.filter(
              (r) => path === "all" || r.for.includes(path),
            );
            return (
              <Fragment key={p.id}>
                <button
                  id={p.id}
                  type="button"
                  data-milestone
                  aria-pressed={on}
                  aria-controls={`${p.id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(p.id)}
                  className={`relative flex w-full scroll-mt-4 items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition-colors @min-[46rem]:row-start-1 @min-[46rem]:flex-col @min-[46rem]:gap-1.5 @min-[46rem]:border-0 @min-[46rem]:px-1 @min-[46rem]:py-1 @min-[46rem]:text-center ${
                    on
                      ? "border-accent bg-tint @min-[46rem]:bg-transparent"
                      : "border-transparent hover:bg-tint"
                  }`}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-6 right-1/2 left-[-50%] hidden h-0.5 bg-line @min-[46rem]:block"
                    />
                  )}
                  <span
                    className={`relative grid size-12 shrink-0 place-items-center rounded-full border-2 transition-colors ${on ? "border-accent bg-accent text-on-accent" : "border-gold bg-well text-accent"}`}
                  >
                    <Glyph name={glyphs[i]} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="sr-only">
                      {i + 1} of {periods.length}:{" "}
                    </span>
                    <span className="block leading-snug font-semibold text-ink @min-[46rem]:text-[0.9375rem]">
                      {p.title}
                    </span>
                    <span className="block text-[0.9375rem] leading-snug text-ink-soft @min-[46rem]:text-[0.8125rem]">
                      {p.tagline}
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`size-5 shrink-0 text-gold-ink transition-transform @min-[46rem]:hidden ${on ? "rotate-90" : ""}`}
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>

                <section
                  id={`${p.id}-panel`}
                  hidden={!on}
                  aria-labelledby={`${p.id}-title`}
                  className={`scroll-mt-4 rounded-2xl border border-line bg-page px-4 py-5 sm:px-6 @min-[46rem]:col-span-5 @min-[46rem]:row-start-2 @min-[46rem]:bg-card ${on ? fade : ""}`}
                >
                  <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">
                    {p.stage} · {p.also}
                  </p>
                  <h3 id={`${p.id}-title`} className="type-h2 mt-0.5 text-ink">
                    {p.title}
                  </h3>
                  {/* After the heading, so the work never narrows a long milestone name on a phone. */}
                  {p.art && (
                    <figure className="float-right mb-3 ml-4 w-28 @min-[46rem]:w-48">
                      <div className="overflow-hidden rounded-xl border border-line">
                        <ArtImage
                          art={p.art}
                          sizes="12rem"
                          className="aspect-[4/5] object-cover"
                        />
                      </div>
                      <ArtCaption
                        art={p.art}
                        caption="short"
                        className="text-[0.8125rem]"
                      />
                    </figure>
                  )}
                  <p className="mt-1 text-base text-ink-soft">{p.when}</p>
                  <p className="mt-3 leading-relaxed text-ink">{p.purpose}</p>
                  <p className="mt-3 rounded-xl bg-tint px-4 py-3 leading-relaxed text-ink">
                    <span className="font-semibold">Growing in faith: </span>
                    {p.growth}
                  </p>

                  <h4 className="clear-both mt-5 flex items-center gap-2 font-semibold text-ink">
                    <Glyph name="church" className="size-5 text-accent" />
                    {path === "all"
                      ? "Rites and steps"
                      : `Rites and steps for you (${pathName[path]})`}
                  </h4>
                  <ul className="mt-2 space-y-3">
                    {rites.map((r) => (
                      <li
                        key={r.name}
                        className="rounded-xl border border-line bg-card px-4 py-3"
                      >
                        <p className="font-semibold text-ink">{r.name}</p>
                        {r.when && (
                          <p className="text-base text-ink-soft">{r.when}</p>
                        )}
                        <p className="mt-1 leading-relaxed text-ink">
                          {r.text}
                        </p>
                        {path === "all" && r.for.length < 3 && (
                          <p className="mt-1.5 text-[0.9375rem] text-gold-ink">
                            For: {r.for.map((f) => pathName[f]).join("; ")}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid gap-5 @min-[46rem]:grid-cols-2">
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-ink">
                        <Glyph name="tap" className="size-5 text-accent" />
                        Practical preparation
                      </h4>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed text-ink marker:text-gold-ink">
                        {p.prepare.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-ink">
                        <Glyph name="search" className="size-5 text-accent" />
                        Common questions
                      </h4>
                      <ul className="mt-1.5 space-y-0.5">
                        {[...p.questions, ...p.links].map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className="inline-flex min-h-11 items-center leading-snug font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-soft">
                    Not everyone follows the same timeline, celebrates the same
                    rites or enters the Church at Easter. Your parish decides
                    how and when, according to your circumstances.
                  </p>
                  {i < periods.length - 1 && (
                    <button
                      type="button"
                      onClick={() => select(ids[i + 1], true)}
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                    >
                      Next: {periods[i + 1].title}
                      <Glyph name="next" className="size-5" />
                    </button>
                  )}
                </section>
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
