# Website CV Pribadi — Gregorius Rheza

Website Curriculum Vitae pribadi yang dibuat dengan metode **Vibe Coding** (pengembangan dibantu AI Coding Agent). Website ini menampilkan profil, pendidikan, keahlian, pengalaman, proyek, sertifikat, dan kontak profesional dalam tampilan yang responsif dan interaktif.

## Identitas
- **Nama lengkap:** *(isi nama lengkap)*
- **NIM:** *(isi NIM)*
- **Program studi:** D4 Teknik Telekomunikasi, Politeknik Negeri Semarang

## Tautan
- **Website (Vercel):** https://nama-proyek.vercel.app *(ganti setelah deploy)*
- **Repository (GitHub):** https://github.com/rhezarius27/nama-repo *(ganti dengan link repository, atur Public)*
- **AI Coding Agent:** Claude (Anthropic)

## Deskripsi Proyek
Proyek ini adalah website CV satu halaman (single page application sederhana) yang berisi delapan bagian:

| Bagian | Isi |
|---|---|
| Personal Profile (Home) | Nama, foto profil, dan deskripsi singkat |
| About Me | Minat, karakter, dan tujuan karier |
| Education | Riwayat pendidikan |
| Skills | Kemampuan teknis dan nonteknis |
| Experience | Pengalaman organisasi, kepanitiaan, atau pekerjaan |
| Projects | Hasil karya, proyek, atau praktikum (dapat difilter per kategori) |
| Certificates | Sertifikat kompetensi dan pelatihan |
| Contact | Kontak profesional yang aman dipublikasikan |

## Fitur
- Navigasi antar halaman dengan transisi geser: ke kanan untuk Next, ke kiri untuk Back (scroll melewati batas halaman, tombol, panah keyboard, atau swipe di HP)
- Navbar transparan blur: nama di kiri, menu di tengah (menu aktif tebal), tombol tema terang/gelap di kanan; sidebar untuk layar HP
- **Latar menyesuaikan tema:**
  - **Mode gelap:** langit malam berbintang dengan aurora hijau dan ungu yang bergerak seperti gelombang (digambar dengan Canvas)
  - **Mode terang:** langit biru dengan awan putih dan awan mendung yang melayang pelan
- Kartu dan tombol bergaya glass (efek kaca blur)
- Efek zoom in/out saat kursor diarahkan atau layar disentuh
- Hero dengan foto profil, efek mengetik, glow, dan animasi mengambang
- Foto profil juga tampil di halaman About, dengan kartu perkenalan singkat
- Kartu proyek dilengkapi gambar tampilan (Monexa dan Website Pembayaran Air & IoT ESP32)
- Animasi halus bertahap pada elemen, bar bahasa, dan filter proyek
- Logo GitHub, Instagram, Facebook, dan Threads berwarna asli di bagian bawah Home
- Mode terang/gelap tersimpan di browser (`localStorage`)
- Form kontak berbasis `mailto:` (tanpa backend)
- Mendukung pengaturan "kurangi gerakan" (animasi latar dihentikan)

## Teknologi yang Digunakan
- **HTML5** (`index.html`) dan **CSS3** (`style.css`: CSS Variables, Grid, Flexbox, `backdrop-filter`, `@property`)
- **JavaScript** (Vanilla, `script.js`) dan **Canvas API** untuk animasi aurora
- **AI Coding Agent:** Claude (Anthropic)
- **Version control:** Git dan GitHub (repository Public)
- **Hosting:** Vercel

## Struktur
```
├── index.html   # struktur dan konten halaman (HTML)
├── style.css    # seluruh tampilan, tema terang/gelap, dan animasi (CSS)
├── script.js    # interaksi: navigasi halaman, tema, filter proyek, aurora Canvas (JavaScript)
├── foto.png     # foto profil hero (latar transparan)
├── monexa.png          # (opsional) screenshot proyek Monexa
├── pembayaran-air.png  # (opsional) screenshot proyek Website Pembayaran Air & IoT
└── README.md
```

## Menjalankan Lokal
Buka `index.html` di browser, atau jalankan `npx serve .`

## Deploy
1. Push ke repository GitHub (Public).
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repository.
3. Framework Preset: **Other** → **Deploy**.

## Catatan Kustomisasi
Ganti URL `instagram.com/username`, `facebook.com/username`, dan `threads.net/@username` di `index.html` dengan akun asli sebelum dipublikasikan.
