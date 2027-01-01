# Ayudia Makeup & Decoration — Template MUA + Kuade Pernikahan

Template landing page Makeup Artist (MUA) sekaligus dekorasi kuade/pelaminan
pernikahan gaya soft glam elegan
(ivory, blush rose, champagne gold) dengan stack **React + Vite**,
dibuat untuk katalog jasa pembuatan website Webkecil Studio.
Semua data contoh bersifat fiktif dan siap diganti per klien.

## Fitur

- Header sticky + menu mobile, hero animasi bertahap, statistik hitung naik
- Layanan unggulan (Wedding, Lamaran, Wisuda, Party, Bridesmaid, Makeup Class,
  Dekorasi Kuade, Paket Pernikahan Lengkap)
- Portofolio galeri dengan filter kategori + lightbox
- Slider before–after interaktif (drag HP/mouse, tombol panah keyboard)
- Paket dua kategori (tab): Paket Makeup + add-on, dan Paket Kuade &
  Pernikahan (Kuade Aja, Dekorasi Full Set, Kuade Full Set + Makeup,
  Paket Lengkap gratis fotografer seharian + cetak album kolase 20 halaman
  + 50 foto 4R) lengkap dengan tabel perbandingan; tombol Pilih Paket
  mengisi form booking otomatis termasuk pilihan kebutuhannya
- Tentang MUA, keunggulan, testimoni carousel otomatis
- Cara booking + ketentuan DP/reschedule
- Kalender cek tanggal (tanggal penuh ditandai & tidak bisa dipilih)
  + form booking yang membentuk pesan WhatsApp rapi
- FAQ accordion, area layanan, CTA penutup, tombol WhatsApp melayang
- Animasi scroll-reveal halus, menghormati `prefers-reduced-motion`
- Font OFL dibundel lokal (Allura, Playfair Display, Jost) — tanpa CDN

## Menjalankan

```bash
npm install
npm run dev
```

Lalu buka alamat yang ditampilkan Vite (biasanya http://localhost:5173).

## Mengganti data klien

Semua isi ada di **satu file**: `src/data/site.js` — nama brand,
nomor WhatsApp, layanan, paket makeup & paket kuade/dekorasi + harga,
portofolio, testimoni,
tanggal penuh, area layanan, dan FAQ. File itu sudah diberi
komentar Bahasa Indonesia di tiap bagian.

Foto ada di `public/images/`. Ganti file dengan nama yang sama
(hero-bride.jpg, wedding-1.jpg, before.jpg, after.jpg, dst.)
atau ubah path-nya di `src/data/site.js`.

Catatan kalender: selain daftar `tanggalPenuh` di data, komponen
kalender menandai beberapa tanggal mendatang sebagai contoh penuh
agar demo terlihat hidup. Hapus pola contoh itu di
`src/components/Widgets.jsx` bila jadwal aslimu sudah diisi.

## Build

```bash
npm run build
```

Hasilnya di folder `dist/`, siap di-upload ke hosting statis apa pun.

## Deploy ke GitHub Pages

`vite.config.js` sudah memakai `base: './'`, jadi hasil build aman
dibuka dari subfolder repo (mis. `namakamu.github.io/nama-repo/`).

Cara paling sederhana:

1. Buat repo baru di GitHub.
2. Upload **isi folder `dist/`** ke repo tersebut
   (atau push source-nya lalu build dengan GitHub Actions).
3. Buka **Settings → Pages**, pilih **Deploy from a branch**,
   branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu sebentar, situsmu online di
   `https://namakamu.github.io/nama-repo/`.

Untuk domain sendiri, tambahkan custom domain di Settings → Pages
dan arahkan DNS domainmu ke GitHub Pages.

---

Template oleh **Webkecil Studio** — jasa pembuatan website UMKM &
personal branding.
