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
  const photoRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.15, 1])

  const works = projects.reduce((total, project) => total + (project.subProjects?.length ?? 0), 0)
  const record = t.aboutPage.factsRecordValue
    .replace('{roles}', String(experience.length))
    .replace('{projects}', String(projects.length))
    .replace('{works}', String(works))
  const channels = contactChannels.filter((channel) => channel.enabled)
  const topics = interestCategories.flatMap((category) => category.items)

  return (
    <>
      {/* Intro */}
      <section className="bg-paper pb-16 pt-36 md:pb-24 md:pt-48">
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">({t.aboutPage.label})</p>
          </FadeIn>
          <MaskText
            as="h1"
            text={t.hero.name}
            immediate
            delay={0.15}
            className="display-heading mt-4 block text-[clamp(3.2rem,10vw,9rem)] leading-[0.92] tracking-[-0.035em]"
          />
          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12">
            <FadeIn delay={0.3} className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.hero.subheadline}</p>
            </FadeIn>
            <FadeIn delay={0.4} className="md:col-span-8">
              <p className="font-article text-xl leading-[1.7] text-ink md:text-2xl md:leading-[1.6]">{t.hero.intro}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Portrait */}
      <section className="bg-paper">
        <div className="container-page">
          <motion.div
            ref={photoRef}
            initial={reduce ? false : { clipPath: 'inset(20% 20% 0% 20% round 32px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: EASE_OUT }}
            className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-ink md:aspect-[16/9]"
          >
            <motion.img
              src="/images/averroes-about.jpeg"
              alt={t.hero.name}
              style={{ scale: photoScale }}
              className="h-full w-full object-cover object-[50%_42%] grayscale contrast-[1.1]"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 md:p-8">
              <span>{t.hero.name}</span>
              <span>{t.about.label}</span>
            </div>
          </motion.div>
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
