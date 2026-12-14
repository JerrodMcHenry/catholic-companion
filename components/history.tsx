// NE4D–NE4E: small pieces shared by The History of Christ's Church and Catholic Beliefs Through History.
import { CardLink } from "@/components/cards";
import { LinkedText } from "@/components/linked-text";
import { lessonSequence } from "@/content/studies";

export function Paragraphs({ items, className = "space-y-4" }: { items: string[]; className?: string }) {
  return (
    <div className={`${className} leading-relaxed text-ink`}>
      {items.map((p) => (
        <p key={p}>
          <LinkedText text={p} />
        </p>
      ))}
    </div>
  );
}

/** Advanced Catholic Studies lessons, given as their paths (/learn/studies/subject/lesson). */
export function studiesFor(paths: string[]) {
  return paths.map((path) => {
    const entry = lessonSequence.find((e) => `/learn/studies/${e.subject.slug}/${e.lesson.slug}` === path);
    if (!entry) throw new Error(`Content error: no published Advanced Studies lesson at ${path}`);
    return { path, entry };
  });
}

export function StudiesList({ paths }: { paths: string[] }) {
  return (
    <ul className="space-y-3">
      {studiesFor(paths).map(({ path, entry }) => (
        <li key={path}>
          <CardLink href={path} eyebrow={`Advanced Catholic Studies · ${entry.subject.title}`} title={entry.lesson.title} />
        </li>
      ))}
    </ul>
  );
}

/** A small label naming what kind of section or claim follows ("A difficult chapter", "Doctrinal development"). */
export function KindLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-tint px-2.5 py-0.5 text-[0.8125rem] font-semibold leading-snug text-ink">
      {children}
    </span>
  );
}
