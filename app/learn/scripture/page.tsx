import type { Metadata } from "next";
import { BackLink, CardLink, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { resourcesFor, topicsFor } from "@/content";
import { SH_HREF } from "@/content/salvation-history";
import { EXPLORER_HREF } from "@/content/bible-explorer";
import { bookHref, booksIn, groups, HOW_WE_GOT_HREF, overview, scriptureResources } from "@/content/scripture";

export const metadata: Metadata = { title: overview.title, description: overview.short };

// NE4B: Sacred Scripture under Learn. The 73 books in the order of Catholic Bibles, grouped as they are usually
// grouped, each linking to its introduction; How We Got the Bible (NE4C); general resources for the whole Bible.
export default function ScripturePage() {
  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/learn#understand" label="Learn" />
        <SaveButton kind="page" id="scripture" title={overview.title} />
      </div>
      <h1 className="type-h1 mt-4 text-ink">{overview.title}</h1>
      <div className="mt-3 space-y-3 leading-relaxed text-ink sm:text-lg">
        {overview.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        <li>
          <CardLink href={`${EXPLORER_HREF}/books`} eyebrow="Bible Explorer" title="Explore the books on their shelves" description="Browse all 73 books by section, see each one's place in the story of salvation, and move on to its people, covenants and connections." />
        </li>
        <li>
          <CardLink href={HOW_WE_GOT_HREF} eyebrow="Guide" title="How We Got the Bible" description="From the spoken word to the written page: inspiration, the canon, the Church Fathers, manuscripts, translations, and why Catholic, Protestant and Orthodox Bibles differ." />
        </li>
        <li>
          <CardLink href={SH_HREF} eyebrow="Learn" title="The Story of Salvation" description="The whole story the books tell, from Creation to the new creation, in twelve eras." />
        </li>
      </ul>

      <nav aria-label="The books of the Bible" className="mt-8 rounded-2xl border border-line bg-card px-5 py-4">
        <p className="font-semibold text-ink">Jump to</p>
        <ul className="mt-1 flex flex-wrap gap-x-5">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-flex min-h-11 items-center text-accent hover:underline">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {(["old", "new"] as const).map((t) => (
        <section key={t} aria-labelledby={`${t}-testament-title`} id={`${t}-testament`} className="mt-12 scroll-mt-6">
          <SectionTitle id={`${t}-testament-title`}>{t === "old" ? "The Old Testament: 46 books" : "The New Testament: 27 books"}</SectionTitle>
          <p className="-mt-2 leading-relaxed text-ink-soft">
            {t === "old"
              ? "Israel's Scriptures, which the Church receives as the word of God with a lasting value of their own (CCC 121–123). Seven of them, and parts of Esther and Daniel, are the deuterocanonical books, marked here."
              : "The writings of the apostolic generation: the Gospels, Acts, the letters and Revelation. Catholic, Orthodox and Protestant Bibles share the same 27 books."}
          </p>
          {groups
            .filter((g) => g.testament === t)
            .map((g) => (
              <section key={g.id} aria-labelledby={`${g.id}-title`} id={g.id} className="mt-8 scroll-mt-6">
                <h3 id={`${g.id}-title`} className="text-lg font-semibold text-ink">
                  {g.title}
                </h3>
                <p className="mt-1 mb-3 leading-relaxed text-ink-soft">{g.intro}</p>
                <ol className="space-y-3">
                  {booksIn(g.id).map((b) => (
                    <li key={b.slug}>
                      <CardLink href={bookHref(b)} eyebrow={b.deutero ? `Book ${b.number} · Deuterocanonical${b.deutero === "parts" ? " parts" : ""}` : `Book ${b.number}`} title={b.name} description={b.short} />
                    </li>
                  ))}
                </ol>
              </section>
            ))}
        </section>
      ))}

      <section aria-labelledby="whole-bible-title" id="the-whole-bible" className="mt-12 scroll-mt-6">
        <SectionTitle id="whole-bible-title">For the whole Bible</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">Catholic guides and courses that read the Bible as a whole.</p>
        <ResourceList resources={resourcesFor(scriptureResources)} />
      </section>

      <section aria-labelledby="related-title" className="mt-12">
        <SectionTitle id="related-title">Related questions in Catholic Companion</SectionTitle>
        <TopicList topics={topicsFor(["what-is-the-bible", "catholic-bible-books", "how-to-read-the-bible", "where-to-start-reading-the-bible", "understanding-the-four-gospels"])} />
      </section>

      <p className="mt-10 text-base leading-relaxed text-ink-soft">
        Draft. These introductions were prepared with AI-assisted research and have not yet been reviewed by qualified
        biblical scholars or theologians. For the Church&apos;s teaching, the Catechism and the documents cited are the
        authority.
      </p>
    </article>
  );
}
