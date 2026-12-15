import type { Metadata } from "next";
import Link from "next/link";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { StoryExplorer } from "@/components/bible-explorer";
import { eraViews, readingNotes, SH_HREF } from "@/content/bible-explorer";

export const metadata: Metadata = {
  title: "Bible Explorer: The Story of Salvation",
  description: "Explore the Bible interactively: the story of salvation in twelve eras with Christ at its center, the 73 books, biblical people, God's covenants, and connections from the Old Testament to the New.",
};

// The Bible Explorer's first mode (content/bible-explorer.ts): the twelve eras of Salvation History as a timeline.
export default function BibleExplorerPage() {
  return (
    <ExplorerShell
      mode="story"
      intro={
        <>
          <p>
            The Bible tells one story, from Creation to the new creation, and Jesus Christ stands at its center. Choose an
            era to see where it fits, who is in it, where to read it and how it points to Christ.
          </p>
          <p className="mt-2 text-base text-ink-soft">
            {readingNotes.setting.text} The full journey is in{" "}
            <Link href={SH_HREF} className="text-accent underline underline-offset-2 hover:decoration-2">
              Salvation History
            </Link>
            .
          </p>
        </>
      }
    >
      <StoryExplorer eras={eraViews()} />
    </ExplorerShell>
  );
}
