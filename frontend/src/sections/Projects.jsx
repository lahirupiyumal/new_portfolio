import { portfolio } from '../data/portfolio'

function Projects() {
  return (
    <section className="border-t border-line py-25 [@media(max-width:680px)]:py-18" id="projects">
      <p className="mb-6 font-mono text-xs leading-[1.2] font-medium tracking-[.08em] text-accent uppercase">03 / Selected work</p>
      <h2 className="mb-7 text-[clamp(34px,5vw,60px)] leading-none font-bold tracking-[-.06em] text-green">Projects</h2>
      <div className="grid grid-cols-2 gap-[18px] [@media(max-width:680px)]:grid-cols-1">
        {portfolio.projects.map((project) => (
          <article className="flex min-h-[280px] flex-col bg-card p-7 transition-[translate,background] duration-200 ease-[ease] hover:-translate-y-[5px] hover:bg-card-hover" key={project.title}>
            <h3 className="mb-3.5 text-[28px] font-bold tracking-[-.04em] text-green">{project.title}</h3>
            <p className="mb-[1em] text-sm leading-[1.7] text-muted">{project.description}</p>
            <small className="mt-auto font-mono text-xs leading-[normal] text-accent">{project.technologies.join(' · ')}</small>
            <a className="mt-[18px] text-[13px] font-bold text-green no-underline" href={project.link}>View project ↗</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
