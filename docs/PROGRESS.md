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
