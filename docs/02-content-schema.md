# 02 - Skema Konten & Kontrak Data (labkit)

## 1. Struktur Folder Konten Zola (site/content/)
- site/content/guru/       -> Zona A: Otomatisasi RPP Deep Learning & KKA
- site/content/simulator/  -> Zona B: Lab Virtual Interaktif (Vanilla JS)
- site/content/file-lab/   -> Zona C: Gudang File Praktik & Troubleshooting

## 2. Standar Frontmatter (TOML untuk Zola)
Setiap file Markdown aset wajib memiliki metadata konsisten berikut:
- title       : Judul singkat & jelas
- description : 1 kalimat masalah yang diselesaikan
- date        : Format YYYY-MM-DD
- weight      : Urutan tampil (opsional)
- taxonomies  :
  - jenjang   : ["SMK", "SMA", "SMP", "SD"] (pilih yang relevan)
  - kategori  : ["guru", "simulator", "file-lab"]
- extra       :
  - mode      : "plugged" | "unplugged" | "hybrid"
  - status    : "draft" | "ready" | "published"
  - version   : "1.0.0"
  - youtube_id: ID video pendamping (kosongkan jika belum rilis)
  - download  : Tautan GitHub Releases (jika ada file besar)
  - software  : Versi kompatibilitas (misal: "Packet Tracer 8.x")
  - js_module : Nama file JS di static/js/ (khusus halaman simulator)

## 3. Aturan Penamaan File
- Wajib kebab-case huruf kecil tanpa spasi (contoh: visual-subnetting-ipv4.md).
- Tidak boleh memakai karakter spesial selain tanda hubung (-).
