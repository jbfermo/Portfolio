import { awards } from '../../content/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Awards() {
  const award = awards[0]

  return (
    <section id="awards" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
      <SectionHeading
        eyebrow="Recognition"
        title="Awards & challenges"
        description="Security work that goes beyond the classroom — and the CTF results to prove it."
      />

      <Reveal className="mt-14" delay={80}>
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            <div className="flex shrink-0 items-center gap-4">
              <div className="relative grid size-20 shrink-0 place-items-center rounded-2xl border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 shadow-[0_0_40px_rgba(94,106,210,0.15)]">
                <span className="font-mono text-2xl font-semibold text-[#A5B4FC]">02</span>
              </div>
              <div className="sm:hidden">
                <p className="font-mono text-xs tracking-widest text-subtle">{award.period}</p>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{award.title}</h3>
                <span className="hidden font-mono text-xs tracking-widest text-subtle sm:inline">
                  {award.period}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {award.detail}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {award.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  )
}
