import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/cards";
import { SaveButton } from "@/components/save-button";
import { FaithJourneys, type JourneyItem, type JourneyView, type StageView } from "@/components/faith-journeys";
import { getTopic } from "@/content";
import { linkKinds, themes } from "@/content/bible-explorer";
import { beliefPath, beliefs, claimLabel, councils, links, yearOf } from "@/content/church-explorer";
import { findSubject, subjectHref } from "@/content/apologetics";
import { traditions } from "@/content/traditions";
import { journeyStages, journeys, type JourneyStageId } from "@/content/faith-journeys";
import { artFor } from "@/content/art";

export const metadata: Metadata = {
  title: "Connected Faith Journeys",
  description:
    "How does everything in the Catholic faith fit together? Follow the Eucharist, Mary, Baptism, Confession and other beliefs from Scripture through history to Catholic teaching, common questions and everyday life.",
};

const topic = (slug: string) => {
  const t = getTopic(slug);
  if (!t) throw new Error(`Faith journeys: no topic ${slug}`);
  return t;
};
/** The first sentence of a summary (two if the first is very short), for a one-line note. */
const lead = (s: string) => {
  const parts = s.split(/(?<=[.!?])\s+(?=[A-Z“"])/);
  return parts[0].length < 60 && parts[1] ? `${parts[0]} ${parts[1]}` : parts[0];
};
const kindOf = Object.fromEntries(linkKinds.map((k) => [k.kind, k.label]));
const traditionName = Object.fromEntries(traditions.map((t) => [t.slug, t.name]));
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function view(): JourneyView[] {
  return journeys.map((j, ji) => {
    const theme = j.theme ? themes.find((t) => t.id === j.theme)! : undefined;
    const belief = beliefs.find((b) => b.slug === j.belief)!;
    const path = beliefPath(belief);
    const chosen = path.filter((m) => m.stage !== "scripture" && m.stage !== "today" && (!j.milestones || j.milestones.includes(Number(m.id.split("-m-")[1]))));
    const milestone = (m: (typeof path)[number]): JourneyItem => ({
      title: m.title,
      href: links.milestone(m.id),
      sub: m.date,
      text: m.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      kind: claimLabel[m.kind as keyof typeof claimLabel],
      defined: m.defined,
    });
    const stop = (testament: "old" | "new"): JourneyItem[] =>
      theme
        ? theme.stops.flatMap((x, n) =>
            x.testament === testament
              ? [
                  {
                    title: x.title,
                    href: `/learn/bible/connections#${theme.id}-stop-${n + 1}`,
                    sub: x.passage,
                    text: x.text,
                    kind: kindOf[x.kind],
                    outside: x.url ? { url: x.url, label: `Read ${x.passage} (New American Bible)` } : undefined,
                  },
                ]
              : [],
          )
        : [];
    // Without a Biblical Connections theme, the belief's own Scripture passages (all New Testament) stand for both.
    const christ = theme
      ? stop("new")
      : path
          .filter((m) => m.stage === "scripture")
          .map((m) => ({
            title: m.title,
            href: links.milestone(m.id),
            text: m.text,
            kind: "Scripture",
            outside: m.link ? { url: m.link.url, label: `${m.link.title} (New American Bible)` } : undefined,
          }));
    const today = path.filter((m) => m.stage === "today");
    const fuller = belief.title === j.title ? "" : ` (from the history of ${belief.title})`;
    const subject = findSubject(j.subject)!;
    const ofBelief = councils.filter((c) => c.beliefs.includes(belief.slug));
    const items: Record<JourneyStageId, JourneyItem[]> = {
      foundations: stop("old"),
      christ,
      early: chosen.filter((m) => m.stage === "early").map(milestone),
      development: chosen
        .filter((m) => m.stage !== "early")
        .sort((a, b) => (yearOf(a.date) ?? 0) - (yearOf(b.date) ?? 0))
        .map(milestone),
      teaching: [
        ...j.teaching.map((s) => {
          const t = topic(s);
          const ccc = t.teaching.catechism?.[0];
          return { title: t.question, href: `/topic/${s}`, text: t.summary, outside: ccc ? { url: ccc.url, label: `Catechism of the Catholic Church ${ccc.paragraphs}` } : undefined };
        }),
        { title: `What the Church teaches${fuller}`, href: links.milestone(today[0].id), text: lead(today[0].text) },
      ],
      questions: [
        ...j.questions.map((s) => {
          const t = topic(s);
          const views = [...new Set((t.debate?.perspectives ?? []).map((p) => traditionName[p.tradition] ?? p.tradition))];
          return { title: t.question, href: `/topic/${s}#objections`, text: views.length ? `Other views set out fairly first: ${views.join(", ")}. Then the Catholic response.` : undefined };
        }),
        { title: `How other Christians see it${fuller}`, href: links.milestone(today[2].id), text: lead(today[2].text) },
      ],
      living: j.living.map((l) => (typeof l === "string" ? { title: topic(l).question, href: `/topic/${l}`, text: lead(topic(l).summary) } : { title: l.label, href: l.href, text: l.note })),
    };
    const more: Record<JourneyStageId, { href: string; label: string }[]> = {
      foundations: theme ? [{ href: `/learn/bible/connections#${theme.id}`, label: `${theme.title} in Biblical Connections, stop by stop` }] : [],
      christ: theme
        ? [{ href: `/learn/bible/connections#${theme.id}`, label: `${theme.title} in Biblical Connections, stop by stop` }]
        : [{ href: links.belief(belief.slug), label: `${belief.title}: every milestone` }],
      early: [
        { href: links.belief(belief.slug), label: `${belief.title}: every milestone, in the Church History Explorer` },
        { href: `${links.beliefPage(belief.slug)}#earliest-evidence`, label: "The earliest evidence, in Beliefs Through History" },
      ],
      development: [
        { href: links.belief(belief.slug), label: `${belief.title}: every milestone, in the Church History Explorer` },
        ...ofBelief.map((c) => ({ href: links.council(c.id), label: c.name })),
      ],
      teaching: [{ href: `${links.beliefPage(belief.slug)}#today`, label: `${belief.title} today, in Beliefs Through History` }],
      questions: [
        { href: subjectHref(subject), label: `Defend the Faith: ${subject.title}` },
        { href: `${links.beliefPage(belief.slug)}#other-christians`, label: "How other Christians see it, in Beliefs Through History" },
      ],
      living: [
        { href: "/prayer", label: "Prayer" },
        { href: "/live", label: "Live the Faith" },
      ],
    };
    const count: Record<JourneyStageId, (n: number) => string> = {
      foundations: (n) => plural(n, "passage", "passages"),
      christ: (n) => plural(n, "passage", "passages"),
      early: (n) => plural(n, "witness", "witnesses"),
      development: (n) => plural(n, "milestone", "milestones"),
      teaching: (n) => plural(n, "answer", "answers"),
      questions: (n) => plural(n, "question", "questions"),
      living: (n) => plural(n, "way to begin", "ways to begin"),
    };
    // A step is shown only when it has content of its own (the closing summaries alone do not make one).
    const own = (id: JourneyStageId) => (id === "teaching" ? j.teaching.length : id === "questions" ? j.questions.length : items[id].length);
    const stages: StageView[] = journeyStages
      .filter((s) => own(s.id) > 0)
      .map((s) => ({
        ...s,
        count: count[s.id](items[s.id].length),
        items: items[s.id],
        note: s.id === "living" && j.newcomer ? { title: topic(j.newcomer).question, href: `/topic/${j.newcomer}`, text: topic(j.newcomer).summary } : undefined,
        more: more[s.id],
      }));
    const nextJourney = journeys[(ji + 1) % journeys.length];
    return {
      art: artFor("journey", j.id),
      id: j.id,
      title: j.title,
      question: topic(j.teaching[0]).question,
      intro: theme?.intro ?? belief.short,
      missing: journeyStages.filter((s) => own(s.id) === 0).map((s) => s.label),
      stages,
      next: [
        ...(theme ? [{ href: `/learn/bible/connections#${theme.id}`, label: "Follow it through the Bible", note: "Biblical Connections, stop by stop", glyph: "book" }] : []),
        { href: links.belief(belief.slug), label: "Follow it through history", note: "Milestone by milestone, in the Church History Explorer", glyph: "church" },
        { href: subjectHref(subject), label: `Defend the Faith: ${subject.title}`, note: "Answers to common objections", glyph: "people" },
        { href: `#${nextJourney.id}`, label: `Another belief: ${nextJourney.title}`, note: topic(nextJourney.teaching[0]).question, glyph: "next" },
      ],
    };
  });
}

export default function FaithJourneysPage() {
  return (
    <article className="@container mx-auto max-w-[72rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/learn#faith-journeys-title" label="Learn" />
        <SaveButton kind="page" id="faith-journeys" title="Connected Faith Journeys" />
      </div>
      <p className="mt-4 text-sm font-semibold tracking-wide text-gold-ink uppercase">Connected Faith Journeys</p>
      <h1 className="type-h1 mt-1 text-ink">How does everything in the Catholic faith fit together?</h1>
      <div className="mt-3 max-w-[46rem] leading-relaxed text-ink sm:text-lg">
        <p>
          Choose a belief and follow it from the Bible, through the first Christians and the Church&apos;s history, to what Catholics believe today, the questions people ask, and how to live it. Start
          with the Eucharist, or choose any belief.
        </p>
        <p className="mt-2 text-base text-ink-soft">
          Each step says what kind of evidence it gives: explicit biblical teaching, Christian typology, Catholic interpretation, historical testimony or a formal definition. Every step links to the{" "}
          <Link href="/learn/bible" className="text-accent underline underline-offset-2">
            Bible Explorer
          </Link>
          , the{" "}
          <Link href="/learn/church-explorer" className="text-accent underline underline-offset-2">
            Church History Explorer
          </Link>{" "}
          or the pages where you can read more.
        </p>
      </div>
      <div className="mt-6">
        <FaithJourneys journeys={view()} />
      </div>
      <p className="mt-12 max-w-[46rem] text-base leading-relaxed text-ink-soft">
        These journeys connect pages already in Catholic Companion; every explanation comes from the page it links to. All of it was prepared with AI-assisted research and has not yet been reviewed by
        qualified theologians or historians. The app is a help to learning, not a substitute for a parish, the sacraments or a priest.
      </p>
    </article>
  );
}
