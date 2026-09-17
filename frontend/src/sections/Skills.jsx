import { portfolio } from '../data/portfolio'

function Skills() {
  return (
    <section className="content-section" id="skills">
      <p className="eyebrow">02 / Skills</p>
      <h2>Tools I work with</h2>
      <ul className="skill-list">
        {portfolio.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  )
}

export default Skills