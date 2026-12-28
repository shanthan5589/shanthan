import Link from "next/link";
import {
  formatMonthYear,
  getBlogIndexNote,
  getVisibleBlogPosts,
} from "@/content/posts";
import { castorAiWork, projects, type ProjectItem } from "@/content/projects";
import { IndexRow } from "./components/index-row";

const FEATURED_PROJECT_NAMES = [
  "Centroid Router",
  "Event Horizon",
  "mesoGPT",
  "Mitosis Detector",
] as const;

const ELSEWHERE = [
  {
    title: "GitHub",
    note: "@shanthan5589",
    href: "https://github.com/shanthan5589",
  },
  {
    title: "X",
    note: "@shanthan5589",
    href: "https://x.com/shanthan5589",
  },
  {
    title: "Email",
    note: "shanthan.yxo@gmail.com",
    href: "mailto:shanthan.yxo@gmail.com",
  },
] as const;

export default function Home() {
  const featuredProjects = FEATURED_PROJECT_NAMES.map((name) =>
    projects.find((project) => project.name === name),
  ).filter((project): project is ProjectItem => Boolean(project));
  const remainingProjects = projects.length - featuredProjects.length;
  const posts = getVisibleBlogPosts();

  return (
    <div className="st-work">
      <section id="about" className="st-section" aria-labelledby="section-about">
        <h2 id="section-about" className="st-section-label">
          About
        </h2>
        <div className="st-bio">
          <p>Hi there, I’m Shanthan. 21, CS (AIML) undergrad.</p>
          <p>
            I spend most of my time learning about LLMs and training them on powerful GPUs,
            while occasionally building vibe-coded products. I’ve been using WSL to familiarize
            myself with command-line workflows.
          </p>
          <p>
            I recently built Centroid Router which is a cost aware LLM routing gateway.
            Before that, I built mesoGPT and several other ML projects, such as Event Horizon
            and Mitosis Detector.
          </p>
        </div>
      </section>

      <section className="st-section" aria-labelledby="section-work">
        <h2 id="section-work" className="st-section-label">
          Work
        </h2>
        <ul className="st-list">
          <IndexRow
            title={castorAiWork.company}
            right={formatMonthYear(castorAiWork.date)}
          >
            <ul className="st-tree">
              {castorAiWork.items.map((item) => (
                <IndexRow
                  key={item.name}
                  title={item.name}
                  note={item.shortDescription}
                  href={item.href}
                  external
                />
              ))}
            </ul>
          </IndexRow>
        </ul>
      </section>

      <section className="st-section" aria-labelledby="section-projects">
        <h2 id="section-projects" className="st-section-label">
          <Link href="/projects" className="st-section-label-link">
            Projects
          </Link>
        </h2>
        <ul className="st-list">
          {featuredProjects.map((project) => (
            <IndexRow
              key={project.href}
              title={project.name}
              note={project.shortDescription}
              right={project.date ? formatMonthYear(project.date) : undefined}
              href={project.href}
              external
            />
          ))}
          {remainingProjects > 0 ? (
            <IndexRow
              title={`+ ${remainingProjects} more`}
              href="/projects"
              mutedOnly
            />
          ) : null}
        </ul>
      </section>

      <section className="st-section" aria-labelledby="section-blog">
        <h2 id="section-blog" className="st-section-label">
          <Link href="/blog" className="st-section-label-link">
            Blog
          </Link>
        </h2>
        <ul className="st-list">
          {posts.map((post) => (
            <IndexRow
              key={post.slug}
              title={post.title}
              note={getBlogIndexNote(post)}
              right={formatMonthYear(post.date)}
              href={`/blog/${post.slug}`}
            />
          ))}
        </ul>
      </section>

      <section className="st-section" aria-labelledby="section-thoughts">
        <h2 id="section-thoughts" className="st-section-label">
          <Link href="/thoughts" className="st-section-label-link">
            Thoughts
          </Link>
        </h2>
        <ul className="st-list">
          <IndexRow
            title="Opinions on AI, software and design"
            href="/thoughts"
          />
        </ul>
      </section>

      <section className="st-section" aria-labelledby="section-elsewhere">
        <h2 id="section-elsewhere" className="st-section-label">
          Elsewhere
        </h2>
        <ul className="st-list">
          {ELSEWHERE.map((item) => (
            <IndexRow
              key={item.href}
              title={item.title}
              note={item.note}
              href={item.href}
              external
              isHandle
            />
          ))}
        </ul>
      </section>
    </div>
  );
}
