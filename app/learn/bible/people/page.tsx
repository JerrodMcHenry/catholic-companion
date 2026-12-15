import type { Metadata } from "next";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { PeopleExplorer, type FamilyView, type RelationView } from "@/components/bible-explorer";
import type { Edge } from "@/components/explorer-ui";
import { connectionsNaming, covenants, entryOf, eraMarks, families, individuals, passageUrl, people, relations, relationsOf, type Relation } from "@/content/bible-explorer";
import { books } from "@/content/scripture";
import { publishedEras } from "@/content/salvation-history";
import type { NextStep } from "@/content/bible-explorer";

export const metadata: Metadata = {
  title: "Bible Explorer: Biblical People",
  description: "The people of the Bible, era by era: their families and relationships as Scripture states them, where they appear in the story, and the books that tell of them.",
};

const entryName = Object.fromEntries(people.map((p) => [p.id, p.name.replace(/ \(.*\)$/, "")]));
/** A diagram member's own name: one member of a group entry ("Leah"), or the entry's name. */
const name = (id: string) => individuals[id]?.name ?? entryName[id];
const list = (names: string[]) => (names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
/** The label written on a line that is not parent, spouse, sibling or disciple ("Uncle", "Covenant friends"). */
const plural = (role: string) => (role.endsWith("woman") ? role.replace(/woman$/, "women") : `${role}s`);
const label = (r: Relation) => (r.type !== "other" ? undefined : r.roles![0] === r.roles![1] ? plural(r.roles![0]) : r.roles![0]);
/** One relationship in words, for the text beside each diagram. */
function sentence(r: Relation) {
  const [a, b] = [name(r.from), name(r.to)];
  const base =
    r.type === "parent"
      ? `${a}, parent of ${b}`
      : r.type === "spouse"
        ? `${a} married ${b}`
        : r.type === "sibling"
          ? `${a} and ${b}, siblings`
          : r.type === "disciple"
            ? `${b}, disciple of ${a}`
            : `${a}, ${r.roles![0].toLowerCase()} of ${b}`;
  return r.note ? `${base}: ${r.note}` : base;
}

export default function PeopleExplorerPage() {
  const familyViews: FamilyView[] = families.map((f) => {
    const drawn = new Set(f.rows.flat().map((x) => x.id));
    const told = new Set([...drawn, ...(f.also ?? [])]);
    const these = relations.filter((r) => told.has(r.from) && told.has(r.to));
    const parentsOf = (id: string) => these.filter((r) => r.type === "parent" && r.to === id && drawn.has(r.from)).map((r) => r.from);
    // Siblings who stand under the same parents are already joined by those parents' line, so theirs is told in words only.
    const shown = these.filter((r) => drawn.has(r.from) && drawn.has(r.to) && !(r.type === "sibling" && parentsOf(r.from).some((p) => parentsOf(r.to).includes(p))));
    const sub = (id: string) => {
      const parents = parentsOf(id).map(name);
      if (parents.length) return `Child of ${list(parents)}`;
      const teacher = these.find((r) => r.type === "disciple" && r.to === id);
      return teacher ? `Disciple of ${name(teacher.from)}` : "";
    };
    const edges: Edge[] = shown.map((r) => ({ from: r.from, to: r.to, style: r.type, ...(label(r) ? { label: label(r) } : {}) }));
    return {
      id: f.id,
      title: f.title,
      summary: f.summary,
      lead: f.lead,
      width: Math.max(...f.rows.flat().map((x) => x.at)) + 1,
      rows: f.rows.map((row) => row.map((x) => ({ id: x.id, entry: entryOf(x.id), name: name(x.id), at: x.at, sub: x.sub ?? sub(x.id) }))),
      edges,
      also: (f.also ?? []).map((id) => ({ entry: entryOf(id), name: name(id) })),
      lines: these.map((r) => ({ text: sentence(r), ref: r.ref, url: passageUrl(r.ref), basis: r.basis ?? "scripture" })),
    };
  });
  const relationViews: Record<string, RelationView[]> = {};
  for (const p of people) {
    const rs = relationsOf(p.id);
    if (rs.length) relationViews[p.id] = rs;
  }
  const covenantsOf: Record<string, { title: string; href: string; symbol: string }[]> = {};
  for (const c of covenants) for (const id of c.people) (covenantsOf[id] ??= []).push({ title: c.title, href: `/learn/bible/covenants#${c.id}`, symbol: c.symbol });
  // Next steps for each person: where they stand in the story, then Biblical Connections stops that name them, then
  // their covenant or their first book: at most three, each from a relationship the content already states.
  const nextOf: Record<string, NextStep[]> = {};
  for (const p of people) {
    const first = p.mentions[0];
    const steps: NextStep[] = [
      { href: `/learn/bible#era-${first.era}`, label: `Era ${first.era}: ${first.eraTitle}`, note: "Where they stand in the Story of Salvation", glyph: eraMarks[first.era].symbol },
    ];
    if (p.id === "jesus-christ")
      steps.push({ href: "/learn/bible/connections#jesus", label: "Jesus Christ in Biblical Connections", note: "The King promised to David, and the Son who shares God's own name", glyph: "link" });
    steps.push(...connectionsNaming(p.id));
    for (const c of covenantsOf[p.id] ?? []) steps.push({ href: c.href, label: c.title, note: "A covenant they are part of", glyph: c.symbol });
    if (p.books[0]) steps.push({ href: `/learn/bible/books#${p.books[0]}`, label: books.find((b) => b.slug === p.books[0])!.name, note: "A book that tells of them", glyph: "book" });
    nextOf[p.id] = steps.slice(0, 3);
  }
  return (
    <ExplorerShell mode="people" intro={<p>The people of the Bible&apos;s story, from Adam and Eve to the apostles. Start with a family, or find anyone by name or era.</p>}>
      <PeopleExplorer
        people={people}
        eras={publishedEras.map((e) => ({ number: e.number, title: e.title, short: eraMarks[e.number].short, symbol: eraMarks[e.number].symbol }))}
        bookNames={Object.fromEntries(books.map((b) => [b.slug, b.name]))}
        relations={relationViews}
        families={familyViews}
        covenantsOf={covenantsOf}
        nextOf={nextOf}
      />
    </ExplorerShell>
  );
}
