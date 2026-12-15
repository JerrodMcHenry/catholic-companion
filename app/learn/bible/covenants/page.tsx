import type { Metadata } from "next";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { CovenantExplorer } from "@/components/bible-explorer";
import { connectionsIn, covenantNote, covenants, people, readingNotes, refsOf } from "@/content/bible-explorer";
import { findBook } from "@/content/scripture";

export const metadata: Metadata = {
  title: "Bible Explorer: God's Covenants",
  description: "God's covenants in Scripture, one after another: Noah, Abraham, Sinai, David, the new covenant promised by the prophets, the New Covenant in Christ, and God with his people for ever.",
};

export default function CovenantExplorerPage() {
  const name = Object.fromEntries(people.map((p) => [p.id, p.name]));
  return (
    <ExplorerShell
      mode="covenants"
      intro={<p>Again and again God binds himself to his people by covenant: from Noah to the New Covenant in Christ, and the hope of God dwelling with his people for ever.</p>}
    >
      <CovenantExplorer
        covenants={covenants.map((c) => ({
          id: c.id,
          title: c.title,
          passage: c.passage,
          url: c.url,
          text: c.text,
          kind: c.kind,
          form: c.form,
          symbol: c.symbol,
          promise: c.promise,
          era: c.era,
          eraTitle: c.eraTitle,
          href: c.href,
          people: c.people.map((id) => ({ id, name: name[id] })),
          // The book that tells it, and Biblical Connections stops at the very passage.
          next: [
            ...refsOf(c.passage)
              .slice(0, 1)
              .map((r) => ({ href: `/learn/bible/books#${r.book}`, label: findBook(r.book)!.name, note: "The book that tells it", glyph: "book" })),
            ...connectionsIn({ at: refsOf(c.passage) }),
          ],
        }))}
      />
      <div className="mt-8 grid gap-4 @min-[52rem]:grid-cols-2">
        <section aria-labelledby="named-title" className="rounded-2xl border border-line bg-card px-5 py-4">
          <h2 id="named-title" className="font-semibold text-ink">
            The covenants Scripture names
          </h2>
          <p className="mt-1 leading-relaxed text-ink-soft">{covenantNote}</p>
        </section>
        <section aria-labelledby="israel-title" className="rounded-2xl border border-line bg-card px-5 py-4">
          <h2 id="israel-title" className="font-semibold text-ink">
            Fulfillment, not replacement
          </h2>
          <p className="mt-1 leading-relaxed text-ink-soft">
            {readingNotes.ownSetting.text} {readingNotes.israel.text}
          </p>
        </section>
      </div>
    </ExplorerShell>
  );
}
