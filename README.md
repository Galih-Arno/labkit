# labkit

Ekosistem edukasi digital terbuka (open-resource) bagi guru dan siswa Indonesia (SD-SMK) yang berfokus pada Simulasi Lab Virtual, Otomatisasi Kerja Guru, dan Gudang File Praktik.

## Arsitektur Singkat
- Engine: Zola (Rust)
- Styling: Tailwind CSS Standalone CLI (Light Mode elegan, Full-Width PWA)
- Interaktivitas: Vanilla JS (lazy-load per simulator)
- Hosting: GitHub Pages + GitHub Actions
- File Besar: GitHub Releases (.pkt, .pdf, .rsc)

## Cara Memperbarui Bundle Dokumentasi
Jalankan skrip berikut setiap kali dokumen di docs/ atau AGENTS.md berubah:

    ./scripts/bundle-docs.sh

Hasilnya akan tersimpan di labkit_docs_bundle.md.

## Lisensi
- Kode web & simulator: MIT License
- Materi ajar & PDF siap cetak: CC BY-SA 4.0
