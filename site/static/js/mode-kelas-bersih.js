(function () {
  "use strict";

  // --- 1. TIMER ROTASI PRAKTIK ---
  var displayEl = document.getElementById("mkb-timer-display");
  var customInput = document.getElementById("mkb-timer-custom");
  var startBtn = document.getElementById("mkb-timer-start");
  var resetBtn = document.getElementById("mkb-timer-reset");
  var soundToggle = document.getElementById("mkb-timer-sound");
  var statusEl = document.getElementById("mkb-timer-status");

  var totalSeconds = 10 * 60;
  var remainingSeconds = totalSeconds;
  var timerId = null;

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function renderTimer() {
    if (!displayEl) return;
    displayEl.textContent = formatTime(remainingSeconds);
    if (remainingSeconds === 0) {
      displayEl.classList.add("text-arno-terra");
    } else {
      displayEl.classList.remove("text-arno-terra");
    }
  }

  function playSoftBeep() {
    if (!soundToggle || !soundToggle.checked) return;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 523.25;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.85);
    } catch (_e) {
      // Abaikan jika browser memblokir audio otomatis
    }
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    if (startBtn) startBtn.textContent = "Mulai";
  }

  function setMinutes(min) {
    var parsed = parseInt(min, 10);
    if (isNaN(parsed) || parsed < 1) parsed = 1;
    if (parsed > 180) parsed = 180;
    stopTimer();
    totalSeconds = parsed * 60;
    remainingSeconds = totalSeconds;
    if (customInput) customInput.value = String(parsed);
    if (statusEl) statusEl.textContent = "Siap (" + parsed + " menit)";
    renderTimer();
  }

  document.querySelectorAll("[data-mkb-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setMinutes(btn.getAttribute("data-mkb-preset"));
    });
  });

  if (customInput) {
    customInput.addEventListener("change", function () {
      setMinutes(customInput.value);
    });
  }

  if (startBtn) {
    startBtn.addEventListener("click", function () {
      if (timerId !== null) {
        stopTimer();
        if (statusEl) statusEl.textContent = "Dijeda";
        return;
      }
      if (remainingSeconds <= 0) {
        remainingSeconds = totalSeconds;
      }
      startBtn.textContent = "Jeda";
      if (statusEl) statusEl.textContent = "Sedang berjalan...";
      timerId = setInterval(function () {
        remainingSeconds -= 1;
        if (remainingSeconds <= 0) {
          remainingSeconds = 0;
          renderTimer();
          stopTimer();
          if (statusEl) statusEl.textContent = "Waktu habis!";
          playSoftBeep();
          return;
        }
        renderTimer();
      }, 1000);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      stopTimer();
      remainingSeconds = totalSeconds;
      if (statusEl) statusEl.textContent = "Direset";
      renderTimer();
    });
  }

  renderTimer();

  // --- 2. PENGACAK KELOMPOK ---
  var namesEl = document.getElementById("mkb-names");
  var groupCountEl = document.getElementById("mkb-group-count");
  var shuffleBtn = document.getElementById("mkb-shuffle-btn");
  var clearNamesBtn = document.getElementById("mkb-clear-names");
  var copyGroupsBtn = document.getElementById("mkb-copy-groups");
  var groupOutEl = document.getElementById("mkb-group-output");
  var groupMsgEl = document.getElementById("mkb-group-msg");
  var lastPlainGroups = "";

  function clearChildren(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  if (shuffleBtn && namesEl && groupCountEl && groupOutEl) {
    shuffleBtn.addEventListener("click", function () {
      var lines = (namesEl.value || "")
        .split(/\r?\n/)
        .map(function (s) { return s.trim(); })
        .filter(function (s) { return s.length > 0; });

      clearChildren(groupOutEl);
      lastPlainGroups = "";

      if (lines.length === 0) {
        if (groupMsgEl) groupMsgEl.textContent = "Masukkan minimal 1 nama (satu nama per baris).";
        return;
      }

      var count = parseInt(groupCountEl.value, 10);
      if (isNaN(count) || count < 2) count = 2;
      if (count > 10) count = 10;
      if (count > lines.length) count = lines.length;

      var shuffled = shuffleArray(lines);
      var groups = [];
      for (var g = 0; g < count; g++) groups.push([]);
      shuffled.forEach(function (name, idx) {
        groups[idx % count].push(name);
      });

      var plainParts = [];
      groups.forEach(function (members, gIdx) {
        var card = document.createElement("div");
        card.className = "rounded-xl border border-arno-line bg-arno-bg p-3.5";

        var title = document.createElement("p");
        title.className = "text-xs font-mono font-semibold uppercase tracking-wider text-arno-forest mb-2";
        title.textContent = "Kelompok " + (gIdx + 1) + " (" + members.length + ")";
        card.appendChild(title);

        var ul = document.createElement("ul");
        ul.className = "space-y-1 text-sm text-arno-ink";
        members.forEach(function (m) {
          var li = document.createElement("li");
          li.textContent = m;
          ul.appendChild(li);
        });
        card.appendChild(ul);
        groupOutEl.appendChild(card);

        plainParts.push("Kelompok " + (gIdx + 1) + ": " + members.join(", "));
      });

      lastPlainGroups = plainParts.join("\n");
      if (groupMsgEl) groupMsgEl.textContent = lines.length + " nama dibagi menjadi " + count + " kelompok.";
    });
  }

  if (clearNamesBtn && namesEl && groupOutEl) {
    clearNamesBtn.addEventListener("click", function () {
      namesEl.value = "";
      clearChildren(groupOutEl);
      lastPlainGroups = "";
      if (groupMsgEl) groupMsgEl.textContent = "";
    });
  }

  if (copyGroupsBtn) {
    copyGroupsBtn.addEventListener("click", function () {
      if (!lastPlainGroups) {
        if (groupMsgEl) groupMsgEl.textContent = "Acak kelompok terlebih dahulu sebelum menyalin.";
        return;
      }
      var orig = copyGroupsBtn.textContent;
      var done = function () {
        copyGroupsBtn.textContent = "Tersalin";
        setTimeout(function () { copyGroupsBtn.textContent = orig; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastPlainGroups).then(done).catch(function () {
          if (groupMsgEl) groupMsgEl.textContent = "Clipboard diblokir browser.";
        });
      } else {
        if (groupMsgEl) groupMsgEl.textContent = "Clipboard tidak didukung browser ini.";
      }
    });
  }

  // --- 3. PAPAN SKOR KELOMPOK ---
  var scores = [0, 0, 0, 0, 0, 0];
  var scoreGrid = document.getElementById("mkb-score-grid");
  var resetScoreBtn = document.getElementById("mkb-reset-score");

  function renderScores() {
    if (!scoreGrid) return;
    clearChildren(scoreGrid);
    scores.forEach(function (val, idx) {
      var box = document.createElement("div");
      box.className = "rounded-xl border border-arno-line bg-arno-bg p-3 text-center space-y-2";

      var label = document.createElement("p");
      label.className = "text-[11px] font-mono uppercase tracking-wider text-arno-muted";
      label.textContent = "Kelompok " + (idx + 1);

      var num = document.createElement("p");
      num.className = "text-3xl font-bold font-mono text-arno-ink tabular-nums";
      num.textContent = String(val);

      var btns = document.createElement("div");
      btns.className = "flex items-center justify-center gap-2";

      var minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "-1";
      minus.className = "min-h-[44px] min-w-[44px] px-3 rounded-lg border border-arno-line bg-arno-surface text-sm font-bold text-arno-ink hover:border-arno-terra cursor-pointer";
      minus.addEventListener("click", function () {
        scores[idx] = Math.max(0, scores[idx] - 1);
        renderScores();
      });

      var plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+1";
      plus.className = "min-h-[44px] min-w-[44px] px-3 rounded-lg bg-arno-forest text-white text-sm font-bold hover:bg-arno-forest-dark cursor-pointer";
      plus.addEventListener("click", function () {
        scores[idx] += 1;
        renderScores();
      });

      btns.appendChild(minus);
      btns.appendChild(plus);
      box.appendChild(label);
      box.appendChild(num);
      box.appendChild(btns);
      scoreGrid.appendChild(box);
    });
  }

  if (resetScoreBtn) {
    resetScoreBtn.addEventListener("click", function () {
      scores = [0, 0, 0, 0, 0, 0];
      renderScores();
    });
  }

  renderScores();
})();
