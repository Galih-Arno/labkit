# Spec: Pembuat LKPD & Rubrik Asesmen PBL (Skala 1-4)

- Status: approved
- Kategori: guru
- Route: /guru/pembuat-lkpd-rubrik-pbl/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #5)
- Target Utama: Guru SD, SMP, SMA, dan SMK (Project-Based Learning / PBL)

## 1. Tujuan
Menyediakan generator prompt bank siap salin yang mengubah topik materi apa pun menjadi Lembar Kerja Peserta Didik (LKPD) dan rubrik asesmen proyek berbasis PBL skala 1-4.

## 2. Input Pengguna
- Jenjang (SD / SMP / SMA / SMK)
- Topik / Judul Proyek
- Produk Akhir Proyek (misal: Poster, Topologi Jaringan, Kode Program, Presentasi)
- Alokasi Waktu & Ukuran Kelompok
- Tombol Reset Data

## 3. Output yang Diharapkan
- 2 blok prompt siap salin:
  1. Prompt LKPD PBL (Pemantik, Langkah Kerja, Refleksi)
  2. Prompt Rubrik Asesmen Skala 1-4 (Perlu Bimbingan, Cukup, Baik, Sangat Baik)
- Tombol "Salin Prompt" dengan umpan balik status ("Tersalin")

## 4. Edge Cases & Validasi
- Jika topik atau produk akhir kosong: tetap hasilkan prompt valid dengan placeholder yang jelas.
- Berjalan 100% lokal di browser (Vanilla JS), tanpa pengiriman data ke server/AI eksternal.
- Peringatan privasi: jangan memasukkan data pribadi siswa ke AI publik.

## 5. Keamanan & Privasi
- Tanpa innerHTML, outerHTML, eval(), atau new Function().
- Seluruh pembaruan DOM wajib memakai textContent.
- Tidak ada inline script (logika terpisah di site/static/js/lkpd-pbl.js).

## 6. Acceptance Criteria
- [ ] Perubahan input langsung memperbarui isi kedua prompt secara real-time.
- [ ] Tombol Salin bekerja dengan konfirmasi sementara.
- [ ] Lolos zola check dan zola build tanpa error.
