const projects = [
  {
    title: "Laravel CRUD Application",
    description:
      "Built complete CRUD workflows with structured routes, validation, Blade templating, and Eloquent ORM for clean database operations.",
    stack: "Laravel | Blade | MySQL",
  },
  {
    title: "Workflow Automation with n8n",
    description:
      "Designed automated business workflows with API integrations and reliable data handling to reduce repetitive manual operations.",
    stack: "n8n | API | Automation",
  },
  {
    title: "Lead Generation Automation",
    description:
      "Implemented Google Maps data extraction pipelines using n8n and automated storage/processing for faster lead collection.",
    stack: "n8n | Data Pipeline | Integration",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="container" data-reveal>
      <h2>Projects</h2>
      <p className="section-intro">
        Selected projects that demonstrate backend, automation, and practical
        problem solving.
      </p>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="card project" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <footer>{project.stack}</footer>
          </article>
        ))}
      </div>
    </section>
  );
}
