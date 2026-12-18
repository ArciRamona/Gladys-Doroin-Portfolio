import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import "./Main.css";
import { myProjects } from "./projects";

const filters = [
  { label: "All projects", value: "all" },
  { label: "Cloud security", value: "cloud" },
  { label: "Application security", value: "application" },
  { label: "Full-stack", value: "fullstack" }
];

function Main() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return myProjects;
    return myProjects.filter((project) =>
      project.category.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section id="projects-title" className="projects-section">
      <div className="section-heading">
        <p className="section-kicker">SELECTED WORK</p>
        <h2 className="title-certifications">Featured Projects</h2>
        <p className="section-intro">
          Four focused projects showing my journey from secure application
          development to hands-on AWS cloud security engineering.
        </p>
      </div>

      <div id="Projects" className="project-filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            className={activeFilter === filter.value ? "active" : ""}
            aria-pressed={activeFilter === filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <div className={`project-visual ${project.image ? "has-image" : ""}`}>
              {project.image ? (
                <img src={project.image} alt={`${project.projectTitle} preview`} />
              ) : (
                <div className="project-visual-placeholder">
                  <span className="project-number">{project.icon}</span>
                  <span className="visual-label">CLOUD SECURITY LAB</span>
                  <span className="visual-lines" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                </div>
              )}
              <span className={`project-status ${project.status === "Existing project" ? "status-existing" : ""}`}>
                {project.status}
              </span>
            </div>

            <div className="project-content">
              <p className="project-eyebrow">{project.eyebrow}</p>
              <h3>{project.projectTitle}</h3>
              <p className="project-stack">{project.text}</p>
              <p className="project-description">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <div className="project-links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live project <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="project-link-pending">Repository coming soon</span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Main;
