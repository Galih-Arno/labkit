# Spec: Generator Soal Troubleshooting Anti-Contek

- Status: approved
- Kategori: guru
- Route: /guru/generator-soal-troubleshooting-anti-contek/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #9)
- Target Utama: Guru SMK (TJKT / RPL) & Informatika

## 1. Tujuan
Membuat generator variasi soal praktik troubleshooting yang setara tingkat kesulitannya per kelompok siswa (misal IP, subnet mask, atau parameter kasus berbeda) sehingga setiap kelompok mengerjakan skenario unik tanpa saling menyontek.

## 2. Input Pengguna
- Topik / Jenis Praktik (Jaringan IPv4 / Routing & Gateway / Firewall Dasar / Umum)
- Jumlah Kelompok / Paket Soal (2 sampai 10 kelompok)
- Tombol "Acak Ulang Variasi" (generate parameter baru yang tetap setara)
- Tombol "Salin Semua Paket" & "Reset"

## 3. Output yang Diharapkan
- Daftar kartu paket soal (Kelompok A, B, C, dst.) yang masing-masing memiliki:
  - Alamat jaringan / subnet / parameter unik
  - Instruksi tugas & gejala masalah yang setara tingkat kesulitannya
  - Kunci jawaban singkat yang dapat dibuka-tutup per kelompok lewat HTML5 <details>/<summary> (atau toggle) agar tidak langsung terlihat siswa di proyektor

## 4. Edge Cases & Validasi
- Jumlah kelompok dibatasi aman 2-10 agar tampilan rapi dan mudah dicetak.
- Tidak ada dua kelompok yang mendapat IP/subnet identik dalam satu kali generate.
- Berjalan 100% lokal di browser (Vanilla JS), tanpa pengiriman data ke server.

## 5. Keamanan & Privasi
- Dilarang memakai innerHTML, outerHTML, eval(), atau new Function().
- Seluruh pembaruan DOM wajib memakai textContent dan createElement().
- Tidak ada inline script (logika terpisah di site/static/js/soal-anti-contek.js).

## 6. Acceptance Criteria
- [ ] Perubahan topik atau jumlah kelompok langsung memperbarui daftar paket soal unik.
- [ ] Tombol "Acak Ulang Variasi" menghasilkan variasi baru yang tetap valid dan setara.
- [ ] Lolos zola check dan zola build tanpa error (total 10 pages, 0 orphan).
