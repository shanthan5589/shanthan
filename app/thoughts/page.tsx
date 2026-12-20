import { thoughts } from "@/content/thoughts";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Thoughts",
  description: "Short thoughts and updates.",
});

export default function Page() {
  const sorted = thoughts.toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date));

  return (
    <article className="editorial-content listing-page">
      <h1 className="page-title">Thoughts</h1>
      <p className="page-intro">Short notes and thoughts.</p>
      {sorted.length > 0 ? (
        <div className="thought-list">
          {sorted.map((thought, index) => (
            <ThoughtItem key={`${thought.date}-${index}`} {...thought} />
          ))}
        </div>
      ) : (
        <p className="muted">No thoughts yet.</p>
      )}
    </article>
  );
}

function ThoughtItem({ date: rawDate, text, url }: { date: string; text: string; url?: string }) {
  const date = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(rawDate));

  const content = (
    <>
      <p className="thought-meta">{date}</p>
      <p className="thought-text">{text}</p>
    </>
  );

  return url ? (
    <a href={url} className="thought-item" target="_blank" rel="noreferrer noopener">
      {content}
    </a>
  ) : (
    <div className="thought-item">{content}</div>
  );
}
