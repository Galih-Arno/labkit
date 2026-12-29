# Spec: Starter Kit Linux & MikroTik Ramah RAM 4GB

- Status: approved
- Kategori: file-lab
- Route: /file-lab/starter-kit-linux-mikrotik-ram-4gb/
- Terkait Katalog: docs/03-asset-catalog.md (Aset #7)
- Target Utama: SMK (TJKT) & Praktisi Lab Sekolah dengan PC/Laptop RAM 4GB

## 1. Tujuan
Menyediakan kumpulan skrip konfigurasi dasar siap salin (.rsc untuk MikroTik RouterOS v7 dan .sh/bash untuk Linux Ubuntu/Debian server) yang ringan dan aman untuk praktikum di perangkat berspesifikasi rendah.

## 2. Input Pengguna
- Tidak ada input form kompleks; interaksi berupa HTML5 <details>/<summary> (akordeon tanpa JS berat) untuk membuka tiap blok skrip.
- Tombol "Salin Skrip" pada setiap blok konfigurasi (Vanilla JS opsional atau klik salin manual).

## 3. Output yang Diharapkan
- 3 modul skrip siap pakai:
  1. MikroTik RouterOS v7 (.rsc): Identitas, IP LAN/WAN dasar, DHCP Server, NAT Masquerade, dan proteksi firewall dasar.
  2. Linux Server (.sh): Pembaruan sistem, pemasangan SSH aman, UFW firewall dasar, dan pengecekan layanan ringan.
  3. Checklist Uji Praktikum: Perintah verifikasi ping, ip addr, dan status service.
- Catatan kompatibilitas versi software & hash SHA-256 placeholder untuk paket rilis GitHub Releases.

## 4. Edge Cases & Validasi
- Seluruh skrip menggunakan IP privat dokumentasi (192.168.10.0/24) dan nama interface generik (ether1/ether2) agar aman dipakai di lab tanpa bentrok jaringan sekolah.
- Tidak mencantumkan password produksi, token, atau data pribadi.

## 5. Keamanan & Privasi
- Tanpa innerHTML, eval(), atau inline script.
- Peringatan eksplisit agar siswa mengganti password default sebelum menghubungkan perangkat ke jaringan produksi.

## 6. Acceptance Criteria
- [ ] Seluruh blok skrip tampil rapi dengan font monospace dan kontras tinggi di proyektor kelas.
- [ ] Akordeon <details>/<summary> dapat dibuka-tutup tanpa error.
- [ ] Lolos zola check dan zola build tanpa error (total 7 pages, 0 orphan).
