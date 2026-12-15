import type { Metadata } from "next";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { BeliefsExplorer, type BeliefView } from "@/components/church-explorer";
import { themes } from "@/content/bible-explorer";
import { journeyHref, journeysOfBelief } from "@/content/faith-journeys";
import { beliefPath, beliefSteps, beliefs, bibleThemes, claimKinds, claimLabel, councils, links, stages, subjects } from "@/content/church-explorer";

export const metadata: Metadata = {
  title: "Church History Explorer: Beliefs Through History",
  description: "Where Catholic beliefs come from: the Eucharist, the papacy, Mary, the sacraments and more, followed from Scripture through the Fathers and the councils to today.",
};

const kindText = { scripture: "Scripture", today: "Catholic teaching" } as const;

export default function BeliefsPage() {
  const views: BeliefView[] = beliefs.map((b) => ({
    slug: b.slug,
    title: b.title,
    question: b.question,
    short: b.short,
    milestones: beliefPath(b).map((m) => ({
      id: m.id,
      stage: m.stage,
      date: m.date,
      title: m.title,
      text: m.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      kind: m.kind,
      kindLabel: m.kind === "scripture" || m.kind === "today" ? kindText[m.kind] : claimLabel[m.kind],
      defined: Boolean(m.defined),
      link: m.link,
    })),
    bible: (bibleThemes[b.slug] ?? []).map((t) => ({ href: links.theme(t), label: `${themes.find((x) => x.id === t)!.title} in the Bible` })),
    journeys: journeysOfBelief(b.slug).map((j) => ({ href: journeyHref(j.id, "development"), label: `Connected Faith Journey: ${j.title}` })),
    councils: councils.filter((c) => c.beliefs.includes(b.slug)).map((c) => ({ href: links.council(c.id), label: c.name })),
    page: links.beliefPage(b.slug),
    next: beliefSteps(b),
  }));
  return (
    <ChurchExplorerShell
      mode="beliefs"
      intro={
        <>
          <p>
            Catholics hold that doctrine grows the way a seed grows into a tree: the Church comes to understand more fully, and to say more precisely, what was given once for all. Follow nine beliefs
            from Scripture through the earliest Christians, the Fathers and the councils to the Church&apos;s teaching today.
          </p>
          <p className="mt-2 text-base text-ink-soft">
            Each milestone is labelled: apostolic teaching, historical evidence, doctrinal development, Church discipline or devotion, and where the Church has solemnly defined a doctrine, it says so.
          </p>
        </>
      }
    >
      <BeliefsExplorer
        beliefs={views}
        stages={stages}
        subjects={subjects}
        kinds={[
          { kind: "scripture", label: "Scripture", description: "A passage of the Bible and what it shows." },
          ...claimKinds,
          { kind: "today", label: "Catholic teaching", description: "What the Church teaches now, how it differs from the earliest practice, and how other Christians see it." },
        ]}
      />
    </ChurchExplorerShell>
  );
}
