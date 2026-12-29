# 02 - Skema Konten & Kontrak Data (arnoloka + rak labkit)

## 1. Struktur Folder Konten Zola (site/content/)
- site/content/utas/       -> Postingan personal & utas bersambung ala Threads (pemisah: komentar HTML <!-- lanjut -->)
- site/content/guru/       -> Utilitas kerja guru & literasi regulasi (rak labkit)
- site/content/simulator/  -> Simulator interaktif siap proyektor & TV PID (rak labkit)
- site/content/file-lab/   -> Paket offline HTML tunggal, skrip ringan, & cetak A4 (rak labkit)
- site/content/labkit/     -> Halaman indeks rak /labkit/
- site/content/tersimpan.md -> Halaman bookmark lokal (localStorage + tombol Bersihkan Semua Data)
- site/content/tentang.md   -> Profil arnoloka, prinsip privasi, lisensi, & apresiasi tenang

## 2. Standar Frontmatter Aset Rak labkit (TOML)
- title            : Judul singkat & jelas
- description      : 1 kalimat masalah yang diselesaikan
- date             : Format YYYY-MM-DD
- weight           : Urutan tampil (opsional)
- taxonomies:
  - jenjang        : ["smk", "sma", "smp", "sd"] (pilih yang relevan)
  - kategori       : ["guru", "simulator", "file-lab", "jaringan", ...]
- extra:
  - pilar          : "tv-pid" | "literasi-regulasi" | "alat-kelas" | "linux-lab"
  - target_perangkat: ["tv-pid", "proyektor", "cetak-a4", "pc-ram-4gb"]
  - mode           : "plugged" | "unplugged" | "hybrid" | label tampilan ringkas
  - status         : "stabil" | "eksperimen" | "arsip"
  - version        : "1.0.0"
  - offline_file   : Path/tautan unduhan file HTML tunggal siap flashdisk (jika ada)
  - video_url      : Tautan YouTube @arnoloka (tampil tipis opsional jika sudah terbit)
  - video_judul    : Judul singkat video pendamping
  - js_module      : Nama file JS di site/static/js/ (khusus halaman interaktif)

## 3. Standar Frontmatter Utas (site/content/utas/YYYY-MM-DD-judul.md)
- title            : Judul singkat utas
- description      : Ringkasan 1 kalimat untuk timeline
- date             : Format YYYY-MM-DD
- extra:
  - topik          : "tv-pid" | "regulasi" | "literasi-ai" | "kelas" | "linux" | "jaringan" | "eksperimen" | "catatan"
  - label_lampiran : Contoh "Rak labkit . Simulator"
  - judul_lampiran : Judul kartu lampiran tipis
  - url_lampiran   : Path relatif tanpa slash depan (misal: "simulator/visual-subnetting-ipv4/") agar aman di subpath
  - video_url      : Opsional (tautan YouTube arnoloka)
  - video_judul    : Opsional

## 4. Aturan Penamaan File
- Wajib kebab-case huruf kecil tanpa spasi atau karakter spesial selain tanda hubung (-).
