"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Provides the reading shell for article pages:
 * a left-margin "Shanthan" link that folds into "<" on scroll on desktop,
 * and a clean top-left "Shanthan" back link on mobile.
 */
export function ArticleShell({ children }: { children: React.ReactNode }) {
  const [folded, setFolded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setFolded(window.scrollY > 56);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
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

      <Link href="/" className="st-back-mobile" aria-label="Back to home">
        Shanthan
      </Link>

      {children}
    </div>
  );
}
