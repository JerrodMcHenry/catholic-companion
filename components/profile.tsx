// The parts of a saint's profile page: the fact panel, the note on young martyrs' pages, a section for each
// person in a shared profile, and what their example teaches. Server-rendered; no client code.

import { cite, type Profile } from "@/content";
import { Segments } from "./segments";
import { SectionTitle } from "./cards";

export function ProfileFacts({ profile: p }: { profile: Profile }) {
  const rows: [string, string][] = [
    ["Recognized by the Church", p.honored],
    ["Lived", p.ageAtDeath ? `${p.lived} (died aged ${p.ageAtDeath})` : p.lived],
    ["Where", p.region],
    ["Vocation", p.vocation],
    ...(p.martyr ? ([["Martyr", "Yes: the Church honors this witness as a martyr"]] as [string, string][]) : []),
    ...(p.doctor ? ([["Doctor of the Church", `Proclaimed ${p.doctor}`]] as [string, string][]) : []),
    ["Feast day", p.feast],
    ...(p.patronage ? ([["Patronage", p.patronage]] as [string, string][]) : []),
  ];
  return (
    <section aria-label="Facts" className="mt-6 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
      <p className="text-[0.8125rem] font-semibold tracking-wide text-gold-ink uppercase">
        {p.status} · {p.era}
      </p>
      <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-[auto_1fr]">
        {rows.map(([term, value]) => (
          <div key={term} className="sm:contents">
            <dt className="font-semibold text-ink">{term}</dt>
            <dd className="text-ink-soft">{value}</dd>
          </div>
        ))}
      </dl>
      {p.people && (
        <nav aria-label="People in this profile" className="mt-4 border-t border-line pt-4">
          <p className="font-semibold text-ink">Read each story</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {p.people.map((person) => (
              <li key={person.id}>
                <a href={`#${person.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">
                  {person.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p className="mt-4 border-t border-line pt-4 leading-relaxed text-ink-soft">
        <span className="font-semibold text-ink">History and tradition: </span>
        {p.history}
      </p>
    </section>
  );
}

const link = "font-semibold text-feature-ink underline underline-offset-2";

// Shown on every young martyr's page (docs/saints-and-martyrs-plan.md §7.1).
export function YoungMartyrNote() {
  return (
    <aside aria-label="A note for young readers" className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-4 leading-relaxed text-ink">
      <p>
        <span className="font-semibold">A note for young readers:</span> the courage of the martyrs was about loving Jesus, not about
        putting up with being hurt. God never wants anyone, and especially a child, to stay where they are being hurt or are in danger.
        If someone is hurting you or making you feel unsafe, telling a trusted adult, such as a parent, teacher, school counselor or
        priest, is the right thing to do, and it is never your fault. If you are in danger now, call{" "}
        <a href="tel:911" className={link}>911</a> in the United States or your local emergency number.
      </p>
    </aside>
  );
}

export function ProfilePeople({ profile: p }: { profile: Profile }) {
  if (!p.people) return null;
  return (
    <section aria-labelledby="people" className="mt-12">
      <SectionTitle id="people">Meet each of them</SectionTitle>
      <div className="space-y-8">
        {p.people.map((person) => (
          <section key={person.id} id={person.id} aria-labelledby={`${person.id}-name`} className="scroll-mt-6 rounded-2xl border border-line bg-card px-5 py-5 sm:px-6">
            <h3 id={`${person.id}-name`} className="type-h3 text-ink">{person.name}</h3>
            <p className="mt-1 text-ink-soft">{person.facts}</p>
            <div className="mt-4 space-y-4 text-lg leading-[1.7] text-ink">
              {person.story.map((paragraph, i) => (
                <p key={i}>
                  <Segments segments={cite(paragraph)} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

export function ProfileLessons({ profile: p }: { profile: Profile }) {
  return (
    <>
      <section aria-labelledby="lessons" className="mt-12">
        <SectionTitle id="lessons">What their example teaches us</SectionTitle>
        <div className="space-y-4 text-lg leading-[1.7] text-ink">
          {p.lessons.map((paragraph, i) => (
            <p key={i}>
              <Segments segments={cite(paragraph)} />
            </p>
          ))}
        </div>
      </section>
      {p.words && (
        <section aria-labelledby="words" className="mt-12">
          <SectionTitle id="words">In their own words</SectionTitle>
          <ul className="space-y-4">
            {p.words.map((w) => (
              <li key={w.text} className="rounded-2xl border border-line bg-card px-5 py-4">
                <blockquote className="text-lg leading-[1.65] text-ink">“{w.text}”</blockquote>
                <p className="mt-2 text-base text-ink-soft">{w.source}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
