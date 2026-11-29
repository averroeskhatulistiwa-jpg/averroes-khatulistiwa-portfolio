import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'
import { EASE_OUT } from '../../lib/motion'
import MaskText from '../motion/MaskText'
import Magnetic from '../motion/Magnetic'
import FadeIn from '../FadeIn'

/** (03) About me — the batik portrait as a full background, a few large lines over it, and the door to the full profile. */
export default function AboutTeaser() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const frame = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1])

  return (
    // Full-bleed: the batik portrait fills the section; the copy sits over the wall on the left.
    <section
      id="about-teaser"
      ref={frame}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white md:items-center"
    >
      <motion.img
        src="/images/about-batik-2000.webp"
        srcSet="/images/about-batik-1200.webp 1200w, /images/about-batik-2000.webp 2000w"
        sizes="100vw"
        alt={t.hero.name}
        width={2000}
        height={1493}
        loading="lazy"
        style={{ scale: imageScale }}
        className="absolute inset-0 h-full w-full object-cover object-[60%_30%] md:object-[50%_35%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 md:bg-gradient-to-r md:from-black/60 md:via-black/20 md:to-transparent" />

      <div className="relative z-10 w-full px-6 pb-16 pt-32 md:px-[5vw] md:py-32">
        <div className="max-w-xl md:max-w-[36vw]">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/75">
              <span className="text-white/50">(03)</span>&nbsp;&nbsp;{t.home.aboutLabel}
            </p>
          </FadeIn>
          <MaskText
            as="h2"
            text={t.home.aboutHeadline}
            delay={0.1}
            className="mt-3 block font-heading text-5xl leading-[1.02] tracking-[-0.02em] text-white md:text-7xl"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: EASE_OUT }}
            className="mt-8 text-xl leading-[1.5] tracking-[-0.01em] text-white/70 md:text-2xl"
          >
            <span className="text-white">{t.about.bio[0]}</span> {t.about.bio[1]}
          </motion.p>
          <div className="mt-10">
            <Magnetic>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-paper"
              >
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
