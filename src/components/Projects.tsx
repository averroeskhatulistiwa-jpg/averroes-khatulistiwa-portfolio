import { Link } from 'react-router-dom'
import { ArrowRight, FolderKanban } from 'lucide-react'
import { useLanguage } from '../i18n'
import { projects, statusTextColor } from '../data/projects'
import FadeIn from './FadeIn'

export default function Projects() {
  const { language, t } = useLanguage()

  return (
    <section id="projects" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
          {t.projects.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">
          {t.projects.headline}
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
            <Link
              to={`/project/${project.slug}`}
              className="group block overflow-hidden rounded-2xl border border-border bg-cream shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center bg-dark">
                <FolderKanban className="h-16 w-16 text-cream/20" strokeWidth={1} />
                <span
                  className={`absolute left-4 top-4 rounded-full bg-cream px-3 py-1 text-xs font-medium ${statusTextColor[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <div className="p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                  {project.category[language]}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-primary">
                  {project.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-primary transition-all duration-300 group-hover:gap-2">
                  {t.projects.viewButton}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
