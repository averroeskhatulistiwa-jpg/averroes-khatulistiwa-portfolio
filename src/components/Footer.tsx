import { ArrowUp } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { profile } from '../data/profile'

const footerLinks = [
  { to: '/', key: 'home' as const },
  { to: '/about', key: 'about' as const },
  { to: '/experience', key: 'experience' as const },
  { to: '/skills', key: 'skills' as const },
  { to: '/projects', key: 'projects' as const },
  { to: '/contact', key: 'contact' as const },
]

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark px-6 py-12 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <div>
          <p className="font-heading text-lg font-bold uppercase tracking-widest">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-cream/60">{t.hero.subheadline}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {footerLinks.map(({ to, key }) => (
            <NavLink
              key={key}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors duration-300 hover:text-cream ${
                  isActive ? 'text-cream' : 'text-cream/60'
                }`
              }
            >
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
          {t.footer.statement}
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-2 text-xs font-medium uppercase tracking-widest text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cream hover:text-cream"
        >
          <ArrowUp className="h-4 w-4" />
          {t.footer.backToTop}
        </button>

        <p className="text-xs text-cream/40">
          © {year} {profile.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
