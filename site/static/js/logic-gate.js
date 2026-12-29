(function () {
  "use strict";

  const GATES = {
    AND: {
      expr: "Y = A · B",
      desc: "Output bernilai 1 hanya jika KEDUA input (A dan B) bernilai 1.",
      unary: false,
      fn: (a, b) => (a & b),
    },
    OR: {
      expr: "Y = A + B",
      desc: "Output bernilai 1 jika SALAH SATU atau kedua input bernilai 1.",
      unary: false,
      fn: (a, b) => (a | b),
    },
    NOT: {
      expr: "Y = ¬A",
      desc: "Membalik nilai Input A. Input B dinonaktifkan pada gerbang NOT.",
      unary: true,
      fn: (a) => (a === 1 ? 0 : 1),
    },
    XOR: {
      expr: "Y = A ⊕ B",
      desc: "Output bernilai 1 jika nilai Input A dan Input B BERBEDA.",
      unary: false,
      fn: (a, b) => (a ^ b),
    },
  };

  let state = { gate: "AND", a: 0, b: 0 };

  const gateButtons = document.querySelectorAll("[data-gate]");
  const btnA = document.getElementById("toggle-a");
  const btnB = document.getElementById("toggle-b");
  const wrapB = document.getElementById("wrap-b");
  const valA = document.getElementById("val-a");
  const valB = document.getElementById("val-b");
  const btnReset = document.getElementById("btn-reset");

  const activeGateLabel = document.getElementById("active-gate-label");
  const activeExpr = document.getElementById("active-expr");
  const activeDesc = document.getElementById("active-desc");
  const ledCircle = document.getElementById("led-circle");
  const ledText = document.getElementById("led-text");
  const ledSub = document.getElementById("led-sub");
  const truthBody = document.getElementById("truth-body");
  const thB = document.getElementById("th-b");

  function setToggleStyle(btn, valEl, value, disabled) {
    valEl.textContent = String(value);
    btn.disabled = disabled;
    btn.setAttribute("aria-pressed", value === 1 ? "true" : "false");

    btn.classList.remove(
      "bg-emerald-700", "text-white", "border-emerald-700",
      "bg-white", "text-arno-ink", "border-arno-forest/20",
      "opacity-40", "cursor-not-allowed"
    );

    if (disabled) {
      btn.classList.add("bg-white", "text-arno-ink", "border-arno-forest/20", "opacity-40", "cursor-not-allowed");
    } else if (value === 1) {
      btn.classList.add("bg-emerald-700", "text-white", "border-emerald-700");
    } else {
      btn.classList.add("bg-white", "text-arno-ink", "border-arno-forest/20");
    }
  }

  function renderTruthTable(cfg) {
    while (truthBody.firstChild) {
      truthBody.removeChild(truthBody.firstChild);
    }

    if (thB) {
      thB.classList.toggle("hidden", cfg.unary);
    }

    const rows = cfg.unary
      ? [[0, null], [1, null]]
      : [[0, 0], [0, 1], [1, 0], [1, 1]];

    rows.forEach(([ra, rb]) => {
      const out = cfg.fn(ra, rb === null ? 0 : rb);
      const isActive = cfg.unary ? ra === state.a : (ra === state.a && rb === state.b);

      const tr = document.createElement("tr");
      tr.className = isActive
        ? "bg-arno-forest text-white font-semibold"
        : "border-t border-arno-forest/15 text-arno-ink";

      const tdA = document.createElement("td");
      tdA.className = "py-2.5 px-4 font-mono";
      tdA.textContent = String(ra);
      tr.appendChild(tdA);

      if (!cfg.unary) {
        const tdB = document.createElement("td");
        tdB.className = "py-2.5 px-4 font-mono";
        tdB.textContent = String(rb);
        tr.appendChild(tdB);
      }

      const tdY = document.createElement("td");
      tdY.className = "py-2.5 px-4 font-mono";
      tdY.textContent = String(out);
      tr.appendChild(tdY);

      truthBody.appendChild(tr);
    });
  }

  function render() {
    const cfg = GATES[state.gate];
    const out = cfg.fn(state.a, cfg.unary ? 0 : state.b);

    gateButtons.forEach((btn) => {
      const active = btn.getAttribute("data-gate") === state.gate;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("bg-arno-forest", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("border-arno-forest", active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-arno-ink", !active);
    });

    setToggleStyle(btnA, valA, state.a, false);
    setToggleStyle(btnB, valB, state.b, cfg.unary);
    if (wrapB) {
      wrapB.classList.toggle("opacity-50", cfg.unary);
    }

    activeGateLabel.textContent = state.gate;
    activeExpr.textContent = cfg.expr;
    activeDesc.textContent = cfg.desc;

    ledText.textContent = String(out);
    ledSub.textContent = out === 1 ? "HIGH (Menyala)" : "LOW (Mati)";

    ledCircle.classList.remove("bg-emerald-600", "text-white", "border-emerald-700", "bg-[#E9E9E2]", "text-arno-ink", "border-arno-forest/25");
    if (out === 1) {
      ledCircle.classList.add("bg-emerald-600", "text-white", "border-emerald-700");
    } else {
      ledCircle.classList.add("bg-[#E9E9E2]", "text-arno-ink", "border-arno-forest/25");
    }

    renderTruthTable(cfg);
  }

  gateButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.gate = btn.getAttribute("data-gate");
      render();
    });
  });

  btnA.addEventListener("click", () => {
    state.a = state.a === 1 ? 0 : 1;
    render();
  });

  btnB.addEventListener("click", () => {
    if (GATES[state.gate].unary) return;
    state.b = state.b === 1 ? 0 : 1;
    render();
  });

  btnReset.addEventListener("click", () => {
    state = { gate: "AND", a: 0, b: 0 };
    render();
  });

  render();
})();
