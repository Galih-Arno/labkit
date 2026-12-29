(function () {
  "use strict";

  const elTopik = document.getElementById("sc-topik");
  const elJumlah = document.getElementById("sc-jumlah");
  const btnAcak = document.getElementById("sc-acak");
  const btnSalin = document.getElementById("sc-salin");
  const btnReset = document.getElementById("sc-reset");
  const outList = document.getElementById("sc-list");

  if (!elTopik || !elJumlah || !outList) return;

  const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  let seedOffset = 0;
  let lastPlainText = "";

  function clampCount(v) {
    const n = parseInt(v, 10);
    if (isNaN(n) || n < 2) return 2;
    if (n > 10) return 10;
    return n;
  }

  function buildScenario(topic, idx, offset) {
    const label = "Kelompok " + LETTERS[idx];
    const oct = 10 + ((idx * 7 + offset * 13) % 200);
    const cidrList = [25, 26, 27, 28];
    const cidr = cidrList[(idx + offset) % cidrList.length];
    const blockSize = Math.pow(2, 32 - cidr); // /25=128, /26=64, /27=32, /28=16
    const lastUsable = blockSize - 2; // /28 -> 14
    const maxHost = Math.max(2, lastUsable - 1);
    const hostOffset = 2 + ((idx * 3 + offset * 2) % (maxHost - 1));
    const netBase = "192.168." + oct + ".0/" + cidr;
    const pc1 = "192.168." + oct + "." + hostOffset;
    const gw = "192.168." + oct + ".1";
    const badGw = "192.168." + oct + "." + lastUsable;
    const port = 2 + ((idx + offset) % 12);

    if (topic === "ipv4") {
      return {
        title: label + " — Troubleshooting Subnetting IPv4",
        param: "Network: " + netBase + " | PC-1: " + pc1 + " | Gateway: " + gw,
        task: "Siswa melaporkan PC-1 tidak dapat ping ke PC-2 di jaringan " + netBase + ". Periksa kecocokan subnet mask dan pastikan kedua host berada pada satu blok subnet yang valid.",
        key: "Pastikan subnet mask kedua PC sama sesuai prefix /" + cidr + ", lalu uji ulang koneksi ping ke " + gw + " dan sesama host dalam blok " + netBase + ".",
      };
    }
    if (topic === "routing") {
      return {
        title: label + " — Troubleshooting Default Gateway & Routing",
        param: "Network: " + netBase + " | PC-1: " + pc1 + " | GW Salah: " + badGw,
        task: "PC-1 berhasil ping sesama komputer lokal di " + netBase + ", tetapi gagal mengakses jaringan lain. Identifikasi dan perbaiki kesalahan konfigurasi gateway.",
        key: "Ubah Default Gateway pada PC-1 dari " + badGw + " menjadi IP interface router yang benar yaitu " + gw + ".",
      };
    }
    if (topic === "firewall") {
      return {
        title: label + " — Troubleshooting Firewall & Akses Layanan",
        param: "Network: " + netBase + " | Server: " + pc1 + " | Port Uji: TCP/" + (80 + port),
        task: "Koneksi ping ke server " + pc1 + " berhasil, namun layanan aplikasi pada port TCP/" + (80 + port) + " tidak bisa diakses dari klien. Periksa aturan firewall.",
        key: "Tambahkan aturan izin (allow) untuk trafik masuk TCP/" + (80 + port) + " pada firewall (UFW / RouterOS) dan pastikan tidak tertutup rule drop di atasnya.",
      };
    }
    return {
      title: label + " — Troubleshooting Umum Perangkat Lab",
      param: "Network: " + netBase + " | Switch Port: fa0/" + port + " | IP: " + pc1,
      task: "Indikator port fa0/" + port + " pada switch mati dan klien " + pc1 + " kehilangan koneksi ke jaringan lab. Lakukan pengecekan fisik dan konfigurasi port.",
      key: "Cek kabel UTP, pastikan interface fa0/" + port + " tidak dalam status shutdown (aktifkan dengan 'no shutdown'), lalu verifikasi VLAN akses sudah sesuai.",
    };
  }

  function render() {
    const topic = elTopik.value || "ipv4";
    const count = clampCount(elJumlah.value);
    elJumlah.value = String(count);

    while (outList.firstChild) {
      outList.removeChild(outList.firstChild);
    }

    const textLines = [];

    for (let i = 0; i < count; i++) {
      const s = buildScenario(topic, i, seedOffset);
      textLines.push(
        s.title + "\n" +
        "Parameter: " + s.param + "\n" +
        "Tugas: " + s.task + "\n" +
        "Kunci: " + s.key + "\n"
      );

      const card = document.createElement("div");
      card.className = "bg-white border border-lab-line p-5 space-y-3";

      const heading = document.createElement("h3");
      heading.className = "text-base font-semibold text-lab-ink";
      heading.textContent = s.title;
      card.appendChild(heading);

      const paramEl = document.createElement("p");
      paramEl.className = "text-xs font-mono bg-arno-bg border border-lab-line px-3 py-2 text-lab-ink";
      paramEl.textContent = s.param;
      card.appendChild(paramEl);

      const taskEl = document.createElement("p");
      taskEl.className = "text-sm text-lab-muted leading-relaxed";
      taskEl.textContent = s.task;
      card.appendChild(taskEl);

      const details = document.createElement("details");
      details.className = "border-t border-lab-line pt-2.5";

      const summary = document.createElement("summary");
      summary.className = "text-xs font-mono text-arno-forest cursor-pointer font-semibold select-none";
      summary.textContent = "Tampilkan / Sembunyikan Kunci Jawaban";
      details.appendChild(summary);

      const keyEl = document.createElement("p");
      keyEl.className = "text-xs text-lab-ink mt-2 leading-relaxed";
      keyEl.textContent = s.key;
      details.appendChild(keyEl);

      card.appendChild(details);
      outList.appendChild(card);
    }

    lastPlainText = textLines.join("\n---\n\n");
  }

  elTopik.addEventListener("change", render);
  elJumlah.addEventListener("input", render);
  elJumlah.addEventListener("change", render);

  if (btnAcak) {
    btnAcak.addEventListener("click", () => {
      seedOffset += 1;
      render();
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      elTopik.value = "ipv4";
      elJumlah.value = "4";
      seedOffset = 0;
      render();
    });
  }

  if (btnSalin) {
    btnSalin.addEventListener("click", () => {
      const original = btnSalin.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastPlainText).then(() => {
          btnSalin.textContent = "Tersalin";
          setTimeout(() => { btnSalin.textContent = original; }, 1600);
        }).catch(() => {
          btnSalin.textContent = "Gagal salin";
          setTimeout(() => { btnSalin.textContent = original; }, 1600);
        });
      }
    });
  }

  render();
})();
