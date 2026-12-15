import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { HeaderNav, TabBar, TabBarSpacer, type Section, type SectionMap } from "@/components/nav";
import { categories, topics } from "@/content";
import { categoryDestination } from "@/content/navigation";
import "./globals.css";

// Display face for the wordmark, page titles, major headings and featured Scripture (600 and 700 only, so strokes stay sturdy).
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Catholic Companion", template: "%s · Catholic Companion" },
  description:
    "Discover God's love, understand the truth, and live the Catholic faith: clear answers, trusted sources, and practical guidance for anyone curious about Catholicism, becoming Catholic, or newly Catholic.",
  // Other sites receive only this site's origin, never the page or a search query (for example /search?q=…).
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  viewportFit: "cover", // Lets the tab bar pad itself clear of the iPhone home indicator.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#121417" },
  ],
};

// Which primary destination each topic category belongs to, for the navigation's active state (content/navigation.ts).
// A topic belongs to the destination of its own category, even when other destinations also link to it.
const categorySection: Record<string, Section> = Object.fromEntries(categories.map((c) => [c.slug, categoryDestination[c.slug]]));
const sections: SectionMap = {
  categories: categorySection,
  topics: Object.fromEntries(topics.map((t) => [t.slug, categorySection[t.category]])),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-[1.0625rem] sm:text-lg">
        <a
          href="#main"
          className="sr-only rounded bg-card px-4 py-2 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20"
        >
          Skip to content
        </a>
        <header className="border-b border-line">
          <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-2 px-4 sm:px-6">
            <Link
              href="/"
              className="type-wordmark flex min-h-11 items-center gap-2 rounded text-ink"
            >
              <span aria-hidden="true" className="text-accent">
                ✠
              </span>
              Catholic Companion
            </Link>
            <HeaderNav map={sections} />
          </div>
        </header>
        {/* The navigation below 1024px: a bar fixed to the bottom of the screen, or in the page here when the text is too
            large for the bar (components/nav.tsx). */}
        <TabBar map={sections} />
        {/* The home page uses the full width; every other page sets its own 48rem reading column. */}
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-12">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-3xl px-4 pt-10 pb-10 text-center sm:px-6">
          <span aria-hidden="true" className="text-2xl text-accent">
            ✠
          </span>
          <p lang="la" className="type-h3 text-ink">Ad Majorem Dei Gloriam</p>
          <p className="text-base text-ink-soft">For the greater glory of God.</p>
          {/* F3C: tighter spacing only; every notice is unchanged and stays on every page. */}
          {/* F5C: the evaluation-version notice and the privacy link, once per page, in the footer's existing style. */}
          <div className="mx-auto mt-5 max-w-2xl space-y-1.5 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
            <p className="font-semibold tracking-wider text-ink-soft uppercase">About this version</p>
            <p>
              Catholic Companion is an independent project currently undergoing qualified review. This evaluation version is
              available to invited reviewers and is not an official publication of, or endorsed by, the Catholic Church. It is
              designed to complement parish instruction, the guidance of clergy and spiritual directors, and professional care.
            </p>
            <p>
              <Link href="/privacy" className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                Privacy
              </Link>
            </p>
          </div>
          <div className="mx-auto mt-5 max-w-2xl space-y-1.5 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
            <p className="font-semibold tracking-wider text-ink-soft uppercase">Sources and copyright</p>
            <p>
              Scripture passages are explained in our own words. Direct quotations of Scripture are from the Douay-Rheims Bible
              (Challoner revision), which is in the public domain, and are labelled; a few passages comparing translations name
              another version. Scripture links lead to the New American Bible, Revised Edition on the USCCB website.
            </p>
            <p>
              Excerpts from the English translation of the Catechism of the Catholic Church for use in the United States of America
              Copyright © 1994, United States Catholic Conference, Inc. -- Libreria Editrice Vaticana. Used with Permission. English
              translation of the Catechism of the Catholic Church: Modifications from the Editio Typica copyright © 1997, United States
              Conference of Catholic Bishops—Libreria Editrice Vaticana.
            </p>
            <p>
              Excerpts from the English translation of The Roman Missal © 2010, International Commission on English in the Liturgy
              Corporation. All rights reserved.
            </p>
          </div>
        </footer>
        <TabBarSpacer />
      </body>
    </html>
  );
}
