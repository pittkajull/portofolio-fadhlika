# Portofolio Fadhlika Ardiansyah

Portofolio teknisi kelistrikan dan calon teknisi infrastruktur EV charging. Dibangun dengan React, Vite, GSAP ScrollTrigger, React Bits SplitText, dan Lucide React. Konten dari versi HTML awal dipertahankan dalam desain responsif yang terinspirasi buku catatan dan meja kerja.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Untuk membuat berkas produksi:

```bash
npm run build
npm run preview
```

## Struktur

- `src/App.jsx`: konten, interaksi, dan animasi halaman.
- `src/main.jsx`: menghubungkan React dengan HTML yang sudah dirender saat build.
- `src/component/SplitText.jsx`: komponen React Bits untuk animasi nama di hero.
- `src/translations.js`: konten dan teks antarmuka Indonesia/Inggris.
- `src/style.css`: desain dan tata letak responsif.
- `public/images/`: foto profil dari berkas HTML awal.
- `index.html`: metadata dasar dan halaman masuk Vite.
- `scripts/prerender.mjs`: mengisi HTML dengan konten dan menghasilkan metadata SEO, `robots.txt`, serta sitemap jika URL produksi tersedia.

Animasi masuk dinonaktifkan secara otomatis jika pengunjung memilih *reduced motion* di perangkatnya.
Pemilih bahasa **ID / EN** berada di header. Pilihan Inggris dapat dibagikan lewat `?lang=en` dan diingat pada kunjungan berikutnya. Kartu di bagian Praktik bergerak mengikuti kursor dan bisa disematkan dengan klik atau sentuhan.
Kolase hero merespons pointer, header menunjukkan progres baca dan bagian aktif, sementara baris keahlian, sertifikat, dan catatan kualitas kerja merespons hover dengan gerakan yang berbeda. Garis di daftar langkah berikutnya terisi mengikuti scroll. Preferensi *reduced motion* tetap dihormati.

## Publikasi di Vercel

1. Impor repository GitHub ini ke Vercel. Pilih preset **Vite**, build command `npm run build`, dan output directory `dist`.
2. Di pengaturan **Environment Variables**, aktifkan **Enable access to System Environment Variables**. Build memakai `VERCEL_PROJECT_PRODUCTION_URL` untuk canonical URL, Open Graph, dan sitemap. Jika memakai domain sendiri, set `SITE_URL` ke URL produksi HTTPS untuk menimpanya.
3. Setelah tayang, periksa `/robots.txt` dan `/sitemap.xml` pada domain produksi. Tambahkan domain ke Google Search Console dan kirim `sitemap.xml` melalui laporan **Sitemaps**.
4. Cantumkan URL portofolio yang sudah tayang di profil LinkedIn dan Instagram agar mudah ditemukan dari profil Fadhlika.

Build lokal tanpa URL produksi tetap berfungsi, tetapi belum mengeluarkan canonical URL dan sitemap. HTML utama sudah berisi konten sehingga dapat dibaca tanpa menjalankan JavaScript.
