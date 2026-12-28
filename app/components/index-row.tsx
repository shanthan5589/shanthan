import Link from "next/link";
import type { ReactNode } from "react";

export interface IndexRowProps {
  title: string;
  note?: string;
  right?: string;
  href?: string;
  external?: boolean;
  isHandle?: boolean;
  mutedOnly?: boolean;
  children?: ReactNode;
}

/** Single row in the benji.org-style two-column index list. */
export function IndexRow({
  title,
  note,
  right,
  href,
  external = false,
  isHandle = false,
  mutedOnly = false,
  children,
}: IndexRowProps) {
  const solo = !note && !mutedOnly;
  const content = (
    <span className="st-line">
      <span className="st-lead">
        {mutedOnly ? (
          <span className="st-more">{title}</span>
        ) : (
          <span className="st-title">{title}</span>
        )}
        {note ? (
          <>
            <span className="st-comma">, </span>
            <span className="st-note" data-handle={isHandle ? "true" : undefined}>
              {note}
            </span>
          </>
        ) : null}
      </span>
      {right ? <span className="st-when">{right}</span> : null}
    </span>
  );

  if (!href) {
    return (
      <li>
        <div className="st-row-static">{content}</div>
        {children}
      </li>
    );
  }

  if (external) {
    return (
      <li>
        <a
          href={href}
          className="st-row-link"
          data-solo={solo ? "true" : undefined}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        >
          {content}
        </a>
        {children}
      </li>
    );
  }

  return (
    <li>
      <Link
        href={href}
        className="st-row-link"
        data-solo={solo ? "true" : undefined}
      >
        {content}
      </Link>
      {children}
    </li>
  );
}
