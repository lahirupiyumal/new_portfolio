import { portfolio } from '../data/portfolio'

function Hero() {
  return (
    <section className="relative flex min-h-[600px] flex-col justify-center pt-20 pb-[108px] after:absolute after:top-[28%] after:right-[8%] after:size-[180px] after:rounded-full after:bg-accent after:opacity-90 after:content-[''] [@media(max-width:680px)]:min-h-[540px] [@media(max-width:680px)]:pt-15 [@media(max-width:680px)]:pb-20 [@media(max-width:680px)]:after:top-[18%] [@media(max-width:680px)]:after:right-[7%] [@media(max-width:680px)]:after:size-[90px]" id="top">
      <p className="mb-6 font-mono text-xs leading-[1.2] font-medium tracking-[.08em] text-accent uppercase">Hello, I am</p>
      <h1 className="relative z-1 mb-6 max-w-[800px] text-[clamp(56px,10vw,128px)] leading-[.88] font-bold tracking-[-.08em] text-green [@media(max-width:680px)]:text-[clamp(54px,19vw,100px)]">{portfolio.name}</h1>
      <p className="mb-[18px] text-[22px] font-semibold text-accent">{portfolio.role}</p>
      <p className="mb-[1em] max-w-[530px] text-[17px] leading-[1.8] text-muted">{portfolio.intro}</p>
      <a className="mt-6 self-start bg-green px-[22px] py-[15px] text-[13px] font-bold text-white no-underline transition-[translate,background] duration-200 ease-[ease] hover:-translate-y-[3px] hover:bg-accent" href="#projects">View my work</a>
    </section>
  )
}

export default Hero
