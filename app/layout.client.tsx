"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/thoughts", label: "Thoughts" },
] as const;

function isNavActive(pathname: string, href: string): boolean {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function formatHeaderDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
  }).format(date);
}

function getMobileRightLabel(pathname: string, dateLabel: string): string {
  if (pathname.startsWith("/projects")) return "Projects";
  if (pathname.startsWith("/blog")) return "Blog";
  if (pathname.startsWith("/thoughts")) return "Thoughts";
  return dateLabel;
}

export function Main({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isArticlePage = pathname.startsWith("/blog/") && pathname !== "/blog";

  return (
    <div className="st-container">
      <div className={isArticlePage ? "st-page st-article-page" : "st-page"}>
        {!isArticlePage ? <SiteHeader pathname={pathname} /> : null}
        <main className={isArticlePage ? "st-main st-main-article" : "st-main"}>
          {children}
        </main>
      </div>
    </div>
  );
}

function getMsUntilNextMidnight(now: Date): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  return Math.max(1000, nextMidnight.getTime() - now.getTime() + 100);
}

function SiteHeader({ pathname }: { pathname: string }) {
  const [dateLabel, setDateLabel] = useState("");

  useEffect(() => {
    let timeoutId: number | undefined;

    const syncDate = () => {
      const now = new Date();
      setDateLabel(formatHeaderDate(now));
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(syncDate, getMsUntilNextMidnight(now));
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        syncDate();
      }
    };

    syncDate();
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", syncDate);
    window.addEventListener("pageshow", syncDate);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", syncDate);
      window.removeEventListener("pageshow", syncDate);
    };
  }, []);

  const mobileLabel = getMobileRightLabel(pathname, dateLabel);

  return (
    <header className="st-head">
      <p className="st-brand">
        <Link href="/" className="st-brand-link">
          Shanthan
        </Link>
      </p>

      <nav aria-label="Main navigation" className="st-nav">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="st-nav-link"
                aria-current={isNavActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <span className="st-head-meta">{mobileLabel}</span>
    </header>
  );
}
