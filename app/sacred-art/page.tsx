import type { Metadata } from "next";
import Link from "next/link";
import { ArtImage } from "@/components/art-image";
import { OpenOnHash } from "@/components/open-on-hash";
import { artPlacement, artworks, getArt, type Artwork } from "@/content/art";
import { eraHref, eras } from "@/content/salvation-history";
import { periodHref, periods } from "@/content/church-history";
import { beliefHref, beliefs } from "@/content/beliefs";
import { journeyHref, journeys } from "@/content/faith-journeys";
import { ociaPeriods } from "@/content/ocia-companion";

const ociaAreaNames: Record<string, string> = {
  growth: "Spiritual Growth & Warfare",
  "mass-and-sacraments": "Mass & Sacramental Preparation",
  "daily-life": "Daily Life with Christ",
  "after-ocia": "Life After OCIA",
};
import { apologeticsSubjects, subjectHref } from "@/content/apologetics";
import { getTopic } from "@/content";

// Sacred Art (2026-12-15): every work of art in the app, with what it is, who made it, where the original is, the
// reproduction used and its licence, and every place it appears. The caption under each image links here.
export const metadata: Metadata = {
  title: "Sacred Art in Catholic Companion",
  description:
    "The paintings, icons and photographs shown throughout Catholic Companion: what each shows, who made it, where it is, and its public-domain source.",
};

const pages: Record<string, [string, string]> = {
  home: ["/", "Home"],
  learn: ["/learn", "Learn the Faith"],
  pray: ["/prayer", "Pray"],
  live: ["/live", "Live the Faith"],
  warfare: ["/category/spiritual-warfare", "Spiritual Warfare"],
  mass: ["/category/mass", "The Mass"],
  "becoming-catholic": ["/category/becoming-catholic", "Becoming Catholic"],
  studies: ["/learn/studies", "Advanced Catholic Studies"],
  "faith-journeys": ["/learn/faith-journeys", "Connected Faith Journeys"],
  start: ["/start", "The OCIA Companion"],
};
const seasonName: Record<string, string> = {
  advent: "Advent",
  christmas: "Christmas Time",
  lent: "Lent",
  "holy-week": "Holy Week",
  triduum: "the Easter Triduum",
  easter: "Easter Time",
  ordinary: "Ordinary Time",
};

// The Daily Catholic Companion's views, by the place key in content/art.ts.
const todayView: Record<string, string> = { scripture: "readings", sunday: "study" };
const todayName: Record<string, string> = { scripture: "Today's Scripture", morning: "Morning with God", walking: "Prayer throughout the day", evening: "Evening with God", sunday: "This Week's Bible Study", live: "Live the Faith" };

/** Every place a work appears, as links. */
function placesOf(id: string): [string, string][] {
  const out: [string, string][] = [];
  const each = (
    kind: keyof typeof artPlacement,
    f: (key: string) => [string, string] | undefined,
  ) => {
    for (const [k, v] of Object.entries(
      artPlacement[kind] as Record<string, string>,
    ))
      if (v === id) {
        const p = f(k);
        if (p) out.push(p);
      }
  };
  each("page", (k) => pages[k]);
  each("season", (k) => ["/today#season", `Today, in ${seasonName[k]}`]);
  each("mystery", (k) => ["/prayer/rosary#mysteries", `The Rosary: ${k}`]);
  each("era", (k) => {
    const e = eras.find((x) => x.slug === k);
    return e && [eraHref(e), `Salvation History: ${e.title}`];
  });
  each("period", (k) => {
    const p = periods.find((x) => x.slug === k);
    return p && [periodHref(p), `Church History: ${p.title}`];
  });
  each("topic", (k) => {
    const t = getTopic(k);
    return t && [`/topic/${k}`, t.title];
  });
  each("subject", (k) => {
    const s = apologeticsSubjects.find((x) => x.slug === k);
    return s && [subjectHref(s), `Defend the Faith: ${s.title}`];
  });
  each("belief", (k) => {
    const b = beliefs.find((x) => x.slug === k);
    return b && [beliefHref(b), `Beliefs Through History: ${b.title}`];
  });
  each("journey", (k) => {
    const j = journeys.find((x) => x.id === k);
    return j && [journeyHref(k), `Faith Journey: ${j.title}`];
  });
  each("today", (k) => [`/today#${todayView[k] ?? k}`, `Daily Catholic Companion: ${todayName[k] ?? k}`]);
  each("ocia", (k) => {
    const p = ociaPeriods.find((x) => x.id === k);
    return [`/start#${k}`, p ? `The OCIA Companion: ${p.title}` : `The OCIA Companion: ${ociaAreaNames[k] ?? k}`];
  });
  return out;
}

