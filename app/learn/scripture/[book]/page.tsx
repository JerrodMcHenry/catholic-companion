import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, CardLink, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { LinkedText } from "@/components/linked-text";
import { SaveButton } from "@/components/save-button";
import { resourcesFor, topicsFor } from "@/content";
import { eraHref, publishedEras } from "@/content/salvation-history";
import { bookHref, books, findBook, groupOf, HOW_WE_GOT_HREF, SCRIPTURE_HREF } from "@/content/scripture";
import { bible } from "@/content/topics/refs";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/scripture/[book]">): Promise<Metadata> {
  const book = findBook((await params).book);
  return { title: book && `${book.name} · The Books of the Bible`, description: book?.short };
}

const navCard = "flex min-h-14 flex-col justify-center rounded-xl border border-line bg-card px-4 py-3";

// NE4B: one book of the Bible. The six parts of the introduction, places to begin reading, where the book stands in
// the Salvation History journey, and further learning.
const parts = [
  { key: "authorship", id: "who-wrote-it", title: "Who wrote it" },
  { key: "setting", id: "when-and-where", title: "When and where" },
  { key: "purpose", id: "for-whom-and-why", title: "For whom and why" },
  { key: "genre", id: "what-kind-of-book", title: "What kind of book it is" },
  { key: "story", id: "in-the-story-of-salvation", title: "In the story of salvation" },
  { key: "catholic", id: "in-catholic-faith-and-life", title: "In Catholic faith and life" },
] as const;

export default async function BookPage({ params }: PageProps<"/learn/scripture/[book]">) {
  const book = findBook((await params).book);
  if (!book) notFound();
  const group = groupOf(book);
  const prev = books[book.number - 2];
  const next = books[book.number];
  const eras = book.eras.map((e) => ({ ...e, era: publishedEras.find((x) => x.number === e.era)! }));
  const testament = book.testament === "old" ? "Old Testament" : "New Testament";

  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href={`${SCRIPTURE_HREF}#${group.id}`} label="The Books of the Bible" />
        <SaveButton kind="page" id={`scripture-${book.slug}`} title={`${book.name} (The Books of the Bible)`} />
      </div>
      <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        {testament} · {group.title} · Book {book.number} of 73
      </p>
      <h1 className="type-h1 mt-1 text-ink">{book.name}</h1>
      {book.alsoCalled && <p className="mt-2 text-base leading-snug text-ink-soft">Also called {book.alsoCalled.join("; ")}</p>}
      <p className="mt-4 leading-relaxed text-ink sm:text-lg">{book.short}</p>

      <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-2xl border border-line bg-card px-5 py-4 sm:grid-cols-3">
        <div>
          <dt className="text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">Author</dt>
          <dd className="mt-0.5 leading-snug text-ink">{book.glance.author}</dd>
        </div>
        <div>
          <dt className="text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">Written</dt>
          <dd className="mt-0.5 leading-snug text-ink">{book.glance.date}</dd>
        </div>
        <div>
          <dt className="text-[0.8125rem] font-semibold tracking-wide text-ink-soft uppercase">Kind of writing</dt>
          <dd className="mt-0.5 leading-snug text-ink">{book.glance.genre}</dd>
        </div>
      </dl>

      {book.deutero && (
        <p className="mt-4 rounded-xl border border-line bg-tint px-4 py-3 text-base leading-relaxed text-ink">
          {book.deutero === "book"
            ? `${book.name} is one of the deuterocanonical books: part of the Old Testament in Catholic and Orthodox Bibles, and usually called the Apocrypha by Protestants. `
            : `Parts of ${book.name} survive only in Greek. Catholic and Orthodox Bibles include them as deuterocanonical; most Protestant Bibles omit them or print them as Apocrypha. `}
          <Link href="/topic/catholic-bible-books" className="font-medium text-accent underline">
            Why Catholic Bibles have more books
          </Link>
        </p>
      )}

      {parts.map((p) => (
        <section key={p.id} aria-labelledby={`${p.id}-title`} id={p.id} className="mt-10 scroll-mt-6">
          <SectionTitle id={`${p.id}-title`}>{p.title}</SectionTitle>
          <div className="space-y-4 leading-relaxed text-ink">
            {book[p.key].map((text) => (
              <p key={text}>
                <LinkedText text={text} />
              </p>
            ))}
          </div>
          {p.key === "story" && eras.length > 0 && (
            <ul className="mt-5 space-y-3">
              {eras.map((e) => (
                <li key={`${e.era.slug}-${e.section ?? ""}`}>
                  <CardLink
                    href={`${eraHref(e.era)}${e.section ? `#${e.section}` : ""}`}
                    eyebrow={`The Story of Salvation · Era ${e.era.number}`}
                    title={e.section ? (e.era.sections.find((s) => s.id === e.section)?.title ?? e.era.title) : e.era.title}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section aria-labelledby="begin-title" id="where-to-begin" className="mt-10 scroll-mt-6">
        <SectionTitle id="begin-title">Where to begin reading</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">The passages open in the New American Bible on the website of the U.S. bishops.</p>
        <ul className="space-y-3">
          {book.keyPassages.map((k) => (
            <li key={k.ref}>
              <CardLink href={bible(`${book.usccb}/${k.chapter}`)} external title={k.ref} description={k.why} />
            </li>
          ))}
          <li>
            <CardLink
              href={bible(`${book.usccb}/0`)}
              external
              title={`The whole book of ${book.name}`}
              description={`The New American Bible's introduction to ${book.name}, then all ${book.chapters === 1 ? "of its one chapter" : `${book.chapters} chapters`}.`}
            />
          </li>
        </ul>
      </section>

      <section aria-labelledby="deeper-title" id="go-deeper" className="mt-10 scroll-mt-6">
        <SectionTitle id="deeper-title">Go deeper</SectionTitle>
        {book.topics.length > 0 && (
          <>
            <h3 className="mb-3 font-semibold text-ink">Questions in Catholic Companion</h3>
            <TopicList topics={topicsFor(book.topics)} />
          </>
        )}
        {book.resources.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 font-semibold text-ink">Further learning</h3>
            <ResourceList resources={resourcesFor(book.resources)} />
          </>
        )}
        <p className="mt-6 text-base leading-relaxed text-ink-soft">
          How the books were written, gathered and handed on:{" "}
          <a href={HOW_WE_GOT_HREF} className="font-medium text-accent underline">
            How We Got the Bible
          </a>
          .
        </p>
      </section>

      <nav aria-label="Books" className="mt-12 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <a href={bookHref(prev)} className={navCard}>
            <span className="text-sm text-ink-soft">‹ Previous book</span>
            <span className="font-medium text-accent">{prev.name}</span>
          </a>
        ) : (
          <a href={SCRIPTURE_HREF} className={navCard}>
            <span className="text-sm text-ink-soft">‹ All books</span>
            <span className="font-medium text-accent">The Books of the Bible</span>
          </a>
        )}
        {next ? (
          <a href={bookHref(next)} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">Next book ›</span>
            <span className="font-medium text-accent">{next.name}</span>
          </a>
        ) : (
          <a href={SCRIPTURE_HREF} className={`${navCard} sm:text-right`}>
            <span className="text-sm text-ink-soft">All books ›</span>
            <span className="font-medium text-accent">The Books of the Bible</span>
          </a>
        )}
      </nav>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. This introduction was prepared with AI-assisted research and has not yet been reviewed by qualified biblical
        scholars or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the authority.
      </p>
    </article>
  );
}
