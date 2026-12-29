(function () {
  "use strict";

  var inputEl = document.getElementById("bnr-input");
  var kktpEl = document.getElementById("bnr-kktp");
  var processBtn = document.getElementById("bnr-process");
  var sampleBtn = document.getElementById("bnr-sample");
  var copyBtn = document.getElementById("bnr-copy");
  var clearBtn = document.getElementById("bnr-clear");
  var msgEl = document.getElementById("bnr-msg");
  var resultsWrap = document.getElementById("bnr-results");

  var statCount = document.getElementById("bnr-stat-count");
  var statAvg = document.getElementById("bnr-stat-avg");
  var statMed = document.getElementById("bnr-stat-med");
  var statMinMax = document.getElementById("bnr-stat-minmax");
  var statPass = document.getElementById("bnr-stat-pass");
  var statRem = document.getElementById("bnr-stat-rem");
  var distEl = document.getElementById("bnr-dist");
  var remBody = document.getElementById("bnr-rem-body");
  var remEmpty = document.getElementById("bnr-rem-empty");
  var remTitle = document.getElementById("bnr-rem-title");

  var lastSummaryText = "";

  function clearChildren(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function parseRows(raw) {
    var lines = (raw || "").split(/\r?\n/);
    var rows = [];
    var skipped = 0;

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) return;

      var parts;
      if (trimmed.indexOf("\t") !== -1) {
        parts = trimmed.split("\t");
      } else if (trimmed.indexOf(";") !== -1) {
        parts = trimmed.split(";");
      } else if (trimmed.indexOf(",") !== -1) {
        parts = trimmed.split(",");
      } else {
        parts = trimmed.split(/\s+(?=\d+(?:[.,]\d+)?$)/);
      }

      if (parts.length < 2) {
        skipped += 1;
        return;
      }

      var scoreRaw = parts[parts.length - 1].trim().replace(",", ".");
      var name = parts.slice(0, parts.length - 1).join(" ").trim();
      var score = Number(scoreRaw);

      if (!name || scoreRaw === "" || isNaN(score) || score < 0 || score > 100) {
        skipped += 1;
        return;
      }

      rows.push({ name: name, score: score });
    });

    return { rows: rows, skipped: skipped };
  }

  function fmt(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(1).replace(".", ",");
  }

  function analyze() {
    if (!inputEl || !kktpEl || !resultsWrap) return;

    var kktp = Number(String(kktpEl.value || "75").replace(",", "."));
    if (isNaN(kktp) || kktp < 0) kktp = 0;
    if (kktp > 100) kktp = 100;
    kktpEl.value = String(kktp);

    var parsed = parseRows(inputEl.value);
    var rows = parsed.rows;

    if (!rows.length) {
      resultsWrap.classList.add("hidden");
      lastSummaryText = "";
      if (msgEl) msgEl.textContent = "Belum ada data nilai valid. Gunakan format: Nama [TAB atau koma] Nilai.";
      return;
    }

    var scores = rows.map(function (r) { return r.score; }).sort(function (a, b) { return a - b; });
    var sum = scores.reduce(function (acc, v) { return acc + v; }, 0);
    var avg = sum / scores.length;
    var mid = Math.floor(scores.length / 2);
    var median = scores.length % 2 === 0 ? (scores[mid - 1] + scores[mid]) / 2 : scores[mid];
    var minVal = scores[0];
    var maxVal = scores[scores.length - 1];

    var passed = rows.filter(function (r) { return r.score >= kktp; });
    var remedial = rows
      .filter(function (r) { return r.score < kktp; })
      .sort(function (a, b) { return a.score - b.score; });

    var passPct = (passed.length / rows.length) * 100;

    if (statCount) statCount.textContent = String(rows.length);
    if (statAvg) statAvg.textContent = fmt(avg);
    if (statMed) statMed.textContent = fmt(median);
    if (statMinMax) statMinMax.textContent = fmt(minVal) + " / " + fmt(maxVal);
    if (statPass) statPass.textContent = passed.length + " (" + fmt(passPct) + "%)";
    if (statRem) statRem.textContent = String(remedial.length);

    // Distribusi rentang nilai
    var buckets = [
      { label: "< 60", count: 0 },
      { label: "60 - 74", count: 0 },
      { label: "75 - 89", count: 0 },
      { label: "90 - 100", count: 0 }
    ];
    rows.forEach(function (r) {
      if (r.score < 60) buckets[0].count += 1;
      else if (r.score < 75) buckets[1].count += 1;
      else if (r.score < 90) buckets[2].count += 1;
      else buckets[3].count += 1;
    });

    if (distEl) {
      clearChildren(distEl);
      buckets.forEach(function (b) {
        var row = document.createElement("div");
        row.className = "space-y-1";

        var head = document.createElement("div");
        head.className = "flex justify-between text-xs font-mono text-arno-ink";
        var lbl = document.createElement("span");
        lbl.textContent = b.label;
        var val = document.createElement("span");
        var pct = Math.round((b.count / rows.length) * 100);
        val.textContent = b.count + " siswa (" + pct + "%)";
        head.appendChild(lbl);
        head.appendChild(val);

        var track = document.createElement("div");
        track.className = "h-2.5 w-full rounded-full bg-arno-subtle overflow-hidden";
        var bar = document.createElement("div");
        bar.className = "h-full rounded-full bg-arno-forest";
        bar.style.width = pct + "%";
        track.appendChild(bar);

        row.appendChild(head);
        row.appendChild(track);
        distEl.appendChild(row);
      });
    }

    // Daftar Remedial
    if (remTitle) {
      remTitle.textContent = "Daftar Wajib Remedial (< " + fmt(kktp) + ")";
    }
    if (remBody && remEmpty) {
      clearChildren(remBody);
      if (remedial.length === 0) {
        remEmpty.classList.remove("hidden");
      } else {
        remEmpty.classList.add("hidden");
        remedial.forEach(function (r, idx) {
          var tr = document.createElement("tr");
          tr.className = "border-t border-arno-line";

          var tdNo = document.createElement("td");
          tdNo.className = "py-2 pr-3 font-mono text-xs text-arno-muted";
          tdNo.textContent = String(idx + 1);

          var tdName = document.createElement("td");
          tdName.className = "py-2 pr-3 text-sm text-arno-ink";
          tdName.textContent = r.name;

          var tdScore = document.createElement("td");
          tdScore.className = "py-2 pr-3 font-mono text-sm font-semibold text-arno-terra text-right";
          tdScore.textContent = fmt(r.score);

          var tdGap = document.createElement("td");
          tdGap.className = "py-2 font-mono text-xs text-arno-muted text-right";
          tdGap.textContent = "-" + fmt(kktp - r.score);

          tr.appendChild(tdNo);
          tr.appendChild(tdName);
          tr.appendChild(tdScore);
          tr.appendChild(tdGap);
          remBody.appendChild(tr);
        });
      }
    }

    var summaryLines = [
      "Ringkasan Nilai (KKTP: " + fmt(kktp) + ")",
      "Jumlah siswa : " + rows.length,
      "Rata-rata    : " + fmt(avg),
      "Median       : " + fmt(median),
      "Min / Maks   : " + fmt(minVal) + " / " + fmt(maxVal),
      "Tuntas       : " + passed.length + " (" + fmt(passPct) + "%)",
      "Remedial     : " + remedial.length
    ];
    if (remedial.length > 0) {
      summaryLines.push("");
      summaryLines.push("Daftar Wajib Remedial:");
      remedial.forEach(function (r, i) {
        summaryLines.push((i + 1) + ". " + r.name + " (" + fmt(r.score) + ")");
      });
    }
    lastSummaryText = summaryLines.join("\n");

    resultsWrap.classList.remove("hidden");
    if (msgEl) {
      msgEl.textContent = parsed.skipped > 0
        ? "Diproses " + rows.length + " baris valid (" + parsed.skipped + " baris header/kosong dilewati)."
        : "Diproses " + rows.length + " baris valid.";
    }
  }

  if (processBtn) processBtn.addEventListener("click", analyze);
  if (kktpEl) kktpEl.addEventListener("change", function () {
    if (inputEl && inputEl.value.trim()) analyze();
  });

  if (sampleBtn && inputEl) {
    sampleBtn.addEventListener("click", function () {
      inputEl.value = [
        "Nama\tNilai",
        "Absen 01\t84",
        "Absen 02\t68",
        "Absen 03\t92",
        "Absen 04\t58",
        "Absen 05\t75",
        "Absen 06\t71",
        "Absen 07\t88",
        "Absen 08\t64",
        "Absen 09\t79",
        "Absen 10\t95"
      ].join("\n");
      analyze();
    });
  }

  if (clearBtn && inputEl && resultsWrap) {
    clearBtn.addEventListener("click", function () {
      inputEl.value = "";
      resultsWrap.classList.add("hidden");
      lastSummaryText = "";
      if (msgEl) msgEl.textContent = "Data dibersihkan dari layar.";
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastSummaryText) {
        if (msgEl) msgEl.textContent = "Proses data terlebih dahulu sebelum menyalin.";
        return;
      }
      var orig = copyBtn.textContent;
      var done = function () {
        copyBtn.textContent = "Tersalin";
        setTimeout(function () { copyBtn.textContent = orig; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummaryText).then(done).catch(function () {
          if (msgEl) msgEl.textContent = "Clipboard diblokir browser.";
        });
      } else {
        if (msgEl) msgEl.textContent = "Clipboard tidak didukung browser ini.";
      }
    });
  }
var csvBtn = document.getElementById("bnr-export-csv");
  if (csvBtn) {
    csvBtn.addEventListener("click", function () {
      var rowsEls = document.querySelectorAll("#bnr-rem-body tr");
      if (!rowsEls.length) {
        if (msgEl) msgEl.textContent = "Tidak ada daftar remedial untuk diekspor (proses data dulu).";
        return;
      }
      var csvLines = ["No,Nama/Absen,Nilai,Kurang"];
      rowsEls.forEach(function (tr) {
        var cols = tr.querySelectorAll("td");
        var vals = Array.prototype.map.call(cols, function (td) {
          var t = (td.textContent || "").replace(/"/g, '""');
          return '"' + t + '"';
        });
        csvLines.push(vals.join(","));
      });
      var blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "daftar-remedial-arnoloka.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      if (msgEl) msgEl.textContent = "File daftar-remedial-arnoloka.csv berhasil diunduh.";
    });
  }
})();
