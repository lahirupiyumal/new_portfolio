import { portfolio } from '../data/portfolio'

function Navbar() {
  return (
    <header className="flex h-[92px] items-center justify-between border-b border-line [@media(max-width:680px)]:h-[76px]">
      <a className="text-[15px] font-bold tracking-[0.02em] no-underline" href="#top">{portfolio.name}</a>
      <nav className="flex gap-7 [@media(max-width:680px)]:gap-3.5" aria-label="Main navigation">
        <a className="text-[13px] text-muted no-underline hover:text-accent [@media(max-width:680px)]:text-[11px]" href="#about">About</a>
        <a className="text-[13px] text-muted no-underline hover:text-accent [@media(max-width:680px)]:text-[11px]" href="#projects">Projects</a>
        <a className="text-[13px] text-muted no-underline hover:text-accent [@media(max-width:680px)]:text-[11px]" href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Navbar
