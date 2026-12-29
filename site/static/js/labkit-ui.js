(function () {
  "use strict";

  var BOOKMARK_KEY = "arnoloka_saved_v1";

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
      var items = document.querySelectorAll("main article, main section > a");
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

  function bindBookmarks() {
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

  bindCopyButtons();
  bindPrintButtons();
  bindQuickSearch();
  bindBookmarks();
})();
