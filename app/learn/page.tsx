import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard, SectionTitle } from "@/components/cards";
import { quickLink as topic } from "@/components/quick-link";
import { commonArguments } from "@/content";
import { publishedEras, SH_HREF } from "@/content/salvation-history";
import { BELIEFS_HREF } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";
import { HOW_WE_GOT_HREF, SCRIPTURE_HREF } from "@/content/scripture";
import { EXPLORER_HREF, explorerModes } from "@/content/bible-explorer";
import { CH_EXPLORER_HREF, churchModes } from "@/content/church-explorer-modes";
import { JOURNEYS_HREF, journeys } from "@/content/faith-journeys";
import { ArtHeader } from "@/components/artwork";

// The objection count comes from the data, as on Home, so it cannot go stale (NE4A A1; it read "41" while there were 47).
const objectionCount = commonArguments.reduce((n, g) => n + g.items.length, 0);

export const metadata: Metadata = {
  title: "Learn the Faith",
  description: "Learn what the Catholic Church teaches and why: becoming Catholic and OCIA, Catholic Foundations, Scripture and Tradition, the Mass and sacraments, Church history, Mary and the saints, and Advanced Catholic Studies.",
};

// Learn the Faith (NE1, 2026-12-11): the primary destination for Catholic education. It brings together what Discover
// (/explore) and the earlier two-card Learn page offered; /explore renders this same page, so old links, bookmarks
// and its anchors (#start, #understand, #questions, #deeper) keep working. Every card leads to an existing page.

const icons = {
  start: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  learn: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" />,
  beliefs: <path d="M12 3v18M7 8h10" />,
  explorer: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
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
  mass: <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" />,
  story: <path d="M4 20c3-6 5-9 8-9s5 3 8 9M12 11V4M9 6.5h6M4 20h16" />,
  studies: <path d="M4 4h4v16H4zM10 4h4v16h-4zM15.6 4.8l3.8-1 3.4 15.4-3.8 1z" />,
  art: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="m3.5 16.5 5-5 4 4 3-3 5 5" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
};

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="mt-12 scroll-mt-6">
      <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
      <p className="-mt-2 mb-4 max-w-2xl text-ink-soft">{intro}</p>
      {children}
    </section>
  );
}

