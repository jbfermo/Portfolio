import { useId } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const id = useId()
  return (
    <Reveal className="max-w-2xl">
      <p
        className="mb-4 font-mono text-xs tracking-widest text-[#5E6AD2] uppercase"
        id={id}
      >
        {eyebrow}
      </p>
      <h2 className="text-gradient-headline text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
