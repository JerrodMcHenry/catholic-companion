// Prayer Companion presentation (DL3): a prayer with its source, and the blocks a collection page is made of.
// Server-rendered: prayer texts are part of the prerendered page, readable without JavaScript.

import { CardLink, GuidedRecording, MediaList, PdfGuide, ResourceList } from "@/components/cards";
import { OpenOnHash } from "@/components/open-on-hash";
import { PrayerToday, RosaryToday, type RosarySet } from "@/components/prayer-today";
import { getTopic, resourcesFor } from "@/content";
import { mysteries, prayerSources, prayers, rosaryRecordings, stations, type Block, type Prayer } from "@/content/prayers";
import { bible } from "@/content/topics/refs";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** One prayer, easy to read while praying: the text first, then its source in small print. */
export function PrayerCard({ prayer: p }: { prayer: Prayer }) {
  const src = prayerSources[p.source];
  const original = p.source === "original";
  return (
    <article id={`prayer-${p.id}`} aria-labelledby={`prayer-${p.id}-title`} className="scroll-mt-6 rounded-2xl border border-line bg-card p-5 sm:p-6">
      <h3 id={`prayer-${p.id}-title`} className="type-h3 text-ink">{p.title}</h3>
      {p.when && <p className="mt-1 text-base text-ink-soft">{p.when}</p>}
      <div className="mt-4 space-y-2 text-[1.1875rem] leading-[1.75] text-ink">
        {p.text.map((line, i) => {
          const m = /^(V\.|R\.)\s+(.*)$/.exec(line);
          return m ? (
            <p key={i}>
              <span aria-hidden="true" className="mr-2 font-semibold text-accent">{m[1] === "V." ? "℣." : "℟."}</span>
              <span className="sr-only">{m[1] === "V." ? "Leader: " : "All: "}</span>
              {m[2]}
            </p>
          ) : <p key={i}>{line}</p>;
        })}
      </div>
      {p.note && !original && <p className="mt-3 text-base text-ink-soft">{p.note}</p>}
      <p className="mt-4 border-t border-line pt-3 text-[0.9375rem] leading-snug text-ink-soft">
        {original ? (
          <>Written for Catholic Companion: not a traditional or official text of the Church. Use your own words as well.</>
        ) : src.url ? (
          <>Source: <a href={src.url} {...ext} className="underline">{src.short}<NewTab /></a>{p.page ? `, ${p.page}` : ""}. Public domain.</>
        ) : (
          <>{src.short}.</>
        )}
        {p.scripture && p.scripture.length > 0 && (
          <span className="mt-1 block">
            Scripture:{" "}
            {p.scripture.map((s, i) => (
              <span key={s.passage}>{i > 0 && ", "}<a href={s.url} {...ext} className="underline">{s.passage}<NewTab /></a></span>
            ))}
          </span>
        )}
      </p>
    </article>
  );
}

function TopicCards({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {slugs.map((s) => {
        const t = getTopic(s)!;
        return <li key={s}><CardLink href={`/topic/${s}`} title={t.question} description={t.summary.match(/^.*?[.?!](\s|$)/)?.[0].trim()} /></li>;
      })}
    </ul>
  );
}

function Resources({ ids }: { ids: string[] }) {
  const items = resourcesFor(ids);
  const media = items.filter((r) => r.type === "video" || r.type === "podcast");
  const guides = items.filter((r) => r.type === "guide");
  const other = items.filter((r) => !media.includes(r) && !guides.includes(r));
  return (
    <div className="space-y-3">
      {guides.map((g) => <PdfGuide key={g.id} resource={g} />)}
      {media.length > 0 && <MediaList resources={media} />}
      {other.length > 0 && <ResourceList resources={other} />}
    </div>
  );
}

/** The four sets with their Scripture links and guided recordings, for the Rosary page (server-rendered data). */
function rosarySets(): RosarySet[] {
  return mysteries.map((m) => ({
    set: m.set,
    days: m.days,
    items: m.items.map(([title, ref, path]) => ({ title, ref, url: path ? bible(path) : undefined })),
    watch: resourcesFor([rosaryRecordings[m.set].watch])[0],
    listen: resourcesFor([rosaryRecordings[m.set].listen])[0],
  }));
}

/** The Rosary step by step (F3C). Each step's prayers open in place; a prayer repeated in a later step links back to
 *  its text, so every prayer text appears once on the page (one id each). */
