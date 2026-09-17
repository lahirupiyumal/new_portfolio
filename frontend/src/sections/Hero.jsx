import { portfolio } from '../data/portfolio'

function Hero() {
  return (
    <section className="hero-section" id="top">
      <p className="eyebrow">Hello, I am</p>
      <h1>{portfolio.name}</h1>
      <p className="hero-role">{portfolio.role}</p>
      <p className="hero-intro">{portfolio.intro}</p>
      <a className="button" href="#projects">View my work</a>
    </section>
  )
}

export default Hero