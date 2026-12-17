// The common objections section of a topic page. Kept apart from the topic page only
// so that page stays short; it is rendered there and nowhere else.

import { quoted } from "@/lib/quote";
import Link from "next/link";
import { HashLink } from "@/components/hash-link";
import { firstSentence } from "@/components/apologetics";
import { Chooser } from "@/components/chooser";
import { CopyShare } from "@/components/copy-share";
import { Glyph } from "@/components/explorer-ui";
import { getTradition, resourcesFor, type Argument, type Authority, type Debate, type Topic } from "@/content";

// Plain-language labels, so readers can tell Church teaching from apologetic reasoning.
const authorityLabel: Record<Authority, string> = {
  dogma: "Church dogma (infallibly taught)",
  doctrine: "Church teaching",
  "theological-opinion": "Theological opinion",
  "pastoral-reflection": "Pastoral reflection drawn from Church teaching",
  "apologetic-argument": "Apologetic argument, not official teaching",
};

function AuthorityNote({ authority }: { authority: Authority }) {
  return <p className="mt-3 text-[0.9375rem] font-medium text-gold-ink">{authorityLabel[authority]}</p>;
}

const externalLink = "font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent";

const chevron = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const label = "text-[0.8125rem] font-semibold tracking-wide uppercase";

/** The text "Copy answer" copies for one objection: the objection and the Catholic response. */
export const objectionText = (a: Argument) => `Objection: ${a.claim}\nCatholic response: ${a.response}`;

/** One objection as an exchange (2026-12-15): the objection, the Catholic response, then, where written, how an informed
 *  holder of the view would answer and the Catholic reply to that, and where things stand. Each has its own link,
 *  #objection-<id>, which opens it (OpenOnHash). The objection stays visible; one tap shows the whole exchange. */
export function Exchange({ a, title }: { a: Argument; title: string }) {
  return (
    <details id={`objection-${a.id}`} className="group/arg scroll-mt-6 rounded-2xl border border-line bg-card target:border-gold target:ring-2 target:ring-gold/40">
      <summary className="flex min-h-14 cursor-pointer list-none items-start gap-4 rounded-2xl px-4 py-3.5 hover:bg-tint sm:px-5">
        <span className="flex-1">
          <span className={`${label} block text-ink-soft`}>Objection{a.reply ? " · with a further reply" : ""}</span>
          <span className="mt-0.5 block font-medium leading-snug text-ink">{a.claim}</span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mt-1 size-5 shrink-0 text-gold-ink transition-transform group-open/arg:rotate-180"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="border-t border-line px-4 pt-4 pb-5 sm:px-5">
        <h4 className="font-semibold text-accent">Catholic response</h4>
        <p className="mt-1.5 leading-relaxed">{a.response}</p>
        <AuthorityNote authority={a.authority} />
        {a.reply && (
          <div className="mt-5 space-y-4 border-l-2 border-line pl-4">
            <div>
              <h4 className={`${label} text-ink-soft`}>A further objection</h4>
              <p className="mt-1.5 leading-relaxed">{a.reply.objection}</p>
            </div>
            <div>
              <h4 className="font-semibold text-accent">Catholic reply</h4>
              <p className="mt-1.5 leading-relaxed">{a.reply.response}</p>
            </div>
          </div>
        )}
        {a.standing && (
          <div className="mt-5 rounded-xl bg-tint px-4 py-3">
            <h4 className={`${label} text-gold-ink`}>Where things stand</h4>
            <p className="mt-1.5 leading-relaxed">{a.standing}</p>
          </div>
        )}
        <div className="mt-5">
          <CopyShare text={objectionText(a)} title={title} anchor={`objection-${a.id}`} />
        </div>
      </div>
    </details>
  );
}

