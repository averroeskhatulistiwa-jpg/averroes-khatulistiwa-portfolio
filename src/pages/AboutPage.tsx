import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { interestCategories } from '../data/interests'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { contactChannels } from '../data/profile'
import { EASE_OUT } from '../lib/motion'
import MaskText from '../components/motion/MaskText'
import FadeIn from '../components/FadeIn'
import Magnetic from '../components/motion/Magnetic'
import Contact from '../components/Contact'

function Block({ title, children, index }: { title: string; children: ReactNode; index: string }) {
  return (
    <FadeIn className="border-t border-border pt-8">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-muted">{index}</span>
        <h2 className="font-heading text-3xl text-ink md:text-4xl">{title}</h2>
      </div>
      <div className="mt-6 md:pl-10">{children}</div>
    </FadeIn>
  )
}

/** The full, personal profile — entirely black and white. */
export default function AboutPage() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const photoRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06])

  const works = projects.reduce((total, project) => total + (project.subProjects?.length ?? 0), 0)
  const record = t.aboutPage.factsRecordValue
    .replace('{roles}', String(experience.length))
    .replace('{projects}', String(projects.length))
    .replace('{works}', String(works))
  const channels = contactChannels.filter((channel) => channel.enabled)
  const topics = interestCategories.flatMap((category) => category.items)

  return (
    <>
      {/*
        Full-bleed portrait (KakaoBank-style hero), the photo exactly as Averroes framed it (no
        widening, no blur). Framed low enough that the hands stay in view; the name sits over the
        wall on the left, clear of the face (at the bottom on phones).
      */}
      <section ref={photoRef} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-white">
        <motion.img
          src="/images/about-portrait-2000.webp"
          srcSet="/images/about-portrait-1200.webp 1200w, /images/about-portrait-2000.webp 2000w"
          sizes="100vw"
          alt={t.hero.name}
          width={2000}
          height={1493}
          fetchPriority="high"
          style={{ y: photoY, scale: photoScale }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
          className="absolute inset-0 h-full w-full origin-top object-cover object-[58%_50%] md:object-[50%_72%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25 md:bg-gradient-to-r md:from-black/45 md:via-black/5 md:to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-14 md:justify-center md:px-[5vw] md:pb-0">
          <div className="md:max-w-[34vw]">
            <FadeIn>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">({t.aboutPage.label})</p>
            </FadeIn>
            <MaskText
              as="h1"
              text={t.hero.name}
              immediate
              delay={0.2}
              className="mt-3 block font-heading text-[clamp(2.6rem,4.3vw,5.25rem)] leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.25)]"
            />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-paper pb-8 pt-20 md:pt-28">
        <div className="container-page grid gap-8 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.hero.subheadline}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-8">
            <p className="font-article text-xl leading-[1.7] text-ink md:text-2xl md:leading-[1.6]">{t.hero.intro}</p>
          </FadeIn>
        </div>
      </section>

      {/* Long form */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-page grid gap-16 md:grid-cols-12">
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <FadeIn>
                <p className="font-heading text-4xl italic leading-tight text-ink md:text-5xl">{t.about.headline}</p>
                <p className="mt-4 text-[15px] text-secondary">{t.about.eyebrow}</p>
              </FadeIn>

              <FadeIn delay={0.1} className="mt-12 space-y-6 border-t border-border pt-8">
                <div>
                  <p className="eyebrow">{t.aboutPage.factsFocus}</p>
                  <p className="mt-1.5 text-[15px] text-ink">{t.hero.subheadline}</p>
                </div>
                <div>
                  <p className="eyebrow">{t.aboutPage.factsRecord}</p>
                  <p className="mt-1.5 text-[15px] text-ink">{record}</p>
                </div>
                <div>
                  <p className="eyebrow">{t.aboutPage.factsContact}</p>
                  <ul className="mt-1.5 space-y-1">
                    {channels.map((channel) => (
                      <li key={channel.id}>
                        <a
                          href={channel.href}
                          target={channel.id === 'email' ? undefined : '_blank'}
                          rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                          className="text-[15px] text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                        >
                          {channel.value}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </aside>

          <div className="space-y-20 md:col-span-8">
            <Block index="01" title={t.aboutPage.approach}>
              <div className="space-y-5">
                {t.about.bio.map((paragraph) => (
                  <p key={paragraph} className="article !text-lg !leading-[1.85]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Block>

            <Block index="02" title={t.aboutPage.coreFocus}>
              <ol className="divide-y divide-border">
                {t.hero.focusAreas.map((area) => (
                  <li key={area.number} className="group flex items-baseline gap-6 py-5">
                    <span className="font-mono text-xs text-muted">{area.number}</span>
                    <span className="font-heading text-2xl text-ink transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:text-3xl">
                      {area.label}
                    </span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block index="03" title={t.aboutPage.exploring}>
              <div className="grid gap-10 sm:grid-cols-3">
                {interestCategories.map((category) => (
                  <div key={category.key}>
                    <h3 className="font-sans text-sm font-semibold text-ink">{t.interests.categories[category.key]}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {category.items.map((item) => (
                        <li key={item} className="font-article text-[15px] text-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="sr-only">
                {t.aboutPage.factsTopics}: {topics.join(', ')}
              </p>
            </Block>

            <FadeIn className="border-t border-border pt-8">
              <p className="eyebrow">{t.aboutPage.readNext}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Magnetic>
                  <Link to="/projects" className="btn-ink">
                    {t.aboutPage.browseProjects}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/experience" className="btn-ghost">
                    {t.aboutPage.seeExperience}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Contact headline={t.aboutPage.ctaHeadline} />
    </>
  )
}
