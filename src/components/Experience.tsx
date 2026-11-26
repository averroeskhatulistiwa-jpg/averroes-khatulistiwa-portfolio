import { useLanguage } from '../i18n'
import { experience } from '../data/experience'
import FadeIn from './FadeIn'

export default function Experience() {
  const { language, t } = useLanguage()

  return (
    <section id="experience" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
          {t.experience.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">
          {t.experience.headline}
        </h2>

        <div className="relative mt-12 space-y-16">
          <div className="absolute bottom-0 left-[15px] top-2 w-px bg-accent-primary/30" aria-hidden="true" />

          {experience.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.1} className="relative pl-12">
              <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary/10 font-mono text-xs font-semibold text-accent-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="absolute left-[14px] top-[14px] h-2 w-2 rounded-full bg-accent-primary" />

              <h3 className="font-heading text-xl font-bold text-primary md:text-2xl">
                {entry.organization}
              </h3>
              {entry.affiliation && (
                <p className="mt-1 text-sm text-secondary">{entry.affiliation}</p>
              )}
              <p className="mt-2 text-sm font-medium text-accent-primary">
                {entry.positions.map((position) => position[language]).join(' → ')}
              </p>
              {(entry.type || entry.period) && (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {entry.type && (
                    <span className="rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 font-mono text-xs font-medium text-accent-primary">
                      {entry.type}
                    </span>
                  )}
                  {entry.period && (
                    <span className="font-mono text-xs text-secondary">{entry.period[language]}</span>
                  )}
                </div>
              )}
              <p className="mt-3 leading-relaxed text-secondary">{entry.description[language]}</p>

              {entry.responsibilities && (
                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-primary/60">
                    {t.experience.responsibilitiesLabel}
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-secondary">
                    {entry.responsibilities.map((item) => (
                      <li key={item[language]}>{item[language]}</li>
                    ))}
                  </ul>
                </div>
              )}

              {entry.skills && (
                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-primary/60">
                    {t.experience.skillsLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {entry.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-3 py-1 text-xs font-medium text-accent-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
