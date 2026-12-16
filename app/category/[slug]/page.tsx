import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArtHeader } from "@/components/artwork";
import { BackLink, CardLink, PdfGuide, SectionTitle, TopicList } from "@/components/cards";
import { categories, getCategory, MASS_RESPONSES_GUIDE, massSections, resourcesFor, SAINTS_CATEGORY, saintCollections, topicsFor, topicsIn, type Category } from "@/content";
import { categoryDestination, destinationPage } from "@/content/navigation";

export const dynamicParams = false; // Unknown categories are a 404.

// Common Questions (internally "apologetics") has its own page at /apologetics instead.
export function generateStaticParams() {
  return categories.filter((c) => c.pillar !== "apologetics").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  return { title: getCategory((await params).slug)?.title };
}

// A category page returns to the destination it belongs to (content/navigation.ts), the same one the navigation
// highlights. Faith & Life topics have their own page within Live, Faith Through Every Season of Life (/life).
const backFor = (slug: string) =>
  slug === "faith-and-life" ? { href: "/life", label: "Every Season of Life" } : destinationPage[categoryDestination[slug]];

const shield = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-12 shrink-0 text-feature-ink sm:size-14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />
  </svg>
);

// Spiritual Warfare is a primary destination (a tab, as before NE1; restored 2026-12-12): its ten topics in four groups, with the practical guides
// from elsewhere in the app (prayer, Confession, the Eucharist, virtue) linked at their own addresses.
const warfareGroups = [
  {
    id: "spiritual-world",
    title: "Understand the Spiritual World",
    intro: "Christ has already won the victory over evil. Begin with what the Church teaches about the spiritual world.",
    slugs: ["spiritual-warfare", "angels", "satan-and-demons"],
  },
  {
    id: "temptation",
    title: "Fight Temptation & Grow in Virtue",
    intro: "Being tempted is not a sin. Learn to recognize and resist temptation, and to grow in virtue by God's grace.",
    slugs: ["temptation", "capital-sins", "discernment", "virtues"],
  },
  {
    id: "strengthen",
    title: "Strengthen Your Spiritual Life",
    intro:
      "Christ strengthens us by his grace: through prayer, repentance and Confession, the Eucharist and the other sacraments, and growth in virtue. Sacramentals are aids to prayer, never charms or guarantees against harm.",
    slugs: ["daily-spiritual-life", "how-to-pray", "how-to-go-to-confession", "what-is-the-eucharist", "sacramentals"],
  },
  {
    id: "further",
    title: "Further Understanding",
    intro: "What the Church teaches about the occult and about exorcism. If something you have experienced worries you, talk with a parish priest.",
    slugs: ["occult-practices", "exorcism-and-deliverance"],
  },
];

function SpiritualWarfarePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-feature-line bg-feature p-5 sm:p-7">
        <ArtHeader at={["page", "warfare"]}>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-feature-line bg-feature-well sm:size-20">{shield}</span>
            <div>
              <h1 className="type-h1 text-ink">Spiritual Warfare</h1>
              <p className="mt-1 text-lg leading-snug font-semibold text-ink sm:text-xl">Understand the battle. Grow stronger in Christ.</p>
            </div>
          </div>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Understand the spiritual world, resist temptation, overcome sinful habits and grow in holiness through God&rsquo;s grace.
          </p>
        </ArtHeader>
      </div>

      <OciaNote href="/start#growth">In OCIA or newly received? Temptation, doubt, dryness, the Scrutinies and the minor exorcisms, explained for people becoming Catholic, in the OCIA Companion.</OciaNote>

      {warfareGroups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mt-10 scroll-mt-6">
          <SectionTitle id={`${g.id}-title`}>{g.title}</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{g.intro}</p>
          <TopicList topics={topicsFor(g.slugs)} />
        </section>
      ))}
    </div>
  );
}

