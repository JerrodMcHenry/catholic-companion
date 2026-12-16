import type { Metadata } from "next";
import { GuideCard, SectionTitle } from "@/components/cards";
import { CrisisNotice } from "@/components/crisis-notice";
import { quickLink as topic } from "@/components/quick-link";
import { lifeGroups } from "@/content";
import { ArtHeader } from "@/components/artwork";

export const metadata: Metadata = {
  title: "Live the Catholic Faith",
  description: "Live the faith in every season of life: hope in suffering and grief, family and work, the moral life and virtue, spiritual warfare, the Mass and Confession, and your parish.",
};

// Live the Faith (NE1, 2026-12-11): the primary destination for living the faith day to day. Faith Through Every
// Season of Life (/life) comes first and stays its own page; Spiritual Warfare (/category/spiritual-warfare) is
// kept whole and linked here. Learning about becoming Catholic, the Mass and the sacraments moved to Learn, and
// prayer to Pray; each is linked where it helps. Every card leads to an existing category, topic or page, and the
// section anchors from before NE1 (#essentials, #grow) are kept.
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

// An in-page menu, as on Pray and Defend, so each part is one tap away on a phone.
const MENU: [string, string][] = [["seasons", "Every season of life"], ["warfare", "Spiritual warfare"], ["grow", "Holiness"], ["essentials", "Mass & Confession"], ["everyday", "Everyday life"]];

