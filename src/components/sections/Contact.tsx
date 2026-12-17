import { profile } from '../../content/portfolio'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { ArrowUpRight, Download, Mail, MapPin, Phone } from '../ui/icons'

<<<<<<< HEAD
function downloadPortfolioPdf() {
  window.print()
}

=======
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
const contactItems = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, Icon: Phone },
  { label: 'Location', value: profile.location, Icon: MapPin },
]

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/[0.06]">
      <div className="divider-line absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <Reveal className="max-w-3xl">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
            Contact
          </p>
          <h2 className="text-gradient-headline text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Let's build something{' '}
            <span className="text-gradient-accent animate-[shimmer_6s_linear_infinite]">precise</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm open to software engineering, ML, and security roles. Have a project in
            mind, or just want to connect? My inbox is open.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {contactItems.map(({ label, value, href, Icon }, index) => {
            const inner = (
              <>
                <div className="flex size-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#A5B4FC]">
                  <Icon className="text-lg" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-xs tracking-widest text-subtle uppercase">{label}</p>
                  <p className="mt-1.5 break-all text-sm font-medium text-foreground">{value}</p>
                </div>
              </>
            )

            return (
              <Reveal key={label} delay={index * 80}>
                {href ? (
                  <a
                    href={href}
                    className="group card-base card-hover block rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="card-base rounded-2xl p-6">{inner}</div>
                )}
              </Reveal>
            )
          })}
        </div>

<<<<<<< HEAD
        <Reveal delay={120} className="mt-12 print:hidden">
=======
        <Reveal delay={120} className="mt-12">
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
          <div className="flex flex-wrap items-center gap-4">
            <Button href={profile.resumeUrl} variant="primary" download>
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
            {profile.socials.map((social) => (
              <Button key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
                <ArrowUpRight className="text-base" />
              </Button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
