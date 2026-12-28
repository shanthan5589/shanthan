"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface HeadingItem {
  id: string;
  text: string;
}

function slugifyHeading(text: string, index: number): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return base ? `${base}-${index}` : `section-${index}`;
}

/**
 * Provides the benji.org-style reading shell for article pages:
 * a left-margin "Shanthan" link that folds into "<" on scroll,
 * plus a subtle floating bottom section TOC pill for multi-section essays.
 */
export function ArticleShell({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLDivElement>(null);
  const [folded, setFolded] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const h2Elements = Array.from(
      root.querySelectorAll<HTMLHeadingElement>(".post-body h2"),
    );

    const collected: HeadingItem[] = h2Elements.map((el, index) => {
      const id = el.id || slugifyHeading(el.textContent ?? "", index);
      el.id = id;
      return { id, text: (el.textContent ?? "").trim() };
    });

    setHeadings(collected);
    if (collected.length > 0) {
      setActiveId(collected[0].id);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const nearBottom =
        scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 180;
      setFolded(scrollY > 56);
      setShowPill(scrollY > 140 && !nearBottom);
      if (nearBottom) setMenuOpen(false);

      const root = containerRef.current;
      if (!root) return;
      const h2Elements = Array.from(
        root.querySelectorAll<HTMLHeadingElement>(".post-body h2"),
      );
      if (h2Elements.length === 0) return;

      let current = h2Elements[0].id;
      for (const el of h2Elements) {
        if (el.getBoundingClientRect().top <= 140) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings.length]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (event: MouseEvent) => {
      if (tocRef.current && !tocRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const activeHeading =
    headings.find((item) => item.id === activeId) ?? headings[0];

  const jumpToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
    setMenuOpen(false);
  };

  return (
    <div ref={containerRef}>
      <Link
        href="/"
        className="st-back-desktop"
        aria-label="Back to home"
        title={folded ? "Back to home" : undefined}
      >
        {folded ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          "Shanthan"
        )}
      </Link>

      <Link href="/" className="st-back-mobile">
        ← Shanthan
      </Link>

      {children}

      {headings.length >= 2 && showPill ? (
        <div ref={tocRef} className="st-toc-wrap">
          {menuOpen ? (
            <nav className="st-toc-menu" aria-label="Article sections">
              {headings.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-active={item.id === activeId ? "true" : undefined}
                  onClick={() => jumpToHeading(item.id)}
                >
                  {item.text}
                </button>
              ))}
            </nav>
          ) : null}

          <button
            type="button"
            className="st-toc-pill"
            aria-expanded={menuOpen}
            aria-label="Table of contents"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="st-toc-pill-label">
              {activeHeading?.text ?? "Contents"}
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
