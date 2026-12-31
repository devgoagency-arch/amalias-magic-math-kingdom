/* World 7: Rainbow Bakery — Custom 20X Interactive Fraction Widgets
 * Swipe-to-cut pizza with plate serving, draggable fair-cut cake checker,
 * overlapping chocolate bar comparator, cookie tray divider, equivalence memory,
 * rectangular thirds-to-sixths cake splitter, smooth hold-to-pour juice pitcher,
 * and Chef Rainbow's Birthday Party Boss.
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const Art = global.AMALIA_ART;

  function bakeryBanner(title, rightHtml) {
    return '<div class="rounded-t-3xl overflow-hidden border-3 border-rose-400 shadow-sm">' +
      '<div class="h-3 w-full" style="background:repeating-linear-gradient(90deg,#fb7185 0 26px,#fff1f2 26px 52px,#f472b6 52px 78px,#fff1f2 78px 104px)"></div>' +
      '<div class="bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2 font-display font-bold text-2xl text-rose-950">' +
          Art.icon("cupcake", 40) +
          '<span>' + H.escapeHtml(title) + '</span>' +
        '</div>' +
        (rightHtml || "") +
      '</div>' +
    '</div>';
  }

  // Mini fraction pie SVG for memory cards & visual hints
  function miniPieSvg(num, den, color, size) {
    const s = size || 78;
    const cx = 50, cy = 50, r = 42;
    let paths = "";
    if (den === 1) {
      paths = '<circle cx="50" cy="50" r="42" fill="' + (num >= 1 ? color : '#fef3c7') + '" stroke="#92400e" stroke-width="3"/>';
    } else {
      for (let i = 0; i < den; i++) {
        const a1 = (i * 2 * Math.PI) / den - Math.PI / 2;
        const a2 = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const large = (a2 - a1) > Math.PI ? 1 : 0;
        paths += '<path d="M50,50 L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A42,42 0 ' + large + ',1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + (i < num ? color : '#fffbeb') + '" stroke="#92400e" stroke-width="2.5"/>';
      }
    }
    return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="46" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>' + paths +
    '</svg>';
  }

  // Mini fraction bar SVG for memory cards
  function miniBarSvg(num, den, color) {
    const w = 96, h = 40;
    const cellW = w / den;
    let rects = "";
    for (let i = 0; i < den; i++) {
      rects += '<rect x="' + (2 + i * cellW) + '" y="4" width="' + cellW + '" height="32" fill="' + (i < num ? color : '#fef3c7') + '" stroke="#78350f" stroke-width="2.5"/>';
    }
    return '<svg viewBox="0 0 100 40" width="94" height="38" aria-hidden="true">' + rects + '</svg>';
  }

  // =========================================================================
  // LEVEL 1: SLICE THE PIZZA (Swipe Knife + Serve Slices onto Plate)
  // =========================================================================
  function mountSwipePizza(container, q, api) {
    const { targetNum, targetDen, flavor } = q;
    let cuts = 0; // 0 -> 1 whole, 1 -> 2, 2 -> 4, 4 -> 8
    const served = new Set();
    let unfairFlash = false;
    let demoShown = false;

    function sliceCount() {
      if (cuts === 0) return 1;
      if (cuts === 1) return 2;
      if (cuts === 2) return 4;
      return 8;
    }

    function nextCut() {
      if (cuts === 0) cuts = 1;
      else if (cuts === 1) cuts = 2;
      else if (cuts === 2) cuts = 4;
      else return;
      served.clear();
      unfairFlash = false;
      api.playSfx("cut");
      draw();
    }

    function draw() {
      const slices = sliceCount();
      const cx = 125, cy = 125, r = 98;
      let sliceMarkup = "";

      if (slices === 1) {
        sliceMarkup =
          '<circle cx="125" cy="125" r="98" fill="#fde68a" stroke="#b45309" stroke-width="4"/>' +
          '<circle cx="95" cy="95" r="11" fill="#ef4444"/><circle cx="155" cy="100" r="11" fill="#ef4444"/>' +
          '<circle cx="125" cy="150" r="11" fill="#ef4444"/><circle cx="90" cy="145" r="9" fill="#22c55e"/>' +
          '<circle cx="155" cy="145" r="9" fill="#22c55e"/><circle cx="125" cy="88" r="8" fill="#22c55e"/>';
      } else {
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
          const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
          const am = (a1 + a2) / 2;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const px = cx + 56 * Math.cos(am), py = cy + 56 * Math.sin(am);
          const large = (a2 - a1) > Math.PI ? 1 : 0;
          const isServed = served.has(i);
          const ox = isServed ? Math.cos(am) * 10 : 0;
          const oy = isServed ? Math.sin(am) * 10 : 0;
          sliceMarkup +=
            '<g class="w7-slice cursor-pointer" data-i="' + i + '" transform="translate(' + ox.toFixed(1) + ',' + oy.toFixed(1) + ')">' +
              '<path d="M125,125 L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A98,98 0 ' + large + ',1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + (isServed ? '#fda4af' : '#fde68a') + '" stroke="#92400e" stroke-width="4"/>' +
              '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="9" fill="' + (isServed ? '#e11d48' : '#ef4444') + '"/>' +
            '</g>';
        }
      }

      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner(flavor || "Rainbow Pizza Oven", '<div class="px-4 py-1 rounded-2xl bg-white border-2 border-rose-400 font-display font-bold text-3xl text-rose-900">Goal: ' + targetNum + '/' + targetDen + '</div>') +
          '<div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-white rounded-3xl border-3 border-rose-200 p-3">' +
            // Swipeable Pizza
            '<div class="md:col-span-7 flex flex-col items-center gap-2">' +
              '<div id="w7-pizza-pad" class="relative select-none rounded-full p-1 ' + (unfairFlash ? 'ring-4 ring-rose-400' : '') + '" style="touch-action:none">' +
                '<svg width="250" height="250" viewBox="0 0 250 250">' +
                  '<circle cx="125" cy="125" r="110" fill="#d97706" stroke="#78350f" stroke-width="4"/>' +
                  sliceMarkup +
                '</svg>' +
              '</div>' +
              '<div class="font-display font-bold text-xl text-rose-900">' +
                (slices === 1 ? 'Swipe across the center to slice!' : slices + ' equal slices — tap ' + targetNum + ' to serve!') +
              '</div>' +
            '</div>' +
            // Serving Plate
            '<div id="w7-plate" class="md:col-span-5 rounded-3xl bg-rose-50 border-3 border-dashed border-rose-300 p-4 flex flex-col items-center justify-center gap-2 min-h-[210px]">' +
              '<div class="font-display font-bold text-xl text-rose-950">🍽️ Serving Plate</div>' +
              miniPieSvg(served.size, slices, "#fb7185", 104) +
              '<div class="px-4 py-1 rounded-2xl bg-white border-2 border-rose-400 font-display font-bold text-3xl text-purple-950">' + served.size + ' / ' + slices + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w7-cut-btn" class="min-h-[72px] px-6 rounded-2xl bg-amber-100 border-3 border-amber-500 font-display font-bold text-2xl text-amber-950">🔪 Slice Pizza</button>' +
            '<button type="button" id="w7-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ New Pizza</button>' +
            '<button type="button" id="w7-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Serve Plate ✓</button>' +
          '</div>' +
        '</div>';

      const pad = container.querySelector("#w7-pizza-pad");
      let sx = 0, sy = 0;
      pad.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
      pad.addEventListener("pointerup", (e) => {
        const dist = Math.hypot(e.clientX - sx, e.clientY - sy);
        if (dist > 50) {
          const rRect = pad.getBoundingClientRect();
          const midX = (sx + e.clientX) / 2 - rRect.left;
          const midY = (sy + e.clientY) / 2 - rRect.top;
          const offCenter = Math.hypot(midX - rRect.width / 2, midY - rRect.height / 2);
          if (offCenter > rRect.width * 0.34) {
            unfairFlash = true;
            api.playSfx("wrong");
            api.speak("Slice through the middle so every piece is equal!");
            draw();
          } else {
            nextCut();
          }
        }
      });

      container.querySelectorAll(".w7-slice").forEach((g) => g.addEventListener("click", () => {
        const idx = Number(g.dataset.i);
        if (served.has(idx)) served.delete(idx); else served.add(idx);
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#w7-cut-btn").addEventListener("click", nextCut);
      container.querySelector("#w7-reset").addEventListener("click", () => { cuts = 0; served.clear(); unfairFlash = false; draw(); });
      container.querySelector("#w7-check").addEventListener("click", () => {
        const curSlices = sliceCount();
        if (curSlices === targetDen && served.size === targetNum) {
          api.pass("Delicious! You sliced " + targetDen + " equal parts and served " + targetNum + "/" + targetDen + "!");
        } else if (curSlices !== targetDen) {
          api.softWrong("You have " + curSlices + " slice" + (curSlices > 1 ? "s" : "") + ". Slice until there are " + targetDen + " equal slices!");
        } else {
          api.softWrong("Great cuts! Now tap " + targetNum + " slice" + (targetNum > 1 ? "s" : "") + " onto the plate!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        api.showHandDemo(container.querySelector("#w7-cut-btn"), pad, { key: "w7-l1-pizza" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 2: FAIR PARTS CHECK (Overlap Pieces + Drag Knife Line to Fix Unfair Cut)
  // =========================================================================
  function mountFairCutFixer(container, q, api) {
    const { parts, startCuts, alreadyFair } = q; // cuts are percentages 0..100 for (parts - 1) lines
    let cuts = startCuts.slice();
    let comparing = false;
    let demoShown = false;

    function isFairNow() {
      const step = 100 / parts;
      return cuts.every((c, i) => Math.abs(c - step * (i + 1)) <= 4.5);
    }

    function widths() {
      const pts = [0].concat(cuts).concat([100]);
      const out = [];
      for (let i = 0; i < pts.length - 1; i++) out.push(Math.round(pts[i + 1] - pts[i]));
      return out;
    }

    function draw() {
      const wArr = widths();
      const fair = isFairNow();
      const colors = ["#fbcfe8", "#fde68a", "#bae6fd", "#bbf7d0"];

      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner("Fair Cake Inspector", '<span class="px-4 py-1 rounded-full font-display font-bold text-xl ' + (fair ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-400' : 'bg-amber-100 text-amber-900 border-2 border-amber-400') + '">' + (fair ? 'Equal Parts! ✓' : 'Check & Fix Cuts!') + '</span>') +
          '<div class="rounded-3xl bg-white border-3 border-rose-200 p-4 space-y-4">' +
            // Interactive Cake Bar with draggable cut lines
            '<div id="w7-cake-bar" class="relative h-32 rounded-3xl border-4 border-rose-700 overflow-visible select-none flex shadow-inner" style="touch-action:none">' +
              wArr.map((w, i) =>
                '<div class="h-full flex flex-col items-center justify-center font-display font-bold text-2xl text-rose-950 transition-colors ' + (i === 0 ? 'rounded-l-2xl' : '') + (i === wArr.length - 1 ? 'rounded-r-2xl' : '') + '" style="width:' + w + '%;background:' + colors[i % colors.length] + ';border-right:' + (i < wArr.length - 1 ? '3px dashed #be123c' : 'none') + '">' +
                  '<span>' + w + '%</span>' +
                '</div>'
              ).join("") +
              // Draggable knife handles
              cuts.map((c, idx) =>
                '<button type="button" class="w7-cut-handle absolute -top-5 -bottom-5 w-14 -ml-7 flex flex-col items-center justify-between cursor-ew-resize" style="left:' + c + '%;touch-action:none" data-idx="' + idx + '" aria-label="Move cut ' + (idx + 1) + '">' +
                  '<span class="w-12 h-12 rounded-full bg-rose-600 border-3 border-white shadow-md flex items-center justify-center text-white text-2xl">🔪</span>' +
                  '<span class="w-10 h-10 rounded-full bg-rose-600 border-2 border-white shadow flex items-center justify-center text-white text-lg">↔</span>' +
                '</button>'
              ).join("") +
            '</div>' +
            // Overlap comparison visual
            (comparing
              ? '<div class="rounded-2xl bg-sky-50 border-2 border-sky-300 p-3 space-y-2">' +
                  '<div class="font-display font-bold text-xl text-sky-950 text-center">Piece Size Overlap Check:</div>' +
                  '<div class="space-y-1.5">' +
                    wArr.map((w, i) => '<div class="flex items-center gap-2"><span class="font-display font-bold text-lg w-20">Piece ' + (i + 1) + '</span><div class="h-7 rounded-xl border-2 border-rose-500" style="width:' + Math.max(8, w) + '%;background:' + colors[i % colors.length] + '"></div><span class="font-display font-bold text-lg">' + w + '%</span></div>').join("") +
                  '</div>' +
                '</div>'
              : '') +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w7-overlap" class="min-h-[72px] px-6 rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-2xl text-sky-950">📏 Overlap Pieces</button>' +
            '<button type="button" id="w7-snap" class="min-h-[72px] px-6 rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-2xl text-amber-950">✨ Align Equal</button>' +
            '<button type="button" id="w7-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Confirm Fair Cake ✓</button>' +
          '</div>' +
        '</div>';

      const bar = container.querySelector("#w7-cake-bar");
      container.querySelectorAll(".w7-cut-handle").forEach((handle) => {
        const idx = Number(handle.dataset.idx);
        handle.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          try { handle.setPointerCapture(e.pointerId); } catch (_) {}
        });
        handle.addEventListener("pointermove", (e) => {
          if (!handle.hasPointerCapture || !handle.hasPointerCapture(e.pointerId)) return;
          const r = bar.getBoundingClientRect();
          const minP = idx === 0 ? 10 : cuts[idx - 1] + 10;
          const maxP = idx === cuts.length - 1 ? 90 : cuts[idx + 1] - 10;
          const pct = Math.max(minP, Math.min(maxP, ((e.clientX - r.left) / r.width) * 100));
          cuts[idx] = Math.round(pct);
          draw();
        });
      });

      container.querySelector("#w7-overlap").addEventListener("click", () => {
        comparing = !comparing;
        api.playSfx("pop");
        if (comparing) api.speak(isFairNow() ? "Every piece is the exact same size!" : "Look! The pieces are different widths. Slide the knife to make them equal!");
        draw();
      });

      container.querySelector("#w7-snap").addEventListener("click", () => {
        const step = 100 / parts;
        cuts = cuts.map((_, i) => Math.round(step * (i + 1)));
        comparing = true;
        api.playSfx("sparkle");
        api.speak("Aligned into " + parts + " equal parts!");
        draw();
      });

      container.querySelector("#w7-check").addEventListener("click", () => {
        if (isFairNow()) {
          api.pass(alreadyFair ? "Yes! All " + parts + " pieces are fair and equal!" : "Fixed! Now all " + parts + " pieces are fair and equal!");
        } else {
          comparing = true;
          draw();
          api.softWrong("The pieces are NOT equal yet! Drag the knife handle or tap Align Equal!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const h0 = container.querySelector(".w7-cut-handle");
        if (h0) api.showHandDemo(h0, container.querySelector("#w7-overlap"), { key: "w7-l2-fair" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 3: CHOCOLATE BAR COMPARE (Build Both Bars + Slide Overlap + Symbol)
  // =========================================================================
  function mountChocolateCompare(container, q, api) {
    const { a, b } = q; // a = [num, den], b = [num, den]
    let shadedA = 0, shadedB = 0;
    let overlapped = false;
    let demoShown = false;

    const valA = a[0] / a[1];
    const valB = b[0] / b[1];
    const expectedSym = Math.abs(valA - valB) < 0.001 ? "=" : valA > valB ? ">" : "<";

    function barsReady() { return shadedA === a[0] && shadedB === b[0]; }

    function draw() {
      function renderBar(label, num, den, shaded, barId, fillClass) {
        let cells = "";
        for (let i = 0; i < den; i++) {
          const on = i < shaded;
          cells += '<button type="button" class="w7-choco-cell min-h-[72px] border-2 border-amber-950 flex items-center justify-center font-display font-bold text-2xl transition-all ' +
            (on ? fillClass + ' text-white shadow-inner' : 'bg-amber-50 text-amber-300 hover:bg-amber-100') +
            '" data-bar="' + barId + '" data-i="' + i + '">' + (on ? '🍫' : '') + '</button>';
        }
        return '<div class="space-y-1.5">' +
          '<div class="flex items-center justify-between font-display font-bold text-2xl text-amber-950">' +
            '<span>' + label + ': Tap ' + num + ' of ' + den + '</span>' +
            '<span class="px-3 py-0.5 rounded-xl bg-amber-100 border border-amber-400">' + shaded + '/' + den + '</span>' +
          '</div>' +
          '<div class="grid rounded-2xl overflow-hidden border-3 border-amber-950 shadow-sm" style="grid-template-columns:repeat(' + den + ',1fr)">' + cells + '</div>' +
        '</div>';
      }

      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner("Chocolate Bar Lab", '<div class="font-display font-bold text-3xl text-amber-950">' + a[0] + '/' + a[1] + ' ? ' + b[0] + '/' + b[1] + '</div>') +
          '<div class="rounded-3xl bg-white border-3 border-amber-300 p-4 space-y-3">' +
            renderBar("Top Bar", a[0], a[1], shadedA, "A", "bg-amber-700") +
            renderBar("Bottom Bar", b[0], b[1], shadedB, "B", "bg-rose-600") +
            // Slide & Overlap Proof Zone
            (barsReady()
              ? '<div class="pt-2 space-y-3">' +
                  '<div class="flex justify-center">' +
                    '<button type="button" id="w7-overlap-bars" class="min-h-[72px] px-7 rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-2xl text-sky-950">' +
                      (overlapped ? '✓ Bars Overlapped!' : '🔍 Slide & Compare Length!') +
                    '</button>' +
                  '</div>' +
                  (overlapped
                    ? '<div class="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3 space-y-2">' +
                        '<div class="h-10 rounded-xl bg-amber-700 text-white font-display font-bold text-xl flex items-center justify-center transition-all" style="width:' + Math.round(valA * 100) + '%">' + a[0] + '/' + a[1] + '</div>' +
                        '<div class="h-10 rounded-xl bg-rose-600 text-white font-display font-bold text-xl flex items-center justify-center transition-all" style="width:' + Math.round(valB * 100) + '%">' + b[0] + '/' + b[1] + '</div>' +
                      '</div>'
                    : '') +
                  '<div class="flex flex-wrap justify-center gap-3">' +
                    '<button type="button" class="w7-sym min-h-[76px] min-w-[112px] px-6 rounded-2xl bg-purple-100 border-3 border-purple-500 font-display font-bold text-3xl text-purple-950" data-sym=">">' + a[0] + '/' + a[1] + ' &gt; ' + b[0] + '/' + b[1] + '</button>' +
                    '<button type="button" class="w7-sym min-h-[76px] min-w-[112px] px-6 rounded-2xl bg-emerald-100 border-3 border-emerald-500 font-display font-bold text-3xl text-emerald-950" data-sym="=">' + a[0] + '/' + a[1] + ' = ' + b[0] + '/' + b[1] + '</button>' +
                    '<button type="button" class="w7-sym min-h-[76px] min-w-[112px] px-6 rounded-2xl bg-sky-100 border-3 border-sky-500 font-display font-bold text-3xl text-sky-950" data-sym="<">' + a[0] + '/' + a[1] + ' &lt; ' + b[0] + '/' + b[1] + '</button>' +
                  '</div>' +
                '</div>'
              : '<div class="text-center font-display font-bold text-xl text-amber-700">Tap chocolate squares on both bars first!</div>') +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w7-choco-cell").forEach((btn) => btn.addEventListener("click", () => {
        const bar = btn.dataset.bar;
        const idx = Number(btn.dataset.i);
        if (bar === "A") shadedA = (idx + 1 === shadedA) ? idx : idx + 1;
        else shadedB = (idx + 1 === shadedB) ? idx : idx + 1;
        api.playSfx("pop");
        draw();
      }));

      const ovBtn = container.querySelector("#w7-overlap-bars");
      if (ovBtn) ovBtn.addEventListener("click", () => { overlapped = true; api.playSfx("sparkle"); draw(); });

      container.querySelectorAll(".w7-sym").forEach((btn) => btn.addEventListener("click", () => {
        if (btn.dataset.sym === expectedSym) {
          const phrase = expectedSym === "=" ? "They are EQUAL!" : expectedSym === ">" ? a[0] + "/" + a[1] + " is bigger!" : b[0] + "/" + b[1] + " is bigger!";
          api.pass("Sweet proof! " + phrase);
        } else {
          overlapped = true;
          draw();
          api.softWrong("Compare the two colored bars! Which bar is longer, or are they the exact same length?");
        }
      }));

      if (!demoShown) {
        demoShown = true;
        const c0 = container.querySelector(".w7-choco-cell");
        if (c0) api.showHandDemo(c0, c0, { key: "w7-l3-choco" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 4: FRACTION OF A TRAY (Split Cookie Tray + Pack Gift Box)
  // =========================================================================
  function mountCookieTray(container, q, api) {
    const { total, num, den } = q;
    const targetCookies = (total / den) * num;
    let divided = false;
    const boxed = new Set();
    let demoShown = false;

    function draw() {
      const perGroup = total / den;
      let trayHtml = "";
      if (!divided) {
        trayHtml = '<div class="flex flex-wrap justify-center gap-2 p-3">' +
          Array.from({ length: total }, (_, i) => '<div class="p-1">' + Art.icon("cookie", 52) + '</div>').join("") +
        '</div>';
      } else {
        trayHtml = '<div class="grid gap-2.5 p-2" style="grid-template-columns:repeat(' + den + ',minmax(0,1fr))">' +
          Array.from({ length: den }, (_, g) => {
            let items = "";
            for (let k = 0; k < perGroup; k++) {
              const cid = g * perGroup + k;
              const inBox = boxed.has(cid);
              items += '<button type="button" class="w7-ck min-h-[72px] min-w-[60px] p-1 rounded-2xl border-2 flex items-center justify-center transition-all ' +
                (inBox ? 'bg-emerald-100 border-emerald-500 scale-95 opacity-60' : 'bg-white border-amber-300 hover:scale-105') +
                '" data-cid="' + cid + '">' + Art.icon("cookie", 48) + '</button>';
            }
            return '<div class="rounded-2xl bg-amber-50 border-3 border-dashed border-amber-400 p-2 flex flex-col items-center gap-1.5">' +
              '<span class="font-display font-bold text-lg text-amber-900">Group ' + (g + 1) + '</span>' +
              '<div class="flex flex-wrap justify-center gap-1.5">' + items + '</div>' +
            '</div>';
          }).join("") +
        '</div>';
      }

      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner("Warm Cookie Tray", '<div class="font-display font-bold text-3xl text-amber-950">' + num + '/' + den + ' of ' + total + ' = ?</div>') +
          '<div class="rounded-3xl bg-white border-3 border-amber-300 p-3 space-y-3">' +
            trayHtml +
            '<div class="rounded-2xl bg-rose-50 border-3 border-dashed border-rose-400 p-3 flex flex-wrap items-center justify-between gap-3">' +
              '<div class="flex items-center gap-2 font-display font-bold text-2xl text-rose-950">' +
                Art.icon("box", 48) + '<span>Gift Box: ' + boxed.size + ' cookies</span>' +
              '</div>' +
              '<div class="font-display font-bold text-2xl text-purple-950">' +
                (divided ? num + '/' + den + ' of ' + total + ' = ' + boxed.size : 'Step 1: Divide tray into ' + den + ' equal groups!') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            (!divided
              ? '<button type="button" id="w7-divide" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-2xl">✂️ Split into ' + den + ' Equal Groups</button>'
              : '<button type="button" id="w7-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty Box</button>' +
                '<button type="button" id="w7-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Gift Box ✓</button>') +
          '</div>' +
        '</div>';

      const divBtn = container.querySelector("#w7-divide");
      if (divBtn) {
        divBtn.addEventListener("click", () => {
          divided = true;
          api.playSfx("cut");
          api.speak("Each group has " + perGroup + " cookies! Now tap " + num + " group" + (num > 1 ? "s" : "") + " into the gift box!");
          draw();
        });
        if (!demoShown) {
          demoShown = true;
          api.showHandDemo(divBtn, divBtn, { key: "w7-l4-tray" });
        }
      }

      container.querySelectorAll(".w7-ck").forEach((b) => b.addEventListener("click", () => {
        const cid = Number(b.dataset.cid);
        if (boxed.has(cid)) boxed.delete(cid); else boxed.add(cid);
        api.playSfx("pop");
        draw();
      }));

      const clr = container.querySelector("#w7-clear");
      if (clr) clr.addEventListener("click", () => { boxed.clear(); draw(); });

      const chk = container.querySelector("#w7-check");
      if (chk) {
        chk.addEventListener("click", () => {
          if (boxed.size === targetCookies) {
            api.pass("Yum! " + num + "/" + den + " of " + total + " cookies is " + targetCookies + "!");
          } else {
            api.softWrong("You packed " + boxed.size + " cookies. Take all cookies from " + num + " of the " + den + " equal groups!");
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 5: FRACTION EQUIVALENCE MEMORY (Illustrated Pies & Bars)
  // =========================================================================
  function mountFractionMemory(container, q, api) {
    // q.pairs = [{ id, labelA, numA, denA, kindA, labelB, numB, denB, kindB, color }]
    const cards = [];
    q.pairs.forEach((p, idx) => {
      cards.push({ uid: idx + "a", pairId: p.id, label: p.labelA, num: p.numA, den: p.denA, kind: p.kindA, color: p.color });
      cards.push({ uid: idx + "b", pairId: p.id, label: p.labelB, num: p.numB, den: p.denB, kind: p.kindB, color: p.color });
    });
    // Deterministic-ish shuffle
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = cards[i]; cards[i] = cards[j]; cards[j] = tmp;
    }

    const matched = new Set();
    let open = [];
    let locked = false;
    let demoShown = false;

    function draw() {
      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner("Equivalence Memory", '<div class="font-display font-bold text-2xl text-rose-900">Matched: ' + (matched.size / 2) + ' / ' + q.pairs.length + '</div>') +
          '<div class="grid grid-cols-3 sm:grid-cols-4 gap-3 bg-white rounded-3xl border-3 border-rose-200 p-4">' +
            cards.map((c, idx) => {
              const isOpen = open.includes(idx) || matched.has(idx);
              const isM = matched.has(idx);
              return '<button type="button" class="w7-mem min-h-[126px] rounded-3xl border-3 p-2 flex flex-col items-center justify-center gap-1 shadow-sm transition-all ' +
                (isM ? 'bg-emerald-50 border-emerald-400' : isOpen ? 'bg-amber-50 border-rose-400 scale-[1.02]' : 'bg-gradient-to-br from-rose-400 to-fuchsia-500 border-rose-600 text-white hover:scale-105') +
                '" data-idx="' + idx + '"' + (isM ? ' disabled' : '') + '>' +
                (isOpen
                  ? (c.kind === "pie" ? miniPieSvg(c.num, c.den, c.color, 72) : miniBarSvg(c.num, c.den, c.color)) +
                    '<span class="font-display font-bold text-2xl text-purple-950">' + H.escapeHtml(c.label) + '</span>'
                  : '<span class="text-4xl">🧁</span><span class="font-display font-bold text-lg">Tap!</span>') +
              '</button>';
            }).join("") +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w7-mem").forEach((b) => b.addEventListener("click", () => {
        if (locked) return;
        const idx = Number(b.dataset.idx);
        if (open.includes(idx) || matched.has(idx)) return;
        open.push(idx);
        api.playSfx("pop");
        draw();

        if (open.length === 2) {
          const [i1, i2] = open;
          if (cards[i1].pairId === cards[i2].pairId) {
            matched.add(i1); matched.add(i2);
            open = [];
            api.playSfx("sparkle");
            api.speak(cards[i1].label + " equals " + cards[i2].label + "!");
            draw();
            if (matched.size === cards.length) {
              setTimeout(() => api.pass("Memory master! You matched every equivalent fraction!"), 280);
            }
          } else {
            locked = true;
            api.playSfx("wrong");
            setTimeout(() => { open = []; locked = false; draw(); }, 750);
          }
        }
      }));

      if (!demoShown) {
        demoShown = true;
        const c0 = container.querySelector(".w7-mem");
        if (c0) api.showHandDemo(c0, c0, { key: "w7-l5-mem" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 6: THIRDS & SIXTHS (Rectangular Rainbow Sheet Cake Splitter)
  // =========================================================================
  function mountThirdsSixthsCake(container, q, api) {
    const { targetNum, targetDen } = q; // den is 3 or 6
    let hasThirds = false;
    let hasSixths = false;
    const frosted = new Set();
    let demoShown = false;

    function totalPieces() { return hasSixths ? 6 : hasThirds ? 3 : 1; }

    function draw() {
      const pieces = totalPieces();
      const cols = hasThirds ? 3 : 1;
      const rows = hasSixths ? 2 : 1;

      container.innerHTML =
        '<div class="space-y-2.5">' +
          bakeryBanner("Rainbow Berry Sheet Cake", '<div class="px-4 py-1 rounded-2xl bg-white border-2 border-purple-400 font-display font-bold text-3xl text-purple-950">Make ' + targetNum + '/' + targetDen + '</div>') +
          '<div class="rounded-3xl bg-white border-3 border-purple-200 p-4 space-y-3">' +
            '<div id="w7-sheet-cake" class="mx-auto max-w-lg rounded-3xl border-4 border-amber-800 bg-amber-100 p-2 shadow-inner select-none" style="touch-action:none">' +
              '<div class="grid gap-1.5" style="grid-template-columns:repeat(' + cols + ',1fr);grid-template-rows:repeat(' + rows + ',1fr)">' +
                Array.from({ length: pieces }, (_, i) => {
                  const on = frosted.has(i);
                  return '<button type="button" class="w7-cake-piece min-h-[96px] rounded-2xl border-3 flex flex-col items-center justify-center font-display font-bold text-2xl transition-all ' +
                    (on ? 'bg-gradient-to-br from-fuchsia-400 to-rose-400 text-white border-rose-700 scale-[0.98]' : 'bg-gradient-to-br from-amber-50 to-rose-50 text-rose-900 border-amber-400 hover:bg-rose-100') +
                    '" data-i="' + i + '">' +
                    (on ? Art.icon("strawberry", 40) : '<span class="text-2xl">🍰</span>') +
                    '<span>1/' + pieces + '</span>' +
                  '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="text-center font-display font-bold text-3xl text-purple-950">' +
              'Frosted: ' + frosted.size + ' / ' + pieces +
              (hasSixths && frosted.size % 2 === 0 && frosted.size > 0 ? '  (= ' + (frosted.size / 2) + '/3!)' : '') +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            (!hasThirds
              ? '<button type="button" id="w7-cut3" class="min-h-[72px] px-7 rounded-2xl bg-amber-100 border-3 border-amber-500 font-display font-bold text-2xl text-amber-950">🔪 Cut into 3 Thirds</button>'
              : (!hasSixths
                  ? '<button type="button" id="w7-cut6" class="min-h-[72px] px-7 rounded-2xl bg-fuchsia-100 border-3 border-fuchsia-500 font-display font-bold text-2xl text-fuchsia-950">🔪 Split Each Third → 6ths</button>'
                  : '')) +
            '<button type="button" id="w7-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" id="w7-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Serve Cake ✓</button>' +
          '</div>' +
        '</div>';

      const cakePad = container.querySelector("#w7-sheet-cake");
      let sx = 0, sy = 0;
      cakePad.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
      cakePad.addEventListener("pointerup", (e) => {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 55) {
          if (!hasThirds) { hasThirds = true; frosted.clear(); api.playSfx("cut"); draw(); }
          else if (!hasSixths) { hasSixths = true; frosted.clear(); api.playSfx("cut"); draw(); }
        }
      });

      const b3 = container.querySelector("#w7-cut3");
      if (b3) b3.addEventListener("click", () => { hasThirds = true; frosted.clear(); api.playSfx("cut"); draw(); });
      const b6 = container.querySelector("#w7-cut6");
      if (b6) b6.addEventListener("click", () => { hasSixths = true; frosted.clear(); api.playSfx("cut"); draw(); });

      container.querySelectorAll(".w7-cake-piece").forEach((b) => b.addEventListener("click", () => {
        if (!hasThirds) { api.speak("First cut the cake into three equal thirds!"); return; }
        const idx = Number(b.dataset.i);
        if (frosted.has(idx)) frosted.delete(idx); else frosted.add(idx);
        api.playSfx("pop");
        draw();
      }));

      container.querySelector("#w7-reset").addEventListener("click", () => { hasThirds = false; hasSixths = false; frosted.clear(); draw(); });
      container.querySelector("#w7-check").addEventListener("click", () => {
        const curDen = totalPieces();
        if (curDen === targetDen && frosted.size === targetNum) {
          api.pass("Rainbow perfection! You made " + targetNum + "/" + targetDen + " of the sheet cake!");
        } else if (curDen !== targetDen) {
          api.softWrong("Cut the cake into " + targetDen + " equal pieces first!");
        } else {
          api.softWrong("You frosted " + frosted.size + "/" + curDen + ". Frost " + targetNum + " pieces!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        if (b3) api.showHandDemo(b3, cakePad, { key: "w7-l6-thirds" });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 7: MAGIC JUICE PITCHERS (Bug-free Smooth Hold-to-Pour + Fraction Marks)
  // =========================================================================
  function mountSmoothJuicePitcher(container, q, api) {
    const { targetMl, targetLabel, flavorName, liquidGradient } = q;
    const maxMl = 1000;
    let level = q.startMl || 0;
    let timer = null;

    container.innerHTML =
      '<div class="space-y-2.5">' +
        bakeryBanner(flavorName || "Magic Berry Juice", '<div class="px-4 py-1 rounded-2xl bg-white border-2 border-sky-400 font-display font-bold text-3xl text-sky-950">Pour ' + H.escapeHtml(targetLabel) + '</div>') +
        '<div class="rounded-3xl bg-white border-3 border-sky-200 p-4 flex flex-col sm:flex-row items-center justify-around gap-4">' +
          // Graduated 1 L Pitcher
          '<div class="flex items-center gap-4">' +
            '<div class="flex flex-col justify-between h-56 font-display font-bold text-xl text-sky-900 text-right">' +
              '<span>1 L (1000 mL)</span>' +
              '<span>3/4 L (750 mL)</span>' +
              '<span>1/2 L (500 mL)</span>' +
              '<span>1/4 L (250 mL)</span>' +
              '<span>0 L</span>' +
            '</div>' +
            '<div class="relative w-44 h-56 rounded-b-3xl border-4 border-sky-600 bg-sky-50 overflow-hidden shadow-inner">' +
              '<div id="w7-liq" class="absolute bottom-0 left-0 right-0 transition-all duration-150" style="height:' + Math.round((level / maxMl) * 100) + '%;background:' + (liquidGradient || 'linear-gradient(to top,#e11d48,#fb7185)') + '"></div>' +
              // Tick lines at 1/4, 1/2, 3/4
              '<div style="position:absolute;bottom:25%;left:0;right:0;border-top:2px dashed rgba(3,105,161,0.55)"></div>' +
              '<div style="position:absolute;bottom:50%;left:0;right:0;border-top:3px dashed rgba(3,105,161,0.75)"></div>' +
              '<div style="position:absolute;bottom:75%;left:0;right:0;border-top:2px dashed rgba(3,105,161,0.55)"></div>' +
              '<div id="w7-ml-readout" class="absolute inset-0 flex items-center justify-center font-display font-bold text-3xl text-purple-950 drop-shadow">' + level + ' mL</div>' +
            '</div>' +
          '</div>' +
          // Controls
          '<div class="flex flex-col gap-3 w-full sm:w-auto">' +
            '<button type="button" id="w7-hold-pour" class="min-h-[80px] px-8 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-display font-bold text-2xl shadow-md select-none" style="touch-action:none">🫗 Hold to Pour</button>' +
            '<button type="button" id="w7-cup-pour" class="min-h-[72px] px-6 rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-2xl text-sky-950">+ 1/4 L Cup (250 mL)</button>' +
            '<div class="flex gap-2">' +
              '<button type="button" id="w7-empty" class="flex-1 min-h-[72px] px-4 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty</button>' +
              '<button type="button" id="w7-check" class="flex-1 btn-magic min-h-[72px] px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const liqEl = container.querySelector("#w7-liq");
    const readout = container.querySelector("#w7-ml-readout");
    const holdBtn = container.querySelector("#w7-hold-pour");

    function updateVisual() {
      liqEl.style.height = Math.min(100, Math.round((level / maxMl) * 100)) + "%";
      readout.textContent = level + " mL";
    }
    function stopPour() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function stepAdd(amount) {
      if (level < maxMl) {
        level = Math.min(maxMl, level + amount);
        api.playSfx("pour");
        updateVisual();
      } else {
        stopPour();
      }
    }

    holdBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      stepAdd(50);
      stopPour();
      timer = setInterval(() => stepAdd(50), 210);
    });
    holdBtn.addEventListener("pointerup", stopPour);
    holdBtn.addEventListener("pointerleave", stopPour);
    holdBtn.addEventListener("pointercancel", stopPour);

    container.querySelector("#w7-cup-pour").addEventListener("click", () => { stopPour(); stepAdd(250); });
    container.querySelector("#w7-empty").addEventListener("click", () => { stopPour(); level = q.startMl || 0; api.playSfx("pop"); updateVisual(); });
    container.querySelector("#w7-check").addEventListener("click", () => {
      stopPour();
      if (level === targetMl) {
        api.pass("Perfect pour! " + targetLabel + " (" + targetMl + " mL)!");
      } else {
        api.softWrong("You poured " + level + " mL. Try reaching " + targetLabel + " (" + targetMl + " mL)!");
      }
    });

    api.showHandDemo(holdBtn, liqEl, { key: "w7-l7-pour" });
  }

  // =========================================================================
  // LEVEL 8: BOSS — CHEF RAINBOW'S BIRTHDAY CAKE PARTY (Mixed Party Rounds)
  // =========================================================================
  function mountBirthdayBoss(container, q, api) {
    const wrap = document.createElement("div");
    wrap.className = "space-y-2.5";
    wrap.innerHTML =
      '<div class="flex flex-wrap items-center justify-center gap-2">' +
        '<div class="px-4 py-1 rounded-full bg-rose-100 border-2 border-rose-400 font-display font-bold text-lg text-rose-950 flex items-center gap-2">' +
          Art.icon(q.guestIcon || "unicorn", 32) +
          '<span>Party Round ' + q.roundNum + ' / 6 · ' + H.escapeHtml(q.partyTag) + '</span>' +
        '</div>' +
      '</div>' +
      '<div id="w7-boss-inner"></div>';
    container.innerHTML = "";
    container.appendChild(wrap);
    const inner = wrap.querySelector("#w7-boss-inner");

    if (q.bossMode === "pizza") mountSwipePizza(inner, q, api);
    else if (q.bossMode === "fair") mountFairCutFixer(inner, q, api);
    else if (q.bossMode === "choco") mountChocolateCompare(inner, q, api);
    else if (q.bossMode === "tray") mountCookieTray(inner, q, api);
    else if (q.bossMode === "thirds") mountThirdsSixthsCake(inner, q, api);
    else mountSmoothJuicePitcher(inner, q, api);
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w7 = {
    mountSwipePizza,
    mountFairCutFixer,
    mountChocolateCompare,
    mountCookieTray,
    mountFractionMemory,
    mountThirdsSixthsCake,
    mountSmoothJuicePitcher,
    mountBirthdayBoss
  };
})(window);
