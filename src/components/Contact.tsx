import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Link as LinkIcon } from 'lucide-react'
import { useLanguage } from '../i18n'
import { contactChannels } from '../data/profile'
import { EASE_OUT } from '../lib/motion'
import MaskText from './motion/MaskText'
import Magnetic from './motion/Magnetic'
import CopyEmail from './CopyEmail'
import { InstagramGlyph, WhatsappGlyph } from './icons'

export default function Contact({ headline }: { headline?: string }) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  const email = contactChannels.find((channel) => channel.id === 'email' && channel.enabled)
  const instagram = contactChannels.find((channel) => channel.id === 'instagram' && channel.enabled)
  const whatsapp = contactChannels.find((channel) => channel.id === 'whatsapp' && channel.enabled)
  // LinkedIn stays hidden until `enabled: true` is set in src/data/profile.ts.
  const linkedin = contactChannels.find((channel) => channel.id === 'linkedin' && channel.enabled)

  return (
    <section id="contact" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="grain relative overflow-hidden rounded-[2rem] bg-ink px-6 py-24 text-paper md:rounded-[2.5rem] md:px-16 md:py-36">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10),transparent_65%)]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/50">{t.contact.eyebrow}</p>
          <MaskText
            as="h2"
            text={headline ?? t.contact.headline}
            className="mt-4 block font-heading text-5xl font-medium leading-[1] tracking-[-0.03em] md:text-8xl"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65"
          >
            {t.contact.supportingText}
          </motion.p>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {email && (
              <Magnetic>
                <CopyEmail variant="light" />
              </Magnetic>
            )}
            {instagram && (
              <Magnetic>
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-paper/25 px-5 py-4 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper sm:px-7 sm:text-base"
                >
                  <InstagramGlyph className="h-5 w-5" />
                  {instagram.value}
                </a>
              </Magnetic>
            )}
            {whatsapp && (
              <Magnetic>
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${whatsapp.label} ${whatsapp.value}`}
                  className="inline-flex items-center gap-3 rounded-full border border-paper/25 px-5 py-4 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper sm:px-7 sm:text-base"
                >
                  <WhatsappGlyph className="h-5 w-5" />
                  {whatsapp.value}
                </a>
              </Magnetic>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-paper/25 px-7 py-4 text-base font-semibold text-paper transition-colors duration-300 hover:border-paper"
              >
                <LinkIcon className="h-5 w-5" />
                {linkedin.value}
              </a>
            )}
          </div>

          {email && (
            <a
              href={email.href}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm text-paper/55 transition-colors duration-300 hover:text-paper"
            >
              {t.footer.sendEmail}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
