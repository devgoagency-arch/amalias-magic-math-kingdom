/* World 5: Starlight Clock — 20X Interactive CPA Widgets (8 Distinct Time & Calendar Mechanics, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  function artSvg(name, size) {
    return Art && Art.icon ? Art.icon(name, size || 38) : "";
  }

  function fmtTime(h, m) {
    const hh = ((h - 1) % 12 + 12) % 12 + 1;
    const mm = ((m % 60) + 60) % 60;
    return hh + ":" + String(mm).padStart(2, "0");
  }

  function miniClockSvg(h, m, size) {
    const sz = size || 84;
    const mAng = (m / 60) * 360 - 90;
    const hAng = (((h % 12) + m / 60) / 12) * 360 - 90;
    const mx = 50 + 30 * Math.cos((mAng * Math.PI) / 180);
    const my = 50 + 30 * Math.sin((mAng * Math.PI) / 180);
    const hx = 50 + 20 * Math.cos((hAng * Math.PI) / 180);
    const hy = 50 + 20 * Math.sin((hAng * Math.PI) / 180);
    let ticks = "";
    for (let i = 1; i <= 12; i++) {
      const a = ((i / 12) * 360 - 90) * (Math.PI / 180);
      const tx = 50 + 38 * Math.cos(a);
      const ty = 50 + 38 * Math.sin(a) + 3.5;
      ticks += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#312e81">' + i + '</text>';
    }
    return (
      '<svg viewBox="0 0 100 100" width="' + sz + '" height="' + sz + '" class="shrink-0">' +
        '<circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#6366f1" stroke-width="5"/>' +
        ticks +
        '<line x1="50" y1="50" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#4338ca" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="50" y1="50" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#ec4899" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="50" cy="50" r="4" fill="#1e1b4b"/>' +
      '</svg>'
    );
  }

  // ---- L1: COUPLED DAY/NIGHT ANALOG CLOCK (Drag Minute Hand smoothly coupled to Hour Hand, 5-min snap) ----
  function mountCoupledSkyClock(container, q, api) {
    let totalMins = ((q.startH || 12) % 12) * 60 + (q.startM || 0);
    let dragging = false;
    let lastMinuteStep = Math.round((totalMins % 60) / 5) * 5;
    let demoShown = false;

    function curH() {
      const h = Math.floor(((totalMins % 720) + 720) % 720 / 60);
      return h === 0 ? 12 : h;
    }
    function curM() {
      return ((totalMins % 60) + 60) % 60;
    }

    function setFromAngle(degFromTop) {
      // Snap to nearest 5 minutes (30 degrees)
      const snappedStep = (Math.round(degFromTop / 30) % 12 + 12) % 12;
      const newM = snappedStep * 5;
      const oldM = curM();
      if (newM === oldM) return;
      let delta = newM - oldM;
      if (delta > 30) delta -= 60;
      if (delta < -30) delta += 60;
      totalMins = (totalMins + delta + 720) % 720;
      lastMinuteStep = newM;
      api.playSfx("snap");
      draw();
    }

    function draw() {
      const h = curH();
      const m = curM();
      const isNight = Boolean(q.isNight);
      const skyBg = isNight
        ? "linear-gradient(180deg,#1e1b4b 0%,#312e81 65%,#4338ca 100%)"
        : "linear-gradient(180deg,#7dd3fc 0%,#bae6fd 65%,#fef3c7 100%)";

      const mAng = (m / 60) * 360 - 90;
      const hAng = (((h % 12) + m / 60) / 12) * 360 - 90;
      const mx = 130 + 66 * Math.cos((mAng * Math.PI) / 180);
      const my = 130 + 66 * Math.sin((mAng * Math.PI) / 180);
      const hx = 130 + 50 * Math.cos((hAng * Math.PI) / 180);
      const hy = 130 + 50 * Math.sin((hAng * Math.PI) / 180);

      let numsSvg = "";
      for (let i = 1; i <= 12; i++) {
        const a = ((i / 12) * 360 - 90) * (Math.PI / 180);
        const nx = 130 + 96 * Math.cos(a);
        const ny = 130 + 96 * Math.sin(a) + 7;
        numsSvg += '<text x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#1e1b4b" class="select-none pointer-events-none">' + i + '</text>';
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-indigo-400 p-4 shadow-inner flex flex-col sm:flex-row items-center justify-center gap-6" style="background:' + skyBg + ';">' +
            '<div class="relative flex items-center justify-center">' +
              '<svg id="w5-clock-svg" class="clock-svg drop-shadow-xl cursor-pointer" viewBox="0 0 260 260" width="256" height="256" style="touch-action:none;">' +
                '<circle cx="130" cy="130" r="120" fill="#ffffff" stroke="#6366f1" stroke-width="10"/>' +
                '<circle cx="130" cy="130" r="110" fill="#f8fafc" stroke="#e0e7ff" stroke-width="2"/>' +
                numsSvg +
                '<line x1="130" y1="130" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#4338ca" stroke-width="10" stroke-linecap="round"/>' +
                '<line x1="130" y1="130" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#ec4899" stroke-width="7" stroke-linecap="round"/>' +
                '<circle id="w5-min-knob" cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="16" fill="#ec4899" stroke="#ffffff" stroke-width="4" class="tap-glow"/>' +
                '<circle cx="130" cy="130" r="10" fill="#1e1b4b"/>' +
              '</svg>' +
            '</div>' +
            '<div class="flex flex-col items-center gap-3">' +
              '<div class="bg-white/95 rounded-3xl border-4 border-indigo-300 px-6 py-3 text-center shadow-md">' +
                '<div class="flex items-center justify-center gap-2 mb-1">' +
                  artSvg(isNight ? "star" : "owl", 34) +
                  '<span class="font-display font-bold text-xl text-indigo-800">' + (isNight ? "Evening Sky" : "Daytime Sky") + '</span>' +
                '</div>' +
                '<div class="font-display font-bold text-4xl text-indigo-950">' + (q.hideDigital ? "?:??" : fmtTime(h, m)) + '</div>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" id="clk-h-plus" class="btn-magic min-h-[72px] min-w-[78px] px-3 bg-indigo-600 text-white text-xl">+1 Hr</button>' +
                '<button type="button" id="clk-m-minus" class="btn-magic min-h-[72px] min-w-[78px] px-3 bg-pink-500 text-white text-xl">−5m</button>' +
                '<button type="button" id="clk-m-plus" class="btn-magic min-h-[72px] min-w-[78px] px-3 bg-pink-600 text-white text-xl">+5m</button>' +
              '</div>' +
              '<button type="button" id="clk-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Check Time ✓</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const svg = container.querySelector("#w5-clock-svg");
      function angleFromEvent(e) {
        const rect = svg.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rad = Math.atan2(e.clientY - cy, e.clientX - cx);
        let deg = (rad * 180) / Math.PI + 90;
        if (deg < 0) deg += 360;
        return deg;
      }

      svg.addEventListener("pointerdown", (e) => {
        dragging = true;
        svg.setPointerCapture(e.pointerId);
        setFromAngle(angleFromEvent(e));
      });
      svg.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        setFromAngle(angleFromEvent(e));
      });
      svg.addEventListener("pointerup", (e) => {
        dragging = false;
        if (svg.hasPointerCapture(e.pointerId)) svg.releasePointerCapture(e.pointerId);
      });

      container.querySelector("#clk-h-plus").addEventListener("click", () => {
        totalMins = (totalMins + 60) % 720; api.playSfx("snap"); draw();
      });
      container.querySelector("#clk-m-minus").addEventListener("click", () => {
        totalMins = (totalMins - 5 + 720) % 720; api.playSfx("snap"); draw();
      });
      container.querySelector("#clk-m-plus").addEventListener("click", () => {
        totalMins = (totalMins + 5) % 720; api.playSfx("snap"); draw();
      });

      container.querySelector("#clk-check").addEventListener("click", () => {
        if (curH() === q.targetH && curM() === q.targetM) {
          api.pass("Spot on! The clock shows " + fmtTime(q.targetH, q.targetM) + "!");
        } else {
          api.softWrong("Right now it is " + fmtTime(curH(), curM()) + ". Spin the hands to " + fmtTime(q.targetH, q.targetM) + "!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const knob = container.querySelector("#w5-min-knob");
        setTimeout(() => api.showHandDemo(knob, container.querySelector("#clk-m-plus"), { demoKey: "w5-l1-clock" }), 350);
      }
    }

    draw();
  }

  // ---- L2: COUNT BY 5S AROUND THE CLOCK (Tap numbers 1..12 in order to light up 5-min arcs!) ----
  function mountClockCount5s(container, q, api) {
    // q: { targetStep (1..12), extraMins (0..4), hour }
    let currentStep = 0;
    let phase = "tap"; // "tap" | "exact"
    let demoShown = false;
    const targetMins = q.targetStep * 5 + (q.extraMins || 0);

    function draw() {
      const mNow = currentStep * 5;
      const mAng = (mNow / 60) * 360 - 90;
      const hAng = (((q.hour % 12) + mNow / 60) / 12) * 360 - 90;
      const mx = 140 + 78 * Math.cos((mAng * Math.PI) / 180);
      const my = 140 + 78 * Math.sin((mAng * Math.PI) / 180);
      const hx = 140 + 48 * Math.cos((hAng * Math.PI) / 180);
      const hy = 140 + 48 * Math.sin((hAng * Math.PI) / 180);

      // Build clickable medallions around rim
      let medallions = "";
      for (let i = 1; i <= 12; i++) {
        const a = ((i / 12) * 360 - 90) * (Math.PI / 180);
        const cx = 140 + 104 * Math.cos(a);
        const cy = 140 + 104 * Math.sin(a);
        const lit = i <= currentStep;
        const isNext = i === currentStep + 1 && currentStep < q.targetStep;
        const isGoal = i === q.targetStep;
        const fill = lit ? "#10b981" : isNext ? "#f59e0b" : isGoal ? "#f472b6" : "#ffffff";
        const txtCol = lit || isNext || isGoal ? "#ffffff" : "#1e1b4b";
        medallions +=
          '<g class="c5-num cursor-pointer" data-step="' + i + '">' +
            '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="22" fill="' + fill + '" stroke="#4338ca" stroke-width="3"/>' +
            '<text x="' + cx.toFixed(1) + '" y="' + (cy + 6).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + txtCol + '">' + (lit ? String(i * 5).padStart(2, "0") : i) + '</text>' +
          '</g>';
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-indigo-300 bg-gradient-to-b from-indigo-50 to-violet-100 p-4 flex flex-col sm:flex-row items-center justify-center gap-6">' +
            '<svg viewBox="0 0 280 280" width="272" height="272" class="shrink-0 drop-shadow-md">' +
              '<circle cx="140" cy="140" r="132" fill="#eef2ff" stroke="#6366f1" stroke-width="6"/>' +
              '<circle cx="140" cy="140" r="82" fill="#ffffff" stroke="#c7d2fe" stroke-width="3"/>' +
              '<line x1="140" y1="140" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#4338ca" stroke-width="9" stroke-linecap="round"/>' +
              '<line x1="140" y1="140" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#ec4899" stroke-width="6" stroke-linecap="round"/>' +
              '<circle cx="140" cy="140" r="8" fill="#1e1b4b"/>' +
              medallions +
            '</svg>' +
            '<div class="flex flex-col items-center gap-3">' +
              '<div class="bg-white rounded-3xl border-4 border-indigo-300 px-6 py-3 text-center shadow-sm">' +
                '<div class="flex items-center justify-center gap-2">' + artSvg("star", 32) + '<span class="font-display font-bold text-xl text-indigo-800">Count by 5s</span></div>' +
                '<div class="font-display font-bold text-4xl text-indigo-950 mt-1">' + q.hour + ':' + String(mNow).padStart(2, "0") + '</div>' +
                '<div class="font-display font-bold text-xl text-emerald-700">' + currentStep + ' jumps of 5 = ' + mNow + ' min</div>' +
              '</div>' +
              (phase === "tap"
                ? '<button type="button" id="c5-check" class="btn-magic min-h-[76px] px-8 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-2xl shadow-lg">Check :' + String(mNow).padStart(2, "0") + ' ✓</button>'
                : '<div class="font-display font-bold text-2xl text-fuchsia-700">Now add +' + q.extraMins + ' tiny ticks!</div>') +
            '</div>' +
          '</div>' +
          (phase === "exact" ? '<div id="c5-pad"></div>' : '') +
        '</div>';

      container.querySelectorAll(".c5-num").forEach((g) => {
        g.addEventListener("click", () => {
          const step = Number(g.dataset.step);
          if (step === currentStep + 1) {
            currentStep = step;
            api.playSfx("pop");
            api.speak(String(step * 5));
            if (currentStep === q.targetStep && q.extraMins > 0) {
              phase = "exact";
              api.speak((step * 5) + "! Now add " + q.extraMins + " more minutes and type the total minutes!");
            }
            draw();
          } else if (step <= currentStep) {
            currentStep = step;
            api.playSfx("snap");
            draw();
          } else {
            api.softWrong("Tap number " + (currentStep + 1) + " next to count by 5s!");
          }
        });
      });

      const chkBtn = container.querySelector("#c5-check");
      if (chkBtn) {
        chkBtn.addEventListener("click", () => {
          if (currentStep === q.targetStep && !q.extraMins) {
            api.pass("Super counting by 5s! " + q.targetStep + " jumps of 5 = " + targetMins + " minutes!");
          } else {
            api.softWrong("Keep tapping in order until you reach the pink star at " + q.targetStep + "!");
          }
        });
      }

      if (phase === "exact") {
        W.mountInlineNumPad(container.querySelector("#c5-pad"), {
          cta: "Check Minutes ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type the total minutes!"),
          onSubmit: (val) => {
            if (Number(val) === targetMins) {
              api.pass("Exact minute master! " + (q.targetStep * 5) + " + " + q.extraMins + " = " + targetMins + " minutes!");
            } else {
              api.softWrong("Count on " + q.extraMins + " from " + (q.targetStep * 5) + "!");
              draw();
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const firstNum = container.querySelector('[data-step="1"]');
        setTimeout(() => api.showHandDemo(firstNum, null, { demoKey: "w5-l2-count5" }), 350);
      }
    }

    draw();
  }

  // ---- L3: CLOCK MEMORY MATCH (Match Illustrated Analog Clocks to Daily Scene Cards!) ----
  function mountClockMemoryMatch(container, q, api) {
    const deck = H.shuffle(q.pairs.flatMap((p, idx) => [
      { uid: "c-" + idx, pairId: idx, kind: "clock", h: p.h, m: p.m, label: fmtTime(p.h, p.m) },
      { uid: "s-" + idx, pairId: idx, kind: "scene", icon: p.icon, title: p.title, timeTxt: fmtTime(p.h, p.m) }
    ]));
    const matched = new Set();
    let flipped = [];
    let lock = false;
    let demoShown = false;

    function draw() {
      const cardsHtml = deck.map((c, i) => {
        const isUp = matched.has(c.pairId) || flipped.includes(i);
        const isDone = matched.has(c.pairId);
        return (
          '<button type="button" data-cidx="' + i + '" data-pair="' + c.pairId + '" class="mem-card min-h-[126px] rounded-3xl border-4 p-3 flex flex-col items-center justify-center gap-1 shadow-md transition-all ' +
            (isDone ? "border-emerald-500 bg-emerald-50"
              : isUp ? "border-fuchsia-500 bg-white ring-4 ring-fuchsia-200"
              : "border-indigo-400 bg-gradient-to-br from-indigo-500 to-violet-600 text-white tap-glow") +
          '">' +
            (isUp
              ? (c.kind === "clock"
                  ? miniClockSvg(c.h, c.m, 86)
                  : artSvg(c.icon, 44) + '<div class="font-display font-bold text-xl text-indigo-950">' + H.escapeHtml(c.title) + '</div><div class="font-display font-bold text-2xl text-fuchsia-600">' + c.timeTxt + '</div>')
              : artSvg("star", 40) + '<span class="font-display font-bold text-xl">Flip</span>') +
          '</button>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-3">' +
          '<div class="flex justify-between items-center bg-indigo-50 rounded-2xl border-2 border-indigo-200 px-4 py-2">' +
            '<span class="font-display font-bold text-xl text-indigo-950">Match each Clock to its Story!</span>' +
            '<span class="font-display font-bold text-2xl text-emerald-700">Pairs: ' + matched.size + ' / ' + q.pairs.length + '</span>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">' + cardsHtml + '</div>' +
        '</div>';

      container.querySelectorAll(".mem-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (lock) return;
          const idx = Number(btn.dataset.cidx);
          if (matched.has(deck[idx].pairId) || flipped.includes(idx)) return;
          flipped.push(idx);
          api.playSfx("pop");
          draw();

          if (flipped.length === 2) {
            const a = deck[flipped[0]];
            const b = deck[flipped[1]];
            if (a.pairId === b.pairId) {
              matched.add(a.pairId);
              const pairObj = q.pairs[a.pairId];
              flipped = [];
              api.playSfx("sparkle");
              api.speak(pairObj.title + " at " + fmtTime(pairObj.h, pairObj.m) + "! Match!");
              draw();
              if (matched.size === q.pairs.length) {
                api.pass("Memory Champion! You matched every clock and daily scene!");
              }
            } else {
              lock = true;
              api.playSfx("soft");
              setTimeout(() => {
                flipped = [];
                lock = false;
                draw();
              }, 650);
            }
          }
        });
      });

      if (!demoShown) {
        demoShown = true;
        const c0 = container.querySelector('[data-cidx="0"]');
        setTimeout(() => api.showHandDemo(c0, null, { demoKey: "w5-l3-memory" }), 350);
      }
    }

    draw();
  }

  // ---- L4: MAGIC TRAIN JOURNEY (Elapsed-Time Illustrated Track with +5 / +15 / +60 min Hops!) ----
  function mountMagicTrainTimeline(container, q, api) {
    // q: { startTotalMins, durationMins, mode: "find_end" | "find_elapsed" }
    let curMins = q.startTotalMins;
    const jumps = []; // [15, 15, 5]
    let demoShown = false;
    const targetEnd = q.startTotalMins + q.durationMins;

    function fmtAbs(m) {
      const hh = Math.floor(m / 60) % 12 || 12;
      const mm = m % 60;
      return hh + ":" + String(mm).padStart(2, "0");
    }

    function addJump(delta) {
      if (curMins + delta > q.startTotalMins + 180) return;
      curMins += delta;
      jumps.push(delta);
      api.playSfx("hop");
      draw();
    }

    function draw() {
      const elapsed = curMins - q.startTotalMins;
      const totalSpan = Math.max(60, q.durationMins + 30);
      const pct = Math.min(100, Math.max(0, (elapsed / totalSpan) * 100));
      const hNow = Math.floor(curMins / 60) % 12 || 12;
      const mNow = curMins % 60;

      const jumpsHtml = jumps.map((j) =>
        '<span class="inline-block rounded-full bg-amber-400 text-amber-950 font-display font-bold text-xl px-3 py-1 shadow">+' + j + 'm</span>'
      ).join('<span class="font-display font-bold text-xl text-indigo-400">➜</span>');

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-sky-400 bg-gradient-to-b from-sky-50 to-indigo-50 p-4 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-3">' +
              '<div class="flex items-center gap-3 bg-white rounded-2xl border-3 border-indigo-300 px-4 py-2">' +
                miniClockSvg(hNow, mNow, 68) +
                '<div>' +
                  '<div class="font-display font-bold text-xl text-indigo-700">Train Time</div>' +
                  '<div class="font-display font-bold text-3xl text-indigo-950">' + fmtAbs(curMins) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="bg-white rounded-2xl border-3 border-amber-400 px-4 py-2 text-center">' +
                '<div class="font-display font-bold text-xl text-amber-800">Elapsed Jump</div>' +
                '<div class="font-display font-bold text-3xl text-amber-950">+' + elapsed + ' min</div>' +
              '</div>' +
            '</div>' +
            // Illustrated Track
            '<div class="relative pt-12 pb-6 px-4 rounded-2xl bg-emerald-100/80 border-3 border-emerald-300">' +
              '<div class="absolute top-2 transition-all duration-300" style="left:calc(' + pct.toFixed(1) + '% - 24px);">' + artSvg("train-car", 50) + '</div>' +
              '<div class="h-4 rounded-full bg-slate-300 border-2 border-slate-500 overflow-hidden">' +
                '<div class="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-300" style="width:' + pct.toFixed(1) + '%;"></div>' +
              '</div>' +
              '<div class="flex justify-between mt-2 font-display font-bold text-xl text-indigo-950">' +
                '<span>🚩 Start ' + fmtAbs(q.startTotalMins) + '</span>' +
                '<span>' + (q.mode === "find_elapsed" ? '🏁 Goal ' + fmtAbs(targetEnd) : '🏁 +' + q.durationMins + ' min') + '</span>' +
              '</div>' +
            '</div>' +
            (jumpsHtml ? '<div class="flex flex-wrap items-center justify-center gap-2">' + jumpsHtml + '</div>' : '') +
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              '<button type="button" id="tr-j5" class="btn-magic min-h-[72px] px-6 bg-sky-500 text-white text-2xl">+5 min</button>' +
              '<button type="button" id="tr-j15" class="btn-magic min-h-[72px] px-6 bg-indigo-600 text-white text-2xl tap-glow">+15 min</button>' +
              '<button type="button" id="tr-j60" class="btn-magic min-h-[72px] px-6 bg-violet-600 text-white text-2xl">+1 hr</button>' +
              '<button type="button" id="tr-undo" class="btn-magic min-h-[72px] px-5 bg-rose-400 text-white text-xl">↺ Undo</button>' +
            '</div>' +
          '</div>' +
          '<div class="flex justify-center">' +
            '<button type="button" id="tr-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Arrive at Station! ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelector("#tr-j5").addEventListener("click", () => addJump(5));
      container.querySelector("#tr-j15").addEventListener("click", () => addJump(15));
      container.querySelector("#tr-j60").addEventListener("click", () => addJump(60));
      container.querySelector("#tr-undo").addEventListener("click", () => {
        if (jumps.length) { curMins -= jumps.pop(); api.playSfx("unbundle"); draw(); }
      });
      container.querySelector("#tr-check").addEventListener("click", () => {
        if (curMins === targetEnd) {
          api.pass("Choo-choo! From " + fmtAbs(q.startTotalMins) + " plus " + q.durationMins + " minutes arrives at " + fmtAbs(targetEnd) + "!");
        } else {
          api.softWrong(q.mode === "find_elapsed"
            ? "Hop the train until the Train Time reaches " + fmtAbs(targetEnd) + "!"
            : "Your train jumped +" + elapsed + " min, but the ride is +" + q.durationMins + " min!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        setTimeout(() => api.showHandDemo(container.querySelector("#tr-j15"), null, { demoKey: "w5-l4-train" }), 350);
      }
    }

    draw();
  }

  // ---- L5: MY DAY TIMELINE (Order 4 Illustrated Daily Scenes Morning->Night + Calculate Duration!) ----
  function mountMyDayTimeline(container, q, api) {
    // q: { events: [{ id, title, timeTxt, mins, icon, zone }], askDurIdx: [0, 1] }
    const slots = [null, null, null, null];
    const pool = H.shuffle(q.events.slice());
    let selectedId = null;
    let phase = "order"; // "order" | "duration"
    let demoShown = false;

    const evA = q.events[q.askDurIdx[0]];
    const evB = q.events[q.askDurIdx[1]];
    const durAns = evB.mins - evA.mins;

    function placeInSlot(slotIdx, evId) {
      const pIdx = pool.findIndex((e) => e.id === evId);
      if (pIdx < 0) return;
      if (slots[slotIdx]) pool.push(slots[slotIdx]);
      slots[slotIdx] = pool.splice(pIdx, 1)[0];
      selectedId = null;
      api.playSfx("snap");
      draw();
    }

    function draw() {
      const slotLabels = ["1. Morning 🌅", "2. Midday ☀️", "3. Afternoon 🌤️", "4. Night 🌙"];
      const slotsHtml = slots.map((ev, i) =>
        '<div data-dslot="' + i + '" class="day-slot rounded-3xl border-4 p-3 min-h-[126px] flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ' +
          (ev ? "border-emerald-400 bg-white shadow-md" : selectedId ? "border-fuchsia-500 bg-fuchsia-50 tap-glow" : "border-dashed border-indigo-300 bg-white/80") +
        '">' +
          '<div class="font-display font-bold text-lg text-indigo-700">' + slotLabels[i] + '</div>' +
          (ev
            ? artSvg(ev.icon, 36) + '<div class="font-display font-bold text-xl text-indigo-950">' + ev.title + '</div><div class="font-display font-bold text-2xl text-fuchsia-600">' + ev.timeTxt + '</div>'
            : '<div class="font-display font-bold text-2xl text-indigo-300">Drop here</div>') +
        '</div>'
      ).join("");

      const poolHtml = pool.map((ev) => {
        const isSel = selectedId === ev.id;
        return (
          '<button type="button" data-dev="' + ev.id + '" class="day-card rounded-3xl border-4 p-3 min-h-[112px] min-w-[140px] flex flex-col items-center justify-center gap-1 shadow-md transition-all ' +
            (isSel ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300 scale-105" : "border-sky-400 bg-white tap-glow") +
          '">' +
            artSvg(ev.icon, 38) +
            '<div class="font-display font-bold text-xl text-sky-950">' + ev.title + '</div>' +
            '<div class="font-display font-bold text-2xl text-sky-700">' + ev.timeTxt + '</div>' +
          '</button>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-indigo-300 p-4" style="background:linear-gradient(90deg,#fef3c7 0%,#bae6fd 50%,#c7d2fe 100%);">' +
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + slotsHtml + '</div>' +
          '</div>' +
          (phase === "order"
            ? '<div class="flex flex-wrap justify-center gap-3">' + poolHtml + '</div>' +
              '<div class="flex justify-center"><button type="button" id="day-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-2xl shadow-lg">Check My Day ✓</button></div>'
            : '<div class="rounded-2xl bg-indigo-50 border-3 border-indigo-300 p-3 text-center font-display font-bold text-2xl text-indigo-950">How many minutes from ' + evA.title + ' (' + evA.timeTxt + ') to ' + evB.title + ' (' + evB.timeTxt + ')?</div><div id="day-pad"></div>') +
        '</div>';

      container.querySelectorAll(".day-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = btn.dataset.dev;
          api.playSfx("snap");
          // Convenience: if only 1 empty slot or user taps card, highlight slots
          draw();
        });
      });

      container.querySelectorAll(".day-slot").forEach((sl) => {
        sl.addEventListener("click", () => {
          const i = Number(sl.dataset.dslot);
          if (selectedId) {
            placeInSlot(i, selectedId);
          } else if (slots[i] && phase === "order") {
            pool.push(slots[i]);
            slots[i] = null;
            api.playSfx("unbundle");
            draw();
          }
        });
      });

      if (phase === "order") {
        container.querySelector("#day-check").addEventListener("click", () => {
          if (slots.some((s) => !s)) {
            api.softWrong("Place all 4 daily scenes in order from Morning to Night!");
            return;
          }
          const ordered = slots.every((s, idx) => s.id === q.events[idx].id);
          if (ordered) {
            phase = "duration";
            api.playSfx("sparkle");
            api.speak("Perfect order! Now how many minutes from " + evA.title + " to " + evB.title + "?");
            draw();
          } else {
            api.softWrong("Check the AM and PM times — Morning comes first, Night comes last!");
          }
        });
      } else {
        W.mountInlineNumPad(container.querySelector("#day-pad"), {
          suffix: " min",
          cta: "Check Minutes ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type the minutes between those two events!"),
          onSubmit: (val) => {
            if (Number(val) === durAns) {
              api.pass("Awesome! Your day is in order and that gap is " + durAns + " minutes!");
            } else {
              api.softWrong("Count minutes from " + evA.timeTxt + " to " + evB.timeTxt + "!");
              draw();
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const firstCard = container.querySelector(".day-card");
        const firstSlot = container.querySelector('[data-dslot="0"]');
        setTimeout(() => api.showHandDemo(firstCard, firstSlot, { demoKey: "w5-l5-day" }), 350);
      }
    }

    draw();
  }

  // ---- L6: MAGIC CALENDAR (Real Month Grid — Hop +7 Weeks down columns & Count Days!) ----
  function mountMagicCalendar(container, q, api) {
    // q: { month, daysInMonth, startDow, startDay, targetDay, mode: "hop_date" | "count_days" }
    let curDay = q.startDay;
    const trail = [q.startDay];
    let demoShown = false;

    function hopTo(nextDay) {
      if (nextDay < 1 || nextDay > q.daysInMonth) return;
      curDay = nextDay;
      trail.push(nextDay);
      api.playSfx("hop");
      draw();
    }

    function draw() {
      const dayHeaders = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) =>
        '<div class="text-center font-display font-bold text-lg text-indigo-800 py-1">' + d + '</div>'
      ).join("");

      const cells = [];
      for (let pad = 0; pad < q.startDow; pad++) cells.push('<div></div>');
      for (let d = 1; d <= q.daysInMonth; d++) {
        const isStart = d === q.startDay;
        const isCur = d === curDay;
        const isGoal = q.mode === "count_days" && d === q.targetDay;
        const inTrail = trail.includes(d);
        cells.push(
          '<button type="button" data-cday="' + d + '" class="cal-day min-h-[52px] rounded-xl border-2 font-display font-bold text-2xl flex flex-col items-center justify-center transition-all ' +
            (isCur ? "border-fuchsia-500 bg-fuchsia-500 text-white shadow-md scale-105"
              : isGoal ? "border-amber-500 bg-amber-300 text-amber-950 tap-glow"
              : isStart ? "border-emerald-500 bg-emerald-100 text-emerald-950"
              : inTrail ? "border-indigo-400 bg-indigo-100 text-indigo-900"
              : "border-indigo-100 bg-white text-indigo-950 hover:border-indigo-300") +
          '">' +
            '<span>' + d + '</span>' +
            (isGoal ? '<span class="text-xs leading-none">★</span>' : '') +
          '</button>'
        );
      }

      container.innerHTML =
        '<div class="space-y-3">' +
          '<div class="rounded-3xl border-4 border-indigo-400 bg-gradient-to-b from-indigo-50 to-white p-3.5 shadow-inner">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
              '<div class="flex items-center gap-2">' + artSvg("star", 32) + '<span class="font-display font-bold text-2xl text-indigo-950">' + q.month + '</span></div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" id="cal-p7" class="btn-magic min-h-[60px] px-4 bg-indigo-600 text-white text-xl tap-glow">+7 (1 Wk)</button>' +
                '<button type="button" id="cal-p1" class="btn-magic min-h-[60px] px-4 bg-sky-500 text-white text-xl">+1 Day</button>' +
                '<button type="button" id="cal-reset" class="btn-magic min-h-[60px] px-4 bg-slate-200 text-slate-800 text-xl">↺</button>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-7 gap-1">' + dayHeaders + cells.join("") + '</div>' +
          '</div>' +
          (q.mode === "hop_date"
            ? '<div class="flex justify-center"><button type="button" id="cal-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl shadow-lg">Mark ' + q.month + ' ' + curDay + ' ✓</button></div>'
            : '<div id="cal-pad"></div>') +
        '</div>';

      container.querySelector("#cal-p7").addEventListener("click", () => hopTo(curDay + 7));
      container.querySelector("#cal-p1").addEventListener("click", () => hopTo(curDay + 1));
      container.querySelector("#cal-reset").addEventListener("click", () => {
        curDay = q.startDay; trail.length = 0; trail.push(q.startDay); api.playSfx("unbundle"); draw();
      });
      container.querySelectorAll(".cal-day").forEach((b) => {
        b.addEventListener("click", () => hopTo(Number(b.dataset.cday)));
      });

      if (q.mode === "hop_date") {
        container.querySelector("#cal-check").addEventListener("click", () => {
          if (curDay === q.targetDay) {
            api.pass("Calendar pro! " + q.month + " " + q.targetDay + " is the festival day!");
          } else {
            api.softWrong("Start on " + q.month + " " + q.startDay + " and hop +7 for each full week!");
          }
        });
      } else {
        const diffAns = q.targetDay - q.startDay;
        W.mountInlineNumPad(container.querySelector("#cal-pad"), {
          suffix: " days",
          cta: "Check Days ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type how many days between the two dates!"),
          onSubmit: (val) => {
            if (Number(val) === diffAns) {
              api.pass("Spot on! There are " + diffAns + " days from " + q.month + " " + q.startDay + " to " + q.targetDay + "!");
            } else {
              api.softWrong("Use +7 to jump weeks down the column, then +1 to reach " + q.targetDay + "!");
              draw();
            }
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        setTimeout(() => api.showHandDemo(container.querySelector("#cal-p7"), null, { demoKey: "w5-l6-cal" }), 350);
      }
    }

    draw();
  }

  // ---- L7: CLOCK STORY SOLVER (Duration Bar Builder + Work Forward/Backward + Colon NumPad!) ----
  function mountClockStorySolver(container, q, api) {
    // q: { startM, durM, endM, mode: "find_end" | "find_start", icon, storyLine }
    let builtMins = 0;
    let demoShown = false;

    function fmtAbs(m) {
      const hh = Math.floor(m / 60) % 12 || 12;
      const mm = m % 60;
      return hh + ":" + String(mm).padStart(2, "0");
    }

    function draw() {
      const ready = builtMins === q.durM;
      const barPct = Math.min(100, (builtMins / q.durM) * 100);
      const ansStr = q.mode === "find_end" ? fmtAbs(q.endM) : fmtAbs(q.startM);

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl border-4 border-violet-300 bg-gradient-to-b from-violet-50 to-indigo-50 p-4 space-y-3">' +
            '<div class="flex items-center gap-3 bg-white rounded-2xl border-2 border-violet-200 p-3">' +
              artSvg(q.icon || "flower", 48) +
              '<div class="font-display font-bold text-2xl text-violet-950">Build the ' + q.durM + '-minute Time Bar!</div>' +
            '</div>' +
            '<div class="rounded-2xl bg-white border-3 border-indigo-300 p-3 space-y-2">' +
              '<div class="flex justify-between font-display font-bold text-2xl text-indigo-950">' +
                '<span>Start: ' + (q.mode === "find_start" ? "?" : fmtAbs(q.startM)) + '</span>' +
                '<span class="text-fuchsia-600">' + (q.mode === "find_start" ? "−" : "+") + builtMins + ' / ' + q.durM + ' min</span>' +
                '<span>End: ' + (q.mode === "find_end" ? "?" : fmtAbs(q.endM)) + '</span>' +
              '</div>' +
              '<div class="h-10 rounded-2xl bg-indigo-100 border-2 border-indigo-300 overflow-hidden">' +
                '<div class="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-300 flex items-center justify-center font-display font-bold text-xl text-white" style="width:' + barPct + '%;">' +
                  (builtMins > 0 ? builtMins + ' min' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            (!ready
              ? '<div class="flex flex-wrap justify-center gap-3">' +
                  '<button type="button" id="st-b5" class="btn-magic min-h-[72px] px-6 bg-sky-500 text-white text-2xl">+5 min</button>' +
                  '<button type="button" id="st-b10" class="btn-magic min-h-[72px] px-6 bg-indigo-500 text-white text-2xl tap-glow">+10 min</button>' +
                  '<button type="button" id="st-b30" class="btn-magic min-h-[72px] px-6 bg-violet-600 text-white text-2xl">+30 min</button>' +
                  (builtMins > 0 ? '<button type="button" id="st-clr" class="btn-magic min-h-[72px] px-5 bg-rose-400 text-white text-xl">↺</button>' : '') +
                '</div>'
              : '<div class="text-center font-display font-bold text-2xl text-emerald-700">Time Bar built! Now type the ' + (q.mode === "find_end" ? "End" : "Start") + ' time (e.g. 5:05):</div>') +
          '</div>' +
          (ready ? '<div id="st-pad"></div>' : '') +
        '</div>';

      function addDur(d) {
        if (builtMins + d <= q.durM) {
          builtMins += d;
          api.playSfx("snap");
          if (builtMins === q.durM) api.speak("Bar ready! Type the time with the colon!");
          draw();
        } else {
          api.softWrong("That goes past " + q.durM + " minutes! Try a smaller block.");
        }
      }

      if (!ready) {
        container.querySelector("#st-b5").addEventListener("click", () => addDur(5));
        container.querySelector("#st-b10").addEventListener("click", () => addDur(10));
        container.querySelector("#st-b30").addEventListener("click", () => addDur(30));
        const clr = container.querySelector("#st-clr");
        if (clr) clr.addEventListener("click", () => { builtMins = 0; api.playSfx("unbundle"); draw(); });
        if (!demoShown) {
          demoShown = true;
          setTimeout(() => api.showHandDemo(container.querySelector("#st-b10"), null, { demoKey: "w5-l7-story" }), 350);
        }
      } else {
        W.mountInlineNumPad(container.querySelector("#st-pad"), {
          allowColon: true,
          cta: "Check Time ✓",
          onPlaySfx: api.playSfx,
          onEmpty: () => api.softWrong("Type the time like 5:05!"),
          onSubmit: (val) => {
            const clean = String(val).trim();
            if (clean === ansStr) {
              api.pass("Brilliant time solver! The answer is " + ansStr + "!");
            } else {
              api.softWrong("Try bridging to the next o'clock! Format like 5:05.");
              draw();
            }
          }
        });
      }
    }

    draw();
  }

  // ---- L8 BOSS: FESTIVAL SCHEDULE PLANNER (Place Events on Timetable without Overlaps + Obey Rules!) ----
  function mountFestivalScheduleBoss(container, q, api) {
    // q: { slots: ["1:00","1:30","2:00","2:30","3:00","3:30","4:00"], events: [{ id, title, icon, span (1 or 2), fixedStart?, afterId? }], ruleText }
    const placed = {}; // eventId -> startSlotIdx
    let selectedEv = null;
    let demoShown = false;

    function slotOwner(sIdx) {
      for (const ev of q.events) {
        const st = placed[ev.id];
        if (st !== undefined && sIdx >= st && sIdx < st + ev.span) return ev;
      }
      return null;
    }

    function canPlace(ev, startIdx) {
      if (startIdx + ev.span > q.slots.length) return false;
      for (let k = startIdx; k < startIdx + ev.span; k++) {
        const occ = slotOwner(k);
        if (occ && occ.id !== ev.id) return false;
      }
      return true;
    }

    function draw() {
      const palette = ["bg-fuchsia-500", "bg-sky-500", "bg-emerald-500", "bg-amber-500"];
      const unplaced = q.events.filter((e) => placed[e.id] === undefined);

      const slotsHtml = q.slots.map((timeLbl, idx) => {
        const owner = slotOwner(idx);
        const isStart = owner && placed[owner.id] === idx;
        const evIdx = owner ? q.events.findIndex((e) => e.id === owner.id) : -1;
        return (
          '<button type="button" data-fslot="' + idx + '" class="fest-slot min-h-[78px] rounded-2xl border-3 p-2 flex flex-col items-center justify-center transition-all ' +
            (owner ? palette[evIdx % palette.length] + " text-white border-white shadow-md"
              : selectedEv ? "border-fuchsia-400 bg-fuchsia-50 tap-glow"
              : "border-indigo-200 bg-white text-indigo-950") +
          '">' +
            '<span class="font-display font-bold text-lg ' + (owner ? "text-white/90" : "text-indigo-700") + '">' + timeLbl + '</span>' +
            (owner
              ? (isStart ? '<div class="flex items-center gap-1">' + artSvg(owner.icon, 26) + '<span class="font-display font-bold text-base leading-tight">' + owner.title + '</span></div>' : '<span class="font-display font-bold text-base">···</span>')
              : '<span class="font-display font-bold text-lg text-indigo-300">Open</span>') +
          '</button>'
        );
      }).join("");

      const trayHtml = unplaced.map((ev) => {
        const isSel = selectedEv === ev.id;
        return (
          '<button type="button" data-fev="' + ev.id + '" class="fest-ev min-h-[76px] px-4 py-2 rounded-2xl border-4 flex items-center gap-2.5 shadow-md transition-all ' +
            (isSel ? "border-fuchsia-500 bg-fuchsia-50 ring-4 ring-fuchsia-300 scale-105" : "border-indigo-400 bg-white tap-glow") +
          '">' +
            artSvg(ev.icon, 36) +
            '<div class="text-left">' +
              '<div class="font-display font-bold text-xl text-indigo-950">' + ev.title + '</div>' +
              '<div class="font-display font-bold text-lg text-fuchsia-600">' + (ev.span * 30) + ' min</div>' +
            '</div>' +
          '</button>'
        );
      }).join("");

      container.innerHTML =
        '<div class="space-y-3">' +
          '<div class="rounded-2xl bg-amber-50 border-3 border-amber-400 px-4 py-2.5 font-display font-bold text-xl text-amber-950 text-center">' +
            '📋 Rule: ' + H.escapeHtml(q.ruleText) +
          '</div>' +
          '<div class="rounded-3xl border-4 border-indigo-300 bg-indigo-50/70 p-3">' +
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' + slotsHtml + '</div>' +
          '</div>' +
          (trayHtml ? '<div class="flex flex-wrap justify-center gap-3">' + trayHtml + '</div>' : '') +
          '<div class="flex justify-center">' +
            '<button type="button" id="fest-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-600 to-indigo-700 text-white text-2xl shadow-lg">Publish Schedule! ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".fest-ev").forEach((b) => {
        b.addEventListener("click", () => {
          selectedEv = b.dataset.fev;
          api.playSfx("snap");
          draw();
        });
      });

      container.querySelectorAll(".fest-slot").forEach((b) => {
        b.addEventListener("click", () => {
          const sIdx = Number(b.dataset.fslot);
          const occ = slotOwner(sIdx);
          if (selectedEv) {
            const evObj = q.events.find((e) => e.id === selectedEv);
            if (canPlace(evObj, sIdx)) {
              placed[evObj.id] = sIdx;
              selectedEv = null;
              api.playSfx("pop");
              draw();
            } else {
              api.softWrong("No overlap! That event needs " + (evObj.span * 30) + " free minutes in a row!");
            }
          } else if (occ) {
            delete placed[occ.id];
            api.playSfx("unbundle");
            draw();
          }
        });
      });

      container.querySelector("#fest-check").addEventListener("click", () => {
        if (Object.keys(placed).length < q.events.length) {
          api.softWrong("Place every festival event on the schedule first!");
          return;
        }
        for (const ev of q.events) {
          if (ev.fixedStart !== undefined && placed[ev.id] !== ev.fixedStart) {
            api.softWrong(ev.title + " must start at " + q.slots[ev.fixedStart] + "!");
            return;
          }
          if (ev.afterId) {
            const prev = q.events.find((x) => x.id === ev.afterId);
            if (placed[ev.id] < placed[prev.id] + prev.span) {
              api.softWrong(ev.title + " must happen AFTER " + prev.title + "!");
              return;
            }
          }
        }
        api.pass("Master Clock Owl cheers! Your Starlight Festival schedule has zero overlaps!");
      });

      if (!demoShown) {
        demoShown = true;
        const firstEv = container.querySelector(".fest-ev");
        const firstSl = container.querySelector('[data-fslot="0"]');
        setTimeout(() => api.showHandDemo(firstEv, firstSl, { demoKey: "w5-l8-boss" }), 350);
      }
    }

    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w5 = {
    mountCoupledSkyClock,
    mountClockCount5s,
    mountClockMemoryMatch,
    mountMagicTrainTimeline,
    mountMyDayTimeline,
    mountMagicCalendar,
    mountClockStorySolver,
    mountFestivalScheduleBoss
  };
})(window);
