import { Link as LinkIcon, Mail } from 'lucide-react'
import { useLanguage } from '../i18n'
import { contactChannels } from '../data/profile'
import FadeIn from './FadeIn'

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Contact() {
  const { t } = useLanguage()

  const email = contactChannels.find((channel) => channel.id === 'email' && channel.enabled)
  const instagram = contactChannels.find((channel) => channel.id === 'instagram' && channel.enabled)
  const linkedin = contactChannels.find((channel) => channel.id === 'linkedin' && channel.enabled)

  return (
    <section id="contact" className="bg-dark px-6 py-24 text-cream">
      <FadeIn className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-sm uppercase tracking-widest text-accent-primary">
          {t.contact.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-4xl font-bold uppercase tracking-wide md:text-5xl">
          {t.contact.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/70">{t.contact.supportingText}</p>

        <div className="mt-10 flex flex-col items-center gap-4">
          {email && (
            <a
              href={email.href}
              className="inline-flex items-center gap-2 rounded-full bg-accent-primary px-8 py-4 text-base font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              <Mail className="h-5 w-5" />
              {email.value}
            </a>
          )}

          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-4 text-base font-semibold text-cream transition-colors duration-300 hover:border-cream"
            >
              <InstagramGlyph className="h-5 w-5" />
              {instagram.value}
            </a>
          )}

          {/*
            LinkedIn card — intentionally disabled until the profile link is finalized.
            Flip `enabled: true` and fill in `value`/`href` on the "linkedin" entry
            in src/data/profile.ts to turn this back on.
          */}
          {linkedin && (
            <a
              href={linkedin.href}
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-4 text-base font-semibold text-cream transition-colors duration-300 hover:border-cream"
            >
              <LinkIcon className="h-5 w-5" />
              {linkedin.value}
            </a>
          )}
        </div>
      </FadeIn>
    </section>
  )
}
