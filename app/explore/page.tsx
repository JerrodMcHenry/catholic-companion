import type { Metadata } from "next";
import { GuideCard } from "@/components/cards";
import { quickLink as topic } from "@/components/quick-link";

export const metadata: Metadata = {
  title: "Discover the Faith",
  description: "Explore what Catholics believe and why, through Scripture, history, reason, and the teaching of the Church.",
};

// Discover: what Catholics believe and why. The route stays /explore so existing links and bookmarks keep working.
// Each card leads to an existing category or page; its quick links go straight to the most-asked topics.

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

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="type-h1 text-ink">Discover the Faith</h1>
      <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
        Explore the truth of Catholicism through Scripture, history, reason, and the teachings of the Church.
      </p>

      {/* F3B: one prominent starting point for newcomers (F1-07). The other cards say plainly who they are for. */}
      <div className="mt-6">
        <GuideCard
          level={2}
          href="/learn/foundations"
          title="New here? Start here"
          description="Foundations of the Catholic Faith: ten short units on what Catholics believe, and how they worship, pray and live. For anyone, believer or not."
          icon={icons.learn}
          feature
        />
      </div>

      <div className="mt-3">
        <GuideCard
          level={2}
          href="/start"
          title="Journey to Catholicism"
          description="Thinking about becoming Catholic, or already preparing in OCIA (the parish preparation for adults)? Practical steps, a companion for your sessions, and what comes after."
          icon={icons.start}
          links={[{ href: "/find-a-parish", label: "Find a parish near you" }]}
        />
      </div>

      <div className="mt-3">
        <GuideCard
          level={2}
          href="/learn"
          title="Learn the Faith"
          description="Two step-by-step paths: Foundations for beginners, and Advanced Catholic Studies for college-level philosophy and theology. Free, self-paced, no tests."
          icon={icons.learn}
          links={[
            { href: "/learn/foundations", label: "Foundations of the Catholic Faith" },
            { href: "/learn/studies", label: "Advanced Catholic Studies" },
          ]}
        />
      </div>

      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        <li className="md:col-span-2">
          <GuideCard
            level={2}
            href="/category/beliefs"
            title="What Catholics Believe"
            description="God, Jesus Christ, the Holy Spirit, the Church, salvation, and eternal life."
            icon={icons.beliefs}
            links={[
              topic("who-is-god", "God"),
              topic("who-is-jesus", "Jesus Christ"),
              topic("who-is-the-holy-spirit", "The Holy Spirit"),
              topic("what-is-the-trinity", "The Trinity"),
              topic("creation", "Creation"),
              topic("original-sin", "Original sin"),
              topic("how-are-we-saved", "Salvation"),
              { href: "/category/church", label: "The Church" },
              topic("who-is-mary", "Mary"),
              topic("what-is-a-saint", "Saints"),
              topic("what-happens-when-we-die", "Eternal life"),
            ]}
          />
        </li>
        <li className="md:col-span-2">
          <GuideCard
            level={2}
            href="/category/mary-and-the-saints"
            title="Mary, Saints & Martyrs"
            description="Discover the Blessed Virgin Mary and inspiring lives of faith, courage, sacrifice and holiness throughout history."
            icon={icons.saints}
            links={[
              // Each opens its collection on the category page (ids in content/saints.ts).
              { href: "/category/mary-and-the-saints#mary", label: "The Blessed Virgin Mary" },
              { href: "/category/mary-and-the-saints#young-saints", label: "Young Saints & Martyrs" },
              { href: "/category/mary-and-the-saints#martyrs", label: "Christian Martyrs" },
              { href: "/category/mary-and-the-saints#understanding", label: "Understanding the Saints" },
              { href: "/category/mary-and-the-saints#doctors", label: "Doctors of the Church" },
              { href: "/category/mary-and-the-saints#modern", label: "Modern Saints" },
              { href: "/category/mary-and-the-saints", label: "All Saints" },
            ]}
          />
        </li>
        <li className="md:col-span-2">
          <GuideCard
            level={2}
            href="/apologetics"
            title="Common Questions & Objections"
            description="Honest answers to the questions and objections people most often raise, with Scripture, history, and Church teaching."
            icon={icons.questions}
            links={[
              topic("sola-scriptura", "Scripture & Tradition"),
              topic("what-is-the-magisterium", "Church authority"),
              topic("what-is-the-pope", "The pope"),
              topic("why-honor-mary", "Mary"),
              topic("praying-to-saints", "Saints"),
              topic("faith-and-works", "Faith & works"),
              topic("why-confess-to-a-priest", "Confession"),
              topic("purgatory", "Purgatory"),
              topic("real-presence", "The Eucharist"),
              topic("did-jesus-found-a-church", "Church history"),
              { href: "/apologetics#arguments", label: "All 41 objections" },
            ]}
          />
        </li>
        <li>
          <GuideCard
            level={2}
            href="/category/bible"
            title="The Bible & Sacred Tradition"
            description="How God speaks through Scripture and Tradition, and how to read the Bible."
            icon={icons.bible}
            links={[topic("what-is-sacred-tradition", "Sacred Tradition"), topic("catholic-bible-books", "The Catholic Bible"), topic("where-to-start-reading-the-bible", "Where to start reading"), { href: "/bible-study", label: "Liturgical Bible Study" }]}
          />
        </li>
        <li>
          <GuideCard
            level={2}
            href="/category/history"
            title="The Early Church & Church History"
            description="What the first Christians believed, and the councils and turning points since."
            icon={icons.history}
            links={[topic("early-church", "The early Church"), topic("who-are-the-church-fathers", "Church Fathers"), topic("council-of-nicaea", "Nicaea")]}
          />
        </li>
        <li>
          <GuideCard
            level={2}
            href="/category/faith-and-reason"
            title="Faith & Reason"
            description="Truth, the existence of God, and how faith and science fit together."
            icon={icons.reason}
            links={[topic("what-is-truth", "What is truth?"), topic("does-god-exist", "Does God exist?"), topic("faith-and-science", "Faith & science")]}
          />
        </li>
        <li>
          <GuideCard
            level={2}
            href="/apologetics#traditions"
            title="Other Christian Traditions & Religions"
            description="What other churches and religions believe, and how Catholic belief compares."
            icon={icons.traditions}
            links={[
              topic("catholic-and-protestant-differences", "Protestants"),
              topic("catholic-and-orthodox-differences", "Orthodox"),
              topic("catholics-and-muslims", "Islam"),
              topic("do-all-religions-lead-to-god", "All religions?"),
            ]}
          />
        </li>
        <li className="md:col-span-2">
          <GuideCard
            level={2}
            href="/resources"
            title="Trusted Catholic Resources"
            description="Scripture, Church documents, the Church Fathers, books, articles, and videos."
            icon={icons.resources}
          />
        </li>
      </ul>
    </div>
  );
}
