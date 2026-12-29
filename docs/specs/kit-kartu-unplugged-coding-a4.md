# Spec: Kit Kartu Unplugged Coding A4 (Siap Cetak)

- Status: approved
- Kategori: file-lab
- Route: /file-lab/kit-kartu-unplugged-coding-a4/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #10)
- Target Utama: Guru & Siswa SD (Fase C) dan SMP (Fase D) tanpa lab komputer

## 1. Tujuan
Menyediakan papan main grid dan kartu perintah logika (Arah, Perulangan/Loop, Kondisi IF) dalam layout siap cetak ukuran A4 agar siswa bisa belajar berpikir komputasional tanpa komputer (unplugged).

## 2. Input Pengguna
- Tidak ada input form kompleks; interaksi berupa tombol cetak browser (`window.print()`) dan HTML5 `<details>/<summary>` untuk membuka panduan permainan & tantangan level 1-3.

## 3. Output yang Diharapkan
- 1 set Kartu Perintah Unplugged siap cetak (Maju, Belok Kiri, Belok Kanan, Ulangi 2x, Jika Ada Rintangan) dalam grid tajam hitam-putih ramah printer sekolah.
- 1 Papan Main Grid 4x4 sederhana lengkap dengan simbol Start, Finish, dan Rintangan.
- 3 skenario tantangan bertingkat untuk dimainkan berkelompok di meja kelas.

## 4. Edge Cases & Validasi
- Warna cetak didominasi hitam/abu gelap di atas putih agar hemat tinta dan tetap jelas saat difotokopi.
- Saat dicetak (`@media print`), navigasi/header web tidak mengganggu area kartu jika guru ingin langsung mencetak dari halaman web.

## 5. Keamanan & Privasi
- Tanpa innerHTML, eval(), atau inline script (100% lolos CSP ketat).
- Berjalan 100% offline/lokal.

## 6. Acceptance Criteria
- [ ] Seluruh kartu perintah & papan grid 4x4 tampil rapi dan simetris dalam layout Swiss Editorial Lab.
- [ ] Panduan 3 skenario tantangan bisa dibuka-tutup via `<details>/<summary>`.
- [ ] Lolos zola check dan zola build tanpa error (total 11 pages, 0 orphan).
