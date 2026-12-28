import "./Portfolio.css";

type Project = {
  title: string;
  description: string;
  tags: string[];
  status?: string; // remove once the project is finished
  code?: string; // GitHub URL
  demo?: string; // live URL
};

// Add finished projects here, for example:
// { title: "My app", description: "What it does.", tags: ["React"], code: "https://github.com/...", demo: "https://..." }
const projects: Project[] = [];

export default function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <h2 className="portfolio__title">Projects</h2>

      {projects.length === 0 && <p>Projects coming soon.</p>}

      <ul className="portfolio__grid">
        {projects.map((project) => (
          <li className="card" key={project.title}>
            {project.status && <span className="card__status">{project.status}</span>}
            <h3 className="card__title">{project.title}</h3>
            <p className="card__text">{project.description}</p>
            <ul className="card__tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {(project.code || project.demo) && (
              <div className="card__links">
                {project.code && <a href={project.code} target="_blank" rel="noreferrer">Code</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}