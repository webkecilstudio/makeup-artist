import type { ReactNode } from 'react'

// Ornamen SVG garis emas/blush — transparan asli, bervariasi per section.

export type DividerVariant = 'bunga' | 'daun' | 'bintang' | 'hati' | 'mutiara'

const tengah: Record<DividerVariant, ReactNode> = {
  bunga: (
    <g fill="none" stroke="currentColor" strokeWidth="2.3">
      <circle cx="0" cy="0" r="3" fill="currentColor" stroke="none" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-9" rx="4.5" ry="8" transform={`rotate(${a})`} />
      ))}
    </g>
  ),
  daun: (
    <g fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
      <path d="M0 12 C -2 2, -2 -6, 0 -14 C 2 -6, 2 2, 0 12" />
      <path d="M0 4 C -8 2, -13 -3, -15 -10 C -7 -9, -2 -4, 0 4" />
      <path d="M0 4 C 8 2, 13 -3, 15 -10 C 7 -9, 2 -4, 0 4" />
    </g>
  ),
  bintang: (
    <path
      d="M0 -15 L3.5 -3.5 L15 0 L3.5 3.5 L0 15 L-3.5 3.5 L-15 0 L-3.5 -3.5 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
  ),
  hati: (
    <path
      d="M0 10 C -14 -2, -10 -14, 0 -6 C 10 -14, 14 -2, 0 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
  ),
  mutiara: (
    <g fill="currentColor">
      <circle cx="-16" cy="0" r="2.4" opacity="0.55" />
      <circle cx="-8" cy="0" r="3" opacity="0.8" />
      <circle cx="0" cy="0" r="3.8" />
      <circle cx="8" cy="0" r="3" opacity="0.8" />
      <circle cx="16" cy="0" r="2.4" opacity="0.55" />
    </g>
  ),
}

export function Divider({ variant = 'bunga' }: { variant?: DividerVariant }) {
  return (
    <div className="divider" aria-hidden="true">
      <span className="divider-line" />
      <svg viewBox="-24 -20 48 40" className="divider-motif">
        {tengah[variant]}
      </svg>
      <span className="divider-line" />
    </div>
  )
}

// Ranting bunga kecil untuk sudut kartu / judul.
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M6 54 C 34 40, 66 26, 112 8" opacity="0.7" />
      <path d="M30 42 C 26 32, 28 24, 34 18 C 38 27, 37 36, 30 42" />
      <path d="M56 31 C 54 21, 58 13, 65 9 C 67 19, 64 27, 56 31" />
      <path d="M82 21 C 82 12, 87 6, 94 4 C 94 13, 90 19, 82 21" />
      <circle cx="112" cy="8" r="4" fill="currentColor" stroke="none" opacity="0.85" />
      <circle cx="100" cy="13" r="2.6" fill="currentColor" stroke="none" opacity="0.6" />
    </svg>
  )
}

// Kilau bintang melayang di hero.
export function Sparkles() {
  const titik = [
    { left: '8%', top: '18%', s: 14, d: '0s' },
    { left: '86%', top: '14%', s: 18, d: '0.8s' },
    { left: '78%', top: '66%', s: 12, d: '1.6s' },
    { left: '14%', top: '74%', s: 16, d: '2.2s' },
    { left: '50%', top: '8%', s: 10, d: '1.1s' },
    { left: '94%', top: '42%', s: 11, d: '2.8s' },
  ]
  return (
    <div className="sparkles" aria-hidden="true">
      {titik.map((t, i) => (
        <svg
          key={i}
          viewBox="-15 -15 30 30"
          style={{ left: t.left, top: t.top, width: t.s, height: t.s, animationDelay: t.d }}
        >
          <path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z" fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}
