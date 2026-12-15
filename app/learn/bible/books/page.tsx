import type { Metadata } from "next";
import Link from "next/link";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { BookExplorer } from "@/components/bible-explorer";
import { bookViews, shelves } from "@/content/bible-explorer";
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
          The Catholic Bible has 73 books: 46 in the Old Testament and 27 in the New. Choose one to see what it is about,
          when it was written, the part of the story it tells, and where to go next. The same introductions are listed in{" "}
          <Link href={SCRIPTURE_HREF} className="text-accent underline underline-offset-2 hover:decoration-2">
            Sacred Scripture
          </Link>
          .
        </p>
      }
    >
      <BookExplorer books={bookViews()} shelves={shelves} />
    </ExplorerShell>
  );
}
