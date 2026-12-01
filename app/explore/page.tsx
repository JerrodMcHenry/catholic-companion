import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard, SectionTitle } from "@/components/cards";
import { quickLink as topic } from "@/components/quick-link";

export const metadata: Metadata = {
  title: "Discover the Faith",
  description: "Explore what Catholics believe and why, through Scripture, history, reason, and the teaching of the Church.",
};

// Discover: what Catholics believe and why. The route stays /explore so existing links and bookmarks keep working.
// F3C: four intentions (start, understand, questions, go deeper). Each card leads to an existing category or page;
// a few quick links go straight to the most-asked topics, and the category page lists the rest.

const icons = {
  start: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  learn: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" />,
  beliefs: <path d="M12 3v18M7 8h10" />,
  saints: (
    <>
      <path d="M8 4.5c1-1 7-1 8 0M7 4.8c-.3.7.2 1.5 1.4 2M17 4.8c.3.7-.2 1.5-1.4 2" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6 21v-1.5a6 6 0 0 1 12 0V21" />
    </>
  ),
  questions: <path d="M3.5 4.5h11v8H8l-4.5 3.5zM14.5 8.5h6v8.5L17 14.5h-5V12.5" />,
  bible: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  history: <path d="M12 2.5v4M10 4.5h4M5.5 21V11L12 6.5l6.5 4.5v10M3 21h18M10 21v-3.5a2 2 0 0 1 4 0V21" />,
  reason: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z" />,
  traditions: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" />
    </>
  ),
  resources: <path d="M4 4h4v16H4zM10 4h4v16h-4zM15.6 4.8l3.8-1 3.4 15.4-3.8 1z" />,
};

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 scroll-mt-6">
      <SectionTitle id={id}>{title}</SectionTitle>
      <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">{intro}</p>
      {children}
    </section>
  );
}

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="type-h1 text-ink">Discover the Faith</h1>
      <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
        Explore the truth of Catholicism through Scripture, history, reason, and the teachings of the Church.
      </p>

      {/* F3C: three starting points, each for a different person and leading to a different place (no intermediate page):
          a first look, becoming Catholic, and the step-by-step course. */}
      <Section id="start" title="Start Your Journey" intro="Wherever you are coming from, begin here.">
        <ul className="grid gap-3 md:grid-cols-3">
          <li>
            <GuideCard
              href="/topic/what-do-catholics-believe"
              title="New here? Start here"
              description="Exploring Catholicism for the first time? The Catholic faith in a nutshell, a few minutes' read, with a path to every question."
              icon={icons.beliefs}
              feature
            />
          </li>
          <li>
            <GuideCard
              href="/start"
              title="Journey to Catholicism"
              description="Considering becoming Catholic, or preparing in OCIA (the parish preparation for adults)? Practical steps and a companion for your sessions."
              icon={icons.start}
            />
          </li>
          <li>
            <GuideCard
              href="/learn/foundations"
              title="Learn the Faith"
              description="Learning step by step: Foundations of the Catholic Faith, ten short units in order. Free, self-paced, no tests."
              icon={icons.learn}
            />
          </li>
        </ul>
      </Section>

      <Section id="understand" title="Understand the Catholic Faith" intro="What the Church believes, where it comes from, and the people who lived it.">
        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <GuideCard
              href="/category/beliefs"
              title="What Catholics Believe"
              description="God, Jesus Christ, the Holy Spirit, the Church, salvation, and eternal life."
              icon={icons.beliefs}
              links={[topic("who-is-jesus", "Jesus Christ"), topic("what-is-the-trinity", "The Trinity"), topic("how-are-we-saved", "Salvation"), { href: "/category/church", label: "The Church" }]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/bible"
              title="The Bible & Sacred Tradition"
              description="How God speaks through Scripture and Tradition, and how to read the Bible."
              icon={icons.bible}
              links={[topic("what-is-sacred-tradition", "Sacred Tradition"), topic("catholic-bible-books", "The Catholic Bible"), topic("where-to-start-reading-the-bible", "Where to start reading")]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/mary-and-the-saints"
              title="Mary, Saints & Martyrs"
              description="The Blessed Virgin Mary, and lives of faith, courage and holiness throughout history."
              icon={icons.saints}
              links={[
                // Each opens its collection on the category page (ids in content/saints.ts); every collection is linked.
                { href: "/category/mary-and-the-saints#mary", label: "The Blessed Virgin Mary" },
                { href: "/category/mary-and-the-saints#young-saints", label: "Young Saints & Martyrs" },
                { href: "/category/mary-and-the-saints#martyrs", label: "Christian Martyrs" },
                { href: "/category/mary-and-the-saints#understanding", label: "Understanding the Saints" },
                { href: "/category/mary-and-the-saints#doctors", label: "Doctors of the Church" },
                { href: "/category/mary-and-the-saints#modern", label: "Modern Saints" },
              ]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/history"
              title="The Early Church & Church History"
              description="What the first Christians believed, and the councils and turning points since."
              icon={icons.history}
              links={[topic("early-church", "The early Church"), topic("who-are-the-church-fathers", "Church Fathers"), topic("council-of-nicaea", "Nicaea")]}
            />
          </li>
        </ul>
      </Section>

      <Section id="questions" title="Questions, Doubts & Objections" intro="Honest answers for the curious, the skeptical, and those coming from another faith.">
        <ul className="grid gap-3 md:grid-cols-2">
          <li className="md:col-span-2">
            <GuideCard
              href="/apologetics"
              title="Common Questions & Objections"
              description="The questions and objections people most often raise, answered with Scripture, history, and Church teaching."
              icon={icons.questions}
              links={[
                topic("sola-scriptura", "Scripture & Tradition"),
                topic("why-honor-mary", "Mary"),
                topic("why-confess-to-a-priest", "Confession"),
                topic("real-presence", "The Eucharist"),
                { href: "/apologetics#arguments", label: "All 41 objections" },
              ]}
            />
          </li>
          <li>
            <GuideCard
              href="/category/faith-and-reason"
              title="Faith & Reason"
              description="Truth, the existence of God, and how faith and science fit together."
              icon={icons.reason}
              links={[topic("does-god-exist", "Does God exist?"), topic("what-is-truth", "What is truth?"), topic("faith-and-science", "Faith & science")]}
            />
          </li>
          <li>
            <GuideCard
              href="/apologetics#traditions"
              title="Other Christian Traditions & Religions"
              description="What other churches and religions believe, and how Catholic belief compares."
              icon={icons.traditions}
              links={[
                topic("catholic-and-protestant-differences", "Protestants"),
                topic("catholic-and-orthodox-differences", "Orthodox"),
                topic("catholics-and-muslims", "Islam"),
              ]}
            />
          </li>
        </ul>
      </Section>

      <Section id="deeper" title="Go Deeper" intro="For study at a university level, with Sunday's Scripture, or in the Church's own sources.">
        <ul className="grid gap-3 md:grid-cols-3">
          <li>
            <GuideCard href="/learn/studies" title="Advanced Catholic Studies" description="College-level philosophy and theology, lesson by lesson." icon={icons.learn} />
          </li>
          <li>
            <GuideCard href="/bible-study" title="Liturgical Bible Study" description="Study each Sunday's readings during the week." icon={icons.bible} />
          </li>
          <li>
            <GuideCard href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos." icon={icons.resources} />
          </li>
        </ul>
        <p className="mt-4">
          <Link href="/learn" className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
            How the two learning paths fit together
          </Link>
        </p>
      </Section>
    </div>
  );
}
