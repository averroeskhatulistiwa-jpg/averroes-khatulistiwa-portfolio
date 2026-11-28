import { useLanguage } from '../i18n'
import { interestCategories } from '../data/interests'
import FadeIn from './FadeIn'

export default function Interests() {
  const { t } = useLanguage()

  return (
    <section id="interests" className="bg-paper pb-24 md:pb-36">
      <div className="container-page">
        <p className="eyebrow">{t.interests.eyebrow}</p>
        <h2 className="display-heading mt-3 text-4xl md:text-5xl">{t.interests.headline}</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {interestCategories.map((category, index) => (
            <FadeIn key={category.key} delay={index * 0.1}>
              <h3 className="font-heading text-xl text-ink">{t.interests.categories[category.key]}</h3>
              <ul className="mt-4 space-y-2 border-l border-line pl-4">
                {category.items.map((item) => (
                  <li key={item} className="text-[15px] text-secondary">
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