function RosarySteps({ steps }: { steps: { text: string; prayers?: string[] }[] }) {
  const seen = new Set<string>();
  return (
    <ol className="max-w-3xl space-y-4">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-3 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-well font-semibold text-accent">{i + 1}</span>
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-ink"><span className="sr-only">Step {i + 1}: </span>{s.text}</p>
            {s.prayers?.map((id) => {
              const p = prayers[id];
              if (seen.has(id)) {
                return <p key={id}><a href={`#prayer-${id}`} className="inline-flex min-h-11 items-center font-medium text-accent underline">{p.title}: the text is above</a></p>;
              }
              seen.add(id);
              return (
                <details key={id} className="group rounded-xl border border-line bg-page">
                  <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-3 py-2 font-medium text-accent">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 transition-transform group-open:rotate-90"><path d="m9 6 6 6-6 6" /></svg>
                    {p.title}
                  </summary>
                  <div className="p-2 sm:p-3"><PrayerCard prayer={p} /></div>
                </details>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PrayerBlock({ block: b }: { block: Block }) {
  switch (b.kind) {
    case "text":
      return <div className="max-w-3xl space-y-3 text-ink">{b.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>;
    case "prayers":
      return <div className="space-y-4">{b.ids.map((id) => <PrayerCard key={id} prayer={prayers[id]} />)}</div>;
    case "steps":
      return <ol className="max-w-3xl list-decimal space-y-2 pl-6 text-ink marker:font-semibold marker:text-accent">{b.steps.map((s, i) => <li key={i} className="pl-1">{s}</li>)}</ol>;
    case "topics":
      return <TopicCards slugs={b.slugs} />;
    case "resources":
      return <Resources ids={b.ids} />;
    case "external":
      return (
        <ul className="grid gap-3 md:grid-cols-2">
          {b.links.map((l) => (
            <li key={l.href}><CardLink href={l.href} title={l.label} description={l.note} external={/^https?:/.test(l.href)} /></li>
          ))}
        </ul>
      );
    case "mysteries":
      // F3C: four disclosures, closed at first; any set may be chosen on any day. The ids are the existing anchors.
      return (
        <div className="space-y-3">
          <OpenOnHash />
          {rosarySets().map((m) => (
            <details key={m.set} id={`mysteries-${m.set.toLowerCase()}`} className="group scroll-mt-6 rounded-2xl border border-line bg-card">
              <summary className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl p-4 hover:bg-tint sm:p-5">
                <span className="min-w-0 flex-1">
                  <h3 className="type-h3 text-ink">The {m.set} Mysteries</h3>
                  <span className="block text-base text-ink-soft">Traditionally prayed on {m.days}</span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-gold-ink transition-transform group-open:rotate-90"><path d="m9 6 6 6-6 6" /></svg>
              </summary>
              <div className="space-y-4 px-4 pb-5 sm:px-5">
                <ol className="list-decimal space-y-2 pl-6 text-ink marker:font-semibold marker:text-accent">
                  {m.items.map((i) => (
                    <li key={i.title} className="pl-1">
                      {i.title}
                      <span className="block text-base text-ink-soft">
                        {i.url ? <a href={i.url} {...ext} className="underline">{i.ref}<NewTab /></a> : i.ref}
                      </span>
                    </li>
                  ))}
                </ol>
                {m.watch && <GuidedRecording watch={m.watch} listen={m.listen} label={`Pray the ${m.set} Mysteries with Bishop Barron`} />}
                <p><a href="#how" className="inline-flex min-h-11 items-center font-medium text-accent underline">How to pray the Rosary, step by step</a></p>
              </div>
            </details>
          ))}
        </div>
      );
    case "rosary-today":
      return <RosaryToday sets={rosarySets()} />;
    case "rosary-steps":
      return <RosarySteps steps={b.steps} />;
    case "stations":
      return (
        <ol className="grid gap-2 md:grid-cols-2">
          {stations.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-line bg-card px-4 py-3">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-well font-semibold text-accent">{i + 1}</span>
              <span>
                <span className="block font-medium text-ink"><span className="sr-only">Station {i + 1}: </span>{s.title}</span>
                <span className="block text-base text-ink-soft">
                  {s.scripture ? <a href={bible(s.scripture[1])} {...ext} className="underline">{s.scripture[0]}<NewTab /></a> : "From Christian tradition"}
                </span>
              </span>
            </li>
          ))}
        </ol>
      );
    case "today":
      return <PrayerToday show={b.show} />;
  }
}

export function RelatedCollections({ items }: { items: { slug: string; title: string; short: string }[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((c) => <li key={c.slug}><CardLink href={`/prayer/${c.slug}`} title={c.title} description={c.short} /></li>)}
    </ul>
  );
}

/** Full details of the sources whose texts appear on a page, once, at its end. */
export function SourceNotes({ ids }: { ids: string[] }) {
  const used = [...new Set(ids.map((id) => prayers[id]?.source).filter(Boolean))].map((s) => prayerSources[s]);
  if (!used.length) return null;
  return (
    <section aria-labelledby="about-texts" className="rounded-2xl border border-line bg-card p-5">
      <h2 id="about-texts" className="type-h3 text-ink">About these texts</h2>
      <ul className="mt-2 space-y-2 text-base text-ink-soft">
        {used.map((s) => (
          <li key={s.id}>
            <span className="font-medium text-ink">{s.title}</span>
            {s.url ? <> (<a href={s.url} {...ext} className="underline">scanned edition<NewTab /></a>)</> : null}. {s.edition}. {s.rights}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-base text-ink-soft">Older public-domain wording (“Thee,” “Holy Ghost”) is kept as printed. Texts whose rights could not be confirmed are linked instead of reproduced.</p>
    </section>
  );
}

