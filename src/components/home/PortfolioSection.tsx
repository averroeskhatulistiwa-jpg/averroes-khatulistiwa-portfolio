import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Images, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'
import { projects, type Project } from '../../data/projects'
import { EASE_OUT } from '../../lib/motion'
import SectionHeader from '../motion/SectionHeader'
import Magnetic from '../motion/Magnetic'
import { StatusTag } from '../ProjectTile'

/**
 * Three-column card grid. Every row pairs a wide card (left two columns, for the landscape covers)
 * with a portrait card (right column), so each thumbnail keeps its own orientation; the last
 * portrait slot is the "all projects" card.
 */
const isWide = (index: number) => index % 2 === 0

function PortfolioCard({ project, index }: { project: Project; index: number }) {
  const { language, t } = useLanguage()
  const reduce = useReducedMotion()
  const wide = isWide(index)
  const works = project.subProjects?.length ?? 0
  const photos = project.gallery?.length ?? 0
  const count = works
    ? { icon: Layers, label: t.home.worksCount.replace('{n}', String(works)) }
    : photos
      ? { icon: Images, label: t.home.photosCount.replace('{n}', String(photos)) }
      : null

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay: wide ? 0 : 0.12 }}
      className={wide ? 'md:col-span-2' : ''}
    >
      <Link
        to={`/project/${project.slug}`}
        data-cursor="view"
        className={`group relative block overflow-hidden rounded-[1.75rem] bg-ink ${
          wide ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/5]'
        }`}
      >
        {project.cover && (
          <img
            src={`/${project.cover}`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
          />
        )}
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent ${
            project.coverTone === 'light' ? 'from-black/90 via-black/45 via-40%' : 'from-black/80 via-black/20'
          }`}
        />

        <span className="absolute right-4 top-4 flex h-11 w-11 -translate-y-1 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-all duration-700 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="text-[12px] font-medium text-white/75">{project.category[language].replace(' & ', ' • ')}</p>
          <h3 className="mt-1.5 font-heading text-[1.35rem] leading-tight tracking-[-0.01em] text-white md:text-[1.6rem]">
            {project.title}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusTag status={project.status} onDark />
            {count && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <count.icon className="h-3 w-3" />
                {count.label}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function PortfolioSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="portfolio" className="bg-paper py-24 md:py-36">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader index="02" label={t.home.portfolioLabel} title={t.home.portfolioHeadline} />
          <Magnetic>
            <Link to="/projects" className="btn-ghost">
              {t.home.viewAllProjects}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
          {projects.map((project, index) => (
            <PortfolioCard key={project.slug} project={project} index={index} />
          ))}

          {/* Closing card in the last portrait slot */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.12 }}
            className={projects.length % 2 === 0 ? 'md:col-span-2' : ''}
          >
            <Link
              to="/projects"
              className="grain group relative flex h-full min-h-[15rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink p-6 text-paper md:aspect-[4/5] md:p-7"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">
                ({String(projects.length).padStart(2, '0')}) {t.home.portfolioLabel}
              </span>
              <div>
                <p className="font-heading text-3xl leading-[1.05] tracking-[-0.02em] md:text-[2.4rem]">{t.home.viewAllProjects}</p>
                <p className="mt-3 max-w-[22rem] text-sm leading-relaxed text-paper/60">{t.home.allProjectsCard}</p>
                <span className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-700 ease-out-expo group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
