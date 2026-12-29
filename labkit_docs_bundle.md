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

=========================================
FILE: docs/00-vision-and-scope.md
=========================================
# 00 - Visi, Strategi, dan Ruang Lingkup (labkit)

## 1. Identitas Proyek
- Nama: labkit
- Kreator: Guru TKJ & S1 Teknik Informatika (Tech-Educator & Praktisi Lab)
- Visi: Ekosistem edukasi digital terbuka (open-resource) bagi guru dan siswa Indonesia (SD hingga SMK) yang berfokus pada Simulasi Lab Virtual, Otomatisasi Kerja Guru, dan Gudang File Praktik.

## 2. Prinsip Utama: "1 Aset = 2 Output"
Setiap aset praktis yang selesai dibuat menghasilkan dua keluaran sekaligus:
1. Website (labkit): Halaman alat/simulator/prompt/file siap pakai dengan panduan 3 langkah.
2. YouTube: Video demo santai (5-10 menit) yang menautkan langsung ke halaman aset tersebut.

## 3. Strategi Penetrasi (Beachhead Strategy)
Meski visi jangka panjang mencakup SD-SMK, urutan eksekusi diprioritaskan agar kuat secara otoritas:
1. Prioritas 1: SMK (TJKT/RPL) & Guru Informatika (keunggulan utama kreator).
2. Prioritas 2: SMP & SMA (simulator visual & rubrik proyek KKA).
3. Prioritas 3: SD (Unplugged Coding & RPP tanpa komputer).

## 4. Model Monetisasi (Low-Friction Appreciation)
- 100% Gratis & Tanpa Iklan: Tidak ada paywall atau pop-up yang mengganggu kegiatan belajar di kelas.
- Tip Jar (Peak Gratitude): Kotak apresiasi (QRIS statis / Saweria / Trakteer) diletakkan secara elegan di bawah area hasil/unduhan setelah pengguna merasakan manfaatnya.

## 5. Non-Goals (Yang Tidak Dikerjakan)
- Tidak membangun sistem login/akun pengguna atau backend database di fase awal.
- Tidak menggunakan framework JS berat (React/Next.js/Node.js).
- Tidak mengejar produksi video sinematik berdurasi panjang.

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
# 02 - Skema Konten & Kontrak Data (labkit)

## 1. Struktur Folder Konten Zola (site/content/)
- site/content/guru/       -> Zona A: Otomatisasi RPP Deep Learning & KKA
- site/content/simulator/  -> Zona B: Lab Virtual Interaktif (Vanilla JS)
- site/content/file-lab/   -> Zona C: Gudang File Praktik & Troubleshooting

## 2. Standar Frontmatter (TOML untuk Zola)
Setiap file Markdown aset wajib memiliki metadata konsisten berikut:
- title       : Judul singkat & jelas
- description : 1 kalimat masalah yang diselesaikan
- date        : Format YYYY-MM-DD
- weight      : Urutan tampil (opsional)
- taxonomies  :
  - jenjang   : ["SMK", "SMA", "SMP", "SD"] (pilih yang relevan)
  - kategori  : ["guru", "simulator", "file-lab"]
- extra       :
  - mode      : "plugged" | "unplugged" | "hybrid"
  - status    : "draft" | "ready" | "published"
  - version   : "1.0.0"
  - youtube_id: ID video pendamping (kosongkan jika belum rilis)
  - download  : Tautan GitHub Releases (jika ada file besar)
  - software  : Versi kompatibilitas (misal: "Packet Tracer 8.x")
  - js_module : Nama file JS di static/js/ (khusus halaman simulator)

## 3. Aturan Penamaan File
- Wajib kebab-case huruf kecil tanpa spasi (contoh: visual-subnetting-ipv4.md).
- Tidak boleh memakai karakter spesial selain tanda hubung (-).

=========================================
FILE: docs/03-asset-catalog.md
=========================================
# 03 - Katalog 10 Aset Perdana (labkit)

Prinsip: 1 Aset = 2 Output (1 Halaman Web labkit + 1 Video Demo YouTube).
Urutan eksekusi mengikuti strategi Beachhead (SMK TJKT/Informatika dulu).

