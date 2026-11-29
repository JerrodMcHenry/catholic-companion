import type { Metadata } from "next";
import { CardLink } from "@/components/cards";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="type-h1 text-ink">Page not found</h1>
      <p className="mt-3 leading-relaxed text-ink-soft">We couldn&apos;t find that page. Try one of these instead.</p>
      <ul className="mt-6 space-y-3">
        <li>
          <CardLink href="/" title="Home" />
        </li>
        <li>
          <CardLink href="/explore" title="Discover the Faith" />
        </li>
        <li>
          <CardLink href="/live" title="Live the Catholic Faith" />
        </li>
        <li>
          <CardLink href="/category/spiritual-warfare" title="Spiritual Warfare" />
        </li>
      </ul>
    </div>
  );
}
