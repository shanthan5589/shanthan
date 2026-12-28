import Link from "next/link";

export interface IndexRowProps {
  title: string;
  note?: string;
  right?: string;
  href: string;
  external?: boolean;
  isHandle?: boolean;
  mutedOnly?: boolean;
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
    </li>
  );
}
