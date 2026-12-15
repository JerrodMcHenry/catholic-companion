import type { Metadata } from "next";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { CouncilsExplorer, type CouncilView } from "@/components/church-explorer";
import { getTopic, resourcesFor } from "@/content";
import { beliefs, councilSteps, councils, findPerson, findPope, lessonTitle, links, milestonesOfCouncil, periods } from "@/content/church-explorer";

export const metadata: Metadata = {
  title: "Church History Explorer: Church Councils",
  description: "The 21 ecumenical councils from Nicaea to the Second Vatican Council: why each met, what it taught and decided, who recognizes it, and why it matters today.",
};

export default function CouncilsPage() {
  const views: CouncilView[] = councils.map((c, i) => ({
    id: c.id,
    number: i + 1,
    name: c.name,
    short: c.short,
    place: c.place,
    dates: c.dates,
    calledBy: c.calledBy,
    question: c.question,
    decisions: c.decisions,
    today: c.today,
    recognition: c.recognition,
    terms: c.terms ?? [],
    popes: c.popes.map((n) => ({ href: links.pope(findPope(n)!.n), label: n })),
    people: c.people.map((id) => ({ href: links.person(id), label: findPerson(id)!.name })),
    beliefs: c.beliefs.map((s) => ({ href: links.belief(s), label: beliefs.find((b) => b.slug === s)!.title })),
    milestones: milestonesOfCouncil(c.id).map((m) => ({ href: links.milestone(m.milestone.id), label: m.milestone.title, note: `${m.belief.title}, ${m.milestone.date}` })),
    documents: c.documents.map((d) => (typeof d === "string" ? (({ title, url, source }) => ({ title, url, note: source }))(resourcesFor([d])[0]) : d)),
    deeper: [...(c.topics ?? []).map((t) => ({ href: `/topic/${t}`, label: getTopic(t)!.title })), ...(c.studies ?? []).map((s) => ({ href: s, label: lessonTitle(s) }))],
    media: (c.media ?? []).map((id) => (({ title, url, source }) => ({ title, url, note: source }))(resourcesFor([id])[0])),
    period: { href: links.period(c.period), label: periods[c.period - 1].title },
    next: councilSteps(c),
  }));
  return (
    <ChurchExplorerShell
      mode="councils"
      intro={
        <>
          <p>
            When a question threatened the Church&apos;s faith or unity, its bishops met together, as the apostles did in Jerusalem (Acts 15). The Catholic Church counts twenty-one such councils as
            ecumenical: gatherings of the whole Church whose teaching it holds as binding.
          </p>
          <p className="mt-2 text-base text-ink-soft">Each council&apos;s decisions are labelled: defined teaching, other teaching, discipline (which can change), and what happened around it.</p>
        </>
      }
    >
      <CouncilsExplorer councils={views} />
    </ChurchExplorerShell>
  );
}
