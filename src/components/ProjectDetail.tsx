import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, FolderOpen } from 'lucide-react'
import { useLanguage } from '../i18n'
import { statusTextColor, type Project } from '../data/projects'

export default function ProjectDetail({ project }: { project: Project }) {
  const { language, t } = useLanguage()

  return (
    <article className="bg-cream px-6 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors duration-300 hover:text-accent-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projectDetail.backButton}
        </Link>

        <div className="mt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
            {project.category[language]}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-primary md:text-5xl">
            {project.title}
          </h1>
          <span
            className={`mt-4 inline-block rounded-full bg-primary/5 px-3 py-1 text-xs font-medium ${statusTextColor[project.status]}`}
          >
            {project.status}
          </span>

          {project.driveUrl && (
            <div className="mt-6">
              <a
                href={project.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent-primary/40 bg-accent-primary/5 px-5 py-2.5 text-sm font-semibold text-accent-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-primary/10"
              >
                <FolderOpen className="h-4 w-4" />
                {t.projectDetail.driveLabel}
              </a>
            </div>
          )}
        </div>

        <div className="mt-12 space-y-10">
          {project.gallery && project.gallery.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-bold text-primary">
                {t.projectDetail.galleryLabel}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.gallery.map((src, index) => (
                  <a
                    key={src}
                    href={`/${src}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block aspect-square overflow-hidden rounded-xl border border-border bg-dark"
                  >
                    <img
                      src={`/${src}`}
                      alt={`${project.title} — ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">
              {t.projectDetail.overviewLabel}
            </h2>
            <p className="mt-3 leading-relaxed text-secondary">{project.overview[language]}</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">
              {t.projectDetail.contributionLabel}
            </h2>
            <p className="mt-3 leading-relaxed text-secondary">{project.contribution[language]}</p>
          </section>

          {project.context && (
            <section className="rounded-xl border-l-4 border-secondary/40 bg-secondary/5 p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-secondary">
                {t.projectDetail.contextLabel}
              </h2>
              <p className="mt-3 leading-relaxed text-secondary">{project.context[language]}</p>
            </section>
          )}

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">
              {t.projectDetail.lessonsLabel}
            </h2>
            <p className="mt-3 leading-relaxed text-secondary">
              {project.lessonsLearned[language]}
            </p>
          </section>

          {project.videos && project.videos.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-bold text-primary">
                {t.projectDetail.videosLabel}
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {project.videos.map((video) => (
                  <figure key={video.youtubeId}>
                    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-dark">
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                        title={video.title}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        loading="lazy"
                        allowFullScreen
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-secondary">{video.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.links && project.links.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-bold text-primary">
                {t.projectDetail.linksLabel}
              </h2>
              <ul className="mt-3 space-y-2">
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary transition-colors duration-300 hover:text-accent-secondary"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {link.label[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {project.subProjects && project.subProjects.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-bold text-primary">
                {t.projectDetail.worksLabel}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.subProjects.map((work) => (
                  <div
                    key={work.title}
                    className="flex flex-col rounded-xl border border-border bg-white/40 p-5"
                  >
                    <h3 className="font-heading text-base font-bold text-primary">{work.title}</h3>
                    {work.period && (
                      <p className="mt-1 font-mono text-xs text-secondary">{work.period[language]}</p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {work.roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-2.5 py-1 text-xs font-medium text-accent-secondary"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    {work.driveUrl && (
                      <a
                        href={work.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-primary transition-colors duration-300 hover:text-accent-secondary"
                      >
                        <FolderOpen className="h-4 w-4" />
                        {t.projectDetail.driveLabel}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <Link
          to="/projects"
          className="mt-16 inline-flex items-center gap-2 rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projectDetail.backButton}
        </Link>
      </div>
    </article>
  )
}
