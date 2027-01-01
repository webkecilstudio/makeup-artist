// ============================================================
// DATA WEBSITE — semua isi landing page ada di file ini.
// Untuk klien baru, cukup ganti nilai di bawah ini:
// nama brand, nomor WhatsApp, layanan, paket & harga,
// portofolio, testimoni, tanggal penuh, area, dan FAQ.
// Foto ada di folder public/images/ — ganti file-nya dengan
// nama yang sama, atau ubah path-nya di sini.
// ============================================================

export const site = {
  brand: 'Ayudia Makeup & Decoration',
  brandScript: 'Ayudia',
  tagline: 'Makeup & Decoration',
  kota: 'Jawa Timur & Pulau Madura',
  // Nomor WhatsApp tujuan booking. Format internasional tanpa + dan spasi.
  whatsapp: '6281234567890',
  instagram: '@ayudia.makeup',
  instagramUrl: 'https://instagram.com/',
  tiktok: '@ayudia.makeup',
  tiktokUrl: 'https://www.tiktok.com/',
  email: 'halo@ayudiamakeup.example',
  jamOperasional: 'Setiap hari 08.00–20.00 WIB',
  hero: {
    eyebrow: 'Makeup & Dekorasi Kuade Pernikahan',
    headline: 'Tampil memukau, pelaminan pun mempesona',
    sub: 'Satu vendor untuk semuanya: makeup soft glam yang flawless, dekorasi kuade yang mempesona, sampai fotografer dan album cetak. Kamu tinggal duduk manis di hari terpentingmu.',
    foto: 'images/hero-bride.jpg',
    rating: '4,9',
    jumlahKlien: '500+ klien puas',
  },
  statistik: [
    { nilai: 8, akhiran: '+', label: 'Tahun pengalaman' },
    { nilai: 500, akhiran: '+', label: 'Klien & acara' },
    { nilai: 4.9, akhiran: '', label: 'Rating kepuasan', desimal: true },
    { nilai: 38, akhiran: '', label: 'Kota & kabupaten' },
    { nilai: 120, akhiran: '+', label: 'Kuade terpasang' },
  ],
}

export const layanan = [
  { nama: 'Wedding', foto: 'images/wedding-1.jpg', harga: 'Mulai Rp1.500.000', desc: 'Soft glam flawless untuk akad & resepsi, tahan seharian.' },
  { nama: 'Lamaran', foto: 'images/lamaran-1.jpg', harga: 'Mulai Rp450.000', desc: 'Look manis dan segar untuk momen lamaran & tunangan.' },
  { nama: 'Wisuda', foto: 'images/wisuda-1.jpg', harga: 'Mulai Rp250.000', desc: 'Fresh dan fotogenik untuk hari kelulusanmu.' },
  { nama: 'Party & Photoshoot', foto: 'images/party-1.jpg', harga: 'Mulai Rp350.000', desc: 'Glam elegan untuk pesta, prewedding, dan pemotretan.' },
  { nama: 'Bridesmaid & Keluarga', foto: 'images/bridesmaid.jpg', harga: 'Mulai Rp200.000/orang', desc: 'Makeup serasi untuk pendamping dan keluarga pengantin.' },
  { nama: 'Makeup Class', foto: 'images/makeup-class.jpg', harga: 'Mulai Rp300.000', desc: 'Belajar makeup untuk diri sendiri, privat atau grup kecil.' },
  { nama: 'Dekorasi Kuade', foto: 'images/kuade-modern.jpg', harga: 'Mulai Rp2.500.000', desc: 'Kuade/pelaminan modern, tradisional Jawa, atau garden — bunga segar & artificial, lighting, karpet.' },
  { nama: 'Paket Pernikahan Lengkap', foto: 'images/dekorasi-fullset.jpg', harga: 'Mulai Rp9.500.000', desc: 'Dekorasi full set + makeup pengantin, bisa sekalian gratis fotografer & cetak album.' },
]

