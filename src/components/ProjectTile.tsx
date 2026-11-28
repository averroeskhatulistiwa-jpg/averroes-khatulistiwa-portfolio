import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { statusIsActive, type Project } from '../data/projects'
import { EASE_OUT } from '../lib/motion'

export function StatusTag({ status, onDark = false }: { status: Project['status']; onDark?: boolean }) {
  const active = statusIsActive[status]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
        onDark ? 'bg-black/35 text-white' : 'border border-line bg-white/70 text-ink'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${active ? (onDark ? 'bg-white' : 'bg-ink') : onDark ? 'border border-white' : 'border border-ink'}`}
      />
      {status}
    </span>
  )
}

interface ProjectTileProps {
  project: Project
  index: number
  className?: string
  /** Aspect class for the media area. */
  aspect?: string
}

/** A portfolio tile: the project's own photo in full colour, everything around it monochrome. */
export default function ProjectTile({ project, index, className = '', aspect = 'aspect-[4/3]' }: ProjectTileProps) {
  const { language, t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay: (index % 2) * 0.12 }}
      className={className}
    >
      <Link to={`/project/${project.slug}`} data-cursor="view" className="group block">
        <div className={`relative overflow-hidden rounded-[1.75rem] bg-ink ${aspect}`}>
          {project.cover ? (
            <motion.img
              src={`/${project.cover}`}
              alt={project.title}
              loading="lazy"
              initial={reduce ? false : { scale: 1.25, clipPath: 'inset(12% 12% 12% 12% round 28px)' }}
              whileInView={{ scale: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.5, ease: EASE_OUT }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
            />
          ) : (
            <div className="grain absolute inset-0 flex flex-col justify-end gap-4 bg-ink p-8 text-paper">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40">{t.home.noCover}</span>
              <span className="font-heading text-[clamp(2.5rem,6vw,5rem)] italic leading-[0.95] tracking-tight text-paper/90 transition-transform duration-[1.2s] ease-out-expo group-hover:-translate-y-2">
                {project.title.replace(/\s*\(.*\)/, '')}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute left-4 top-4">
            <StatusTag status={project.status} onDark />
          </div>
          <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-all duration-700 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6 px-1">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {String(index + 1).padStart(2, '0')} — {project.category[language]}
            </p>
            <h3 className="mt-2 font-heading text-2xl leading-tight text-ink md:text-[1.9rem]">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px]">
                {project.title}
              </span>
            </h3>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
