import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { projects, wideCover } from '../data/projects'
import { EASE_OUT } from '../lib/motion'
import SectionHeader from './motion/SectionHeader'
import { StatusTag } from './ProjectTile'

/** Newest work first, by each project's latest month of activity. */
const newestFirst = [...projects].sort((a, b) => b.lastActive.localeCompare(a.lastActive))

/** The projects list: one project per row, a 4:3 monochrome cover beside its summary, newest at the top. */
export default function Projects() {
  const { language, t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="bg-paper pb-24 pt-36 md:pb-36 md:pt-44">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader index="02" label={t.projects.eyebrow} title={t.home.portfolioHeadline} />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">↓ {t.projects.order}</p>
        </div>

        <ol className="mt-16 border-t border-border md:mt-24">
          {newestFirst.map((project, index) => {
            const cover = wideCover(project)
            return (
              <motion.li
                key={project.slug}
                initial={reduce ? false : { opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.1, ease: EASE_OUT }}
                className="border-b border-border"
              >
                <Link
                  to={`/project/${project.slug}`}
                  data-cursor="view"
                  className="group grid gap-6 py-10 md:grid-cols-12 md:items-center md:gap-10 md:py-14"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink md:col-span-7">
                    {cover && (
                      <img
                        src={cover.src}
                        srcSet={cover.srcSet}
                        sizes="(min-width: 768px) 60vw, 100vw"
                        alt=""
                        width={2400}
                        height={1800}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
                      />
                    )}
                    <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-all duration-700 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {String(index + 1).padStart(2, '0')} — {project.category[language]}
                    </p>
                    <h2 className="mt-3 font-heading text-3xl leading-[1.08] tracking-[-0.02em] text-ink md:text-[2.5rem]">
                      {project.title}
                    </h2>
                    <div className="mt-4">
                      <StatusTag status={project.status} />
                    </div>
                    <p className="mt-5 line-clamp-4 text-[15px] leading-relaxed text-secondary">{project.overview[language]}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <span className="link-underline group-hover:bg-[length:100%_1px]">{t.projects.viewProject}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
