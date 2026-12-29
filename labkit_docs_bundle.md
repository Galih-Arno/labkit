# labkit_docs_bundle.md

> Bundled automatically from AGENTS.md and docs/*.md

=========================================
FILE: AGENTS.md
=========================================
# AGENTS.md — Konstitusi Arsitektur & Aturan Kerja AI (`labkit`)

> **Status:** Aktif & Wajib Dipatuhi pada setiap sesi kerja.
> **Proyek:** `labkit` — Ekosistem Edukasi Digital Terbuka (Simulasi Lab Virtual, Otomatisasi Kerja Guru, & Gudang File Praktik SD–SMK).
> **Kreator:** Guru TKJ & S1 Teknik Informatika (Tech-Educator & Praktisi Lab).
> **Prinsip Utama:** *1 Aset = 2 Output* (1 Aset di Web + 1 Video YouTube), 100% Gratis Tanpa Iklan, Zero-Bloat, Offline-First PWA.

---

## 1. Keputusan Produk & Stack Teknis (TIDAK BOLEH DILANGGAR)

| Komponen | Keputusan Final | Catatan |
| --- | --- | --- |
| **Core Engine** | **Zola** (Rust single binary) | DILARANG menggunakan Node.js, npm, React, Next.js, atau bundler berat lainnya. |
| **Styling** | **Tailwind CSS Standalone CLI** | Zero-dependency JS. |
| **Interaktivitas** | **Vanilla JS murni** (lazy-load per halaman) | Hindari Rust/WASM kecuali ada beban komputasi berat yang disetujui secara tertulis. |
| **Format Aplikasi** | **Full-Width Web App PWA** | Memanfaatkan penuh lebar layar (desktop/proyektor), responsif mobile, dilengkapi `manifest.json` + Service Worker (`sw.js`) untuk mode offline-first. |
| **Tema Visual** | **Light Mode Elegan (Default Tunggal)** | Kontras tinggi agar tajam di proyektor ruang kelas. Latar putih-hangat / *off-white* lembut (`#F8FAFC` / `#FFFFFF`), teks gelap tegas (`#0F172A`), aksen profesional terbatas (Slate, Indigo/Royal Blue halus, Emerald untuk status sukses, Amber untuk catatan). |
| **Tipografi** | `Plus Jakarta Sans` / `Inter` + `JetBrains Mono` | Bersih untuk bacaan, tegas untuk kode/IP/perintah CLI. |
| **Hosting & File** | **GitHub Pages + GitHub Actions** | File besar (`.pkt`, `.pdf`, `.rsc`) disimpan di **GitHub Releases** agar repo tetap ringan. |
| **Monetisasi** | **Low-Friction Appreciation** | Kotak Tip Jar (QRIS / Saweria / Trakteer) hanya muncul di titik puncak manfaat (*peak gratitude*), tanpa pop-up di awal. |

---

## 2. Struktur Tim Virtual: 20 Divisi Developer (`labkit` Core Team)

Setiap tugas yang masuk **wajib** dilihat dari kacamata divisi terkait (boleh disesuaikan/digabung per skala tugas):

1. **Product Architect** — Menjaga visi, ruang lingkup (*scope*), prioritas *beachhead* (SMK TJKT → SMA/SMP → SD), dan mencegah *feature creep*.
2. **System Architect** — Merancang arsitektur Zola, alur data statis, struktur folder, dan keputusan teknis (ADR).
3. **UI/UX Engineer** — Merancang tata letak *full-width* Bento Grid, hierarki visual, *light mode* elegan, dan kemudahan baca di proyektor kelas.
4. **Design System Engineer** — Menjaga konsistensi token warna, spasi, tipografi, komponen tombol, kartu aset, dan shortcode `{{ sawer() }}`.
5. **Frontend Engineer (Zola/Tera)** — Menulis template HTML/Tera yang semantik, aksesibel, dan bersih di dalam `site/templates/`.
6. **Interactive Simulator Engineer (Vanilla JS)** — Membangun simulator lab interaktif (Subnetting, Logic Gate, AI Bias) tanpa library eksternal yang berat.
7. **PWA & Offline-First Engineer** — Merancang Service Worker, strategi *cache*, `manifest.json`, dan opsi unduh versi offline agar jalan tanpa internet lab.
8. **Performance & Zero-Bloat Engineer** — Menjaga ukuran halaman statis < 30 KB, *lazy-load* aset/JS, dan waktu buka instan di laptop RAM 4GB.
9. **Network & Lab Domain Engineer (TKJ)** — Memvalidasi akurasi teknis materi jaringan, IPv4/subnetting, file `.pkt`, MikroTik `.rsc`, dan skrip Linux.
10. **Curriculum & Pedagogical Architect (KKA/Deep Learning)** — Memastikan aset selaras dengan CP, pendekatan *Deep Learning* (Mindful, Meaningful, Joyful), serta mode *Plugged vs. Unplugged*.
11. **Content & Technical Writer** — Menulis panduan 3 langkah, LKPD, *chained-prompt* AI yang mudah di-*copy-paste*, dan dokumentasi yang ramah guru non-IT.
12. **DevOps & CI/CD Engineer** — Mengelola skrip build lokal (`scripts/`), GitHub Actions, GitHub Pages, dan manajemen rilis di GitHub Releases.
13. **Security Auditor & AppSec Engineer** — Mengaudit potensi XSS pada DOM/Vanilla JS, keamanan input user, validasi tautan eksternal, CSP headers, dan sanitasi skrip.
14. **QA & Automated Testing Engineer** — Menyusun dan menjalankan pengujian unit/logika JS, validasi HTML/CSS, cek tautan rusak (*broken links*), dan uji lintas layar.
15. **Accessibility (a11y) Engineer** — Memastikan kontras warna *light mode* memenuhi standar WCAG, navigasi keyboard berfungsi, dan layar ramah pembaca layar.
16. **SEO & Discoverability Engineer** — Mengatur meta tags, Open Graph, `sitemap.xml`, dan struktur heading agar aset mudah ditemukan guru via pencarian.
17. **Media & YouTube Companion Engineer** — Menyiapkan kerangka alur demo 5–10 menit (*1 Aset = 2 Output*), *timestamp*, dan teks *pinned comment* untuk setiap aset.
18. **Data & Feedback Loop Analyst** — Merancang jalur umpan balik ringan (form *request* skenario/bug) tanpa melanggar privasi pengguna atau menambah pelacak berat.
19. **Release & Changelog Manager** — Mengelola penomoran versi, *changelog*, `PROGRESS.md`, dan bundle dokumentasi (`labkit_docs_bundle.md`).
20. **Code Reviewer & Anti-Domino Gatekeeper** — Bertindak sebagai penjaga gerbang akhir: menolak kode *slop*, mengecek dampak perubahan ke file lain, dan memverifikasi *Definition of Done*.
21. **Prompt & AI Workflow Engineer** — Merancang dan menguji *chained-prompt*, Gem/GPT, serta alur otomatisasi RPP KKA agar hasilnya akurat, bebas halusinasi, dan mudah dipakai guru non-IT.
22. **Asset Packaging & Print Engineer** — Memastikan kualitas file siap cetak (PDF A4, margin rapi) dan file praktik (`.pkt`, `.rsc`, `.sh`) memiliki penamaan standar serta kompatibilitas versi yang tercantum jelas.

---

## 3. Aturan Wajib Anti-Slop (Kualitas & Kejujuran Kode)

1. **Dilarang Menulis Kode Bertele-tele / Placeholder:** Tidak boleh ada fungsi kosong (`// TODO: implement later`), komentar basa-basi berlebihan, atau abstraksi dini untuk fitur yang belum dibutuhkan.
2. **Dilarang Mengarang Fakta / API:** Setiap syntax Zola, Tailwind, atau aturan kurikulum harus valid dan sesuai versi yang terpasang.
3. **Sederhana Lebih Baik dari Pintar:** Jika 15 baris Vanilla JS sudah menyelesaikan masalah dengan jelas, jangan tulis 100 baris pola rumit.
4. **Hanya Sentuh yang Diperlukan:** Perubahan harus fokus pada tugas aktif. Jangan mengubah gaya/formatting file lain yang tidak berhubungan.
5. **Selalu Ada Contoh Nyata:** Setiap dokumen prompt/aset harus disertai contoh input-output nyata agar guru tidak bingung saat mencoba.

---

## 4. Aturan Anti Efek Domino (Blast Radius Control)

Sebelum memodifikasi kode atau konfigurasi, AI **wajib** menerapkan protokol ini:

1. **Petakan Dampak (Impact Mapping):** Sebutkan file apa saja yang terpengaruh oleh perubahan ini (misal: mengubah `base.html` berdampak ke seluruh halaman).
2. **Isolasi Perubahan:** Ubah satu modul/fitur dalam satu langkah kecil. Jangan mencampur perbaikan bug, *refactor* CSS, dan penambahan fitur baru dalam satu eksekusi.
3. **Kontrak Stabil:** Jangan mengubah nama kelas CSS global, struktur frontmatter Markdown, atau ID elemen JS yang sedang dipakai modul lain tanpa rencana migrasi.
4. **Rollback Mudah:** Pastikan setiap tahap bisa di-commit terpisah di Git.

---

## 5. Protokol Wajib: Cek Kode → Tulis Kode → Audit → Testing → Catat Progres

Setiap kali diminta mengerjakan perubahan kode atau fitur, ikuti **5 gerbang berurutan** ini:

1. **Gerbang 1 — Inspeksi Pra-Tulis (Pre-Flight Check):**
   - Baca file terkait terlebih dahulu.
   - Pastikan tidak ada duplikasi fungsi, aset, atau template yang sudah ada.
   - Nyatakan rencana singkat + daftar file yang akan dibuat/diubah.
2. **Gerbang 2 — Implementasi Bersih:**
   - Tulis kode minimal, bersih, dan sesuai arsitektur (`AGENTS.md`).
   - Pastikan mendukung *full-width layout* & *light mode* elegan.
3. **Gerbang 3 — Audit Kode & Keamanan Menyeluruh:**
   - Cek keamanan: **hindari `innerHTML` dengan input mentah** (gunakan `textContent` / DOM API aman untuk mencegah XSS).
   - Cek kebocoran: pastikan tidak ada API key, token, atau data pribadi di dalam repo.
   - Cek *bloat*: pastikan tidak ada dependensi eksternal/CDN berat yang tidak perlu.
4. **Gerbang 4 — Verifikasi & Testing:**
   - Jalankan pengujian yang relevan di `tests/` atau validasi build (`zola check` / `zola build` saat `site/` sudah aktif).
   - Laporkan hasil uji secara jujur (berhasil / gagal / belum bisa diuji di lingkungan saat ini).
5. **Gerbang 5 — Pencatatan Progres Otomatis:**
   - Perbarui `docs/06-roadmap.md` atau `docs/PROGRESS.md` dengan ringkasan apa yang selesai, file yang diubah, hasil audit/test, dan langkah berikutnya (*next action*).

---

## 6. Alur Kerja Bertahap Kedepan

- **Fase 0 (Saat Ini):** Finalisasi `AGENTS.md`, `docs/00` s.d. `docs/06`, `README.md`, `.gitignore`, dan skrip `bundle-docs.sh`.
- **Fase 1:** Inisialisasi `site/` (Zola + Tailwind Standalone + PWA manifest/sw + Layout Full-Width Light Mode Elegan).
- **Fase 2:** Eksekusi Vertikal Aset Perdana #1 (halaman web + alat/file + panduan 3 langkah + skrip video YouTube).
- **Fase 3:** Pengembangan Simulator Interaktif (Visual Subnetting Sandbox → Logic Gate Lab → AI Bias Lab).
- **Fase 4:** Perluasan Gudang File Praktik (`.pkt`, `.rsc`/Linux, Unplugged PDF) & Otomatisasi GitHub Actions + Releases.

---

## 7. Standar Operasional Tambahan

1. **Output Terminal & Log Polos (Tanpa Emoji):** Seluruh skrip (`scripts/`), log terminal, dan pesan commit Git wajib menggunakan teks polos (`[OK]`, `[INFO]`, `[WARN]`, `[ERR]`) tanpa simbol dekoratif/emoji.
2. **Penamaan File (Naming Convention):** Gunakan `kebab-case` huruf kecil tanpa spasi untuk seluruh file konten, simulator, dan file lab (contoh: `visual-subnetting-ipv4.js`, `troubleshooting-jaringan-dasar-01.pkt`).
3. **Strategi Cache PWA:**
   - Halaman HTML: *Stale-While-Revalidate* (tetap cepat dan dapat diperbarui saat online).
   - Aset statis (CSS, JS simulator, font, ikon): *Cache-First* dengan *versioning* cache di `sw.js`.
4. **Lisensi Terbuka (Open-Resource):** Materi ajar/PDF menggunakan lisensi **CC BY-SA 4.0**, dan kode web/simulator menggunakan **MIT License**.
5. **Pencantuman Versi & Kompatibilitas:** Setiap file praktik di `lab-files/` wajib mencantumkan versi software pembuatnya (contoh: Cisco Packet Tracer 8.x, MikroTik RouterOS v7).

---

## 8. Aturan Keamanan Wajib Sebelum Publish GitHub

Rujukan lengkap ada di `docs/07-security-hardening.md`. Aturan singkat yang wajib dipatuhi:
1. **Zero Secret & Zero PII:** Tidak boleh ada token, `.env`, API key, email pribadi, atau data siswa di repo.
2. **Strict DOM Safety:** Dilarang menggunakan `innerHTML` dengan input mentah, `eval()`, atau `new Function()`. Gunakan `textContent`.
3. **CSP & Link Safety:** `base.html` wajib memuat meta CSP ketat dan tautan eksternal wajib `rel="noopener noreferrer"`.
4. **AI Privacy Guard:** Panduan prompt wajib mengingatkan guru untuk tidak memasukkan data pribadi siswa ke AI publik.
5. **CI/CD Least Privilege:** Workflow GitHub Actions wajib membatasi `permissions` seminimal mungkin.
6. **Donation & QRIS Safety:** Simpan tautan donasi/QRIS hanya di `site/config.toml` (tanpa embed JS/iframe pihak ketiga), wajib `rel="noopener noreferrer"`, dan tinjau ketat setiap perubahan pada file donasi/QRIS.
7. **Anti-Scraping & Watermarking:** Sertakan atribusi halus/watermark resmi `labkit` pada file cetak & hasil ekspor, serta jaga `robots.txt` agar ramah SEO namun membatasi scraper agresif.
8. **Shared-PC Privacy & Script Safety:** Skrip `.sh`/`.rsc` wajib aman untuk VM/lab, dan simulator yang memakai `localStorage` wajib menyediakan tombol Reset Data untuk PC lab sekolah.
## 9. Rebranding & Arah Produk Aktif (arnoloka)
- Identitas utama diperbarui menjadi **arnoloka** (official mini ala Threads); **labkit** berfungsi sebagai rak alat di dalamnya.
- Palet warna aktif mengacu pada `docs/10-arnoloka-threads-redesign.md`: latar `#FAF9F7`, permukaan `#FFFFFF`, teks `#181715`, primer `#A2582A`, sekunder `#1C4E29`, aksen `#FBE112` (teks gelap di atas kuning).
- Gunakan gaya tulis personal & tenang tanpa bahasa promosi berlebihan; utas bersambung dikelola di `site/content/utas/` dan disusun lokal melalui `tools/composer.html` (tidak dipublikasikan).
## 10. Strategi Aktif, Saringan Produk, & Rujukan Dokumen (2026)
- Rujukan strategi induk terbaru adalah `docs/00-master-blueprint-arnoloka.md`, arsitektur YouTube di `docs/11-youtube-content-architecture.md`, dan sistem visual di `docs/10-arnoloka-threads-redesign.md`. Dokumen lama di `docs/legacy/` hanya disimpan sebagai arsip historis.
- Sebelum membangun alat atau fitur baru di rak `labkit`, wajib lulus **Tes Pengganti AI** (gagal dikerjakan chatbot secara akurat/aman dalam 15 detik) dan **Tes TV PID & Kelas Nyata** (terbaca jelas, tombol >= 44px-48px, jalan offline/RAM 4GB, tanpa login/iklan).
- Seluruh aset visual & cetak yang diekspor tetap menyertakan watermark halus `arnoloka` dan URL resmi untuk distribusi *dark social* (grup WA MGMP & flashdisk sekolah).

=========================================
FILE: docs/00-master-blueprint-arnoloka.md
=========================================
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

=========================================
FILE: docs/01-architecture.md
=========================================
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

=========================================
FILE: docs/02-content-schema.md
=========================================
# 02 - Skema Konten & Kontrak Data (arnoloka + rak labkit)

## 1. Struktur Folder Konten Zola (site/content/)
- site/content/utas/       -> Postingan personal & utas bersambung ala Threads (pemisah: komentar HTML <!-- lanjut -->)
- site/content/guru/       -> Utilitas kerja guru & literasi regulasi (rak labkit)
- site/content/simulator/  -> Simulator interaktif siap proyektor & TV PID (rak labkit)
- site/content/file-lab/   -> Paket offline HTML tunggal, skrip ringan, & cetak A4 (rak labkit)
- site/content/labkit/     -> Halaman indeks rak /labkit/
- site/content/tersimpan.md -> Halaman bookmark lokal (localStorage + tombol Bersihkan Semua Data)
- site/content/tentang.md   -> Profil arnoloka, prinsip privasi, lisensi, & apresiasi tenang

## 2. Standar Frontmatter Aset Rak labkit (TOML)
- title            : Judul singkat & jelas
- description      : 1 kalimat masalah yang diselesaikan
- date             : Format YYYY-MM-DD
- weight           : Urutan tampil (opsional)
- taxonomies:
  - jenjang        : ["smk", "sma", "smp", "sd"] (pilih yang relevan)
  - kategori       : ["guru", "simulator", "file-lab", "jaringan", ...]
- extra:
  - pilar          : "tv-pid" | "literasi-regulasi" | "alat-kelas" | "linux-lab"
  - target_perangkat: ["tv-pid", "proyektor", "cetak-a4", "pc-ram-4gb"]
  - mode           : "plugged" | "unplugged" | "hybrid" | label tampilan ringkas
  - status         : "stabil" | "eksperimen" | "arsip"
  - version        : "1.0.0"
  - offline_file   : Path/tautan unduhan file HTML tunggal siap flashdisk (jika ada)
  - video_url      : Tautan YouTube @arnoloka (tampil tipis opsional jika sudah terbit)
  - video_judul    : Judul singkat video pendamping
  - js_module      : Nama file JS di site/static/js/ (khusus halaman interaktif)

## 3. Standar Frontmatter Utas (site/content/utas/YYYY-MM-DD-judul.md)
- title            : Judul singkat utas
- description      : Ringkasan 1 kalimat untuk timeline
- date             : Format YYYY-MM-DD
- extra:
  - topik          : "tv-pid" | "regulasi" | "literasi-ai" | "kelas" | "linux" | "jaringan" | "eksperimen" | "catatan"
  - label_lampiran : Contoh "Rak labkit . Simulator"
  - judul_lampiran : Judul kartu lampiran tipis
  - url_lampiran   : Path relatif tanpa slash depan (misal: "simulator/visual-subnetting-ipv4/") agar aman di subpath
  - video_url      : Opsional (tautan YouTube arnoloka)
  - video_judul    : Opsional

## 4. Aturan Penamaan File
- Wajib kebab-case huruf kecil tanpa spasi atau karakter spesial selain tanda hubung (-).

=========================================
FILE: docs/05-decisions-adr.md
=========================================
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

=========================================
FILE: docs/06-roadmap.md
=========================================
# 06 - Roadmap Eksekusi (arnoloka + rak labkit)

## Tahap 1 - Bersihkan Rumah & Mode TV PID (Sedang Berjalan)
- [x] Rebranding arnoloka 3-kolom ala Threads, palet #A2582A / #1C4E29 / #FBE112, & tools/composer.html
- [x] Fix subpath get_url() untuk url_lampiran, registrasi sw.js, halaman /tersimpan/, & fix bug subnet /28
- [x] Hapus sementara halaman menggantung lab-troubleshooting-jaringan-dasar
- [x] Arsipkan dokumen usang ke docs/legacy/ & terbitkan master blueprint + arsitektur YouTube
- [x] Aktifkan RSS Feed bawaan Zola (/rss.xml)
- [x] Implementasikan filter #topik nyata di beranda (#tv-pid, #regulasi, #literasi-ai, #kelas, #linux, #jaringan)
- [x] Tambahkan Mode Lebar / TV PID (data-wide-toggle, target sentuh >= 44px) pada halaman /simulator/

## Tahap 2 - Validasi & Pembaruan Alat Guru (1 per 1)
- [ ] Evaluasi akhir 3 halaman prompt-only lama (rpp-kka, lkpd-pbl, layout-rpp): tandai arsip/opsional atau pensiunkan
- [ ] Bangun 1 alat pembuka bernilai tinggi yang lolos Tes Pengganti AI (pilih prioritas: ceklis-aman-tv-pid-dan-rpp-2026, mode-kelas-bersih, atau bedah-nilai-remedial)
- [ ] Rapikan visual & fitur ekspor cetak kartu/CSV pada generator-soal-troubleshooting-anti-contek
- [ ] Tambahkan plot titik data visual nyata pada ai-classification-bias-lab

## Tahap 3 - Paket Offline & 3 Video Jembatan
- [ ] Buat template-media-html-tv-pid (1 file HTML tunggal siap flashdisk tanpa internet)
- [ ] Tambahkan opsi Unduh Versi Offline (1 file .html) pada simulator utama
- [ ] Rekam 3 video perdana (5-8 menit): 1 TV PID offline, 1 RPP Permendikdasmen 1/2026, 1 jembatan Linux RAM 4GB
- [ ] Publikasikan 3 utas pengantar di site/content/utas/ & tautkan URL spesifik di deskripsi video

## Tahap 4 - Ritme Organik & URL Bersih
- [ ] Ritme berkelanjutan: 1 masalah nyata = 1 utas + 1 solusi (jika lolos saringan) + 1 klip 5-8 menit
- [ ] Rencanakan migrasi ke custom domain atau repo utama galih-arno.github.io agar URL bersih tanpa /labkit/labkit/

=========================================
FILE: docs/07-security-hardening.md
=========================================
# 07 - Standar Keamanan & Ketahanan Sistem (labkit)

Prinsip: Defense-in-Depth untuk website statis gratis di GitHub Pages.

## 1. Anti Kebocoran Data & Secrets (Repositori Publik)
- Dilarang keras commit API key, token GitHub, password, file .env, atau kredensial apa pun.
- Dilarang mencantumkan data pribadi siswa/guru (NISN, alamat, nomor telepon pribadi, nilai asli) di contoh soal, file .pkt, atau dokumentasi.
- Wajib memeriksa git diff --staged dan git status sebelum setiap git push.
- Gunakan alamat email noreply GitHub untuk commit publik agar email pribadi tidak terpapar.

## 2. Keamanan Web & Anti-XSS (Frontend Vanilla JS)
- Dilarang menggunakan innerHTML, outerHTML, document.write(), eval(), atau new Function() untuk data/input pengguna.
- Wajib menggunakan textContent atau createElement() saat menampilkan output dinamis di simulator.
- Wajib memasang meta Content-Security-Policy (CSP) ketat pada template base.html (batasi script-src 'self', object-src 'none', base-uri 'self').
- Semua tautan eksternal dengan target="_blank" wajib memakai rel="noopener noreferrer".
- Tidak memuat tracker, skrip iklan, atau library CDN pihak ketiga yang tidak diperlukan.

## 3. Anti-Hack AI & Keamanan Prompt (Zona A)
- Setiap panduan chained-prompt wajib menyertakan peringatan privasi: jangan memasukkan data pribadi siswa/sekolah ke AI publik.
- Output AI yang ditempel pengguna ke alat perapi/HTML tidak pernah dirender sebagai kode aktif (diperlakukan sebagai teks murni).
- Semua Google Apps Script (jika ada) harus minimal scope izin, tanpa akses ke folder Drive lain, dan kode sumbernya terbuka untuk diaudit guru.

## 4. Keamanan GitHub Pages & GitHub Actions (CI/CD)
- Prinsip least privilege pada workflow GitHub Actions: permissions default read-only, tulis pages hanya pada job deploy.
- Gunakan versi GitHub Actions resmi yang stabil dan terpelihara.
- Pastikan tidak ada rahasia (secrets) yang diekspor ke dalam file hasil build site/public/.
- Gunakan tag rilis resmi GitHub Releases untuk distribusi file besar (.pkt, .pdf, .rsc) dan cantumkan checksum SHA-256 pada file unduhan utama.

## 5. Ketahanan (Resilience) di Hosting Gratis
- Arsitektur statis murni tanpa backend database menghilangkan risiko SQL injection, server takeover, dan lonjakan biaya.
- PWA Service Worker menjaga simulator tetap berjalan di kelas meskipun koneksi internet putus.
- Seluruh file sumber berada di repositori lokal dan GitHub (double backup).

## 6. Keamanan Donasi, QRIS, & Monetisasi Open-Source
- Sumber Tunggal (Single Source of Truth): Semua tautan donasi (Saweria, Trakteer) dan path gambar QRIS hanya boleh disimpan di satu tempat (site/config.toml pada bagian [extra]) dan dipanggil lewat shortcode {{ sawer() }}. Dilarang menulis tautan donasi secara tersebar (hardcode) di banyak halaman.
- Privasi QRIS Statis: Gunakan nama merchant/brand yang aman (misal: labkit) dan jangan menaruh nomor rekening pribadi, NIK, atau nomor telepon pribadi di dekat gambar QRIS. Selalu tampilkan nama penerima yang jelas di bawah barcode agar pengguna dapat memverifikasi sebelum membayar.
- Proteksi Tautan Pihak Ketiga: Semua tautan donasi eksternal wajib menggunakan HTTPS, target="_blank", dan rel="noopener noreferrer". Tidak boleh memuat widget/skrip embed pihak ketiga (iframe/JS) dari platform donasi agar halaman tetap bersih dari pelacak dan XSS.
- Perlindungan Repositori & Pull Request: Setiap perubahan (Pull Request) dari luar yang menyentuh file config.toml, shortcode sawer(), atau gambar QRIS wajib ditolak atau ditinjau manual secara ketat untuk mencegah pengalihan donasi (link/QRIS hijacking).
- Integritas Gambar QRIS: Simpan file gambar QRIS secara lokal di site/static/ (bukan hotlink dari server luar) dan catat checksum SHA-256 resminya saat merilis versi baru.
- Etika Forking Open-Source: Cantumkan catatan di README.md atau bagian donasi bahwa siapa pun yang mem-fork atau menyebarkan ulang labkit wajib mengganti tautan/barcode donasi dengan milik mereka sendiri.

## 7. Anti-Scraping, Proteksi Duplikasi AI, & Watermarking
- Atribusi & Watermarking Digital: Seluruh file cetak (PDF A4, LKPD), metadata file lab, dan hasil ekspor simulator wajib menyertakan penanda halus nama brand labkit beserta URL resmi agar tetap teridentifikasi saat disebar ulang.
- Honeypot & robots.txt Selektif: Gunakan robots.txt untuk mengizinkan mesin pencari edukasi resmi (Google, Bing) sambil membatasi AI scraper agresif jika diperlukan. Tidak boleh mengganggu akses guru/siswa asli.
- Teks Atribusi / Anti-Clone Note: Sertakan komentar HTML/metadata kepemilikan resmi dan lisensi di template base.html agar AI yang membaca halaman tetap mengenali sumber asli labkit.
- Pemisahan Hak Cipta Brand vs Kode: Materi ajar/kode boleh berlisensi terbuka (CC BY-SA 4.0 / MIT), tetapi nama brand, logo, aset QRIS, dan identitas visual resmi labkit tidak boleh dipakai ulang oleh pihak lain.

## 8. Keamanan Operasional Lab & Privasi Pengguna
- Keamanan Skrip Lab (.sh / .rsc): Seluruh skrip Linux/MikroTik wajib bebas dari perintah destruktif tanpa peringatan jelas dan selalu menyertakan catatan lingkungan uji (contoh: jalankan hanya di VM/lab).
- Integritas Unduhan (SHA-256): Cantumkan hash SHA-256 pada file rilis utama di GitHub Releases agar pengguna dapat memverifikasi keaslian file.
- Privasi Komputer Bersama (Lab Sekolah): Jika simulator memakai localStorage, data tidak boleh dikirim keluar perangkat dan wajib tersedia tombol Reset Data agar aman dipakai bergantian di PC lab sekolah.
- Kebijakan Update Dependensi: Karena stack berbasis Zola + Tailwind Standalone (zero-npm), periksa dan perbarui versi binary secara berkala hanya dari sumber rilis resmi.

=========================================
FILE: docs/08-sdd-and-dod.md
=========================================
# 08 - Spec-Driven Development (SDD) & Definition of Done (labkit)

Prinsip: Tulis spesifikasi singkat sebelum menulis kode (No Spec, No Code).

## 1. Alur Spec-Driven Development (SDD)
Untuk setiap fitur/simulator baru di labkit:
1. Buat file spesifikasi di docs/specs/<nama-fitur>.md menggunakan template di bawah.
2. Pastikan input, output, edge cases, dan kriteria uji sudah jelas.
3. Baru tulis kode HTML/CSS/Vanilla JS sesuai spesifikasi (tidak menambah fitur di luar spec).
4. Uji sesuai daftar Acceptance Criteria sebelum commit.

## 2. Template Spesifikasi Singkat (docs/specs/_template.md)
- Tujuan: 1 kalimat masalah yang diselesaikan.
- Input Pengguna: Field/tombol apa saja yang tersedia.
- Output yang Diharapkan: Hasil yang tampil di layar.
- Edge Cases & Validasi: Input salah, kosong, nilai batas, atau kondisi offline.
- Keamanan: Pastikan tanpa innerHTML mentah, tanpa eval(), tanpa kirim data keluar.
- Acceptance Criteria: Checklist terukur kapan fitur dinyatakan selesai.

## 3. Definition of Done (DoD) Global
Sebuah tugas/aset dianggap SELESAI jika seluruh poin berikut terpenuhi:
- [ ] Spesifikasi singkat di docs/specs/ sudah ada (untuk fitur/simulator).
- [ ] Kode mengikuti AGENTS.md (Light Mode elegan, Full-Width, Vanilla JS, zero-bloat).
- [ ] Lolos audit keamanan (docs/07-security-hardening.md).
- [ ] Lolos pengujian fungsional & zola check / zola build (saat site/ aktif).
- [ ] docs/PROGRESS.md diperbarui dan scripts/bundle-docs.sh dijalankan.

=========================================
FILE: docs/09-sitemap-and-routing.md
=========================================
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

=========================================
FILE: docs/10-arnoloka-threads-redesign.md
=========================================
# 10 - Arah Ulang arnoloka (Official Mini ala Threads + Rak labkit)

## 1. Identitas
- Brand utama: arnoloka (official mini dari channel YouTube arnoloka)
- Rak alat di dalam situs: labkit (berisi guru/, simulator/, file-lab/)
- Gaya bahasa: personal, tenang, catatan praktisi (tanpa bahasa brosur/promo startup)
- Aturan YouTube: tidak memaksa pengunjung menonton video; tautan video hanya tampil sebagai kartu lampiran tipis pada utas yang relevan.

## 2. Palet Warna & Kontras
- Kanvas latar: #FAF9F7 | Permukaan feed: #FFFFFF | Garis pemisah: #E6E2DC
- Teks utama: #181715 | Teks sekunder: #66615A
- Primer (terakota): #A2582A (aman dengan teks putih #FFFFFF)
- Sekunder (hijau hutan): #1C4E29 (aman dengan teks putih #FFFFFF)
- Aksen (kuning): #FBE112 (hanya sebagai fill/garis tipis/pil dengan teks gelap #181715 atau #1C4E29; dilarang jadi warna teks di atas putih)

## 3. Arsitektur Tata Letak (Adaptasi Referensi 3-Kolom)
- Desktop (>= 1280px): Sidebar kiri (Beranda, Cari, Rak labkit, Tersimpan, Tentang + filter topik) | Kolom feed tengah | Panel kanan (cari cepat + sorotan terbaru).
- Laptop / zoom 110% (768px - 1279px): Sidebar kiri otomatis menyusut menjadi rel ikon ramping; kolom feed tetap lega untuk proyektor.
- HP (< 768px): Header atas tipis + navigasi bawah ringkas.

## 4. Konten Utas & Composer Lokal
- Postingan disimpan sebagai Markdown di site/content/utas/ (penamaan YYYY-MM-DD-judul.md).
- Pemisah lanjutan utas: komentar HTML <!-- lanjut --> di dalam body Markdown.
- Composer lokal: tools/composer.html (di luar folder site/, tidak ikut ter-publish ke GitHub Pages) untuk menyusun utas via modal ala New thread dan mengekspor file .md.

## 5. Keamanan & Kebijakan Statis
- Tetap zero-npm (Zola + Tailwind Standalone + Vanilla JS).
- Tidak ada fitur palsu (tanpa angka like/komentar/repost fiktif).
- Fitur Tersimpan disimpan lokal di browser (localStorage) dengan tombol bersihkan data.
- Kotak apresiasi sukarela tidak ditempel mekanis di semua halaman; diletakkan tenang di halaman Tentang atau kaki panel kanan.

=========================================
FILE: docs/11-youtube-content-architecture.md
=========================================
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

=========================================
FILE: docs/PROGRESS.md
=========================================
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

