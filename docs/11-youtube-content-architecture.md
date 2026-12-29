# 11 - Arsitektur Konten YouTube (@arnoloka)

> Terkait: docs/00-master-blueprint-arnoloka.md

## 1. Jembatan Transisi Niche (Linux -> Edukasi)
Identitas Linux tidak dihapus, melainkan diberi konteks baru: "Linux & Open-Source sebagai penyelamat anggaran dan perangkat sekolah." Audiens lama tetap terlayani, sementara guru baru melihat pembeda unik dibanding channel edukasi lain.

## 2. Empat Pilar Konten & Proporsi
1. TV PID & Media Interaktif Tanpa Ribet (35%): pintu masuk search traffic 2026 -> korelasi /simulator/ & template HTML tunggal offline.
2. Literasi AI & Regulasi 2026 Tanpa Salah Kaprah (25%): RPP Permendikdasmen 1/2026, Pembelajaran Mendalam/KKA, privasi siswa & kelemahan detektor AI -> korelasi utas #regulasi, #literasi-ai, & cheatsheet 1 layar.
3. Alat Kerja Kelas & Lab Deterministik (25%): olah nilai lokal/remedial, mode proyektor bersih tanpa iklan, soal anti-contek, lab virtual -> korelasi /guru/ & /simulator/.
4. Linux & Open-Source untuk Sekolah Hemat (15%): PC lab RAM 4GB, server konten kelas offline -> korelasi /file-lab/ & utas #linux.

## 3. Anatomi Baku Video 5-8 Menit (Ramah Guru Pemula & Senior)
- 0:00-0:30: Masalah nyata di kelas (tanpa intro panjang).
- 0:30-1:30: Peta singkat 1 konsep (bahasa awam tanpa jargon).
- 1:30-5:30: Demo pelan & jelas (zoom klik penting, kursor & font besar, tempo tenang).
- 5:30-6:30: Cek aman & batasannya (logout akun, privasi data siswa, uji offline).
- 6:30-7:30: Penutup & tautan langsung ke 1 halaman alat spesifik di deskripsi/pinned comment.

## 4. Peta 12 Episode Perdana (Ritme 1 Video/Minggu = 3 Bulan)
| No | Judul Search-First | Pilar | Rute / Output Web Terkait |
| --- | --- | --- | --- |
| 1 | Cara Jalankan Kuis & Media Interaktif di TV PID Tanpa Internet (Pakai Flashdisk) | 1 | template-media-html-tv-pid + utas #tv-pid |
| 2 | Pakai TV PID Bersama? Ini 3 Hal Wajib Sebelum Keluar Kelas (Akun belajar.id) | 1 | ceklis-aman-tv-pid-dan-rpp-2026 (cetak 1 hal) |
| 3 | Ubah Template Gemini Canvas Jadi File Offline - Tanpa Perlu Bisa Koding | 1 | Panduan + template dasar siap edit |
| 4 | Beda RPP Lama vs Permendikdasmen No. 1 Tahun 2026 (Penjelasan 6 Menit) | 2 | Ringkasan visual 1 layar + utas #regulasi |
| 5 | Jangan Asal Tuduh Siswa Pakai AI: Cara Kerja & Kelemahan Detektor AI | 2 | /simulator/ai-classification-bias-lab/ |
| 6 | Menghidupkan PC Lab RAM 4GB Pakai Linux Ringan untuk Media Ajar | 4 | /file-lab/starter-kit-linux-mikrotik-ram-4gb/ |
| 7 | Timer & Pengacak Kelompok Proyektor Bersih Tanpa Iklan dan Pop-Up | 3 | /guru/mode-kelas-bersih/ (rencana baru) |
| 8 | Olah Nilai & Peta Remedial Otomatis di Browser - Data Siswa Tidak Keluar Laptop | 3 | /guru/bedah-nilai-remedial/ (rencana baru) |
| 9 | Visual Subnetting IPv4 di Layar Sentuh TV PID (Tanpa Hafal Tabel) | 3 | /simulator/visual-subnetting-ipv4/ |
| 10 | Buat Paket Soal Praktik Beda Angka Tiap Kelompok (Anti-Contek) | 3 | /guru/generator-soal-troubleshooting-anti-contek/ |
| 11 | KKA Tanpa Komputer? Praktik Kartu Algoritma Cetak A4 untuk SD-SMP | 2 | /file-lab/kit-kartu-unplugged-coding-a4/ |
| 12 | Bikin Server Konten Kelas Offline Pakai Laptop Bekas Linux (Tanpa Kuota) | 4 | Panduan .sh + utas #linux |

## 5. Indikator Keberhasilan Nyata (Bukan Skor Audit Bot)
- YouTube: persentase trafik dari YouTube Search & retensi rata-rata di menit ke-3.
- Website: rasio klik ke halaman alat/unduhan offline & umpan balik nyata guru (adopsi di kelas).
