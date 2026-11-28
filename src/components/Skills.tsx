import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n'
import { skillCategories } from '../data/skills'
import { EASE_OUT } from '../lib/motion'
import SectionHeader from './motion/SectionHeader'

export default function Skills() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="bg-paper pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="container-page">
        <SectionHeader index="05" label={t.skills.eyebrow} title={`${t.skills.headline}.`} />

        <div className="mt-14 divide-y divide-border border-y border-border md:mt-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.key}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: index * 0.06 }}
              className="group grid gap-6 py-10 md:grid-cols-12 md:py-14"
            >
              <span className="font-mono text-xs text-muted md:col-span-1">{category.number}</span>
              <h3 className="font-heading text-3xl leading-tight text-ink transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:col-span-4 md:text-4xl">
                {t.skills.categories[category.key]}
              </h3>
              <div className="flex flex-wrap content-start gap-2 md:col-span-7">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
