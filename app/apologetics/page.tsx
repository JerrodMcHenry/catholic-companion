import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, SectionTitle, TopicList } from "@/components/cards";
import { Chips } from "@/components/topic-lists";
import { commonArguments, commonQuestions, comparisonTopics, debateTopics, getTopic, hasPage, topicsFor, topicsIn, traditions } from "@/content";
import { studiesSubjects } from "@/content/studies";
import { BELIEFS_HREF } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF } from "@/content/church-history";

// Defend the Faith (NE1, 2026-12-11; "Common Questions & Objections" before). The route and internal ids stay
// "apologetics", and the anchors #questions, #arguments and #traditions are kept. Every objection is visible without
// opening anything; the foundations groups gather existing topics by the kind of evidence they explain.
export const metadata: Metadata = {
  title: "Defend the Faith: Common Questions & Objections",
  description: "Clear, respectful answers to common questions and objections about the Catholic faith, with Scripture, early Christian sources, history, reason and Church teaching.",
};

const otherChristians = ["catholic-and-protestant-differences", "catholic-and-orthodox-differences"];
// Existing topics, grouped for finding them; the topics themselves are unchanged.
const foundations = [
  {
    id: "scripture",
    title: "Biblical foundations",
    intro: "Where Catholic beliefs are found in Scripture, and how Scripture and Tradition belong together.",
    slugs: ["sola-scriptura", "what-is-sacred-tradition", "catholic-bible-books", "inspiration-of-scripture", "trinity-in-scripture", "mass-in-scripture", "peter-the-rock", "how-to-read-the-bible"],
  },
  {
    id: "history",
    title: "Historical foundations",
    intro: "What history shows about Jesus, the first Christians, the Fathers, and the councils.",
    slugs: ["did-jesus-exist", "was-jesus-crucified", "resurrection", "early-church", "who-are-the-church-fathers", "fathers-on-the-eucharist", "council-of-nicaea", "did-jesus-found-a-church", "apostolic-succession", "great-schism", "protestant-reformation", "church-history-overview"],
  },
  {
    id: "reason",
    title: "Faith and reason",
    intro: "Truth, the existence of God, evil and suffering, and how faith and science fit together.",
    slugs: ["what-is-truth", "does-god-exist", "problem-of-evil", "faith-and-science", "creation-and-evolution"],
  },
];
const MENU: [string, string][] = [["arguments", "Objections"], ["questions", "Common questions"], ["scripture", "Scripture"], ["history", "History"], ["reason", "Faith & reason"], ["traditions", "Other traditions"], ["resources", "Resources"]];
const studies = ["apologetics-evangelization", "ecumenism-orthodoxy-religions", "faith-science-technology"].map((slug) => {
  const s = studiesSubjects.find((x) => x.slug === slug && x.status === "published");
  if (!s) throw new Error(`Content error: Defend the Faith links Advanced Studies subject "${slug}", which is not published`);
  return s;
});

