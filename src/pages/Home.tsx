import { Link } from 'react-router-dom'
import { ArrowRight, User, Briefcase, Sparkles, FolderKanban, Mail } from 'lucide-react'
import Hero from '../components/Hero'
import FadeIn from '../components/FadeIn'
import { useLanguage } from '../i18n'

const exploreCards = [
  { to: '/about', navKey: 'about' as const, cardKey: 'about' as const, Icon: User },
  { to: '/experience', navKey: 'experience' as const, cardKey: 'experience' as const, Icon: Briefcase },
  { to: '/skills', navKey: 'skills' as const, cardKey: 'skills' as const, Icon: Sparkles },
  { to: '/projects', navKey: 'projects' as const, cardKey: 'projects' as const, Icon: FolderKanban },
  { to: '/contact', navKey: 'contact' as const, cardKey: 'contact' as const, Icon: Mail },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <>
      <Hero />

      <section className="bg-cream px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
            {t.home.exploreEyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">
            {t.home.exploreHeadline}
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exploreCards.map(({ to, navKey, cardKey, Icon }, index) => (
              <FadeIn key={to} delay={index * 0.08}>
                <Link
                  to={to}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary">
                      {t.nav[navKey]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                      {t.home.cards[cardKey]}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-primary transition-all duration-300 group-hover:gap-2">
                      {t.projects.viewButton}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
