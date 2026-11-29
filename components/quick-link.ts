// A quick link to a topic for the landing pages, checked at build time so a renamed slug fails the build
// instead of linking nowhere. Kept apart from components/cards.tsx because it reads the content library:
// cards.tsx is also used by client components (Search, Saved), which must not bundle the whole library.

import { getTopic } from "@/content";

export function quickLink(slug: string, label: string) {
  if (!getTopic(slug)) throw new Error(`Unknown topic: ${slug}`);
  return { href: `/topic/${slug}`, label };
}
