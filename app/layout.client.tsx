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

function SiteHeader({ pathname }: { pathname: string }) {
  const [dateLabel, setDateLabel] = useState(() => formatHeaderDate(new Date()));

  useEffect(() => {
    setDateLabel(formatHeaderDate(new Date()));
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

      <span className="st-head-meta" suppressHydrationWarning>
        {mobileLabel}
      </span>
    </header>
  );
}
