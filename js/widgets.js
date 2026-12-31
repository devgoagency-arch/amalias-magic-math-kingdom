/* Amalia's Magic Math Kingdom — Math Helpers & 20 Tactile Interactive Widgets */
(function (global) {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fmtNum(n) {
    return Number(n).toLocaleString("en-US");
  }

  function fmtCOP(n) {
    return "$" + Number(n).toLocaleString("en-US");
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function makeNumericChoices(answer, deltas, minVal) {
    const ans = Number(answer);
    const floor = minVal == null ? 0 : minVal;
    const set = new Set([ans]);
    const list = Array.isArray(deltas) && deltas.length ? deltas : [-10, -1, 1, 10, -2, 2, 100, -100, 5, -5];
    for (const d of shuffle(list)) {
      if (set.size >= 4) break;
      const cand = ans + d;
      if (cand >= floor && cand !== ans) set.add(cand);
    }
    let step = 1;
    while (set.size < 4) {
      const cand = ans + step;
      if (cand >= floor && !set.has(cand)) set.add(cand);
      step = step > 0 ? -step : -step + 1;
    }
    return shuffle(Array.from(set).map(String));
  }

  function renderClockSVG(hour, minute, size) {
    const s = size || 170;
    const hAngle = ((hour % 12) + minute / 60) * 30;
    const mAngle = minute * 6;
    let ticks = "";
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      const tx = 100 + Math.cos(a) * 72;
      const ty = 100 + Math.sin(a) * 72 + 5;
      ticks += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95" font-family="Fredoka,sans-serif">' + i + '</text>';
    }
    for (let m = 0; m < 60; m++) {
      const a = (m * 6 - 90) * Math.PI / 180;
      const r1 = m % 5 === 0 ? 84 : 88;
      const x1 = 100 + Math.cos(a) * r1;
      const y1 = 100 + Math.sin(a) * r1;
      const x2 = 100 + Math.cos(a) * 92;
      const y2 = 100 + Math.sin(a) * 92;
      ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (m % 5 === 0 ? "#7c3aed" : "#cbd5e1") + '" stroke-width="' + (m % 5 === 0 ? "2.5" : "1.2") + '" />';
    }
    return '<svg viewBox="0 0 200 200" width="' + s + '" height="' + s + '" class="mx-auto drop-shadow-sm">' +
      '<circle cx="100" cy="100" r="95" fill="#fff" stroke="#7c3aed" stroke-width="6"/>' +
      ticks +
      '<line x1="100" y1="100" x2="' + (100 + Math.sin(hAngle * Math.PI / 180) * 46).toFixed(1) + '" y2="' + (100 - Math.cos(hAngle * Math.PI / 180) * 46).toFixed(1) + '" stroke="#4c1d95" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="100" y1="100" x2="' + (100 + Math.sin(mAngle * Math.PI / 180) * 66).toFixed(1) + '" y2="' + (100 - Math.cos(mAngle * Math.PI / 180) * 66).toFixed(1) + '" stroke="#ec4899" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="100" cy="100" r="6" fill="#7c3aed"/>' +
      '</svg>';
  }

  function renderFractionPieSVG(num, den, size, fill) {
    const s = size || 130;
    const color = fill || "#f43f5e";
    if (den <= 1) {
      return '<svg viewBox="0 0 120 120" width="' + s + '" height="' + s + '"><circle cx="60" cy="60" r="52" fill="' + (num > 0 ? color : "#fef2f2") + '" stroke="#881337" stroke-width="3"/></svg>';
    }
    let slices = "";
    for (let i = 0; i < den; i++) {
      const a1 = (i * 360 / den - 90) * Math.PI / 180;
      const a2 = ((i + 1) * 360 / den - 90) * Math.PI / 180;
      const x1 = 60 + 52 * Math.cos(a1);
      const y1 = 60 + 52 * Math.sin(a1);
      const x2 = 60 + 52 * Math.cos(a2);
      const y2 = 60 + 52 * Math.sin(a2);
      const large = (360 / den) > 180 ? 1 : 0;
      const d = "M 60 60 L " + x1.toFixed(1) + " " + y1.toFixed(1) + " A 52 52 0 " + large + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + " Z";
      slices += '<path d="' + d + '" fill="' + (i < num ? color : "#fff1f2") + '" stroke="#881337" stroke-width="2.5"/>';
    }
    return '<svg viewBox="0 0 120 120" width="' + s + '" height="' + s + '" class="mx-auto">' + slices + '</svg>';
  }

  function renderBase10Mini(num) {
    const th = Math.floor(num / 1000);
    const h = Math.floor((num % 1000) / 100);
    const t = Math.floor((num % 100) / 10);
    const o = num % 10;
    let html = '<div class="flex flex-wrap items-end justify-center gap-2 p-2 bg-white/80 rounded-2xl border border-purple-200">';
    for (let i = 0; i < th; i++) html += '<div class="w-10 h-10 rounded-lg bg-amber-400 border-2 border-amber-700 text-xs font-bold flex items-center justify-center text-amber-950 shadow">1000</div>';
    for (let i = 0; i < h; i++) html += '<div class="w-8 h-8 rounded bg-sky-400 border-2 border-sky-700 text-[10px] font-bold flex items-center justify-center text-white">100</div>';
    for (let i = 0; i < t; i++) html += '<div class="w-3 h-8 rounded bg-emerald-400 border border-emerald-700" title="10"></div>';
    for (let i = 0; i < o; i++) html += '<div class="w-3 h-3 rounded-sm bg-pink-400 border border-pink-700" title="1"></div>';
    html += '</div>';
    return html;
  }

  // ---- WIDGET 1: STYLUS MAGIC BOARD ----
  function mountMagicBoard(container, opts) {
    if (opts && opts.notebook) return mountNotebookBoard(container, opts);
    return mountClassicMagicBoard(container, opts);
  }

  function mountNotebookBoard(container, o) {
    const model = o.drawing;
    container.innerHTML =
      '<div class="nb-inner">' +
        '<div class="nb-tools">' +
          '<span class="nb-title">✏️ Magic Notebook</span>' +
          '<div class="nb-palette">' +
            '<button type="button" class="mb-color selected" style="background:#6b21a8" data-color="#6b21a8" aria-label="Purple"></button>' +
            '<button type="button" class="mb-color" style="background:#0284c7" data-color="#0284c7" aria-label="Blue"></button>' +
            '<button type="button" class="mb-color" style="background:#f43f5e" data-color="#f43f5e" aria-label="Pink"></button>' +
          '</div>' +
          '<div class="nb-actions">' +
            '<button type="button" id="mb-eraser" class="nb-tool nb-eraser" aria-pressed="false">Eraser</button>' +
            '<button type="button" id="mb-undo" class="nb-tool">↶ Undo</button>' +
            '<button type="button" id="mb-clear" class="nb-tool">Clear</button>' +
            '<button type="button" id="btn-notebook-close" class="nb-tool nb-close" aria-label="Close Magic Notebook">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="nb-paper">' +
          '<canvas id="magic-canvas" aria-label="Magic Notebook writing area"></canvas>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector("#magic-canvas");
    const ctx = canvas.getContext("2d");
    const paper = container.querySelector(".nb-paper");
    let activeId = null;
    let current = null;
    let color = model.color || "#6b21a8";
    let erasing = false;
    let width = 0, height = 0;

    function syncTools() {
      container.querySelectorAll(".mb-color").forEach((b) => b.classList.toggle("selected", !erasing && b.dataset.color === color));
      const er = container.querySelector("#mb-eraser");
      er.classList.toggle("selected", erasing);
      er.setAttribute("aria-pressed", String(erasing));
      container.querySelector("#mb-undo").disabled = model.history.length === 0;
    }

    function drawSegment(stroke, i) {
      const p = stroke.points[i];
      const prev = stroke.points[Math.max(0, i - 1)];
      ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.erase ? 22 : 4.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (i === 0) {
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(prev.x * width, prev.y * height);
        ctx.lineTo(p.x * width, p.y * height);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }

    function redraw() {
      ctx.clearRect(0, 0, width, height);
      model.strokes.forEach((s) => { for (let i = 0; i < s.points.length; i++) drawSegment(s, i); });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (canvas.width === cw && canvas.height === ch && width === rect.width && height === rect.height) return;
      width = rect.width;
      height = rect.height;
      canvas.width = cw;
      canvas.height = ch;
      // Use the actual ratio because rounding can change the backing size.
      ctx.setTransform(cw / width, 0, 0, ch / height, 0, 0);
      redraw();
    }

    let observer = null;
    if (window.ResizeObserver) {
      observer = new ResizeObserver(() => {
        if (!canvas.isConnected) { if (observer) observer.disconnect(); return; }
        resize();
      });
      observer.observe(paper);
    }
    resize();
    requestAnimationFrame(resize);

    function remember() {
      model.history.push(model.strokes.map((s) => ({ color: s.color, erase: s.erase, points: s.points.slice() })));
      if (model.history.length > 60) model.history.shift();
    }

    function pt(e) {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      resize();
      if (activeId !== null) return;
      activeId = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      remember();
      current = { color: color, erase: erasing, points: [pt(e)] };
      model.strokes.push(current);
      drawSegment(current, 0);
      syncTools();
    });
    canvas.addEventListener("pointermove", (e) => {
      if (activeId !== e.pointerId || !current) return;
      e.preventDefault();
      current.points.push(pt(e));
      drawSegment(current, current.points.length - 1);
    });
    const end = (e) => {
      if (activeId !== e.pointerId) return;
      activeId = null;
      current = null;
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("lostpointercapture", end);

    container.querySelectorAll(".mb-color").forEach((b) => {
      b.addEventListener("click", () => { erasing = false; color = b.dataset.color; model.color = color; syncTools(); });
    });
    container.querySelector("#mb-eraser").addEventListener("click", () => { erasing = !erasing; syncTools(); });
    container.querySelector("#mb-undo").addEventListener("click", () => {
      if (!model.history.length) return;
      model.strokes = model.history.pop();
      activeId = null; current = null;
      redraw(); syncTools();
    });
    container.querySelector("#mb-clear").addEventListener("click", () => {
      if (model.strokes.length) remember();
      model.strokes = [];
      activeId = null; current = null;
      redraw(); syncTools();
    });
    container.querySelector("#btn-notebook-close").addEventListener("click", () => { if (o.onClose) o.onClose(); });
    syncTools();
    return { resize: resize, destroy: () => { if (observer) observer.disconnect(); } };
  }

  function mountClassicMagicBoard(container, opts) {
    const o = opts || {};
    const helperHtml = o.helperBlocksHtml
      ? '<button type="button" id="mb-toggle-blocks" class="px-3 py-1.5 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm border border-sky-300">🧱 Blocks Helper</button>'
      : '';
    container.innerHTML =
      '<div class="mt-3 bg-white rounded-3xl border-2 border-purple-200 p-3 shadow-sm">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
          '<span class="font-display font-bold text-purple-800 text-sm sm:text-base">✏️ Magic Stylus Board</span>' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            '<button type="button" class="mb-color w-8 h-8 rounded-full bg-purple-700 ring-2 ring-purple-300" data-color="#6b21a8" aria-label="Purple"></button>' +
            '<button type="button" class="mb-color w-8 h-8 rounded-full bg-sky-600" data-color="#0284c7" aria-label="Blue"></button>' +
            '<button type="button" class="mb-color w-8 h-8 rounded-full bg-rose-500" data-color="#f43f5e" aria-label="Pink"></button>' +
            '<button type="button" id="mb-eraser" class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-sm border border-amber-300">Eraser</button>' +
            '<button type="button" id="mb-clear" class="px-3 py-1.5 rounded-xl bg-purple-100 text-purple-900 font-bold text-sm border border-purple-200">Clear</button>' +
            helperHtml +
          '</div>' +
        '</div>' +
        '<div id="mb-blocks-panel" class="hidden mb-2">' + (o.helperBlocksHtml || "") + '</div>' +
        '<div class="relative rounded-2xl overflow-hidden border-2 border-dashed border-purple-200 bg-gradient-to-b from-purple-50/40 to-white">' +
          '<canvas id="magic-canvas" class="w-full h-72 sm:h-80 block cursor-crosshair"></canvas>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector("#magic-canvas");
    const ctx = canvas.getContext("2d");
    let drawing = false;
    let color = "#6b21a8";
    let erasing = false;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
    }
    requestAnimationFrame(resize);

    function pt(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      const p = pt(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.strokeStyle = erasing ? "#ffffff" : color;
      ctx.lineWidth = erasing ? 20 : 4.5;
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = pt(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const end = () => { drawing = false; };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    container.querySelectorAll(".mb-color").forEach((b) => {
      b.addEventListener("click", () => {
        erasing = false;
        color = b.dataset.color;
        container.querySelectorAll(".mb-color").forEach((x) => x.classList.remove("ring-2", "ring-purple-300"));
        b.classList.add("ring-2", "ring-purple-300");
      });
    });
    const er = container.querySelector("#mb-eraser");
    if (er) er.addEventListener("click", () => { erasing = !erasing; er.classList.toggle("bg-amber-300", erasing); });
    const cl = container.querySelector("#mb-clear");
    if (cl) cl.addEventListener("click", () => { ctx.clearRect(0, 0, canvas.width, canvas.height); });
    const tb = container.querySelector("#mb-toggle-blocks");
    if (tb) tb.addEventListener("click", () => {
      const p = container.querySelector("#mb-blocks-panel");
      if (p) p.classList.toggle("hidden");
    });
  }

  // ---- WIDGET 2: DRAG & DROP (with tap-to-place fallback) ----
  function mountDragDrop(container, q, api) {
    let selectedVal = null;
    const choicesHtml = q.choices.map((c) =>
      '<button type="button" class="drag-tile draggable-item px-5 py-3 bg-white border-3 border-purple-300 font-display text-2xl font-bold text-purple-900 shadow-md" data-choice="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>'
    ).join("");

    container.innerHTML =
      '<div class="space-y-4">' +
        (q.visualHtml || "") +
        '<div class="flex flex-col items-center gap-2">' +
          '<div id="drop-zone" class="drop-target px-8 py-4 flex items-center justify-center font-display text-2xl font-bold text-purple-500">Drop or Tap Here ✨</div>' +
          '<p class="text-xs font-bold text-purple-500">Drag a magic tile or tap a tile then tap the glowing box!</p>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-center gap-3">' + choicesHtml + '</div>' +
      '</div>';

    const zone = container.querySelector("#drop-zone");
    const tiles = Array.from(container.querySelectorAll(".drag-tile"));

    function evaluate(val, tileEl) {
      if (String(val) === String(q.answer)) {
        zone.textContent = val + " ✨";
        zone.classList.remove("over");
        zone.classList.add("bg-emerald-100", "border-emerald-500", "text-emerald-800");
        api.pass();
      } else {
        if (tileEl) {
          tileEl.classList.add("animate-soft-shake", "opacity-45");
          tileEl.disabled = true;
        }
        api.softWrong();
      }
    }

    tiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        if (tile.disabled) return;
        tiles.forEach((t) => t.classList.remove("selected"));
        tile.classList.add("selected");
        selectedVal = tile.dataset.choice;
        zone.classList.add("over");
        api.playSfx("hop");
      });

      let dragging = false;
      let ghost = null;
      tile.addEventListener("pointerdown", (e) => {
        if (tile.disabled) return;
        dragging = true;
        const rect = tile.getBoundingClientRect();
        ghost = tile.cloneNode(true);
        ghost.style.position = "fixed";
        ghost.style.left = rect.left + "px";
        ghost.style.top = rect.top + "px";
        ghost.style.width = rect.width + "px";
        ghost.style.zIndex = "9999";
        ghost.style.pointerEvents = "none";
        ghost.style.opacity = "0.9";
        ghost.style.transform = "scale(1.08)";
        document.body.appendChild(ghost);
        tile.setPointerCapture(e.pointerId);
      });
      tile.addEventListener("pointermove", (e) => {
        if (!dragging || !ghost) return;
        ghost.style.left = (e.clientX - ghost.offsetWidth / 2) + "px";
        ghost.style.top = (e.clientY - ghost.offsetHeight / 2) + "px";
        const zr = zone.getBoundingClientRect();
        const over = e.clientX >= zr.left - 16 && e.clientX <= zr.right + 16 && e.clientY >= zr.top - 16 && e.clientY <= zr.bottom + 16;
        zone.classList.toggle("over", over);
      });
      tile.addEventListener("pointerup", (e) => {
        if (!dragging) return;
        dragging = false;
        if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
        ghost = null;
        const zr = zone.getBoundingClientRect();
        const hit = e.clientX >= zr.left - 16 && e.clientX <= zr.right + 16 && e.clientY >= zr.top - 16 && e.clientY <= zr.bottom + 16;
        zone.classList.remove("over");
        if (hit) evaluate(tile.dataset.choice, tile);
      });
    });

    zone.addEventListener("click", () => {
      if (selectedVal == null) return;
      const tile = tiles.find((t) => t.dataset.choice === selectedVal);
      const v = selectedVal;
      selectedVal = null;
      evaluate(v, tile);
    });
  }

  // ---- WIDGET 3: MAGIC BUBBLES ----
  function mountBubbles(container, q, api) {
    const bubblesHtml = q.choices.map((c) =>
      '<button type="button" class="choice-bubble font-display text-2xl font-bold text-purple-950 flex items-center justify-center px-4" data-choice="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>'
    ).join("");
    container.innerHTML =
      '<div class="space-y-4">' +
        (q.visualHtml || "") +
        '<div class="flex flex-wrap items-center justify-center gap-5 py-3">' + bubblesHtml + '</div>' +
      '</div>';

    container.querySelectorAll(".choice-bubble").forEach((b) => {
      b.addEventListener("click", () => {
        if (b.disabled) return;
        if (String(b.dataset.choice) === String(q.answer)) {
          b.classList.add("popping");
          api.playSfx("pop");
          api.pass();
        } else {
          b.disabled = true;
          b.classList.add("animate-soft-shake", "opacity-40");
          api.softWrong();
        }
      });
    });
  }

  // ---- WIDGET 4: BASE-10 BLOCK BANK (Build, Bundle 10->1, Break 1->10) ----
  function mountBase10Builder(container, q, api) {
    const target = Number(q.target);
    const show1000 = q.allow1000 || target >= 1000;
    const counts = {
      1000: (q.initial && q.initial[1000]) || 0,
      100: (q.initial && q.initial[100]) || 0,
      10: (q.initial && q.initial[10]) || 0,
      1: (q.initial && q.initial[1]) || 0
    };

    function currentTotal() {
      return counts[1000] * 1000 + counts[100] * 100 + counts[10] * 10 + counts[1];
    }

    function draw() {
      const cols = show1000 ? [1000, 100, 10, 1] : [100, 10, 1];
      const labels = { 1000: "Thousands", 100: "Hundreds", 10: "Tens", 1: "Ones" };
      const colors = {
        1000: "bg-amber-400 border-amber-700 text-amber-950",
        100: "bg-sky-400 border-sky-700 text-white",
        10: "bg-emerald-400 border-emerald-700 text-emerald-950",
        1: "bg-pink-400 border-pink-700 text-white"
      };
      let colsHtml = cols.map((u) => {
        let blocks = "";
        const showN = Math.min(counts[u], 18);
        for (let i = 0; i < showN; i++) {
          const sz = u === 1000 ? "w-10 h-10 text-[11px]" : u === 100 ? "w-8 h-8 text-[10px]" : u === 10 ? "w-3.5 h-8 text-[9px]" : "w-4 h-4 text-[9px]";
          blocks += '<span class="inline-flex items-center justify-center rounded font-bold border-2 ' + colors[u] + ' ' + sz + '">' + (u >= 100 ? u : "") + '</span>';
        }
        return '<div class="bg-white rounded-2xl border-2 border-purple-200 p-3 flex flex-col items-center gap-2">' +
          '<div class="text-xs font-extrabold uppercase tracking-wide text-purple-600">' + labels[u] + '</div>' +
          '<div class="min-h-[64px] flex flex-wrap items-end justify-center gap-1">' + (blocks || '<span class="text-xs text-purple-300">Empty</span>') + '</div>' +
          '<div class="font-display text-2xl font-bold text-purple-900">' + counts[u] + '</div>' +
          '<div class="flex gap-2">' +
            '<button type="button" class="b10-sub w-11 h-11 rounded-xl bg-rose-100 text-rose-700 font-bold text-xl border border-rose-200" data-u="' + u + '">−</button>' +
            '<button type="button" class="b10-add w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xl border border-emerald-300" data-u="' + u + '">+</button>' +
          '</div>' +
        '</div>';
      }).join("");

      const canBundle1 = counts[1] >= 10;
      const canBundle10 = counts[10] >= 10;
      const canBreak100 = counts[100] >= 1;
      const canBreak10 = counts[10] >= 1;

      container.innerHTML =
        '<div class="space-y-3">' +
          (q.visualHtml || "") +
          '<div class="grid ' + (show1000 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3") + ' gap-2.5">' + colsHtml + '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-2">' +
            (canBundle1 ? '<button type="button" id="b10-bundle-1" class="px-4 py-2 rounded-xl bg-amber-100 border-2 border-amber-400 font-bold text-amber-900 text-sm">✨ Bundle 10 Ones → 1 Ten</button>' : '') +
            (canBundle10 ? '<button type="button" id="b10-bundle-10" class="px-4 py-2 rounded-xl bg-sky-100 border-2 border-sky-400 font-bold text-sky-900 text-sm">✨ Bundle 10 Tens → 1 Hundred</button>' : '') +
            (canBreak100 ? '<button type="button" id="b10-break-100" class="px-3 py-2 rounded-xl bg-purple-50 border border-purple-300 font-bold text-purple-800 text-xs">Break 100 → 10 Tens</button>' : '') +
            (canBreak10 ? '<button type="button" id="b10-break-10" class="px-3 py-2 rounded-xl bg-purple-50 border border-purple-300 font-bold text-purple-800 text-xs">Break 10 → 10 Ones</button>' : '') +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-3 bg-purple-50 rounded-2xl p-3 border-2 border-purple-200">' +
            '<div class="font-display text-2xl font-bold text-purple-900">Your Total: <span id="b10-total" class="text-fuchsia-600">' + fmtNum(currentTotal()) + '</span></div>' +
            '<button type="button" id="b10-check" class="btn-magic px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">Check My Blocks ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".b10-add").forEach((b) => b.addEventListener("click", () => {
        const u = Number(b.dataset.u);
        if (counts[u] < 19) { counts[u]++; api.playSfx("hop"); draw(); }
      }));
      container.querySelectorAll(".b10-sub").forEach((b) => b.addEventListener("click", () => {
        const u = Number(b.dataset.u);
        if (counts[u] > 0) { counts[u]--; api.playSfx("cut"); draw(); }
      }));
      const bn1 = container.querySelector("#b10-bundle-1");
      if (bn1) bn1.addEventListener("click", () => { counts[1] -= 10; counts[10] += 1; api.playSfx("sparkle"); draw(); });
      const bn10 = container.querySelector("#b10-bundle-10");
      if (bn10) bn10.addEventListener("click", () => { counts[10] -= 10; counts[100] += 1; api.playSfx("sparkle"); draw(); });
      const br100 = container.querySelector("#b10-break-100");
      if (br100) br100.addEventListener("click", () => { counts[100] -= 1; counts[10] += 10; api.playSfx("cut"); draw(); });
      const br10 = container.querySelector("#b10-break-10");
      if (br10) br10.addEventListener("click", () => { counts[10] -= 1; counts[1] += 10; api.playSfx("cut"); draw(); });

      container.querySelector("#b10-check").addEventListener("click", () => {
        const tot = currentTotal();
        const ok = typeof q.validate === "function" ? q.validate(tot, counts) : (tot === target);
        if (ok) api.pass("Awesome building! You made " + fmtNum(tot) + "!");
        else api.softWrong("Your blocks make " + fmtNum(tot) + ". Try adjusting to reach " + (q.goalText || fmtNum(target)) + "!");
      });
    }
    draw();
  }

  // ---- WIDGET 5: DIGIT CARD FORGE ----
  function mountDigitCardForge(container, q, api) {
    const cards = q.cards.slice(); // e.g. [3, 8, 5]
    const slots = [null, null, null];
    const used = [false, false, false];
    let activeSlot = 0;

    function draw() {
      const names = ["Hundreds", "Tens", "Ones"];
      const slotsHtml = slots.map((v, i) =>
        '<button type="button" class="dcf-slot w-24 h-24 rounded-2xl border-3 flex flex-col items-center justify-center font-display ' +
        (activeSlot === i ? 'border-amber-500 bg-amber-50 ring-4 ring-amber-200' : 'border-purple-300 bg-white') + '" data-i="' + i + '">' +
          '<span class="text-[11px] font-bold text-purple-500 uppercase">' + names[i] + '</span>' +
          '<span class="text-4xl font-bold text-purple-900">' + (v == null ? "?" : v) + '</span>' +
        '</button>'
      ).join("");

      const cardsHtml = cards.map((d, i) =>
        '<button type="button" class="dcf-card w-20 h-20 rounded-2xl border-3 font-display text-3xl font-bold shadow-md ' +
        (used[i] ? 'bg-purple-100 border-purple-200 text-purple-300' : 'bg-gradient-to-b from-amber-100 to-amber-200 border-amber-400 text-amber-950') + '" data-ci="' + i + '"' + (used[i] ? ' disabled' : '') + '>' + d + '</button>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          (q.visualHtml || "") +
          '<div class="flex justify-center gap-3">' + slotsHtml + '</div>' +
          '<div class="flex justify-center gap-3">' + cardsHtml + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="dcf-clear" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold">Reset Cards</button>' +
            '<button type="button" id="dcf-check" class="btn-magic px-7 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">Check Number ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".dcf-slot").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.i);
        if (slots[idx] != null) {
          const ci = cards.findIndex((c, k) => c === slots[idx] && used[k]);
          if (ci >= 0) used[ci] = false;
          slots[idx] = null;
        }
        activeSlot = idx;
        api.playSfx("hop");
        draw();
      }));

      container.querySelectorAll(".dcf-card").forEach((b) => b.addEventListener("click", () => {
        const ci = Number(b.dataset.ci);
        if (used[ci]) return;
        let targetSlot = slots[activeSlot] == null ? activeSlot : slots.indexOf(null);
        if (targetSlot < 0) return;
        slots[targetSlot] = cards[ci];
        used[ci] = true;
        const nextEmpty = slots.indexOf(null);
        if (nextEmpty >= 0) activeSlot = nextEmpty;
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#dcf-clear").addEventListener("click", () => {
        slots.fill(null); used.fill(false); activeSlot = 0; draw();
      });

      container.querySelector("#dcf-check").addEventListener("click", () => {
        if (slots.some((s) => s == null)) {
          api.softWrong("Place all 3 digit cards in the boxes first!");
          return;
        }
        const val = slots[0] * 100 + slots[1] * 10 + slots[2];
        const ok = typeof q.validate === "function" ? q.validate(val) : (String(val) === String(q.answer));
        if (ok) api.pass("Brilliant! " + val + " fits the magic rule!");
        else api.softWrong("You built " + val + ". Try swapping the digit cards!");
      });
    }
    draw();
  }

  // ---- WIDGET 6: JUMPING FROG NUMBER LINE ----
  function mountNumberLineFrog(container, q, api) {
    let pos = q.start;
    const hops = [];
    const target = q.target;

    function draw() {
      const dist = target - pos;
      const hopsText = hops.length ? hops.map((h) => (h > 0 ? "+" + h : String(h))).join(" ") : "Tap a jump button below!";
      const pct = Math.max(4, Math.min(96, ((pos - q.minLine) / Math.max(1, q.maxLine - q.minLine)) * 100));
      const targetPct = Math.max(4, Math.min(96, ((target - q.minLine) / Math.max(1, q.maxLine - q.minLine)) * 100));
      const totalJumped = pos - q.start;

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="bg-gradient-to-b from-sky-50 to-emerald-50 rounded-3xl p-4 border-2 border-emerald-200">' +
            '<div class="flex justify-between text-sm font-bold text-emerald-800 mb-2">' +
              '<span>Start: ' + q.start + '</span>' +
              '<span>Frog is at: <strong class="text-xl text-purple-800">' + pos + '</strong></span>' +
              '<span>Goal: ' + target + ' 🎯</span>' +
            '</div>' +
            '<div class="relative h-24 my-2">' +
              '<div class="absolute left-2 right-2 top-14 h-2 bg-emerald-400 rounded-full"></div>' +
              '<div class="absolute top-12 w-5 h-5 -ml-2.5 rounded-full bg-amber-400 border-2 border-amber-700" style="left:' + targetPct + '%" title="Goal"></div>' +
              '<div class="absolute top-16 -ml-6 text-xs font-extrabold text-amber-800" style="left:' + targetPct + '%">' + target + '</div>' +
              '<div class="absolute top-1 -ml-6 text-4xl transition-all duration-200" style="left:' + pct + '%">🐸</div>' +
              '<div class="absolute top-16 -ml-5 text-xs font-extrabold text-purple-800" style="left:' + pct + '%">' + pos + '</div>' +
            '</div>' +
            '<div class="text-center text-sm font-bold text-purple-700 bg-white/80 rounded-xl py-1.5 px-3">Jumps: ' + hopsText + ' (Total: ' + (totalJumped >= 0 ? "+" : "") + totalJumped + ')</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            (q.dir >= 0
              ? '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-emerald-500 text-white text-lg" data-d="100">+100</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-teal-500 text-white text-lg" data-d="10">+10</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-sky-500 text-white text-lg" data-d="1">+1</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-rose-400 text-white text-lg" data-d="-10">-10</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-rose-400 text-white text-lg" data-d="-1">-1</button>'
              : '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-rose-500 text-white text-lg" data-d="-100">-100</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-orange-500 text-white text-lg" data-d="-10">-10</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-amber-500 text-white text-lg" data-d="-1">-1</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-emerald-400 text-white text-lg" data-d="10">+10</button>' +
                '<button type="button" class="frog-hop btn-magic px-4 py-2 bg-emerald-400 text-white text-lg" data-d="1">+1</button>') +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="frog-reset" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold">Reset Frog</button>' +
            '<button type="button" id="frog-check" class="btn-magic px-7 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xl">Landed! Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".frog-hop").forEach((b) => b.addEventListener("click", () => {
        const d = Number(b.dataset.d);
        const next = pos + d;
        if (next >= q.minLine - 50 && next <= q.maxLine + 50) {
          pos = next;
          hops.push(d);
          api.playSfx("hop");
          draw();
        }
      }));
      container.querySelector("#frog-reset").addEventListener("click", () => {
        pos = q.start; hops.length = 0; draw();
      });
      container.querySelector("#frog-check").addEventListener("click", () => {
        if (pos === target) api.pass("Ribbit! You hopped right onto " + target + "!");
        else api.softWrong("Your frog is on " + pos + ", which is " + Math.abs(dist) + " away from " + target + "!");
      });
    }
    draw();
  }

  // ---- WIDGET 7: INTERACTIVE DRAGGABLE CLOCK ----
  function mountDraggableClock(container, q, api) {
    let curH = q.startH != null ? q.startH : 12;
    let curM = q.startM != null ? q.startM : 0;

    function normTime(h, m) {
      let total = ((h % 12) * 60 + m) % 720;
      if (total < 0) total += 720;
      const nh = Math.floor(total / 60) || 12;
      const nm = total % 60;
      return { h: nh, m: nm };
    }

    function fmtT(h, m) {
      return h + ":" + String(m).padStart(2, "0");
    }

    function draw() {
      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<div id="clk-wrap" class="clock-svg inline-block p-2 rounded-full bg-purple-50 border-2 border-purple-200 cursor-pointer">' +
            renderClockSVG(curH, curM, 210) +
          '</div>' +
          '<div class="font-display text-3xl font-bold text-purple-900">' + fmtT(curH, curM) + '</div>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            '<button type="button" class="clk-step btn-magic px-4 py-2 bg-indigo-500 text-white text-base" data-dm="60">+1 hr</button>' +
            '<button type="button" class="clk-step btn-magic px-4 py-2 bg-violet-500 text-white text-base" data-dm="15">+15 min</button>' +
            '<button type="button" class="clk-step btn-magic px-4 py-2 bg-fuchsia-500 text-white text-base" data-dm="5">+5 min</button>' +
            '<button type="button" class="clk-step btn-magic px-4 py-2 bg-pink-500 text-white text-base" data-dm="1">+1 min</button>' +
            '<button type="button" class="clk-step btn-magic px-4 py-2 bg-slate-200 text-slate-800 text-base" data-dm="-5">-5 min</button>' +
          '</div>' +
          '<div><button type="button" id="clk-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">Set This Time ✓</button></div>' +
        '</div>';

      const wrap = container.querySelector("#clk-wrap");
      let dragging = false;
      function updateFromPointer(e) {
        const r = wrap.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        let deg = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI + 90;
        if (deg < 0) deg += 360;
        const step = q.minuteStep || 5;
        const newM = (Math.round(deg / (6 * step)) * step) % 60;
        if (curM >= 45 && newM <= 15) curH = (curH % 12) + 1;
        else if (curM <= 15 && newM >= 45) curH = curH === 1 ? 12 : curH - 1;
        curM = newM;
        draw();
      }
      wrap.addEventListener("pointerdown", (e) => { dragging = true; wrap.setPointerCapture(e.pointerId); updateFromPointer(e); });
      wrap.addEventListener("pointermove", (e) => { if (dragging) updateFromPointer(e); });
      wrap.addEventListener("pointerup", () => { dragging = false; });

      container.querySelectorAll(".clk-step").forEach((b) => b.addEventListener("click", () => {
        const t = normTime(curH, curM + Number(b.dataset.dm));
        curH = t.h; curM = t.m;
        api.playSfx("hop");
        draw();
      }));

      container.querySelector("#clk-check").addEventListener("click", () => {
        if ((curH % 12) === (q.targetH % 12) && curM === q.targetM) {
          api.pass("Spot on! The clock shows " + fmtT(curH, curM) + "!");
        } else {
          api.softWrong("Right now the clock shows " + fmtT(curH, curM) + ". Keep turning the hands!");
        }
      });
    }
    draw();
  }

  // ---- WIDGET 8: COLOMBIAN PESOS MARKET ----
  const COP_DENOMS = [
    { val: 50, kind: "coin", bg: "bg-slate-200 border-slate-400 text-slate-800" },
    { val: 100, kind: "coin", bg: "bg-amber-200 border-amber-500 text-amber-950" },
    { val: 200, kind: "coin", bg: "bg-slate-300 border-slate-500 text-slate-900" },
    { val: 500, kind: "coin", bg: "bg-yellow-300 border-amber-600 text-amber-950" },
    { val: 1000, kind: "coin", bg: "bg-amber-400 border-yellow-700 text-amber-950" },
    { val: 2000, kind: "bill", bg: "bg-sky-200 border-sky-500 text-sky-950" },
    { val: 5000, kind: "bill", bg: "bg-amber-200 border-orange-500 text-orange-950" },
    { val: 10000, kind: "bill", bg: "bg-rose-200 border-rose-500 text-rose-950" },
    { val: 20000, kind: "bill", bg: "bg-orange-200 border-orange-600 text-orange-950" }
  ];

  function mountColombianMoney(container, q, api) {
    const denoms = COP_DENOMS.filter((d) => !q.denoms || q.denoms.includes(d.val));
    const tray = [];
    let firstComboKey = null;

    function sumTray() { return tray.reduce((a, b) => a + b, 0); }
    function comboKey() { return tray.slice().sort((a, b) => a - b).join("+"); }

    function draw() {
      const total = sumTray();
      const trayChips = tray.length
        ? tray.map((v, idx) => '<button type="button" class="cop-rm px-3 py-1.5 rounded-xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-amber-950 text-sm" data-idx="' + idx + '">' + fmtCOP(v) + ' ✕</button>').join("")
        : '<span class="text-purple-400 font-bold text-sm">Tap coins or bills below to place them here!</span>';

      const bankHtml = denoms.map((d) =>
        d.kind === "coin"
          ? '<button type="button" class="cop-add cop-coin border-3 ' + d.bg + '" data-v="' + d.val + '"><span class="text-xs">COP</span><span class="text-sm">' + fmtCOP(d.val) + '</span></button>'
          : '<button type="button" class="cop-add cop-bill border-3 ' + d.bg + '" data-v="' + d.val + '">' + fmtCOP(d.val) + '</button>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-3">' +
          (q.visualHtml || "") +
          (q.twoWays && firstComboKey ? '<div class="text-center font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 rounded-xl py-1.5">✓ Way 1 done! Now make ' + fmtCOP(q.target) + ' a DIFFERENT way!</div>' : '') +
          '<div class="bg-white rounded-2xl border-2 border-amber-300 p-3">' +
            '<div class="flex justify-between items-center mb-2">' +
              '<span class="font-display font-bold text-amber-900">Your Payment Tray</span>' +
              '<span class="font-display text-2xl font-bold text-emerald-700">' + fmtCOP(total) + '</span>' +
            '</div>' +
            '<div class="min-h-[54px] flex flex-wrap gap-2 items-center">' + trayChips + '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-2.5">' + bankHtml + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="cop-clear" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold">Clear Tray</button>' +
            '<button type="button" id="cop-pay" class="btn-magic px-7 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">' + (q.ctaLabel || "Pay Now ✓") + '</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".cop-add").forEach((b) => b.addEventListener("click", () => {
        if (tray.length < 16) { tray.push(Number(b.dataset.v)); api.playSfx("coin"); draw(); }
      }));
      container.querySelectorAll(".cop-rm").forEach((b) => b.addEventListener("click", () => {
        tray.splice(Number(b.dataset.idx), 1); api.playSfx("cut"); draw();
      }));
      container.querySelector("#cop-clear").addEventListener("click", () => { tray.length = 0; draw(); });
      container.querySelector("#cop-pay").addEventListener("click", () => {
        const tot = sumTray();
        if (tot !== q.target) {
          api.softWrong("Your tray has " + fmtCOP(tot) + ". We need " + fmtCOP(q.target) + "!");
          return;
        }
        if (q.twoWays) {
          const k = comboKey();
          if (!firstComboKey) {
            firstComboKey = k;
            tray.length = 0;
            api.playSfx("sparkle");
            api.speak("Great! Now pay " + q.target + " pesos a different way!");
            draw();
            return;
          }
          if (k === firstComboKey) {
            api.softWrong("That's the same combination! Try using different coins or bills.");
            return;
          }
        }
        api.pass("Exact pesos! " + fmtCOP(tot) + "!");
      });
    }
    draw();
  }

  // ---- WIDGET 9: PIZZA / CAKE FRACTION CUTTER ----
  function mountPizzaCutter(container, q, api) {
    let slices = q.fixedDen || 1;
    let shaded = new Set();

    function draw() {
      let svgParts = "";
      if (slices === 1) {
        svgParts = '<circle cx="100" cy="100" r="86" fill="#fed7aa" stroke="#9a3412" stroke-width="4"/>' +
          '<text x="100" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="#9a3412">Tap Cut Below!</text>';
      } else {
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 360 / slices - 90) * Math.PI / 180;
          const a2 = ((i + 1) * 360 / slices - 90) * Math.PI / 180;
          const x1 = 100 + 86 * Math.cos(a1), y1 = 100 + 86 * Math.sin(a1);
          const x2 = 100 + 86 * Math.cos(a2), y2 = 100 + 86 * Math.sin(a2);
          const large = (360 / slices) > 180 ? 1 : 0;
          const d = "M 100 100 L " + x1.toFixed(1) + " " + y1.toFixed(1) + " A 86 86 0 " + large + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + " Z";
          const isOn = shaded.has(i);
          svgParts += '<path class="pz-slice cursor-pointer" data-i="' + i + '" d="' + d + '" fill="' + (isOn ? "#f43f5e" : "#ffedd5") + '" stroke="#9a3412" stroke-width="3.5"/>';
        }
      }

      const cutBtns = q.fixedDen ? "" :
        '<div class="flex flex-wrap justify-center gap-2">' +
          (q.cutOptions || [2, 3, 4, 6]).map((n) =>
            '<button type="button" class="pz-cut px-4 py-2 rounded-xl font-display font-bold border-2 ' + (slices === n ? 'bg-rose-500 text-white border-rose-700' : 'bg-white text-rose-800 border-rose-300') + '" data-n="' + n + '">✂️ Cut into ' + n + '</button>'
          ).join("") +
        '</div>';

      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          cutBtns +
          '<svg viewBox="0 0 200 200" width="210" height="210" class="pizza-svg mx-auto drop-shadow">' + svgParts + '</svg>' +
          '<div class="font-display text-xl font-bold text-rose-800">Selected: ' + shaded.size + ' / ' + slices + '</div>' +
          '<button type="button" id="pz-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl">Serve Slices ✓</button>' +
        '</div>';

      container.querySelectorAll(".pz-cut").forEach((b) => b.addEventListener("click", () => {
        slices = Number(b.dataset.n);
        shaded.clear();
        api.playSfx("cut");
        draw();
      }));
      container.querySelectorAll(".pz-slice").forEach((p) => p.addEventListener("click", () => {
        const i = Number(p.dataset.i);
        if (shaded.has(i)) shaded.delete(i); else shaded.add(i);
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#pz-check").addEventListener("click", () => {
        const ok = (slices === q.targetDen && shaded.size === q.targetNum) ||
          (q.acceptEquivalent && slices > 1 && shaded.size * q.targetDen === q.targetNum * slices);
        if (ok) api.pass("Delicious! You served " + shaded.size + "/" + slices + "!");
        else api.softWrong("You selected " + shaded.size + " of " + slices + " parts. We need " + q.targetNum + "/" + q.targetDen + "!");
      });
    }
    draw();
  }

  // ---- WIDGET 10: SYMMETRY MIRROR ----
  function mountSymmetryMirror(container, q, api) {
    const rows = q.pattern.length;
    const halfCols = q.pattern[0].length;
    const rightGrid = Array.from({ length: rows }, () => Array(halfCols).fill(0));
    let folded = false;

    function draw() {
      let html = '<div class="inline-grid gap-1.5 bg-white p-3 rounded-3xl border-2 border-cyan-300 shadow" style="grid-template-columns: repeat(' + (halfCols * 2 + 1) + ', minmax(38px, 46px));">';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < halfCols; c++) {
          const on = q.pattern[r][c] === 1;
          html += '<div class="sym-cell border-2 ' + (on ? 'bg-fuchsia-500 border-fuchsia-700' : 'bg-slate-50 border-slate-200') + '"></div>';
        }
        html += '<div class="flex items-center justify-center"><div class="w-1.5 h-full bg-amber-400 rounded-full"></div></div>';
        for (let c = 0; c < halfCols; c++) {
          const on = rightGrid[r][c] === 1;
          html += '<button type="button" class="sym-toggle sym-cell border-2 ' + (on ? 'bg-cyan-500 border-cyan-700' : 'bg-cyan-50/60 border-cyan-200') + '" data-r="' + r + '" data-c="' + c + '"></button>';
        }
      }
      html += '</div>';

      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<p class="text-sm font-bold text-cyan-800">Tap the right side to mirror the pink butterfly wing! 🦋</p>' +
          '<div>' + html + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="sym-clear" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold">Clear</button>' +
            '<button type="button" id="sym-check" class="btn-magic px-7 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-xl">Fold & Check 🦋</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".sym-toggle").forEach((b) => b.addEventListener("click", () => {
        const r = Number(b.dataset.r), c = Number(b.dataset.c);
        rightGrid[r][c] = rightGrid[r][c] ? 0 : 1;
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#sym-clear").addEventListener("click", () => {
        for (let r = 0; r < rows; r++) rightGrid[r].fill(0);
        draw();
      });
      container.querySelector("#sym-check").addEventListener("click", () => {
        let ok = true;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < halfCols; c++) {
            const mirrorC = halfCols - 1 - c;
            if (rightGrid[r][c] !== q.pattern[r][mirrorC]) ok = false;
          }
        }
        if (ok) api.pass("Perfect mirror symmetry! Both wings match!");
        else api.softWrong("Not quite mirrored yet! Check the distance of each square from the gold mirror line.");
      });
    }
    draw();
  }

  // ---- WIDGET 11: FLOWER ARRAY GARDEN ----
  function mountArrayGarden(container, q, api) {
    let rows = q.startRows || 2;
    let cols = q.startCols || 2;
    let rotated = false;

    function draw() {
      const total = rows * cols;
      let cells = "";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cells += '<div class="w-10 h-10 rounded-xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center text-xl">🌸</div>';
        }
      }
      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<div class="inline-grid gap-1.5 p-3 bg-white rounded-3xl border-2 border-emerald-300 shadow" style="grid-template-columns: repeat(' + cols + ', 40px);">' + cells + '</div>' +
          '<div class="font-display text-2xl font-bold text-emerald-900">' + rows + ' rows × ' + cols + ' columns = <span class="text-fuchsia-600">' + total + '</span> flowers</div>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            '<button type="button" id="ag-r-add" class="btn-magic px-4 py-2 bg-emerald-500 text-white">+ Row</button>' +
            '<button type="button" id="ag-r-sub" class="btn-magic px-4 py-2 bg-emerald-200 text-emerald-900">− Row</button>' +
            '<button type="button" id="ag-c-add" class="btn-magic px-4 py-2 bg-teal-500 text-white">+ Col</button>' +
            '<button type="button" id="ag-c-sub" class="btn-magic px-4 py-2 bg-teal-200 text-teal-900">− Col</button>' +
            '<button type="button" id="ag-rot" class="btn-magic px-4 py-2 bg-amber-400 text-amber-950">🔄 Rotate 90°</button>' +
          '</div>' +
          '<button type="button" id="ag-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">Check Garden ✓</button>' +
        '</div>';

      container.querySelector("#ag-r-add").addEventListener("click", () => { if (rows < 8) { rows++; api.playSfx("hop"); draw(); } });
      container.querySelector("#ag-r-sub").addEventListener("click", () => { if (rows > 1) { rows--; api.playSfx("cut"); draw(); } });
      container.querySelector("#ag-c-add").addEventListener("click", () => { if (cols < 8) { cols++; api.playSfx("hop"); draw(); } });
      container.querySelector("#ag-c-sub").addEventListener("click", () => { if (cols > 1) { cols--; api.playSfx("cut"); draw(); } });
      container.querySelector("#ag-rot").addEventListener("click", () => { const t = rows; rows = cols; cols = t; rotated = !rotated; api.playSfx("sparkle"); draw(); });
      container.querySelector("#ag-check").addEventListener("click", () => {
        const ok = q.anyOrientation
          ? ((rows === q.targetRows && cols === q.targetCols) || (rows === q.targetCols && cols === q.targetRows))
          : (q.targetTotal ? (rows * cols === q.targetTotal) : (rows === q.targetRows && cols === q.targetCols));
        if (ok) api.pass("Lovely garden! " + rows + " × " + cols + " = " + (rows * cols) + "!");
        else api.softWrong("Your garden has " + rows + " rows and " + cols + " columns (" + (rows * cols) + " flowers). Try again!");
      });
    }
    draw();
  }

  // ---- WIDGET 12: MEMORY MATCH (Clocks / Fractions) ----
  function mountMemoryMatch(container, q, api) {
    const cards = shuffle(q.cards.map((c, i) => Object.assign({}, c, { uid: i, matched: false })));
    let flipped = [];
    let lock = false;

    function draw() {
      const grid = cards.map((c, idx) => {
        const isUp = c.matched || flipped.includes(idx);
        return '<button type="button" class="mem-card min-h-[104px] rounded-2xl border-3 p-2 flex flex-col items-center justify-center transition-all ' +
          (c.matched ? 'bg-emerald-50 border-emerald-400' : isUp ? 'bg-white border-purple-400 shadow-md' : 'bg-gradient-to-br from-violet-500 to-fuchsia-500 border-purple-700 text-white') +
          '" data-idx="' + idx + '">' +
          (isUp ? c.faceHtml : '<span class="text-3xl">✨</span>') +
        '</button>';
      }).join("");

      container.innerHTML =
        '<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">' + grid + '</div>';

      container.querySelectorAll(".mem-card").forEach((b) => b.addEventListener("click", () => {
        if (lock) return;
        const idx = Number(b.dataset.idx);
        if (cards[idx].matched || flipped.includes(idx)) return;
        flipped.push(idx);
        api.playSfx("pop");
        draw();
        if (flipped.length === 2) {
          lock = true;
          const [a, c2] = flipped;
          if (cards[a].pairId === cards[c2].pairId) {
            cards[a].matched = true;
            cards[c2].matched = true;
            flipped = [];
            lock = false;
            api.playSfx("sparkle");
            draw();
            if (cards.every((x) => x.matched)) api.pass("Amazing memory! All pairs matched!");
          } else {
            setTimeout(() => { flipped = []; lock = false; draw(); }, 850);
          }
        }
      }));
    }
    draw();
  }

  // ---- WIDGET 13: CENTIMETER RULER / RIBBON CUTTER ----
  function mountRulerMeasure(container, q, api) {
    let cm = q.mode === "cut" ? 4 : 0;
    const maxCm = q.maxCm || 16;

    function draw() {
      const targetW = q.mode === "cut" ? cm : q.objectCm;
      let ticks = "";
      for (let i = 0; i <= maxCm; i++) {
        const x = 16 + (i / maxCm) * 288;
        ticks += '<line x1="' + x.toFixed(1) + '" y1="0" x2="' + x.toFixed(1) + '" y2="' + (i % 2 === 0 ? 18 : 12) + '" stroke="#4c1d95" stroke-width="2"/>' +
          (i % 2 === 0 ? '<text x="' + x.toFixed(1) + '" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">' + i + '</text>' : '');
      }
      const objW = (targetW / maxCm) * 288;
      const objStart = 16 + ((q.offsetCm || 0) / maxCm) * 288;

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="bg-white rounded-3xl border-2 border-lime-300 p-4 shadow-sm overflow-x-auto">' +
            '<svg viewBox="0 0 320 92" class="w-full max-w-md mx-auto">' +
              '<rect x="' + objStart.toFixed(1) + '" y="10" width="' + objW.toFixed(1) + '" height="24" rx="8" fill="' + (q.color || "#ec4899") + '" stroke="#831843" stroke-width="2"/>' +
              '<text x="' + (objStart + objW / 2).toFixed(1) + '" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">' + (q.objectLabel || "Ribbon") + '</text>' +
              '<g transform="translate(0,46)"><rect x="10" y="0" width="300" height="40" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>' + ticks + '</g>' +
            '</svg>' +
          '</div>' +
          '<div class="flex items-center justify-center gap-3">' +
            '<button type="button" id="rul-sub" class="btn-magic w-14 h-14 bg-amber-200 text-amber-950 text-2xl">−</button>' +
            '<div class="font-display text-3xl font-bold text-purple-900 min-w-[110px]">' + cm + ' cm</div>' +
            '<button type="button" id="rul-add" class="btn-magic w-14 h-14 bg-lime-400 text-lime-950 text-2xl">+</button>' +
          '</div>' +
          '<button type="button" id="rul-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-lime-600 text-white text-xl">' + (q.mode === "cut" ? "✂️ Cut Ribbon ✓" : "Check Length ✓") + '</button>' +
        '</div>';

      container.querySelector("#rul-sub").addEventListener("click", () => { if (cm > 0) { cm--; api.playSfx("cut"); draw(); } });
      container.querySelector("#rul-add").addEventListener("click", () => { if (cm < maxCm) { cm++; api.playSfx("hop"); draw(); } });
      container.querySelector("#rul-check").addEventListener("click", () => {
        if (cm === q.answerCm) api.pass("Exact measurement! " + cm + " cm!");
        else api.softWrong("You picked " + cm + " cm. Check where the ribbon starts and ends on the ruler!");
      });
    }
    draw();
  }

  // ---- WIDGET 14: SCALED PICTOGRAM BUILDER ----
  function mountPictogramBuilder(container, q, api) {
    const scale = q.scale || 10;
    const rows = q.rows.map((r) => Object.assign({}, r, { icons: 0 }));

    function draw() {
      const tableSummary = rows.map((r) => '<span class="px-3 py-1 rounded-xl bg-white border border-lime-300 font-bold text-sm">' + r.emoji + ' ' + r.label + ': <strong>' + r.target + '</strong></span>').join(" ");
      const rowsHtml = rows.map((r, i) => {
        let ic = "";
        for (let k = 0; k < r.icons; k++) ic += '<span class="text-2xl">' + r.emoji + '</span>';
        return '<div class="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl p-3 border-2 border-purple-200">' +
          '<div class="font-display font-bold text-purple-900 w-24 text-left">' + r.label + '</div>' +
          '<div class="flex-1 flex flex-wrap gap-1 min-h-[36px] items-center">' + (ic || '<span class="text-xs text-purple-300">Tap +</span>') + '</div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="text-xs font-bold text-purple-600">(' + (r.icons * scale) + ')</span>' +
            '<button type="button" class="pg-sub w-10 h-10 rounded-xl bg-rose-100 text-rose-700 font-bold text-xl" data-i="' + i + '">−</button>' +
            '<button type="button" class="pg-add w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xl" data-i="' + i + '">+</button>' +
          '</div>' +
        '</div>';
      }).join("");

      container.innerHTML =
        '<div class="space-y-3">' +
          '<div class="bg-lime-50 rounded-2xl p-3 border-2 border-lime-300 text-center">' +
            '<div class="font-display font-bold text-lime-900 mb-1">Key: Each icon = ' + scale + ' items</div>' +
            '<div class="flex flex-wrap justify-center gap-2">' + tableSummary + '</div>' +
          '</div>' +
          '<div class="space-y-2">' + rowsHtml + '</div>' +
          '<div class="text-center"><button type="button" id="pg-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">Check Pictogram ✓</button></div>' +
        '</div>';

      container.querySelectorAll(".pg-add").forEach((b) => b.addEventListener("click", () => {
        const r = rows[Number(b.dataset.i)];
        if (r.icons < 10) { r.icons++; api.playSfx("pop"); draw(); }
      }));
      container.querySelectorAll(".pg-sub").forEach((b) => b.addEventListener("click", () => {
        const r = rows[Number(b.dataset.i)];
        if (r.icons > 0) { r.icons--; api.playSfx("cut"); draw(); }
      }));
      container.querySelector("#pg-check").addEventListener("click", () => {
        const ok = rows.every((r) => r.icons * scale === r.target);
        if (ok) api.pass("Super graph builder! Every row matches the scale!");
        else api.softWrong("Remember each icon stands for " + scale + "! Check each row's total.");
      });
    }
    draw();
  }

  // ---- WIDGET 15: PEG GEOBOARD ----
  function mountGeoboard(container, q, api) {
    const pegs = []; // array of {r, c}

    function draw() {
      let lines = "";
      if (pegs.length >= 2) {
        const pts = pegs.map((p) => (30 + p.c * 40) + "," + (30 + p.r * 40)).join(" ");
        lines = '<polygon points="' + pts + '" fill="rgba(6,182,212,0.22)" stroke="#0891b2" stroke-width="5" stroke-linejoin="round"/>';
      }
      let dots = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const cx = 30 + c * 40, cy = 30 + r * 40;
          const sel = pegs.some((p) => p.r === r && p.c === c);
          dots += '<circle class="geo-peg cursor-pointer" data-r="' + r + '" data-c="' + c + '" cx="' + cx + '" cy="' + cy + '" r="' + (sel ? 11 : 8) + '" fill="' + (sel ? "#f43f5e" : "#7c3aed") + '" stroke="#fff" stroke-width="2.5"/>';
        }
      }
      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<svg viewBox="0 0 220 220" width="230" height="230" class="geoboard-svg mx-auto bg-white rounded-3xl border-3 border-cyan-300 shadow">' + lines + dots + '</svg>' +
          '<div class="font-display font-bold text-cyan-900">Corners tapped: ' + pegs.length + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="geo-clear" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold">Clear Band</button>' +
            '<button type="button" id="geo-check" class="btn-magic px-7 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-xl">Check Shape ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".geo-peg").forEach((el) => el.addEventListener("click", () => {
        const r = Number(el.dataset.r), c = Number(el.dataset.c);
        const idx = pegs.findIndex((p) => p.r === r && p.c === c);
        if (idx >= 0) pegs.splice(idx, 1);
        else if (pegs.length < 6) pegs.push({ r, c });
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#geo-clear").addEventListener("click", () => { pegs.length = 0; draw(); });
      container.querySelector("#geo-check").addEventListener("click", () => {
        const ok = typeof q.validate === "function" ? q.validate(pegs) : (pegs.length === q.targetSides);
        if (ok) api.pass("Awesome geometry! Your shape matches the rule!");
        else api.softWrong("Check how many corners and sides your shape needs!");
      });
    }
    draw();
  }

  // ---- WIDGET 16: GRID NAVIGATOR (Robot Arrows & Treasure Map) ----
  function mountGridNavigator(container, q, api) {
    let cur = { r: q.start.r, c: q.start.c };
    const moves = [];

    function draw() {
      let cells = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const isStart = r === q.start.r && c === q.start.c;
          const isCur = r === cur.r && c === cur.c;
          const isGoal = q.showGoal && r === q.goal.r && c === q.goal.c;
          const isWall = (q.walls || []).some((w) => w.r === r && w.c === c);
          cells += '<button type="button" class="nav-cell w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl ' +
            (isWall ? 'bg-slate-700 border-slate-800' : isCur ? 'bg-amber-200 border-amber-500' : isGoal ? 'bg-emerald-100 border-emerald-400' : 'bg-white border-purple-200') +
            '" data-r="' + r + '" data-c="' + c + '">' +
            (isWall ? '🪨' : isCur ? (q.avatar || '🤖') : isGoal ? '💎' : isStart ? '⭐' : '') +
          '</button>';
        }
      }

      const controls = q.tapTargetMode
        ? '<p class="text-sm font-bold text-purple-700">Tap the square where the treasure is hidden!</p>'
        : '<div class="flex justify-center gap-2">' +
            '<button type="button" class="nav-dir btn-magic w-14 h-14 bg-sky-500 text-white text-2xl" data-dr="-1" data-dc="0">⬆️</button>' +
            '<button type="button" class="nav-dir btn-magic w-14 h-14 bg-sky-500 text-white text-2xl" data-dr="1" data-dc="0">⬇️</button>' +
            '<button type="button" class="nav-dir btn-magic w-14 h-14 bg-sky-500 text-white text-2xl" data-dr="0" data-dc="-1">⬅️</button>' +
            '<button type="button" class="nav-dir btn-magic w-14 h-14 bg-sky-500 text-white text-2xl" data-dr="0" data-dc="1">➡️</button>' +
          '</div>';

      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<div class="inline-grid grid-cols-5 gap-1.5 p-3 bg-purple-50 rounded-3xl border-2 border-purple-200">' + cells + '</div>' +
          controls +
          (!q.tapTargetMode ? '<div class="flex justify-center gap-3"><button type="button" id="nav-reset" class="px-5 py-2 rounded-2xl bg-purple-100 font-bold text-purple-800">Reset</button><button type="button" id="nav-check" class="btn-magic px-7 py-2 bg-emerald-500 text-white text-lg">Check Position ✓</button></div>' : '') +
        '</div>';

      if (q.tapTargetMode) {
        container.querySelectorAll(".nav-cell").forEach((b) => b.addEventListener("click", () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          if (r === q.goal.r && c === q.goal.c) api.pass("You found the hidden treasure! 💎");
          else api.softWrong("Count each step carefully from the star ⭐!");
        }));
      } else {
        container.querySelectorAll(".nav-dir").forEach((b) => b.addEventListener("click", () => {
          const nr = cur.r + Number(b.dataset.dr);
          const nc = cur.c + Number(b.dataset.dc);
          const wall = (q.walls || []).some((w) => w.r === nr && w.c === nc);
          if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5 && !wall) {
            cur = { r: nr, c: nc };
            moves.push(cur);
            api.playSfx("hop");
            draw();
          } else {
            api.playSfx("soft");
          }
        }));
        container.querySelector("#nav-reset").addEventListener("click", () => { cur = { r: q.start.r, c: q.start.c }; draw(); });
        container.querySelector("#nav-check").addEventListener("click", () => {
          if (cur.r === q.goal.r && cur.c === q.goal.c) api.pass("Beep boop! Mission complete!");
          else api.softWrong("Keep guiding the robot toward the glowing gem 💎!");
        });
      }
    }
    draw();
  }

  // ---- WIDGET 17: EQUAL SHARING (Pets / Plates) ----
  function mountEqualShare(container, q, api) {
    const groups = Array(q.groups).fill(0);
    let remaining = q.total;

    function draw() {
      const platesHtml = groups.map((cnt, i) =>
        '<button type="button" class="eq-plate bg-white rounded-2xl border-3 border-emerald-300 p-3 flex flex-col items-center gap-1 min-w-[96px]" data-i="' + i + '">' +
          '<span class="text-2xl">' + (q.groupEmojis ? q.groupEmojis[i % q.groupEmojis.length] : "🍽️") + '</span>' +
          '<div class="flex flex-wrap justify-center gap-0.5 max-w-[90px]">' + Array(cnt).fill(q.itemEmoji || "🍓").join("") + '</div>' +
          '<span class="font-display font-bold text-lg text-emerald-900">' + cnt + '</span>' +
        '</button>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<div class="font-display text-xl font-bold text-purple-900">Left to share: <span class="text-fuchsia-600 text-2xl">' + remaining + '</span> ' + (q.itemEmoji || "🍓") + '</div>' +
          '<p class="text-xs font-bold text-purple-500">Tap any plate to place 1 treat (or tap Deal 1 to All!)</p>' +
          '<div class="flex flex-wrap justify-center gap-3">' + platesHtml + '</div>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            '<button type="button" id="eq-deal-all" class="btn-magic px-5 py-2 bg-amber-400 text-amber-950 text-base">Deal 1 to Each ✨</button>' +
            '<button type="button" id="eq-reset" class="px-5 py-2 rounded-2xl bg-purple-100 text-purple-800 font-bold">Reset</button>' +
            '<button type="button" id="eq-check" class="btn-magic px-7 py-2 bg-emerald-500 text-white text-lg">Check Fair Share ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".eq-plate").forEach((b) => b.addEventListener("click", () => {
        if (remaining > 0) { groups[Number(b.dataset.i)]++; remaining--; api.playSfx("pop"); draw(); }
      }));
      container.querySelector("#eq-deal-all").addEventListener("click", () => {
        if (remaining >= groups.length) {
          for (let i = 0; i < groups.length; i++) { groups[i]++; remaining--; }
          api.playSfx("sparkle"); draw();
        }
      });
      container.querySelector("#eq-reset").addEventListener("click", () => {
        groups.fill(0); remaining = q.total; draw();
      });
      container.querySelector("#eq-check").addEventListener("click", () => {
        const expected = q.total / q.groups;
        if (remaining === 0 && groups.every((g) => g === expected)) {
          api.pass("Fair share! Each one got " + expected + "!");
        } else {
          api.softWrong("Make sure all " + q.total + " are shared and every group has the exact same number!");
        }
      });
    }
    draw();
  }

  // ---- WIDGET 18: SWISS NUMBER BRICK WALL ----
  function mountNumberWall(container, q, api) {
    // q.wall = { top, midL, midR, botL, botM, botR, missing: "top"|"midL"|"botM"... }
    const w = q.wall;
    function brick(key, val) {
      const isMiss = key === w.missing;
      return '<div class="w-24 sm:w-28 h-14 rounded-xl border-3 flex items-center justify-center font-display text-2xl font-bold ' +
        (isMiss ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-white border-fuchsia-300 text-purple-900 shadow-sm') + '">' +
        (isMiss ? '?' : val) +
      '</div>';
    }
    const wallHtml =
      '<div class="flex flex-col items-center gap-1.5 my-2">' +
        '<div class="flex gap-1.5">' + brick("top", w.top) + '</div>' +
        '<div class="flex gap-1.5">' + brick("midL", w.midL) + brick("midR", w.midR) + '</div>' +
        '<div class="flex gap-1.5">' + brick("botL", w.botL) + brick("botM", w.botM) + brick("botR", w.botR) + '</div>' +
      '</div>';
    mountDragDrop(container, Object.assign({}, q, { visualHtml: wallHtml }), api);
  }

  // ---- WIDGET 19: BALANCE SCALE ----
  function mountBalanceScale(container, q, api) {
    const scaleHtml =
      '<div class="bg-gradient-to-b from-fuchsia-50 to-white rounded-3xl p-4 border-2 border-fuchsia-200">' +
        '<div class="flex items-center justify-center gap-4">' +
          '<div class="px-4 py-3 rounded-2xl bg-violet-100 border-2 border-violet-400 font-display text-2xl font-bold text-violet-900">' + escapeHtml(q.leftLabel) + '</div>' +
          '<div class="text-3xl font-display font-bold text-fuchsia-600">⚖️ =</div>' +
          '<div class="px-4 py-3 rounded-2xl bg-amber-100 border-2 border-amber-400 font-display text-2xl font-bold text-amber-900">' + escapeHtml(q.rightLabel) + '</div>' +
        '</div>' +
      '</div>';
    mountDragDrop(container, Object.assign({}, q, { visualHtml: scaleHtml }), api);
  }

  global.AMALIA_HELPERS = {
    randInt, pick, shuffle, fmtNum, fmtCOP, escapeHtml, makeNumericChoices,
    renderClockSVG, renderFractionPieSVG, renderBase10Mini
  };

  global.AMALIA_WIDGETS = {
    mountMagicBoard,
    mountDragDrop,
    mountBubbles,
    mountBase10Builder,
    mountDigitCardForge,
    mountNumberLineFrog,
    mountDraggableClock,
    mountColombianMoney,
    mountPizzaCutter,
    mountSymmetryMirror,
    mountArrayGarden,
    mountMemoryMatch,
    mountRulerMeasure,
    mountPictogramBuilder,
    mountGeoboard,
    mountGridNavigator,
    mountEqualShare,
    mountNumberWall,
    mountBalanceScale
  };
})(window);