export default function DefendPage() {
  const traditionPages = traditions.filter((t) => !t.parent && hasPage(t));
  const shown = new Set([
    ...commonArguments.flatMap((g) => g.items.map((i) => i.slug)),
    ...commonQuestions,
    ...comparisonTopics,
    ...foundations.flatMap((f) => f.slugs),
  ]);
  // Everything else with objections and responses stays on the page, after the main lists.
  const more = [...debateTopics, ...topicsIn("objections")].filter((t, i, all) => !shown.has(t.slug) && all.indexOf(t) === i);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="type-h1 text-ink">Defend the Faith</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Answers to the questions and objections people most often meet when they look into the Catholic faith. Each answer
        explains what the Church actually teaches and points you to the Scripture, early Christian writings, and Church
        documents, so you can weigh the evidence yourself.
      </p>
      <nav aria-label="On this page" className="mt-5">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {MENU.map(([id, label]) => (
            <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium whitespace-nowrap text-accent hover:border-gold">{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* NE1: every objection visible, under its group's heading; none is hidden in a disclosure. */}
      <section id="arguments" aria-labelledby="arguments-title" className="mt-10 scroll-mt-6">
        <SectionTitle id="arguments-title">Common objections and Catholic responses</SectionTitle>
        <p className="-mt-2 mb-2 leading-relaxed text-ink-soft">Each objection links to a full answer.</p>
        <div className="space-y-6">
          {commonArguments.map((g, gi) => (
            <div key={g.group}>
              <h3 id={`objections-${gi + 1}`} className="type-h3 text-ink">{g.group}</h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {g.items.map((item) => (
                  <li key={item.claim}>
                    <Link href={`/topic/${item.slug}`} className="group flex min-h-12 items-center gap-3 py-2.5 transition-colors">
                      <span className="flex-1">
                        <span className="block leading-snug font-medium text-ink group-hover:text-accent">&ldquo;{item.claim}&rdquo;</span>
                        <span className="mt-0.5 block text-base leading-snug text-ink-soft">Answered in: {getTopic(item.slug)!.question}</span>
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="questions" aria-labelledby="questions-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="questions-title">Questions people often ask</SectionTitle>
        <TopicList topics={topicsFor(commonQuestions)} />
      </section>

      {foundations.map((f) => (
        <section key={f.id} id={f.id} aria-labelledby={`${f.id}-title`} className="mt-12 scroll-mt-6">
          <SectionTitle id={`${f.id}-title`}>{f.title}</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">{f.intro}</p>
          {/* NE4E–NE4D: the two historical sections, before the topics that answer single questions. */}
          {/* NE6: the Scripture section's companion for questions about the canon and the Bible's history. */}
          {f.id === "scripture" && (
            <ul className="mb-5 space-y-3">
              <li>
                <CardLink href="/learn/scripture/how-we-got-the-bible" eyebrow="Learn" title="How We Got the Bible" description="Inspiration, the canon, manuscripts and translations: how the Church received and handed on the Scriptures." />
              </li>
            </ul>
          )}
          {f.id === "history" && (
            <ul className="mb-5 space-y-3">
              <li>
                <CardLink href={BELIEFS_HREF} eyebrow="Catholic Beliefs Through History" title="Where Catholic beliefs come from" description="The Eucharist, the papacy, Mary, the sacraments, purgatory, the Rosary and more: from Scripture and the earliest evidence to today." />
              </li>
              <li>
                <CardLink href={CHURCH_HISTORY_HREF} eyebrow="Learn" title="The History of Christ's Church" description="Two thousand years, period by period, with the evidence for apostolic continuity and the difficult chapters told honestly." />
              </li>
            </ul>
          )}
          <Chips slugs={f.slugs} more={f.id === "reason" ? [{ href: "/category/faith-and-reason", label: "Faith and Reason" }] : f.id === "history" ? [{ href: "/category/history", label: "Church History" }] : []} />
        </section>
      ))}

      <section id="traditions" aria-labelledby="traditions-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="traditions-title">Other Christian traditions and religions</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          What other churches, religions, and worldviews believe, in their own words, and how Catholic belief compares.
        </p>
        <h3 id="christians-title" className="type-h3 mb-3 scroll-mt-6 text-ink">Catholics and other Christians</h3>
        <TopicList topics={topicsFor(otherChristians)} />
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {traditionPages.filter((t) => t.group === "christian").map((t) => (
            <li key={t.slug}><CardLink href={`/apologetics/${t.slug}`} title={t.name} /></li>
          ))}
        </ul>
        <h3 className="type-h3 mt-8 mb-3 text-ink">Other religions and worldviews</h3>
        <TopicList topics={topicsFor(comparisonTopics.filter((s) => !otherChristians.includes(s)))} />
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {traditionPages.filter((t) => t.group !== "christian").map((t) => (
            <li key={t.slug}><CardLink href={`/apologetics/${t.slug}`} title={t.name} /></li>
          ))}
        </ul>
      </section>

      {more.length > 0 && (
        <section id="more" aria-labelledby="more-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="more-title">More answers to objections</SectionTitle>
          <Chips slugs={more.map((t) => t.slug)} />
        </section>
      )}

      <section id="resources" aria-labelledby="resources-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="resources-title">Apologetics resources</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">Go further with free, structured study and trusted sources.</p>
        <ul className="space-y-3">
          {studies.map((s) => (
            <li key={s.slug}>
              <CardLink href={`/learn/studies/${s.slug}`} eyebrow="Advanced Catholic Studies" title={s.title} description={s.description} />
            </li>
          ))}
          <li>
            <CardLink href="/resources" title="Trusted Catholic Resources" description="Scripture, Church documents, the Church Fathers, books, articles, and videos, each linked to the original." />
          </li>
        </ul>
      </section>
    </div>
  );
}
