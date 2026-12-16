import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section'
}

export function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>(0.15, true)
  const reduced = usePrefersReducedMotion()
  const Tag = as as React.ElementType

  const style = reduced
    ? undefined
    : { transitionDelay: `${delay}ms` }

  return (
    <Tag
      ref={ref}
      style={style}
      className={[
        'reveal transition-all duration-700',
        reduced || inView
          ? 'translate-y-0 opacity-100'
          : 'translate-y-6 opacity-0',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  )
}
