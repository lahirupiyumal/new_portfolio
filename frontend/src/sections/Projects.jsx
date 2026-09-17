import { portfolio } from '../data/portfolio'

function Projects() {
  return (
    <section className="content-section" id="projects">
      <p className="eyebrow">03 / Selected work</p>
      <h2>Projects</h2>
      <div className="project-grid">
        {portfolio.projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <small>{project.technologies.join(' · ')}</small>
            <a href={project.link}>View project ↗</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects