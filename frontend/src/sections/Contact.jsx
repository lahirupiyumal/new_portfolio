import { portfolio } from '../data/portfolio'

function Contact() {
  return (
    <section className="border-t border-line pt-25 pb-30 [@media(max-width:680px)]:py-18" id="contact">
      <p className="mb-6 font-mono text-xs leading-[1.2] font-medium tracking-[.08em] text-accent uppercase">04 / Contact</p>
      <h2 className="mb-7 max-w-[620px] text-[clamp(34px,5vw,60px)] leading-none font-bold tracking-[-.06em] text-green">Let&apos;s work together.</h2>
      <a className="mt-6 inline-block self-start bg-green px-[22px] py-[15px] text-[13px] font-bold text-white no-underline transition-[translate,background] duration-200 ease-[ease] hover:-translate-y-[3px] hover:bg-accent" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
    </section>
  )
}

export default Contact