// Mary, Saints & Martyrs: its collections as sections, Young Saints & Martyrs first and featured. A profile can sit
// in several collections; it always has one page (content/saints.ts).
function SaintsPage({ category }: { category: Category }) {
  const collections = saintCollections.filter((c) => c.groups.some((g) => g.slugs.length));
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink {...backFor(category.slug)} />
      <h1 className="type-h1 mt-4 text-ink">{category.title}</h1>
      <p className="mt-3 leading-relaxed text-ink-soft">{category.description}</p>
      <nav aria-label="Collections" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {collections.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {collections.map((c) => (
        <section
          key={c.id}
          id={c.id}
          aria-labelledby={`${c.id}-title`}
          className={c.featured ? "mt-8 scroll-mt-6 rounded-3xl border border-feature-line bg-feature p-5 sm:p-7" : "mt-10 scroll-mt-6"}
        >
          {c.featured ? (
            <>
              <p className="text-[0.8125rem] font-semibold tracking-wide text-feature-ink uppercase">Featured collection</p>
              <h2 id={`${c.id}-title`} className="type-h2 mt-1 text-ink">{c.title}</h2>
              <p className="mt-1 text-lg leading-snug font-semibold text-ink sm:text-xl">{c.tagline}</p>
              <p className="mt-3 mb-5 leading-relaxed text-ink">{c.intro}</p>
            </>
          ) : (
            <>
              <SectionTitle id={`${c.id}-title`}>{c.title}</SectionTitle>
              <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{c.intro}</p>
            </>
          )}
          <div className="space-y-6">
            {c.groups.filter((g) => g.slugs.length).map((g, i) => (
              <div key={g.title ?? i}>
                {g.title && <h3 className="mb-3 font-semibold text-ink">{g.title}</h3>}
                <TopicList topics={topicsFor(g.slugs)} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  // The Mass lists its main questions here; its 41 parts are followed in order from the step-by-step guide.
  const massParts = new Set(massSections.flatMap((s) => s.topics.map((t) => t.slug)));
  const isMass = category.slug === "mass";
  const topics = topicsIn(category.slug).filter((t) => !isMass || !massParts.has(t.slug));
  if (category.slug === "spiritual-warfare") return <SpiritualWarfarePage />;
  if (category.slug === SAINTS_CATEGORY) return <SaintsPage category={category} />;

  return (
    <div className="mx-auto max-w-3xl">
      <BackLink {...backFor(category.slug)} />
      <ArtHeader at={["page", category.slug]} className="mt-4">
        <h1 className="type-h1 text-ink">{category.title}</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{category.description}</p>
      </ArtHeader>

      <div className="mt-8">
        {isMass && (
          <div className="mb-6">
            <CardLink
              href="/topic/what-happens-at-mass"
              eyebrow="Step by step"
              title="Follow the Mass from beginning to end"
              description="Every part of the Mass in order: what happens, what to say and do, and what it means."
            />
            <div className="mt-3">
              <PdfGuide resource={resourcesFor([MASS_RESPONSES_GUIDE])[0]} />
            </div>
            <OciaNote href="/start#mass-and-sacraments">Preparing to become Catholic? See the Mass and the sacraments, step by step, in the OCIA Companion.</OciaNote>
          </div>
        )}
        {category.slug === "sacraments" && (
          <div className="mb-6">
            <OciaNote href="/start#mass-and-sacraments">Preparing for Baptism, Confirmation or your First Communion? See which sacraments you will receive, and how to prepare, in the OCIA Companion.</OciaNote>
          </div>
        )}
        {/* NE4D–NE4E: the chronological history and the history of beliefs, before the single-question topics. */}
        {category.slug === "history" && (
          <ul className="mb-6 space-y-3">
            <li>
              <CardLink href="/learn/church-history" eyebrow="Twelve periods" title="The History of Christ's Church" description="Two thousand years, from the apostles to today: the councils, East and West, the Reformations and the modern Church." />
            </li>
            <li>
              <CardLink href="/apologetics/beliefs-through-history" eyebrow="Defend the Faith" title="Catholic Beliefs Through History" description="Where Catholic beliefs and practices come from, from Scripture and the earliest evidence to today." />
            </li>
          </ul>
        )}
        {category.slug === "becoming-catholic" && (
          <div className="mb-6">
            <CardLink
              href="/start"
              eyebrow="Journey to Catholicism"
              title="The OCIA Companion"
              description="The periods and rites of OCIA, the faith subject by subject, spiritual growth, the Mass and the sacraments, daily prayer and your questions."
            />
          </div>
        )}
        {topics.length ? (
          <TopicList topics={topics} />
        ) : (
          <>
            <p className="rounded-2xl bg-tint px-5 py-5 leading-relaxed text-ink">
              Topics for this subject are still being written.
            </p>
            <div className="mt-4">
              <CardLink href="/start" title="New to Catholicism? Begin with the OCIA Companion" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** A quiet pointer to the OCIA Companion from a page people preparing in OCIA often reach (2026-12-15). */
function OciaNote({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="mt-3 rounded-xl bg-tint px-4 py-3 leading-relaxed text-ink">
      <Link href={href} className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
        {children}
      </Link>
    </p>
  );
}
