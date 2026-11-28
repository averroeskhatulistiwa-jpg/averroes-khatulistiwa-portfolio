import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'
import { EASE_OUT } from '../../lib/motion'
import SectionHeader from '../motion/SectionHeader'
import Magnetic from '../motion/Magnetic'

/** (03) About me — one wide black-and-white frame, a few large lines, and the door to the full profile. */
export default function AboutTeaser() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%'])

  return (
    <section id="about-teaser" className="bg-paper py-24 md:py-36">
      <div className="container-page">
        <SectionHeader index="03" label={t.home.aboutLabel} title={t.home.aboutHeadline} />

        <motion.div
          ref={frame}
          initial={reduce ? false : { clipPath: 'inset(14% 8% 14% 8% round 32px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.6, ease: EASE_OUT }}
          className="relative mt-12 aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-ink md:mt-16 md:aspect-[16/8]"
        >
          <motion.img
            src="/images/averroes-about.jpeg"
            alt={t.hero.name}
            loading="lazy"
            style={{ y: imageY }}
            className="absolute inset-x-0 top-[-14%] h-[128%] w-full object-cover object-[50%_46%] grayscale contrast-[1.08]"
          />
        </motion.div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: EASE_OUT }}
            className="text-2xl leading-[1.45] tracking-[-0.01em] text-secondary md:col-span-8 md:text-[2rem]"
          >
            <span className="text-ink">{t.about.bio[0]}</span> {t.about.bio[1]}
          </motion.p>
          <div className="md:col-span-12">
            <Magnetic>
              <Link to="/about" className="btn-ghost">
                {t.home.fullProfile}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
