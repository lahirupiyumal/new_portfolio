import { portfolio } from '../data/portfolio'

function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {portfolio.name}</span>
      <div>
        <a href={portfolio.socialLinks.github}>GitHub</a>
        <a href={portfolio.socialLinks.linkedin}>LinkedIn</a>
      </div>
    </footer>
  )
}

export default Footer