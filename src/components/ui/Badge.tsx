import type { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 px-3 py-1 font-mono text-xs tracking-wider text-[#A5B4FC]">
      <span className="size-1 rounded-full bg-[#5E6AD2]" aria-hidden />
      {children}
    </span>
  )
}
