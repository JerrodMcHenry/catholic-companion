import type { Metadata } from "next";
import { ChurchExplorerShell } from "@/components/church-explorer-shell";
import { ChurchPeopleExplorer, type PersonView } from "@/components/church-explorer";
import { getTopic, resourcesFor } from "@/content";
import { apostles, categories, councilsOfPerson, directory, findPope, links, milestonesNaming, periods, personOfPope, personSteps } from "@/content/church-explorer";

export const metadata: Metadata = {
  title: "Church History Explorer: Saints, Martyrs and Fathers",
  description: "The people who shaped, defended and lived the Christian faith, from the apostles to today: martyrs, Church Fathers, Doctors, missionaries, founders and reformers.",
};

export default function PeoplePage() {
  const popeOf = Object.fromEntries(Object.entries(personOfPope).map(([name, id]) => [id, name]));
  const views: PersonView[] = directory.map((p) => {
    // Their own writings: the period's sources by them, and the dated sources Beliefs Through History cites from them.
    const period = periods[p.period - 1];
    const own = period.sources
      .filter((s) => s.author && p.name.split(/ (?:and|of) /)[0].length > 3 && s.author.startsWith(p.name.split(/ (?:and|of) /)[0]))
      .map((s) => {
        const r = s.resource ? resourcesFor([s.resource])[0] : undefined;
        return { title: s.title, url: r?.url ?? s.url!, note: s.date };
      });
    const ms = milestonesNaming(p.id);
    const cited = ms
      .filter((m) => m.milestone.link && m.milestone.stage !== "councils" && m.milestone.stage !== "later")
      .map((m) => ({ title: m.milestone.link!.title, url: m.milestone.link!.url, note: m.milestone.date }));
    const writings = [...new Map([...own, ...cited].map((w) => [w.url, w])).values()].slice(0, 6);
    const ap = apostles.find((a) => a.person === p.id);
    const topic = p.topic ? getTopic(p.topic) : undefined;
    return {
      id: p.id,
      name: p.name,
      dates: p.dates,
      why: p.why.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      period: p.period,
      categories: p.categories,
      line: p.line,
      profile: topic ? { href: `/topic/${topic.slug}`, label: topic.profile ? "Read the full profile" : `Read “${topic.title}”` } : undefined,
      writings,
      councils: councilsOfPerson(p.id).map((c) => ({ href: links.council(c.id), label: c.name })),
      milestones: [...new Map(ms.map((m) => [m.milestone.id, m])).values()]
        .slice(0, 6)
        .map((m) => ({ href: links.milestone(m.milestone.id), label: m.milestone.title, note: `${m.belief.title}, ${m.milestone.date}` })),
      more: [
        ...(ap ? [{ href: links.apostle(ap.id), label: "Among the apostles" }] : []),
        ...(popeOf[p.id] ? [{ href: links.pope(findPope(popeOf[p.id])!.n), label: "In the line of popes" }] : []),
        { href: links.period(p.period), label: `Period ${p.period}: ${period.title}` },
      ],
      next: personSteps(p),
    };
  });
  return (
    <ChurchExplorerShell
      mode="people"
      intro={
        <>
          <p>
            Martyrs who would not deny Christ, teachers who explained the faith, missionaries who carried it to new peoples, founders, reformers and saints of everyday life: the people of the
            Church&apos;s story, period by period.
          </p>
          <p className="mt-2 text-base text-ink-soft">This is a selection for learning, not a list of every saint. Saints with full profiles link to them, and the Saints pages have many more.</p>
        </>
      }
    >
      <ChurchPeopleExplorer people={views} periods={periods.map((p) => ({ number: p.number, title: p.title, dates: p.dates }))} categories={categories} />
    </ChurchExplorerShell>
  );
}
