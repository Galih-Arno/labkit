(function () {
  "use strict";

  var BOOKMARK_KEY = "arnoloka_saved_v1";

  function registerSW() {
    var swUrl = document.body.getAttribute("data-sw-url");
    if (swUrl && "serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register(swUrl).catch(function () {
          // Abaikan jika browser membatasi SW
        });
      });
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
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
    done();
  }

  function copyText(text, btn) {
    var orig = btn.textContent;
    var done = function () {
      btn.textContent = "Tersalin";
      setTimeout(function () {
        btn.textContent = orig;
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-labkit-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-labkit-copy");
        var el = targetId ? document.getElementById(targetId) : null;
        if (!el) return;
        copyText(el.textContent || "", btn);
      });
    });

    document.querySelectorAll("[data-copy-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = btn.getAttribute("data-copy-url") || window.location.href;
        copyText(url, btn);
      });
    });
  }

  function bindPrintButtons() {
    document.querySelectorAll("[data-labkit-print]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });
  }

  function bindQuickSearch() {
    var input = document.getElementById("arno-quick-search");
    if (!input) return;
    input.addEventListener("input", function () {
      var q = (input.value || "").trim().toLowerCase();
      var items = document.querySelectorAll("main article, main section > a, main .grid > a");
      items.forEach(function (el) {
        if (!q) {
          el.classList.remove("hidden");
          return;
        }
        var txt = (el.textContent || "").toLowerCase();
        if (txt.indexOf(q) !== -1) {
          el.classList.remove("hidden");
        } else {
          el.classList.add("hidden");
        }
      });
    });
  }

  function readBookmarks() {
    try {
      var raw = localStorage.getItem(BOOKMARK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_e) {
      return [];
    }
  }

  function writeBookmarks(list) {
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list));
    } catch (_e) {
      // Abaikan jika storage penuh/diblokir
    }
  }

  function bindBookmarkToggle() {
    var toggle = document.querySelector("[data-bookmark-toggle]");
    var article = document.querySelector("article[data-utas-slug]");
    if (!toggle || !article) return;

    var slug = article.getAttribute("data-utas-slug");
    var title = article.getAttribute("data-utas-title") || slug;
    var url = article.getAttribute("data-utas-url") || window.location.href;

    function syncLabel() {
      var list = readBookmarks();
      var exists = list.some(function (item) { return item.slug === slug; });
      toggle.textContent = exists ? "Tersimpan di browser" : "Simpan di browser";
      toggle.classList.toggle("bg-arno-sun", exists);
      toggle.classList.toggle("border-arno-sun", exists);
    }

    toggle.addEventListener("click", function () {
      var list = readBookmarks();
      var idx = list.findIndex(function (item) { return item.slug === slug; });
      if (idx === -1) {
        list.unshift({ slug: slug, title: title, url: url });
      } else {
        list.splice(idx, 1);
      }
      writeBookmarks(list);
      syncLabel();
    });

    syncLabel();
  }

  function renderSavedPage() {
    var listEl = document.getElementById("arno-saved-list");
    var emptyEl = document.getElementById("arno-saved-empty");
    var clearBtn = document.getElementById("arno-clear-bookmarks");
    if (!listEl || !emptyEl) return;

    function draw() {
      var list = readBookmarks();
      while (listEl.firstChild) listEl.removeChild(listEl.firstChild);

      if (!list.length) {
        emptyEl.classList.remove("hidden");
        return;
      }
      emptyEl.classList.add("hidden");

      list.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "flex items-center justify-between gap-3 rounded-xl border border-arno-line bg-arno-bg px-4 py-3";

        var link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.title;
        link.className = "text-sm font-semibold text-arno-ink hover:text-arno-forest";

        var rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "Hapus";
        rm.className = "text-xs font-mono text-arno-muted hover:text-arno-terra shrink-0";
        rm.addEventListener("click", function () {
          var next = readBookmarks().filter(function (x) { return x.slug !== item.slug; });
          writeBookmarks(next);
          draw();
        });

        row.appendChild(link);
        row.appendChild(rm);
        listEl.appendChild(row);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        writeBookmarks([]);
        draw();
      });
    }

    draw();
  }

  registerSW();
  bindCopyButtons();
  bindPrintButtons();
  bindQuickSearch();
  bindBookmarkToggle();
  renderSavedPage();
function bindTopicFilter() {
    var buttons = document.querySelectorAll("[data-topik-filter]");
    var articles = document.querySelectorAll("article[data-utas-topik]");
    var emptyMsg = document.getElementById("arno-topic-empty");
    if (!buttons.length || !articles.length) return;

    function applyFilter(topik) {
      var target = (topik || "semua").toLowerCase();
      var visible = 0;

      articles.forEach(function (art) {
        var t = (art.getAttribute("data-utas-topik") || "").toLowerCase();
        var show = target === "semua" || t === target;
        art.classList.toggle("hidden", !show);
        if (show) visible += 1;
      });

      if (emptyMsg) {
        emptyMsg.classList.toggle("hidden", visible > 0);
      }

      document.querySelectorAll("#arno-topic-bar [data-topik-filter]").forEach(function (btn) {
        var active = (btn.getAttribute("data-topik-filter") || "").toLowerCase() === target;
        btn.classList.toggle("bg-arno-forest", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("border-arno-forest", active);
        btn.classList.toggle("bg-arno-bg", !active);
        btn.classList.toggle("text-arno-muted", !active);
        btn.classList.toggle("border-arno-line", !active);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-topik-filter") || "semua";
        applyFilter(val);
        if (window.history && window.history.replaceState) {
          var nextUrl = val === "semua" ? window.location.pathname : window.location.pathname + "?topik=" + encodeURIComponent(val);
          window.history.replaceState(null, "", nextUrl);
        }
      });
    });

    var params = new URLSearchParams(window.location.search);
    var initial = params.get("topik");
    if (initial) {
      applyFilter(initial);
    }
  }

  function bindWideMode() {
    var toggles = document.querySelectorAll("[data-wide-toggle]");
    if (!toggles.length) return;

    function sync(isWide) {
      document.body.classList.toggle("arno-wide", isWide);
      toggles.forEach(function (btn) {
        btn.setAttribute("aria-pressed", isWide ? "true" : "false");
        btn.textContent = isWide ? "Keluar Mode Lebar" : "Mode TV PID / Lebar";
        btn.classList.toggle("bg-arno-forest", isWide);
        btn.classList.toggle("text-white", isWide);
        btn.classList.toggle("border-arno-forest", isWide);
      });
    }

    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sync(!document.body.classList.contains("arno-wide"));
      });
    });
  }

  bindTopicFilter();
  bindWideMode();
})();
