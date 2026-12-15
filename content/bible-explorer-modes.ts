// The Bible Explorer's five modes and their addresses (content/bible-explorer.ts). Kept apart from the explorer's data,
// which reads the topics, so that the bookmarks registry and search (content/index.ts) can list the modes without a cycle.
export const EXPLORER_HREF = "/learn/bible";
export const explorerModes = [
  { id: "story", href: EXPLORER_HREF, title: "Story of Salvation", short: "Twelve eras, from Creation to the new creation." },
  { id: "books", href: `${EXPLORER_HREF}/books`, title: "Books of the Bible", short: "All 73 books, on their shelves." },
  { id: "people", href: `${EXPLORER_HREF}/people`, title: "Biblical People", short: "Who's who across the story." },
  { id: "covenants", href: `${EXPLORER_HREF}/covenants`, title: "God's Covenants", short: "Noah to the New Covenant." },
  { id: "connections", href: `${EXPLORER_HREF}/connections`, title: "Biblical Connections", short: "Follow a belief from the Old Testament to the New." },
] as const;
export type ModeId = (typeof explorerModes)[number]["id"];
