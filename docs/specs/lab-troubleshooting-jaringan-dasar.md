# Spec: Lab Troubleshooting Jaringan Dasar (.pkt)

- Status: approved
- Kategori: file-lab
- Route: /file-lab/lab-troubleshooting-jaringan-dasar/
- Target Utama: SMK (TJKT) & mahasiswa jaringan tingkat dasar

## 1. Tujuan
Menyediakan 5 skenario latihan troubleshooting jaringan Cisco Packet Tracer (.pkt) siap pakai beserta gejala masalah, ruang unduhan + SHA-256 checksum, dan kunci perbaikan yang dapat dibuka/tutup (accordion) agar siswa mencoba memecahkan masalah dulu sebelum melihat jawaban.

## 2. Daftar 5 Skenario Kasus
1. Kasus 01 - Salah Subnet Mask (Host tidak bisa ping satu segmen)
2. Kasus 02 - Default Gateway Keliru (Ping lokal sukses, beda jaringan gagal)
3. Kasus 03 - Port Switch Shutdown / Salah VLAN
4. Kasus 04 - Konflik Alamat IP (Duplicate IP Address)
5. Kasus 05 - Kabel / Interface Router Belum Aktif (no shutdown)

## 3. Input Pengguna
- Tombol buka/tutup (<details>/<summary>) untuk melihat petunjuk & kunci perbaikan per kasus (zero JS, murni HTML5 semantik).
- Tautan unduh file .pkt (siap dihubungkan ke GitHub Releases).

## 4. Keamanan & Integritas
- Tanpa innerHTML, tanpa eval(), dan tanpa inline script (100% lolos CSP ketat).
- Menampilkan slot SHA-256 checksum di setiap file rilis agar guru dapat memverifikasi keaslian file unduhan.
- Menyertakan catatan lingkungan uji (jalankan hanya di Cisco Packet Tracer / lab).

## 5. Acceptance Criteria
- [ ] Ke-5 skenario tampil rapi dalam gaya Swiss Editorial Lab.
- [ ] Kunci perbaikan tersembunyi secara default dan bisa dibuka dengan klik.
- [ ] Lolos zola check dan zola build tanpa error.
