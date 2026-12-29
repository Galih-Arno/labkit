# 10 - Arah Ulang arnoloka (Official Mini ala Threads + Rak labkit)

## 1. Identitas
- Brand utama: arnoloka (official mini dari channel YouTube arnoloka)
- Rak alat di dalam situs: labkit (berisi guru/, simulator/, file-lab/)
- Gaya bahasa: personal, tenang, catatan praktisi (tanpa bahasa brosur/promo startup)
- Aturan YouTube: tidak memaksa pengunjung menonton video; tautan video hanya tampil sebagai kartu lampiran tipis pada utas yang relevan.

## 2. Palet Warna & Kontras
- Kanvas latar: #FAF9F7 | Permukaan feed: #FFFFFF | Garis pemisah: #E6E2DC
- Teks utama: #181715 | Teks sekunder: #66615A
- Primer (terakota): #A2582A (aman dengan teks putih #FFFFFF)
- Sekunder (hijau hutan): #1C4E29 (aman dengan teks putih #FFFFFF)
- Aksen (kuning): #FBE112 (hanya sebagai fill/garis tipis/pil dengan teks gelap #181715 atau #1C4E29; dilarang jadi warna teks di atas putih)

## 3. Arsitektur Tata Letak (Adaptasi Referensi 3-Kolom)
- Desktop (>= 1280px): Sidebar kiri (Beranda, Cari, Rak labkit, Tersimpan, Tentang + filter topik) | Kolom feed tengah | Panel kanan (cari cepat + sorotan terbaru).
- Laptop / zoom 110% (768px - 1279px): Sidebar kiri otomatis menyusut menjadi rel ikon ramping; kolom feed tetap lega untuk proyektor.
- HP (< 768px): Header atas tipis + navigasi bawah ringkas.

## 4. Konten Utas & Composer Lokal
- Postingan disimpan sebagai Markdown di site/content/utas/ (penamaan YYYY-MM-DD-judul.md).
- Pemisah lanjutan utas: komentar HTML <!-- lanjut --> di dalam body Markdown.
- Composer lokal: tools/composer.html (di luar folder site/, tidak ikut ter-publish ke GitHub Pages) untuk menyusun utas via modal ala New thread dan mengekspor file .md.

## 5. Keamanan & Kebijakan Statis
- Tetap zero-npm (Zola + Tailwind Standalone + Vanilla JS).
- Tidak ada fitur palsu (tanpa angka like/komentar/repost fiktif).
- Fitur Tersimpan disimpan lokal di browser (localStorage) dengan tombol bersihkan data.
- Kotak apresiasi sukarela tidak ditempel mekanis di semua halaman; diletakkan tenang di halaman Tentang atau kaki panel kanan.
