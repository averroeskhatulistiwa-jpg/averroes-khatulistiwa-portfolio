import { useLanguage } from '../i18n'
import { interestCategories } from '../data/interests'
import FadeIn from './FadeIn'

export default function Interests() {
  const { t } = useLanguage()

  return (
    <section id="interests" className="border-t border-border bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
          {t.interests.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">
          {t.interests.headline}
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {interestCategories.map((category, index) => (
            <FadeIn key={category.key} delay={index * 0.1}>
              <h3 className="font-heading text-lg font-bold text-primary">
                {t.interests.categories[category.key]}
              </h3>
              <ul className="mt-4 space-y-2 border-l border-border pl-4">
                {category.items.map((item) => (
                  <li key={item} className="text-sm text-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
