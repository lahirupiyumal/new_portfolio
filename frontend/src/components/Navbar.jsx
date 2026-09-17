import { portfolio } from '../data/portfolio'

function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">{portfolio.name}</a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Navbar