// Kategori filter portofolio. Nama kategori harus sama dengan
// field "kategori" di tiap item portofolio di bawah.
export const kategoriPortofolio = ['Semua', 'Wedding', 'Wisuda', 'Lamaran', 'Party', 'Dekorasi']

export const portofolio = [
  { foto: 'images/wedding-1.jpg', kategori: 'Wedding', judul: 'Soft glam akad' },
  { foto: 'images/wisuda-1.jpg', kategori: 'Wisuda', judul: 'Fresh graduation look' },
  { foto: 'images/lamaran-1.jpg', kategori: 'Lamaran', judul: 'Sweet engagement' },
  { foto: 'images/wedding-2.jpg', kategori: 'Wedding', judul: 'Elegan berhijab' },
  { foto: 'images/party-1.jpg', kategori: 'Party', judul: 'Glam photoshoot' },
  { foto: 'images/wisuda-2.jpg', kategori: 'Wisuda', judul: 'Natural wisuda' },
  { foto: 'images/lamaran-2.jpg', kategori: 'Lamaran', judul: 'Blush lamaran' },
  { foto: 'images/wedding-3.jpg', kategori: 'Wedding', judul: 'Resepsi mewah' },
  { foto: 'images/kuade-modern.jpg', kategori: 'Dekorasi', judul: 'Kuade modern blush-gold' },
  { foto: 'images/kuade-jawa.jpg', kategori: 'Dekorasi', judul: 'Kuade tradisional Jawa' },
  { foto: 'images/dekorasi-fullset.jpg', kategori: 'Dekorasi', judul: 'Dekorasi full set venue' },
  { foto: 'images/kuade-garden.jpg', kategori: 'Dekorasi', judul: 'Kuade garden romantis' },
]

export const beforeAfter = {
  sebelum: 'images/before.jpg',
  sesudah: 'images/after.jpg',
  catatan: 'Geser untuk melihat transformasinya — kulit tetap terlihat seperti kulit, hanya versi terbaiknya.',
}

export const paket = [
  {
    nama: 'Wisuda',
    harga: 'Rp250.000',
    satuan: '/orang',
    fitur: ['Makeup soft glam', 'Bulu mata premium', 'Hairdo / hijab do sederhana', 'Touch up kit mini'],
  },
  {
    nama: 'Lamaran',
    harga: 'Rp450.000',
    satuan: '/orang',
    fitur: ['Makeup soft glam', 'Bulu mata premium', 'Hairdo / hijab do', 'Free konsultasi look', 'Touch up kit'],
  },
  {
    nama: 'Wedding Silver',
    harga: 'Rp1.500.000',
    satuan: '/pengantin',
    fitur: ['Makeup akad atau resepsi', 'Hairdo / hijab do', 'Bulu mata premium', 'Free trial makeup 1x', 'Touch up kit'],
  },
  {
    nama: 'Wedding Gold',
    harga: 'Rp2.500.000',
    satuan: '/pengantin',
    unggulan: true,
    fitur: ['Makeup akad + resepsi', 'Ganti look & hairdo/hijab do', 'Free trial makeup 1x', 'Makeup 1 orang pendamping', 'Touch up kit lengkap', 'Pendampingan sampai acara mulai'],
  },
  {
    nama: 'Wedding Platinum',
    harga: 'Rp4.000.000',
    satuan: '/pengantin',
    fitur: ['Semua isi Wedding Gold', 'Makeup 2 orang pendamping', 'Retouch di tengah acara', 'Tim asisten pribadi', 'Prioritas kunci tanggal'],
  },
]

export const addOn = [
  { nama: 'Hairdo / hijab do tambahan', harga: 'Rp100.000' },
  { nama: 'Makeup keluarga', harga: 'Rp200.000/orang' },
  { nama: 'Touch up di lokasi', harga: 'Rp150.000' },
  { nama: 'Trial makeup tambahan', harga: 'Rp200.000' },
]

