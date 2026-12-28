import { blogPosts } from "@/content/posts";
import { createMetadata } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleShell } from "./article-shell";
// import { CommentsWithAuth } from "./page.client";

function formatArticleDate(rawDate: string): string {
  const date = new Date(rawDate);
  const day = date.getUTCDate();
  const month = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "UTC",
  }).format(date);
  const year = date.getUTCFullYear();
  return `${day} ${month}, ${year}`;
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = blogPosts.find((item) => item.slug === id);
  if (!post) notFound();

  const isBackpropagationSeries = id.startsWith("backpropagation-part-");
  const footerLink =
    id === "backpropagation-part-1"
      ? { href: "/blog/backpropagation-part-2", label: "Next: Part 2" }
      : id === "backpropagation-part-2"
        ? { href: "/blog/backpropagation-part-3", label: "Next: Part 3" }
        : {
            href: "/blog",
            label: "Back to blog",
          };

  const updatedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(post.date));

  return (
    <ArticleShell key={id}>
      {isBackpropagationSeries ? (
        <BackpropagationSeriesNavDesktop currentSlug={id} />
      ) : null}

      <article className="blog-post">
        <header className="st-article-head">
          <h1 className="st-article-title">{post.title}</h1>
          <time className="st-article-date" dateTime={post.date}>
            {formatArticleDate(post.date)}
          </time>
        </header>
        {post.description ? (
          <p className="st-article-desc">{post.description}</p>
        ) : null}
        {isBackpropagationSeries ? (
          <BackpropagationSeriesNavMobile currentSlug={id} />
        ) : null}
        <div className="post-body">{post.content}</div>
      </article>

      <div className="post-footer-wrap">
        <footer className="post-footer">
          <p className="last-updated">
            <span>Last Updated:</span> <span>{updatedAt}</span>
          </p>
          <Link href={footerLink.href} className="back-link">
            {footerLink.label}
          </Link>
        </footer>
      </div>

      {/* <CommentsWithAuth page={id} /> */}
    </ArticleShell>
  );
}

const backpropagationParts = [
  { slug: "backpropagation-part-1", label: "Part 1" },
  { slug: "backpropagation-part-2", label: "Part 2" },
  { slug: "backpropagation-part-3", label: "Part 3" },
] as const;

function BackpropagationSeriesNavDesktop({ currentSlug }: { currentSlug: string }) {
  return (
    <aside className="st-series-desktop" aria-label="Backpropagation article parts">
      <p>Backpropagation</p>
      <ol>
        {backpropagationParts.map((part) => (
          <li key={part.slug}>
            <Link
              href={`/blog/${part.slug}`}
              aria-current={part.slug === currentSlug ? "page" : undefined}
            >
              {part.label}
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function BackpropagationSeriesNavMobile({ currentSlug }: { currentSlug: string }) {
  return (
    <nav className="st-series-mobile" aria-label="Backpropagation article parts">
      <span>Series:</span>
      {backpropagationParts.map((part) => (
        <Link
          key={part.slug}
          href={`/blog/${part.slug}`}
          aria-current={part.slug === currentSlug ? "page" : undefined}
        >
          {part.label}
        </Link>
      ))}
    </nav>
  );
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = blogPosts.find((item) => item.slug === id);
  if (!post) notFound();

  return createMetadata({
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      authors: "Shanthan",
      modifiedTime: new globalThis.Date(post.date).toISOString(),
    },
  });
}
