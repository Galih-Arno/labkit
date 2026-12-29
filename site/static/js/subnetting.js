(function () {
  "use strict";

  const DEFAULT_IP = "192.168.10.10";
  const DEFAULT_CIDR = 24;
  const DEFAULT_HOST_A = "192.168.10.10";
  const DEFAULT_HOST_B = "192.168.10.50";

  const ipInput = document.getElementById("sub-ip");
  const cidrSlider = document.getElementById("sub-cidr-slider");
  const cidrLabel = document.getElementById("sub-cidr-label");
  const ipError = document.getElementById("sub-ip-error");
  const presetButtons = document.querySelectorAll("[data-cidr-preset]");
  const resetBtn = document.getElementById("sub-reset");

  const outNetwork = document.getElementById("out-network");
  const outBroadcast = document.getElementById("out-broadcast");
  const outMask = document.getElementById("out-mask");
  const outWildcard = document.getElementById("out-wildcard");
  const outRange = document.getElementById("out-range");
  const outUsable = document.getElementById("out-usable");
  const outNote = document.getElementById("out-note");
  const binaryGrid = document.getElementById("sub-binary-grid");

  const hostAInput = document.getElementById("host-a");
  const hostBInput = document.getElementById("host-b");
  const hostResult = document.getElementById("host-result");
  const hostResultDesc = document.getElementById("host-result-desc");

  if (!ipInput || !cidrSlider || !binaryGrid) return;

  function parseIPv4(str) {
    const clean = (str || "").trim();
    const parts = clean.split(".");
    if (parts.length !== 4) return null;
    let num = 0;
    for (let i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) return null;
      const octet = Number(parts[i]);
      if (octet < 0 || octet > 255) return null;
      num = ((num << 8) | octet) >>> 0;
    }
    return num;
  }

  function intToIPv4(num) {
    return [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255,
    ].join(".");
  }

  function cidrToMask(cidr) {
    if (cidr === 0) return 0;
    return (0xffffffff << (32 - cidr)) >>> 0;
  }

  function renderBinary(ipNum, cidr) {
    while (binaryGrid.firstChild) {
      binaryGrid.removeChild(binaryGrid.firstChild);
    }

    const bin = ipNum.toString(2).padStart(32, "0");
    for (let octet = 0; octet < 4; octet++) {
      const octetWrap = document.createElement("div");
      octetWrap.className = "flex flex-col gap-1.5";

      const bitsRow = document.createElement("div");
      bitsRow.className = "grid grid-cols-8 gap-1";

      for (let b = 0; b < 8; b++) {
        const bitIndex = octet * 8 + b;
        const cell = document.createElement("span");
        const isNetwork = bitIndex < cidr;
        cell.textContent = bin[bitIndex];
        cell.className = isNetwork
          ? "inline-flex items-center justify-center h-8 rounded-md text-xs font-mono font-semibold bg-arno-forest text-white"
          : "inline-flex items-center justify-center h-8 rounded-md text-xs font-mono bg-arno-subtle text-arno-muted border border-arno-line";
        bitsRow.appendChild(cell);
      }

      const octetCaption = document.createElement("span");
      const octetVal = (ipNum >>> ((3 - octet) * 8)) & 255;
      octetCaption.textContent = "Oktet " + (octet + 1) + ": " + octetVal;
      octetCaption.className = "text-[11px] font-mono text-arno-muted";

      octetWrap.appendChild(bitsRow);
      octetWrap.appendChild(octetCaption);
      binaryGrid.appendChild(octetWrap);
    }
  }

  function checkHosts(cidr) {
    const aNum = parseIPv4(hostAInput.value);
    const bNum = parseIPv4(hostBInput.value);

    if (aNum === null || bNum === null) {
      hostResult.textContent = "Format IP belum valid";
      hostResult.className = "text-sm font-semibold text-[#B45309]";
      hostResultDesc.textContent = "Pastikan Host A dan Host B berupa 4 oktet angka 0-255.";
      return;
    }

    const mask = cidrToMask(cidr);
    const netA = (aNum & mask) >>> 0;
    const netB = (bNum & mask) >>> 0;

    if (netA === netB) {
      hostResult.textContent = "Satu Subnet (Terhubung Langsung)";
      hostResult.className = "text-sm font-semibold text-arno-forest";
      hostResultDesc.textContent =
        "Keduanya berada di Network " + intToIPv4(netA) + "/" + cidr + " dan dapat berkomunikasi langsung tanpa router.";
    } else {
      hostResult.textContent = "Beda Subnet (Butuh Router)";
      hostResult.className = "text-sm font-semibold text-[#B45309]";
      hostResultDesc.textContent =
        "Host A di " + intToIPv4(netA) + "/" + cidr + ", sedangkan Host B di " + intToIPv4(netB) + "/" + cidr + ".";
    }
  }

  function update() {
    const cidr = Number(cidrSlider.value);
    cidrLabel.textContent = "/" + cidr;

    presetButtons.forEach((btn) => {
      const val = Number(btn.getAttribute("data-cidr-preset"));
      if (val === cidr) {
        btn.className =
          "px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-arno-forest text-white border border-arno-forest transition-colors";
      } else {
        btn.className =
          "px-3 py-1.5 rounded-full text-xs font-mono text-arno-muted bg-white border border-arno-line hover:border-arno-forest hover:text-arno-ink transition-colors";
      }
    });

    const ipNum = parseIPv4(ipInput.value);
    if (ipNum === null) {
      ipError.textContent = "Masukkan alamat IPv4 yang valid (contoh: 192.168.10.10).";
      ipError.classList.remove("hidden");
      return;
    }
    ipError.classList.add("hidden");

    const mask = cidrToMask(cidr);
    const wildcard = (~mask) >>> 0;
    const network = (ipNum & mask) >>> 0;
    const broadcast = (network | wildcard) >>> 0;

    outNetwork.textContent = intToIPv4(network) + " /" + cidr;
    outBroadcast.textContent = intToIPv4(broadcast);
    outMask.textContent = intToIPv4(mask);
    outWildcard.textContent = intToIPv4(wildcard);

    if (cidr === 32) {
      outRange.textContent = intToIPv4(network) + " (host tunggal)";
      outUsable.textContent = "0 (khusus /32 host route)";
      outNote.textContent = "Prefix /32 merepresentasikan 1 alamat IP tunggal, umum dipakai pada loopback atau route host.";
    } else if (cidr === 31) {
      outRange.textContent = intToIPv4(network) + " - " + intToIPv4(broadcast);
      outUsable.textContent = "2 (point-to-point RFC 3021)";
      outNote.textContent = "Prefix /31 umumnya digunakan khusus untuk tautan point-to-point antar router tanpa alamat broadcast terpisah.";
    } else {
      const firstHost = (network + 1) >>> 0;
      const lastHost = (broadcast - 1) >>> 0;
      const totalUsable = Math.pow(2, 32 - cidr) - 2;
      outRange.textContent = intToIPv4(firstHost) + " - " + intToIPv4(lastHost);
      outUsable.textContent = totalUsable.toLocaleString("id-ID") + " host";
      outNote.textContent = "Alamat pertama (" + intToIPv4(network) + ") dipakai sebagai Network ID dan terakhir (" + intToIPv4(broadcast) + ") sebagai Broadcast.";
    }

    renderBinary(ipNum, cidr);
    checkHosts(cidr);
  }

  ipInput.addEventListener("input", update);
  cidrSlider.addEventListener("input", update);
  hostAInput.addEventListener("input", () => checkHosts(Number(cidrSlider.value)));
  hostBInput.addEventListener("input", () => checkHosts(Number(cidrSlider.value)));

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      cidrSlider.value = btn.getAttribute("data-cidr-preset");
      update();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      ipInput.value = DEFAULT_IP;
      cidrSlider.value = String(DEFAULT_CIDR);
      hostAInput.value = DEFAULT_HOST_A;
      hostBInput.value = DEFAULT_HOST_B;
      update();
    });
  }

  update();
})();
