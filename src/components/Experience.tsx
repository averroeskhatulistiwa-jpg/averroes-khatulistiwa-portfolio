import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { experience, type ExperienceEntry } from '../data/experience'
import { EASE_OUT } from '../lib/motion'
import SectionHeader from './motion/SectionHeader'
import Magnetic from './motion/Magnetic'

function TimelineItem({ entry, index, compact }: { entry: ExperienceEntry; index: number; compact: boolean }) {
  const { language, t } = useLanguage()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { margin: '0px 0px -55% 0px' })
  const filled = index === 0 || reached
  const bullets = entry.responsibilities ?? []
  const shown = compact ? bullets.slice(0, 3) : bullets

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: EASE_OUT }}
      className="relative pb-16 pl-10 last:pb-0 md:pl-12"
    >
      <span
        className={`absolute left-0 top-[0.45rem] z-10 h-[15px] w-[15px] rounded-full border-[1.5px] transition-all duration-700 ease-out-expo ${
          filled ? 'scale-110 border-ink bg-ink' : 'border-line bg-paper'
        }`}
      />

      <div className="grid gap-1 md:grid-cols-[1fr_auto] md:gap-8">
        <div>
          <h3 className="font-heading text-2xl leading-snug text-ink md:text-[1.75rem]">
            {entry.positions.map((position) => position[language]).join(' → ')}
          </h3>
          <p className="mt-1 text-[15px] text-secondary">
            {entry.organization}
            {entry.type ? <span className="text-muted"> · {entry.type}</span> : null}
          </p>
          {entry.affiliation && <p className="text-sm text-muted">{entry.affiliation}</p>}
        </div>
        {entry.period && (
          <p className="order-first whitespace-nowrap font-mono text-xs uppercase tracking-[0.08em] text-muted md:order-none md:pt-2 md:text-right">
            {entry.period[language]}
          </p>
        )}
      </div>

      {!compact && <p className="article mt-5 max-w-3xl">{entry.description[language]}</p>}

      {shown.length > 0 && (
        <ul className="mt-5 max-w-3xl space-y-2.5">
          {shown.map((item) => (
            <li key={item[language]} className="flex gap-3 font-article text-[15px] leading-relaxed text-secondary">
              <span className="mt-[0.7em] h-[5px] w-[5px] shrink-0 rounded-full bg-line" />
              <span>{item[language]}</span>
            </li>
          ))}
        </ul>
      )}

      {!compact && entry.skills && (
        <div className="mt-6">
          <p className="eyebrow">{t.experience.skillsLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-line px-3 py-1 text-xs text-ink transition-colors duration-300 hover:bg-ink hover:text-paper">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.li>
  )
}

/** (04) Work history — a quiet vertical timeline whose line draws itself as you scroll. */
export default function Experience({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.6', 'end 0.6'] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  return (
    <section id="experience" className={`bg-paper ${compact ? 'py-24 md:py-36' : 'pb-24 pt-36 md:pb-36 md:pt-44'}`}>
      <div className="container-page">
        <SectionHeader index="04" label={t.home.experienceLabel} title={t.home.experienceHeadline} />

        <ol ref={listRef} className="relative mt-14 md:mt-20">
          <span className="absolute bottom-2 left-[7px] top-3 w-px bg-border" aria-hidden="true" />
          <motion.span
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-[7px] top-3 w-px origin-top bg-ink"
            aria-hidden="true"
          />
          {experience.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} index={index} compact={compact} />
          ))}
        </ol>

        {compact && (
          <div className="mt-16 pl-10 md:pl-12">
            <Magnetic>
              <Link to="/experience" className="btn-ghost">
                {t.home.fullExperience}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>
        )}
      </div>
    </section>
  )
}
