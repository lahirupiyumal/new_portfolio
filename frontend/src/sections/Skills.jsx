import { portfolio } from '../data/portfolio'

function Skills() {
  return (
    <section className="border-t border-line py-25 [@media(max-width:680px)]:py-18" id="skills">
      <p className="mb-6 font-mono text-xs leading-[1.2] font-medium tracking-[.08em] text-accent uppercase">02 / Skills</p>
      <h2 className="mb-7 text-[clamp(34px,5vw,60px)] leading-none font-bold tracking-[-.06em] text-green">Tools I work with</h2>
      <ul className="mt-[42px] flex list-none flex-wrap gap-2.5 p-0">
        {portfolio.skills.map((skill) => <li className="border border-line px-4 py-3 font-mono text-[13px] text-green" key={skill}>{skill}</li>)}
      </ul>
    </section>
  )
}

export default Skills
