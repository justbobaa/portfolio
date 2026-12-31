import "./Portfolio.css";
import ImageLightbox from "./ImageLightbox";

type Project = {
  title: string;
  description: string;
  tags: string[];
  status?: string; 
  code?: string; 
  demo?: string; 
  image?: string; 
};

const projects: Project[] = [
  {
    title: "Mini marketplace",
    description:
      "A micro-frontend dashboard where Products and Orders load as separate apps. If one fails, the rest keeps working and offers a retry.",
    tags: ["React", "TypeScript", "Module Federation", "Vite"],
    code: "https://github.com/justbobaa/mini-marketplace",
    demo: "https://mini-marketplace-gamma.vercel.app",
    image: "/marketplace.png",
  },
  {
  title: "Coinpulse",
  description: "A live crypto tracker with USD and Naira prices, sparklines and a detail chart. Built to handle a rate-limited public API: caching, retries, cancelled requests and a cooldown when the limit is hit.",
  tags: ["React", "TypeScript", "Tailwind CSS", "REST API"],
  code: "https://github.com/justbobaa/coinpulse",
  demo: "https://coinpulse-alpha.vercel.app",
  image: "/coinpulse.png",
},
  {
  title: "Flightdeck",
  description:
    "An offline-first task board. Edits save to IndexedDB and show up instantly, then sync through a retry queue when you're back online. A simulated Airplane Mode and a merge conflict inspector let you see how clashing edits get resolved.",
  tags: ["Nuxt", "Vue", "TypeScript", "Tailwind CSS", "IndexedDB"],
  code: "https://github.com/justbobaa/offline-board",
  demo: "https://offline-board-kappa.vercel.app/",
  image: "/flightdeck.png",
},
];

export default function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <h2 className="portfolio__title">Projects</h2>

      {projects.length === 0 && <p>Projects coming soon.</p>}

      <ul className="portfolio__grid">
        {projects.map((project) => (
          <li className="card" key={project.title}>
            {project.image && (
              <ImageLightbox src={project.image} alt={`Screenshot of ${project.title}`} />
            )}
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