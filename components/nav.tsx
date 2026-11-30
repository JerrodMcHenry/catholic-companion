"use client";

// Site navigation. Five destinations: Home, Today, Discover, Faith & Life, and Spiritual Warfare (DL2: Today
// replaced Live the Faith as a destination; /live stays, reached from Today and the homepage).
// Wide screens show them in the header; narrower screens show a bottom tab bar.
// Search and Saved are utilities that stay in the header at every width.
// A client component only because it highlights the current section.

import Link from "next/link";
import { usePathname } from "next/navigation";

export type Section = "home" | "today" | "discover" | "life" | "warfare";
// Which section each category and topic belongs to, built on the server from the content (see layout).
export type SectionMap = { categories: Record<string, Section>; topics: Record<string, Section> };

const tabs: { id: Section; label: string; short: React.ReactNode; href: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Home", short: "Home", href: "/", icon: <path d="M3 10.5 12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6" /> },
  {
    id: "today",
    label: "Today",
    short: "Today",
    href: "/today",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
      </>
    ),
  },
  {
    id: "discover",
    label: "Discover",
    short: "Discover",
    href: "/explore",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </>
    ),
  },
  {
    id: "life",
    label: "Faith & Life",
    // Visible "Life"; the full name is read out and contains the visible word.
    short: (
      <>
        <span className="sr-only">Faith &amp; </span>Life
      </>
    ),
    href: "/life",
    icon: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />,
  },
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
];

const searchIcon = (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20.5 20.5-4.5-4.5" />
  </>
);
const savedIcon = <path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" />;

// The section a page belongs to. Journey to Catholicism (/start) and Educational Paths (/learn) sit inside Discover; Search and Saved belong to none, so no tab is marked.
function currentSection(pathname: string, map: SectionMap): Section | null {
  if (pathname === "/") return "home";
  const [, first, second] = pathname.split("/");
  if (first === "explore" || first === "start" || first === "learn" || first === "apologetics" || first === "resources") return "discover";
  // Today hosts Live the Faith, so its pages, Find a Parish and the calendar sit under Today.
  if (first === "today" || first === "liturgical-calendar" || first === "live" || first === "find-a-parish") return "today";
  if (first === "life") return "life";
  if (first === "category") return map.categories[second] ?? null;
  if (first === "topic") return map.topics[second] ?? null;
  return null;
}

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
      {/* All five destinations as text links, on one line from 1024px at normal text sizes; with enlarged text they wrap
          onto further lines rather than overflow (DL2). Icons are used in the mobile tab bar. */}
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex flex-wrap items-center justify-end gap-1">
          {tabs.map((tab) => {
              const on = active === tab.id;
              const warfare = tab.id === "warfare";
              return (
                <li key={tab.id}>
                  <Link
                    href={tab.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex min-h-11 items-center gap-2 rounded-full px-3 font-medium whitespace-nowrap transition-colors xl:px-4 ${
                      on ? (warfare ? "bg-feature text-ink dark:text-feature-ink" : "bg-tint text-accent") : "text-ink-soft hover:bg-tint hover:text-ink"
                    }`}
                  >
                    {tab.label}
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

export function TabBar({ map }: { map: SectionMap }) {
  const active = currentSection(usePathname(), map);
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map((tab) => {
          const on = active === tab.id;
          const warfare = tab.id === "warfare";
          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 px-0.5 text-xs ${
                  on ? (warfare ? "font-semibold text-ink dark:text-feature-ink" : "font-semibold text-accent") : "text-ink-soft"
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full ${on ? (warfare ? "bg-feature" : "bg-tint") : ""} ${warfare ? "text-feature-ink" : ""}`}
                >
                  <Icon>{tab.icon}</Icon>
                </span>
                <span>{tab.short}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
