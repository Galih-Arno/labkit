# Spec: Simulator Gerbang Logika & Rangkaian Digital (Logic Gate Lab)

- Status: approved
- Kategori: simulator
- Route: /simulator/logic-gate-lab/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #4)
- Target Utama: SMP, SMA, dan SMK (TJKT / Informatika)

## 1. Tujuan
Menyediakan kanvas simulasi gerbang logika dasar (AND, OR, NOT, XOR) interaktif yang tajam di proyektor kelas dan ringan di laptop RAM 4GB agar siswa memahami tabel kebenaran secara visual tanpa menghafal.

## 2. Input Pengguna
- Sakelar Input A (0 / 1)
- Sakelar Input B (0 / 1, otomatis nonaktif/tersembunyi pada gerbang NOT)
- Pemilih Jenis Gerbang Logika: AND, OR, NOT, XOR
- Tombol Reset (mengembalikan Input A=0, B=0, Gerbang=AND)

## 3. Output yang Diharapkan
- Indikator visual status input (0 = LOW / mati, 1 = HIGH / menyala)
- Simbol teks/SVG statis gerbang logika aktif beserta ekspresi aljabar Boolean
- Indikator LED output (0 / 1) yang berubah real-time saat sakelar ditekan
- Tabel kebenaran (Truth Table) otomatis dengan baris aktif tersorot tegas

## 4. Edge Cases & Validasi
- Saat mode NOT dipilih: Input B diabaikan dalam perhitungan dan ditandai nonaktif agar tidak membingungkan siswa.
- Mode offline & PC lab bersama: 100% berjalan lokal di browser (Vanilla JS), tombol Reset mengembalikan state awal.
- Layar proyektor & mobile: teks besar, kontras tinggi (Light Mode Swiss Editorial Lab).

## 5. Keamanan & Privasi
- Dilarang memakai innerHTML, outerHTML, eval(), atau new Function().
- Semua pembaruan DOM wajib memakai textContent dan manipulasi classList.
- Tidak ada inline script (seluruh logika ada di site/static/js/logic-gate.js) agar lolos CSP ketat.

## 6. Acceptance Criteria
- [ ] Perubahan sakelar Input A, Input B, atau jenis gerbang langsung memperbarui LED output dan ekspresi Boolean.
- [ ] Baris tabel kebenaran yang sesuai dengan input saat ini otomatis tersorot.
- [ ] Mode NOT menonaktifkan Input B dengan jelas dan hanya menampilkan 2 baris tabel kebenaran.
- [ ] Lolos zola check dan zola build tanpa error.
