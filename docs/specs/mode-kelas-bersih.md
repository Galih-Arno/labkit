# Spec: Mode Kelas Bersih (Proyektor & TV PID)

- Status: approved
- Kategori: guru
- Route: /guru/mode-kelas-bersih/
- Target Utama: Guru SD, SMP, SMA, dan SMK (tampilan live proyektor / TV PID)

## 1. Tujuan
Menyediakan utilitas live ruang kelas (timer praktik, pengacak kelompok, papan skor) yang bersih tanpa iklan, pop-up, maupun pelacak, dan siap dipakai offline di layar proyektor atau TV PID.

## 2. Input Pengguna
- Timer: preset menit (5/10/15/25/45), input menit kustom, tombol Mulai/Jeda/Reset, dan toggle suara bel.
- Pengacak Kelompok: textarea daftar nama (1 baris 1 nama), jumlah kelompok (2-10), tombol Acak & Reset.
- Papan Skor: tombol +1 / -1 per kelompok, Reset Skor.
- Tombol Mode TV PID / Lebar (memakai [data-wide-toggle] di labkit-ui.js).

## 3. Output yang Diharapkan
- Tampilan timer besar yang terbaca dari bangku belakang.
- Daftar kelompok hasil acak yang rapi dan tombol salin teks.
- Papan skor real-time untuk maksimal 6 kelompok.

## 4. Edge Cases & Validasi
- Daftar nama kosong atau kurang dari jumlah kelompok: tampilkan pesan ramah tanpa error.
- Timer kustom <= 0 atau > 180 menit: dibatasi otomatis ke 1-180 menit.
- Bekerja 100% offline tanpa CDN/audio eksternal (Web Audio API opsional).

## 5. Keamanan & Privasi
- Tidak memakai innerHTML, eval(), atau new Function().
- Tidak memakai localStorage dan tidak mengirim daftar nama siswa ke server mana pun.

## 6. Acceptance Criteria
- [ ] Timer berjalan akurat, bisa dijeda/direset, dan bel opsional tidak error bila browser memblokir audio.
- [ ] Pengacak kelompok membagi rata semua nama tanpa ada yang hilang.
- [ ] Papan skor +1/-1 & Reset berfungsi dengan target sentuh >= 44px.
- [ ] Lolos zola check dan zola build tanpa error.
