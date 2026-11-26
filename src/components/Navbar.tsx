import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../i18n'

const navLinks = [
  { to: '/', key: 'home' as const },
  { to: '/about', key: 'about' as const },
  { to: '/experience', key: 'experience' as const },
  { to: '/skills', key: 'skills' as const },
  { to: '/projects', key: 'projects' as const },
  { to: '/contact', key: 'contact' as const },
]

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-300 hover:text-accent-primary ${
      isActive ? 'text-accent-primary' : 'text-primary'
    }`

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-2 py-3 text-base font-medium transition-colors duration-300 hover:bg-primary/5 hover:text-accent-primary ${
      isActive ? 'text-accent-primary' : 'text-primary'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="font-heading text-sm font-bold uppercase tracking-[0.15em] text-primary sm:tracking-[0.2em] lg:text-base"
        >
          {t.nav.name}
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map(({ to, key }) => (
            <NavLink key={key} to={to} end={to === '/'} className={linkClass}>
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1 rounded-full border border-border p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-2 py-1 transition-colors duration-300 ${
                language === 'en' ? 'bg-primary text-cream' : 'text-secondary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`rounded-full px-2 py-1 transition-colors duration-300 ${
                language === 'id' ? 'bg-primary text-cream' : 'text-secondary'
              }`}
            >
              ID
            </button>
          </div>

          <a
            href="/files/cv-averroes.pdf"
            download
            className="hidden rounded-full bg-accent-primary px-5 py-2 text-sm font-medium text-cream transition-opacity duration-300 hover:opacity-90 lg:inline-block"
          >
            {t.nav.downloadCV}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition-colors duration-300 hover:border-accent-primary hover:text-accent-primary lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 border-t border-border bg-cream px-6 py-4">
          {navLinks.map(({ to, key }) => (
            <NavLink
              key={key}
              to={to}
              end={to === '/'}
              onClick={() => setIsOpen(false)}
              className={mobileLinkClass}
            >
              {t.nav[key]}
            </NavLink>
          ))}
          <a
            href="/files/cv-averroes.pdf"
            download
            onClick={() => setIsOpen(false)}
            className="mt-2 rounded-full bg-accent-primary px-5 py-3 text-center text-sm font-medium text-cream transition-opacity duration-300 hover:opacity-90"
          >
            {t.nav.downloadCV}
          </a>
        </nav>
      </div>
    </header>
  )
}
