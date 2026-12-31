/* World 6: Colombian Market — Custom 20X Interactive Widgets
 * Real Colombian Peso coins & bills ($50 to $20,000), illustrated plaza foods,
 * drag-and-drop + tap-to-place fallback, counting-up change, budget basket,
 * estimation number line, 2-step Singapore bar model, story builder, and Boss Rush Hour.
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // ---- ILLUSTRATED COLOMBIAN PLAZA FOODS (Custom SVG Art) ----
  const FOOD_CATALOG = {
    lulo: {
      name: "Lulo Juice",
      color: "#dcfce7",
      border: "#16a34a",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<path d="M24,22 L56,22 L50,68 L30,68 Z" fill="#86efac" stroke="#15803d" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M26,34 L54,34 L50,68 L30,68 Z" fill="#4ade80"/>' +
        '<line x1="46" y1="8" x2="40" y2="56" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="56" cy="22" r="11" fill="#facc15" stroke="#15803d" stroke-width="3"/>' +
        '<circle cx="56" cy="22" r="6" fill="#bef264"/>' +
        '<circle cx="36" cy="48" r="3" fill="#fff" opacity="0.8"/><circle cx="44" cy="56" r="2.5" fill="#fff" opacity="0.8"/>' +
      '</svg>'
    },
    arepa: {
      name: "Arepa con Queso",
      color: "#fef9c3",
      border: "#ca8a04",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<ellipse cx="40" cy="44" rx="30" ry="22" fill="#fde047" stroke="#a16207" stroke-width="3.5"/>' +
        '<ellipse cx="40" cy="42" rx="23" ry="15" fill="#fef08a"/>' +
        '<circle cx="28" cy="39" r="3.5" fill="#b45309" opacity="0.7"/>' +
        '<circle cx="42" cy="34" r="3" fill="#b45309" opacity="0.7"/>' +
        '<circle cx="51" cy="44" r="3.5" fill="#b45309" opacity="0.7"/>' +
        '<path d="M24,48 Q40,60 56,48" fill="#fffbeb" stroke="#f59e0b" stroke-width="3"/>' +
      '</svg>'
    },
    pandebono: {
      name: "Pan de Bono",
      color: "#ffedd5",
      border: "#ea580c",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<ellipse cx="40" cy="44" rx="28" ry="20" fill="#f59e0b" stroke="#92400e" stroke-width="3.5"/>' +
        '<ellipse cx="40" cy="41" rx="21" ry="13" fill="#fcd34d"/>' +
        '<ellipse cx="40" cy="42" rx="8" ry="5" fill="#b45309"/>' +
        '<path d="M26,35 Q40,28 54,35" fill="none" stroke="#fff7ed" stroke-width="3" stroke-linecap="round" opacity="0.8"/>' +
      '</svg>'
    },
    bunuelo: {
      name: "Golden Buñuelo",
      color: "#fef3c7",
      border: "#d97706",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<circle cx="40" cy="42" r="25" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>' +
        '<circle cx="36" cy="37" r="18" fill="#f59e0b"/>' +
        '<circle cx="30" cy="31" r="5" fill="#fde68a" opacity="0.85"/>' +
        '<circle cx="48" cy="47" r="3" fill="#92400e" opacity="0.5"/>' +
        '<circle cx="44" cy="32" r="2.5" fill="#92400e" opacity="0.5"/>' +
      '</svg>'
    },
    mango: {
      name: "Fresh Mango",
      color: "#fef3c7",
      border: "#ea580c",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<defs><linearGradient id="w6-mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#facc15"/><stop offset="60%" stop-color="#f97316"/><stop offset="100%" stop-color="#ef4444"/></linearGradient></defs>' +
        '<path d="M44,18 C62,18 68,38 56,56 C44,70 22,68 18,52 C14,36 28,18 44,18 Z" fill="url(#w6-mg)" stroke="#9a3412" stroke-width="3.5"/>' +
        '<path d="M44,18 C46,10 52,8 56,10" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>' +
        '<ellipse cx="34" cy="14" rx="10" ry="5" fill="#22c55e" stroke="#15803d" stroke-width="2.5" transform="rotate(-20 34 14)"/>' +
      '</svg>'
    },
    strawberries: {
      name: "Strawberries",
      color: "#ffe4e6",
      border: "#e11d48",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<rect x="14" y="42" width="52" height="24" rx="6" fill="#d97706" stroke="#78350f" stroke-width="3"/>' +
        '<path d="M30,44 C20,42 16,28 22,22 C26,18 36,18 40,22 C44,28 40,42 30,44 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.5"/>' +
        '<path d="M50,44 C40,42 36,28 42,22 C46,18 56,18 60,22 C64,28 60,42 50,44 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.5"/>' +
        '<path d="M24,20 L30,13 L36,20 Z" fill="#22c55e"/><path d="M44,20 L50,13 L56,20 Z" fill="#22c55e"/>' +
        '<circle cx="28" cy="30" r="1.8" fill="#fef08a"/><circle cx="50" cy="30" r="1.8" fill="#fef08a"/>' +
      '</svg>'
    },
    empanada: {
      name: "Crispy Empanada",
      color: "#fef3c7",
      border: "#b45309",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<path d="M14,50 C14,24 66,24 66,50 Q40,66 14,50 Z" fill="#f59e0b" stroke="#92400e" stroke-width="3.5"/>' +
        '<path d="M18,48 Q40,60 62,48" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="5 4"/>' +
        '<path d="M52,58 A12,12 0 0,0 70,58 Z" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>' +
      '</svg>'
    },
    avocado: {
      name: "Fresh Avocado",
      color: "#ecfccb",
      border: "#4d7c0f",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<path d="M40,12 C54,12 62,36 60,52 C58,66 48,70 40,70 C32,70 22,66 20,52 C18,36 26,12 40,12 Z" fill="#15803d" stroke="#14532d" stroke-width="3"/>' +
        '<path d="M40,18 C50,18 56,36 54,50 C52,61 45,64 40,64 C35,64 28,61 26,50 C24,36 30,18 40,18 Z" fill="#bef264"/>' +
        '<circle cx="40" cy="48" r="10" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>' +
      '</svg>'
    },
    aguapanela: {
      name: "Aguapanela",
      color: "#ffedd5",
      border: "#c2410c",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<rect x="18" y="28" width="38" height="36" rx="8" fill="#ea580c" stroke="#7c2d12" stroke-width="3.5"/>' +
        '<path d="M56,36 C68,36 68,54 56,54" fill="none" stroke="#7c2d12" stroke-width="4"/>' +
        '<rect x="23" y="34" width="28" height="10" rx="4" fill="#fbbf24"/>' +
        '<path d="M30,22 Q28,14 34,12" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M42,22 Q40,14 46,12" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>'
    },
    bananas: {
      name: "Sweet Bananas",
      color: "#fef9c3",
      border: "#eab308",
      svg: '<svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">' +
        '<path d="M20,54 Q40,68 62,36 Q56,28 50,24 Q42,48 20,54 Z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M16,44 Q34,54 54,24 Q48,18 44,16 Q36,36 16,44 Z" fill="#fde047" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="44" y="12" width="8" height="8" rx="2" fill="#78350f"/>' +
      '</svg>'
    }
  };

  function foodIcon(key) {
    return (FOOD_CATALOG[key] && FOOD_CATALOG[key].svg) || FOOD_CATALOG.mango.svg;
  }

  function stallAwning(title, rightHtml) {
    return '<div class="rounded-t-3xl overflow-hidden border-3 border-amber-500 shadow-sm">' +
      '<div class="h-3 w-full" style="background:repeating-linear-gradient(90deg,#f59e0b 0 28px,#fef3c7 28px 56px,#ef4444 56px 84px,#fef3c7 84px 112px)"></div>' +
      '<div class="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2.5 font-display font-bold text-2xl text-amber-950">' +
          Art.icon("fox", 44) +
          '<span>' + H.escapeHtml(title) + '</span>' +
        '</div>' +
        (rightHtml || "") +
      '</div>' +
    '</div>';
  }

  // ---- HELPER: Drag-and-Drop Money to a Drop Target (+ Tap fallback) ----
  function wireMoneyDrag(container, zoneEl, onAddVal, api) {
    container.querySelectorAll(".w6-money-btn").forEach((btn) => {
      const val = Number(btn.dataset.v);
      let dragging = false;
      let ghost = null;
      let sx = 0, sy = 0;

      btn.addEventListener("pointerdown", (e) => {
        sx = e.clientX;
        sy = e.clientY;
        dragging = false;
        try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      });

      btn.addEventListener("pointermove", (e) => {
        if (!btn.hasPointerCapture || !btn.hasPointerCapture(e.pointerId)) return;
        const dist = Math.hypot(e.clientX - sx, e.clientY - sy);
        if (!dragging && dist > 10) {
          dragging = true;
          ghost = document.createElement("div");
          ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.08);filter:drop-shadow(0 10px 16px rgba(0,0,0,0.28));";
          ghost.innerHTML = W.renderColombianMoney(val);
          document.body.appendChild(ghost);
          btn.style.opacity = "0.4";
        }
        if (dragging && ghost) {
          ghost.style.left = e.clientX + "px";
          ghost.style.top = e.clientY + "px";
          const r = zoneEl.getBoundingClientRect();
          const over = e.clientX >= r.left - 20 && e.clientX <= r.right + 20 && e.clientY >= r.top - 20 && e.clientY <= r.bottom + 20;
          zoneEl.classList.toggle("ring-4", over);
          zoneEl.classList.toggle("ring-emerald-400", over);
        }
      });

      function finish(e, cancelled) {
        if (ghost) { ghost.remove(); ghost = null; }
        btn.style.opacity = "";
        zoneEl.classList.remove("ring-4", "ring-emerald-400");
        if (cancelled) { dragging = false; return; }
        if (dragging) {
          const r = zoneEl.getBoundingClientRect();
          const over = e.clientX >= r.left - 24 && e.clientX <= r.right + 24 && e.clientY >= r.top - 24 && e.clientY <= r.bottom + 24;
          dragging = false;
          if (over) {
            api && api.playSfx("coin");
            onAddVal(val);
          }
        } else {
          // Accessible tap fallback!
          api && api.playSfx("coin");
          onAddVal(val);
        }
      }

      btn.addEventListener("pointerup", (e) => finish(e, false));
      btn.addEventListener("pointercancel", (e) => finish(e, true));
    });
  }

  function renderMoneyPalette(denoms, highlightVal) {
    return '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
      denoms.map((d) => {
        const hl = highlightVal === d ? " ring-4 ring-fuchsia-400 animate-pulse" : "";
        return '<button type="button" class="w6-money-btn min-h-[76px] min-w-[76px] p-1.5 rounded-2xl bg-white border-3 border-amber-300 shadow-sm hover:scale-105 active:scale-95 transition-transform select-none' + hl + '" style="touch-action:none" data-v="' + d + '" aria-label="Add ' + H.fmtCOP(d) + '">' +
          W.renderColombianMoney(d) +
        '</button>';
      }).join("") +
    '</div>';
  }

  function equationString(arr) {
    if (!arr.length) return "$0";
    const sorted = arr.slice().sort((a, b) => b - a);
    const total = sorted.reduce((s, n) => s + n, 0);
    if (sorted.length === 1) return H.fmtCOP(total);
    return sorted.map((n) => H.fmtCOP(n)).join(" + ") + " = " + H.fmtCOP(total);
  }

  // =========================================================================
  // LEVEL 1: PAY AT THE PLAZA (Drag/Tap Colombian Pesos to Vendor&#39;s Hand)
  // =========================================================================
  function mountPlazaPay(container, q, api) {
    const target = q.target;
    const denoms = q.denoms || [10000, 5000, 2000, 1000, 500, 200, 100, 50];
    const tray = (q.startTray || []).slice();
    let demoShown = false;
    let hintDenom = null;

    function sum() { return tray.reduce((s, n) => s + n, 0); }

    function draw() {
      const total = sum();
      const diff = target - total;
      const statusBadge = diff === 0
        ? '<span class="px-4 py-1.5 rounded-full bg-emerald-100 border-2 border-emerald-500 font-display font-bold text-xl text-emerald-800">Exact! ✓</span>'
        : diff > 0
          ? '<span class="px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-900">Need ' + H.fmtCOP(diff) + ' more</span>'
          : '<span class="px-4 py-1.5 rounded-full bg-rose-100 border-2 border-rose-400 font-display font-bold text-xl text-rose-800">' + H.fmtCOP(Math.abs(diff)) + ' too much!</span>';

      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Plaza Stall", '<div class="px-4 py-1.5 rounded-2xl bg-white border-3 border-amber-500 font-display font-bold text-3xl text-amber-950">' + H.fmtCOP(target) + '</div>') +
          '<div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">' +
            // Product card (touchable!)
            '<button type="button" id="w6-item-tap" class="md:col-span-4 rounded-3xl bg-white border-3 border-amber-300 p-4 flex flex-col items-center justify-center gap-2 shadow-sm hover:scale-[1.02] transition-transform min-h-[140px]">' +
              foodIcon(q.foodKey) +
              '<div class="font-display font-bold text-2xl text-amber-950">' + H.escapeHtml(q.itemName) + '</div>' +
              '<div class="font-display font-bold text-3xl text-emerald-700">' + H.fmtCOP(target) + '</div>' +
              (q.maxPieces ? '<div class="px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-900 font-display font-bold text-lg">Max ' + q.maxPieces + ' pieces!</div>' : '') +
            '</button>' +
            // Vendor&#39;s Hand drop zone
            '<div id="w6-vendor-hand" class="md:col-span-8 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-3 border-dashed border-amber-400 p-4 flex flex-col justify-between gap-3 transition-all">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div class="font-display font-bold text-2xl text-amber-950">🤲 Vendor&#39;s Hand</div>' +
                statusBadge +
              '</div>' +
              '<div class="min-h-[96px] flex flex-wrap items-center justify-center gap-2">' +
                (tray.length
                  ? tray.map((v, i) => '<button type="button" class="w6-rem min-h-[72px] p-1 rounded-xl hover:scale-95 transition-transform" data-i="' + i + '" aria-label="Remove ' + H.fmtCOP(v) + '">' + W.renderColombianMoney(v) + '</button>').join("")
                  : '<div class="font-display font-bold text-xl text-amber-600">Drag or tap pesos here!</div>') +
              '</div>' +
              '<div class="rounded-2xl bg-white/90 border-2 border-amber-200 px-4 py-2 text-center font-display font-bold text-2xl text-purple-950">' +
                equationString(tray) +
              '</div>' +
            '</div>' +
          '</div>' +
          renderMoneyPalette(denoms, hintDenom) +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w6-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear</button>' +
            '<button type="button" id="w6-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Pay Vendor ✓</button>' +
          '</div>' +
        '</div>';

      const zone = container.querySelector("#w6-vendor-hand");
      container.querySelector("#w6-item-tap").addEventListener("click", () => {
        api.playSfx("pop");
        api.speak(q.itemName + " costs " + target + " pesos!");
      });

      wireMoneyDrag(container, zone, (val) => {
        if (tray.length < 12) { tray.push(val); hintDenom = null; draw(); }
      }, api);

      container.querySelectorAll(".w6-rem").forEach((b) => b.addEventListener("click", () => {
        tray.splice(Number(b.dataset.i), 1);
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#w6-clear").addEventListener("click", () => {
        tray.length = 0;
        hintDenom = null;
        api.playSfx("pop");
        draw();
      });

      container.querySelector("#w6-check").addEventListener("click", () => {
        const totalNow = sum();
        if (totalNow !== target) {
          api.softWrong("You put " + H.fmtCOP(totalNow) + ". Try to reach " + H.fmtCOP(target) + "!");
          return;
        }
        if (q.maxPieces && tray.length > q.maxPieces) {
          api.softWrong("Right total, but use " + q.maxPieces + " or fewer coins and bills! Trade small coins for a bigger one.");
          return;
        }
        api.pass("Exact payment! " + H.fmtCOP(target) + " for the " + q.itemName + "!");
      });

      if (!demoShown) {
        demoShown = true;
        const firstMoney = container.querySelector(".w6-money-btn");
        if (firstMoney && zone) api.showHandDemo(firstMoney, zone, { key: "w6-l1-pay" });
      }
    }

    container.__w6Hint = () => {
      const rem = target - sum();
      if (rem > 0) {
        hintDenom = denoms.find((d) => d <= rem) || denoms[denoms.length - 1];
        draw();
      }
    };
    draw();
  }

  // =========================================================================
  // LEVEL 2: PAY ANOTHER WAY (Dual Equivalence Trays)
  // =========================================================================
  function mountPayTwoWays(container, q, api) {
    const target = q.target;
    const denoms = q.denoms || [5000, 2000, 1000, 500, 200, 100];
    let way1 = null;
    let tray = [];
    let demoShown = false;

    function sum(a) { return a.reduce((s, n) => s + n, 0); }
    function sig(a) { return a.slice().sort((x, y) => x - y).join("+"); }

    function draw() {
      const total = sum(tray);
      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Pay 2 Different Ways!", '<div class="px-4 py-1.5 rounded-2xl bg-white border-3 border-amber-500 font-display font-bold text-3xl text-amber-950">' + H.fmtCOP(target) + '</div>') +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
            // Way 1 card
            '<div class="rounded-3xl p-4 border-3 ' + (way1 ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-amber-400 ring-2 ring-amber-200') + '">' +
              '<div class="flex items-center justify-between mb-2">' +
                '<span class="font-display font-bold text-2xl text-amber-950">Way 1 ' + (way1 ? '✅' : '✨') + '</span>' +
                '<span class="font-display font-bold text-2xl text-emerald-700">' + H.fmtCOP(way1 ? sum(way1) : total) + '</span>' +
              '</div>' +
              '<div id="w6-way1-zone" class="min-h-[88px] rounded-2xl bg-white/90 border-2 border-dashed border-amber-300 p-2 flex flex-wrap items-center justify-center gap-1.5">' +
                (way1
                  ? way1.map((v) => '<div class="scale-90">' + W.renderColombianMoney(v) + '</div>').join("")
                  : (tray.length
                      ? tray.map((v, i) => '<button type="button" class="w6-rem min-h-[72px] p-1" data-i="' + i + '">' + W.renderColombianMoney(v) + '</button>').join("")
                      : '<span class="font-display font-bold text-xl text-amber-500">Build Way 1 here!</span>')) +
              '</div>' +
              '<div class="mt-2 text-center font-display font-bold text-xl text-purple-900">' + equationString(way1 || tray) + '</div>' +
            '</div>' +
            // Way 2 card
            '<div class="rounded-3xl p-4 border-3 ' + (way1 ? 'bg-white border-fuchsia-400 ring-2 ring-fuchsia-200' : 'bg-slate-50 border-slate-200 opacity-75') + '">' +
              '<div class="flex items-center justify-between mb-2">' +
                '<span class="font-display font-bold text-2xl text-fuchsia-950">Way 2 ' + (way1 ? '✨' : '🔒') + '</span>' +
                '<span class="font-display font-bold text-2xl text-fuchsia-700">' + H.fmtCOP(way1 ? total : 0) + '</span>' +
              '</div>' +
              '<div id="w6-way2-zone" class="min-h-[88px] rounded-2xl bg-white/90 border-2 border-dashed border-fuchsia-300 p-2 flex flex-wrap items-center justify-center gap-1.5">' +
                (!way1
                  ? '<span class="font-display font-bold text-xl text-slate-400">Finish Way 1 first</span>'
                  : (tray.length
                      ? tray.map((v, i) => '<button type="button" class="w6-rem min-h-[72px] p-1" data-i="' + i + '">' + W.renderColombianMoney(v) + '</button>').join("")
                      : '<span class="font-display font-bold text-xl text-fuchsia-500">Now trade for a NEW way!</span>')) +
              '</div>' +
              '<div class="mt-2 text-center font-display font-bold text-xl text-purple-900">' + (way1 ? equationString(tray) : "—") + '</div>' +
            '</div>' +
          '</div>' +
          (q.forbidInWay2 && way1 ? '<div class="text-center font-display font-bold text-xl text-fuchsia-900 bg-fuchsia-50 border-2 border-fuchsia-300 rounded-2xl py-2 px-4">Bonus Challenge: Do NOT use ' + H.fmtCOP(q.forbidInWay2) + ' in Way 2!</div>' : '') +
          renderMoneyPalette(denoms, null) +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w6-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear Tray</button>' +
            '<button type="button" id="w6-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' + (way1 ? 'Check Way 2 ✓' : 'Lock Way 1 ✓') + '</button>' +
          '</div>' +
        '</div>';

      const activeZone = container.querySelector(way1 ? "#w6-way2-zone" : "#w6-way1-zone");
      wireMoneyDrag(container, activeZone, (val) => {
        if (tray.length < 14) { tray.push(val); draw(); }
      }, api);

      container.querySelectorAll(".w6-rem").forEach((b) => b.addEventListener("click", () => {
        tray.splice(Number(b.dataset.i), 1);
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#w6-clear").addEventListener("click", () => {
        tray = [];
        api.playSfx("pop");
        draw();
      });

      container.querySelector("#w6-check").addEventListener("click", () => {
        if (sum(tray) !== target) {
          api.softWrong("Your tray has " + H.fmtCOP(sum(tray)) + ". Make " + H.fmtCOP(target) + "!");
          return;
        }
        if (!way1) {
          way1 = tray.slice();
          tray = [];
          api.playSfx("sparkle");
          api.speak("Way one locked! Now make " + target + " pesos a different way!");
          draw();
          return;
        }
        if (sig(tray) === sig(way1)) {
          api.softWrong("That is the exact same combination as Way 1! Trade one bill or coin for smaller ones.");
          return;
        }
        if (q.forbidInWay2 && tray.includes(q.forbidInWay2)) {
          api.softWrong("Try Way 2 without using " + H.fmtCOP(q.forbidInWay2) + "!");
          return;
        }
        api.pass("Two equal ways! " + equationString(way1) + " and " + equationString(tray) + "!");
      });

      if (!demoShown) {
        demoShown = true;
        const firstMoney = container.querySelector(".w6-money-btn");
        if (firstMoney && activeZone) api.showHandDemo(firstMoney, activeZone, { key: "w6-l2-ways" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 3: BE THE SHOPKEEPER (Count-Up Change on Counter)
  // =========================================================================
  function mountShopkeeperChange(container, q, api) {
    const { price, paid, foodKey, itemName, customerIcon, customerName } = q;
    const targetChange = paid - price;
    const denoms = q.denoms || [10000, 5000, 2000, 1000, 500, 200, 100, 50];
    const tray = (q.startTray || []).slice();
    let demoShown = false;

    function sum() { return tray.reduce((s, n) => s + n, 0); }

    function draw() {
      const changeNow = sum();
      const reached = price + changeNow;
      const pct = Math.min(100, Math.max(0, Math.round((changeNow / Math.max(1, targetChange)) * 100)));

      // Build count-up jumps visualization
      let running = price;
      const jumps = tray.map((v) => {
        const next = running + v;
        const chip = '<span class="px-2.5 py-1 rounded-xl bg-emerald-100 border border-emerald-400 font-display font-bold text-lg text-emerald-900">+' + H.fmtCOP(v) + ' → ' + H.fmtCOP(next) + '</span>';
        running = next;
        return chip;
      }).join("");

      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Amalia's Counter", '<div class="flex items-center gap-2 font-display font-bold text-xl text-amber-950">' + Art.icon(customerIcon || "bunny", 40) + '<span>' + H.escapeHtml(customerName || "Clover") + ' pays ' + H.fmtCOP(paid) + '</span></div>') +
          // Customer order + live count-up jump bar
          '<div class="rounded-3xl bg-white border-3 border-amber-300 p-4 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-around gap-3">' +
              '<div class="flex items-center gap-2">' + foodIcon(foodKey) + '<div><div class="font-display font-bold text-xl text-amber-950">' + H.escapeHtml(itemName) + '</div><div class="font-display font-bold text-3xl text-amber-700">' + H.fmtCOP(price) + '</div></div></div>' +
              '<div class="font-display font-bold text-2xl text-slate-400">→</div>' +
              '<div class="flex items-center gap-2">' + W.renderColombianMoney(paid) + '<div><div class="font-display font-bold text-xl text-emerald-900">Customer Paid</div><div class="font-display font-bold text-3xl text-emerald-700">' + H.fmtCOP(paid) + '</div></div></div>' +
            '</div>' +
            // Count-up bar
            '<div class="rounded-2xl bg-sky-50 border-2 border-sky-200 p-3 space-y-2">' +
              '<div class="flex items-center justify-between font-display font-bold text-xl text-sky-950">' +
                '<span>Price ' + H.fmtCOP(price) + '</span>' +
                '<span class="' + (reached === paid ? 'text-emerald-700' : reached > paid ? 'text-rose-600' : 'text-sky-700') + '">Now: ' + H.fmtCOP(reached) + '</span>' +
                '<span>Paid ' + H.fmtCOP(paid) + '</span>' +
              '</div>' +
              '<div class="h-5 rounded-full bg-white border-2 border-sky-300 overflow-hidden">' +
                '<div class="h-full transition-all duration-200 ' + (reached > paid ? 'bg-rose-500' : 'bg-gradient-to-r from-sky-400 to-emerald-500') + '" style="width:' + pct + '%"></div>' +
              '</div>' +
              (jumps ? '<div class="flex flex-wrap gap-1.5 justify-center pt-1">' + jumps + '</div>' : '') +
            '</div>' +
          '</div>' +
          // Counter drop zone
          '<div id="w6-change-zone" class="rounded-3xl bg-amber-50 border-3 border-dashed border-amber-400 p-4 min-h-[104px] flex flex-col items-center justify-center gap-2">' +
            '<div class="font-display font-bold text-2xl text-amber-950">Change on Counter: ' + H.fmtCOP(changeNow) + '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-2">' +
              (tray.length
                ? tray.map((v, i) => '<button type="button" class="w6-rem min-h-[72px] p-1" data-i="' + i + '">' + W.renderColombianMoney(v) + '</button>').join("")
                : '<span class="font-display font-bold text-xl text-amber-600">Drag or tap change to count up to ' + H.fmtCOP(paid) + '!</span>') +
            '</div>' +
          '</div>' +
          renderMoneyPalette(denoms, null) +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w6-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear</button>' +
            '<button type="button" id="w6-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Give Change ✓</button>' +
          '</div>' +
        '</div>';

      const zone = container.querySelector("#w6-change-zone");
      wireMoneyDrag(container, zone, (val) => {
        if (tray.length < 12) { tray.push(val); draw(); }
      }, api);

      container.querySelectorAll(".w6-rem").forEach((b) => b.addEventListener("click", () => {
        tray.splice(Number(b.dataset.i), 1);
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#w6-clear").addEventListener("click", () => {
        tray.length = 0;
        api.playSfx("pop");
        draw();
      });

      container.querySelector("#w6-check").addEventListener("click", () => {
        if (sum() === targetChange) {
          api.pass("Great shopkeeper! " + H.fmtCOP(price) + " + " + H.fmtCOP(targetChange) + " = " + H.fmtCOP(paid) + "!");
        } else {
          api.softWrong("Price " + H.fmtCOP(price) + " + your change " + H.fmtCOP(sum()) + " = " + H.fmtCOP(price + sum()) + ". Count up to " + H.fmtCOP(paid) + "!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstMoney = container.querySelector(".w6-money-btn");
        if (firstMoney && zone) api.showHandDemo(firstMoney, zone, { key: "w6-l3-change" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 4: ENOUGH MONEY? (Drag Foods into Woven Basket with Budget Bar)
  // =========================================================================
  function mountBudgetBasket(container, q, api) {
    const { budget, items, mode, minItems, keepLeftover } = q;
    const basket = []; // indices into items
    let demoShown = false;

    function spent() { return basket.reduce((s, idx) => s + items[idx].price, 0); }

    function draw() {
      const total = spent();
      const left = budget - total;
      const pct = Math.min(100, Math.round((total / budget) * 100));
      const over = total > budget;
      const goalText = mode === "exact"
        ? "Goal: Spend EXACTLY " + H.fmtCOP(budget) + "!"
        : mode === "leftover"
          ? "Goal: Pick " + minItems + "+ items and keep at least " + H.fmtCOP(keepLeftover) + " left!"
          : "Goal: Pick " + minItems + "+ items inside your " + H.fmtCOP(budget) + " budget!";

      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Market Basket Budget", '<div class="flex items-center gap-2">' + W.renderColombianMoney(budget) + '</div>') +
          '<div class="rounded-3xl bg-white border-3 border-amber-300 p-4 space-y-2">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 font-display font-bold text-2xl">' +
              '<span class="text-purple-950">' + goalText + '</span>' +
              '<span class="' + (over ? 'text-rose-600' : 'text-emerald-700') + '">Spent: ' + H.fmtCOP(total) + ' / ' + H.fmtCOP(budget) + '</span>' +
            '</div>' +
            '<div class="h-7 rounded-full bg-amber-50 border-2 border-amber-300 overflow-hidden relative">' +
              '<div class="h-full transition-all duration-200 ' + (over ? 'bg-rose-500' : 'bg-gradient-to-r from-amber-400 to-emerald-500') + '" style="width:' + pct + '%"></div>' +
            '</div>' +
            '<div class="text-right font-display font-bold text-xl ' + (over ? 'text-rose-600' : 'text-emerald-800') + '">' +
              (over ? H.fmtCOP(Math.abs(left)) + " over budget!" : H.fmtCOP(left) + " left in pocket") +
            '</div>' +
          '</div>' +
          // Shelf items (draggable + tappable)
          '<div class="grid grid-cols-2 sm:grid-cols-5 gap-3">' +
            items.map((it, idx) => {
              const inB = basket.includes(idx);
              return '<button type="button" class="w6-shelf-item min-h-[128px] p-3 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 shadow-sm transition-transform select-none ' +
                (inB ? 'bg-emerald-50 border-emerald-400 opacity-50 scale-95' : 'bg-white border-amber-300 hover:scale-105') +
                '" style="touch-action:none" data-idx="' + idx + '"' + (inB ? ' disabled' : '') + '>' +
                foodIcon(it.foodKey) +
                '<div class="font-display font-bold text-lg text-amber-950 leading-tight">' + H.escapeHtml(it.name) + '</div>' +
                '<div class="font-display font-bold text-2xl text-emerald-700">' + H.fmtCOP(it.price) + '</div>' +
              '</button>';
            }).join("") +
          '</div>' +
          // Woven Basket drop zone
          '<div id="w6-basket-zone" class="rounded-3xl bg-gradient-to-br from-amber-100 to-orange-50 border-3 border-dashed border-amber-500 p-4 min-h-[112px] flex flex-wrap items-center justify-center gap-3">' +
            Art.icon("basket", 56) +
            (basket.length
              ? basket.map((idx, bi) => '<button type="button" class="w6-brem min-h-[72px] px-3 py-2 rounded-2xl bg-white border-2 border-amber-400 flex items-center gap-2 font-display font-bold text-xl text-amber-950 shadow-sm" data-bi="' + bi + '">' +
                  foodIcon(items[idx].foodKey) + '<span>' + H.fmtCOP(items[idx].price) + '</span></button>').join("")
              : '<span class="font-display font-bold text-xl text-amber-700">Drag or tap foods into your basket!</span>') +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w6-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty Basket</button>' +
            '<button type="button" id="w6-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Checkout Basket ✓</button>' +
          '</div>' +
        '</div>';

      const zone = container.querySelector("#w6-basket-zone");
      container.querySelectorAll(".w6-shelf-item").forEach((btn) => {
        if (btn.disabled) return;
        const idx = Number(btn.dataset.idx);
        let dragging = false, ghost = null, sx = 0, sy = 0;

        btn.addEventListener("pointerdown", (e) => {
          sx = e.clientX; sy = e.clientY; dragging = false;
          try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        });
        btn.addEventListener("pointermove", (e) => {
          if (!btn.hasPointerCapture || !btn.hasPointerCapture(e.pointerId)) return;
          if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) {
            dragging = true;
            ghost = document.createElement("div");
            ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.1);";
            ghost.innerHTML = foodIcon(items[idx].foodKey);
            document.body.appendChild(ghost);
          }
          if (dragging && ghost) {
            ghost.style.left = e.clientX + "px";
            ghost.style.top = e.clientY + "px";
          }
        });
        function end(e, cancel) {
          if (ghost) { ghost.remove(); ghost = null; }
          if (cancel) { dragging = false; return; }
          if (dragging) {
            const r = zone.getBoundingClientRect();
            const over = e.clientX >= r.left - 24 && e.clientX <= r.right + 24 && e.clientY >= r.top - 24 && e.clientY <= r.bottom + 24;
            dragging = false;
            if (over && !basket.includes(idx)) { basket.push(idx); api.playSfx("pop"); draw(); }
          } else {
            if (!basket.includes(idx)) { basket.push(idx); api.playSfx("pop"); draw(); }
          }
        }
        btn.addEventListener("pointerup", (e) => end(e, false));
        btn.addEventListener("pointercancel", (e) => end(e, true));
      });

      container.querySelectorAll(".w6-brem").forEach((b) => b.addEventListener("click", () => {
        basket.splice(Number(b.dataset.bi), 1);
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#w6-clear").addEventListener("click", () => { basket.length = 0; draw(); });
      container.querySelector("#w6-check").addEventListener("click", () => {
        const totalNow = spent();
        if (totalNow > budget) {
          api.softWrong("Oops! " + H.fmtCOP(totalNow) + " is over your " + H.fmtCOP(budget) + " budget. Tap an item in the basket to put it back!");
          return;
        }
        if (mode === "exact") {
          if (totalNow === budget) api.pass("Bullseye! Your basket equals exactly " + H.fmtCOP(budget) + "!");
          else api.softWrong("You spent " + H.fmtCOP(totalNow) + ". Try to reach EXACTLY " + H.fmtCOP(budget) + "!");
          return;
        }
        if (basket.length < (minItems || 2)) {
          api.softWrong("Pick at least " + (minItems || 2) + " items for your basket!");
          return;
        }
        if (mode === "leftover" && (budget - totalNow) < keepLeftover) {
          api.softWrong("You need at least " + H.fmtCOP(keepLeftover) + " left over! Try swapping for a cheaper food.");
          return;
        }
        api.pass("Smart shopper! You packed " + basket.length + " items for " + H.fmtCOP(totalNow) + " and kept " + H.fmtCOP(budget - totalNow) + "!");
      });

      if (!demoShown) {
        demoShown = true;
        const firstIt = container.querySelector(".w6-shelf-item");
        if (firstIt && zone) api.showHandDemo(firstIt, zone, { key: "w6-l4-basket" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 5: ESTIMATE & CHECK (Drag Arrow on Thousands Number Line + Exact NumPad)
  // =========================================================================
  function mountEstimateCheck(container, q, api) {
    const { itemA, itemB, maxLine } = q;
    const exact = itemA.price + itemB.price;
    const roundedA = Math.round(itemA.price / 1000) * 1000;
    const roundedB = Math.round(itemB.price / 1000) * 1000;
    let est = Math.round(maxLine / 2 / 1000) * 1000;
    let phase = 1; // 1 = estimate on number line, 2 = exact sum with NumPad
    let demoShown = false;

    function draw() {
      const steps = [];
      for (let v = 0; v <= maxLine; v += 1000) steps.push(v);
      const pct = Math.round((est / maxLine) * 100);
      const exactPct = Math.round((exact / maxLine) * 100);

      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning(phase === 1 ? "Step 1: Estimate on the Number Line!" : "Step 2: Find the Exact Total!", '<div class="font-display font-bold text-2xl text-purple-900">Phase ' + phase + ' / 2</div>') +
          // Two illustrated items
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div class="rounded-3xl bg-white border-3 border-amber-300 p-3 flex items-center justify-center gap-3">' +
              foodIcon(itemA.foodKey) +
              '<div><div class="font-display font-bold text-xl text-amber-950">' + H.escapeHtml(itemA.name) + '</div><div class="font-display font-bold text-3xl text-amber-700">' + H.fmtCOP(itemA.price) + '</div></div>' +
            '</div>' +
            '<div class="rounded-3xl bg-white border-3 border-amber-300 p-3 flex items-center justify-center gap-3">' +
              foodIcon(itemB.foodKey) +
              '<div><div class="font-display font-bold text-xl text-amber-950">' + H.escapeHtml(itemB.name) + '</div><div class="font-display font-bold text-3xl text-amber-700">' + H.fmtCOP(itemB.price) + '</div></div>' +
            '</div>' +
          '</div>' +
          // Interactive Number Line of Thousands
          '<div class="rounded-3xl bg-white border-3 border-sky-300 p-5 space-y-4">' +
            '<div class="flex items-center justify-between">' +
              '<span class="font-display font-bold text-xl text-sky-900">My Estimate:</span>' +
              '<span id="w6-est-readout" class="px-4 py-1.5 rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-3xl text-sky-950">' + H.fmtCOP(est) + '</span>' +
            '</div>' +
            '<div id="w6-nline" class="relative h-24 select-none flex items-center" style="touch-action:none">' +
              '<div class="w-full h-3 rounded-full bg-sky-100 border-2 border-sky-300"></div>' +
              steps.map((v) => {
                const p = (v / maxLine) * 100;
                const major = v % 2000 === 0;
                return '<div style="position:absolute;left:' + p + '%;transform:translateX(-50%)" class="flex flex-col items-center pointer-events-none">' +
                  '<div class="w-1 ' + (major ? 'h-6 bg-sky-600' : 'h-3 bg-sky-400') + '"></div>' +
                  (major ? '<span class="mt-6 font-display font-bold text-lg text-sky-900">' + (v / 1000) + 'k</span>' : '') +
                '</div>';
              }).join("") +
              // Draggable arrow handle
              '<div id="w6-est-knob" style="position:absolute;left:' + pct + '%;top:4px;transform:translateX(-50%)" class="w-16 h-16 rounded-full bg-gradient-to-b from-fuchsia-500 to-purple-600 border-4 border-white shadow-lg flex items-center justify-center font-display font-bold text-2xl text-white cursor-grab">▼</div>' +
              (phase === 2 ? '<div style="position:absolute;left:' + exactPct + '%;top:6px;transform:translateX(-50%)" class="pointer-events-none opacity-0" id="w6-exact-pin">⭐</div>' : '') +
            '</div>' +
            (phase === 1
              ? '<div class="flex flex-wrap justify-center gap-3 pt-2">' +
                  '<button type="button" id="w6-est-minus" class="min-h-[72px] min-w-[76px] px-5 rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-2xl text-sky-950">−$1k</button>' +
                  '<button type="button" id="w6-est-plus" class="min-h-[72px] min-w-[76px] px-5 rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-2xl text-sky-950">+$1k</button>' +
                  '<button type="button" id="w6-lock-est" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-2xl">Lock Estimate ✓</button>' +
                '</div>'
              : '<div id="w6-exact-pad"></div>') +
          '</div>' +
        '</div>';

      if (phase === 1) {
        const line = container.querySelector("#w6-nline");
        const knob = container.querySelector("#w6-est-knob");
        function setFromClientX(cx) {
          const r = line.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (cx - r.left) / r.width));
          est = Math.round((ratio * maxLine) / 500) * 500;
          knob.style.left = ((est / maxLine) * 100) + "%";
          container.querySelector("#w6-est-readout").textContent = H.fmtCOP(est);
        }
        line.addEventListener("pointerdown", (e) => {
          try { line.setPointerCapture(e.pointerId); } catch (_) {}
          setFromClientX(e.clientX);
          api.playSfx("pop");
        });
        line.addEventListener("pointermove", (e) => {
          if (line.hasPointerCapture && line.hasPointerCapture(e.pointerId)) setFromClientX(e.clientX);
        });
        container.querySelector("#w6-est-minus").addEventListener("click", () => { est = Math.max(0, est - 1000); api.playSfx("pop"); draw(); });
        container.querySelector("#w6-est-plus").addEventListener("click", () => { est = Math.min(maxLine, est + 1000); api.playSfx("pop"); draw(); });
        container.querySelector("#w6-lock-est").addEventListener("click", () => {
          const diff = Math.abs(est - exact);
          if (diff <= 1500) {
            api.playSfx("sparkle");
            api.speak("Awesome estimate! " + roundedA + " plus " + roundedB + " is close! Now find the exact total!");
            phase = 2;
            draw();
          } else {
            api.softWrong("Try rounding " + H.fmtCOP(itemA.price) + " to " + H.fmtCOP(roundedA) + " and " + H.fmtCOP(itemB.price) + " to " + H.fmtCOP(roundedB) + "!");
          }
        });
        if (!demoShown) {
          demoShown = true;
          api.showHandDemo(knob, container.querySelector("#w6-est-plus"), { key: "w6-l5-est" });
        }
      } else {
        W.mountInlineNumPad(container.querySelector("#w6-exact-pad"), {
          prefix: "$",
          cta: "Check Exact Total ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the exact total!"),
          onSubmit: (v) => {
            if (Number(v) === exact) {
              const cmp = est === exact ? "Spot on!" : est > exact ? "Your estimate was just " + H.fmtCOP(est - exact) + " above!" : "Your estimate was just " + H.fmtCOP(exact - est) + " below!";
              api.pass("Exact! " + H.fmtCOP(itemA.price) + " + " + H.fmtCOP(itemB.price) + " = " + H.fmtCOP(exact) + ". " + cmp);
            } else {
              api.softWrong("Check your addition in the Magic Notebook! " + H.fmtCOP(itemA.price) + " + " + H.fmtCOP(itemB.price) + ".");
            }
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 6: TWO-STEP SHOPPING (Singapore Bar Model + Change)
  // =========================================================================
  function mountTwoStepShop(container, q, api) {
    const { itemA, itemB, paid } = q;
    const subTotal = itemA.price + itemB.price;
    const change = paid - subTotal;
    let step = 1; // 1: add itemA + itemB on bar model -> subtotal; 2: subtract from paid -> change
    let addedA = false, addedB = false;
    let demoShown = false;

    function draw() {
      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Two-Step Market Bar", '<div class="font-display font-bold text-2xl text-amber-950">Step ' + step + ' of 2</div>') +
          '<div class="rounded-3xl bg-white border-3 border-amber-300 p-4 space-y-4">' +
            // Step 1: tap items into bar
            (step === 1
              ? '<div class="space-y-3">' +
                  '<div class="font-display font-bold text-2xl text-purple-950 text-center">Step 1: Tap both foods onto the bar to find the total cost!</div>' +
                  '<div class="flex flex-wrap justify-center gap-4">' +
                    '<button type="button" id="w6-add-a" class="min-h-[112px] px-5 py-3 rounded-3xl border-3 flex items-center gap-3 transition-all ' + (addedA ? 'bg-emerald-50 border-emerald-400 opacity-60' : 'bg-amber-50 border-amber-400 hover:scale-105 ring-2 ring-amber-300') + '">' +
                      foodIcon(itemA.foodKey) + '<div class="text-left"><div class="font-display font-bold text-xl">' + H.escapeHtml(itemA.name) + '</div><div class="font-display font-bold text-3xl text-amber-800">' + H.fmtCOP(itemA.price) + '</div></div>' +
                    '</button>' +
                    '<button type="button" id="w6-add-b" class="min-h-[112px] px-5 py-3 rounded-3xl border-3 flex items-center gap-3 transition-all ' + (addedB ? 'bg-emerald-50 border-emerald-400 opacity-60' : 'bg-sky-50 border-sky-400 hover:scale-105 ring-2 ring-sky-300') + '">' +
                      foodIcon(itemB.foodKey) + '<div class="text-left"><div class="font-display font-bold text-xl">' + H.escapeHtml(itemB.name) + '</div><div class="font-display font-bold text-3xl text-sky-800">' + H.fmtCOP(itemB.price) + '</div></div>' +
                    '</button>' +
                  '</div>' +
                  // Singapore Bar Model for Step 1
                  '<div class="rounded-2xl bg-purple-50 border-2 border-purple-200 p-4 space-y-2">' +
                    '<div class="text-center font-display font-bold text-2xl text-purple-950">Total Cost = ?</div>' +
                    '<div class="h-16 rounded-2xl overflow-hidden border-3 border-purple-500 flex bg-white">' +
                      '<div class="flex items-center justify-center font-display font-bold text-2xl transition-all duration-300 ' + (addedA ? 'bg-amber-300 text-amber-950' : 'bg-slate-100 text-slate-400') + '" style="width:' + Math.round((itemA.price / subTotal) * 100) + '%">' + (addedA ? H.fmtCOP(itemA.price) : '?') + '</div>' +
                      '<div class="flex items-center justify-center font-display font-bold text-2xl border-l-3 border-purple-500 transition-all duration-300 ' + (addedB ? 'bg-sky-300 text-sky-950' : 'bg-slate-100 text-slate-400') + '" style="width:' + Math.round((itemB.price / subTotal) * 100) + '%">' + (addedB ? H.fmtCOP(itemB.price) : '?') + '</div>' +
                    '</div>' +
                  '</div>' +
                  (addedA && addedB ? '<div id="w6-s1-pad"></div>' : '') +
                '</div>'
              : '<div class="space-y-3">' +
                  '<div class="flex flex-wrap items-center justify-center gap-3 font-display font-bold text-2xl text-purple-950">' +
                    '<span>Step 2: Paid ' + H.fmtCOP(paid) + '</span>' + W.renderColombianMoney(paid) + '<span>− Total ' + H.fmtCOP(subTotal) + ' = Change?</span>' +
                  '</div>' +
                  '<div id="w6-s2-bar"></div>' +
                '</div>') +
          '</div>' +
        '</div>';

      if (step === 1) {
        container.querySelector("#w6-add-a").addEventListener("click", () => { addedA = true; api.playSfx("pop"); draw(); });
        container.querySelector("#w6-add-b").addEventListener("click", () => { addedB = true; api.playSfx("pop"); draw(); });
        if (addedA && addedB) {
          W.mountInlineNumPad(container.querySelector("#w6-s1-pad"), {
            prefix: "$",
            cta: "Check Total Cost ✓",
            onPlaySfx: (s) => api.playSfx(s),
            onEmpty: () => api.softWrong("Add the two prices!"),
            onSubmit: (v) => {
              if (Number(v) === subTotal) {
                api.playSfx("sparkle");
                api.speak("Total cost is " + subTotal + " pesos! Now find your change from " + paid + " pesos!");
                step = 2;
                draw();
              } else {
                api.softWrong("Add " + H.fmtCOP(itemA.price) + " + " + H.fmtCOP(itemB.price) + " in the Magic Notebook!");
              }
            }
          });
        } else if (!demoShown) {
          demoShown = true;
          api.showHandDemo(container.querySelector("#w6-add-a"), container.querySelector(".border-purple-500"), { key: "w6-l6-bar" });
        }
      } else {
        W.mountBarModel(container.querySelector("#w6-s2-bar"), {
          whole: paid,
          partA: subTotal,
          unknown: "partB",
          wholeLabel: "Paid " + H.fmtCOP(paid),
          partALabel: "Cost " + H.fmtCOP(subTotal),
          partBLabel: "Change ?",
          cta: "Check Change ✓",
          successMsg: "Two-step master! Cost " + H.fmtCOP(subTotal) + ", change " + H.fmtCOP(change) + "!"
        }, api);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 7: INVENT THE STORY (Build Scene + Characters + Foods -> Solve)
  // =========================================================================
  function mountStoryInventor(container, q, api) {
    const { op, numA, numB, ans, foodOptions } = q;
    const chars = [
      { id: "bunny", name: "Clover" },
      { id: "owl", name: "Pip" },
      { id: "unicorn", name: "Starlight" },
      { id: "fox", name: "Sunny" }
    ];
    let chosenChar = null;
    let chosenFoods = []; // for '+': 2 foods matching numA & numB; for '-': 1 food matching numB
    let heardStory = false;
    let demoShown = false;

    function storySentence() {
      const cname = chosenChar ? chosenChar.name : "___";
      if (op === "+") {
        const f1 = chosenFoods[0] ? chosenFoods[0].name : "___";
        const f2 = chosenFoods[1] ? chosenFoods[1].name : "___";
        return cname + " buys " + f1 + " (" + H.fmtCOP(numA) + ") and " + f2 + " (" + H.fmtCOP(numB) + "). How much altogether?";
      }
      const f1 = chosenFoods[0] ? chosenFoods[0].name : "___";
      return cname + " has " + H.fmtCOP(numA) + " and buys " + f1 + " for " + H.fmtCOP(numB) + ". How much change is left?";
    }

    function readyToSolve() {
      return chosenChar && (op === "+" ? chosenFoods.length === 2 : chosenFoods.length === 1);
    }

    function draw() {
      const eqLabel = H.fmtCOP(numA) + " " + (op === "+" ? "+" : "−") + " " + H.fmtCOP(numB) + " = ?";
      container.innerHTML =
        '<div class="space-y-2.5">' +
          stallAwning("Invent Your Market Story!", '<div class="px-4 py-1.5 rounded-2xl bg-purple-100 border-2 border-purple-400 font-display font-bold text-3xl text-purple-950">' + eqLabel + '</div>') +
          // Story Stage
          '<div id="w6-story-stage" class="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border-3 border-amber-400 p-4 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-center gap-4 min-h-[84px]">' +
              (chosenChar ? '<div class="flex flex-col items-center">' + Art.icon(chosenChar.id, 64) + '<span class="font-display font-bold text-lg">' + chosenChar.name + '</span></div>' : '<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-amber-400 font-display font-bold text-xl text-amber-600">1. Pick a friend</div>') +
              (op === "-" ? '<div class="flex flex-col items-center">' + W.renderColombianMoney(numA) + '<span class="font-display font-bold text-lg">Has ' + H.fmtCOP(numA) + '</span></div>' : '') +
              chosenFoods.map((f, i) => '<button type="button" class="w6-sf-rem flex flex-col items-center p-2 rounded-2xl bg-white border-2 border-emerald-400" data-i="' + i + '">' + foodIcon(f.foodKey) + '<span class="font-display font-bold text-lg text-emerald-800">' + H.fmtCOP(f.price) + '</span></button>').join("") +
            '</div>' +
            '<div class="rounded-2xl bg-white border-2 border-purple-200 p-3 text-center font-display font-bold text-2xl text-purple-950">' +
              H.escapeHtml(storySentence()) +
            '</div>' +
            (readyToSolve()
              ? '<div class="flex justify-center"><button type="button" id="w6-hear-story" class="min-h-[72px] px-7 rounded-2xl bg-sky-500 text-white font-display font-bold text-2xl shadow-md">🔊 Hear My Story!</button></div>'
              : '') +
          '</div>' +
          // Step 1: Characters
          '<div class="space-y-2">' +
            '<div class="font-display font-bold text-xl text-amber-950">1. Pick a shopper:</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              chars.map((c) => '<button type="button" class="w6-char min-h-[76px] px-4 py-2 rounded-2xl border-3 flex items-center gap-2 font-display font-bold text-xl ' +
                (chosenChar && chosenChar.id === c.id ? 'bg-purple-100 border-purple-500 ring-2 ring-purple-300' : 'bg-white border-amber-300') +
                '" data-id="' + c.id + '">' + Art.icon(c.id, 44) + '<span>' + c.name + '</span></button>').join("") +
            '</div>' +
          '</div>' +
          // Step 2: Matching food cards
          '<div class="space-y-2">' +
            '<div class="font-display font-bold text-xl text-amber-950">2. Pick ' + (op === "+" ? "the 2 foods that match " + H.fmtCOP(numA) + " and " + H.fmtCOP(numB) : "the food that costs " + H.fmtCOP(numB)) + ':</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              foodOptions.map((f, idx) => {
                const used = chosenFoods.some((cf) => cf.idx === idx);
                return '<button type="button" class="w6-sfood min-h-[96px] px-4 py-2 rounded-2xl border-3 flex items-center gap-2.5 ' +
                  (used ? 'bg-emerald-50 border-emerald-400 opacity-55' : 'bg-white border-amber-300 hover:scale-105') +
                  '" data-idx="' + idx + '"' + (used ? ' disabled' : '') + '>' +
                  foodIcon(f.foodKey) +
                  '<div class="text-left"><div class="font-display font-bold text-lg text-amber-950">' + H.escapeHtml(f.name) + '</div><div class="font-display font-bold text-2xl text-emerald-700">' + H.fmtCOP(f.price) + '</div></div>' +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          (readyToSolve() ? '<div id="w6-story-pad"></div>' : '') +
        '</div>';

      container.querySelectorAll(".w6-char").forEach((b) => b.addEventListener("click", () => {
        chosenChar = chars.find((c) => c.id === b.dataset.id);
        api.playSfx("pop");
        draw();
      }));

      container.querySelectorAll(".w6-sfood").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const f = foodOptions[idx];
        const needed = op === "+" ? [numA, numB] : [numB];
        const alreadyPrices = chosenFoods.map((x) => x.price);
        // Check if f.price matches one of the remaining needed prices
        const remNeeded = needed.slice();
        alreadyPrices.forEach((p) => { const k = remNeeded.indexOf(p); if (k >= 0) remNeeded.splice(k, 1); });
        if (!remNeeded.includes(f.price)) {
          api.softWrong("That costs " + H.fmtCOP(f.price) + ", but our equation uses " + remNeeded.map(H.fmtCOP).join(" and ") + "!");
          return;
        }
        chosenFoods.push(Object.assign({ idx }, f));
        api.playSfx("sparkle");
        draw();
      }));

      container.querySelectorAll(".w6-sf-rem").forEach((b) => b.addEventListener("click", () => {
        chosenFoods.splice(Number(b.dataset.i), 1);
        api.playSfx("pop");
        draw();
      }));

      const hearBtn = container.querySelector("#w6-hear-story");
      if (hearBtn) {
        hearBtn.addEventListener("click", () => {
          heardStory = true;
          api.playSfx("sparkle");
          api.speakAlways(storySentence());
        });
      }

      if (readyToSolve()) {
        W.mountInlineNumPad(container.querySelector("#w6-story-pad"), {
          prefix: "$",
          cta: "Solve My Story ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Solve your own story on the keypad!"),
          onSubmit: (v) => {
            if (Number(v) === ans) {
              api.pass("What a great story! " + eqLabel.replace("?", H.fmtCOP(ans)) + "!");
            } else {
              api.softWrong("Try calculating " + eqLabel + " in your Magic Notebook!");
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const firstChar = container.querySelector(".w6-char");
        const stageEl = container.querySelector("#w6-story-stage");
        if (firstChar && stageEl) api.showHandDemo(firstChar, stageEl, { key: "w6-l7-story" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 8: BOSS — SUNNY'S RUSH HOUR MARKET (Multi-role mixed rounds)
  // =========================================================================
  function mountSunnyBoss(container, q, api) {
    // Renders a festive Boss Rush Hour banner above the specialized customer mechanic
    const wrap = document.createElement("div");
    wrap.className = "space-y-3";
    wrap.innerHTML =
      '<div class="flex items-center justify-center">' +
        '<div class="px-4 py-1 rounded-full bg-amber-100 border-2 border-amber-400 font-display font-bold text-lg text-amber-950">Customer ' + q.customerNum + ' / 6 · ' + H.escapeHtml(q.roleTag) + '</div>' +
      '</div>' +
      '<div id="w6-boss-inner"></div>';
    container.innerHTML = "";
    container.appendChild(wrap);
    const inner = wrap.querySelector("#w6-boss-inner");

    if (q.bossMode === "pay") mountPlazaPay(inner, q, api);
    else if (q.bossMode === "change") mountShopkeeperChange(inner, q, api);
    else if (q.bossMode === "budget") mountBudgetBasket(inner, q, api);
    else if (q.bossMode === "twostep") mountTwoStepShop(inner, q, api);
    else mountPayTwoWays(inner, q, api);
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w6 = {
    FOOD_CATALOG,
    foodIcon,
    mountPlazaPay,
    mountPayTwoWays,
    mountShopkeeperChange,
    mountBudgetBasket,
    mountEstimateCheck,
    mountTwoStepShop,
    mountStoryInventor,
    mountSunnyBoss
  };
})(window);
