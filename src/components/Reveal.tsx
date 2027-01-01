import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

// Muncul halus saat elemen masuk viewport.
// variant: up | zoom | left | right | fade
export type RevealVariant = 'up' | 'zoom' | 'left' | 'right' | 'fade'

interface RevealProps {
  children?: ReactNode
  variant?: RevealVariant
  delay?: number
  className?: string
  as?: ElementType
  style?: CSSProperties
  role?: string
  'aria-label'?: string
}

export default function Reveal({ children, variant = 'up', delay = 0, className = '', as: Tag = 'div', ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

interface CounterProps {
  nilai: number
  akhiran?: string
  desimal?: boolean
}

// Angka statistik menghitung naik saat terlihat.
export function Counter({ nilai, akhiran = '', desimal = false }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [tampil, setTampil] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const mulai = performance.now()
        const durasi = 1400
        const langkah = (t: number) => {
          const p = Math.min(1, (t - mulai) / durasi)
          const eased = 1 - Math.pow(1 - p, 3)
          setTampil(nilai * eased)
          if (p < 1) raf = requestAnimationFrame(langkah)
        }
        raf = requestAnimationFrame(langkah)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [nilai])

  const teks = desimal ? tampil.toFixed(1).replace('.', ',') : Math.round(tampil).toLocaleString('id-ID')
  return (
    <span ref={ref}>
      {teks}
      {akhiran}
    </span>
  )
}
