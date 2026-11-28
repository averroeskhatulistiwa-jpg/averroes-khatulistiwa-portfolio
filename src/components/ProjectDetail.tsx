import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, FolderOpen } from 'lucide-react'
import { useLanguage } from '../i18n'
import { type Project } from '../data/projects'
import { StatusTag } from './ProjectTile'
import MaskText from './motion/MaskText'

export default function ProjectDetail({ project }: { project: Project }) {
  const { language, t } = useLanguage()

  return (
    <article className="bg-paper pb-24 pt-32 md:pb-36 md:pt-40">
      <div className="container-page max-w-4xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors duration-300 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projectDetail.backButton}
        </Link>

        <div className="mt-8">
          <p className="eyebrow">{project.category[language]}</p>
          <MaskText
            as="h1"
            text={project.title}
            immediate
            className="display-heading mt-4 block text-5xl leading-[1] tracking-[-0.03em] md:text-7xl"
          />
          <div className="mt-6">
            <StatusTag status={project.status} />
          </div>

          {project.driveUrl && (
            <div className="mt-6">
              <a
                href={project.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink"
              >
                <FolderOpen className="h-4 w-4" />
                {t.projectDetail.driveLabel}
              </a>
            </div>
          )}
        </div>

        <div className="mt-16 space-y-16">
          {project.gallery && project.gallery.length > 0 && (
            <section>
              <h2 className="font-heading text-3xl text-ink">
                {t.projectDetail.galleryLabel}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.gallery.map((src, index) => (
                  <a
                    key={src}
                    href={`/${src}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block aspect-square overflow-hidden rounded-2xl bg-ink"
                  >
                    <img
                      src={`/${src}`}
                      alt={`${project.title} — ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ease-out-expo duration-700"
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-heading text-3xl text-ink">
              {t.projectDetail.overviewLabel}
            </h2>
            <p className="article mt-4">{project.overview[language]}</p>
          </section>

          <section>
            <h2 className="font-heading text-3xl text-ink">
              {t.projectDetail.contributionLabel}
            </h2>
            <p className="article mt-4">{project.contribution[language]}</p>
          </section>

          {project.context && (
            <section className="rounded-2xl border border-line bg-white/50 p-6 md:p-8">
              <h2 className="eyebrow">
                {t.projectDetail.contextLabel}
              </h2>
              <p className="article mt-4">{project.context[language]}</p>
            </section>
          )}

          <section>
            <h2 className="font-heading text-3xl text-ink">
              {t.projectDetail.lessonsLabel}
            </h2>
            <p className="article mt-4">
              {project.lessonsLearned[language]}
            </p>
          </section>

          {project.videos && project.videos.length > 0 && (
            <section>
              <h2 className="font-heading text-3xl text-ink">
                {t.projectDetail.videosLabel}
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {project.videos.map((video) => (
                  <figure key={video.youtubeId}>
                    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink">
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
              <h2 className="font-heading text-3xl text-ink">
                {t.projectDetail.linksLabel}
              </h2>
              <ul className="mt-3 space-y-2">
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-ink"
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
              <h2 className="font-heading text-3xl text-ink">
                {t.projectDetail.worksLabel}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.subProjects.map((work) => (
                  <div
                    key={work.title}
                    className="flex flex-col rounded-2xl border border-border bg-white/50 p-6 transition-colors duration-500 hover:border-ink"
                  >
                    <h3 className="font-heading text-xl text-ink">{work.title}</h3>
                    {work.period && (
                      <p className="mt-1 font-mono text-xs text-secondary">{work.period[language]}</p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {work.roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-line px-2.5 py-1 text-xs text-ink"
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
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-ink"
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
          className="btn-ghost mt-20"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projectDetail.backButton}
        </Link>
      </div>
    </article>
  )
}
