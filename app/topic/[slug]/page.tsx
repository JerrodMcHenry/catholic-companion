import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrisisNotice } from "@/components/crisis-notice";
import { BackLink, CardLink, LinkRows, MomentFacts, PdfGuide, MediaList, ResourceList, SectionTitle, TopicList } from "@/components/cards";
import { ArtHeader } from "@/components/artwork";
import { CaseMap, DebateSections, Fathers } from "@/components/debate";
import { CopyShare } from "@/components/copy-share";
import { SaveButton } from "@/components/save-button";
import { ProfileFacts, ProfileLessons, ProfilePeople, YoungMartyrNote } from "@/components/profile";
import { Segments } from "@/components/segments";
import { OpenOnHash } from "@/components/open-on-hash";
import { HashLink } from "@/components/hash-link";
import { Disclosure, Hint, MenuItem, MenuList, Passage, ScrollRow } from "@/components/explorer-ui";
import { Chooser } from "@/components/chooser";
import { viceToVirtue } from "@/content/topics/spiritual-warfare";
import { lessonsForTopic } from "@/content/studies";
import { apologeticsSubjects, subjectHref } from "@/content/apologetics";
import { levelLabel } from "@/content/types";
import { explanationAnchors, paragraphLabel, slugify, splitExplanation, TOPIC_PAGE_IDS } from "@/lib/explanation";
import { EXAMINATION_HREF, examinationTopics } from "@/content/examination";
import { prayerHref } from "@/content/prayers";
import { SH_HREF, eraHref, publishedEras, salvationHistoryTopics, storyTopics } from "@/content/salvation-history";
import { scriptureTopics } from "@/content/scripture";
import { EXPLORER_HREF, themeForTopic } from "@/content/bible-explorer";
import { councils as chCouncils, directory as chPeople, links as chLinks, popesTopics } from "@/content/church-explorer";
import { journeyHref, journeyStageOf, journeyStages } from "@/content/faith-journeys";
import { beliefHref, beliefTopics, findBelief } from "@/content/beliefs";
import { CHURCH_HISTORY_HREF, findPeriod, historyOverviewTopics, historyTopics, overview as chOverview, periodHref } from "@/content/church-history";
import { cite, commonArguments, getCategory, getTopic, lifeGuidance, massNeighbors, massPlace, massSections, resourcesFor, topics, topicsFor } from "@/content";
import Link from "next/link";

export const dynamicParams = false; // Unknown topics are a 404.

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topic/[slug]">): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  return { title: topic?.question, description: topic?.summary };
}

const MASS_HUB = "what-happens-at-mass";

// F3D: the objection each apologetics page answers (from the Common Questions list), so a doctrine page can show its
// related objections under their own label. The abuse question is left out of this automatic list for pastoral
// reasons; it stays on /apologetics and its own page.
const objectionFor = new Map<string, string>();
for (const g of commonArguments) for (const i of g.items) if (!objectionFor.has(i.slug) && !/abuse/i.test(i.claim)) objectionFor.set(i.slug, i.claim);

const refLink =
  "inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent hover:border-gold";

// One page layout for every topic: the answer, more detail, Scripture and Church teaching,
// resources, then (collapsed) common objections, the next part of the Mass, related questions.
// Seasonal topics that link to their Spiritual Journey (DL8).
const journeyTopics: Record<string, string> = { advent: "advent", incarnation: "christmas", "mother-of-god": "christmas", lent: "lent", "fasting-and-abstinence": "lent", "holy-week": "holy-week", "easter-vigil": "holy-week", resurrection: "easter", "who-is-the-holy-spirit": "pentecost", "liturgical-year": "ordinary", christmas: "christmas", epiphany: "christmas", ascension: "easter", pentecost: "pentecost" };

// Topics that link to Novenas and Devotions (DL7): the saints with a novena there, and the devotions it explains.
const devotionTopics = ["joseph-husband-of-mary", "monica", "therese-of-lisieux", "praying-to-saints", "the-rosary", "eucharistic-adoration", "purgatory", "sacramentals", "how-to-pray"];

