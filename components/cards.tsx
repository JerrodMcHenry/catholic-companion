// The small set of building blocks every page shares.

import Link from "next/link";
import { SaveButton } from "@/components/save-button";
import { saveRow, saveRowMain } from "@/components/save-row";
import { mediaLine, mediaReviewLabel, momentOccurs, momentResponse, profileLine, resourceLabel, type AtMass, type Resource, type Topic } from "@/content/types";

const card =
  "flex min-h-14 items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-gold hover:bg-tint sm:gap-4 sm:px-5";

const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

type CardLinkProps = {
  href: string;
  title: string;
  description?: string;
  eyebrow?: string; // Small label above the title: what kind of thing this is.
  external?: boolean; // External links open in a new tab so the reader keeps their place.
  icon?: React.ReactNode; // Optional line-icon paths (24×24), drawn in the accent color before the title.
  meta?: string; // Small print under the description: level, perspective, review status (Advanced Catholic Studies).
  lang?: string; // The title's language when not English (Phase 3: the Spanish Mass guide).
};

// A link drawn as a card. Used for topics, categories, resources, and search results.
export function CardLink({ href, title, description, eyebrow, external, icon: glyph, meta, lang }: CardLinkProps) {
  const body = (
    <>
      {glyph && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
          <svg {...icon} strokeWidth={1.7} className="size-6">
            {glyph}
          </svg>
        </span>
      )}
      <span className="flex-1">
        {eyebrow && (
          <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{eyebrow}</span>
        )}
        <span lang={lang} className="block font-medium text-ink">{title}</span>
        {description && <span className="mt-0.5 block text-base leading-snug text-ink-soft">{description}</span>}
        {meta && <span className="mt-1.5 block text-[0.9375rem] leading-snug text-ink-soft">{meta}</span>}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </span>
      {external ? (
        <svg {...icon} className="size-5 shrink-0 text-gold-ink">
          <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
      ) : (
        <svg {...icon} className="size-5 shrink-0 text-gold-ink">
          <path d="m9 6 6 6-6 6" />
        </svg>
      )}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={card}>
      {body}
    </a>
  ) : (
    <Link href={href} className={card}>
      {body}
    </Link>
  );
}

// eyebrows: an optional label above a topic's question, by slug (the Sacraments page names Holy Orders this way).
export function TopicList({ topics, eyebrows }: { topics: Topic[]; eyebrows?: Record<string, string> }) {
  return (
    <ul className="space-y-3">
      {topics.map((topic) => (
        <li key={topic.slug}>
          <CardLink href={`/topic/${topic.slug}`} title={topic.question} eyebrow={eyebrows?.[topic.slug] ?? (topic.profile && profileLine(topic.profile))} />
        </li>
      ))}
    </ul>
  );
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="space-y-3">
      {resources.map((r) => (
        <li key={r.id} className={saveRow}>
          <div className={saveRowMain}>
            <CardLink
              href={r.url}
              external
              eyebrow={resourceLabel(r)}
              title={r.title}
              description={r.note}
              meta={mediaLine(r)}
            />
          </div>
          <SaveButton kind="resource" id={r.id} title={r.title} compact />
        </li>
      ))}
    </ul>
  );
}

// Watch & Learn: videos and audio, with who presents them, where they are published, how long they run,
// and how much of their content has been reviewed. Links go to the original recording; nothing is embedded.
// compact: inside a narrow panel (the homepage answers), the decorative play icon is hidden on phones to give the text room.
/** A recording, recognizable at a glance (2026-12-15): a drawn tile in the proportions of a video still, with the kind
 *  (video or audio) and its length shown once; then who presents it and for whom, the title, an optional note, how
 *  deep it goes and how much of it has been reviewed. Publisher thumbnails are not copied or loaded from other sites
 *  (their reuse is not documented, and loading them would send readers' requests elsewhere), so the tile is drawn here
 *  and never stands for a particular recording. The link opens the publisher's own page; nothing is embedded. */
