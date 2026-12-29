# Spec: Bedah Nilai & Remedial Lokal

- Status: approved
- Kategori: guru
- Route: /guru/bedah-nilai-remedial/
- Target Utama: Guru SD, SMP, SMA, dan SMK

## 1. Tujuan
Membantu guru mengolah data nilai mentah dari Excel/Google Sheets/CSV secara lokal di browser untuk mendapatkan statistik akurat, distribusi nilai, dan daftar siswa remedial berdasarkan KKTP tanpa mengunggah data siswa ke internet.

## 2. Input Pengguna
- Textarea paste data (format: Nama<TAB/koma/titik-koma>Nilai, 1 siswa per baris).
- Input angka KKTP / batas tuntas (default 75, rentang 0-100).
- Tombol Muat Data Contoh, Proses, Salin Ringkasan, Cetak / PDF, dan Bersihkan.

## 3. Output yang Diharapkan
- Ringkasan statistik: jumlah siswa, rata-rata, median, nilai tertinggi, terendah, jumlah tuntas & remedial, serta persentase ketuntasan.
- Distribusi rentang nilai (<60, 60-74, 75-89, 90-100).
- Tabel daftar siswa remedial (diurutkan dari nilai terendah) dan daftar lengkap.

## 4. Edge Cases & Validasi
- Data kosong, header teks (misal "Nama,Nilai"), koma desimal Indonesia (misal "78,5"), dan baris tidak valid ditangani dengan aman tanpa error console.
- Nilai di luar 0-100 dihitung sebagai baris dilewati dan dilaporkan jumlahnya.

## 5. Keamanan & Privasi
- Tanpa innerHTML, eval(), atau new Function() (wajib createElement + textContent).
- Tanpa localStorage dan tanpa kirim data ke server eksternal.

## 6. Acceptance Criteria
- [ ] Mampu membaca paste dari Excel (tab) maupun CSV (koma / titik koma).
- [ ] Perhitungan rata-rata, median, min, max, dan daftar remedial akurat.
- [ ] Tombol Salin Ringkasan dan Cetak PDF berjalan bersih.
- [ ] Lolos zola check dan zola build tanpa error.
