"use client";

// The interactive search page: a field and live results.
// D3 (F5B): the words are never written to the address, history or storage. They arrive in memory from another
// page's search box (lib/search-handoff.ts); an old /search?q= link still works once, and the query is then
// removed from the address straight away.

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CardLink } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { crisisResults, supportLevel } from "@/lib/crisis";
import { buildIndex, search, type SearchIndex, type SearchKind, type SearchResult } from "@/lib/search";
import { firstEntries, mergeEntries, type FirstStage, type RestStage } from "@/lib/search-data";
import Link from "next/link";
import { clearHandoff, peekHandoff, peekHandoffFrom } from "@/lib/search-handoff";

// The index is fetched once per page load: the first stage (the app's own pages), then the rest; the results refine
// when the rest arrives. Failures are not cached, so "Try again" can succeed.
let firstP: Promise<FirstStage> | null = null;
let restP: Promise<RestStage> | null = null;
const getJson = <T,>(u: string) => fetch(u).then((r) => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(String(r.status)))));
function useSearchIndex() {
  const [state, setState] = useState<{ index: SearchIndex | null; complete: boolean; error: boolean; partial?: boolean }>({ index: null, complete: false, error: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    firstP ??= getJson<FirstStage>("/search-index.json");
    firstP.then((f) => {
      restP ??= getJson<RestStage>("/search-rest.json"); // After the first stage, so the two never compete for bandwidth.
      if (live) setState((s) => (s.complete ? s : { index: buildIndex(firstEntries(f)), complete: false, error: false }));
      restP!.then((r) => live && setState({ index: buildIndex(mergeEntries(f, r)), complete: true, error: false }), () => { restP = null; if (live) setState((s) => ({ ...s, complete: true, partial: true })); });
    }, () => { firstP = null; restP = null; if (live) setState({ index: null, complete: false, error: true }); });
    return () => { live = false; };
  }, [attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}

const groupTitles: Record<SearchKind, string> = {
  topic: "Topics and questions",
  objection: "Objections answered",
  tradition: "Religious traditions",
  category: "Categories",
  lesson: "Advanced Catholic Studies",
  resource: "Resources",
};

const suggestions = [
  "How do I become Catholic?",
  "Communion",
  "Is the Bible the only authority?",
  "Islam",
  "Why does God allow suffering?",
];

const field =
  "min-h-14 w-full rounded-full border-2 border-line bg-card pr-14 pl-13 text-lg text-ink placeholder:text-ink-soft focus:border-gold-ink focus:outline-none";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2 text-gold-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.5-4.5" />
    </svg>
  );
}

// Shown in the static HTML until the page hydrates. A plain form, so it still works without JavaScript.
export function SearchFallback() {
  return (
    <form role="search" action="/search" className="relative mt-6">
      <SearchIcon />
      <label htmlFor="q" className="sr-only">Search Catholic Companion</label>
      <input id="q" type="search" placeholder="Search a question or topic" className={field} />
    </form>
  );
}

// Results grouped by kind; the group holding the best match comes first.
function group(results: SearchResult[]) {
  const groups = new Map<SearchKind, SearchResult[]>();
  for (const r of results) groups.set(r.entry.kind, [...(groups.get(r.entry.kind) ?? []), r]);
  return [...groups.entries()];
}

export function Search() {
  const fromAddress = useSearchParams().get("q") ?? "";
  const initial = peekHandoff() || fromAddress;
  // A search begun on Defend the Faith offers the way back to it (2026-12-16); kept in memory like the words.
  const [from] = useState(() => peekHandoffFrom());
  // On slow connections people can type into the static fallback box before this component mounts. That box is
  // still in the page while this first renders, so carry its text over instead of discarding it.
  const [query, setQuery] = useState(
    () => initial || (typeof document === "undefined" ? "" : (document.querySelector<HTMLInputElement>("form[role=search] input#q")?.value ?? "")),
  );
  const input = useRef<HTMLInputElement>(null);
  const { index, complete, partial, error, retry } = useSearchIndex();
  const deferred = useDeferredValue(query); // Keeps typing smooth while results update.
  const hasQuery = deferred.trim().length > 0;
  // Support never waits for the index: both levels come from the query alone (lib/crisis.ts). Level 2, the full
  // notice, for personal crisis or danger; Level 1 (F3B), a short support line, for any mention of suicide or self-harm.
  const level = hasQuery ? supportLevel(deferred) : null;
  const crisis = level === "crisis";
  const subject = level === "subject";
  // Under crisis guidance only suitable pages are listed (lib/crisis.ts: crisisResults); otherwise all results.
  const results = useMemo(() => (index ? crisisResults(deferred, search(index, deferred)) : []), [index, deferred]);
  const waiting = hasQuery && !index;

  // Take the handed-over words, and remove a query that arrived in the address (an old link) from the address and
  // its history entry. Nothing is written back while typing.
  useEffect(() => {
    clearHandoff();
    if (window.location.search || window.location.hash) window.history.replaceState(window.history.state, "", "/search");
  }, []);


  return (
    <>
      {from && (
        <p className="mt-2">
          <Link href={from.href} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
            <span aria-hidden="true">←</span> Back to {from.label}
          </Link>
        </p>
      )}
      <form
        role="search"
        action="/search"
        className="relative mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          input.current?.blur(); // On phones, closing the keyboard reveals the results.
        }}
      >
        <SearchIcon />
        <label htmlFor="q" className="sr-only">Search Catholic Companion</label>
        <input
          ref={input}
          id="q"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          autoFocus={!initial}
          placeholder="Search a question or topic"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={field}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
            className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft hover:bg-tint"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </form>

      {crisis && <CrisisNotice variant="full" />}
      {subject && <CrisisNotice variant="subject" />}

      <p role="status" className="mt-4 min-h-6 text-ink-soft">
        {waiting && !error && "Preparing search…"}
        {hasQuery && error && <>Search could not load. <button type="button" onClick={retry} className="font-medium text-accent underline">Try again</button></>}
        {hasQuery && results.length > 0 && `${results.length} ${results.length === 1 ? "result" : "results"}`}
        {hasQuery && index && !complete && !error && " · more results loading…"}
        {hasQuery && partial && <> · Some results could not load. <button type="button" onClick={retry} className="font-medium text-accent underline">Try again</button></>}
        {hasQuery && index && results.length === 0 && !crisis && <span className="sr-only">No results</span>}
      </p>

      {hasQuery && index && results.length === 0 && !crisis && (
        <div className="mt-2 rounded-2xl bg-tint px-5 py-5 leading-relaxed">
          <p className="font-medium">No results for “{deferred.trim()}”.</p>
          <p className="mt-1 text-ink-soft">
            Try fewer or different words, or one of the searches below. Catholic Companion is still
            growing, so some subjects are not covered yet.
          </p>
        </div>
      )}

      {hasQuery &&
        group(results).map(([kind, items]) => (
          <section key={kind} aria-labelledby={`results-${kind}`} className="mt-8">
            <h2 id={`results-${kind}`} className="type-h3 mb-3 text-ink">
              {groupTitles[kind]}
            </h2>
            <ul className="space-y-3">
              {items.map(({ entry }) => (
                <li key={entry.href + entry.title}>
                  <CardLink
                    href={entry.href}
                    title={entry.title}
                    eyebrow={entry.label}
                    description={entry.description}
                    external={entry.external}
                    lang={entry.lang}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}

      {/* Always reachable, even when a search is not recognized as a crisis. */}
      {hasQuery && !crisis && !subject && (
        <p className="mt-10 text-base text-ink-soft">
          Need urgent help? In the United States, call or text{" "}
          <a href="tel:988" className="font-medium text-accent underline underline-offset-2">988</a>; elsewhere, visit{" "}
          <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-2">
            findahelpline.com
          </a>
          .
        </p>
      )}

      {(!hasQuery || (index && results.length === 0 && !crisis)) && (
        <section aria-labelledby="try" className="mt-8">
          <h2 id="try" className="type-h3 mb-3 text-ink">
            Try searching for
          </h2>
          <ul className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => setQuery(s)}
                  className="min-h-11 rounded-full border border-line bg-card px-4 text-left font-medium text-accent hover:border-gold"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
