import { getBlogSummary, getVisibleBlogPosts } from "@/content/posts";
import { createMetadata } from "@/lib/metadata";
import { Card } from "./card";

export const metadata = createMetadata({
  title: "Blog",
  description: "Articles and blog posts.",
});

export default function Page() {
  const posts = getVisibleBlogPosts();

  return (
    <div className="st-work">
      <section className="st-section" aria-labelledby="blog-heading">
        <h1 id="blog-heading" className="st-section-label st-listing-label">
          Blog
        </h1>
        {posts.length > 0 ? (
          <ul className="st-detail-list">
            {posts.map((post) => (
              <Card
                key={post.slug}
                slug={post.slug}
                title={post.title}
                date={post.date}
                description={getBlogSummary(post)}
              />
            ))}
          </ul>
        ) : (
          <p className="st-note">No posts yet.</p>
        )}
      </section>
    </div>
  );
}
