import type { Metadata } from "next";
import { GuideCard, SectionTitle } from "@/components/cards";
import { quickLink as topic } from "@/components/quick-link";

export const metadata: Metadata = {
  title: "Live the Catholic Faith",
  description: "Become Catholic, take part in the Mass and the sacraments, learn to pray, and grow closer to Jesus Christ in everyday life.",
};

// Live the Faith: becoming Catholic, taking part in the life of the Church, and growing in holiness.
// Every card leads to an existing category or guide; nothing here is new content.

const icons = {
  becoming: <path d="M12 3s6 6.4 6 10.9A6 6 0 0 1 6 13.9C6 9.4 12 3 12 3z" />,
  mass: <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" />,
  confession: (
    <>
      <circle cx="8" cy="16" r="4" />
      <path d="m11 13 8.5-8.5M16 8l2 2M14 10l2 2" />
    </>
  ),
  pray: <path d="M12 2.5c1.6 1.5 1.6 3.2 0 4.5-1.6-1.3-1.6-3 0-4.5zM9 10h6v11H9zM6 21h12" />,
  path: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  sacraments: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  prayer: <path d="M12 21a7 7 0 0 0 7-7c0-3-2-5.5-4-7.5-.5 2-1.5 3-3 3.5.5-3-1-6-3-7.5C9 6 5 8.5 5 14a7 7 0 0 0 7 7z" />,
  moral: <path d="M12 3v18M7.5 21h9M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zm14 0-3 6a3 3 0 0 0 6 0z" />,
  holiness: <path d="M12 21v-9m0 0C12 8.5 9.5 6 5 6c0 4 2.7 6 7 6zm0 2c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5zM7.5 21h9" />,
  calendar: <path d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 14h2M13 14h2M9 17h2" />,
  life: <path d="M3 10.5 12 3l9 7.5M5.5 8.5V21h13V8.5M12 11.5v6M9.5 14h5" />,
};

export default function LivePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="type-h1 text-ink">Live the Catholic Faith</h1>
      <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">Put your faith into practice and grow closer to Jesus Christ in everyday life.</p>

      <section aria-labelledby="essentials" className="mt-8">
        <SectionTitle id="essentials">Essential Guides</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard
              href="/category/becoming-catholic"
              title="Becoming Catholic"
              description="OCIA, finding a parish, and the path into the Church."
              icon={icons.becoming}
              links={[topic("what-is-ocia", "What is OCIA?"), topic("finding-a-parish", "Find a parish"), topic("how-to-become-catholic", "How to become Catholic")]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/mass"
              title="Understanding the Mass"
              description="What happens at Mass, what to say and do, and why."
              icon={icons.mass}
              links={[
                topic("what-happens-at-mass", "Step by step"),
                topic("first-time-at-mass", "Your first Mass"),
                topic("mass-responses", "Responses"),
                topic("mass-postures", "Postures"),
                topic("how-to-receive-communion", "Receiving Communion"),
                topic("who-can-receive-communion", "Who can receive?"),
              ]}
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
              href="/topic/how-to-pray"
              title="How to Pray"
              description="Simple ways to begin talking with God every day."
              icon={icons.pray}
              links={[topic("basic-catholic-prayers", "Basic prayers"), topic("our-father", "The Our Father"), topic("the-rosary", "The Rosary")]}
            />
          </li>
        </ul>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          <li className="md:col-span-2">
            <GuideCard
              href="/find-a-parish"
              title="Find a Parish"
              description="Find a Catholic church near you for Mass, Confession, or to ask about becoming Catholic."
              icon={
                <>
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                  <path d="M12 7v5M9.5 9h5" />
                </>
              }
            />
          </li>
          <li>
            <GuideCard href="/start#ocia" title="I'm in OCIA" description="The OCIA companion: teachings, prayers, and preparation to review between sessions." icon={icons.path} />
          </li>
          <li>
            <GuideCard href="/start#new-catholic" title="I'm a new Catholic" description="After you're received: Sunday Mass, Confession, prayer, and the Church year." icon={icons.path} />
          </li>
        </ul>
      </section>

      <section aria-labelledby="grow" className="mt-12">
        <SectionTitle id="grow">Grow in Your Faith</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          <li className="md:col-span-2">
            <GuideCard
              href="/prayer"
              title="Prayer Companion"
              description="Learn to pray, and find prayers for morning, day and evening, the Rosary, the Divine Mercy Chaplet and every season of life."
              icon={icons.pray}
              links={[
                { href: "/prayer/morning", label: "Morning prayer" },
                { href: "/prayer/evening", label: "Evening prayer" },
                { href: "/prayer/rosary", label: "The Rosary" },
                { href: "/prayer/essential-prayers", label: "Essential prayers" },
                { href: "/bible-study", label: "Sunday Bible study" },
              ]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/sacraments"
              title="The Seven Sacraments"
              description="Baptism, Confirmation, the Eucharist, Confession, Anointing, Holy Orders, and Marriage."
              icon={icons.sacraments}
              links={[topic("seven-sacraments", "All seven"), topic("what-is-the-eucharist", "The Eucharist"), topic("eucharistic-adoration", "Adoration")]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/prayer"
              title="Prayer & Devotion"
              description="Catholic prayers, the Rosary, and growing in prayer."
              icon={icons.prayer}
              links={[topic("what-is-prayer", "What is prayer?"), topic("the-rosary", "The Rosary"), { href: "/novenas-and-devotions", label: "Novenas and devotions" }]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/morality"
              title="Living a Moral Life"
              description="Conscience, the commandments, sin, and the dignity of every person."
              icon={icons.moral}
              links={[topic("how-catholics-decide-right-and-wrong", "Right & wrong"), topic("conscience", "Conscience"), topic("ten-commandments", "Ten Commandments")]}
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
          <li>
            <GuideCard
              href="/category/church-year"
              title="The Catholic Calendar"
              description="The seasons of the Church year, holy days, Lent, and Easter."
              icon={icons.calendar}
              links={[topic("liturgical-year", "The Church year"), topic("holy-days-of-obligation", "Holy days"), { href: "/liturgical-calendar", label: "Liturgical calendar" }, { href: "/spiritual-journeys", label: "Seasonal journeys" }]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/catholic-life"
              title="Life as a Catholic"
              description="Life after becoming Catholic, coming back to the Church, and times of grief."
              icon={icons.life}
              links={[topic("after-becoming-catholic", "After becoming Catholic"), topic("returning-to-the-church", "Coming back"), topic("catholic-funerals-and-grief", "Funerals & grief")]}
            />
          </li>
        </ul>
      </section>
    </div>
  );
}
