import { useEffect, useState } from 'react'
import { navLinks, profile } from '../../content/portfolio'
import { Button } from '../ui/Button'
import { Close, Download, Menu } from '../ui/icons'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
<<<<<<< HEAD
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden ${
=======
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
        scrolled
          ? 'border-b border-white/[0.06] bg-[#050506]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506]"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.04] font-mono text-xs font-semibold text-[#6872D9] shadow-highlight">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-200 hover:bg-white/[0.05] hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button href={profile.resumeUrl} variant="secondary" size="sm" className="hidden md:inline-flex" download>
            <Download className="text-base" />
            Resume
          </Button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-lg text-foreground transition-colors hover:bg-white/[0.06] md:hidden"
          >
            {open ? <Close className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-white/[0.06] bg-[#050506]/95 backdrop-blur-xl transition-all duration-200 ease-out md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-white/[0.05]"
            >
              {link.label}
            </a>
          ))}
          <Button href={profile.resumeUrl} variant="secondary" className="mt-3 w-full" download>
            <Download className="text-base" />
            Download Resume
          </Button>
        </div>
      </div>
    </header>
  )
}
