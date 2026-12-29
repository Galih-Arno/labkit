(function () {
  "use strict";

  const DEFAULT_JENJANG = "SMK (Fase E-F)";
  const DEFAULT_MODE = "plugged";
  const DEFAULT_TOPIK = "Dasar Pengolahan Data dan Logika Klasifikasi AI";
  const DEFAULT_WAKTU = "2 JP (90 menit)";
  const DEFAULT_KONTEKS = "Jumlah siswa 32 orang, proyektor tersedia.";

  const jenjangEl = document.getElementById("rpp-jenjang");
  const modeInputs = document.querySelectorAll('input[name="rpp-mode"]');
  const topikEl = document.getElementById("rpp-topik");
  const waktuEl = document.getElementById("rpp-waktu");
  const konteksEl = document.getElementById("rpp-konteks");
  const resetBtn = document.getElementById("rpp-reset");

  const outStep1 = document.getElementById("out-step-1");
  const outStep2 = document.getElementById("out-step-2");
  const outStep3 = document.getElementById("out-step-3");
  const copyBtns = document.querySelectorAll("[data-copy-target]");

  if (!jenjangEl || !outStep1 || !outStep2 || !outStep3) return;

  function getSelectedMode() {
    let selected = DEFAULT_MODE;
    modeInputs.forEach((input) => {
      if (input.checked) selected = input.value;
    });
    return selected;
  }

  function modeDescription(mode) {
    if (mode === "unplugged") {
      return "UNPLUGGED (tanpa komputer/internet; gunakan kartu aktivitas, papan tulis, atau simulasi peran di kelas)";
    }
    if (mode === "keduanya") {
      return "MODE GANDA (sediakan 2 jalur paralel: Plugged untuk lab komputer dan Unplugged sebagai alternatif tanpa perangkat)";
    }
    return "PLUGGED (menggunakan laptop/PC lab komputer atau browser secara langsung)";
  }

  function buildPrompts() {
    const jenjang = jenjangEl.value;
    const mode = getSelectedMode();
    const topik = (topikEl.value || "").trim() || "[Isi Topik Materi]";
    const waktu = (waktuEl.value || "").trim() || "2 JP (90 menit)";
    const konteks = (konteksEl.value || "").trim() || "Kondisi kelas reguler.";

    const p1 = [
      "Berperanlah sebagai perancang kurikulum Koding & Kecerdasan Artifisial (KKA) berbasis Deep Learning (Mindful, Meaningful, Joyful).",
      "",
      "Susun TAHAP 1 (Kerangka Tujuan & Asesmen) dengan parameter:",
      "- Jenjang & Fase: " + jenjang,
      "- Topik Materi: " + topik,
      "- Alokasi Waktu: " + waktu,
      "- Mode Pembelajaran: " + modeDescription(mode),
      "- Konteks Kelas: " + konteks,
      "",
      "Output yang diminta:",
      "1. Pemahaman bermakna (1-2 kalimat membumi).",
      "2. Tujuan Pembelajaran (TP) yang terukur.",
      "3. Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) singkat.",
      "4. Pertanyaan pemantik yang dekat dengan keseharian siswa.",
      "",
      "Gunakan bahasa Indonesia yang rapi dan mudah langsung diterapkan guru.",
    ].join("\n");

    const p2 = [
      "Lanjutkan dari kerangka Tahap 1 di atas.",
      "",
      "Susun TAHAP 2 (Skenario Kegiatan Inti) untuk:",
      "- Topik: " + topik,
      "- Durasi: " + waktu,
      "- Mode: " + modeDescription(mode),
      "",
      "Output yang diminta:",
      "1. Langkah kegiatan Pendahuluan, Inti (sintaks Deep Learning / PBL), dan Penutup lengkap dengan estimasi menit.",
      "2. Peran guru dan aktivitas konkret siswa pada setiap fase.",
      mode === "unplugged"
        ? "3. Daftar alat/bahan fisik sederhana yang dibutuhkan (kertas, kartu, spidol)."
        : mode === "keduanya"
        ? "3. Tabel perbandingan singkat pelaksanaan versi Plugged vs Unplugged."
        : "3. Tips troubleshooting singkat jika koneksi internet atau perangkat siswa melambat.",
    ].join("\n");

    const p3 = [
      "Lanjutkan dari skenario Tahap 2 di atas.",
      "",
      "Susun TAHAP 3 (LKPD & Rubrik Penilaian) untuk topik \"" + topik + "\" (" + jenjang + "):",
      "",
      "Output yang diminta:",
      "1. Lembar Kerja Peserta Didik (LKPD) singkat berisi instruksi jelas dan 3-4 tantangan bertahap.",
      "2. Rubrik asesmen skala 1-4 (Perlu Bimbingan, Cukup, Baik, Sangat Baik) untuk minimal 3 aspek penilaian.",
      "3. Refleksi singkat siswa (2 pertanyaan) di akhir pembelajaran.",
    ].join("\n");

    outStep1.textContent = p1;
    outStep2.textContent = p2;
    outStep3.textContent = p3;
  }

  function copyText(targetId, btn) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const text = el.textContent || "";
    const originalLabel = btn.textContent;

    function done() {
      btn.textContent = "Tersalin";
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1600);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_e) {
      // Abaikan jika browser menolak
    }
    document.body.removeChild(ta);
    cb();
  }

  jenjangEl.addEventListener("change", buildPrompts);
  modeInputs.forEach((input) => input.addEventListener("change", buildPrompts));
  topikEl.addEventListener("input", buildPrompts);
  waktuEl.addEventListener("input", buildPrompts);
  konteksEl.addEventListener("input", buildPrompts);

  copyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.getAttribute("data-copy-target"), btn);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      jenjangEl.value = DEFAULT_JENJANG;
      modeInputs.forEach((input) => {
        input.checked = input.value === DEFAULT_MODE;
      });
      topikEl.value = DEFAULT_TOPIK;
      waktuEl.value = DEFAULT_WAKTU;
      konteksEl.value = DEFAULT_KONTEKS;
      buildPrompts();
    });
  }

  buildPrompts();
})();
