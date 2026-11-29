import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'
import { EASE_OUT } from '../../lib/motion'
import SectionHeader from '../motion/SectionHeader'
import Magnetic from '../motion/Magnetic'

/** (03) About me — the 4:3 portrait in colour, a few large lines, and the door to the full profile. */
export default function AboutTeaser() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1])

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
          className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink md:mt-16"
        >
          {/* The 4:3 batik portrait shown whole, in colour, with only a slight drift on scroll */}
          <motion.img
            src="/images/about-batik-2000.webp"
            srcSet="/images/about-batik-1200.webp 1200w, /images/about-batik-2000.webp 2000w"
            sizes="(min-width: 1152px) 1072px, 100vw"
            alt={t.hero.name}
            width={2000}
            height={1493}
            loading="lazy"
            style={{ scale: imageScale }}
            className="absolute inset-0 h-full w-full object-cover"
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
