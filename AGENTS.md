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
