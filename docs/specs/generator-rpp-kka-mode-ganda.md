# Spec: Generator RPP KKA Mode Ganda (Plugged & Unplugged)

- Status: approved
- Kategori: guru
- Route: /guru/generator-rpp-kka-mode-ganda/
- Target Utama: Guru SD, SMP, SMA, dan SMK pengampu Koding & Kecerdasan Artifisial (KKA)

## 1. Tujuan
Membantu guru menyusun prompt berantai (chained-prompt) siap salin untuk menghasilkan Modul Ajar / RPP KKA berbasis Deep Learning yang otomatis menyesuaikan kondisi sarana sekolah (Plugged / ada lab komputer atau Unplugged / tanpa komputer).

## 2. Input Pengguna
- Jenjang & Fase (SD / SMP / SMA / SMK)
- Mode Pembelajaran (Plugged / Unplugged / Keduanya)
- Topik Materi KKA (input teks bebas)
- Alokasi Waktu (JP / menit)
- Konteks / Keterbatasan Kelas (opsional)
- Tombol Reset Data

## 3. Output yang Diharapkan
- 3 tahap prompt berantai (Chained-Prompt):
  1. Tahap 1: Kerangka Tujuan & Asesmen (CP, TP, KKTP)
  2. Tahap 2: Skenario Kegiatan Inti (Plugged atau Unplugged)
  3. Tahap 3: LKPD & Rubrik Penilaian Skala 1-4
- Tombol "Salin Prompt" di setiap tahap dengan umpan balik status ("Tersalin")

## 4. Edge Cases & Validasi
- Jika topik dikosongkan: tetap hasilkan prompt valid dengan placeholder [Isi Topik Materi].
- Mode offline & PC lab bersama: 100% berjalan lokal di browser (Vanilla JS), tombol Reset Data mengembalikan nilai awal.
- Tanpa pengiriman data ke server atau API AI eksternal (guru menyalin prompt ke AI pilihan mereka sendiri).

## 5. Keamanan & Privasi
- Tanpa innerHTML dan tanpa eval() (wajib textContent).
- Tidak ada inline script (semua logika di site/static/js/rpp-kka.js) agar lolos CSP ketat.

## 6. Acceptance Criteria
- [ ] Perubahan jenjang, mode (Plugged/Unplugged), dan topik langsung memperbarui isi ketiga prompt secara real-time.
- [ ] Tombol Salin bekerja dengan baik dan menampilkan konfirmasi sementara.
- [ ] Lolos zola check dan zola build tanpa error.
