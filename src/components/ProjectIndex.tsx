import { useState, type CSSProperties } from "react";
import { projects } from "../data/projects";

// Each project's details sit next to its title in the DOM. CSS stacks them on small or touch
// screens, and on wide screens overlays them in one panel where only the active one is visible.
export default function ProjectIndex() {
  const [active, setActive] = useState(projects[0].name);

  return (
    <ol className="index" style={{ "--rows": projects.length } as CSSProperties}>
      {projects.map((project, i) => (
        <li
          key={project.name}
          className={project.name === active ? "active" : undefined}
          onFocus={() => setActive(project.name)}
        >
          <div className="index-row" onPointerEnter={() => setActive(project.name)}>
            <span className="number" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>
                <a href={project.githubUrl}>
                  {project.name}
                  <span className="arrow" aria-hidden="true">
                    {"↗\uFE0E" /* text form, not emoji */}
                  </span>
                </a>
              </h3>
              <p>{project.category}</p>
            </div>
          </div>

          <div className="details">
            <img
              className="screenshot"
              src={`${import.meta.env.BASE_URL}projects/${project.image.file}`}
              alt={project.image.alt}
              width={1280}
              height={800}
              loading="lazy"
            />
            <div>
              <p className="details-title" aria-hidden="true">
                {project.name}
              </p>
              <p>{project.summary}</p>
              {project.contribution && (
                <p>
                  <strong>My contribution:</strong> {project.contribution}
                </p>
              )}
              {project.highlights && (
                <ul className="highlights">
                  {project.highlights.map(({ fact, detail }) => (
                    <li key={fact}>
                      <strong>{fact}</strong> {detail}
                    </li>
                  ))}
                </ul>
              )}
              <p className="tech">{project.technologies.join(", ")}</p>
              <div className="actions">
                <a
                  className="text-link"
                  href={project.githubUrl}
                  aria-label={`GitHub: ${project.name}`}
                >
                  GitHub
                </a>
                {project.secondaryLink && (
                  <a
                    className="text-link"
                    href={project.secondaryLink.url}
                    aria-label={`${project.secondaryLink.label}: ${project.name}`}
                  >
                    {project.secondaryLink.label}
                  </a>
                )}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
