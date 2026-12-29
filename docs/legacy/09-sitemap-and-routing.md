# 09 - Sitemap, Information Architecture, dan Routing (labkit)

## 1. Prinsip Routing
- URL pendek, kebab-case, mudah dibaca manusia, dan ramah SEO.
- Setiap aset memiliki satu halaman tujuan spesifik (landing page alat) agar tautan dari deskripsi video YouTube langsung menuju alat yang dibahas (prinsip 1 Aset = 2 Output).
- Struktur folder site/content/ langsung mencerminkan URL publik di Zola.

## 2. Peta Situs (Sitemap)
- /                                                 -> Beranda (indeks editorial & pengenalan)
- /guru/                                            -> Indeks Zona A: Ruang Guru
  - /guru/generator-rpp-kka-mode-ganda/             -> Aset #3: Chained-prompt RPP KKA
  - /guru/pembuat-lkpd-rubrik-pbl/                  -> Aset #5: LKPD & rubrik skala 1-4
  - /guru/one-click-layout-rpp-rapi/                -> Aset #6: Perapi format dokumen AI
  - /guru/generator-soal-troubleshooting-anti-contek/ -> Aset #9: Variasi soal praktik
- /simulator/                                       -> Indeks Zona B: Simulator Lab Virtual
  - /simulator/visual-subnetting-ipv4/              -> Aset #2: Simulator subnetting IPv4
  - /simulator/logic-gate-lab/                      -> Aset #4: Gerbang logika interaktif
  - /simulator/ai-classification-bias-lab/          -> Aset #8: Simulasi bias data AI
- /file-lab/                                        -> Indeks Zona C: Gudang File Praktik
  - /file-lab/lab-troubleshooting-jaringan-dasar/   -> Aset #1: 5 file .pkt error
  - /file-lab/starter-kit-linux-mikrotik-ram-4gb/   -> Aset #7: Skrip .rsc & bash
  - /file-lab/kit-kartu-unplugged-coding-a4/        -> Aset #10: PDF A4 siap cetak
- /jenjang/                                         -> Taksonomi otomatis Zola (smk, sma, smp, sd)
- /tentang/                                         -> Profil kreator, lisensi, dan etika penggunaan

## 3. Alur Pengguna (User Flow)
1. Masuk dari Beranda, pencarian Google, atau tautan deskripsi YouTube.
2. Membaca ringkasan singkat (masalah yang diselesaikan & kompatibilitas perangkat).
3. Menggunakan alat utama secara langsung (copy prompt / jalankan simulator / unduh file).
4. Melihat panduan 3 langkah & video pendamping YouTube jika butuh contoh.
5. Menemukan kotak apresiasi sukarela (sawer()) di bagian paling bawah setelah alat selesai digunakan.
