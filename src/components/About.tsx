import { useLanguage } from '../i18n'
import FadeIn from './FadeIn'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="bg-cream">
      <div className="mx-auto grid max-w-6xl md:grid-cols-2">
        <FadeIn className="flex flex-col items-center justify-center gap-6 bg-dark px-10 py-16 md:items-start">
          <div className="h-40 w-40 overflow-hidden rounded-2xl border border-cream/10 bg-cream/5 sm:h-48 sm:w-48">
            <img
              src="/images/averroes-about.jpeg"
              alt={t.hero.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-primary">
            {t.about.label}
          </p>
        </FadeIn>

        <FadeIn
          delay={0.15}
          className="flex flex-col justify-center gap-4 bg-cream px-10 py-16 md:p-16"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
            {t.about.eyebrow}
          </p>
          <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl">
            {t.about.headline}
          </h2>
          {t.about.bio.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-secondary">
              {paragraph}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  )
}
