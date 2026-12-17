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
<<<<<<< HEAD
        'reveal transition-all duration-700',
=======
        'transition-all duration-700',
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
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
