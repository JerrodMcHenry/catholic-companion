import type { Metadata } from "next";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { ChurchStoryExplorer, type PeriodView } from "@/components/church-explorer";
import { getTopic } from "@/content";
import {
  councilsInPeriod,
  links,
  milestonesInPeriod,
  peopleInPeriod,
  periodGlyphs,
  periodSteps,
  periods,
  personOfPope,
  popeNotes,
  popesInPeriod,
  councils,
  lessonTitle,
} from "@/content/church-explorer";
import { resourcesFor } from "@/content";
import { kindLabel, periodHref } from "@/content/church-history";
import { artFor } from "@/content/art";

export const metadata: Metadata = {
  title: "Church History Explorer: Story of the Church",
  description: "How Christianity grew from the apostles to the Church today: twelve periods from Pentecost to the present, with their people, popes, councils and beliefs.",
};

/** Paragraphs keep their inline links ([text](/path)) on the period pages; here they are read as plain text. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export default function ChurchStoryPage() {
  const views: PeriodView[] = periods.map((p) => {
    const popes = popesInPeriod(p.number);
    const notable = popes.filter((x) => personOfPope[x.name] || popeNotes[x.name] || councils.some((c) => c.popes.includes(x.name)));
    const ms = milestonesInPeriod(p.number);
    return {
      number: p.number,
      id: `period-${p.number}`,
      title: p.title,
      dates: p.dates,
      short: p.short,
      happened: plain(p.intro[0]),
      matters: p.intro[1] ? plain(p.intro[1]) : undefined,
      glyph: periodGlyphs[p.number - 1],
      art: artFor("period", p.slug),
      href: periodHref(p),
      people: peopleInPeriod(p.number).map((x) => ({ href: links.person(x.id), label: x.name.replace(/ \(.*\)$/, "") })),
      popes: notable.slice(0, 8).map((x) => ({ href: links.pope(x.n), label: x.name })),
      popeCount: popes.length,
      popesHref: `/learn/church-explorer/popes#period-${p.number}`,
      councils: councilsInPeriod(p.number).map((c) => ({ href: links.council(c.id), label: c.name, note: `${c.dates}: ${c.short}` })),
      milestones: [...new Map(ms.map((m) => [m.milestone.title, m])).values()]
        .slice(0, 5)
        .map((m) => ({ href: links.milestone(m.milestone.id), label: m.milestone.title, note: `${m.belief.title}, ${m.milestone.date}` })),
      events: p.sections.map((s) => ({ href: `${periodHref(p)}#${s.id}`, label: s.title, kind: kindLabel[s.kind] ?? undefined })),
      sources: p.sources.map((s) => {
        const r = s.resource ? resourcesFor([s.resource])[0] : undefined;
        return { title: s.title, url: r?.url ?? s.url!, by: `${s.author} · ${s.date}`, note: s.why };
      }),
      deeper: [...p.topics.slice(0, 4).map((t) => ({ href: `/topic/${t}`, label: getTopic(t)!.title })), ...p.studies.slice(0, 2).map((s) => ({ href: s, label: lessonTitle(s) }))],
      next: periodSteps(p.number),
    };
  });
  return (
    <ChurchExplorerShell
      mode="story"
      intro={
        <>
          <p>
            The Church began at Pentecost with a few thousand believers in Jerusalem. Follow it through twenty centuries: its martyrs and teachers, its councils and divisions, its failures and
            reforms, with Jesus Christ at its center.
          </p>
          <p className="mt-2 text-base text-ink-soft">Each period tells what is documented, what is tradition and what historians dispute, and names its difficult chapters plainly.</p>
        </>
      }
    >
      <ChurchStoryExplorer periods={views} />
    </ChurchExplorerShell>
  );
}
