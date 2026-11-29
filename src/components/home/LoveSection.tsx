import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../i18n'
import { interestCategories } from '../../data/interests'
import { EASE_OUT } from '../../lib/motion'
import SectionHeader from '../motion/SectionHeader'
import ScrubText from '../motion/ScrubText'
import Marquee from '../motion/Marquee'

/**
 * The organisations I learned and led at, as their own logos (background removed, trimmed).
 * Heights are tuned per shape so wide wordmarks and tall emblems read at a similar visual weight.
 */
const orgLogos = [
  { name: 'WA-Tech Imtion', src: '/images/logos/watech.webp', height: 'h-9 md:h-11' },
  { name: 'Ikatan Pelajar Muhammadiyah (IPM)', src: '/images/logos/ipm.webp', height: 'h-14 md:h-[4.25rem]' },
  { name: 'Galeri Investasi Syariah UIN Sunan Gunung Djati', src: '/images/logos/gis-uin.webp', height: 'h-14 md:h-[4.25rem]' },
  { name: 'Amphibi Studio', src: '/images/logos/amphibi-studio.webp', height: 'h-11 md:h-14' },
  { name: 'Peacesantren Welas Asih', src: '/images/logos/welas-asih.webp', height: 'h-11 md:h-[3.25rem]' },
  { name: 'Galeri Investasi Edukasi PWA', src: '/images/logos/gie-pwa.webp', height: 'h-10 md:h-12' },
]

function Spark() {
  return (
    <svg viewBox="0 0 24 24" className="mx-10 h-3.5 w-3.5 shrink-0 text-ink/25 md:mx-14" aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  )
}

/** (01) What I love — a scroll-lit statement, three interest columns and a ribbon of the places I learned. */
export default function LoveSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="love" className="relative overflow-hidden bg-paper py-24 md:py-36">
      <div className="container-page">
        <SectionHeader index="01" label={t.home.loveLabel} title={t.home.loveHeadline} />

        <ScrubText
          text={t.hero.intro}
          className="mt-14 max-w-5xl font-heading text-3xl leading-[1.18] tracking-[-0.015em] text-ink md:mt-20 md:text-[3.4rem]"
        />

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:mt-28 md:grid-cols-3">
          {interestCategories.map((category, index) => (
            <motion.article
              key={category.key}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: index * 0.12 }}
              className="group relative bg-paper p-8 transition-colors duration-700 ease-out-expo hover:bg-ink md:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted transition-colors duration-700 group-hover:text-paper/50">
                  0{index + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-ink transition-all duration-700 ease-out-expo group-hover:scale-[3] group-hover:bg-paper" />
              </div>
              <h3 className="mt-16 font-heading text-[1.75rem] leading-tight text-ink transition-colors duration-700 group-hover:text-paper">
                {t.interests.categories[category.key]}
              </h3>
              <ul className="mt-6 space-y-2.5">
                {category.items.map((item, itemIndex) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-secondary transition-all duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-paper/75"
                    style={{ transitionDelay: `${itemIndex * 30}ms` }}
                  >
                    <span className="h-px w-3 bg-current opacity-50" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-24 md:mt-32">
        <p className="eyebrow mb-6 text-center">{t.home.marqueeLabel}</p>
        <Marquee className="py-2">
          {orgLogos.map((logo) => (
            <span key={logo.src} className="flex items-center">
              <img
                src={logo.src}
                alt={logo.name}
                title={logo.name}
                loading="lazy"
                draggable={false}
                className={`${logo.height} w-auto select-none opacity-60 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0`}
              />
              <Spark />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
