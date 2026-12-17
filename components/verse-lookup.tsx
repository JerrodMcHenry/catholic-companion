"use client";

// Defend's Bible verse lookup (2026-12-16). Any of the 73 books, then a chapter and a verse if wanted, lists the
// verses that objections answered on Defend the Faith turn on, each leading to its objection. Books with such verses
// are marked and offered as quick choices; for any other book it says plainly that nothing is indexed there yet (this
// is an index of objections, not a commentary on every verse). Without JavaScript every indexed verse is listed by
// book (the <noscript> list below).

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { BIBLE_BOOKS, formatReference, matchLevel, parsePassage, type Reference } from "@/lib/bible-ref";
import { quoted } from "@/lib/quote";

export type VerseRow = { verse: string; items: { href: string; claim: string }[] };

const field = "min-h-11 w-full rounded-xl border border-line bg-page px-3 text-ink hover:border-gold focus:border-accent focus:outline-none";
const linkCls = "inline-flex min-h-11 items-center py-1 leading-snug font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";

function Rows({ rows }: { rows: VerseRow[] }) {
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-card px-4 sm:px-5">
      {rows.map(({ verse, items }) => (
        <li key={verse} className="grid gap-x-6 py-3 sm:grid-cols-[10rem_1fr]">
          <p className="font-semibold text-ink">{verse}</p>
          <ul>
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={linkCls}>
                  {quoted(i.claim)}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function VerseLookup({ rows, bookHrefs, initialBook }: { rows: VerseRow[]; bookHrefs: string[]; initialBook: number }) {
  const uid = useId();
  const parsed = useMemo(() => rows.map((r) => ({ ...r, spans: parsePassage(r.verse) })), [rows]);
  const counts = useMemo(() => BIBLE_BOOKS.map((_, b) => parsed.filter((r) => r.spans[0]?.book === b).length), [parsed]);
  const [book, setBook] = useState(initialBook);
  const [chapter, setChapter] = useState("");
  const [verse, setVerse] = useState("");

  const inBook = parsed.filter((r) => r.spans[0]?.book === book);
  const ch = Number(chapter) || undefined;
  const v = ch ? Number(verse) || undefined : undefined;
  const ref: Reference = { book, chapter: ch, from: v, to: v };
  const level = (r: (typeof parsed)[number]) => matchLevel(ref, r.spans);
  const shown = ch ? inBook.filter((r) => level(r) >= 3) : inBook;
  const sameChapter = v ? inBook.filter((r) => level(r) === 2) : [];
  const chapters = [...new Set(inBook.map((r) => Math.floor(r.spans[0].start / 1000)))].sort((a, b) => a - b);
  const name = BIBLE_BOOKS[book].name;
  const choose = (b: number) => {
    setBook(b);
    setChapter("");
    setVerse("");
  };

  return (
    <>
      <div className="rounded-2xl border border-line bg-card px-4 py-4 sm:px-5">
        <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem_7rem]" onSubmit={(e) => e.preventDefault()} aria-label="Look up a Bible verse">
          <label className="block">
            <span className="mb-1 block font-semibold text-ink">Book</span>
            <select value={book} onChange={(e) => choose(Number(e.target.value))} className={field}>
              {(["old", "new"] as const).map((t) => (
                <optgroup key={t} label={t === "old" ? "Old Testament" : "New Testament"}>
                  {BIBLE_BOOKS.map((b, i) =>
                    b.testament === t ? (
                      <option key={b.name} value={i}>
                        {b.name} {counts[i] ? `(${counts[i]} ${counts[i] === 1 ? "verse" : "verses"})` : "(none indexed)"}
                      </option>
                    ) : null,
                  )}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold text-ink">Chapter</span>
            <input type="number" inputMode="numeric" min={1} max={150} value={chapter} placeholder="All" onChange={(e) => { setChapter(e.target.value); if (!e.target.value) setVerse(""); }} className={field} />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold text-ink">Verse</span>
            <input type="number" inputMode="numeric" min={1} max={176} value={verse} placeholder="All" disabled={!ch} onChange={(e) => setVerse(e.target.value)} className={`${field} disabled:opacity-50`} />
          </label>
        </form>
        <div className="mt-4">
          <p id={`${uid}-books`} className="text-base text-ink-soft">
            Books with indexed verses:
          </p>
          <ul aria-labelledby={`${uid}-books`} className="mt-1.5 flex flex-wrap gap-1.5">
            {counts.map((n, i) =>
              n ? (
                <li key={i}>
                  <button
                    type="button"
                    aria-pressed={i === book}
                    onClick={() => choose(i)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-[0.95rem] transition-colors ${i === book ? "border-accent bg-accent font-semibold text-on-accent" : "border-line bg-page text-ink hover:border-gold"}`}
                  >
                    {BIBLE_BOOKS[i].name} <span className="opacity-80">{n}</span>
                  </button>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </div>

      <div aria-live="polite" className="mt-4">
        <h3 className="type-h3 text-ink">{formatReference(ref)}</h3>
        {inBook.length === 0 ? (
          <p className="mt-2 max-w-3xl leading-relaxed text-ink">
            No objection answered here turns on a verse of {name} yet.{" "}
            <Link href={bookHrefs[book]} className={linkCls}>
              About the Book of {name}
            </Link>
          </p>
        ) : shown.length > 0 ? (
          <>
            <p className="mt-1 mb-3 text-base text-ink-soft">
              {shown.length} {shown.length === 1 ? "verse" : "verses"} with an objection answered{ch ? "" : `, in ${chapters.length === 1 ? "chapter" : "chapters"} ${chapters.join(", ")}`}.
            </p>
            <Rows rows={shown} />
          </>
        ) : (
          <>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink">
              No objection answered here turns on {formatReference(ref)}.{" "}
              {sameChapter.length > 0 ? `Elsewhere in ${name} ${ch}:` : `${name} has indexed verses in ${chapters.length === 1 ? "chapter" : "chapters"} `}
            </p>
            {sameChapter.length > 0 ? (
              <div className="mt-3">
                <Rows rows={sameChapter} />
              </div>
            ) : (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {chapters.map((c) => (
                  <li key={c}>
                    <button type="button" onClick={() => { setChapter(String(c)); setVerse(""); }} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-3.5 font-medium text-accent hover:border-gold">
                      {name} {c}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <noscript>
        {BIBLE_BOOKS.map((b, i) => {
          const these = parsed.filter((r) => r.spans[0]?.book === i);
          return these.length ? (
            <div key={b.name} className="mt-6">
              <h3 className="type-h3 mb-2 text-ink">{b.name}</h3>
              <Rows rows={these} />
            </div>
          ) : null;
        })}
      </noscript>
    </>
  );
}
