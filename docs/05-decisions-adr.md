# 05 - Architecture Decision Records (ADR)

## ADR-001: Zola + Tailwind Standalone (Tanpa Node.js/npm)
- Status: Diterima
- Alasan: Single binary berbasis Rust, build < 1 detik, bebas drama node_modules, mudah dirawat jangka panjang.

## ADR-002: Vanilla JS Murni untuk Simulator (Bukan Rust/WASM)
- Status: Diterima
- Alasan: Jauh lebih cepat dikembangkan dan diperbaiki secara solo, ukuran file lebih kecil (beberapa KB), serta sangat ringan di laptop siswa RAM 4GB.

## ADR-003: Tema Tunggal Light Mode Elegan + Full-Width PWA
- Status: Diterima
- Alasan: Kontras tinggi dan tajam di proyektor ruang kelas yang terang. Format full-width memberi ruang lega untuk simulator, dan PWA mendukung skenario lab minim internet.

## ADR-004: GitHub Releases untuk File Besar
- Status: Diterima
- Alasan: File praktik (.pkt, .pdf, .rsc) disimpan di GitHub Releases agar repositori kode tetap ringan dan cepat di-clone.

## ADR-005: Output Terminal Polos (Tanpa Emoji)
- Status: Diterima
- Alasan: Menjaga keterbacaan log, konsistensi skrip otomatis, dan kebersihan histori Git.