export const tentang = {
  foto: 'images/mua-profile.jpg',
  nama: 'Ayudia Prameswari',
  peran: 'Founder, Lead MUA & Dekorator',
  cerita: [
    'Halo, aku Ayudia. Sudah 8 tahun aku membantu ratusan pengantin tampil percaya diri — dan bersama tim dekorasiku, kami juga merancang kuade serta dekorasi pernikahan yang membuat momen itu makin berkesan.',
    'Gaya andalanku soft glam: kulit flawless tapi tetap seperti kulit, mata berbinar, dan warna yang menyatu dengan tone wajahmu. Bukan mengubahmu jadi orang lain — menonjolkan versi terbaik dirimu.',
  ],
  sertifikasi: ['Certified Professional MUA', 'Bridal Makeup Specialist', 'Tim Dekorasi & Florist', 'Fotografer Partner'],
  brandProduk: ['Dior', 'Charlotte Tilbury', 'NARS', 'MAC', 'Make Over', 'Wardah'],
}

export const keunggulan = [
  { ikon: 'sparkles', judul: 'Tahan lama', desc: 'Complexion anti luntur dan anti crack, aman untuk acara 8–12 jam.' },
  { ikon: 'clock', judul: 'Tepat waktu', desc: 'Datang lebih awal, selesai sesuai rundown. Kamu tinggal duduk manis.' },
  { ikon: 'flower', judul: 'Higienis', desc: 'Kuas dan spons selalu bersih, produk terpisah untuk tiap klien.' },
  { ikon: 'home', judul: 'Home service', desc: 'Kami datang ke lokasimu, lengkap dengan lampu dan kursi makeup.' },
  { ikon: 'heart', judul: 'Touch up kit', desc: 'Lipstik dan bedak mini untuk menjaga look-mu sampai acara selesai.' },
  { ikon: 'chat', judul: 'Konsultasi gratis', desc: 'Diskusi look, warna gaun, tema dekorasi, dan kondisi kulit sebelum hari H.' },
  { ikon: 'users', judul: 'Satu vendor untuk semua', desc: 'Makeup, kuade, dekorasi, fotografer, dan album dari satu tim — koordinasi jauh lebih ringan.' },
  { ikon: 'pin', judul: 'Survei venue gratis', desc: 'Kami survei lokasi untuk ukur kuade dan sesuaikan dekorasi dengan ruanganmu.' },
  { ikon: 'gift', judul: 'Bongkar-pasang beres', desc: 'Tim kami pasang sebelum acara dan bongkar setelahnya. Kamu tidak perlu repot sama sekali.' },
]

export const testimoni = [
  { nama: 'Sekar Ayu', acara: 'Wedding di Surabaya', foto: 'images/avatar-1.jpg', teks: 'Ambil paket lengkap: makeup awet sampai malam, kuadenya cantik banget, fotografernya gratis pula. Album cetaknya sudah jadi dan hasilnya mewah!' },
  { nama: 'Nadia Putri', acara: 'Wisuda di Surabaya', foto: 'images/avatar-2.jpg', teks: 'Hasilnya fresh banget, nggak menor. Di foto wisuda kelihatan glowing dan tetap seperti aku.' },
  { nama: 'Rani Maharani', acara: 'Kuade & Makeup di Malang', foto: 'images/avatar-3.jpg', teks: 'Kak Ayudia sabar banget konsultasi look dan tema dekorasinya. Hari H semua beres tepat waktu, kuade-nya jadi spot foto favorit tamu.' },
]

export const caraBooking = [
  { judul: 'Cek tanggal', desc: 'Pilih tanggal acaramu di kalender dan isi form booking di bawah.' },
  { judul: 'Konsultasi', desc: 'Chat WhatsApp untuk diskusi gaya makeup, tema kuade/dekorasi, dan kebutuhan acaramu.' },
  { judul: 'Kunci tanggal', desc: 'DP 30% untuk mengamankan tanggalmu. Pelunasan maksimal H-1.' },
  { judul: 'Hari H', desc: 'Dekorasi terpasang, makeup beres, fotografer siap. Kamu tinggal duduk dan bersinar.' },
]

