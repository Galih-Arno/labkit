# 00 - Master Blueprint arnoloka (Website, Rak labkit, & YouTube)

> Status: Aktif (Single Source of Truth strategi & arah produk)
> Menggantikan: docs/legacy/00-vision-and-scope.md, 03-asset-catalog.md, 04-ui-ux-system.md

## 1. Identitas & Posisi Strategis
- Brand utama: arnoloka (official mini ala Threads & kanal literasi teknologi pendidikan membumi).
- Rak alat di dalam web: labkit (utilitas deterministik, simulator siap TV PID, & paket file offline).
- Profil kreator: Guru TKJ (S1 Teknik Informatika) & praktisi Linux.
- Keunggulan langka: Berada di celah kosong antara kreator guru (Canva/Quizizz/freemium) dan kreator IT (tutorial teknis kaku) — yaitu teknologi ringan, Rp0 selamanya, ramah PC tua & TV PID/IFP, sekaligus selaras aturan sekolah Indonesia.
- Misi: Menjembatani jurang literasi teknologi guru (terutama guru senior & sekolah minim internet) lewat solusi 5-8 menit yang tinggal pakai.

## 2. Dua Saringan Wajib Sebelum Membuat Alat atau Video
1. Tes Pengganti AI:
   - Lolos (Bangun): gagal dikerjakan chatbot dalam 15 detik secara akurat/aman (olah nilai asli lokal, cetak A4/F4 presisi tanpa tanda tangan terpotong, soal unik deterministik tiap meja, alat live kelas bebas iklan, file HTML offline).
   - Gugur (Jangan bangun): bisa langsung diminta ke Gemini/ChatGPT dalam 1 kalimat (draf teks RPP generik, ide esai, perapi Markdown ** / ##, deskripsi rubrik umum).
2. Tes TV PID & Kelas Nyata:
   - Lolos: terbaca jelas dari bangku belakang, tombol ramah sentuh (>= 44px-48px), bisa jalan offline dari flashdisk / PC RAM 4GB, tanpa login/pop-up.
   - Gugur: butuh internet kencang, akun baru, langganan berbayar, atau panduan berjam-jam (webinar fatigue).

## 3. Arsitektur Ekosistem (Flywheel Organik)
- YouTube (@arnoloka): tutorial tenang 5-8 menit, tautan deskripsi & pinned comment langsung ke halaman alat spesifik.
- Web arnoloka (/ & /utas/): jurnal hidup ala Threads (catatan kelas, literasi AI, bedah regulasi) dengan kartu lampiran tipis opsional.
- Rak labkit (/labkit/): utilitas deterministik, simulator mode lebar TV PID, & paket HTML/PDF offline.
- Distribusi Dark Social (WA MGMP & flashdisk): setiap file ekspor/cetak menyertakan watermark halus arnoloka & URL resmi agar penyebaran tetap membawa balik audiens.
- Monetisasi tenang (Low-Friction Appreciation): 100% gratis, tanpa iklan/paywall; tautan apresiasi sukarela hanya di /tentang/ dan akhir halaman alat selesai digunakan.

## 4. Validasi Riset Lapangan (Data 2025-2026)
- Gelombang TV PID/IFP (Inpres No. 7 Tahun 2025, ditetapkan 27 Maret 2025): distribusi PID ke 288.865 sekolah pada 2025 (dasbor resmi PID Kemendikdasmen: 288.872 sekolah / 289.638 unit IFP); per Oktober 2026 baru mencapai 72.258 unit (~9,7% target 2026). Dirjen Gogot Suharwoto menekankan perangkat, konten, dan pendampingan harus satu paket; belum ada ukuran rutin pemakaian di kelas.
- Pembaruan regulasi kurikulum & RPP:
  - Permendikdasmen No. 1 Tahun 2026 tentang Standar Proses (berlaku 5 Januari 2026, mencabut Permendikbudristek No. 16 Tahun 2022): istilah resmi RPP dengan 3 komponen minimal (tujuan pembelajaran, langkah pembelajaran memahami-mengaplikasi-merefleksi, dan asesmen).
  - Permendikdasmen No. 13 Tahun 2025 (terbit 23 Juli 2025): Pembelajaran Mendalam (berkesadaran, bermakna, menggembirakan) & KKA sebagai mapel pilihan bertahap mulai kelas 5 SD, 7 SMP, 10 SMA/SMK.
  - Kepmendikdasmen No. 127/P/2025: KKA fleksibel termasuk mode unplugged.
  - Permendikdasmen No. 10 Tahun 2025: 8 Dimensi Profil Lulusan.
- Kesenjangan adopsi AI guru:
  - Global (OECD TALIS 2024, rilis Okt 2025): rata-rata 36%; negara dengan pelatihan terstruktur (Singapura, UEA) ~75%.
  - Nasional (survei BRIN, 3.067 responden): 53%-55,32% pernah memakai AI, namun timpang antar daerah (survei MGMP Ekonomi Mojokerto: 85% dari 68 guru belum pernah memakai AI).
  - Kedalaman dangkal (Aisyah dkk., 349 guru K-12, data 2025): 72,2% untuk soal asesmen, 69,6% silabus/RPP, hanya 40,1% memeriksa jawaban siswa; guru masa kerja >15 tahun lebih rendah.
  - Daerah 3T (sintesis riset 2026): ~70% belum mendapat pelatihan koding/AI, hanya 15% percaya diri mengajar.
  - Survei APJII 2026 (304 lembaga pendidikan): kurangnya tenaga ahli (23,7%) jadi hambatan terbesar.
- Akses & ekonomi: TA 2024/2025 mencatat 316.167 sekolah terkoneksi internet; pertengahan 2026 target perluasan akses internet ke 16.557 satuan pendidikan. Mayoritas pengguna AI Indonesia (76%-90%, survei 2025-2026) memakai versi gratis -> menguatkan strategi offline-first & Rp0.

## 5. Enam Celah Lapangan Tambahan
1. Verification Tax: risiko guru menerima mentah halusinasi output AI tanpa verifikasi.
2. Privasi data siswa & kebersihan akun bersama (logout belajar.id di TV PID kelas).
3. Kelelahan webinar (webinar fatigue) vs panduan micro-action 5-8 menit.
4. Celah "bikin dari nol" vs "tinggal ubah" (guru non-IT butuh template HTML tunggal siap flashdisk).
5. Ketimpangan literasi guru vs siswa & jebakan menuduh siswa lewat detektor AI yang tidak akurat.
6. Vendor lock-in aplikasi berlangganan & hardware sekolah tua (celah Linux ringan & server lokal offline).

## 6. Referensi Channel YouTube Benchmark
- Jawa Timur (kandidat & resmi): Aji Sosiologi Channel (@pelulusansmada2012), UPT TIKP DINDIK JATIM (@Rapendik, +-44,2K subs), BBGTK Provinsi Jawa Timur.
- Nasional: Belajar Era Digital (@BelajarEraDigital, +-716K subs), REFO Indonesia (@REFOIndonesia), Guru Pembelajar Indonesia (@gurupembelajarindo), Dede Ridwan (@dederidwannullah, validasi search tinggi untuk Gemini AI).
- Global: Technology for Teachers and Students (@techteachersandstudents, +-1,97M subs), New EdTech Classroom (@NewEdTechClassroom, +-224K subs), Ditch That Textbook (@ditchthattextbook, +-21,5K subs), Dan Fitzpatrick (The AI Educator), Amanda Bickerstaff (AI for Education).

## 7. Standar Visual & Teknis Ringkas
- Palet aktif (lihat docs/10-arnoloka-threads-redesign.md): latar #FAF9F7, permukaan #FFFFFF, garis #E6E2DC, teks #181715, sekunder #66615A, primer terakota #A2582A, sekunder hijau hutan #1C4E29, aksen kuning #FBE112 (hanya dengan teks gelap).
- Stack tetap zero-npm: Zola + Tailwind Standalone + Vanilla JS + PWA offline-first + GitHub Pages (detail keamanan di docs/07-security-hardening.md).
- Composer lokal: tools/composer.html (di luar site/, tidak ikut ter-publish).
