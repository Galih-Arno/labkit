# Log Progres Proyek labkit

Dokumen ini mencatat setiap tonggak selesai, hasil audit, dan langkah berikutnya secara otomatis.

## Status Saat Ini
- Fase Aktif: Fase 0 Selesai -> Siap masuk Fase 1 (Kerangka Web Zola + Tailwind + PWA)
- Terakhir Diperbarui: 29 Desember 2026

## Riwayat Selesai
- [x] Struktur direktori utama ~/labkit (docs/, site/, lab-files/, scripts/, tests/).
- [x] AGENTS.md lengkap (22 divisi developer, aturan anti-slop, anti efek domino, 5 gerbang kerja, output polos).
- [x] Dokumentasi arsitektur lengkap: docs/00 sampai docs/06.
- [x] Skrip scripts/bundle-docs.sh berjalan dan menghasilkan labkit_docs_bundle.md.
- [x] README.md dan .gitignore dibuat.
- [x] Penambahan standar keamanan menyeluruh (docs/07-security-hardening.md & AGENTS.md bagian 8).
- [x] Penambahan standar keamanan donasi, QRIS, dan link pihak ketiga pada open-source (docs/07-security-hardening.md & AGENTS.md).
- [x] Penambahan aturan anti-scraping, watermarking, keamanan skrip lab, dan privasi PC bersama.
- [x] Penambahan standar SDD (docs/08-sdd-and-dod.md) dan template docs/specs/_template.md.
- [x] Inisialisasi site/ (Zola 0.23.6, Tailwind v4.3.5, PWA, CSP, shortcode sawer(), scripts/build.sh) lolos check & build.
- [x] Dokumentasi sitemap & routing (docs/09-sitemap-and-routing.md), template page.html (Swiss Editorial Lab), dan halaman /tentang/.

## Langkah Berikutnya (Next Action)
- [ ] Jalankan scripts/bundle-docs.sh untuk memperbarui bundle final Fase 0.
- [ ] Inisialisasi Git (git init) dan commit pertama Fase 0.
- [ ] Masuk Fase 1: cek instalasi Zola & Tailwind Standalone CLI di sistem.
- [x] Aset Gelombang 1 selesai: Visual Subnetting IPv4, Generator RPP KKA Mode Ganda, dan Lab Troubleshooting Jaringan Dasar.
- [x] Konfigurasi GitHub Pages workflow (.github/workflows/deploy.yml) siap deploy.

## Pembaruan Gelombang 2 & Item Tertunda (29 Desember 2026)
- [x] Push Gelombang 2 ke GitHub (commit d7dabeb):
  - /simulator/logic-gate-lab/
  - /guru/pembuat-lkpd-rubrik-pbl/
  - /file-lab/starter-kit-linux-mikrotik-ram-4gb/
- [ ] **TERTUNDA:** Pembuatan 5 file Cisco Packet Tracer (.pkt) asli untuk `/file-lab/lab-troubleshooting-jaringan-dasar/`, perhitungan SHA-256 (`SHA256SUMS.txt`), dan unggah ke GitHub Releases (tag `v1.0.0-lab-pkt`).

## Arah Ulang arnoloka (Tahap 1)
- [x] Rebranding Tahap 1: identitas arnoloka + rak labkit, palet #A2582A / #1C4E29 / #FBE112, dan docs/10-arnoloka-threads-redesign.md.
## Arah Ulang arnoloka (Tahap 2 & 3)
- [x] Tahap 2: Rombak kerangka 3-kolom ala Threads (`base.html`, `index.html`, `section.html`), rel ikon responsif, navigasi bawah HP, dan halaman rak `/labkit/`.
- [x] Tahap 3: Sistem utas bersambung (`site/content/utas/`, template `utas_page.html` dengan pemisah `<!-- lanjut -->`), utas perdana, pencarian cepat klien & bookmark lokal `localStorage` di `labkit-ui.js`.
- [x] Composer lokal: `tools/composer.html` (di luar `site/`, tidak ikut ter-publish) untuk menulis utas ala modal *New thread* dan ekspor file `.md`.
- [x] Verifikasi lokal: `zola check` & `zola build` lolos bersih (12 pages, 0 orphan, 5 sections) dan tampilan terverifikasi di `http://127.0.0.1:1111`.
## Tahap 4A & 4B (Perbaikan Cangkang & Rak labkit)
- [x] Tahap 4A: Fix `url_lampiran` pakai `get_url()` di `index.html` & `utas_page.html`, fix search di `/labkit/`, registrasi `sw.js` di `base.html`, halaman `/tersimpan/` (`localStorage` + tombol Bersihkan Semua Data), dan `tools/composer.html` lengkap 10 alat.
- [x] Tahap 4B: Fix bug logika subnet `/28` di `soal-anti-contek.js`, tambah badge metadata `mode` & `jenjang` di `labkit_shelf.html`, serta perbarui `/tentang/` ke profil `arnoloka`.
- [x] Hapus sementara `lab-troubleshooting-jaringan-dasar` (konten, template, spec, opsi composer) agar fokus menyiapkan tempat tanpa halaman menggantung.
- [x] Fokus terarah Zona Guru: `site/content/guru/_index.md` diperbarui dengan alur 4 langkah & peringatan privasi AI.
- [x] Zona Guru Langkah 2: tambah contoh output nyata Plugged & Unplugged di `guru_rpp_kka.html`.
## Konsolidasi Riset & Master Blueprint arnoloka
- [x] Dokumen usang (`00-vision-and-scope.md`, `03-asset-catalog.md`, `04-ui-ux-system.md`, serta versi lama `02`, `06`, `09`) diarsipkan ke `docs/legacy/`.
- [x] Ditambahkan `docs/00-master-blueprint-arnoloka.md` (hasil riset data 2025-2026, saringan Tes Pengganti AI & TV PID, arsitektur flywheel, 6 celah lapangan, benchmark YouTube).
- [x] Ditambahkan `docs/11-youtube-content-architecture.md` (jembatan Linux -> Edukasi, 4 pilar konten, anatomi 5-8 menit, 12 episode perdana).
- [x] Diperbarui `docs/02-content-schema.md`, `docs/06-roadmap.md`, `docs/09-sitemap-and-routing.md`, dan `AGENTS.md` bagian 10.
- [x] Tahap 1 selesai: RSS Feed `/rss.xml`, filter `#topik` nyata (`?topik=` + chip bar di beranda), dan Mode Lebar / TV PID di ketiga template simulator.
- [x] Tahap 2 Langkah 1: Spec SDD & halaman `ceklis-aman-tv-pid-dan-rpp-2026` (siap cetak A4, zero JS tambahan, offline-ready).
- [x] Tahap 2 Langkah 2: Spec SDD & halaman `mode-kelas-bersih` (timer praktik, papan skor, pengacak kelompok lokal, zero-ad, TV PID ready).
- [x] Tahap 2 Langkah 3: Spec SDD & halaman `bedah-nilai-remedial` (paste Excel/CSV lokal, statistik KKTP, distribusi nilai, daftar remedial, tanpa kirim data keluar).
- [x] Hapus 3 alat prompt-only lama di `/guru/`; bangun `template-media-html-tv-pid` (ekspor 1 file HTML offline flashdisk); tambah Unduh CSV Remedial di `bedah-nilai-remedial`.
