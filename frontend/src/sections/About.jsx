import { portfolio } from '../data/portfolio'

function About() {
  return (
    <section className="content-section" id="about">
      <p className="eyebrow">01 / About</p>
      <h2>A little about me</h2>
      <p className="section-copy">{portfolio.about}</p>
    </section>
  )
}

export default About