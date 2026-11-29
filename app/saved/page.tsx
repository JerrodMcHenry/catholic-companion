import type { Metadata } from "next";
import { SavedList } from "@/components/saved-list";
import { savableItems } from "@/content";

export const metadata: Metadata = { title: "Saved" };

// Static page: the lookup of savable items is built at build time; which ones are
// saved is read from this browser by the list.
export default function SavedPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 tabIndex={-1} className="type-h1 text-ink focus:outline-none">
        Saved
      </h1>
      <p className="mt-3 leading-relaxed text-ink-soft">Topics, lessons, traditions, and resources you have saved.</p>
      <SavedList items={savableItems()} />
    </div>
  );
}
