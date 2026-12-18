import type { Metadata } from "next";
import Link from "next/link";
import { CardLink, MediaList, PdfGuide, SectionTitle, ToSections } from "@/components/cards";
import { PrayerCard } from "@/components/prayer";
import { SaveButton } from "@/components/save-button";
import { saveRow, saveRowMain } from "@/components/save-row";
import { getTopic, resourcesFor } from "@/content";
import { dailyExamen, examGroups, examinationTopics } from "@/content/examination";
import { prayers } from "@/content/prayers";
import { bible, ccc } from "@/content/topics/refs";
import type { Resource } from "@/content/types";
import { journeyHref } from "@/content/faith-journeys";

export const metadata: Metadata = {
  title: "Examination of Conscience",
  description: "Look at your life in the light of God's love: a short daily Examen, how to prepare for Confession, and trusted examinations from the U.S. bishops and others.",
  // Development stage (DL5): not offered to search engines until its reviews are complete. Not private.
  robots: { index: false, follow: false },
};

// Examination of Conscience (DL5). A guide and a curated list, not an examination of its own: the outside
// examinations stay with their publishers. Nothing here asks for, records or stores anything (no fields, no
// checklists, no storage); Save bookmarks the page itself. Content: content/examination.ts.
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "text-accent underline";
const topicLink = (slug: string, label?: string) => (
  <Link href={`/topic/${slug}`} className={link}>{label ?? getTopic(slug)!.title}</Link>
);
const cards = (slugs: string[]) => (
  <ul className="grid gap-3 md:grid-cols-2">
    {slugs.map((s) => {
      const t = getTopic(s)!;
      return <li key={s}><CardLink href={`/topic/${s}`} title={t.question} description={t.summary.match(/^.*?[.?!](\s|$)/)?.[0].trim()} /></li>;
    })}
  </ul>
);

function Examination({ r }: { r: Resource }) {
  if (r.format === "PDF") return <PdfGuide resource={r} />;
  return (
    <div className={saveRow}>
      <div className={saveRowMain}>
        <CardLink href={r.url} external eyebrow={`Web page · ${r.source}`} title={r.title} description={r.note} />
      </div>
      <SaveButton kind="resource" id={r.id} title={r.title} compact />
    </div>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6">
      <SectionTitle id={id}>{title}</SectionTitle>
      <div className="max-w-3xl space-y-4 text-ink">{children}</div>
      {/* Pray (2026-12-18): a long page; the way back to its sections. */}
      <ToSections />
    </section>
  );
}

