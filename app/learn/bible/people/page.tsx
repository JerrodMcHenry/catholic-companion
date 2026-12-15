import type { Metadata } from "next";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { PeopleExplorer } from "@/components/bible-explorer";
import { people } from "@/content/bible-explorer";
import { books } from "@/content/scripture";
import { publishedEras } from "@/content/salvation-history";

export const metadata: Metadata = {
  title: "Bible Explorer: Biblical People",
  description: "The people of the Bible, era by era: who they were, where they appear in the story, and the books that tell of them.",
};

export default function PeopleExplorerPage() {
  return (
    <ExplorerShell
      mode="people"
      intro={
        <p>
          The people the Bible&apos;s story names, from Adam and Eve to the apostles, each in their era. Show one era or one
          Testament, or find a name, and choose a person to see their place in the story.
        </p>
      }
    >
      <PeopleExplorer people={people} eras={publishedEras.map((e) => ({ number: e.number, title: e.title }))} bookNames={Object.fromEntries(books.map((b) => [b.slug, b.name]))} />
    </ExplorerShell>
  );
}
