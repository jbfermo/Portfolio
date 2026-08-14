import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    el.style.setProperty('--spot-opacity', '1')
  }, [])

  const handleMouseLeave = useCallback(() => {
    ref.current?.style.setProperty('--spot-opacity', '0')
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={reduced ? undefined : handleMouseMove}
      onMouseLeave={reduced ? undefined : handleMouseLeave}
      className={`card-base card-hover relative overflow-hidden rounded-2xl ${className}`}
    >
      {!reduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: 'var(--spot-opacity, 0)',
            background:
              'radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(94,106,210,0.15), transparent 70%)',
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
