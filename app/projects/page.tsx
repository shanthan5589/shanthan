import { formatMonthYear } from "@/content/posts";
import { projects } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Projects",
  description: "Machine learning, AI, and software projects built by Shanthan.",
});

export default function Page() {
  return (
    <div className="st-work">
      <section className="st-section" aria-labelledby="projects-heading">
        <h1 id="projects-heading" className="st-section-label">
          Projects
        </h1>
        <ul className="st-detail-list">
          {projects.map((project) => (
            <li key={project.href}>
              <a
                href={project.href}
                className="st-detail-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="st-detail-head">
                  <h2 className="st-detail-title">{project.name}</h2>
                  {project.date ? (
                    <span className="st-when">
                      {formatMonthYear(project.date)}
                    </span>
                  ) : null}
                </div>
                <p className="st-detail-desc">{project.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
