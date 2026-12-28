import { thoughts } from "@/content/thoughts";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Thoughts",
  description: "Short thoughts and updates.",
});

export default function Page() {
  const sorted = thoughts.toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date));

  return (
    <div className="st-thought-list" aria-label="Thoughts">
      {sorted.length > 0 ? (
        sorted.map((thought, index) => (
          <ThoughtItem key={`${thought.date}-${index}`} {...thought} />
        ))
      ) : (
        <p className="st-note">No thoughts yet.</p>
      )}
    </div>
  );
}

function ThoughtItem({
  date: rawDate,
  text,
  url,
}: {
  date: string;
  text: string;
  url?: string;
}) {
  const date = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(rawDate));

  const content = (
    <>
      <p className="st-thought-date">{date}</p>
      <p className="st-thought-body">{text}</p>
    </>
  );

  return url ? (
    <a
      href={url}
      className="st-thought-row"
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <div className="st-thought-row">{content}</div>
  );
}
