import type { Metadata } from "next";
import Link from "next/link";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { ApostlesExplorer, type ApostleView, type EvidenceId } from "@/components/church-explorer";
import { apostleLinks, apostles, beliefs, evidenceLabels, links, succession } from "@/content/church-explorer";
import { passageUrl } from "@/content/bible-explorer";

export const metadata: Metadata = {
  title: "Church History Explorer: Apostles and Succession",
  description: "What happened to the apostles, and how their mission was carried forward: the Twelve, Matthias and Paul, the first bishops, and the evidence for each link.",
};

export default function ApostlesPage() {
  const name = Object.fromEntries(apostles.map((a) => [a.id, a.name]));
  const views: ApostleView[] = apostles.map((a) => ({
    id: a.id,
    name: a.name,
    row: a.row,
    role: a.role,
    summary: a.summary,
    facts: a.facts,
    links: apostleLinks
      .filter((l) => l.from === a.id || l.to === a.id)
      .map((l) => {
        const other = l.from === a.id ? l.to : l.from;
        return { other, name: name[other], label: l.label, evidence: l.evidence, source: l.source };
      }),
    more: [
      ...(a.bible ? [{ href: links.biblePerson(a.bible), label: "In the Bible Explorer" }] : []),
      ...(a.person ? [{ href: links.person(a.person), label: "Among the saints and Fathers" }] : []),
      ...(a.pope ? [{ href: links.pope(a.pope), label: `In the line of popes (${a.pope})` }] : []),
    ],
  }));
  const evidence = (Object.keys(evidenceLabels) as EvidenceId[]).map((id) => ({ id, ...evidenceLabels[id] }));
  const papacy = beliefs.find((b) => b.slug === "papacy-and-succession")!;
  return (
    <ChurchExplorerShell
      mode="apostles"
      intro={
        <>
          <p>
            Jesus chose twelve apostles and sent them to all nations. Meet them, and Paul, and follow the first generations who carried their mission on: the companions they worked with, the bishops
            who came after them and the teachers who knew those bishops.
          </p>
          <p className="mt-2 text-base text-ink-soft">
            Every fact and every link is labelled: recorded in Scripture, documented in early Christian writings, ancient tradition, or historically uncertain.
          </p>
        </>
      }
    >
      <ApostlesExplorer people={views} edges={apostleLinks.map((l) => ({ from: l.from, to: l.to, evidence: l.evidence }))} evidence={evidence} />
      <section aria-labelledby="succession-title" className="mt-10 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
        <h2 id="succession-title" className="type-h2 text-ink">
          What is apostolic succession?
        </h2>
        <p className="mt-3 max-w-[46rem] leading-relaxed text-ink">{succession.teaching}</p>
        <h3 className="mt-5 font-semibold text-ink">In Scripture</h3>
        <ul className="mt-1.5 space-y-1.5">
          {succession.scripture.map((s) => (
            <li key={s.ref}>
              <a href={passageUrl(s.ref)} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-2">
                {s.ref}
                <span className="sr-only"> (opens the New American Bible on the USCCB site)</span>
              </a>{" "}
              <span className="text-ink">{s.why}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-5 font-semibold text-ink">The earliest witnesses</h3>
        <ul className="mt-1.5 space-y-1.5">
          {papacy.earliest.map((e, n) => (
            <li key={e.source}>
              <Link href={links.milestone(`papacy-and-succession-m-${papacy.scripture.passages.length + n + 1}`)} className="font-semibold text-accent underline underline-offset-2">
                {e.source}
              </Link>{" "}
              <span className="text-ink-soft">({e.date})</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-5 font-semibold text-ink">What the evidence does not show</h3>
        <p className="mt-1.5 max-w-[46rem] leading-relaxed text-ink">{succession.limits}</p>
        <h3 className="mt-5 font-semibold text-ink">Other Christians</h3>
        {succession.others.map((t) => (
          <p key={t.slice(0, 30)} className="mt-1.5 max-w-[46rem] leading-relaxed text-ink">
            {t}
          </p>
        ))}
        <h3 className="mt-5 font-semibold text-ink">Bishops, priests and the pope</h3>
        <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
          {[
            { href: "/topic/apostolic-succession", label: "Apostolic succession" },
            { href: "/topic/bishops-priests-deacons", label: "Bishops, priests and deacons" },
            { href: "/topic/peter-the-rock", label: "Peter the rock" },
            { href: "/learn/church-explorer/popes", label: "The line of popes" },
            { href: links.belief("papacy-and-succession"), label: "The papacy through history" },
            { href: "/learn/bible/connections#priesthood", label: "The priesthood in the Bible" },
          ].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-2">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ChurchExplorerShell>
  );
}
