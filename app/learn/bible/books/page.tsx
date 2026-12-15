import type { Metadata } from "next";
import Link from "next/link";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { BookExplorer } from "@/components/bible-explorer";
import { bookViews, HOW_WE_GOT_HREF, shelves } from "@/content/bible-explorer";
import { SCRIPTURE_HREF } from "@/content/scripture";

export const metadata: Metadata = {
  title: "Bible Explorer: Books of the Bible",
  description: "All 73 books of the Catholic Bible on their shelves: what each is about, who wrote it and when, what it tells, and what Catholics believe from it.",
};

export default function BookExplorerPage() {
  return (
    <ExplorerShell
      mode="books"
      intro={
        <p>
          The Catholic Bible&apos;s 73 books on their shelves. Choose one to see what it is about, when it was written and
          the part of the story it tells. The same introductions are listed in{" "}
          <Link href={SCRIPTURE_HREF} className="text-accent underline underline-offset-2 hover:decoration-2">
            Sacred Scripture
          </Link>
          .
        </p>
      }
    >
      <BookExplorer books={bookViews()} shelves={shelves} howWeGot={HOW_WE_GOT_HREF} />
    </ExplorerShell>
  );
}
