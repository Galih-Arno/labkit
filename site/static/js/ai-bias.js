(function () {
  "use strict";

  const elA = document.getElementById("slider-a");
  const elB = document.getElementById("slider-b");
  const valA = document.getElementById("val-a");
  const valB = document.getElementById("val-b");
  const barA = document.getElementById("bar-a");
  const barB = document.getElementById("bar-b");
  const pctA = document.getElementById("pct-a");
  const pctB = document.getElementById("pct-b");
  const totalEl = document.getElementById("total-samples");

  const btnBalanced = document.getElementById("preset-balanced");
  const btnBiased = document.getElementById("preset-biased");
  const btnReset = document.getElementById("btn-reset");
  const testButtons = document.querySelectorAll("[data-item]");

  const predLabel = document.getElementById("pred-label");
  const predConf = document.getElementById("pred-conf");
  const predBox = document.getElementById("pred-box");
  const predReason = document.getElementById("pred-reason");

  if (!elA || !elB || !predLabel) return;

  let selectedItem = "mixed"; // "blue" | "mixed" | "red"

  function updateItemButtons() {
    testButtons.forEach((btn) => {
      const active = btn.getAttribute("data-item") === selectedItem;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("bg-arno-forest", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("border-arno-forest", active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-arno-ink", !active);
    });
  }

  function predict(countA, countB, item) {
    const total = countA + countB;
    if (total === 0) {
      return {
        label: "Tidak Ada Data Latih",
        conf: "0%",
        tone: "neutral",
        reason: "Belum ada data latih, AI tidak dapat memprediksi. Geser slider atau pilih preset terlebih dahulu.",
      };
    }

    const pA = countA / total;
    const pB = countB / total;

    // Likelihood sederhana berdasarkan kecocokan fitur warna/bentuk
    let lA = 0.5;
    let lB = 0.5;
    if (item === "blue") {
      lA = 0.85;
      lB = 0.15;
    } else if (item === "red") {
      lA = 0.15;
      lB = 0.85;
    } else {
      // Item campuran/ambigu (50% biru, 50% merah) -> keputusan ditentukan oleh prior/bias data
      lA = 0.5;
      lB = 0.5;
    }

    const scoreA = pA * lA;
    const scoreB = pB * lB;
    const sum = scoreA + scoreB;
    const postA = sum > 0 ? scoreA / sum : 0.5;
    const postB = sum > 0 ? scoreB / sum : 0.5;

    const isBiasStrong = Math.abs(pA - pB) >= 0.3;

    if (postA > postB) {
      const conf = Math.round(postA * 100);
      let reason = "AI memprediksi item sebagai Kelas A (Biru / Segitiga) berdasarkan gabungan kecocokan fitur dan proporsi data latih.";
      if (item === "mixed" && isBiasStrong) {
        reason = "Bias data terdeteksi! Item ini sebenarnya ambigu (campuran), namun karena data latih jauh lebih banyak Biru, AI condong menebak Biru.";
      }
      return { label: "Kelas A (Biru / Segitiga)", conf: conf + "%", tone: "blue", reason };
    } else if (postB > postA) {
      const conf = Math.round(postB * 100);
      let reason = "AI memprediksi item sebagai Kelas B (Merah / Lingkaran) berdasarkan gabungan kecocokan fitur dan proporsi data latih.";
      if (item === "mixed" && isBiasStrong) {
        reason = "Bias data terdeteksi! Item ini sebenarnya ambigu (campuran), namun karena data latih jauh lebih banyak Merah, AI condong menebak Merah.";
      }
      return { label: "Kelas B (Merah / Lingkaran)", conf: conf + "%", tone: "red", reason };
    } else {
      return {
        label: "Ragu-Ragu (50% / 50%)",
        conf: "50%",
        tone: "neutral",
        reason: "Data latih seimbang dan item uji bersifat ambigu, sehingga AI tidak memiliki kecenderungan bias ke salah satu kelas.",
      };
    }
  }

  function render() {
    const countA = parseInt(elA.value, 10) || 0;
    const countB = parseInt(elB.value, 10) || 0;
    const total = countA + countB;

    valA.textContent = String(countA);
    valB.textContent = String(countB);
    totalEl.textContent = String(total);

    const shareA = total > 0 ? Math.round((countA / total) * 100) : 0;
    const shareB = total > 0 ? 100 - shareA : 0;

    barA.style.width = shareA + "%";
    barB.style.width = shareB + "%";
    pctA.textContent = shareA + "%";
    pctB.textContent = shareB + "%";

    const res = predict(countA, countB, selectedItem);
    predLabel.textContent = res.label;
    predConf.textContent = res.conf;
    predReason.textContent = res.reason;

    predBox.classList.remove("border-blue-700", "border-red-700", "border-lab-line");
    if (res.tone === "blue") {
      predBox.classList.add("border-blue-700");
    } else if (res.tone === "red") {
      predBox.classList.add("border-red-700");
    } else {
      predBox.classList.add("border-lab-line");
    }

    updateItemButtons();
  }

  elA.addEventListener("input", render);
  elB.addEventListener("input", render);

  if (btnBalanced) {
    btnBalanced.addEventListener("click", () => {
      elA.value = "10";
      elB.value = "10";
      selectedItem = "mixed";
      render();
    });
  }

  if (btnBiased) {
    btnBiased.addEventListener("click", () => {
      elA.value = "18";
      elB.value = "2";
      selectedItem = "mixed";
      render();
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      elA.value = "10";
      elB.value = "10";
      selectedItem = "mixed";
      render();
    });
  }

  testButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedItem = btn.getAttribute("data-item") || "mixed";
      render();
    });
  });

  render();
})();
