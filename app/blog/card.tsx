import Link from "next/link";

export function Card({
  slug,
  title,
  date: rawDate,
  description,
}: {
  slug: string;
  title: string;
  description: string;
  date: string;
}) {
  const date = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(rawDate));

  return (
    <li>
      <Link href={`/blog/${slug}`} className="st-detail-link">
        <div className="st-detail-head">
          <h2 className="st-detail-title">{title}</h2>
          <span className="st-when">{date}</span>
        </div>
        <p className="st-detail-desc">{description}</p>
      </Link>
    </li>
  );
}
