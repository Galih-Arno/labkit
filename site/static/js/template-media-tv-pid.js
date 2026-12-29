(function () {
  "use strict";

  var titleEl = document.getElementById("tvt-title");
  var itemsEl = document.getElementById("tvt-items");
  var sampleBtn = document.getElementById("tvt-sample");
  var dlBtn = document.getElementById("tvt-download");
  var msgEl = document.getElementById("tvt-msg");
  var prevBtn = document.getElementById("tvt-prev");
  var nextBtn = document.getElementById("tvt-next");
  var toggleBtn = document.getElementById("tvt-toggle-ans");
  var pvCounter = document.getElementById("tvt-pv-counter");
  var pvQ = document.getElementById("tvt-pv-q");
  var pvA = document.getElementById("tvt-pv-a");

  var cards = [];
  var currentIdx = 0;
  var showingAnswer = false;

  function parseCards(raw) {
    return (raw || "")
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(function (line) { return line.indexOf("|") !== -1; })
      .map(function (line) {
        var idx = line.indexOf("|");
        return {
          q: line.slice(0, idx).trim(),
          a: line.slice(idx + 1).trim()
        };
      })
      .filter(function (c) { return c.q.length > 0 && c.a.length > 0; });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderPreview() {
    cards = parseCards(itemsEl ? itemsEl.value : "");
    if (!cards.length) {
      if (pvCounter) pvCounter.textContent = "0 / 0";
      if (pvQ) pvQ.textContent = "Tambahkan minimal 1 kartu dengan format: Pertanyaan | Jawaban";
      if (pvA) {
        pvA.textContent = "";
        pvA.classList.add("hidden");
      }
      return;
    }
    if (currentIdx >= cards.length) currentIdx = cards.length - 1;
    if (currentIdx < 0) currentIdx = 0;

    var item = cards[currentIdx];
    if (pvCounter) pvCounter.textContent = (currentIdx + 1) + " / " + cards.length;
    if (pvQ) pvQ.textContent = item.q;
    if (pvA) {
      pvA.textContent = item.a;
      pvA.classList.toggle("hidden", !showingAnswer);
    }
    if (toggleBtn) {
      toggleBtn.textContent = showingAnswer ? "Sembunyikan Jawaban" : "Tampilkan Jawaban";
    }
  }

  function buildStandaloneHtml(title, data) {
    var safeTitle = escapeHtml(title || "Media Interaktif TV PID");
    var jsonData = JSON.stringify(data).replace(/</g, "\\u003c");
    return [
      "<!DOCTYPE html>",
      '<html lang="id"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1.0">',
      "<title>" + safeTitle + "</title>",
      "<style>",
      "*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#FAF9F7;color:#181715;min-height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:24px}",
      ".wrap{max-width:960px;width:100%;margin:auto}",
      ".top{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #E6E2DC;padding-bottom:14px;margin-bottom:28px}",
      ".title{font-size:clamp(18px,2.4vw,28px);font-weight:700}",
      ".count{font-family:monospace;font-size:18px;color:#66615A}",
      ".card{background:#FFFFFF;border:2px solid #E6E2DC;border-radius:20px;padding:clamp(28px,5vw,56px);min-height:260px;display:flex;flex-direction:column;justify-content:center;gap:20px}",
      ".q{font-size:clamp(24px,4vw,44px);font-weight:700;line-height:1.25}",
      ".a{font-size:clamp(20px,3vw,32px);color:#1C4E29;font-weight:600;border-top:2px dashed #E6E2DC;padding-top:20px}",
      ".hide{display:none}",
      ".bar{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}",
      "button{min-height:56px;padding:0 26px;font-size:18px;font-weight:700;border-radius:999px;border:1px solid #E6E2DC;background:#FFFFFF;color:#181715;cursor:pointer}",
      ".pri{background:#1C4E29;color:#FFFFFF;border-color:#1C4E2DC;margin-left:auto}",
      ".acc{background:#A2582A;color:#FFFFFF;border-color:#A2582A}",
      "footer{text-align:center;font-size:12px;font-family:monospace;color:#66615A;margin-top:24px}",
      "</style></head><body>",
      '<div class="wrap">',
      '<div class="top"><div class="title">' + safeTitle + '</div><div class="count" id="c">1 / ' + data.length + "</div></div>",
      '<div class="card"><div class="q" id="q"></div><div class="a hide" id="a"></div></div>',
      '<div class="bar">',
      '<button type="button" id="p">&larr; Sebelumnya</button>',
      '<button type="button" id="n">Berikutnya &rarr;</button>',
      '<button type="button" class="acc pri" id="t">Tampilkan Jawaban</button>',
      "</div></div>",
      "<footer>Dibuat offline dengan arnoloka (rak labkit) &middot; galih-arno.github.io/labkit/</footer>",
      "<script>",
      "var D=" + jsonData + ",i=0,s=false;",
      "var q=document.getElementById('q'),a=document.getElementById('a'),c=document.getElementById('c'),t=document.getElementById('t');",
      "function r(){if(!D.length)return;c.textContent=(i+1)+' / '+D.length;q.textContent=D[i].q;a.textContent=D[i].a;a.classList.toggle('hide',!s);t.textContent=s?'Sembunyikan Jawaban':'Tampilkan Jawaban';}",
      "document.getElementById('p').onclick=function(){if(i>0){i--;s=false;r();}};",
      "document.getElementById('n').onclick=function(){if(i<D.length-1){i++;s=false;r();}};",
      "t.onclick=function(){s=!s;r();};",
      "r();",
      "<" + "/script></body></html>"
    ].join("\n");
  }

  if (itemsEl) {
    itemsEl.addEventListener("input", function () {
      showingAnswer = false;
      renderPreview();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      if (currentIdx > 0) {
        currentIdx -= 1;
        showingAnswer = false;
        renderPreview();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      if (currentIdx < cards.length - 1) {
        currentIdx += 1;
        showingAnswer = false;
        renderPreview();
      }
    });
  }
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      showingAnswer = !showingAnswer;
      renderPreview();
    });
  }
  if (sampleBtn && titleEl && itemsEl) {
    sampleBtn.addEventListener("click", function () {
      titleEl.value = "Kuis Cepat Jaringan Dasar (TV PID)";
      itemsEl.value = [
        "Berapa jumlah total IP pada prefix /26? | 64 alamat IP (62 host aktif)",
        "Perangkat apa yang menghubungkan dua jaringan berbeda? | Router",
        "Protokol apa yang membagikan alamat IP otomatis? | DHCP"
      ].join("\n");
      currentIdx = 0;
      showingAnswer = false;
      renderPreview();
      if (msgEl) msgEl.textContent = "Contoh dimuat. Silakan ubah teks lalu klik Unduh File HTML.";
    });
  }
  if (dlBtn) {
    dlBtn.addEventListener("click", function () {
      cards = parseCards(itemsEl ? itemsEl.value : "");
      if (!cards.length) {
        if (msgEl) msgEl.textContent = "Tambahkan minimal 1 kartu dengan format: Pertanyaan | Jawaban.";
        return;
      }
      var title = (titleEl && titleEl.value.trim()) ? titleEl.value.trim() : "Media Interaktif TV PID";
      var slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "media-tv-pid";
      var html = buildStandaloneHtml(title, cards);
      var blob = new Blob([html], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = slug + ".html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      if (msgEl) msgEl.textContent = "File " + slug + ".html siap disimpan ke flashdisk untuk TV PID.";
    });
  }

  renderPreview();
})();
