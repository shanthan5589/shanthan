import { formatMonthYear } from "@/content/posts";
import { castorAiWork, projects, type ProjectItem } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Projects",
  description: "Machine learning, AI, and software projects built by Shanthan.",
});

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <li>
      <a
        href={project.href}
        className="st-detail-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="st-detail-head">
          <h2 className="st-detail-title">{project.name}</h2>
          {project.date ? (
            <span className="st-when">{formatMonthYear(project.date)}</span>
          ) : null}
        </div>
        <p className="st-detail-desc">{project.description}</p>
      </a>
    </li>
  );
}

export default function Page() {
  return (
    <div className="st-work">
      <section
        className="st-section st-detail-section"
        aria-labelledby="projects-castor-heading"
      >
        <h2 id="projects-castor-heading" className="st-section-label">
          {castorAiWork.company}
        </h2>
        <ul className="st-detail-list">
          {castorAiWork.items.map((item) => (
            <ProjectCard key={item.name} project={item} />
          ))}
        </ul>
      </section>

      <section
        className="st-section st-detail-section"
        aria-labelledby="projects-heading"
      >
        <h1 id="projects-heading" className="st-section-label">
          Projects
        </h1>
        <ul className="st-detail-list">
          {projects.map((project) => (
            <ProjectCard key={project.href} project={project} />
          ))}
        </ul>
      </section>
    </div>
  );
}
