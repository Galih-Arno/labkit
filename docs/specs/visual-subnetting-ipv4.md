# Spec: Visual Subnetting IPv4

- Status: approved
- Kategori: simulator
- Route: /simulator/visual-subnetting-ipv4/
- Target Utama: SMK (TJKT/RPL) & pembelajaran jaringan dasar

## 1. Tujuan
Membantu siswa dan guru memvisualisasikan pembagian blok IPv4, subnet mask, konversi biner, dan uji apakah dua IP berada dalam satu jaringan (subnet) yang sama secara real-time di browser.

## 2. Input Pengguna
- Field IP Address IPv4 (contoh: 192.168.10.10)
- Slider & dropdown CIDR prefix (/8 sampai /32)
- Tombol preset cepat (/24, /25, /26, /27, /28, /30)
- Uji Konektivitas (Host A vs Host B): 2 input IP untuk mengecek apakah keduanya satu subnet
- Tombol Reset Data (kembali ke default 192.168.10.10/24)

## 3. Output yang Diharapkan
- Network Address, Broadcast Address, Subnet Mask (desimal), Wildcard Mask
- Rentang Usable Host (First Host - Last Host) dan jumlah Usable Host
- Visualisasi Biner 32-bit yang membedakan bit Network (aksen gelap/hijau) dan bit Host (abu-abu lembut)
- Hasil uji Host A vs Host B: Satu Subnet (bisa komunikasi langsung) atau Beda Subnet (butuh router)

## 4. Edge Cases & Validasi
- Input kosong atau format IP bukan 4 oktet angka 0-255: tampilkan pesan validasi jelas tanpa error di console.
- CIDR /31 dan /32: ditangani dengan benar (usable host 0 untuk /32 atau point-to-point RFC 3021 untuk /31 diberi catatan jelas).
- Mode offline & layar proyektor kelas: 100% berjalan lokal (Vanilla JS), kontras tinggi (Swiss Editorial Lab), responsif tanpa scroll horizontal.

## 5. Keamanan & Privasi
- Tidak memakai innerHTML atau eval() dengan input pengguna (wajib gunakan textContent dan createElement).
- Tidak mengirim data ke server eksternal.
- Tidak menyimpan data sensitif; tombol Reset Data mengembalikan state awal untuk PC lab bersama.

## 6. Acceptance Criteria
- [ ] Perhitungan akurat untuk /24, /25, /26, /27, /28, /30, /31, dan /32.
- [ ] Visualisasi bit biner berubah real-time saat IP atau prefix digeser.
- [ ] Uji konektivitas Host A vs Host B menampilkan status yang benar.
- [ ] Tidak ada inline script (semua logika di site/static/js/subnetting.js) agar lolos CSP ketat.
- [ ] Lolos zola check dan zola build tanpa error.