// A titled group of cards inside a section. Columns follow the text size, as in Start Here.
function Group({ id, title, columns = 3, children }: { id: string; title: string; columns?: 2 | 3; children: React.ReactNode }) {
  return (
    <div role="group" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="type-h3 mb-3 text-ink">
        {title}
      </h3>
      <ul className={`grid items-start gap-3 @min-[45rem]:grid-cols-2 ${columns === 3 ? "@min-[60rem]:grid-cols-3" : ""}`}>{children}</ul>
    </div>
  );
}

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <ArtHeader at={["page", "learn"]}>
        <h1 className="type-h1 text-ink">Learn the Faith</h1>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          What the Catholic Church believes and why: through Scripture, Tradition, history, reason, and the teaching of the
          Church. Learn step by step, or open any question that interests you.
        </p>
      </ArtHeader>

      {/* Three starting points, each for a different person and leading to a different place. */}
      <Section id="start" title="Start Here" intro="Wherever you are coming from, begin here.">
        {/* Columns follow the text size (2026-12-12, reflow): 45rem is exactly 768px and up at the standard text size. */}
        <div className="@container">
        <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-3">
          <li>
            <GuideCard
              compact
              href="/topic/what-do-catholics-believe"
              title="New here? Start here"
              description="Exploring Catholicism for the first time? The Catholic faith in a nutshell, a few minutes' read, with a path to every question."
              icon={icons.beliefs}
              feature
            />
          </li>
          <li>
            <GuideCard
              compact
              href="/start"
              title="The OCIA Companion"
              description="Considering becoming Catholic, or preparing in OCIA (the parish preparation for adults)? The journey and its rites, the faith subject by subject, prayer and your questions."
              icon={icons.start}
              links={[
                { href: "/start#ocia", label: "OCIA subjects" },
                { href: "/start#growth", label: "Spiritual growth" },
                { href: "/category/becoming-catholic", label: "Becoming Catholic" },
              ]}
            />
          </li>
          <li>
            <GuideCard
              compact
              href="/learn/foundations"
              title="Catholic Foundations"
              description="Learning step by step: ten short units on what Catholics believe, and how they worship, pray and live. Free, self-paced, no tests."
              icon={icons.learn}
            />
          </li>
        </ul>
        </div>
      </Section>

      <Section id="understand" title="Understand the Catholic Faith" intro="What the Church believes, where it comes from, how Catholics worship, and the people who lived it.">
        {/* Learn layout (2026-12-14): related cards are grouped (belief and worship, the Bible, the Church's history), and
            each card is only as tall as its content. */}
        <div className="@container space-y-8">
          {/* Connected Faith Journeys (2026-12-16): one belief at a time, from Scripture to everyday life. */}
          <GuideCard
            feature
            level={3}
            href={JOURNEYS_HREF}
            title="How does everything in the Catholic faith fit together?"
            description="Connected Faith Journeys: follow a belief such as the Eucharist from the Bible and the first Christians to what the Church teaches today, the questions people ask, and how to live it."
            icon={icons.beliefs}
            links={journeys.map((j) => ({ href: `${JOURNEYS_HREF}#${j.id}`, label: j.title }))}
          />
          <Group id="belief-and-worship" title="Belief and worship">
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/beliefs"
                title="What Catholics Believe"
                description="God, Jesus Christ, the Holy Spirit, the Church, salvation, and eternal life."
                icon={icons.beliefs}
                links={[topic("who-is-jesus", "Jesus Christ"), topic("what-is-the-trinity", "The Trinity"), topic("how-are-we-saved", "Salvation"), { href: "/category/church", label: "The Church" }]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/sacraments"
                title="The Mass & the Sacraments"
                description="What the sacraments are, what happens at Mass, and why the Eucharist is the center of Catholic life."
                icon={icons.mass}
                links={[
                  topic("what-happens-at-mass", "The Mass, step by step"),
                  { href: "/category/mass", label: "The Mass" },
                  topic("seven-sacraments", "All seven sacraments"),
                  topic("what-is-the-eucharist", "The Eucharist"),
                ]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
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
          </Group>

          <Group id="the-bible" title="The Bible">
            <li className="@min-[45rem]:col-span-2 @min-[60rem]:col-span-3">
              {/* The Bible Explorer (2026-12-14): the flagship way into Scripture, in five modes. */}
              <GuideCard
                feature
                level={4}
                href={EXPLORER_HREF}
                title="Bible Explorer"
                description="Explore the whole Bible: walk the story of salvation era by era with Christ at its center, browse all 73 books, meet its people, follow God's covenants, and trace beliefs such as the Eucharist from the Old Testament to the New."
                icon={icons.explorer}
                links={[...explorerModes.map((m) => ({ href: m.href, label: m.title })), { href: HOW_WE_GOT_HREF, label: "How We Got the Bible" }]}
              />
            </li>
            <li>
              {/* NE4B–NE4C: Sacred Scripture, the books one by one and how the Bible came to us. */}
              <GuideCard
                compact
                level={4}
                href={SCRIPTURE_HREF}
                title="Sacred Scripture"
                description="All 73 books of the Bible introduced one by one, and how the Bible came to us."
                icon={icons.bible}
                links={[
                  { href: `${SCRIPTURE_HREF}#old-testament`, label: "The Old Testament" },
                  { href: `${SCRIPTURE_HREF}#new-testament`, label: "The New Testament" },
                  { href: HOW_WE_GOT_HREF, label: "How We Got the Bible" },
                ]}
              />
            </li>
            <li>
              {/* NE4A A1: the Salvation History journey. Every era is listed on its overview page. */}
              <GuideCard
                compact
                level={4}
                href={SH_HREF}
                title="The Story of Salvation"
                description="The whole story of the Bible, from Creation to the new creation, told era by era."
                icon={icons.story}
                links={[{ href: `${SH_HREF}#eras`, label: `Explore all ${publishedEras.length} eras`, strong: true }]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/bible"
                title="The Bible & Sacred Tradition"
                description="How God speaks through Scripture and Tradition, and how to read the Bible."
                icon={icons.bible}
                links={[topic("what-is-sacred-tradition", "Sacred Tradition"), topic("catholic-bible-books", "The Catholic Bible"), topic("where-to-start-reading-the-bible", "Where to start reading")]}
              />
            </li>
          </Group>

          <Group id="church-history" title="The Church's history" columns={2}>
            <li className="@min-[45rem]:col-span-2">
              {/* The Church History Explorer (2026-12-15): the Church's history in six interconnected modes. */}
              <GuideCard
                feature
                level={4}
                href={CH_EXPLORER_HREF}
                title="Church History Explorer"
                description="Explore two thousand years: follow the story of the Church from Pentecost to today, meet the apostles and those who came after them, all 267 popes, the 21 councils and the saints, and trace beliefs such as the Eucharist from Scripture to the Church's teaching today."
                icon={icons.history}
                links={churchModes.map((m) => ({ href: m.href, label: m.title }))}
              />
            </li>
            <li>
              {/* NE4D: the chronological history, twelve periods from the apostles to today. */}
              <GuideCard
                compact
                level={4}
                href={CHURCH_HISTORY_HREF}
                title="The History of Christ's Church"
                description="Two thousand years, period by period: the martyrs and Fathers, the councils, East and West, the Reformations and the modern Church."
                icon={icons.history}
                links={[
                  { href: `${CHURCH_HISTORY_HREF}#periods`, label: "The twelve periods" },
                  { href: `${CHURCH_HISTORY_HREF}#continuity`, label: "Apostolic continuity" },
                  { href: `${CHURCH_HISTORY_HREF}#difficult-chapters`, label: "Difficult chapters" },
                ]}
              />
            </li>
            <li>
              <GuideCard
                compact
                level={4}
                href="/category/history"
                title="Church Fathers & Historical Topics"
                description="Single questions from history: what the first Christians believed, the Church Fathers, the councils and turning points."
                icon={icons.history}
                links={[topic("early-church", "The early Church"), topic("who-are-the-church-fathers", "Church Fathers"), topic("council-of-nicaea", "Nicaea")]}
              />
            </li>
          </Group>
        </div>
      </Section>

      {/* The questions and objections themselves live in Defend the Faith; this keeps the old /explore#questions anchor. */}
      <Section id="questions" title="Questions & Objections" intro="Honest answers for the curious, the skeptical, and those coming from another faith.">
        <div className="space-y-3">
        <GuideCard
          compact
          href="/apologetics"
          title="Common Questions & Objections"
          description="In Defend the Faith: the objections people most often raise, answered from Scripture, history, reason and Church teaching."
          icon={icons.questions}
          links={[{ href: "/apologetics#arguments", label: `All ${objectionCount} objections` }, { href: "/category/faith-and-reason", label: "Faith & Reason" }, { href: "/apologetics#traditions", label: "Other traditions & religions" }]}
        />
        {/* NE4E: lives in Defend the Faith; reached from here too. */}
        <GuideCard
          compact
          href={BELIEFS_HREF}
          title="Catholic Beliefs Through History"
          description="In Defend the Faith: where Catholic beliefs and practices come from, from Scripture and the earliest evidence to today."
          icon={icons.beliefs}
          links={[
            { href: `${BELIEFS_HREF}/eucharist-and-mass`, label: "The Eucharist" },
            { href: `${BELIEFS_HREF}/papacy-and-succession`, label: "The papacy" },
            { href: `${BELIEFS_HREF}/mary`, label: "Mary" },
          ]}
        />
        </div>
      </Section>

      <Section id="deeper" title="Go Deeper" intro="For study at a university level, with Sunday's Scripture, or in the Church's own sources.">
        <div className="@container space-y-3">
          <GuideCard
            compact
            feature
            href="/learn/studies"
            title="Advanced Catholic Studies"
            description="A structured guide to Catholic philosophy and theology, from college to graduate level, built on primary sources and free scholarship."
            icon={icons.learn}
            links={[
              { href: "/learn/studies", label: "Browse all subjects", strong: true },
              { href: "/learn/studies/introduction", label: "Begin with the introduction" },
              { href: "/learn/studies/sacred-scripture", label: "Sacred Scripture" },
              { href: "/learn/studies/church-history-councils", label: "Church history & the councils" },
            ]}
          />
          <ul className="grid items-start gap-3 @min-[45rem]:grid-cols-2">
            <li>
              <GuideCard compact href="/bible-study" title="Liturgical Bible Study" description="Study each Sunday's readings during the week." icon={icons.bible} />
            </li>
            <li>
              <GuideCard compact href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos." icon={icons.studies} />
            </li>
            <li>
              <GuideCard compact href="/sacred-art" title="Sacred Art" description="The paintings and icons throughout the app: what each shows, who made it and where it is." icon={icons.art} />
            </li>
          </ul>
        </div>
      </Section>

      <div className="mt-12 max-w-3xl rounded-2xl bg-tint px-5 py-5 leading-relaxed">
        <h2 className="font-semibold text-ink">How the learning paths work</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft marker:text-gold-ink">
          <li>Free and self-paced. There are no tests, assignments, grades, certificates, deadlines or accounts.</li>
          <li>Follow the suggested order, or explore any part on its own.</li>
          <li>Completing a path is not a degree or an academic qualification. All seventeen Advanced Studies subjects are a first edition, not yet reviewed by qualified scholars.</li>
          <li>
            Thinking about becoming Catholic? The practical steps and the OCIA companion are in{" "}
            <Link href="/start" className="font-medium text-accent underline underline-offset-2">The OCIA Companion</Link>.
          </li>
        </ul>
      </div>
    </div>
  );
}
