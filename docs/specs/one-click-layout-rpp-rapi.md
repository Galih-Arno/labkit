# Spec: One-Click Layout RPP Rapi (Google Docs + Apps Script)

- Status: approved
- Kategori: guru
- Route: /guru/one-click-layout-rpp-rapi/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #6)
- Target Utama: Guru SD, SMP, SMA, dan SMK (pengguna hasil AI untuk Modul Ajar / RPP)

## 1. Tujuan
Menyediakan template Google Docs dan kode Google Apps Script satu klik yang merapikan format hasil copy-paste dari AI (heading, spasi, margin A4, bullet, dan garis tabel) tanpa perlu merapikan manual satu per satu.

## 2. Input Pengguna
- Guru menyalin kode Apps Script dari halaman web ke menu Extensions -> Apps Script di Google Docs miliknya.
- Tidak ada input form kompleks; interaksi halaman berupa HTML5 <details>/<summary> untuk melihat kode sumber, panduan pemasangan 3 langkah, dan penjelasan izin keamanan.

## 3. Output yang Diharapkan
- Kode sumber lengkap Google Apps Script (`rapikanRPP()`) yang:
  1. Menyetel ukuran kertas A4 dan margin rapi (2 cm semua sisi).
  2. Mengatur font standar bersih (Arial / Plus Jakarta Sans fallback) dan spasi baris 1.15.
  3. Mengubah baris berawalan `#`, `##`, `###` (Markdown hasil AI) menjadi Heading 1, 2, 3 asli Google Docs.
  4. Menghapus tanda bintang ganda (`**`) markdown sekaligus menebalkan atau membersihkan simbol mentah.
  5. Menambahkan menu khusus "labkit" di toolbar Google Docs ("Rapikan RPP Sekarang").
- Panduan Audit Keamanan & Izin Minimal (hanya akses dokumen yang sedang terbuka via `@OnlyCurrentDoc`).

## 4. Edge Cases & Validasi
- Tidak ada akses ke Drive, Gmail, atau dokumen lain milik guru (dibatasi anotasi `@OnlyCurrentDoc`).
- Aman dijalankan berulang kali pada dokumen yang sama tanpa merusak isi teks.

## 5. Keamanan & Privasi
- Halaman web: tanpa innerHTML, eval(), atau inline script (100% lolos CSP ketat).
- Skrip Apps Script: wajib memakai komentar `/** @OnlyCurrentDoc */` di baris paling atas agar Google hanya meminta izin pada 1 dokumen yang sedang dibuka.
- Peringatan privasi: jangan memasukkan data pribadi siswa ke AI publik.

## 6. Acceptance Criteria
- [ ] Kode Apps Script tampil rapi, bersih, terbuka untuk diaudit guru, dan memakai `@OnlyCurrentDoc`.
- [ ] Panduan 3 langkah pemasangan jelas bagi guru non-IT.
- [ ] Lolos zola check dan zola build tanpa error (total 8 pages, 0 orphan).
