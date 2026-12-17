import { useEffect, useRef } from 'react'
import { highlights, profile } from '../../content/portfolio'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { ArrowRight, Download, Sparkle } from '../ui/icons'
import { Reveal } from '../ui/Reveal'

<<<<<<< HEAD
function downloadPortfolioPdf() {
  window.print()
}

=======
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
function CodeWindow() {
  return (
    <div className="card-base edge-highlight overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="size-3 rounded-full bg-white/[0.08]" />
        <span className="size-3 rounded-full bg-white/[0.08]" />
        <span className="size-3 rounded-full bg-white/[0.08]" />
        <span className="ml-3 font-mono text-xs text-subtle">jesella.py</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-relaxed">
        <pre className="text-muted">
          <code>
            <span className="text-[#6872D9]">from</span> ml <span className="text-[#6872D9]">import</span>{' '}
            <span className="text-[#A5B4FC]">FineTune</span>
            {'\n\n'}
            model = <span className="text-[#A5B4FC]">FineTune</span>(
            {'\n'}  base=<span className="text-[#7DD3A8]">"distilbert"</span>,
            {'\n'}  accuracy=<span className="text-[#F0B45E]">0.9067</span>,
            {'\n'}  stack=[<span className="text-[#7DD3A8]">"pytorch"</span>, <span className="text-[#7DD3A8]">"fastapi"</span>],
            {'\n'}  scope=<span className="text-[#7DD3A8]">"full-stack + security"</span>,
            {'\n'})
            {'\n'}
            model.<span className="text-[#A5B4FC]">deploy</span>()
          </code>
        </pre>
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3">
        <span className="font-mono text-xs text-[#7DD3A8]">● ready</span>
        <span className="font-mono text-xs text-subtle">python · 90.67% acc</span>
      </div>
    </div>
  )
}

export function Hero() {
  const contentRef = useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    let ticking = false

    const update = () => {
      ticking = false
      const el = contentRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight + window.innerHeight
      const p = Math.min(Math.max(-rect.top / total, 0), 1)
      el.style.opacity = String(1 - p)
      el.style.transform = `translateY(${p * 80}px) scale(${1 - p * 0.04})`
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reduced])

  return (
    <section
      id="top"
<<<<<<< HEAD
      className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8 print:min-h-0 print:py-8"
    >
      <div ref={contentRef} className="hero-content grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
=======
      className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8"
    >
      <div ref={contentRef} className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
        <div>
          <Reveal>
            <Badge>
              <Sparkle className="text-sm" />
              {profile.role}
            </Badge>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-gradient-headline mt-6 text-5xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              {profile.firstName}
              <br />
              Fermo
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={240}>
<<<<<<< HEAD
            <div className="mt-10 flex flex-wrap items-center gap-3 print:hidden">
=======
            <div className="mt-10 flex flex-wrap items-center gap-3">
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
              <Button href="#projects" variant="primary">
                View Projects
                <ArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
              <Button href={profile.resumeUrl} download>
                <Download className="text-base" />
                Download Resume
              </Button>
<<<<<<< HEAD
              <Button onClick={downloadPortfolioPdf}>
                <Download className="text-base" />
                Download Portfolio (PDF)
              </Button>
=======
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 font-mono text-xs tracking-wider text-subtle">
                  <span className="size-1 rounded-full bg-[#5E6AD2]" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

<<<<<<< HEAD
        <Reveal delay={200} className={reduced ? 'print:hidden' : 'hidden lg:block print:hidden'}>
=======
        <Reveal delay={200} className={reduced ? '' : 'hidden lg:block'}>
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
          <CodeWindow />
        </Reveal>
      </div>

<<<<<<< HEAD
      <div className="mt-20 hidden justify-center md:flex print:hidden" aria-hidden>
=======
      <div className="mt-20 hidden justify-center md:flex" aria-hidden>
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/[0.12] p-1.5">
          <div className="h-2 w-1 rounded-full bg-[#5E6AD2] animate-pulse" />
        </div>
      </div>
    </section>
  )
}
