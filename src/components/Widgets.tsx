import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { site, paket, paketKuade, kebutuhanBooking, jenisAcara, tanggalPenuh } from '../data/site'
import { IconChevronLeft, IconChevronRight, Stars } from './Icons'

/* ---------- Before / After slider ---------- */
export function BeforeAfter({ sebelum, sesudah }: { sebelum: string; sesudah: string }) {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const update = (clientX: number) => {
    const rect = ref.current!.getBoundingClientRect()
    const p = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(96, Math.max(4, p)))
  }

  return (
    <div
      ref={ref}
      className="ba"
      role="slider"
      aria-label="Geser untuk melihat sebelum dan sesudah makeup"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4))
        if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4))
      }}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        update(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <img src={sesudah} alt="Wajah sesudah makeup soft glam" className="ba-img" draggable="false" />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={sebelum} alt="Wajah sebelum makeup" className="ba-img" draggable="false" />
      </div>
      <span className="ba-label ba-label--before">Sebelum</span>
      <span className="ba-label ba-label--after">Sesudah</span>
      <div className="ba-handle" style={{ left: `${pos}%` }}>
        <span className="ba-knob" aria-hidden="true"><IconChevronLeft className="icon icon-knob" /><IconChevronRight className="icon icon-knob" /></span>
      </div>
    </div>
  )
}

/* ---------- Testimoni carousel ---------- */
interface TestimoniItem {
  nama: string
  acara: string
  foto: string
  teks: string
}

export function TestimoniCarousel({ items }: { items: TestimoniItem[] }) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 4500)
    return () => clearInterval(t)
  }, [paused, items.length])

  const item = items[idx]
  return (
    <div
      className="testi"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="testi-card" key={idx}>
        <div className="testi-stars" aria-label="Rating 5 dari 5"><Stars className="stars-row stars-row--besar" /></div>
        <p className="testi-text">“{item.teks}”</p>
        <div className="testi-person">
          <img src={item.foto} alt={item.nama} />
          <div>
            <strong>{item.nama}</strong>
            <span>{item.acara}</span>
          </div>
        </div>
      </div>
      <div className="testi-nav">
        <button type="button" aria-label="Testimoni sebelumnya" onClick={() => setIdx((idx - 1 + items.length) % items.length)}><IconChevronLeft className="icon icon-nav" /></button>
        <div className="testi-dots">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Testimoni ${i + 1}`}
              className={i === idx ? 'active' : ''}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
        <button type="button" aria-label="Testimoni berikutnya" onClick={() => setIdx((idx + 1) % items.length)}><IconChevronRight className="icon icon-nav" /></button>
      </div>
    </div>
  )
}

/* ---------- Kalender + form booking ---------- */
const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const NAMA_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

function fmtTanggal(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
function fmtIndo(iso: string) {
  if (!iso) return '-'
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${NAMA_BULAN[m - 1]} ${y}`
}

interface FormState {
  nama: string
  tanggal: string
  acara: string
  lokasi: string
  orang: number | string
  catatan: string
}

interface BookingProps {
  paketTerpilih: string
  setPaketTerpilih: (value: string) => void
  kebutuhan: string
  setKebutuhan: (value: string) => void
}

