# Spec: Lab Virtual Cara Kerja AI (Klasifikasi Pola & Bias Data)

- Status: approved
- Kategori: simulator
- Route: /simulator/ai-classification-bias-lab/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #8)
- Target Utama: SMP, SMA, dan SMK (Informatika / KKA)

## 1. Tujuan
Menyediakan simulasi visual interaktif ringan yang memperlihatkan bagaimana model klasifikasi sederhana belajar dari data latih (training data) dan bagaimana data yang tidak seimbang menyebabkan bias prediksi.

## 2. Input Pengguna
- 2 tombol preset data latih:
  1. "Data Seimbang" (jumlah contoh Biru/Segitiga dan Merah/Lingkaran sama)
  2. "Data Bias (Berat ke Biru)" (contoh Biru jauh lebih banyak)
- Slider komposisi data latih (jumlah sampel Kelas A vs Kelas B)
- Uji item baru: pilih bentuk/warna (Biru, Ungu/Campuran, Merah) lalu klik "Uji Prediksi"
- Tombol Reset

## 3. Output yang Diharapkan
- Ringkasan persentase & bar visual distribusi data latih (Kelas A vs Kelas B)
- Hasil prediksi AI terhadap item uji beserta tingkat keyakinan (confidence %)
- Penjelasan otomatis 1 kalimat mengapa AI menghasilkan prediksi tersebut (termasuk peringatan jika data latih bias)

## 4. Edge Cases & Validasi
- Jika total data latih = 0 (kedua slider 0): tampilkan pesan "Belum ada data latih, AI tidak dapat memprediksi."
- Item uji "Campuran/Ambigu" akan condong ke kelas dengan proporsi data latih lebih besar—memperagakan efek bias data secara nyata di proyektor kelas.
- Berjalan 100% lokal di browser (Vanilla JS), tanpa API/model AI eksternal.

## 5. Keamanan & Privasi
- Dilarang memakai innerHTML, outerHTML, eval(), atau new Function().
- Seluruh pembaruan DOM wajib memakai textContent dan manipulasi style/classList.
- Tidak ada inline script (logika terpisah di site/static/js/ai-bias.js).

## 6. Acceptance Criteria
- [ ] Preset "Data Seimbang" dan "Data Bias" langsung mengubah bar distribusi dan hasil prediksi item ambigu.
- [ ] Kondisi data kosong (0 sampel) ditangani dengan pesan yang jelas tanpa error/NaN.
- [ ] Lolos zola check dan zola build tanpa error (total 9 pages, 0 orphan).
