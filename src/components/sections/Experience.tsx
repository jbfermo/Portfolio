import { experience } from '../../content/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] bg-[#020203]/60"
    >
      <div className="divider-line absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Experience"
              title="Where I've worked"
              description="Software roles spanning central banking, research systems, and global workplace services."
            />
          </div>

          <ol className="relative space-y-12 border-l border-white/[0.08]">
            {experience.map((item, index) => (
              <Reveal key={item.company + item.role} as="li" delay={index * 80} className="relative pl-8">
                <span
                  className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-[#5E6AD2] ring-4 ring-[#5E6AD2]/20"
                  aria-hidden
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
                  <span className="font-mono text-xs tracking-wider text-subtle">{item.period}</span>
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                  <span className="font-medium text-[#A5B4FC]">{item.company}</span>
                  <span className="text-subtle">·</span>
                  <span>{item.location}</span>
                </p>
                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-[#5E6AD2]/60" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
