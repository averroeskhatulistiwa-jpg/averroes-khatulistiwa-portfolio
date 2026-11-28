import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { EASE_OUT } from '../lib/motion'
import { getLenis } from '../lib/smoothScroll'

const navLinks = [
  { to: '/projects', key: 'projects' as const },
  { to: '/experience', key: 'experience' as const },
  { to: '/skills', key: 'skills' as const },
  { to: '/about', key: 'about' as const },
]

const mobileLinks = [{ to: '/', key: 'home' as const }, ...navLinks, { to: '/contact', key: 'contact' as const }]

function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { language, setLanguage } = useLanguage()
  return (
    <div className={`relative flex items-center rounded-full border p-0.5 font-mono text-[11px] ${dark ? 'border-paper/20' : 'border-line bg-paper/60'}`}>
      {(['en', 'id'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={`relative z-10 rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors duration-300 ${
            language === code
              ? dark
                ? 'text-ink'
                : 'text-paper'
              : dark
                ? 'text-paper/60 hover:text-paper'
                : 'text-secondary hover:text-ink'
          }`}
        >
          {language === code && (
            <motion.span
              layoutId={dark ? 'lang-pill-dark' : 'lang-pill'}
              className={`absolute inset-0 -z-10 rounded-full ${dark ? 'bg-paper' : 'bg-ink'}`}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          {code}
        </button>
      ))}
    </div>
  )
}

export default function Navbar() {
  const { t } = useLanguage()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(latest > 32)
    setHidden(latest > 420 && latest > previous && !isOpen)
  })

  useEffect(() => {
    const lenis = getLenis()
    if (isOpen) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group relative px-1 py-1 text-[15px] transition-colors duration-300 ${isActive ? 'text-ink' : 'text-secondary hover:text-ink'}`

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-700 ease-out-expo ${
            scrolled
              ? 'max-w-full border-b border-border bg-paper/85 px-6 py-3 backdrop-blur-xl md:px-10'
              : 'mt-3 max-w-[calc(100%-1.5rem)] rounded-full border border-white/70 bg-white/75 px-5 py-2.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl md:mt-4 md:max-w-5xl md:px-6'
          }`}
        >
          <Link to="/" className="font-heading text-[17px] font-medium tracking-tight text-ink" aria-label={t.nav.name}>
            Averroes <span className="italic">Khatulistiwa</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map(({ to, key }) => (
              <NavLink key={key} to={to} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {t.nav[key]}
                    <span
                      className={`absolute -bottom-0.5 left-1 right-1 h-px origin-left bg-ink transition-transform duration-500 ease-out-expo ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <Link to="/contact" className="btn-ink hidden !px-5 !py-2.5 lg:inline-flex">
              {t.nav.contact}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ease-out-expo ${isOpen ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ease-out-expo ${isOpen ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-paper lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {mobileLinks.map(({ to, key }, index) => (
                <div key={key} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 + index * 0.05 }}
                  >
                    <NavLink
                      to={to}
                      end={to === '/'}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-baseline gap-4 py-1 font-heading text-5xl tracking-tight transition-opacity ${isActive ? 'italic opacity-100' : 'opacity-60 hover:opacity-100'}`
                      }
                    >
                      <span className="font-mono text-xs text-paper/40">0{index + 1}</span>
                      {t.nav[key]}
                    </NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center justify-between"
            >
              <LanguageToggle dark />
              <a href="/files/cv-averroes.pdf" download className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70 underline-offset-4 hover:underline">
                {t.nav.downloadCV} ↓
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
