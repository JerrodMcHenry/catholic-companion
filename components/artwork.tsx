// Sacred art (2026-12-15): one figure for every page that shows a work of art. The image is a local copy of a
// public-domain or CC0 reproduction (content/art.ts records its source and licence), served in two widths with its
// dimensions set so nothing shifts as it loads. The caption names the work, the artist and the date, and links to its
// full record on the Sacred Art page. Alternative text describes what is shown; the caption says what it is.

import Link from "next/link";
import { ArtCaption, ArtImage, type ArtCrop } from "@/components/art-image";
import { artFor, getArt, type ArtPlace, type Artwork as ArtRecord } from "@/content/art";

type Props = {
  id: string;
  /** How wide the image is drawn, for the browser's choice of file (the CSS sizes attribute). */
  sizes?: string;
  /** Crop to a fixed shape: "wide" (16:9), "banner" (21:9), "square" or "portrait" (4:5). Omit to show the whole work. */
  crop?: ArtCrop;
  /** Load at once (the first image on a page, above the fold); every other image waits until it is near. */
  priority?: boolean;
  /** "full": title, artist, date and the record link; "short": title and artist; "none": the record link only. */
  caption?: "full" | "short" | "none";
  className?: string;
  imgClassName?: string;
};

/** A work of art with its caption. Renders nothing when the id is not in the registry (a build check catches that). */
export function Artwork({
  id,
  sizes,
  crop,
  priority,
  caption = "full",
  className = "",
  imgClassName = "",
}: Props) {
  const a = getArt(id);
  if (!a) return null;
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-line">
        <ArtImage
          art={a}
          sizes={sizes}
          crop={crop}
          priority={priority}
          className={imgClassName}
        />
      </div>
      <ArtCaption art={a} caption={caption} />
    </figure>
  );
}

/** A page's introduction with the art assigned to its place (content/art.ts, artPlacement): the text and the work side
 *  by side on wider screens, the work as a wide strip after the text on phones. Without assigned art, just the text. */
export function ArtHeader({
  at,
  children,
  className = "",
  priority = true,
  compactPhone = false,
  note,
}: {
  at: ArtPlace;
  children: React.ReactNode;
  className?: string;
  priority?: boolean;
  /** Pray (2026-12-18): on phones, a small square of the work beside its caption instead of a wide strip, so the
   *  work and its credit stay but the praying is not pushed down. Wider screens are unchanged. */
  compactPhone?: boolean;
  /** A line under the caption that places the work (The Holy Mass, 2026-12-19: a historical depiction, not today's rite). */
  note?: React.ReactNode;
}) {
  const a = artFor(at[0], at[1]);
  if (!a) return <div className={className}>{children}</div>;
  return (
    // The title keeps at least 18rem beside the work (it grows with enlarged text); when there is less room, the work
    // moves below the title instead of squeezing it into fragments (final accessibility correction, 2026-12-19).
    <div className={`flex flex-wrap items-start gap-4 sm:gap-6 ${className}`}>
      <div className="min-w-0 flex-[1_1_18rem]">{children}</div>
      <figure className={`w-full min-w-0 shrink-0 sm:w-52 lg:w-64 ${compactPhone ? "max-sm:flex max-sm:items-center max-sm:gap-3" : ""}`}>
        <div className={`overflow-hidden rounded-2xl border border-line ${compactPhone ? "max-sm:w-16 max-sm:shrink-0 max-sm:rounded-xl" : ""}`}>
          <ArtImage
            art={a}
            priority={priority}
            sizes={compactPhone ? "(min-width: 64rem) 16rem, (min-width: 40rem) 13rem, 4rem" : "(min-width: 64rem) 16rem, (min-width: 40rem) 13rem, 100vw"}
            className={`object-cover sm:max-h-[22rem] ${compactPhone ? "max-sm:aspect-square" : "max-sm:aspect-video"}`}
          />
        </div>
        <ArtCaption art={a} caption="short" className={compactPhone ? "max-sm:mt-0" : ""} note={note} />
      </figure>
    </div>
  );
}

/** The art assigned to a place, as a plate across the reading column (eras, periods, beliefs): the whole work, never
 *  cropped, at most about 26rem high, centred on a quiet ground, with its caption. */
export function ArtPlate({
  at,
  className = "",
  priority = false,
}: {
  at: ArtPlace;
  className?: string;
  priority?: boolean;
}) {
  const a = artFor(at[0], at[1]);
  if (!a) return null;
  return (
    <figure className={className}>
      <div className="flex justify-center overflow-hidden rounded-2xl border border-line bg-tint">
        <ArtImage
          art={a}
          priority={priority}
          sizes="(min-width: 48rem) 44rem, 100vw"
          maxHeight={26}
        />
      </div>
      <ArtCaption art={a} caption="full" />
    </figure>
  );
}

/** A section's heading (Live's seasons; Spiritual Warfare's four ways in): its title and a sentence, beside a small
 *  square of its work of art, which is credited. The picture is decorative here: the credit names it. */
export function SectionArtHeader({ id, title, description, art }: { id: string; title: string; description: string; art?: ArtRecord }) {
  return (
    <div className="mb-5 flex items-start gap-4">
      {art && (
        <div className="w-20 shrink-0 overflow-hidden rounded-xl border border-line sm:w-28">
          <ArtImage art={art} decorative sizes="(min-width: 40rem) 7rem, 5rem" className="aspect-square object-cover" />
        </div>
      )}
      <div className="min-w-0">
        <h2 id={`${id}-title`} className="type-h2 text-ink">{title}</h2>
        <p className="mt-1 max-w-2xl text-ink-soft">{description}</p>
        {art && (
          <p className="mt-1 text-[0.875rem] text-ink-soft">
            Art:{" "}
            <Link href={`/sacred-art#${art.id}`} className="py-3.5 underline decoration-line underline-offset-4 hover:text-accent">
              <cite className="not-italic">{art.title}</cite>, {art.artist}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
