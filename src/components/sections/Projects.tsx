import { projects } from '../../content/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SpotlightCard } from '../ui/SpotlightCard'
import { ArrowUpRight } from '../ui/icons'

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects that ship"
        description="A mix of applied ML research and full-stack engineering — each one built to work, not just to demo."
      />

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[minmax(190px,auto)]">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={(index % 3) * 80}
            className={
              project.featured
                ? 'md:col-span-4 md:row-span-2'
                : index === 1 || index === 2
                  ? 'md:col-span-2'
                  : 'md:col-span-3'
            }
          >
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-widest text-subtle">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-xs font-medium text-muted transition-colors duration-200 hover:text-[#A5B4FC]"
                  >
                    {link.label}
                    <ArrowUpRight className="text-sm" />
                  </a>
                ))}
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              {project.featured && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    ['90.67%', 'accuracy'],
                    ['78,916', 'posts'],
                    ['p < 0.001', 'vs BERT-base'],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5"
                    >
                      <p className="font-mono text-sm font-semibold text-[#A5B4FC]">{value}</p>
                      <p className="mt-0.5 font-mono text-[10px] tracking-wider text-subtle uppercase">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
