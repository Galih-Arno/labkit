# 09 - Sitemap, Information Architecture, dan Routing (arnoloka)

## 1. Prinsip Routing
- URL pendek, kebab-case, dan selalu dirender lewat get_url() agar aman di subpath GitHub Pages (/labkit/).
- Setiap alat dan file offline memiliki 1 halaman tujuan spesifik untuk tautan deskripsi YouTube & distribusi WA MGMP.
- Catatan migrasi: rute /labkit/ saat ini menghasilkan /labkit/labkit/ di GitHub Pages hingga pindah ke custom domain atau repo utama.

## 2. Peta Situs Aktif & Rencana
- /                                                 -> Timeline Utas personal arnoloka (target filter #tv-pid, #regulasi, #literasi-ai, #kelas, #linux, #jaringan)
- /utas/<slug>/                                     -> Halaman utas bersambung (1/2, 2/2) + kartu lampiran tipis
- /labkit/                                          -> Indeks rak alat labkit
  - /guru/                                          -> Indeks utilitas kerja guru & literasi regulasi
    - /guru/generator-soal-troubleshooting-anti-contek/ -> [AKTIF] Variasi soal praktik unik (bug /28 sudah diperbaiki)
    - /guru/bedah-nilai-remedial/                   -> [RENCANA] Olah Excel/CSV lokal -> analisis butir & remedial TP
    - /guru/mode-kelas-bersih/                      -> [RENCANA] Timer praktik, pengacak kelompok, papan skor tanpa iklan
    - /guru/ceklis-aman-tv-pid-dan-rpp-2026/        -> [RENCANA] Cheatsheet 1 layar siap cetak/offline
    - /guru/generator-rpp-kka-mode-ganda/           -> [EVALUASI] Prompt-only lama (opsional/arsip)
    - /guru/pembuat-lkpd-rubrik-pbl/                -> [EVALUASI] Prompt-only lama (opsional/arsip)
    - /guru/one-click-layout-rpp-rapi/              -> [EVALUASI] Apps Script lama (opsional/arsip)
  - /simulator/                                     -> Media interaktif siap proyektor & TV PID
    - /simulator/visual-subnetting-ipv4/            -> [AKTIF] Target mode lebar & ekspor HTML offline
    - /simulator/logic-gate-lab/                    -> [AKTIF] Target sentuh besar TV PID
    - /simulator/ai-classification-bias-lab/        -> [AKTIF] Target tambah plot titik data visual nyata
  - /file-lab/                                      -> Paket offline & cetak A4 presisi
    - /file-lab/starter-kit-linux-mikrotik-ram-4gb/ -> [AKTIF] Skrip ringan & panduan server lokal
    - /file-lab/kit-kartu-unplugged-coding-a4/      -> [AKTIF] Kartu cetak A4 + watermark
    - /file-lab/template-media-html-tv-pid/         -> [RENCANA] Template HTML tunggal siap flashdisk
- /tersimpan/                                       -> Bookmark lokal (localStorage + Bersihkan Semua Data)
- /tentang/                                         -> Profil arnoloka, prinsip privasi, lisensi MIT/CC BY-SA, apresiasi
- /rss.xml                                          -> [RENCANA] Feed RSS bawaan Zola

Catatan: tools/composer.html berada di luar folder site/ (khusus lokal di laptop, tidak ikut ter-publish).
