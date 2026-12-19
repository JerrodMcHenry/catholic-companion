"use client";

// Site navigation (NE1, 2026-12-11; Today and Spiritual Warfare restored as destinations at the owner's request,
// 2026-12-12; Parishes added 2026-12-14; The Holy Mass added after Today, 2026-12-19). Nine destinations: Home, Today,
// Mass, Learn, Defend, Pray, Live, Spiritual Warfare and Parishes (Find a Parish). Today is the Daily
// Catholic Companion (/today) and keeps its card on the homepage; Faith Through Every Season of Life sits inside Live. Wide screens show the destinations in the header; narrower screens show a bottom
// tab bar. Search and Saved are utilities that stay in the header at every width.
// A client component only because it highlights the current section.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routeDestination, type Destination } from "@/content/navigation";

export type Section = Destination;
// Which section each category and topic belongs to, built on the server from the content (see layout).
export type SectionMap = { categories: Record<string, Section>; topics: Record<string, Section> };

// `short` is the visible label where it differs (the header and the tab bar, since 2026-12-19); the full name is still
// read out and contains the visible word.
const tabs: { id: Section; label: string; short?: React.ReactNode; href: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Home", href: "/", icon: <path d="M3 10.5 12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6" /> },
  // The sun used for Today before NE1.
  {
    id: "today",
    label: "Today",
    href: "/today",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
      </>
    ),
  },
  // The chalice used for the Mass on Live the Faith (2026-12-19).
  { id: "mass", label: "Mass", href: "/mass", icon: <path d="M6.5 3h11c0 4.7-2.4 7.5-5.5 7.5S6.5 7.7 6.5 3zM12 10.5V18M8 21h8M9.5 18h5" /> },
  // The mortarboard used for learning paths on the homepage.
  { id: "learn", label: "Learn", href: "/learn", icon: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v6" /> },
  // The question-and-answer bubbles used for apologetics on the homepage.
  { id: "defend", label: "Defend", href: "/apologetics", icon: <path d="M3.5 4.5h11v8H8l-4.5 3.5zM14.5 8.5h6v8.5L17 14.5h-5V12.5" /> },
  // The candle used for prayer on Live the Faith.
  { id: "pray", label: "Pray", href: "/prayer", icon: <path d="M12 2.5c1.6 1.5 1.6 3.2 0 4.5-1.6-1.3-1.6-3 0-4.5zM9 10h6v11H9zM6 21h12" /> },
  // The heart used for Faith Through Every Season of Life.
  { id: "live", label: "Live", href: "/live", icon: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" /> },
  // Spiritual Warfare, with its shield and its own gold styling, as before NE1.
  {
    id: "warfare",
    label: "Spiritual Warfare",
    short: (
      <>
        <span className="sr-only">Spiritual </span>Warfare
      </>
    ),
    href: "/category/spiritual-warfare",
    icon: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM12 8v7.5M9.3 10.7h5.4" />,
  },
  // The location pin used for Find a Parish on the homepage.
  {
    id: "parishes",
    label: "Parishes",
    href: "/find-a-parish",
    icon: (
      <>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.3" />
      </>
    ),
  },
];

// The destination each page and category belongs to is data, in content/navigation.ts (shared with the layout and
// the category pages). Topics and categories follow their category; Search, Saved, Privacy and 404 belong to none.
function currentSection(pathname: string, map: SectionMap): Section | null {
  if (pathname === "/") return "home";
  const [, first, second] = pathname.split("/");
  if (first === "category") return map.categories[second] ?? null;
  if (first === "topic") return map.topics[second] ?? null;
  return routeDestination[first] ?? null;
}

const searchIcon = (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20.5 20.5-4.5-4.5" />
  </>
);
const savedIcon = <path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" />;

function Icon({ children, className = "size-6" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const utilities = [
  { href: "/search", label: "Search", icon: searchIcon },
  { href: "/saved", label: "Saved", icon: savedIcon },
];

export function HeaderNav({ map }: { map: SectionMap }) {
  const pathname = usePathname();
  const active = currentSection(pathname, map);
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-end gap-1">
      {/* All nine destinations as text links, on one line from 1024px at normal text sizes; with enlarged text they wrap
          onto further lines rather than overflow (DL2). Icons are used in the mobile tab bar. The same nine, in the same
          order, at every width. Spiritual Warfare shows "Warfare" and keeps its full accessible name (2026-12-19). */}
      <nav aria-label="Main" className="hidden lg:block">
        {/* Tighter padding (2026-12-14) so they stay on the wordmark's line from 1024px; each is still at least 44px. */}
        <ul className="flex flex-wrap items-center justify-end xl:gap-1">
          {tabs.map((tab) => {
              const on = active === tab.id;
              const warfare = tab.id === "warfare";
              return (
                <li key={tab.id}>
                  <Link
                    href={tab.href}
                    aria-current={on ? "page" : undefined}
                    // Hover (2026-12-14) underlines the name; only the current destination has the filled pill.
                    className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-1.5 font-medium whitespace-nowrap underline-offset-[6px] transition-colors xl:px-3 ${
                      on
                        ? warfare
                          ? "bg-feature text-ink dark:text-feature-ink"
                          : "bg-tint text-accent"
                        : "text-ink-soft decoration-gold decoration-2 hover:text-ink hover:underline"
                    }`}
                  >
                    {tab.short ?? tab.label}
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
      <span aria-hidden="true" className="mx-2 hidden h-6 w-px bg-line lg:block" />
      {utilities.map((u) => {
        const on = pathname.startsWith(u.href);
        return (
          <Link
            key={u.href}
            href={u.href}
            prefetch={false} // Search and Saved carry the whole index; fetch them only when opened.
            aria-current={on ? "page" : undefined}
            className={`flex size-11 items-center justify-center gap-2 rounded-full font-medium transition-colors ${
              on ? "bg-tint text-accent" : "text-ink-soft hover:bg-tint hover:text-ink"
            }`}
          >
            <Icon className="size-6">{u.icon}</Icon>
            <span className="sr-only">{u.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

// The bar below 1024px, in three states chosen by container queries in rem (which follow the text size, so enlarged
// text moves between them as a narrower screen would). Every destination stays visible in all three; none is hidden,
// scrolled away, truncated or shrunk. A tab needs about 3.45rem: the widest label ("Parishes", semibold, since
// 2026-12-14) is about 3.15rem, plus its padding. Nine destinations since 2026-12-19:
// - 31rem and wider (nine tabs fit): a fixed bar of one row. From about 500px at the standard text size, and tablets.
// - 17.25rem to 31rem: a fixed bar of two rows of five (the owner's choice). Phones at the standard text size (320px to
//   430px), or a wider screen with enlarged text.
// - Below 17.25rem (not even five fit, e.g. 320px with text at 125% or more, or 390px at 150%): a fixed bar would cover
//   a third of the screen or more, so the same navigation is drawn in the page instead, under the header, wrapping as
//   needed. It scrolls away with the page and covers nothing.
// It sits right after the header in the page (as the header's navigation does on wide screens), so it is read and
// tabbed to in the same place at every width. TabBarSpacer keeps room for the fixed bar at the end of the page.
export function TabBar({ map }: { map: SectionMap }) {
  const active = currentSection(usePathname(), map);
  return (
    <div className="@container lg:hidden">
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] @max-[17.25rem]:static @max-[17.25rem]:border-t-0 @max-[17.25rem]:border-b @max-[17.25rem]:pb-0"
      >
        <ul className="mx-auto grid max-w-2xl grid-cols-9 @max-[31rem]:grid-cols-5 @max-[17.25rem]:flex @max-[17.25rem]:flex-wrap @max-[17.25rem]:justify-center">
          {tabs.map((tab) => {
            const on = active === tab.id;
            const warfare = tab.id === "warfare";
            return (
              <li key={tab.id} className="@max-[17.25rem]:w-[3.45rem]">
                <Link
                  href={tab.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1 px-0.5 text-xs ${
                    on ? (warfare ? "font-semibold text-ink dark:text-feature-ink" : "font-semibold text-accent") : "text-ink-soft hover:text-ink hover:underline decoration-gold decoration-2 underline-offset-4"
                  }`}
                >
                  <span
                    className={`flex h-7 w-full max-w-12 items-center justify-center rounded-full ${on ? (warfare ? "bg-feature" : "bg-tint") : ""} ${warfare ? "text-feature-ink" : ""}`}
                  >
                    <Icon>{tab.icon}</Icon>
                  </span>
                  <span className="whitespace-nowrap">{tab.short ?? tab.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

// Room at the end of the page for the fixed bar, so it never covers the footer: one row (4rem and its border), two rows
// (8rem), or none when the navigation is drawn in the page. The same container queries as TabBar.
export function TabBarSpacer() {
  return (
    <div aria-hidden="true" className="@container lg:hidden">
      <div className="h-[calc(4rem+1px+env(safe-area-inset-bottom))] @max-[31rem]:h-[calc(8rem+1px+env(safe-area-inset-bottom))] @max-[17.25rem]:h-0" />
    </div>
  );
}
