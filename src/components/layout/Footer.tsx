import { profile } from '../../content/portfolio'
import { GitHub, LinkedIn } from '../ui/icons'

export function Footer() {
  const socialIcons = { GitHub: GitHub, LinkedIn: LinkedIn }

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="divider-line absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.role}</p>
          </div>
<<<<<<< HEAD
          <div className="flex items-center gap-2 print:hidden">
=======
          <div className="flex items-center gap-2">
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-lg border border-white/[0.06] bg-white/[0.04] text-muted transition-all duration-200 hover:border-white/[0.1] hover:bg-white/[0.08] hover:text-foreground"
                >
                  {Icon && <Icon className="text-base" />}
                </a>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-subtle">
            © {new Date().getFullYear()} {profile.name}. Built with precision.
          </p>
          <p className="font-mono text-xs text-subtle">
            {profile.credential}
          </p>
        </div>
      </div>
    </footer>
  )
}
