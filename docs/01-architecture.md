# 01 - Arsitektur Teknis (labkit)

## 1. Tech Stack (Zero-Bloat & Rp0 Operasional)
- Static Site Generator: Zola (Rust single binary, build < 1 detik).
- Styling: Tailwind CSS Standalone CLI (tanpa Node.js/npm).
- Interaktivitas: Vanilla JS murni, dimuat secara lazy-load hanya pada halaman simulator.
- Offline-First: PWA (manifest.json + sw.js) + opsi unduh file tunggal untuk lab tanpa internet.
- Hosting & CI/CD: GitHub Pages + GitHub Actions.
- Penyimpanan File Besar: GitHub Releases (untuk .pkt, .pdf, .rsc agar repo tetap ramping).

## 2. Struktur Direktori
- labkit/AGENTS.md            -> Konstitusi arsitektur & 22 divisi developer
- labkit/README.md            -> Ringkasan proyek
- labkit/labkit_docs_bundle.md -> Gabungan otomatis docs/*.md untuk konteks AI
- labkit/docs/                -> Single Source of Truth dokumentasi
- labkit/site/                -> Proyek Zola (config.toml, content/, templates/, static/)
- labkit/lab-files/           -> Sumber mentah file praktik sebelum diunggah ke GitHub Releases
- labkit/scripts/             -> Skrip utilitas (bundle docs, build CSS, dll.)
- labkit/tests/               -> Skrip pengujian & validasi
