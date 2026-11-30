import type { Metadata } from "next";
import { Suspense } from "react";
import { Search, SearchFallback } from "@/components/search";
import { preload } from "react-dom";

export const metadata: Metadata = { title: "Search" };

// The page stays static: the index is built at build time and sent with the page.
// Only the search box reads the ?q= parameter, in the browser, inside a Suspense
// boundary, which is what keeps the rest of the page prerendered.
export default function SearchPage() {
  preload("/search-index.json", { as: "fetch", crossOrigin: "anonymous" });
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="type-h1 text-ink">Search</h1>
      <Suspense fallback={<SearchFallback />}>
        <Search />
      </Suspense>
    </div>
  );
}
