import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { contactChannels, profile } from '../data/profile'
import { scrollToTop } from '../lib/smoothScroll'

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
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['40%', '0%'])
  const channels = contactChannels.filter((channel) => channel.enabled)

  return (
    <footer ref={ref} className="overflow-hidden bg-paper pt-24">
      <div className="container-page grid gap-12 border-t border-border pt-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-heading text-2xl italic text-ink">{t.footer.statement}</p>
        </div>
        <nav className="md:col-span-3">
          <p className="eyebrow mb-4">Index</p>
          <ul className="space-y-2">
            {footerLinks.map(({ to, key }) => (
              <li key={key}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `text-[15px] transition-colors duration-300 hover:text-ink ${isActive ? 'text-ink' : 'text-secondary'}`}
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow mb-4">{t.nav.contact}</p>
          <ul className="space-y-2">
            {channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target={channel.id === 'email' ? undefined : '_blank'}
                  rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="text-[15px] text-secondary transition-colors duration-300 hover:text-ink"
                >
                  {channel.value}
                </a>
              </li>
            ))}
            <li>
              <a href="/files/cv-averroes.pdf" download className="text-[15px] text-secondary transition-colors duration-300 hover:text-ink">
                {t.nav.downloadCV} ↓
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-16 flex items-center justify-between gap-4 text-xs text-muted">
        <p>
          © {year} {profile.name}. {t.footer.rights}
        </p>
        <button
          type="button"
          onClick={() => scrollToTop()}
          className="group inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em] text-secondary transition-colors hover:text-ink"
        >
          {t.footer.backToTop}
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:border-ink">
            <ArrowUp className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <motion.p
        style={{ y: wordY }}
        aria-hidden="true"
        className="mt-6 select-none whitespace-nowrap pb-[1.5vw] text-center font-heading text-[13.2vw] font-medium leading-[0.9] tracking-[-0.045em] text-ink"
      >
        Averroes <span className="italic">K.</span>
      </motion.p>
    </footer>
  )
}
