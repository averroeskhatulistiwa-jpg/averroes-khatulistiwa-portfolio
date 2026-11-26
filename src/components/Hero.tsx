import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import FadeIn from './FadeIn'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="bg-cream px-4 pb-8 pt-8 md:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-dark p-8 md:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-accent-secondary/10 blur-3xl" />

        <FadeIn className="relative flex flex-col-reverse items-center gap-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl text-center md:text-left">
            <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
              {t.hero.greeting}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold uppercase tracking-wide text-cream sm:text-5xl md:text-6xl">
              {t.hero.name}
            </h1>
            <p className="mt-4 text-lg font-medium text-cream/90">{t.hero.subheadline}</p>
            <p className="mt-2 font-heading text-xl text-cream md:text-2xl">{t.hero.headline}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream/70 md:text-base">
              {t.hero.intro}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Link
                to="/projects"
                className="rounded-full bg-accent-primary px-6 py-3 text-center text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
              >
                {t.hero.ctaPrimary}
              </Link>
              <a
                href="/files/cv-averroes.pdf"
                download
                className="rounded-full border border-cream/30 px-6 py-3 text-center text-sm font-semibold text-cream transition-colors duration-300 hover:border-cream"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-cream/10 pt-6 sm:grid-cols-3">
              {t.hero.focusAreas.map((area) => (
                <div key={area.number} className="text-left">
                  <p className="font-mono text-xs text-accent-primary">{area.number}</p>
                  <p className="mt-1 text-sm text-cream/80">{area.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-48 w-48 shrink-0 overflow-hidden rounded-2xl border border-cream/10 bg-cream/5 sm:h-64 sm:w-64 md:h-72 md:w-72">
            <img
              src="/images/averroes-hero.jpg"
              alt={t.hero.name}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