// Shown after the Catholic answer. Open since 2026-12-15 (closed before), so every objection is one tap from its
// response and a link to an objection never has to open two levels.
export function DebateSections({ debate, question }: { debate: Debate; question: string }) {
  const count = debate.perspectives.reduce((n, p) => n + p.arguments.length, 0);
  const replies = debate.perspectives.reduce((n, p) => n + p.arguments.filter((a) => a.reply).length, 0);
  return (
    <section aria-labelledby="objections" className="mt-12">
      <h2 id="objections" className="type-h2 mb-2 scroll-mt-6 text-ink">
        Objections and Catholic responses
      </h2>
      <p className="mb-6 leading-relaxed text-ink-soft">
        {count === 1 ? "One objection" : `${count} objections`}, each put as those who hold it would put it. Choose one to see the Catholic response
        {replies > 0 ? `; ${replies === 1 ? "one has" : `${replies} have`} a further reply and a note on where the disagreement stands` : ""}.
      </p>
      <div className="space-y-10">
        <div className="rounded-2xl border border-line bg-card px-4 py-4 sm:px-5">
          <h3 className="font-semibold text-accent">What Catholics believe</h3>
          <p className="mt-2 leading-relaxed">{debate.catholicPosition.summary}</p>
          <AuthorityNote authority={debate.catholicPosition.authority} />
        </div>
        {debate.perspectives.map((p) => {
          const tradition = getTradition(p.tradition)!;
          return (
            <div key={p.tradition}>
              <h3 className="-my-1 text-lg font-semibold text-ink">
                <Link href={`/apologetics/${tradition.slug}`} className="inline-flex min-h-11 items-center text-accent hover:underline">
                  {tradition.name}
                </Link>
              </h3>
              <h4 className={`${label} mt-2 text-gold-ink`}>Their view</h4>
              <p className="mt-1 leading-relaxed">{p.position}</p>
              {p.variations && <p className="mt-3 leading-relaxed text-ink-soft">{p.variations}</p>}
              <ul className="mt-4 space-y-3">
                {p.arguments.map((a) => (
                  <li key={a.id}>
                    <Exchange a={a} title={question} />
                  </li>
                ))}
              </ul>
              <h4 className={`${label} mt-4 text-gold-ink`}>In their own words</h4>
              <ul className="mt-1 space-y-1">
                {resourcesFor(p.sources).map((r) => (
                  <li key={r.id}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center py-1.5 leading-snug ${externalLink}`}>
                      {r.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Early Church witnesses, shown in "Scripture and Church teaching".
export function Fathers({ fathers }: { fathers: NonNullable<Debate["fathers"]> }) {
  return (
    <div>
      <h3 id="from-the-fathers" className="mb-3 scroll-mt-6 font-medium text-ink">From the early Church</h3>
      <ul className="space-y-3">
        {fathers.map((f) => (
          <li key={f.url} className="rounded-2xl border border-line px-5 py-4">
            <p className="font-medium">{f.name}</p>
            <a href={f.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center text-base ${externalLink}`}>
              {f.work}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="text-base leading-snug text-ink-soft">{f.note}</p>
            {f.limits && (
              <p className="mt-2 text-base leading-snug text-ink-soft">
                <span className="font-medium text-ink">What it does not show: </span>
                {f.limits}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// A tradition page's objections (2026-12-14): for each question on which this tradition (or one within it) holds a
// view, that view in its holders' terms, its objections to Catholic teaching, and the Catholic responses, grouped by
// subject. The same perspectives the topic pages show, gathered in one place; the full answer stays on the topic page.
export function TraditionObjections({ groups, family }: { groups: { title: string; topics: Topic[] }[]; family: string[] }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.title}>
          {groups.length > 1 && <h3 className="type-h3 mb-2 text-ink">{g.title}</h3>}
          <ul className="space-y-2">
            {g.topics.map((t) => (
              <li key={t.slug}>
                <details className="group rounded-2xl border border-line bg-card">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 hover:bg-tint sm:px-5">
                    <span className="font-semibold leading-snug text-ink">{t.question}</span>
                    {chevron}
                  </summary>
                  <div className="space-y-5 border-t border-line px-4 pt-4 pb-5 sm:px-5">
                    {t.debate!.perspectives.filter((p) => family.includes(p.tradition)).map((p) => (
                      <div key={p.tradition}>
                        {family.length > 1 && <p className="font-medium text-accent">{getTradition(p.tradition)!.name}</p>}
                        <h4 className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Their view</h4>
                        <p className="mt-1 leading-relaxed">{p.position}</p>
                        {p.variations && <p className="mt-2 leading-relaxed text-ink-soft">{p.variations}</p>}
                        <ul className="mt-4 space-y-4">
                          {p.arguments.map((a) => (
                            <li key={a.id} className="border-l-2 border-gold pl-4">
                              <p className="font-medium leading-snug text-ink">{a.claim}</p>
                              <h5 className="mt-2 font-medium text-accent">Catholic response</h5>
                              <p className="mt-1 leading-relaxed">{a.response}</p>
                              <AuthorityNote authority={a.authority} />
                              {(a.reply || a.standing) && (
                                <Link href={`/topic/${t.slug}#objection-${a.id}`} className="mt-1 inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
                                  {a.reply ? "A further objection, the reply, and where things stand" : "Where things stand"}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={`/topic/${t.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent bg-page px-3.5 font-semibold text-accent hover:bg-tint">
                      Full answer, with Scripture and the early Church
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                    </Link>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const yearOf = (work: string) => Number(work.match(/\((?:about |around |c\. |before |after )?(\d{2,4})\)\s*$/)?.[1]) || undefined;

/** How the case is built (2026-12-15): a compact map of a topic that answers objections. It states the Catholic claim
 *  and its level of teaching, then the kinds of support behind it, one at a time: what each passage, early witness or
 *  Church text contributes, and where other Christians and others read the evidence differently. The full sections stay
 *  below; each part links to its own. It claims no more than the content does: no part is shown as a proof. */
export function CaseMap({ topic, scriptureHref, subject }: { topic: Topic; scriptureHref: (passage: string, hasNote: boolean, url: string) => string; subject?: { href: string; title: string } }) {
  const debate = topic.debate!;
  const scripture = [...(topic.teaching.scripture ?? [])].sort((a, b) => Number(Boolean(b.note)) - Number(Boolean(a.note)));
  const fathers = [...(debate.fathers ?? [])].map((f, i) => ({ ...f, year: yearOf(f.work), i })).sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999) || a.i - b.i);
  const catechism = topic.teaching.catechism ?? [];
  const args = debate.perspectives.flatMap((p) => p.arguments.map((a) => ({ a, tradition: getTradition(p.tradition)!.name })));
  const standing = args.filter((x) => x.a.standing);
  const more = "mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-accent hover:underline";
  const tab = (glyph: string, label: string, n: number) => (
    <span className="flex w-full flex-col gap-1">
      <span className="flex items-center justify-between">
        <Glyph name={glyph} className="size-5" />
        <span className="rounded-full bg-page/80 px-1.5 text-[0.8125rem] font-semibold text-ink">{n}</span>
      </span>
      <span className="leading-snug font-semibold">{label}</span>
    </span>
  );
  const items = [
    scripture.length > 0 && {
      id: "scripture",
      tab: tab("scroll", "Scripture", scripture.length),
      panel: (
        <div className="mt-2 rounded-xl border border-line bg-page px-4 py-3">
          <p className="text-base text-ink-soft">The biblical basis, each passage read in its own context.</p>
          <ul className="mt-2 space-y-2">
            {scripture.slice(0, 4).map((r) => (
              <li key={r.passage} className="leading-snug">
                <HashLink href={scriptureHref(r.passage, Boolean(r.note), r.url)} {...(r.note ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={`font-semibold ${externalLink}`}>
                  {r.passage}
                  {!r.note && <span className="sr-only"> (opens in a new tab)</span>}
                </HashLink>
                {r.note && <span className="mt-0.5 block text-base text-ink-soft">{firstSentence(r.note)}</span>}
              </li>
            ))}
          </ul>
          <HashLink href="#teaching" className={more}>
            All {scripture.length} passages, with notes <Glyph name="next" className="size-4" />
          </HashLink>
        </div>
      ),
    },
    fathers.length > 0 && {
      id: "early-church",
      tab: tab("quill", "The early Church", fathers.length),
      panel: (
        <div className="mt-2 rounded-xl border border-line bg-page px-4 py-3">
          <p className="text-base text-ink-soft">How the first Christians understood it, in order of date, with what each witness does not show.</p>
          <ol className="relative mt-3 space-y-3 border-l-2 border-gold/50 pl-4">
            {fathers.map((f) => (
              <li key={f.url} className="relative">
                <span aria-hidden="true" className="absolute top-1.5 -left-[1.3rem] size-2.5 rounded-full bg-gold" />
                <p className="leading-snug">
                  {f.year && <span className="mr-1.5 font-semibold text-gold-ink">c. {f.year}</span>}
                  <span className="font-semibold text-ink">{f.name}</span>
                </p>
                <p className="mt-0.5 text-base leading-snug text-ink-soft">{firstSentence(f.note)}</p>
                {f.limits && (
                  <p className="mt-0.5 text-base leading-snug text-ink-soft">
                    <span className="font-medium text-ink">Does not show: </span>
                    {firstSentence(f.limits)}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <HashLink href="#from-the-fathers" className={more}>
            The witnesses in full <Glyph name="next" className="size-4" />
          </HashLink>
        </div>
      ),
    },
    catechism.length > 0 && {
      id: "church-teaching",
      tab: tab("book", "Church teaching", catechism.length),
      panel: (
        <div className="mt-2 rounded-xl border border-line bg-page px-4 py-3">
          <p className="leading-snug text-ink">
            <span className="font-semibold">Level of teaching: </span>
            {authorityLabel[debate.catholicPosition.authority]}
          </p>
          <p className="mt-1 text-base text-ink-soft">Where the Church states it, in the Catechism of the Catholic Church:</p>
          <ul className="mt-1 flex flex-wrap gap-x-4">
            {catechism.map((c) => (
              <li key={c.paragraphs}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${externalLink}`}>
                  CCC {c.paragraphs}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <HashLink href="#church-teaching" className={more}>
            Church teaching and documents <Glyph name="next" className="size-4" />
          </HashLink>
        </div>
      ),
    },
    {
      id: "views-differ",
      tab: tab("people", "Where views differ", args.length),
      panel: (
        <div className="mt-2 rounded-xl border border-line bg-page px-4 py-3">
          <p className="text-base text-ink-soft">
            {debate.perspectives.map((p) => getTradition(p.tradition)!.name).join(", ")}: their objections and the Catholic responses
            {standing.length ? ", with where the disagreement stands" : ""}.
          </p>
          {standing.length > 0 && (
            <ul className="mt-2 space-y-2.5">
              {standing.slice(0, 3).map(({ a, tradition }) => (
                <li key={a.id} className="leading-snug">
                  <HashLink href={`#objection-${a.id}`} className="font-semibold text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
                    {quoted(a.claim)}
                  </HashLink>
                  <span className="mt-0.5 block text-base text-ink-soft">
                    {tradition}. <span className="font-medium text-ink">Where it stands: </span>
                    {firstSentence(a.standing!)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <HashLink href="#objections" className={more}>
            All {args.length} objections and responses <Glyph name="next" className="size-4" />
          </HashLink>
        </div>
      ),
    },
  ].filter((x) => x !== false);
  return (
    <nav id="case" aria-label="In this answer" className="mt-6 scroll-mt-20 rounded-2xl border border-line bg-card px-4 py-4 sm:px-5">
      <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">How the case is built</p>
      <p className="mt-1 leading-snug text-ink">
        <span className="font-semibold">The Catholic claim: </span>
        {firstSentence(debate.catholicPosition.summary)}{" "}
        <span className="text-[0.9375rem] font-medium text-gold-ink">({authorityLabel[debate.catholicPosition.authority]})</span>
      </p>
      <p className="mt-2 text-base text-ink-soft">Each kind of support does its own work, and none settles the question alone. Choose one to see what it shows.</p>
      <Chooser label="Parts of the case" items={items} variant="tiles" listClassName="grid grid-cols-2 gap-2 md:grid-cols-4" className="mt-2" />
      {subject && (
        <p className="mt-3">
          <Link href={subject.href} className="inline-flex min-h-11 items-center rounded-full border border-accent bg-card px-3.5 text-base font-medium text-accent hover:border-gold">
            Defend: {subject.title}
          </Link>
        </p>
      )}
    </nav>
  );
}
