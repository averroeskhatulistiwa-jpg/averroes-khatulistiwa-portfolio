import { useLanguage } from '../i18n'
import { skillCategories } from '../data/skills'
import FadeIn from './FadeIn'

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
          {t.skills.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">
          {t.skills.headline}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <FadeIn
              key={category.key}
              delay={index * 0.1}
              className="relative overflow-hidden rounded-2xl border border-border bg-cream p-6"
            >
              <span className="font-mono text-4xl font-bold text-accent-primary/15">
                {category.number}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-primary">
                {t.skills.categories[category.key]}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
