import type { Metadata } from "next";
import Link from "next/link";
import { HashLink } from "@/components/hash-link";
import { notFound } from "next/navigation";
import { BackLink, CardLink, SectionTitle } from "@/components/cards";
import { ObjectionList, ObjectionsByTopic, QuickAnswer } from "@/components/apologetics";
import { OpenOnHash } from "@/components/open-on-hash";
import { SaveButton } from "@/components/save-button";
import { Chips } from "@/components/topic-lists";
import { commonArguments, getTopic, getTradition, hasPage, topicsFor } from "@/content";
import { apologeticsSubjects, findSubject, foundationsUnit, studiesLesson } from "@/content/apologetics";
import { beliefHref, findBelief } from "@/content/beliefs";
import { journeyHref, journeysOfSubject } from "@/content/faith-journeys";
import { ArtHeader } from "@/components/artwork";

// What Do You Want to Defend? (2026-12-14): one subject at a time, so nobody scrolls past unrelated objections. The
// objections people raise, the short answers with their key Scripture and early witnesses, how other traditions see
// it, the history of the belief, and further study. Everything comes from existing topics, beliefs and lessons.
export const dynamicParams = false;

export function generateStaticParams() {
  return apologeticsSubjects.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apologetics/subjects/[subject]">): Promise<Metadata> {
  const s = findSubject((await params).subject);
  return { title: s ? `Defend the Faith: ${s.title}` : undefined, description: s?.short };
}

const MENU: [string, string][] = [["objections", "Objections"], ["answers", "Quick answers"], ["traditions", "Other traditions"], ["history", "Through history"], ["deeper", "Go deeper"]];

export default async function SubjectPage({ params }: PageProps<"/apologetics/subjects/[subject]">) {
  const s = findSubject((await params).subject);
  if (!s) notFound();
  const slugs = [...s.key, ...s.more];
  const objections = commonArguments.flatMap((g) => g.items).filter((i) => slugs.includes(i.slug));
  const keyTopics = topicsFor(s.key);
  // Every individual objection answered on this subject's pages (2026-12-15), by page.
  const answered = slugs.map((slug) => getTopic(slug)!).filter((t) => t.debate);
  const answeredCount = answered.reduce((n, t) => n + t.debate!.perspectives.reduce((k, p) => k + p.arguments.length, 0), 0);
  // The traditions that hold a view on these questions and have a page, in order of first appearance.
  const traditions = [...new Set(slugs.flatMap((slug) => getTopic(slug)?.debate?.perspectives.map((p) => p.tradition) ?? []))]
    .map((t) => getTradition(t)!)
    .filter(hasPage);
  const beliefs = s.beliefs.map((b) => findBelief(b)!);
  const menu = MENU.filter(([id]) => (id === "objections" ? objections.length || answeredCount : id === "traditions" ? traditions.length : true));
  return (
    <div className="mx-auto max-w-3xl">
      <OpenOnHash />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <BackLink href="/apologetics#subjects" label="Defend the Faith" />
        <SaveButton kind="page" id={`defend-${s.slug}`} title={`${s.title} (Defend the Faith)`} />
      </div>
      <ArtHeader at={["subject", s.slug]} className="mt-4" priority={false}>
        <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Defend the Faith</p>
        <h1 className="type-h1 mt-1 text-ink">{s.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">{s.short}</p>
      </ArtHeader>
      {/* Every section in sight, wrapping onto further lines (mobile section navigation, 2026-12-20). */}
      <nav aria-label="On this page" className="mt-4">
        <ul className="flex flex-wrap gap-2 pb-1">
          {menu.map(([id, label]) => (
            <li key={id} className="max-w-full">
              <HashLink href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 py-1 font-medium text-accent hover:border-gold">
                {label}
              </HashLink>
            </li>
          ))}
        </ul>
      </nav>

      {(objections.length > 0 || answeredCount > 0) && (
        <section id="objections" aria-labelledby="objections-title" className="mt-10 scroll-mt-6">
          <SectionTitle id="objections-title">Objections you may hear</SectionTitle>
          {objections.length > 0 && <ObjectionList items={objections} />}
          {answeredCount > 0 && (
            <details id="every-objection" className="group mt-4 scroll-mt-6 rounded-2xl border border-line bg-card">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 hover:bg-tint sm:px-5">
                <span className="font-semibold text-ink">
                  Every objection answered on these pages <span className="font-normal text-ink-soft">({answeredCount})</span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="border-t border-line px-4 pt-4 pb-4 sm:px-5">
                <ObjectionsByTopic topics={answered} />
              </div>
            </details>
          )}
        </section>
      )}

      <section id="answers" aria-labelledby="answers-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="answers-title">Quick answers</SectionTitle>
        <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">
          The short answer, the passages to know and the earliest witnesses. A passage rarely proves the whole Catholic position
          on its own; the full answer shows how they fit together, with the objections and the Catholic responses.
        </p>
        <ul className="space-y-3">
          {keyTopics.map((t) => (
            <li key={t.slug}>
              <QuickAnswer topic={t} />
            </li>
          ))}
        </ul>
        {s.more.length > 0 && (
          <>
            <h3 className="type-h3 mt-8 mb-3 text-ink">More on this subject</h3>
            <Chips slugs={s.more} />
          </>
        )}
      </section>

      {traditions.length > 0 && (
        <section id="traditions" aria-labelledby="traditions-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="traditions-title">How other traditions see it</SectionTitle>
          <p className="-mt-2 mb-4 leading-relaxed text-ink-soft">Each tradition&rsquo;s view in its own words, with its objections and the Catholic responses.</p>
          <ul className="flex flex-wrap gap-2">
            {traditions.map((t) => (
              <li key={t.slug}>
                <Link href={`/apologetics/${t.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="history" aria-labelledby="history-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="history-title">Through history</SectionTitle>
        <ul className="space-y-3">
          {journeysOfSubject(s.slug).map((j) => (
            <li key={j.id}>
              <CardLink href={journeyHref(j.id, "questions")} eyebrow="Connected Faith Journey" title={`${j.title}: from Scripture to everyday life`} description="The Bible, the first Christians, the Church's teaching, these questions and how to live it, in one view." />
            </li>
          ))}
          {beliefs.map((b) => (
            <li key={b.slug}>
              <CardLink href={beliefHref(b)} eyebrow="Catholic Beliefs Through History" title={b.title} description={b.short} />
            </li>
          ))}
          <li>
            <CardLink href="/topic/who-are-the-church-fathers" eyebrow="The early Church" title="Who are the Church Fathers?" description="The early Christian writers who handed on the apostles' faith, and how to read them." />
          </li>
        </ul>
      </section>

      <section id="deeper" aria-labelledby="deeper-title" className="mt-12 scroll-mt-6">
        <SectionTitle id="deeper-title">Go deeper</SectionTitle>
        <ul className="space-y-3">
          <li>
            <CardLink href={foundationsUnit(s.unit).href} eyebrow="Catholic Foundations" title={foundationsUnit(s.unit).label} description="The beginner's introduction to this part of the faith." />
          </li>
          {s.lessons.map((path) => {
            const l = studiesLesson(path);
            return (
              <li key={path}>
                <CardLink href={l.href} eyebrow={`Advanced Catholic Studies · ${l.subject}`} title={l.label} />
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