// The text needs at least 3rem beside the thumbnail; with enlarged text in a narrow column the text wraps below it
// instead of overflowing the card (final stabilization: /start at 768px with 200% text).
export function MediaCard({ resource: r, note = true, compact = false, reserveCorner = false }: { resource: Resource; note?: boolean; compact?: boolean; reserveCorner?: boolean }) {
  const audio = r.type === "podcast";
  const kind = audio ? "Audio" : "Video";
  const byline = [r.presenter, r.source !== r.presenter && r.source].filter(Boolean).join(" · ");
  return (
    <a href={r.url} target="_blank" rel="noopener noreferrer" className={`group flex h-full flex-wrap items-start gap-3 rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint sm:gap-4 ${reserveCorner ? "pr-16" : ""}`}>
      <span
        aria-hidden="true"
        className={`relative grid aspect-video max-w-full shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-gradient-to-br from-well to-tint text-accent ${compact ? "w-24" : "w-28 sm:w-40"}`}
      >
        <span className={`grid place-items-center rounded-full bg-accent text-on-accent shadow-sm transition-transform group-hover:scale-105 motion-reduce:transition-none ${compact ? "size-8" : "size-9 sm:size-11"}`}>
          <svg {...icon} strokeWidth={1.8} className={compact ? "size-4" : "size-4 sm:size-5"}>
            {audio ? <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zm16 0h-3v5h2a1 1 0 0 0 1-1z" /> : <path d="m9 7 9 5-9 5z" fill="currentColor" />}
          </svg>
        </span>
        <span className="absolute top-1.5 left-1.5 rounded bg-card/90 px-1.5 text-[0.6875rem] font-semibold tracking-wide text-gold-ink uppercase">{kind}</span>
        {r.duration && <span className="absolute right-1.5 bottom-1.5 rounded bg-ink/80 px-1.5 text-[0.75rem] font-semibold text-page">{r.duration}</span>}
      </span>
      <span className="min-w-0 flex-[1_1_3rem] [overflow-wrap:anywhere]">
        <span className="sr-only">{[kind, r.duration].filter(Boolean).join(", ")}: </span>
        {byline && <span className="block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">{byline}</span>}
        <span className="mt-0.5 block leading-snug font-semibold text-ink group-hover:text-accent group-hover:underline">{r.title}</span>
        {note && r.note && !compact && <span className="mt-1 block text-base leading-snug text-ink-soft">{r.note}</span>}
        {mediaLine(r) && <span className="mt-1 block text-[0.9375rem] leading-snug text-ink-soft">{mediaLine(r)}</span>}
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  );
}

/** inlineSave (Pray, 2026-12-18): the bookmark sits inside the card's corner instead of in a full-height column beside
 *  it. The button is a sibling of the card's link (never inside it), placed over the card's reserved corner. */
export function MediaList({ resources, compact = false, grid = false, inlineSave = false }: { resources: Resource[]; compact?: boolean; grid?: boolean; inlineSave?: boolean }) {
  return (
    <ul className={grid ? "grid gap-3 md:grid-cols-2" : "space-y-3"}>
      {resources.map((r) => (
        <li key={r.id} data-media-kind={r.type === "podcast" ? "Audio" : "Video"} className={inlineSave ? "relative min-w-0" : "flex min-w-0 items-stretch gap-2"}>
          <div className="min-w-0 flex-1">
            <MediaCard resource={r} compact={compact} note={!grid} reserveCorner={inlineSave} />
          </div>
          {inlineSave ? (
            <div className="absolute top-2 right-2"><SaveButton kind="resource" id={r.id} title={r.title} compact /></div>
          ) : (
            <SaveButton kind="resource" id={r.id} title={r.title} compact />
          )}
        </li>
      ))}
    </ul>
  );
}

// A guided recording offered two ways (F3C): watch the video or listen to the audio of the same recording, in one
// compact card. Both are links to the publisher's own pages (nothing is embedded or played here). The label says what
// was verified (the source) and what was not (the content).
export function GuidedRecording({ watch, listen, label }: { watch: Resource; listen?: Resource; label: string }) {
  const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-page px-4 font-medium text-accent transition-colors hover:border-gold";
  return (
    // Pray (2026-12-18): the bookmark in the card's corner, not a full-height column beside it.
    <div className="relative rounded-xl border border-line bg-card px-4 py-3">
      <div className="absolute top-2 right-2"><SaveButton kind="resource" id={watch.id} title={watch.title} compact /></div>
      <div className="pr-14">
        <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
          {[watch.presenter, watch.source, watch.duration].filter(Boolean).join(" · ")}
        </span>
        <span className="block font-medium text-ink">{label}</span>
      </div>
      <ul className="mt-2 flex flex-wrap gap-2">
        <li>
          <a href={watch.url} target="_blank" rel="noopener noreferrer" className={pill}>
            <svg {...icon} strokeWidth={1.8} className="size-5"><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5.5 3.5-5.5 3.5z" /></svg>
            Watch<span className="sr-only">: {watch.title}, video (opens in a new tab)</span>
          </a>
        </li>
        {listen && (
          <li>
            <a href={listen.url} target="_blank" rel="noopener noreferrer" className={pill}>
              <svg {...icon} strokeWidth={1.8} className="size-5"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zm16 0h-3v6h2a1 1 0 0 0 1-1z" /></svg>
              Listen<span className="sr-only">: {listen.title}, audio (opens in a new tab)</span>
            </a>
          </li>
        )}
      </ul>
      <span className="mt-2 block text-base text-ink-soft">
        Source verified: published by {watch.source}. {watch.review ? mediaReviewLabel[watch.review] : ""}
      </span>
    </div>
  );
}

// A printable guide (such as the Mass responses): a prominent card with a document icon, the format and page count,
// the publisher, a short purpose, and a clear "Open PDF guide" action. It links to the publisher's own file.
export function PdfGuide({ resource: r, compact = false }: { resource: Resource; compact?: boolean }) {
  const meta = [r.format, r.pages && `${r.pages} ${r.pages === 1 ? "page" : "pages"}`, r.source].filter(Boolean).join(" · ");
  // compact (The Holy Mass, Phase 3, 2026-12-19): one row in the same feature colours, for a page that offers several
  // guides among other links; the title, format, pages, publisher and bookmark stay, the purpose note is left to the
  // page around it.
  if (compact)
    return (
      <div className={saveRow}>
        <a href={r.url} target="_blank" rel="noopener noreferrer" className={`${saveRowMain} flex min-h-14 items-center gap-3 rounded-xl border border-feature-line bg-feature px-4 py-2.5 transition-colors hover:bg-feature-well`}>
          <svg {...icon} strokeWidth={1.7} className="size-6 shrink-0 text-feature-ink">
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h6" />
          </svg>
          <span className="min-w-0 flex-1">
            <span lang={r.lang} className="block leading-snug font-semibold text-ink">{r.title}</span>
            <span className="block text-[0.875rem] leading-snug text-ink-soft">{meta}</span>
            <span className="sr-only">(opens the PDF in a new tab)</span>
          </span>
          <svg {...icon} className="size-5 shrink-0 text-feature-ink">
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
        </a>
        <SaveButton kind="resource" id={r.id} title={r.title} compact />
      </div>
    );
  return (
    // Reflow (2026-12-12): one row from 640px only while it has room at the current text size (28rem, which follows
    // enlarged text); otherwise stacked, as on phones.
    <div className={`@container ${saveRow}`}>
      <a href={r.url} target="_blank" rel="noopener noreferrer" className={`${saveRowMain} flex flex-col gap-3 rounded-2xl border border-feature-line bg-feature p-4 transition-colors hover:bg-feature-well sm:gap-4 sm:p-5 sm:@min-[28rem]:flex-row sm:@min-[28rem]:items-center`}>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-feature-well text-feature-ink">
          <svg {...icon} strokeWidth={1.7} className="size-7">
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h6" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="mb-1 block text-[0.8125rem] font-semibold tracking-wide text-feature-ink uppercase">
            {[r.format, r.pages && `${r.pages} ${r.pages === 1 ? "page" : "pages"}`, r.source].filter(Boolean).join(" · ")}
          </span>
          <span lang={r.lang} className="block text-lg leading-snug font-semibold text-ink">{r.title}</span>
          {r.note && <span className="mt-1 block text-base leading-snug text-ink-soft">{r.note}</span>}
        </span>
        <span className="inline-flex min-h-11 max-w-full shrink-0 items-center gap-2 self-start rounded-full bg-accent px-4 font-medium text-on-accent sm:@min-[28rem]:self-center">
          Open PDF guide
          <svg {...icon} className="size-4">
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
          <span className="sr-only">(opens the PDF in a new tab)</span>
        </span>
      </a>
      <SaveButton kind="resource" id={r.id} title={r.title} compact />
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 font-medium text-accent hover:underline"
    >
      <svg {...icon} className="size-5">
        <path d="m15 6-6 6 6 6" />
      </svg>
      {label}
    </Link>
  );
}

// Section heading used inside pages.
/** Pray (2026-12-18): a quiet link back to a long page's list of sections (a nav with id="sections"), at the end of
 *  each section, so no one has to scroll back up through prayers to move on. */
export function ToSections() {
  return (
    <p className="mt-4">
      <a href="#sections" className="inline-flex min-h-11 items-center gap-1 text-base text-ink-soft underline decoration-line underline-offset-4 hover:text-accent">
        <svg {...icon} className="size-4"><path d="m6 15 6-6 6 6" /></svg>
        Back to sections
      </a>
    </p>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="type-h2 mb-4 scroll-mt-6 text-ink">
      {children}
    </h2>
  );
}

type GuideCardProps = {
  href: string;
  title: string;
  description?: string;
  icon: React.ReactNode; // Line-icon paths (24×24).
  links?: { href: string; label: string; strong?: boolean }[]; // A few direct links to the most-needed topics in this area.
  feature?: boolean; // Soft-yellow Spiritual Warfare styling.
  level?: 2 | 3 | 4;
  // Learn (2026-12-14): content sits at the top and the card is only as tall as its content, with tighter padding.
  // Touch targets stay at least 44px. Other pages keep the original card.
  compact?: boolean;
  headingId?: string; // Pray (2026-12-18): keeps an older section anchor on the card's own heading.
};

// A destination card for the landing pages: an icon, a title and short description that link to the area,
// and optional quick links below it so the most-needed topics are one step away.
export function GuideCard({ href, title, description, icon: glyph, links, feature, level = 3, compact = false, headingId }: GuideCardProps) {
  const Heading = `h${level}` as const;
  return (
    <div className={`flex flex-col rounded-2xl border ${compact ? "" : "h-full"} ${feature ? "border-feature-line bg-feature" : "border-line bg-card"}`}>
      <Link
        href={href}
        className={`flex gap-3 transition-colors sm:gap-4 ${compact ? "min-h-11 items-start px-4 py-3" : "flex-1 items-center p-4"} ${links?.length ? "rounded-t-2xl" : "rounded-2xl"} ${
          feature ? "hover:bg-feature-well" : "hover:bg-tint"
        }`}
      >
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${feature ? "bg-feature-well text-feature-ink" : "bg-well text-accent"}`}
        >
          <svg {...icon} strokeWidth={1.7} className="size-6">
            {glyph}
          </svg>
        </span>
        <div className="min-w-0 flex-1 wrap-anywhere">
          <Heading id={headingId} className="scroll-mt-6 text-lg leading-snug font-semibold text-ink">{title}</Heading>
          {description && <p className="mt-0.5 text-base leading-snug text-ink-soft">{description}</p>}
        </div>
        <svg {...icon} className={`size-5 shrink-0 ${compact ? "mt-0.5" : ""} ${feature ? "text-feature-ink" : "text-gold-ink"}`}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      </Link>
      {links && links.length > 0 && (
        <ul className={`flex flex-wrap gap-2 border-t px-4 ${compact ? "py-3" : "pt-3 pb-4"} ${feature ? "border-feature-line" : "border-line"}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`inline-flex min-h-11 items-center rounded-full border bg-page px-3.5 text-base transition-colors ${
                  l.strong ? "gap-1.5 border-accent font-semibold text-accent hover:bg-tint" : feature ? "border-feature-line font-medium text-accent hover:border-accent" : "border-line font-medium text-accent hover:border-gold"
                }`}
              >
                {l.label}
                {l.strong && (
                  <svg {...icon} className="size-4 shrink-0">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** A short list of links as rows: a compact alternative to a stack of cards. Shared since The Holy Mass Phase 3
 *  (2026-12-19), first written for Live's "Pray about this" and "Continue growing" (2026-12-18). An optional note
 *  sits under the label; external links open in a new tab; lang marks a title in another language. */
export function LinkRows({ links }: { links: { href: string; label: string; note?: string; external?: boolean; lang?: string }[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {links.map((l) => {
        const body = (
          <>
            <span className="flex-1">
              <span lang={l.lang} className="block">{l.label}</span>
              {l.note && <span className="block text-base leading-snug text-ink-soft">{l.note}</span>}
              {l.external && <span className="sr-only"> (opens in a new tab)</span>}
            </span>
            <svg {...icon} className="size-5 shrink-0 text-gold-ink">
              {l.external ? <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /> : <path d="m9 6 6 6-6 6" />}
            </svg>
          </>
        );
        const row = "flex min-h-12 items-center gap-3 py-2 text-ink transition-colors hover:text-accent";
        return (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={row}>{body}</a>
            ) : (
              <Link href={l.href} className={row}>{body}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A part of the Mass at a glance, from its `atMass` data (The Holy Mass, Phase 3, 2026-12-19): what to do (posture
 *  or gesture, with its qualifications), what the people do, when it happens and the response. One function for the
 *  guided Order on /mass and the "At this moment" strip on each part's page, so the two can never disagree. Words,
 *  never colour or icons alone. `when`: "always" shows when the moment happens even at every Mass, with its
 *  variations (the strip); "varies" only for moments not at every Mass (the guided Order, which keeps the variations
 *  under "Why it matters"). */
export function MomentFacts({ moment: m, when = "varies" }: { moment: AtMass; when?: "always" | "varies" }) {
  const showWhen = when === "always" || m.occurs !== "every";
  const whenText = when === "always" ? [momentOccurs[m.occurs], m.occursNote].filter(Boolean).join(". ") : (m.occursNote ?? momentOccurs[m.occurs]);
  return (
    <dl className="space-y-2 text-base leading-snug">
      <div>
        <dt className="inline font-semibold text-ink">{m.postureBasis === "gesture" ? "Gesture: " : "Posture: "}</dt>
        <dd className="inline text-ink">
          {m.postureBasis === "gesture" ? m.posture.replace(/^Gesture: /, "") : m.posture}
          {m.postureNote && <span className="text-ink-soft">. {m.postureNote}</span>}
        </dd>
      </div>
      <div>
        <dt className="inline font-semibold text-ink">You: </dt>
        <dd className="inline text-ink">{m.people}</dd>
      </div>
      {showWhen && (
        <div>
          <dt className="inline font-semibold text-ink">When: </dt>
          <dd className="inline text-ink">{whenText}</dd>
        </div>
      )}
      <div>
        <dt className="inline font-semibold text-ink">Response: </dt>
        <dd className="inline text-ink">
          {momentResponse[m.response]}
          {m.responseNote && <span className="text-ink-soft"> ({m.responseNote.replace(/\.$/, "")})</span>}
        </dd>
      </div>
    </dl>
  );
}
