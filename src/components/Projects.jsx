import { projects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider" />
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card reveal">
              <div className="project-card__top">
                <span className="project-card__category">{project.category}</span>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <span>GitHub</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>

              {project.highlights.length > 0 && (
                <ul className="project-card__list">
                  {project.highlights.map((item) => (
                    <li key={item} className="project-card__list-item">
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {(project.techStack.length > 0 || project.meta.length > 0) && (
                <div className="project-card__footer">
                  {project.meta.map((entry) => (
                    <span key={entry} className="project-tag project-tag--meta">
                      {entry}
                    </span>
                  ))}
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-tag project-tag--tech">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
