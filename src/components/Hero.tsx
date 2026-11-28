import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { EASE_OUT } from '../lib/motion'
import Magnetic from './motion/Magnetic'

const CUTOUT = '/images/averroes-hero-cutout.webp'

const lineVariants: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.035 } },
}
const charVariants: Variants = {
  hidden: { y: '105%' },
  shown: { y: '0%', transition: { duration: 1.2, ease: EASE_OUT } },
}

function NameLines({ first, last, sheen = false, animate }: { first: string; last: string; sheen?: boolean; animate: boolean }) {
  const lines = [
    { text: first, className: 'self-start pl-[2vw]', delay: 0.55 },
    { text: last, className: 'self-end pr-[1vw]', delay: 0.75 },
  ]
  return (
    <div
      className={`pointer-events-none flex select-none flex-col font-heading font-medium leading-[0.86] tracking-[-0.035em] ${
        sheen ? '' : 'text-ink'
      } text-[clamp(60px,14.6vw,236px)]`}
      aria-hidden="true"
    >
      {lines.map((line) => (
        <motion.span
          key={line.text}
          className={`flex overflow-hidden pb-[0.06em] ${line.className}`}
          variants={lineVariants}
          initial={animate ? 'hidden' : false}
          animate="shown"
          transition={{ delayChildren: line.delay }}
        >
          {Array.from(line.text).map((char, index) => (
            <motion.span key={`${char}-${index}`} variants={charVariants} className={`inline-block ${sheen ? 'hero-name-sheen' : ''}`}>
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const animate = !reduce
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const stageY = useTransform(progress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const stageScale = useTransform(progress, [0, 1], [1, reduce ? 1 : 0.94])
  const glowScale = useTransform(progress, [0, 1], [1, reduce ? 1 : 1.35])
  const sideOpacity = useTransform(progress, [0, 0.35], [1, 0])

  const [first, ...rest] = t.hero.name.split(' ')
  const last = rest.join(' ')

  const nameMask: CSSProperties = {
    WebkitMaskImage: `url(${CUTOUT}), linear-gradient(to top, transparent 0%, #000 26%)`,
    maskImage: `url(${CUTOUT}), linear-gradient(to top, transparent 0%, #000 26%)`,
    WebkitMaskSize: 'var(--photo-w) auto, 100% 100%',
    maskSize: 'var(--photo-w) auto, 100% 100%',
    WebkitMaskPosition: '50% 100%, 0 0',
    maskPosition: '50% 100%, 0 0',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskComposite: 'source-in',
    maskComposite: 'intersect',
  }

  return (
    <>
      {/* --photo-w drives both the <img> and the mask that clips the silver letters to the silhouette. */}
      <section
        ref={ref}
        className="relative h-[100svh] min-h-[640px] overflow-hidden bg-paper [--photo-w:min(96vw,470px)] md:[--photo-w:clamp(300px,44vw,640px)]"
      >
        {/* Soft monochrome light behind the portrait */}
        <motion.div
          style={{ scale: glowScale }}
          className="pointer-events-none absolute left-1/2 top-[56%] h-[115vmin] w-[115vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#efeee9_42%,rgba(247,246,243,0)_70%)]"
        />
        <div className="pointer-events-none absolute left-1/2 top-[56%] h-[78vmin] w-[78vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.06]" />
        <div className="pointer-events-none absolute left-1/2 top-[56%] h-[104vmin] w-[104vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/[0.05]" />

        <motion.div style={{ y: stageY, scale: stageScale }} className="absolute inset-0 origin-bottom">
          {/* Layer A — the name, behind the portrait */}
          <div className="absolute inset-x-0 bottom-[3vh] z-10 flex flex-col px-3 md:px-6">
            <motion.p
              initial={animate ? { clipPath: 'inset(0 100% 0 0)' } : false}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
              className="mb-1 pl-[3vw] font-script text-[clamp(30px,4.4vw,64px)] leading-none text-ink md:mb-0"
            >
              {t.hero.greeting.toLowerCase()}
            </motion.p>
            <h1 className="sr-only">{t.hero.name}</h1>
            <NameLines first={first} last={last} animate={animate} />
          </div>

          {/* The portrait — centred by a static wrapper so motion's transform never fights the centring */}
          <div className="absolute bottom-0 left-1/2 z-20 w-[var(--photo-w)] -translate-x-1/2">
            <motion.img
              src={CUTOUT}
              alt={t.hero.name}
              width={775}
              height={950}
              fetchPriority="high"
              initial={animate ? { opacity: 0, y: 70, filter: 'blur(12px)' } : false}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.1 }}
              className="block h-auto w-full [mask-image:linear-gradient(to_bottom,#000_74%,transparent_100%)]"
            />
          </div>

          {/* Layer B — the same name in silver, visible only where it crosses the portrait */}
          <div className="absolute inset-0 z-30" style={nameMask}>
            <div className="absolute inset-x-0 bottom-[3vh] flex flex-col px-3 md:px-6">
              <motion.p
                aria-hidden="true"
                initial={animate ? { clipPath: 'inset(0 100% 0 0)' } : false}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
                className="mb-1 pl-[3vw] font-script text-[clamp(30px,4.4vw,64px)] leading-none md:mb-0"
              >
                <span className="hero-name-sheen">{t.hero.greeting.toLowerCase()}</span>
              </motion.p>
              <NameLines first={first} last={last} sheen animate={animate} />
            </div>
          </div>
        </motion.div>

        {/* Mobile header note */}
        <motion.div
          initial={animate ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 1.1 }}
          style={{ opacity: sideOpacity }}
          className="absolute inset-x-0 top-24 z-40 flex flex-col items-center gap-3 px-6 text-center lg:hidden"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs text-ink backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-ink" />
            {t.home.available}
          </span>
          <p className="max-w-[16rem] font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-secondary">{t.hero.subheadline}</p>
        </motion.div>

        {/* Editorial side notes */}
        <motion.div style={{ opacity: sideOpacity }} className="pointer-events-none absolute inset-x-0 top-[22vh] z-40 hidden lg:block">
          <div className="mx-auto flex max-w-[1400px] justify-between px-10">
            <motion.ol
              initial={animate ? { opacity: 0, x: -20 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: 1.1 }}
              className="space-y-3"
            >
              {t.hero.focusAreas.map((area) => (
                <li key={area.number} className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-muted">{area.number}</span>
                  <span className="max-w-[13rem] text-sm leading-snug text-ink">{area.label}</span>
                </li>
              ))}
            </motion.ol>
            <motion.div
              initial={animate ? { opacity: 0, x: 20 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: 1.2 }}
              className="pointer-events-auto flex flex-col items-end gap-3 text-right"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs text-ink backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
                </span>
                {t.home.available}
              </span>
              <p className="max-w-[14rem] text-sm leading-snug text-secondary">{t.hero.subheadline}</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          style={{ opacity: sideOpacity }}
          className="absolute bottom-6 right-6 z-40 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary md:flex"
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
