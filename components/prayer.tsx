// Prayer Companion presentation (DL3): a prayer with its source, and the blocks a collection page is made of.
// Server-rendered: prayer texts are part of the prerendered page, readable without JavaScript.

import { CardLink, MediaList, PdfGuide, ResourceList } from "@/components/cards";
import { PrayerToday } from "@/components/prayer-today";
import { getTopic, resourcesFor } from "@/content";
import { mysteries, prayerSources, prayers, stations, type Block, type Prayer } from "@/content/prayers";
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
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {mysteries.map((m) => (
            <section key={m.set} id={`mysteries-${m.set.toLowerCase()}`} aria-labelledby={`m-${m.set}`} className="scroll-mt-6 rounded-2xl border border-line bg-card p-5">
              <h3 id={`m-${m.set}`} className="type-h3 text-ink">The {m.set} Mysteries</h3>
              <p className="text-base text-ink-soft">Suggested on {m.days} (Rosarium Virginis Mariae 38)</p>
              <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink">
                {m.items.map(([title, ref, path]) => (
                  <li key={title} className="pl-1">
                    {title}
                    <span className="block text-base text-ink-soft">
                      {path ? <a href={bible(path)} {...ext} className="underline">{ref}<NewTab /></a> : ref}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      );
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

