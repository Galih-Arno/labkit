# 04 - Sistem Desain UI/UX (labkit)

## 1. Prinsip Utama
- Full-Width Web App: Memanfaatkan penuh lebar layar (100% viewport dengan padding nyaman) agar lega saat ditampilkan di proyektor kelas maupun layar laptop/tablet.
- Light Mode Elegan (Tema Tunggal): Fokus pada keterbacaan tinggi di ruang kelas terang dan proyektor.

## 2. Palet Warna (Tailwind Token)
- Latar Utama: #F8FAFC (slate-50)
- Permukaan Kartu: #FFFFFF (white) dengan garis batas tipis #E2E8F0 (slate-200)
- Teks Utama: #0F172A (slate-900)
- Teks Sekunder: #475569 (slate-600)
- Aksen Primer: #1D4ED8 (blue-700) / #2563EB (blue-600) - tegas namun tetap tenang
- Status Sukses / Valid: #059669 (emerald-600)
- Status Catatan / Peringatan: #D97706 (amber-600)

## 3. Tipografi
- Teks & UI: Plus Jakarta Sans atau Inter (fallback: system-ui, sans-serif)
- Kode, IP, CLI: JetBrains Mono (fallback: ui-monospace, monospace)

## 4. Pola Standar Halaman Aset (Kartu Aset)
1. Header ringkas (Judul, Jenjang, Masalah yang Diselesaikan)
2. Area Utama (Simulator Interaktif / Copy-Prompt / Tombol Unduh)
3. Panduan Pakai 3 Langkah
4. Video Pendamping YouTube (tautan/embed ringan)
5. Kotak Apresiasi ({{ sawer() }}) & tautan umpan balik