export const ketentuan = 'DP 30% untuk kunci tanggal (paket dekorasi DP 50% untuk persiapan material), pelunasan maksimal H-1 acara. Reschedule gratis 1x maksimal H-14. DP tidak dapat dikembalikan untuk pembatalan sepihak, tetapi bisa dialihkan ke tanggal lain sesuai ketersediaan.'

// Tanggal yang sudah penuh (format YYYY-MM-DD). Tanggal ini
// ditandai di kalender dan tidak bisa dipilih di form.
// Ganti dengan jadwal aslimu.
export const tanggalPenuh: string[] = [
  // contoh relatif: diisi otomatis juga dari pola akhir pekan
  // padat di komponen kalender; daftar ini untuk tanggal khusus.
]

export const faq = [
  { tanya: 'Berapa lama proses makeup-nya?', jawab: 'Makeup pengantin sekitar 1,5–2 jam termasuk hairdo/hijab do. Wisuda dan lamaran sekitar 45–60 menit. Kami selalu datang lebih awal agar tidak terburu-buru.' },
  { tanya: 'Bisa home service ke lokasi saya?', jawab: 'Bisa. Kami melayani home service di area layanan dengan peralatan lengkap. Untuk lokasi di luar area, ada biaya transport menyesuaikan jarak.' },
  { tanya: 'Produk apa yang dipakai?', jawab: 'Produk premium dan aman di kulit seperti Dior, Charlotte Tilbury, NARS, dan MAC, disesuaikan dengan jenis dan kondisi kulitmu.' },
  { tanya: 'Kulit saya sensitif / berjerawat, aman?', jawab: 'Aman. Sampaikan kondisi kulitmu saat konsultasi, kami siapkan skin prep dan produk yang sesuai. Jerawat dan bekasnya bisa tersamarkan dengan teknik complexion yang tepat.' },
  { tanya: 'Bagaimana cara booking dan DP?', jawab: 'Isi form booking atau chat WhatsApp, lalu DP 30% untuk kunci tanggal. Pelunasan maksimal H-1. Reschedule gratis 1x maksimal H-14.' },
  { tanya: 'Apakah ada trial makeup?', jawab: 'Ada, gratis 1x untuk paket Wedding Silver ke atas. Untuk paket lain, trial bisa ditambah sebagai add-on.' },
  { tanya: 'Bisa ambil kuade saja tanpa makeup?', jawab: 'Bisa banget. Paket Kuade Aja mulai Rp2.500.000 sudah termasuk backdrop/pelaminan, kursi pengantin, bunga, lighting dasar, dan karpet, lengkap dengan jasa pasang-bongkar.' },
  { tanya: 'Ukuran kuade dan bunganya bagaimana?', jawab: 'Kuade standar lebar 6 meter, bisa disesuaikan dengan venue setelah survei gratis. Bunga kombinasi segar dan artificial premium agar tetap cantik dari pagi sampai malam; full bunga segar bisa request.' },
  { tanya: 'Paket lengkap gratis fotografer itu termasuk apa saja?', jawab: 'Fotografer profesional seharian penuh, semua file foto, 100 foto teredit, cetak album kolase premium 20 halaman, dan cetak 50 lembar foto 4R. File dan album diserahkan maksimal 30 hari setelah acara.' },
  { tanya: 'Bagaimana DP untuk paket dekorasi?', jawab: 'DP 50% untuk persiapan material dan kunci tanggal, pelunasan maksimal H-1. Reschedule gratis 1x maksimal H-14 sesuai ketersediaan.' },
]