export default async function TopicPage({ params }: PageProps<"/topic/[slug]">) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();
  const category = getCategory(topic.category)!;
  // Debate topics filed under Learn (the sacraments, the Mass, the Bible) go back to their own category.
  const back = topic.debate && category.pillar === "apologetics"
    ? { href: "/apologetics", label: "Defend the Faith" }
    : category.pillar === "life"
      ? { href: "/life", label: "Every Season of Life" } // Faith & Life topics return to the experience they came from (within Live, NE1).
      : category.slug === "mass"
        ? { href: "/mass", label: "The Holy Mass" } // The Mass's 53 topics return to The Holy Mass (2026-12-19).
        : { href: `/category/${category.slug}`, label: category.title };
  // The Defend subject an argument page is filed under (2026-12-16): offered at the top as the way back to apologetics,
  // whichever way the page was reached, since the page itself keeps one address and its home category.
  const defendSubject = topic.debate ? apologeticsSubjects.find((s) => s.key.includes(topic.slug) || s.more.includes(topic.slug)) : undefined;
  const { catechism = [], scripture = [], documents = [] } = topic.teaching;
  const notedScripture = scripture.filter((ref) => ref.note);
  const plainScripture = scripture.filter((ref) => !ref.note);
  // A saint's plain name ("Carlo Acutis" for "St. Carlo Acutis") helps search but is not worth showing as another name.
  const plainName = topic.title.replace(/^(Sts?|Bl|Ven)\. /, "");
  const alsoKnownAs = (topic.alsoKnownAs ?? []).filter((a) => !topic.profile || a !== plainName);
  const fathers = topic.debate?.fathers;
  const massStep = massNeighbors(topic.slug);
  const place = topic.atMass && massPlace(topic.slug);
  // Skip related questions already offered as the previous or next part of the Mass.
  const relatedAll = topicsFor(topic.related).filter((t) => t !== massStep?.previous && t !== massStep?.next);
  // Doctrine pages show related objections under their own label: related pages written to answer an objection (an
  // apologetics page with a Catholic response, `debate`). Not on Faith & Life pages, crisis-support pages, saint
  // profiles or seasonal pages, where a feast or a comfort is meant rather than an argument.
  const labelObjections = category.pillar !== "life" && !topic.support && !topic.profile && topic.category !== "church-year";
  const objections = labelObjections ? relatedAll.filter((t) => objectionFor.has(t.slug) && t.debate && t.slug !== topic.slug) : [];
  const related = relatedAll.filter((t) => !objections.includes(t));
  // Videos and audio get their own Watch & Learn section; everything else stays in Recommended resources.
  const isMedia = (type: string) => type === "video" || type === "podcast";
  const media = resourcesFor(topic.resources).filter((r) => isMedia(r.type));
  const reading = resourcesFor(topic.resources).filter((r) => !isMedia(r.type));
  // NE3 Batch 0. Labelled paragraphs get stable anchors; the first `core` paragraphs (what the Church teaches and why)
  // are shown open, and the rest stay under "Learn more".
  const paragraphs = topic.explanation ?? [];
  const anchors = explanationAnchors(paragraphs, [...TOPIC_PAGE_IDS, ...(topic.profile?.people ?? []).flatMap((p) => [p.id, `${p.id}-name`])]);
  const explanation = splitExplanation(paragraphs.map((text, i) => ({ text, id: anchors[i] })), topic.core);
  // "Go deeper": Advanced Catholic Studies lessons that already name this topic. Not on crisis-support pages, where
  // the page is meant to comfort and guide rather than to send someone into a course.
  const deeperLessons = topic.support === "crisis" ? [] : lessonsForTopic(topic.slug, 4, [topic.title, ...(topic.alsoKnownAs ?? [])]);
  // Live (2026-12-18): circumstance pages (content/faith-and-life.ts lifeGuidance) offer prayer chosen for the topic,
  // a short menu of the page's parts, and ways to continue in Today, a parish and related pages.
  const guidance = lifeGuidance[topic.slug];
  // Final refinement (2026-12-18): on these pages each labelled paragraph is shown under its label as a heading, and a
  // paragraph of practical suggestions as a list; "Practical steps" in the page menu leads to the first one.
  // Spiritual Warfare Phase 1 (2026-12-18): its topic pages are read the same way (headings, practical lists, the page
  // menu), and the menu also leads to the page's pastoral safeguard, so it is never only under "Learn more".
  const headed = Boolean(guidance) || topic.category === "spiritual-warfare";
  const safeguard = headed ? paragraphs.map((p, i) => ({ label: paragraphLabel(p), id: anchors[i] })).find((x) => x.label && SAFEGUARDS.includes(x.label)) : undefined;
  const practicalId = headed ? paragraphs.map((p, i) => (isPractical(p) ? anchors[i] : undefined)).find(Boolean) : undefined;
  const continueLinks = guidance && [
    ...(guidance.next ?? []),
    { href: "/today", label: "Today: the day's readings, saint and prayer" },
    { href: "/find-a-parish", label: "Find a parish near you: Mass, the sacraments and a priest to talk with" },
  ];

  return (
    <article className="mx-auto max-w-[44rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-4">
          <BackLink {...back} />
          {defendSubject && back.href !== "/apologetics" && (
            <BackLink href={subjectHref(defendSubject)} label={`Defend: ${defendSubject.title}`} />
          )}
        </div>
        <SaveButton kind="topic" id={topic.slug} title={topic.question} />
      </div>
      <ArtHeader at={["topic", topic.slug]} className="mt-4">
      <h1 className="type-h1 text-ink">
        {topic.question}
      </h1>
      {alsoKnownAs.length > 0 && (
        <p className="mt-3 text-ink-soft">
          Also called: <span className="font-medium text-ink">{alsoKnownAs.join(", ")}</span>
        </p>
      )}

      <section aria-label="Short answer" className="mt-6">
        <p className="text-[1.1875rem] leading-[1.65] text-ink sm:text-xl">
          <Segments segments={cite(topic.summary)} />
        </p>
        {headed ? (
          <nav aria-label="On this page" className="mt-3">
            <ul className="flex flex-wrap gap-2">
              {practicalId && <li><HashLink href={`#${practicalId}`} className={onPage}>Practical steps</HashLink></li>}
              {safeguard?.id && <li><HashLink href={`#${safeguard.id}`} className={onPage}>{safeguard.label}</HashLink></li>}
              {guidance && <li><HashLink href="#pray-about-this" className={onPage}>Pray about this</HashLink></li>}
              {media.length > 0 && <li><HashLink href="#watch" className={onPage}>Watch &amp; Learn ({media.length})</HashLink></li>}
              {(scripture.length > 0 || catechism.length > 0) && <li><HashLink href="#teaching" className={onPage}>Scripture and teaching</HashLink></li>}
              {guidance && <li><HashLink href="#continue-growing" className={onPage}>Continue growing</HashLink></li>}
            </ul>
          </nav>
        ) : media.length > 0 && (
          <HashLink href="#watch" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 font-medium text-accent transition-colors hover:border-gold">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="m10 8.5 5.5 3.5-5.5 3.5z" />
            </svg>
            Watch &amp; Learn ({media.length})
          </HashLink>
        )}
      </section>
      </ArtHeader>

      {/* The Holy Mass, Phase 3 (2026-12-19): on each of the 41 parts, the moment at a glance, right after the short
          answer: the same atMass data and the same MomentFacts as the guided Order on /mass, where we are in the Mass,
          and a link to the moment there. Words, not colour or icons. */}
      {topic.atMass && place && (
        <section id="at-this-moment" aria-labelledby="at-this-moment-title" className="mt-6 scroll-mt-6 rounded-xl border border-line bg-card p-4 sm:p-5">
          <h2 id="at-this-moment-title" className="text-lg leading-snug font-semibold text-ink">At this moment</h2>
          <p className="mt-0.5 mb-3 text-[0.9375rem] leading-snug text-ink-soft">
            <span className="font-medium text-ink">Where we are: </span>
            {place.outside ? `${place.group}, not part of the Order of Mass` : [place.group, place.part].filter(Boolean).join(", ")}
            {topic.atMass.kind === "prayer" && "; the whole prayer, from the Preface dialogue to the Amen"}
            {topic.atMass.kind === "element" && "; one element of the one prayer"}
            {` · part ${place.number} of ${place.total} in the guided Order`}
          </p>
          <MomentFacts moment={topic.atMass} when="always" />
          <p className="mt-1">
            <Link href={`/mass#${topic.slug}`} className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold">
              See this moment in the guided Order of Mass
            </Link>
          </p>
        </section>
      )}

      {/* First Time at Mass (Phase 3): where a newcomer goes next, as compact rows. */}
      {topic.slug === "first-time-at-mass" && (
        <section id="first-mass-next" aria-labelledby="first-mass-next-title" className="mt-6 scroll-mt-6">
          <h2 id="first-mass-next-title" className="mb-2 text-lg font-semibold text-ink">Where to go next</h2>
          <LinkRows
            links={[
              { href: "/mass#follow", label: "Follow the Mass, part by part", note: "What happens, what the people do, and why it matters" },
              { href: "/topic/mass-responses", label: "What the congregation says" },
              { href: "/find-a-parish", label: "Find a parish near you", note: "Confirm Mass times with the parish" },
              { href: "/start", label: "Exploring the faith? The OCIA Companion" },
              { href: "/topic/returning-to-the-church", label: "Coming back after time away" },
            ]}
          />
        </section>
      )}

      {/* Defend the Faith (2026-12-15): on a topic that answers objections, the key Scripture with the short answer, a way
          to copy or share it, and a map of how the case is built: each part of the evidence, with its size, one tap
          away. #objections is the open objections section. */}
      {topic.debate &&
        (() => {
          const key = [...notedScripture, ...plainScripture].slice(0, 3); // The same three Defend shows: passages with a note first.
          const copyText = [topic.question, topic.summary, key.length ? `Key Scripture: ${key.map((r) => r.passage).join("; ")}` : ""].filter(Boolean).join("\n\n");
          return (
            <div className="mt-4 space-y-3">
              {key.length > 0 && (
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium text-ink">Key Scripture:</span>
                  {key.map((r) => (
                    <HashLink
                      key={r.passage}
                      href={r.note ? `#scripture-${slugify(r.passage)}` : r.url}
                      {...(r.note ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="inline-flex min-h-11 items-center font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
                    >
                      {r.passage}
                      {!r.note && <span className="sr-only"> (opens in a new tab)</span>}
                    </HashLink>
                  ))}
                </p>
              )}
              <CopyShare text={copyText} title={topic.question} />
            </div>
          );
        })()}
      {topic.debate && (
        <CaseMap
          topic={topic}
          scriptureHref={(passage, hasNote, url) => (hasNote ? `#scripture-${slugify(passage)}` : url)}
          subject={defendSubject && { href: subjectHref(defendSubject), title: defendSubject.title }}
        />
      )}
      {/* The parts of an argument page (2026-12-16), in order, kept in sight while reading so that any part, the
          objections above all, is one tap away. Only the parts this page has. */}
      {topic.debate &&
        (() => {
          const parts = [
            ["#case", "The case"],
            explanation.open.length > 0 ? ["#explanation", "Explanation"] : paragraphs.length > 0 ? ["#learn-more", "Explanation"] : null,
            scripture.length > 0 || catechism.length > 0 || documents.length > 0 || fathers ? ["#teaching", "Scripture & Church"] : null,
            fathers ? ["#from-the-fathers", "Early Church"] : null,
            ["#objections", `Objections (${topic.debate.perspectives.reduce((n, p) => n + p.arguments.length, 0)})`],
            media.length > 0 ? ["#watch", "Watch"] : null,
            reading.length > 0 ? ["#deeper", "Resources"] : null,
            deeperLessons.length > 0 ? ["#go-deeper", "Go deeper"] : null,
          ].filter((x): x is string[] => x !== null);
          return (
            <nav aria-label="Parts of this answer" className="z-[5] -mx-4 mt-4 border-b border-line bg-page px-4 sm:-mx-6 sm:px-6 [@media(min-height:36rem)]:sticky [@media(min-height:36rem)]:top-0">
              {/* The row scrolls sideways (in the reading column, at every width) and "All" beside it lists every part
                  (mobile section navigation, 2026-12-20). */}
              <div className="@container flex items-center gap-2">
                <div className="min-w-0 flex-1 @max-[16rem]:[@media(scripting:enabled)]:hidden">
<ScrollRow arrows={false} className="-mx-1 overflow-x-auto px-1 py-2 [scrollbar-width:none]">
                  <ul className="flex gap-1">
                    {parts.map(([href, label]) => (
                      <li key={href} className="shrink-0">
                        <HashLink href={href} className="inline-flex min-h-11 items-center rounded-full px-3 font-medium whitespace-nowrap text-accent hover:bg-well">
                          {label}
                        </HashLink>
                      </li>
                    ))}
                  </ul>
                </ScrollRow>
</div>
                <Disclosure overlay className="shrink-0 py-2 @max-[16rem]:flex-1" summary={<>All {parts.length}<span className="sr-only"> parts of this answer</span></>}>
                  <MenuList>
                    {parts.map(([href, label]) => (
                      <MenuItem key={href} on={false}>
                        <HashLink href={href}>{label}</HashLink>
                      </MenuItem>
                    ))}
                  </MenuList>
                </Disclosure>
              </div>
            </nav>
          );
        })()}

      {topic.profile?.martyr && topic.profile.young && <YoungMartyrNote />}
      {topic.profile && <ProfileFacts profile={topic.profile} />}

      {topic.guides && (
        <div className="mt-6 space-y-3">
          {resourcesFor(topic.guides).map((guide) => (
            <PdfGuide key={guide.id} resource={guide} />
          ))}
        </div>
      )}

      {topic.support === "crisis" && <CrisisNotice variant="brief" />}

      {["how-to-read-the-bible", "where-to-start-reading-the-bible", "understanding-the-four-gospels", "what-is-the-bible", "liturgical-year", "mass-first-reading", "mass-gospel", "mass-homily"].includes(topic.slug) && (
        <div className="mt-6">
          <CardLink href="/bible-study" eyebrow="Guide" title="Liturgical Bible Study" description="Study each Sunday's readings with the Church: Years A, B and C, with Catholic commentary, questions and prayer." />
        </div>
      )}

      {journeyTopics[topic.slug] && (
        <div className="mt-6">
          <CardLink href={`/spiritual-journeys#journey-${journeyTopics[topic.slug]}`} eyebrow="Seasonal Spiritual Journey" title="Live this season" description="Prayers, Scripture, Bible studies and devotions gathered for this time of the Church's year." />
        </div>
      )}

      {salvationHistoryTopics.includes(topic.slug) && (
        <div className="mt-6">
          <CardLink href={SH_HREF} eyebrow="Salvation History" title="The story of salvation, era by era" description="The whole story of the Bible, from Creation to the new creation, told in twelve eras." />
        </div>
      )}

      {/* The Bible Explorer: a belief's path through Scripture, or the Explorer itself for questions about the Bible. */}
      {themeForTopic[topic.slug] ? (
        <div className="mt-6">
          <CardLink href={`${EXPLORER_HREF}/connections#${themeForTopic[topic.slug].id}`} eyebrow="Bible Explorer" title={`${themeForTopic[topic.slug].title}: follow it through the Bible`} description="Stop by stop from the Old Testament to the New and the first Christians, each marked as Scripture, typology, interpretation or history." />
        </div>
      ) : (
        (scriptureTopics[topic.slug] || salvationHistoryTopics.includes(topic.slug)) && (
          <div className="mt-6">
            <CardLink href={EXPLORER_HREF} eyebrow="Bible Explorer" title="Explore the whole Bible" description="The story of salvation with Christ at its center, all 73 books, biblical people, God's covenants and connections from the Old Testament to the New." />
          </div>
        )
      )}

      {/* Connected Faith Journeys: the step of a belief's journey this topic belongs to. */}
      {(() => {
        const at = journeyStageOf(`/topic/${topic.slug}`);
        if (!at) return null;
        const stage = journeyStages.find((s) => s.id === at.stage)!;
        return (
          <div className="mt-6">
            <CardLink href={journeyHref(at.journey.id, at.stage)} eyebrow="Connected Faith Journey" title={`${at.journey.title}: from Scripture to everyday life`} description={`See where this fits: the step “${stage.label}”, with the Bible, the Church's history, its teaching and how to live it.`} />
          </div>
        );
      })()}

      {/* The Church History Explorer: the council this topic is about, or this saint among the people of the Church's story. */}
      {(() => {
        const council = chCouncils.find((c) => c.topics?.[0] === topic.slug);
        const person = chPeople.find((p) => p.topic === topic.slug);
        if (council)
          return (
            <div className="mt-6">
              <CardLink href={chLinks.council(council.id)} eyebrow="Church History Explorer" title={`${council.name}: why it met and what it taught`} description="With the popes and people involved, its documents, who recognizes it, and the beliefs it shaped." />
            </div>
          );
        if (person)
          return (
            <div className="mt-6">
              <CardLink href={chLinks.person(person.id)} eyebrow="Church History Explorer" title={`${person.name.replace(/ \(.*\)$/, "")} in the Church's story`} description="Their period, the councils and beliefs they are part of, and the people around them." />
            </div>
          );
        if (popesTopics.includes(topic.slug))
          return (
            <div className="mt-6">
              <CardLink href={chLinks.popes} eyebrow="Church History Explorer" title="The Popes: the line of bishops of Rome from St. Peter" description="Every pope in the Holy See's order, by name or by period, with each one's place in the Church's history." />
            </div>
          );
        return null;
      })()}

      {(scriptureTopics[topic.slug] ?? []).map((c) => (
        <div key={c.href} className="mt-6">
          <CardLink href={c.href} eyebrow="Sacred Scripture" title={c.title} description={c.description} />
        </div>
      ))}

      {/* NE4D–NE4E: the history of this belief, or the period that tells this subject's history. */}
      {beliefTopics[topic.slug] && (() => {
        const b = findBelief(beliefTopics[topic.slug])!;
        return (
          <div className="mt-6">
            <CardLink href={beliefHref(b)} eyebrow="Beliefs Through History" title={b.title} description={b.short} />
          </div>
        );
      })()}
      {historyTopics[topic.slug] && (() => {
        const p = findPeriod(historyTopics[topic.slug])!;
        return (
          <div className="mt-6">
            <CardLink href={periodHref(p)} eyebrow={`Church History · ${p.dates}`} title={p.title} description={p.short} />
          </div>
        );
      })()}
      {historyOverviewTopics.includes(topic.slug) && (
        <div className="mt-6">
          <CardLink href={CHURCH_HISTORY_HREF} eyebrow="Church History" title={chOverview.title} description="Two thousand years, period by period, told from the evidence." />
        </div>
      )}

      {storyTopics[topic.slug] && (() => {
        const { era: n, section } = storyTopics[topic.slug];
        const era = publishedEras.find((e) => e.number === n)!;
        const s = era.sections.find((x) => x.id === section)!;
        return (
          <div className="mt-6">
            <CardLink href={`${eraHref(era)}#${section}`} eyebrow="Read it in the story" title={`Era ${era.number}: ${era.title}`} description={`“${s.title}”, in the story of salvation told era by era.`} />
          </div>
        );
      })()}

      {devotionTopics.includes(topic.slug) && (
        <div className="mt-6">
          <CardLink href="/novenas-and-devotions" eyebrow="Guide" title="Novenas and Devotions" description="Established Catholic novenas and devotions, explained simply, with trusted complete prayers." />
        </div>
      )}

      {examinationTopics.linkFrom.includes(topic.slug) && (
        <div className="mt-6">
          <CardLink href={EXAMINATION_HREF} eyebrow="Guide" title="Examination of Conscience" description="A short daily Examen, how to prepare for Confession, and trusted examinations for every stage of life." />
        </div>
      )}

      {/* Final stabilization (2026-12-19): from understanding the Creed to praying it; the text lives in Essential Prayers. */}
      {topic.slug === "what-is-the-creed" && (
        <div className="mt-6">
          <CardLink href={prayerHref("apostles-creed")} eyebrow="Prayer" title="Pray the Apostles' Creed" description="The text of the Creed to pray, in Essential Catholic Prayers." />
        </div>
      )}

      {/* NE3 Batch 4: the abuse material has its own page; the overview links to it where it is always visible. */}
      {topic.slug === "what-is-the-church" && (
        <div className="mt-6">
          <CardLink href="/topic/abuse-crisis" eyebrow="Abuse in the Church" title="Help, reporting and accountability" description="If you have been harmed, start here: where to get help and how to report abuse, then the Church's failures and the accountability it owes." />
        </div>
      )}

      {topic.slug === "virtues" && (
        <div className="mt-6">
          <CardLink href="/topic/capital-sins#from-vice-to-virtue" eyebrow="Explore" title="From vice to virtue" description="The seven capital sins one at a time, and the virtues that oppose them, which grow through God's grace and our cooperation." />
        </div>
      )}

      {topic.slug === "finding-a-parish" && (
        <div className="mt-6">
          <CardLink href="/find-a-parish" eyebrow="Find a Parish" title="Find a Catholic church near you" description="Search by your current location, city, or postal code, with a map and directions." />
        </div>
      )}

      {headed && paragraphs.length > 0 && (
        <h2 id="understanding" className="type-h2 mt-12 scroll-mt-6 text-ink">In the light of Christ</h2>
      )}

      {explanation.open.length > 0 && (
        <section id="explanation" aria-label="Explanation" className="mt-8 scroll-mt-6 space-y-5 text-lg leading-[1.7] text-ink">
          {explanation.open.map(({ text, id }, i) => headed ? <Headed key={i} text={text} id={id} /> : (
            <p key={i} id={id} className={id && "scroll-mt-6"}>
              <Segments segments={cite(text)} />
            </p>
          ))}
        </section>
      )}

      {/* Spiritual Warfare Phase 7: the capital sins one at a time, after the paragraphs that say what they are. */}
      {topic.slug === "capital-sins" && <ViceToVirtue />}

      {explanation.more.length > 0 && (
        <details id="learn-more" className={`group ${explanation.open.length > 0 ? "mt-6" : "mt-8"} rounded-2xl border border-line bg-card`}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 font-semibold text-accent hover:bg-tint">
            <span className="group-open:hidden">Learn more</span>
            <span className="hidden group-open:inline">Show less</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <div className="space-y-5 border-t border-line px-5 pt-5 pb-6 text-lg leading-[1.7] text-ink sm:px-6">
            {explanation.more.map(({ text, id }, i) => headed ? <Headed key={i} text={text} id={id} /> : (
              <p key={i} id={id} className={id && "scroll-mt-6"}>
                <Segments segments={cite(text)} />
              </p>
            ))}
          </div>
        </details>
      )}
      {/* A link to a paragraph under "Learn more" opens it. */}
      {(explanation.more.some((p) => p.id) || topic.debate) && <OpenOnHash />}

      {guidance && (
        <section id="pray-about-this" aria-labelledby="pray-about-this-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="pray-about-this-title">Pray about this</SectionTitle>
          {guidance.note && <p className="-mt-2 mb-4 leading-relaxed text-ink-soft"><Segments segments={cite(guidance.note)} /></p>}
          <LinkRows links={guidance.pray} />
        </section>
      )}

      {topic.profile && <ProfilePeople profile={topic.profile} />}
      {topic.profile && <ProfileLessons profile={topic.profile} />}

      {/* The Mass overview is the hub: every part, in the order it happens. */}
      {topic.slug === MASS_HUB && (
        <section aria-labelledby="steps" className="mt-12">
          <SectionTitle id="steps">The Mass, step by step</SectionTitle>
          <p className="-mt-1 mb-5 text-ink-soft">
            Every part at a glance, with what to do at each:{" "}
            <Link href="/mass#follow" className="font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-gold">
              Follow the Mass
            </Link>{" "}
            on The Holy Mass.
          </p>
          <div className="space-y-8">
            {massSections.map(({ section, topics: parts }) => (
              <div key={section}>
                <h3 className="mb-3 font-semibold text-ink">{section}</h3>
                <ol className="space-y-3">
                  {parts.map((part) => (
                    <li key={part.slug}>
                      <CardLink href={`/topic/${part.slug}`} title={part.title} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}

      {(scripture.length > 0 || fathers || catechism.length > 0 || documents.length > 0) && (
        <section aria-labelledby="teaching" className="mt-12">
          <SectionTitle id="teaching">Scripture and Church teaching</SectionTitle>
          <div className="space-y-6">
            {scripture.length > 0 && (
              <div>
                <h3 className="mb-3 font-semibold text-ink">In Scripture</h3>
                {/* NE3: passages with a note are listed first, each with its note; the rest stay as links. */}
                {notedScripture.length > 0 && (
                  <ul className={`space-y-4 ${plainScripture.length > 0 ? "mb-4" : ""}`}>
                    {notedScripture.map((ref) => (
                      <li key={ref.passage} id={`scripture-${slugify(ref.passage)}`} className="scroll-mt-6">
                        <a href={ref.url} target="_blank" rel="noopener noreferrer" className={refLink}>
                          {ref.passage}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        <p className="mt-2 text-base leading-relaxed text-ink-soft">
                          <Segments segments={cite(ref.note!)} />
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
                {plainScripture.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {plainScripture.map((ref) => (
                    <li key={ref.passage}>
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" className={refLink}>
                        {ref.passage}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
                )}
              </div>
            )}
            {fathers && <Fathers fathers={fathers} />}
            {catechism.length > 0 && (
              <div>
                <h3 id="church-teaching" className="mb-3 scroll-mt-6 font-semibold text-ink">Catechism of the Catholic Church</h3>
                <ul className="flex flex-wrap gap-2">
                  {catechism.map((ref) => (
                    <li key={ref.paragraphs}>
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" className={refLink}>
                        {/[–,]/.test(ref.paragraphs) ? "Paragraphs" : "Paragraph"} {ref.paragraphs}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {documents.length > 0 && (
              <div>
                <h3 className="mb-3 font-semibold text-ink">Church documents</h3>
                <ResourceList resources={resourcesFor(documents)} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Objections and the Catholic responses come straight after the evidence they turn on (2026-12-16). */}
      {topic.debate && <DebateSections debate={topic.debate} question={topic.question} />}

      {media.length > 0 && (
        <section id="watch" aria-labelledby="watch-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="watch-title">Watch &amp; Learn</SectionTitle>
          <MediaList resources={media} />
        </section>
      )}

      {reading.length > 0 && (
        <section aria-labelledby="deeper" className="mt-12">
          <SectionTitle id="deeper">Recommended resources</SectionTitle>
          <ResourceList resources={reading} />
        </section>
      )}

      {deeperLessons.length > 0 && (
        <section aria-labelledby="go-deeper" className="mt-12">
          <SectionTitle id="go-deeper">Go deeper</SectionTitle>
          <p className="-mt-1 mb-4 text-ink-soft">Lessons from Advanced Catholic Studies that take this question further.</p>
          <ul className="space-y-3">
            {deeperLessons.map(({ subject, lesson }) => (
              <li key={lesson.slug}>
                <CardLink href={`/learn/studies/${subject.slug}/${lesson.slug}`} eyebrow={`${levelLabel[lesson.level]} · ${subject.title}`} title={lesson.title} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {massStep && (
        <nav aria-labelledby="follow" className="mt-12">
          <SectionTitle id="follow">Follow the Mass</SectionTitle>
          <ul className="space-y-3">
            {massStep.previous && (
              <li>
                <CardLink href={`/topic/${massStep.previous.slug}`} eyebrow="Previous part" title={massStep.previous.title} />
              </li>
            )}
            {massStep.next && (
              <li>
                <CardLink href={`/topic/${massStep.next.slug}`} eyebrow="Next part" title={massStep.next.title} />
              </li>
            )}
            <li>
              <CardLink href={`/mass#${topic.slug}`} eyebrow="The Holy Mass" title="This part in the guided Order of Mass" />
            </li>
            <li>
              <CardLink href={`/topic/${MASS_HUB}`} eyebrow="Overview" title="All parts of the Mass, in order" />
            </li>
          </ul>
        </nav>
      )}

      {objections.length > 0 && (
        <section aria-labelledby="related-objections" className="mt-12">
          <SectionTitle id="related-objections">{topic.debate ? "More common questions and objections" : "Common questions and objections"}</SectionTitle>
          <ul className="space-y-3">
            {objections.map((o) => (
              <li key={o.slug}>
                <CardLink href={`/topic/${o.slug}`} title={o.question} description={`Answers the objection: “${objectionFor.get(o.slug)}”`} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {continueLinks && (
        <section id="continue-growing" aria-labelledby="continue-growing-title" className="mt-12 scroll-mt-6">
          <SectionTitle id="continue-growing-title">Continue growing</SectionTitle>
          <LinkRows links={continueLinks} />
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-12">
          <SectionTitle id="related">Related questions</SectionTitle>
          <TopicList topics={related} />
        </section>
      )}
    </article>
  );
}

const onPage = "inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 font-medium text-accent transition-colors hover:border-gold";

// LinkRows (Live, 2026-12-18) moved to components/cards.tsx in The Holy Mass Phase 3 (2026-12-19), to be shared with /mass.

// Spiritual Warfare Phase 1 (2026-12-18): the paragraphs that hold a page's main pastoral safeguard, by their existing
// labels. "On this page" links to the first one on the page.
const SAFEGUARDS = [
  "Vigilance, not fear", // spiritual-warfare
  "Saint Michael and true devotion", // angels (Phase 2)
  "What is recommended, not required", // daily-spiritual-life (Phase 2)
  "A healthy perspective", // satan-and-demons
  "Unwanted and intrusive thoughts", // temptation
  "Vice is not the same as mortal sin", // capital-sins
  "What discernment is not", // discernment
  "Avoiding superstition", // sacramentals
  "If you have taken part", // occult-practices
  "Illness is a different matter", // exorcism-and-deliverance
];

// Final refinement (2026-12-18), circumstance pages (and, since Phase 1, Spiritual Warfare pages). A paragraph of practical suggestions: its label says so, and
// its suggestions are separated by semicolons (never counting one inside a quotation).
const PRACTICAL = /practical|suggestions|what helps|small steps|next steps/i;
function suggestions(body: string): string[] {
  const items: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === "“") depth++;
    else if (c === "”") depth = Math.max(0, depth - 1);
    else if (c === ";" && depth === 0) { items.push(body.slice(start, i)); start = i + 1; }
  }
  items.push(body.slice(start));
  return items.map((x) => x.trim().replace(/^and /, "")).map((x) => x.charAt(0).toUpperCase() + x.slice(1));
}
function isPractical(paragraph: string) {
  const label = paragraphLabel(paragraph);
  return Boolean(label && PRACTICAL.test(label) && suggestions(paragraph.slice(label.length + 2)).length >= 3);
}

/** A labelled paragraph under its label as a heading (the anchor moves to the heading); practical suggestions as a
 *  list. The words are unchanged. An unlabelled paragraph stays a paragraph. */
function Headed({ text, id }: { text: string; id?: string }) {
  const label = paragraphLabel(text);
  if (!label) return <p id={id} className={id && "scroll-mt-6"}><Segments segments={cite(text)} /></p>;
  // The paragraph once ran on after "Label: "; under a heading its first letter is capitalised (the words are unchanged).
  const rest = text.slice(label.length + 2);
  const body = rest.charAt(0).toUpperCase() + rest.slice(1);
  return (
    <div>
      <h3 id={id} className="scroll-mt-6 text-xl leading-snug font-semibold text-ink">{label}</h3>
      {isPractical(text) ? (
        <ul className="mt-2 list-disc space-y-2 pl-6 marker:text-gold-ink">
          {suggestions(body).map((item, i) => <li key={i}><Segments segments={cite(item)} /></li>)}
        </ul>
      ) : (
        <p className="mt-1.5"><Segments segments={cite(body)} /></p>
      )}
    </div>
  );
}

/** "From vice to virtue" on the capital sins (Spiritual Warfare Phase 7): one capital sin at a time in the shared
 *  Chooser (a WAI-ARIA tab list; every panel is in the HTML), its content from content/topics/spiritual-warfare.ts. */
function ViceToVirtue() {
  const v = viceToVirtue;
  // explorer-ui's linkCls, written out: a string exported from a client module cannot be read on the server.
  const linkCls = "text-accent underline underline-offset-2 hover:decoration-2";
  const row = (term: string, body: React.ReactNode) => (
    <div>
      <dt className="font-semibold text-ink">{term}</dt>
      <dd className="mt-0.5 leading-relaxed text-ink">{body}</dd>
    </div>
  );
  return (
    <section id="from-vice-to-virtue" aria-labelledby="from-vice-to-virtue-title" className="mt-10 scroll-mt-6">
      <SectionTitle id="from-vice-to-virtue-title">{v.title}</SectionTitle>
      <p className="-mt-2 mb-3 text-lg leading-relaxed text-ink">{v.intro}</p>
      <Hint className="mb-2">{v.hint}</Hint>
      <Chooser
        label="The seven capital sins"
        back="Back to the seven sins"
        listClassName="flex flex-wrap gap-1.5"
        items={v.items.map((it) => ({
          id: it.id,
          tab: it.vice,
          panel: (
            <article className="mt-2 rounded-2xl border border-line bg-card px-4 py-4 sm:px-6 sm:py-5">
              <h3 className="type-h3 text-ink">
                {it.vice} <span aria-hidden="true" className="text-gold-ink">→</span>
                <span className="sr-only"> and the virtues that oppose it:</span> {it.virtues}
              </h3>
              <dl className="mt-3 space-y-3 text-base">
                {row("The vice", <Segments segments={cite(it.vicePart)} />)}
                {row("The virtue", <Segments segments={cite(it.virtuePart)} />)}
                {row("What it is not", <Segments segments={cite(it.notThis)} />)}
                {row("For example", <>{it.example} <span className="text-ink-soft">(One suggestion, not a rule.)</span></>)}
                {row("In Scripture", <><Passage passage={it.scripture.passage} url={it.scripture.url} />: {it.scripture.paraphrase}</>)}
              </dl>
              <ul className="mt-2 flex flex-wrap gap-x-4">
                {it.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("#") ? (
                      <HashLink href={l.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>{l.label}</HashLink>
                    ) : (
                      <Link href={l.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ),
        }))}
      />
      <p className="mt-3 text-base leading-relaxed text-ink-soft"><Segments segments={cite(v.note)} /></p>
      <h3 className="mt-6 font-semibold text-ink">Growing with God&apos;s grace</h3>
      <p className="mt-1 text-base leading-relaxed text-ink"><Segments segments={cite(v.grace)} /></p>
      <ul className="mt-1 flex flex-wrap gap-x-4">
        {v.growth.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={`inline-flex min-h-11 items-center ${linkCls}`}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
