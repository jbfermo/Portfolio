import { skillGroups } from '../../content/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-white/[0.06]">
      <div className="divider-line absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Toolbox"
          title="The stack I work with"
          description="Comfortable across the machine-learning and web stack, with a security mindset in everything I build."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
                <p className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                  {group.title}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:border-[#5E6AD2]/30 hover:text-[#A5B4FC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