export const areaLayanan = ['Jawa Timur', 'Pulau Madura']
export const infoTransport = 'Melayani makeup, kuade, dan dekorasi pernikahan untuk seluruh wilayah Jawa Timur dan Pulau Madura. Gratis survei venue, pengiriman dekorasi di luar area menyesuaikan jarak — diinfo transparan sebelum booking, tanpa biaya tersembunyi.'

export const jenisAcara = ['Wedding', 'Lamaran', 'Wisuda', 'Party / Photoshoot', 'Bridesmaid & Keluarga', 'Makeup Class', 'Lainnya']

// Pilihan kebutuhan di form booking.
export const kebutuhanBooking = [
  'Makeup saja',
  'Kuade saja',
  'Dekorasi full set',
  'Kuade full set + makeup',
  'Paket lengkap + fotografer & album',
]

// ============================================================
// PAKET KUADE & DEKORASI PERNIKAHAN
// Harga contoh fiktif — ganti dengan harga aslimu.
// ============================================================
export const paketKuade = [
  {
    nama: 'Kuade Aja',
    foto: 'images/kuade-jawa.jpg',
    harga: 'Rp2.500.000',
    satuan: '/acara',
    ringkas: 'Pelaminan cantik untuk yang sudah punya makeup sendiri.',
    fitur: [
      'Backdrop / pelaminan lebar 6 meter',
      '2 kursi pengantin + meja kecil',
      'Bunga segar & artificial premium',
      'Lighting dasar pelaminan',
      'Karpet area pelaminan',
      'Jasa pasang & bongkar',
    ],
  },
  {
    nama: 'Dekorasi Full Set',
    foto: 'images/dekorasi-fullset.jpg',
    harga: 'Rp7.500.000',
    satuan: '/acara',
    ringkas: 'Seluruh venue terdekorasi, tamu langsung terkesan sejak masuk.',
    fitur: [
      'Semua isi Kuade Aja',
      'Backdrop akad nikah',
      'Welcome sign nama pengantin',
      'Photobooth corner',
      'Meja akad + kursi',
      'Standing flower area tamu',
      'Lighting dekorasi lengkap',
    ],
  },
  {
    nama: 'Kuade Full Set + Makeup',
    foto: 'images/kuade-modern.jpg',
    harga: 'Rp9.500.000',
    satuan: '/paket',
    unggulan: true,
    badge: 'Paling diminati',
    ringkas: 'Dekorasi full set plus makeup pengantin dari satu vendor.',
    fitur: [
      'Semua isi Dekorasi Full Set',
      'Makeup pengantin akad + resepsi',
      'Hairdo / hijab do + ganti look',
      'Makeup ibu & 1 pendamping',
      'Free trial makeup 1x',
      'Touch up kit lengkap',
    ],
  },
  {
    nama: 'Paket Lengkap + Fotografer & Album',
    foto: 'images/kuade-garden.jpg',
    harga: 'Rp14.500.000',
    satuan: '/paket',
    badge: 'GRATIS FOTOGRAFER',
    ringkas: 'Semua beres: dekorasi, makeup, dokumentasi, sampai album cetak.',
    fitur: [
      'Semua isi Kuade Full Set + Makeup',
      'GRATIS fotografer profesional seharian',
      'Semua file foto + 100 foto teredit',
      'Cetak album kolase premium 20 halaman',
      'Cetak 50 lembar foto 4R',
      'Prioritas kunci tanggal',
    ],
  },
]

// Tabel perbandingan singkat paket kuade (✓ = termasuk).
export const perbandinganKuade = [
  { label: 'Kuade / pelaminan', nilai: [true, true, true, true] },
  { label: 'Dekorasi full set venue', nilai: [false, true, true, true] },
  { label: 'Makeup pengantin', nilai: [false, false, true, true] },
  { label: 'Fotografer seharian', nilai: [false, false, false, true] },
  { label: 'Album cetak + foto 4R', nilai: [false, false, false, true] },
]
