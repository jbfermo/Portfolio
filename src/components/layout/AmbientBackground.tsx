import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const drift = 'blob-drift 14s ease-in-out infinite'

export function AmbientBackground() {
  const reduced = usePrefersReducedMotion()

  return (
<<<<<<< HEAD
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ambient print:hidden">
=======
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ambient">
>>>>>>> c19c92a413e93f56770294cf00cf6be8c4c1923b
      {/* Grid overlay */}
      <div className="bg-grid absolute inset-0 opacity-[0.02]" />

      {/* Animated gradient blobs — pre-softened radial gradients, no filter blur */}
      <div className="absolute inset-0">
        <div
          className="absolute top-[-20%] left-1/2 size-[1100px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(94,106,210,0.22), rgba(94,106,210,0.06) 45%, transparent 72%)',
            animation: reduced ? undefined : drift,
            willChange: 'transform',
          }}
        />
        <div
          className="absolute top-[12%] left-[-18%] size-[760px] rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(139,92,246,0.13), rgba(139,92,246,0.04) 45%, transparent 72%)',
            animation: reduced ? undefined : 'blob-drift 18s ease-in-out infinite reverse',
            willChange: 'transform',
          }}
        />
        <div
          className="absolute top-[34%] right-[-18%] size-[640px] rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(99,102,241,0.11), rgba(99,102,241,0.03) 45%, transparent 72%)',
            animation: reduced ? undefined : 'blob-drift 16s ease-in-out infinite 2s',
            willChange: 'transform',
          }}
        />
        <div
          className="absolute bottom-[-12%] left-1/2 size-[880px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(94,106,210,0.09), rgba(94,106,210,0.03) 45%, transparent 72%)',
            animation: reduced ? undefined : 'pulse-glow 9s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Noise texture */}
      <div className="bg-noise absolute inset-0 opacity-[0.015]" />
    </div>
  )
}
