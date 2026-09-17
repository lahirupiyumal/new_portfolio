import { portfolio } from '../data/portfolio'

function Footer() {
  return (
    <footer className="flex justify-between border-t border-line pt-7 pb-10 text-[12px] text-muted [@media(max-width:680px)]:flex-col [@media(max-width:680px)]:items-start [@media(max-width:680px)]:gap-[18px]">
      <span>© {new Date().getFullYear()} {portfolio.name}</span>
      <div className="flex gap-7">
        <a className="text-[13px] text-muted no-underline hover:text-accent" href={portfolio.socialLinks.github}>GitHub</a>
        <a className="text-[13px] text-muted no-underline hover:text-accent" href={portfolio.socialLinks.linkedin}>LinkedIn</a>
      </div>
    </footer>
  )
}

export default Footer
