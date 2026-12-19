import type { Metadata } from "next";
import Link from "next/link";
import { ToSections } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { quickLink as topic } from "@/components/quick-link";
import { getLifeGroup, lifeSeasons } from "@/content";
import { ArtHeader } from "@/components/artwork";
import { ArtImage } from "@/components/art-image";
import { artFor } from "@/content/art";
import { LifeGroupCard } from "@/components/life-groups";
import { SearchHandoffForm } from "@/components/search-handoff-form";
import { OpenOnHash } from "@/components/open-on-hash";

export const metadata: Metadata = {
  title: "Live the Faith: Faith Through Every Season of Life",
  description: "Live your life with God in every season: love, marriage, children and friendship; work, virtue, rest and growing older; hope in grief, fear and hardship; the Mass, Confession, prayer and your parish.",
};

// Live the Faith (NE1, 2026-12-11): the primary destination for living the faith day to day. Spiritual Warfare
// (/category/spiritual-warfare) is kept whole and linked here; learning about the faith is in Learn, and prayer in Pray,
// each linked where it helps.
// Live Experience (2026-12-18): Faith Through Every Season of Life now opens here rather than one page further in. A
// short opening and the "What's on your heart?" search come first, then four ways in: life's blessings, personal
// growth, finding hope, and living the faith. The circumstance groups (content/faith-and-life.ts) are presented in
// their three seasons with the same cards and anchors as /life, which stays whole as its own page. Every earlier
// section and anchor is kept (#seasons, #grow, #warfare, #essentials, #everyday), and every card with its links.
// Safeguarding (recorded for qualified review, docs/evidence/live-experience.md): the brief crisis line keeps its
// wording and its place on this page, but now follows the search and the four ways in instead of preceding them.
const icons = {
  heart: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  mass: <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" />,
  confession: (
    <>
      <circle cx="8" cy="16" r="4" />
      <path d="m11 13 8.5-8.5M16 8l2 2M14 10l2 2" />
    </>
  ),
  parish: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <path d="M12 7v5M9.5 9h5" />
    </>
  ),
  pray: <path d="M12 2.5c1.6 1.5 1.6 3.2 0 4.5-1.6-1.3-1.6-3 0-4.5zM9 10h6v11H9zM6 21h12" />,
  moral: <path d="M12 3v18M7.5 21h9M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zm14 0-3 6a3 3 0 0 0 6 0z" />,
  holiness: <path d="M12 21v-9m0 0C12 8.5 9.5 6 5 6c0 4 2.7 6 7 6zm0 2c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5zM7.5 21h9" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
  family: (
    <>
      <circle cx="8" cy="7.5" r="2.5" />
      <circle cx="16" cy="7.5" r="2.5" />
      <path d="M3.5 19v-1.5a4.5 4.5 0 0 1 9 0V19M11.5 19v-1.5a4.5 4.5 0 0 1 9 0V19" />
    </>
  ),
  work: <path d="M4 8.5h16v10.5H4zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M4 13h16" />,
  life: <path d="M3 10.5 12 3l9 7.5M5.5 8.5V21h13V8.5M12 11.5v6M9.5 14h5" />,
  path: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
};

