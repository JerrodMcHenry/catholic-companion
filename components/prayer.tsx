// Prayer Companion presentation (DL3): a prayer with its source, and the blocks a collection page is made of.
// Server-rendered: prayer texts are part of the prerendered page, readable without JavaScript.

import Link from "next/link";
import { ArtImage, artHref } from "@/components/art-image";
import { CardLink, GuidedRecording, MediaList, PdfGuide, ResourceList } from "@/components/cards";
import { artFor } from "@/content/art";
import { OpenOnHash } from "@/components/open-on-hash";
import { PrayerToday, RosaryDecades, type RosarySet } from "@/components/prayer-today";
import { RosaryOverview } from "@/components/rosary-guide";
import { getTopic, resourcesFor } from "@/content";
import { mysteries, prayerSources, prayers, rosaryPrayAlong, rosaryRecordings, stations, type Block, type Prayer } from "@/content/prayers";
import { bible } from "@/content/topics/refs";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** One prayer, easy to read while praying: the text first, then its source in small print. `flat` (NE2): without its
 *  own border and padding, for a prayer inside another card (the Rosary's steps), so the words keep the full width. */
export function PrayerCard({ prayer: p, flat = false }: { prayer: Prayer; flat?: boolean }) {
  const src = prayerSources[p.source];
  const original = p.source === "original";
  return (
    <article id={`prayer-${p.id}`} aria-labelledby={`prayer-${p.id}-title`} className={`scroll-mt-6 ${flat ? "border-t border-line pt-4" : "rounded-2xl border border-line bg-card p-5 sm:p-6"}`}>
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

/** Teaching beside the prayers (Pray, 2026-12-18): a short "Learn more" list of questions, set apart by a rule, so
 *  it stays with the prayers it explains without interrupting them as full cards did. NE2: still labelled "Learn",
 *  so teaching is told apart from prayers to pray. Every link is kept. */
function TopicCards({ slugs }: { slugs: string[] }) {
  return (
    <div className="border-l-2 border-line pl-4">
      <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">Learn more</p>
      <ul>
        {slugs.map((s) => (
          <li key={s}>
            <Link href={`/topic/${s}`} className="inline-flex min-h-11 items-center py-1 font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
              {getTopic(s)!.question}
            </Link>
          </li>
        ))}
      </ul>
    </div>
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
      {media.length > 0 && <MediaList resources={media} inlineSave />}
      {other.length > 0 && <ResourceList resources={other} />}
    </div>
  );
}

/** The four sets with their Scripture links and guided recordings, for the Rosary page (server-rendered data). */
function rosarySets(): RosarySet[] {
  return mysteries.map((m) => ({
    set: m.set,
    days: m.days,
    items: m.items.map(([title, ref, path]) => ({ title, ref, url: path ? bible(path) : undefined, art: artFor("mystery", title) })),
    watch: resourcesFor([rosaryRecordings[m.set].watch])[0],
    listen: resourcesFor([rosaryRecordings[m.set].listen])[0],
  }));
}

/** A prayer's words alone, for a prayer already shown in full (with its source) earlier on the same page: the Rosary's
 *  repeated prayers. No id, so each prayer keeps one anchor. */
export function PrayerWords({ id, label }: { id: string; label?: string }) {
  const p = prayers[id];
  return (
    <div>
      <p className="font-semibold text-ink">{label ?? p.title}</p>
      <div className="mt-1 space-y-2 text-[1.1875rem] leading-[1.75] text-ink">{p.text.map((line, i) => <p key={i}>{line}</p>)}</div>
    </div>
  );
}

/** The Rosary step by step (F3C; NE2, owner-approved). Every prayer is visible, with nothing to open: the first time a
 *  prayer appears it is shown in full with its source (one id each); when it comes again its words are shown in place,
 *  so no one praying has to scroll back. The decades step shows the five decades with their mysteries (RosaryDecades). */
function RosarySteps({ steps }: { steps: { text: string; prayers?: string[]; decades?: true }[] }) {
  const seen = new Set<string>();
  const decadeWords = (["our-father", "hail-mary", "glory-be"] as const).map((id) => ({ id, title: prayers[id].title, text: prayers[id].text }));
  return (
    <ol className="max-w-3xl space-y-4">
      {steps.map((s, i) => {
        const badge = <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-well font-semibold text-accent">{i + 1}</span>;
        if (s.decades) {
          // The decade prayers are shown in each decade below; they were shown in full in the opening steps.
          for (const id of s.prayers ?? []) seen.add(id);
          return (
            <li key={i} id="decades" className="scroll-mt-6 space-y-4">
              <div className="flex gap-3 rounded-2xl border border-line bg-card p-4 sm:p-5">
                {badge}
                <p className="min-w-0 flex-1 text-ink"><span className="sr-only">Step {i + 1}: </span>{s.text}</p>
              </div>
              <RosaryDecades sets={rosarySets()} words={decadeWords} />
            </li>
          );
        }
        return (
          // The step's words beside its number; its prayers below at the card's full width, so they read easily on a phone.
          <li key={i} className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-5">
            <div className="flex gap-3">
              {badge}
              <p className="min-w-0 flex-1 text-ink"><span className="sr-only">Step {i + 1}: </span>{s.text}</p>
            </div>
            {s.prayers?.map((id) => {
              if (seen.has(id)) return <div key={id} className="border-t border-line pt-4"><PrayerWords id={id} /></div>;
              seen.add(id);
              return <PrayerCard key={id} prayer={prayers[id]} flat />;
            })}
          </li>
        );
      })}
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
                <ol className="grid grid-cols-2 gap-3 text-ink sm:grid-cols-3 lg:grid-cols-5">
                  {m.items.map((i, n) => (
                    <li key={i.title}>
                      <figure>
                        {i.art && (
                          <div className="overflow-hidden rounded-xl border border-line">
                            <ArtImage art={i.art} sizes="(min-width: 64rem) 10rem, (min-width: 40rem) 30vw, 45vw" className="aspect-[4/5] object-cover" />
                          </div>
                        )}
                        <figcaption className="mt-1.5 leading-snug">
                          <span className="font-semibold text-accent">{n + 1}. </span>
                          {i.title}
                          <span className="block text-base text-ink-soft">
                            {i.url ? <a href={i.url} {...ext} className="underline">{i.ref}<NewTab /></a> : i.ref}
                          </span>
                          {i.art && (
                            <Link href={artHref(i.art)} className="mt-0.5 block text-[0.8125rem] text-ink-soft underline decoration-line underline-offset-4 hover:text-accent">
                              {i.art.artist}
                              <span className="sr-only">, {i.art.title}: about this work</span>
                            </Link>
                          )}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
                {m.watch && <GuidedRecording watch={m.watch} listen={m.listen} label={`Pray the ${m.set} Mysteries with Bishop Robert Barron`} />}
                <p><a href="#how" className="inline-flex min-h-11 items-center font-medium text-accent underline">How to pray the Rosary, step by step</a></p>
              </div>
            </details>
          ))}
        </div>
      );
    case "rosary-today": {
      const w = (id: string) => ({ title: prayers[id].title, text: prayers[id].text });
      const words = { sign: w("sign-of-the-cross"), creed: w("apostles-creed"), ourFather: w("our-father"), hailMary: w("hail-mary"), gloryBe: w("glory-be"), holyQueen: w("hail-holy-queen") };
      return <RosaryOverview sets={rosarySets()} words={words} guideUrl={resourcesFor(["usccb-rosary"])[0]?.url} />;
    }
    case "rosary-pray-along":
      // NE2: the pray-along recordings where praying begins; a stable anchor (#pray-along) in the prerendered page.
      return (
        <div id="pray-along" className="scroll-mt-6 space-y-3 rounded-2xl border border-line bg-tint p-4 sm:p-5">
          <p className="font-semibold text-ink">Pray along with a recording</p>
          <MediaList resources={resourcesFor(rosaryPrayAlong)} inlineSave />
          <p className="text-base text-ink-soft">Bishop Robert Barron&apos;s recording of the mysteries you choose is at the top of the page (Watch or Listen) and with the decades below.</p>
        </div>
      );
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