export function Booking({ paketTerpilih, setPaketTerpilih, kebutuhan, setKebutuhan }: BookingProps) {
  const hariIni = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])
  const [offsetBulan, setOffsetBulan] = useState(0)
  const [form, setForm] = useState<FormState>({ nama: '', tanggal: '', acara: 'Wedding', lokasi: '', orang: 1, catatan: '' })
  const [error, setError] = useState('')

  // Contoh tanggal penuh: dari data + beberapa tanggal mendatang
  // agar demo kalender langsung terlihat. Ganti pola ini dengan
  // jadwal aslimu di src/data/site.ts (tanggalPenuh).
  const penuh = useMemo(() => {
    const set = new Set(tanggalPenuh)
    ;[6, 9, 13, 20, 27, 34].forEach((n) => {
      const d = new Date(hariIni)
      d.setDate(d.getDate() + n)
      set.add(fmtTanggal(d))
    })
    return set
  }, [hariIni])

  const bulanTampil = new Date(hariIni.getFullYear(), hariIni.getMonth() + offsetBulan, 1)
  const jumlahHari = new Date(bulanTampil.getFullYear(), bulanTampil.getMonth() + 1, 0).getDate()
  const hariPertama = bulanTampil.getDay()
  const sel: (Date | null)[] = []
  for (let i = 0; i < hariPertama; i++) sel.push(null)
  for (let d = 1; d <= jumlahHari; d++) sel.push(new Date(bulanTampil.getFullYear(), bulanTampil.getMonth(), d))

  const ubah = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }))

  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.nama.trim()) return setError('Isi nama dulu ya.')
    if (!form.tanggal) return setError('Pilih tanggal acara di kalender dulu ya.')
    if (penuh.has(form.tanggal)) return setError('Tanggal itu sudah penuh, pilih tanggal lain ya.')
    setError('')
    const baris = [
      `Halo ${site.brand}, saya mau booking ${kebutuhan.toLowerCase()}.`,
      '',
      `Nama: ${form.nama}`,
      `Tanggal acara: ${fmtIndo(form.tanggal)}`,
      `Kebutuhan: ${kebutuhan}`,
      `Jenis acara: ${form.acara}`,
      `Paket: ${paketTerpilih || 'Belum memilih (minta rekomendasi)'}`,
      `Lokasi: ${form.lokasi || '-'}`,
      `Jumlah orang: ${form.orang}`,
      form.catatan ? `Catatan: ${form.catatan}` : null,
      '',
      'Apakah tanggal tersebut masih tersedia? Terima kasih.',
    ].filter(Boolean)
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(baris.join('\n'))}`, '_blank', 'noopener')
  }

  return (
    <div className="booking-grid">
      <div className="calendar card">
        <div className="calendar-head">
          <button type="button" aria-label="Bulan sebelumnya" disabled={offsetBulan === 0} onClick={() => setOffsetBulan(offsetBulan - 1)}><IconChevronLeft className="icon icon-nav" /></button>
          <strong>{NAMA_BULAN[bulanTampil.getMonth()]} {bulanTampil.getFullYear()}</strong>
          <button type="button" aria-label="Bulan berikutnya" disabled={offsetBulan >= 2} onClick={() => setOffsetBulan(offsetBulan + 1)}><IconChevronRight className="icon icon-nav" /></button>
        </div>
        <div className="calendar-days">
          {NAMA_HARI.map((h) => (
            <span key={h} className="calendar-dow">{h}</span>
          ))}
          {sel.map((d, i) => {
            if (!d) return <span key={`kosong-${i}`} />
            const iso = fmtTanggal(d)
            const lewat = d < hariIni
            const isPenuh = penuh.has(iso)
            const terpilih = form.tanggal === iso
            return (
              <button
                key={iso}
                type="button"
                disabled={lewat || isPenuh}
                className={`calendar-date ${isPenuh ? 'penuh' : ''} ${terpilih ? 'terpilih' : ''} ${lewat ? 'lewat' : ''}`}
                aria-label={`${fmtIndo(iso)}${isPenuh ? ' (penuh)' : ''}`}
                onClick={() => ubah('tanggal', iso)}
              >
                {d.getDate()}
              </button>
            )
          })}
        </div>
        <div className="calendar-legend">
          <span><i className="dot dot-tersedia" /> Tersedia</span>
          <span><i className="dot dot-penuh" /> Penuh</span>
          <span><i className="dot dot-terpilih" /> Pilihanmu</span>
        </div>
        <p className="calendar-note">Tanggal penuh contoh untuk demo — jadwal asli mengikuti konfirmasi WhatsApp.</p>
      </div>

      <form className="booking-form card" onSubmit={kirim} noValidate>
        <label>
          Nama kamu
          <input value={form.nama} onChange={(e) => ubah('nama', e.target.value)} placeholder="cth. Sekar Ayu" autoComplete="name" />
        </label>
        <label>
          Kebutuhan kamu
          <select value={kebutuhan} onChange={(e) => setKebutuhan(e.target.value)}>
            {kebutuhanBooking.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <div className="form-row">
          <label>
            Tanggal acara
            <input type="date" value={form.tanggal} min={fmtTanggal(hariIni)} onChange={(e) => ubah('tanggal', e.target.value)} />
          </label>
          <label>
            Jenis acara
            <select value={form.acara} onChange={(e) => ubah('acara', e.target.value)}>
              {jenisAcara.map((j) => (
                <option key={j}>{j}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-row">
          <label>
            Paket
            <select value={paketTerpilih} onChange={(e) => setPaketTerpilih(e.target.value)}>
              <option value="">Belum memilih</option>
              <optgroup label="Paket Makeup">
                {paket.map((p) => (
                  <option key={p.nama} value={`${p.nama} (${p.harga})`}>
                    {p.nama} — {p.harga}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Paket Kuade & Pernikahan">
                {paketKuade.map((p) => (
                  <option key={p.nama} value={`${p.nama} (${p.harga})`}>
                    {p.nama} — mulai {p.harga}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          <label>
            Jumlah orang
            <input type="number" min="1" max="50" value={form.orang} onChange={(e) => ubah('orang', e.target.value)} />
          </label>
        </div>
        <label>
          Lokasi acara
          <input value={form.lokasi} onChange={(e) => ubah('lokasi', e.target.value)} placeholder="cth. Gedung Serbaguna, Surabaya" />
        </label>
        <label>
          Catatan (opsional)
          <textarea rows={3} value={form.catatan} onChange={(e) => ubah('catatan', e.target.value)} placeholder="cth. Makeup mulai jam 05.00, tema kuade blush-gold, venue gedung…" />
        </label>
        {form.tanggal && <p className="form-selected">Tanggal dipilih: <strong>{fmtIndo(form.tanggal)}</strong>{penuh.has(form.tanggal) ? ' — sudah penuh' : ' — tersedia'}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary btn-block">Kirim Booking via WhatsApp</button>
        <p className="form-note">Tombol ini membuka WhatsApp dengan pesan yang sudah terisi rapi. Belum ada pembayaran di website ini.</p>
      </form>
    </div>
  )
}