export default function ExaminationPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-h1 text-ink">Examination of Conscience</h1>
          <SaveButton kind="page" id="examination-of-conscience" title="Examination of Conscience" />
        </div>
        <p className="mt-3 max-w-2xl text-ink-soft sm:text-lg">
          Looking at your life honestly, in the light of God&apos;s love, to thank him, to ask his mercy and to prepare
          for Confession. Begin with his love, not with fear:
          “If we confess our sins, he is faithful and just, to forgive us our sins” (1 John 1:9, Douay-Rheims).
        </p>
        <nav id="sections" aria-label="On this page" className="mt-5 scroll-mt-6">
          <ul className="flex flex-wrap gap-2">
            {[["what", "What it is"], ["daily", "A daily Examen"], ["confession", "Preparing for Confession"], ["choose", "Choose an examination"], ["first", "First Confession or coming back"], ["peace", "If it makes you anxious"]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <Part id="what" title="What an examination of conscience is">
        <p>
          An examination of conscience is a prayerful look at how you have loved God and other people. The Church
          encourages it before the Sacrament of Penance, “in the light of the Word of God”: the Ten Commandments,
          Christ&apos;s teaching, the Beatitudes and the apostles&apos; letters (<a href={ccc("__P4D")} {...ext} className={link}>CCC 1454</a>).
          It is not about measuring yourself or earning forgiveness. It is about seeing clearly, so that you can bring
          your life to God, who already loves you.
        </p>
        <p>There are two related practices:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>A daily Examen:</strong> a few minutes of prayer, often in the evening, to notice God&apos;s gifts and ask his forgiveness and help. It is a prayer, not a duty to complete.</li>
          <li><strong>Before Confession:</strong> a more careful look over the time since your last Confession, so that you can confess your sins, especially any serious ones.</li>
        </ul>
        <div className="rounded-2xl border border-line bg-card p-4">
          <h3 className="font-semibold text-ink">This page is private</h3>
          <p className="mt-1 text-ink">
            There are no boxes to fill in and nothing to tick. Nothing you think or decide here is recorded, stored or
            sent anywhere. Saving this page bookmarks the page only, on this device.
          </p>
        </div>
      </Part>

      <Part id="daily" title="A daily Examen">
        <p>
          St. Ignatius of Loyola taught a short daily prayer of reflection, the Examen. Here is a simple form of it. Take a
          few minutes, or less; on a hard day, simply thank God and rest.
        </p>
        <ol className="space-y-3">
          {dailyExamen.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-line bg-card p-4">
              <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tint font-semibold text-accent">{i + 1}</span>
              <span><span className="font-semibold">{s.title}.</span> {s.text}</span>
            </li>
          ))}
        </ol>
        <p>
          This is a prayer you may find helpful, not a requirement. The Jesuits explain the Examen more fully, with
          variations; Fr. Timothy Gallagher&apos;s talk is a longer introduction.
        </p>
        <Examination r={resourcesFor(["jesuits-ignatian-examen"])[0]} />
        <MediaList resources={resourcesFor(["video-gallagher-examen-intro"])} />
        <p>The Prayer Companion&apos;s <Link href="/prayer/evening#reflect" className={link}>evening prayers</Link> include a moment to look back with God.</p>
      </Part>

      <Part id="confession" title="Preparing for Confession">
        {/* NE2 (owner-approved): straight to the three things people look for; the guidance below is unchanged. */}
        <nav aria-label="Prepare for Confession" className="rounded-2xl border border-line bg-card p-4 sm:p-5">
          <ol className="flex flex-wrap gap-2">
            {[["#choose", "1. Choose an examination"], ["#prayer-act-of-contrition", "2. The Act of Contrition"], ["/topic/how-to-go-to-confession", "3. How to go to Confession"]].map(([href, l]) => (
              <li key={href}>{href.startsWith("/") ? <Link href={href} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">{l}</Link> : <a href={href} className="inline-flex min-h-11 items-center rounded-full border border-line bg-page px-4 font-medium text-accent hover:border-gold">{l}</a>}</li>
            ))}
          </ol>
        </nav>
        <p>Preparing has four parts, all held together by trust in God&apos;s mercy:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>Pray.</strong> Ask the Holy Spirit to help you see your sins honestly and without fear.</li>
          <li><strong>Examine your conscience</strong> since your last Confession, with one of the examinations below or the Ten Commandments.</li>
          <li><strong>Be sorry.</strong> Contrition is sorrow for sin with the resolve not to sin again. It is a choice of the will, not a feeling you must produce (<a href={ccc("__P4D")} {...ext} className={link}>CCC 1451–1453</a>).</li>
          <li><strong>Confess and do your penance.</strong> Tell the priest your sins, listen to his counsel, pray the Act of Contrition and receive absolution, then do the penance he gives you.</li>
        </ol>
        <p>The step-by-step guide to the rite is in {topicLink("how-to-go-to-confession", "How to Go to Confession")}.</p>
        <h3 className="type-h3 pt-2">Serious and less serious sins</h3>
        <p>
          The Church teaches that a sin is mortal only when three conditions are all present: <strong>grave matter</strong>,
          <strong> full knowledge</strong> and <strong>deliberate consent</strong> (<a href={ccc("__P6C")} {...ext} className={link}>CCC 1857–1859</a>). Other sins
          are venial; confessing them is recommended but not required. Ignorance, strong emotion, pressure, habit or
          psychological factors can lessen responsibility (<a href={ccc("__P6C")} {...ext} className={link}>CCC 1860</a>). See {topicLink("mortal-and-venial-sin")}.
        </p>
        <p>
          This page cannot tell you whether something you did was a mortal sin. That judgment belongs to God, and in the
          sacrament your confessor can help you. If you are unsure, say so in Confession.
        </p>
        <h3 className="type-h3 pt-2">What is not a sin</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Temptation is not sin.</strong> Jesus himself was tempted (<a href={bible("hebrews/4")} {...ext} className={link}>Hebrews 4:15</a>). See {topicLink("temptation")}.</li>
          <li><strong>Unwanted thoughts and feelings are not choices.</strong> Thoughts that come uninvited, and feelings such as anger or attraction, are not sins in themselves; what matters is what you freely choose.</li>
          <li><strong>What others did to you is not your sin.</strong> If someone harmed or abused you, you have nothing to confess for it. You deserve safety and help; a priest can support you, and so can the people and services described in {topicLink("forgiving-someone-who-hurt-you", "Forgiving Others")}.</li>
          <li>
            <strong>Forgetting is not a sin.</strong> What you confess is the sin you committed; honestly forgetting to mention it is not a new
            sin. When you confess all the sins you can remember, you place all of them before God&apos;s mercy, and a sin you honestly forgot is
            forgiven with the others (<a href={ccc("__P4D")} {...ext} className={link}>CCC 1456</a>). If you later remember a serious sin that you
            forgot, mention it in your next Confession, because the Church asks us to confess the unconfessed grave sins we remember (
            <a href={ccc("__P4I")} {...ext} className={link}>CCC 1493</a>); there is no need to worry in the meantime. Deliberately holding back a
            serious sin out of shame is different: it places nothing before God&apos;s mercy (CCC 1456). If that has happened, tell the priest
            at your next Confession, and he will help you. Do not go back over sins that have already been confessed and forgiven.
          </li>
        </ul>
        <h3 className="type-h3 pt-2">An Act of Contrition</h3>
        <PrayerCard prayer={prayers["act-of-contrition"]} />
        <p className="text-base text-ink-soft">Any sincere words of sorrow are enough; the priest will help if you do not remember a prayer.</p>
      </Part>

      <Part id="choose" title="Choose an examination">
        <p>
          These examinations are published by the U.S. bishops, dioceses and the Jesuits. They open on the publisher&apos;s
          own site, where you can read, print or download them. Choose one that fits your life, and use it as a help,
          not a test: read slowly, and stop when you have seen enough.
        </p>
      </Part>
      <div className="space-y-8">
        {examGroups.map((g) => (
          <section key={g.id} aria-labelledby={`exam-${g.id}`} className="scroll-mt-6">
            <h3 id={`exam-${g.id}`} className="type-h3 text-ink">{g.title}</h3>
            <p className="mt-1 text-ink-soft"><span className="font-semibold text-ink">For:</span> {g.audience}.{g.note && ` ${g.note}`}</p>
            <div className="mt-3 space-y-3">
              {resourcesFor(g.resources).map((r) => <Examination key={r.id} r={r} />)}
            </div>
          </section>
        ))}
      </div>

      <Part id="first" title="First Confession, or coming back after years">
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Not yet baptized?</strong> Baptism forgives all sins, so there is no Confession before it (<a href={ccc("__P3N")} {...ext} className={link}>CCC 1263</a>). Talk with your parish&apos;s OCIA team: {topicLink("how-to-become-catholic", "Becoming Catholic")}.</li>
          <li><strong>Baptized in another Christian community and becoming Catholic?</strong> You will usually make your first Confession before you are received into the Church. Your OCIA director or priest will explain when and how: {topicLink("what-is-ocia", "OCIA")}.</li>
          <li><strong>A child preparing for First Reconciliation?</strong> Your parish program guides children and parents together.</li>
          <li><strong>Coming back after many years?</strong> You do not need a perfect list. Tell the priest how long it has been and that you would like his help; he will guide you. See {topicLink("returning-to-the-church", "Returning to the Church")}.</li>
          <li><strong>Afraid or embarrassed?</strong> Priests hear confessions every week, and everything you say is protected by the absolute seal of Confession (<a href={ccc("__P4E")} {...ext} className={link}>CCC 1467</a>). The father of the prodigal son ran to meet him (<a href={bible("luke/15")} {...ext} className={link}>Luke 15:20</a>).</li>
          <li><strong>Unsure what to confess?</strong> Confess what you can, honestly, and ask the priest about anything you are unsure of.</li>
        </ul>
        <p>Practices differ from parish to parish, for example when confessions are heard and whether you can confess face to face. Check your parish&apos;s schedule, or <Link href="/find-a-parish" className={link}>find a parish</Link>.</p>
        {cards(examinationTopics.returning)}
      </Part>

      <Part id="peace" title="If examining your conscience makes you anxious">
        <p>
          For some people, examining their conscience brings constant doubt, fear or guilt: going over the same sins
          again and again, confessing forgiven sins repeatedly, needing reassurance, or treating unwanted thoughts as
          if they were chosen. This is sometimes called <strong>scrupulosity</strong>. It is not a sign of greater
          holiness, and God does not want you to live in fear.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Keep your examination short and simple, or skip it for a while, and simply thank God.</li>
          <li>Choose one regular confessor, tell him about your struggle, and follow his guidance, even when it feels wrong.</li>
          <li>Do not confess again sins that have already been forgiven, unless your confessor asks you to.</li>
          <li>Scrupulosity can be part of anxiety or obsessive–compulsive disorder. A doctor or mental-health professional can help, alongside your confessor.</li>
        </ul>
        <p>
          If you are struggling with thoughts of suicide or self-harm, call or text <a href="tel:988" className={link}>988</a> (in the United States), or find a helpline at{" "}
          <a href="https://findahelpline.com/" {...ext} className={link}>findahelpline.com</a>.
        </p>
        {cards(examinationTopics.peace)}
      </Part>

      <section aria-labelledby="learn" className="scroll-mt-6">
        <SectionTitle id="learn">Learn more</SectionTitle>
        <CardLink href={journeyHref("confession", "foundations")} eyebrow="Connected Faith Journey" title="Confession: from Scripture to everyday life" description="Where the sacrament comes from in the Bible and the early Church, what the Church teaches, and the common questions." />
        {cards([...examinationTopics.confession, ...examinationTopics.moral])}
      </section>
    </div>
  );
}
