import type { ReactNode } from 'react'

/** An endless, slow horizontal ribbon. Content is rendered twice for a seamless loop. */
export default function Marquee({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] ${className}`}>
      <div className="animate-marquee flex shrink-0 items-center group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