// Grouped by the first kind of place each work serves, in the order a reader meets them.
const groups: {
  id: string;
  title: string;
  kinds: (keyof typeof artPlacement)[];
}[] = [
  {
    id: "christ",
    title: "Christ and the mysteries of the Rosary",
    kinds: ["mystery", "season"],
  },
  { id: "scripture", title: "The story of salvation", kinds: ["era"] },
  {
    id: "history",
    title: "The Church through the centuries",
    kinds: ["period"],
  },
  { id: "saints", title: "Saints", kinds: ["topic"] },
  {
    id: "teaching",
    title: "Teaching and the faith defended",
    kinds: ["subject", "belief", "journey"],
  },
  { id: "living", title: "Prayer, worship and daily life", kinds: ["page", "ocia", "today"] },
];
const kindLabel: Record<Artwork["kind"], string> = {
  painting: "Painting",
  fresco: "Fresco",
  icon: "Icon",
  mosaic: "Mosaic",
  illumination: "Manuscript illumination",
  drawing: "Drawing or print",
  photograph: "Photograph",
};

export default function SacredArtPage() {
  const seen = new Set<string>();
  const grouped = groups.map((g) => {
    const ids = g.kinds
      .flatMap((k) => Object.values(artPlacement[k] as Record<string, string>))
      .filter((id) => getArt(id) && !seen.has(id));
    const unique = [...new Set(ids)];
    unique.forEach((id) => seen.add(id));
    return { ...g, works: unique.map((id) => getArt(id)!) };
  });
  return (
    <div className="mx-auto max-w-5xl">
      <OpenOnHash />
      <h1 className="type-h1 text-ink">Sacred Art in Catholic Companion</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft sm:text-lg">
        Paintings, frescoes and icons from across the Church&rsquo;s history,
        chosen to help you see what you are learning and praying:{" "}
        {artworks.length} works, each reused wherever it helps.
      </p>
      <div className="mt-4 max-w-3xl space-y-2 text-base leading-relaxed text-ink-soft">
        <p>
          Most of these works are an artist&rsquo;s interpretation, painted
          centuries after the events they show and in the dress and landscapes
          of the artist&rsquo;s own time. They are prayerful imagination, not
          historical records. The few photographs are marked as photographs.
        </p>
        <p>
          Every work is in the public domain, and each image here is a reduced
          copy of a reproduction that its source marks as public domain or CC0.
          Each record names that source. If you know of an error, the source
          page is the place to check first.
        </p>
      </div>
      <nav aria-label="On this page" className="mt-5">
        <ul className="flex flex-wrap gap-2">
          {grouped
            .filter((g) => g.works.length)
            .map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold"
                >
                  {g.title}{" "}
                  <span className="ml-1.5 font-normal text-ink-soft">
                    {g.works.length}
                  </span>
                </a>
              </li>
            ))}
        </ul>
      </nav>

      {grouped
        .filter((g) => g.works.length)
        .map((g) => (
          <section
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-title`}
            className="mt-12 scroll-mt-6"
          >
            <h2 id={`${g.id}-title`} className="type-h2 text-ink">
              {g.title}
            </h2>
            <ul className="mt-5 grid gap-6 md:grid-cols-2">
              {g.works.map((a) => (
                <li
                  key={a.id}
                  id={a.id}
                  className="scroll-mt-6 rounded-2xl border border-line bg-card target:border-gold target:ring-2 target:ring-gold/40"
                >
                  <article aria-labelledby={`${a.id}-title`}>
                    <div className="flex justify-center overflow-hidden rounded-t-2xl bg-tint">
                      <ArtImage
                        art={a}
                        sizes="(min-width: 48rem) 30rem, 100vw"
                        maxHeight={20}
                      />
                    </div>
                    <div className="px-4 py-4 sm:px-5">
                      <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
                        {kindLabel[a.kind]}
                        {a.kind === "photograph"
                          ? " · a historical record"
                          : " · an artist's interpretation"}
                      </p>
                      <h3
                        id={`${a.id}-title`}
                        className="type-h3 mt-0.5 text-ink"
                      >
                        {a.title}
                      </h3>
                      <p className="mt-0.5 text-ink">
                        {a.artist}
                        {a.date ? `, ${a.date}` : ""}
                      </p>
                      <p className="text-base text-ink-soft">
                        {a.institutionUrl ? (
                          <a
                            href={a.institutionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-line underline-offset-4 hover:text-accent"
                          >
                            {a.collection}
                            <span className="sr-only">
                              {" "}
                              (opens in a new tab)
                            </span>
                          </a>
                        ) : (
                          a.collection
                        )}
                      </p>
                      <p className="mt-2 leading-relaxed text-ink">
                        {a.context}
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-snug text-ink-soft">
                        {a.licence}.{" "}
                        <a
                          href={a.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 hover:text-accent"
                        >
                          Source of this reproduction
                          <span className="sr-only">
                            {" "}
                            (Wikimedia Commons, opens in a new tab)
                          </span>
                        </a>
                        . {a.credit}
                      </p>
                      {placesOf(a.id).length > 0 && (
                        <>
                          <p className="mt-3 text-[0.9375rem] font-semibold text-ink">
                            Where it appears
                          </p>
                          <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5">
                            {placesOf(a.id).map(([href, label]) => (
                              <li key={href + label}>
                                <Link
                                  href={href}
                                  className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
                                >
                                  {label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  );
}
