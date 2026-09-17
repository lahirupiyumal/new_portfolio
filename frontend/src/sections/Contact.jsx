import { portfolio } from '../data/portfolio'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <p className="eyebrow">04 / Contact</p>
      <h2>Let&apos;s work together.</h2>
      <a className="button" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
    </section>
  )
}

export default Contact