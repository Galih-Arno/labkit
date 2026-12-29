# 07 - Standar Keamanan & Ketahanan Sistem (labkit)

Prinsip: Defense-in-Depth untuk website statis gratis di GitHub Pages.

## 1. Anti Kebocoran Data & Secrets (Repositori Publik)
- Dilarang keras commit API key, token GitHub, password, file .env, atau kredensial apa pun.
- Dilarang mencantumkan data pribadi siswa/guru (NISN, alamat, nomor telepon pribadi, nilai asli) di contoh soal, file .pkt, atau dokumentasi.
- Wajib memeriksa git diff --staged dan git status sebelum setiap git push.
- Gunakan alamat email noreply GitHub untuk commit publik agar email pribadi tidak terpapar.

## 2. Keamanan Web & Anti-XSS (Frontend Vanilla JS)
- Dilarang menggunakan innerHTML, outerHTML, document.write(), eval(), atau new Function() untuk data/input pengguna.
- Wajib menggunakan textContent atau createElement() saat menampilkan output dinamis di simulator.
- Wajib memasang meta Content-Security-Policy (CSP) ketat pada template base.html (batasi script-src 'self', object-src 'none', base-uri 'self').
- Semua tautan eksternal dengan target="_blank" wajib memakai rel="noopener noreferrer".
- Tidak memuat tracker, skrip iklan, atau library CDN pihak ketiga yang tidak diperlukan.

## 3. Anti-Hack AI & Keamanan Prompt (Zona A)
- Setiap panduan chained-prompt wajib menyertakan peringatan privasi: jangan memasukkan data pribadi siswa/sekolah ke AI publik.
- Output AI yang ditempel pengguna ke alat perapi/HTML tidak pernah dirender sebagai kode aktif (diperlakukan sebagai teks murni).
- Semua Google Apps Script (jika ada) harus minimal scope izin, tanpa akses ke folder Drive lain, dan kode sumbernya terbuka untuk diaudit guru.

## 4. Keamanan GitHub Pages & GitHub Actions (CI/CD)
- Prinsip least privilege pada workflow GitHub Actions: permissions default read-only, tulis pages hanya pada job deploy.
- Gunakan versi GitHub Actions resmi yang stabil dan terpelihara.
- Pastikan tidak ada rahasia (secrets) yang diekspor ke dalam file hasil build site/public/.
- Gunakan tag rilis resmi GitHub Releases untuk distribusi file besar (.pkt, .pdf, .rsc) dan cantumkan checksum SHA-256 pada file unduhan utama.

## 5. Ketahanan (Resilience) di Hosting Gratis
- Arsitektur statis murni tanpa backend database menghilangkan risiko SQL injection, server takeover, dan lonjakan biaya.
- PWA Service Worker menjaga simulator tetap berjalan di kelas meskipun koneksi internet putus.
- Seluruh file sumber berada di repositori lokal dan GitHub (double backup).

## 6. Keamanan Donasi, QRIS, & Monetisasi Open-Source
- Sumber Tunggal (Single Source of Truth): Semua tautan donasi (Saweria, Trakteer) dan path gambar QRIS hanya boleh disimpan di satu tempat (site/config.toml pada bagian [extra]) dan dipanggil lewat shortcode {{ sawer() }}. Dilarang menulis tautan donasi secara tersebar (hardcode) di banyak halaman.
- Privasi QRIS Statis: Gunakan nama merchant/brand yang aman (misal: labkit) dan jangan menaruh nomor rekening pribadi, NIK, atau nomor telepon pribadi di dekat gambar QRIS. Selalu tampilkan nama penerima yang jelas di bawah barcode agar pengguna dapat memverifikasi sebelum membayar.
- Proteksi Tautan Pihak Ketiga: Semua tautan donasi eksternal wajib menggunakan HTTPS, target="_blank", dan rel="noopener noreferrer". Tidak boleh memuat widget/skrip embed pihak ketiga (iframe/JS) dari platform donasi agar halaman tetap bersih dari pelacak dan XSS.
- Perlindungan Repositori & Pull Request: Setiap perubahan (Pull Request) dari luar yang menyentuh file config.toml, shortcode sawer(), atau gambar QRIS wajib ditolak atau ditinjau manual secara ketat untuk mencegah pengalihan donasi (link/QRIS hijacking).
- Integritas Gambar QRIS: Simpan file gambar QRIS secara lokal di site/static/ (bukan hotlink dari server luar) dan catat checksum SHA-256 resminya saat merilis versi baru.
- Etika Forking Open-Source: Cantumkan catatan di README.md atau bagian donasi bahwa siapa pun yang mem-fork atau menyebarkan ulang labkit wajib mengganti tautan/barcode donasi dengan milik mereka sendiri.

## 7. Anti-Scraping, Proteksi Duplikasi AI, & Watermarking
- Atribusi & Watermarking Digital: Seluruh file cetak (PDF A4, LKPD), metadata file lab, dan hasil ekspor simulator wajib menyertakan penanda halus nama brand labkit beserta URL resmi agar tetap teridentifikasi saat disebar ulang.
- Honeypot & robots.txt Selektif: Gunakan robots.txt untuk mengizinkan mesin pencari edukasi resmi (Google, Bing) sambil membatasi AI scraper agresif jika diperlukan. Tidak boleh mengganggu akses guru/siswa asli.
- Teks Atribusi / Anti-Clone Note: Sertakan komentar HTML/metadata kepemilikan resmi dan lisensi di template base.html agar AI yang membaca halaman tetap mengenali sumber asli labkit.
- Pemisahan Hak Cipta Brand vs Kode: Materi ajar/kode boleh berlisensi terbuka (CC BY-SA 4.0 / MIT), tetapi nama brand, logo, aset QRIS, dan identitas visual resmi labkit tidak boleh dipakai ulang oleh pihak lain.

## 8. Keamanan Operasional Lab & Privasi Pengguna
- Keamanan Skrip Lab (.sh / .rsc): Seluruh skrip Linux/MikroTik wajib bebas dari perintah destruktif tanpa peringatan jelas dan selalu menyertakan catatan lingkungan uji (contoh: jalankan hanya di VM/lab).
- Integritas Unduhan (SHA-256): Cantumkan hash SHA-256 pada file rilis utama di GitHub Releases agar pengguna dapat memverifikasi keaslian file.
- Privasi Komputer Bersama (Lab Sekolah): Jika simulator memakai localStorage, data tidak boleh dikirim keluar perangkat dan wajib tersedia tombol Reset Data agar aman dipakai bergantian di PC lab sekolah.
- Kebijakan Update Dependensi: Karena stack berbasis Zola + Tailwind Standalone (zero-npm), periksa dan perbarui versi binary secara berkala hanya dari sumber rilis resmi.
