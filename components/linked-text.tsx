// Prose with inline links to pages of this site, written [text](/path#anchor) in the content (NE4A Salvation History).
// Only site-relative paths are linked; check:salvation-history verifies that every one resolves.

import Link from "next/link";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

export function LinkedText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="text-accent underline decoration-accent/45 decoration-1 underline-offset-[3px] hover:decoration-accent">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
