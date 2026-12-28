
import { Github, Linkedin } from 'lucide-react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#08080d]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        <a href="#home" className="text-2xl font-bold">
          ANSH<span className="text-violet-400">.</span>DEV
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 transition hover:text-violet-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Github size={20} />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <Linkedin size={20} />
          </a>

          <a
            href="#contact"
            className="rounded-full bg-violet-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-400"
          >
            Let's Talk
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