export default function LivePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <ArtHeader at={["page", "live"]}>
        <h1 className="type-h1 text-ink">Live the Faith</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Put your faith into practice and grow closer to Jesus Christ in every season of life: at home, at work, in your
          parish, and in times of joy and of sorrow.
        </p>
      </ArtHeader>
      <nav aria-label="On this page" className="mt-5">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {MENU.map(([id, label]) => (
            <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* The brief crisis line, as on Faith Through Every Season of Life (/life), which the Life tab opened before NE1.
          Existing component and wording; its placement and wording stay subject to clinical and safeguarding review. */}
      <CrisisNotice variant="brief" />

      <section id="seasons" aria-labelledby="seasons-title" className="mt-8 scroll-mt-6">
        <SectionTitle id="seasons-title">Faith Through Every Season of Life</SectionTitle>
        <GuideCard
          href="/life"
          title="What’s on your heart?"
          description="God's love, mercy and hope in joy and in sorrow: comfort, guidance and gratitude for whatever you are living through, including grief, fear, suffering and hardship."
          icon={icons.heart}
          feature
          links={lifeGroups.map((g) => ({ href: `/life#life-${g.id}`, label: g.title }))}
        />
      </section>

      <section id="grow" aria-labelledby="grow-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="grow-title">Grow in Holiness</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard
              href="/category/morality"
              title="Living a Moral Life"
              description="Conscience, the commandments, sin, and the dignity of every person."
              icon={icons.moral}
              links={[topic("how-catholics-decide-right-and-wrong", "Right & wrong"), topic("conscience", "Conscience"), topic("ten-commandments", "Ten Commandments"), topic("what-is-catholic-social-teaching", "Social teaching")]}
            />
          </li>
          <li>
            <GuideCard
              href="/topic/virtues"
              title="Growing in Holiness"
              description="The virtues, a daily spiritual life, and overcoming sin by God's grace."
              icon={icons.holiness}
              links={[topic("virtues", "The virtues"), topic("daily-spiritual-life", "Daily spiritual life"), topic("temptation", "Resisting temptation")]}
            />
          </li>
          <li id="warfare" className="scroll-mt-6 md:col-span-2">
            <GuideCard
              href="/category/spiritual-warfare"
              title="Spiritual Warfare"
              description="Understand the battle and grow stronger in Christ: the spiritual world, temptation, virtue, and the Church's teaching on spiritual protection."
              icon={icons.shield}
              links={[
                { href: "/category/spiritual-warfare#spiritual-world", label: "The spiritual world" },
                { href: "/category/spiritual-warfare#temptation", label: "Temptation & virtue" },
                { href: "/category/spiritual-warfare#strengthen", label: "Strengthen your spiritual life" },
                { href: "/category/spiritual-warfare#further", label: "Further understanding" },
              ]}
            />
          </li>
          <li className="md:col-span-2">
            <GuideCard
              href="/prayer"
              title="A Life of Prayer"
              description="Pray: the Rosary, prayers for every part of the day, and novenas and devotions."
              icon={icons.pray}
              links={[
                { href: "/prayer/morning", label: "Morning prayer" },
                { href: "/prayer/rosary", label: "The Rosary" },
                { href: "/novenas-and-devotions", label: "Novenas and devotions" },
                { href: "/prayer/seasons-of-life", label: "Prayer in every season" },
              ]}
            />
          </li>
        </ul>
      </section>

      <section id="essentials" aria-labelledby="essentials-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="essentials-title">Mass, Confession and Your Parish</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard
              href="/topic/what-happens-at-mass"
              title="Going to Mass"
              description="What happens at Mass, what to say and do, and why, step by step."
              icon={icons.mass}
              links={[topic("first-time-at-mass", "Your first Mass"), topic("mass-responses", "Responses"), topic("mass-postures", "Postures"), topic("how-to-receive-communion", "Receiving Communion"), topic("who-can-receive-communion", "Who can receive?")]}
            />
          </li>
          <li>
            <GuideCard
              href="/topic/how-to-go-to-confession"
              title="How to Go to Confession"
              description="What to do and say, step by step, including how to examine your conscience."
              icon={icons.confession}
              links={[topic("confession", "What is Confession?"), { href: "/examination-of-conscience", label: "Examination of conscience" }, topic("mortal-and-venial-sin", "Mortal & venial sin"), topic("returning-after-mortal-sin", "After serious sin")]}
            />
          </li>
          <li>
            <GuideCard
              href="/find-a-parish"
              title="Find a Parish"
              description="Find a Catholic church near you for Mass, Confession, or to ask about becoming Catholic."
              icon={icons.parish}
            />
          </li>
          <li>
            <GuideCard
              href="/topic/serving-in-your-parish"
              title="Parish Life"
              description="Belonging to a parish community, and serving in it."
              icon={icons.life}
              links={[topic("why-go-to-mass-on-sunday", "Sunday Mass"), topic("holy-days-of-obligation", "Holy days"), topic("fasting-and-abstinence", "Fasting & abstinence")]}
            />
          </li>
        </ul>
      </section>

      <section id="everyday" aria-labelledby="everyday-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="everyday-title">Everyday Catholic Life</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard
              href="/life#life-family"
              title="Love, Family & Relationships"
              description="Marriage, children, and keeping faith when your family does not share it."
              icon={icons.family}
              links={[topic("marriage-sacrament", "Marriage"), topic("raising-children-in-faith", "Raising children in faith"), topic("infant-baptism", "Baptizing a baby")]}
            />
          </li>
          <li>
            <GuideCard
              href="/life#life-work"
              title="Work, Money & Vocation"
              description="Work, success and generosity, hard times, and what God is calling you to."
              icon={icons.work}
              links={[topic("money-worries-and-job-loss", "Money worries"), topic("money-success-and-generosity", "Success & generosity"), topic("discovering-your-vocation", "Your vocation")]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/catholic-life"
              title="Life as a Catholic"
              description="The rhythms of Catholic life, coming back after serious sin, and Catholic funerals."
              icon={icons.life}
              links={[topic("catholic-funerals-and-grief", "Funerals & grief"), topic("fasting-and-abstinence", "Fasting"), topic("returning-after-mortal-sin", "Coming back to Confession")]}
            />
          </li>
          <li>
            <GuideCard
              href="/start#new-catholic"
              title="New and Returning Catholics"
              description="After you're received, or if you have been away: Sunday Mass, Confession, prayer, and the Church year."
              icon={icons.path}
              links={[topic("after-becoming-catholic", "After becoming Catholic"), { href: "/start#after-ocia", label: "Life after OCIA" }, topic("returning-to-the-church", "Coming back to the Church")]}
            />
          </li>
        </ul>
      </section>
    </div>
  );
}
