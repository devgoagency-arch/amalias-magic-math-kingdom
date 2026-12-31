/* World 4: Unicorn Meadow — 20X Interactive CPA Widgets (8 Distinct Mechanics, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  function artSvg(name, size) {
    return Art && Art.icon ? Art.icon(name, size || 40) : "";
  }

  // ---- L1: RIVER SKIP STONES (Drag/Tap Unicorn across stones + Fill missing numbers / Fix Clover's hop) ----
  function mountRiverSkipStones(container, q, api) {
    const seq = q.seq.slice(); // 5 numbers
    const blanks = new Set(q.blanks || [3, 4]); // indices that need input
    const filled = {};
    let unicornIdx = q.mode === "fix" ? 0 : 0;
    let activeBlank = null;
    let fixTargetPicked = false;
    let demoShown = false;

    function allDone() {
      if (q.mode === "fix") return false;
      for (const idx of blanks) {
        if (filled[idx] !== seq[idx]) return false;
      }
      return true;
    }

    function draw() {
      const stepLabel = (q.step > 0 ? "+" : "−") + Math.abs(q.step);
      const stonesHtml = seq.map((val, i) => {
        const isBlank = blanks.has(i) && filled[i] !== val;
        const isWrongClover = q.mode === "fix" && i === q.wrongIdx && !fixTargetPicked;
        const displayVal = q.mode === "fix" && i === q.wrongIdx && !fixTargetPicked
          ? q.wrongVal
          : (blanks.has(i) ? (filled[i] !== undefined ? filled[i] : "?") : val);
        const isHere = unicornIdx === i;
        const isNextHop = q.mode !== "fix" && i === unicornIdx + 1;
        const isSelected = activeBlank === i;
        const solvedStone = (blanks.has(i) && filled[i] === val) || (q.mode !== "fix" && i < unicornIdx && !isBlank);

        const ringCls = isSelected
          ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300 scale-105"
          : isNextHop
            ? "border-amber-400 bg-amber-50 tap-glow"
            : solvedStone
              ? "border-emerald-400 bg-emerald-50"
              : q.mode === "fix"
                ? "border-sky-300 bg-white hover:border-fuchsia-400 tap-glow"
                : "border-sky-300 bg-white/95";

        return (
          '<div class="flex flex-col items-center relative" style="min-width:86px;">' +
            '<div class="h-14 flex items-end justify-center mb-1">' +
              (isHere ? '<div id="river-unicorn" class="cpa-sparkle drop-shadow-md">' + artSvg("unicorn", 56) + '</div>' : '') +
              (q.mode === "fix" && i === q.wrongIdx && !fixTargetPicked ? '<div class="opacity-85">' + artSvg("bunny", 44) + '</div>' : '') +
            '</div>' +
            '<button type="button" data-stone="' + i + '" class="river-stone min-h-[76px] min-w-[78px] px-3 rounded-[26px] border-4 shadow-md flex flex-col items-center justify-center transition-all ' + ringCls + '">' +
              '<span class="font-display font-bold text-3xl ' + (displayVal === "?" ? "text-fuchsia-600" : isWrongClover ? "text-rose-700" : "text-sky-950") + '">' + displayVal + '</span>' +
            '</button>' +
            (i < seq.length - 1
              ? '<div class="mt-1 font-display font-bold text-xl text-sky-900 bg-white/80 rounded-full px-2.5 py-0.5 border border-sky-200">' + (q.hideRule && !solvedStone ? "?" : stepLabel) + '</div>'
              : '<div class="mt-1 h-8"></div>') +
          '</div>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="relative rounded-3xl overflow-hidden border-4 border-sky-300 p-4 sm:p-5 shadow-inner" style="background:linear-gradient(180deg,#bae6fd 0%,#38bdf8 48%,#0ea5e9 72%,#86efac 73%,#4ade80 100%);">' +
            '<div class="flex items-center justify-between mb-2">' +
              '<div class="inline-flex items-center gap-2 bg-white/90 rounded-2xl px-4 py-1.5 border-2 border-sky-200">' +
                artSvg("flower", 28) +
                '<span class="font-display font-bold text-xl text-sky-950">' + (q.hideRule ? "Find the secret jump!" : "Jump: " + stepLabel) + '</span>' +
              '</div>' +
              '<div class="inline-flex items-center gap-1 bg-white/90 rounded-2xl px-3 py-1.5 border-2 border-emerald-200">' +
                artSvg("star", 26) +
                '<span class="font-display font-bold text-xl text-emerald-900">' + Object.keys(filled).length + ' / ' + blanks.size + '</span>' +
              '</div>' +
            '</div>' +
            '<div id="river-stones-row" class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-2">' + stonesHtml + '</div>' +
          '</div>' +
          '<div id="river-pad-wrap"></div>' +
        '</div>';

      const stones = container.querySelectorAll(".river-stone");
      stones.forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.stone);
          if (q.mode === "fix") {
            if (!fixTargetPicked) {
              if (i === q.wrongIdx) {
                fixTargetPicked = true;
                unicornIdx = i;
                activeBlank = i;
                api.playSfx("sparkle");
                api.speak("You found Clover's mistake! Now type the right number.");
                draw();
              } else {
                api.softWrong("Check the jump between stones! Stone " + (i + 1) + " is right.");
              }
            }
            return;
          }

          if (i === unicornIdx + 1 || (blanks.has(i) && filled[i] !== seq[i] && i <= unicornIdx + 1)) {
            unicornIdx = i;
            api.playSfx("hop");
            if (blanks.has(i) && filled[i] !== seq[i]) {
              activeBlank = i;
              api.speak("What number goes on this stone?");
            } else {
              activeBlank = null;
              api.speak(String(seq[i]));
            }
            draw();
          } else if (blanks.has(i) && filled[i] !== seq[i]) {
            unicornIdx = i;
            activeBlank = i;
            api.playSfx("hop");
            api.speak("What number goes on this stone?");
            draw();
          } else {
            unicornIdx = i;
            api.playSfx("hop");
            api.speak(String(seq[i]));
            draw();
          }
        });
      });

      if (activeBlank !== null) {
        const padWrap = container.querySelector("#river-pad-wrap");
        W.mountInlineNumPad(padWrap, {
          cta: "Place on Stone ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type a number for this stone!"),
          onSubmit: (val) => {
            const num = Number(val);
            const expected = seq[activeBlank];
            if (num === expected) {
              filled[activeBlank] = num;
              api.playSfx("sparkle");
              if (q.mode === "fix") {
                activeBlank = null;
                draw();
                api.pass("You fixed Clover's stone to " + expected + "! Jump by " + stepLabel + "!");
                return;
              }
              activeBlank = null;
              if (allDone()) {
                unicornIdx = seq.length - 1;
                draw();
                api.pass("Starlight crossed the river counting by " + Math.abs(q.step) + "s!");
              } else {
                const nextB = Array.from(blanks).find((b) => filled[b] !== seq[b]);
                if (nextB !== undefined) {
                  unicornIdx = nextB;
                  activeBlank = nextB;
                }
                api.speak("Nice! " + num + "! Next stone!");
                draw();
              }
            } else {
              api.softWrong("Try jumping " + stepLabel + " from " + seq[activeBlank - 1] + "!"); draw();
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const fromEl = container.querySelector("#river-unicorn") || container.querySelector('[data-stone="0"]');
        const targetIdx = q.mode === "fix" ? q.wrongIdx : Math.min(1, seq.length - 1);
        const toEl = container.querySelector('[data-stone="' + targetIdx + '"]');
        setTimeout(() => api.showHandDemo(fromEl, toEl, { demoKey: "w4-l1-river" }), 350);
      }
    }

    draw();
  }

  // ---- L2: EQUAL GROUPS PICNIC (Visible high-contrast plates + Drag/Tap strawberries from basket) ----
  function mountEqualPicnic(container, q, api) {
    const numPlates = q.groups;
    const perPlate = q.perGroup;
    const totalGoal = numPlates * perPlate;
    const item = q.item || "strawberry";
    const plates = q.startPlates ? q.startPlates.slice() : Array(numPlates).fill(0);
    let selectedSource = null; // "basket" or plate index
    let phase = "fill"; // "fill" | "total"
    let demoShown = false;

    function usedCount() { return plates.reduce((s, n) => s + n, 0); }
    function basketLeft() { return Math.max(0, (q.basketTotal || totalGoal) - usedCount()); }

    function moveOne(from, toPlate) {
      if (from === "basket") {
        if (basketLeft() <= 0) return;
        plates[toPlate]++;
        api.playSfx("pop");
        draw();
      } else if (typeof from === "number" && from !== toPlate && plates[from] > 0) {
        plates[from]--;
        plates[toPlate]++;
        api.playSfx("pop");
        draw();
      }
    }

    function wirePointerDrag(el, sourceKey) {
      el.style.touchAction = "none";
      let ghost = null;
      let startX = 0, startY = 0, dragging = false;

      el.addEventListener("pointerdown", (e) => {
        if (sourceKey === "basket" && basketLeft() <= 0) return;
        if (typeof sourceKey === "number" && plates[sourceKey] <= 0) return;
        startX = e.clientX;
        startY = e.clientY;
        dragging = false;
        el.setPointerCapture(e.pointerId);
      });

      el.addEventListener("pointermove", (e) => {
        if (!el.hasPointerCapture(e.pointerId)) return;
        if (!dragging && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
          dragging = true;
          ghost = document.createElement("div");
          ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.2);";
          ghost.innerHTML = artSvg(item, 48);
          document.body.appendChild(ghost);
        }
        if (ghost) {
          ghost.style.left = e.clientX + "px";
          ghost.style.top = e.clientY + "px";
        }
      });

      el.addEventListener("pointerup", (e) => {
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        if (ghost) { ghost.remove(); ghost = null; }
        if (dragging) {
          const hit = document.elementFromPoint(e.clientX, e.clientY);
          const plateEl = hit && hit.closest("[data-plate]");
          if (plateEl) {
            const pIdx = Number(plateEl.dataset.plate);
            selectedSource = null;
            moveOne(sourceKey, pIdx);
            return;
          }
          const basketEl = hit && hit.closest("#picnic-basket");
          if (basketEl && typeof sourceKey === "number" && plates[sourceKey] > 0) {
            plates[sourceKey]--;
            selectedSource = null;
            api.playSfx("unbundle");
            draw();
          }
        }
      });
    }

    function draw() {
      const left = basketLeft();
      const sum = usedCount();
      const allEqual = plates.every((c) => c === plates[0]) && plates[0] > 0;
      const eqText = plates.join(" + ") + " = " + sum;

      const platesHtml = plates.map((cnt, i) => {
        const isSel = selectedSource === i;
        const canDrop = selectedSource !== null && selectedSource !== i;
        const itemsHtml = Array.from({ length: cnt }).map(() => '<span class="inline-block cpa-sparkle">' + artSvg(item, 36) + '</span>').join("");
        return (
          '<div data-plate="' + i + '" class="picnic-plate relative rounded-[32px] p-4 min-h-[118px] flex flex-col items-center justify-between transition-all cursor-pointer select-none shadow-md ' +
            (isSel ? "ring-4 ring-fuchsia-400 border-4 border-fuchsia-500 bg-amber-50 scale-[1.02]"
              : canDrop ? "border-4 border-emerald-500 bg-emerald-50 tap-glow"
              : "border-4 border-teal-500 bg-gradient-to-b from-amber-50 to-orange-50") +
          '">' +
            '<div class="flex items-center justify-between w-full mb-1">' +
              '<span class="font-display font-bold text-xl text-teal-900">Plate ' + (i + 1) + '</span>' +
              '<span class="font-display font-bold text-3xl px-3 py-0.5 rounded-full ' + (cnt === perPlate ? "bg-emerald-500 text-white" : "bg-teal-700 text-white") + '">' + cnt + '</span>' +
            '</div>' +
            '<div class="w-full min-h-[64px] rounded-full border-4 border-dashed border-amber-400 bg-white/95 p-2 flex flex-wrap items-center justify-center gap-1">' +
              (itemsHtml || '<span class="font-display font-bold text-xl text-amber-700/60">+</span>') +
            '</div>' +
          '</div>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-emerald-300 p-4 sm:p-5 shadow-inner" style="background:repeating-linear-gradient(45deg,#fef3c7 0,#fef3c7 18px,#fde68a 18px,#fde68a 36px);">' +
            '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
              '<button type="button" id="picnic-basket" class="min-h-[84px] px-5 py-2.5 rounded-3xl border-4 shadow-md flex items-center gap-3 transition-all ' +
                (selectedSource === "basket" ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300" : left > 0 ? "border-amber-600 bg-white tap-glow" : "border-slate-300 bg-slate-100 opacity-70") +
              '">' +
                artSvg("basket", 48) +
                artSvg(item, 40) +
                '<div class="text-left">' +
                  '<div class="font-display font-bold text-xl text-amber-950">Basket</div>' +
                  '<div class="font-display font-bold text-3xl text-rose-600">' + left + ' left</div>' +
                '</div>' +
              '</button>' +
              '<div class="bg-white/95 rounded-2xl border-3 border-emerald-400 px-4 py-2 text-center shadow-sm">' +
                '<div class="font-display font-bold text-3xl text-emerald-900">' + eqText + '</div>' +
                '<div class="font-display font-bold text-xl text-teal-800">' + numPlates + ' plates · ' + (allEqual ? plates[0] + ' each ✨' : 'Make them equal!') + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-2 sm:grid-cols-' + Math.min(numPlates, 4) + ' gap-3">' + platesHtml + '</div>' +
          '</div>' +
          (phase === "fill"
            ? '<div class="flex justify-center"><button type="button" id="picnic-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Serve Picnic! ✓</button></div>'
            : '<div id="picnic-numpad"></div>') +
        '</div>';

      const basketEl = container.querySelector("#picnic-basket");
      wirePointerDrag(basketEl, "basket");
      basketEl.addEventListener("click", () => {
        if (left > 0) {
          selectedSource = selectedSource === "basket" ? null : "basket";
          api.playSfx("snap");
          draw();
        }
      });

      container.querySelectorAll(".picnic-plate").forEach((pl) => {
        const pIdx = Number(pl.dataset.plate);
        wirePointerDrag(pl, pIdx);
        pl.addEventListener("click", () => {
          if (selectedSource === "basket" && left > 0) {
            moveOne("basket", pIdx);
          } else if (typeof selectedSource === "number" && selectedSource !== pIdx) {
            const from = selectedSource;
            selectedSource = null;
            moveOne(from, pIdx);
          } else if (left > 0 && !q.startPlates) {
            moveOne("basket", pIdx);
          } else if (plates[pIdx] > 0) {
            selectedSource = selectedSource === pIdx ? null : pIdx;
            api.playSfx("snap");
            draw();
          }
        });
      });

      if (phase === "fill") {
        container.querySelector("#picnic-check").addEventListener("click", () => {
          const ok = plates.every((c) => c === perPlate);
          if (ok) {
            if (q.askTotal) {
              phase = "total";
              api.playSfx("sparkle");
              api.speak("Equal plates! Now type the total!");
              draw();
            } else {
              api.pass("Equal picnic! " + numPlates + " groups of " + perPlate + " equals " + totalGoal + "!");
            }
          } else {
            api.softWrong("Make every plate have " + perPlate + " treats!");
          }
        });
      } else {
        W.mountInlineNumPad(container.querySelector("#picnic-numpad"), {
          cta: "Check Total ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Count all the plates and type the total!"),
          onSubmit: (val) => {
            if (Number(val) === totalGoal) {
              api.pass("Awesome! " + numPlates + " groups of " + perPlate + " = " + totalGoal + "!");
            } else {
              api.softWrong("Add the plates: " + plates.join(" + ") + "!");
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const fromEl = q.startPlates ? container.querySelector('[data-plate="0"]') : basketEl;
        const toEl = container.querySelector('[data-plate="1"]') || container.querySelector('[data-plate="0"]');
        setTimeout(() => api.showHandDemo(fromEl, toEl, { demoKey: "w4-l2-picnic" }), 350);
      }
    }

    draw();
  }

  // ---- L3: FLOWER ARRAY GARDEN (Drag finger on soil grid to plant rows x cols + 90-degree Rotate!) ----
  function mountFlowerArrayGarden(container, q, api) {
    const maxR = 6, maxC = 8;
    let rows = q.startRows || 0;
    let cols = q.startCols || 0;
    let rotated = false;
    let isDragging = false;
    let demoShown = false;
    const item = q.item || "flower";

    function updateFromCell(r, c) {
      if (r !== rows || c !== cols) {
        rows = r;
        cols = c;
        api.playSfx("pop");
        draw();
      }
    }

    function draw() {
      const total = rows * cols;
      const sumTerms = rows > 0 && cols > 0 ? Array(rows).fill(cols).join(" + ") : "0";
      const gridCells = [];
      for (let r = 1; r <= maxR; r++) {
        for (let c = 1; c <= maxC; c++) {
          const lit = r <= rows && c <= cols;
          gridCells.push(
            '<div data-r="' + r + '" data-c="' + c + '" class="garden-cell flex items-center justify-center rounded-xl border-2 transition-all select-none ' +
              (lit ? "bg-emerald-100 border-emerald-400 shadow-sm" : "bg-amber-900/20 border-amber-800/25") +
            '" style="min-height:42px;min-width:46px;">' +
              (lit ? '<span class="cpa-sparkle">' + artSvg(item, 34) + '</span>' : '<span class="w-2.5 h-2.5 rounded-full bg-amber-900/25"></span>') +
            '</div>'
          );
        }
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-emerald-400 p-4 shadow-inner" style="background:linear-gradient(180deg,#dcfce7 0%,#bbf7d0 100%);">' +
            '<div class="flex flex-wrap items-center justify-between gap-3 mb-3">' +
              '<div class="bg-white rounded-2xl border-3 border-emerald-400 px-4 py-2 flex items-center gap-2.5">' + artSvg(item, 36) + '<div>' +
                '<span class="font-display font-bold text-3xl text-emerald-950">' + rows + ' × ' + cols + ' = ' + total + '</span>' +
                (rows > 0 && cols > 0 ? '<div class="font-display font-bold text-xl text-emerald-700">' + rows + ' rows of ' + cols + ' (' + sumTerms + ')</div>' : '') +
              '</div></div>' +
              '<button type="button" id="btn-rotate-garden" class="btn-magic min-h-[72px] px-5 bg-amber-400 text-amber-950 text-xl flex items-center gap-2 shadow-md">🔄 Rotate ' + (rows > 0 && cols > 0 ? cols + '×' + rows : '') + '</button>' +
            '</div>' +
            '<div id="flower-grid" class="touch-stage grid gap-1.5 p-3 rounded-2xl bg-amber-800/20 border-4 border-amber-700/40 mx-auto transition-transform duration-300" style="grid-template-columns:repeat(' + maxC + ', minmax(0, 1fr));max-width:580px;touch-action:none;">' +
              gridCells.join("") +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-4">' +
            '<button type="button" id="garden-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Check Garden ✓</button>' +
          '</div>' +
        '</div>';

      const gridEl = container.querySelector("#flower-grid");
      function cellAtPoint(x, y) {
        const el = document.elementFromPoint(x, y);
        const cell = el && el.closest(".garden-cell");
        if (!cell) return null;
        return { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
      }

      gridEl.addEventListener("pointerdown", (e) => {
        isDragging = true;
        gridEl.setPointerCapture(e.pointerId);
        const pos = cellAtPoint(e.clientX, e.clientY);
        if (pos) updateFromCell(pos.r, pos.c);
      });
      gridEl.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const pos = cellAtPoint(e.clientX, e.clientY);
        if (pos) updateFromCell(pos.r, pos.c);
      });
      gridEl.addEventListener("pointerup", (e) => {
        isDragging = false;
        if (gridEl.hasPointerCapture(e.pointerId)) gridEl.releasePointerCapture(e.pointerId);
      });

      container.querySelector("#btn-rotate-garden").addEventListener("click", () => {
        if (rows === 0 || cols === 0) {
          api.softWrong("Plant some flowers first, then rotate!");
          return;
        }
        if (cols <= maxR && rows <= maxC) {
          const oldR = rows, oldC = cols;
          rows = oldC;
          cols = oldR;
          rotated = true;
          api.playSfx("sparkle");
          api.speak(oldR + " by " + oldC + " turned into " + rows + " by " + cols + "! Still " + (rows * cols) + "!");
          draw();
        }
      });

      container.querySelector("#garden-check").addEventListener("click", () => {
        const totalNow = rows * cols;
        if (q.mode === "different") {
          if (totalNow === q.targetTotal && !(rows === q.forbidR && cols === q.forbidC)) {
            api.pass("Brilliant! " + rows + " × " + cols + " also makes " + q.targetTotal + "!");
          } else if (rows === q.forbidR && cols === q.forbidC) {
            api.softWrong("Clover already planted " + q.forbidR + " × " + q.forbidC + "! Try a different rectangle!");
          } else {
            api.softWrong("Your garden has " + totalNow + " flowers. We need " + q.targetTotal + "!");
          }
          return;
        }
        if (q.requireRotate && !rotated) {
          if (totalNow === q.targetRows * q.targetCols) {
            api.softWrong("Tap Rotate 🔄 to see the twin array!");
            return;
          }
        }
        const matchExact = (rows === q.targetRows && cols === q.targetCols) || (rotated && rows === q.targetCols && cols === q.targetRows);
        if (matchExact) {
          api.pass("Blooming magic! " + rows + " × " + cols + " = " + totalNow + " flowers!");
        } else {
          api.softWrong("We need " + q.targetRows + " rows of " + q.targetCols + " (" + (q.targetRows * q.targetCols) + " flowers)!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const c1 = container.querySelector('[data-r="1"][data-c="1"]');
        const c2 = container.querySelector('[data-r="' + Math.min(q.targetRows || 3, maxR) + '"][data-c="' + Math.min(q.targetCols || 4, maxC) + '"]');
        setTimeout(() => api.showHandDemo(c1, c2, { demoKey: "w4-l3-array" }), 350);
      }
    }

    draw();
  }

  // ---- L4: PARTY FAIR SHARE (Seated illustrated pets + Drag/Tap dealing + Leftover Basket) ----
  function mountPartyFairShare(container, q, api) {
    const pets = q.pets; // [{ name, icon }]
    const item = q.item || "cupcake";
    const total = q.total;
    const expectedEach = Math.floor(total / pets.length);
    const expectedRem = total % pets.length;
    const shares = q.startShares ? q.startShares.slice() : pets.map(() => 0);
    let leftover = 0;
    let selectedFrom = null; // "tray" | petIdx
    let demoShown = false;

    function trayLeft() {
      return Math.max(0, total - shares.reduce((s, n) => s + n, 0) - leftover);
    }

    function moveTreat(from, to) {
      if (from === "tray") {
        if (trayLeft() <= 0) return;
      } else if (typeof from === "number") {
        if (shares[from] <= 0) return;
        shares[from]--;
      } else if (from === "leftover") {
        if (leftover <= 0) return;
        leftover--;
      }
      if (typeof to === "number") shares[to]++;
      else if (to === "leftover") leftover++;
      api.playSfx("pop");
      draw();
    }

    function wireDrag(el, fromKey) {
      el.style.touchAction = "none";
      let ghost = null, sx = 0, sy = 0, dragging = false;
      el.addEventListener("pointerdown", (e) => {
        if (fromKey === "tray" && trayLeft() <= 0) return;
        if (typeof fromKey === "number" && shares[fromKey] <= 0) return;
        if (fromKey === "leftover" && leftover <= 0) return;
        sx = e.clientX; sy = e.clientY; dragging = false;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener("pointermove", (e) => {
        if (!el.hasPointerCapture(e.pointerId)) return;
        if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) {
          dragging = true;
          ghost = document.createElement("div");
          ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.2);";
          ghost.innerHTML = artSvg(item, 44);
          document.body.appendChild(ghost);
        }
        if (ghost) { ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px"; }
      });
      el.addEventListener("pointerup", (e) => {
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        if (ghost) { ghost.remove(); ghost = null; }
        if (dragging) {
          const hit = document.elementFromPoint(e.clientX, e.clientY);
          const petCard = hit && hit.closest("[data-pet]");
          if (petCard) {
            selectedFrom = null;
            moveTreat(fromKey, Number(petCard.dataset.pet));
            return;
          }
          const leftBox = hit && hit.closest("#share-leftover");
          if (leftBox) {
            selectedFrom = null;
            moveTreat(fromKey, "leftover");
          }
        }
      });
    }

    function draw() {
      const remTray = trayLeft();
      const petCards = pets.map((p, i) => {
        const cnt = shares[i];
        const isSel = selectedFrom === i;
        const canDrop = selectedFrom !== null && selectedFrom !== i;
        const treatsHtml = Array.from({ length: cnt }).map(() => artSvg(item, 32)).join("");
        return (
          '<div data-pet="' + i + '" class="pet-share-card rounded-3xl border-4 p-3.5 min-h-[124px] flex flex-col items-center justify-between cursor-pointer select-none shadow-md transition-all ' +
            (isSel ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300"
              : canDrop ? "border-emerald-500 bg-emerald-50 tap-glow"
              : "border-indigo-300 bg-white") +
          '">' +
            '<div class="flex items-center gap-2 w-full justify-between">' +
              '<div class="flex items-center gap-1.5">' + artSvg(p.icon, 44) + '<span class="font-display font-bold text-xl text-indigo-950">' + p.name + '</span></div>' +
              '<span class="font-display font-bold text-3xl px-3 py-0.5 rounded-full bg-indigo-600 text-white">' + cnt + '</span>' +
            '</div>' +
            '<div class="w-full min-h-[60px] rounded-2xl border-3 border-dashed border-indigo-300 bg-indigo-50/70 p-2 flex flex-wrap items-center justify-center gap-1">' +
              (treatsHtml || '<span class="font-display font-bold text-xl text-indigo-400">+</span>') +
            '</div>' +
          '</div>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-pink-300 p-4 shadow-inner bg-gradient-to-b from-pink-50 to-purple-50">' +
            '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
              '<button type="button" id="share-tray" class="min-h-[82px] px-5 py-2 rounded-3xl border-4 flex items-center gap-3 shadow-md transition-all ' +
                (selectedFrom === "tray" ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300" : remTray > 0 ? "border-pink-500 bg-white tap-glow" : "border-slate-300 bg-slate-100 opacity-70") +
              '">' +
                artSvg(item, 44) +
                '<div class="text-left"><div class="font-display font-bold text-xl text-pink-950">Party Tray</div><div class="font-display font-bold text-3xl text-pink-600">' + remTray + ' left</div></div>' +
              '</button>' +
              '<button type="button" id="share-leftover" class="min-h-[82px] px-5 py-2 rounded-3xl border-4 flex items-center gap-3 shadow-md transition-all ' +
                (selectedFrom === "leftover" ? "border-fuchsia-500 bg-fuchsia-50" : "border-amber-400 bg-amber-50") +
              '">' +
                artSvg("basket", 44) +
                '<div class="text-left"><div class="font-display font-bold text-xl text-amber-950">Leftovers</div><div class="font-display font-bold text-3xl text-amber-700">' + leftover + '</div></div>' +
              '</button>' +
            '</div>' +
            '<div class="grid grid-cols-2 sm:grid-cols-' + Math.min(pets.length, 4) + ' gap-3">' + petCards + '</div>' +
          '</div>' +
          '<div class="flex justify-center">' +
            '<button type="button" id="share-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-2xl shadow-lg">Check Fair Share ✓</button>' +
          '</div>' +
        '</div>';

      const trayEl = container.querySelector("#share-tray");
      const leftEl = container.querySelector("#share-leftover");
      wireDrag(trayEl, "tray");
      wireDrag(leftEl, "leftover");

      trayEl.addEventListener("click", () => {
        if (remTray > 0) { selectedFrom = selectedFrom === "tray" ? null : "tray"; api.playSfx("snap"); draw(); }
      });
      leftEl.addEventListener("click", () => {
        if (selectedFrom !== null && selectedFrom !== "leftover") {
          const f = selectedFrom; selectedFrom = null; moveTreat(f, "leftover");
        } else if (remTray > 0 && expectedRem > 0 && shares.every((s) => s === expectedEach)) {
          moveTreat("tray", "leftover");
        } else if (leftover > 0) {
          selectedFrom = selectedFrom === "leftover" ? null : "leftover";
          api.playSfx("snap");
          draw();
        }
      });

      container.querySelectorAll(".pet-share-card").forEach((card) => {
        const idx = Number(card.dataset.pet);
        wireDrag(card, idx);
        card.addEventListener("click", () => {
          if (selectedFrom === "tray" && remTray > 0) {
            moveTreat("tray", idx);
          } else if (typeof selectedFrom === "number" && selectedFrom !== idx) {
            const f = selectedFrom; selectedFrom = null; moveTreat(f, idx);
          } else if (selectedFrom === "leftover" && leftover > 0) {
            selectedFrom = null; moveTreat("leftover", idx);
          } else if (remTray > 0 && !q.startShares) {
            moveTreat("tray", idx);
          } else if (shares[idx] > 0) {
            selectedFrom = selectedFrom === idx ? null : idx;
            api.playSfx("snap");
            draw();
          }
        });
      });

      container.querySelector("#share-check").addEventListener("click", () => {
        if (trayLeft() > 0) {
          api.softWrong("Share all treats from the tray (put extras in Leftovers)!");
          return;
        }
        const allRight = shares.every((c) => c === expectedEach) && leftover === expectedRem;
        if (allRight) {
          const msg = expectedRem > 0
            ? "Fair share! Each pet gets " + expectedEach + " with " + expectedRem + " left over!"
            : "Super fair! Every pet gets " + expectedEach + " treats!";
          api.pass(msg);
        } else {
          api.softWrong("Give every pet the exact same number of treats!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const fromEl = q.startShares ? container.querySelector('[data-pet="0"]') : trayEl;
        const toEl = container.querySelector('[data-pet="1"]') || container.querySelector('[data-pet="0"]');
        setTimeout(() => api.showHandDemo(fromEl, toEl, { demoKey: "w4-l4-share" }), 350);
      }
    }

    draw();
  }

  // ---- L5: DOMINO CHAIN (Mathwelt Equivalence Chain — Connect 3 Dominoes in Sequence) ----
  function mountDominoChain(container, q, api) {
    // q.chain: [{ leftHtml, leftVal, rightHtml, rightVal }, ...] length 4 (index 0 placed, 1..3 in tray shuffled)
    const placed = [q.chain[0]];
    const tray = H.shuffle(q.chain.slice(1).map((d, i) => Object.assign({ tid: i + 1 }, d)));
    let selectedTid = null;
    let phase = "chain"; // "chain" | "missing"
    let demoShown = false;

    function renderHalf(half) {
      if (half.type === "groups") {
        const gBoxes = Array.from({ length: half.g }).map(() =>
          '<div class="inline-flex items-center gap-0.5 bg-emerald-50 border border-emerald-300 rounded-lg px-1 py-0.5">' +
            Array.from({ length: half.per }).map(() => artSvg(half.item || "star", 18)).join("") +
          '</div>'
        ).join("");
        return '<div class="flex flex-wrap items-center justify-center gap-1">' + gBoxes + '</div>';
      }
      return '<div class="font-display font-bold text-2xl sm:text-3xl text-indigo-950">' + H.escapeHtml(half.label) + '</div>';
    }

    function tryConnect(tid) {
      const idx = tray.findIndex((d) => d.tid === tid);
      if (idx < 0) return;
      const cand = tray[idx];
      const openVal = placed[placed.length - 1].right.val;
      if (cand.left.val === openVal) {
        tray.splice(idx, 1);
        placed.push(cand);
        selectedTid = null;
        api.playSfx("snap");
        if (tray.length === 0) {
          if (q.missingFinalVal !== undefined) {
            phase = "missing";
            api.speak("Chain connected! Now type the last mystery number!");
            draw();
          } else {
            draw();
            api.pass("Domino chain complete! Every pair matched!");
          }
        } else {
          api.speak("Snap! " + openVal + " matches!");
          draw();
        }
      } else {
        api.softWrong("Look at the glowing end — we need a domino equal to " + openVal + "!");
      }
    }

    function draw() {
      const chainHtml = placed.map((d, idx) =>
        '<div class="flex items-center rounded-2xl border-4 border-indigo-400 bg-white shadow-md overflow-hidden min-h-[82px]">' +
          '<div class="px-3 py-2 min-w-[96px] flex items-center justify-center bg-indigo-50/50 border-r-3 border-indigo-200">' + renderHalf(d.left) + '</div>' +
          '<div class="px-3 py-2 min-w-[96px] flex items-center justify-center ' + (idx === placed.length - 1 && tray.length > 0 ? "bg-amber-100" : "bg-white") + '">' + renderHalf(d.right) + '</div>' +
        '</div>'
      ).join('<span class="font-display font-bold text-2xl text-indigo-500">➜</span>');

      const trayHtml = tray.map((d) => {
        const isSel = selectedTid === d.tid;
        return (
          '<button type="button" data-tid="' + d.tid + '" class="domino-tile flex items-center rounded-2xl border-4 shadow-md overflow-hidden min-h-[84px] transition-all cursor-pointer ' +
            (isSel ? "border-fuchsia-500 ring-4 ring-fuchsia-300 bg-fuchsia-50 scale-105" : "border-teal-500 bg-white hover:scale-[1.02] tap-glow") +
          '">' +
            '<div class="px-3 py-2 min-w-[100px] flex items-center justify-center bg-teal-50/60 border-r-3 border-teal-200">' + renderHalf(d.left) + '</div>' +
            '<div class="px-3 py-2 min-w-[100px] flex items-center justify-center bg-white">' + renderHalf(d.right) + '</div>' +
          '</button>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-amber-50 to-orange-50 p-4 shadow-inner">' +
            '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
              chainHtml +
              (tray.length > 0
                ? '<div id="domino-slot" class="min-h-[82px] min-w-[116px] rounded-2xl border-4 border-dashed border-fuchsia-400 bg-fuchsia-50/70 flex items-center justify-center font-display font-bold text-2xl text-fuchsia-600 tap-glow cursor-pointer">Next?</div>'
                : '') +
            '</div>' +
          '</div>' +
          (phase === "chain"
            ? '<div class="flex flex-wrap items-center justify-center gap-3">' + trayHtml + '</div>'
            : '<div id="domino-pad"></div>') +
        '</div>';

      const slotEl = container.querySelector("#domino-slot");
      if (slotEl) {
        slotEl.addEventListener("click", () => {
          if (selectedTid !== null) tryConnect(selectedTid);
        });
      }

      container.querySelectorAll(".domino-tile").forEach((btn) => {
        const tid = Number(btn.dataset.tid);
        btn.style.touchAction = "none";
        let ghost = null, sx = 0, sy = 0, dragging = false;
        btn.addEventListener("pointerdown", (e) => {
          sx = e.clientX; sy = e.clientY; dragging = false;
          btn.setPointerCapture(e.pointerId);
        });
        btn.addEventListener("pointermove", (e) => {
          if (!btn.hasPointerCapture(e.pointerId)) return;
          if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) {
            dragging = true;
            ghost = btn.cloneNode(true);
            ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(0.95);opacity:0.92;";
            document.body.appendChild(ghost);
          }
          if (ghost) { ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px"; }
        });
        btn.addEventListener("pointerup", (e) => {
          if (btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId);
          if (ghost) { ghost.remove(); ghost = null; }
          if (dragging) {
            const hit = document.elementFromPoint(e.clientX, e.clientY);
            if (hit && hit.closest("#domino-slot")) { tryConnect(tid); return; }
          }
        });
        btn.addEventListener("click", () => {
          if (selectedTid === tid) {
            tryConnect(tid);
          } else {
            selectedTid = tid;
            api.playSfx("snap");
            draw();
          }
        });
      });

      if (phase === "missing") {
        W.mountInlineNumPad(container.querySelector("#domino-pad"), {
          cta: "Finish Chain ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type the missing total!"),
          onSubmit: (val) => {
            if (Number(val) === q.missingFinalVal) {
              api.pass("Master Domino Chain! Final value is " + q.missingFinalVal + "!");
            } else {
              api.softWrong("Count the last group carefully!");
            }
          }
        });
      }

      if (!demoShown && slotEl) {
        demoShown = true;
        const firstTile = container.querySelector(".domino-tile");
        setTimeout(() => api.showHandDemo(firstTile, slotEl, { demoKey: "w4-l5-domino" }), 350);
      }
    }

    draw();
  }

  // ---- L6: GROUP BAR MODELS (Singapore Equal-Group Bar Builder + Solve Total or One Part) ----
  function mountGroupBarModel(container, q, api) {
    // q: { groups, perGroup, item, itemName, find: "total" | "part", askEstimate?, estimatePivot? }
    let builtParts = 0;
    let estimateDone = !q.askEstimate;
    let demoShown = false;
    const total = q.groups * q.perGroup;
    const expectedAns = q.find === "total" ? total : q.perGroup;

    function draw() {
      if (!estimateDone) {
        const pivot = q.estimatePivot || 80;
        container.innerHTML =
          '<div class="space-y-4 text-center">' +
            '<div class="font-display font-bold text-2xl text-emerald-950">Estimate first! Will ' + q.groups + ' boxes of ' + q.perGroup + ' be MORE or LESS than ' + pivot + '?</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              Array.from({ length: q.groups }).map((_, i) =>
                '<div class="rounded-2xl border-3 border-emerald-400 bg-white px-4 py-3 flex items-center gap-2 shadow-sm">' +
                  artSvg("box", 40) + artSvg(q.item, 32) +
                  '<span class="font-display font-bold text-3xl text-emerald-900">' + q.perGroup + '</span>' +
                '</div>'
              ).join("") +
            '</div>' +
            '<div class="flex flex-wrap justify-center gap-4">' +
              '<button type="button" id="gb-less" class="btn-magic min-h-[76px] px-8 bg-sky-500 text-white text-2xl">Less than ' + pivot + '</button>' +
              '<button type="button" id="gb-more" class="btn-magic min-h-[76px] px-8 bg-fuchsia-600 text-white text-2xl">More than ' + pivot + '</button>' +
            '</div>' +
          '</div>';
        const isMore = total > pivot;
        container.querySelector("#gb-less").addEventListener("click", () => {
          estimateDone = true; api.playSfx(!isMore ? "sparkle" : "hop");
          api.speak(!isMore ? "Smart estimate! Now build the bar!" : "Good try! Let us build the bar and check!");
          draw();
        });
        container.querySelector("#gb-more").addEventListener("click", () => {
          estimateDone = true; api.playSfx(isMore ? "sparkle" : "hop");
          api.speak(isMore ? "Smart estimate! Now build the bar!" : "Good try! Let us build the bar and check!");
          draw();
        });
        return;
      }

      const barReady = builtParts === q.groups;
      const boxesHtml = Array.from({ length: q.groups }).map((_, i) =>
        '<div class="rounded-2xl border-3 ' + (i < builtParts ? "border-emerald-500 bg-emerald-50" : "border-teal-300 bg-white") + ' px-3.5 py-2.5 flex items-center gap-2 shadow-sm">' +
          artSvg("box", 36) + artSvg(q.item, 30) +
          '<span class="font-display font-bold text-3xl text-teal-950">' + (q.find === "total" ? q.perGroup : "?") + '</span>' +
        '</div>'
      ).join("");

      const partsHtml = Array.from({ length: builtParts }).map(() =>
        '<div class="flex-1 min-w-[68px] min-h-[72px] rounded-2xl border-3 border-emerald-600 bg-gradient-to-b from-emerald-400 to-teal-500 text-white font-display font-bold text-3xl flex items-center justify-center shadow cpa-sparkle">' +
          (q.find === "total" ? q.perGroup : "?") +
        '</div>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-teal-300 bg-gradient-to-b from-teal-50 to-emerald-50 p-4 space-y-3">' +
            '<div class="flex flex-wrap justify-center gap-2.5">' + boxesHtml + '</div>' +
            '<div class="rounded-2xl bg-white border-3 border-teal-400 p-3">' +
              '<div class="text-center font-display font-bold text-2xl text-teal-950 mb-2">Total: ' + (q.find === "total" ? "?" : total + " " + q.itemName) + '</div>' +
              '<div class="flex items-center gap-2 min-h-[78px] rounded-2xl border-3 border-dashed border-teal-300 bg-teal-50/60 p-2">' +
                (partsHtml || '<div class="w-full text-center font-display font-bold text-xl text-teal-600">Tap + Bar Piece!</div>') +
              '</div>' +
            '</div>' +
            (!barReady
              ? '<div class="flex justify-center gap-3">' +
                  '<button type="button" id="gb-add-part" class="btn-magic min-h-[76px] px-8 bg-emerald-500 text-white text-2xl tap-glow shadow-lg">+ Add Equal Part (' + builtParts + '/' + q.groups + ')</button>' +
                '</div>'
              : '<div class="text-center font-display font-bold text-2xl text-emerald-800">' +
                  (q.find === "total" ? q.groups + ' equal parts of ' + q.perGroup + ' = ?' : total + ' split into ' + q.groups + ' equal parts = ?') +
                '</div>') +
          '</div>' +
          (barReady ? '<div id="gb-numpad"></div>' : '') +
        '</div>';

      const addBtn = container.querySelector("#gb-add-part");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          if (builtParts < q.groups) {
            builtParts++;
            api.playSfx("snap");
            if (builtParts === q.groups) api.speak("Bar ready! Now type the answer!");
            draw();
          }
        });
        if (!demoShown) {
          demoShown = true;
          setTimeout(() => api.showHandDemo(addBtn, null, { demoKey: "w4-l6-bar" }), 350);
        }
      }

      if (barReady) {
        W.mountInlineNumPad(container.querySelector("#gb-numpad"), {
          cta: "Check Answer ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type your answer!"),
          onSubmit: (val) => {
            if (Number(val) === expectedAns) {
              api.pass(q.find === "total"
                ? "Awesome bar model! " + q.groups + " × " + q.perGroup + " = " + total + "!"
                : "Super! Each of the " + q.groups + " boxes holds " + q.perGroup + "!");
            } else {
              api.softWrong(q.find === "total"
                ? "Add " + q.perGroup + " together " + q.groups + " times!"
                : "What number added " + q.groups + " times makes " + total + "?"); draw();
            }
          }
        });
      }
    }

    draw();
  }

  // ---- L7: HOW CLOSE TO 100 (10x10 Flower Grid — Find Multiple Distinct Factor Rectangles!) ----
  function mountFactorGrid100(container, q, api) {
    const targetArea = q.targetArea;
    const needCount = q.needCount || 2;
    const locked = []; // [{ r, c, color }]
    const palette = ["#f472b6", "#38bdf8", "#fbbf24", "#a78bfa"];
    let curR = 0, curC = 0, dragging = false, demoShown = false;

    function draw() {
      const areaNow = curR * curC;
      const cells = [];
      for (let r = 1; r <= 10; r++) {
        for (let c = 1; c <= 10; c++) {
          const inCur = r <= curR && c <= curC;
          cells.push(
            '<div data-r="' + r + '" data-c="' + c + '" class="f100-cell rounded-md border flex items-center justify-center select-none transition-colors ' +
              (inCur ? "bg-emerald-400 border-emerald-600" : "bg-white border-emerald-200") +
            '" style="min-height:26px;min-width:26px;">' +
              (inCur ? artSvg("flower", 20) : "") +
            '</div>'
          );
        }
      }

      const badgesHtml = locked.map((lk, i) =>
        '<span class="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display font-bold text-2xl text-white shadow" style="background:' + palette[i % palette.length] + ';">' +
          lk.r + ' × ' + lk.c + ' = ' + targetArea + ' ✓' +
        '</span>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-emerald-400 bg-gradient-to-b from-emerald-50 to-teal-50 p-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
              '<div class="bg-white rounded-2xl border-3 border-emerald-400 px-4 py-2 font-display font-bold text-3xl text-emerald-950 flex items-center gap-2">' + artSvg("flower", 34) +
                curR + ' × ' + curC + ' = ' + areaNow + ' <span class="text-xl text-emerald-700">(Goal: ' + targetArea + ')</span>' +
              '</div>' +
              '<div class="font-display font-bold text-2xl text-teal-900 bg-white rounded-2xl border-2 border-teal-300 px-4 py-2">Found: ' + locked.length + ' / ' + needCount + '</div>' +
            '</div>' +
            (badgesHtml ? '<div class="flex flex-wrap justify-center gap-2 mb-3">' + badgesHtml + '</div>' : '') +
            '<div id="f100-grid" class="touch-stage grid gap-1 p-2 rounded-2xl bg-emerald-100 border-3 border-emerald-300 mx-auto" style="grid-template-columns:repeat(10, minmax(0, 1fr));max-width:440px;touch-action:none;">' +
              cells.join("") +
            '</div>' +
          '</div>' +
          '<div class="flex justify-center">' +
            '<button type="button" id="f100-lock" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Lock ' + (curR > 0 ? curR + ' × ' + curC : 'Rectangle') + ' 🌸</button>' +
          '</div>' +
        '</div>';

      const gridEl = container.querySelector("#f100-grid");
      function hitCell(x, y) {
        const el = document.elementFromPoint(x, y);
        const c = el && el.closest(".f100-cell");
        return c ? { r: Number(c.dataset.r), c: Number(c.dataset.c) } : null;
      }
      gridEl.addEventListener("pointerdown", (e) => {
        dragging = true;
        gridEl.setPointerCapture(e.pointerId);
        const p = hitCell(e.clientX, e.clientY);
        if (p) { curR = p.r; curC = p.c; api.playSfx("pop"); draw(); }
      });
      gridEl.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const p = hitCell(e.clientX, e.clientY);
        if (p && (p.r !== curR || p.c !== curC)) { curR = p.r; curC = p.c; api.playSfx("pop"); draw(); }
      });
      gridEl.addEventListener("pointerup", (e) => {
        dragging = false;
        if (gridEl.hasPointerCapture(e.pointerId)) gridEl.releasePointerCapture(e.pointerId);
      });

      container.querySelector("#f100-lock").addEventListener("click", () => {
        if (curR * curC !== targetArea) {
          api.softWrong("Your rectangle has " + (curR * curC) + " flowers. We need exactly " + targetArea + "!");
          return;
        }
        const dup = locked.some((lk) => lk.r === curR && lk.c === curC);
        if (dup) {
          api.softWrong("You already found " + curR + " × " + curC + "! Try a different shape!");
          return;
        }
        locked.push({ r: curR, c: curC });
        api.playSfx("sparkle");
        if (locked.length >= needCount) {
          draw();
          api.pass("Factor Master! You found " + locked.map((l) => l.r + "×" + l.c).join(" and ") + " = " + targetArea + "!");
        } else {
          api.speak("Awesome! " + curR + " by " + curC + " equals " + targetArea + "! Find another rectangle!");
          curR = 0; curC = 0;
          draw();
        }
      });

      if (!demoShown) {
        demoShown = true;
        const c1 = container.querySelector('[data-r="1"][data-c="1"]');
        const c2 = container.querySelector('[data-r="3"][data-c="4"]');
        setTimeout(() => api.showHandDemo(c1, c2, { demoKey: "w4-l7-grid" }), 350);
      }
    }

    draw();
  }

  // ---- L8 BOSS: STARLIGHT PICNIC (Constraint Sharing + Dynamic Guest Arrival!) ----
  function mountStarlightPicnicBoss(container, q, api) {
    // mode: "remainder_constraint" | "guest_joins"
    const item = q.item || "strawberry";
    let guestCount = q.mode === "guest_joins" ? q.initialGuests : q.guests;
    let joined = false;
    let plates = Array(guestCount).fill(0);
    let leftover = 0;
    let demoShown = false;
    const petIcons = ["unicorn", "bunny", "fox", "dragon", "owl"];
    const petNames = ["Starlight", "Clover", "Sunny", "Spark", "Pip"];

    function trayLeft() {
      return Math.max(0, q.total - plates.reduce((s, n) => s + n, 0) - leftover);
    }

    function draw() {
      const remTray = trayLeft();
      const cards = plates.map((cnt, i) =>
        '<div data-bplate="' + i + '" class="boss-plate rounded-3xl border-4 border-purple-400 bg-white p-3 min-h-[120px] flex flex-col items-center justify-between shadow-md cursor-pointer select-none tap-glow">' +
          '<div class="flex items-center justify-between w-full">' +
            '<div class="flex items-center gap-1.5">' + artSvg(petIcons[i % petIcons.length], 40) + '<span class="font-display font-bold text-xl text-purple-950">' + petNames[i % petNames.length] + '</span></div>' +
            '<span class="font-display font-bold text-3xl px-3 py-0.5 rounded-full bg-purple-600 text-white">' + cnt + '</span>' +
          '</div>' +
          '<div class="w-full min-h-[54px] rounded-2xl border-3 border-dashed border-purple-300 bg-purple-50/70 p-1.5 flex flex-wrap items-center justify-center gap-1">' +
            (Array.from({ length: cnt }).map(() => artSvg(item, 28)).join("") || '<span class="font-display font-bold text-xl text-purple-400">+</span>') +
          '</div>' +
          '<div class="flex gap-2 mt-2 w-full justify-center">' +
            '<button type="button" data-badd="' + i + '" class="btn-magic min-h-[56px] min-w-[64px] bg-emerald-500 text-white text-2xl">+</button>' +
            '<button type="button" data-bsub="' + i + '" class="btn-magic min-h-[56px] min-w-[64px] bg-rose-400 text-white text-2xl">−</button>' +
          '</div>' +
        '</div>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border-3 border-purple-300 px-4 py-2.5 shadow-sm">' +
            '<div class="flex items-center gap-2.5">' + artSvg(item, 40) +
              '<span class="font-display font-bold text-2xl text-purple-950">Picnic Tray: <span class="text-3xl text-fuchsia-600">' + remTray + ' left</span></span>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" id="boss-add-left" class="btn-magic min-h-[72px] px-5 bg-amber-400 text-amber-950 text-xl flex items-center gap-2">' +
                artSvg("basket", 34) + ' Starlight: <span class="text-3xl">' + leftover + '</span> (+1)' +
              '</button>' +
              (leftover > 0 ? '<button type="button" id="boss-sub-left" class="btn-magic min-h-[72px] px-4 bg-amber-200 text-amber-950 text-2xl">−1</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="rounded-3xl border-4 border-purple-300 bg-gradient-to-b from-purple-50 to-pink-50 p-4 space-y-3">' +
            '<div class="grid grid-cols-2 sm:grid-cols-' + Math.min(plates.length, 4) + ' gap-3">' + cards + '</div>' +
            '' +
          '</div>' +
          '<div class="flex justify-center">' +
            '<button type="button" id="boss-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white text-2xl shadow-lg">Check Picnic Rule ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll("[data-badd]").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(b.dataset.badd);
          if (trayLeft() > 0) { plates[idx]++; api.playSfx("pop"); draw(); }
        });
      });
      container.querySelectorAll("[data-bsub]").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(b.dataset.bsub);
          if (plates[idx] > 0) { plates[idx]--; api.playSfx("unbundle"); draw(); }
        });
      });
      container.querySelectorAll(".boss-plate").forEach((card) => {
        card.addEventListener("click", () => {
          const idx = Number(card.dataset.bplate);
          if (trayLeft() > 0) { plates[idx]++; api.playSfx("pop"); draw(); }
        });
      });
      container.querySelector("#boss-add-left").addEventListener("click", () => {
        if (trayLeft() > 0) { leftover++; api.playSfx("pop"); draw(); }
      });
      const subL = container.querySelector("#boss-sub-left");
      if (subL) subL.addEventListener("click", () => {
        if (leftover > 0) { leftover--; api.playSfx("unbundle"); draw(); }
      });

      container.querySelector("#boss-check").addEventListener("click", () => {
        if (trayLeft() > 0) {
          api.softWrong("Use every treat from the tray! (" + trayLeft() + " still left)");
          return;
        }
        const eq = plates.every((c) => c === plates[0]) && plates[0] >= (q.minEach || 1);
        if (q.mode === "guest_joins" && !joined) {
          if (eq && leftover === (q.total % q.initialGuests)) {
            joined = true;
            guestCount = q.finalGuests;
            plates.push(0);
            api.playSfx("boss");
            api.speak("Surprise! Another pet joined the picnic! Re-share equally for " + guestCount + " pets!");
            draw();
          } else {
            api.softWrong("First share equally among the " + q.initialGuests + " pets!");
          }
          return;
        }
        const wantRem = q.mode === "remainder_constraint" ? q.targetRem : (q.total % guestCount);
        if (eq && leftover === wantRem) {
          api.pass("Starlight Boss defeated! " + guestCount + " pets get " + plates[0] + " each" + (leftover > 0 ? " and " + leftover + " for Starlight!" : "!"));
        } else {
          api.softWrong(q.mode === "remainder_constraint"
            ? "Every pet needs the same amount AND " + wantRem + " left in Starlight's basket!"
            : "Make all " + guestCount + " plates equal!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstBtn = container.querySelector('[data-badd="0"]');
        setTimeout(() => api.showHandDemo(firstBtn, null, { demoKey: "w4-l8-boss" }), 350);
      }
    }

    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w4 = {
    mountRiverSkipStones,
    mountEqualPicnic,
    mountFlowerArrayGarden,
    mountPartyFairShare,
    mountDominoChain,
    mountGroupBarModel,
    mountFactorGrid100,
    mountStarlightPicnicBoss
  };
})(window);
