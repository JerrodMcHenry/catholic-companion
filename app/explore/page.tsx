import type { Metadata } from "next";
import LearnPage from "../learn/page";

// /explore (Discover until NE1, 2026-12-11) is kept as a lightweight compatibility alias: it renders Learn the Faith,
// so existing links, bookmarks and its anchors (#start, #understand, #questions, #deeper) keep working without
// relying on a hosting-specific redirect. The navigation marks it as Learn. It asks search engines not to index it, so /learn is the copy they list.
export const metadata: Metadata = {
  title: "Learn the Faith",
  description: "Learn what the Catholic Church teaches and why.",
  robots: { index: false, follow: true },
};

export default LearnPage;
