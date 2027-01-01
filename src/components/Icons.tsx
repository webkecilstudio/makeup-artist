import type { ComponentType } from 'react'

// Ikon SVG tegas: stroke tebal (2.5 pada viewBox 24) atau filled,
// supaya tetap terbaca jelas di layar HP.
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

interface IconProps {
  className?: string
}

export function IconArrowRight({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 12h15" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  )
}
export function IconChevronLeft({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m14.5 4.5-7.5 7.5 7.5 7.5" />
    </svg>
  )
}
export function IconChevronRight({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m9.5 4.5 7.5 7.5-7.5 7.5" />
    </svg>
  )
}
export function IconCheck({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={3}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  )
}
export function IconX({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={2.8}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}
export function IconPlus({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={2.8}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  )
}
export function IconMinus({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={2.8}>
      <path d="M4 12h16" />
    </svg>
  )
}
export function IconStar({ className = 'icon' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3-1.1-6.4L.4 9.4l6.5-.9z" />
    </svg>
  )
}
export function Stars({ className = 'stars-row' }: IconProps) {
  return (
    <span className={className} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <IconStar key={i} className="icon icon-star" />
      ))}
    </span>
  )
}
export function IconSparkle({ className = 'icon' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2l1.9 6.6L21 12l-7.1 3.4L12 22l-1.9-6.6L3 12l7.1-3.4z" />
    </svg>
  )
}
export function IconClock({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}
export function IconFlower({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
      <path d="M12 3.5c1.8 2 1.8 4.6 0 6.2-1.8-1.6-1.8-4.2 0-6.2Z" />
      <path d="M20.5 12c-2 1.8-4.6 1.8-6.2 0 1.6-1.8 4.2-1.8 6.2 0Z" />
      <path d="M12 20.5c-1.8-2-1.8-4.6 0-6.2 1.8 1.6 1.8 4.2 0 6.2Z" />
      <path d="M3.5 12c2-1.8 4.6-1.8 6.2 0-1.6 1.8-4.2 1.8-6.2 0Z" />
    </svg>
  )
}
export function IconHome({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m3.5 11 8.5-7.5L20.5 11" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  )
}
export function IconHeart({ className = 'icon' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.3.9 4.4 2.4C13.1 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z" />
    </svg>
  )
}
export function IconChat({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" />
      <path d="M8.5 10.5h7M8.5 14h4.5" />
    </svg>
  )
}
export function IconMapPin({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.8" fill="currentColor" stroke="none" />
    </svg>
  )
}
export function IconCamera({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 8h2.5l2-2.5h7L17.5 8H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="14" r="3.6" />
    </svg>
  )
}
export function IconUsers({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.4a3.5 3.5 0 0 1 0 6.2M17.8 15.4c1.6.8 2.5 2.3 2.8 4.6" />
    </svg>
  )
}
export function IconGift({ className = 'icon' }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
      <path d="M12 7c-4 0-5-1.6-5-3 0-1.2 1-2 2.2-2C11.4 2 12 4.4 12 7Zm0 0c4 0 5-1.6 5-3 0-1.2-1-2-2.2-2C12.6 2 12 4.4 12 7Z" />
    </svg>
  )
}

export function IconInstagram({ className = 'icon' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
export function IconTikTok({ className = 'icon' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16.5 3c.4 2.3 1.8 3.8 4.1 4.1v3c-1.5.1-2.9-.3-4.1-1v6.6c0 3.7-2.5 5.9-5.7 5.9-2.6 0-4.8-1.9-4.8-4.6 0-3 2.4-4.8 5.2-4.6v3.1c-1.3-.3-2.4.4-2.4 1.6 0 1 .8 1.7 1.9 1.7 1.4 0 2.3-1 2.3-2.8V3h3.5z" />
    </svg>
  )
}

const peta: Record<string, ComponentType<IconProps>> = {
  sparkles: IconSparkle,
  clock: IconClock,
  flower: IconFlower,
  home: IconHome,
  heart: IconHeart,
  chat: IconChat,
  camera: IconCamera,
  users: IconUsers,
  gift: IconGift,
  pin: IconMapPin,
}
export function NamedIcon({ nama, className = 'icon' }: { nama: string; className?: string }) {
  const Komponen = peta[nama] || IconSparkle
  return <Komponen className={className} />
}
