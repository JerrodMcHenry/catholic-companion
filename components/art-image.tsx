// The image and caption of a work of art (2026-12-15), without the registry, so client components (Today, the
// Explorers) can show art passed to them without loading every record. components/artwork.tsx looks works up by id.

import Link from "next/link";
import type { Artwork } from "@/content/art-types";

export type ArtCrop = "wide" | "banner" | "square" | "portrait";
const cropClass: Record<ArtCrop, string> = {
  wide: "aspect-video",
  banner: "aspect-[21/9]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

/** Two files per work: the large one (its width and height are recorded) and one at half that width. */
export const artSrc = (a: Artwork, size: "small" | "large") =>
  `/art/${a.id}-${size === "small" ? "s" : "l"}.jpg`;
export const artHref = (a: Pick<Artwork, "id">) => `/sacred-art#${a.id}`;

/** maxHeight (rem): the whole work, never cropped, no taller than this and centred. The width follows from the work's
 *  proportions, so its space is reserved before the file arrives (no layout shift). */
export function ArtImage({
  art: a,
  sizes = "(min-width: 64rem) 48rem, 100vw",
  crop,
  priority,
  maxHeight,
  decorative,
  className = "",
}: {
  art: Artwork;
  sizes?: string;
  crop?: ArtCrop;
  priority?: boolean;
  maxHeight?: number;
  /** A small repeat of a work credited where it is shown in full (Today's overview): no alternative text. */
  decorative?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static export: the files are already sized and compressed.
    <img
      src={artSrc(a, "large")}
      srcSet={`${artSrc(a, "small")} ${Math.round(a.width / 2)}w, ${artSrc(a, "large")} ${a.width}w`}
      sizes={sizes}
      width={a.width}
      height={a.height}
      alt={decorative ? "" : a.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={{
        objectPosition: a.focus ?? "50% 35%",
        ...(maxHeight
          ? {
              maxWidth: `min(100%, ${Math.round((maxHeight * a.width * 100) / a.height) / 100}rem)`,
              marginInline: "auto",
            }
          : {}),
      }}
      className={`block h-auto w-full bg-tint ${crop ? `${cropClass[crop]} object-cover` : ""} ${className}`}
    />
  );
}

export function ArtCaption({
  art: a,
  caption = "full",
  className = "",
  note,
}: {
  art: Artwork;
  caption?: "full" | "short" | "none";
  className?: string;
  /** A sentence after the credit, inside the caption, that places the work (The Holy Mass, 2026-12-19). */
  note?: React.ReactNode;
}) {
  return (
    <figcaption
      className={`mt-1.5 text-[0.875rem] leading-snug text-ink-soft ${className}`}
    >
      {caption !== "none" && (
        <>
          <cite className="font-medium text-ink not-italic">{a.title}</cite>,{" "}
          {a.artist}
          {caption === "full" && a.date ? `, ${a.date}` : ""}.{" "}
        </>
      )}
      <Link
        href={artHref(a)}
        className="-my-2.5 inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
      >
        About this {a.kind === "photograph" ? "photograph" : "work"}
        <span className="sr-only">: {a.title}</span>
      </Link>
      {note && <span className="mt-1 block">{note}</span>}
    </figcaption>
  );
}

/** A work of art passed in whole, with its caption (for client components). */
export function ArtFigure({
  art,
  sizes,
  crop,
  priority,
  caption = "full",
  className = "",
}: {
  art: Artwork;
  sizes?: string;
  crop?: ArtCrop;
  priority?: boolean;
  caption?: "full" | "short" | "none";
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-line">
        <ArtImage art={art} sizes={sizes} crop={crop} priority={priority} />
      </div>
      <ArtCaption art={art} caption={caption} />
    </figure>
  );
}
