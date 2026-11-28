import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n'

/** A soft "View" disc that trails the pointer over anything marked data-cursor="view" (desktop only). */
export default function CursorFollower() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false)
  const [finePointer] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const enabled = finePointer && !reduce
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40, mass: 0.5 })
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target as Element | null
      setActive(Boolean(target?.closest?.('[data-cursor="view"]')))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block" aria-hidden="true">
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="-ml-11 -mt-11 flex items-center justify-center rounded-full bg-ink/90 text-xs font-medium uppercase tracking-[0.14em] text-paper backdrop-blur [height:88px] [width:88px]"
          >
            {t.projects.viewButton}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
