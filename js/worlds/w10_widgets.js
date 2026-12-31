/* World 10: Measure & Graph — Custom 20X Tactile Widgets (Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // =========================================================================
  // LEVEL 1: RIBBON COMPARE (Align staggered ribbons + measure difference strip)
  // =========================================================================
  function mountRibbonCompare(stage, q, api) {
    const lenA = q.lenA; // cm
    const lenB = q.lenB; // cm
    const longer = Math.max(lenA, lenB);
    const shorter = Math.min(lenA, lenB);
    const diff = longer - shorter;
    const unitPx = 26;
    let offsetB = q.initOffsetPx || 88;
    let aligned = false;
    let demoShown = false;

    function draw() {
      const wA = lenA * unitPx;
      const wB = lenB * unitPx;
      const diffLeft = shorter * unitPx;
      const diffW = diff * unitPx;

      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-emerald-50 to-lime-50 border-3 border-emerald-400 p-4 shadow-sm overflow-x-auto">' +
            '<div class="flex items-center justify-between mb-3">' +
              '<div class="flex items-center gap-2">' + Art.icon("star", 34) +
                '<span class="font-display font-bold text-2xl text-emerald-950">' +
                  (aligned ? "Aligned! Count the golden difference!" : "Line up both ribbons on the start line!") +
                '</span>' +
              '</div>' +
            '</div>' +

            '<div class="relative min-w-[460px] py-4 pl-6 pr-4 bg-white/85 rounded-2xl border-2 border-emerald-200 space-y-4">' +
              // Start line
              '<div class="absolute top-2 bottom-2 left-6 w-1 bg-emerald-600 rounded-full"></div>' +
              // Ribbon A
              '<div class="relative h-14 flex items-center">' +
                '<div style="width:' + wA + 'px;height:48px;border-radius:14px;background:linear-gradient(90deg,#ec4899,#f472b6);border:3px solid #9d174d;display:flex;align-items:center;justify-content:space-between;padding:0 12px;color:#fff;font-weight:800;font-size:18px;white-space:nowrap;box-shadow:0 3px 0 rgba(0,0,0,0.12)">' +
                  '<span>🎀 ' + H.escapeHtml(q.nameA) + '</span>' +
                  (aligned ? '<span>' + lenA + ' cm</span>' : '') +
                '</div>' +
              '</div>' +

              // Ribbon B (draggable left/right until aligned)
              '<div class="relative h-14 flex items-center">' +
                '<div id="w10-ribbon-b" style="margin-left:' + (aligned ? 0 : offsetB) + 'px;width:' + wB + 'px;height:48px;border-radius:14px;background:linear-gradient(90deg,#0284c7,#38bdf8);border:3px solid #075985;display:flex;align-items:center;justify-content:space-between;padding:0 12px;color:#fff;font-weight:800;font-size:18px;white-space:nowrap;cursor:grab;touch-action:none;transition:margin-left 0.25s ease;box-shadow:0 3px 0 rgba(0,0,0,0.12)">' +
                  '<span>🎀 ' + H.escapeHtml(q.nameB) + '</span>' +
                  (aligned ? '<span>' + lenB + ' cm</span>' : '') +
                '</div>' +
              '</div>' +

              // Golden Difference Strip (appears once aligned!)
              (aligned ? (
                '<div class="relative h-12 flex items-center">' +
                  '<div style="margin-left:' + diffLeft + 'px;width:' + diffW + 'px;height:42px;border-radius:10px;background:linear-gradient(90deg,#fbbf24,#f59e0b);border:3px solid #92400e;display:flex;align-items:center;justify-content:center;color:#451a03;font-weight:800;font-size:20px;overflow:hidden">' +
                    Array.from({ length: diff }).map((_, k) =>
                      '<span style="flex:1;height:100%;border-right:' + (k < diff - 1 ? '2px dashed #92400e' : 'none') + ';display:flex;align-items:center;justify-content:center;font-size:16px">' + (diff <= 10 ? (k + 1) : '') + '</span>'
                    ).join("") +
                  '</div>' +
                '</div>'
              ) : '') +
            '</div>' +
          '</div>' +

          (!aligned ? (
            '<div class="text-center">' +
              '<button type="button" id="w10-align-btn" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">⇤ Align Left Edges!</button>' +
            '</div>'
          ) : (
            '<div class="rounded-3xl bg-white border-3 border-emerald-300 p-4 text-center space-y-2">' +
              '<div class="font-display font-bold text-2xl text-emerald-950">How many cm longer is the longer ribbon?</div>' +
              '<div id="w10-rib-np"></div>' +
            '</div>'
          )) +
        '</div>';

      if (!aligned) {
        const rb = stage.querySelector("#w10-ribbon-b");
        let startX = 0, baseOff = offsetB;
        rb.addEventListener("pointerdown", (e) => { startX = e.clientX; baseOff = offsetB; rb.setPointerCapture(e.pointerId); });
        rb.addEventListener("pointermove", (e) => {
          if (!rb.hasPointerCapture(e.pointerId)) return;
          offsetB = Math.max(0, Math.min(180, baseOff + (e.clientX - startX)));
          rb.style.marginLeft = offsetB + "px";
          if (offsetB <= 14) {
            aligned = true;
            api.playSfx("snap");
            api.speak("Aligned! Now count the golden difference strip!");
            draw();
          }
        });
        stage.querySelector("#w10-align-btn").addEventListener("click", () => {
          aligned = true;
          api.playSfx("snap");
          api.speak("Aligned! Now find how many centimeters longer!");
          draw();
        });
        if (!demoShown) {
          demoShown = true;
          const btn = stage.querySelector("#w10-align-btn");
          if (btn) setTimeout(() => api.showHandDemo(btn, btn, { demoKey: "w10-l1-ribbon" }), 350);
        }
      } else {
        W.mountInlineNumPad(stage.querySelector("#w10-rib-np"), {
          suffix: " cm",
          cta: "Check Difference ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type how many centimeters longer the ribbon is!"),
          onSubmit: (v) => {
            if (Number(v) === diff) {
              api.pass("Spot on! " + longer + " − " + shorter + " = " + diff + " cm longer!");
            } else {
              api.softWrong("Subtract the shorter ribbon (" + shorter + ") from the longer ribbon (" + longer + ")!");
            }
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 2: GUESS THEN MEASURE (Estimate first, then lay paperclips 1 by 1!)
  // =========================================================================
  function mountGuessAndClipMeasure(stage, q, api) {
    const targetClips = q.targetClips;
    const clipPx = 46;
    let guess = Math.max(2, targetClips - 2);
    let phase = "guess"; // "guess" | "measure"
    let placedClips = 0;
    let demoShown = false;

    function clipSvg() {
      return '<svg width="' + clipPx + '" height="28" viewBox="0 0 46 28" class="shrink-0">' +
        '<rect x="3" y="5" width="40" height="18" rx="9" fill="none" stroke="#475569" stroke-width="4"/>' +
        '<rect x="11" y="9" width="24" height="10" rx="5" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      '</svg>';
    }

    function objectBarSvg(widthPx) {
      return '<svg width="' + (widthPx + 24) + '" height="54" viewBox="0 0 ' + (widthPx + 24) + ' 54" class="max-w-full">' +
        '<rect x="4" y="10" width="' + widthPx + '" height="34" rx="14" fill="url(#g-wand)" stroke="#581c87" stroke-width="3"/>' +
        '<defs><linearGradient id="g-wand" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>' +
        '<circle cx="' + (widthPx - 12) + '" cy="27" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>' +
      '</svg>';
    }

    function draw() {
      const objWidth = targetClips * clipPx;
      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-amber-50 to-emerald-50 border-3 border-emerald-400 p-4 shadow-sm overflow-x-auto">' +
            '<div class="flex items-center justify-between mb-3">' +
              '<div class="flex items-center gap-2">' + Art.icon(q.iconName || "pencil", 40) +
                '<span class="font-display font-bold text-2xl text-emerald-950">' + H.escapeHtml(q.objectLabel) + '</span>' +
              '</div>' +
              (phase === "measure" ? '<span class="px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-950">Your Guess: ' + guess + '</span>' : '') +
            '</div>' +

            '<div class="bg-white/85 rounded-2xl border-2 border-emerald-200 p-4 space-y-3 min-w-[380px]">' +
              '<div class="flex items-center">' + objectBarSvg(objWidth) + '</div>' +
              '<div class="flex items-center min-h-[40px] pl-1">' +
                (placedClips === 0
                  ? '<span class="font-display font-bold text-xl text-emerald-700/70">' + (phase === "guess" ? "First lock your estimate below!" : "Tap +1 Clip to lay clips end-to-end!") + '</span>'
                  : Array.from({ length: placedClips }).map(() => clipSvg()).join("")) +
              '</div>' +
            '</div>' +
          '</div>' +

          (phase === "guess" ? (
            '<div class="rounded-3xl bg-white border-3 border-amber-400 p-4 text-center space-y-3">' +
              '<div class="font-display font-bold text-2xl text-amber-950">Step 1: Estimate how many clips long!</div>' +
              '<div class="flex items-center justify-center gap-4">' +
                '<button type="button" id="w10-est-minus" class="min-w-[76px] min-h-[76px] rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-4xl text-amber-950">−</button>' +
                '<div class="min-w-[140px] py-3 px-5 rounded-2xl bg-amber-50 border-3 border-amber-300 font-display font-bold text-3xl text-amber-950">' + guess + ' clips</div>' +
                '<button type="button" id="w10-est-plus" class="min-w-[76px] min-h-[76px] rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-4xl text-amber-950">+</button>' +
              '</div>' +
              '<button type="button" id="w10-est-lock" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-2xl">Lock My Guess! 🎯</button>' +
            '</div>'
          ) : (
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              '<button type="button" id="w10-add-clip" class="min-h-[74px] px-6 rounded-2xl bg-sky-500 text-white font-display font-bold text-2xl shadow-md active:scale-95">📎 +1 Clip (' + placedClips + ')</button>' +
              '<button type="button" id="w10-rem-clip" class="min-h-[74px] px-5 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-2xl text-slate-800">−1</button>' +
              '<button type="button" id="w10-clip-check" class="btn-magic min-h-[74px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Measure ✓</button>' +
            '</div>'
          )) +
        '</div>';

      if (phase === "guess") {
        stage.querySelector("#w10-est-minus").addEventListener("click", () => { guess = Math.max(1, guess - 1); api.playSfx("pop"); draw(); });
        stage.querySelector("#w10-est-plus").addEventListener("click", () => { guess = Math.min(12, guess + 1); api.playSfx("pop"); draw(); });
        stage.querySelector("#w10-est-lock").addEventListener("click", () => {
          phase = "measure";
          api.playSfx("hop");
          api.speak("Nice estimate! Now lay paperclips one by one to check!");
          draw();
        });
        if (!demoShown) {
          demoShown = true;
          const b = stage.querySelector("#w10-est-lock");
          if (b) setTimeout(() => api.showHandDemo(b, b, { demoKey: "w10-l2-clip" }), 350);
        }
      } else {
        stage.querySelector("#w10-add-clip").addEventListener("click", () => {
          if (placedClips < 12) { placedClips++; api.playSfx("snap"); draw(); }
        });
        stage.querySelector("#w10-rem-clip").addEventListener("click", () => {
          if (placedClips > 0) { placedClips--; api.playSfx("pop"); draw(); }
        });
        stage.querySelector("#w10-clip-check").addEventListener("click", () => {
          if (placedClips === targetClips) {
            const close = Math.abs(guess - targetClips) <= 1 ? " Super close estimate!" : "";
            api.pass("Exact! It is " + targetClips + " clips long!" + close);
          } else {
            api.softWrong("You placed " + placedClips + " clips. Match the exact end of the " + q.objectLabel.toLowerCase() + "!");
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 3: CENTIMETER RULER (mountDraggableRuler + Ribbon Cut rounds!)
  // =========================================================================
  function mountRulerAndCut(stage, q, api) {
    if (q.mode === "cut") {
      const targetCm = q.targetCm;
      const pxPerCm = 38;
      let rulerX = 16;
      let cutCm = 1;
      let demoShown = false;

      function drawCut() {
        let ticks = "";
        for (let cm = 0; cm <= 14; cm++) {
          const x = cm * pxPerCm + 12;
          ticks += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="24" stroke="#78350f" stroke-width="3"/>' +
            '<text x="' + x + '" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif">' + cm + '</text>';
        }
        const ribLeft = 56;
        const cutPx = ribLeft + cutCm * pxPerCm;

        stage.innerHTML =
          '<div class="space-y-4">' +
            '<div class="relative h-56 rounded-3xl bg-emerald-50 border-3 border-emerald-400 overflow-hidden p-4 select-none" style="touch-action:none">' +
              '<div style="position:absolute;top:24px;left:' + ribLeft + 'px;width:' + (13 * pxPerCm) + 'px;height:44px;border-radius:12px;background:linear-gradient(90deg,#f43f5e,#ec4899);border:3px solid #9f1239;display:flex;align-items:center;padding-left:14px;color:#fff;font-weight:800;font-size:20px">🎀 Cut ' + targetCm + ' cm</div>' +
              '<div style="position:absolute;top:14px;left:' + (cutPx - 2) + 'px;width:4px;height:66px;background:#fbbf24;border-radius:2px"></div>' +
              '<div style="position:absolute;top:76px;left:' + (cutPx - 22) + 'px;font-size:28px;font-weight:800">✂️</div>' +
              '<div id="w10-cut-ruler" style="position:absolute;top:116px;left:' + rulerX + 'px;cursor:grab;touch-action:none">' +
                '<svg width="' + (14 * pxPerCm + 32) + '" height="62" class="rounded-xl shadow-md">' +
                  '<rect x="0" y="0" width="' + (14 * pxPerCm + 32) + '" height="62" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="3"/>' +
                  ticks +
                '</svg>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              '<button type="button" id="w10-align-0" class="min-h-[72px] px-5 rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-xl text-amber-950">⇤ Align 0</button>' +
              '<button type="button" id="w10-cut-left" class="min-w-[76px] min-h-[72px] rounded-2xl bg-rose-100 border-3 border-rose-400 font-display font-bold text-2xl text-rose-950">✂️ −1</button>' +
              '<span class="px-4 py-3 rounded-2xl bg-white border-3 border-emerald-300 font-display font-bold text-2xl text-emerald-950">' + cutCm + ' cm</span>' +
              '<button type="button" id="w10-cut-right" class="min-w-[76px] min-h-[72px] rounded-2xl bg-rose-100 border-3 border-rose-400 font-display font-bold text-2xl text-rose-950">✂️ +1</button>' +
              '<button type="button" id="w10-cut-go" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Cut Ribbon! ✂️</button>' +
            '</div>' +
          '</div>';

        const rEl = stage.querySelector("#w10-cut-ruler");
        let sx = 0, bl = 0;
        rEl.addEventListener("pointerdown", (e) => { sx = e.clientX; bl = rulerX; rEl.setPointerCapture(e.pointerId); });
        rEl.addEventListener("pointermove", (e) => {
          if (!rEl.hasPointerCapture(e.pointerId)) return;
          rulerX = Math.max(-20, Math.min(200, bl + (e.clientX - sx)));
          rEl.style.left = rulerX + "px";
        });
        stage.querySelector("#w10-align-0").addEventListener("click", () => { rulerX = ribLeft - 12; api.playSfx("snap"); drawCut(); });
        stage.querySelector("#w10-cut-left").addEventListener("click", () => { cutCm = Math.max(1, cutCm - 1); api.playSfx("pop"); drawCut(); });
        stage.querySelector("#w10-cut-right").addEventListener("click", () => { cutCm = Math.min(13, cutCm + 1); api.playSfx("pop"); drawCut(); });
        stage.querySelector("#w10-cut-go").addEventListener("click", () => {
          if (cutCm === targetCm) {
            api.playSfx("cut");
            api.pass("Snip! Exact " + targetCm + " cm ribbon cut!");
          } else {
            api.softWrong("Your scissors are at " + cutCm + " cm. Align 0 and move scissors to " + targetCm + " cm!");
          }
        });
        if (!demoShown) {
          demoShown = true;
          const b = stage.querySelector("#w10-align-0");
          if (b) setTimeout(() => api.showHandDemo(b, b, { demoKey: "w10-l3-cut" }), 350);
        }
      }
      drawCut();
      return;
    }

    // Standard measure round: uses base W.mountDraggableRuler with illustrated header!
    stage.innerHTML =
      '<div class="space-y-3">' +
        '<div class="flex items-center justify-center gap-2">' +
          Art.icon(q.iconName || "pencil", 38) +
          '<span class="font-display font-bold text-2xl text-emerald-950">Line up 0 with the left edge!</span>' +
        '</div>' +
        '<div id="w10-dr-host"></div>' +
      '</div>';

    W.mountDraggableRuler(stage.querySelector("#w10-dr-host"), {
      targetCm: q.targetCm,
      objectLabel: q.objectLabel,
      objOffsetPx: q.objOffsetPx || 84
    }, api);

    const ruler = stage.querySelector("#dr-ruler");
    if (ruler) setTimeout(() => api.showHandDemo(ruler, ruler, { demoKey: "w10-l3-ruler" }), 350);
  }

  // =========================================================================
  // LEVEL 4: TILE THE GARDEN (>=72px garden tiles to build target area!)
  // =========================================================================
  function mountGardenArea20X(stage, q, api) {
    const cols = q.cols || 6;
    const rows = q.rows || 4;
    const targetArea = q.targetArea;
    const totalCells = cols * rows;
    const tiled = new Set();
    let demoShown = false;

    function draw() {
      const cnt = tiled.size;
      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-emerald-50 to-lime-50 border-3 border-emerald-400 p-4 shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
              '<div class="flex items-center gap-2">' +
                Art.icon("flower", 40) +
                '<span class="font-display font-bold text-2xl text-emerald-950">Target Area: ' + targetArea + ' tiles</span>' +
              '</div>' +
              '<span class="px-4 py-1.5 rounded-full font-display font-bold text-2xl border-2 ' +
                (cnt === targetArea ? 'bg-emerald-200 border-emerald-600 text-emerald-950' : 'bg-white border-emerald-300 text-emerald-800') + '">' +
                cnt + ' / ' + targetArea + ' sq' +
              '</span>' +
            '</div>' +
            (q.extraChallenge ? '<div class="mb-3 px-4 py-2 rounded-2xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-950 text-center">✨ ' + H.escapeHtml(q.extraChallenge) + '</div>' : '') +
            '<div class="grid gap-2 justify-center" style="grid-template-columns:repeat(' + cols + ', minmax(72px, 84px))">' +
              Array.from({ length: totalCells }).map((_, i) => {
                const on = tiled.has(i);
                return '<button type="button" class="w10-garden-cell min-w-[72px] min-h-[72px] rounded-2xl border-3 flex items-center justify-center transition-all active:scale-95 ' +
                  (on ? 'bg-emerald-200 border-emerald-600 shadow-md' : 'bg-amber-50 border-amber-300 hover:bg-amber-100') +
                  '" data-ci="' + i + '">' +
                  (on ? Art.icon(q.tileIcon || "flower", 42) : '<span class="w-3 h-3 rounded-full bg-amber-300"></span>') +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +

          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" id="w10-tile-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear</button>' +
            '<button type="button" id="w10-tile-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Garden ✓</button>' +
          '</div>' +
        '</div>';

      stage.querySelectorAll(".w10-garden-cell").forEach((b) => {
        b.addEventListener("click", () => {
          const ci = Number(b.dataset.ci);
          if (tiled.has(ci)) { tiled.delete(ci); api.playSfx("pop"); }
          else { tiled.add(ci); api.playSfx("snap"); }
          draw();
        });
      });

      stage.querySelector("#w10-tile-clear").addEventListener("click", () => { tiled.clear(); api.playSfx("pop"); draw(); });
      stage.querySelector("#w10-tile-check").addEventListener("click", () => {
        if (tiled.size === targetArea) {
          api.pass("Lovely garden! Area is exactly " + targetArea + " square tiles!");
        } else {
          api.softWrong("You tiled " + tiled.size + " squares. The garden needs exactly " + targetArea + " square tiles!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const c0 = stage.querySelector('.w10-garden-cell[data-ci="0"]');
        if (c0) setTimeout(() => api.showHandDemo(c0, c0, { demoKey: "w10-l4-tile" }), 350);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 5: MARKET WEIGHT SCALE (Illustrated Market Fruits + mountAnimatedBalance)
  // =========================================================================
  function mountMarketScale20X(stage, q, api) {
    stage.innerHTML =
      '<div class="space-y-3">' +
        '<div class="rounded-3xl bg-gradient-to-r from-amber-50 to-emerald-50 border-3 border-emerald-400 p-4 shadow-sm flex flex-wrap items-center justify-center gap-4">' +
          '<div class="flex items-center gap-2">' +
            q.items.map((it) =>
              '<div class="rounded-2xl bg-white border-2 border-emerald-300 px-4 py-2 flex items-center gap-2 shadow-sm">' +
                Art.icon(it.icon, 42) +
                '<span class="font-display font-bold text-2xl text-emerald-950">' + H.escapeHtml(it.label) + '</span>' +
              '</div>'
            ).join('<span class="font-display font-bold text-3xl text-emerald-700">+</span>') +
          '</div>' +
        '</div>' +
        '<div id="w10-bal-host"></div>' +
      '</div>';

    W.mountAnimatedBalance(stage.querySelector("#w10-bal-host"), {
      leftVal: q.leftVal,
      startRight: 0,
      weights: [500, 200, 100, 50]
    }, api);

    const wBtn = stage.querySelector(".ab-w");
    if (wBtn) setTimeout(() => api.showHandDemo(wBtn, wBtn, { demoKey: "w10-l5-scale" }), 350);
  }

  // =========================================================================
  // LEVEL 6: POUR THE MAGIC JUICE (Press-and-hold pouring without DOM reset bug!)
  // =========================================================================
  function mountMagicJuicePour(stage, q, api) {
    const maxMl = q.maxMl || 1000;
    const targetMl = q.targetMl;
    const stepMl = q.stepMl || 50;
    let level = 0;
    let timer = null;

    const ticks = [200, 400, 600, 800, 1000].filter((t) => t <= maxMl);
    const liquidColor = q.liquidGrad || "linear-gradient(to top, #db2777, #f472b6)";

    stage.innerHTML =
      '<div class="space-y-4">' +
        '<div class="rounded-3xl bg-gradient-to-b from-sky-50 to-emerald-50 border-3 border-emerald-400 p-4 shadow-sm flex flex-col items-center gap-3">' +
          '<div class="flex items-center gap-2">' +
            Art.icon(q.iconName || "strawberry", 42) +
            '<span class="font-display font-bold text-2xl text-emerald-950">' + H.escapeHtml(q.recipeLabel) + '</span>' +
          '</div>' +

          // Graduated Pitcher
          '<div class="relative w-52 h-60 rounded-b-3xl border-4 border-sky-600 bg-white overflow-hidden shadow-inner">' +
            '<div id="w10-juice-fill" class="absolute bottom-0 left-0 right-0 transition-all duration-150" style="height:0%;background:' + liquidColor + '"></div>' +
            ticks.map((t) => {
              const bPct = Math.round((t / maxMl) * 100);
              return '<div style="position:absolute;bottom:' + bPct + '%;left:0;right:0;border-top:2px dashed rgba(15,23,42,0.35);pointer-events:none">' +
                '<span class="ml-2 font-display font-bold text-base text-slate-700 bg-white/75 px-1 rounded">' + t + ' mL</span>' +
              '</div>';
            }).join("") +
            '<div id="w10-juice-val" class="absolute top-2 right-2 px-3 py-1 rounded-xl bg-white/90 border-2 border-sky-400 font-display font-bold text-3xl text-slate-900 shadow-sm">0 mL</div>' +
          '</div>' +
        '</div>' +

        '<div class="flex flex-wrap items-center justify-center gap-3">' +
          '<button type="button" id="w10-pour-hold" class="min-h-[76px] px-7 rounded-2xl bg-sky-500 text-white font-display font-bold text-2xl shadow-md select-none active:scale-95" style="touch-action:none">🫗 Hold to Pour</button>' +
          '<button type="button" id="w10-pour-step" class="min-h-[76px] px-5 rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-2xl text-amber-950">+' + stepMl + ' mL</button>' +
          '<button type="button" id="w10-pour-empty" class="min-h-[76px] px-5 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty</button>' +
          '<button type="button" id="w10-pour-check" class="btn-magic min-h-[76px] px-9 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
        '</div>' +
      '</div>';

    const fillEl = stage.querySelector("#w10-juice-fill");
    const valEl = stage.querySelector("#w10-juice-val");
    const holdBtn = stage.querySelector("#w10-pour-hold");

    function updateVisual() {
      const pct = Math.min(100, Math.round((level / maxMl) * 100));
      fillEl.style.height = pct + "%";
      valEl.textContent = level + " mL";
    }

    function addStep() {
      if (level < maxMl) {
        level = Math.min(maxMl, level + stepMl);
        api.playSfx("pour");
        updateVisual();
      }
    }

    function stopHold() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    holdBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      addStep();
      stopHold();
      timer = setInterval(addStep, 220);
    });
    holdBtn.addEventListener("pointerup", stopHold);
    holdBtn.addEventListener("pointerleave", stopHold);
    holdBtn.addEventListener("pointercancel", stopHold);

    stage.querySelector("#w10-pour-step").addEventListener("click", () => { stopHold(); addStep(); });
    stage.querySelector("#w10-pour-empty").addEventListener("click", () => { stopHold(); level = 0; api.playSfx("pop"); updateVisual(); });
    stage.querySelector("#w10-pour-check").addEventListener("click", () => {
      stopHold();
      if (level === targetMl) {
        api.pass("Delicious! You poured exactly " + targetMl + " mL!");
      } else {
        api.softWrong("You poured " + level + " mL. Aim right for " + targetMl + " mL!");
      }
    });

    setTimeout(() => api.showHandDemo(holdBtn, holdBtn, { demoKey: "w10-l6-pour" }), 350);
  }

  // =========================================================================
  // LEVEL 7: MYSTERY PICTOGRAM (Scale 1:5 & 1:10 from illustrated survey!)
  // =========================================================================
  function mountPictogram20X(stage, q, api) {
    const scale = q.scale; // 5 or 10
    const cats = q.categories; // [{ name, icon, count }]
    const placed = cats.map(() => 0);
    let builtDone = false;
    let demoShown = false;

    function draw() {
      stage.innerHTML =
        '<div class="space-y-4">' +
          // Survey Data Card + Scale Key
          '<div class="rounded-3xl bg-gradient-to-r from-amber-50 to-emerald-50 border-3 border-emerald-400 p-4 shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
              '<span class="font-display font-bold text-2xl text-emerald-950">📋 Kingdom Survey</span>' +
              '<span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200 border-2 border-amber-600 font-display font-bold text-xl text-amber-950">' +
                Art.icon("star", 26) + ' Each icon = ' + scale +
              '</span>' +
            '</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              cats.map((c) =>
                '<div class="rounded-2xl bg-white border-2 border-emerald-300 px-4 py-2 flex items-center gap-2 shadow-sm">' +
                  Art.icon(c.icon, 36) +
                  '<span class="font-display font-bold text-2xl text-emerald-950">' + H.escapeHtml(c.name) + ': ' + c.count + '</span>' +
                '</div>'
              ).join("") +
            '</div>' +
          '</div>' +

          // Interactive Pictogram Rows
          '<div class="rounded-3xl bg-white border-3 border-emerald-300 p-4 space-y-3 shadow-sm">' +
            cats.map((c, ri) =>
              '<div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200">' +
                '<div class="min-w-[140px] font-display font-bold text-2xl text-emerald-950">' + H.escapeHtml(c.name) + '</div>' +
                '<div class="flex-1 flex flex-wrap items-center gap-1.5 min-h-[52px]">' +
                  (placed[ri] === 0
                    ? '<span class="font-display font-bold text-xl text-emerald-600/60">Tap + to add icons</span>'
                    : Array.from({ length: placed[ri] }).map(() => Art.icon(c.icon, 40)).join("")) +
                '</div>' +
                (!builtDone ? (
                  '<div class="flex items-center gap-2">' +
                    '<button type="button" class="w10-pic-rem min-w-[72px] min-h-[72px] rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-3xl text-slate-800" data-ri="' + ri + '">−</button>' +
                    '<button type="button" class="w10-pic-add min-w-[72px] min-h-[72px] rounded-2xl bg-emerald-500 text-white font-display font-bold text-3xl shadow-sm active:scale-95" data-ri="' + ri + '">+</button>' +
                  '</div>'
                ) : '<span class="font-display font-bold text-2xl text-emerald-800 px-3">' + (placed[ri] * scale) + '</span>') +
              '</div>'
            ).join("") +
          '</div>' +

          (!builtDone ? (
            '<div class="text-center">' +
              '<button type="button" id="w10-pic-check" class="btn-magic min-h-[74px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Pictogram ✓</button>' +
            '</div>'
          ) : (
            '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 text-center space-y-2">' +
              '<div class="font-display font-bold text-2xl text-purple-950">' + H.escapeHtml(q.followUpPrompt) + '</div>' +
              '<div id="w10-pic-np"></div>' +
            '</div>'
          )) +
        '</div>';

      if (!builtDone) {
        stage.querySelectorAll(".w10-pic-add").forEach((b) => b.addEventListener("click", () => {
          const ri = Number(b.dataset.ri);
          if (placed[ri] < 10) { placed[ri]++; api.playSfx("snap"); draw(); }
        }));
        stage.querySelectorAll(".w10-pic-rem").forEach((b) => b.addEventListener("click", () => {
          const ri = Number(b.dataset.ri);
          if (placed[ri] > 0) { placed[ri]--; api.playSfx("pop"); draw(); }
        }));
        stage.querySelector("#w10-pic-check").addEventListener("click", () => {
          const ok = cats.every((c, ri) => placed[ri] * scale === c.count);
          if (ok) {
            if (q.followUpPrompt) {
              builtDone = true;
              api.playSfx("correct");
              api.speak("Awesome graph! Now answer one quick question using your pictogram!");
              draw();
            } else {
              api.pass("Super pictogram! Every icon stood for " + scale + "!");
            }
          } else {
            const bad = cats.findIndex((c, ri) => placed[ri] * scale !== c.count);
            api.softWrong("Check " + cats[bad].name + "! Each icon equals " + scale + ", and you need " + cats[bad].count + ".");
          }
        });
        if (!demoShown) {
          demoShown = true;
          const b = stage.querySelector('.w10-pic-add[data-ri="0"]');
          if (b) setTimeout(() => api.showHandDemo(b, b, { demoKey: "w10-l7-pic" }), 350);
        }
      } else {
        W.mountInlineNumPad(stage.querySelector("#w10-pic-np"), {
          cta: "Check Answer ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type your answer from the pictogram!"),
          onSubmit: (v) => {
            if (Number(v) === q.followUpAnswer) {
              api.pass("Graph master! You built AND read the scaled pictogram!");
            } else {
              api.softWrong("Compare the two rows in your pictogram (remember each icon = " + scale + ")!");
            }
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 8: BOSS — KINGDOM FAIR (Build Marble Bag + Spin Probability Wheel!)
  // =========================================================================
  function mountKingdomFairBoss(stage, q, api) {
    const colors = q.colors; // [{ id, label, fill, stroke, icon }]
    const targetColor = q.targetColor;
    const targetMode = q.targetMode; // "certain" | "possible" | "impossible"
    const bagSize = q.bagSize || 6;
    const bag = [];
    let lastPulled = null;
    let spinAngle = 0;
    let demoShown = false;

    const targetObj = colors.find((c) => c.id === targetColor) || colors[0];
    const modeText = targetMode === "certain" ? "CERTAIN (100% sure!)"
      : targetMode === "impossible" ? "IMPOSSIBLE (0% chance!)"
      : "POSSIBLE (could happen!)";

    function wheelSvg() {
      const n = Math.max(1, bag.length);
      let slices = "";
      if (bag.length === 0) {
        slices = '<circle cx="80" cy="80" r="68" fill="#f1f5f9" stroke="#94a3b8" stroke-width="4"/>' +
          '<text x="80" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="#475569" font-family="Fredoka,sans-serif">Fill Bag!</text>';
      } else if (bag.length === 1) {
        const c = colors.find((x) => x.id === bag[0]);
        slices = '<circle cx="80" cy="80" r="68" fill="' + c.fill + '" stroke="#334155" stroke-width="3"/>';
      } else {
        for (let i = 0; i < n; i++) {
          const c = colors.find((x) => x.id === bag[i]);
          const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
          const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
          const x0 = 80 + 68 * Math.cos(a0), y0 = 80 + 68 * Math.sin(a0);
          const x1 = 80 + 68 * Math.cos(a1), y1 = 80 + 68 * Math.sin(a1);
          const large = (a1 - a0) > Math.PI ? 1 : 0;
          slices += '<path d="M80,80 L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A68,68 0 ' + large + ',1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + c.fill + '" stroke="#ffffff" stroke-width="2.5"/>';
        }
      }
      return '<svg width="160" height="168" viewBox="0 0 160 168" class="shrink-0">' +
        '<polygon points="80,2 70,18 90,18" fill="#ea580c"/>' +
        '<g style="transform-origin:80px 80px;transform:rotate(' + spinAngle + 'deg);transition:transform 0.55s cubic-bezier(0.2,0.8,0.2,1)">' +
          slices +
        '</g>' +
        '<circle cx="80" cy="80" r="12" fill="#fff" stroke="#334155" stroke-width="3"/>' +
      '</svg>';
    }

    function draw() {
      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-r from-emerald-50 via-amber-50 to-pink-50 border-3 border-emerald-400 p-4 shadow-sm">' +
            '<div class="text-center font-display font-bold text-2xl text-emerald-950 mb-3">' +
              'Fill the bag with ' + bagSize + ' marbles so pulling <span class="underline">' + targetObj.label + '</span> is <span class="px-2 py-0.5 rounded-xl bg-amber-200 text-amber-950">' + modeText + '</span>' +
            '</div>' +

            '<div class="flex flex-wrap items-center justify-center gap-6">' +
              '<div class="rounded-3xl bg-white border-3 border-emerald-300 p-4 min-w-[230px] text-center shadow-sm">' +
                '<div class="font-display font-bold text-xl text-emerald-900 mb-2">🎒 Magic Bag (' + bag.length + ' / ' + bagSize + ')</div>' +
                '<div class="flex flex-wrap items-center justify-center gap-2 min-h-[76px]">' +
                  (bag.length === 0
                    ? '<span class="font-display font-bold text-xl text-slate-400">Tap marbles below!</span>'
                    : bag.map((cid) => {
                        const c = colors.find((x) => x.id === cid);
                        return '<span class="w-12 h-12 rounded-full border-3 flex items-center justify-center shadow-sm" style="background:' + c.fill + ';border-color:' + c.stroke + '">' + Art.icon(c.icon, 26) + '</span>';
                      }).join("")) +
                '</div>' +
              '</div>' +

              '<div class="flex flex-col items-center gap-2">' +
                wheelSvg() +
                (lastPulled ? '<span class="px-3 py-1 rounded-full bg-white border-2 border-amber-400 font-display font-bold text-xl text-amber-950">Pulled: ' + lastPulled + '!</span>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            colors.map((c) =>
              '<button type="button" class="w10-marble-add min-h-[74px] px-5 rounded-2xl border-3 shadow-md flex items-center gap-2 font-display font-bold text-2xl active:scale-95" style="background:' + c.fill + ';border-color:' + c.stroke + ';color:#1e293b" data-cid="' + c.id + '">' +
                Art.icon(c.icon, 32) + ' + ' + c.label +
              '</button>'
            ).join("") +
          '</div>' +

          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" id="w10-bag-clear" class="min-h-[72px] px-5 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty</button>' +
            '<button type="button" id="w10-spin-test" class="min-h-[72px] px-6 rounded-2xl bg-amber-400 border-3 border-amber-700 font-display font-bold text-2xl text-amber-950 shadow-sm">🎡 Spin &amp; Test!</button>' +
            '<button type="button" id="w10-bag-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check My Bag ✓</button>' +
          '</div>' +
        '</div>';

      stage.querySelectorAll(".w10-marble-add").forEach((b) => b.addEventListener("click", () => {
        if (bag.length < bagSize) { bag.push(b.dataset.cid); api.playSfx("pop"); draw(); }
      }));
      stage.querySelector("#w10-bag-clear").addEventListener("click", () => { bag.length = 0; lastPulled = null; api.playSfx("pop"); draw(); });
      stage.querySelector("#w10-spin-test").addEventListener("click", () => {
        if (bag.length === 0) { api.softWrong("Put marbles in the bag first to test!"); return; }
        spinAngle += 360 + H.randInt(40, 320);
        const pickId = bag[H.randInt(0, bag.length - 1)];
        const c = colors.find((x) => x.id === pickId);
        lastPulled = c.label;
        api.playSfx("hop");
        draw();
      });
      stage.querySelector("#w10-bag-check").addEventListener("click", () => {
        if (bag.length < bagSize) { api.softWrong("Fill all " + bagSize + " marbles in the bag first!"); return; }
        const targetCount = bag.filter((id) => id === targetColor).length;
        const ok = (targetMode === "certain" && targetCount === bagSize) ||
                   (targetMode === "impossible" && targetCount === 0) ||
                   (targetMode === "possible" && targetCount > 0 && targetCount < bagSize);
        if (ok) {
          api.pass("Fair Champion! Your bag makes " + targetObj.label + " " + targetMode.toUpperCase() + "!");
        } else {
          const hint = targetMode === "certain" ? "For CERTAIN, EVERY marble must be " + targetObj.label + "!"
            : targetMode === "impossible" ? "For IMPOSSIBLE, put ZERO " + targetObj.label + " marbles in the bag!"
            : "For POSSIBLE, mix some " + targetObj.label + " marbles AND some other marbles!";
          api.softWrong(hint);
        }
      });

      if (!demoShown) {
        demoShown = true;
        const b = stage.querySelector(".w10-marble-add");
        if (b) setTimeout(() => api.showHandDemo(b, b, { demoKey: "w10-l8-boss" }), 350);
      }
    }
    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w10 = {
    mountRibbonCompare,
    mountGuessAndClipMeasure,
    mountRulerAndCut,
    mountGardenArea20X,
    mountMarketScale20X,
    mountMagicJuicePour,
    mountPictogram20X,
    mountKingdomFairBoss
  };
})(window);
