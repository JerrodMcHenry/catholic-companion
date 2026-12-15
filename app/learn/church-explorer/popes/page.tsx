import type { Metadata } from "next";
import Link from "next/link";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { PopesExplorer, type PopeView } from "@/components/church-explorer";
import {
  antipopes,
  apostles,
  beliefPath,
  beliefs,
  claimLabel,
  councils,
  currentPope,
  findPerson,
  links,
  officeDevelopment,
  periods,
  personOfPope,
  popeMilestones,
  popeNotes,
  popes,
  popeSources,
  succession_notes,
} from "@/content/church-explorer";

export const metadata: Metadata = {
  title: "Church History Explorer: The Popes",
  description: "All 267 popes from St. Peter to Leo XIV, in the Holy See's order: search by name, browse by period, and see each pope's place in the Church's history.",
};

export default function PopesPage() {
  const views: PopeView[] = popes.map((p) => {
    const person = personOfPope[p.name] ? findPerson(personOfPope[p.name]) : undefined;
    const ms = (popeMilestones[p.name] ?? []).map(([slug, title]) => {
      const b = beliefs.find((x) => x.slug === slug)!;
      const m = beliefPath(b).find((x) => x.title === title)!;
      return { href: links.milestone(m.id), label: m.title, note: `${b.title}, ${m.date}` };
    });
    const cs = councils.filter((c) => c.popes.includes(p.name));
    const ap = apostles.find((a) => a.pope === p.n);
    const profile = person?.why ?? popeNotes[p.name] ?? (cs.length ? `Pope at the time of the ${cs.map((c) => c.name).join(" and the ")}.` : undefined);
    const next = [
      ...cs.slice(0, 1).map((c) => ({ href: links.council(c.id), label: c.name, note: `${c.dates}: ${c.short}`, glyph: "church" })),
      ...ms.slice(0, 1).map((m) => ({ href: m.href, label: m.label, note: m.note, glyph: "link" })),
      ...(ap ? [{ href: links.apostle(ap.id), label: "Among the apostles and first bishops", note: "With the evidence for each link", glyph: "people" }] : []),
      { href: links.period(p.period), label: `Period ${p.period}: ${periods[p.period - 1].title}`, note: "His time in the story of the Church", glyph: "scroll" },
    ].slice(0, 3);
    return {
      n: p.n,
      id: p.id,
      name: p.name,
      title: p.title,
      years: p.years,
      period: p.period,
      saint: p.title === "St.",
      profile: p.n === 267 ? `${person?.why ?? ""}`.trim() || undefined : profile,
      current: p.n === 267 ? { source: currentPope.source, evidence: currentPope.evidence } : undefined,
      councils: cs.map((c) => ({ href: links.council(c.id), label: c.name })),
      milestones: ms,
      more: [
        ...(person ? [{ href: links.person(person.id), label: "Among the people of the Church's story" }] : []),
        ...(person?.topic ? [{ href: `/topic/${person.topic}`, label: "Read his profile" }] : []),
        ...(p.n === 1 ? [{ href: "/topic/peter-the-rock", label: "Peter the rock" }] : []),
      ],
      next,
    };
  });
  return (
    <ChurchExplorerShell
      mode="popes"
      intro={
        <>
          <p>The bishop of Rome is the successor of Peter, whom Jesus made the rock of his Church. Here are all 267 popes in the order of the Holy See&apos;s own list, from Peter to Leo XIV.</p>
          <p className="mt-2 text-base text-ink-soft">The office grew over the centuries: much of what the papacy does today, such as the election by cardinals, did not exist in the first century.</p>
        </>
      }
    >
      <PopesExplorer popes={views} periods={periods.map((p) => ({ number: p.number, title: p.title, dates: p.dates }))} />
      <section aria-labelledby="office-title" className="mt-10 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
        <h2 id="office-title" className="type-h2 text-ink">
          How the office developed
        </h2>
        <p className="mt-2 max-w-[46rem] leading-relaxed text-ink-soft">From the history of the papacy in Beliefs Through History; each step says what kind of claim it makes.</p>
        <ol className="mt-3 space-y-2">
          {officeDevelopment().map((d) => {
            const b = beliefs.find((x) => x.slug === "papacy-and-succession")!;
            const m = beliefPath(b).find((x) => x.title === d.title)!;
            return (
              <li key={d.title} className="flex flex-wrap items-baseline gap-x-2">
                <span className="w-28 shrink-0 text-sm text-ink-soft">{d.date}</span>
                <Link href={links.milestone(m.id)} className="font-semibold text-accent underline underline-offset-2">
                  {d.title}
                </Link>
                <span className="text-sm text-ink-soft">{claimLabel[d.kind]}</span>
              </li>
            );
          })}
        </ol>
      </section>
      <section aria-labelledby="disputed-title" className="mt-6 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
        <h2 id="disputed-title" className="type-h2 text-ink">
          Uncertain dates, rival claimants and empty chairs
        </h2>
        <div className="mt-3 grid gap-4 @min-[44rem]:grid-cols-2">
          {succession_notes.map((n) => (
            <div key={n.title}>
              <h3 className="font-semibold text-ink">{n.title}</h3>
              <p className="mt-1 leading-relaxed text-ink">{n.text}</p>
            </div>
          ))}
        </div>
        <details className="mt-4 rounded-xl border border-line px-4 py-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">Some well-known antipopes</summary>
          <ul className="mb-2 space-y-1.5">
            {antipopes.map((a) => (
              <li key={a.name + a.years}>
                <span className="font-semibold">{a.name}</span> <span className="text-ink-soft">({a.years})</span>: {a.note}
              </li>
            ))}
          </ul>
        </details>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          Sources: the Holy See&apos;s list of the Supreme Pontiffs (
          <a href={popeSources.holySee} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            vatican.va
          </a>
          ), compared with the list kept from the Annuario Pontificio (
          <a href={popeSources.list} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            Wikipedia
          </a>
          ); antipopes from{" "}
          <a href={popeSources.antipopes} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            the same encyclopedia
          </a>
          . Retrieved {popeSources.retrieved}. The reigning pope is {currentPope.name}, elected{" "}
          {new Date(currentPope.elected).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}, as{" "}
          <a href={currentPope.source} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            the Holy See states
          </a>
          .
        </p>
      </section>
    </ChurchExplorerShell>
  );
}
