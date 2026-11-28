import MaskText from './MaskText'
import FadeIn from '../FadeIn'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  className?: string
  align?: 'left' | 'center'
}

/** "(02) RECENT WORK" in mono, then a large serif title that ends with a full stop. */
export default function SectionHeader({ index, label, title, className = '', align = 'left' }: SectionHeaderProps) {
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <FadeIn>
        <p className="eyebrow">
          <span className="text-muted">({index})</span>&nbsp;&nbsp;{label}
        </p>
      </FadeIn>
      <MaskText
        as="h2"
        text={title}
        delay={0.1}
        className="display-heading mt-3 block text-5xl leading-[1.02] md:text-7xl"
      />
    </div>
  )
}
