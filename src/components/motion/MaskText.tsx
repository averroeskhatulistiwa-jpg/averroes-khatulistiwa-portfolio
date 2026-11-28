import { motion, useReducedMotion } from 'framer-motion'
import type { ElementType } from 'react'
import { EASE_OUT } from '../../lib/motion'

interface MaskTextProps {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean
}

/** Words slide up from behind an invisible baseline, one after another. */
export default function MaskText({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: MaskTextProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const trigger = immediate ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.6 } }

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial={reduce ? false : 'hidden'}
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
            <motion.span
              className="inline-block will-change-transform"
              variants={{ hidden: { y: '110%' }, shown: { y: '0%' } }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
