import type { Metadata } from "next";
import Link from "next/link";
import { BackLink, GuideCard } from "@/components/cards";

export const metadata: Metadata = {
  title: "Learn the Faith",
  description: "Learn the Catholic faith step by step, from the basics to university-level study. Free, self-paced, no tests.",
};

// Learn the Faith (called "Educational Paths" before F3B; the route /learn is unchanged): the two ways to learn the faith in order. Foundations uses the topics in this app; Advanced
// Catholic Studies guides learners to the best free and optional resources. No accounts, tests or tracking.

const icons = {
  foundations: <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6.5v13" />,
  studies: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" />,
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/explore" label="Discover" />
      <h1 className="type-h1 mt-4 text-ink">Learn the Faith</h1>
      <p className="mt-3 leading-relaxed text-ink-soft sm:text-lg">
        Learn the Catholic faith in order, at your own pace. Follow a path from beginning to end, or open any part that interests you.
      </p>

      <ul className="mt-8 space-y-3">
        <li>
          <GuideCard
            level={2}
            href="/learn/foundations"
            title="Foundations of the Catholic Faith"
            description="Start here if you are new, curious, returning, or want a firmer foundation: ten short units on what Catholics believe, how they worship, pray and live."
            icon={icons.foundations}
            feature
          />
        </li>
        <li>
          <GuideCard
            level={2}
            href="/learn/studies"
            title="Advanced Catholic Studies"
            description="A structured guide to Catholic philosophy and theology, from college to graduate level, built on primary sources and free scholarship. All seventeen subjects are available as a first edition, not yet reviewed by qualified scholars."
            icon={icons.studies}
          />
        </li>
      </ul>

      <div className="mt-8 rounded-2xl bg-tint px-5 py-5 leading-relaxed">
        <h2 className="font-semibold text-ink">How these paths work</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft marker:text-gold-ink">
          <li>Free and self-paced. There are no tests, assignments, grades, certificates, deadlines or accounts.</li>
          <li>Follow the suggested order, or explore any part on its own.</li>
          <li>Completing a path is not a degree or an academic qualification.</li>
          <li>
            Thinking about becoming Catholic? The practical steps and the OCIA companion are in{" "}
            <Link href="/start" className="font-medium text-accent underline underline-offset-2">Journey to Catholicism</Link>.
          </li>
        </ul>
      </div>
    </div>
  );
}
