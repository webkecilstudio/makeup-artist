import { useEffect, useRef, useState } from 'react'
import Reveal, { Counter } from './components/Reveal'
import { Divider, Sprig, Sparkles, type DividerVariant } from './components/Ornaments'
import { BeforeAfter, TestimoniCarousel, Booking } from './components/Widgets'
import { IconArrowRight, IconCheck, IconSparkle, IconMapPin, IconX, IconPlus, IconMinus, NamedIcon, Stars, IconInstagram, IconTikTok } from './components/Icons'
import {
  site, layanan, kategoriPortofolio, portofolio, beforeAfter, paket, addOn, paketKuade, perbandinganKuade,
  tentang, keunggulan, testimoni, caraBooking, ketentuan, faq, areaLayanan, infoTransport,
} from './data/site'

const waLink = (teks: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(teks)}`

interface SectionHeadProps {
  eyebrow: string
  judul: string
  sub?: string
  divider?: DividerVariant
}

function SectionHead({ eyebrow, judul, sub, divider = 'bunga' }: SectionHeadProps) {
  return (
    <Reveal className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{judul}</h2>
      <Divider variant={divider} />
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  )
}

interface PaketRingkas {
  nama: string
  harga: string
}

type GaleriItem = (typeof portofolio)[number]

export default function App() {
  const [menuBuka, setMenuBuka] = useState(false)
  const [filter, setFilter] = useState('Semua')
  const [lightbox, setLightbox] = useState<GaleriItem | null>(null)
  const [paketTerpilih, setPaketTerpilih] = useState('')
  const [kebutuhan, setKebutuhan] = useState('Makeup saja')
  const [tabPaket, setTabPaket] = useState('makeup')
  const [faqBuka, setFaqBuka] = useState(0)
  const [headerPadat, setHeaderPadat] = useState(false)
  const bookingRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setHeaderPadat(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const pilihPaket = (p: PaketRingkas, kebutuhanPaket = 'Makeup saja') => {
    setPaketTerpilih(`${p.nama} (${p.harga})`)
    setKebutuhan(kebutuhanPaket)
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const kebutuhanDariPaketKuade: Record<string, string> = {
    'Kuade Aja': 'Kuade saja',
    'Dekorasi Full Set': 'Dekorasi full set',
    'Kuade Full Set + Makeup': 'Kuade full set + makeup',
    'Paket Lengkap + Fotografer & Album': 'Paket lengkap + fotografer & album',
  }

  const galeri = filter === 'Semua' ? portofolio : portofolio.filter((p) => p.kategori === filter)

  return (
    <div className="app">
      {/* ---------- Header ---------- */}
      <header className={`header ${headerPadat ? 'header--padat' : ''}`}>
        <a href="#beranda" className="logo">
          <span className="logo-script">{site.brandScript}</span>
          <span className="logo-sub">{site.tagline}</span>
        </a>
        <nav className={`nav ${menuBuka ? 'nav--buka' : ''}`}>
          <a href="#portofolio" onClick={() => setMenuBuka(false)}>Portofolio</a>
          <a href="#paket" onClick={() => setMenuBuka(false)}>Paket</a>
          <a href="#kuade" onClick={() => setMenuBuka(false)}>Kuade & Dekorasi</a>
          <a href="#testimoni" onClick={() => setMenuBuka(false)}>Testimoni</a>
          <a href="#faq" onClick={() => setMenuBuka(false)}>FAQ</a>
          <a href="#booking" className="btn btn-primary btn-nav" onClick={() => setMenuBuka(false)}>Booking</a>
        </nav>
        <button
          type="button"
          className="burger"
          aria-label={menuBuka ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuBuka}
          onClick={() => setMenuBuka(!menuBuka)}
        >
          <span /><span /><span />
        </button>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="hero" id="beranda">
        <Sparkles />
        <div className="hero-inner">
          <div className="hero-text">
            <p className="eyebrow hero-anim" style={{ animationDelay: '0.05s' }}>{site.hero.eyebrow} · {site.kota}</p>
            <h1 className="hero-anim" style={{ animationDelay: '0.18s' }}>
              Tampil <em>memukau</em>, pelaminan pun <em>mempesona</em>
            </h1>
            <p className="hero-sub hero-anim" style={{ animationDelay: '0.32s' }}>{site.hero.sub}</p>
            <div className="hero-rating hero-anim" style={{ animationDelay: '0.44s' }}>
              <Stars />
              <strong>{site.hero.rating}</strong>
              <span>· {site.hero.jumlahKlien}</span>
            </div>
            <div className="hero-cta hero-anim" style={{ animationDelay: '0.56s' }}>
              <a href="#booking" className="btn btn-primary">Cek Tanggal</a>
              <a href="#portofolio" className="btn btn-outline">Lihat Portofolio</a>
            </div>
          </div>
          <div className="hero-photo hero-anim" style={{ animationDelay: '0.3s' }}>
            <div className="hero-frame">
              <img src={site.hero.foto} alt="Pengantin dengan makeup soft glam Ayudia Makeup & Decoration" />
            </div>
            <Sprig className="hero-sprig" />
            <div className="hero-badge">
              <span className="hero-badge-script">Makeup + Kuade</span>
              <span>satu vendor · semua beres</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Statistik ---------- */}
      <section className="stats">
        <div className="container stats-grid">
          {site.statistik.map((s, i) => (
            <Reveal key={s.label} delay={i * 110} className="stat">
              <strong>
                <Counter nilai={s.nilai} akhiran={s.akhiran} desimal={s.desimal} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Layanan ---------- */}
      <section className="section" id="layanan">
        <div className="container">
          <SectionHead eyebrow="Layanan" judul="Untuk setiap momen spesial" sub="Makeup, kuade, dekorasi full set, sampai paket lengkap dengan fotografer — semua dari satu vendor." divider="bunga" />
          <div className="layanan-grid">
            {layanan.map((l, i) => (
              <Reveal key={l.nama} delay={(i % 3) * 110} variant="zoom">
                <article className="layanan-card card">
                  <div className="layanan-foto">
                    <img src={l.foto} alt={l.nama} loading="lazy" />
                  </div>
                  <div className="layanan-isi">
                    <h3>{l.nama}</h3>
                    <p>{l.desc}</p>
                    <div className="layanan-bawah">
                      <strong>{l.harga}</strong>
                      <a href="#booking" className="layanan-link">Booking <IconArrowRight className="icon icon-arrow" /></a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Portofolio ---------- */}
      <section className="section section--alt" id="portofolio">
        <div className="container">
          <SectionHead eyebrow="Portofolio" judul="Hasil karya terbaru" sub="Geser kategorinya, klik foto untuk melihat lebih besar." divider="daun" />
          <Reveal className="filter-bar">
            {kategoriPortofolio.map((k) => (
              <button key={k} type="button" className={filter === k ? 'active' : ''} onClick={() => setFilter(k)}>
                {k}
              </button>
            ))}
          </Reveal>
          <div className="galeri-grid" key={filter}>
            {galeri.map((p, i) => (
              <button
                key={p.foto + p.judul}
                type="button"
                className="galeri-item"
                style={{ animationDelay: `${i * 70}ms` }}
                onClick={() => setLightbox(p)}
              >
                <img src={p.foto} alt={`${p.judul} — ${p.kategori}`} loading="lazy" />
                <span className="galeri-caption">
                  <strong>{p.judul}</strong>
                  <small>{p.kategori}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Before After ---------- */}
      <section className="section">
        <div className="container ba-layout">
          <Reveal variant="left" className="ba-text">
            <p className="eyebrow">Before — After</p>
            <h2>Transformasi yang tetap terasa seperti kamu</h2>
            <Divider variant="bintang" />
            <p>{beforeAfter.catatan}</p>
            <ul className="check-list">
              {['Complexion flawless tanpa terasa tebal', 'Menutup jerawat & bekasnya dengan natural', 'Warna menyatu dengan tone kulitmu'].map((t) => (
                <li key={t}><IconCheck className="icon icon-check" /> {t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="zoom" className="ba-wrap">
            <BeforeAfter sebelum={beforeAfter.sebelum} sesudah={beforeAfter.sesudah} />
          </Reveal>
        </div>
      </section>

      {/* ---------- Paket Makeup & Kuade ---------- */}
      <section className="section section--alt" id="paket">
        <div className="container">
          <SectionHead eyebrow="Paket & Harga" judul="Makeup, kuade, atau sekalian semuanya" sub="Harga transparan, tanpa biaya tersembunyi. Klik Pilih Paket, form booking langsung terisi." divider="mutiara" />
          <Reveal className="paket-tabs" role="tablist" aria-label="Kategori paket">
            <button type="button" role="tab" aria-selected={tabPaket === 'makeup'} className={tabPaket === 'makeup' ? 'active' : ''} onClick={() => setTabPaket('makeup')}>
              Paket Makeup
            </button>
            <button type="button" role="tab" aria-selected={tabPaket === 'kuade'} className={tabPaket === 'kuade' ? 'active' : ''} onClick={() => setTabPaket('kuade')} id="kuade">
              Paket Kuade & Pernikahan
            </button>
          </Reveal>

          {tabPaket === 'makeup' ? (
            <div key="makeup">
              <div className="paket-grid">
                {paket.map((p, i) => (
                  <Reveal key={p.nama} delay={(i % 3) * 110} variant="up">
                    <article className={`paket-card card ${p.unggulan ? 'paket-card--unggulan' : ''}`}>
                      {p.unggulan && <span className="paket-badge">Paling diminati</span>}
                      <h3>{p.nama}</h3>
                      <p className="paket-harga">
                        {p.harga}
                        <small> {p.satuan}</small>
                      </p>
                      <ul>
                        {p.fitur.map((f) => (
                          <li key={f}><IconCheck className="icon icon-check" /> <span>{f}</span></li>
                        ))}
                      </ul>
                      <button type="button" className={`btn ${p.unggulan ? 'btn-primary' : 'btn-outline'} btn-block`} onClick={() => pilihPaket(p)}>
                        Pilih Paket
                      </button>
                    </article>
                  </Reveal>
                ))}
              </div>
              <Reveal className="addon card">
                <h3>Add-on Makeup</h3>
                <ul>
                  {addOn.map((a) => (
                    <li key={a.nama}>
                      <span>{a.nama}</span>
                      <strong>{a.harga}</strong>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ) : (
            <div key="kuade">
              <div className="kuade-grid">
                {paketKuade.map((p, i) => (
                  <Reveal key={p.nama} delay={(i % 2) * 110} variant="up">
                    <article className={`kuade-card card ${p.unggulan ? 'paket-card--unggulan' : ''}`}>
                      {p.badge && <span className="paket-badge">{p.badge}</span>}
                      <div className="kuade-foto">
                        <img src={p.foto} alt={`Contoh ${p.nama}`} loading="lazy" />
                      </div>
                      <div className="kuade-isi">
                        <h3>{p.nama}</h3>
                        <p className="kuade-ringkas">{p.ringkas}</p>
                        <p className="paket-harga">
                          <small>Mulai </small>
                          {p.harga}
                          <small> {p.satuan}</small>
                        </p>
                        <ul>
                          {p.fitur.map((f) => (
                            <li key={f}><IconCheck className="icon icon-check" /> <span>{f}</span></li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className={`btn ${p.unggulan || p.badge ? 'btn-primary' : 'btn-outline'} btn-block`}
                          onClick={() => pilihPaket(p, kebutuhanDariPaketKuade[p.nama] || 'Kuade saja')}
                        >
                          Pilih Paket Ini
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <Reveal className="banding card">
                <h3>Perbandingan singkat</h3>
                <div className="banding-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Termasuk</th>
                        {paketKuade.map((p) => (
                          <th key={p.nama} scope="col">{p.nama.replace(' + Fotografer & Album', ' Lengkap')}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {perbandinganKuade.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          {row.nilai.map((v, i) => (
                            <td key={i} className={v ? 'ya' : 'tidak'} aria-label={v ? 'Termasuk' : 'Tidak termasuk'}>
                              {v ? <IconCheck className="icon icon-check" /> : '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="banding-note">Semua paket kuade sudah termasuk jasa pasang-bongkar dan survei venue gratis di area layanan.</p>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Tentang ---------- */}
      <section className="section">
        <div className="container tentang-layout">
          <Reveal variant="zoom" className="tentang-foto">
            <img src={tentang.foto} alt={`${tentang.nama} sedang mengaplikasikan makeup`} loading="lazy" />
            <Sprig className="tentang-sprig" />
          </Reveal>
          <Reveal variant="right" className="tentang-text">
            <p className="eyebrow">Tentang Saya</p>
            <h2>
              Halo, aku <span className="script-accent">{tentang.nama.split(' ')[0]}</span>
            </h2>
            <p className="tentang-peran">{tentang.nama} · {tentang.peran}</p>
            {tentang.cerita.map((c) => (
              <p key={c.slice(0, 24)}>{c}</p>
            ))}
            <div className="chip-row">
              {tentang.sertifikasi.map((s) => (
                <span key={s} className="chip"><IconSparkle className="icon icon-chip" /> {s}</span>
              ))}
            </div>
            <p className="brand-label">Produk premium yang dipakai</p>
            <div className="brand-row">
              {tentang.brandProduk.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Keunggulan ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Kenapa Ayudia" judul="Makeup & dekorasi, biar kami yang bekerja" divider="hati" />
          <div className="unggul-grid">
            {keunggulan.map((k, i) => (
              <Reveal key={k.judul} delay={(i % 3) * 110}>
                <article className="unggul-card card">
                  <span className="unggul-ikon" aria-hidden="true"><NamedIcon nama={k.ikon} className="icon icon-unggul" /></span>
                  <h3>{k.judul}</h3>
                  <p>{k.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimoni ---------- */}
      <section className="section" id="testimoni">
        <div className="container">
          <SectionHead eyebrow="Testimoni" judul="Kata mereka" divider="bunga" />
          <Reveal variant="zoom">
            <TestimoniCarousel items={testimoni} />
          </Reveal>
        </div>
      </section>

      {/* ---------- Cara booking ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Cara Booking" judul="Empat langkah mudah" divider="daun" />
          <div className="langkah-grid">
            {caraBooking.map((c, i) => (
              <Reveal key={c.judul} delay={i * 120}>
                <article className="langkah-card card">
                  <span className="langkah-nomor">{i + 1}</span>
                  <h3>{c.judul}</h3>
                  <p>{c.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="ketentuan">{ketentuan}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Booking ---------- */}
      <section className="section" id="booking" ref={bookingRef}>
        <div className="container">
          <SectionHead
            eyebrow="Cek Tanggal & Booking"
            judul="Amankan tanggalmu"
            sub="Tanggal cantik cepat penuh, terutama akhir pekan — untuk makeup maupun kuade. Pilih tanggal yang tersedia lalu kirim form-nya."
            divider="bintang"
          />
          <Reveal variant="up">
            <Booking paketTerpilih={paketTerpilih} setPaketTerpilih={setPaketTerpilih} kebutuhan={kebutuhan} setKebutuhan={setKebutuhan} />
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--alt" id="faq">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" judul="Sering ditanyakan" divider="mutiara" />
          {faq.map((f, i) => (
            <Reveal key={f.tanya} delay={i * 60}>
              <div className={`faq-item card ${faqBuka === i ? 'faq-item--buka' : ''}`}>
                <button type="button" aria-expanded={faqBuka === i} onClick={() => setFaqBuka(faqBuka === i ? -1 : i)}>
                  <span>{f.tanya}</span>
                  <span className="faq-icon" aria-hidden="true">{faqBuka === i ? <IconMinus className="icon icon-faq" /> : <IconPlus className="icon icon-faq" />}</span>
                </button>
                <div className="faq-jawaban">
                  <p>{f.jawab}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Area ---------- */}
      <section className="section">
        <div className="container area-wrap">
          <SectionHead eyebrow="Area Layanan" judul="Kami datang ke lokasimu" divider="hati" />
          <Reveal className="chip-row chip-row--center">
            {areaLayanan.map((a) => (
              <span key={a} className="chip chip--area"><IconMapPin className="icon icon-chip" /> {a}</span>
            ))}
          </Reveal>
          <Reveal>
            <p className="area-note">{infoTransport}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA penutup ---------- */}
      <section className="cta">
        <img src="images/kuade-modern.jpg" alt="" className="cta-bg" loading="lazy" />
        <div className="cta-overlay" />
        <Reveal className="cta-isi">
          <p className="script-accent cta-script">Your day, your glow, your stage</p>
          <h2>Tanggalmu masih tersedia?</h2>
          <p>Chat sekarang untuk cek ketersediaan makeup & kuade, konsultasi look dan tema dekorasi gratis. Tanpa komitmen.</p>
          <div className="hero-cta hero-cta--center">
            <a className="btn btn-primary" href={waLink(`Halo ${site.brand}, saya mau tanya ketersediaan tanggal untuk makeup dan kuade/dekorasi.`)} target="_blank" rel="noreferrer">
              Chat WhatsApp
            </a>
            <a className="btn btn-light btn-icon" href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Instagram ${site.instagram}`}>
              <IconInstagram className="icon" />
            </a>
            <a className="btn btn-light btn-icon" href={site.tiktokUrl} target="_blank" rel="noreferrer" aria-label={`TikTok ${site.tiktok}`}>
              <IconTikTok className="icon" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <p className="logo logo--footer">
              <span className="logo-script">{site.brandScript}</span>
              <span className="logo-sub">{site.tagline}</span>
            </p>
            <p>Makeup soft glam, dekorasi kuade, dan paket pernikahan lengkap dengan fotografer & album cetak di {site.kota}.</p>
          </div>
          <div>
            <h3>Menu</h3>
            <a href="#portofolio">Portofolio</a>
            <a href="#paket">Paket Makeup</a>
            <a href="#kuade">Paket Kuade & Dekorasi</a>
            <a href="#testimoni">Testimoni</a>
            <a href="#booking">Booking</a>
          </div>
          <div>
            <h3>Kontak</h3>
            <a href={waLink(`Halo ${site.brand}, saya mau tanya-tanya dulu.`)} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">Instagram {site.instagram}</a>
            <a href={site.tiktokUrl} target="_blank" rel="noreferrer">TikTok {site.tiktok}</a>
            <span>{site.email}</span>
            <span>{site.jamOperasional}</span>
          </div>
        </div>
        <p className="footer-bottom">© {new Date().getFullYear()} {site.brand} · Dibuat dengan ♥ oleh Webkecil Studio</p>
      </footer>

      {/* WhatsApp melayang */}
      <a
        className="wa-float"
        href={waLink(`Halo ${site.brand}, saya mau tanya ketersediaan tanggal makeup / kuade.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp Ayudia Makeup & Decoration"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.4.7 2.9 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3a9.7 9.7 0 0 1-1.5-5.1C7.5 10.4 11.3 6.6 16 6.6s8.5 3.8 8.5 8.5-3.8 9.6-8.5 9.6zm4.7-6.4c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1a7.9 7.9 0 0 1-3.9-3.4c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a12.6 12.6 0 0 0 4.9 4.4c1.8.9 2.5 1 3.4.8.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"
          />
        </svg>
      </a>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" role="dialog" aria-label={lightbox.judul} onClick={() => setLightbox(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.foto} alt={`${lightbox.judul} — ${lightbox.kategori}`} />
            <figcaption>
              <strong>{lightbox.judul}</strong> · {lightbox.kategori}
            </figcaption>
          </figure>
          <button type="button" className="lightbox-close" aria-label="Tutup" onClick={() => setLightbox(null)}><IconX className="icon" /></button>
        </div>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map((f) => ({
              '@type': 'Question',
              name: f.tanya,
              acceptedAnswer: { '@type': 'Answer', text: f.jawab },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  )
}
