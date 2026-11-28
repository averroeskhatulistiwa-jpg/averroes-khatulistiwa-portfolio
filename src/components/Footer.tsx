import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUp, Download, Mail, MapPin } from 'lucide-react'
import { useRef, type ComponentType } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { contactChannels, profile } from '../data/profile'
import { projects } from '../data/projects'
import { scrollToTop } from '../lib/smoothScroll'
import CopyEmail from './CopyEmail'
import Magnetic from './motion/Magnetic'
import { InstagramGlyph, LinkedinGlyph } from './icons'

const quickLinks = [
  { to: '/', key: 'home' as const },
  { to: '/about', key: 'about' as const },
  { to: '/experience', key: 'experience' as const },
  { to: '/skills', key: 'skills' as const },
  { to: '/projects', key: 'projects' as const },
  { to: '/contact', key: 'contact' as const },
]

/** These pages already end with the dark Contact CTA, so the pre-footer email band would repeat it. */
const routesWithContactCta = new Set(['/', '/about', '/contact'])

const channelIcon: Record<string, ComponentType<{ className?: string }>> = {
  email: Mail,
  instagram: InstagramGlyph,
  linkedin: LinkedinGlyph,
}

export default function Footer() {
  const { language, t } = useLanguage()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['45%', '0%'])

  const channels = contactChannels.filter((channel) => channel.enabled)
  const instagram = channels.find((channel) => channel.id === 'instagram')
  const workTogetherHref = `mailto:${profile.email}?subject=${encodeURIComponent(t.footer.workTogether)}`
  const showPreBand = !routesWithContactCta.has(pathname)

  return (
    <footer>
      {showPreBand && (
        <section className="container-page flex flex-col items-center py-24 text-center md:py-32">
          <p className="eyebrow">{t.footer.preEyebrow}</p>
          <h2 className="mt-4 font-heading text-4xl font-medium tracking-[-0.03em] text-ink md:text-6xl">
            {t.contact.headline}.
          </h2>
          <div className="mt-10 flex flex-col items-center gap-4">
            <Magnetic>
              <CopyEmail variant="dark" />
            </Magnetic>
            {instagram && (
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink"
              >
                <InstagramGlyph className="h-4 w-4" />
                {instagram.value}
              </a>
            )}
          </div>
        </section>
      )}

      <div className="px-3 pb-3 md:px-4 md:pb-4">
        <div ref={ref} className="grain relative overflow-hidden rounded-[2rem] bg-ink text-paper md:rounded-[2.5rem]">
          <div className="container-page grid gap-14 pt-20 md:grid-cols-12 md:gap-10 md:pt-24">
            {/* Identity, contact details, socials, primary actions */}
            <div className="md:col-span-6">
              <Link to="/" className="font-heading text-4xl font-medium tracking-[-0.02em] md:text-5xl">
                {profile.name}
              </Link>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/60">{t.footer.tagline}</p>

              <ul className="mt-8 space-y-4 text-[15px]">
                <li className="flex items-center gap-4 text-paper/85">
                  <MapPin className="h-[18px] w-[18px] shrink-0 text-paper/50" />
                  {profile.location[language]}
                </li>
                {channels.map((channel) => {
                  const Icon = channelIcon[channel.id] ?? Mail
                  const external = channel.id !== 'email'
                  return (
                    <li key={channel.id}>
                      <a
                        href={channel.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="group inline-flex items-center gap-4 text-paper/85 transition-colors duration-300 hover:text-paper"
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0 text-paper/50 transition-colors group-hover:text-paper" />
                        <span className="link-underline">{channel.value}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>

              <p className="mt-10 text-sm font-medium text-paper/50">{t.footer.followMe}</p>
              <div className="mt-4 flex gap-3">
                {channels.map((channel) => {
                  const Icon = channelIcon[channel.id] ?? Mail
                  const external = channel.id !== 'email'
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      aria-label={channel.label}
                      title={channel.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  )
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={workTogetherHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-white"
                  >
                    {t.footer.workTogether}
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="/files/cv-averroes.pdf"
                    download
                    className="group inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper"
                  >
                    <Download className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
                    {t.nav.downloadCV}
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Projects column (the reference's "Services") */}
            <nav aria-label={t.nav.projects} className="md:col-span-3">
              <p className="font-heading text-xl font-medium">{t.nav.projects}</p>
              <ul className="mt-6 space-y-3.5">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <NavLink
                      to={`/project/${project.slug}`}
                      className={({ isActive }) =>
                        `text-[15px] leading-snug transition-colors duration-300 hover:text-paper ${isActive ? 'text-paper' : 'text-paper/60'}`
                      }
                    >
                      {project.title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Quick links */}
            <nav aria-label={t.footer.quickLinks} className="md:col-span-3">
              <p className="font-heading text-xl font-medium">{t.footer.quickLinks}</p>
              <ul className="mt-6 space-y-3.5">
                {quickLinks.map(({ to, key }) => (
                  <li key={key}>
                    <NavLink
                      to={to}
                      end={to === '/'}
                      className={({ isActive }) =>
                        `text-[15px] transition-colors duration-300 hover:text-paper ${isActive ? 'text-paper' : 'text-paper/60'}`
                      }
                    >
                      {t.nav[key]}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="container-page mt-20 flex flex-col gap-6 border-t border-paper/15 pt-8 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 text-xs text-paper/50">
              <p className="font-heading text-sm italic text-paper/60">{t.footer.statement}</p>
              <p>
                © {year} {profile.name}. {t.footer.rights}
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToTop()}
              className="group inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.14em] text-paper/60 transition-colors hover:text-paper md:self-auto"
            >
              {t.footer.backToTop}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/25 transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:border-paper">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          <motion.p
            style={{ y: wordY }}
            aria-hidden="true"
            className="mt-10 select-none whitespace-nowrap text-center font-heading text-[13.2vw] font-medium leading-[0.85] tracking-[-0.045em] text-paper"
          >
            Averroes <span className="italic">K.</span>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