## Prioritas 1 - Gelombang Pertama (Quick-Win)
1. [file-lab] lab-troubleshooting-jaringan-dasar
   - Isi: 5 file Cisco Packet Tracer (.pkt) kasus error umum + kunci perbaikan.
   - Target: SMK (TJKT)
   - Status: draft
2. [simulator] visual-subnetting-ipv4
   - Isi: Sandbox pembagian blok IP, konversi biner, dan uji konektivitas host real-time.
   - Target: SMK (TJKT) & Informatika
   - Status: draft
3. [guru] generator-rpp-kka-mode-ganda
   - Isi: Chained-prompt + contoh output nyata mode Plugged & Unplugged.
   - Target: SD-SMK (Guru KKA/Informatika)
   - Status: draft

## Prioritas 2 - Ekspansi Simulator & Guru
4. [simulator] logic-gate-lab
   - Isi: Kanvas gerbang logika AND, OR, NOT, XOR + indikator LED untuk proyektor.
   - Target: SMP, SMA, SMK
   - Status: draft
5. [guru] pembuat-lkpd-rubrik-pbl
   - Isi: Prompt bank pengubah topik materi menjadi LKPD & rubrik skala 1-4.
   - Target: SD-SMK
   - Status: draft
6. [guru] one-click-layout-rpp-rapi
   - Isi: Template Google Docs + Google Apps Script perapi format hasil AI.
   - Target: SD-SMK
   - Status: draft

## Prioritas 3 - Pelengkap Ekosistem
7. [file-lab] starter-kit-linux-mikrotik-ram-4gb
   - Isi: Skrip .rsc & bash ringan + panduan optimalisasi emulator.
   - Target: SMK (TJKT)
   - Status: draft
8. [simulator] ai-classification-bias-lab
   - Isi: Simulasi melatih model mini mengenali pola & memahami bias data.
   - Target: SMP, SMA
   - Status: draft
9. [guru] generator-soal-troubleshooting-anti-contek
   - Isi: Pembuat variasi soal praktik setara per kelompok siswa.
   - Target: SMA, SMK
   - Status: draft
10. [file-lab] kit-kartu-unplugged-coding-a4
    - Isi: PDF A4 siap cetak berisi kartu perintah logika, perulangan, & papan main.
    - Target: SD, SMP (tanpa lab PC)
    - Status: draft

=========================================
FILE: docs/04-ui-ux-system.md
=========================================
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
# 06 - Roadmap Eksekusi (labkit)

## Fase 0 - Fondasi Dokumentasi & Arsitektur (Saat Ini)
- [x] Struktur direktori utama ~/labkit
- [x] AGENTS.md (22 divisi, anti-slop, anti efek domino, 5 gerbang kerja)
- [x] docs/00 sampai docs/06 lengkap
- [x] scripts/bundle-docs.sh dan labkit_docs_bundle.md
- [x] README.md dan .gitignore

## Fase 1 - Kerangka Web Zola + Tailwind + PWA
- [ ] Inisialisasi site/config.toml dan struktur folder Zola
- [ ] Setup Tailwind CSS Standalone CLI + palet Light Mode elegan
- [ ] Buat base.html (full-width layout), beranda Bento Grid, dan shortcode sawer()
- [ ] Tambahkan manifest.json dan sw.js (strategi cache offline-first)
- [ ] Setup GitHub Actions untuk deploy otomatis ke GitHub Pages

## Fase 2 - Eksekusi Vertikal Aset #1 (Hulu ke Hilir)
- [ ] Buat halaman & materi Aset #1 (Visual Subnetting atau Troubleshooting Jaringan Dasar)
- [ ] Uji keamanan, aksesibilitas, dan build lokal (zola check / zola build)
- [ ] Siapkan naskah & rekam video demo YouTube 5-10 menit

## Fase 3 - Ekspansi Bertahap (Gelombang 1 -> 3)
- [ ] Lengkapi 3 aset Prioritas 1 (SMK TJKT & Guru KKA/Informatika)
- [ ] Lengkapi aset Prioritas 2 & 3 hingga 10 aset utama aktif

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

