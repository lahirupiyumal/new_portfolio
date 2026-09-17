import { portfolio } from '../data/portfolio'

function About() {
  return (
    <section className="border-t border-line py-25 [@media(max-width:680px)]:py-18" id="about">
      <p className="mb-6 font-mono text-xs leading-[1.2] font-medium tracking-[.08em] text-accent uppercase">01 / About</p>
      <h2 className="mb-7 text-[clamp(34px,5vw,60px)] leading-none font-bold tracking-[-.06em] text-green">A little about me</h2>
      <p className="mb-[1em] max-w-[530px] text-[17px] leading-[1.8] text-muted">{portfolio.about}</p>
    </section>
  )
}

export default About
