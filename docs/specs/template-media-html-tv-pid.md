# Spec: Template Media HTML Tunggal untuk TV PID (Offline Flashdisk)

- Status: approved
- Kategori: file-lab
- Route: /file-lab/template-media-html-tv-pid/
- Target Utama: Guru SD, SMP, SMA, dan SMK (pengguna TV PID/IFP tanpa internet)

## 1. Tujuan
Menyediakan pembuat file kuis/flashcard HTML tunggal (1 file .html mandiri, tanpa CDN/internet) yang bisa langsung diisi guru, disimpan ke flashdisk, dan dibuka di browser TV PID kelas.

## 2. Input Pengguna
- Judul materi / kuis.
- Daftar soal/kartu dengan format satu baris satu kartu: `Pertanyaan | Jawaban`.
- Tombol Muat Contoh, Pratinjau, dan Unduh File HTML Offline.

## 3. Output yang Diharapkan
- File `.html` tunggal yang berjalan 100% offline dengan tombol besar ramah sentuh TV PID (Sebelumnya, Tampilkan Jawaban, Berikutnya).
- Menyertakan watermark halus arnoloka beserta URL resmi di footer file hasil unduhan.

## 4. Keamanan & Privasi
- Seluruh input di-escape aman sebelum disisipkan ke file HTML yang diunduh (anti-XSS).
- Tanpa innerHTML dari input mentah, tanpa eval(), dan tanpa kirim data ke server.
