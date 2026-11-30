import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, FolderOpen } from 'lucide-react'
import { useLanguage } from '../i18n'
import { heroCover, type Project } from '../data/projects'
import { EASE_OUT } from '../lib/motion'
import { StatusTag } from './ProjectTile'
import { InstagramGlyph } from './icons'
import MaskText from './motion/MaskText'

export default function ProjectDetail({ project }: { project: Project }) {
  const { language, t } = useLanguage()
  const reduce = useReducedMotion()
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])
  const cover = heroCover(project)

  return (
    <article className="bg-paper">
      {/* Full-bleed monochrome cover with the project's title over it, like the Home and About heroes */}
      <section ref={hero} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white">
        {cover && (
          <motion.img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="100vw"
            alt=""
            width={2400}
            height={1800}
            fetchPriority="high"
            style={{ y: photoY }}
            initial={reduce ? false : { scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: EASE_OUT }}
            className="absolute inset-0 h-full w-full origin-top object-cover"
          />
        )}
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
            project.coverTone === 'light' ? 'from-black/90 via-black/55 to-black/30' : 'from-black/80 via-black/25 to-black/35'
          }`}
        />

        <div className="container-page relative z-10 flex h-full flex-col justify-between pb-12 pt-28 md:pb-16 md:pt-36">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 self-start rounded-full bg-black/30 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-colors duration-300 hover:bg-black/50 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.projectDetail.backButton}
          </Link>

          <div className="max-w-4xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 md:text-xs">{project.category[language]}</p>
            <MaskText
              as="h1"
              text={project.title}
              immediate
              delay={0.25}
              className="mt-4 block font-heading text-[clamp(2.6rem,6.4vw,6rem)] leading-[1] tracking-[-0.03em] text-white"
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <StatusTag status={project.status} onDark />
              {project.driveUrl && (
                <a
                  href={project.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-paper"
                >
                  <FolderOpen className="h-4 w-4" />
                  {t.projectDetail.driveLabel}
                </a>
              )}
              {project.instagram && (
                <a
                  href={project.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${project.instagram.handle}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-black/40"
                >
                  <InstagramGlyph className="h-4 w-4" />
                  {project.instagram.handle}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-page max-w-4xl pb-24 pt-20 md:pb-36 md:pt-28">
        <div className="space-y-16">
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
