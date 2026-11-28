import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import { profile } from '../data/profile'

type Variant = 'dark' | 'light'

const styles: Record<Variant, { pill: string; chip: string }> = {
  // Dark pill for light backgrounds, light pill for dark backgrounds.
  dark: { pill: 'bg-ink text-paper hover:bg-black', chip: 'bg-ink text-paper' },
  light: { pill: 'bg-paper text-ink hover:bg-white', chip: 'bg-paper text-ink' },
}

/** Copies via a temporary off-screen textarea; works where the async Clipboard API is blocked. */
function legacyCopy(text: string): boolean {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-9999px'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(area)
  return ok
}

/** Email pill: one click copies the address, with a brief "Copied!" confirmation. */
export default function CopyEmail({ variant = 'dark', className = '' }: { variant?: Variant; className?: string }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const confirm = () => {
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      confirm()
      return
    } catch {
      // Async Clipboard API missing or permission denied — try the legacy path below.
    }
    if (legacyCopy(profile.email)) {
      confirm()
      return
    }
    // Nothing could copy: open the mail app instead so the click still does something useful.
    window.location.href = `mailto:${profile.email}`
  }

  return (
    <div className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={copy}
        title={t.footer.copyEmail}
        aria-label={`${t.footer.copyEmail}: ${profile.email}`}
        className={`group inline-flex max-w-full items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold transition-colors duration-300 sm:px-8 sm:text-base ${styles[variant].pill}`}
      >
        <span className="truncate">{profile.email}</span>
        <span className="relative flex h-4 w-4 shrink-0 items-center justify-center opacity-70 transition-opacity group-hover:opacity-100">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </span>
      </button>

      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] shadow-lg ${styles[variant].chip}`}
          >
            {t.footer.copied}
          </motion.span>
        )}
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">
        {copied ? t.footer.copied : ''}
      </span>
    </div>
  )
}
