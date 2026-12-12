// The resources of one Advanced Catholic Studies lesson, as a resource card list (CardLink and SaveButton, as in
// ResourceList) with what to read or watch, why, its level and perspective, and for books, library and free-edition
// links. Server component; content comes from content/curriculum/ and the shared registry.

import { CardLink } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { saveRow, saveRowMain } from "@/components/save-row";
import { resourcesFor } from "@/content";
import type { LessonResource } from "@/content/studies";
import { levelLabel, mediaReviewLabel, perspectiveLabel, resourceLabel, rightsLabel, type Resource } from "@/content/types";

const verb: Partial<Record<Resource["type"], string>> = { video: "Watch", podcast: "Listen", course: "Course", directory: "Use" };

const extraLink = "inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-2";

export function LessonResources({ items }: { items: LessonResource[] }) {
  const found = resourcesFor(items.map((i) => i.id));
  return (
    <ul className="space-y-3">
      {items.map((item, i) => {
        const r = found[i];
        const description = [item.section && `${verb[r.type] ?? "Read"}: ${item.section}.`, item.why ?? r.note].filter(Boolean).join(" ");
        const meta = [
          r.level && levelLabel[r.level],
          r.perspective && perspectiveLabel[r.perspective],
          r.rights && r.rights !== "commercial" && rightsLabel[r.rights],
          r.edition,
          r.duration,
          // A recording whose transcript section was read for this lesson says so, instead of "content not yet reviewed".
          item.reviewed === "sections" && r.review === "supplementary" ? "Relevant transcript section reviewed" : r.review && mediaReviewLabel[r.review],
          item.reviewed === "sections" && r.review !== "supplementary" && "Relevant section reviewed",
        ]
          .filter(Boolean)
          .join(" · ");
        return (
          <li key={item.id}>
            <div className={saveRow}>
              <div className={saveRowMain}>
                <CardLink
                  href={r.url}
                  external
                  eyebrow={`${item.alt ? "Or instead · " : ""}${resourceLabel(r)}`}
                  title={r.title}
                  description={description}
                  meta={meta}
                />
              </div>
              <SaveButton kind="resource" id={r.id} title={r.title} compact />
            </div>
            {(r.worldcat || r.freeEdition) && (
              <p className="mt-1 flex flex-wrap gap-x-5 px-4 text-base">
                {r.freeEdition && (
                  <a href={r.freeEdition} target="_blank" rel="noopener noreferrer" className={extraLink}>
                    Free edition<span className="sr-only"> of {r.title} (opens in a new tab)</span>
                  </a>
                )}
                {r.worldcat && (
                  <a href={r.worldcat} target="_blank" rel="noopener noreferrer" className={extraLink}>
                    Find in a library<span className="sr-only">: {r.title}, on WorldCat (opens in a new tab)</span>
                  </a>
                )}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
