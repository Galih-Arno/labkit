(function () {
  "use strict";

  function fallbackCopy(text, done) {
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
    done();
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-labkit-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-labkit-copy");
        const el = targetId ? document.getElementById(targetId) : null;
        if (!el) return;
        const text = el.textContent || "";
        const orig = btn.textContent;
        const done = () => {
          btn.textContent = "Tersalin";
          setTimeout(() => { btn.textContent = orig; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  function bindPrintButtons() {
    document.querySelectorAll("[data-labkit-print]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.print();
      });
    });
  }

  bindCopyButtons();
  bindPrintButtons();
})();
