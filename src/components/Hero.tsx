import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { EASE_OUT } from '../lib/motion'
import HelloLettering from './HelloLettering'
import Magnetic from './motion/Magnetic'

/**
 * Full-bleed portrait, graded warm and soft. The wall is mirrored out to the sides (and softened)
 * so a wide screen shows the photo at its full height: head, shoulders and suit all in frame.
 */
const PHOTO = {
  src: '/images/hero-portrait-wide-2800.webp',
  srcSet: '/images/hero-portrait-wide-1600.webp 1600w, /images/hero-portrait-wide-2800.webp 2800w',
}

const nameVariants: Variants = {
  hidden: {},
  // The name rises once the pen has finished writing "hello, i'm".
  shown: { transition: { staggerChildren: 0.045, delayChildren: 3.1 } },
}
const charVariants: Variants = {
  hidden: { y: '105%' },
  shown: { y: '0%', transition: { duration: 1.2, ease: EASE_OUT } },
}

export default function Hero() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const animate = !reduce
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const photoY = useTransform(progress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const photoScale = useTransform(progress, [0, 1], [1, reduce ? 1 : 1.08])
  const textY = useTransform(progress, [0, 1], ['0%', reduce ? '0%' : '-30%'])
  const fade = useTransform(progress, [0, 0.4], [1, 0])

  // The hero shows the first name only; the full name stays in the accessible heading.
  const firstName = t.hero.name.split(' ')[0]

  return (
    <>
      <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-white">
        {/* The photo, the whole background */}
        <motion.div style={{ y: photoY, scale: photoScale }} className="absolute inset-0 origin-top">
          <motion.img
            src={PHOTO.src}
            srcSet={PHOTO.srcSet}
            sizes="100vw"
            alt={t.hero.name}
            width={2840}
            height={1493}
            fetchPriority="high"
            initial={animate ? { scale: 1.08, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: EASE_OUT }}
            className="h-full w-full object-cover object-[51%_18%]"
          />
        </motion.div>

        {/* Scrims: a soft one under the navbar and a deeper one under the name */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* hello, i'm — written by a pen — then Averroes */}
        <motion.div style={{ y: textY }} className="absolute inset-x-0 bottom-[7vh] z-10 px-5 md:bottom-[8vh] md:px-[5vw]">
          <h1 className="sr-only">
            {t.hero.greeting} {t.hero.name}
          </h1>
          <div aria-hidden="true" className="mb-[0.6vw] pl-[0.4vw]">
            <HelloLettering
              write={animate}
              delay={0.7}
              className="h-auto w-[clamp(150px,17vw,320px)] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.25)]"
            />
          </div>
          <motion.p
            aria-hidden="true"
            variants={nameVariants}
            initial={animate ? 'hidden' : false}
            animate="shown"
            className="flex select-none overflow-hidden pb-[0.06em] font-heading text-[clamp(56px,10vw,190px)] leading-[0.85] tracking-[-0.04em] text-white"
          >
            {Array.from(firstName).map((char, index) => (
              <motion.span key={`${char}-${index}`} variants={charVariants} className="inline-block">
                {char}
              </motion.span>
            ))}
          </motion.p>
        </motion.div>

        <motion.div
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          style={{ opacity: fade }}
          className="absolute bottom-6 right-6 z-20 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 md:flex"
        >
          {t.home.scroll}
          <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </motion.div>
      </section>

      {/* Hero foot: the statement and the calls to action */}
      <section className="relative bg-paper pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-8">
          <motion.h2
            initial={animate ? { opacity: 0, y: 30 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: EASE_OUT }}
            className="display-heading text-4xl leading-[1.05] md:col-span-7 md:text-6xl"
          >
            {t.hero.headline.split('. ').map((part, index, all) => (
              <span key={part} className={`block ${index === 1 ? 'italic text-secondary' : ''}`}>
                {part}
                {index < all.length - 1 ? '.' : ''}
              </span>
            ))}
          </motion.h2>
          <motion.div
            initial={animate ? { opacity: 0, y: 30 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.15 }}
            className="flex flex-col justify-end gap-8 md:col-span-5"
          >
            <p className="text-lg leading-relaxed text-secondary">{t.hero.intro}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link to="/projects" className="btn-ink">
                  {t.hero.ctaPrimary}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a href="/files/cv-averroes.pdf" download className="btn-ghost">
                  <Download className="h-4 w-4" />
                  {t.hero.ctaSecondary}
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
