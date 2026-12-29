# Spec: Ceklis Aman TV PID & Ringkasan RPP 2026

- Status: approved
- Kategori: guru
- Route: /guru/ceklis-aman-tv-pid-dan-rpp-2026/
- Target Utama: Guru SD, SMP, SMA, dan SMK (pengguna TV PID/IFP & penyusun RPP)

## 1. Tujuan
Menyediakan lembar ceklis 1 halaman siap cetak A4 untuk keamanan pemakaian TV PID/IFP bersama (akun belajar.id) sekaligus ringkasan cepat 3 komponen minimal RPP sesuai Permendikdasmen No. 1 Tahun 2026.

## 2. Input Pengguna
- Tombol centang manual (checkbox HTML murni) untuk simulasi sebelum cetak.
- Tombol Cetak / Simpan PDF A4 (memakai helper [data-labkit-print] di labkit-ui.js).
- Tombol Salin Tautan Halaman (memakai helper [data-copy-url] di labkit-ui.js).

## 3. Output yang Diharapkan
- Lembar 1 halaman A4 yang rapi, hemat tinta, ber-watermark halus arnoloka beserta URL resmi.
- Saat dicetak, navigasi samping/bawah dan tombol aksi disembunyikan agar pas 1 lembar.

## 4. Edge Cases & Validasi
- Tetap bisa dibuka dan dicetak 100% offline.
- Teks besar dan kontras tinggi agar mudah dibaca guru senior maupun saat ditampilkan di TV PID.

## 5. Keamanan & Privasi
- Zero JS tambahan, tanpa innerHTML, tanpa eval(), tanpa localStorage, dan tanpa kirim data ke server.

## 6. Acceptance Criteria
- [ ] Tampil rapi di desktop, HP, dan layar TV PID.
- [ ] Tombol Cetak / Simpan PDF A4 hanya mencetak area lembar ceklis.
- [ ] Lolos zola check dan zola build tanpa error.