// The four ways into Live (wrapping tiles, never a sideways-scrolling strip).
const WAYS_IN = [
  { id: "blessings", title: "Life's blessings", text: "Love, family, friendship and gratitude", icon: <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" /> },
  { id: "growth", title: "Personal growth", text: "Work, forgiveness, virtue and rest", icon: <path d="M12 21v-9m0 0C12 8.5 9.5 6 5 6c0 4 2.7 6 7 6zm0 2c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5zM7.5 21h9" /> },
  { id: "hope", title: "Finding hope", text: "Grief, fear, illness and hard times", icon: <><circle cx="12" cy="5" r="2" /><path d="M12 7v13M8.5 10.5h7M5 14a7 7 0 0 0 14 0" /></> },
  { id: "living", title: "Living the faith", text: "Mass, Confession, prayer and service", icon: <path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M4 21h16M10 21v-4.5a2 2 0 0 1 4 0V21" /> },
];
const svg = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
// Two short reference lists open on request, so the page stays a way in rather than a long read.
const summary = "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 font-semibold text-ink hover:bg-tint sm:px-5";
const chevron = <svg {...{ "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const} className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180"><path d="m6 9 6 6 6-6" /></svg>;
const textLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold";

// The seven virtues in ordinary life, in our own words (the Church's teaching is at /topic/virtues, CCC 1803–1829).
const VIRTUES: [string, string][] = [
  ["Faith", "trusting God and what he has revealed, even when you cannot see the way"],
  ["Hope", "expecting good from God, in this life and the next, and not giving up"],
  ["Charity", "loving God above all and your neighbor as yourself, in deeds as well as words"],
  ["Prudence", "seeing what is good in this situation and choosing the right way to do it"],
  ["Justice", "giving others what is due to them: honesty, fairness, respect and fair pay"],
  ["Fortitude", "courage to do what is right, and patience to keep going when it is hard"],
  ["Temperance", "self-control and balance with food, drink, screens, money and pleasure"],
];
// Catholic social teaching in everyday life, in our own words (see /topic/what-is-catholic-social-teaching).
const SOCIAL: [string, string][] = [
  ["Human dignity", "every person is made in God's image: treat everyone with respect, at home, at work and online"],
  ["The common good", "seek what helps everyone flourish, not only yourself or your own group"],
  ["Solidarity", "we are one human family: notice people who are struggling and stand with them"],
  ["Subsidiarity", "let families and local communities do what they can, with larger bodies helping rather than replacing them"],
  ["The dignity of work", "work is for the person: do honest work, and treat and pay workers justly"],
  ["The poor and vulnerable", "give special care to those most in need: the poor, the sick, the unborn, the elderly and the stranger"],
  ["Care for creation", "use the world's goods responsibly, as stewards for those who come after us"],
];

// "Living your Catholic faith": every card that was on Live, in six compact disclosures (final refinement, 2026-12-18).
// The ids are the earlier section anchors (#essentials, #grow, #warfare, #everyday, #serve), with #prayer-life added.
type LivingItem = { href: string; title: string; description: string; links?: { href: string; label: string }[] };
const LIVING_GROUPS: { id: string; title: string; summary: string; icon: React.ReactNode; items: LivingItem[] }[] = [
  {
    id: "essentials",
    title: "Mass, Confession & Your Parish",
    summary: "Going to Mass, Confession and finding a parish",
    icon: icons.mass,
    items: [
      { href: "/topic/what-happens-at-mass", title: "Going to Mass", description: "What happens at Mass, what to say and do, and why, step by step.", links: [topic("first-time-at-mass", "Your first Mass"), topic("mass-responses", "Responses"), topic("mass-postures", "Postures"), topic("how-to-receive-communion", "Receiving Communion"), topic("who-can-receive-communion", "Who can receive?")] },
      { href: "/topic/how-to-go-to-confession", title: "How to Go to Confession", description: "What to do and say, step by step, including how to examine your conscience.", links: [topic("confession", "What is Confession?"), { href: "/examination-of-conscience", label: "Examination of conscience" }, topic("mortal-and-venial-sin", "Mortal & venial sin"), topic("returning-after-mortal-sin", "After serious sin")] },
      { href: "/find-a-parish", title: "Find a Parish", description: "Find a Catholic church near you for Mass, Confession, or to ask about becoming Catholic." },
      { href: "/topic/serving-in-your-parish", title: "Parish Life", description: "Belonging to a parish community, and serving in it.", links: [topic("why-go-to-mass-on-sunday", "Sunday Mass"), topic("holy-days-of-obligation", "Holy days"), topic("fasting-and-abstinence", "Fasting & abstinence")] },
    ],
  },
  {
    id: "grow",
    title: "Growing in Holiness",
    summary: "The moral life, the virtues and overcoming sin",
    icon: icons.holiness,
    items: [
      { href: "/category/morality", title: "Living a Moral Life", description: "Conscience, the commandments, sin, and the dignity of every person.", links: [topic("how-catholics-decide-right-and-wrong", "Right & wrong"), topic("conscience", "Conscience"), topic("ten-commandments", "Ten Commandments"), topic("what-is-catholic-social-teaching", "Social teaching")] },
      { href: "/topic/virtues", title: "Growing in Holiness", description: "The virtues, a daily spiritual life, and overcoming sin by God's grace.", links: [topic("virtues", "The virtues"), topic("daily-spiritual-life", "Daily spiritual life"), topic("temptation", "Resisting temptation")] },
    ],
  },
  {
    id: "prayer-life",
    title: "Prayer & Spiritual Life",
    summary: "The Rosary, prayer through the day, novenas and devotions",
    icon: icons.pray,
    items: [
      { href: "/prayer", title: "A Life of Prayer", description: "Pray: the Rosary, prayers for every part of the day, and novenas and devotions.", links: [{ href: "/prayer/morning", label: "Morning prayer" }, { href: "/prayer/rosary", label: "The Rosary" }, { href: "/novenas-and-devotions", label: "Novenas and devotions" }, { href: "/prayer/seasons-of-life", label: "Prayer in every season" }] },
    ],
  },
  {
    id: "warfare",
    title: "Spiritual Warfare",
    summary: "The spiritual world, temptation and spiritual protection",
    icon: icons.shield,
    items: [
      { href: "/category/spiritual-warfare", title: "Spiritual Warfare", description: "Understand the battle and grow stronger in Christ: the spiritual world, temptation, virtue, and the Church's teaching on spiritual protection.", links: [{ href: "/category/spiritual-warfare#spiritual-world", label: "The spiritual world" }, { href: "/category/spiritual-warfare#temptation", label: "Temptation & virtue" }, { href: "/category/spiritual-warfare#strengthen", label: "Strengthen your spiritual life" }, { href: "/category/spiritual-warfare#further", label: "Further understanding" }] },
    ],
  },
  {
    id: "everyday",
    title: "Everyday Catholic Life",
    summary: "Family, work, the rhythms of Catholic life, and coming back",
    icon: icons.life,
    items: [
      { href: "#life-family", title: "Love, Family & Relationships", description: "Dating and marriage, children, friendship, and keeping faith when your family does not share it.", links: [topic("love-dating-and-marriage", "Dating & marriage"), topic("marriage-sacrament", "Marriage"), topic("welcoming-a-child", "A new baby"), topic("raising-children-in-faith", "Raising children in faith"), topic("infant-baptism", "Baptizing a baby"), topic("friendship", "Friendship")] },
      { href: "#life-work", title: "Work, Money & Vocation", description: "Work, success and generosity, hard times, and what God is calling you to.", links: [topic("faith-at-work", "Faith at work"), topic("money-worries-and-job-loss", "Money worries"), topic("money-success-and-generosity", "Success & generosity"), topic("discovering-your-vocation", "Your vocation"), topic("rest-and-leisure", "Rest")] },
      { href: "/category/catholic-life", title: "Life as a Catholic", description: "The rhythms of Catholic life, coming back after serious sin, and Catholic funerals.", links: [topic("catholic-funerals-and-grief", "Funerals & grief"), topic("fasting-and-abstinence", "Fasting"), topic("returning-after-mortal-sin", "Coming back to Confession")] },
      { href: "/start#new-catholic", title: "New and Returning Catholics", description: "After you're received, or if you have been away: Sunday Mass, Confession, prayer, and the Church year.", links: [topic("after-becoming-catholic", "After becoming Catholic"), { href: "/start#after-ocia", label: "Life after OCIA" }, topic("returning-to-the-church", "Coming back to the Church")] },
    ],
  },
  {
    id: "serve",
    title: "Serving Others & the Common Good",
    summary: "The works of mercy and Catholic social teaching",
    icon: icons.heart,
    items: [
      { href: "/topic/works-of-mercy", title: "The Works of Mercy", description: "Feeding the hungry, visiting the sick, comforting and forgiving: how to help others, starting where you are.", links: [topic("works-of-mercy", "How can I help others?"), topic("serving-in-your-parish", "Serve in your parish"), topic("human-life-dignity", "Every human life")] },
      { href: "/topic/what-is-catholic-social-teaching", title: "Catholic Social Teaching", description: "The Church's principles for life in society: dignity, the common good, solidarity, work and care for creation.", links: [topic("what-is-catholic-social-teaching", "What it is"), topic("faith-at-work", "Faith at work"), topic("money-success-and-generosity", "Money & generosity")] },
    ],
  },
];

export default function LivePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <ArtHeader at={["page", "live"]} compactPhone>
        <p className="text-sm font-semibold tracking-wide text-gold-ink uppercase">Live the Faith</p>
        <h1 className="type-h1 mt-1 text-ink">Faith Through Every Season of Life</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Discover God&rsquo;s love, wisdom and guidance in every season of your life. Whether you are celebrating
          life&rsquo;s blessings, seeking direction, facing challenges or growing in faith, discover how to live each
          moment with Christ.
        </p>

      {/* The same in-memory search hand-off as Home and /life: no query in the address. */}
      <SearchHandoffForm role="search" aria-label="Search Catholic Companion" className="relative mt-5 max-w-2xl">
        <label htmlFor="live-search" className="sr-only">What&rsquo;s on your heart? Search Catholic Companion</label>
        <svg {...svg} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-soft">
          <circle cx="11" cy="11" r="7" />
          <path d="m20.5 20.5-4.5-4.5" />
        </svg>
        <input
          id="live-search"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="What’s on your heart?"
          className="min-h-15 w-full rounded-2xl border border-line bg-card pr-4 pl-13 text-lg text-ink shadow-sm transition-colors placeholder:text-ink-soft focus:border-gold-ink focus:outline-none"
        />
      </SearchHandoffForm>

      <nav id="sections" aria-label="Ways into Live" className="mt-5 scroll-mt-6">
        <ul className="grid grid-cols-2 gap-3">
          {WAYS_IN.map((w) => (
            <li key={w.id}>
              <a href={`#${w.id}`} className="group flex h-full min-h-11 items-start gap-3 rounded-xl border border-line bg-card p-3 transition-colors hover:border-gold hover:bg-tint sm:p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent max-sm:hidden">
                  <svg {...svg} className="size-6">{w.icon}</svg>
                </span>
                <span className="min-w-0">
                  <span className="block leading-snug font-semibold text-ink group-hover:text-accent">{w.title}</span>
                  <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{w.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-base text-ink-soft">
          Every question on one page: <Link href="/life" className={textLink}>all of life&rsquo;s seasons</Link>. Ready
          to pray? <Link href="/prayer" className={textLink}>Pray</Link>
        </p>
      </nav>
      </ArtHeader>

      {/* The brief crisis line, as on Faith Through Every Season of Life (/life): the same wording and links, presented
          as a quiet line (final refinement, 2026-12-18) rather than a large yellow panel. Its placement, presentation and
          wording stay subject to clinical and safeguarding review (docs/evidence/live-experience.md). */}
      <CrisisNotice variant="quiet" />
      {/* A link to the virtues list or to a part of "Living your Catholic faith" opens it. */}
      <OpenOnHash />

      {/* #seasons: the anchor of the earlier "Faith Through Every Season of Life" section. */}
      <div id="seasons" className="scroll-mt-6">
        {lifeSeasons.map((season) => (
          <section key={season.id} id={season.id} aria-labelledby={`${season.id}-title`} className="mt-12 scroll-mt-6">
            <SeasonHeader id={season.id} title={season.title} description={season.description} art={artFor("live", season.id)} />
            <ul className="grid gap-4 md:grid-cols-2">
              {season.groups.map((id) => <li key={id}><LifeGroupCard group={getLifeGroup(id)!} /></li>)}
            </ul>
            {season.id === "growth" && (
              <details id="virtues" className="group mt-4 scroll-mt-6 rounded-2xl border border-line bg-card">
                <summary className={summary}>
                  <span>Seven virtues for everyday life<span className="block text-base font-normal text-ink-soft">Faith, hope, charity, prudence, justice, fortitude, temperance</span></span>
                  {chevron}
                </summary>
                <div className="border-t border-line px-4 pt-3 pb-4 sm:px-5">
                <p className="text-base text-ink-soft">
                  Holiness is more than avoiding sin: it is growing, by God&rsquo;s grace, into people who love as Christ loves.
                  The virtues are the habits of that love.
                </p>
                <dl className="mt-3 grid gap-x-6 gap-y-2 md:grid-cols-2">
                  {VIRTUES.map(([v, d]) => (
                    <div key={v}><dt className="inline font-semibold text-ink">{v}: </dt><dd className="inline text-ink-soft">{d}.</dd></div>
                  ))}
                </dl>
                <p className="mt-3"><Link href="/topic/virtues" className={textLink}>What the Church teaches about the virtues</Link></p>
                </div>
              </details>
            )}
            <ToSections />
          </section>
        ))}
      </div>

      <section id="living" aria-labelledby="living-title" className="mt-12 scroll-mt-6">
        <SeasonHeader
          id="living"
          title="Living your Catholic faith"
          description="The Mass and the sacraments, prayer, holiness, your parish and serving others: the life of the Church that carries us through every season."
          art={artFor("live", "living")}
        />
        {/* Final refinement (2026-12-18): the earlier sections (#essentials, #grow, #warfare, #everyday) and #serve as
            compact disclosures, each holding every card it had, with the same links and descriptions. A link to any of
            them, or to anything inside one, opens it (OpenOnHash). */}
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
          {LIVING_GROUPS.map((g) => (
            <details key={g.id} id={g.id} className="group scroll-mt-6">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 hover:bg-tint sm:px-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent">
                  <svg {...svg} className="size-6">{g.icon}</svg>
                </span>
                <span className="min-w-0 flex-1">
                  <h2 id={`${g.id}-title`} className="leading-snug font-semibold text-ink sm:text-lg">{g.title}</h2>
                  <span className="block text-base leading-snug text-ink-soft">{g.summary}</span>
                </span>
                {chevron}
              </summary>
              <div className="border-t border-line px-4 pb-4 sm:px-5">
                <ul className="divide-y divide-line">
                  {g.items.map((item) => (
                    <li key={item.title} className="py-4">
                      <Link href={item.href} className="group/item inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline decoration-line underline-offset-4 hover:decoration-gold">
                        {item.title}
                        <svg {...svg} strokeWidth={2} className="size-4 shrink-0"><path d="m9 6 6 6-6 6" /></svg>
                      </Link>
                      <p className="text-base leading-snug text-ink-soft">{item.description}</p>
                      {item.links && (
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {item.links.map((l) => (
                            <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-3.5 text-base text-accent transition-colors hover:border-gold">{l.label}</Link></li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                {g.id === "serve" && (
                  <div className="mt-2 rounded-xl bg-well/50 p-4">
                    <h3 className="font-semibold text-ink">Catholic social teaching in everyday life</h3>
                    <dl className="mt-2 grid gap-x-6 gap-y-2 md:grid-cols-2">
                      {SOCIAL.map(([v, d]) => (
                        <div key={v}><dt className="inline font-semibold text-ink">{v}: </dt><dd className="inline text-ink-soft">{d}.</dd></div>
                      ))}
                    </dl>
                    <p className="mt-3 text-base text-ink-soft">
                      These principles are the Church&rsquo;s teaching. How best to apply them in law, politics and economics is often a
                      matter of prudential judgment, on which faithful Catholics can disagree.
                    </p>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
        <ToSections />
      </section>
    </div>
  );
}

/** A season's heading: its title and a sentence, beside a small square of its work of art, which is credited. */
function SeasonHeader({ id, title, description, art }: { id: string; title: string; description: string; art?: ReturnType<typeof artFor> }) {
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
            <Link href={`/sacred-art#${art.id}`} className="underline decoration-line underline-offset-4 hover:text-accent">
              <cite className="not-italic">{art.title}</cite>, {art.artist}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
