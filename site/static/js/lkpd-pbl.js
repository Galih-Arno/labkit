(function () {
  "use strict";

  const DEFAULTS = {
    jenjang: "SMK",
    topik: "",
    produk: "",
    waktu: "2 x 45 menit (1 pertemuan)",
    kelompok: "4 siswa per kelompok",
  };

  const elJenjang = document.getElementById("pbl-jenjang");
  const elTopik = document.getElementById("pbl-topik");
  const elProduk = document.getElementById("pbl-produk");
  const elWaktu = document.getElementById("pbl-waktu");
  const elKelompok = document.getElementById("pbl-kelompok");
  const btnReset = document.getElementById("pbl-reset");

  const outLkpd = document.getElementById("out-prompt-lkpd");
  const outRubrik = document.getElementById("out-prompt-rubrik");
  const copyLkpd = document.getElementById("copy-lkpd");
  const copyRubrik = document.getElementById("copy-rubrik");

  if (!elJenjang || !outLkpd || !outRubrik) return;

  function valOr(el, fallback) {
    const v = (el.value || "").trim();
    return v.length > 0 ? v : fallback;
  }

  function render() {
    const jenjang = elJenjang.value || DEFAULTS.jenjang;
    const topik = valOr(elTopik, "[Isi Topik / Judul Proyek di sini]");
    const produk = valOr(elProduk, "[Isi Produk Akhir, misal: Topologi Jaringan / Poster / Program]");
    const waktu = valOr(elWaktu, DEFAULTS.waktu);
    const kelompok = valOr(elKelompok, DEFAULTS.kelompok);

    const promptLkpd = [
      "Bertindaklah sebagai Desainer Pembelajaran Project-Based Learning (PBL) untuk jenjang " + jenjang + " di Indonesia.",
      "Buatkan Lembar Kerja Peserta Didik (LKPD) siap pakai yang ringkas, terstruktur, dan ramah cetak (A4) dengan detail berikut:",
      "- Topik / Judul Proyek: " + topik,
      "- Produk Akhir: " + produk,
      "- Alokasi Waktu: " + waktu,
      "- Format Kelompok: " + kelompok,
      "",
      "Susun LKPD dengan bagian wajib:",
      "1. Identitas Kelompok (Kolom Nama Anggota & Kelas - tanpa meminta data pribadi sensitif seperti NISN/alamat/nomor HP).",
      "2. Pertanyaan Pemantik (1 kasus nyata yang relevan dengan kehidupan sehari-hari siswa).",
      "3. Tujuan & Target Produk Akhir.",
      "4. Langkah Kerja Bertahap (sintaks PBL: orientasi masalah, perencanaan, pelaksanaan, pengujian, dan presentasi).",
      "5. Refleksi Singkat Siswa (3 pertanyaan sederhana di akhir kegiatan).",
      "",
      "Gunakan bahasa Indonesia yang lugas, mudah dipahami siswa " + jenjang + ", dan tanpa jargon yang berbelit.",
    ].join("\n");

    const promptRubrik = [
      "Bertindaklah sebagai Asesor Pendidikan untuk jenjang " + jenjang + " di Indonesia.",
      "Buatkan Rubrik Asesmen Project-Based Learning (PBL) skala 1-4 dalam bentuk tabel rapi untuk proyek berikut:",
      "- Topik / Judul Proyek: " + topik,
      "- Produk Akhir: " + produk,
      "- Format Kelompok: " + kelompok,
      "",
      "Gunakan skala penilaian 1 sampai 4:",
      "- 1 = Perlu Bimbingan",
      "- 2 = Cukup",
      "- 3 = Baik",
      "- 4 = Sangat Baik",
      "",
      "Buat minimal 4 kriteria penilaian yang terukur dan objektif:",
      "1. Perencanaan & Pembagian Peran Tim",
      "2. Pemahaman Konsep / Akurasi Teknis Materi",
      "3. Kualitas & Kelengkapan Produk Akhir (" + produk + ")",
      "4. Komunikasi, Presentasi, & Refleksi",
      "",
      "Sertakan pula rumus konversi nilai akhir ke skala 0-100 di bagian bawah tabel.",
    ].join("\n");

    outLkpd.textContent = promptLkpd;
    outRubrik.textContent = promptRubrik;
  }

  function attachCopy(btn, sourceEl) {
    if (!btn || !sourceEl) return;
    btn.addEventListener("click", () => {
      const text = sourceEl.textContent || "";
      const original = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          btn.textContent = "Tersalin";
          setTimeout(() => { btn.textContent = original; }, 1600);
        }).catch(() => {
          btn.textContent = "Gagal salin";
          setTimeout(() => { btn.textContent = original; }, 1600);
        });
      }
    });
  }

  [elJenjang, elTopik, elProduk, elWaktu, elKelompok].forEach((el) => {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      elJenjang.value = DEFAULTS.jenjang;
      elTopik.value = DEFAULTS.topik;
      elProduk.value = DEFAULTS.produk;
      elWaktu.value = DEFAULTS.waktu;
      elKelompok.value = DEFAULTS.kelompok;
      render();
    });
  }

  attachCopy(copyLkpd, outLkpd);
  attachCopy(copyRubrik, outRubrik);

  render();
})();
