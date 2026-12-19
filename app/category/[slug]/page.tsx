import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArtHeader, SectionArtHeader } from "@/components/artwork";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import { Segments } from "@/components/segments";
import { artFor } from "@/content/art";
import { BackLink, CardLink, PdfGuide, SectionTitle, TopicList } from "@/components/cards";
import { categories, cite, getCategory, getTopic, MASS_RESPONSES_GUIDE, massSections, resourcesFor, SAINTS_CATEGORY, saintCollections, topicsFor, topicsIn, type Category } from "@/content";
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

// Spiritual Warfare is a primary destination (a tab, as before NE1; restored 2026-12-12): its fourteen topics in four
// groups, with the practical guides from elsewhere in the app (prayer, Confession, the Eucharist, virtue) linked at their
// own addresses.
// Hub Experience (Phase 3, 2026-12-18), after the Live hub: a short opening that leads with Christ's victory, the shared
// search, and four ways in that go to the four groups. The groups keep their anchors (#spiritual-world, #temptation,
// #strengthen, #further; linked from Live), their topics and their order, and their introductions, which carry the
// safeguards (sacramentals are never charms; talk with a parish priest). Each topic now says in a line what it teaches,
// in our own words from its short answer (content/topics); each group has a small credited work of art (content/art.ts).
const warfareGroups = [
  {
    id: "spiritual-world",
    title: "Understand Spiritual Warfare",
    way: "Christ's victory, the angels and the spiritual struggle",
    intro: "Christ has already won the victory over evil. Begin with what the Church teaches about the spiritual world.",
    icon: <path d="M12 3v18M7 8.5h10" />,
    topics: [
      ["spiritual-warfare", "The struggle every Christian faces, why it begins with Christ's victory, and how we grow through faith, prayer and the sacraments."],
      ["angels", "Who the angels are, how they worship God and care for us, and how devotion to them leads us to him."],
      ["satan-and-demons", "What the Church teaches about the devil: a creature whose power is limited, already defeated by Christ."],
    ],
  },
  {
    id: "temptation",
    title: "Overcome Temptation",
    way: "Temptation, sin, discernment and growing in virtue",
    intro: "Being tempted is not a sin. Learn to recognize and resist temptation, and to grow in virtue by God's grace.",
    icon: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
    topics: [
      ["temptation", "Why being tempted is not a sin, when sin begins, and practical ways to resist with God's grace."],
      ["capital-sins", "Pride, greed, lust, envy, gluttony, anger and sloth: where many sins begin, and the virtues that oppose them."],
      ["discernment", "How to notice God's leading in your thoughts and choices, through prayer, Scripture and wise counsel."],
      ["virtues", "Faith, hope and charity, and the four cardinal virtues: how holiness grows day by day."],
    ],
  },
  {
    id: "strengthen",
    title: "Strengthen Your Spiritual Life",
    way: "Prayer, Confession, the Eucharist and sacramentals",
    intro:
      "Christ strengthens us by his grace: through prayer, repentance and Confession, the Eucharist and the other sacraments, and growth in virtue. Sacramentals are aids to prayer, never charms or guarantees against harm.",
    icon: <path d="M12 2.5c1.6 1.5 1.6 3.2 0 4.5-1.6-1.3-1.6-3 0-4.5zM9 10h6v11H9zM6 21h12" />,
    topics: [
      ["daily-spiritual-life", "A few minutes of prayer morning and night, with Sunday Mass and Confession: simple ways of staying close to God."],
      ["how-to-pray", "How to begin simply and regularly, and what to do with distractions and dry spells."],
      ["how-to-go-to-confession", "What to do and say, step by step, from examining your conscience to absolution."],
      ["what-is-the-eucharist", "Christ's Body and Blood, given at every Mass, and why it is the source and summit of the Christian life."],
      ["sacramentals", "Blessings, holy water, medals and more: how they help us pray, and why they are never charms."],
    ],
  },
  {
    id: "further",
    title: "Find Clarity & Peace",
    way: "The occult and exorcism, with pastoral guidance",
    intro: "What the Church teaches about the occult and about exorcism. If something you have experienced worries you, talk with a parish priest.",
    icon: <path d="M12 3v2M4.9 5.9l1.4 1.4M19.1 5.9l-1.4 1.4M3 13h2M19 13h2M7 17a5 5 0 1 1 10 0M3 20h18" />,
    topics: [
      ["occult-practices", "Why fortune-telling, mediums and the like conflict with trust in God, and the way back if you have taken part."],
      ["exorcism-and-deliverance", "What exorcism is and who may perform it, how it differs from ordinary prayer, and where to turn for help."],
    ],
  },
] as const;
// The Ordinary Path to Holiness (Phase 4, 2026-12-18): how the struggle is ordinarily lived, linking pages that already
// teach it (no new teaching). Four dimensions of one life, deliberately unnumbered: not steps, a routine or a checklist.
// The order keeps the hierarchy: God's grace first, given through the sacraments Christ instituted; then prayer and
// Scripture; then conversion, penance and virtue as our response; then charity and trust. Pages already on the hub as
// topic cards (the Eucharist, how to pray, how to go to Confession, the virtues, daily spiritual life) are not repeated.
// The Catechism references are the ones the linked pages themselves cite. Optional devotions, the prayers for spiritual
// protection among them, come after: a help, not an obligation, and never a formula.
// Phase 5B (2026-12-18): the owner's approved wording corrections (grace and merit, CCC 1324, 2008–2011), and the two
// new topics as pills: Repentance (/topic/repentance-and-conversion) and Divine Providence (/topic/divine-providence).
const ordinaryPath: { title: string; text: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Receive God\u2019s grace",
    text: "Grace is God\u2019s free and undeserved gift (CCC 1996\u20132003). Christ gives us grace through the sacraments he instituted (CCC 1127\u20131129). The Eucharist is the source and summit of the Christian life (CCC 1324).",
    links: [
      { href: "/topic/what-is-grace", label: "What is grace?" },
      { href: "/topic/what-is-a-sacrament", label: "Sacraments" },
      { href: "/topic/what-happens-at-mass", label: "The Mass" },
      { href: "/topic/confession", label: "Confession" },
    ],
  },
  {
    title: "Remain close to God",
    text: "Prayer and Sacred Scripture keep us close to God day by day. A few minutes of prayer each day is a good beginning; no single method of prayer is required.",
    links: [
      { href: "/prayer/morning", label: "Morning prayer" },
      { href: "/today#readings", label: "Today\u2019s readings" },
      { href: "/prayer/scripture", label: "Praying with Scripture" },
      { href: "/topic/how-to-read-the-bible", label: "Reading the Bible" },
    ],
  },
  {
    title: "Grow in holiness",
    text: "By grace we turn from sin and grow in virtue. Penance and fasting are responses to God\u2019s love, never a price paid for it (CCC 1434\u20131438). Even the good we do depends on his grace (CCC 2008\u20132011).",
    links: [
      { href: "/topic/repentance-and-conversion", label: "Repentance" },
      { href: "/examination-of-conscience", label: "Examination of conscience" },
      { href: "/topic/mortal-and-venial-sin", label: "Mortal and venial sin" },
      { href: "/topic/fasting-and-abstinence", label: "Fasting" },
    ],
  },
  {
    title: "Live with love and trust",
    text: "Love of neighbor (CCC 2447) and trust in the Father\u2019s care (CCC 302\u2013307) belong to the same life.",
    links: [
      { href: "/topic/works-of-mercy", label: "Works of mercy" },
      { href: "/topic/divine-providence", label: "Divine Providence" },
      { href: "/topic/trusting-god-when-anxious", label: "Trusting God" },
      { href: "/topic/serving-in-your-parish", label: "Serving your parish" },
      { href: "/find-a-parish", label: "Find a parish" },
    ],
  },
];
const waySvg = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold";

function SpiritualWarfarePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="rounded-3xl border border-feature-line bg-feature p-4 sm:p-7">
        <ArtHeader at={["page", "warfare"]} compactPhone>
          <p className="text-sm font-semibold tracking-wide text-feature-ink uppercase">Spiritual Warfare</p>
          <h1 className="type-h1 mt-1 text-ink">Stand Firm in Christ</h1>
          <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
            Christ has already won the victory over evil. Learn what the Church teaches about the spiritual struggle,
            and grow in grace: resist temptation, pray, and live with confidence in God&rsquo;s love.
          </p>

          {/* The same in-memory search hand-off as Home and Live: no query in the address. */}
          <SearchHandoffForm role="search" aria-label="Search Catholic Companion" className="relative mt-5 max-w-2xl">
            <label htmlFor="warfare-search" className="sr-only">Ask a question: search Catholic Companion</label>
            <svg {...waySvg} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
              <circle cx="11" cy="11" r="7" />
              <path d="m20.5 20.5-4.5-4.5" />
            </svg>
            <input
              id="warfare-search"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder="Ask a question"
              className="min-h-15 w-full rounded-2xl border border-line bg-card pr-4 pl-13 text-lg text-ink shadow-sm transition-colors placeholder:text-ink-soft focus:border-gold-ink focus:outline-none"
            />
          </SearchHandoffForm>

          <nav aria-label="Ways into Spiritual Warfare" className="mt-5">
            <ul className="grid gap-3 min-[22.5rem]:grid-cols-2">
              {warfareGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="group flex h-full min-h-11 items-start gap-3 rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint sm:p-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent max-sm:hidden">
                      <svg {...waySvg} className="size-6">{g.icon}</svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block leading-snug font-semibold text-ink group-hover:text-accent">{g.title}</span>
                      <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{g.way}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base text-ink-soft">
              New here? Begin with <Link href="/topic/spiritual-warfare" className={textLink}>What is spiritual warfare?</Link>{" "}
              or <a href="#ordinary-path" className={textLink}>the ordinary path to holiness</a>. Ready to pray?{" "}
              <Link href="/prayer" className={textLink}>Pray</Link>
            </p>
          </nav>
        </ArtHeader>
      </div>

      <OciaNote href="/start#growth">In OCIA or newly received? Temptation, doubt, dryness, the Scrutinies and the minor exorcisms, explained for people becoming Catholic, in the OCIA Companion.</OciaNote>

      {warfareGroups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mt-12 scroll-mt-6">
          <SectionArtHeader id={g.id} title={g.title} description={g.intro} art={artFor("warfare", g.id)} />
          <ul className="grid gap-3 md:grid-cols-2">
            {g.topics.map(([slug, line]) => (
              <li key={slug}>
                <CardLink href={`/topic/${slug}`} title={getTopic(slug)!.question} description={line} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section id="ordinary-path" aria-labelledby="ordinary-path-title" className="mt-12 scroll-mt-6">
        <SectionArtHeader
          id="ordinary-path"
          title="The Ordinary Path to Holiness"
          description="Spiritual growth begins with God's grace and our response to his love, lived through the sacraments, prayer, conversion, charity and trust in God. These belong together; they are not steps to complete."
        />
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {ordinaryPath.map((p) => (
            <li key={p.title} className="bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-ink sm:text-lg">{p.title}</h3>
              <p className="mt-1 text-base leading-snug text-ink-soft"><Segments segments={cite(p.text)} /></p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {p.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3 text-[0.9375rem] text-accent transition-colors hover:border-gold">{l.label}</Link></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          Optional devotions, such as the{" "}
          <Link href="/prayer/spiritual-protection" className={textLink}>prayers for spiritual protection</Link>, can
          help us grow in faith, but they are not obligations, and prayers do not work as magical formulas. These prayers
          ask God&rsquo;s help; they are not an <Link href="/topic/exorcism-and-deliverance" className={textLink}>exorcism</Link>.
          Spiritual help does not replace medical care: if you are struggling, talk with a priest and, where appropriate, a doctor (
          <Link href="/topic/unwanted-thoughts-and-low-mood" className={textLink}>unwanted thoughts and low mood</Link>).
        </p>
      </section>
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
