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
